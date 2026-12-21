import { Vector3, type Bone } from 'three'
import type { Rig } from '../../cast/pose'
import { articulation, speaking } from './voice'
import { clamp, ease, mix, peak } from './time'

const { abs, atan2, cos, hypot, max, sin, tanh } = Math

export function resting(smile: number, late: boolean) {
  return {
    smile, grief:0, brow:0, lids:0, jaw:0, round:0,
    tilt:0, nod:0, shake:0, twist:0, bend:0, lean:0,
    flush:0, pupil: late ? 2.95 : 1.97, swing:0, damp:0, wind:0, tears:0, glow:1,
  }
}
export type Mood = ReturnType<typeof resting>
export type Glance = { target: Vector3; amount: number }

function aim(joint: Bone, looks: Glance[]) {
  let y = 0, x = 0, effort = 0
  for (const {target, amount} of looks) {
    if (!amount) continue
    const to = joint.parent!.worldToLocal(target.clone()).sub(joint.position)
    const yaw = atan2(to.x,to.z)
    // A gaze taken over the shoulder releases as the subject steps behind
    // the performer. It must never make the head snap through half a turn.
    const weight = amount*(1-ease(abs(yaw),1.84,2.97))
    x -= weight*atan2(to.y,hypot(to.z,to.x))
    y += weight*clamp(yaw,-1.32,1.32)
    effort += weight
  }
  const scale = max(1,effort)
  return { x:x/scale, y:y/scale, effort:clamp(effort) }
}

// The eye targets are the same pre-gaze socket centres for the whole
// company. No look, blink or breathing motion depends on wall-clock time.
export function express(rig: Rig, looks: Glance[], mood: Mood, who: string, chapter: number,
  p: number, t: number, seed: number, flight: number, pitch: number) {
  const { head,neck,eyeL,eyeR } = rig.bones
  const clock = t+seed
  const attention = aim(neck,looks)
  const { x,y,effort } = attention
  const active = speaking(chapter,p,who)
  const [open,rounded,spread] = articulation(chapter,p,who)
  // The eyes find a subject before the head finishes turning. A flier
  // looks ahead of their hands even when the body lies on the wind.
  const lookUp = flight * clamp(pitch,-.74,1.2)
  const downward = clamp(x*.78,-.82,.85)-lookUp*.69*(1-effort)
  const breathe = .009*sin(clock*1.62)+.005*cos(clock*2.77)
  const accent = active ? .024*open+.009*sin(clock*5.18) : 0
  for (const [joint,share] of [[neck,.42],[head,.58]] as const) {
    joint.rotation.set(
      joint.rotation.x*(1-effort)+(downward+breathe+mood.nod+accent)*share,
      joint.rotation.y*(1-effort)+(y*.72+mood.shake+.009*cos(clock*1.73))*share,
      joint.rotation.z*.62+(mood.tilt+.006*sin(clock*1.29))*share,'YXZ',
    )
  }
  const flick = .019*tanh(11*sin(1.44*clock+.48*sin(clock*2.23)))
  // Resolve each eye separately in the new head frame for convergence.
  for (const eye of [eyeL,eyeR]) {
    const gaze = aim(eye,looks)
    eye.rotation.set(
      clamp(eye.rotation.x*(1-effort)+gaze.x-.18*lookUp*(1-effort)+.008*sin(clock*3.16),-.45,.46),
      clamp(eye.rotation.y*(1-effort)+gaze.y+flick,-.49,.49),0,'YXZ',
    )
  }
  const cycle = 6.43+.32*sin(seed*2)
  const blink = (clock+.24*cos(clock*.93)) % cycle
  const close = max(peak(blink,.83,.893,1.034),peak(blink,4.39,4.473,4.604))
  const mesh = rig.face
  const shape = mesh.morphTargetDictionary!, f = mesh.morphTargetInfluences!
  f[shape.blink] = clamp(max(mood.lids, close, .18*max(0,downward)))
  // A bilabial stop wins over an open-mouthed reaction. Never mouth a
  // narrator's clause or another actor's part, even during a gesture.
  f[shape.speak] = clamp(active ? open : mood.jaw)
  f[shape.round] = clamp(active ? rounded : mood.round)
  f[shape.grief] = clamp(mood.grief)
  f[shape.smile] = clamp(mix(mood.smile, -.24, mood.grief)+spread+.008*sin(1.21*clock),-.8,1)
  f[shape.brow] = clamp(mood.brow+.056*open+.009*cos(clock*2.37),-1,1)
}
