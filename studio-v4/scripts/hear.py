r"""Listen to a narration the way a viewer would: transcribe each line with no hints.

    uv run --no-project --python 3.12 --with faster-whisper --with soundfile --with numpy ^
        python studio-v4/scripts/hear.py studio-v4/public/java/<id>/narration.wav ^
        studio-v4/public/java/<id>/timeline.json

Prints "<line id> | <what was heard>" for every line of the timeline narrate.py wrote. Compare
it with the script's `say`: Kokoro sometimes says a word wrong ("Bytecode" at the start of a line
was heard as "Light code", a lone "A" is read as the article), and the fix is a reworded line.
"""

import json
import sys

import numpy as np
import soundfile as sf
from faster_whisper import WhisperModel


def main(wav: str, timeline: str) -> None:
    lines = json.load(open(timeline, encoding="utf-8"))["lines"]
    audio, rate = sf.read(wav, dtype="float32")
    model = WhisperModel("small.en", device="cpu", compute_type="int8")
    for line in lines:
        part = audio[int(line["start"] * rate):int(line["end"] * rate)]
        n = int(len(part) * 16000 / rate)
        at16k = np.interp(np.linspace(0, len(part) - 1, n), np.arange(len(part)), part)
        segments, _ = model.transcribe(at16k.astype(np.float32), language="en")
        print(line["id"], "|", " ".join(s.text.strip() for s in segments))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
