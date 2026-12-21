import { Vector2, type Vector3 } from 'three'
import { bell, clamp, ease, fade, mix, Piece, sides, tau, v, type Field, type Pin } from '../../../cast/fitting/pattern'
import type { PortraitFit } from '../../../cast/portrait'
import { gold, ink, ivory, stitch } from './loom'

const { abs, sin, cos, max, min, PI, atan2, round, floor, hypot } = Math

/** Radial half-sections of the actual dressed head. A small rolling form
 * bridges the nostrils, eye sockets, loose hairs and gaps between curls;
 * neither a spherical hat nor a plane in front of the eyes will seat here.
 * h is in mm above the eyes and a in radians from the midline. */
export function headForm(f: PortraitFit) {
  const centre = f.p.head.clone().setY(f.p.eyeL.y)
  const n = 128, rows = 91, grid = new Float32Array(n * rows)
  const crown = new Float32Array(n)
  let top = 0
  for (const mesh of [f.face, f.hair]) {
    const p = mesh.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i) - centre.y, z = p.getZ(i) - centre.z
      if (y < -.144 || abs(x) > .16 || z < -.217) continue
      const index = round(n * atan2(x, z) / tau), row = round(32 + y * 200)
      const radius = hypot(x, z)
      top = max(top, y)
      for (let j = -4; j <= 4; j++) {
        const slot = (index + j + n) % n
        const end = radius - .00072 * j * j
        if (y >= .011) crown[slot] = max(crown[slot], end)
        for (let k = max(0, row - 4); k <= min(rows - 1, row + 4); k++) {
          const b = slot + k * n
          grid[b] = max(grid[b], end - .00065 * (k - row) ** 2)
        }
      }
    }
  }
  const at = (a: number, h?: number) => {
    const t = (a / tau - floor(a / tau)) * n
    const i = floor(t), j = (i + 1) % n
    if (h === undefined) return mix(crown[i], crown[j], t - i)
    const row = clamp((32 + h * .2) / (rows - 1)) * (rows - 1)
    const y = min(floor(row), rows - 2)
    const r = (b: number) => mix(grid[b + n * y], grid[b + n * (y + 1)], row - y)
    return mix(r(i), r(j), t - i)
  }
  const pin = (a: number, h: number, radius: number): Pin => ({
    p: v(radius * sin(a), h * .001, radius * cos(a)).add(centre), bind: 'head',
  })
  return { at, centre, top, pin }
}

export type Form = ReturnType<typeof headForm>
type Kind = 'larva' | 'moretta' | 'harrier' | 'leaf' | 'wing' | 'domino' | 'lacquer'
export type Mask = [shape: Kind, pigment: number, edge: number, tilt: number]

// Right and left halves run all the way from their own orbital apertures
// to a common centre seam. Leave the mouth free for the street instruments.
function margin(shape: Kind) {
  const full = shape === 'larva' || shape === 'moretta', leaf = shape === 'leaf', wing = shape === 'wing'
  const beak = shape === 'harrier', simple = shape === 'domino'
  const edge = shape === 'moretta' ? 1.03 : 1.354
  const high = leaf ? 57 : wing ? 68 : simple ? 28 : full ? 44 : 38
  const nose = full ? -114 : beak ? -68 : simple ? -24 : -41
  const chin = shape === 'larva' ? -109 : -104
  const contour = [
    [edge, 0], [edge - .013, wing ? 38 : 17], [edge * .856, wing ? 62 : leaf ? 29 : high * .61],
    [.674, high * (leaf ? 1.02 : .78)], [.386, high * (wing ? .51 : .97)],
    [.158, leaf ? 36 : high * .86], [0, leaf ? 64 : high * .694], [0, 13],
    [0, 0], [0, .38 * nose], [0, nose], [.153, full ? chin : -.393 * abs(nose)],
    [.382, full ? chin + 4 : simple ? -21 : -32], [.693, full ? -84 : wing ? -45 : -31],
    [edge * .819, full ? -47 : leaf ? -37 : -21], [edge - .032, full ? -18 : -12], [edge, 0],
  ]
  return (u: number) => {
    const i = min(15, floor(u * 16)), t = u * 16 - i
    const [a, y] = contour[i], [b, z] = contour[i + 1]
    return [mix(a, b, t), mix(y, z, t)]
  }
}

function pupils(eye: Vector3, form: Form, twist: number, shape: Kind) {
  let centre = .31
  for (let n = 0; n < 4; ++n) centre = Math.asin(abs(eye.x) / (form.at(centre, 0) + .004))
  const half = shape === 'moretta' ? .173 : .201
  return (a: number, h: number) => {
    const theta = atan2(h * .001, .086 * (a - centre))
    const u = cos(theta)
    return [centre + half * u, (11.51 - 3.3 * abs(u)) * sin(theta) + twist * u]
  }
}

export function mask(f: PortraitFit, form: Form, [shape, pigment, edge, tilt]: Mask, metal: Piece) {
  const shell = new Piece(), ribbons = new Piece()
  const moretta = shape === 'moretta', larva = shape === 'larva', beak = shape === 'harrier'
  const contour = margin(shape)
  const accent = shape === 'wing' || shape === 'leaf' || beak
  for (const k of sides) {
    const opening = pupils(k > 0 ? f.p.eyeL : f.p.eyeR, form, tilt, shape)
    const field: Field = (u, t, lift = 0) => {
      const [a, h] = contour(u), [b, w] = opening(a, h)
      const yaw = mix(b, a, t), y = mix(w, h, t)
      const base = form.at(k * yaw, y)
      const cheek = bell(yaw, .614, .294) * bell(y, -23, 18)
      const ridge = bell(yaw, 0, beak ? .184 : .134) * ease(6, -32, y)
      const lip = larva ? (.137 - .043 * yaw) * ease(.96, .63, yaw) * ease(-8, -56, y) : 0
      const round = moretta ? (.113 - .021 * yaw) * ease(1, .76, yaw) : 0
      const projection = (beak ? .068 : moretta ? .002 : .011) * ridge
      const radius = max(base, lip, round) + .0042 + .003 * cheek + projection
      return form.pin(k * yaw, y, radius + lift * .001)
    }
    // Formed papier-mâché, turned back and lined at the temple and eye.
    // Normal forces follow the raised cheek and the sharply folded larva.
    shell.patch(96, 18, (u, t) => {
      const line = .986 - .14 * cos(tau * t) - .092 * cos(tau * u * 3)
      const dye = accent && t >= .89 ? edge : pigment
      return [field(u, t), fade(dye, line)]
    })
    // Omit the shared nose seam from the binding of the outside edge.
    for (const side of [0, 1]) {
      shell.patch(36, 3, (u, t) => [field(.375 * u + side * .625, 1, -3 * t), fade(edge, .8 - .5 * t)])
      ribbons.cord(edge, 1.53, u => field(.375 * u + side * .625, 1, .15), 36)
    }
    shell.patch(96, 3, (u, t) => [field(u, 0, -2.8 * t), fade(pigment, .63 - .48 * t)])
    ribbons.cord(edge, 1.36, u => field(u, 0, .066), 88)
    if (accent || shape === 'lacquer') {
      // Gilded scrolls between the rim and the brow, with tiny pins at
      // the inner turns. Keep the bridge itself free of duplicated trim.
      for (let j = 0; j < 4; ++j) {
        const a = .067 + .079 * j
        const scroll = (u: number) => {
          const turn = u * 2.6 * PI
          return field(a + .036 * (1 - .67 * u) * cos(turn),
            .619 + .208 * (1 - .79 * u) * sin(turn), 1.31)
        }
        metal.cord(edge, 1.05, scroll, 26, 5)
        const at = scroll(1)
        metal.stud(at, at.p.clone().sub(form.centre), 2.35, j === 2 ? gold : ivory, 1.74)
      }
      metal.cord(edge, 1.2, u => field(.674 + .287 * u, .633 + .142 * sin(13 * u), 1.16), 29)
      if (shape === 'leaf') for (let j = 0; j < 3; ++j) {
        const at = field(.684 + j * .067, 1)
        metal.cord(gold, .87, t => ({ p: at.p.clone().add(v(0, -.013 * t, 0)), bind: 'head' }), 4)
        const tip = { p: at.p.clone().add(v(0, -.014, 0)), bind: 'head' }
        metal.stud(tip, v(0, -.39, 1), 3.1, ivory, 3.5)
      }
    }
    if (!moretta) {
      const pin = field(0, 1)
      metal.stud(pin, pin.p.clone().sub(form.centre), 3.63, edge, 1.5)
      ribbons.patch(46, 5, (u, t) => {
        const a = mix(contour(0)[0], PI, u)
        const h = 12 * (t - .5) + 12 * sin(PI * u) - 12 * u
        const r = form.at(k * a, h) + .0019 * sin(PI * t)
        return [form.pin(k * a, h, r), fade(ink, .71 + .29 * sin(PI * t))]
      })
    }
  }
  const label = `Masque · ${shape}`
  if (moretta) stitch(f, label, shell, 'linen', .42)
  else f.stitch(label, shell, {
    normalMap: f.fabric.material.normalMap, normalScale: new Vector2(.113, .113),
    roughnessMap: f.fabric.material.roughnessMap, roughness: larva ? .66 : .449,
    clearcoat: larva ? .116 : .36, clearcoatRoughness: .297,
  })
  stitch(f, 'Visor · eye binding and tapes', ribbons, 'linen')
}
