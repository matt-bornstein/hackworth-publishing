# Flight sets · world metres

[`flight(s, v)`](index.ts) returns the same [world sockets](marks.ts) for
all three venues. Tuples are `[X,Y,Z]`, +Y up. The observer starts at
`s.view(0,4.7,0,0,1.55)` looking towards −Z, +X to the right. The last
flight (4:126) looks higher, towards `(0,2.16,−.6)`.

All three venues are registered with `horizon: 'custom'` in
[the score](../story.ts). [The sky](air.ts) and [the sea](sea.ts) use
the shared sun direction, shadow maps and reflection path. The clouds
and smoke are volumes in the world. The scenery samples weather, light
and mechanical motion on the text cursor; [the action score](../flying/PLAN.md)
uses the sockets for flight, contact, eyelines, the gun's flash and shot.

The dream visits this crag at 1:18–19; the night-lights at 1:20 return
to the nursery. Chapter 4 crosses the roofs at paragraphs 1–5, the
open sea at 6–31, and the island at 32–130. The golden rays at 4:35
are the sun's last directions before nightfall.

## London · `roofs` · moonlight

- Lead roof y=0; parapet walks `[-11.4,11.4,-7.4,9.5]`. Clear flight
  x=−2.6…+4.1, z=−6…+2.8, y=0…4 and on up. The race is towards +X.
  The parapet crest is at y=1.08, with higher lanterns at the corners.
- `spire: [-4.8,0,-2.8]`, lower carving within **1.85 m radius**;
  roof to weather-vane 16 m. Orbit radius **3.25 m** at y=1.5…4.5
  clear in all directions; no chimney or lamp on this orbit.
- Watch lamp `[4.8,3.05,2.8]`; east observing dome `[8,0,4.6]`
  radius 2.4. Enter the meridian room from the west; the telescope
  aims over the northern sill and through the slot. West smoking flues
  around `[-8,0,5]`. The discovery trunk behind the dome is at
  `[9.5,0,8.35]` facing −X. Streets y=−21.

## Crossing · `wind` · changing days

- Sea stack with a landing and keeper's lookout, bounds
  `[-8.6,8.6,1.95,14.4]`. Deck y=0, lip at z=1.7, low stone
  sill y=.18 across x=−3…+3. Clear flight x=−4…+4, z=−16…+1.35,
  y=0…4 and up; open water from z<.8. Side bollards, lamp at
  `[-4.65,3.05,2.95]`; tower `[3.9,0,9.1]` radius 2.7. The chart
  room and the life-saving store open towards −Z. The discovery
  crate behind the store is at `[-7,0,12.8]` facing −Z.
- `sea: -4.8` (swell within ±.107 in the descent lane). The rescue
  at `nadir: [0,-4.49,-12.25]` is visible over the low sill. Four
  shark tails cross x=−3.75…+3.75 at z≈−13. The obstruction at
  `cloud: [2.5,2,-2.5]` rolls in at **4:24.51**, clears by **4:26.03**.
  The wind drives left to right (+X) across the view.

## `island` · Ch.1 mind map, Ch.4 arrival and deepening dusk

- Walkable crag, bounds `[-12,12,-3,15]`. Observation path y=0 on
  z≥0 around entrance; approach to cliff slopes gently down towards
  the vista: y=.31*z for −3≤z≤0 along the action. Clear x=−3.7…+3.7,
  z=−6…+2.8, y=0…4 and up, except the explicit marks below. Edge
  z≈−3.4; blue water `tide: -6`. The trail through the rock runs
  south (+Z) from `(0,7)` to `(0,13.5)`, between the leaf-roofed
  hut at `(−8.2,10.72)` and the woven shelter at `(8,6.9)`.
- On the western rise a compass points over the bay from `(−8.176,.517)`.
  The first curl of smoke shows above the brig from the entrance.
  From `(−10.29,.72)` at the lookout, the fire itself is visible.
- `sleeper: [2.65,-.62,-2]` in pampas, lying lengthwise X on
  slope (rotation.x=−atan(.31) for a flat group). The terminal leaf at
  `canopy: [-2.6,.46,-3.85]` meets Michael’s trailing heel. Watch fire
  `[-4.9,2.55,2.9]`. The discovery stone at `[9.65,0,12.6]` faces −Z.
  Chapter 1 has the same topography but the turf becomes an embroidered
  fever chart with a turning compass, three norths and different flora.
- Open sandy patch `sand: [-9,-5.25,-21]` for turtles;
  `lagoon: [-18,-6,-31]`; `cave: [-20,-4,-24]`; `brush: [-6,-4.75,-26]`
  for wolf and whelps; `boat: [-12,-5.25,-21]` upside down near
  the beach. River mouth `[-3,-6,-30]`, bends back into the island
  at `[-6,-6,-39]`, smoke at `smoke: [-1,-4,-38]`. Golden arrows
  converge down on Neverland through 4:49, recede 4:50.
- Jolly Roger at `[7,-6,-25]`, broadside to the cliff, bow along −X.
  Deck y=−2.45. **Long Tom** mounted on the near rail, aimed at
  `[0,2.15,0]`. `muzzle: [4.46,-.6,-19.2]` is the world firing
  point. The gun runs out before nightfall, recoils just after
  “tremendous crash” in 4:120, then checks on its breeching.
  `gunner: [3.85,-2.45,-22.7]` stands by the pan and
  `watch: [6.5,-2.45,-22.7]` sights over the port rail. Clear water
  lies west of the cliff along z=−9…−15. The far side of the lagoon
  drains through a strait along z=x−9 between x=−21 and x=−42.
