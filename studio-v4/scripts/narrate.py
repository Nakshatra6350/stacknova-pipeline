r"""Narration and timeline for a look v4 video (Kokoro, free, Apache-2.0).

    python studio-v4/scripts/narrate.py ID MODEL_DIR [--voice=am_puck] [--speed=1.08] [--variant=youtube]
                                        [--series=java] [--align]

Reads content/v4/<ID>/script.yaml, speaks each line on its own (so every scene starts exactly
when its line starts), joins them with short pauses and writes studio-v4/public/<ID>/:
narration.wav and timeline.json (each line's scene, start, end and caption words). Word times
inside a line are spread by how long each word takes to say: good enough for phrase captions.
--align instead listens to each line with faster-whisper (small.en) and takes every word's time
from what it heard: needed for word-by-word captions, where the spread was up to a second off.
--variant=youtube speaks a line's `say_youtube` (and shows `show_youtube`) where it has one, into
narration-youtube.wav and timeline-youtube.json: the Short ends on a follow, not a comment keyword.
--series=java reads content/java/<ID>/ and writes studio-v4/public/java/<ID>/.
MODEL_DIR holds kokoro-v1.0.onnx and voices-v1.0.bin.
"""

import difflib
import json
import re
import sys
from pathlib import Path
from typing import Any

import numpy as np
import soundfile as sf
import yaml
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parents[2]
GAP = 0.22  # seconds of silence between lines
LEAD = 0.15  # silence before the first word, so frame 1 is the hook card, not mid-word
NUMBER_WORDS = {"0": 1, "1": 1, "999": 5, "1,000": 2, "3.5": 3}


def weight(word: str) -> float:
    """Roughly how long a word takes to say: its letters, or the words a number is read as."""
    bare = word.strip(".,:;?!\"'()")
    if any(ch.isdigit() for ch in bare):
        return 4.0 * NUMBER_WORDS.get(bare, len(re.sub(r"\D", "", bare)))
    return max(len(bare), 2) + 1.5


def spread(shown: list[str], start: float, length: float) -> list[tuple[float, float]]:
    """Each shown word's (start, end), shared out by how long it takes to say."""
    weights = [weight(w) for w in shown]
    total, at, out = sum(weights), start, []
    for wt in weights:
        span = length * wt / total
        out.append((at, at + span))
        at += span
    return out


def norm(word: str) -> str:
    return re.sub(r"[^a-z0-9]", "", word.lower())


def carry(src: list[str], dst: list[str], times: list[tuple[float, float] | None]) -> list[tuple[float, float] | None]:
    """Times of the `src` words moved onto the `dst` words that match them; None where none did."""
    out: list[tuple[float, float] | None] = [None] * len(dst)
    if len(src) == len(dst):
        return list(times)
    matcher = difflib.SequenceMatcher(a=[norm(w) for w in src], b=[norm(w) for w in dst], autojunk=False)
    for block in matcher.get_matching_blocks():
        for k in range(block.size):
            out[block.b + k] = times[block.a + k]
    return out


def fill(times: list[tuple[float, float] | None], start: float, end: float) -> list[tuple[float, float]]:
    """Words nobody heard share the gap between the heard words on either side."""
    out: list[tuple[float, float]] = []
    n = 0
    while n < len(times):
        if times[n] is not None:
            out.append(times[n])  # type: ignore[arg-type]
            n += 1
            continue
        gap_end = n
        while gap_end < len(times) and times[gap_end] is None:
            gap_end += 1
        lo = out[-1][1] if out else start
        hi = times[gap_end][0] if gap_end < len(times) else end  # type: ignore[index]
        step = max(hi - lo, 0.0) / (gap_end - n)
        for k in range(gap_end - n):
            out.append((lo + k * step, lo + (k + 1) * step))
        n = gap_end
    return out


def heard(listener: Any, audio: np.ndarray, rate: int, said: list[str]) -> list[tuple[float, float] | None]:
    """The time of each said word in `audio`, from what the recogniser heard; None if it missed it."""
    n = int(len(audio) * 16000 / rate)
    a16 = np.interp(np.linspace(0, len(audio) - 1, n), np.arange(len(audio)), audio).astype(np.float32)
    segments, _ = listener.transcribe(a16, word_timestamps=True, language="en", initial_prompt=" ".join(said))
    got = [(w.word.strip(), w.start, w.end) for s in segments for w in s.words]
    out: list[tuple[float, float] | None] = [None] * len(said)
    matcher = difflib.SequenceMatcher(a=[norm(w) for w in said], b=[norm(g[0]) for g in got], autojunk=False)
    for block in matcher.get_matching_blocks():
        for k in range(block.size):
            _, s, e = got[block.b + k]
            out[block.a + k] = (s, e)
    return out


def main(episode: str, model: Path, voice: str, speed: float, variant: str = "", series: str = "v4",
         align: bool = False) -> None:
    script = yaml.safe_load((ROOT / "content" / series / episode / "script.yaml").read_text(encoding="utf-8"))
    lang = "en-gb" if voice.startswith("b") else "en-us"
    kokoro = Kokoro(str(model / "kokoro-v1.0.onnx"), str(model / "voices-v1.0.bin"))
    listener = None
    if align:
        from faster_whisper import WhisperModel

        listener = WhisperModel("small.en", device="cpu", compute_type="int8")
    rate = 24000
    pieces = [np.zeros(int(LEAD * rate), dtype=np.float32)]
    clock = LEAD
    lines = []
    for line in script["lines"]:
        if variant and f"say_{variant}" in line:
            line = {**line, "say": line[f"say_{variant}"], "show": line.get(f"show_{variant}", line[f"say_{variant}"])}
        audio, rate = kokoro.create(line["say"], voice=voice, speed=speed, lang=lang)
        audio = np.trim_zeros(np.asarray(audio, dtype=np.float32), "fb")
        start, length = clock, len(audio) / rate
        shown = line.get("show", line["say"]).split()
        if listener is None:
            times = spread(shown, start, length)
            missed = 0
        else:
            said = line["say"].split()
            got = carry(said, shown, heard(listener, audio, rate, said))
            missed = sum(t is None for t in got)
            times = [(start + s, start + e) for s, e in fill(got, 0.0, length)]
        words = [{"w": w, "s": round(s, 3), "e": round(e, 3)} for w, (s, e) in zip(shown, times)]
        lines.append({"id": line["id"], "scene": line["scene"], "start": round(start, 3),
                      "end": round(start + length, 3), "words": words})
        pieces += [audio, np.zeros(int(GAP * rate), dtype=np.float32)]
        clock += length + GAP
        note = f"  ({missed} of {len(shown)} words placed between heard ones)" if missed else ""
        print(f"{line['id']:>3} {line['scene']:<9} {start:6.2f} s  {length:5.2f} s{note}")
    out = ROOT / "studio-v4" / "public" / ("" if series == "v4" else series) / episode
    out.mkdir(parents=True, exist_ok=True)
    suffix = f"-{variant}" if variant else ""
    sf.write(out / f"narration{suffix}.wav", np.concatenate(pieces), rate)
    timeline = {"id": episode, "keyword": script["keyword"], "voice": voice, "variant": variant or "reel",
                "duration": round(clock, 3), "lines": lines}
    (out / f"timeline{suffix}.json").write_text(json.dumps(timeline, indent=1), encoding="utf-8")
    print(f"{episode}: {clock:.2f} s in {voice}")


if __name__ == "__main__":
    opts = dict(a[2:].split("=", 1) if "=" in a else (a[2:], "1") for a in sys.argv[1:] if a.startswith("--"))
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    main(args[0], Path(args[1]), opts.get("voice", "am_puck"), float(opts.get("speed", "1.08")),
         opts.get("variant", ""), opts.get("series", "v4"), "align" in opts)
