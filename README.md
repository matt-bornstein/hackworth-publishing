# Hackworth Publishing

Walk through six public-domain works in your browser. Every book includes its full text. Listen to the reading, follow the text or wander off on your own. You’re an unseen observer: the actors address each other, never the camera.

**Try it:** [Run the app locally](#run-locally). Select the green cover of *The Tale of Peter Rabbit* at the right end of the shelf and open it. Choose **Next** to start under the fir-tree, or **20 scenes → The gooseberry net** to join the chase. Pause and walk up to see which button is caught. **Repeat scene** (L) replays the action from your current viewpoint.

## Bookshelf

The shelf has 91 contents entries, including the epilogue to *The Time Machine* and the unnumbered tales by Poe and Potter. Each of the 681 scene visits has its own action script, even when the story returns to the same room. Across the six books, 12,390 cues tie movement to specific passages. The title links below open each book’s casting notes, which distinguish descriptions in the text from design choices.

| Edition · casting notes | Author | Contents entries | Scene visits | Narrator |
| --- | --- | ---: | ---: | --- |
| [The Great Gatsby](src/story/CHARACTERS.md) | F. Scott Fitzgerald | 9 | 91 | Eric |
| [Twenty Thousand Leagues Under the Sea](src/volumes/leagues/CHARACTERS.md) | Jules Verne | 46 | 263 | Bill |
| [The Time Machine](src/volumes/time-machine/CHARACTERS.md) | H. G. Wells | 17 | 105 | George |
| [The Cask of Amontillado](src/volumes/amontillado/CHARACTERS.md) | Edgar Allan Poe | 1 | 9 | Callum |
| [Peter Pan](src/volumes/peter-pan/CHARACTERS.md) | J. M. Barrie | 17 | 193 | Lily |
| [The Tale of Peter Rabbit](src/volumes/peter-rabbit/CHARACTERS.md) | Beatrix Potter | 1 | 20 | Alice |

The cast and sets interpret the books, not film adaptations. Walk beyond the orchestra into Gatsby’s gardens or explore the passages between the Nautilus’s cabins. Each visit hides a different working miniature off the main path. Look at it up close to see its title and a short joke. These additions to the staging are never read aloud.

## Explore

Select a spine or exposed cover to pull the book forward. The camera backs up without resetting your view of the shelf. Drag the book to turn it, select the cover again to open it, or choose **Put back**.

In **Contents**, select a chapter title to start that chapter, or select its **scene count** (for example, **8 scenes**) and choose a scene by name. The reading and action start together at that scene’s first passage. Use the range buttons or left/right arrows for longer books. **Next** always starts the book at the beginning.

Within the scene list, use up/down arrows or Home/End to browse and Enter or Space to start. Close the list with **×** or Esc to stay on the same page.

- **Shelf:** Drag the shelf, bookends or shelved books to rotate and tilt the display, or use Shift + arrows. Browse with left/right arrows and select with Enter. Esc returns a selected book; with no book selected, **Reset view**, R or Esc restores the angled overview.
- **Look around:** Move the mouse to turn, press Esc to free the cursor, then click the scene to resume mouse look. If the browser denies pointer lock, moving the mouse over the scene still turns the camera. You can also use left/right arrows or swipe on a touchscreen.
- **Walk:** Use W/A/S/D, up/down arrows or the touch joystick. Hold Shift to move faster. Aim the center dot at the ground and click to walk there, or tap the ground on touchscreens.
- **Find the action:** The compass (G) toggles gold arrows to the current subject. Select the marker to approach it; walking manually interrupts the route. R or **Controls → Reset view** returns you to the entrance without rewinding the action.
- **Pause or replay:** Space pauses and resumes the reading and action while you walk around. **Repeat scene** (L) loops both without moving you. The last passage and pose hold for three seconds before automatic advance or repeat. Pausing suspends the countdown. Manual jumps skip it.
- **Navigate:** Select the setting title for a list of scenes and passage numbers, or use the chevrons or `[` and `]`. Changing scenes turns repeat off. At chapter end, replay with the play button or choose **Next chapter**. **Contents** restores the current book and page; **Exit** and **Finish book** return to the shelf.
- **Display and sound:** C toggles captions, M toggles sound and F switches full screen where supported. With sound off, the action follows a local caption clock even when captions are hidden.

Use a browser with hardware acceleration and WebGL 2 for the 3D performances. Without WebGL 2, the shelf, narration, captions, chapter navigation and passage selection still work.

### Read along

During playback, choose **Text** (the open book) or press **T**. The panel shows the entire current chapter, with numbered scene titles at the same breaks used by the stage. The panel also works in audio mode and with captions turned off.

Click or tap a passage to play from there, even from pause. The cast and guide jump to that passage without closing the panel or changing your sound setting. Within the same scene you keep your viewpoint. To move without resuming a paused reading, use the player’s slider instead.

Tab to the current passage, browse with left/right arrows, and press Enter or Space to play. **Follow** scrolls just enough to keep the highlight visible. Scrolling and text selection take priority. Switch **Follow** off to browse independently, even after a jump. Close the panel with **×** or **T** without interrupting playback. On desktop, click the scene to resume mouse look.

### Narration

All six books use **Eleven Flash v2.5** (`eleven_flash_v2_5`). Starting a chapter with sound on automatically plays that book’s assigned ElevenLabs voice. No voice prompt or public-site sign-in is needed. These voices are not clones of the authors.

- **Silent reading:** switch sound off before choosing a chapter or **Next**. Opening a book and reading while muted never send passages. Turn sound on to hear narration at your current place.
- **During playback with sound**, short passages go to the Hackworth Publishing server. Only missing clips go to ElevenLabs and use the app owner’s [credits](https://elevenlabs.io/pricing). The player requests the current clip and at most one following clip in the same scene.
- **Generated audio is saved for reuse** with caption timing and numeric word starts when available. Older clips interpolate between caption timestamps without regenerating the audio. Changing the voice, model, settings, source words, caption breaks or audio format produces a new recording.
- If narration is unavailable, the player shows the reason and continues with paced captions, never a device voice. Select **Retry** in the player to reconnect and start ElevenLabs at the current passage.
- **Hear the voice before starting:** select the book and open **About this edition**. The optional sample streams from ElevenLabs’ public voice catalog without sending text or using credits. It is not a passage from the book.

## Run locally

Use Node.js 22.13+ and npm.

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:4397` (or the address Vite prints). No key is required for captions, chapter text or 3D staging.

### Optional narration

For ElevenLabs, [create a key](https://elevenlabs.io/app/developers/api-keys) with Text to Speech access and a suitable credit limit. Set `ELEVENLABS_API_KEY` **on the server only** before starting Vite. Do not use a `VITE_` prefix. Keep the local server private: it uses a simulated reader, not a verified login.

Without `DATABASE_URL`, local development stores generated clips in the ignored `.pglite/` folder. Run only one development server against that folder. Tests use separate databases.

### Build and hosting

`npm run build` renders the binding artwork, type-checks the app and server, builds `dist/` and runs [database migrations](scripts/migrate.mjs) if `DATABASE_URL` is set. To check the build without touching a hosted database, leave `DATABASE_URL` unset. `npm run preview` serves the build and the narration endpoint locally.

For hosted narration, serve [the narration function](api/narration.ts) at `/api/narration` alongside the static build and provide PostgreSQL. The player seeks within short MP3 responses using their timing data. There are no chapter audio files to host.

On Grok Build, bind `ELEVENLABS_API_KEY` under [Apps → App Secrets](https://cursor.com/dashboard/apps/security/secrets). App secrets are not passed to the development VM. A working catalog sample doesn’t establish that live narration is available.

On a public deployment, the free `/api/narration` check issues an eight-hour, signed, first-party HttpOnly cookie for anonymous metering. A verified signed-in reader uses the host’s identity. In both cases the browser computes a SHA-256 proof locally for each passage. The server verifies the book, text and caption offsets against the approved chapter **before every lookup**. Only missing passages are sent to ElevenLabs.

The server stores a fingerprint, audio, timings and creation date in PostgreSQL, not the submitted text, reader details or keys. Recordings have no expiry or public download URL. Concurrent requests for one recording share a generation. Storage failures don’t trigger uncached synthesis.

Each reader may generate up to 18 clips and 5,000 characters per minute. Guests also share limits of 36 clips / 12,000 characters per minute and 1,000 clips / 100,000 characters per hour. Replays from storage don’t count toward these limits. Four provider calls can run concurrently. These limits apply per running server instance and reset on restart. **Set the key’s credit limit in ElevenLabs to cap usage across all instances.**

## Tests and scene rehearsals

`npm test` prepares the artwork and runs the full Node suite. It builds all 681 visits, loads the actual models and checks movement, sightlines, lighting, walkable routes and discoveries. The checks run without a browser, GPU or paid narration. To run a smaller set after `npm ci`:

```sh
npm run press
# Passage timing, jumps, scene breaks and shared script validation
npx tsx --test tests/script-position.test.ts tests/reading-panel.test.ts tests/playback.test.ts tests/rehearsal.test.ts
# Character fitting, distinct appearances across the shelf and reversible costume changes
npx tsx --test tests/portraits.test.ts tests/library-cast.test.ts
# Rehearse the demonstration in Chapter II of The Time Machine
VOLUME_SCENES=time-machine-2-6 npx tsx --test tests/volume-stages.test.ts
# Poe: all nine visits, including the complete cast and mechanical effects
VOLUME_SCENES=amontillado npx tsx --test tests/volume-stages.test.ts tests/amontillado-*.test.ts
# Barrie: all 17 chapters, from the garden to the last spring cleaning
VOLUME_SCENES=peter-pan npx tsx --test tests/volume-stages.test.ts tests/peter-pan-*.test.ts
# Potter: all 20 visits, the painted surfaces, characters, toys and sound cues
VOLUME_SCENES=peter-rabbit npx tsx --test tests/volume-stages.test.ts tests/peter-rabbit-*.test.ts
```

The [shared rehearsal](tests/rehearsal.ts) samples every direction and midpoint, holds the end pose and rewinds. Book-specific tests also check physical interactions on the fitted cast, such as [a glass changing hands on a moving yacht](tests/gatsby-script-actions.test.ts) and [the Psychologist’s finger pressing the lever](tests/time-machine-script.test.ts).

- **Verne, Wells, Poe, Barrie and Potter:** `VOLUME_SCENES=leagues` selects a whole book for `tests/volume-stages.test.ts`. Use comma-separated visit IDs for individual scenes or omit the filter for all 590 visits in `src/volumes/`. This filter does not narrow the book-specific script tests.
- **Gatsby:** `npx tsx --test tests/stages.test.ts` covers all 91 visits and compares connected walkable floor against [the original floor plans](tests/original-stages.json).
- **Art and geometry:** `npx tsx --test tests/bookshelf.test.ts tests/binding-art.test.ts tests/closeup.test.ts` checks the printed bindings, rotation, picking and close-up detail. `SCENE_BUDGET=west,party,leagues-1-1,time-machine-2-6 npm test` adds triangle counts for selected entrances. These are geometry counts, not frame rates.
- **Sources and audio:** `npx tsx --test tests/volume-sources.test.ts tests/volume-scores.test.ts tests/elevenlabs.test.ts tests/narration-*.test.ts` checks the bundled readings, cuts, timing, passage proofs, guest access, limits and caching with simulated provider responses.

After changing text, scene cuts or the way captions are grouped into clips, run `npm run narration:roots`. This regenerates [the approved chapter hashes](server/narration-roots.ts) offline from the bundled texts.

## How it works

For adding or revising a public-domain book, start with [the production guide](AGENTS.md).
To record a narrated, two-minute video of any book in the running app, follow [the demo reel guide](DEMOREEL.md). All reels use **16:9 landscape (1920×1080)**. Shot sheets are available for [Peter Pan](scripts/demoreel/peter-pan.json) and [The Tale of Peter Rabbit](scripts/demoreel/peter-rabbit.json).

### Shelf and rendering

The walnut shelf, two short matte graphite blocks and bindings share a Three.js perspective camera. All closed books draw into **one canvas** with a depth buffer. One continuous texture wraps each spine, including both curved shoulders. The renderer keeps the prints loaded and filters them at the projected size as the shelf turns. If WebGL 2 is unavailable or lost, a software renderer draws the same textured meshes onto a 2D canvas. Picking uses the actual book triangles in either mode.

The supports touch the outer books, leaving a matching band of walnut beyond each block, in front of the rounded spines and behind the deepest binding. The camera allows for the corners of the rotating shelf, then eases back as a book turns toward the reader. The book travels with the camera, keeping its cover close while the shelf recedes. The second click opens its hinged boards. CSS3D projects the woodwork, shadows and open spread, keeping the contents accessible as HTML. The performance engine and each family of settings load separately.

[The collection](src/collection.ts) lists playable editions in shelf order. Each supplies a `Book`, `read` and `about` handlers and an artwork directory containing `cover.webp`, `spine.webp`, `back.webp` and `frontispiece.webp`. Gatsby’s binding is in `public/binding/`. The other designs are original plates in `art/press/`, with type shaped from local fonts or, for [Barrie’s title](art/press/peter-pan.mjs), hand-drawn letterforms. `npm run press` renders them into `public/binding/press/` automatically before development, tests and production builds. New bindings extend the shelf at both ends. If the row overflows, swipe on the empty background or use the arrows for a closer view of the spines.

Render quality is independent of frame rate. The image buffer is sized for the viewport and device limits, with supersampling where possible. Hardware with floating-point color targets gets a local reflection probe and an HDR pass for contact shadows, highlights and color grading. Direct rendering is the compatibility path. Botanicals use distance-based geometry, and a background worker refines up to five nearby performers while keeping the same animated rig, hand attachments and expressions.

Every setting has a shadow-casting sun or moon. Its shadow map follows the reader across the grounds in texel-sized steps, keeping the direction of light fixed. In interiors, at night and under cover, a principal light at a visible fixture also casts real-time shadows. Smaller bulbs, sconces and candles contribute light without a separate shadow map per bulb. The water samples the sky and local spotlight shadows separately from its reflection. In *Gatsby*, watch the candles at dinner in Chapter I or the headlights on the ash road in Chapter VII.

### From a passage to a performance

[The book contract](src/story/books.ts) pairs each score with its chapter text. Gatsby’s `src/story/text.json` contains `[source line, text]` captions grouped by chapter. The other books load their [local JSON](src/volumes/scores.ts) when the binding opens.

[The score](src/story/score.ts) maps source lines to scene breaks and zero-based passage indices. [The clip planner](src/elevenlabs.ts) groups captions at natural pauses without crossing a scene break. [The player](src/speech.ts) follows the recording’s caption and word times or a local clock for silent playback. [The script cursor](src/story/script-position.ts) maps both to a position within the paragraph and a character offset within the chapter. This works even when a paragraph spans several clips or source lines have gaps.

[The production loader](src/world/production.ts) prepares the selected visit at the requested passage, even on a jump into the middle of the action. Gatsby’s scripts live in `src/world/gatsby/`. The [volume library](src/volumes/library.ts) binds the remaining scores to their text sources and lazy-loaded stages in `src/volumes/<id>/`.

Each visit’s [action script](src/world/stage.ts) uses the same text position for the cast, props, guide, changing light and moving obstacles. Rewinding a handoff returns the object to its original holder. Weather, ambient sound and the hidden miniature can continue independently. Stage directions and scene headings never enter the narration.

### Character models

Each book has its own cast in `src/cast/<id>/`. Human performers share a 54-joint rig and movement solver. The [portrait system](src/cast/portrait.ts) sculpts a distinct face and body on an isolated copy of the base mesh, fits hair to the finished skull and tailors clothing to the body. Characters have individual posture, stance and expressions. Minor anonymous extras may use stock models. Animals, machines and nonhuman characters can use their own jointed structures.

The scripts distinguish a role from the person playing it and from that person’s current appearance. A watch officer on one ship need not be the same officer on another. A returning character can age, change clothes or assume a disguise without losing a handhold. The [cross-book tests](tests/library-cast.test.ts) compare actual faces, clothing and hair on stage and check that a costume change reverses with the text.

### The Cask of Amontillado

Poe’s 89 paragraphs play as one continuous story. The [cue sheet](src/volumes/amontillado/PRODUCTION.md) maps 371 directions to nine visits. The two principals share the square with [sixteen carnival performers](src/volumes/amontillado/masque/NOTES.md); the house and catacombs are theirs alone. The courante, chain, falling glass and other sound effects are synthesized locally and follow the reading.

Try **The white web-work**. Walk close to Fortunato as he turns towards the light. His pupils and wet lower lids respond to the scene; the [mouth score](src/volumes/amontillado/articulation.ts) gives each man only his quoted words. Watch how the men exchange the wine. Jump back a few passages to see the broken bottle neck return to its place. In **The seventh tier**, the same controls undo the masonry, lift by lift.

Below ground, fitted stone, bone deposits and salt growths catch the moving light. The HDR renderer samples shadows through a volume of dust, while the direct path retains the same fixtures, surface materials and exposure cues. See the [scan ledger and rebuilding instructions](public/scene/amontillado/CREDITS.md) for the 24 bundled material maps. Their originals are not needed for a build. Like the other performances, this one favors close-up detail over frame rate.

### Peter Pan

The [production book](src/volumes/peter-pan/PRODUCTION.md) follows the Darlings out of the nursery, over London and into Neverland. The same room changes across generations. Visit it at the end of Chapter I and again in Chapter XVII: look for the third bed, the kennel and the face at the window.

In Chapter VI, the boys build a house around Wendy. Its walls, leaf blinds, shoe-sole knocker and hat chimney go up at different words. In Chapters VIII–IX the rising tide covers Marooners’ Rock, and Peter and the Never bird have to find a new home for two eggs. In Chapter XIII, follow the cup from the ledge to Peter’s lips, and the light from Tinker Bell to her tiny room.

There are 114 fitted appearances for 63 characters, plus [15 jointed animal models](src/volumes/peter-pan/FAUNA.md). The [dialogue score](src/volumes/peter-pan/voice/README.md) separates the speaking characters from the narrator, including when one character imitates another. Watch the mouths during the guessing game on the lagoon. At the piano in Chapter XVI, Mary’s hands and the notes of “Home, Sweet Home!” follow the [same score](src/volumes/peter-pan/audio/home.ts).

[Twenty-four new maps](public/scene/peter-pan/CREDITS.md) carry the texture of the reef, moss, tree bark, slate, sand, earth, linen and worn planks. Each of the 193 visits has its own [working clockwork toy](src/volumes/peter-pan/curios/PLAN.md); pause the reading and walk around to watch the gears turn.

### The Tale of Peter Rabbit

Potter’s [illustrations](https://www.gutenberg.org/cache/epub/14838/pg14838-images.html) suggested the shape of the rabbit family, the colours of the vegetables and the sightlines through the garden. [Watercolour washes](src/volumes/peter-rabbit/watercolour.ts) move with the cloth, fur and foliage. In HDR, a fine brown line picks out their edges against the paper grain.

Try **Lettuces, beans and radishes** and look for the robin on the spade. Return after the chase to find one shoe among the cabbages and the other among the potatoes. Follow the path around the shed to the three fallen geraniums. At **Blackberries for supper**, leave the sisters at their bowl and walk through the kitchen to find Peter asleep under the quilt.

The [production book](src/volumes/peter-rabbit/PRODUCTION.md) maps the 308 directions to the text and the [twenty little flower presses](src/volumes/peter-rabbit/curios/PLAN.md) to their scenes. The music, birds and garden sounds are synthesized locally. The four scrapes of the hoe and the strokes of the blade share the same words.

## Environment art

`src/world/estates/`, `interiors/`, `boroughs/`, `grounds/` and `botany/` contain the building, prop and planting models. Repeated details share geometry and materials. The water uses a displaced grid with an animated normal field and a planar reflection; scanned surfaces use separate normal, cavity and roughness channels.

On the walk-up buildings, the wall builder cuts the openings first, then fits the brick or stone courses around them. The roof slates overlap, the gate scrolls and shutter blades are open, and the pier ropes have twisted strands. These details use indexed meshes and repeated casts, so a change in viewpoint or sunlight reveals their depth. For trees, the two closest detail levels use individual leaves and branching twigs. The closest also models bark fissures, knots and roots. More distant trees use lightweight foliage cutouts. This edition prioritizes close inspection over frame rate.

`interiors/heirlooms` and `interiors/collections` add personal belongings after each room's cast and main furniture are in place. The same room can be redressed for a different hour, visitor, or chapter. The train, terminal, lunch counter and garage have their own props in `boroughs/`.

`src/world/wings/`, `coast/` and `journeys/` extend Gatsby’s main rooms, grounds and journeys. The cast is arranged around the original action, with additional people in the surrounding spaces where appropriate. `src/world/curios/` mounts each visit’s moving miniature on a lit stand. Its caption is separate from the narration.

`src/world/patina.ts` adds procedural relief, roughness and pigment to the underlying materials. The six finishes include timber grain, stone aggregate, brushed metal, woven cloth, glaze and leaf veins. The cast has separate microtextures for skin, hair and fabric. These layers use filtered mipmaps for close inspection without carrying full-strength fine detail into the distance.

The middle distance uses three-dimensional landmarks, including the Sound ferry, boathouses, garden walks, rooftop courts, working wharves and farm buildings. Beyond them, `src/world/horizons.ts` curves the location’s matte paintings around the set at different radii. They stay fixed in the world, so they shift against one another as the reader walks. The traveling scenes use moving flats outside their windows. The ten local `matte-*.webp` files use an intentionally nonstandard alpha mask: 0 for sky, 144 for opaque paint, and values above 144 for lights. Keep this channel when editing the paintings; the material uses it to light windows at dusk and at night.

The garden fountain and its radial reliefs, armillary, bench, trunk, suitcase and boater are modeled offline. Their vertex colors include ray-traced ambient occlusion. The optimized `public/scene/grounds.glb` ships prebuilt. To rebuild that file only, install Blender's `bpy` Python package (tested with 5.3.1 on Python 3.13) in an isolated environment and use:

```sh
python art/grounds.py /tmp/grounds.glb
npx --yes @gltf-transform/cli@4.5.1 meshopt /tmp/grounds.glb public/scene/grounds.glb
```

## Sources

The Gatsby chapter text comes from the [public-domain transcription](https://www.gutenberg.org/ebooks/64317). [Eric](https://elevenlabs.io/app/voice-library?voiceId=cjVigY5qzO86Huf0OWal) narrates Nick Carraway’s account directly from the included text.

The supplied Project Gutenberg editions of [Twenty Thousand Leagues Under the Sea](https://www.gutenberg.org/cache/epub/164/pg164-images.html) and [The Time Machine](https://www.gutenberg.org/cache/epub/35/pg35-images.html) supply their narrative text. Each book’s `extract.mjs` reproduces its `text.json` from a local copy of the HTML, excluding front matter, navigation and illustration captions.

Poe’s [The Cask of Amontillado](https://www.gutenberg.org/cache/epub/1063/pg1063-images.html) uses the English transcription produced by Levent Kurnaz, HTML by Al Haines. [The extractor](src/volumes/amontillado/extract.mjs) verifies the edition and preserves every paragraph, including the one-word replies. [Callum](https://elevenlabs.io/app/voice-library?voiceId=N2lVS1w4EtoT3dr4eOWO) narrates the tale.

Barrie’s [Peter Pan](https://www.gutenberg.org/cache/epub/16/pg16-images.html), first published as *Peter and Wendy* (1911), uses the Duncan Research transcription. The [extractor](src/volumes/peter-pan/extract.mjs) checks all 17 chapters and retains all nine song stanzas. The original text includes racial stereotypes. [Lily](https://elevenlabs.io/app/voice-library?voiceId=pFZP5JQG7iQjIQuC4Bku) narrates.

Beatrix Potter wrote and illustrated [*The Tale of Peter Rabbit*](https://www.gutenberg.org/cache/epub/14838/pg14838-images.html) (Frederick Warne & Co., 1902). The [extractor](src/volumes/peter-rabbit/extract.mjs) preserves all 36 paragraphs, joining the four lines of names. The binding and 3D models are original to this edition. [Alice](https://elevenlabs.io/app/voice-library?voiceId=Xb7hH8MSUJpSbSDYk0k2) narrates.

See [notices and material credits](public/NOTICES.txt) and [cast credits](public/cast/CREDITS.md) for sources and licenses.
