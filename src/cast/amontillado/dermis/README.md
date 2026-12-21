# The two close-ups

Poe gives Fortunato a severe cold (1:21), an unsteady gait (1:26), eyes
filmy with rheum (1:29), a cough (1:32) and, after the wine, a startling
sparkle (1:51, 1:54). The intoxication lifts at the wall (1:76). The wet
lower lids, branching vessels and changing colour are our reading of those
passages. His hazel pigment and age, like Montresor's dark eyes and finer
smile lines (1:2), are casting choices. Neither has a painted catchlight.

Call `polish` last in the portrait finish. Call `complexion` on the **live**
actor even for a neutral cue, after setting the facial expression. `flush`,
`pallor`, `sweat` and `tears` are absolute 0–1 values. Pallor suppresses
the flush; tears veil the iris and raise the concave meniscus by up to
0.32 mm. The menisci follow the fitted lower lid triangles and their six
shape deltas. The irises turn with the eye joints; the lid shadow stays
with the head. `pupil` is the radius in millimetres. As the men carry
their lights downstairs the pupils dilate, then constrict at the paired
flambeaux. Only the iris fibres stretch, not the edge of the cornea.

The skin shader approximates subsurface diffusion with a wavelength-dependent
wrap of each shadowed light and a thin-tissue backlight. It keeps the
portrait's original atlas, scalp, beard, normal and roughness layers.
Neutral positions locate the skin charts; derivatives on the posed triangles
orient the relief. Blinks, smiles, grief and brow motion compress different
folds about the eyes, mouth and forehead. The small surface film by the
tear duct perturbs the water reflection separately from the dry skin.
No extra attributes or changes to the refinement worker.

Per appearance, the 1536² face chart, 768² pore tile and paired 1024×512
eye atlas use 13.25 MiB of generated RGBA8 pixels (about 17.7 MiB on the
GPU with mipmaps). Only the eyes are sRGB. The two tear margins together
add one draw and 2,048 triangles. Textures live on the cached appearance;
their GPU allocations release with its last user. Only the small uniforms
and materials are private to each performance.

`node --import tsx --test tests/amontillado-skin.test.ts` exercises the
fitted rigs and assembles Three's WebGL 2 programs in memory. Set
`GLSLANG_VALIDATOR` to the path of a local `glslangValidator` to also
compile and link them offline. The validator alone aliases Three's unused
`average` helper, a reserved name in glslang. No browser or GPU is used.
