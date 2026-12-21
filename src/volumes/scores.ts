import * as leagues from './leagues/story'
import * as wells from './time-machine/story'
import type { VolumeId } from './contract'

export const scores = { leagues, 'time-machine': wells }

// Ship the exact public transcriptions as same-origin assets. The shelf
// only needs the contents; load the prose when the binding opens.
export const printed = {
  leagues: new URL('./leagues/text.json',import.meta.url),
  'time-machine': new URL('./time-machine/text.json',import.meta.url),
} satisfies Record<VolumeId, URL>
