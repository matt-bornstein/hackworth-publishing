import { catalog } from './catalog'
import type { VolumeId } from './contract'
import { edition } from './edition'
import { printed, scores } from './scores'

// Type-check every stage against its own score. Only the selected workshop loads.
const books = {
  leagues: edition(scores.leagues,()=>import('./leagues/stage'),printed.leagues),
  'time-machine': edition(scores['time-machine'],()=>import('./time-machine/stage'),printed['time-machine']),
  amontillado: edition(scores.amontillado,()=>import('./amontillado/stage'),printed.amontillado),
  'peter-pan': edition(scores['peter-pan'], async v => (await import('./peter-pan/stage')).forVisit(v), printed['peter-pan']),
  'peter-rabbit': edition(scores['peter-rabbit'], async v => (await import('./peter-rabbit/stage')).forVisit(v), printed['peter-rabbit']),
}

export const volumes = (Object.keys(catalog) as VolumeId[]).map(id=>({
  id, book:books[id], artwork:`/binding/press/${id}`, ...catalog[id],
}))
