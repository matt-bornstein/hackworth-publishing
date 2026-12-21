import type * as T from 'three'
import { contact, group, random } from './workshop'
import { bouquet } from './botany/blossoms'
import { turn } from './botany/growth'
import { parlorPalm, planter, vase as celadon } from './botany/planters'

export { breeze } from './botany/growth'
export { tree } from './botany/crown'
export { grasses, hedge } from './botany/greenery'
export { flowerBed } from './botany/blossoms'

export function flowers(parent: T.Object3D, x: number, y: number, z: number, color = 0xffe6c4, vase = true) {
  const g = group(parent, x, y, z, random(5525 * x + 123 * z + 1)() * turn)
  if (vase) celadon(g)
  bouquet(group(g, 0, vase ? .297 : 0), color)
  return g
}

export function urn(parent: T.Object3D, x: number, z: number) {
  const g = group(parent, x, 0, z)
  contact(g, 0, 0, 0, 1.7, 1.7)
  planter(g)
  const shrub = group(g, 0, .86, 0, random(78356 * x + 7194 * z)() * turn)
  shrub.scale.setScalar(1.89)
  bouquet(shrub, 0xf59a9e, true)
  return g
}

export function palm(parent: T.Object3D, x: number, z: number) {
  const g = group(parent, x, 0, z, x < 0 ? 1.04 : -1.04)
  contact(g, 0, 0, 0, 1.23, 1.23)
  parlorPalm(g)
}
