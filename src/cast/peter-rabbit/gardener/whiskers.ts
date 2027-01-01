import type { Vector3 } from 'three'
import { form } from '../../amontillado/forms'
import { finish, stitch } from '../../amontillado/loom'
import { blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { random } from '../../../world/workshop'

const { abs, sin, cos, PI, min, max, floor } = Math
type Root = { point: Vector3; a: number; b: number; c: number; u: number; w: number }

/** A small orthographic chart of the finished face, in millimetres.
 * Keep barycentrics: an eyebrow rooted in the forehead needs exactly the
 * sculpt's six deformations, even between two neighbouring vertices. */
function chart(f: PortraitFit) {
  const { attributes: { position, color }, index } = f.face.geometry
  const bins = new Map<number, number[]>()
  const bin = (x: number) => floor(x * 180)
  for (let i = 0; i < index!.count; i += 3) {
    const a = index!.getX(i)
    if (color.getW(a) > .95 || position.getZ(a) < .06 || abs(position.getX(a)) > .13) continue
    const b = index!.getX(i + 1), c = index!.getX(i + 2)
    const x = [a, b, c].map(j => bin(position.getX(j))), y = [a, b, c].map(j => bin(position.getY(j)))
    for (let j = min(...x); j <= max(...x); j++) for (let k = min(...y); k <= max(...y); k++) {
      const key = j + 99 * k
      if (!bins.has(key)) bins.set(key, [])
      bins.get(key)!.push(i)
    }
  }
  const eye = f.p.eyeL.y
  return (horizontal: number, vertical: number) => {
    const x = horizontal * mm, y = eye + vertical * mm
    let hit: Root | undefined
    for (const i of bins.get(bin(x) + 99 * bin(y)) ?? []) {
      const a = index!.getX(i), b = index!.getX(i + 1), c = index!.getX(i + 2)
      const dx = x - position.getX(a), dy = y - position.getY(a)
      const bx = position.getX(b) - position.getX(a), by = position.getY(b) - position.getY(a)
      const cx = position.getX(c) - position.getX(a), cy = position.getY(c) - position.getY(a)
      const det = bx * cy - by * cx
      if (abs(det) < 1e-13) continue
      const u = (cy * dx - cx * dy) / det, w = (bx * dy - by * dx) / det
      if (min(u, w, 1 - u - w) < 0) continue
      const z = (1 - u - w) * position.getZ(a) + u * position.getZ(b) + w * position.getZ(c)
      if (!hit || hit.point.z < z) hit = { point: v(x, y, z), a, b, c, u, w }
    }
    return hit
  }
}

type Chart = ReturnType<typeof chart>

class Brush extends Piece {
  private roots: Root[] = []
  private length: number[] = []

  lock(root: Root, offset: Vector3, fall = 0): Pin {
    this.roots.push(root)
    this.length.push(fall)
    return { p: root.point.clone().addScaledVector(offset, mm),
      bind: fall ? ['head', 'chest', .72 * ease(.14, 1, fall)] : 'head' }
  }

  grow(f: PortraitFit, name: string, refine = false) {
    const { normalMap, roughnessMap } = f.hair.material
    const mesh = stitch(f, name, this, { normalMap, roughnessMap, sheen: .23, sheenColor: 0xfff4e1,
      roughness: .77, specularIntensity: .37 })
    const original = mesh.geometry.attributes.position.array
    const targets = Object.entries(f.face.morphTargetDictionary!).sort((a, b) => a[1] - b[1])
    for (const [expression, key] of targets) {
      const change = f.face.geometry.morphAttributes.position![key], posed = new Float32Array(original)
      for (let i = 0; i < this.count; i++) {
        const { a, b, c, u, w } = this.roots[i]
        for (let j = 0; j < 3; j++) {
          const shift = change.getComponent(a, j) * (1 - u - w) +
            change.getComponent(b, j) * u + change.getComponent(c, j) * w
          posed[3 * i + j] += shift * (1 - .63 * this.length[i])
        }
      }
      form(mesh, expression, posed)
    }
    mesh.userData.followsFace = true
    if (this.length.some(n => n > 0)) {
      const gust = new Float32Array(original)
      for (let i = 0; i < this.count; i++) {
        const weight = this.length[i] ** 2
        gust[3 * i] += weight * (.033 + .018 * sin(69 * original[3 * i + 1]))
        gust[3 * i + 1] += weight * .013
        gust[3 * i + 2] += weight * .021
      }
      form(mesh, 'gust', gust)
    }
    if (refine) mesh.userData.refineAs = 'Trim'
  }
}

function spectacles(f: PortraitFit, skin: Chart) {
  const frame = new Piece(), lenses = new Piece()
  const ox = 0x653e2a, brass = 0xd19555
  const middle = f.p.eyeL.clone().setX(0), spacing = f.p.eyeL.x / mm
  const saddle = skin(0, -6)!
  const depth = max(37, (saddle.point.z - middle.z) / mm + 4)
  const mark = (x: number, y: number, z: number): Pin => ({
    p: middle.clone().addScaledVector(v(x, y - .024 * x, z), mm), bind: 'head',
  })
  // Small, almost round reading glasses slipped down a long nose; the
  // wire returns behind each ear, with knuckles and a hinge pin at the rim.
  for (const k of sides) {
    const ring = (a: number, r: number, z: number) => mark(k * (spacing + 21 * cos(a) * r),
      -12 + 22.7 * sin(a) * r, depth - 3.3 * cos(a) * r + 1.72 * sin(a) * r + z)
    for (const side of sides) {
      frame.cord(side > 0 ? ox : brass, 1.24, t => ring(t * tau, 1, .86 * side), 76, 8)
      lenses.patch(20, 20, (u, t) => {
        const { r, a } = disk(u, t)
        return [ring(a, r, side * (.67 + 2.37 * (1 - r * r))), blend(0xfff9e4, 0x91b2b4, r ** 12)]
      })
    }
    const hinge = spacing + 28
    for (const h of [-10, -6]) {
      frame.cord(ox, 1.48, t => mark(k * mix(spacing + 20, hinge, t), h, depth - 3), 6)
      frame.stud(mark(k * hinge, h, depth - 3), v(0, 1), 2.84, brass, 3)
    }
    const wire = (t: number) => mark(k * (hinge + 32 * sin(PI * t) ** .73 + 24 * t),
      -8 + 26 * sin(PI * .96 * t) - 19 * t ** 8, depth - 3 - 163 * t)
    frame.cord(ox, 1.49, wire, 56, 8)
    frame.cord(brass, 1.98, t => wire(.023 + t * .17), 13, 8)
    const foot = skin(k * 15, -15)!
    frame.cord(brass, 1.3, t => {
      const pin = ring(PI, 1, 0)
      pin.p.lerp(foot.point, t)
      return pin
    }, 9)
    frame.stud({ p: foot.point, bind: 'head' }, v(k, .2, .86), 4.3, 0xd3ac70, 2.47)
  }
  frame.cord(ox, 1.79, t => mark((spacing - 20.5) * (2 * t - 1), -10 + 9.61 * sin(PI * t),
    depth + 3.34 + 1.36 * sin(PI * t)), 35, 9)
  stitch(f, 'Halfpenny readers · bridge and hinges', frame, finish(f, 'filigree'))
  const glass = stitch(f, 'McGregor’s little convex lenses', lenses, {
    transparent: true, depthWrite: false, opacity: .137, clearcoat: .83, clearcoatRoughness: .14,
    roughness: .15, ior: 1.51,
  })
  glass.castShadow = false
}

function eyebrows(f: PortraitFit, skin: Chart, silver: boolean) {
  const brows = new Brush(), next = random(1127)
  for (const side of sides) for (let i = 0; i < 249; i++) {
    const u = (i + next()) / 249
    const x = 14 + 47 * u
    const peak = silver ? 12 + 2.3 * side : 6 - 1.7 * side
    const y = 19 + peak * sin(PI * u) - u * u * 5 + (next() - .5) * (silver ? 9 : 6)
    const root = skin(x * side, y)
    if (!root) continue
    const arc = next() * tau, depth = next() * 3.4
    const tone = silver ? blend(0x664738, 0xfff0d9, next()) : blend(0x492617, 0x9a5435, next())
    const swish = i % 6 === 0, width = (swish ? 1.26 : .23) * (.61 + .65 * next())
    brows.patch(9, swish ? 3 : 1, (t, h) => {
      const w = 2 * h - 1, arch = sin(PI * t)
      const offset = v(side * (4.1 + depth) * t, t * (5.17 * cos(PI * u) + 2 * cos(arc)) +
        arch * 2.84 + w * width * (1 - .91 * t), -.27 + t * depth + arch * (3.3 - w * w))
      return [brows.lock(root, offset), fade(tone, .79 + .2 * t + .09 * arch)]
    })
  }
  brows.grow(f, 'Quizzical brows')
}

function moustache(f: PortraitFit, skin: Chart) {
  const brush = new Brush(), next = random(3521), mouth = (f.p.lips.y - f.p.eyeL.y) / mm
  for (const side of sides) for (let i = 0; i < 430; i++) {
    const u = next(), x = (1.5 + u * 35) * side
    const root = skin(x, mouth + 12.5 - 6 * u + 7.4 * (next() - .5))
    if (!root) continue
    const tuft = i % 7 === 0, width = (tuft ? 3.12 : .28) * (.54 + next())
    const span = (24.6 + u * 14) * (.76 + .39 * next())
    const wave = tau * next(), rise = 5.4 + 5.3 * next()
    const tone = blend(0x998678, 0xfffcf4, .26 + .74 * next())
    brush.patch(13, tuft ? 4 : 1, (t, q) => {
      const w = 2 * q - 1, arch = sin(PI * t), taper = width * w * (1 - .96 * t ** 2)
      const offset = v(side * (span * t + taper * .34), -t * (3.6 + u * 13.8) + taper +
        arch * (2.64 + 2.2 * cos(wave)) + 3 * sin(7 * t + wave) * t,
      -.56 + t * rise + (7.4 + width * (1 - w * w)) * arch + 2 * t * sin(wave + 4 * t))
      return [brush.lock(root, offset), fade(tone, .85 + .18 * arch)]
    })
  }
  brush.grow(f, 'Snow-white moustache')
}

/** Tapered wavy locks, not a beard decal. Starting high at either ear, the
 * two banks of hair fan over the cheeks and come together in uneven points.
 * Each long lock rides partly on the breast when he bends to the soil. */
function beard(f: PortraitFit, skin: Chart) {
  const next = random(1902), mouth = (f.p.lips.y - f.p.eyeL.y) / mm
  for (const side of sides) {
    const mass = new Brush(), wisps = new Brush()
    for (let j = 0; j < 47; j++) {
      const row = j % 2
      const u = (j + .83 * next()) / 47
      const x = 1 + u * 82
      const y = mouth - 20 - 11 * row + 80 * ease(.26, 1.18, u) + 8.4 * (next() - .5)
      const root = skin(side * x, y)
      if (!root) continue
      const angle = next() * tau, bend = 7 + next() * 7
      const length = 168 - 44 * u + 14 * cos(17 * u + side) + 18 * next()
      const width = (8 + 6.78 * next()) * (1 - .26 * u)
      const highlight = .22 + .74 * next()
      const shift = 5.3 * cos(angle) + 4.2 * side
      const first = root.point.z / mm
      const front = 229 - 59 * u * u - 27 * row + next() * 12
      const path = (t: number, a: number, fly: number) => {
        const spread = (.23 + .77 * ease(0, .27, t)) * (1 - .965 * ease(.56, 1, t))
        const spiral = a + 2.7 * t + angle, wave = sin(PI * t)
        const radius = (width * spread + fly * t) * (1 + .12 * sin(3 * a + 5 * t))
        const crimp = (4.37 + u * 2.74) * sin(angle + bend * t) * t
        const flare = side * (26 * u * wave - x * .46 * t ** 2 + crimp)
        return v(shift * t + flare + radius * cos(spiral),
          -length * t + .43 * radius * sin(spiral) + 3.4 * wave * cos(angle + 7 * t),
          -1.36 + t * (front - first) + (12 + 28 * u) * wave + radius * sin(spiral) + crimp * .84)
      }
      const tone = blend(0xb9aa9c, 0xfffdf5, highlight)
      mass.patch(10, 22, (q, t) =>
        [mass.lock(root, path(t, tau * q, 0), t), fade(tone, .78 + .14 * t + .11 * sin(q * 17 + 7 * t))])
      for (let j = 0; j < 17; j++) {
        const a = j * 2.4, slack = 1.2 + next() ** 2 * 10.4
        const thick = j % 6 === 1, dye = blend(0x93877d, 0xfffdf4, .41 + .58 * next())
        const phase = next() * tau, span = .89 + .186 * next()
        wisps.patch(19, thick ? 3 : 1, (t, q) => {
          const spread = (q * 2 - 1) * (thick ? 1.43 : .18) * (1 - .93 * t ** 2)
          const p = path(t * span, a + .18 * sin(7 * t + phase), slack)
          p.x += spread + t * 1.82 * sin(17 * t + phase)
          p.z += spread * cos(phase) + 1.61 * t * cos(21 * t + phase)
          return [wisps.lock(root, p, t), fade(dye, .79 + .18 * t)]
        })
      }
    }
    const bank = side > 0 ? 'left' : 'right'
    mass.grow(f, `Forked beard · ${bank}`, true)
    wisps.grow(f, `Silver strays · ${bank}`)
  }
}

export function features(f: PortraitFit, gardener: boolean) {
  const skin = chart(f)
  eyebrows(f, skin, gardener)
  if (gardener) {
    beard(f, skin)
    moustache(f, skin)
    spectacles(f, skin)
  }
}
