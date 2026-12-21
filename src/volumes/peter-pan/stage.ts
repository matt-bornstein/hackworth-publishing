import type { Stage } from '../../world/stage'
import { air } from './air'
import { curio } from './curios'
import { Direction } from './direction'
import type { Visit } from './story'

// A set is the contract between the joiner and the director. Only load the
// machinery for this cut, and let the script address its real, moving parts.
function production<Set>(make: (s:Stage, v:Visit) => Set, direct: (d:Direction, set:Set) => void) {
  return {
    curio,
    build(s: Stage, v: Visit) {
      const d = new Direction(s,v)
      const set = make(s,v)
      direct(d,set)
      const atmosphere = air(s,v)
      if (atmosphere) d.after(atmosphere)
    },
  }
}

function nurseryScript(v: Visit) {
  if (v.chapter === 1 || v.chapter === 2 && v.start < 51 || v.chapter === 11) return import('./firsts')
  if (v.chapter === 2 || v.chapter === 3 && v.start < 48) return import('./friday')
  if (v.chapter === 3) return import('./lessons')
  if (v.chapter === 17 && v.start >= 74) return import('./springs')
  return import('./return')
}

export async function forVisit(v: Visit) {
  switch (v.venue) {
    case 'garden': case 'london': {
      const [{ london }, { play }] = await Promise.all([import('./london'), import('./streets')])
      return production(london,play)
    }
    case 'nursery': {
      const [{ nursery }, { play }] = await Promise.all([import('./nursery'), nurseryScript(v)])
      return production(nursery,play)
    }
    case 'roofs': case 'wind': case 'island': {
      const [{ flight }, { play }] = await Promise.all([import('./flight'), import('./flying')])
      return production(flight,play)
    }
    case 'trail': case 'glade': case 'gulch': case 'canopy': {
      const [{ forest }, { play }] = await Promise.all([import('./forest'),
        v.chapter === 5 ? import('./procession') : v.chapter === 6 || v.venue === 'canopy'
          ? import('./builders') : import('./raid')])
      return production(forest,play)
    }
    case 'burrow': {
      const [{ burrow }, { play }] = await Promise.all([import('./burrow'),
        v.chapter === 13 ? import('./rescue') : v.chapter >= 11 ? import('./storytime') : import('./hearth')])
      return production(burrow,play)
    }
    case 'lagoon': {
      const [{ lagoon }, { play }] = await Promise.all([import('./lagoon'),
        v.chapter === 8 && v.start < 116 ? import('./oars') : import('./tides')])
      return production(lagoon,play)
    }
    case 'ship': {
      const [{ ship }, { play }] = await Promise.all([import('./ship'),
        v.chapter !== 15 ? import('./watch') : v.start < 71 ? import('./cabin') : import('./duel')])
      return production(ship,play)
    }
  }
}
