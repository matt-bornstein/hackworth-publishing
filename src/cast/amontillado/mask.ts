import { Group, type Mesh, type Object3D, type Vector3 } from 'three'
import type { PortraitFit } from '../portrait'
import { measure } from '../fitting/scalp'
import { ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../fitting/pattern'
import { form } from './forms'
import { finish, rigid, silk } from './loom'
import type { DressState } from './sittings'

const { sin, cos, PI, abs, max, min } = Math
const ink = 0x1c1920
const pin = (p: Vector3): Pin => ({ p, bind: 'head' })

// A continuous radial mould over the actual nose, temples and cheekbones.
// Keep the cloth taut over the brows and lower-lid ledges; don't trace the
// individual lash cards or sink the silk into the socket when he blinks.
function mould(f: PortraitFit) {
  const centre = f.p.head.clone().setY(f.p.eyeL.y)
  const skin = measure(f.face.geometry, centre)
  const hair = measure(f.hair.geometry, centre)
  const axis = (a: number, h: number) => v(sin(a), h, cos(a)).normalize()
  const support = (a: number, h: number) => {
    const ray = axis(a, h)
    return abs(a) < .87 ? skin(ray) : max(skin(ray), hair(ray))
  }
  const at = (a: number, h: number, lift = 0) => {
    const ray = axis(a, h)
    const span = max(support(a, h), support(a + .036, h) - .002, support(a - .036, h) - .002,
      support(a, h + .047) - .002, support(a, h - .047) - .002)
    const tension = 3.85 + 1.47 * ease(.022, .15, abs(a)) + .38 * sin(19 * a + 10 * h)
    return centre.clone().addScaledVector(ray, span + mm * (tension + lift))
  }
  // The local origin is ON the front seam of the bridge. That is also
  // the point the hand seeks, even during the lift from beneath the chin.
  const bridge = at(0, -.048)
  const aperture = Math.atan2(f.p.eyeL.x, f.p.eyeL.z + .015 - centre.z)
  const leaf = (k: number, u: number, t: number, lift = 0) => {
    const b = tau * u, x = cos(b), y = sin(b)
    const a = k * mix(aperture - .22 * x, max(0, .434 - .724 * x), t)
    const inner = .113 * y * (.86 + .14 * abs(y)) - .016 * x - .009
    const outer = .312 * y - .048 * x + .018 * sin(4 * b)
    return pin(at(a, mix(inner, outer, t), lift).sub(bridge))
  }
  return { leaf, bridge, centre, support, axis }
}

function tapes(f: PortraitFit, group: Group, cut: ReturnType<typeof mould>) {
  const { leaf, bridge, centre, support, axis } = cut
  const tapes = new Piece(), loose: number[] = [], spread: number[] = []
  for (const k of sides) {
    const eyelet = leaf(k, .5, 1).p
    const path = (t: number, w: number) => {
      const a = k * mix(1.158, PI, t)
      const h = .048 * (1 - t) + .22 * sin(t * PI) - .134 * t + .058 * w
      const r = max(support(a, h), support(a, h + .093), support(a, h - .093),
        support(a + .077, h), support(a - .077, h))
      const part = centre.clone().addScaledVector(axis(a, h), r + .0045 + .0008 * cos(w * PI))
      const start = eyelet.clone().add(v(0, w * .0051, 0))
      return start.lerp(part.sub(bridge), ease(0, .068, t))
    }
    // The free ends hang while the mask is carried. As it comes up, they
    // fan out beyond the ears before tightening behind the queue.
    tapes.patch(48, 6, (t, u) => {
      const w = 2 * u - 1, p = path(t, w)
      const edge = .0051 * w, curl = sin(3 * PI * t + k) * sin(PI * t)
      const slack = eyelet.clone().add(v(k * (.024 * sin(t * PI) + edge * sin(t * PI / 2)),
        -.189 * t + edge * cos(t * PI / 2), -.013 * t + .016 * curl))
      const wide = eyelet.clone().add(v(k * (.056 * sin(.79 * t * PI) + .024 * t), .041 * t + edge,
        -.245 * t + .008 * curl))
      loose.push(slack.x, slack.y, slack.z)
      spread.push(wide.x, wide.y, wide.z)
      return [pin(p), fade(silk, .64 + .12 * cos(4 * PI * u) + .17 * sin(8 * t))]
    })
  }
  const band = rigid(group, 'Satin ties', tapes, finish(f, 'satin', .22))
  form(band, 'loose', new Float32Array(loose))
  form(band, 'spread', new Float32Array(spread))

  const knot = new Piece()
  const end = band.geometry.attributes.position
  const centreBack = v().fromBufferAttribute(end, 48 + 3 * 49)
  knot.patch(21, 7, (u, t) => {
    const a = tau * u, r = .008 + .0012 * sin(t * 13 + 2 * a)
    return [pin(v(r * sin(a), .017 * (t - .5), r * cos(a))), fade(ink, .82 + .24 * t)]
  })
  for (const k of sides) knot.patch(6, 15, (u, t) => {
    const x = k * (.021 * t + .004 * sin(t * 7)) + (u - .5) * .012
    const y = -t * (.055 + k * .008) + .011 * abs(u - .5) * t
    return [pin(v(x, y, -.011 * sin(PI * t) - .004 * t - .003 * sin(t * 6 + k))), fade(silk, .78 + .19 * u)]
  })
  rigid(group, 'Tied ends', knot, finish(f, 'satin', .22)).position.copy(centreBack)
}

/** Black half-mask, 1:23. The apertures and rolled edges are physical;
 * neither the eye nor the silk uses a painted transparent substitute. */
export function mask(f: PortraitFit) {
  const group = new Group(), satin = new Piece(), edging = new Piece()
  const cut = mould(f), { leaf, bridge } = cut
  group.name = 'Silk mask'
  group.position.copy(bridge).sub(f.p.head)
  group.userData.bridge = group.position.toArray()
  group.visible = false
  f.face.skeleton.bones[f.ids.head].add(group)
  for (const k of sides) {
    for (const offset of [0, -1.34]) {
      satin.patch(96, 17, (u, t) => {
        const wave = sin(17 * tau * u + t * 5) * sin(PI * t)
        return [leaf(k, u, t, offset + .29 * wave), fade(ink, (offset ? .62 : 1) + .11 * wave)]
      })
    }
    for (const edge of [0, 1]) {
      // Don't double the braid at the bridge, where the two wings meet.
      const start = edge ? Math.acos(.434 / .724) / tau : 0
      edging.cord(edge ? 0x352e36 : 0x272227, edge ? 1.46 : 1.07, t =>
        leaf(k, mix(start, 1 - start, t), edge, -.42), 96, 7)
    }
    // A subtle black-on-black scroll and needle pricks along the facing.
    for (let j = 0; j < 39; j++) {
      const start = .155 + .0176 * j
      edging.cord(0x39313a, .27, u => leaf(k, start + .009 * u, .939, .34), 3, 4)
    }
    for (const side of sides) edging.cord(0x44363d, .55, u =>
      leaf(k, .287 + .214 * u, .754 + .085 * side * sin(u * PI * 5), .64), 57, 5)
    edging.stud(leaf(k, .5, 1, .7), v(k, 0, .61), 2.9, 0x645040, 1.77, true)
  }
  rigid(group, 'Black silk domino', satin, { ...finish(f, 'satin', .1),
    sheenColor: 0xb2a6a7, sheen: .29, roughness: .44 })
  rigid(group, 'Hand-rolled silk binding', edging, { ...finish(f, 'satin', .11), sheen: .31 })
  tapes(f, group, cut)
}

export function don(group: Object3D) {
  const bridge = v().fromArray(group.userData.bridge)
  const band = group.getObjectByName('Satin ties') as Mesh
  const bow = group.getObjectByName('Tied ends')!
  return ({ mask, breath, phase }: DressState) => {
    const t = max(0, min(1, mask)), free = 1 - t
    group.visible = t > 0
    group.position.copy(bridge)
    group.position.y -= .22 * free ** 1.42
    group.position.z += .23 * free
    group.rotation.set(-.23 * free, .097 * free, free * (.067 + .026 * breath + .01 * sin(phase)))
    const raised = ease(.05, .61, t), tight = ease(.79, 1, t)
    band.morphTargetInfluences![0] = 1 - raised
    band.morphTargetInfluences![1] = raised * (1 - tight)
    bow.visible = t > .977
    bow.scale.setScalar(max(.001, ease(.977, 1, t)))
  }
}
