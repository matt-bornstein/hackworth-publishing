import { ease, hold, mix, peak, point, turn, vec, type Direction } from '../direction'
import { seaLevel } from '../lagoon'
import { bob } from '../tides/navigation'
import { aboard, captain, darkLamp, eyeLevel, float, iron, lanternAt, seat, shoes } from './company'
import { droplets, east, glints, scull, swim, west, type Lagoon } from './waterline'

const { sin, PI, exp, max } = Math

export function climb(d: Direction,set: Lagoon) {
  const {boat,starkey,smee,hook,lantern,peter,wendy}=captain(d,set)
  const wet=glints(d,[hook,peter,wendy])
  const hair=droplets(d,'Hook · locks running with water',128,8036)
  const cuff=droplets(d,'Hook · cuff draining into the wake',97,8037)
  const boots=droplets(d,'Hook · a bootful of lagoon',71,8038)
  const strike=set.splash(), heel=set.splash(), wake=set.wake()
  d.s.view(-.29,7.08,-.65,.14,.38)
  d.follow(wendy,hook)

  d.cue(36,'He has done it. Let Wendy be the delighted one for a moment.')
  const glad=d.word(36,'elated','Almost applaud under water. Peter sees his cleverness in her face.')
  const crow=d.word(36,'crow','Tip his head back to take the breath; she knows precisely what comes next.')
  const cover=d.word(36,'hand went out','Leave the water with the hand open, aiming at Peter’s lips.')
  const lips=d.word(36,'cover his mouth','Almost there. Leave the width of two fingers.')
  const held=d.word(36,'stayed','Leave the fingertips in the air. Neither child has made the sound.')
  const ahoy=d.word(36,'Boat ahoy','The real voice comes in low from the left of the dinghy.')
  const surprise=d.word(36,'not Peter','Wendy inspects the source she had taken for granted.')
  const whistle=d.word(37,'whistle','Peter puckers, using up the crow as a thin whistle.')
  const again=d.word(38,'Boat ahoy','Starkey turns before Smee. There it is again.')
  const real=d.word(39,'understood','Wendy looks past the boy instead of at his lips.')
  const swimUp=d.word(40,'swimming','The dark outline parts the swell; no cocked hat, a blade still at his waist.')
  const shine=d.word(40,'showed a light','Get the lantern off the floor by its bail. Throw light along the wake.')
  const reach=d.word(40,'reached','Make the last inch by sculling with one arm.')
  const witness=d.word(40,'light of the lantern','A yellow reflection on iron before there is anything to see of his face.')
  const grip=d.word(40,'hook grip','The point comes down over the rail; heel the boat towards it.')
  const side=d.word(40,'boat’s side','Hold there, while the left hand finds purchase on the same side.')
  const face=d.word(40,'face as he','Lever his whole weight against the iron. Let the lantern find the eyes.')
  const drip=d.word(40,'dripping','Haul one knee out. Wring water from the coat on the gunwale.')
  const shake=d.word(40,'quaking','Wendy starts to back away before she can look away.')
  const stay=d.word(40,'budge','Brace against her first stroke, and catch her sleeve with his own hand.')
  const pride=d.word(40,'conceit','The chin gets several inches above the water.')
  const wonderful=d.word(40,'wonder','Peter turns the whisper straight into her ear.')
  const whisper=d.word(40,'whispered','She agrees, then makes sure he was not overheard.')
  const secret=d.word(40,'except herself','Let the relief escape in a tiny smile.')
  const listen=d.word(41,'listen','One finger to his own ear; look back across the rock together.')
  const curiosity=d.word(42,'curious','The two men lean in from opposite ends.')
  const sit=d.word(42,'sat','Take the middle thwart with a jolt visible three yards away.')
  const chin=d.word(42,'head on his hook','Let the head settle onto the curl in the iron.')
  const sorrow=d.word(42,'melancholy','No look for either of them.')
  const ask=d.word(43,'all well','They ask with their bodies still inclined towards him.')
  const groan=d.word(43,'hollow moan','The air seems to go out of his whole body.')
  const one=d.word(44,'sighs','A long descent onto the arm. Smee counts on his smallest finger.')
  const two=d.word(45,'again','A second, curtailed, breath; Starkey’s lantern falters.')
  const three=d.word(46,'third time','Draw the third breath as if about to speak; waste it on a sigh instead.')
  const waterAt=d.phase(reach), weightAt=d.phase(side)

  d.block((p,t)=>{
    const delight=peak(p,36,glad,crow), warning=hold(p,crow,cover,held,ahoy)
    const horn=hold(p,held,ahoy,again,real)
    const up=peak(p,glad,crow,lips)
    const fear=hold(p,face,shake,shake+.04,stay)
    const whispering=hold(p,stay,wonderful,whisper,secret)
    const confide=max(warning,whispering)
    const sea=seaLevel(d.v,p)
    swim(peter,3.34,.64+.085*confide,turn(west+.14,-.31,confide),
      sea+.244+bob(3.34,.64,t)+.126*up+.139*peak(p,stay,pride,whisper),.31-.156*confide)
    swim(wendy,3.52+.22*fear-.09*confide,1.15-.085*confide,west-.47-.56*confide,
      sea+.232+bob(3.52,1.15,t)+.081*warning-.079*fear,.35,.028*sin(t*29)*fear)
    peter.mood.nod-=.34*up
    peter.mood.smile=.63*delight+.82*whispering
    peter.mood.jaw=.48*up+.28*peak(p,surprise,whistle,again)
    peter.mood.round=peak(p,surprise,whistle,again)
    peter.mood.brow=.61*horn
    wendy.mood.smile=.69*delight+.33*peak(p,whisper,secret,listen)
    wendy.mood.grief=.53*fear
    wendy.mood.brow=.76*warning+.46*horn
    wendy.mood.lids=.48*peak(p,held,ahoy,surprise)
    wendy.mood.shake+=fear*.059*sin(t*18)
    wendy.mood.tilt=.26*whispering
    wendy.watch(p<real || whispering>.3?peter:boat.rail)
    peter.watch(p<again || whispering>.3?wendy:boat.rail)

    const weight=hold(p,witness,side,drip,stay)
    const pitch=peak(p,ahoy,again,swimUp)
    const kick=max(0,t-d.phase(drip))
    const drop=max(0,t-d.phase(sit))
    const strain=.133*weight+.054*sin(6.9*kick)*exp(-.81*kick)+.041*sin(8.4*drop)*exp(-2.2*drop)
    float(boat,t,sea-.041*weight-.037*peak(p,curiosity,sit,chin),-5.04,0,
      .026*pitch-.015*weight,strain)

    // Both men have time to get back aboard before the second call.
    // They leave the two pieces of cut cord on the stone.
    const stern=point(boat.root,.073,seat(smee),-1.52), bow=point(boat.root,.125,.045,1.04)
    const step=point(boat.root,0,.54,1.918), mid=point(boat.root,0,.36,.52)
    const scramble=hold(p,witness,side,drip,stay)
    if(p<surprise) {
      smee.route(p,[36,-1.84,.64,2.89],[glad,-2.43,.32,west],
        [36.21,step.x,step.z,west,step.y],[crow,mid.x,mid.z,west,mid.y],
        [cover,stern.x,stern.z,west,stern.y+.143],[lips,stern.x,stern.z,east-.21,stern.y])
    } else aboard(smee,boat,.073-.16*scramble,mix(seat(smee),.045,scramble),
      -1.52+.82*scramble,east-.21-.35*scramble)
    smee.pose('sit',ease(p,cover,lips)*(1-scramble))
    smee.pose('brace',scramble)
    if(p<whistle) {
      starkey.route(p,[36,-2.19,-.30,.95],[crow,-2.29,-.33,west],
        [lips,-2.59,-.19,west],[ahoy,step.x,step.z,west,step.y],
        [surprise,bow.x,bow.z,west+.37,bow.y])
    } else aboard(starkey,boat,.125,.045,1.04,west+.37)
    starkey.pose('kneel',hold(p,again,real,swimUp,shine))
    smee.mood.brow=.57*peak(p,ahoy,again,reach)
    const intent=hold(p,listen,curiosity,ask,groan)
    smee.mood.bend=.32*intent+.29*scramble
    starkey.mood.bend=.23*intent+.32*peak(p,again,real,shine)
    starkey.mood.lean=.21*weight
    smee.watch(p<ahoy?starkey:p>=one?starkey:hook)
    starkey.watch(p<ahoy?smee:p>=two?smee:hook)

    const distance=d.u(p,ahoy,reach), catchRail=ease(p,reach,grip)
    const haul=ease(p,grip,face), climbIn=ease(p,face,stay)
    const rail=point(boat.rail), x=mix(-10.19,rail.x-.24,distance)
    const z=mix(1.58,rail.z+.209,distance)
    const yaw=turn(east-.35,PI,d.u(p,real,reach))
    const takingSeat=d.u(p,curiosity,sit)
    hook.visible=p>=ahoy
    swim(hook,x,z,yaw,sea+.287+.09*catchRail+.87*haul+.029*sin(t*3.28),
      .73-.57*distance+.31*haul)
    hook.mood.bend=-.21*(1-distance)
    if (climbIn>0) {
      const bench=mix(.045,seat(hook),takingSeat), station=mix(-.125,-.51,takingSeat)
      const at=point(boat.root,-.095,bench,station)
      const y=mix(hook.y,at.y,climbIn)+.74*sin(PI*climbIn)
      hook.place(mix(hook.x,at.x,climbIn),mix(hook.z,at.z,climbIn),turn(PI,east-.12,climbIn),
        y,.47*(1-climbIn),-.168*sin(PI*climbIn))
      hook.pose('crouch',.88*sin(PI*climbIn))
      if(climbIn===1) aboard(hook,boat,-.095,bench,station,east-.12)
    }
    hook.pose('sit',takingSeat)
    const dejected=d.u(p,listen,sorrow)
    const first=peak(p,ask,groan,one), second=peak(p,one,two,three)
    const last=peak(p,two,three,47)
    hook.mood.grief=.87*dejected
    hook.mood.jaw=.49*first+.28*second+.38*last
    hook.mood.nod=.23*dejected+.057*first+.102*second+.154*last
    hook.mood.bend+=.31*dejected+.117*first+.08*second+.14*last
    hook.mood.lids=.66*dejected+.34*last
    hook.mood.tilt=-.116*dejected
    hook.mood.wind=.58*(1-dejected)
    hook.watch(p<witness?boat.rail:starkey,1-dejected)
    hook.watch(vec(-5.1,-.3,.49),dejected)
    wake(x,z,yaw,hook.visible ? .88*(1-catchRail):0,1.18)
    strike(rail.x,rail.z+.26,(t-weightAt)/1.39,.68)
    heel(rail.x-.46,rail.z+.27,(t-d.phase(shake)+.51)/1.6,1.02)
  })

  d.contact((p,t)=>{
    const hand=hold(p,cover,lips,held,ahoy)
    wendy.hand('right',peter.at('lips',0,.014,.102),hand,.08,.01)
    peter.hand('left',wendy.at('armR'),peak(p,shake,stay,pride),.57)
    peter.hand('right',peter.at('head',-.12,.024,.061),peak(p,secret,listen,curiosity),.84,.03)
    const latch=hold(p,witness,grip,face,drip)
    const rail=point(boat.rail)
    scull(hook,t*3.51,1-ease(t,waterAt-1,waterAt+.71))
    iron(hook,rail,latch,vec(0,-1,0),vec(0,.34,-1))
    hook.hand('left',rail.clone().add(vec(-.421,-.017,.027)),hold(p,grip,side,face,shake),.97)
    const carry=hold(p,side,face,drip,shake)
    smee.hand('right',hook.at('elbowL'),carry,.81)
    if(p>=lips && (p<=witness || p>=stay)) shoes(smee,.143,.37,.045-seat(smee))
    if(p>=sit) shoes(hook,.167,.447,.045-seat(hook))
    if(p>=sit) iron(hook,hook.at('lips',-.049,-.053,-.041),ease(p,sit,chin),vec(.87,.16,-.63))

    if(p<again) darkLamp(boat,lantern,t)
    else {
      const show=hold(p,real,shine,face,stay)
      const grasp=ease(p,again,real)
      const onBoard=point(boat.root,-.259,.41,.971)
      const raised=starkey.local(.25,1.17+.58*show-.22*peak(p,one,two,three),.328+.068*show)
      const carry=onBoard.clone().lerp(raised,ease(p,swimUp,shine))
      const hand=starkey.hand('left',carry,grasp,.94)
      const aim=hook.at('chest').lerp(eyeLevel(hook),show)
      lanternAt(lantern,onBoard.lerp(hand,grasp),aim,t,ease(p,swimUp,shine),.31+.67*show)
    }
    hair(hook.at('head',0,.014,.041),t-d.phase(face),.15,4.29,.46,.27)
    cuff(hook.at('handL'),t-weightAt,.088,5,.25,.21)
    boots(hook.at('footR'),t-d.phase(shake)+.42,.09,.95,.24,.35)
    const count=ease(p,groan,one)+ease(p,one,two)+ease(p,two,three)
    smee.hand('left',smee.local(.23,.92,.281),ease(p,groan,one),1-.25*count,.13)
    wet(t,.38+.57*hold(p,witness,grip,drip,shake))
  })
}
