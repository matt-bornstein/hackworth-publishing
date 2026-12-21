# The Cask of Amontillado · production book

Edgar Allan Poe, 1846. The [source](https://www.gutenberg.org/cache/epub/1063/pg1063-images.html)
is one story, without chapter breaks. In these notes `1:25` means division
one, paragraph 25. The [score](story.ts) has nine visits, 168 captions and
31 narration takes. The [casting notes](CHARACTERS.md) distinguish details
specified by Poe from the staging. The setting is an imagined Italian river
port; neither a city nor the year of the carnival is stated.

## Cue sheet

The bracketed numbers are paragraph ranges, not passage indices. Each
heading links to the corresponding executable directions. Scene titles,
stage business, discoveries and the music are never added to the reading.

1. [A smile for Fortunato](tasting.ts) [1–3]. Morning. Stage the remembered
   intimacy as a tasting. Follow Montresor’s cuff, then Fortunato from 1:2.
   Let the smile outlast the glance. Move from ostentatious appraisal of the
   stones to real concentration at the rim of the glass. The four side rooms
   connect the trades; return by the rose in the marble floor. **A Light
   Remark** is in the bottlery.
2. [The madness of carnival](meeting.ts) [4–23]. Dusk. The two principals
   meet between the masking and silk stalls. Hold the handshake through the
   greeting. Distinguish the three interruptions by their posture, lids
   and the distance between the men. Switch to Montresor as Fortunato takes
   his arm, then fit the silk and draw up the cloak. Cross the canal by
   either bridge; the paired white courses lead back to the arcade. **Excessive
   Warmth** is a second, rather less successful handshake.
3. [The deserted palazzo](descent.ts) [24–25]. Blue hour. No servant takes
   the keys. From the two sconces pass one shaft into Fortunato's grip, bow
   and lead him through the rooms. Follow the second light down the 34
   risers. The steps and the central well share a single floor plan. The
   opening arcade leads back to the empty vestibule and **Standing Orders**.
4. [The white web-work](vintages.ts) [26–43]. The guest stumbles under the
   ribbing. Fifteen coughs in five phrases, then the delay before he answers.
   Switch to the host at 1:37. Take the front bottle from its row, break it,
   share two different toasts and leave the broken neck behind. Cross the
   side aisles to **A Mere Nothing**. Return by the salt-encrusted pier.
5. [The arms of the Montresors](vintages.ts) [44–51]. In the long gallery
   the light catches first the guest, then the gold foot. Follow the pointing
   finger from the foot to the blue field, the crushed coil and the puncture
   in the heel. On the last word of the motto, seek the guest’s
   eyes. Pass casks, puncheons and family remains; catch him above the elbow.
   The side chapels and **The Rebuttal** look back on the heraldic walk.
6. [A sign of the brotherhood](vintages.ts) [52–67]. Under the river. Catch
   a drop from the salt and wipe it on the cloak. The second bottle is a
   different shape and weight. Tip, empty, throw, catch
   and repeat the gesture. Move the guide to Montresor as the trowel appears.
   Fortunato recoils, then leans on his arm under two descending flights.
   The flames fall to coals. Return from **Proper Credentials** by the rails.
7. [The granite recess](recess.ts) [68–74]. Show the heap, the missing
   fourth rampart and the opening. Leave the two coals in the iron rests.
   Follow Fortunato into the three-foot opening and the ironwork at 1:71.
   Take up the last eye of the chain, close the lock and withdraw the key.
   The forecourt has **A Polite Refusal** beyond the portal.
8. [The seventh tier](the-wall.ts) [75–77]. Uncover building stone. The
   first cry is sober; the rattle after four courses is long enough to sit
   down. The seventh comes to breast height. Lift both lights. The screaming
   drives the host back. Feel with the rapier, then with the bare hand.
   Outshout the prisoner. **An Ambitious Echo** is in the opposite aisle.
9. [The last stone](the-wall.ts) [78–89]. Midnight. Complete the side
   stones, leaving a gap at the last lift. Laughter gives way to pleading.
   The guide turns to the aperture. Lift the torch through both rings, swing
   it level, push the butt and draw the wrist back before lowering the arm.
   The light passes through; only the bells answer. Seal, plaster,
   restore the rampart, withdraw. Leave the composition
   to the stone as fifty years pass. **A Silent Movement** waits by the
   far end of the nave. The return route follows the long aisle to the portal.

## Continuity

- [Phrasing](phrasing.ts) resolves exact words to fractional source lines.
  The [mouth score](articulation.ts) assigns the 681 spoken words to the
  right speaker and maps 252 distinct words to visible pronunciations.
  Round the lips in anticipation of a vowel, hold a closure through a
  plosive and rest through each narrative attribution. These are authored
  within the player’s word intervals, not captured from the recording.
  Neither man addresses the observer, including on the opening “you”.
- [Duet](direction.ts) sets both routes before posing. The two gazes use
  the same pair of socket centres. The eyes find a subject before the head
  turns. [Iris, eyelid and skin details](../../cast/amontillado/dermis/README.md)
  follow changes of expression and light. Contacts are solved on the fitted
  bodies. The [two grips](grip.ts) let the second hand close around the
  narrow neck of the bottle before the first slides away. On the throw,
  follow the neck's rotation briefly, clear the belly and return to
  meet the descending handle. The [glass checks](../../../tests/amontillado-wine.test.ts)
  sample the fingertips, signet and face throughout the spin.
- The [props](props.ts), fuel, occlusion and [air](air.ts) follow those poses.
  The [music and effects](audio.ts) follow the same text; seeking past an
  event doesn't replay a backlog of impacts. The quay players and synthesizer
  share the [written score](audio/score.ts). Within each strain, bowing and
  fingering follow reading time; the sound keeps its own tempo to avoid
  bending the pitch when narration slows.
- In [the last three visits](masonry.ts) the granite is 1.2192 m behind a
  0.9144 m opening. The two staples are 0.6096 m apart. The eleven courses
  are 0.19 m high, leaving a real opening between two closers. The text
  compresses long stretches of work into a few words. [Work](work.ts)
  interpolates the lifts in those intervals, preserving the pauses and
  recovering the same object positions in reverse. The mason sweeps a
  low bank of bones clear of the stores, then sits on that same bank.
- `node src/volumes/amontillado/extract.mjs /path/to/pg1063-images.html`
  reproduces the [text](text.json). Only the direct body paragraphs are
  included. The edition fingerprint is for normalized UTF-8 text, not the
  surrounding HTML. See the [material ledger](../../../public/scene/amontillado/CREDITS.md)
  to rebuild the scan-derived plates independently of the binding press.

## Rehearsal

The [bound performance checks](../../../tests/amontillado-script.test.ts)
compare direct entry, forward playback, a held pose and a reverse seek
in every visit. They also straddle the action cues, measure both grips
against the glass, test the moving palms against the stone surfaces and
trace the light from the flambeau through a face to a shadow receiver.

At the [desktop entrances](../../../tests/scene-budget.ts) the nine sets
have 124.76–867.44 m² of connected walkable floor and 3.77–12.37 million
triangles per visit. Summed across visits: 2,134.92 m², 78.95 million
triangles and 34 actor appearances. Returns count again. These are scene
measurements, not simultaneous memory use, frame rates or unique floor area.
