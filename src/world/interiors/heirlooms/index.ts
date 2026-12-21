import type { Stage } from '../../stage'
import { cottage } from './cottage'
import { drawing } from './eastEgg'
import { stateHall } from './hall'
import { kitchenThings, luncheon } from './pantry'
import { wardrobe } from './tailoring'

/** Dress the occupied floor plan after the regular set and cast are in
 * place. Everything static goes through the stage's normal finish batches. */
export function heirlooms(stage: Stage): void {
  switch (stage.id) {
    case 'parlor':
    case 'crimson':
    case 'salon': return drawing(stage)
    case 'lunch': return luncheon(stage)
    case 'preparations':
    case 'tea':
    case 'reunion': return cottage(stage)
    case 'kitchen':
    case 'eastKitchen': return kitchenThings(stage)
    case 'singing':
    case 'gallery':
    case 'piano':
    case 'riders':
    case 'sleepless':
    case 'dawn':
    case 'father': return stateHall(stage)
    case 'shirts': return wardrobe(stage)
  }
}
