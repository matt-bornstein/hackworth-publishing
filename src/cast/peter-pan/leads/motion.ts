import { Bone, MeshPhysicalMaterial, SkinnedMesh, type Mesh, type Object3D, type Vector3 } from 'three'
import { form } from '../../amontillado/forms'
import { finish, stitch } from '../../amontillado/loom'
import { bell, clamp, ease, folds, mm, v, type Piece } from '../../fitting/pattern'
import type { Actor } from '../../index'
import type { PortraitFit } from '../../portrait'
import { response } from './light'
import type { LeadState } from './studies'

const { abs, sin, cos, min, max } = Math
type Support = 'coat' | 'leg' | 'shoe'
type Stock = Parameters<typeof finish>[1]

/** Mark the layers that need identical pose corrections. The work and
 * the lining share a support even when they have different finishes. */
export function layer(f: PortraitFit, name: string, piece: Piece, stock: Stock,
  support?: Support, uptake = .52, refine = true) {
  const m = stitch(f, name, piece, finish(f, stock, uptake)) as PortraitFit['face']
  if (support) m.userData.support = support
  if (refine && piece.count < 23800) {
    m.userData.refineAs = piece.count > 13300 || support === 'coat' ? 'Fabric' : 'Trim'
  }
  return m
}

function target(mesh: Mesh, name: string, displace: (p: Vector3, i: number) => void) {
  const { position } = mesh.geometry.attributes, out = new Float32Array(position.array), p = v()
  for (let i = 0; i < position.count; i++) {
    displace(p.fromBufferAttribute(position, i), i)
    p.toArray(out, 3 * i)
  }
  form(mesh, name, out)
}

// Build corrections in bind space, including normal deltas. At performance
// time drive them by *measured flexion*, independent of the named pose.
function sleeve(m: Mesh, f: PortraitFit, side: string) {
  const { p, ids } = f, elbow = p['elbow' + side]
  const axis = p['hand' + side].clone().sub(p['arm' + side]).normalize()
  const outside = elbow.clone().lerp(p['arm' + side], .5).sub(elbow).normalize()
    .add(p['hand' + side].clone().sub(elbow).normalize()).normalize().negate()
  const { skinIndex } = m.geometry.attributes
  const proximal = ids['arm' + side], distal = ids['elbow' + side], twist = ids['twist' + side]
  const n = v()
  target(m, 'elbow' + side, (q, i) => {
    const joint = skinIndex.getX(i)
    if (joint !== proximal && joint !== distal && joint !== twist) return
    n.subVectors(q, elbow)
    const d = n.dot(axis)
    n.addScaledVector(axis, -d).normalize()
    const crook = -n.dot(outside)
    const pinch = bell(d, .008, .081) * (.61 + .33 * crook)
    const ridge = 4.36 * cos(186 * d + 2.76 * crook + 9 * q.z) - 2.89 * sin(91 * d - crook)
    q.addScaledVector(n, mm * (ridge * pinch + 6.1 * bell(d, 0, .066) * max(0, -crook)))
    q.addScaledVector(axis, -.043 * d * pinch)
  })
}

function knee(m: Mesh, f: PortraitFit, side: string) {
  const cal = f.p['calf' + side], { skinIndex } = m.geometry.attributes
  const below = f.ids['calf' + side], above = f.ids['thigh' + side]
  const n = v()
  target(m, 'knee' + side, (q, i) => {
    if (skinIndex.getX(i) !== below && skinIndex.getX(i) !== above) return
    const d = q.y - cal.y
    n.subVectors(q, cal).setY(0).normalize()
    const fold = (2.83 * cos(144 * d + 4.67 * n.x) + 1.49 * sin(194 * d - 5.2 * n.z)) * bell(d, 0, .096)
    q.addScaledVector(n, mm * ((1 - .51 * n.z) * fold + 8.7 * bell(d, 0, .059) * max(0, n.z)))
  })
}

function shoe(m: Mesh, f: PortraitFit, side: string) {
  const ankle = f.p['foot' + side], { skinIndex } = m.geometry.attributes
  target(m, 'toe' + side, (q, i) => {
    if (skinIndex.getX(i) !== f.ids['foot' + side]) return
    const x = q.x - ankle.x, z = q.z - ankle.z
    // Keep the welt, heel and moving contact line planted. Only the vamp
    // creases as the foot pitches over the ball.
    const arc = z - .15 * x - 2.8 * x * x
    const load = ease(.026, .056, q.y) * bell(arc, .137, .031)
    q.y += load * (.0037 * cos(273 * arc) - .003)
    q.z -= .0043 * load * sin(132 * arc + .86)
    q.x += x * .061 * load
  })
}

function billow(m: Mesh, f: PortraitFit) {
  const seat = f.p.hips.y
  target(m, 'updraft', q => {
    const drop = ease(seat + .14, seat - .59, q.y)
    const bias = sin(18 * q.x + 21 * q.z + q.y * 6)
    q.y += drop * (.036 + .017 * bias)
    q.z -= drop * (.092 + .014 * bias)
    q.x += drop * (.048 * q.x + .009 * bias)
  })
}

export function articulate(f: PortraitFit) {
  f.fabric.userData.support = 'coat'
  f.trim.userData.support = 'leg'
  f.jewels.userData.support = 'shoe'
  f.face.parent!.traverse(m => {
    if (!(m instanceof SkinnedMesh)) return
    const support: Support = m.userData.support
    if (!support) return
    if (support === 'coat') {
      if (m !== f.fabric) {
        folds(m.geometry, f.p.hips.y, f.p.calfL.y)
        m.updateMorphTargets()
      }
      for (const side of ['L', 'R']) sleeve(m, f, side)
      billow(m, f)
    } else {
      for (const side of ['L', 'R']) (support === 'leg' ? knee : shoe)(m, f, side)
    }
  })
}

function joint(bones: Record<string, Bone>, start: string, middle: string, end: string) {
  const a = bones[start], b = bones[middle], c = bones[end]
  const p = v(), q = v(), r = v()
  return () => {
    a.getWorldPosition(p); b.getWorldPosition(q); c.getWorldPosition(r)
    return ease(.92, -.67, p.sub(q).normalize().negate().dot(r.sub(q).normalize()))
  }
}

function toe(foot: Bone) {
  const dir = v()
  return () => {
    dir.set(0, 0, 1)
    for (let b: Object3D | null = foot; b instanceof Bone; b = b.parent) {
      dir.applyQuaternion(b.quaternion)
    }
    return ease(.04, .67, -dir.y)
  }
}

type Sample = (state: LeadState) => void
const live = new WeakMap<Actor, Sample>()

function fittings(actor: Actor): Sample {
  const { root } = actor
  const part = (name: string) => root.getObjectByName(name) as PortraitFit['face']
  const face = part('Face'), coat = part('Fabric'), leg = part('Trim'), shoe = part('Jewels')
  const skin = face.material
  const bones = Object.fromEntries(face.skeleton.bones.map(b => [b.name, b]))
  const curves = [response(actor, skin)]
  const supports = { coat, leg, shoe }
  for (const side of ['L', 'R']) {
    const elbow = joint(bones, 'arm' + side, 'elbow' + side, 'hand' + side)
    const knee = joint(bones, 'thigh' + side, 'calf' + side, 'foot' + side)
    const flex = toe(bones['foot' + side])
    curves.push(() => {
      coat.morphTargetInfluences![coat.morphTargetDictionary!['elbow' + side]] = elbow()
      leg.morphTargetInfluences![leg.morphTargetDictionary!['knee' + side]] = knee()
      shoe.morphTargetInfluences![shoe.morphTargetDictionary!['toe' + side]] = flex()
    })
  }
  curves.push(({ flight, wind, damp, phase }) => {
    const gust = .5 + .5 * sin(phase * 4.7 + 1.21)
    coat.morphTargetInfluences![coat.morphTargetDictionary!.updraft] =
      clamp(.83 * flight + .24 * abs(wind) * gust) * (1 - .67 * clamp(damp))
  })
  let offset = 0
  root.traverse(o => {
    if (!(o instanceof SkinnedMesh)) return
    const support: Support = o.userData.support
    if (support) o.morphTargetInfluences = supports[support].morphTargetInfluences
    if (o.userData.followsFace) o.morphTargetInfluences = face.morphTargetInfluences
    if (o.userData.tresses) {
      const weights = o.morphTargetInfluences!, lag = offset++ * .732
      curves.push(({ phase, wind, flight, swing, damp }) => {
        const free = 1 - .71 * clamp(damp)
        weights[0] = max(-1, min(1, wind * (.78 + .21 * sin(phase * 4.1 + lag)) + swing * .31)) * free
        weights[1] = clamp(flight * (.86 + .12 * cos(phase * 3.7 + lag))) * free - .13 * clamp(damp)
      })
    }
    if (!(o.material instanceof MeshPhysicalMaterial)) return
    const uptake = o.material.userData.uptake
    if (!uptake) return
    const m = o.material = o.material.clone(), dry = m.color.clone(), nap = m.roughness
    skin.addEventListener('dispose', () => m.dispose())
    curves.push(({ damp }) => {
      const film = clamp(damp) * uptake
      m.color.copy(dry).multiplyScalar(1 - .47 * film)
      m.roughness = nap * (1 - .61 * film)
    })
  })
  return state => { for (const sample of curves) sample(state) }
}

/** Called after the shared actor driver has resolved hands, gaze, voice
 * and facial expressions. Never integrate a previous frame. */
export function animateLead(actor: Actor, state: LeadState): void {
  let sample = live.get(actor)
  if (!sample) live.set(actor, sample = fittings(actor))
  sample(state)
}
