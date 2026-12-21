import type { Stage } from '../../stage'
import { city, lift } from './city'
import { diningRooms } from './dining'
import { offices } from './offices'
import { suites } from './suites'
import { library } from './voyage'

const dressing: Partial<Record<Stage['id'], (s: Stage) => void>> = {
  apartment: city, upstairs: city, jordan: city, lift,
  library, calls: library, schedule: library,
  bonds: offices, office: offices, phone: offices,
  bridal: suites, mckee: suites, parting: suites, plaza: suites,
  club: diningRooms, cellar: diningRooms, plazaTea: diningRooms,
}

/** Dress only these visits, after blocking the cast and before Stage.prepare. */
export function collections(stage: Stage): void {
  dressing[stage.id]?.(stage)
}
