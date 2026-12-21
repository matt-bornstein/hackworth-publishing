import { CylinderGeometry, type Group } from 'three'
import type { Stage } from '../../../world/stage'
import { ball, batch, group, mesh, metal, random, rod, type XYZ } from '../../../world/workshop'
import { stock } from '../materials'
import { rush } from './rush'

export const marker: XYZ = [.52, 0, -.60]
export const onStave: XYZ = [.52, .98, -.60]
export const hatYaw = -.42

/** Chest-high, with a charred X and old iron shoe. Keep the top and
 * the two turns of twine clear: they will take the sail in IX. */
export function stave(s: Stage) {
  const pole = group(s.live, ...marker), rng = random(8116)
  pole.name = 'Treasure stave'
  const wood = stock('timber', 0xd49e64, .43, .62), grain = stock('bark', 0x946338, .19, .52)
  const flax = stock('linen', 0xeece89, .10, .47), scale = metal(0x563d2d, .58)
  const geo = new CylinderGeometry(.021,.03,1.126,36,30)
  const { position, uv } = geo.attributes
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
    const a = Math.atan2(x,z), r = .999+.036*Math.sin(7*a+4*y)+.021*Math.cos(14*a-y)
    position.setXYZ(i, x*r,y,z*r)
    uv.setXY(i,y+.72,.161*uv.getX(i))
  }
  geo.computeVertexNormals()
  mesh(pole,geo,wood,0,.557,0)
  for (let i=0; i<20; i++) {
    const a = i*.31, y = .009+rng()*.9
    const path = Array.from({length:6},(_,j): XYZ => {
      const h = y+.022*j, r = .03-.008*h + rng()*.0015
      return [r*Math.sin(a+.01*j),h,r*Math.cos(a+.01*j)]
    })
    rush(pole,grain,.0011,path,.91)
  }
  for (const k of [-1,1]) rod(pole,0x411e13,.003,[k*.017,.70,.021],[-k*.017,.77,.021])
  rod(pole,scale,.006,[0,-.053,0],[0,.069,0],.033)
  for (const k of [-1,1]) ball(pole,scale,.006,.006,.003,0,.054,k*.031)
  for (const h of [.18,1.018]) {
    const r = .032-.008*h
    rush(pole, flax, .0026, Array.from({length:65},(_,j): XYZ => {
      const a = j*Math.PI/6
      return [r*Math.sin(a),h+.00044*j,r*Math.cos(a)]
    }))
    rush(pole, flax, .0028, [[0,h,r],[.028,h+.018,.028],[.023,h+.01,.067],[.005,h+.012,.047],[0,h+.022,r]])
  }
  batch(pole)
  s.block(marker[0],marker[2],.09,.09)
  return pole
}

/** The staff stays behind neither on the rock nor on the last course of
 * the barque. The caller keeps the footprint returned when it was built. */
export function followHull(wall: number[], hull: Group, rx: number, rz: number) {
  const { x, z } = hull.position
  const a = hull.rotation.y, c = Math.abs(Math.cos(a)), b = Math.abs(Math.sin(a))
  const w = rx*c + rz*b, d = rz*c + rx*b
  wall[0] = x-w
  wall[1] = x+w
  wall[2] = z-d
  wall[3] = z+d
}
