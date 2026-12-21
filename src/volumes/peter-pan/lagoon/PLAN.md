# The Mermaids’ Lagoon — marks in metres

`import { lagoon, seaLevel, lagoonGround } from './lagoon'`. `lagoon(s,v)` sets
the stage and returns `{ sea, ground: lagoonGround, fork, splash, wake }`.
`sea` is the live Three Water (mean level at `sea.position.y`). Use
`seaLevel(v,p)` where **p is local** paragraph + fraction, NOT the line ID;
this also works before the set has sampled. `lagoonGround(x,z)` is the rock /
seabed / beach height, identical to `s.heightAt(x,z)`, independent of tide.
`fork` is a **world XYZ tuple**, the seat of the original nest.

- Facing upstage (−Z), west is left (−X), east right (+X). Bounds X ±14,
  Z −13…+13. Default eye on the raised reef at XZ (0,6.8), looking at
  (0,.62,0). Move `s.view` for the boat / swimming heads / Never bird, e.g.
  (−4.6,5.8) looking at (−4.6,.45,0), (5.5,5.8) at (6,1.4,−1.35).
- Marooners’ Rock centred (0,0), clear in **all** directions to radius
  2.8. Top Y=0 in the middle (r ≤ 1.05), gently rounded down to −.09 at
  2.35 then to −.40 at r=2.80. Use `ground` for planted feet, stave, etc.
  Low water Y=−.40 ch.7/8 until 8:137, then rising through −.26 by 8:140,
  −.10 at 8:153, −.02 at 8:162, −.012 on 9:1, washing over zero at 9:2,
  +.10 at 9:18, +.18 at 9:22 and +.29 at 9:23. Wind chop either side
  of this mean. High water leaves the observer’s reef and beach dry.
- Deep open gullies for the swimmers and keel at **|X| ≥ 3.35, |Z| ≤ 2**;
  west to X −20 (open sea); east to X 9.2. Dinghy enters from −X
  towards **+X** (yaw π/2 for a +Z bow). At 8:19.846 the high bow socket
  is over X −2.80; the raked stem meets the submerged tongue of slate at
  **(−3.064,−.443,0)**. Keep the current centre X −5 for impact. Back it
  off .15 m with the forward load at 8:20–21 (`−.15*weight`), in addition
  to the recoil, when the stem pitches down. For the exit at 8:136 the
  scoured run is Z **−5.609** (`.091−5.7*round`) so both spoons clear
  the island. Hook can swim alongside in the same gully;
  Peter & Wendy hidden from the boat on +X. There is no reef across
  either gully. Dive off either flank. Both +Z and −Z are wade-in
  approaches for the observer all the way onto the rock. Visitors do not
  enter deep water. If you move a collision box, retract it when gone.
- Never bird’s nest: fork **[6.2,2.60,−1.35]**, clear drop vertically
  into the east gully. Drift through Z=−1.35…+1.7 or arc round the rock
  via Z=−3.65. Rescue from +X. By 9:18 even the centre is awash:
  for hand-off nest centre around (1.5,+.10,0) is fine; sail east to
  beach at X≈10.8 Z≈.5. Starkey can stand X=11.8 Z=.5 on dry sand.
  Kite has open sky to −X or −Z. Keep clear of the bough to the east
  and a luminous hanging blossom at (3.9,4.85,4.65).
- Rainbow game 8:4–5: arch from (−4.6,sea,−1.7) to (4.6,sea,−1.7),
  crest Y=sea+3.65. Coral cave mouths at X −6,0,+6 Z≈−10 facing +Z.
  Bells, doors and the change from sun to moon are scenery. See the
  [arrival](../oars/PLAN.md) and [rescue](../tides/PLAN.md) for the
  bubbles, comb, cast, nest, boat, lamp, stave and kite.
- `const hit = set.splash()` **once per simultaneous splash** at setup;
  in the script on **every** sample `hit(x,z,progress,size=1)` (off outside
  0…1; .7 for a tail, 1 for a dive, 1.5 for a crash). For each swimmer /
  boat `const wash = set.wake()` then `wash(x,z,yaw,strength,size=1)` per
  sample. Yaw is travel direction (+Z=0); strength 0…1, 0 hides. Size 1
  for a head, 2.6 for a boat. Both follow tide automatically. Absolute,
  never accumulate. Call even when off so jumps and rewinds clear the effect.
- Discovery is on the far south beach at XZ (−8.4,11.7), facing −Z.

## What the scenery plays

- **7:19.** The Never bird's tree overhangs the water. Two twigs take the
  weight under the rushes, then spring apart on “nest fell”. The tree is a
  sea fig by interpretation; its fork stays open on subsequent visits.
- **8:1–5.** Colour gathers in a dim pool; full sun, a brief recollection
  at the turn of the moon, then the rainbow game after rain. The mist
  has a fixed span so a player can stand at either end.
- **8:7–11, 16–23.** The summer warmth goes out while Wendy stitches. A
  running shadow and chop anticipate the oars. The drowning at 8:10 is
  only a memory. Keep the true waterline fixed through the landing.
- **8:131, 137–163.** The opposing crawls use the same rounded slate the
  children rested on. The flood climbs the polished lip first, then the
  gentler shoulders. Pale reflected rays sweep across to the singers;
  Peter shudders once and the short waves carry on.
- **9:1–4, 18–23.** The three doors under the water shut west to east at
  1.310, 1.537 and 1.764. Each pull strikes a bell above the tide. Water
  reaches the level centre on “nibbling”. The nest touches the rising
  beach at 23; a low ridge catches the rushes as the stern lifts.

The outlying rock pools, coral gardens, palms, night-flowering light and
walkable cave galleries are interpretations. The gallery floors stop at
the flooded thresholds. Follow the two north–south shallows back to the
action; the gullies themselves are for the performers. The physical set
checks are in [peter-pan-lagoon.test.ts](../../../../tests/peter-pan-lagoon.test.ts).
