import { Vector3 } from 'three'
import type { Rig } from '../../cast/pose'
import type { Role } from '../../cast/peter-pan'
import { clamp, mix } from './time'

// Pitch and bank are supplied by the path through the world. Articulate
// limbs in the traveller's frame so e.g. a child rolling on their back
// doesn't have to switch to a second collection of world-space poses.
export function sail(rig: Rig, role: Role, t: number, speed: number, kick: number, bank: number) {
  const { bones } = rig
  const peter = role === 'peter' || role === 'peterCaptain' || role === 'peterCloak'
  const brother = role.startsWith('john'), youngest = role.startsWith('michael')
  const angle = t * (youngest ? 5.3 : brother ? 4.7 : peter ? 2.22 : 3.18)
  const scull = Math.sin(angle*.53)
  // Peter sails by tilting his shoulders and letting a heel fall. The
  // others are still trying to run on the air, especially at takeoff.
  const effort = clamp(kick) * (peter ? .48 : youngest ? 1.15 : 1)
  const turn = clamp(bank, -1, 1)
  bones.waist.rotateZ(speed*(.12*turn+.036*scull))
  bones.chest.rotateY(speed*(.056*Math.cos(angle*.45)+.15*turn))
  bones.neck.rotateX(-.16*speed)
  for (const side of ['L','R'] as const) {
    const s = side === 'L' ? 1 : -1
    const cycle = angle + (s < 0 ? Math.PI : 0)
    const stroke = Math.sin(cycle)
    const kickUp = Math.max(0,Math.sin(cycle-.77))
    const lead = peter ? .34*s : brother ? .18*s : -.11*s
    const thigh = bones[`thigh${side}`], shin = bones[`calf${side}`], foot = bones[`foot${side}`]
    thigh.rotateX(speed*(.042+lead+effort*(.54*stroke-.34)))
    thigh.rotateZ(speed*s*(.065+effort*.162*(1+stroke)))
    shin.rotateX(speed*(.23+.085*s+effort*.94*kickUp))
    foot.rotateX(speed*(.55+.12*Math.cos(cycle-.58)-effort*.18))
    foot.rotateY(speed*(.08*s+.135*turn))

    // Trace a shallow ellipse downwind. The leading hand extends beyond
    // the head; its partner trails or feathers into the turn. Keep residual
    // elbow flexion even on a full extension.
    const hand = s > 0 ? 'left' : 'right'
    const arm = rig.arms[hand]
    const sideStroke = .5 + .5*Math.cos(cycle+.21)
    const leadHand = peter ? s < 0 ? .96 : .21 : youngest ? .42 : brother ? .61 : .75
    const sweep = mix(leadHand,sideStroke,.41*effort)
    const reach = new Vector3(
      s*(.85-.59*sweep+.14*scull),
      -.43+1.38*sweep-s*turn*.26,
      .28+.17*effort*stroke+.12*Math.sin(.67*cycle),
    ).normalize().multiplyScalar(arm.length*(.97-.19*effort*kickUp))
    const shoulder = arm.upper.bone.getWorldPosition(new Vector3())
    const target = rig.face.localToWorld(rig.face.worldToLocal(shoulder).add(reach))
    rig.reach(hand,target,speed,.13+.11*effort,.06)
  }
}

// In repose, ease away the standing turnout and the tension of a held
// gesture. Leave the head slightly to one side on the pillow. The director
// can still catch a wrist or peel a hand from the covers after this pass.
export function repose(rig: Rig, t: number, amount: number) {
  const b = rig.bones
  b.chest.rotateX(amount*.026*Math.sin(1.39*t))
  b.head.rotateY(amount*.13)
  for (const side of ['L','R'] as const) {
    const s = side === 'L' ? 1 : -1
    b[`foot${side}`].rotateX(amount*(.33+.12*s))
    b[`foot${side}`].rotateY(amount*.11*s)
    b[`arm${side}`].rotateZ(amount*.13*s)
    b[`elbow${side}`].rotateX(-amount*(s > 0 ? .19 : .48))
    b[`hand${side}`].rotateZ(amount*.06*s)
  }
}
