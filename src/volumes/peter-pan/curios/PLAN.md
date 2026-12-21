# The toy repairer's window

The 193 inventions in this edition follow the 193 cuts of Barrie's novel,
including returns to the nursery, the home under the trees and the brig.
The occasion for each is a detail of that particular passage: an abacus
that carries the baby, a lagoon flying over a flamingo, a necktie that
prefers the bedpost. These are the toys of an imaginary Kensington shop,
made of turned wood, pierced brass and fired enamels.

[`curio(s,root,v)`](../curios.ts) takes the unmodified `Visit` and the
tabletop child provided by [`mountCurio`](../../../world/curios/index.ts).
It fits one machine, poses it immediately, registers a single `s.ticks`
callback and returns its title and note. The barrel turns on elapsed time,
independently of the reading, so a visitor can pause the actors and watch a
complete cycle. No part of the invention is a guide mark or a spoken cue.

Reserve one `s.hideaway(x, z, yaw)` with clear approach in local +Z.
The shared tabletop is at `y = .78 m`. Leave the whole .90 × .80 m
footprint clear to 1.65 m, including the rear left corner for the swan neck.

## Drawing a chapter

Each `chapterN.ts` exports a drawer keyed by [`Beat`](../story.ts). The
assembled cabinet must satisfy `Record<Beat, Card>`: there is no default
invention for a location or for an unrecognised beat. A card records the
one-based paragraph inside that cut and a short exact phrase from it, then
the plaque title, note, cycle length in seconds and builder.
The source references are for rehearsal only. The builder returns a pure
sampler: `u` runs from zero to one and loops. Derive the pose from `u`,
including any dwell or recoil, without accumulating frame deltas.

For example, in [the measuring tape](chapter1.ts) the drum pays out thirty
rigid links. The unwound ones hang straight down. The rest follow the
drum at the same speed, maintaining a constant distance between marks
even as they pass the tangent. At full extension the plummet touches the
paving. In [the needle](chapter3.ts) the take-up spool and both ends
of the thread follow the height of the eye, not the angle of the crank.

`Bench` (`./bench`) wraps `src/furniture/workshop.ts` **in millimetres**.
Y up, +Z towards audience. Include one `b.base(paint, width, depth, shape)`
per toy, available shapes `corner` (default), `cushion`, `boat`, `oval`.
The case top is Y=60. A useful drawing envelope is |X|<390, Z=-255…320
and Y<640. Check the entire motion, including the winding key at the rear.
Name each moving link. Keep a readable silhouette, then build in the
details: individual teeth, feathers, clasps, rims, hinges and rivets.

[`bench.ts`](bench.ts) reuses the through-cutting and involute tools from
Poe's cabinet. `m.disc` turns about Y; `disc(m,...)` about Z. Use the
paints in [`stock.ts`](stock.ts); the tileable relief, tarnish and polish
maps share a 96 mm repeat. All static parts drawn into `b.m` share a batch
per finish. Each independently moving link batches its own parts the same way.

* `b.part(name,at,draw,parent=b.root)` = moving Three Group; `m.at` for
  static pieces. `post(m,[x,y,z])` builds a bearing from base to `y`.
* `b.rock(name,[x,y,z],draw,r=72,bearing=pi,zGear=-148)` = moving Group,
  rotates about **Z**, physically driven by two gears and winding key.
  The smaller gear sits `r*1.5` in direction `bearing` (+X=0, up=pi/2).
  Only change rotation.z, don't move this axis. `b.train()` for custom links.
* `b.table(name,[x,y,z],draw,r=83,bearing=0)` = Group on **Y** axle with
  horizontal gearing and key wind, y>175. Only change rotation.y.
* `b.rack(name,at,draw,'x'|'y',maxTravel,r=42,zGear=-144)` couples a
  travelling rack to a keyed pinion. Change only position.x or .y up
  to `maxTravel` either way. Allow 2× maxTravel + 50 mm on that axis.
* `b.slide(name,at,draw,'x'|'y',throwRadius,bearing=pi,zGear=-150)` =
  **function** `(angleRadians)=>coordinate`. A real crank and yoke.
  Drives X as x+throwRadius*cos(angle), Y as y+throwRadius*sin(angle).
* `wave(u)` = 0–1–0 cosine, `stroke(u,in0,in1,out0,out1)` a smooth in,
  dwell, smooth out. `cycle(u)` = positive fractional part. `ease(u,a,b)`
  smoothstep a→b.

## Rehearsal

The 193 machines across 17 chapters total about 14.8 million triangles.
Only the selected visit builds geometry. Counts range from 42,030 for
*A Parting of Ways* to 134,584 for *The Laugh Splitter*, with a median
of 75,510, 10–48 finish batches and 3–34 moving links. These counts
include the case and winding train but exclude the stand and shadow passes.

```sh
./node_modules/.bin/tsx --test tests/peter-pan-curios*.test.ts
./node_modules/.bin/tsx --test tests/discovery.test.ts
```

The [cabinet test](../../../../tests/peter-pan-curios.test.ts) measures the
real stand and lamp at a raised, rotated placement. It checks each source
anchor, the discovery sightline, the physical finishes, geometry and motion
signatures, the full swept clearance in 120 steps and the pose after rewind.
The [London tests](../../../../tests/peter-pan-curios-london.test.ts) also
probe tooth engagement, the fit of the sewing needle, the length of the tape
and other contacts, using the actual links in the mounted scene graph.
