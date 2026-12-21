import { Quaternion, type Group } from 'three'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Performer } from '../direction'
import { joint } from '../props/bench'
import { angle, bar, clasp, guide, half, longAxis, onBed, path, weapon, wick, type Room } from './room'
import { dreamless, limbs, onQuilt } from './sleeper'

const { sin, cos, PI } = Math
const bolt = 'Peter · sliding oak bar'
const listen = vec(3.872,0,-2.219)
const ear = vec(4.348,1.04,-2.3)
const wait = vec(4.478,.901,-2.273)
const knock = vec(4.42223,1.04,-2.3)
const edge = vec(3.776,0,-.652)
const urgent = vec(3.863,1.015,-.387)

// Matching the two ends of every cut also matters on a mid-chapter seek.
export function byShelf(a:Performer) { a.place(edge.x,edge.z,half) }
export function beforeWarning(a:Performer) {
  a.place(urgent.x,urgent.z,-2.84,urgent.y)
  a.fly(1,.78)
}
export function muddy(a:Performer) {
  a.mood.damp=.87
  a.mood.flush=.73
}

function atDoor(boy:Performer,tink:Performer) {
  boy.place(listen.x,listen.z,half)
  tink.place(wait.x,wait.z,-half,wait.y)
  tink.fly(.75,.34)
  muddy(tink)
  tink.mood.glow=.016 // behind the timber
}

const ready=vec(-.278,1.121,.321)
function alert(boy:Performer) {
  return { to:boy.local(ready.x,ready.y,ready.z), q:angle(boy.yaw,.22,-.072) }
}

export function knocking({d,set,boy,dagger}:Room) {
  const tink=d.actor('tink',wait.x,wait.z,-half)
  d.s.view(2.97,1.413,2.851,-2.853,1.025)
  guide(d,boy,'Peter Pan')
  const handle=joint(d.s.live.getObjectByName(bolt)!,'Peter’s bar',.128,.91,.116)
  d.guide(handle,'The bar',true)

  d.cue(19,'The careless arm hangs through the change of watch.')
  const flutter=d.word(19,'guttered','Three contractions of the flame, the last scarcely a pinhead.')
  const black=d.word(19,'went out','Kill both wick and halo. Leave the blue seam between roots.')
  const time=d.word(19,'ten o’clock','Well after the silence, a small weight settles in the shaft.')
  const start=d.word(19,'suddenly','A breath catches. Open the eyes.')
  const up=d.word(19,'sat up','Hinge upright from the hips, taking the weight on the left palm.')
  const where=d.word(19,'wakened','Listen at the wrong end of the room.')
  const first=d.word(19,'tapping','A tiny right fist on the diagonal brace. He turns to it.')
  const still=d.word(20,'stillness','The knuckles hover, waiting, on the other side.')
  const alarm=d.word(20,'sinister','Only the eyes look down at the bed.')
  const search=d.word(20,'felt for','Feel across the quilt without taking his eyes off the door.')
  const grip=d.word(20,'gripped','Close on the wire binding. Lift the point clear first.')
  const speak=d.word(20,'spoke','Draw it close and speak quite low.')
  const who=d.word(21,'Who','First challenge from the middle of the great bed.')
  const delay=d.word(22,'no answer','She draws the fist back again.')
  const second=d.word(22,'knock','One sharper rap on the same piece of wood.')
  const ask=d.word(23,'Who','Challenge again. This time turn the eyes to the moving grain.')
  const silence=d.cue(24,'Wait for the answer with the blade poised.')
  const enjoy=d.word(25,'thrilled','He enjoys this. Swing sideways and spring off the edge.')
  const strides=d.word(25,'two strides','Land and take two strides straight across the aisle.')
  const reach=d.word(25,'the door','Stop on the near side, point clear of the bar.')
  const full=d.word(25,'filled the aperture','Look up to the lintel and along the jamb.')
  const beyond=d.word(25,'see beyond','One eye to the seam; not a chink.')
  const inside=d.word(25,'one knocking','The other party tries the opposite side, equally in vain.')
  const refuse=d.word(26,'won’t open','The free hand stays pointedly away from the bolt.')
  const answer=d.word(27,'visitor spoke','Her free hand drops and the small head tips up.')
  const bell=d.word(27,'bell-like','Incline an ear to the wood; the grip eases.')
  const please=d.word(28,'Let me in','The knuckles turn out in entreaty.')
  const friend=d.word(28,'Peter','Recognition. Let the dagger point fall.')
  const sit=(p:number)=>ease(p,start,where)
  const edgeTurn=(p:number)=>ease(p,silence,enjoy)
  const tap=(t:number)=>{
    const hit=(at:number)=>peak(t,d.phase(at)-.23,d.phase(at),d.phase(at)+.148)
    return hit(first)+hit(second)
  }
  d.block((p,t)=>{
    const dark=ease(p,flutter,black)
    const sputter=1-.92*dark*Math.abs(sin(6.45*t+.62*cos(3*t)))
    set.lamp(wick*(1-dark)*sputter,.009*dark*(1-dark)*sin(4*t))
    d.s.exposure=1-.27*dark+.21*ease(p,black,time)
    atDoor(boy,tink)
    const shake=tap(t)
    tink.visible=p>=time
    tink.place(wait.x+.098*peak(p,beyond,inside,answer)-.014*shake,
      wait.z-.16*peak(p,beyond,inside,answer),-half,
      wait.y+.57*(1-ease(p,time,up))+.043*peak(p,first,still,delay),
      .146*shake,.097*peak(p,bell,please,friend))
    tink.watch(ear)
    tink.mood.brow=.68
    tink.mood.nod=-.21*peak(p,answer,please,friend)
    tink.mood.grief=.33*ease(p,answer,please)
    if(p<enjoy) {
      const rising=sit(p)
      onQuilt(boy,rising,edgeTurn(p))
      dreamless(boy,1-ease(p,start,up),1-rising)
      const sweep=hold(p,alarm,search,grip,speak)
      boy.mood.lean=.55*sweep
      boy.mood.bend+=.37*sweep+.26*peak(p,start,up,where)
      boy.mood.nod+=.16*peak(p,still,alarm,search)
      boy.mood.brow=.51*peak(p,start,where,still)-.4*peak(p,grip,who,delay)
      boy.mood.tilt=.14*peak(p,who,delay,second)-.19*peak(p,second,ask,silence)
      boy.watch(path(p,[where,vec(-1,.7,-.9)],[first,ear],[second,ear]),rising)
    } else if(p<reach) {
      const spring=ease(p,enjoy,strides), u=ease(p,strides,reach)
      const jump=sin(PI*spring)
      boy.place(mix(1.971,2.358,spring)+u*(listen.x-2.358),
        mix(-2.84,-2.597,spring)+u*(listen.z+2.597),half-.197*jump,
        .181*(1-spring)+.093*jump)
      boy.pose('sit',1-spring)
      boy.pose('jump',.69*jump)
      boy.stride(2*1.144*boy.scale*u,hold(u,0,.11,.88,1))
      boy.mood.smile=.79
      boy.watch(ear.clone().lerp(bar,u))
    } else {
      const peep=peak(p,full,beyond,inside)
      boy.mood.bend=.19*peep+.17*peak(p,answer,bell,please)
      boy.mood.tilt=-.21*peep+.19*peak(p,answer,bell,please)
      boy.mood.smile=.67*(1-ease(p,reach,full))+.54*ease(p,please,friend)
      boy.mood.brow=-.54*peak(p,inside,refuse,answer)+.44*peak(p,answer,bell,friend)
      boy.watch(path(p,[reach,bar],[full,vec(4.3,1.842,-2.25)],
        [beyond,vec(4.3,1.213,-1.926)],[refuse,ear],[friend,ear]))
    }
    boy.mood.pupil=2.86+.37*dark
  })

  d.contact((p,t)=>{
    if(p<enjoy) limbs(boy,1-sit(p),1-sit(p),sit(p),edgeTurn(p))
    const rising=sit(p)
    const support=hold(p,start,up,silence,enjoy)
    if(support) boy.hand('left',vec(2.045,.512,-2.759),support,.09,.03,vec(0,-1,0),vec(0,0,1))
    const feel=ease(p,alarm,search)
    boy.hand('right',boy.at('chest',-.17,-.26,.14),rising*(1-feel),.22)
    const withdrawn=peak(p,inside,refuse,answer)
    if(withdrawn) boy.hand('left',boy.at('chest',.071,.174,.158),withdrawn,.69,.18)
    const guard=alert(boy), take=ease(p,grip,speak)
    const palm=angle(0,-half)
    dagger.quaternion.copy(longAxis).slerp(guard.q,take)
    const closed=clasp(boy,'right',path(p,[alarm,vec(1.724,.586,-2.54)],
      [search,vec(1.639,.525,-2.632)],[grip,onBed],[speak,guard.to]),
      dagger.quaternion.clone().multiply(palm.slerp(new Quaternion(),take)),
      feel,.16+.77*ease(p,search,grip))
    dagger.position.copy(p>=grip?closed:onBed)

    const knockAt=tap(t)
    const back=peak(p,still,delay,second)
    tink.hand('right',knock.clone().add(vec((1-knockAt)*(.035+.024*back),0,.004*(1-knockAt))),
      hold(p,time,where,second,ask),.99,.97,vec(0,0,1),vec(-1,0,0))
    tink.hand('left',vec(4.419,1.028,-2.246),hold(p,inside,bell,please,friend),.12,.09,vec(0,1,0))
  })
}

// Put the blade away before taking the sliding bar in the same hand.
// Enter point first, along the axis of the sheath on this pose's hip.
function stow(boy:Performer, dagger:Group, sheath:Group, p:number, readyAt:number, home:number, off:number) {
  const guard=alert(boy), align=ease(p,29,readyAt)
  const tip=point(sheath,0,-.237*(1-ease(p,readyAt,home)))
  const q=guard.q.slerp(sheath.quaternion,align)
  const at=guard.to.lerp(tip,align)
  const free=ease(p,home,off)
  at.addScaledVector(vec(0,.092,.08),free)
  const fist=clasp(boy,'right',at,q.clone().multiply(angle(PI*align)),1-free,.94-.77*free)
  dagger.quaternion.copy(q)
  dagger.position.copy(p<home?fist:sheath.position)
}

export function warning({d,set,boy,dagger,sheath}:Room) {
  const tink=d.actor('tink',wait.x,wait.z,-half)
  const sliding=d.s.live.getObjectByName(bolt)!
  d.s.view(2.27,-.573,3.905,-2.204,1.114)
  guide(d,boy,'Peter Pan')
  guide(d,tink,'Tinker Bell',true)
  d.cue(29,'No longer an enemy. Turn the dagger point down to the mouth of the sheath.')
  const name=d.word(29,'Tink','Home with it; give the same hand to the door.')
  const hurry=d.word(29,'quickly','Hook the right fingers under the loop.')
  const boltAt=d.word(29,'unbarred','Draw the oak bar all the way out of the keeper.')
  const swing=d.word(29,'to her','Back diagonally with the pulling leaf. Let the hinge do the rest.')
  const enter=d.word(29,'flew in','Slip through the widening space on the latch side.')
  const inside=d.word(29,'excitedly','Shoot back in a hook and turn in the air.')
  const flush=d.word(29,'flushed','The voice has got ahead of her breath.')
  const mud=d.word(29,'mud','Shake two wet hems clear of her knees.')
  const ask=d.word(30,'What','Lower the head towards the bearer of the news.')
  const guess=d.word(31,'guess','She has come too far not to make a little ceremony of it.')
  const offer=d.word(31,'offered','Open thumb, index, middle finger in quick succession.')
  const three=d.word(31,'three guesses','Hold the other two fingers shut.')
  const out=d.word(31,'Out with it','Cut off the game with a flat palm.')
  const ribbon=d.word(31,'ungrammatical sentence','A whole sweep on the one breath.')
  const loop=d.word(31,'ribbons','Turn under the falling arc. The news keeps coming.')
  const capture=d.word(31,'capture','Illustrate captivity by crossing the two little wrists.')
  const boys=d.word(31,'boys','Look up at him at last.')
  const heart=d.word(32,'heart bobbed','His left hand catches at the jump under his shirt.')
  const bound=d.word(32,'Wendy bound','Repeat the crossed wrists, on the larger scale.')
  const ship=d.word(32,'pirate ship','Seek the sea through the tree.')
  const proper=d.word(32,'just so','Straighten the leaf collar, as she would have done.')
  const promise=d.word(33,'rescue her','A sudden decision; spring out of the turn.')
  const leap=d.word(33,'leaping','Cross the gap in the air, hand already open.')
  const arms=d.word(33,'weapons','Find the hilt without quite taking the weight off the pegs.')
  const idea=d.word(33,'thought','Look over the guard towards the shelf.')
  const please=d.word(33,'please her','Leave the sword in its rests. Cross to the cup.')
  const cup=d.word(33,'medicine','Present the left palm to the loop, fingers still open.')

  d.block((p,t)=>{
    atDoor(boy,tink)
    const open=ease(p,swing,inside)
    set.peter(open,ease(p,boltAt,swing))
    const follow=ease(open,0,.58), clear=ease(open,.48,.97)
    if(p<inside) {
      boy.place(listen.x-.324*follow-.35*clear,listen.z-.511*follow+.121*clear,
        half-.469*follow-.241*clear)
      boy.mood.bend=.136*hold(p,name,hurry,swing,enter)
      boy.watch(bar,1-ease(p,swing,enter))
    } else if(p<promise) {
      boy.route(p,[inside,3.198,-2.609,.861],[mud,3.174,-2.28,.52],
        [guess,3.15,-2.272,.42],[out,3.102,-2.211,.109],[loop,3.08,-2.213,-.88],
        [boys,3.066,-2.166,-.304],[ship,3.109,-2.113,1.041],[promise,3.212,-1.992,1.051])
      const jump=hold(p,boys,heart,bound,ship)
      boy.mood.bend=.23*peak(p,flush,ask,guess)+.12*peak(p,three,out,ribbon)+.067*jump*sin(8.4*t)
      boy.mood.brow=-.71*peak(p,offer,out,loop)+.68*peak(p,capture,heart,proper)
      boy.mood.grief=.57*peak(p,capture,bound,promise)
      boy.mood.smile=.084
      boy.watch(vec(4.78,2.91,-2.35),peak(p,bound,ship,proper))
      boy.watch(weapon,ease(p,proper,promise))
    } else {
      const u=ramp(p,promise,arms), air=sin(PI*u)
      const cross=ease(p,idea,please), shelf=ease(p,please,cup)
      boy.place(mix(3.212,3.829,u)-.124*cross+.071*shelf,
        mix(-1.992,-1.61,u)+.365*cross+.593*shelf,
        turn(1.051,half,u)-.736*sin(PI*cross),
        .259*air)
      boy.pose('jump',air*.88)
      boy.mood.bend=.154*peak(p,leap,arms,idea)
      boy.mood.smile=.43*ease(p,idea,please)
      boy.stride(cross*.396+shelf*.593,hold(p,idea,please,please,cup))
      boy.watch(weapon,1-cross)
      boy.watch(vec(4.12,1.116,-.68),cross)
    }
    const shake=peak(p,flush,mud,ask)
    const tell=hold(p,out,ribbon,loop,capture)
    const circle=ease(p,ribbon,capture)
    const wind=sin(PI*circle)
    const z=2*PI*circle
    const route=path(p,[29,wait],[swing,vec(4.619,.984,-2.303)],[enter,vec(4.372,1.033,-2.145)],
      [inside,vec(3.739,1.242,-2.181)],[flush,vec(3.463,1.073,-1.914)],
      [mud,vec(3.438,.876,-1.837)],[ask,vec(3.367,.942,-1.832)],
      [guess,vec(3.298,1.115,-1.904)],[three,vec(3.307,1.103,-1.879)],
      [out,vec(3.215,1.026,-1.681)],[ribbon,vec(3.066,1.14,-1.572)],
      [capture,vec(2.76,1.137,-1.709)],[boys,vec(2.884,1.008,-1.812)],
      [bound,vec(2.823,.989,-1.814)],[ship,vec(3.063,1.246,-1.728)],
      [leap,vec(3.377,1.276,-1.32)],[arms,vec(3.398,1.057,-1.234)],
      [idea,vec(3.493,1.129,-1.032)],[please,vec(3.551,1.132,-.522)],[cup,urgent])
    route.x-=wind*(.693+.347*sin(z))
    route.y+=.304*wind*cos(z)-.049*shake*cos(14*t)
    route.z+=.277*wind
    const x=route.x,zPos=route.z
    tink.place(x,zPos,turn(Math.atan2(boy.x-x,boy.z-zPos),-2.84,ease(p,please,cup)),
      route.y,.32*wind,wind*.881*cos(z)+shake*.22*sin(t*15))
    tink.fly(.83+.17*tell,.48+.41*shake)
    tink.mood.glow=.016+1.02*ease(p,swing,inside)+.25*peak(p,inside,flush,mud)
    tink.mood.flush=.74+.24*peak(p,inside,flush,ask)
    tink.mood.smile=.58*peak(p,mud,guess,out)
    tink.mood.brow=.66*peak(p,out,capture,bound)
    tink.mood.grief=.51*peak(p,loop,boys,ship)
    tink.watch(boy)
    boy.watch(tink,hold(p,swing,enter,bound,ship))
  })

  d.contact(p=>{
    stow(boy,dagger,sheath,p,.5*(29+name),name,hurry)
    const open=ease(p,swing,inside)
    const holdBar=ease(p,name,hurry)*(1-ease(open,.47,.7))
    if(holdBar) {
      // Across the top of the long loop, then under it. The target is
      // on the bar itself: the 19 cm throw precedes the rotation.
      const take=point(sliding,.128,.91,.116)
      const away=ease(open,.42,.69)
      take.x-=.158*away
      take.z-=.064*away
      const handle=angle(half-half*open,-.31,-half)
      clasp(boy,'right',take,handle,holdBar,.86-.71*away)
    }
    const count=hold(p,guess,offer,three,out)
    if(count) {
      tink.hand('right',tink.at('chest',-.176,.298,.284),count,.95,.07,
        tink.local(0,0,1).sub(tink.pivot.position),vec(0,1,0))
      for(const n of [1,3]) for(const j of [1,2,3])
        tink.part(`f${n}${j}R`).quaternion.slerp(new Quaternion(),count*ease(p,offer,three))
    }
    const hush=peak(p,three,out,ribbon)
    if(hush) boy.hand('right',boy.at('chest',-.143,.237,.405),hush,.09,.04,vec(0,0,1),vec(0,1,0))
    const small=hold(p,loop,capture,boys,heart), large=peak(p,heart,bound,ship)
    for(const a of [tink,boy]) {
      const bound=a===tink?small:large
      if(!bound) continue
      a.hand('right',a.at('chest',.124,.044,.203),bound,.71)
      a.hand('left',a.at('chest',-.124,.08,.284),bound,.63)
    }
    boy.hand('left',boy.at('chest',.067,.086,.156),peak(p,boys,heart,bound),.52)
    boy.hand('left',boy.at('neck',.087,-.027,.107),peak(p,ship,proper,promise),.31)
    const touch=hold(p,leap,arms,idea,please)
    if(touch) clasp(boy,'right',weapon,longAxis.clone().multiply(angle(half)),touch,.32)
    boy.hand('left',vec(4.027,1.108,-.777),ease(p,please,cup),.16,.083,
      vec(0,0,1),vec(1,0,0))
  })
}
