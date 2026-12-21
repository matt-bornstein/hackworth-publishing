import * as T from 'three'
import { Vector3 as V } from 'three'
import { contact, group, material, mesh, random, texture } from '../workshop'
import { atlas, type Dye, Growth, leaves, levels, plant, pose, radial, spiral, turn } from './growth'
import { leaf, pleated } from './lamina'

function disk(g: Growth, head: T.Matrix4, color: Dye, r: number, height: number, n: number) {
  const p = g.point(new V(0, height, 0).applyMatrix4(head), color, 1.24)
  for (let i = 0; i < n; i++) {
    const a = turn * i / n, y = .38 * height + .066 * r * Math.sin(3 * a)
    g.point(radial(a, r, y).applyMatrix4(head), color, i % 2 ? .88 : 1.16)
  }
  for (let i = 0; i < n; i++) g.face(p, p + 1 + i, p + 1 + (i + 1) % n)
}

function stamens(g: Growth, head: T.Matrix4, radius: number, height: number, count: number) {
  const scale = head.getMaxScaleOnAxis()
  for (let i = 0; i < count; i++) {
    const t = Math.sqrt((i + .5) / count), a = i * spiral
    const base = radial(a, .88 * radius * t, height * (.91 - .6 * t)).applyMatrix4(head)
    const tip = radial(a, radius * t, height + .092 - .071 * t + .029 * Math.sin(7 * a)).applyMatrix4(head)
    const neck = base.clone().lerp(tip, .74)
    g.sweep([base, neck, tip], [.008 * scale, .033 * scale, .006 * scale], 3, i % 3 ? 0xffc43f : 0xc98218)
  }
}

// Petals wind from the tight heart to the reflexed guards. Each is its own
// curved patch with a darker throat and an irregular, rolling outer lip.
function rose(g: Growth, p: V, angle: number, lean: number, r: number, color: Dye, petals: number, close: boolean) {
  const head = pose(p, angle, lean, r)
  disk(g, head, color, petals ? .18 : .89, .95, petals ? 6 : 10)
  const bud = petals < 10
  const steps = close ? 6 : bud ? 2 : 3, across = close ? 8 : steps
  if (close && !bud) stamens(g, head, .154, .95, 11)
  for (let i = 0; i < petals; i++) {
    const k = (i + 1) / petals, a = i * spiral
    const tint = new T.Color(color).lerp(new T.Color(0xffdfce), k ** 3 * .18)
    for (let j = 0; j <= steps; j++) {
      const t = j / steps, bow = Math.sin(t * Math.PI)
      const lip = close ? T.MathUtils.smoothstep(t, .59, 1) : 0
      for (let h = 0; h <= across; h++) {
        const s = 2 * h / across - 1
        const u = a + s * (1.31 - .59 * k) * (.27 + .73 * t) - .61 * t
        const fold = .061 * Math.cos(8.6 * s + a)
        const opening = lip * (bud ? -.56 : .11 * k + fold)
        const radius = .07 + .085 * k + .8 * k * (t + opening) + .21 * bow + .037 * t * s
        const curl = (.086 * Math.sin(7 * s + a) - .193 * s * s) * t * t
        const y = (1.08 - .56 * k ** 2) * t + .18 * bow + curl + lip * (bud ? .44 * k : fold - .12 * k)
        g.point(radial(u, radius, y).applyMatrix4(head), tint, .52 + .71 * t + .08 * Math.sin(6 * a), ...atlas(1, h / across, t))
      }
      if (j) g.row(across + 1)
    }
  }
  if (petals >= 7) for (let i = 0; i < 5; i++) {
    const tip = radial(i * turn / 5, .77, petals < 10 ? .8 : -.03).applyMatrix4(head)
    g.blade(p, tip.sub(p), .119 * r, r * .1, 0x608038, 2)
  }
}

/** Cupped four- and five-petalled florets, or long rays around a seed cone. */
function ray(g: Growth, head: T.Matrix4, petals: number, color: Dye, eye: Dye, lod: number) {
  const small = petals <= 5, close = lod === 0
  if (lod >= 2) {
    disk(g, head, color, .98, .44, small ? 5 : 8)
    return
  }
  const rows = (small ? 2 : 3) + (close ? 2 : 0)
  const across = close ? 4 : 2
  for (let i = 0; i < petals; i++) {
    const a = i * turn / petals
    for (let j = 0; j <= rows; j++) {
      const t = j / rows
      for (let h = 0; h <= across; h++) {
        const s = 2 * h / across - 1
        const edge = s * s * t
        const u = a + s * (small ? .72 : .202) * (1.24 - .57 * t)
        const notch = close ? .07 * Math.cos(6.28 * s) * t ** 5 : 0
        const r = .091 + t * (.934 + .073 * Math.sin(i * 13)) - (small ? .18 : .063) * edge - notch
        const roll = close ? (.067 * Math.sin(5 * s + a) - .055 * Math.cos(6.28 * s)) * t ** 2 : 0
        const y = .093 * Math.sin(Math.PI * t) + (small ? .51 : -.17) * t + .092 * (edge + t * Math.cos(8 * a)) + roll
        g.point(radial(u, r, y).applyMatrix4(head), color, .72 + .53 * t, ...atlas(1, .5 + .5 * s, t))
      }
      if (j) g.row(across + 1)
    }
  }
  disk(g, head, eye, small ? .22 : .294, small ? .22 : .31, small ? 6 : 13)
  if (close) {
    stamens(g, head, small ? .17 : .26, small ? .22 : .31, small ? 4 : 21)
    const r = head.getMaxScaleOnAxis()
    const cup = [-.114, -.008, .143].map(y => new V(0, y, 0).applyMatrix4(head))
    g.sweep(cup, [.06 * r, .245 * r, .16 * r], 6, 0x6c883e)
  } else if (!small) for (let i = 0; i < 18; i++) {
    const r = .25 * Math.sqrt(i / 18), a = i * spiral
    const n = g.point(radial(a, r, .26 - .38 * r).applyMatrix4(head), eye)
    g.point(radial(a + .15, r + .057, .24 - .38 * r).applyMatrix4(head), eye)
    g.point(radial(a, r + .046, .36 - .51 * r).applyMatrix4(head), 0xf8b330)
    g.face(n, n + 1, n + 2)
  }
}

type Variety = 'rose' | 'ivory' | 'hydrangea' | 'larkspur' | 'marguerite' | 'rudbeckia'
type Scheme = 'rose' | 'blue' | 'wild'
const mix: Record<Scheme, Variety[]> = {
  rose: ['rose', 'marguerite', 'rose', 'larkspur', 'rose'],
  blue: ['hydrangea', 'larkspur', 'ivory', 'hydrangea', 'larkspur'],
  wild: ['marguerite', 'rudbeckia', 'larkspur', 'marguerite', 'rudbeckia'],
}
const canes: Record<Variety, number> = { rose: 7, ivory: 7, hydrangea: 3, larkspur: 3, marguerite: 10, rudbeckia: 8 }

function perennial(kind: Variety, lod: number) {
  const close = lod === 0, full = lod < 2, far = lod === 3, rand = random(748 + canes[kind] * 15)
  const g = new Growth(p => .058 * Math.max(0, p.y) ** 1.6)
  const lace = kind === 'hydrangea', spike = kind === 'larkspur'
  const bush = kind === 'rose' || kind === 'ivory'
  const green = lace ? 0x44763e : spike ? 0x608947 : 0x58802e
  for (let i = 0; i < (far ? 9 : 18); i++) {
    const a = i * spiral
    const tip = radial(a, .147 + .116 * rand(), .042 + .24 * rand())
    const width = spike ? .033 : .062, color = i % 3 ? green : 0x7d993c
    if (close) pleated(g, radial(a, .033), tip, width, .134, color, i % 3 ? 3 : 2, .78 * Math.sin(a))
    else g.blade(radial(a, .033), tip, width, .134, color, full ? 4 : 1, i % 3 ? 3 : 2)
  }
  // Keep the seed stream for the canes independent of the undergrowth LOD.
  const r = random(canes[kind] * 2146)
  for (let i = 0; i < canes[kind]; i++) {
    const a = i * spiral + .34 * r()
    const radius = .2 * Math.sqrt((i + 1) / canes[kind])
    const high = spike ? .82 : lace ? .565 : bush ? .636 : kind === 'rudbeckia' ? .49 : .439
    const y = high * (.94 + .17 * r()) - .076 * radius * 5
    const tip = radial(a, radius, y)
    const path = [radial(a, .032), radial(a + .42, radius * .47, y * .35), radial(a, radius * .91, y * .66), tip]
    const color = new T.Color(green).multiplyScalar(.81 + .096 * (i % 4))
    g.sweep(path, [.007, .005, .004, .003], full ? 5 : 3, color)
    for (let j = 1; j <= 2; j++) {
      const base = path[j], b = a + j * spiral
      for (const side of [-1, 1]) {
        const dir = b + side * 1.32
        const end = radial(dir, lace ? .169 : .112, .009 + j * .023)
        if (close && bush) {
          const node = base.clone().add(radial(dir, .044, .037))
          g.sweep([base, node], [.0027, .0016], 4, 0x708244)
          leaf(g, 'rose', node, end, .038, color, dir)
          for (const k of [-1, 1]) leaf(g, 'rose', node, radial(dir + 1.15 * k, .082, .028), .028, green, dir * k)
        } else if (close) {
          leaf(g, lace ? 'rose' : 'ash', base, end, lace ? .066 : .036, color, dir)
        } else g.blade(base, end, lace ? .066 : .036, .032, color, full ? 4 : 1, spike ? 2 : 0, .69 * side)
        if (lod === 1 && bush) {
          const extra = base.clone().add(radial(dir, .047, .051))
          g.blade(extra, radial(dir + side, .093, .035), .032, .026, green, 3)
        }
      }
    }
    if (spike) {
      // Progressively smaller flowers climb the upper third of the stalk.
      for (let j = 0; j < 16; j++) {
        if (far && j % 2) continue
        const t = j / 16, b = j * spiral
        const p = path[2].clone().lerp(tip, t)
        const shade = [0x7c6cd2, 0x505abf, 0xacc4ff, 0xa899e0][(i + j) % 4]
        ray(g, pose(p, b, 1.18 - .64 * t, (.045 - .023 * t) * (far ? 1.39 : 1)), 5, shade, 0xfffbe7, lod)
      }
    } else if (lace) {
      // Short branching pedicels hold a dome of overlapping four-lobed blooms.
      const n = far ? 11 : 24
      for (let j = 0; j < n; j++) {
        const b = j * spiral, tilt = Math.acos(.98 - 1.29 * j / n)
        const p = tip.clone().add(radial(b, .093 * Math.sin(tilt), .079 * Math.cos(tilt)))
        if (full) g.sweep([tip, p], [.002, .001], 3, 0x789867)
        const shade = [0xa0c6ff, 0xb8adfb, 0x6489d3, 0xe2eaff, 0x8d9fdd][(j * 3 + i) % 5]
        ray(g, pose(p, b, tilt, far ? .059 : .037, b), 4, shade, 0xf2e7b9, lod)
      }
    } else if (bush) {
      const shade = kind === 'ivory' ? 0xffedd6 : [0xe04b60, 0xf9b9b4, 0xffd7c7, 0xc42f50][i % 4]
      const bud = i === 2 || i === 6
      rose(g, tip, a, radius * 4, bud ? .035 : .069, shade, full ? bud ? 7 : 17 : far ? 0 : 5, close)
    } else {
      const yellow = kind === 'rudbeckia'
      ray(g, pose(tip, a, .24 + radius * 2.74, yellow ? .058 : .044), yellow ? 13 : 16,
        yellow ? 0xffb632 : 0xfff6df, yellow ? 0x692c1a : 0xe2a829, lod)
    }
  }
  return g.finish(`Herbaceous border • ${kind}`)
}

const nursery = new Map<Variety, T.BufferGeometry[]>()

export function flowerBed(parent: T.Object3D, x: number, z: number, length: number, depth: number, yaw = 0, scheme: Scheme = 'rose') {
  const bed = group(parent, x, 0, z, yaw)
  const rand = random(x * 15289 + z * 32939 + length * 7699)
  const mulch = new Growth()
  const nx = Math.max(3, Math.ceil(length * 7)), nz = Math.max(3, Math.ceil(depth * 7))
  for (let j = 0; j <= nz; j++) {
    for (let i = 0; i <= nx; i++) {
      const u = length * (i / nx - .5), v = depth * (.5 - j / nz)
      const y = !i || !j || i === nx || j === nz ? -.018 : .024 + .019 * rand()
      mulch.point(new V(u, y, v), 0xb29480, .67 + .34 * rand(), u, v)
    }
    if (j) mulch.row(nx + 1)
  }
  mesh(bed, mulch.finish('Leaf mould'), material('plant:mulch', () => new T.MeshStandardMaterial({
    map: texture('bark'), vertexColors: true, roughness: .99,
  })), 0, 0, 0).castShadow = false
  contact(bed, 0, 0, 0, length * 1.26, depth * 1.61)
  const spans = Math.ceil(length / 5.8), width = length / spans
  const cols = Math.max(1, Math.round(width / .394)), rows = Math.max(1, Math.round(depth / .397))
  const pattern = mix[scheme]
  for (let span = 0; span < spans; span++) {
    const plants = new Map<Variety, T.Matrix4[]>()
    const start = Math.floor(rand() * pattern.length)
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const u = width * ((i + .3 + rand() * .39) / cols - .5)
      const v = depth * ((j + .28 + rand() * .45) / rows - .5)
      const variety = pattern[(i + j * 2 + start) % pattern.length]
      const scale = .868 + rand() * .205
      const matrix = pose(new V(u, .008, v), turn * rand(), .057 * rand(), scale)
      if (!plants.has(variety)) plants.set(variety, [])
      plants.get(variety)!.push(matrix)
    }
    const tiers = levels(bed, (span + .5) * width - length / 2, 0, 4.38, 6.7, 14.3)
    for (const [variety, matrices] of plants) {
      if (!nursery.has(variety)) nursery.set(variety, [0, 1, 2, 3].map(lod => perennial(variety, lod)))
      tiers.forEach((part, lod) => {
        const patch = plant(part, nursery.get(variety)![lod], leaves(), matrices.length, lod < 3)
        matrices.forEach((m, i) => {
          patch.setMatrixAt(i, m)
          patch.setColorAt(i, new T.Color([0xffebdc, 0xf1fbff, 0xfff6ff, 0xffd8ea][i % 4]))
        })
      })
    }
  }
  return bed
}

// Repeated table flowers and urns share geometry for this production only.
const arrangements = new WeakMap<T.Material, Map<string, T.BufferGeometry>>()

/** Florist's arrangement: a dome of roses, opening buds, foliage and
 * branched sprays of tiny white waxflowers above a narrow stem bundle. */
export function bouquet(parent: T.Object3D, color: number, large = false) {
  const mat = leaves()
  if (!arrangements.has(mat)) arrangements.set(mat, new Map())
  const cache = arrangements.get(mat)!
  const tiers = levels(parent, 0, 0, large ? 7.7 : 4.7)
  tiers.forEach((part, lod) => {
    const key = `${color}:${large}:${lod}`
    const cached = cache.get(key)
    if (cached) return plant(part, cached, mat)
    const rand = random(13782)
    const g = new Growth(p => .046 * Math.max(0, p.y))
    const count = large ? 16 : 11
    for (let i = 0; i < count; i++) {
      const a = i * spiral, t = i / count, bud = i % 4 === 3
      const p = radial(a, Math.sqrt(t) * .223, .304 - .132 * t + .05 * (rand() - .5))
      const stem = [radial(a, .018, -.019), radial(a + .29, .043 + .054 * t, .113), p]
      g.sweep(stem, [.005, .0037, .003], lod ? 3 : 6, 0x628037)
      for (let j = 0; j < (lod ? 3 : 7); j++) {
        const base = stem[1].clone().lerp(p, j / 8)
        const dir = a + j * spiral, color = j % 3 ? 0x446d32 : 0x759c53
        const end = radial(dir, .123 - .009 * j, .015 * Math.sin(j * 11))
        if (lod) g.blade(base, end, .026, .025, color, 1)
        else leaf(g, 'rose', base, end, .031, color, dir)
      }
      const hue = new T.Color(color).lerp(new T.Color(0xfff4e4), (i % 5) * .081)
      rose(g, p, a, .16 + t * 1.15, bud ? .03 : .054 + .01 * rand(), hue, lod ? 5 : bud ? 8 : 21, !lod)
      if (i % 2) continue
      const crest = radial(a + 1.06, .181, .303 - .091 * t)
      g.sweep([stem[1], crest], [.0022, .0013], 3, 0x789154)
      for (let j = 0; j < 5; j++) {
        const end = crest.clone().add(radial(j * spiral, .029, .038 + .021 * Math.sin(j * 12)))
        g.sweep([crest, end], [.001, .0007], 3, 0x88956b)
        ray(g, pose(end, j * spiral, .89, .013), 5, 0xfff7fa, 0xf9cd73, lod ? 2 : 0)
      }
    }
    const shape = g.finish('Rose and waxflower arrangement')
    cache.set(key, shape)
    plant(part, shape, mat)
  })
}
