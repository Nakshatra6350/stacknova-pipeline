r"""The Java series' music bed and sound effects, from the channel's own synthesised instruments
(src/channel_os/brand/sound.py): nothing sampled or downloaded, so nothing can be claimed.

    python studio-v4/scripts/sounds.py SECONDS OUT_DIR

Writes OUT_DIR/bed.wav (a lo-fi groove at 90 bpm that starts on a downbeat at 0 s and runs
SECONDS, fading out over the last 1.5 s) and the effects every scene can use: whoosh (a scene
changes), pop (a card lands), hit (a stamp or a claim), tick (a key types), ding (the right
answer) and buzz (something fails). The reach diagnosis of 13 Nov 2026 found every look v4 video
carried the narration alone.
"""

import sys
import wave
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "src"))
from channel_os.brand.sound import SR, _filter, _hat, _keys, _kick, _Mix, _snare, _sub, _swell, _time  # noqa: E402

SEED = 17


def bed(seconds: float, rng: np.random.Generator) -> np.ndarray:
    mix, beat = _Mix(seconds, rng), 60 / 90
    chords = ([45, 57, 60, 64, 67, 71], [41, 57, 60, 64, 65], [48, 55, 59, 60, 64], [43, 55, 59, 62, 64])
    bar = 0
    while bar * 4 * beat < seconds:
        chord, at = chords[bar % 4], bar * 4 * beat
        for hit, gain in ((0.0, 1.0), (2.5, 0.5)):
            for note in chord[1:]:
                mix.add(_keys(note), at + hit * beat + rng.uniform(0, 0.012), 0.3 * gain, rng.uniform(-0.4, 0.4))
        mix.add(_sub(chord[0] - 12, 1.9 * beat), at, 0.5)
        mix.add(_sub(chord[0] - 12, 1.2 * beat), at + 2.5 * beat, 0.4)
        for b in (0, 1.5, 2.5):
            mix.add(_kick(), at + b * beat, 0.6)
        for b in (1, 3):
            mix.add(_snare(rng), at + b * beat + 0.01, 0.45)
        for eighth in range(8):
            swing = 0.05 * beat if eighth % 2 else 0.0
            mix.add(_hat(rng), at + eighth * beat / 2 + swing, 0.45 if eighth % 2 else 0.75, 0.3)
        bar += 1
    return mix.render(room=1.5, wet=0.18, tone=5600, fade=1.5)


def whoosh(rng: np.random.Generator) -> np.ndarray:
    t = _time(0.45)
    air = _filter(_filter(rng.standard_normal(len(t)), 500, high=True), 4200)
    env = np.sin(np.pi * np.clip(t / 0.45, 0, 1)) ** 3
    return air * env * np.linspace(0.6, 1.0, len(t))


def pop(rng: np.random.Generator) -> np.ndarray:
    t = _time(0.14)
    f = 380 + 620 * np.exp(-t * 40)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 30)


def hit(rng: np.random.Generator) -> np.ndarray:
    t = _time(0.7)
    body = _kick(0.7, 40) + _sub(33, 0.7) * 0.8
    crack = _filter(rng.standard_normal(len(t)), 1800, high=True) * np.exp(-t * 28) * 0.5
    return body + crack


def tick(rng: np.random.Generator) -> np.ndarray:
    t = _time(0.03)
    return _filter(rng.standard_normal(len(t)), 2500, high=True) * np.exp(-t * 180)


def ding(rng: np.random.Generator) -> np.ndarray:
    return _keys(84, 1.1) + _keys(91, 1.1) * 0.5


def buzz(rng: np.random.Generator) -> np.ndarray:
    t = _time(0.35)
    tone = np.sign(np.sin(2 * np.pi * 110 * t)) * 0.5 + np.sign(np.sin(2 * np.pi * 116 * t)) * 0.5
    return _filter(tone, 1400) * _swell(len(t), 0.01, 0.12)


EFFECTS = {"whoosh": (whoosh, 0.35), "pop": (pop, 0.5), "hit": (hit, 0.75), "tick": (tick, 0.25),
           "ding": (ding, 0.45), "buzz": (buzz, 0.4)}


def write(path: Path, audio: np.ndarray, level: float) -> None:
    audio = audio / max(1e-9, np.abs(audio).max()) * level
    if audio.ndim == 1:
        audio = np.stack([audio, audio])
    with wave.open(str(path), "wb") as wav:
        wav.setnchannels(2)
        wav.setsampwidth(2)
        wav.setframerate(SR)
        wav.writeframes((audio.T * 32767).astype("<i2").tobytes())


def main(seconds: float, out: Path) -> None:
    out.mkdir(parents=True, exist_ok=True)
    write(out / "bed.wav", bed(seconds, np.random.default_rng(SEED)), 0.8)
    for name, (make, level) in EFFECTS.items():
        write(out / f"{name}.wav", make(np.random.default_rng(SEED)), level)
    print(f"bed {seconds:.1f} s and {len(EFFECTS)} effects in {out}")


if __name__ == "__main__":
    main(float(sys.argv[1]), Path(sys.argv[2]))
