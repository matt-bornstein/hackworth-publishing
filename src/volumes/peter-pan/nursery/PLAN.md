# No. 14 · nursery(s: Stage, v: Visit) → Nursery

Import `{ nursery, type Nursery }` from `../nursery`. Returned object `n`.
World coordinates **(x,y,z)** in metres; yaw 0 faces +Z. All motions absolute
0..1 unless stated. All sockets and moving roots are Groups; use
`getWorldPosition()` **after** setting the machine. No scripted timing, props
in hands, Nana's bowl, medicine, tape, poker, soap, sewing or actors supplied
by this set. Use your own `s.view` to follow the opening focus if needed.

## Ground plan

- Floor y=0. Night-nursery x ±4.25, z −3.8..5.2, ceiling 3.75. Keep
  x ±1.6 clear straight down from landing to bay. Default view
  (0,4.7) toward (0,1.2,0). No low chandelier: flying heads can touch 3.75.
- Main double door at (0,0,5.2) width 2.1 height 2.65; `n.door(open)`
  swings `n.doors[0..1]` out to the landing (+Z), default **open**.
  `n.knob` near (.12,1.03,5.1) when closed. Landing z 5.35..8.6;
  boys arrive along x=0 from +Z; top stair lip z=7.4 with 20 descending
  steps toward +Z (run .249, rise .169, use `s.heightAt` for feet).
  George can sit on bench (-2,.45,8.05) facing −Z.
  Bounds x ±10.5 z −4.55..8.6.
- Open to day-nursery through east wall at (4.25,0,.25) width 1.9;
  straight sightline to piano bench (6.7,.47,.2) facing −Z (yaw π);
  keyboard x=6.1..7.3 y=.75 z=−.29. Front of piano box z=−.48, height
  1.18. `n.piano.play(leftX,rightX,pressure=1)` depresses nearest white
  keys at **world X**, pass 0 pressure to release. `n.piano.left` and
  `n.piano.right` moving contact sockets. Day room x 4.25..10.5,
  z −3.8..5.2 also opens onto landing via (6,0,5.2).
- West opening (−4.25,0,2.45), width 1.55 into bathroom. Tub center
  (−6.1,0,2.6) length 1.8 along Z, width .82, rim y=.62. `n.bath(fill,
  flow=0)` water top y=.22–.53 m, `n.spout` (−6.1,.8,1.9).
  `n.bathTaps[0..1]` rotate at (−6.1±.128,.828,1.703). Soap rest
  (−5.69,.64,2.3). West side of bath opens into dressing passage; also
  door straight to parents via (−5.25,0,1.1).
- Parents' room x −10.5..−4.25 z −3.8..1.1. Double bed centered
  (−7.4,.61,−1.75), width 1.84, length 2.1 head −Z, pillow
  (−7.05,.71,−2.41). George sits edge (−6.59,.61,−1.9) yaw π/2,
  mother sits (−7.08,.61,−2.18) yaw 0. Nearest bedpost
  (−6.5,1,−.72). `n.parents` same interface as child bed. Wash-stand
  medicine spot (−4.79,.89,−.7); approach from −X. Good opening
  `s.view(-5.75,.44,-6.94,-1.95,1.2)` for 1:5–11.

## The window and its machinery

- Floor continues into a broad recessed bay x ±1.95. Open air at z=−4.6,
  x ±1.08, clear y=.74..3.10. Straight drop to street y=−8.404; outer
  edge z=−4.83, tape free at z=−4.87. Fly through at x ±.6, feet y=.88.
  Reader can stand centre at z=−4.21. Keep opening guides inside z≥−6.45.
- `n.window(open, barred=0, latched=0)` both casements open **outward**;
  `n.left`, `n.right` leaf pivots, `n.latch` lever socket near
  (.06,1.31,−4.51) closed. `n.bar` bolt grip at (−.36..−.06,1.08,−4.48)
  slides across the meeting stiles. Defaults closed/unbarred except
  ch16 open, 11:61 closed/barred. `n.curtains(draw, gust=0)` draw 0 =
  open, 1 = pulled together; gust −1..1. Default open. Folds hang
  z≈−3.57, x ±1.12..2.05 even open: hide at (±1.53,0,−4.03);
  when drawn hide at x −.68,0,.68 z=−4.03.

## The furniture

- `n.wendy`, `n.michael`, `n.john`: beds 1.94 long along X × 1.02 wide.
  Wendy centre (−3.1,.55,−1.18), Michael (−3.1,.55,.72), John
  (3.1,.55,2.10). Heads outwards: pillows (±3.72,.65,bedZ); feet toward
  centre. Posts x=±2.17 at foot, ±4.03 head, z=bedZ±.47, foot finial
  top .94, head top 1.22. Sit at (−2.45,.55,−.78) and (−2.9,.55,−.78)
  facing +Z. Kick John toward +Z to (3.1,0,3.24).
  Each `bed.body` is centred at world (x,0,z), `bed.cover` at the same
  centre y=.55 (parents .61),
  yaw +π/2 for west beds, −π/2 John, 0 parents; local +Z toward foot;
  translate **world** Z by 1.14 and Y to 0 for John's fall, restore for
  rewind. `bed.tuck(amount)` 0=flat quilt, 1=raised over sleeper's body,
  2=over face. `bed.pillow` and `bed.post` sockets (post nearest +Z at foot).
  `n.janeEra(on:boolean)` changes nursery generations, removing John and
  kennel, replacing Wendy's bed dress with nurse's, Jane sleeps where
  **Michael** was (use `n.michael`; perch x=−2.17 y=.94 z=1.19).
  Default on from `jane` (17:74) onwards. 11:61 a different remembered room with
  Wendy's bed only (use `n.wendy` for the other boy).
- `n.nights(wendy, john, michael)` dim real lights and visible flames at
  (−3.79,.88,−1.96), (3.79,.88,1.32), (−3.79,.88,−.06).
  `n.gas(amount)` wall gaslight; `n.tap` gas cock socket at
  (4.01,1.36,−.84); `n.fire(amount)` fire and radiance. Defaults
  nights 0, gas .65, fire 1. **Set these in your direction** esp. sleep,
  hiding and Jane's return (gas 0 for just the fire).
- Wing chair (2.58,.45,−2.1) yaw −.55. Two seats (2.40,.45,−2.21),
  (2.76,.45,−1.99) same yaw. Chair footprint x 1.8..3.35 z −2.84..−1.36.
  Fireplace on east wall at z=−2.05, hearth projects to x=3.49. Mantel
  top (3.74,1.33,−2.05), chimney throat (4.03,.96,−2.05).
  Sit on rug near fire (3.3,0,−1.04). Lamp tap above and to right.
- Chest centre (−2.97,0,−3.34) facing +Z, width 1.42, top y=1.06.
  `n.drawer(open, index=0)` index 0..3 from top, y=.88,.68,.48,.28;
  drawer front z=−3.02..−2.60. `n.drawers[index]` Group origin
  (−2.97,y,−3.34 + .42*open); `n.handles[index]` grip on right knob
  x=−2.63 y as above z=front+.05. `n.drawer` updates footprint. Stow
  shadow/Tink in top drawer local (0,−.04,+.17); add your own flying
  drawer contents. `n.jug` socket at open rim (−2.55,1.36,−3.3),
  inner floor y=1.09. `n.clock` cuckoo perch (−3.29,2.08,−3.42).
  `n.wardrobe(open)` two doors at (3,0,4.49) open toward −Z.
  `n.wardrobeDoors[0..1]` pivots, `n.wardrobeKnobs[0..1]` sockets.
- `n.kennel` movable Group centered (−2.76,0,4.23) yaw π/2 facing +X,
  local width 1.38, depth 1.76, total height 1.46. Real arched mouth
  z=+.88, width .98, spring y=.82 crown y=1.23. Interior bed y=.105.
  To bring along landing, yaw π and carry down x=0 then turn into place.
  Use `n.moveKennel(x,y,z,yaw,visible=true)` to set group AND footprint;
  `n.kennel` suitable as actor parent. Resting mouth x=−1.88; bowl spot
  (−1.69,0,3.19). No bowl built in.

`n.chair`, `n.bench` (landing), `n.piano.bench`, `n.mantel`, `n.washstand`
and `n.soap` are additional centre/contact sockets. The landing desk
is at (9.78,0,7), yaw −π/2. A nursery without school-age children at
`accounts`: there is an empty cradle in the parents' room at (−8.94,.48,−1.73).
