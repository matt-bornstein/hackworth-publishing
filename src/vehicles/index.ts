// Local coordinates are metres: +Y up, +Z forward. Cars rest on y=0;
// a boat's hull crosses its waterline there. Geometry and finishes are shared.
export { motorcar } from './motorcar.ts'
export { carSeats, carSize, type CarKind } from './design.ts'
export { boat } from './boat.ts'
export type { BoatKind } from './shipyard.ts'
