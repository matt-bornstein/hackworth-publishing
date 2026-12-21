import {
  BufferGeometry, DoubleSide, Mesh, Raycaster, Triangle, type MeshPhysicalMaterialParameters, type Vector3,
} from 'three'
import { seed } from '../../amontillado/fibres'
import { form } from '../../amontillado/forms'
import { stitch } from '../../amontillado/loom'
import { removeAtlasHair } from '../../amontillado/whiskers'
import { bell, blend, ease, fade, mix, mm, Piece, sides, tau, v, type Dye, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { studies, swimmer, type Person } from './studies'

const { sin, cos, PI, abs } = Math
type Site = { p: Vector3; motion: Vector3[] }

// Work against each *fitted* socket, including the slant of that eye.
// Divide the neutral face into 3-mm strips so a sample at a follicle
// only has to cast through the triangles that can actually bear it.
function surface({ face, eyes, p }: PortraitFit) {
  const { index, attributes: { position, color }, morphAttributes } = face.geometry
  const buckets = new Map<number, number[]>(), ids = index!.array, bin = (x: number) => Math.floor(x / .003)
  for (let i = 0; i < ids.length; i += 3) {
    const a = ids[i], b = ids[i + 1], c = ids[i + 2]
    if (color.getW(a) > .95 || abs(position.getY(a) - p.eyeL.y) > .063 || position.getZ(a) < p.eyeL.z - .055) continue
    const x = [position.getX(a), position.getX(b), position.getX(c)]
    for (let j = bin(Math.min(...x)); j <= bin(Math.max(...x)); j++) {
      if (!buckets.has(j)) buckets.set(j, [])
      buckets.get(j)!.push(a, b, c)
    }
  }
  const strips = new Map<number, Mesh>()
  for (const [k, indices] of buckets) {
    const g = new BufferGeometry().setIndex(indices).setAttribute('position', position)
    strips.set(k, new Mesh(g, face.material))
  }
  const globe = new Mesh(eyes.geometry, eyes.material), ray = new Raycaster(v(), v(0, 0, -1), 0, .13)
  const hit = (x: number, y: number, eye = false) => {
    ray.ray.origin.set(x, y, p.eyeL.z + .062)
    const mesh = eye ? globe : strips.get(bin(x))
    return mesh && ray.intersectObject(mesh, false)[0]
  }
  const at = (x: number, y: number): Site => {
    const sample = hit(x, y)
    if (!sample?.face || !sample.barycoord) throw new Error(`Missed ${face.parent!.name} at ${x}, ${y}`)
    const { a, b, c } = sample.face
    const motion = morphAttributes.position!.map(d =>
      Triangle.getInterpolatedAttribute(d, a, b, c, sample.barycoord!, v()))
    return { p: sample.point, motion }
  }
  const lid = (k: number, u: number, upper: boolean) => {
    const eye = k > 0 ? p.eyeL : p.eyeR
    const x = eye.x + k * mm * mix(-7.8, 9.1, u), sign = upper ? 1 : -1
    let open = eye.y - .001, shut = eye.y + sign * .009
    for (let j = 0; j < 12; j++) {
      const y = (open + shut) * .5, skin = hit(x, y), lens = hit(x, y, true)
      if (skin && (!lens || skin.point.z > lens.point.z + .00042)) shut = y
      else open = y
    }
    const height = .00031 + .00027 * bell(u, .1, .166)
    const shelf = at(x, shut), globe = hit(x, shut + height, true)!
    return { shelf, height, depth: Math.max(.00021, shelf.p.z - globe.point.z + .00004) }
  }
  return { at, lid }
}

// Relative targets for all six expressions, including the little forward
// roll of an upper eyelash as its follicle follows the closing lid.
function layer(f: PortraitFit) {
  const piece = new Piece(), keys = f.face.morphTargetDictionary!
  const shapes = f.face.geometry.morphAttributes.position!.map(() => [] as number[])
  function vertex(root: Site, p: Vector3, dye: Dye, roll?: Vector3): [Pin, Dye] {
    root.motion.forEach((d, i) => {
      const pt = p.clone().add(d)
      if (i === keys.blink && roll) pt.add(roll)
      shapes[i].push(pt.x, pt.y, pt.z)
    })
    return [{ p, bind: 'head' }, dye]
  }
  function mount(name: string, finish: MeshPhysicalMaterialParameters) {
    const m = stitch(f, name, piece, finish)
    for (const [shape, i] of Object.entries(keys).sort((a, b) => a[1] - b[1])) form(m, shape, new Float32Array(shapes[i]))
    m.userData.followsFace = true
    return m
  }
  return { piece, vertex, mount }
}

export function eyelids(f: PortraitFit, who: Person, fibre: MeshPhysicalMaterialParameters) {
  removeAtlasHair(f)
  const { at, lid } = surface(f)
  const { seed: id, hair, study, dye } = studies[who]
  const random = seed(id + 53), maritime = swimmer(who)
  const lashes = layer(f), brow = layer(f), tears = layer(f)
  for (const k of sides) {
    const eye = k > 0 ? f.p.eyeL : f.p.eyeR
    for (const upper of [true, false]) {
      const row = Array.from({ length: 65 }, (_, j) => lid(k, j / 64, upper))
      if (!upper) {
        // Concave return from the lid to just inside the rotating globe.
        tears.piece.patch(64, 7, (u, t) => {
          const { shelf, height, depth } = row[Math.round(u * 64)]
          const a = t * PI * .5
          const p = shelf.p.clone().add(v(0, height * (1 - cos(a)), -depth * sin(a)))
          return tears.vertex(shelf, p, blend(0xe9dcd4, 0xb47d70, bell(u, .067, .171)))
        })
      }
      const count = upper ? who === 'cobweb' ? 83 : 101 : 47
      for (let i = 0; i < count; i++) {
        const u = (i + random()) / count, j = Math.floor(u * 64)
        const rim = row[j].shelf.p.clone().lerp(row[j + 1].shelf.p, u * 64 - j)
        const root = at(rim.x, rim.y + (upper ? 1 : -1) * mm * (.31 + .56 * random()))
        const length = (upper ? 5.6 : 3.2) * (.68 + .55 * random()) * (.69 + .31 * sin(PI * u))
        const r = .031 * (.73 + .63 * random()), a = .54 * u - .12 + .17 * (random() - .5)
        const turn = upper ? .73 + .11 * random() : 0
        const ink = blend(hair[0], hair[1], .09 + .35 * random() ** 2)
        const curl = upper ? .16 + .29 * random() : -.29 - .31 * random()
        lashes.piece.patch(8, 5, (t, b) => {
          const radius = r * (1 - .92 * t ** 1.7)
          const x = k * a * t * length + radius * sin(tau * b)
          const y = curl * t * t * length + radius * cos(tau * b)
          const z = t * length * (1 - .11 * t * t) - .12
          const p = root.p.clone().addScaledVector(v(x, y, z), mm)
          const roll = v(0, y * (cos(turn) - 1) - z * sin(turn), z * (cos(turn) - 1) + y * sin(turn))
          return lashes.vertex(root, p, fade(ink, .89 + .41 * t), roll.multiplyScalar(mm))
        })
      }
    }
    // Cross the two streams at the arch and let the last hairs turn
    // down at the temple. Interpolate the bearing triangle at every knot.
    const count = who === 'cobweb' ? 437 : who === 'mab' ? 252 : 348
    for (let i = 0; i < count; i++) {
      const start = .89 * ((i + random()) / count) ** 1.18
      const sweep = ease(0, .34, start), span = mix(.042, .162, sweep) * (.68 + .57 * random())
      const thickness = (who === 'cobweb' ? 4.23 : 2.88) * (1 - .79 * start * start)
      const width = (.06 + .082 * random()) * (1 - .29 * start)
      const tuft = (2 * random() - 1) * thickness, rise = (1 - sweep) * 3 + 2.1 * (random() - .5)
      const lift = .37 + 1.11 * random(), ink = blend(...hair, .053 + random() ** 2 * .58)
      brow.piece.patch(7, 1, (t, u) => {
        const r = start + span * t, hairWidth = (u * 2 - 1) * width * (1 - .91 * t ** 1.8)
        const x = 12.4 + 40.8 * r - hairWidth * (1 - sweep)
        const y = 13.9 + study.orbit[4] * (1 - r) + (5.71 + study.orbit[5]) * sin(PI * r)
          - 2.14 * r ** 3 + k * .56 * r + tuft * (1 - .73 * t) + rise * t + hairWidth
        const anchor = at(k * x * mm, eye.y + y * mm)
        return brow.vertex(anchor, anchor.p.clone().add(v(0, 0, mm * (lift * sin(2.4 * t) - .127))), ink)
      })
    }
  }
  lashes.mount('Lash fibres', fibre)
  brow.mount('Brow fibres', fibre)
  const film = tears.mount('Lower tear menisci', {
    side: DoubleSide, transparent: true, depthWrite: false, opacity: .18, ior: 1.336,
    roughness: .19, clearcoat: 1, clearcoatRoughness: .104,
  })
  film.castShadow = false
  if (!maritime) return
  // Small opalescent scutes belong to the expression, not to the head
  // transform alone. They should crowd together when the singer smiles.
  const scales = layer(f)
  for (const k of sides) for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 8 - row; i++) {
      const x = k * (38 + 2.6 * i + 1.42 * row)
      const y = -17 + .083 * (i - 1) ** 2 - row * 2.13
      const ink = blend(dye[2], dye[3], random())
      scales.piece.patch(7, 8, (u, t) => {
        const w = 2 * u - 1, width = .13 + 1.26 * sin(PI * t) ** .66
        const anchor = at((x + w * width) * mm, f.p.eyeL.y + mm * (y - 2.91 * t + .22 * k * w))
        const lift = .059 + .26 * (1 - w * w) * sin(PI * t)
        return scales.vertex(anchor, anchor.p.clone().add(v(0, 0, mm * lift)), fade(ink, .44 + .56 * t))
      })
    }
  }
  scales.mount('Zygomatic scales', { iridescence: .82, clearcoat: .73, roughness: .265, metalness: .23 })
}
