import type { Stage } from '../../world/stage'
import type { Visit } from './story'
import { boats } from './campo/boats'
import { houses } from './campo/case'
import { festa } from './campo/festa'
import { gardens } from './campo/giardino'
import { loggia } from './campo/loggia'
import { market } from './campo/market'
import { paving } from './campo/paving'
import { prospect } from './campo/prospect'
import { riva } from './campo/riva'
import { theatre } from './campo/teatro'

/** Paragraphs 4–23. The handclasp takes place on a clear strip of wet
 * trachyte. The paired white courses lead straight past both merchants,
 * through the frescoed loggia and up to the shut doors in the garden.
 * The production puts the principals and the carnival company on this plan. */
export function carnival(s: Stage, v: Visit) {
  s.inside = false
  s.music = v.ambience==='street'
  paving(s)
  riva(s)
  boats(s)
  loggia(s)
  houses(s)
  theatre(s)
  gardens(s)
  prospect(s)
  market(s)
  festa(s)
}
