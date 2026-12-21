// All five pieces are built in grip space and mounted under Stage.live.
// Pose the grip before sampling burn/pour/fill: gravity is in world space.
// The two vessels and torch stand along +Y. On the split, move wine.neck
// out of wine.root; it returns to (0,.14,0), local identity, on rewind.
export { flambeau } from './objects/fire'
export { goblet } from './objects/glass'
export { wine } from './objects/bottles'

// Both tools point along +Z. The trowel works 54 mm below the grip.
// Align the two rapier roots to sheathe; draw at least .883 m along -Z
// before rotating the blade (throat .118, point 1, chape 1.030).
export { rapier, trowel } from './objects/steel'
