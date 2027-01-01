"""Record an optional offline voice-over. Never runs in the app or calls its speech service."""

import json
import re
import sys
from pathlib import Path

import soundfile as sf
from kokoro_onnx import Kokoro


def starts_for(model, text, lang, sounds):
    # Most spaces survive the pronunciation pass. For a liaison like "in the"
    # use the phoneme length of the prefix to locate the join in the audio.
    starts = [s.start for i, s in enumerate(sounds)
              if s.phoneme != " " and (not i or sounds[i - 1].phoneme == " ")]
    words = text.split()
    if len(starts) == len(words):
        return starts
    voiced = [s.start for s in sounds if s.phoneme != " "]
    offsets = [len(model.tokenizer.phonemize(" ".join(words[:i]), lang).replace(" ", ""))
               for i in range(1, len(words))]
    return [voiced[0], *(voiced[i] for i in offsets)]


def spoken_text(quote, pronunciations):
    # The caption and the action still use the original spelling. Keep one
    # word per hint so each start maps back to the same printed word.
    text = quote.replace("“", "").replace("”", "").replace("’", "'")
    text = re.sub(r"(?<!\w)'|'(?!\w)", "", text)
    text = re.sub(r"\b(Mrs?)\.(?=\s+[A-Z])", r"\1", text)
    text = re.sub(r"\w+", lambda m: pronunciations.get(m[0], m[0]), text)
    return re.sub(r"[,;:]$", ".", text)


def record(sheet, output, models):
    edit = json.loads(sheet.read_text())
    pronunciations = edit.get("pronunciations", {})
    if any(not key.isalpha() or not value.isalpha() for key, value in pronunciations.items()):
        raise ValueError("Use single-word pronunciation hints")
    model = Kokoro(str(models / "kokoro-v1.0.onnx"), str(models / "voices-v1.0.bin"))
    if not model.has_timings:
        raise ValueError("Use the model-files-v1.1 export with phoneme durations")
    output.mkdir(parents=True, exist_ok=True)
    recordings = []
    voice = edit["voice"]
    lang = "en-gb" if voice.startswith("b") else "en-us"
    for i, shot in enumerate(edit["shots"], 1):
        quote = " ".join(" ".join(shot["pages"]).split())
        text = spoken_text(quote, pronunciations)
        audio, rate, sounds = model.create_timed(
            text, voice=voice, speed=edit["speed"], lang=lang,
        )
        starts = starts_for(model, text, lang, sounds)
        if len(starts) != len(quote.split()) or any(a >= b for a, b in zip(starts, starts[1:])):
            raise ValueError(f"Check word timing for {quote!r}")
        duration = len(audio) / rate
        print(f"{i:02}  {duration:5.2f}s  {quote}", flush=True)
        sf.write(output / f"{i:02}.wav", audio, rate)
        recordings.append(dict(quote=quote, duration=duration, starts=starts))
    (output / "voice.json").write_text(json.dumps(recordings, indent=2))
    print(f"Reading: {sum(r['duration'] for r in recordings):.2f}s")


if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit("Usage: narrate.py EDIT.json WORK_DIRECTORY MODEL_DIRECTORY")
    record(*map(Path, sys.argv[1:]))
