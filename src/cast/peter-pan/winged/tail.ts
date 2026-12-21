import { Euler, Object3D, Quaternion, SkinnedMesh, Sphere, type Vector3 } from 'three'
import { seed } from '../../amontillado/fibres'
import { form } from '../../amontillado/forms'
import { stitch } from '../../amontillado/loom'
import { Cut, type Bind } from '../../fitting/cut'
import { bell, blend, clamp, disk, ease, fade, mix, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { film } from './film'
import { studies, type Swimmer, type WingedState } from './studies'

const { sin, cos, abs, PI, floor, min } = Math
const spine = ['thighL', 'calfL', 'footL', 'thighR', 'calfR', 'footR']
const forms: Record<Swimmer, [length: number, breadth: number, depth: number, fan: number, reach: number]> = {
  mermaid: [1.06, .182, .124, .346, .493],
  mermaid2: [1.128, .166, .109, .304, .538],
  mermaid3: [1.01, .159, .112, .386, .462],
}

// Join the two three-bone leg chains end to end. The origin of each
// radial section is measured DOWN from the hips. Keep the small offsets
// in the bind so the shared two-link solver has a well-defined bend
// plane before the post-pose tail pass. Nothing moves by translation
// during that pass, so no previous sample changes the next solve.
function rebind(f: PortraitFit, span: number) {
  const { bones, boneInverses } = f.face.skeleton
  bones[f.ids.footL].add(bones[f.ids.thighR])
  spine.forEach((name, i) => f.p[name].copy(f.p.hips).add(v(0, -.006 - i * span / 5, i % 3 === 1 ? .016 : 0)))
  bones.forEach((bone, i) => {
    const p = f.p[bone.name]
    bone.position.copy(p)
    if (bone.parent && f.p[bone.parent.name]) bone.position.sub(f.p[bone.parent.name])
    boneInverses[i].makeTranslation(-p.x, -p.y, -p.z)
  })
}

type Section = { p: Vector3; bind: Bind }
function contours(f: PortraitFit, who: Swimmer) {
  const [span, width, depth] = forms[who], { hips } = f.p
  // t = 0 at the first free joint; t = 1 on the last. Blend about
  // the joint itself, not halfway along the length of the bone.
  function bind(t: number): Bind {
    if (t < -.092) return ['hips', 'waist', ease(-.08, -.147, t)]
    if (t < .092) return ['hips', spine[0], ease(-.086, .091, t)]
    const j = min(5, floor(5 * t + .54))
    return [spine[j - 1], spine[j], ease(-.106, .092, t - j / 5)]
  }
  function section(a: number, t: number, lift = 0): Section {
    const join = mix(.56, 1, ease(-.163, -.002, t))
    const taper = 1 - ease(.036, 1.034, t)
    const muscle = bell(t, .293, .16) * .008 * cos(a * 2) + bell(t, .582, .116) * .003 * sin(4 * a)
    const keel = .0084 * bell(cos(a), 0, .138) * bell(t, .56, .31)
    const x = join * (.041 + (width - .041) * taper + .019 * ease(.907, 1, t)) + keel
    const z = join * (.036 + (depth - .036) * taper ** .86 - .024 * ease(.937, 1.066, t))
    const y = hips.y - .006 - t * span
    const point = v((x + lift + muscle) * sin(a), y, (z + lift + muscle) * cos(a))
    return { p: point, bind: bind(t) }
  }
  function colour(a: number, t: number) {
    const [ground, dark, trim, light] = studies[who].dye
    const flank = abs(sin(a)), front = ease(-.08, 1, cos(a))
    const ink = blend(dark, ground, .89 * flank + .14)
    const pearl = blend(trim, light, .41 + .4 * cos(17 * t))
    if (who === 'mermaid') {
      const stripe = bell(cos(a), .27 + .17 * sin(14 * t + a), .126)
      const spot = bell(cos(a), -.33, .27) * bell(sin(18 * t + .53), 0, .31)
      return blend(ink, pearl, .64 * front + .72 * stripe + .61 * spot)
    }
    if (who === 'mermaid2') {
      const band = cos(43 * t + 2.6 * cos(a) + .62 * sin(15 * a))
      return blend(blend(ink, dark, ease(.21, 1, -band)), pearl, .74 * ease(.49, 1, band) + .22 * front)
    }
    const moon = .5 + .5 * sin(23 * t + 2 * cos(a) + .38 * cos(7 * a))
    return blend(ink, pearl, .76 * front + .56 * moon ** 3)
  }
  return { section, colour, bind }
}
type Contours = ReturnType<typeof contours>

function envelope(mesh: SkinnedMesh) {
  // On a strike the tips can leave the standard standing envelope.
  mesh.boundingSphere = new Sphere(v(0, .79, 0), 2.18)
}

function trunk(f: PortraitFit, { section, colour }: Contours) {
  const body = new Piece()
  body.patch(88, 106, (u, t) => {
    const a = tau * u, y = mix(-.151, 1.053, 1 - t)
    return [section(a, y), fade(colour(a, y), .59)]
  })
  for (const h of [-.151, 1.053]) {
    body.patch(22, 22, (u, t) => {
      const { a, r } = disk(u, t), pin = section(a, h)
      pin.p.x *= r
      pin.p.z *= r
      pin.p.y += .016 * (1 - r * r) * (h < 0 ? 1 : -1)
      return [pin, fade(colour(a, h), .77)]
    })
  }
  const m = stitch(f, 'Caudal muscle', body, film(f, 'fin'))
  m.userData.refineAs = 'Trim'
  envelope(m)
}

// Independent convex scales. A plate's inset root lies beneath the lip
// of the previous row and its distal margin lifts away from the muscle.
// Use Cut's unit-square UV chart for the growth rings on every scale.
function squamation(f: PortraitFit, who: Swimmer, { section, colour }: Contours) {
  const random = seed(studies[who].seed + 73)
  const rows = 42, [,,, pearl] = studies[who].dye
  for (const half of [0, 1]) {
    const plates = new Cut()
    for (let row = half * rows / 2; row < (half + 1) * rows / 2; row++) {
      const h = -.083 + row * 1.072 / rows
      const n = 46 - Math.round(ease(.23, .98, h) * 25)
      for (let i = 0; i < n; i++) {
        const a = (i + .5 * (row % 2)) * tau / n, ink = colour(a, h)
        const thickness = .0025 + .0013 * random(), value = .81 + .33 * random()
        const patch = random() < .04
        plates.grid(6, 7, (u, t) => {
          const x = u * 2 - 1, width = .41 + .221 * sin(PI * t)
          const round = t - .23 * t ** 2 * x * x
          const angle = a + tau * width * x / n + .024 * t
          const y = h + .0386 * round
          const lift = .00031 + thickness * (.72 * t + (1 - .51 * x * x) * sin(PI * t))
          const { p, bind } = section(angle, y, lift)
          const glint = (patch ? .31 : .131) * ease(.69, 1, t)
          const pigment = blend(ink, pearl, glint)
          return [p, fade(pigment, value * (.69 + .29 * t + .061 * cos(x * 8))), bind]
        })
      }
    }
    const name = half ? 'Scales · peduncle' : 'Scales · flank'
    f.stitch(name, plates, film(f, 'scale'))
    envelope(f.face.parent!.getObjectByName(name) as SkinnedMesh)
  }
}

function sails(f: PortraitFit, who: Swimmer, { section, colour, bind }: Contours) {
  const tissue = new Piece(), bone = new Piece()
  const [, facing, amber, nacre] = studies[who].dye, [span] = forms[who]
  const coral = who === 'mermaid2'
  // The midline keel follows the backbone. The paired pelvic fins
  // leave the flank and stream towards the tail at a shallower angle.
  for (const k of [0, ...sides]) {
    const a = k ? k * 1.86 : PI, n = k ? 13 : coral ? 31 : 21
    const at = (u: number, t: number): Pin => {
      const root = k ? .159 + .144 * u : .084 + .749 * u
      const peak = sin(u * PI) ** .74
      const lobes = .5 + .5 * cos(tau * n * u)
      const w = (.009 + peak * (k ? .147 : .11)) * (1 + (coral ? .32 : .083) * lobes)
      const pin = section(a, root, .0017)
      pin.p.y -= (k ? .151 : .036) * t * (.36 + u)
      pin.p.x += k ? t * w * k : .009 * t * lobes
      pin.p.z -= k ? (.017 + .013 * lobes) * t : t * w
      pin.bind = bind(root + t * (k ? .151 : .036) * (.36 + u) / span)
      return pin
    }
    tissue.patch(15, n * 5, (t, u) => {
      const dye = blend(colour(a, .158 + u * .44), nacre, .72 * t ** 3)
      return [at(u, t), fade(dye, .84 + .19 * cos(tau * n * u))]
    })
    for (let j = 0; j <= n; j++) {
      const u = j / n
      bone.cord(j % 3 ? amber : nacre, 1.64, t => at(u, t), 15, 5)
      if (j < n) bone.cord(fade(amber, .73), .91, t => at(u + .53 * t / n, .38 + .62 * t), 10, 4)
    }
    bone.cord(facing, 1.38, u => at(u, 1), n * 5)
  }
  envelope(stitch(f, 'Dorsal keel and pelvic fins', tissue, film(f, 'fin')))
  envelope(stitch(f, 'Pelvic fin rays', bone, film(f, 'fin')))
}

function flukes(f: PortraitFit, who: Swimmer, { bind }: Contours) {
  const membrane = new Piece(), rays = new Piece()
  const [span,,, fan, reach] = forms[who], [ground, facing, amber, nacre] = studies[who].dye
  const jade = who === 'mermaid', coral = who === 'mermaid2', count = coral ? 42 : jade ? 30 : 34
  function at(w: number, t: number, lift = 0): Pin {
    const q = abs(w), ripple = cos(PI * count * w)
    const lobe = jade ? bell(q, .68, .44) : coral ? bell(q, .84, .54) : bell(q, .84, .38)
    const scallop = (coral ? .12 : .035) * ripple * t ** 2
    const length = reach * (.46 + .56 * lobe + scallop)
    const x = w * mix(.037, fan, t ** 1.31) * (1 + .12 * sin(PI * t))
    const y = f.p.hips.y - .006 - .953 * span - length * t
    const z = lift + .024 * sin(PI * t) * cos(6.3 * w) + t * (.0068 * ripple + .026 * w * w)
    return { p: v(x, y, z), bind: bind(.953 + length * t / span) }
  }
  membrane.patch(32, count * 6, (t, u) => {
    const w = 2 * u - 1, vein = .5 + .5 * cos(PI * count * w)
    const pigment = blend(facing, ground, .54 + .46 * cos(18 * w))
    const tip = blend(amber, nacre, vein)
    return [at(w, t), blend(pigment, tip, .083 * vein + .76 * t ** 3)]
  })
  for (let i = 0; i <= count; i++) {
    const w = 2 * i / count - 1
    rays.cord(i % 3 === 0 ? nacre : amber, i % 4 === 0 ? 2.2 : 1.51, t => at(w, t), 32, 6)
    for (const k of sides) if (abs(w + k / count) < 1) {
      rays.cord(amber, .84, t => at(w + k / count * .7 * t, .548 + .452 * t), 17, 5)
    }
  }
  rays.cord(nacre, 1.17, u => at(u * 2 - 1, 1), count * 6, 6)
  for (const [name, cut] of [['Caudal fan', membrane], ['Caudal rays', rays]] as const) {
    const m = stitch(f, name, cut, film(f, 'fin'))
    const points = new Float32Array(m.geometry.attributes.position.array)
    for (let i = 0; i < points.length; i += 3) {
      const w = points[i] / fan
      points[i] -= .16 * w * w * points[i]
      points[i + 2] -= .13 * w * w
    }
    form(m, 'cup', points)
    if (cut === membrane) m.userData.refineAs = 'Trim'
    envelope(m)
  }
  // A strike is against a real surface, not a guessed extension of the
  // spine. Cupping leaves this central point unchanged on the final bone.
  const contact = new Object3D()
  contact.name = 'fluke'
  contact.position.copy(at(0, 1).p).sub(f.p.footR)
  f.face.skeleton.bones[f.ids.footR].add(contact)
}

export function tail(f: PortraitFit, who: Swimmer) {
  rebind(f, forms[who][0])
  const shape = contours(f, who)
  trunk(f, shape)
  squamation(f, who, shape)
  sails(f, who, shape)
  flukes(f, who, shape)
}

export function swim(root: Object3D, who: Swimmer) {
  const joints = spine.map(name => root.getObjectByName(name)!)
  const fins = ['Caudal fan', 'Caudal rays'].map(name => root.getObjectByName(name) as SkinnedMesh)
  const cloth = root.getObjectByName('Fabric') as SkinnedMesh
  const speed = who === 'mermaid' ? 4.3 : who === 'mermaid2' ? 5.1 : 3.54
  const previous = new Quaternion(), next = new Quaternion(), rotation = new Euler()
  // Directions of successive sections, relative to the pelvis. Pull the
  // flukes clear of the rock and snap the centre forward for a bubble.
  const bask = [1.61, 1.57, 1.58, 1.47, 1.32, .96]
  const strike = [.986, 1.483, 1.946, 2.24, 2.58, 2.81]
  return ({ phase, flight, swing, wind }: WingedState) => {
    const onRock = cloth.morphTargetInfluences![cloth.morphTargetDictionary!.sit]
    const beat = phase * speed, pace = clamp(flight), kick = clamp(swing)
    // A diving path has already pitched the whole performer forwards.
    // Ease the tail straight behind that swimmer instead of lifting it
    // out of the water a second time. Yaw of the mark is immaterial.
    root.updateWorldMatrix(true, false)
    const mat = root.matrixWorld.elements, lean = Math.atan2(-mat[9], mat[5])
    const prone = ease(.15, 1.19, lean)
    previous.identity()
    for (let i = 0; i < joints.length; i++) {
      const t = i / 5, wave = sin(beat - 5.1 * t)
      const tread = -.36 - .48 * sin(PI * t) + .44 * t + (.13 + .19 * t) * wave
      const cruise = -1.31 - .27 * sin(PI * t) + (.14 + .3 * t) * wave
      const hover = mix(tread, cruise, pace)
      const trail = lean - 1.26 + (.036 + .17 * t) * wave
      const rest = mix(mix(hover, trail, prone), bask[i] + .105 * t * wave, onRock)
      const pitch = mix(rest, strike[i], kick)
      const yaw = (1 - kick) * (.126 + .171 * t) * sin(.49 * beat - 2 * t)
      const bank = .069 * wave * (1 - onRock) + wind * .046 * t
      next.setFromEuler(rotation.set(-pitch, yaw, bank, 'YXZ'))
      joints[i].quaternion.copy(previous).invert().multiply(next)
      previous.copy(next)
    }
    const curl = clamp(.31 + .16 * cos(beat - 4.7) + .28 * pace + .5 * kick)
    for (const m of fins) m.morphTargetInfluences![0] = curl
  }
}
