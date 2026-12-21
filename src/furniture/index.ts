/**
 * 1922 Long Island: freestanding props in meters, +Y up, facing +Z.
 * The origin is the floor or tabletop; the chandelier hangs from its origin.
 *
 * Constructors are synchronous. Each instance owns its transforms, but like
 * finishes and repeated designs share materials and indexed geometry. Preserve
 * the linear RGB `color` attribute when combining these with static room meshes.
 *
 * All models and the seven surface paintings in ./inlay are original artwork.
 * Lettering on the miniatures is rasterized in Liberation Serif (SIL OFL).
 */
export { sofa, armchair } from './upholstery.ts'
export { chair, table } from './tables.ts'
export { bed } from './bed.ts'
export { desk, bookcase } from './cabinetry.ts'
export { piano } from './piano.ts'
export { gramophone } from './gramophone.ts'
export { telephone, clock } from './objects.ts'
export { lamp, chandelier } from './lighting.ts'
