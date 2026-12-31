# Hackworth Publishing: how to add a public-domain book

Use this guide when adding a title or revising an existing performance.
Apply the staging and acceptance checks to **every visit**, including short
transitions, flashbacks and returns to the same set.
Read [README.md](README.md) for setup and controls. Keep the existing Vite,
TypeScript and Three.js app. Closed bindings share one canvas; the joinery
and open spread use CSS3D. The performances use WebGL 2.

**A full book is immersive theater.** The reader can walk around every setting,
including returns, journeys and flashbacks. Characters look and act as described
in the book. They play to one another, never to the reader. The reader
is an unseen observer, not a character, a quest participant or the narrator.

**Every new book** needs a distinct, text-driven action script for every visit,
an original cast based on the full text, and the shared reading and playback
controls. Keep reusable guidance here, in the step where it applies. Keep each
book’s character research and scene directions with that book.

**Quality comes first.** The owner explicitly accepts slower frame rates for
movie/AAA-level detail. Build for someone who will walk right up to a face, a
gate, a tree or a table, then turn around and look into the distance.

## 1. Decide what to ship

The shelf holds **playable public-domain editions only**, with the complete
text included. No placeholder books. Each needs a
real binding, all chapters and setting visits, a cast, replayable action, synchronized
narration, captions, chapter text, navigation and optional guides. The
[current shelf](README.md) has **6 books, 91 reading divisions and 681
scripted visits**. *The Great Gatsby*, *Twenty Thousand Leagues Under the Sea*,
*The Time Machine*, *The Cask of Amontillado*, *Peter Pan* and *The Tale of
Peter Rabbit* are in shelf order. Preserve these titles and update counts
in both guides.

Choose a stable slug, independent of shelf position. Confirm that the exact
edition, including any translation, is in the public domain. Read the entire
source in order. Record the edition, chapter divisions, character
descriptions, distinctive places, actions and changes of time. Use the book as
the source, not a screen adaptation. Verify permission to distribute the text,
recording and art separately. Credit sources, narrators, licenses and modifications
in [public/NOTICES.txt](public/NOTICES.txt) and [public/cast/CREDITS.md](public/cast/CREDITS.md)
as applicable. Never substitute invented passages or an unrelated recording.

**Plan media storage before committing assets.** Grok Build limits the
compressed source package to 50 MB. Narration is generated on demand and
cached in Postgres. Do not bundle chapter audio. Estimate the full tree
with `git archive --format=tar.gz "$(git write-tree)" | wc -c`.
Allow headroom for compression differences; Git `export-ignore` alone
doesn't keep tracked files out of the upload.
Keep raw working files out of the deployable tree. For large new media use
approved, stable hosting if necessary; adapt loaders and tests, check CORS and
audio byte ranges, and preserve the existing assets and their quality.

## 2. Make the binding and register the edition

[src/binding.ts](src/binding.ts) defines `Edition`. Keep Gatsby first.
For new titles add the slug to `VolumeId` in
[contract.ts](src/volumes/contract.ts) and the binding, accent color and
imprint to [catalog.ts](src/volumes/catalog.ts). `catalog[id].source` is the
credit link for the included text.
[collection()](src/collection.ts) pairs bindings with books in shelf order.

- `height` and `breadth` are **case height and spine thickness** in binding
  units, not pixels or world meters. The current set ranges from 1398 to 1450
  high and 184 to 296 thick. Vary cloth, illustration and typography.
- Make `spine.webp` a finished vertical print. Keep title and
  author readable on the central panel, clear of the curved shoulders. Provide
  `frontispiece.webp` for the title page. Design boards at the 1000:1450 aspect.
- Draw the cover, back, spine and frontispiece in `art/press/` and register
  the plates in [print.mjs](art/press/print.mjs). The shared
  [jacket](art/press/woodcut.mjs) prints the catalog’s `publisher` on the
  back, separate from the original publication year. Run `npm run press` for
  the WebPs under `public/binding/press/<slug>/`. Commit the print source,
  **not** the generated rasters. Design original artwork for the edition.

Update title-specific copy, counts and credits in `src/main.ts`, `index.html`
and `README.md`. Check the About dialog, browser title, image preload and
audio-only frontispiece. Insert chapter text as text, not executable HTML.

## 3. Preserve the shelf and opening sequence

Reuse [src/shelf.ts](src/shelf.ts), [src/bookshelf.ts](src/bookshelf.ts) and
the hinged `Binding`. Do not replace the book with a cover card or a second model.
Keep the opaque exterior meshes in [book-mesh.ts](src/book-mesh.ts) on those
same hinges. A spine uses one continuous print across both shoulders. Retain
the shared depth buffer, mipmaps and ray picking in the WebGL and software
paths. Do not project closed-book artwork as separate CSS planes.

1. Start slightly pulled back at an angle that shows **all the spines and
   the front cover of the rightmost book** on an off-white background.
   Don't preselect a book or hard-code the last title. Pack the upright books
   both ways from the center on a shared baseline. Short,
   rectangular matte graphite blocks touch the outer books. Keep the same
   generous walnut overhang beyond each block, in front of the spines and
   behind the deepest case. Include `spineRound` when measuring depth.
   Grow the plank with the collection, never on selection.
2. Drag horizontally or vertically to rotate or tilt the whole display
   (Shift + arrows on the keyboard). Keep the printed surfaces opaque and
   stable through a full rotation. Don't composite inside pages through a
   closed binding. Turn the contact shadows with the models, not the wall
   shadows. Reset view, R or Esc restores the angled overview. On overflowing rows, preserve
   swipe-to-browse on the empty background, navigation arrows and keyboard
   browsing.
3. The first click, tap or keyboard activation selects the book directly.
   From any angle: pull the book clear, bring it to the foreground and **turn
   the closed cover toward the reader**. Keep the shelf angle, tilt and pan
   fixed throughout the pull and return. Ease the camera back from that exact
   framing so the shelf looks about 14% smaller while the cover stays large
   and centered. Drag to rotate just that book; clicking the shelf, **Put back**
   or Esc returns it to its slot. Honor a quick second click.
4. Second click: open that same binding. Show keyboard-accessible
   contents. A chapter or **Next** zooms through the page into the corresponding
   world; Next starts chapter one.
   Preserve focus, inert states, reduced motion and the single-page phone layout.
5. Up to nine rows fit a single contents leaf. Longer books use eight rows
   per leaf with range buttons. Keep chapter indices absolute; `reveal()`
   returns the visible row for the entry zoom in `Bookshelf.draw()`. Check the
   sliding window of three ranges and the previous/next arrows. Test long
   titles, keyboard range changes and returning to the final chapter.
6. Keep the chapter title and scene count separate buttons on the same row.
   [The scene picker](src/dialog.ts) lists `book.settings[chapter]` in order,
   even before the reading loads. Browsing must not start playback. Pass
   the chosen scene index through `edition.read` to `go`; after preparation
   use `reading.changes[scene]` for the exact start. Test every scene,
   including unnumbered entries and repeated chapter numbers across parts.

## 4. Register the book, player and production

1. Use `src/volumes/<slug>/`. Export `chapters`, `paragraphCounts`,
   `settings: Visit[][]` and a `Visit` type extending `VolumeVisit<'slug'>`
   from `story.ts`. Register it in [scores.ts](src/volumes/scores.ts).
   Use `venue` for a reusable location and `beat` for the individual visit’s
   action. Keep scenery imports out of the story.
2. Add a verified ElevenLabs profile and free catalog sample
   to [voices.ts](src/story/voices.ts). In [library.ts](src/volumes/library.ts)
   call [edition()](src/volumes/edition.ts) with the score, a dynamic import of
   `./<slug>/stage`, and the `printed` URL. `edition()`
   adds `load()` to each visit in `book.settings`. Pass these bound visits,
   not raw score entries, to `buildStage()`. For lazy printed texts start
   loading when the binding opens and `await book.prepare?.()` before cueing.
   Keep failed loads retryable and one stable book object per title.
   The launcher in `src/main.ts` selects the active book **before** `go`.
   Check `about()` and any title-specific UI, including the
   player label, frontispiece, controls and fallback mode. `Contents` returns
   to the same book and leaf; `Exit` returns to the shelf.
3. `playerFor(book)` in `src/sound.ts` maintains one `PassageReader` per
   book. Use the same playback path for every title.
   Switching between two first chapters must change audio, text, guides, cast
   and scenery. Cancel stale playback/load work. Supply appropriate ambience:
   add a musical figure in [soundscape.ts](src/volumes/soundscape.ts) and
   choose `ambience`, `horizon` and `stand` per visit.
4. Provide `build(s: Stage, v: Visit)` and `curio(s: Stage, root: Group, v: Visit)`
   from the book's `stage.ts`. Both are synchronous after the module loads.
   See [the Wells stage](src/volumes/time-machine/stage.ts) for an example.
   For a large cast and multiple worlds, [Barrie’s `forVisit`](src/volumes/peter-pan/stage.ts)
   loads a compatible pair of set and script modules in parallel. Pass
   the actual working parts from the set builder to the script.
   `build` owns this book's entire cast; reserve `s.company` for walk-ons.
   The shared [production loader](src/world/production.ts) runs the queue,
   mounts the returned miniature and finishes lighting and materials. Don't
   add new books to Gatsby's lookup tables.
   Preserve `Engine.set` cancellation, cleanup and loading recovery.
5. **Use the shared player without a title switch.** [main.ts](src/main.ts)
   supplies the continuous paragraph position and chapter character offset
   on entry, during playback, on seek and on repeat. Install `Stage.script`
   before the set is prepared. A muted chapter starts on the same text
   cursor without requesting audio. No per-book player or timer is needed.

## 5. Score the text, audio and scene visits together

Make a cue sheet first: chapter, source paragraph, phrase anchor, visit ID,
place, light/weather, cast entrances and exits, action and guide target.
For each visit also plan the outlying destinations, a route back to the
action and a passage-specific Easter egg. Keep these design notes out of the
spoken text. A return is a **new visit** even if it shares a builder.

### One source for the chapter, captions and action

- Cover the entire matching edition in reading order. **Never substitute a
  summary.** Verify the chapter and paragraph divisions in a reproducible
  `extract.mjs`, as in [Verne](src/volumes/leagues/extract.mjs). Register
  the resulting `text.json` (an array of paragraph arrays) in `printed`
  in [scores.ts](src/volumes/scores.ts). The offline narration generator
  and rehearsals use those same files.
- Give every division an ordered `{ number, title, part? }` entry and a
  nonempty list of visits. For an unnumbered short story keep one entry
  with `number: '·'` and the story title, as in [Poe](src/volumes/amontillado/story.ts).
  Count prologues, interludes and appendices in
  score order even when the printed numbering differs. Use
  [lineAt(division, paragraph)](src/volumes/contract.ts) (both one-based,
  stride 10,000) for the opening `line` and optional change of focus `turn`.
  Use `<slug>-<division>-<paragraph>` for the visit ID and give it a title
  and `light` (`sun`, `morning`, `dusk`, `blue`, `night` or `rain`). Preserve
  legacy line IDs when editing existing scores; don't copy their numbering scheme.
- [spokenScore()](src/story/score.ts) splits the actual paragraphs into
  captions. Several cues can share one source line. The first cue matching a
  visit’s line sets its cut. Start every division at passage zero and keep
  cuts strictly increasing. `end` is the number of passages. Seek by the
  zero-based **passage index**, not by matching words or estimating seconds.

### Narration and timing

- All titles use **Eleven Flash v2.5** (`eleven_flash_v2_5`). Start narration
  automatically with sound on, without a voice prompt. Select and credit
  a licensed, available narrator suited to the book’s language and tone.
  Don't impersonate the author.
  On failure show the cause and **Retry** inline and continue with paced
  captions. Never fall back to a device voice.
- [planTakes()](src/elevenlabs.ts) groups captions at natural pauses from
  each cut, even on seeks. Request only the current clip and at most one
  ahead within that scene. Never request narration when opening the
  binding or during silent playback. Invalidate stale work on pause,
  mute, seek, exit or source change, including checks still computing proofs.
- Keep `ELEVENLABS_API_KEY` server-only, never in `VITE_*`, request URLs,
  logs or Git. Use `/api/narration` with the signed guest cookie or a
  host-verified reader. No sign-in required for public visitors. Reject
  invalid identities and preserve request bounds and shared guest limits.
  On adding a title or changing text, cuts or take grouping, run
  `npm run narration:roots` and commit the regenerated
  [chapter hashes](server/narration-roots.ts).
- Verify exact passage proofs before cache reads and generation. Cache every
  successful recording in Postgres with caption
  times and available numeric word starts. Share concurrent work and count
  only new generations against the paid budget. Interpolate within recorded
  caption intervals for older clips without word starts; don't regenerate them.
  Never expose an audio listing or store passage text or reader identity
  in the narration cache.

### Chapter panel, seeking and scene breaks

- Reuse [ReadingPanel](src/reading-panel.ts) for every book, including
  audio-only mode and hidden captions. **Text** (T) shows the full chapter
  with a numbered, titled divider at each cut. Never speak these labels.
- **Follow** scrolls only enough to reveal a clipped highlight, including
  wrapped lines. If it goes below the window, reveal it at the bottom.
  Manual scrolling, touch inertia, held keys, dragging and text selection
  take priority without pausing or seeking. Resume after input settles;
  respect an explicit Follow off even after a jump.
- Click, tap or keyboard activation (Tab, left/right, Enter or Space)
  starts playback at that exact cue, even from pause. Keep the panel open,
  honor mute and update the voice, highlight, guide and 3D action together.
  Preserve the viewpoint within a visit; across a cut load the target scene
  at the selected passage, not its beginning. Scrubbing preserves pause.
- After the last clip or silent caption of a scene, [PassageReader](src/speech.ts)
  holds the last highlight and pose for **three seconds** before automatic
  advance or repeat. Pause, dialogs and hidden tabs suspend the remaining
  delay. Manual jumps cancel it. Don't start audio on the next set early.
  **Repeat scene** (L) rewinds the reading and action without moving the
  reader. With repeat off, advance within the chapter; wait for the reader
  to choose **Next chapter** at its end.

## 6. Stage each visit

Use [src/world/stage.ts](src/world/stage.ts) and [src/world/acting.ts](src/world/acting.ts).
Keep the architecture reusable, but give each visit its own cast, blocking,
lighting, props and action as the passage requires.

1. Build in meters, +Y up, X/Z ground. Set `s.inside`, `s.shelter`, `s.music`
   and `s.heightAt` as appropriate before lighting. Set `s.bounds` to
   `[left, right, back, front]`, `s.view(x,z,lookX,lookZ,lookHeight)` and
   `s.block(x,z,width,depth)` for solid footprints, accounting for rotation.
   The eye is 1.588 m above the ground. Leave walkable routes, open doors,
   clear sightlines and a visible subject at entry in portrait and landscape.
2. Put static scenery in `s.fixed`, motion in `s.live`. `s.prepare()` batches
   fixed geometry; don't animate a mesh that will be merged. Register async
   loads in `s.cast`, ambient animation in `s.ticks`, resource release in
   `s.cleanup`. Keep the [loader order](src/world/production.ts): build and
   dress, run attendance for Gatsby, drain `s.company`, require
   nonempty `s.script.cues`, then `curio(s)`, `breeze(s)`, `illuminate(s)`,
   `await s.prepare(line, characters)` and `surfaceDetail(s)`. On a direct
   seek the **first pose** must be at the requested passage. Never sample the
   opening first. Dispose on failure, abort and exit.
3. Set `mark` on actors, `s.point(line,label,x,z,y)` for fixed points and
   `s.follow(line,label,anchor,yOffset)` for moving ones. The latest mark at
   or before the narrated line wins. Give each visit an opening focus and
   change it as attention shifts. The optional gold arrows and edge marker
   should lead to a usable viewpoint, not through furniture or a wall.

### Write a unique, executable action script for every visit

1. Read from this cut up to the next cut or the division’s end. Identify
   who is present, what moves, when contact happens and what changes as a
   result. Include entrances, exits, reactions, object-only scenes, memories,
   illustrated interludes and returns. Never substitute timed talk/listen
   cycles, generic pacing or a loop of gestures for the events in the text.
2. Write original stage directions anchored to the precise phrases that
   describe the action. These are production notes, never displayed or
   narrated. Use **paragraph plus UTF-16 fraction** of the normalized
   paragraph: `19.565` is 56.5% through paragraph 19, not seconds or a
   caption index. [scriptPosition()](src/story/script-position.ts) accounts
   for the space between split cues and returns a fractional source line
   and chapter character offset. For local anchors subtract `division * 10000`.
   Gatsby's sparse IDs have no prefix:
   interpolate `script.progress(line, from, to)` in chapter characters so
   a gap between IDs doesn't skip an action.
3. Implement `Stage.script` (`cues`, `details`, `sample(line, characters)`)
   for the book. Adapt the [ship's log](src/volumes/leagues/log.ts) or
   [blocking tracks](src/volumes/time-machine/blocking.ts) to the score and cast.
   Dispatch by visit, not just venue. Start with the opening paragraph,
   keep anchors strictly increasing and below the next cut, and use them
   to drive motion. The rehearsal checks at least three ordered cues even
   on short visits. Use as many as the action requires.
4. Show **cause, contact, reaction and consequence**. In the
   [demonstration](src/volumes/time-machine/salon.ts), the Traveller guides
   the Psychologist's finger to the lever. The witnesses draw back, the
   candle goes out and the model vanishes. Carry lasting changes into later visits
   and undo them when seeking back before the event.
5. Position moving parents before their passengers and the whole company
   before resolving eye lines. For `actor()` pass a mutable `blocking` with
   distance-driven steps, gesture progress and local grip targets. Select
   the costume before posing. Run `script.actors` before overriding defaults;
   solve partner contact against **this sample’s joints**. Apply `script.details`
   (walk-ons and fittings), then handoffs, effects and moving footprints.
   Read the current sockets from `actorAt(pivot)` after preparation; never
   retain a hand from a discarded rig. When someone exits, switch the guide
   to a visible subject. Never pass the camera to actors.
   The [shared pose solver](src/cast/pose.ts) blends joint solutions,
   plants feet in the world and aligns fingers to a desired grip. See
   [the Barrie company](src/volumes/peter-pan/performer.ts) for a cast
   with different stride lengths, flying poses and changes of age.
6. Derive the full state from the current text position, even on a direct
   seek into an impact. Don't depend on earlier events firing or accumulate
   frame deltas. Run walk-ons and fine motion on the same script cursor.
   In outlying rooms, `pace` and `alternate` in `src/world/acting.ts` play a
   single crossing or exchange between authored cues. Give a participant
   in the story an explicit track instead. Set `stage.exposure` from the
   same cursor when lighting changes during a visit.
   Pause freezes the performance, not the reader’s movement. Ambient
   effects such as weather and the hidden miniature can run independently.

### Floor plans: expand the world, keep the action at human scale

Block the core scene with its furniture and cast first. For expansions aim
for **roughly 4× the entrance-connected walkable area per visit**, not 4×
each dimension or a book-wide average. Compare Gatsby's 91 visits to
[their pre-expansion measurements](tests/original-stages.json); don't
quadruple already expanded sets again.

- **Indoors:** enlarge the main room and open real passages to furnished,
  lit spaces with a purpose. The [Gatsby wings](src/world/wings/plan.ts)
  add a 3.4 m bay and four adjoining rooms; the [lift](src/world/wings/landing.ts)
  opens onto a waiting area and mail desk. Match the layout to the location.
- **Outdoors:** push the walkable boundary beyond the action. Lead the eye
  along paths to places worth visiting, such as a working pier, shop or
  garden pavilion. Distant scenery, empty padding and fenced-off lawns
  don't count. For journeys, connect coaches, stations, decks or side streets.
  Invent plausible spaces and activity consistent with the period and passage.
- **Access:** cut openings in both the walls and the collision plan. Match
  steps, bridges and slopes to `s.heightAt`. Check floor support and clearance
  at knee, eye and head height, including projecting fixtures. Test the way
  out and the [guide route](src/world/routes.ts) back. Moving obstacles must
  update their footprints; a passing car must not close a whole lane forever.

### Cast the passage, not just its speakers

Account for companions, witnesses, servants, musicians, diners, passengers
and drivers. Populate adjoining spaces with people doing appropriate work.
Vary clothing, props, timing and routes. Keep private and deliberately empty
moments quiet: Gatsby’s garden party and the last night on the Sound need
different populations. Don't use a uniform minimum headcount.

Keep conversational groups close and facing one another. When the action
moves, move the same performers and their guide marks with it. See
[the two supper tables](src/world/coast/suppers.ts). Use `sitTalk` or
`sitWeep` for seated beats; don't let a pose change put someone standing on
a chair. Check grips, eye lines, occupied seats and crossing paths throughout
the script. Test direct seeks before, during and after arrivals and departures.

Place principals first. Queue extras with `s.company.push(() => actor(...))`
without guide marks. New volumes supply their own supporting cast;
`attendance(s)` only runs for Gatsby. A headcount at the opening
misses later arrivals. Verify who is present at each entrance and exit,
as in [attendance.test.ts](tests/attendance.test.ts).

### Design a distinct model for each character

Read the **whole book** before designing the cast. Include later descriptions,
flashbacks, disguises, featured walk-ons and figures in illustrations. Start
with the text, use reliable background knowledge or references for gaps, then
infer from the period, setting, species and occupation. Don't copy screen
likenesses. In `src/volumes/<slug>/CHARACTERS.md`, separate the evidence
(`chapter:paragraph`) from your interpretations and note how printed chapters
map to the score. See the [casting notes example](src/volumes/leagues/CHARACTERS.md).

- **Identity:** Give every named, described or featured performer a unique
  face, build, hair or head treatment, wardrobe and way of moving. A hat,
  recolor or scale change is not a new model. Only minor, anonymous extras
  with no described appearance may use stock models. Use purpose-built
  [jointed figures](src/volumes/leagues/life.ts) for nonhuman roles
  where a human rig would misrepresent the text.
- **Registration:** Keep the cast in `src/cast/<slug>/`. Register each
  look once with [`portrait('book:person:look', spec)`](src/cast/portrait.ts).
  Pass the returned key to `actor()` or `makeActor()`. Supply name, donor,
  facial study, motion, hair and wardrobe. The profile controls posture,
  tempo, stance, expression and seated wrist clearance. Build meshes on
  demand. Keep the stable acting role, display label and appearance distinct;
  don't add another switch in shared code for each character.
- **Sculpt:** Supply a new `public/cast/<role>.glb` or reuse a compatible
  skeleton and topology, never another character’s finished look. Isolate
  geometry, inverse bind matrices and materials with
  [fitTemplate](src/cast/fitting/cut.ts). Apply complexion and iris
  detail, then sculpt the skull, facial features and body. Move eyes, lips,
  pivots, expression shapes and normals together. Never mutate a shared rig.
- **Hair:** When reusing a rig, replace its `Hair` mesh and remove baked
  scalp shading.
  Fit the hairline and roots to the **finished skull** before shaping locks
  outward. See the [scalp sampler](src/cast/fitting/scalp.ts).
  Fit hats and scarves around the hair. No floating caps, second haircuts or
  hidden hair underneath bare heads.
- **Wardrobe:** Cut [clothing](src/cast/fitting/wardrobe.ts) to the
  character’s silhouette. Skin sleeves, hems and shoes to the moving joints
  and provide `sit` and `kneel` folds. Attach movable accessories and props
  to their actual pivots or grips without a duplicate fixed underneath.
- **Continuity:** A reused stage mark is not a shared identity. Keep the same
  person recognizable across visits and scales. Preload age, clothing and
  disguise changes; swap at the exact text anchor in either direction.
  Preserve position, path, seat and guide, but resolve hand and head sockets
  on the new rig. Key refinement by appearance, not the underlying body.

For humanoids preserve the 54-joint rig, translation-only bind transforms,
grip sockets, skinned `Face` and `Fabric`, eyes and `blink`, `speak`, `round`,
`smile`, `brow`, `grief` morphs. In `src/cast/`, check `rig.ts`, `surfaces.ts`,
`detail.ts` and `refine.ts` for named parts and indexed, quantized streams.
Export self-contained GLBs with Meshopt compression and WebP atlases. Keep
each refined part below 65,535 **vertices**, preserving weights, UV seams,
normals and morphs. Swap geometry, not actors, at changes of detail.

### One hidden, animated Easter egg per visit

1. Choose a peripheral nook beyond the core action, **outside the original
   bounds** when expanding an existing set. After defining ground height,
   call `s.hideaway(x, z, yaw)` exactly once. It reserves a
   rotated 0.9 × 0.8 m footprint; don't block it again or let another wall,
   planter or moving actor occupy it. Leave the front approach walkable at
   `[x + 1.45 * Math.sin(yaw), z + 1.45 * Math.cos(yaw)]`.
2. In the volume’s `curio()` dispatch by visit, not location. Give every
   return a different moving model, title and joke.
   Make the gag specific to the passage and gentle when the scene warrants it.
   Animate the supplied child group via `s.ticks`; its origin is on the
   0.78 m tabletop, front along local +Z. Check the entire motion fits the
   stand and clears the lamp. Return a short original `{ title, joke }`;
   the [shared stand](src/world/curios/index.ts) supplies the engraved
   plaque and real light.
3. Keep it out of the narration and guide. [The note](src/world/discovery.ts)
   appears only within 2.72 m when the reader looks at the miniature with
   a clear sightline. Check that it stays hidden at entry and behind walls,
   then actually appears from the approach. A reachable desk alone isn't enough.

## 7. Polygon counts and scene detail

Add modeled detail and close-up textures to **every** new or expanded set. Carry the
same quality through adjoining rooms and outlying paths. A higher triangle
count from extra people or the Easter egg alone isn't enough.

Use these **measured references** to size comparable work. Count triangles,
not vertices, files or draw calls. These are quality targets by subject, not
universal minimums or caps. A simple object can be simple. A textured box in
place of a carved facade still fails, even in a ten-million-triangle scene.

- **People:** the original donor rigs measure 35,806–56,521 triangles per base
  performer, 123,962–176,385 close up. The fitted casts in
  [Gatsby](tests/gatsby-cast.test.ts), [Verne](tests/leagues-cast.test.ts) and
  [Wells](tests/time-machine-cast.test.ts) span 68,336–171,134 base and
  221,410–484,302 close up. [Poe’s four principal looks](tests/amontillado-cast.test.ts)
  span 348,384–398,068 base and 604,792–720,738 close up, including
  individual hair, fitted accessories and animated cloth. [Barrie’s 35
  principal looks](tests/peter-pan-leads.test.ts) measure 344,078–629,222
  base and 649,078–1,118,448 close up, including detachable fittings.
  The worker refines up to five nearby actors. Keep animated rigs live when detail
  changes. Do not use a crowd proxy for a lead at arm's length.
- **Props:** a chair is ~17k, telephone ~19k, desk ~52k, leaded lamp ~70k,
  sofa ~115k and bed ~136k. Vehicles run ~89k for the rowboat to ~141k for
  Gatsby's car. Spend geometry on seams, tufting, glass, fittings, spokes,
  tread and working parts, not subdivisions of flat, hidden faces.
- **Miniatures:** the earlier moving models use roughly 15k–63k triangles
  each; [Barrie’s clockworks](src/volumes/peter-pan/curios/PLAN.md) span
  42k–135k including the gear train. Both exclude the stand.
  Batch stationary parts by finish within each moving
  joint. The visual joke should work before the reader sees its caption.
- **Buildings and grounds:** Nick's cottage is ~451k, Gatsby's mansion ~2.24M
  and the paired gate assembly ~420k including instances. Model projecting
  masonry, recessed mortar, open apertures, louvers, overlapping roof courses,
  trim, individual fence pickets, iron scrolls, gaps and beveled paving.
- **Vegetation:** the test tree measures ~911k at 2 m, ~225k at 10 m and
  ~2.6k at 40 m. The two nearest tiers use solid modeled leaves, twigs,
  fissured bark, knots and roots. Save cutout sprays for distant tiers.

Representative desktop entrances (`tests/scene-budget.ts`, rounded millions):

| Visit | All triangles | In view |
| --- | ---: | ---: |
| `lift` · cab and landing | 0.59M | 0.57M |
| `tea` · cottage interior | 2.03M | 1.30M |
| `parlor` · furnished drawing room | 2.96M | 2.35M |
| `train` · connected coaches | 2.51M | 1.94M |
| `avenue` · city street | 5.99M | 2.53M |
| `party` · crowded garden | 12.68M | 5.65M |
| `west` · landscaped waterfront | 11.25M | 6.52M |
| `leagues-1-1` · the Governor Higginson | 2.20M | 1.47M |
| `time-machine-2-6` · A borrowed forefinger | 7.57M | 5.77M |
| `amontillado-1-4` · The madness of carnival | 12.37M | 8.25M |
| `amontillado-1-24` · The deserted palazzo | 3.77M | 3.16M |
| `amontillado-1-75` · The seventh tier | 11.33M | 5.05M |
| `peter-pan-1-1` · the garden and London square | 17.25M | 11.79M |
| `peter-pan-3-30` · A needle for a shadow | 6.31M | 4.75M |
| `peter-pan-4-6` · The second sea | 4.68M | 4.23M |
| `peter-pan-6-94` · the house builders | 13.25M | 9.89M |
| `peter-pan-8-137` · the rising tide | 9.13M | 5.26M |
| `peter-pan-13-4` · Nine equal lengths | 23.59M | 18.65M |
| `peter-pan-13-34` · Between lip and cup | 7.74M | 3.75M |
| `peter-pan-15-71` · the duel on the brig | 12.08M | 9.00M |
| `peter-rabbit-1-1` · the old fir and the sand-bank | 15.16M | 10.84M |
| `peter-rabbit-1-9` · kitchen garden | 11.26M | 3.44M |
| `peter-rabbit-1-18` · tool-shed and garden | 8.06M | 6.61M |
| `peter-rabbit-1-26` · the dipping pond | 10.89M | 3.23M |
| `peter-rabbit-1-36` · supper in the burrow | 7.29M | 6.62M |

`total` counts visible LODs in `fixed` + `live`, multiplying by instance count;
`sets` counts just `fixed`. `inView` is a frustum estimate with base actors,
not pixel visibility or FPS. Compare like-for-like entrances **and** walk-up
detail. If a comparable scene is much lighter, look for missing construction,
plants, props and distant layers. Never pad the count with invisible triangles.

- **Walk-up detail:** judge objects from arm's length, from the side and
  behind. A rail must have space between its bars and a sill must project
  beyond the wall. Check with rays across both a solid part and a gap, as in
  `tests/closeup.test.ts`. See `src/world/estates/mason.ts`, `src/world/grounds/paving.ts`
  and `src/world/botany/crown.ts` for construction patterns.
- **Inside:** dress every interior after blocking. Add at least three distinct
  named arrangements beyond the main furniture per ordinary room visit.
  Gatsby has over 1,000 across 34 such visits. Use `exhibit` and `accent` in
  `src/world/interiors/heirlooms/bench.ts` or `floor` and `mounted` in
  `src/world/interiors/collections/shop.ts`. Give the inhabitants specific,
  period-appropriate possessions even if not named in the text: opened mail
  beside a writing set, a coat on a peg, muddy boots by the door. Include wall,
  tabletop and floor detail. Dress vehicles and covered spaces too.
- **Outside and through windows:** fill the middle distance with real 3D
  landmarks and activity. Layer world-space matte paintings behind them in
  `src/world/horizons.ts`, with parallax, buried edges and lit windows at night.
  `public/scene/matte-*.webp` alpha: 0 sky, 144 body, 196–255 window lights.
  Keep plates beyond 55 m horizontally and inside the 220 m sky. Keep fog
  obscuration below 14% at 40 m. Don't hide an empty world with haze.
- **Close-up textures:** provide UVs, name the stock and preserve its base
  maps. `src/world/patina.ts` adds filtered 512² relief, pigment and roughness
  for timber, mineral, brushed metal, woven, glazed and leaf surfaces. Extend
  it for a new stock; preserve rain, foliage and other `onBeforeCompile` work.
  `src/cast/surfaces.ts` uses 256² microtextures over the portrait atlases.
- **Materials and cost:** use physical materials, consistent UV scale, sRGB
  color, linear normals and roughness/occlusion, fine wear and wetness. See
  `src/world/workshop.ts`, `src/furniture/` and `src/vehicles/`. Use indexed
  meshes, shared buffers, `Mason`'s `closeUp()` and `stamp()`, instancing, spatial
  culling and distance-based LOD. The mansion's ~2.24M triangles use ~455k
  unique geometry triangles. Model offline in Blender where useful (see
  `art/grounds.py`); ship ready-to-load compressed assets. Keep supersampling,
  reflection probes, HDR contact shading and direct-render fallback. Don't
  silently lower quality in response to frame time.

## 8. Real light sources and shadows are mandatory

- Every visit needs the shadow-casting directional sun or moon from
  `illuminate()` in `src/world/atmosphere.ts`. In `src/world/engine.ts` keep
  PCF shadow maps enabled. Keep the sky disk and water glints
  aligned with `s.sun`. Keep `stage.focusShadows` following the reader in
  light-space texel steps so even the farthest paths have detailed shadows.
  Balance ambient and bounce light so silhouettes remain readable.
- Each new volume visit, including outdoor ones, needs **a named local
  shadow-casting fixture in addition to the sky light**. Indoors, under cover
  and in `blue` or `night` light, use exactly one. Check
  `src/world/interiors/practicals.ts` first: shared rooms may already provide
  it. If an overhead fixture is off, use an actual lit table lamp or another
  plausible source.

```ts
// Inside a builder with a modeled pendant at this location and no other key.
s.practical('Reading lamp', {
  at: [-1.1, 2.7, .4], aim: [0, .75, -.6],
  color: 0xffd39b, intensity: 18, range: 7, near: .24,
})
```

`aim` makes a spotlight; omit it for an exposed omnidirectional bulb. Place
the source at the fixture, clear the housing with `near`, and cover both the
actor and receiver. With `parent`, both `at` and `aim` are local. Use `s.lightAt`
for smaller non-shadowed sources. Tie headlights to vehicles, firelight to the
flames and candles to extinguishing cues. Emissive materials, glow sprites,
baked shading and contact patches alone do **not** illuminate the set.

Enable `castShadow` and `receiveShadow` where appropriate, including on
instances and skinned actors. Floors and walls must receive shadows. Match
foliage wind in the depth shader, including clones. Reflective water must
receive shadows on displaced waves, separately from its reflection
(`src/world/ripples.ts`). Verify an unobstructed fixture → actor → receiver
path with rays, as in `tests/lighting.ts`. A roof can block every sky ray.

Check that tapered geometry has finite, nonzero normals at both rows and
columns that collapse to a point. A bad normal in fixed scenery can corrupt
the filtered reflection probe and turn the scene black **after** a good first
frame. See `tests/patch-normals.test.ts` for the awning and pointed deck.

## 9. Acceptance checks

Use Node 22.13+ and `npm ci` on a fresh checkout. Verify using local files
and automated checks. Do not use browser or desktop automation to verify
completion unless explicitly asked. Never take screenshots or record video as proof.

Set `slug` to the **new book’s ID**. `VOLUME_SCENES` accepts comma-separated
book or visit IDs. It filters the volume tour and the volume portion of
`discovery.test.ts`, not the Gatsby tour or book-specific script
suites. Rerun the whole book after integrating the cast and scripts.

```sh
: "${slug:?Set slug to the new book ID}"
npm run press
npx tsx --test tests/bookshelf.test.ts tests/binding-art.test.ts
npx tsx --test tests/story.test.ts tests/narrator.test.ts tests/observer.test.ts tests/reading-panel.test.ts
npx tsx --test tests/volume-sources.test.ts tests/volume-scores.test.ts
VOLUME_SCENES="$slug" npx tsx --test tests/volume-stages.test.ts
npx tsx --test tests/"$slug"-*.test.ts tests/library-cast.test.ts tests/portraits.test.ts
npx tsx --test tests/script-position.test.ts tests/rehearsal.test.ts
npx tsx --test tests/playback.test.ts tests/elevenlabs.test.ts tests/narration-*.test.ts
npx tsx --test tests/closeup.test.ts tests/high-detail.test.ts tests/patch-normals.test.ts
npx tsx --test tests/attendance.test.ts tests/routes.test.ts tests/discovery.test.ts tests/patina.test.ts
SCENE_BUDGET=lift,tea,parlor,train,avenue,party,west,leagues-1-1,time-machine-2-6,amontillado-1-4,amontillado-1-75,peter-pan-1-1,peter-pan-3-30,peter-pan-4-6,peter-pan-6-94,peter-pan-8-137,peter-pan-13-34,peter-pan-15-71,peter-rabbit-1-1,peter-rabbit-1-9,peter-rabbit-1-18,peter-rabbit-1-26,peter-rabbit-1-36 npm test
./node_modules/.bin/tsc --ignoreConfig --noEmit --skipLibCheck --types node,vite/client \
  --target es2023 --module esnext --moduleResolution bundler --allowImportingTsExtensions \
  tests/*.test.ts scripts/narration-roots.ts
env -u DATABASE_URL -u DATABASE_URL_UNPOOLED -u ELEVENLABS_API_KEY npm run build
```

The budget command runs the full suite; add the new visit IDs to the comma
list. Type-check tests separately: `npm run build` excludes them and runs
database migrations if `DATABASE_URL` is set. Use the offline command above
for local builds. `npm run dev` starts the app.

Stage tests inspect geometry; the binding art tests also sample the software
renderer’s pixels in memory. Neither runs a browser or GPU driver. Report
what was actually tested and any missing content.

- **Shelf:** `tests/bookshelf.test.ts` covers the real row, with Gatsby,
  Verne, Wells, Poe, Barrie and Potter at indices 0–5. Update the fixtures and overflow tests when
  adding a book. Test real artwork, touch, keyboard, a quick second click,
  drag vs tap, all four margins, rotation, reshelving, framing from above
  and below, the exposed last cover at startup and reset, and every chapter button.
- **Source and narration:** add the new edition’s counts to
  [volume-scores.test.ts](tests/volume-scores.test.ts). Verify every word,
  caption, cut, change of focus and take against the matching local source.
  Synthetic paragraphs check structure only. Test proofs, caching, word
  timing, silent playback, fallback and inline retry with mock responses;
  never spend credits or send the manuscript to a provider during tests.
- **Playback:** update [reading-panel.test.ts](tests/reading-panel.test.ts)
  and [script-position.test.ts](tests/script-position.test.ts) totals and
  run [playback.test.ts](tests/playback.test.ts) for every title.
  Exercise minimal scrolling, manual overrides, selection versus activation,
  and jumps within and across visits, including from pause and while muted.
  Check both sides of a cut, the three-second hold, pause/resume, repeat,
  cancellation and stale callbacks. Test switching books at the same chapter
  index, setting navigation, next/finish chapter, Contents and Exit.
- **Scripts:** run the [shared rehearsal](tests/rehearsal.ts) on each
  visit's real scene graph. The [volume tour](tests/volume-stages.test.ts)
  and [Gatsby tour](tests/stages.test.ts) check distinct scripts,
  cue order, actual movement, every cue and midpoint, the hold and
  rewind. Use the bundled text for authentic caption lengths.
  Test the **cast and script together** on the bound stage. Compare direct
  entry via `buildStage(visit, line, characters)` with continuous playback
  and reverse seeks. Measure contact on the fitted models: a hand meets the
  glass, a person clears the chair. Check the guide after exits. Verify
  gear, puppet joints, props, walls, collision footprints and lighting
  hold and rewind with the actors. See the
  [contact](tests/time-machine-script.test.ts) and [rewind](tests/leagues-script.test.ts) tests.
  Check both sides of each cue for jumps, not just repeatability at the cue.
  [Poe’s tests](tests/amontillado-script.test.ts) also measure contact with
  the moving stone faces, fingertip clearance and handheld shadow paths.
  [Barrie’s duel](tests/peter-pan-duel.test.ts) tests the hands, swept
  blades and points of contact. [The house bearers](tests/peter-pan-raid.test.ts)
  check the actual skinned cloth against the underside of each moving stave.
- **Cast:** check the full role and appearance inventory against the book’s
  notes. Resolve [reused marks](tests/leagues-cast-changes.test.ts)
  and script-only arrivals to the exact identity and look
  for that passage. Catch a wrong face or fallback uniform even when the
  headcount is right. Compare [head and torso contours](tests/gatsby-cast.test.ts)
  without hats, hair or root scaling. For distinct human designs, compare
  across the whole company: the current studies target at least 2 mm RMS
  separation at the skull and 4 mm at the torso. Document intentional
  likenesses such as clones or a disguise. Test hairline contact, eyelids, speech
  shapes, garment folds, planted feet, unusual anatomy and grip alignment
  through detail swaps and [reverse seeks](tests/time-machine-cast-cues.test.ts).
  Verify one appearance cannot change another’s geometry or materials.
  Include a representative visit in the [cross-book check](tests/library-cast.test.ts)
  and link the edition's casting notes in the README table.
- **Movement:** preserve `src/world/observer.ts` and `src/world/scene-cursor.ts`.
  Keep WASD, Shift, arrow keys and click-to-walk. Desktop
  mouse movement turns the view without dragging, using pointer lock and a
  fixed center dot. Request lock in the chapter gesture before awaiting loads.
  Esc frees the cursor for controls; the next scene click only relocks.
  Preserve denied-lock fallback, touch joystick, swipe-to-look, tap-to-walk,
  reset and audio-only operation without WebGL 2. `src/world/routes.ts`
  uses the current obstacles for click-to-walk and the optional guide.
- **Baseline:** before expanding a core set, record each visit as
  `[reachableM², desktopTriangles, visibleRiggedActors, left, right, back, front]`.
  Use [floorPlan](tests/floor-plan.ts) (20 cm flood from the entrance with
  observer clearance), `budget(stage, false).total` and visible skinned `Face`
  meshes at the opening cue. Keep [the original records](tests/original-stages.json)
  intact. Cover real expansion baselines in `tests/routes.test.ts`. Never
  invent historical figures for a new set or rebaseline against the finished set.
- **Per-visit checks:** use [tour](tests/tour.ts) for purpose-built worlds.
  For an expansion, run [the survey](tests/expansion.ts) against its original
  records. It checks 3.55–4.55× connected area, strictly more triangles,
  detail textures and no loss of opening cast. Both check the discovery's
  footprint, route, floor, sightline and reveal. Extend `tests/discovery.test.ts` to
  exercise motion, scale and unique copy across all books. Report the range
  as well as totals; one oversized location cannot compensate for a small one.
- **Every full visit:** use `tests/stage-environment.ts` to decode real
  assets. Check finite poses, walkable entrances, unobstructed subjects in
  portrait and landscape, indoor paths within 2.6 m of guide targets,
  dressing, horizons, real lights and shadow receivers. Use close-range
  rays to prove relief and gaps. Retain existing books’ narrative and
  geometry regressions; scope special cases rather than weakening checks.
