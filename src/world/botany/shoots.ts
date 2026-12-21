import * as T from 'three'
import { random } from '../workshop'
import { Growth, leaves, plant, radial, spiral, turn } from './growth'
import { leaf } from './lamina'

export type Shoot = { frame: T.Matrix4; sun: number; hue: number }

const variants = 3
const templates = new Map<string, T.BufferGeometry[]>()
const oakColors = [0x749739, 0x96ad48, 0x557932, 0x7b9847, 0x638128]
const ashColors = [0x668733, 0x7c9e49, 0x598843, 0x6e973d, 0x8fa94c]
const autumnColors = [0xffac27, 0xe76316, 0xd45820, 0xffcb47, 0xe28f27]

/** One flexible terminal system. The same petiole positions and growth
 * directions are kept when thinning its geometry across the lawn. */
function branchlet(ash: boolean, autumn: boolean, detail: boolean, variant: number) {
  const rand = random(77225 + variant * 28103)
  const g = new Growth(p => .069 * Math.max(0, p.y) ** 1.4 + .057 * (p.x * p.x + p.z * p.z))
  const palette = autumn ? autumnColors : ash ? ashColors : oakColors
  const axis = Array.from({ length: 8 }, (_, i) => {
    const t = i / 7
    return radial(t * 4 + variant, .066 * Math.sin(t * 2.4), t * .728)
  })
  const wood = autumn ? 0x816140 : 0x73613c
  g.sweep(axis, axis.map((_, i) => .012 - .00134 * i), detail ? 5 : 3, wood)
  for (let i = 1; i <= 7; i++) {
    const a = i * spiral + variant + rand() * .46
    const spread = .194 + .139 * Math.sin(i * .492) + .087 * rand()
    const rise = .15 + .118 * rand(), twist = rand() * .57 - .29
    const count = ash ? 4 : 5, stalk = [axis[i]]
    for (let j = 1; j <= count; j++) {
      const t = j / count
      const p = radial(a + twist * t, spread * t, rise * t + .065 * Math.sin(t * Math.PI))
      stalk.push(p.add(axis[i]))
    }
    g.sweep(stalk, stalk.map((_, j) => .006 - .0048 * j / count), detail ? 4 : 3, wood)
    // White ash: three opposed pairs plus the terminal leaflet. Oak:
    // alternate buds, with the last leaf following the axis of the twig.
    for (let j = 1; j <= count; j++) {
      const terminal = j === count
      const forward = stalk[j].clone().sub(stalk[j - 1]).normalize()
      const n = ash && !terminal ? 2 : 1
      for (let k = 0; k < n; k++) {
        const side = terminal ? 0 : (j + k) % 2 ? 1 : -1
        const direction = radial(a + side * 1.57, Math.abs(side), rand() * .75 - .51)
        direction.addScaledVector(forward, .39 + .57 * rand()).normalize()
        const length = (ash ? .127 : .163) * (.92 + .41 * rand())
        const width = length * (ash ? .265 : .339) * (.94 + .136 * rand())
        const color = palette[Math.floor(palette.length * rand())]
        const phase = rand() * turn
        if (detail) {
          const bud = stalk[j].clone().addScaledVector(direction, .019)
          g.sweep([stalk[j], bud], [.0022, .0013], 3, autumn ? 0xad6732 : 0x869346)
          leaf(g, ash ? 'ash' : 'oak', bud, direction.multiplyScalar(length), width, color, phase)
        } else {
          // The simplified margin spans the sinuses, so narrow it slightly
          // to keep the same light passing through when switching tiers.
          g.blade(stalk[j], direction.multiplyScalar(length + .019), width * (ash ? .95 : .9), .021, color, 2, 0, Math.cos(phase))
        }
      }
    }
  }
  return g.finish(ash ? 'Ash • pinnate leaf sprays' : 'Oak • lobed leaves and petioles')
}

export function branchlets(parent: T.Group, shoots: Shoot[], ash: boolean, autumn: boolean, detail: boolean, habit: number) {
  const key = `${ash}:${autumn}:${detail}`
  if (!templates.has(key)) {
    templates.set(key, Array.from({ length: variants }, (_, i) => branchlet(ash, autumn, detail, i)))
  }
  const cool = new T.Color(autumn ? 0xff9c73 : 0xc6e4f8)
  const gold = new T.Color(autumn ? 0xffffbd : 0xfffabb)
  const shade = new T.Color()
  templates.get(key)!.forEach((model, k) => {
    const set = plant(parent, model, leaves(), Math.ceil((shoots.length - k) / variants))
    for (let j = 0; j < set.count; j++) {
      const { frame, sun, hue } = shoots[k + j * variants]
      set.setMatrixAt(j, frame)
      set.setColorAt(j, shade.copy(cool).lerp(gold, hue * habit).multiplyScalar(sun * 1.16))
    }
  })
}
