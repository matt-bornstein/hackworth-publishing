# The Cask of Amontillado — surface studies

The ten original texture sets are [Poly Haven assets](https://polyhaven.com/license)
released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
[scans.json](scans.json) records the artist, original capture width in metres,
permanent asset page, direct download URL and SHA-256 of each of the 30 input
images. No previews, rendered lighting, or source files are required at runtime.

| Stage stock | CC0 sources and makers | Treatment for this edition |
| --- | --- | --- |
| `limestone` | [Rock Boulder Dry](https://polyhaven.com/a/rock_boulder_dry) — Dimitrios Savva, Rico Cilliers | Chalk and ochre pigment, softened high points, clustered pits. |
| `brick` | [Medieval Red Brick](https://polyhaven.com/a/medieval_red_brick), [Rock 08](https://polyhaven.com/a/rock_08) — Rob Tuytel | Quilt surviving fired faces without the mortar. Mix in sand and cut pores through the clay. |
| `granite` | [Granite Tile 03](https://polyhaven.com/a/granite_tile_03) — Charlotte Baglioni; [Rock 08](https://polyhaven.com/a/rock_08) — Rob Tuytel; [Marble Rock 02](https://polyhaven.com/a/marble_rock_02) — Amal Kumar | Remove grout. Keep the mineral grains; borrow the hewn relief and fracture network, without the polished finish. |
| `timber` | [Rough Wood](https://polyhaven.com/a/rough_wood) — Rob Tuytel; [White Oak Veneer](https://polyhaven.com/a/white_oak_veneer) — Jenelle van Heerden | Turn grain and normals together, expose darker splits, cut families of wormholes. |
| `plaster` | [Plastered Wall 03](https://polyhaven.com/a/plastered_wall_03), [Rock 08](https://polyhaven.com/a/rock_08) — Rob Tuytel | Scuffed limewash, with granular undercoat in the losses. |
| `paving` | [Rock 01](https://polyhaven.com/a/rock_01) — Rob Tuytel | Cool, traffic-polished faces, pocking and recess shading. |
| `iron` | [Rust Coarse 01](https://polyhaven.com/a/rust_coarse_01) — Dimitrios Savva, Rico Cilliers | Separate reflective bare metal from dull orange oxide and pits. |
| `marble` | [Marble Rock 02](https://polyhaven.com/a/marble_rock_02) — Amal Kumar | Aged ivory polish with recessed, rougher veins. |

## Reproduction

Use the repository's locked Sharp dependency (`npm ci`, Node 22.13+).
From the repository root, optionally populate an external cache and bake
a comparison set:

```sh
node art/amontillado/materials.mjs /tmp/poe-scans /tmp/poe-comparison --download
```

The download flag fetches only missing originals. Alternatively place the
files from the ledger in a flat directory under their original filenames.
This second command works entirely offline and rebuilds the shipping WebPs:

```sh
node art/amontillado/materials.mjs /tmp/poe-scans
node --import tsx --test tests/amontillado-materials.test.ts
```

The baker verifies every source digest before use. It works from 2K scans,
except for the brick faces cut from a 4K wall. The four principal underground
stocks use 2048² colour and normals and 1536² ARM; the other four use 1536²
and 1024². Only `name.webp` is sRGB. `name-n.webp` holds linear OpenGL (+Y)
tangent normals. `name-arm.webp` packs linear ambient occlusion in red,
perceptual roughness in green and metallic fraction in blue.

## Set builders

`stock(kind, tint = 0xffffff, repeat = 1, wet = 0)` in
`src/volumes/amontillado/materials.ts` returns a shared, stage-local material.
Use white for the original colour; clone before changing flags or adding
vertex tints. Call it while building the set, never at module scope.

`repeat` is metres per tile with metre UVs, including `workshop.box` and
`workshop.plane`. Try 1.3–1.8 for masonry, 0.7–1.4 for timber along U, and
0.35–0.75 for iron. On a raw unit-UV face use the inverse tile count. The
geometry supplies individual blocks, mortar and joints. `wet` from 0 to 1
controls absorption and the film catching torchlight. Mineral salts follow
the drying edge. Translated cuts share coordinates across all maps and
retain their orientation as a prop moves; the workshop supplies the final
finer hand finish at a separate physical scale.
