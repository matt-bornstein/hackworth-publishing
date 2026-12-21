import { Quaternion } from 'three'
import { ease, hold, mix, peak, turn, vec, type Direction, type Performer } from '../direction'
import { lashing } from './bonds'
import { boys, east, glance, hands, pi, plankEnd, west, type Boys, type Hand, type Mark, type Watch } from './company'
import { mast, sentries, trapped, waiting } from './mast'

const { sin, cos, atan2 } = Math
export const rail:Mark=[-5.04,1]
export const passage:Record<Hand,Mark>={
  smee:[-.829,-1.76], bill:[.731,2.241], cecco:[.523,3.215], starkey:[-1.65,2.042],
  noodler:[-2.94,.118], giant:[-2.27,-.438], mullins:[-3.861,-.101],
  cookson:[-1.679,-1.428], sailor:[-2.477,2.773], sailor2:[-1.211,3.26],
}
export const toward=(a:Performer,x:number,z:number)=>atan2(a.x-x,a.z-z)

export function bound(d:Direction,wendy:Performer) {
  const rope=lashing(d.s)
  d.block(()=>{
    wendy.place(...mast,0)
    rope.fit(1)
  })
  d.contact(()=>{
    wendy.hand('right',wendy.local(-.244,.827,.112),1,.218)
    wendy.hand('left',wendy.local(.222,.827,.141),1,.281)
  })
}

/** Mirror the trailing knee of the ordinary one-knee kneel. Only the
 * thighs advance on the crawl; Hook's claw is quite useless to him. */
export function knees(hook:Performer,weight:number,swing=0) {
  const mirror=new Quaternion()
  for(const joint of ['thigh','calf','foot']) {
    const q=hook.part(joint+'R').quaternion
    hook.part(joint+'L').quaternion.slerp(mirror.set(q.x,-q.y,-q.z,q.w),weight)
  }
  hook.part('thighR').rotateX(.248*swing)
  hook.part('thighL').rotateX(-.248*swing)
  hook.part('calfR').rotateX(-.145*swing)
  hook.part('calfL').rotateX(.145*swing)
}

// A steep first diagonal clears the giant to port. The last half turn
// puts Hook's back against the timbers, nowhere left to go.
function course(u:number):Mark {
  return [mix(-.073,-5.04,u),mix(-.783,1,ease(u,0,.462))]
}

export function tick(d:Direction,{hook,crew}:Watch,lads:Boys,wendy:Performer) {
  bound(d,wendy)
  d.s.view(2.375,3.547,.105,.267,1.168)
  d.guide(hook)
  d.guide(hook,'Hook on his knees',true,.975)
  d.cue(69,'A smile without parting the teeth. The boys are quite incapable of looking up.')
  const step=d.word(69,'a step toward Wendy','Step into the open. Look at the hood, then at the line of children.')
  const turnFace=d.word(69,'turn her face','Try the turn in the air with the left fingers; come no closer.')
  const fail=d.word(69,'never reached her','Stop just short of a second step.')
  const hear=d.word(69,'something else','The fingers remain in the air after the smile is gone.')
  d.cue(70,'Hold the empty space. The first click reaches him.')
  const sound=d.word(70,'tick-tick','A pair of minute starts, tongue against teeth. Only Hook looks to starboard.')
  const listen=d.cue(71,'One shiver crosses the deck from the gunwale. The others have heard him too.')
  const whip=d.word(71,'every head','Heads and shoulders fly round, the children first.')
  const notThere=d.word(71,'not to the water','Even the men on the starboard side look inboard.')
  const centre=d.word(71,'toward Hook','One focus, one man. No one makes for the rail.')
  const still=d.word(71,'spectators','Not so much as a finger lifted to help.')
  const change=d.cue(72,'The colour goes out of his face before his height changes.')
  const clip=d.word(72,'clipped','Shoulders, elbows, legs in quick succession.')
  const heap=d.word(72,'fell','The second knee comes down. His chin disappears in his ruff.')
  const near=d.cue(73,'The sound goes on advancing. He raises only his eyes.')
  const board=d.word(73,'board the ship','The enormity of it. He looks up to where the beast’s eyes might be.')
  d.cue(74,'The iron is now dead weight at the end of his arm.')
  const claw=d.word(74,'hung inactive','A small forward pitch; the claw stops just short of the deck.')
  const shut=d.word(74,'eyes shut','Eyelids almost meet. He forces them apart.')
  const work=d.word(74,'still working','A glance behind him, looking for a straight run to the timbers.')
  const crawl=d.word(74,'crawled','Take his weight on the left palm. Fight for each knee-length.')
  const clear=d.word(74,'cleared a passage','The men give way on either side. Every eye follows.')
  const stop=d.word(74,'against the bulwarks','He twists to sit back against the oak. The palm slides before it leaves the deck.')
  const ask=d.word(74,'spoke','Lift the head just far enough to find Smee.')
  const movement=(p:number)=>d.u(p,crawl-.021,stop)
  const down=(p:number)=>ease(p,clip,heap+.088)
  const exert=(p:number)=>hold(p,work,crawl,stop-.046,stop+.015)
  d.block((p,t)=>{
    const frozen=ease(p,fail,hear), changeFace=ease(p,change,clip)
    const h=down(p), load=exert(p), u=movement(p), cycle=u*9*2*pi
    const t0=t-d.phase(sound), jolt=peak(t0,-.019,.071,.274)+peak(t0,.492,.562,.781)
    if(p<crawl-.021) {
      hook.route(p,[69,...waiting,[2.1,-1.414]],[step,...waiting,mast],
        [turnFace,-.017,-.422,mast],[fail,-.073,-.783,mast],[sound,-.073,-.783,mast],
        [listen,-.073,-.783,1.766],[shut,-.073,-.783,1.634],
        [work,-.073,-.783,-.256],[crawl-.021,-.073,-.783,west])
    } else {
      const [x,z]=course(u)
      const ahead=course(Math.min(1,u+.017))
      const bearing=u>.494 ? west : atan2(ahead[0]-x,ahead[1]-z)
      const yaw=turn(bearing,east,ease(u,.856,1))
      hook.place(x,z,yaw,.023*load*Math.abs(sin(cycle)))
    }
    hook.pose('brace',peak(p,clip,heap-.035,heap+.157))
    hook.pose('kneel',h)
    hook.mood.smile=.568*(1-frozen)-.167*changeFace
    hook.mood.flush=.517-.647*ease(p,sound,centre)-.581*changeFace
    hook.mood.damp+=.321*changeFace
    hook.mood.grief=.248*ease(p,sound,centre)+.667*changeFace
    hook.mood.tears=.32*h
    hook.mood.brow=-.18+.56*ease(p,sound,centre)+.409*changeFace
    hook.mood.lids=.056+.37*jolt+.391*peak(p,clip,heap,near)+.834*peak(p,claw,shut,work)
    hook.mood.pupil=2.31+1.121*ease(p,hear,notThere)
    hook.mood.jaw=.223*ease(p,sound,centre)+.317*peak(p,near,board,claw)
    hook.mood.nod=-.056*jolt+.294*peak(p,clip,heap,near)-.179*peak(p,near,board,claw)+.121*load
    hook.mood.bend=.15*peak(p,step,turnFace,fail)+h*(.284+.495*peak(p,heap-.12,heap+.11,near)+.612*load)
    hook.mood.lean=.067*jolt+.106*load*cos(cycle)
    hook.mood.twist=-.11*load*sin(cycle)
    hook.watch(wendy,1-ease(p,hear,sound))
    hook.watch(vec(5.85,.786,-1.65),hold(p,hear,sound,shut,work))
    hook.watch(vec(-4.957,.31,1),hold(p,shut,work,clear,stop-.054))
    hook.watch(crew.smee,ease(p,clear,ask))
    const attend=ease(p,listen,whip)
    wendy.watch(lads.johnIsland,1-attend)
    wendy.watch(hook,attend)
    wendy.mood.brow=.471*peak(p,listen,whip,centre)+.28*h
    wendy.mood.tilt=-.083*peak(p,sound,whip,still)

    for(const [i,role] of boys.entries()) {
      const boy=lads[role], [x,z]=trapped[role]
      const look=ease(p,listen+.003*i,whip+.004*i)
      const shudder=1-ease(p,sound,whip)
      boy.place(x,z,turn(atan2(plankEnd.x-x,plankEnd.z-z),toward(hook,x,z),look))
      boy.mood.flush=-.43+.32*look
      boy.mood.grief=.79-.46*look
      boy.mood.brow=.386+.285*peak(p,listen,whip,still)
      boy.mood.jaw=.097*look+.079*h
      boy.mood.nod=.116*shudder+.021*sin(i+t*18.2)*shudder
      boy.mood.lean=.033*sin(22*t+i)*shudder
      boy.mood.lids=.47*peak(p,listen+.003*i,whip-.009,whip+.023)
      glance(boy,plankEnd,hook,look)
    }
    for(const [i,who] of hands.entries()) {
      const man=crew[who], [x,z]=sentries[who], [x1,z1]=passage[who]
      const look=ease(p,listen+.003*i,whip+.013+.004*i)
      const yieldTo=d.u(p,crawl-.066+i*.004,clear+.047+.003*i)
      const tx=mix(x,x1,yieldTo),tz=mix(z,z1,yieldTo)
      man.place(tx,tz,turn(atan2(-2.4-z,.64-x),toward(hook,tx,tz),look))
      man.stride(yieldTo*Math.hypot(x1-x,z1-z),sin(pi*yieldTo))
      man.mood.tilt=.151*peak(p,listen,whip,centre)*cos(3.15*i)
      man.mood.brow=.459*peak(p,listen,notThere,still)+.32*changeFace
      man.mood.bend=-.076*peak(p,clip,heap,near)+.17*sin(pi*yieldTo)
      man.mood.jaw=.126*hold(p,listen,whip,still,heap)+.133*h
      man.mood.grief=.217*changeFace
      glance(man,wendy,hook,look)
    }
  })
  d.contact(p=>{
    const u=movement(p), h=down(p), weight=exert(p), cycle=u*9
    const reach=hold(p,step,turnFace,hear,listen)
    hook.hand('left',hook.local(.161-.31*ease(p,step,turnFace),1.201,.532),reach,.376,.128)
    if(h<=0) return
    knees(hook,h,sin(2*pi*cycle)*weight)
    hook.hand('right',hook.local(-.315,.317-.121*weight,.442),h,.257)
    const f=cycle-Math.floor(cycle)
    const across=ease(f,.62,1)
    const distance=(Math.floor(cycle)+across+.261)/9
    const [x,z]=course(distance)
    const yaw=hook.yaw
    // The left hand makes one stationary plant for each pair of knee
    // advances. It moves only on the recovery stroke.
    const palm=vec(x+.195*cos(yaw)+.684*sin(yaw),.035+.093*sin(pi*across),z-.195*sin(yaw)+.684*cos(yaw))
    const lap=hook.local(.187,.466,.428)
    hook.hand('left',lap.lerp(palm,weight),h,.128,.073,vec(0,-1,.02))
  })
}
