# Peter Pan — the island, the ship and the nursery

The fourteen original PBR texture sets are [Poly Haven assets](https://polyhaven.com/license)
released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
The [source ledger](scans.json) records each artist, asset page, capture
width in metres (rounded to a millimetre), original download URL and SHA-256
for the 56 inputs. The runtime uses only the 24 bundled WebPs, without
requesting the original files, catalog or preview images.

| Stock | CC0 scans and makers | Treatment for this edition |
| --- | --- | --- |
| `bark` | [Bark Brown 02](https://polyhaven.com/a/bark_brown_02) — Rob Tuytel | Warm the cork, follow the vertical splits with dark resin and pick out lichen on the high ridges. |
| `earth` | [Forest Ground 06](https://polyhaven.com/a/forest_ground_06) — Charlotte Baglioni; [Mud Forest](https://polyhaven.com/a/mud_forest) — eye-candy.xyz | Press the mud into a gritty woodland path. Leave fragments of fallen leaves raised above it. |
| `moss` | [Forest Leaves 02](https://polyhaven.com/a/forest_leaves_02) and [Moss Wood](https://polyhaven.com/a/moss_wood) — Rob Tuytel | Lift colonies clear of the wood joints and quilt them over the forest floor, leaving the tallest stems exposed. |
| `sand` | [Coast Sand 04](https://polyhaven.com/a/coast_sand_04) — Rob Tuytel, Dario Barresi; [Damp Beach Sand 02](https://polyhaven.com/a/damp_beach_sand_02) — Dimitrios Savva | Set bleached shell fragments into finer sand. A wet beach absorbs more light than the dry one. |
| `reef` | [Coral Ground 02](https://polyhaven.com/a/coral_ground_02) and [Rock 3](https://polyhaven.com/a/rock_3) — Rob Tuytel | Rose and cream carbonate with pitted sea rock showing through; polish the crests, retain rougher hollows. |
| `plank` | [Oak Wood Planks](https://polyhaven.com/a/oak_wood_planks) — Dimitrios Savva; [Brown Planks 03](https://polyhaven.com/a/brown_planks_03) — Rob Tuytel | Align grain and tangent vectors, splice out photographed joints and wear through to greyer fibres in the checks. Each deck seam is geometry. |
| `linen` | [Rough Linen](https://polyhaven.com/a/rough_linen) — colormass, Rico Cilliers | Remove the blue dye for a warm ivory ground. Keep the thread crossings in register, even on moving sails and pleats. |
| `slate` | [Dark Rock 02](https://polyhaven.com/a/dark_rock_02) — Amal Kumar; [Roof Slates 03](https://polyhaven.com/a/roof_slates_03) — Rob Tuytel | Sample the individual faces clear of roof overlaps. Combine their grain with the cleavage of darker rock and a cool London blue. |

`timber`, `iron`, `limestone`, `granite`, `marble`, `brick`, `paving` and
`plaster` reuse the existing [Amontillado scans and finishes](../amontillado/CREDITS.md)
directly. They are not copied into this directory.

## Rebuilding the maps

Use Node 22.13+ and the repository's locked Sharp version (`npm ci`).
From the repository root, explicitly fetch missing originals into an
external cache and bake a comparison set:

```sh
node art/peter-pan/materials.mjs /tmp/barrie-scans /tmp/barrie-comparison --download
```

Alternatively, put each input from the ledger in a flat directory under
its original filename. The press verifies every digest before use. Without
`--download` the following commands work offline:

```sh
node art/peter-pan/materials.mjs /tmp/barrie-scans
node --import tsx --test tests/peter-pan-materials*.test.ts
```

The shader tests assemble both lighting paths in Node. Optionally set
`GLSLANG_VALIDATOR` to a local `glslangValidator` executable to compile and
link each GLSL ES 3.00 pair and check its active texture units.

The press cuts 2K diffuse, OpenGL normal, ARM and displacement images
together. Height guides wear, colour and cavity shading during the bake;
it doesn't cost a separate runtime sampler. `name.webp` is sRGB pigment,
`name-n.webp` is a linear +Y tangent normal, and `name-arm.webp` is linear
ambient occlusion (red), perceptual roughness (green) and metallic fraction
(blue, zero before encoding). Bark, plank and reef use 1280² colour and
normal plates, linen 1152² and the other four 1024². ARM is 768² for the
first four and 640² for the others.

## Set builders

Call `stock(kind, tint = 0xffffff, repeat = 1, wet = 0)` in
`src/volumes/peter-pan/materials.ts` during stage construction. White preserves
the graded pigment. Clone before changing flags, side or vertex colours.
`repeat` is metres per tile on metre UVs (including workshop boxes and
planes), or the reciprocal tile count on unit UVs. Plank and timber run
along U; bark runs up V. Try 1–1.4 m on the deck, 1–1.6 m for bark, 1.5–2.5 m
on the reef or trail and 0.27–0.55 m for nursery sheets and sailcloth.

Wetness runs from 0 to 1. It changes absorption, gloss and the apparent
relief under the water film. Salt collects at the drying edges on sea rock,
sand and deck boards. Except on woven cloth, the shader translates matching
cuts of all three images to break up repeats without turning the grain.
It keeps the standard lighting and the workshop's finer hand finish in
both the direct and HDR rendering paths.
