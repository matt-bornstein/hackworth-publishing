import * as leagues from './leagues/story'
import * as wells from './time-machine/story'
import * as amontillado from './amontillado/story'
import * as barrie from './peter-pan/story'
import * as potter from './peter-rabbit/story'
import type { VolumeId } from './contract'

export const scores = { leagues, 'time-machine': wells, amontillado, 'peter-pan': barrie, 'peter-rabbit': potter }

// Ship the exact public transcriptions as same-origin assets. The shelf
// only needs the contents; load the prose when the binding opens.
export const printed = {
  leagues: new URL('./leagues/text.json',import.meta.url),
  'time-machine': new URL('./time-machine/text.json',import.meta.url),
  amontillado: new URL('./amontillado/text.json',import.meta.url),
  'peter-pan': new URL('./peter-pan/text.json',import.meta.url),
  'peter-rabbit': new URL('./peter-rabbit/text.json',import.meta.url),
} satisfies Record<VolumeId, URL>
