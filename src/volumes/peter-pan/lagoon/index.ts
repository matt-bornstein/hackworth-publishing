import type { Stage } from '../../../world/stage'
import type { XYZ } from '../../../world/workshop'
import type { Visit } from '../story'
import { weather } from './air'
import { caves } from './caves'
import { coral } from './coral'
import { crags } from './crags'
import { grove } from './grove'
import { shoreline } from './shore'
import { lagoonGround } from './soundings'
import { spray } from './spray'
import { tidewater } from './water'

export { lagoonGround, seaLevel } from './soundings'

export function lagoon(s: Stage, v: Visit) {
  const { sea, field } = tidewater(s,v)
  const fork: XYZ = [6.2,2.60,-1.35]
  shoreline(s,field)
  const lamp = grove(s,v,crags(s,field),fork)
  weather(s,v,field,lamp)
  caves(s,v,field)
  coral(s,field)
  return { sea, ground: lagoonGround, fork, ...spray(s,field) }
}
