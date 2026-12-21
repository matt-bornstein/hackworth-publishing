# Wendy’s little house · Barrie VI, XIII and XVII

`import { cottage, pins } from '../cottage'`. Directors create **one**
`const h = cottage(d.s)` per visit needing the house. It is already on
`s.live`. In `d.block`, set `h.root.position` (and yaw etc. if carrying),
then call `h.sample({build,windows,roses,knocker,hat,door,smoke,phase:t})`
**every sample**. All controls are absolute 0…1; `phase` is your continuous
script phase (seconds, for smoke and fire). Optional extra weights `knock`
(raise shoe sole), `blinds` (lower yellow leaves, defaults to .42) and
`fire` (brightness of fire and pendant, default 1). Coordinates below are
local XYZ in metres. Sockets are `Group`s; use `point(h.innerLatch)` etc.
**after** sampling. `h.lamp` and `h.fire` are the two actual unshadowed lights.

* Root at floor centre (0,0,0); front +Z. Walls x=±1.44 z=±1.19,
  outside ≈3 × 2.5. No step. Keep x=±.9, z=−.57…+.54 for lying Wendy,
  along X, head on −X, matching her fall at the end of V. No loose bedding.
  Chairs sit at (±1.095,.36,−.80) facing inward and forward, fire at
  (0,.15,−.92), fender front z=−.72. Table against +X wall at
  (1.18,.54,0). Clear centre x=−.86…+.86, z=−.57…+.69 with door shut.
* Threshold `h.threshold` (0,0,1.19), clear opening 1.04 × 1.88.
  `door=1` swings **inwards** 90° around `h.hinge` (−.53,0,1.14);
  leaf against x=−.53 from z=1.14 to .08. Open before entering.
  Keep the inside quarter-circle clear; enter straight at x=.12.
  Latches `h.innerLatch` (.38,.88,1.055), `h.outerLatch` (.38,.88,1.305)
  when shut. Wendy can stand at (.36,0,.66) facing +Z then step right
  (+X) and back to pull. Peter stands around (0,0,1.72) facing −Z.
* `h.sole` is the **moving** toe for Peter’s hand: (0,.94,1.33) at
  rest; use a quick `knock:0→1→0` to lift then slap it down at 6:120.
  `h.punches[0…4]` fixed blow marks at (±.99,1.19,1.27), (±1.52,1.19,0),
  (0,1.19,−1.27), negative X first. Light shows through leaf blinds;
  lower with `blinds:1` for Wendy’s night 6:135, lift with `blinds:0`
  to clean in 17:65. Front sills y=.82. `h.pulls[i]` is the acorn toggle
  on the same bay. In the blow mark's axes it is at (±.078, .073, .085)
  with the shade up (positive X for even i); it drops .435 m as it closes.
* `h.shoulders[0…3]` are underside marks on real projecting carrying staves
  at (−1.80,.035,−1.09), (+1.80,.035,−1.09), (−1.80,.035,+1.09),
  (+1.80,.035,+1.09). `h.handles` same order, grip y=.085. For 13:6
  load through +Z, shut, lift root to shoulder height minus .035, proceed
  toward −X with children moving with root. `smoke:0→.3` for final jet.
  Can set `h.root.visible=false` **before** sample once off. I update the
  obstacles including moving staves, floor, furnishings, walls and leaf.

## VI assembly pins

Use separate weights; don’t advance all from a single fraction.

1. Measure: `build=0` nothing, including no footprints. 6:77–78:
   `build:0→pins.furniture` (.20) brings two chairs and fire fender first.
   `h.chairs[0,1]` are moving top rail grip sockets, left then right,
   (±2.32,.89,.44) to (±1.095,.77,−.96), second grip at
   (±.14,−.027,0) relative to the first. `h.fender` moves from
   (0,.60,−2.28) to (0,.23,−.72). 6:79–93 hold .20, then
   `.20→pins.wood` (.30) for the sticks at Wendy’s feet in 6:94.
2. 6:101–102: `.30→pins.frame` (.46) to raise frame, then
   `→pins.walls` (.74) weaves branches around it, `→pins.door` (.82)
   hangs door and rafters, `→pins.roof` (1) beds green sod. `h.posts`
   corner grips (same order as shoulders) begin at (±1.56,.078,+.02)
   then (±1.72,.078,−.02), with the four carriers at x=±1.93 / ±2.09,
   z=−.19 / +.19. Grips finish at (±1.44,1.08,±1.19). The front
   pair lift first to clear the back pair’s feet. `h.lifts[bay][0…4]`
   are centres of the five hurdles per bay, bottom course at index 0.
   `h.sod` holds four moving turf courses per slope (−X first, eave
   first), drawn in floor coordinates. Keep `door=0`, all finishing
   controls zero until requested.
3. 6:105 `windows:0→1` blows out wattle and hangs the yellow leaves;
   6:107 `roses:0→1` climbs and flowers. 6:113 `knocker:0→1`
   brings Tootles’s sole from (−.76,.66,1.77) to its fixing on the door.
   6:116 switch **your** hand-held topper off after knocking out the
   bottom; `hat:0→1` carries my open hat up from (.58,1.46,1.78),
   over the eaves, to (0,2.77,−.80). `h.brim` follows the brim centre;
   `h.brim.getObjectByName('brim')!` follows the hand at its front edge;
   `h.vent` marks the exhaust .166 above it. Then `smoke:0→1`.
4. Complete: `build:1,windows:1,roses:1,knocker:1,hat:1` throughout
   the answer, watch, later glade visits before departure, and treetops.
   Keep `door:1` when entering, leaving or spring cleaning.
