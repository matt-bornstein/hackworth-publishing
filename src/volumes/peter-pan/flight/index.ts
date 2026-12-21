import type { Stage } from '../../../world/stage'
import type { Visit } from '../story'
import { air } from './air'
import { island } from './island'
import { flightMarks } from './marks'
import { roofs } from './roofs'
import { crossing } from './wind'

export { flightMarks }

export function flight(s: Stage, v: Visit) {
  s.inside = s.shelter = false
  s.view(0,4.7,0,0,1.55)
  const sky = air(s,v)
  switch (v.venue) {
    case 'roofs': roofs(s,sky); break
    case 'wind': crossing(s,sky); break
    case 'island': island(s,v,sky); break
    default: throw new Error(`No flight setting at ${v.id}`)
  }
  return flightMarks
}
