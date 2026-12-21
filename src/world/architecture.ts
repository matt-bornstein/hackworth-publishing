import * as T from 'three'
import { bungalow } from './estates/bungalow'
import { chateau } from './estates/chateau'
import { georgian } from './estates/georgian'
import { louisville } from './estates/louisville'
import { Mason } from './estates/mason'
import { ball, box, canvasMap, group, material, metal, plane, surface } from './workshop'
export { skyline } from './boroughs/skyline'
export { lantern } from './grounds/forge'
export { pillar, rail } from './grounds/colonnade'

const trim = 0xeee4ce
const limestone = 0xccbaa0

function panes(litUp: boolean) {
  return material(litUp ? 'gold windows' : 'blue windows', () => {
    const map = canvasMap(192, 320, c => {
      const grad = c.createLinearGradient(0, 0, 0, 320)
      const colors = litUp ? ['#99613a', '#fed380', '#fff3bd', '#e39346'] : ['#304257', '#668293', '#485461', '#21282c']
      colors.forEach((v, i) => grad.addColorStop(i / 3, v))
      c.fillStyle = grad
      c.fillRect(0, 0, 192, 320)
      for (const dir of [0, 1]) {
        c.save()
        if (dir) { c.translate(192, 0); c.scale(-1, 1) }
        c.fillStyle = litUp ? '#7e341e49' : '#c7d8f23e'
        for (let i = 0; i < 4; i++) {
          c.beginPath()
          c.moveTo(0, 0)
          c.lineTo(87 - 17 * i, 0)
          c.quadraticCurveTo(55 - 12 * i, 171, 32 - 7 * i, 219)
          c.lineTo(66 - 13 * i, 320)
          c.lineTo(0, 320)
          c.fill()
        }
        c.restore()
      }
    })
    return litUp
      ? new T.MeshBasicMaterial({ map, color: new T.Color(2.35, 1.54, .94) })
      : new T.MeshStandardMaterial({ map, roughness: .18, metalness: .62 })
  })
}

export function windowFrame(parent: T.Object3D, x: number, y: number, z: number, w: number, h: number, warm: boolean, grand: boolean) {
  const g = group(parent, x, y, z)
  plane(g, panes(warm), w, h, 0, 0, .044)
  const stone = grand ? limestone : trim
  const grid = warm ? 0x4b3829 : 0xc6beb0
  for (const s of [-1, 1]) box(g, stone, .095, h + .15, .154, s * w / 2, 0, .068)
  for (const s of [-1, 1]) box(g, trim, w + .28, .12, .23, 0, s * h / 2, .1)
  box(g, grid, .048, h, .08, 0, 0, .084)
  for (let i = -1; i <= 1; i++) box(g, grid, w, .036, .08, 0, i * h / 4, .084)
  if (grand) {
    box(g, stone, w + .42, .125, .31, 0, h / 2 + .1, .13)
    box(g, trim, w + .48, .065, .35, 0, h / 2 + .19, .16)
    box(g, trim, .2, .31, .3, 0, h / 2 - .065, .147)
  }
  return g
}

export function door(g: T.Object3D, x: number, z: number, wide: boolean, h = 2.53) {
  const w = wide ? 1.9 : 1.16
  const wood = surface('cherry', 0xe4b795, .39)
  box(g, wood, w, h, .14, x, h / 2, z)
  box(g, trim, w + .4, .17, .26, x, h, z)
  for (const s of [-1, 1]) {
    box(g, trim, .13, h, .22, x + s * (w / 2 + .02), h / 2, z)
    for (let k = 0; k < 3; k++) {
      const y = h * (.19 + k * .307)
      box(g, 0x60412b, w * .36, h * .244, .046, x + s * w / 4, y, z + .076)
      box(g, wood, w * .32, h * .22, .031, x + s * w / 4, y, z + .093)
    }
    if (wide || s === 1) {
      const u = x + s * (wide ? .118 : .4)
      box(g, metal(), .07, .31, .035, u, 1.12, z + .129)
      ball(g, metal(), .046, .046, .054, u, 1.16, z + .184)
    }
  }
}

export type House = 'gatsby' | 'buchanan' | 'nick' | 'fay'
const designs = { gatsby: chateau, buchanan: georgian, nick: bungalow, fay: louisville }

/** The origin of a house is the front door; its inhabitants look down +Z. */
export function house(parent: T.Object3D, type: House, x: number, z: number, yaw = 0, bright = false) {
  const g = group(parent, x, 0, z, yaw)
  const model = new Mason(bright)
  designs[type](model)
  model.assemble(g)
  return g
}
