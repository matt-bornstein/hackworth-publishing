# Director's fitting sheet

Import `leads` and `animateLead` from `src/cast/peter-pan/leads`. Pass
`leads[key].role` to the shared actor factory and set the **pivot** to
`leads[key].scale` (height / 1.72). Do not scale the rig twice. In a swap,
reset the pivot scale too. All measures below are in metres to the scalp,
before hair, hats and the change in height from posing. `eye` is approximate
in the straight bind; use the **current** `eyeL`, `eyeR`, `lips`, `head`,
`handL`, `handR`, `leftHand` and `rightHand` transforms for contact.

| Display | Keys | Height | Eye | For |
| --- | --- | ---: | ---: | --- |
| Peter Pan | `peter`, `peterCloak`, `peterCaptain` | 1.27 | 1.15 | Leaves throughout; Wendy's cloak at the mast; cut-down doublet in XVI. Both hands intact even as captain. |
| Wendy Darling | `toddler` | .87 | .76 | The flower, I |
| Wendy Darling | `wendySchool`, `wendy`, `wendyIsland`, `wendyCloak` | 1.27 | 1.16 | Street frock; white nightgown II–VI; berry & leaf dress VII onward; cloak for leaving and the mast |
| Wendy Darling | `wendySpring`, `wendyLater` | 1.34, 1.44 | 1.23, 1.33 | `forgotten` / `treetops` (old dress); `missed` (new one) |
| Wendy Darling | `wendyBride`, `wendyGrown`, `wendyOld` | 1.73, 1.73, 1.61 | 1.61, 1.61, 1.49 | White & pink at 17:73; `future` and Jane's mother in white; silver hair at 17:168 |
| John Darling | `johnSchool`, `john`, `johnIsland`, `johnSailor` | 1.17 | 1.06 | Sweater; nightshirt; mended knees; second mate |
| Michael Darling | `michaelSchool`, `michael`, `michaelIsland`, `michaelSailor` | 1.00 | .89 | Blue-braided pinafore; nightwear; island suit; fo'c'sle |
| John Darling | `johnGrown` | 1.79 | 1.67 | Bearded |
| Michael Darling | `michaelGrown` | 1.74 | 1.63 | Engine driver |
| Mrs. Darling | `mary`, `maryEvening`, `maryWaiting` | 1.64 | 1.53 | Home; necklace and Wendy's borrowed bracelet II–III; loss / return |
| Mr. Darling | `george`, `georgeEvening`, `georgeWaiting` | 1.76 | 1.64 | City; braided trousers II–III; kennel / return |
| Captain Hook | `hook`, `hookBare` | 1.91 | 1.80 | Command; no hat or cloak in lagoon and down Slightly's shaft |
| Smee | `smee` | 1.66 | 1.55 | Spectacles, sailmaker's coat |
| Jane | `jane`, `janeGrown` | 1.16, 1.69 | 1.05, 1.57 | Nightie; Margaret's mother |
| Margaret | `margaret` | 1.21 | 1.10 | Last flight |

## Props and cue ownership

- `actor.root.getObjectByName('Hook point')` is the actual working tip of
  Hook's iron **right** hand in both costumes. His local right is −X. Use
  `actor.leftHand` for a sword, lantern, vial etc. The right grip is still
  available for IK; it lies inside the prosthesis, **not** at the point.
- Set visibility by absolute cue, after every swap, on `George tie`,
  `Hook hat`, `Hook holder`, `Hook cloak`, `Smee spectacles`. Use `hookBare`
  for the swim and break-in; it has no hat or cloak. No action in
  `animateLead` will undo visibility set by the director.
- `Hook holder` starts hidden. It pivots at `lips`; use `Right ember`
  and `Left ember` for the two smoke and light origins. `Iron right hand`
  uses +Z down the absent palm, +Y towards its inside and carries the
  `Hook point` contact. `Smee spectacles` is a single head-relative group.
- Mary wears `George’s necklace` and `Wendy’s borrowed bracelet` only
  as `maryEvening`. Find the drop near `chest` + (−.012, −.016, .17)
  and the bracelet about one fifth from `handL` towards `elbowL`.
- **Stage props:** John's black topper, Wendy's acorn button and chain,
  the thimble, George's hat, loose items in transit, weapons, pipes, shirt
  sail, bandages and bundles. No permanent duplicate on these costumes.
- Use `peterCloak` from 15:57 to the reveal in 15:67, matching
  `wendyCloak` before the transfer. Peter's captain look has no real hook.
  He imitates it with a finger.
- Call `animateLead(actor, {phase, damp, flight, smile, grief, flush,
  pupil, swing, wind, tears})` once **after** posing, including on direct
  seeks. `phase` is the script cursor, `swing` and `wind` can be signed;
  `damp`, `flight`, `smile`, `grief`, `flush` and `tears` are 0–1.
  `pupil` is the radius in millimetres (1.25–4.4).
  High `flush` lights Hook's two red sparks; use low values for his
  ordinary melancholy. The actor driver owns eye turns and facial morphs.

`Peter Pan` and `Captain Hook` both use `nick` as topology and have rooted
`Hair`. The ordinary display names above are also the portrait names.
