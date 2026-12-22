# London — blocking and continuity

Look through the rambling roses from the lawn to No. 14. Keep that short
line of sight across the square: it brings the nursery into the first shot,
before the reader knows why the window matters. On Friday the garden has
gone to seed and there are only two people in the street. After the return,
the trees fill out; by the school episode their leaves are turning gold.

## Working marks

Metres. Pairs are **X,Z**, triples **X,Y,Z**; +Y up; yaw 0 faces +Z.
Street, interior floors, garden and platform share Y=0. The nurses’
basement is lower. The upper nursery floor is at Y=8.402.

`london(s,v)` returns `{ door14(open: number), door27(open: number),
window(open: number), screen: THREE.Group, ring: THREE.Vector3 }`. Each
method takes 0 shut → 1 fully open and sets an absolute pose. Both street
doors default open; the nursery casements default shut except in XI and
XVI. [The action score](../streets/PLAN.md) places the company, vehicles
and movable props and drives the doors and casements. [The sky](weather.ts)
takes its cues from the same passage: a commotion when the door of 27
closes, then the smallest star flashes on the **N** in 2:104, one character
after the opening quotation mark.

- Bounds `[-32, 32, -20, 24]`. The carriageway runs **along X**, free
  X=-32…26 Z=-3…3. The cab travels the near lane at Z≈−1.25. There are
  parallel walks along X at Z=±5.1, clear between |Z|=4.45…5.85.
  Leave the crossing at X=0, ±2.6 free of trees and furniture.
  No. 14 faces +Z, No. 27 faces −Z directly opposite.
- **14** street door `(0,-7)` 1.8m clear; straight hall along X=0 to
  back door `(0,-12.7)` and back yard X=-5.8…2.5 Z=-12.7…-19.8.
  At 3:151 Nana strains against `ring = (-1.8,.48,-15.6)`, then breaks
  free and takes the open mews gap at Z=−14.5. She turns south along
  X=3.75, keeping the shut door of 14 to her right.
  Both street doors swing **inwards** about the +X jamb (X=.90); the
  outer knob is at `(0,1.10,±6.88)` when shut. Use `door14.knob('outside')`
  or `door27.knob('inside')` after turning the leaf; both return world
  points. The local latch edge is X=−1.798 from `.pivot`. The open leaves lie along
  X=.90 from |Z|=7 to 8.8. Keep to X=0 through the threshold. Secondary
  entrances from the mews allow exploration even with both doors shut.
  The first stair up from 14’s hall is at `(1.837,.165,-8.443)`; each
  tread advances .202 toward −Z and rises .165.
- **Nursery** 30-foot sheer drop to pavement, sill **Y=9.144**, clear
  glazing spans X=-3.8…-.2, Y=9.2…11.35 at Z=-7. The `screen` is a
  live group centred **(-2,10.27,-7.16)**, local +Z facing the street.
  The four [jointed silhouettes](../streets/shadows.ts) play on its
  local Z=0, inside the translucent cream curtains. Keep them within
  local X=±1.65 and Y=±.88. The central leaves swing outwards and the
  curtains part; fly through `(-2,10.25,-7)` between the fixed sidelights
  at X=−2±1.08. Look up from `(0,1)` or the opposite door. See the
  [reverse angle and inside fittings](../nursery/PLAN.md).
- **27** street door `(0,7)` straight run into dining room X=-5.85…2.6,
  Z=7.25…14.6. Clear X=-1…+.65 aisle. Nana can rear at `(-.35,10.4)`.
  Set table `(-3.35,.775,10.8)` W=1.4 D=2.8; six seats Y=.46 X=-4.45
  yaw π/2 and X=-2.25 yaw −π/2 both at Z=9.95,10.8,11.65. Hostess seat
  `(-3.35,.46,12.6)` yaw π. The parents stand facing Nana near
  `(-1.18,9.86)` & `(-1.21,11.29)` for a quick exit. No. 27’s service yard
  has hitching ring `(1.8,.48,16.8)`; Nana is tied behind **14**.
- **Garden** X=-22…-6 Z=7…24. Gate `(-10,7.34)`. Clear lawn X=-15.6…-10.2
  Z=10…16.8. The [poppy that breaks](../streets/border.ts) is rooted
  at `(-14.93,0,12.02)` just outside the drift of permanent poppies.
  Wendy starts at `(-14.28,12.48)`, comes around the stem to
  `(-14.655,12.03)` and runs to her mother `(-12.18,12.13)`.
  The work-basket is at `(-12.46,11.62)`. Keep the discovery at
  `(-20,21.8)` facing −Z out of this business and the initial sightline.
- **School** door `(12,-7)` 2.4m wide, approach along Z=-5 from 14.
  Open schoolroom to Z=-13, clear aisle X=11…13. Class III, IV, V
  signs on facade X=9,12,15. Nurses’ waiting-room entrance `(16,-7)`;
  six steps at X=16 from Z=-7 to -9 descend to Y=−.9 (`s.heightAt`).
  Forms face +Z, X=14.8,16.8, Z=-12.45, width 1.7, seat Y=−.45.
  Nana lies at `(15.8,-11.3)`. Classroom desks stand at X=6.137,7.9,9.663
  in two rows with seats at Z=−8.635,−10.341, Y=.38 facing −Z.
- **Station** arch X=27 spans Z=±5, clear height 5m. Platform X=28…32
  Z=−16…16 Y=0. [Train](../streets/train.ts) axis X=33.8, along +Z,
  near flank X≈32.4; rail heads Y=−.85. Alight to `(31.5,0)`, walk
  to `(25,0)`, thence home via open street and window. Flight above the
  street clear at |Z|<2.2 up to X=25.
- **Office** `(8,7)`, court’s **iron door** `(15.5,7)`, **church** `(23,7)`,
  all face yaw π. Keep the central aisles open to Z=12 at the office
  and court and Z=17 at church. The wedding party faces the south end
  from pews at X=20.626,25.374, Y=.494, Z=9.572+row×1.135 (rows 0–4).
  Bride and groom turn at `(23,16.842)` and walk back to the street,
  with a gap between them for the boy who never arrives.

## Opening shots

`s.view(x,z,lookX,lookZ,height)` after the action score has set its angle.
The camera stays with the observer once the performance begins.

| Start | Camera → subject | Focus |
| --- | --- | --- |
| 1:1 | -14.74,15.98 → -13.692,12.07,.9 | flower → mother; 14 across square |
| 1:3 | -4,2.62 → -6.07,-4.58,1.374 | approaching suitors/cab → 14 |
| 1:12 | 7.9,-.3 → 6.5,-5,1.05 | procession → school |
| 2:103 | -3.9,-.25 → 0,-4,1.45 | parents → door of 27 |
| 3:151 | 1.65,-18.3 → -.95,-15,1 | tether → 27 |
| 3:184 | 1.671,6.12 → -1.032,-1.475,3.82 | parents in street → upper window |
| 11:46 | 26.25,2.4 → 31,0,1.45 | Wendy → open window |
| 16:17 | -2.34,3.523 → .183,-3.807,1.31 | kennel/cab |
| 17:55 | 10,.1 → 11.6,-4.9,1.26 | boys → bus |
| 17:72 | 11,-.3 → 10,4.85,1.45 | office procession → wedding |
