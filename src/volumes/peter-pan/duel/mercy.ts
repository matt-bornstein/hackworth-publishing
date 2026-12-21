import { east, eyes } from '../cabin/company'
import { ease, hold, mix, peak, ramp, vec, type Direction, type Performer } from '../direction'
import { front, rear, sole, spare } from './bout'
import type { Fight } from './company'
import { footwork } from './measure'
import { edge, grasp, plant } from './rig'
import { between, oppose, pinned, position, touch, wield } from './steel'

const { PI, sin, cos, floor, max } = Math

// A fighting turn. The advancing boot describes a sector, then the
// trailing heel catches up. At no point do the two soles slide together.
function pivot(a: Performer, yaw: number) {
  const n = (yaw-east)/(PI/4), index = floor(n)
  const foot = (left: boolean) => {
    const step = ease(n-index,left ? 0 : .51,left ? .49 : 1)
    const angle = PI*(index+step)/4
    const z = left ? -.117 : .117, x = left ? .359 : -.359
    return { x:a.x+x*cos(angle)+z*sin(angle),z:a.z-x*sin(angle)+z*cos(angle),
      yaw:angle+(left ? front : rear),pitch:.096*sin(2*PI*step),lift:.073*sin(PI*step) }
  }
  plant(a,foot(true),foot(false))
}

// Unwrapped angle preserves the direction of travel through the last
// quadrant. Each swerve has a different height, radius, bank and riposte.
type Flight = [p:number, yaw:number, r:number, height:number, bank:number, cut:number, tip:number]
function circuit(d: Direction, ...keys: Flight[]) {
  return (p: number) => {
    const i = max(0,keys.findLastIndex(([at])=>at<=p))
    const a = keys[i], b = keys[i+1] ?? a
    const u = ramp(d.phase(p),d.phase(a[0]),d.phase(b[0]))
    const at = (j:number) => mix(a[j],b[j],j===1 ? mix(u,ease(u,0,1),.48) : ease(u,0,1))
    return {yaw:at(1),r:at(2),height:at(3),bank:at(4),cut:at(5),tip:at(6)}
  }
}

export function lastGuard(h: Performer,b: Performer) {
  return {
    left:{grip:vec(h.x+.437,1.144,h.z-.242),q:edge(vec(.81,.12,-.54),'left',-.3)},
    right:{grip:vec(b.x-.312,b.y+.88,b.z-.177),q:edge(vec(-.84,.62,.24),'right',.17)},
  }
}

export function mercy({d,peter:b,hook:h,rapier,sword,child}: Fight) {
  d.s.view(.61,-2.74,.31,0,1.02)
  d.follow(h,b)
  d.cue(79,'Eight voices behind him. Peter keeps the flat of the long blade beneath his sole.')
  const cry = d.word(79,'all the boys','The ring breaks inwards, checked by Peter’s outstretched left arm.')
  const grand = d.word(79,'magnificent','Sweep up the short sword, lift the right foot clear of the steel.')
  const offer = d.word(79,'invited','Open the palm, quite ceremoniously, towards the fallen hilt.')
  const pick = d.word(79,'pick up','James goes to one knee. Follow the hilt with his eyes.')
  const grip = d.word(79,'Hook did so','The left fingers close inside the bow. Keep the blade on the deck until now.')
  const rise = d.word(79,'instantly','Lift the shell guard first and come away with the blade trailing.')
  const tragic = d.word(79,'tragic','He cannot raise the point above the boy’s knee.')
  const form = d.word(79,'good form','The sword goes slack, the look hardens into suspicion.')
  const fiend = d.word(80,'fiend','Study the head for traces of horns; Peter turns his to one side.')
  const doubt = d.word(80,'darker suspicions','An involuntary retreat; hide the iron behind the mantle.')
  const pan = d.word(81,'Pan','Incline from the waist in spite of himself.')
  const who = d.word(81,'what art thou','Turn the left palm up, as though he could weigh the answer.')
  const joy = d.word(82,'joy','Peter shrugs. Both heels, and then both toes, leave the deck.')
  const venture = d.word(82,'venture','Skim a hand’s breadth above it as if inventing the answer.')
  const bird = d.word(82,'little bird','Gather knees and fold one elbow like a wing.')
  const egg = d.word(82,'broken out','Break upwards. The free arm and the blade spread in opposite directions.')
  const proof = d.word(83,'proof','The bright thing he had taken for his enemy has no notion of his victory.')
  const know = d.word(83,'not know','James tests the balance of his sword and cannot hold the boy’s gaze.')
  const pinnacle = d.word(83,'pinnacle','The hilt comes back towards him as if to make a salute in spite of himself.')
  const again = d.word(84,'To’t again','Break off the salute. Hunch the whole body behind a new attack.')
  const despair = d.word(84,'despairingly','The fine play of the wrist is gone. Take the strain at the shoulder.')
  const flail = d.word(85,'human flail','One shoulder pulls the other round. Break the first cut on empty air.')
  const arc = d.word(85,'every sweep','Reverse right across the deck, arm and sword almost one straight line.')
  const blade = d.word(85,'terrible sword','Peter rises over the point; come down behind the cloak.')
  const split = d.word(85,'in twain','A shoulder-high return. Peter slips past the end of it.')
  const next = d.word(85,'obstructed','Sweep the near side clear. The twins fall back.')
  const flutter = d.word(85,'fluttered','Bank behind the long curls as Hook wheels again.')
  const wind = d.word(85,'wind','Turn with the flat of the sword, blow Peter towards the outside of the circle.')
  const danger = d.word(85,'danger zone','The blade passes below him. Let it go by.')
  const one = d.word(85,'again','Slip in from the high side; brush the doublet; recoil immediately.')
  const two = d.word(85,'again','A second touch below the iron and lift back into the air.',2)
  const dart = d.word(85,'darted in','Beat the long sword aside, come between the two arms.')
  const last = d.word(85,'pricked','One last quick touch, already away as James draws his guard across.')

  const pickup = d.phase(grip)
  const foot = footwork(d,-front,[79,.84,-.215,sole],[offer,1.21,-.098],[80.4,1.074,-.113])
  const heel = footwork(d,-rear,[79,1.35,.165],[pick,1.66,.154],[81,1.534,.107])
  const retreat = footwork(d,rear,[79,-.656,.218],[80.73,-.965,.16],[83.87,-.639,.173])
  const leader = footwork(d,front,[79,.094,-.106],[81.27,-.248,-.133],[pinnacle,.079,-.061])
  const turn = circuit(d,
    [84,east,1.59,.29,0,0,.12],[despair,east,1.68,.56,-.11,-1.24,.49],
    [85.024,1.81,1.79,1.14,.38,-1.18,-.39],[flail,2.12,1.96,.27,.23,1.228,.41],
    [arc,2.21,1.92,.46,-.11,1.43,.12],[85.184,2.47,1.77,1.72,-.35,-1.31,-.13],
    [blade,2.92,1.58,1.81,-.48,-1.42,-.17],[85.258,3.29,1.37,1.89,-.37,.96,.28],
    [85.32,3.67,1.88,.76,.22,1.42,.37],[split,3.92,1.97,.43,.35,-1.19,.55],
    [85.404,4.43,1.78,1.64,.06,-1.32,-.25],[next,4.74,1.72,1.89,-.51,1.24,-.18],
    [85.512,5.06,1.73,1.95,-.39,1.33,.25],[flutter,5.36,1.61,2.01,-.08,-.38,-.33],
    [85.589,5.93,1.42,1.88,.29,-1.38,-.14],[wind,6.42,1.85,1.11,.54,.25,.18],
    [85.723,6.81,1.92,.24,.48,1.33,.37],[danger,7.12,1.85,1.52,.23,-1.34,-.44],
    [85.821,7.22,1.63,.89,.12,-1.37,-.14],[one,7.37,1.154,.34,-.09,-1.25,-.09],
    [85.867,7.611,1.42,.54,-.14,-1.01,-.06],[two,7.674,1.15,.193,.21,-1.23,-.11],
    [dart,7.817,1.45,.29,.02,-.16,.11],[85.95,7.83,1.267,.32,-.07,-.38,.28],
    [last,7.84,1.134,.24,-.075,-.51,.11],[86,5*east,1.59,.29,0,0,.12])

  const touchAt = (t:number) => max(...[one,two,last].map((p,i)=>{
    const u = t-d.phase(p)
    return i<2 ? hold(u,-.212,0,.065,.253) : hold(u,-.137,0,.031,.133)
  }))
  d.block((p,t)=>{
    const stoop = hold(t,d.phase(pick)-.76,pickup-.24,pickup+.092,d.phase(rise)+.29)
    const sorrow = hold(p,rise,tragic,form,doubt)
    const question = hold(p,doubt,pan,who,joy)
    const show = hold(p,cry,grand,offer,pick)
    const wing = hold(p,joy,venture,proof,know)
    const open = peak(p,bird,egg,proof)
    const fight = d.u(p,pinnacle,again), a = turn(p), hit = touchAt(t)
    const left = leader(t), right = retreat(t)
    const air = ease(p,81.81,joy)
    const taken = mix(.291,.481,open)
    const x = (left.x+right.x)/2
    const z = (left.z+right.z)/2
    h.place(x,z-.085*stoop,a.yaw-.359+.553*stoop+.396*a.cut)
    h.pose('brace',.61-.31*question+.347*fight)
    h.pose('kneel',stoop)
    // Get the left shoulder down before turning the palm over the wire.
    // Otherwise the arm runs out of reach and picks the hilt up in mid-air.
    h.mood.bend = .166+1.052*stoop+.174*question+.189*fight+.148*hit
    h.mood.twist = .13-.16*question+.37*a.cut
    h.mood.lean = -.08+.09*stoop-.19*fight*a.cut+.17*hit
    h.mood.grief = .65-.47*stoop+.32*sorrow-.47*question-.28*fight
    h.mood.brow = .48-.27*stoop-.69*sorrow+.371*question-.98*fight+.46*hit
    h.mood.lids = .35*sorrow+.57*hit
    h.mood.nod = .21*sorrow-.054*question+.112*peak(p,proof,know,pinnacle)
    h.mood.shake = .081*peak(p,form,fiend,doubt)
    h.mood.jaw = .26*fight+.13*stoop
    h.mood.swing = .57*a.cut*fight
    const f = foot(t), r = heel(t)
    const depart = ease(p,81.87,82.38)
    b.place(mix((f.x+r.x)/2,x+a.r*sin(a.yaw),depart),
      mix((f.z+r.z)/2,z+a.r*cos(a.yaw),depart),a.yaw-PI+.443-.287*hit,
      air*mix(taken+.27*open,a.height,fight),.117*wing+.21*hit,a.bank)
    b.pose('brace',.39*(1-air))
    b.pose('jump',.63*peak(p,venture,bird,egg))
    b.fly(air,.31+.47*fight)
    b.mood.smile = .11+.53*show+.61*wing-.34*fight
    b.mood.bend = .071*show-.13*open+.14*hit
    b.mood.brow = -.29*peak(p,79,cry,grand)+.72*peak(p,who,joy,venture)-.69*hit
    b.mood.tilt = .22*peak(p,form,fiend,pan)-.24*wing
    b.mood.wind = .65*fight
    eyes(d,h,t,b,[grand,pinned.grip],[rise,b],[know,vec(h.x+.23,1.1,h.z-.29)],[pinnacle,b])
    eyes(d,b,t,h,[cry,child.twin2],[offer,pinned.grip],[grip,h])
  })
  d.contact((p,t)=>{
    const u = t-pickup
    const knee = hold(u,-1.37,-.26,.09,1.083)
    const a = turn(p), flail = d.u(p,again,despair), flying = ease(p,81.81,joy)
    if (p<84) plant(h,leader(t),retreat(t),1-knee)
    else pivot(h,a.yaw)
    plant(b,heel(t),foot(t),1-flying)
    const up = peak(p,cry,grand,offer)
    const offerHand = hold(p,79,cry,offer,rise)
    const palm = b.local(.662,1.49,.265).lerp(b.local(.33,1.72,.19),up)
      .lerp(b.local(.057,1.09,.54),ease(p,grand,offer))
    b.hand('left',palm,offerHand,.11,.013,vec(0,1,0))
    const hiding = hold(p,fiend,doubt,who,joy)
    h.hand('right',h.local(-.48-.11*knee,.91+.38*knee+.217*flail,.214-.46*hiding-.264*flail),
      1,.14,.12,vec(.013,-.98,-.18))
    const start = lastGuard(h,b)
    const renew = ease(p,83.6,again)
    const high = peak(p,cry,grand,offer)+hold(p,offer,pick,81.88,joy)*.38
    const lift = peak(p,venture,egg,proof)
    const salute = peak(p,know,pinnacle,again)
    const returned = {
      grip:vec(h.x+.315+.072*salute,1.02+.38*salute,h.z-.297),
      q:edge(vec(.44-.4*salute,-.82+1.89*salute+.43*peak(p,pan,who,joy),-.23),'left',.38),
    }
    const quiet = between(spare(b),{
      grip:b.local(-.393,1.421,.291),q:edge(vec(.033,1,-.12),'right',.25),
    },high)
    const folded = between(quiet,{
      grip:b.local(-.595,1.41,.12),q:edge(vec(.12,.72,-.813),'right',-.31),
    },lift)
    if (u<0) {
      position(rapier,pinned)
      h.hand('left',h.at('chest',-.066,-.071,.14),1,.56)
      const take = ease(u,-1.19,-.197)
      const grip = pinned.grip.clone().add(vec(0,.31*(1-take),.056*(1-take)))
      grasp(h,'left',grip,pinned.q,ease(u,-.137,0),take)
      wield(b,'right',sword,folded)
      return
    }
    const retrieve = between(pinned,returned,ease(u,0,1.172))
    retrieve.grip.y += .274*peak(u,0,.491,1.13)
    const hAngle = a.yaw+a.cut, bAngle = a.yaw-PI
    const swing = {
      grip:vec(h.x+.626*sin(a.yaw+.612*a.cut),1.326+.376*a.tip,h.z+.626*cos(a.yaw+.612*a.cut)),
      q:edge(vec(sin(hAngle),a.tip,cos(hAngle)),'left',-.62*a.cut,vec(-cos(hAngle),0,sin(hAngle))),
    }
    const boy = {
      grip:b.local(-.262,1.279,.422),
      q:edge(vec(sin(bAngle+.537),.86,cos(bAngle+.537)),'right',-.22,vec(cos(bAngle),0,-sin(bAngle))),
    }
    const weight = flail*(1-ease(p,85.881,dart))
    const left = between(between(retrieve,start.left,renew),swing,weight)
    const right = between(between(folded,start.right,renew),boy,weight)
    const time = t-d.phase(dart)
    const note = [0,.247,.61,1.16].findIndex(at=>Math.abs(time-at)<.107)
    if (note>=0) {
      const side = note%2===0 ? 1 : -1
      const dt = time-[0,.247,.61,1.16][note]
      oppose(h,rapier,left,b,sword,right,{x:.566,y:side*.13,z:.16+.118*ease(dt,0,.054),
        side,force:hold(dt,-.107,0,.045,.107)},.38*side,-.67*side)
    } else {
      wield(h,'left',rapier,left)
      const hit = touchAt(t)
      if (hit) touch(b,sword,right,h,h.at('chest',.018,.012,.006),hit,.24)
      else wield(b,'right',sword,right)
    }
  })
}
