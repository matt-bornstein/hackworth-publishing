import { Group, Mesh, type Object3D } from 'three'
import { form } from '../../amontillado/forms'
import { finish, rigid, stitch } from '../../amontillado/loom'
import { bell, blend, clamp, ease, fade, mix, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { Suit } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { film } from './film'
import { studies, type Fairy, type WingedState } from './studies'

const { sin, cos, PI, abs } = Math
type Hinge = { side: number; fore: boolean }
const design = {
  // span on either side (fore, hind), chord, camber, strokes per second
  tink: [1.041, .754, .261, .041, 5.93],
  mab: [.922, .821, .328, .063, 4.13],
  cobweb: [1.132, .937, .223, .024, 5.24],
}

// The spars, cross-veins and membrane bend together. Twist increases
// towards the wing-tip; the hinge itself has no free displacement.
function flex(m: Mesh, length: number) {
  const { position } = m.geometry.attributes
  const points = new Float32Array(3 * position.count)
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
    const t = abs(x) / length, q = .36 * t * t
    points[3 * i] = x * (1 - .019 * t * t)
    points[3 * i + 1] = cos(q) * y - sin(q) * z
    points[3 * i + 2] = cos(q) * z + sin(q) * y + length * .117 * t ** 2.23
  }
  form(m, 'camber', points)
}

function pair(f: PortraitFit, who: Fairy, hinge: Group, { side, fore }: Hinge) {
  const [upper, lower, width, depth] = design[who], [, facing, gold, light] = studies[who].dye
  const length = fore ? upper : lower, chord = fore ? width : width * 1.16
  const name = `${fore ? 'Forewing' : 'Hindwing'} ${side > 0 ? 'L' : 'R'}`
  hinge.name = name
  hinge.userData.wing = { side, fore }
  const sail = new Piece(), veins = new Piece(), cell = new Piece()
  // s runs root to apex; u runs from the costa to the trailing edge.
  // The short posterior fan flares immediately behind its root; the
  // longer front blade carries most of its chord outside the nodus.
  function at(s: number, u: number, lift = 0): Pin {
    const arch = sin(PI * s)
    const shape = who === 'mab' ? .43 : who === 'cobweb' ? .78 : .57
    const span = .008 + chord * arch ** shape *
      (fore ? .73 + .53 * s : 1.29 - .52 * s + .16 * bell(s, .18, .11))
    const edge = who === 'mab' ? .084 * sin(tau * 6 * s) : .029 * sin(tau * 12 * s)
    const line = (fore ? .136 : .057) * arch + (who === 'cobweb' ? .039 * s ** 3 : 0)
    const y = line + span * (.33 - u + edge * u ** 5)
    const rib = sin(13 * PI * u + 1.6 * s) * .0041 * arch
    const z = -depth * sin(PI * u) * arch - .039 * s ** 3 + rib + lift
    return { p: v(side * length * s, y, z), bind: 'head' }
  }
  const columns = 84
  sail.patch(columns, 32, (s, u) => {
    const prismatic = .22 * sin(tau * (1.43 * s + u * .53)) + .32 * u + .26 * s
    const tint = blend(light, who === 'tink' ? 0xa3ded1 : who === 'mab' ? 0xf5dbe3 : 0xafc2fa, prismatic)
    const margin = ease(.73, 1, u) + .37 * ease(.22, 0, u)
    return [at(s, u), blend(tint, gold, .47 * margin)]
  })
  // Narrow ante-nodal cells along the costa, broader radial spaces and
  // two anal loops. Stagger the transverse links across successive veins;
  // every end terminates on the same curved surface as its parent vein.
  const lanes = [0, .068, .169, .318, .482, .676, .863, 1]
  const spine = (s: number, i: number) => {
    const u = lanes[i]
    const fork = .26 * bell(s, .312, .18) - .27 * bell(s, .81, .17)
    return u + u * (1 - u) * (fork + .108 * sin(6 * s + 4 * u))
  }
  for (let lane = 0; lane < lanes.length; lane++) {
    const outer = !lane || lane === 7
    const radius = !lane ? 3.83 : outer ? 2.87 : lane < 4 ? 2.13 : 1.61
    const pigment = outer ? gold : blend(gold, facing, lane * .073)
    veins.cord(pigment, radius, s => at(s, spine(s, lane)), columns, outer ? 8 : 6)
    if (!lane) continue
    const n = (fore ? 29 : 24) - (lane === 4 || lane === 5 ? 6 : 0)
    for (let j = 1; j < n; j++) {
      const a = (j + .34 * sin(lane * 6.94 + j * 37.81)) / n
      const b = (j + .45 * sin(lane + j * .79) + .23 * sin(4.9 * j)) / n
      const link = (t: number) => {
        const s = mix(a, b, t) + .0031 * sin(PI * t)
        return at(s, mix(spine(s, lane - 1), spine(s, lane), t))
      }
      const node = lane < 3 && j === Math.floor(.43 * n)
      veins.cord(node ? gold : fade(pigment, .87 + .11 * sin(j * 3.45)), node ? 2.69 : .84, link, 5, 5)
      if (node) veins.stud(link(1), v(0, 0, -1), 5.18, gold, 2.12)
      if (lane >= 4 && j % 3 === 1 && j < n - 1) {
        veins.cord(pigment, .83, t => {
          const s = mix((a + b) / 2 + .0031, (j + .7) / n, t)
          return at(s, mix(spine(s, lane - 1), spine(s, lane), .5 * (1 - t)))
        }, 4, 4)
      }
    }
  }
  // A raised, dark pterostigma close to the leading edge. The basal
  // face and apex are different sizes, as on a dragonfly.
  cell.patch(18, 8, (t, u) => {
    const s = mix(.731, .864, t) + u * .017
    const arch = sin(PI * u) * sin(PI * t)
    return [at(s, mix(spine(s, 0), spine(s, 1), u), -.002 * arch), blend(facing, gold, .48 * arch)]
  })
  const glass = rigid(hinge, `${name} · membrane`, sail, {
    ...film(f, 'cuticle'), transparent: true, opacity: fore ? .324 : .38, depthWrite: false,
    forceSinglePass: true, emissive: light, emissiveIntensity: 0, userData: { radiance: .42 },
  })
  glass.castShadow = false
  const ribs = rigid(hinge, `${name} · veins`, veins, {
    ...finish(f, 'filigree'), metalness: .39, iridescence: .69, clearcoat: .54,
    emissive: light, emissiveIntensity: 0, userData: { radiance: 1.74 },
  })
  const stigma = rigid(hinge, `${name} · pterostigma`, cell, { ...finish(f, 'calf'), clearcoat: .76 })
  for (const part of [glass, ribs, stigma]) flex(part, length)
}

export function wings(s: Suit, who: Fairy) {
  const { f, body } = s, chest = f.face.skeleton.bones[f.ids.chest]
  const roots = new Piece(), [, dark, copper, light] = studies[who].dye
  for (const k of sides) {
    const plate = (t: number, u: number) =>
      body(k * (PI - .41 + .21 * (2 * u - 1)), .57 + .238 * t, 4 + 17 * sin(PI * u) * sin(PI * t))
    roots.patch(21, 30, (u, t) => [plate(t, u), blend(dark, copper, .3 * sin(PI * u))])
    for (const u of [.11, .89]) roots.cord(copper, 1.43, t => plate(t, u), 30)
    for (const fore of [true, false]) {
      const base = plate(fore ? .81 : .23, .5)
      const out = v(k * .36, 0, -1).normalize()
      roots.stud(base, out, fore ? 22 : 18, copper, 18)
      const pivot = base.p.clone().addScaledVector(out, .016)
      // Rigid children follow the thorax rather than the moving shoulder:
      // both arms are still independent for pinching and nose tweaking.
      const hinge = new Group()
      hinge.position.copy(pivot).sub(f.p.chest)
      chest.add(hinge)
      pair(f, who, hinge, { side: k, fore })
    }
  }
  stitch(f, 'Wing saddles', roots, {
    ...finish(f, 'filigree'), emissive: light, emissiveIntensity: 0, userData: { radiance: .57 },
  })
}

export function feather(root: Object3D, who: Fairy) {
  const blades: { joint: Object3D; parts: Mesh[]; side: number; fore: boolean }[] = []
  root.traverse(joint => {
    if (joint.userData.wing) blades.push({
      joint, parts: joint.children.filter((o): o is Mesh => o instanceof Mesh), ...joint.userData.wing,
    })
  })
  const frequency = design[who][4]
  return ({ phase, flight, wind, swing, grief, smile }: WingedState) => {
    const drive = clamp(flight)
    for (const { joint, parts, side, fore } of blades) {
      const angle = phase * tau * frequency + (fore ? 0 : -1.43) + side * .117
      const beat = drive * sin(angle)
      const yaw = mix(1.23, .636, drive) + .374 * beat + side * .084 * swing
      const lift = (fore ? .018 : -.541) + drive * (fore ? .412 : .327) + beat * .091
        + .041 * smile - .114 * grief + .041 * wind * sin(phase * 4.31)
      const turn = .162 * drive * cos(angle) + (fore ? -.042 : .097)
      joint.rotation.set(turn, side * yaw, side * lift, 'YXZ')
      const bend = clamp(.16 + .18 * wind + drive * (.32 - .414 * cos(angle)))
      for (const part of parts) part.morphTargetInfluences![0] = bend
    }
  }
}
