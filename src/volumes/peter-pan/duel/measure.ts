import { clamp, ease, hold, mix, type Direction } from '../direction'
import type { Foot } from './rig'
import type { Bind } from './steel'

const { sin, cos, PI, min, max } = Math
type Plant = [arrival:number, x:number, z:number, lift?:number]

// Authored *landings*. No interpolation over a whole narration clause:
// leave the heel where it landed until the next step actually begins.
export function footwork(d: Direction, yaw: number, ...positions: Plant[]) {
  const steps = positions.map(([p,x,z,h=0])=>({at:d.phase(p),x,z,h}))
  return (t: number): Foot => {
    const i = max(0,steps.findLastIndex(k=>k.at<=t))
    const a = steps[i], b = steps[i+1] ?? a
    const stride = Math.hypot(b.x-a.x,b.z-a.z)
    const duration = min(.89*(b.at-a.at),.29+.47*stride)
    const u = ease(t,b.at-duration,b.at)
    const swing = sin(u*PI)*clamp(stride/.21)
    return {
      x:mix(a.x,b.x,u), z:mix(a.z,b.z,u), yaw,
      lift:mix(a.h,b.h,u)+.086*swing, pitch:.282*swing*cos(u*PI),
    }
  }
}

type Beat = {
  at:number; start:number; stop:number; out:number
  y:number; z:number; dy:number; dz:number
  roll:number; side:number; power:number
}

/** First passage of arms. The four little counters are struck to the
 * steel notes in audio/action. The Rio attacks all begin on the same
 * line, but Peter turns each one out in a different plane. */
export function exchanges(d: Direction) {
  const notes: Beat[] = []
  const strike = (p:number, height:number, outside:number, up:number, out:number,
    angle:number, power:number, duration:number) => {
    const at = d.phase(p)
    const before = notes.at(-1)
    let preparation = .37+.31*power
    if (before) {
      const interval = at-before.at
      preparation = min(preparation,.39*interval)
      before.out = min(before.out,at-preparation)
      before.stop = min(before.stop,before.at+.33*interval)
    }
    notes.push({
      at,start:at-preparation,stop:at+duration,out:at+duration+.372,
      y:height,z:outside,dy:up,dz:out,roll:angle,side:out<0 ? -1 : 1,power,
    })
  }

  d.cue(78,'Sink onto the bent knee. The point moves first, the elbow follows.')
  const mark = (s:string,what:string,n=1) => d.word(78,s,what,n)
  strike(mark('fell to','Cross above the guards; James feels for the weak of the smaller blade.'),
    .17,.11,.29,-.2,-.43,.5,.56)
  strike(mark('space','Peter slips beneath and takes the inside line in quarte.'),
    -.17,.13,-.05,.33,.52,.32,.34)
  strike(mark('advantage','The captain picks it up on the return; press down and out.'),
    .18,-.14,-.16,-.26,-.86,.69,.37)
  strike(mark('either blade','Bind in opposition at shoulder height, the points almost level.'),
    .14,.13,.26,.2,.19,.46,.69)
  strike(mark('superb','Peter rolls the hilt over, leaving a false opening below.'),
    .319,-.08,.09,-.29,-.48,.36,.4)
  const rapid = mark('parried','Catch the cut on the strong; keep the elbow down.')
  strike(rapid,.087,-.096,.19,-.14,-.57,.4,.082)
  const swift = (dt:number,what:string) => d.cue(rapid+dt/(d.phase(79)-d.phase(78)),what)
  strike(swift(.247,'Half circle underneath, a quick outward beat.'),-.11,-.069,-.16,.07,.73,.32,.102)
  strike(swift(.61,'Reverse the wrist; catch high on the thumb side.'),.184,.08,.24,.163,.29,.48,.123)
  strike(swift(1.16,'Answer the fourth stroke in seconde, the point thrown down.'),
    -.09,.13,-.27,.09,-.84,.67,.214)
  const gather = mark('ever','Leave the sword high while the rear heel comes up.')
  const feint = mark('feint','Show him the white of the wrist. James takes the bait.')
  strike(mark('a lunge','Touch off the rapier and slip the point past its guard.'),
    .142,.083,.01,-.29,.98,.47,.144)
  const first = mark('past','Straighten the back leg; still a span short of the doublet.')
  const miss = mark('defence','The blade passes clear on the outside. Recover the foot.')
  const short = mark('shorter','Try the high line again with a flying advance.')
  const reach = mark('reach','A second long extension meets only air.')
  const beat = mark('ill stead','The long blade comes down before Peter can recover his ground.')
  strike(beat,.027,-.163,-.19,-.231,-.73,.77,.288)
  const steel = mark('steel','Drive off the rear toe again; James withdraws the shoulder.')
  const home = mark('home','Break measure. The captain has his line again.')
  strike(mark('scarcely','Stop the recovery from above.'),.328,-.04,.13,.19,.29,.48,.52)
  strike(mark('brilliancy','A deceptively light yielding parry invites the riposte.'),
    -.092,.18,.148,.292,.81,.53,.713)
  strike(mark('nimble','Try to go round the child’s guard. The short blade gets there first.'),
    .15,.13,.23,-.14,-.46,.35,.207)
  const press = mark('forced him back','Shoulder behind the bell, left boot on the attack.')
  strike(press,.104,-.16,-.101,-.29,-.94,.99,.514)
  strike(mark('weight','Keep contact and bear it down past the boy’s knee.'),
    -.049,.18,-.31,.084,.92,.94,.474)
  strike(mark('onset','The second pressure drives Peter bodily to starboard.'),
    .207,.115,.301,.19,.41,.89,.323)
  const trap = mark('hoping','James lets the point trail, eyes over it, to set his old trap.')
  const prepare = mark('favourite thrust','Draw back the elbow, turn the left palm up. Watch the ribs.')
  const rio = mark('Barbecue','A low invitation brought all the way from the captain’s first master.')
  // These first stations put the extended rapier on the boy's line.
  // Do not start the attack pointing where the parry will send it.
  strike(mark('Rio','Extend suddenly in tierce. The first counter sends the point too high.'),
    .081,.009,.317,.079,-.43,.96,.285)
  const surprise = mark('astonishment','Hook’s eyes leave Peter to look at his own point.')
  const second = mark('turned aside','The same thrust: Peter shuts the line towards the stern.')
  strike(second,.076,.009,.116,.384,.84,1,.234)
  const third = mark('again and again','Reprise. Beat down to the open side of the boot.')
  strike(third,.076,.009,-.267,.233,-.93,.96,.16)
  const fourth = mark('and again','Catch the redoublement in the forte and whip it away to the bow.')
  strike(fourth,.076,.009,.238,-.27,-.48,1,.264)
  return { gather,feint,first,miss,short,reach,beat,steel,home,press,trap,prepare,rio,surprise,
    second,third,fourth, sample:(t:number) => {
      const note = notes.find(q=>t>=q.start && t<=q.out)
      if (!note) return
      const {at,start,stop,out,y,z,dy,dz,roll,side,power} = note
      const u = ease(t,at,stop)
      const force = hold(t,start,at,stop,out)
      const bind: Bind = { x:.602+.07*power+.06*u,y:mix(y,dy,u),z:mix(z,dz,u),side,force }
      return { bind, drive:power*force, roll:(roll+side*.39*u)*force, deflect:u*force }
    },
  }
}
