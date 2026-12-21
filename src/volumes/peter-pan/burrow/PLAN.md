# Home under the ground · set contract

`import { burrow, type Burrow } from './burrow'`. `const b = burrow(s,v)`.
XYZ metres; y=0 soil. Methods are **absolute**, arguments 0…1 unless stated,
call from your detail track at every sample. They include the collision
updates, so don't move the meshes separately. No cast or hand props here.

## One room (7:4–13:64)

`s.view(0,4.7,0,0,1.12)` by default; change for your shots. Clear central
dance floor X -2.45…+3.6, Z -1.4…+3.6 with bed down, Z -3.1…+3.6 with bed up,
when `b.tea(0,0,0)` and the tree doors are shut. The two cave mouths are
at (−4.55,0,4.35) and (4.35,0,4.35). Don't block them. Roof clears 2.65 m
over the dance. Main walls X −4.55…4.35, Z −3.91…5.95; including the
root galleries, `s.bounds=[-12.35,12.35,-5.88,10.93]`.

- `b.tea(trunk, top, stools)` grows the Never tree at (0,0,0), sawcut
  to y=.61; `top=1` seats a door 2.62 × 1.06 m, upper surface y=.68,
  long axis X; `0` lifts it to y=3.57 on ropes. The last .1 releases the
  four hooks at (±1.247,.695,±.49). `stools=1` all ten mushroom caps
  at y=.36, Ø.40; `0` flush with earth. `b.stool(index, amount)` overrides
  one AFTER `tea` (e.g. keep Peter's #9 for the story). `b.seats` is an array
  of `[x,y,z]`: 0–3 x=-.975,-.325,.325,.975 at z=-.81 (face +Z);
  4–7 same Xs z=.81 (face -Z); 8 x=-1.59 z=0 (Wendy, face +X);
  9 x=1.59 z=0 (Peter, face -X). No actual food, mugs or loose slates.
- `b.bed(down)` lowers the **one** bed off the rear wall. Down: x=-2.6…2.1,
  z=-3.75…-1.55; level coverlet y=.48. Heads toward -Z, feet +Z.
  Eight bolsters with crowns y=.585, x=-2.28+i*.55 (0…6), last x=1.82,
  z=-3.39.
  `b.pillow(i, visible:boolean)` removes a pillow as it passes into a hand.
  Peter's hanging arm: his rightmost berth x=1.82 by open edge x=2.1.
  Up: all bed parts z < -3.1.
- `b.cradle(angle=0)` unit **radians** positive rolls towards +X on long
  suspension about (−3.46,3.15,−1.9) local Z. Basket mattress at
  (−3.46,.62,−1.9), usable 1.20 along Z × .57 across, lip y=.86. Seat
  Michael toward the room (+X) or sleep along Z. Keep swing within ±.08 rad.
- Wendy's sewing stool (-2.91,.37,.46) face +X; work-basket of torn stockings
  (-3.04,.46,1.05). Peter warms his hands at (-3.15,0,-.28); fire
  (-4.33,.34,.32), lines over it running Z, front line x=-3.93, y=1.64
  near z=.32. `b.fire(brightness, tilt=0)` leans flame, sparks and light
  together (Z radians). `b.wash(amount)` hangs the washing.
  `b.pot(amount)` reveals cooking pot centred
  (-3.99,.60,1.50), rim .77; Wendy at (-3.38,0,1.5) faces -X.
  Spare slates at (-4.08,.77,2.54). Far-end bench (3.86,.38,3.05) face -X.
- `b.lamp(brightness, swing=0)` one hanging oil lamp over the bed, flame
  (.60,2.83,-1.35), swing in radians about Z. 0 puts it out; dim blue
  moonlight remains through roots. Fire and pot separately controllable.
  Tink supplies **her own** light. No second fairy light from scenery.
  `light.ts` installs `fibres(s,v,air)` once alongside the shadow-scattering
  pass; it follows the oil lamp and then the cool light through the roots.

## Entrances and exactly where to reach

All trees have a clear vertical trunk above the given foot position. Tree
positions `b.trees` are a record, keyed as below, of `[x,y,z]` at floor.

- Peter shaft `peter` (4.78,0,-2.35), faces -X; full door at x=4.35
  spans z=-2.78…-1.92, y=0…1.86. Knock at (4.40,1.04,-2.30)
  from inside the shaft. Peter stands in room (3.86,0,-2.29) facing +X
  to reach the room-side bar grip (4.24,.91,-2.09).
  `b.peter(open, unbarred=1)` slides bar, then door swings into room on
  hinge at z=-2.78; when open leaf lies x=3.49…4.35 along z=-2.78.
  Weapon pegs (4.15,1.30,-1.36) and (4.15,1.30,-1.12) for the gun
  and sword, with another pair underneath at y=.81.
- Slightly shaft `slightly` (4.83,0,-.30), faces -X. Ø.96 clear for
  bare-headed Hook; lean toward (4.62,0,-.40) to pour. `b.slightly(open,
  rattle=0)` door at x=4.35 spans z=-.79…+.19, y=0…**.97**, free gap
  above to y=2.18. Hinged at z=+.19, swings into room ending along
  z=+.19. Rattle is **signed** ±1. Low catch **room side**
  (4.27,.33,-.68), not within reach from above. Grab door top near
  (4.35,.97,-.25). Peter's medicine **cup base** at (4.12,1.05,-.68)
  on ledge x=3.99…4.34 z=-.90…-.49. Leave the cup here from 11:103;
  five drops in 13:18. Reach cup from room (3.66,0,-.65) facing +X.
- Other tree feet: `wendy` (4.77,0,1.12), `john` (4.77,0,2.28) face -X;
  `michael`, `tootles`, `nibs`, `curly`, `twin1`, `twin2` respectively
  at x=-3.25,-1.95,-.65,.65,1.95,3.25, y=0,z=6.35 facing -Z.
  Permanently open, child-sized mouths (.75 m wide × 1.78 m tall).
- Tinker Bell's room opens toward +Z in rear wall at **(3.04,1.03,-3.91)**;
  recess x=2.76…3.32, y=.81…1.25, z=-4.29…-3.91. Knock frame
  (2.74,1.06,-3.88). `b.curtains(open)` both halves. When open enter
  through x=2.87…3.21; carpet at (3.04,.82,-3.99); Queen Mab couch
  quilt centred **(3.04,.905,-4.115)**, length .255 along X, width .13
  along Z, head toward -X. Kneel facing -Z, head near (3.04,1.035,-3.81).
  `b.basin(turn)` flips the reversible washstand (optional) about the
  X axle at (2.847,.931,-4.012); mirror at (2.84,1.083,-4.26).

Defaults: bed up, tea cleared, Peter's and Slightly's doors shut and barred,
all bolsters present, cradle still, curtains open, lamp/fire full, pot and
washing visible. Directors set scene states including continuity on each cut.

## Beyond the room

The clay floor continues between the roots, with the same water table as
the little hole the twins dig at 7:4. The larger pool at (9.02,-.129,-2.12)
is approached from +Z along x=9.02 to the landing (9.02,0,-.86). Walk
through the east mouth between Slightly’s lathe at (7.1,0,1.981) and the
spare lamp parts; follow the rack of kite reels around the trunks, west
between the boots and flannels at z=8.61, then up x=−8 to the larder.
The west mouth brings the reader back to the fire. The stand takes one
of three luggage places, x=−9.64, .35 or 10.12, z=9.94, yaw π.
