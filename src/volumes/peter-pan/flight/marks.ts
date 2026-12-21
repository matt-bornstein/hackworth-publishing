import type { P } from '../../../furniture/workshop'

/** World sockets shared with the director. These are not guide marks. */
export const flightMarks = {
  spire: [-4.8,0,-2.8],
  sea: -4.8,
  nadir: [0,-4.49,-12.25],
  cloud: [2.5,2,-2.5],
  tide: -6,
  sleeper: [2.65,-.62,-2],
  canopy: [-2.6,.46,-3.85],
  sand: [-9,-5.25,-21],
  lagoon: [-18,-6,-31],
  cave: [-20,-4,-24],
  brush: [-6,-4.75,-26],
  boat: [-12,-5.25,-21],
  smoke: [-1,-4,-38],
  muzzle: [4.46,-.6,-19.2],
  gunner: [3.85,-2.45,-22.7],
  watch: [6.5,-2.45,-22.7],
} satisfies Record<string,P | number>
