import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { seaLevel } from '../lagoon'
import { prop } from '../props'
import { ashore, captain, float, hush, iron, lanternAt, seat, shoes } from './company'
import { east, mark, west, type Lagoon } from './waterline'

const { sin, cos, PI, max }=Math

export function oath(d: Direction,set: Lagoon) {
  const {starkey,smee,hook,wendy,peter,boat,lantern}=captain(d,set)
  const leaf=prop(d.s,'leaf'), dipped=set.splash()
  leaf.name='Perhaps a leaf'
  d.guide(smee)
  const pledge=mark(d,'Two hands and a hook',true)
  d.s.view(-3.3,6.73,-2.83,.15,.92)
  d.cue(59,'Hold the last glimpse of the nest in Smee’s face. Now he knows what a mother is.')
  const eager=d.word(59,'eager voice','He straightens, by no means sure the idea will give pleasure.')
  const scheme=d.word(60,'kidnap','Test the idea of taking: a hand closes on thin air.')
  const ours=d.word(60,'our mother','Draw it straight back to his heart. Hook turns round.')
  const delight=d.word(61,'princely scheme','The whole face lights, red sparks and all. Out with the good hand.')
  const plan=d.word(61,'practical shape','Lay it out on the empty benches. Starkey takes the light ashore.')
  const seize=d.word(61,'seize','Two small crooks of the left forefinger. Get under way.')
  const carry=d.word(61,'carry','Indicate the stern. Aboard in the imagination, off in fact.')
  const plank=d.word(61,'walk the plank','Draw an absolutely straight line with the iron.')
  const mother=d.word(61,'Wendy','An almost domestic flourish at the end.')
  const forget=d.cue(62,'Wendy climbs up on her breath. This time Peter is looking the wrong way.')
  const never=d.word(63,'Never','As high as her voice will carry her. A vehement shake of the head.')
  const duck=d.word(63,'bobbed','Down before they can turn. Leave only a small round mark.')
  const challenge=d.word(64,'What was that','Hook turns first; the others stop short.')
  const nothing=d.word(65,'see nothing','Stare directly at the vacancy. No answer.')
  const excuse=d.word(65,'leaf','The light catches a falling leaf instead. Set the lantern down.')
  const agree=d.word(65,'agree','Close the little triangle; offer the empty centre.')
  const hands=d.word(66,'my hand','One hand flat, the other palm down above it.')
  const here=d.word(67,'my hook','In comes the third member of the company.')
  const swear=d.word(67,'Swear','Lay the point above the two hands. Let no one be the first to snatch away.')
  const sworn=d.word(68,'swore','A single shared dip of all three wrists.')
  const rock=d.word(68,'rock','Look down. There should be a fourth figure here.')
  const remember=d.word(68,'remembered','Look along the path from the spent cord to the sea.')
  const look=d.word(68,'Tiger Lily','All the pleasure vanishes, even before the question.')
  const knot=(p:number)=>vec(-1.409,1.158-.093*peak(p,swear,sworn,rock),.271)

  d.block((p,t)=>{
    const joy=hold(p,scheme,delight,mother,never), halt=hold(p,duck,challenge,nothing,excuse)
    const bent=hold(p,agree,hands,sworn,rock), vacant=ease(p,rock,look)
    const chill=peak(p,sworn,remember,look)
    const sea=seaLevel(d.v,p)
    const load=hold(p,plan,seize,plank,nothing)
    float(boat,t,sea,-5.04,0,.043*load,.024*load)
    const stern=point(boat.root,.073,seat(smee),-1.52)
    const middle=point(boat.root,-.095,.045,-.125)
    const bow=point(boat.root,.125,.045,1.04)
    const across=point(boat.root,0,.36,.52), knee=point(boat.root,-.093,.36,1.47)
    const lip=point(boat.root,0,.54,1.91)
    // No common parade across the bow. As each back clears the light,
    // there is a little more of the captain's plan to be seen.
    starkey.route(p,[59,bow.x,bow.z,west+.37,bow.y],[delight,bow.x,bow.z,east,bow.y],
      [plan,lip.x,lip.z,east,lip.y],[seize,-2.51,-.25,east],[carry,-2.14,-.48,east],
      [plank,-1.592,-.58,.37],[challenge,-1.592,-.58,east],[nothing,-1.61,-.24,-.47],
      [excuse,-1.663,-.173,-.46],[agree,-1.663,-.173,.44],[hands,-1.69,-.124,.61])
    hook.route(p,[59,middle.x,middle.z,east-.12,middle.y],[eager,middle.x,middle.z,west+.5,middle.y],
      [delight,middle.x,middle.z,west+.45,middle.y],[plan,middle.x,middle.z,east, middle.y],
      [seize,across.x,across.z,east,across.y],[carry,knee.x,knee.z,west+.43,knee.y],
      [61.69,lip.x,lip.z,east,lip.y],[plank,-2.39,.12,east],[mother,-1.37,.23,east],
      [never,-.886,.25,east-.28],[nothing,-.701,.31,east],[excuse,-.68,.34,west],
      [hands,-.872,.222,west-.08],[rock,-.872,.222,west-.08],[look,-.806,.184,west+.13])
    smee.route(p,[59,stern.x,stern.z,east-.21,stern.y],[seize,stern.x,stern.z,east-.21,stern.y],
      [carry,stern.x+.42,stern.z,east,middle.y],[plank,middle.x-.39,middle.z,east,across.y],
      [mother,across.x,across.z,east,across.y],[forget,knee.x,knee.z,east,knee.y],
      [never,lip.x,lip.z,east,lip.y],[duck,-2.46,.21,east],[challenge,-2.29,.56,east],
      [nothing,-2.29,.56,east],[excuse,-1.42,.882,PI],[hands,-1.263,.726,-2.98])
    smee.pose('sit',1-ease(p,seize,carry))
    smee.mood.bend=.39*peak(p,59,eager,scheme)+.21*bent
    smee.mood.smile=.27+.46*joy-.26*chill
    smee.mood.brow=.53*peak(p,eager,scheme,ours)
    smee.mood.tilt=.28*peak(p,scheme,ours,delight)
    starkey.pose('kneel',hold(p,nothing,excuse,excuse+.043,agree))
    starkey.mood.bend=.13*bent+.2*peak(p,nothing,excuse,agree)
    starkey.mood.brow=-.39*halt
    starkey.mood.smile=.34*bent
    hook.mood.grief=.68*(1-ease(p,59,eager))
    hook.mood.brow=.48*joy-.72*halt-.61*vacant
    hook.mood.smile=.65*joy+.31*bent-.13*vacant
    hook.mood.flush=.74*joy+.44*vacant
    hook.mood.nod=-.17*peak(p,ours,delight,plan)+.33*chill
    hook.mood.bend=.31*(1-ease(p,59,eager))-.17*joy+.32*bent+.16*halt
    hook.mood.twist=.47*peak(p,seize,carry,plank)
    hook.mood.lids=.68*peak(p,rock,remember,look)
    const order=vec(-1.787,-.02,-.168), eastSide=vec(3.27,-.34,.73)
    hook.watch(p<plan?smee:p<carry?boat.stern:p<excuse?eastSide:p<rock?knot(p):order)
    smee.watch(halt>.21 ? eastSide : bent>.3 ? knot(p) : hook)
    starkey.watch(p<challenge ? hook : p<nothing ? eastSide : p<hands ? leaf : knot(p))

    const objection=peak(p,forget,never,duck)
    const hidden=hold(p,never,duck,excuse,agree)
    const up=1-ease(p,59,scheme)
    hush(peter,max(up,hidden))
    hush(wendy,max(up,hidden))
    wendy.pivot.position.y+=.28*objection
    wendy.mood.shake=.43*objection*sin(t*11)
    wendy.mood.brow=-.91*objection
    wendy.mood.grief=.54*peak(p,mother,forget,never)
    wendy.mood.smile=0
    peter.mood.brow=.51*peak(p,never,duck,challenge)
    peter.watch(p<never?boat.root:wendy)
    wendy.watch(hook)
    dipped(3.52,1.15,(t-d.phase(duck)+.21)/1.55,.63)

    const fall=d.u(p,forget,excuse)
    leaf.visible=p>=forget && p<agree
    leaf.position.set(mix(6.2,3.817,fall)+.21*sin(fall*24),mix(2.59,sea,fall),mix(-1.35,.488,fall))
    leaf.rotation.set(sin(28*fall),fall*29,.56*cos(16*fall))
  })
  d.contact((p,t)=>{
    if(p<seize) shoes(smee,.143,.37,.045-seat(smee))
    const take=hold(p,59,scheme,ours,delight)
    const gather=d.u(p,scheme,ours)
    smee.hand('left',smee.local(.173,.962,mix(.441,.159,gather)),take,.34+.58*gather)
    const planHand=hold(p,ours,delight,carry,plank)
    hook.hand('left',hook.local(.19,1.27,.503),planHand,.76,.03)
    hook.hand('right',hook.local(-.18,1.08,.208+.428*ease(p,carry,plank)),
      hold(p,carry,plank,mother,forget))

    const lower=ease(p,nothing,excuse)
    const floor=vec(-1.86,set.ground(-1.86,.28)+.365,.28)
    if(p<agree) {
      const target=starkey.local(.25,1.17+.35*peak(p,duck,challenge,nothing),.328)
      const hand=starkey.hand('left',target.lerp(floor,lower),1-ease(p,excuse,agree),.92)
      const aim=p<forget?hook.at('chest'):leaf.position
      lanternAt(lantern,hand.lerp(floor,lower),aim,t,1,.41*(1-lower))
    } else ashore(d,lantern,t)

    const hand=hold(p,agree,hands,sworn,rock)
    const join=hold(p,hands,66.81,sworn,rock)
    const steel=hold(p,here,swear,sworn,rock)
    const target=knot(p)
    const a=smee.hand('left',target,hand,.19,.09,vec(0,1,0))
    const b=starkey.hand('right',a.clone().add(vec(0,.049,0)),join,.16,.05,vec(0,-1,0))
    const contact=b.clone().add(vec(0,.037,0))
    iron(hook,contact,steel,vec(0,-1,0),vec(-1,-.31,.13))
    pledge.copy(contact).lerp(vec(-1.82,.142,-.16),ease(p,sworn,rock))
  })
}
