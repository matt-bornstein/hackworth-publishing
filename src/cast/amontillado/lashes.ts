import { blend, fade, mix, mm, Piece, sides, tau, type Pin } from '../fitting/pattern'
import type { PortraitFit } from '../portrait'
import { seed } from './fibres'
import type { Principal } from './sittings'

const { sin, cos, abs, PI } = Math

// The two rows where the lid turns in towards the globe have steep
// vertical normals. Select the *front* edge, avoiding both the wet shelf
// behind it and the fold above it. Fit each eye in its own socket frame.
function margin(f: PortraitFit, side: number, upper: boolean) {
  const eye = side > 0 ? f.p.eyeL : f.p.eyeR
  const { attributes: { position, normal, color }, morphAttributes } = f.face.geometry
  const blink = morphAttributes.position![f.face.morphTargetDictionary!.blink]
  const row: { x: number, y: number }[] = []
  for (let i = 0; i < position.count; i++) {
    const x = side * (position.getX(i) - eye.x), y = position.getY(i) - eye.y
    if (color.getW(i) > .95 || abs(y) > .009 || position.getZ(i) < eye.z + .006) continue
    const ny = normal.getY(i), nz = normal.getZ(i)
    if (upper ? x > -.0101 && x < .0146 && ny < -.66 && nz > .42 && blink.getY(i) < -.004 :
      x > -.008 && x < .0138 && ny > .805 && nz > .37 && y < -.002) row.push({ x, y })
  }
  row.sort((a, b) => a.x - b.x)
  if (row.length < 5) throw new Error(`Missing eyelid margin on ${f.role}`)
  return (t: number) => {
    const x = mix(row[0].x, row.at(-1)!.x, t)
    const i = row.findIndex(p => p.x > x), a = row[i - 1], b = row[i]
    return { x: eye.x + side * x, y: eye.y + mix(a.y, b.y, (x - a.x) / (b.x - a.x)) }
  }
}

/** Each follicle samples one skin triangle in the existing expression
 * chart. In addition to its translation the upper shaft rolls down as
 * the eyelid closes. The lower row is shorter and stays below the tears. */
export function lashes(f: PortraitFit, who: Principal, surface: (x: number, y: number, lift: number) => Pin) {
  const full = who === 'Fortunato', random = seed(full ? 19737 : 5951)
  const hairs = new Piece(), roll: number[] = []
  for (const side of sides) for (const upper of [true, false]) {
    const edge = margin(f, side, upper)
    const count = upper ? full ? 79 : 88 : full ? 34 : 39
    for (let j = 0; j < count; j++) {
      const s = (j + .08 + .84 * random()) / count, root = edge(s)
      const y = root.y + mm * (upper ? .32 + .43 * random() : -.58 - .32 * random())
      const weight = .61 + .39 * sin(PI * s)
      const length = weight * (upper ? 4.3 + 2.51 * random() : 2.19 + 1.78 * random())
      const radius = (upper ? .036 : .024) * (.72 + .57 * random())
      const fan = side * (s * .56 - .138 + .18 * (random() - .5))
      const curl = upper ? .21 + .23 * random() : -.2 - .19 * random()
      const angle = upper ? -.087 + .155 * random() : -.286 - .188 * random()
      const turn = upper ? .65 + .21 * random() : 0
      const ink = blend(full ? 0x62432d : 0x463028, full ? 0xa38067 : 0x896751, random() ** 1.5)
      // A round filament with a finite tip, not a fan cut from a card.
      // U runs down the shaft, as on the other combed hair.
      hairs.patch(7, 4, (t, u) => {
        const pin = surface(root.x, y, -.115)
        const r = radius * (1 - .923 * t ** 1.43), a = tau * u
        const dy = length * t * (angle + t * curl) + r * cos(a)
        const dz = length * t * (1 - .14 * t * t)
        pin.p.x += mm * (length * t * fan + r * sin(a))
        pin.p.y += mm * dy
        pin.p.z += mm * dz
        roll.push(0, mm * (dy * (cos(turn) - 1) - dz * sin(turn)),
          mm * (dz * (cos(turn) - 1) + dy * sin(turn)))
        return [pin, fade(ink, (upper ? .87 : 1.22) + .47 * t)]
      })
    }
  }
  return { hairs, roll }
}
