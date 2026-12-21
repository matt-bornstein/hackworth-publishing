import { DataTexture, SkinnedMesh, type MeshPhysicalMaterialParameters, type Vector3 } from 'three'
import { fibre } from '../../amontillado/fibres'
import { form } from '../../amontillado/forms'
import { finish, stitch } from '../../amontillado/loom'
import { disk, ease, fade, folds, mix, mm, Piece, sides, tau, v, type Dye, type Field, type Pin } from '../../fitting/pattern'
import { button } from '../../fitting/seams'
import { finish as sew, type Suit } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import type { Fitting } from './studies'

const { cos, sin, PI } = Math
export type Finish = MeshPhysicalMaterialParameters
type Stock = Parameters<typeof finish>[1]
export const brass = 0xc49457, pewter = 0xada193, milk = 0xf7eed9, flax = 0xd2ba8e

// The roomful of simultaneous portraits uses the same yarn, filament and
// cuticle plates. Keep Three's texture handles private to each template
// (independent sampler transforms/disposal), but share their immutable Source.
const sources = new WeakMap<object, DataTexture['source']>()
function share(options: Finish) {
  for (const texture of [options.map, options.normalMap]) {
    if (!(texture instanceof DataTexture)) continue
    const pixels = texture.image.data
    if (!pixels) continue
    const old = sources.get(pixels)
    if (old) texture.source = old
    else sources.set(pixels, texture.source)
  }
  return options
}

export function yarn(f: PortraitFit, stock: Stock, uptake = .48) {
  return share(finish(f, stock, uptake))
}

export function filaments(f: PortraitFit, head = false) {
  return share({ ...fibre(f, head), userData: { uptake: .59 } })
}

export function mark({ who, sitter }: Fitting) {
  // A seed for individual details that shouldn't change when changing clothes.
  return [...who].reduce((n, ch) => (31 * n + ch.charCodeAt(0)) >>> 0, sitter.study.pigment[1])
}

export function garment(s: Suit, name: string, piece: Piece, finish: Finish,
  refine?: 'Fabric' | 'Trim' | 'Jewels') {
  const m = stitch(s.f, name, piece, finish)
  folds(m.geometry, s.f.p.hips.y, s.f.p.calfL.y)
  m.updateMorphTargets()
  if (refine) m.userData.refineAs = refine
  m.userData.followsCloth = true
  return m
}

// The first two targets of a moving skirt still come from the normal pose.
// The next two are *signed* independent loads, frozen with the text cursor.
export function breeze(m: ReturnType<typeof stitch>,
  warp: (p: Vector3, forward: boolean, i: number) => void) {
  const { position } = m.geometry.attributes
  const p = v()
  for (const forward of [false, true]) {
    const points = new Float32Array(position.count * 3)
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(position, i)
      warp(p, forward, i)
      p.toArray(points, 3 * i)
    }
    form(m, forward ? 'draught' : 'sway', points)
  }
  m.userData.wind = true
}

export function finishSuit(s: Suit, coat: Stock, uptake: number, shoe: Stock = 'calf', move = false) {
  sew(s)
  const { f } = s
  f.fabric.material.setValues(yarn(f, coat, uptake))
  f.trim.material.setValues(yarn(f, 'cloth', .68))
  f.jewels.material.setValues(yarn(f, shoe, .72))
  const hem = (p: Vector3, forward: boolean) => {
    const height = f.p.hips.y - p.y
    const weight = ease(-.03, .49, height)
    const ripple = weight * (.73 + .29 * sin(36 * p.x - p.y * 4 + p.z * 26))
    if (forward) {
      p.z -= .026 * ripple
      p.y += .029 * weight * (1 - .5 * cos(12 * p.z))
    } else p.x += .031 * ripple
  }
  if (move) {
    breeze(f.fabric, hem)
    // Keep the hem threads and apron registered in a draught as well as
    // a sit. Each driven surface has its own four-entry influence array.
    f.face.parent!.traverse(m => {
      if (m instanceof SkinnedMesh && m.userData.followsCloth && !m.userData.wind) breeze(m, hem)
    })
  }
  const metal = f.face.parent!.getObjectByName(`${s.top.name} · hardware`) as PortraitFit['face'] | undefined
  if (metal) {
    metal.material.setValues(yarn(f, 'filigree'))
    metal.userData.refineAs = 'Jewels'
  }
}

// Needle enters and leaves the cloth on *its own* cylinder. Catch the
// edge a little unevenly, with a contrasting ply turned over each stitch.
export function needle(piece: Piece, dye: Dye, n: number,
  at: (t: number, lift: number, sideways: number) => Pin, radius = .58) {
  for (let i = 0; i < n; i++) {
    const phase = i * 2.37
    const ink = fade(dye, .89 + .145 * cos(phase))
    piece.cord(ink, radius, t => at((i + .83 * t) / n, -.54 + 1.64 * sin(PI * t),
      .51 * sin(phase) + .8 * (t - .5)), 4, 4)
  }
}

// Raised couching laid over a folded tape. Distinct weft and edging
// threads continue all the way around a wrist or the cut edge of a boot.
export function braid(piece: Piece, at: Field, h: number, span: number, dye: Dye, trim: Dye,
  n: number, depth: number, curls = 0) {
  const point = (u: number, t: number, over = 0) => {
    const a = u * tau
    return at(a, h + span * t, depth + over + 1.7 * sin(PI * t) + .53 * cos(3 * tau * t))
  }
  piece.patch(n, 8, (u, t) => [point(u, t), fade(dye, .8 + .13 * sin(5 * PI * t) + .05 * cos(tau * n / 3 * u))])
  for (const t of [0, 1]) {
    piece.patch(n, 1, (u, v) => [point(u, t, -v * (depth + 1)), fade(dye, .72)])
    piece.cord(trim, 1.28, u => point(u, t), n, 5)
  }
  if (curls) for (const k of sides) piece.cord(k < 0 ? trim : fade(trim, .81), .72, u =>
    point(u, .5 + k * .317 * sin(u * tau * curls), .66 + .51 * k * cos(tau * curls * u)), curls * 11, 4)
}

// Closed oblate seeds, pearls and drops without a ring of coincident poles.
export function bead(piece: Piece, at: Pin, sizes: Vector3, ink: Dye, steps = 6) {
  for (const k of sides) piece.patch(steps, steps, (u, t) => {
    const { a, r } = disk(u, t)
    const section = sin(PI * .5 * r)
    const q = v(section * sin(a), section * cos(a) * k, k * cos(PI * .5 * r))
    return [{ p: q.multiply(sizes).multiplyScalar(mm).add(at.p), bind: at.bind }, fade(ink, .84 + .16 * (1 - r)) ]
  })
}

export function eyelets(s: Suit, halfWidth: number, low: number, high: number, count: number, lace: Dye,
  hardware: Dye, depth = 9) {
  for (const k of sides) {
    s.coat.cord(fade(lace, .6), 2.34, t => s.body(k * halfWidth * 1.37, mix(low, high, t), depth - 2), 22)
    for (let i = 0; i < count; i++) {
      const h = mix(low, high, i / (count - 1)), a = k * halfWidth
      const pin = s.body(a, h, depth)
      s.metal.stud(pin, s.body(a, h, depth + 1).p.sub(pin.p), 4.4, hardware, 2.31, true)
      if (!i) continue
      const before = h - (high - low) / (count - 1)
      s.coat.cord(lace, 1.79, t =>
        s.body(mix(-a, a, t), mix(before, h, t), depth + 1.05 + (4.7 + k * 2) * sin(PI * t)), 10)
    }
  }
}

// A real shank, pearl rim, two crossed stitches and a buttonhole with a
// rounded end. Put low buttons and their threads on the same drape targets.
export function fasten(s: Suit, a: number, low: number, high: number, count: number, ink: Dye,
  radius = 6.6, depth = 8) {
  for (let i = 0; i < count; i++) {
    const h = mix(low, high, i / Math.max(1, count - 1)), yaw = a + .003 * cos(i)
    const hole = (t: number) => s.body(yaw + .048 + .071 * cos(t * tau), h + .0043 * sin(t * tau), depth - 2.8)
    s.coat.cord(fade(ink, .39), .91, hole, 16, 4)
    button(h < .4 ? s.coat : s.metal, s.body, yaw, h, ink, radius, depth)
    for (const k of sides) s.coat.cord(fade(ink, .42), .61, u => s.body(yaw + k * (u - .5) * .036,
      h + .009 * (u - .5), depth + radius * (.39 + .11 * sin(PI * u))), 5, 4)
  }
}

// A loop around a *live* anchor on a garment; the tie below never bends
// the underlying coat. The tails respond per vertex, not as rigid boards.
export function bow(s: Suit, name: string, a: number, h: number, width: number, length: number,
  silk: Dye, selvedge: Dye, depth: number) {
  const tape = new Piece()
  const root = s.body(a, h, depth).p
  for (const k of sides) {
    const loop = (u: number, t: number) => {
      const lift = sin(PI * u), x = width * k * (.077 + .93 * lift)
      return s.body(a + x, h + .012 * k * u + (t - .5) * (.031 + .076 * lift),
        depth + .5 + 9 * sin(tau * u) + lift * (3 + 3 * cos(t * 9)))
    }
    tape.patch(32, 9, (u, t) => [loop(u, t), fade(silk, .84 + .14 * sin(tau * u) + .09 * sin(11 * t))])
    for (const t of [0, 1]) tape.cord(selvedge, .8, u => loop(u, t), 32, 4)
    const end = (u: number, t: number) => {
      const x = k * (width * (.017 + .39 * t) + .05 * sin(6 * t)) + (u - .5) * (.217 + .065 * t)
      const reach = length * (1 + k * .121) * (1 - .071 * sin(PI * u) * t)
      return s.body(a + x, h - reach * t, depth + 5 + 16 * t + 3 * cos(10 * u + 4 * t) + 5 * sin(8 * t + k))
    }
    tape.patch(12, 30, (u, t) => [end(u, t), fade(silk, .87 + .104 * sin(10 * u + t * 3))])
    for (const u of [0, 1]) tape.cord(selvedge, .79, t => end(u, t), 30, 4)
  }
  tape.patch(18, 14, (u, t) => [s.body(a + (u - .5) * .222, h + (t - .5) * .078,
    depth + 12 + 11 * sin(PI * u) * sin(PI * t) - 2 * sin(16 * u - 2 * t)), fade(silk, .85 + .213 * cos(t * 14))])
  const m = garment(s, name, tape, yarn(s.f, 'satin', .35))
  breeze(m, (p, forward) => {
    const drop = ease(.021, length * .52, root.y - p.y)
    p.x += drop * (forward ? .012 * sin(42 * p.y) : .046)
    p.y += drop * (forward ? .032 : .004)
    p.z += Math.cos(a) * drop * (forward ? .043 : .009)
  })
}
