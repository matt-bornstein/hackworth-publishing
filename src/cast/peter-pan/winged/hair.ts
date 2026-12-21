import type { MeshPhysicalMaterialParameters, Vector3 } from 'three'
import { fibre, seed } from '../../amontillado/fibres'
import { form } from '../../amontillado/forms'
import { finish, stitch } from '../../amontillado/loom'
import { blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Dye, type Pin } from '../../fitting/pattern'
import { direction, measure, polar } from '../../fitting/scalp'
import { brush, parting, whirl, type PortraitFit, type PortraitHair } from '../../portrait'
import { eyelids } from './eyelids'
import { studies, swimmer, type Person } from './studies'

const { sin, cos, PI, abs, max } = Math

export function coiffure(who: Person): PortraitHair {
  const dye = studies[who].hair
  switch (who) {
    case 'tink': return {
      dye, line: [49, 59, 41, 99, 116], loft: [9, 17], sweep: 22, part: -17, kink: 1.6,
      crown(g) {
        parting(g, 8.9, -6.8, 3.6)
        for (let j = 0; j < 19; j++) {
          const a = -38 + j * 1.97
          g.lock(t => polar(a + 31 * t, g.edge(a) - 4.2 + 7.5 * sin(PI * t) - t * 18),
            j % 3 ? .92 : 7.4, 11 + 4 * sin(j), 2.4, .41 + .27 * cos(j), 10)
        }
      },
    }
    case 'mab': return {
      dye, line: [39, 56, 38, 93, 122], loft: [12, 14], sweep: 16, silver: .51, kink: 2.74,
      crown: g => whirl(g, 3.7, .3, 4.2),
    }
    case 'cobweb': return {
      dye, line: [33, 53, 39, 108, 110], loft: [4.9, 13], sweep: 32, kink: .81,
      crown: g => brush(g, -19, .81, 8.1),
    }
    case 'mermaid': return {
      dye, line: [52, 49, 42, 102, 121], loft: [7.6, 9.9], sweep: 17, part: 14, kink: 2.61,
      crown: g => parting(g, 6.4, -5, 4.37),
    }
    case 'mermaid2': return {
      dye, line: [45, 58, 47, 97, 118], loft: [10.6, 15], sweep: 24, kink: 3.9,
      crown: g => whirl(g, -3.3, .77, 6.6),
    }
    case 'mermaid3': return {
      dye, line: [38, 48, 44, 103, 125], loft: [5.6, 7.2], sweep: 36, part: -6, kink: .47, silver: .32,
      crown: g => parting(g, 1.7, -11.3, .92),
    }
  }
}

// A skinned fall can change current without taking the roots off the head.
// Do not ask the hair-refinement worker for rigid outriders on its length.
function current(f: PortraitFit, m: ReturnType<typeof stitch>, sea: boolean) {
  const { position } = m.geometry.attributes, eye = f.p.eyeL.y
  const across = new Float32Array(position.array), back = new Float32Array(position.array)
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = eye - position.getY(i), z = position.getZ(i)
    const flow = ease(sea ? .066 : .021, sea ? .615 : .132, y)
    const side = sin(16 * y + 7 * x)
    // On the chest side, let the coil peel away from the sleeve rather
    // than pulling it through the coat on a dive.
    const forward = ease(-.073, .073, z)
    across[i * 3] += flow * (sea ? .074 : .016) * (.77 + .23 * side)
    across[i * 3 + 1] += flow * .012 * x
    back[i * 3 + 1] += flow * (sea ? .068 : .013)
    back[i * 3 + 2] += flow * (sea ? mix(-.163, .048, forward) : -.019) * (.93 + .21 * side)
  }
  form(m, 'crosscurrent', across)
  form(m, 'stream', back)
  m.userData.stream = true
}

type Line = (t: number) => Vector3

// Fluted locks, not alpha cards. Parallel-transport the section round a
// curling centreline. The thin, escaping shafts run along the same frame
// with independent twist, length, pigment and root diameter.
function locks(f: PortraitFit, who: Person, side: number, material: MeshPhysicalMaterialParameters) {
  const body = new Piece(), free = new Piece(), beads = new Piece(), sea = swimmer(who)
  const { hair, seed: id } = studies[who], random = seed(3 * id + side)
  function draw(line: Line, width: number, thickness: number, twist: number, steps: number, hue: number) {
    const knots = Array.from({ length: steps + 1 }, (_, i) => line(i / steps))
    let axis = v(1)
    const frame = knots.map((q, j) => {
      const tangent = knots[Math.min(steps, j + 1)].clone().sub(knots[max(0, j - 1)]).normalize()
      if (abs(axis.dot(tangent)) > .992) axis = v(0, 0, 1)
      const out = tangent.clone().cross(axis).normalize()
      axis = out.clone().cross(tangent).normalize()
      const d = f.p.eyeL.y - q.y
      const bind: Pin['bind'] = !sea ? 'head' : d < .142 ? ['head', 'neck', ease(.066, .142, d)]
        : ['neck', 'chest', ease(.142, .229, d)]
      return { q, axis, out, bind }
    })
    const phase = random() * tau, pigment = blend(...hair, hue)
    function at(t: number, a: number, lift = 0): Pin {
      const { q, axis, out, bind } = frame[Math.round(t * steps)]
      const root = ease(0, .113, t)
      const taper = (.17 + .83 * root) * (1 - .969 * t ** 3.2)
      const w = a + twist * t + .12 * sin(12 * t + phase)
      const h = mm * (taper * (1 + .066 * cos(4 * a + t * 7)) + lift)
      return { p: q.clone().addScaledVector(axis, width * h * cos(w))
        .addScaledVector(out, thickness * h * sin(w)), bind }
    }
    body.patch(steps, 11, (t, u) => {
      const glint = .76 + .18 * sin(u * 4 * tau + phase) + .14 * cos(11 * t - u * tau)
      return [at(t, u * tau), fade(pigment, glint * (.53 + .47 * ease(0, .23, t)))]
    })
    for (let j = 0; j < 9; j++) {
      const a = (j + random()) * tau / 9, stray = random() < .23
      const lift = (stray ? 3.6 : 1.1) * random() / width, diameter = (.076 + .17 * random()) / width
      const ink = blend(pigment, hair[j % 3 ? 1 : 0], random() ** 2 * .64)
      free.patch(steps, 1, (t, u) => {
        const curl = .083 * sin(21 * t + a) + .16 * sin(9 * t + phase)
        const gap = (.05 + lift) * sin(PI * .89 * t) + .021 * sin(t * 27 + j)
        return [at(t, a + curl + diameter * (u - .5), gap), fade(ink, .72 + .39 * t)]
      })
    }
    if (sea && random() < .68) {
      // A drop draws to a narrow neck where it clings to the coil.
      // Carry it through the very same two current shapes as the hair.
      const t = random() < .36 ? 1 : Math.round((.53 + .43 * random()) * steps) / steps
      const anchor = at(t, random() * tau), radius = .00083 + .00132 * random()
      for (const s of sides) beads.patch(7, 7, (u, t) => {
        const { a, r } = disk(u, t), h = s * cos(PI * .5 * r)
        const breadth = sin(PI * .5 * r) * radius * (1 - .34 * h)
        const p = anchor.p.clone().add(v(breadth * sin(a), radius * (1.5 * h - .97), s * breadth * cos(a)))
        return [{ p, bind: anchor.bind }, 0xc7e4f1]
      })
    }
  }
  function set() {
    const suffix = side > 0 ? 'L' : 'R'
    const name = sea ? 'Wet locks ' : 'Turned locks '
    const mass = stitch(f, name + suffix, body, material)
    const loose = stitch(f, 'Loose shafts ' + suffix, free, material)
    current(f, mass, sea)
    current(f, loose, sea)
    if (beads.count) {
      const water = stitch(f, 'Brine on the hair ' + suffix, beads, {
        ior: 1.336, clearcoat: 1, clearcoatRoughness: .072, roughness: .124,
        transparent: true, opacity: .44, depthWrite: false,
      })
      water.castShadow = false
      current(f, water, true)
    }
  }
  return { draw, set }
}

type Root = (a: number, b: number, lift: number) => Vector3

function crown(f: PortraitFit, who: Person, at: Root, material: MeshPhysicalMaterialParameters) {
  const random = seed(studies[who].seed), { dye } = studies[who]
  const pins = new Piece()
  const centre = f.p.head.clone().setY(f.p.eyeL.y)
  const pin = (p: Vector3): Pin => ({ p, bind: 'head' })
  for (const k of sides) {
    const { draw, set } = locks(f, who, k, material)
    if (who === 'tink') {
      // Cropped copper curls turned under like a folded beech margin.
      // A higher part on the right leaves room for the bright pin.
      for (let j = 0; j < 33; j++) {
        const a = 52 + 126 * j / 32, b = 34 + random() * 26
        const wave = tau * random(), roll = 1.27 + random() * .63
        const turn = (k > 0 ? 1 : -1) * roll, h = 111 + 8 * sin(11 * j) - 9 * k
        draw(t => {
          const u = t * tau * roll, bend = ease(.24, .84, t)
          const phi = k * (a + 17 * t + bend * 4 * cos(u + wave))
          const p = at(phi, mix(b, h, t), -.36 + ease(0, .21, t) * (13 + 6 * sin(u)))
          p.y -= .021 * t ** 3
          p.x += k * .009 * bend * cos(turn * t * tau + wave)
          return p
        }, 5.2 + 4.8 * random(), 4.8, turn * 2.4, 24, .12 + .49 * random())
      }
      if (k < 0) {
        // A tiny hammered copper barrette with pierced washers, not a
        // crown. Both ends bury in the curls over the right temple.
        const bar = (t: number) => pin(at(-49 - 42 * t, 59 + 8 * t, 7 + 18 * sin(PI * t)))
        pins.cord(dye[2], 1.9, bar, 26, 8)
        for (let i = 1; i <= 5; i++) {
          const t = i / 6, normal = direction(-49 - 42 * t, 59 + 8 * t)
          pins.stud(bar(t), normal, i === 3 ? 6.2 : 3.64, i % 2 ? dye[2] : 0xb96743, 2.26, true)
        }
      }
    } else if (who === 'mab') {
      // Two cables wound from opposite temples, with separate twists of
      // dark and silver. Pin hawthorn sprays into their upper crossing.
      for (let j = 0; j < 27; j++) {
        const row = Math.floor(j / 9), phase = tau * j / 9
        draw(t => {
          const turn = t * tau * (2.68 + .17 * row) + phase
          const a = k * (53 + 139 * t + 4 * cos(turn))
          const b = 47 + 14 * row + 29 * t + 6.1 * sin(turn)
          return at(a, b, -.4 + ease(0, .135, t) * (18.6 + 8 * cos(turn) - 9 * t ** 7))
        }, 6.2, 5.6, k * 4.3, 44, j % 4 ? .074 + .21 * random() : .66 + .26 * random())
      }
      const sprig = (t: number) => pin(at(k * (56 + t * 54), 64 - 34 * t, 9 + 21 * sin(t * PI)))
      pins.cord(0xc7ad7e, 1.34, sprig, 31, 6)
      for (let j = 1; j <= 7; j++) {
        const p = sprig(j / 8), n = p.p.clone().sub(centre).normalize()
        const across = v(n.z, 0, -n.x).normalize(), up = n.clone().cross(across)
        pins.stud(p, n, 2.36, 0xd2965c, 2.6)
        for (let i = 0; i < 5; i++) {
          const a = tau * i / 5
          const point = p.p.clone().addScaledVector(across, .0045 * sin(a)).addScaledVector(up, .0045 * cos(a))
          pins.stud(pin(point), n, 2.54, 0xf0e6cd, 1.69)
        }
      }
    } else if (who === 'cobweb') {
      // A breaking wave with a narrow run of longer fibres above one ear.
      for (let i = 0; i < 35; i++) {
        const lane = i / 34, phase = random() * tau
        const a = k * (16 + 42 * lane), b = 37 - 7 * sin(phase)
        const lean = k < 0 ? 62 : 28, height = 15 + 14 * (1 - lane)
        draw(t => {
          const p = at(a + t * (k * 37 - 14), b - lean * t + 3.3 * sin(8 * t + phase),
            -.33 + ease(0, .18, t) * (height + 6 * cos(8 * t + phase)))
          p.x -= .041 * t * t
          p.z -= .073 * t ** 3
          return p
        }, 3.3 + 3.9 * random(), 3.3, 3.9 * k, 21, random() * .74)
      }
      for (let j = 0; j < 5; j++) {
        const path = (t: number) => pin(at(k * (68 + j * 6), 69 - 25 * t, 4 + 13 * sin(PI * t)))
        pins.cord(dye[2], .87, path, 19)
        pins.stud(path(.5), direction(k * (68 + j * 6), 56.5), 2.11, dye[2], 2)
      }
    } else {
      const rope = who === 'mermaid2', silk = who === 'mermaid3'
      const count = rope ? 24 : 29
      for (let j = 0; j < count; j++) {
        const lane = rope ? Math.floor(j / 3) / 7 : j / (count - 1)
        const front = lane < (silk ? k < 0 ? .23 : .05 : rope ? .17 : .09)
        const a = 58 + 118 * lane, b = 27 + 33 * random()
        const phase = rope ? j * tau / 3 : random() * tau
        const end = (silk ? .72 : rope ? .47 : .59) * (.74 + .32 * random())
        const root = at(k * a, b, -.41)
        const hue = silk ? .44 + .51 * random() : .047 + .55 * random()
        draw(t => {
          const roll = phase + t * (rope ? 31 : silk ? 9 : 16)
          const s = ease(.061, .47, t)
          // Curl around, rather than through, the collar and mantle.
          const reach = (front ? .13 : .172 * (1 - lane)) + .018 * sin(4 * t + k)
          const bow = front ? .137 : -.19 + .041 * (1 - lane) ** 2
          const fall = v(k * reach, mix(root.y, centre.y - end, t), bow)
          fall.x += (rope ? .011 : silk ? .008 : .019) * sin(roll)
          fall.z += (rope ? .012 : .016) * cos(roll) - (front ? 0 : .038 * t)
          if (front) fall.z += .023 * sin(PI * t)
          if (s === 1) return fall
          const comb = at(k * (a + t * (front ? -14 : 64) + 2.5 * sin(roll)), mix(b, 102, t * 2),
            -.41 + ease(0, .113, t) * (13 + 5 * cos(roll)))
          return comb.lerp(fall, s)
        }, rope ? 7.2 : 8.7 + random() * 4.7, silk ? 3.86 : 6.35, k * (rope ? 7 : 3.6), rope ? 54 : 44, hue)
      }
      // Drop pearls cluster along different gathering lines; the longer
      // curls are left loose for the comb on Marooners' Rock.
      const line = (t: number) => pin(at(k * (63 + 65 * t), (rope ? 52 : 67) + 11 * sin(PI * t), 8 + 14 * sin(PI * t)))
      pins.cord(dye[2], .91, line, 28)
      for (let j = 0; j < 17; j++) {
        const p = line((j + .5) / 17), n = p.p.clone().sub(centre).normalize()
        pins.stud(p, n, j % 4 ? 2.24 : 3.73, j % 5 ? dye[3] : dye[2], 2.5)
      }
    }
    set()
  }
  const name = who === 'tink' ? 'Washer barrette' : who === 'cobweb' ? 'Silver pins' :
    who === 'mab' ? 'Hawthorn sprays' : 'Pearl gathering cords'
  stitch(f, name, pins, { ...finish(f, 'filigree'), metalness: swimmer(who) ? .15 : .64,
    clearcoat: .54, iridescence: swimmer(who) ? .69 : .16 })
}

function wisps(f: PortraitFit, who: Person, material: MeshPhysicalMaterialParameters, scalp: (d: Vector3) => number) {
  const hair = f.hair.geometry, { position } = hair.attributes
  const contour = hair.userData.hairline as number[]
  const { hair: dye, seed: id } = studies[who], random = seed(id + 29)
  const center = f.p.head.clone().setY(f.p.eyeL.y), fine = new Piece()
  for (let i = 0; i < contour.length; i++) {
    const a = v().fromBufferAttribute(position, contour[i]).sub(center)
    const b = v().fromBufferAttribute(position, contour[(i + 1) % contour.length]).sub(center)
    for (let j = 0; j < 6; j++) {
      const d = a.clone().lerp(b, (j + random()) / 6).normalize()
      const x = v(d.z, 0, -d.x).normalize(), y = d.clone().cross(x)
      const drift = (random() - .5) * .126, span = .057 + random() * .15
      const lift = 1.5 + 3.7 * random(), width = .00056 + random() * .00056
      const curl = tau * random(), ink: Dye = blend(...dye, random() ** 2 * .74)
      fine.patch(8, 1, (t, u) => {
        const side = drift * t + (u * 2 - 1) * width * (1 - .91 * t) + .0054 * sin(9 * t + curl)
        const dir = d.clone().addScaledVector(x, side).addScaledVector(y, span * t - .014).normalize()
        const h = -.18 + lift * sin(PI * t * .81)
        const p = center.clone().addScaledVector(dir, scalp(dir) + mm * h)
        return [{ p, bind: 'head' }, fade(ink, .69 + .39 * t)]
      })
    }
  }
  stitch(f, 'Hairline down', fine, material)
}

// Continue the actual upper ear into either a single folded point or a
// comb of swept, pearly gill rays. Both the front and nape side are cut.
function pinnae(f: PortraitFit, who: Person, root: Root) {
  const ear = new Piece(), sea = swimmer(who), { dye, study } = studies[who]
  const flesh = study.pigment[0], rays = who === 'mermaid2' ? 7 : who === 'mermaid3' ? 4 : 5
  const sweep = who === 'mab' ? 26 : who === 'tink' ? 34 : who === 'cobweb' ? 47 : 58
  for (const k of sides) {
    const rim = Array.from({ length: 49 }, (_, i) => root(k * (86 + i / 5), 83 + i * .76, -2.1))
    function at(u: number, t: number, lift: number): Pin {
      const i = Math.min(47, Math.floor(48 * u)), w = u * 2 - 1
      const point = rim[i].clone().lerp(rim[i + 1], u * 48 - i)
      const flute = sea ? cos(tau * u * rays) : cos(w * 3.9 + t * 2.2)
      const length = sweep * t * (sea ? 1 + .12 * flute : 1)
      const width = sea ? 48 + 12 * t : 28 - t * 26
      const shell = (sea ? .91 : 2.1) * flute * sin(PI * t)
      const tip = f.p.head.clone().setY(f.p.eyeL.y)
      tip.x = k * mm * (78 + length + 7.2 * sin(PI * t) - 3.6 * w)
      tip.y += mm * (-16 + (sea ? 17 : sweep * 1.28) * t - width * w)
      tip.z -= mm * (3 + length * (sea ? 1.22 : .74) + shell + .31 * width * w - lift)
      return { p: point.lerp(tip, ease(0, .31, t)), bind: 'head' }
    }
    const edge = sea ? dye[3] : blend(flesh, 0xd78069, .24)
    for (const d of [-1.14, 1.14]) ear.patch(48, 23, (u, t) => {
      const pigment = blend(flesh, edge, t)
      return [at(u, t, d), fade(pigment, .81 + .17 * cos(PI * u * 4 + t))]
    })
    for (const u of [0, 1]) ear.cord(edge, 1.71, t => at(u, t, .19), 24, 7)
    ear.cord(edge, 1.31, u => at(u, 1, .11), 48, 6)
    for (let j = 1; j < (sea ? rays : 3); j++) {
      ear.cord(sea ? dye[2] : fade(flesh, 1.09), sea ? .89 : 1.51,
        t => at(j / (sea ? rays : 3), .04 + .96 * t, 1.07), 23, 6)
    }
  }
  const m = stitch(f, sea ? 'Auricular fins' : 'Folded pinnae', ear, {
    normalMap: f.face.material.normalMap, roughnessMap: f.face.material.roughnessMap,
    roughness: sea ? .41 : .65, clearcoat: sea ? .6 : .08, iridescence: sea ? .67 : 0,
  })
  if (sea) {
    // Open the branchial fan on a sung note. Keep the roots fixed
    // behind the ears, bending the outer rays farther than the inner.
    const points = new Float32Array(m.geometry.attributes.position.array)
    for (let i = 0; i < points.length; i += 3) {
      const reach = ease(.093, .146, abs(points[i]))
      points[i] *= 1 + .12 * reach
      points[i + 2] += .027 * reach
    }
    form(m, 'inhale', points)
    m.userData.gills = true
  }
}

export function groom(f: PortraitFit, who: Person) {
  const finishHair = { ...fibre(f), userData: { fibre: true } }
  f.hair.material.setValues(fibre(f, true))
  f.hair.material.userData.fibre = true
  const centre = f.p.head.clone().setY(f.p.eyeL.y), scalp = measure(f.face.geometry, centre)
  const at: Root = (a, b, lift) => {
    const d = direction(a, b)
    return centre.clone().addScaledVector(d, scalp(d) + lift * mm)
  }
  pinnae(f, who, at)
  wisps(f, who, finishHair, scalp)
  crown(f, who, at, finishHair)
  eyelids(f, who, finishHair)
}
