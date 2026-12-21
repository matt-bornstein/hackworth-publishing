import type { Stage } from '../../../world/stage'
import type { Visit } from '../story'
import { hillock } from './camp'
import { canopy } from './canopy'
import { chimney } from './chimney'
import { frost } from './frost'
import { grove } from './grove'
import { hollow, lookout } from './hollows'
import { floor, grotto, perch, shelter, siteOf, tenants, trees } from './layout'
import { life } from './life'
import { lighting } from './light'
import { holloway, mulberry } from './shelter'
import { soil } from './soil'
import { strata } from './strata'
import { canebrake, scatterSeed } from './undergrowth'
import { waters } from './water'

export { trees }
export type Forest = ReturnType<typeof forest>

export function forest(s: Stage, v: Visit) {
  const site = siteOf(v), shafts = tenants(v)
  s.inside = s.shelter = false
  s.bounds = site === 'canopy' ? [-10, 10, -9, 10] : [-19, 19, -16, 16]
  s.heightAt = (x, z) => floor(site, x, z)
  s.view(0, 6.4, 0, 0, 1.15)
  soil(s, site, shafts)
  grove(s, site)
  shafts.forEach(id => hollow(s, id))
  if (site === 'glade' && v.chapter < 13) lookout(s)
  if (site === 'canopy') canopy(s)
  else {
    strata(s, site)
    waters(s, site)
    if (site === 'cane') canebrake(s)
    if (site === 'hillock') hillock(s)
    scatterSeed(s, site, shafts)
    holloway(s, site === 'shore')
    if (site === 'shore') frost(s)
    else mulberry(s)
    if (site === 'gulch') s.hideaway(grotto.x, grotto.z)
    else s.hideaway(shelter.x, shelter.z, Math.PI)
  }
  life(s, v, site)
  lighting(s, v, site)
  const mushroom = site === 'glade' ? chimney(s, v) : null
  return { trees, mushroom, perch }
}
