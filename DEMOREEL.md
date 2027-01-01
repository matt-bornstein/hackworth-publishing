# Make a two-minute book reel

Every video, including social clips, must be **16:9 landscape**. Deliver a
**1920×1080 MP4 at 24 fps** with narration and burned-in captions, plus the
matching `.srt`. Record the actual Hackworth shelf and performances in
widescreen. Never crop, stretch or pad a vertical recording to fit. Don't
substitute illustrations, a slideshow, another renderer or adaptation footage.
Reference edits: [Peter Pan](scripts/demoreel/peter-pan.json) and
[The Tale of Peter Rabbit](scripts/demoreel/peter-rabbit.json).

## 1. Choose the moments

Start from the repo root with Node 22.13+ and `npm ci`. The current
[collection](src/collection.ts) has six book IDs: `gatsby`, `leagues`,
`time-machine`, `amontillado`, `peter-pan` and `peter-rabbit`. A **visit**
is one continuous scene in the app.

```sh
npm run demoreel -- list peter-pan                  # visits in reading order
npm run demoreel -- list peter-pan peter-pan-4-6    # exact words of one visit
```

Make the selections yourself. Use your knowledge of the book, the visit list,
the bundled text and the book's staging notes. If unsure, search the web for
memorable lines and turning points **in the book**. Treat results as leads:
verify every quote, speaker and action against this edition. Never narrate a
summary, a chapter label or a film-only line.

- **0:00–0:05:** let the shelf pull the book forward, show the cover, open to
  the title page and Contents side by side, then zoom into the first chapter.
  The recorder does this for you.
- **0:05–1:55:** start with the actual first words in the opening scene. Then
  cut together about 16–19 excerpts **including** that opening. Start with
  roughly 12–21 words per shot. Pick lines that land without extra explanation.
- **1:55–2:00:** end on the cover and put the book back. This loops to the
  same shelf. No extra title cards or credits over the action.

Shortlist more scenes than you need. Look in the beginning, middle **and** end
for a great line, a surprise, a physical stunt, a striking place and an emotional
turn. Note the setting, characters, visible change and payoff for each. Alternate
wide reveals with faces, motion with stillness, light with dark. Drop repeats.
For a short story with few visits, use different beats and angles within a visit.
Favor cause → reaction over a tour of chapter numbers. End on an image or line
that answers the opening. Respect any spoiler limits in the request.

For example, *Peter Pan* cuts from Hook's missing arm to the ticking crocodile,
from Tink's confession to the call for applause, and from the duel to grown-up
Wendy. Her “I grew up long ago” answers “All children, except one, grow up.”
The window and stars give the last line room to fade. That's 18 different
visits in nine chapters, 290 words and about 92 seconds of speech.

*The Tale of Peter Rabbit* uses 18 excerpts from 15 visits in one unnumbered
tale. The gate appears twice at rabbit height: first Peter slips in wearing
his blue jacket, then he races out without it. The tool-shed gets three cuts:
the plunge, the sneeze and the window leap. Four names open the reading;
only the three sisters get supper.

## 2. Write a shot sheet

Save `scripts/demoreel/<book-id>.json`. To reproduce either reference edit,
use its existing sheet. For a new book, here's a valid **first shot**; add
the rest of the montage before timing it.

```json
{
  "book": "gatsby",
  "voice": "am_michael",
  "speed": 0.9,
  "shots": [
    {
      "visit": "west",
      "pages": [
        "In my younger and more vulnerable years",
        "my father gave me some advice",
        "that I’ve been turning over in my mind ever since."
      ]
    }
  ]
}
```

Each `pages` entry is one caption. Favor one centered line of up to about
55 characters. Break at a natural phrase with `\n` if a second line is needed.
`check` measures the actual lettering against the safe width. Together the captions
must match one **unique, uninterrupted** run of whole words in that visit,
including case, curly quotes and punctuation. Cross paragraph boundaries
freely, but start a new shot at a scene change. Don't splice words to make
a quote work. Use the actual IDs from `list`, not inferred chapter numbers.

## 3. Prepare the tools and voice

Use FFmpeg and ffprobe (tested with 6.1, including `libx264`, `minterpolate`
and `loudnorm`), Chromium with WebGL 2, and Python 3.12 with pip 22.3+.
In a separate terminal start the development app on **127.0.0.1:4397**.
`dev` prints the book artwork first. Reuse an existing server on that port
if it's serving this checkout. Don't use `preview`: the recorder needs Vite's
development modules.

```sh
env -u ELEVENLABS_API_KEY -u DATABASE_URL -u DATABASE_URL_UNPOOLED npm run dev
```

Run the remaining commands from the repo root in one shell. Keep media,
models and the virtual environment outside Git. Choose a fresh work directory
per edit. Use an installed Chrome via `CHROME`, or, with it unset, install
the matching browser with `npx playwright-core install chromium`.

```sh
BOOK=peter-pan  # or peter-rabbit
SHEET="scripts/demoreel/$BOOK.json"
WORK="$(mktemp -d "/tmp/$BOOK-reel.XXXXXX")"
echo "$WORK"
npm run demoreel -- check "$SHEET"

# Once per machine. Use release v1.1, even though the filenames say v1.0:
# the earlier ONNX export doesn't supply timings.
VOICE=/tmp/reel-voice
MODELS=/tmp/voices
python3 -m venv --without-pip "$VOICE"
python3 -m pip --python "$VOICE/bin/python" install kokoro-onnx==0.7.0 soundfile==0.14.0
release=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.1
curl -fL --create-dirs "$release/kokoro-v1.0.onnx" -o "$MODELS/kokoro-v1.0.onnx"
curl -fL --create-dirs "$release/voices-v1.0.bin" -o "$MODELS/voices-v1.0.bin"
```

The reel uses a **separate offline voice-over**, not the app's paid narrator.
The recorder blocks `/api/narration` and doesn't need a key. Pick a suitable
English Kokoro voice (e.g. British `bf_emma` or American `am_michael`). Both
references use `bf_emma`: `0.86` for Barrie, `0.93` for Potter. Listen for
names, numbers and comic timing. For tricky words, add a top-level
`"pronunciations": { "Kertyschoo": "Kertishoo" }`. Use one alphabetic word
per spelling, matching case. Only the voice sees the hint; the caption,
word timing and action still refer to the printed word.

If using a separately cleared recording instead, skip Kokoro and `narrate.py`.
Supply `01.wav`, `02.wav`, … plus `voice.json` in `WORK`: an array in shot
order of objects with `quote` (single spaces), `duration` (seconds) and
`starts` (one time in seconds per whitespace-delimited word, relative to
each WAV, not the finished reel).

**Choose a capture preset before `plan`** and keep it for the entire edit:

- Native (default): 1920×1080 at 24 fps.
- Software WebGL (Linux with Chrome and Mesa): record 1280×720 scene frames
  at 8 fps for *Peter Pan* or 12 fps for *Peter Rabbit*. Interpolate only
  within each shot and scale to 1920×1080 before lettering. Add `"native": true`
  to fast action shots to capture all 24 frames/s without changing any edit
  points (see the watering-can plunge and the duel). Both shelf shots always
  use 1920×1080 at 24 fps.

```sh
export REEL_FPS=24
# For software WebGL, uncomment the next two lines:
# export CHROME="$(command -v google-chrome)"
# export REEL_FPS=8 REEL_GL=gl LP_NUM_THREADS=2  # use REEL_FPS=12 for peter-rabbit
"$VOICE/bin/python" scripts/demoreel/narrate.py "$SHEET" "$WORK" "$MODELS"
npm run demoreel -- plan "$SHEET" "$WORK"
```

`plan` fits the **recorded** lines into 110 seconds, with 5–10 seconds per
shot and at least 0.4 seconds of breathing room. It never trims a word.
If over budget, shorten an excerpt at a clause or remove a shot. If there is
too much dead air, add a beat. Re-record and re-plan until the cuts work.
Rebreak any flashing captions. Lock the words, order, voice and frame rate
before rendering: changing them can move *every* cut.

## 4. Shoot, edit and deliver

```sh
npm run demoreel -- shelf  "$SHEET" "$WORK"
npm run demoreel -- scout  "$SHEET" "$WORK"
# Inspect the start, middle and end of each shot in $WORK/scout/NN/.
# Adjust the camera, scout again as needed, then:
npm run demoreel -- record "$SHEET" "$WORK"
npm run demoreel -- cut    "$SHEET" "$WORK"
npm run demoreel -- finish "$SHEET" "$WORK"
```

`shelf` operates the real binding and captures the composited browser.
`record` opens the book through **Next**, uses the app's own scene loader,
and advances its WebGL performance by the spoken word times. Only the
recording tab gets a camera controller. Capturing one rendered frame at a
time keeps slow computers from dropping lines. `scout` stills are **not**
the footage. A WebGL or stage failure must be fixed before recording.

On software WebGL a few seconds of footage can take many minutes to render.
Use a persistent terminal, keep the app running and avoid edits that trigger a
Vite reload. Each progress line shows the shot, frame and target count. After
an interruption, start again at the incomplete shot using the retake syntax
below. You can `cut` finished shots while other shots are recording.

- **Camera:** omit `camera` for the normal entrance. `scout` prints that
  view as `[x,y,z,lookX,lookY,lookZ,fov]` in meters, Y up, vertical degrees.
  Use `"camera": [[...], [...]]` for a steady push or track; waypoints are
  equally spaced in time. Compose for the whole width: show both sides of
  a conversation or leave space ahead of a moving subject. Keep faces and
  action above the lower-third captions. Check the top and both edges for
  clipping throughout a move. If the subject looks small, narrow the field
  of view or move closer in the app, then scout again.
  For overlapping action, try moving up and around the actors. In the duel,
  looking down over Peter's shoulder separates the blades from the faces.
  Use `gamma` from 0.5 to 2 only as needed; above 1 lifts dark shots.
- **Sound:** the editor ducks the backing under each reading. It renders
  Peter Pan's music and effects and Peter Rabbit's [phrase cues and outdoor
  air](src/volumes/peter-rabbit/audio.ts) from the app. Only sounds in the
  selected passage play, even when a visit spans multiple shots.
  For any title, optionally place `overture` at the root or `music` on a shot,
  e.g. `"music": [["wind", 2, 65]]`. Each entry is `[part, bars, peak in
  thousandths, optional zero-based first bar]`. Choose from the app's
  [instruments](src/volumes/peter-pan/audio/render.ts) and
  [tunes](src/volumes/peter-pan/audio/music.ts). Music can bridge a cut.
- **Retakes:** `scout`, `record` and `cut` accept one-based shot numbers
  after `"$WORK"`, e.g. `npm run demoreel -- record "$SHEET" "$WORK" 5 9`.
  After changing a camera or enabling native capture, record and cut those
  shots again. For just a grade or caption rebreak, recut them. For just a
  music change, run `finish` again. Always finish after the last edit. Use a
  fresh `WORK` for a changed reading or capture grid to avoid stale frames.

Watch `$WORK/$BOOK-demoreel.mp4` with sound and again muted at small size.
Check the shelf opens the right book, the first sentence is intact, each
reveal lands on the spoken words, the captions are readable, and the ending
loops. Retake any stutter, black bars, distorted motion or obstructed action. Check the
voice is clear over the effects, no words clip at edits, and no loading UI
or broken frames slip in. `cut` rejects source frames that aren't 16:9.
`finish` checks every clip and the master for 1920×1080 square pixels
(display aspect 16:9, no rotation), 2,880 H.264 frames in total and a
two-minute 48 kHz stereo AAC track. Check the export, decode the whole film
and sample every three seconds to see the visual mix:

```sh
ffprobe -v error -show_entries stream=codec_name,width,height,display_aspect_ratio,sample_aspect_ratio,r_frame_rate,nb_frames,duration,sample_rate,channels:stream_tags=rotate:stream_side_data=rotation \
  -of json "$WORK/$BOOK-demoreel.mp4"
ffmpeg -v error -xerror -i "$WORK/$BOOK-demoreel.mp4" -f null -
ffmpeg -v error -i "$WORK/$BOOK-demoreel.mp4" -vf 'fps=1/3,scale=320:180,tile=5x8' \
  -frames:v 1 -y "$WORK/contact.png"
ffmpeg -hide_banner -nostats -i "$WORK/$BOOK-demoreel.mp4" -vn \
  -af 'ebur128=peak=true:framelog=verbose' -f null -
```

The mix targets −15 LUFS with headroom for AAC. Investigate any clipping.
To check that the music hasn't masked any words, transcribe the **finished
MP4** locally without giving the recognizer the script. For Peter Pan, three
shots at a time worked well. Compare with the SRT, ignoring punctuation and
number formatting (e.g. “second” vs “2nd”). Listen back to any discrepancies.

Share the MP4 and `$WORK/$BOOK-demoreel.srt` as separate artifacts (e.g.
under `/opt/cursor/artifacts/` on a cloud agent). The MP4 already contains
the captions; don't display the SRT over them a second time. Credit the
[edition](public/NOTICES.txt) and voice, check rights before distribution, and don't post to
social media unless asked. Commit the reusable shot sheet, not generated media.
