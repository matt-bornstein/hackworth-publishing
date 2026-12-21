# Neverland ground plan · X,Z metres

[`forest(s, v)`](index.ts) returns `{trees, mushroom, perch}`. `trees` is also
exported directly: it contains all ten marks regardless of visit. The default
view from `(0,6.4)` looks toward `(0,0)` at y=1.15. The acting floor is y=0
unless noted below. Bounds are `[-19,19,-16,16]` except in the canopy.

[The procession](../procession/PLAN.md) directs chapter V, [the builders](../builders/PLAN.md)
VI and the spring visit in XVII, and [the island watch](../raid/PLAN.md)
the later journeys, skirmishes and abduction. These scripts set the camera,
move the company and resolve hand contacts. [The cottage](../cottage/PLAN.md)
contains the moving house, its furnishings and the smoke from John's hat.

## Glade (also gulch for the corks)

Little house x=0 z=0, door toward +Z, footprint 3 × 2.5. Flat free apron
`-4 ≤ x ≤ 4, -2.6 ≤ z ≤ 5.5` except the house and mushroom. Clear straight
exit for the carried house along **−X** at z=0 all the way to x=−16 (±2.25 m
clear either side, headroom >5 m). The [carriers](../raid/porters.ts)
follow the four projecting staves. The clear crossing from x=−10 to +10
spans z=2.3–3.3. The [relay](../raid/company.ts) runs at z=2.58, with
Cecco, Smee, Starkey, Jukes, Noodler and the last receiver spaced two yards
apart: `x = (index − 2.5) × 1.8288`. Doorstep groups centre on (0,2.6).

`trees.<name>` = `{ x, z, yaw, radius }`; x,z are the **actual vertical
passage axis**. The company enters horizontally from the clearing before
descending to y=−2.1. A waiting mark 1.45 m out is `(x+1.45*sin(yaw),
z+1.45*cos(yaw))` facing yaw+π. Sills are flush at y=0, clear height ≥1.7 m
(Slightly ≥2.05 m). The observer can walk to the lip of each shaft.

| key | x | z | yaw facing out of tree | radius of hole |
|---|---:|---:|---:|---:|
| curly | -5.45 | 5.4 | π/2 | .34 |
| tootles | -5.45 | -3.75 | π/2 | .33 |
| twin1 | -2.65 | -5.1 | 0 | .32 |
| peter | 0 | -5.95 | 0 | .31 |
| twin2 | 2.65 | -5.1 | 0 | .325 |
| nibs | 5.45 | -3.75 | -π/2 | .35 |
| slightly | 5.45 | 5.4 | -π/2 | .51 |
| wendy | -3.1 | 7.85 | π | .33 |
| john | 3.1 | 7.85 | π | .335 |
| michael | 0 | 9.3 | π | .285 |

First seven in 5–6; all ten from 7. Tink's watching branch `perch` =
`[-3.3, 2.78, 1.85]` (XYZ, top of bough). The side branch is gone in 13,
leaving headroom for the moving house.

`mushroom` non-null in glade only: at **(2.85, 0, .55)** (XYZ, base),
seat y=.48 at centre, brim radius .42, hand holds local (±.39,.34,0).
Hook sits facing +Z; Smee starts at (1.95,.55) facing +X. The
[hot-seat script](../procession/chimney.ts) samples `pose(x,y,z,roll=0,open=0)`
at every text position, including rewind (world base XYZ, Z radians, smoke
fraction 0–1). The [chimney mechanism](chimney.ts) moves `root: Group` and
its footprint with the hands, keeping the heat, flue and plume at the original
vent. Outside the lift in 5:52–54 the cap stays seated and the flue closed.

## Trail

* 5:1 — sugar-cane hides either approach. Flat, clear lengthwise procession
  strip x=−17…17, z=−2…2 (centre z=.85*sin(.34*x)), clear through 4.5 m.
  Also clear x=−4…4, z=−3…5.5; camera between the canes.
* 12:1 — same strip. Stream at the foot of the hill (z=−5.6, y=−.28),
  crossing at x=0. `s.heightAt(x,z)` follows the bridge up to the summit
  at (0,−10), clear x=±2 and z=−9…−11.5 at y=1.65. [The camp builder](camp.ts)
  raises the three stockade walls and their collision footprints on “made
  a rude stockade” in 12:2 and removes them at 12:3. [The hillock script](../raid/hillock.ts)
  directs the sentry, sleeper and crossing scouts; Hook passes on level ground.
* 13:65 — Peter emerges from his tree at (0,−5.95), crosses to z=0
  and heads east (+X) to the sea. 15:1 uses the same shore. Clear x=−17…5,
  z=−2…2 and x=−4…4, z=−3…5.5. Water y=−.15, edge at x=6 sloping
  down at .3 m/m for x=6…12. Unobstructed swimming lane z=±2 to x=17.
  [The pursuit](../raid/pursuit.ts) moves Peter, the swallow and the silent
  crocodile through the snow and controls the swimmer’s wake. The
  [anchorage](anchorage.ts) places the brig at (26,−1.65), yaw π, with
  the starboard ladder directly ahead of the swimmer at z=0.

## Gulch and canopy

7:16–18 uses the glade axes above, shoulders rising into cliffs. The open
centre accommodates the [exchange of sides](../raid/gulch.ts) and the
successive [catches and throws of the cake](../raid/cake.ts).

17:65 is elevated in the tree tops: bounds `[-10,10,-9,10]`; open level
floor x=±4 z=−3…6.4, house as in glade, working area outside the door.
Fairy nests in the branches, first near (-4.6,1.5,1.2) XYZ.

In the glade and on the trail, the western byway leads to the stand under
the windthrow at (−13.3,12), facing −Z. Across the clearing, the path passes
the dye tree and gathering basket. At the winter shore that path ends at a
beached skiff. In the gulch the stand is behind the waterfall at (11.4,−13.19),
facing +Z. In the canopy it is in the western bay at (−8.6,3.4), facing +X.
Each walk returns to the apron.
