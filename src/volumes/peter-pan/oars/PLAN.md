# Chapter VIII · the two voices

## Handoff to Tides at the cut to 8:116

`import { dinghy } from '../oars/dinghy'`. `const b = dinghy(s)` adds its
`root: Group` to `s.live`; no actors, light, effects or script. Bow local +Z,
4.40 m long × 1.58 m beam, root at waterline amidships. Floorboards Y=.045;
four benches Y=.36 at local Z=−1.52, −.51, +.52, +1.47. Gunwale Y≈.51.
At the cut the **empty** boat is at **XYZ (−5.04,−.40,0), yaw π/2**,
just clear of the rock. Slight chop only, both sweeps shipped. At impact
8:19 the centre is X=−5.00, high nose X=−2.80, raked stem against slate
at (−3.064,−.443,0); back the boat off a further .15 m under the forward
load. The west gully is already closed to visitors. In 8:17 the director
tracks the two spoons where they sweep out into the shallows. No collision
boxes are installed by the model itself.

- `b.row(phase:number, strength:number)` **radians**, amplitude 0–1. Zero
  strength folds both outboard along the hull, as at 8:116. Call every
  sample; also safe to leave at default (shipped). Two sweep stations.
- `b.oars` in aft, forward order; `oar.left`, `oar.right` and `oar.blade`
  are Object3D sockets for `point(...)`. Aft faces −Z from local
  (−.045, seat, −.51), pulls the oar on local −X, forward faces −Z from
  (+.045, seat, +.52), pulls local +X. `b.bow`, `b.stern`, `b.rail` also
  Object3D; `b.rail` is Hook's climbing mark on local −X at Z≈0.
- At 8:115 Hook (`hookBare`, dagger at belt) on rock XZ (−.35,.32), Smee
  (−1.34,.90), Starkey (−1.66,−.26), all looking east. The last two
  have their cutlasses still at belt. **Starkey still wears his tarpaulin**;
  he can hang it on the stave before jumping back in the dinghy. Lantern
  set down alight at (−1.86,.28), grip .365 above rock. The boys are still
  concealed. Peter's and Wendy's heads at XZ (3.34,.64) and (3.52,1.15)
  facing west, just above low water. Peter has the wet linen overshirt.
  Nest and bird have drifted out through the west channel.
  All XZ coordinates here are WORLD except as noted above.

## Cue sheet

The individual text anchors and micro-directions live beside their tracks.
Marooners' Rock between two swimmable channels; sightlines from the south
reef. The set owns the discovery, coral caves, weather and rainbow. The
sculls, bindings, glints, little balls of rainbow water and their impacts
belong to the action. Nothing above the water is held by the observer.

| Cut | Light · guide | Blocking |
| --- | --- | --- |
| 8:1 | sun · singers → ball | Colour wells up; Wendy the excluded swimmer, comb and tail slap, Peter's gift. Keepers' hands only, fin volley; John scores with his forehead, copied in secret. |
| 8:6 | sun to cold · rest → Wendy | Nine boys fit together, pinch and feign sleep. Wendy stitches, loses the light, checks her impulse to wake them; a boat heard, not seen. |
| 8:12 | dusk · Peter → rock | Listen at the ear, knowing smile answered by shudder; a radiating flight of heels, then expanding rings and absence. |
| 8:17 | blue · Lily → landing | Two muffled sweeps; bitter memory of boarding. Collision, throw of weight and rebound; hoist across the stem. |
| 8:22 | blue · two heads → release | Peter plays Hook; pirates and captive search different horizons. Smee cuts, Lily shoots under Starkey and away. |
| 8:36 | blue · Wendy → Hook | Hand checked on the way to the crow. Lantern goes aloft, metal catches rail, captain tips boat under him. The three sighs. |
| 8:47 | blue · captain → nest | One mother's pride and the other's tenacity. Wendy gives them away; a dunk, a search with the light, the hook wipes off a memory. |
| 8:59 | blue · Smee → oath | One thought becomes a plan, one leaf takes the blame. Cross to rock, two palms and iron meet. The vacancy on the rock. |
| 8:69 | blue · Hook → his echo | Bluff collapses into belief. Men cling, then recoil. The captain tries to keep hold of the self that's escaping. |
| 8:90 | blue · questioner → Peter | A different deduction or rebuff for each question; true voice, false modesty impossible, Wendy in pain, damp brow, defeated Smee, crow. |
