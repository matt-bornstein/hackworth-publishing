import type { Group } from 'three'
import type { Stage } from '../../world/stage'
import { wind } from './automata'
import { cabinet } from './cabinet'
import { decks } from './decks'
import { dive, interior } from './depths'
import { coast } from './land'
import { Log } from './log'
import { play } from './playing'
import { chambers } from './rooms'
import { cityView } from './seascape'
import type { Visit } from './story'

export function build(s: Stage,v: Visit) {
  const log=new Log(s,v)
  s.music=false
  s.inside=false
  switch(v.venue) {
    case 'cabin': case 'café': case 'newsroom': case 'hotel': case 'cottage':
      chambers(s,v)
      cityView(s,v)
      break
    case 'cell': case 'dining': case 'library': case 'gallery': case 'cabinet': case 'guest':
    case 'stair': case 'galley': case 'engine': case 'chart': case 'port': case 'organ':
    case 'lock': case 'sickbay': case 'wheelhouse':
      interior(s,v)
      break
    case 'shelf': case 'meadow': case 'forest': case 'shadows': case 'coral':
    case 'glade': case 'fishery': case 'grotto': case 'wrecks': case 'ridge':
    case 'stonewood': case 'city': case 'icework':
      dive(s,v)
      break
    case 'tikopia': case 'vanou': case 'beach': case 'copse': case 'orchard': case 'camp':
    case 'lava': case 'grove': case 'floes': case 'cape': case 'summit': case 'haven':
      coast(s,v)
      break
    case 'steamer': case 'drydock': case 'brooklyn': case 'frigate': case 'poop':
    case 'forecastle': case 'horn': case 'overboard': case 'carapace': case 'platform':
    case 'watch': case 'anchorage': case 'stranded': case 'pinnace': case 'banks':
    case 'storm': case 'whirlpool': case 'sargasso': case 'crater': case 'pack': case 'polar':
      decks(s,v)
      break
    default: {
      const unknown:never=v.venue
      throw Error(`Unscored stop: ${unknown}`)
    }
  }
  play(log)
}

export function curio(s:Stage,root:Group,v:Visit) {
  return wind(s,root,cabinet[v.motif],v)
}
