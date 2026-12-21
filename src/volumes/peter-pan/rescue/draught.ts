import type { Group, Quaternion, Vector3 } from 'three'
import { clamp, ease, hold, mix, peak, point, vec, type Performer } from '../direction'
import { beforeWarning, byShelf, muddy } from './door'
import { ledge } from './drops'
import { angle, clasp, guide, half, path, pin, type Room } from './room'

const { sin, cos, PI } = Math
const loop = vec(.074,.011,0)
const rim = vec(0,.045,-.043)
const ready = angle(half)
const firstSip = .412, lastSip = 1.536
const boyAt = vec(3.273,0,-.821)
const fairyAt = vec(3.474,.921,-.757)
export const sipYaw = 1.919

// Fraction of the *dose* below the lowest point of the bore, measured
// on the shared china at 0.05 rad intervals. This is quite different
// from making the dose proportional to angle. Keep the rolled lip in
// contact and rotate round it, not the centre of the bowl.
const levels = [1,.965576,.918732,.870087,.81942,.766602,.711357,.653488,.593147,
  .530426,.466667,.404297,.344719,.288864,.237091,.189514,.14624,.107384,
  .073204,.044266,.021286,.00605,.000244,0]
function dose(tilt:number) {
  if(tilt<=firstSip) return 1
  const i=tilt<.45?(tilt-firstSip)/(.45-firstSip):(tilt-.4)*20
  if(i>=levels.length-2) return levels.at(-2)!*clamp((lastSip-tilt)/(lastSip-1.5))
  const j=Math.floor(i)
  return mix(levels[j],levels[j+1],i-j)
}

// The palm stays on the far side of the loop. The thumb opens before
// the hand leaves it; the vessel remains on the shelf until lifted.
export function china(boy:Performer,cup:Group,to:Vector3,q:Quaternion,t:number,
  fraction:number,held=true,close=1,effort=1) {
  const centre=loop.clone().applyQuaternion(q).add(to)
  const free=vec(.023,0,-.093).multiplyScalar(1-close).applyQuaternion(q)
  const grip=clasp(boy,'left',centre.clone().add(free),q,effort,.16+.887*close,true)
  cup.position.copy(to)
  if(held) cup.position.add(grip.sub(centre))
  cup.quaternion.copy(q)
  cup.userData.fill(fraction,t)
}

export function between(boy:Performer,tink:Performer,attention=1) {
  boy.place(boyAt.x,boyAt.z,half)
  tink.place(fairyAt.x,fairyAt.z,sipYaw,fairyAt.y,.213,-.14)
  tink.fly(.47,.12)
  muddy(tink)
  tink.mood.nod=-.24
  tink.mood.glow=.93
  boy.watch(vec(3.553,1.099,-.811),attention)
}

export function lip(boy:Performer,tilt=lastSip) {
  const q=angle(half,-tilt)
  const near=boy.at('lips').add(vec(.152,-.014,0))
  return {at:near.sub(rim.clone().applyQuaternion(q)), q}
}

export function drink(tink:Performer,cup:Group,weight:number) {
  if(!weight) return
  const chin=point(cup,0,.045,-.043)
  pin(tink,tink.at('lips'),chin,weight)
  for(const s of [-1,1]) {
    // Allow 3.52 mm for the curl at the tips. Turn the small hands
    // with the vessel so neither cuff enters it as it rolls upwards.
    const edge=point(cup,.017*s,.04852,-.04)
    const normal=vec(0,-1,0).applyQuaternion(cup.quaternion)
    const forward=vec(-.278*s,0,1).applyQuaternion(cup.quaternion)
    tink.hand(s>0?'left':'right',edge,weight,.76,.71,normal,forward)
  }
}

export function draught({d,boy,cup}:Room) {
  const tink=d.actor('tink',3.863,-.387)
  d.s.view(3.258,.773,3.796,-.721,1.095)
  d.guide(cup,'The medicine')
  guide(d,tink,'Tinker Bell',true)
  d.cue(34,'Go in by the handle; keep the base on the ledge.')
  const close=d.word(34,'closed','Close the fingers on the narrow blue stripe.')
  const lift=d.word(34,'fatal draught','Lift it just clear of the shelf.')
  const no=d.word(35,'No!','Flash across the vessel. Hold up both palms.')
  const heard=d.word(35,'heard Hook','Swerve towards the high opening.')
  const mutter=d.word(35,'mutter','Recall the mutter, cupping a hand to one ear.')
  const wood=d.word(35,'forest','Come back to the boy. Do not let him drink.')
  const why=d.word(36,'Why','He holds it out beyond her guard as if to show her.')
  const poisoned=d.word(37,'poisoned','She points down into the water.')
  const echo=d.word(38,'Poisoned','The boy draws the bowl close, incredulous.')
  const who=d.word(38,'Who','Sweep the empty room with the other hand.')
  const name=d.word(39,'Hook','Turn one bright finger into a crook.')
  const silly=d.word(40,'silly','A laugh in her face.')
  const how=d.word(40,'How could','Look pointedly from the full door to the daylight above the half one.')
  const here=d.word(40,'down here','He lays out the whole difficulty in one gesture.')
  const lost=d.word(41,'could not explain','She spreads her hands and loses a hand’s breadth of altitude.')
  const secret=d.word(41,'Slightly’s tree','Look to the wrong side; she knows nothing of that door.')
  const certain=d.word(41,'no room for doubt','Then shake the head hard enough to turn in the air.')
  const again=d.word(41,'cup was poisoned','Come down to the lip for a closer look.')
  const besides=d.word(42,'Besides','The last argument. Tap his own breastbone.')
  const believe=d.word(42,'believing','Square his shoulders in perfect good faith.')
  const never=d.word(42,'never','Point a reproving finger back at the empty bed.')
  const raise=d.word(43,'raised the cup','Take the china up without yet tipping it.')
  const words=d.word(43,'words now','Tink starts to speak and checks herself.')
  const deed=d.word(43,'deeds','Draw her back against the first beat of her wings.')
  const dart=d.word(43,'lightning movements','Turn on one wing and cut across the line of lift.')
  const cut=d.word(43,'got between','Brake in the narrow space in front of his mouth.')
  const lips=d.word(43,'his lips','Hers meet the blue rim first. Arrest his wrist.')
  const draught=d.word(43,'the draught','The meniscus reaches her; take the weight in both tiny hands.')
  const empty=d.word(43,'drained','Turn the vessel around the point where she holds it.')
  const dregs=d.word(43,'dregs','The very last lens of water vanishes.')

  d.block((p,t)=>{
    byShelf(boy)
    beforeWarning(tink)
    muddy(tink)
    if(p>=lips) {
      between(boy,tink)
      boy.mood.brow=.17+.51*ease(p,draught,dregs)
      boy.mood.jaw=.19*ease(p,empty,dregs)
      tink.mood.nod=.37-.61*ease(p,draught,dregs)
      tink.mood.lids=hold(p,lips,draught,empty,dregs)
      tink.mood.round=.81*hold(p,cut,lips,empty,dregs)
      return
    }
    const recoil=ease(p,lift,no)
    const s=ease(p,silly,here)
    const returnTo=ease(p,certain,besides)
    const x=mix(3.776,3.378,recoil)-.105*s
    const z=mix(-.652,-.724,recoil)-.097*s
    const lean=peak(p,why,poisoned,echo)
    boy.place(x,z,half-.356*recoil+.49*s-.134*returnTo)
    boy.stride(.406*recoil+.145*s,hold(p,lift,34.78,34.9,no)+.37*peak(p,silly,how,here))
    boy.mood.bend=.128*lean-.106*peak(p,besides,never,raise)
    boy.mood.twist=.21*peak(p,silly,how,here)-.214*peak(p,believe,never,raise)
    boy.mood.smile=.35-.29*peak(p,no,why,who)+.38*peak(p,name,silly,here)
    boy.mood.brow=-.58*peak(p,wood,why,echo)+.53*peak(p,poisoned,who,name)
    boy.mood.tilt=-.23*peak(p,no,why,poisoned)+.12*peak(p,name,silly,how)
    const watch=hold(p,close,no,who,how)+hold(p,here,lost,besides,raise)
    boy.watch(tink,watch)
    boy.watch(path(p,[close,ledge],[why,vec(3.773,1.19,-.691)],
      [how,vec(4.49,1.633,-2.33)],[here,vec(4.811,2.131,-.334)],
      [raise,vec(3.62,1.084,-.84)],[lips,vec(3.553,1.099,-.811)]),1-watch)
    const start=tink.pivot.position.clone()
    const to=path(p,[close,start],[lift,vec(3.906,1.128,-.371)],
      [no,vec(3.888,1.163,-.621)],[heard,vec(4.051,1.424,-.207)],
      [mutter,vec(4.102,1.363,-.311)],[wood,vec(3.73,.978,-.362)],
      [why,vec(3.762,1.043,-.298)],[poisoned,vec(3.807,1.04,-.493)],
      [echo,vec(3.761,1.011,-.439)],[name,vec(3.681,1.128,-.432)],
      [how,vec(3.837,1.162,-.639)],[here,vec(3.641,1.088,-.461)],
      [lost,vec(3.606,.917,-.379)],[secret,vec(3.797,1.008,-.345)],
      [certain,vec(3.61,1.134,-.508)],[again,vec(3.59,.891,-.654)],
      [besides,vec(3.604,1.091,-.557)],[words,vec(3.646,1.023,-.493)],
      [deed,vec(3.802,1.174,-.286)],[dart,vec(3.735,1.122,-.414)],
      [cut,vec(3.465,.941,-.743)],[lips,fairyAt])
    const stop=peak(p,lift,no,heard)
    const refusal=peak(p,secret,certain,again)
    const speed=peak(p,deed,dart,cut)
    const approach=ease(p,dart,lips)
    const yaw=Math.atan2(x-to.x,z-to.z)
    tink.place(to.x,to.z,mix(yaw,sipYaw-2*PI,approach),
      to.y,.22*stop+speed+.213*approach,
      .382*stop+.264*refusal*sin(9*t)-.937*speed-.14*approach)
    tink.fly(1-.53*approach,.27+.65*speed-.15*approach)
    tink.watch(boy,1-approach)
    tink.mood.nod=.37*approach
    tink.mood.jaw=.19*peak(p,raise,words,deed)
    tink.mood.brow=-.56*stop+.63*peak(p,here,lost,certain)
    tink.mood.shake=.54*refusal*cos(t*13)
    tink.mood.glow=1+.46*stop+.57*speed-.07*approach
  })

  d.contact((p,t)=>{
    const swallow=ease(p,empty,dregs)
    const tilt=firstSip*ease(p,cut,draught)+(lastSip-firstSip)*swallow
    const toLip=lip(boy,tilt)
    const carry=path(p,[close,ledge],[lift,ledge],[34.78,vec(4.095,1.207,-.68)],
      [no,boy.local(.146,1.35,.414)],[why,boy.local(.163,1.413,.472)],
      [echo,boy.local(.168,1.246,.293)],[who,boy.local(.176,1.13,.385)],
      [lost,boy.local(.188,1.263,.414)],[again,boy.local(.121,1.16,.364)],
      [raise,boy.local(.124,1.248,.369)],[words,boy.local(.087,1.368,.436)],
      [dart,boy.local(.038,1.459,.431)],[cut,toLip.at])
    const q=ready.clone().slerp(angle(boy.yaw),hold(p,lift,no,raise,dart)).slerp(toLip.q,ease(p,dart,cut))
    china(boy,cup,carry,q,t,dose(tilt),p>=lift,ease(p,34,close))
    drink(tink,cup,ease(p,dart,lips))

    const halt=peak(p,lift,no,heard)
    for(const side of ['left','right'] as const) {
      const s=side==='left'?1:-1
      tink.hand(side,tink.at('chest',s*.226,.143,.461),halt,.074,.04,vec(-1,0,0),vec(0,1,0))
      tink.hand(side,tink.at('chest',s*.587,-.046,.084),peak(p,here,lost,secret),.095,.05,vec(0,1,0))
    }
    tink.hand('right',tink.at('head',-.089,.083,.011),peak(p,heard,mutter,wood),.203)
    tink.hand('left',point(cup,0,.061,.008),peak(p,why,poisoned,echo),.78,.05)
    const crook=peak(p,who,name,silly)
    tink.hand('right',tink.at('chest',-.279,.293,.211),crook,.98,.55)
    for (const k of [2,3]) tink.part(`f2${k}R`).rotateY(.6*crook)
    boy.hand('right',boy.local(-.658,1.379,.23),peak(p,echo,who,name),.126,.068)
    boy.hand('right',vec(3.548,1.17,-.612),peak(p,how,here,lost),.79,.04)
    boy.hand('right',boy.at('chest',.052,.099,.128),peak(p,again,besides,believe),.48)
    boy.hand('right',boy.local(-.582,1.381,-.243),peak(p,believe,never,raise),.73,.06)
  })
}
