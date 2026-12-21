import { ease, hold, mix, peak, ramp, turn, vec } from '../direction'
import {
  audience, bow, boys, dagger, deserted, door, east, eyes, handle, hands, mutineers, prisoners,
  relay, tally, towards, west, type Deck,
} from './company'
import { sewingLight, snuffed } from './light'
import { overboard, wash } from './wash'

const {PI,sin,cos} = Math
const offer = vec(-2.522,1.258,.334)

export function mutiny(c: Deck) {
  const {d,hook,men,wendy,peter,child,lamp}=c
  const {starkey,smee}=men
  const foam=wash(d.s,'Gentleman Starkey · through the port',-7,-1.5)
  d.s.view(1.52,-.89,-1.31,2.84,1.37)
  d.guide(hook)
  d.cue(33,'The captain turns his back on the silent cabin. Find the crew again.')
  const rally=d.word(33,'gesture','Summon them together with a jerk of the good hand.')
  const demand=d.word(33,'who is to bring','Sweep the iron along the line, touching nobody.')
  const wait=d.word(34,'Wait till','Starkey holds up a restraining hand and looks past Hook.')
  const cry=d.word(34,'took up the cry','Unexpectedly he has a following. The dainty shoulders square.')
  const volunteer=d.word(35,'volunteer','Check the point against the moon as if listening to a suggestion.')
  const deny=d.word(36,'thunder','Two backward steps and an outraged protest.')
  const iron=d.word(37,'My hook','Address the reply to the iron, not to the volunteer.')
  const cross=d.word(37,'crossing','The line parts. Hook crosses the waist with a studied slouch.')
  const please=d.word(37,'humour the hook','Bring the point up between them, the littlest possible invitation.')
  const swing=d.word(38,'swing','Starkey juts out his chin and points upwards to the yard.')
  const support=d.word(38,'support','The men close behind him. Smee slips towards the light on his bench.')
  const mutiny=d.word(39,'mutiny','A gracious inclination to the supposed ringleader.')
  const leader=d.word(39,'ringleader','Stop smiling and isolate him with an accusing finger.')
  const mercy=d.word(40,'mercy','Starkey’s protest crumples; the shake travels as far as his wrists.')
  const shake=d.word(41,'Shake hands','Hook extends his right arm as for the most civil introduction.')
  const claw=d.word(41,'proffering','Let the point hang there. Starkey very nearly takes it.')
  const help=d.word(42,'looked round','Search from face to face. One man makes as if to answer.')
  const alone=d.word(42,'deserted','One after the other, take the offered hands away.')
  const retreat=d.word(42,'backed up','Retreat up the centre line with the claw coming steadily after.')
  const spark=d.word(42,'red spark','Let the red show behind the blue of both eyes.')
  const dash=d.word(42,'despairing scream','Break away for the breech. The last stride is almost a fall.')
  const jump=d.word(42,'leapt','Plant the right foot at the carriage and spring up on to the barrel.')
  const gun=d.word(42,'upon Long Tom','Both soles meet the iron; arms wheel to stave off the fall.')
  const dive=d.word(42,'precipitated','Launch a second time, out through the gun port.')
  const sea=d.word(42,'into the sea','Water rises in the opening. Farther out, an arm comes up to swim.')
  const count=d.word(43,'Four','Slightly counts him, unaware that this one will reach shore.')
  relay(d,'The offered hand',p=>p<dive?starkey:child.slightly)
  const wet=d.phase(sea)
  d.block((p,t) => {
    const anger=hold(p,retreat,spark,gun,sea)
    const politeness=hold(p,support,mutiny,leader,mercy)+hold(p,mercy,shake,claw,alone)
    const draw=hold(p,deny,iron,cross,please)
    hook.route(p,[33,-.95,4.62,.21],[rally,-.95,4.62,bow],[demand,-.95,4.4,bow],
      [wait,-1.05,4.25,-2.82],[cross,-1.12,4.16,-2.75],[please,-1.66,2.06,-2.67],
      [mutiny,-1.71,1.96,-2.75],[claw,-1.77,1.72,-2.76],[retreat,-1.77,1.72,-2.76],
      [spark,-1.82,.25,-2.92],[jump,-1.89,-.67,-2.07],[gun,-1.93,-.68,west],[count,-1.94,-.66,west])
    hook.pose('argue',.49*peak(p,rally,demand,wait),d.u(p,rally,wait))
    hook.mood.brow = -.49*peak(p,rally,demand,wait)+.38*politeness-.6*anger
    hook.mood.smile = .58*politeness+.29*draw
    hook.mood.flush = .96*anger
    hook.mood.tilt = .17*peak(p,cry,volunteer,deny)+.26*draw-.13*politeness
    hook.mood.nod = .16*peak(p,support,mutiny,leader)
    hook.mood.bend = .13*peak(p,cross,please,swing)+.097*politeness+.21*anger
    hook.mood.lids = .18*politeness
    eyes(d,hook,t,door,[rally,men.giant],[demand,men.mullins],[wait,starkey],
      [volunteer,hook.local(-.23,1.41,.31)],[deny,starkey],[iron,hook.local(-.21,1.42,.34)],
      [cross,starkey],[mutiny,men.cookson],[leader,starkey],[dive,vec(-6.6,.33,-1.5)],[count,smee])

    const tremble=hold(p,leader,mercy,retreat,spark)
    const brave=hold(p,wait,cry,volunteer,deny)+hold(p,please,swing,support,mutiny)
    const arc=ramp(t,d.phase(jump),d.phase(gun))
    const recoil=peak(t,d.phase(gun),d.phase(gun)+.23,d.phase(gun)+.51)
    starkey.route(p,[33,...audience.starkey,.44],[cry,-1.84,1.68,.21],[deny,-2.11,1.11,.49],
      [please,-2.11,1.11,.49],[swing,-2.03,1.23,.38],[mercy,-2.14,.86,.45],
      [claw,-2.06,.98,.38],[retreat,-2.06,.98,.38],[spark,-2.27,-.84,.46],
      [dash,-2.39,-1.21,-.7],[jump,-2.48,-1.5,west])
    if (p>=jump && t<wet-1.032) {
      starkey.place(mix(-2.48,-4.22,arc),-1.5,west,1.06*arc+.56*sin(PI*arc),.066*sin(PI*arc))
      starkey.pose('jump',sin(PI*arc),arc)
      starkey.pose('crouch',.61*recoil+.44*peak(p,gun,dive,sea))
    }
    if (t>=wet-1.032) overboard(starkey,t-wet,-7,-1.5,-4.22,true)
    foam(t-wet)
    starkey.pose('brace',.33*tremble)
    starkey.mood.twist=.18*brave
    starkey.mood.bend=.19*tremble-.091*brave
    starkey.mood.shake=.039*tremble*sin(t*33)
    starkey.mood.tilt=.057*tremble*cos(t*25)
    starkey.mood.brow=-.51*brave+.77*tremble
    starkey.mood.nod-=.18*brave
    starkey.mood.grief=.76*tremble+.45*recoil
    starkey.mood.jaw=.72*peak(p,spark,dash,jump)
    eyes(d,starkey,t,hook,[wait,door],[cry,hook],[swing,vec(0,9,-3.55)],[support,men.cookson],
      [mutiny,hook],[claw,hook.local(-.24,1.16,.58)],[help,men.giant],[alone,smee],
      [retreat,hook],[dash,vec(-4.23,1.1,-1.5)],[gun,vec(-7.1,-1.64,-1.5)])

    for (const [i,k] of hands.entries()) {
      const a=men[k], [x,z]=audience[k], [ex,ez]=deserted[k]
      const backs=hold(t,d.phase(swing)+i*.053,d.phase(support),d.phase(help)+i*.082,d.phase(alone)+i*.1)
      const assent=peak(t-d.phase(cry),-.41+i*.05,.09+i*.05,.82+i*.05)
      if (k==='smee') {
        a.route(p,[33,x,z,[-.89,4.36]],[cross,x,z,[-2,1.32]],[swing,-2.9,1.96,-.06],
          [support,-2.74,2.56,-.05],[mutiny,-2.74,2.56,-.05],[leader,-2.74,2.56,bow],
          [claw,ex,ez,1.03],[spark,ex,ez,2.19])
        a.mood.bend=.19*peak(p,swing,support,mutiny)
        eyes(d,a,t,hook,[swing,sewingLight],[leader,starkey],[dive,hook])
      } else {
        const give=1-ease(t,d.phase(help)+i*.12,d.phase(alone)+i*.1)
        const face=turn(towards(x,z,-2.1,1.1),towards(ex,ez,-1.92,-.61),1-give)
        const close=.24*backs
        a.place(mix(ex,x,give)-close,mix(ez,z,give)-close,face)
        a.stride((1-give)*Math.hypot(x-ex,z-ez),sin(PI*give))
        a.mood.bend=.13*assent+.18*backs
        eyes(d,a,t,hook,[wait,starkey],[volunteer,hook],[swing,starkey],[mutiny,hook],
          [help,starkey],[alone,vec(ex+1,.16,ez+.2)],[dash,starkey],[dive,hook])
      }
      a.pose('argue',assent*.72,d.u(p,wait,volunteer))
      a.mood.brow=.37*assent-.4*backs
      a.mood.lids=.32*peak(p,help,alone,retreat)
      a.mood.grief=.34*peak(p,alone,dash,sea)
    }
    for (const [i,k] of boys.entries()) {
      const a=child[k], [x,z]=prisoners[k]
      a.route(p,[33,x,z,[.18,7.6]],[wait,x,z,west],[spark,x,z,[-4.22,-1.5]])
      a.mood.smile=.17*(1-d.u(p,volunteer,deny))
      a.mood.brow=.37*peak(p,spark,jump,sea)
      a.mood.tilt=.026*i*peak(p,shake,claw,help)
      a.mood.jaw=.25*peak(p,dash,jump,sea)
      eyes(d,a,t,hook,[wait,starkey],[iron,hook],[mercy,starkey],[sea,vec(-5.6,.5,-1.5)])
    }
    eyes(d,wendy,t,hook,[mercy,starkey],[sea,child.slightly])
    peter.route(p,[33,-.56,10.33,2.6],[cry,-.4,10.99,-.7],[please,-.23,12.57,-.71],
      [swing,-.48,12.64,-.14],[leader,-.43,12.76,-.49],[help,-.12,11.49,2.87],[sea,-.56,10.33,2.6])
    peter.pose('crouch',.72*peak(p,cry,please,leader))
    peter.mood.pupil=3.35
    eyes(d,peter,t,door,[cry,vec(-.62,.57,12.86)],[leader,door])
  })

  d.contact((p,t) => {
    const summon=peak(p,33,rally,demand)
    hook.hand('left',hook.local(.44,1.34+.13*summon,.44),summon,.43,.22)
    const consult=hold(p,cry,volunteer,iron,cross)
    hook.hand('right',hook.local(-.14,1.44,.29),consult)
    hook.hand('left',hook.local(.08,1.41,.51),peak(p,mutiny,leader,mercy),.91,.03)
    const extend=hold(p,mercy,claw,spark,dash)
    hook.hand('right',hook.local(-.178,1.14,.57),extend,.89,.89,vec(0,1,0))
    starkey.hand('right',starkey.local(-.31,1.49,.47),peak(p,rally,wait,cry),.09)
    starkey.hand('left',starkey.local(.26,1.96,.12),peak(p,please,swing,support),.88,.02)
    const shakeNear=hold(p,shake,claw,claw,help)
    const afraid=hold(p,leader,mercy,retreat,spark)
    const offered=starkey.local(-.27+.014*sin(t*23),1.14+.015*cos(t*31),.3)
      .lerp(hook.at('Hook point').add(vec(-.077,.059,-.073)),shakeNear)
    starkey.hand('right',offered,afraid,.14)
    starkey.hand('left',starkey.local(.21,1.18+.021*cos(t*29),.29),afraid,.28)
    const balance=hold(p,dash,jump,gun,dive)
    for (const k of [-1,1]) starkey.hand(k===1?'left':'right',starkey.local(.73*k,1.41+.25*k,.19),balance,.18)
    men.giant.hand('left',men.giant.local(.38,1.25,.49),peak(p,claw,help,alone),.18)
    const take=d.u(p,support,mutiny)
    const grip=smee.hand('right',sewingLight.clone().lerp(smee.local(-.26,1.22,.34),take)
      .lerp(offer,d.u(p,spark,sea)),d.u(p,swing,support))
    lamp.hang(t,p<support?sewingLight:grip,turn(.51,smee.yaw,take),
      .24*sin(4*t)*hold(p,mutiny,leader,claw,spark))
    tally(child.slightly,ease(t,d.phase(count)-.19,d.phase(count)),4)
    dagger(c)
  })
}

export function lanternVisit(c: Deck) {
  const {d,hook,peter,child,men,lamp,wendy,set}=c
  const {smee,cookson,mullins,noodler,sailor}=men
  d.s.view(1.26,-2.34,-1.91,.34,1.35)
  d.follow(hook,cookson)
  d.cue(44,'Make the offer to the rest with the politeness of a host passing a dish.')
  const dare=d.word(44,'other gentlemen','Turn the uninjured palm upwards. Nobody stirs.')
  const seize=d.word(44,'Seizing','Take the bail from Smee, who has not quite decided to let go.')
  const light=d.word(44,'lantern','Feel the weight settle; keep the light clear of the lace.')
  const threat=d.word(44,'raising his claw','Raise the other arm and allow the light to travel down the iron.')
  const myself=d.word(44,'myself','Lead with the flame; clear a path by sheer force of will.')
  const dash=d.word(44,'sped','Run for the open door, the burner swinging behind the hand.')
  const inCabin=d.word(44,'cabin','Hunch under the lintel. The light finds the two fallen men.')
  const five=d.word(45,'Five','Slightly prepares a fifth finger. There is no spoken number.')
  const wait=d.word(45,'longed','Peter steps to the light while Hook is looking into the wrong corner.')
  const wet=d.word(45,'wetted','A boy wets his lips outside. Inside Peter purses his at the flame.')
  const out=d.word(45,'ready','One puff. The light goes out and the bail slips out of Hook’s grip.')
  const stumble=d.word(45,'staggering','Catch the open leaf as the captain reels through the door backwards.')
  const empty=d.word(45,'without','The leaf swings shut after him; show the empty hand.')
  const blew=d.word(46,'blew out','Shield an imaginary light, then look at the fingers.')
  const echo=d.word(47,'Something','Mullins recoils as if it had brushed his own cheek.')
  const ask=d.word(48,'Cecco','Noodler sees that Hook is alone. Demand the name of the other man.')
  const dead=d.word(49,'dead','With one peremptory downward cut of the hand, dismiss both men.')
  const reluctant=d.word(50,'reluctance','One step back towards the door is as far as Hook can manage.')
  const mutter=d.word(50,'mutinous sounds','Close ranks. Now even Smee is watching the captain with suspicion.')
  const curse=d.word(50,'Cookson cried','Cookson leans forward, quite sure he knows the sign.')
  const extra=d.word(50,'one on board','Count round the circle, leaving one accusing finger in the air.')
  const last=d.word(51,'last','Mullins looks from the boarding ladder to Hook.')
  const tail=d.word(51,'tail','Look round the coat tails; Hook pulls them in out of reach.')
  const stare=d.word(52,'viciously','A different man moves forward, chin thrust out.')
  const wicked=d.word(52,'wickedest','Look him up and down. Make the accusation with the eyes.')
  const hookQ=d.word(53,'a hook','Cookson curls one finger alongside the proffered claw.')
  const doomed=d.word(53,'doomed','The cry runs back along the ranks, this time with no hesitation.')
  const cheer=d.word(53,'raising a cheer','The boys throw their linked wrists up together. Hook hears them.')
  const round=d.word(53,'swung round','The captain’s shoulders follow his head round to the prisoners.')
  const gleam=d.word(53,'lit up','The moment of invention: smooth the soiled collar and smile again.')
  const dark=d.phase(out)

  d.block((p,t) => {
    const close=t-d.phase(empty)
    set.door(1-ease(close,-.066,.53)+.056*peak(close,.53,.63,.78))
    const take=hold(p,dare,seize,light,threat)
    const run=hold(p,threat,myself,dash,inCabin)
    const stagger=hold(t,dark,dark+.21,d.phase(empty)+.1,d.phase(blew))
    const pale=hold(p,out,stumble,echo,dead)
    const lampAt=hold(p,seize,threat,wet,out)
    hook.route(p,[44,-1.94,-.66,west],[dare,-1.82,-.55,.13],[seize,-2.21,-.05,-.91],
      [threat,-2.21,-.05,-.91],[myself,-.74,1.68,.27],[dash,.16,5.78,.04],
      [inCabin,.18,7.92,-.07],[five,.17,9.16,-.46],[wait,.17,9.23,-.64],[out,.17,9.23,-.64],
      [stumble,-.27,8.61,-2.78],[empty,.16,6.91,2.91],[blew,-.31,5.91,2.91],
      [dead,-.42,5.65,-2.97],[reluctant,-.45,6.19,2.74],[mutter,-.45,5.81,-2.76],
      [curse,-.47,5.74,-2.52],[tail,-.41,5.62,2.66],[stare,-.42,5.34,-2.93],
      [hookQ,-.48,5.17,-2.56],[doomed,-.41,5.26,bow],[round,-.28,5.23,2.73],
      [gleam,-.18,5.11,2.31])
    hook.pose('brace',.66*stagger)
    hook.mood.bend = .074*take+.18*run+.2*stagger+.13*peak(p,ask,dead,reluctant)
    hook.mood.lean=.19*stagger*sin(6*t)
    hook.mood.tilt=.13*peak(p,44,dare,seize)+.17*pale
    hook.mood.lids=.68*peak(t,dark,dark+.1,dark+.44)
    hook.mood.pupil=2.93-.98*lampAt+.48*pale
    hook.mood.smile=.48*(1-d.u(p,dare,seize))+.75*d.u(p,round,gleam)
    hook.mood.brow=-.59*run+.48*pale-.41*peak(p,extra,wicked,doomed)+.43*d.u(p,cheer,round)
    hook.mood.grief=.51*pale+.19*hold(p,curse,tail,hookQ,round)
    hook.mood.flush=.73*peak(p,light,threat,myself)+.47*d.u(p,round,gleam)
    eyes(d,hook,t,smee,[dare,men.giant],[seize,offer],[threat,cookson],[myself,door],
      [inCabin,men.bill],[out,peter],[stumble,door],[blew,hook.local(.23,1.22,.47)],
      [echo,mullins],[ask,noodler],[reluctant,door],[mutter,cookson],[last,mullins],
      [stare,sailor],[hookQ,cookson],[cheer,child.slightly])
    peter.route(p,[44,-.56,10.33,2.6],[five,-.56,10.33,2.6],[wet,-.22,10.22,2.69],
      [out,-.22,10.22,2.69],[stumble,-.53,10.85,2.83],[empty,.37,11.83,-.13],
      [reluctant,.34,12.01,-.76],[tail,.27,11.68,-2.74],[gleam,-.17,10.67,.2])
    const puff=hold(t,dark-.394,dark-.07,dark+.16,dark+.43)
    peter.mood.bend=.102*puff
    peter.mood.pupil=3.37-1.74*hold(p,inCabin,wait,out,empty)
    peter.mood.lids=.32*puff
    peter.mood.round=.95*puff
    peter.mood.jaw=.24*puff
    peter.mood.smile=.43*peak(p,stumble,empty,blew)
    peter.pose('crouch',.51*hold(p,empty,blew,reluctant,tail))
    eyes(d,peter,t,door,[inCabin,vec(-.067,1.09,9.83)],[out,hook],[empty,vec(-.18,.71,12.33)],[tail,door])
    const faces = [mullins,noodler,cookson,sailor]
    for (const [i,k] of hands.entries()) {
      const a=men[k], [x,z]=deserted[k], [ex,ez]=mutineers[k]
      const gather=hold(p,reluctant,curse,doomed,gleam)
      const face=towards(ex,ez,-.45,5.45)
      if (k==='smee') {
        a.route(p,[44,x,z,2.19],[threat,x,z,2.19],[myself,-2.88,.66,1.55],[dash,-1.08,.72,.23],
          [inCabin,-.31,3.09,.38],
          [stumble,.26,5.95,-.23],[blew,ex,ez,[-.39,5.61]])
      } else {
        const start = towards(x,z,-1.94,-.66)
        const give = k==='sailor' || k==='giant' ? .63 : 0
        const dx = k==='sailor' ? -give : give
        a.route(p,[44,x,z,start],[seize,x,z,start],[threat,x+dx,z,[.12,4]],
          [inCabin,x+dx,z,[.18,7.6]],[blew,ex,ez,face],
          [curse,ex,ez,face],[round,ex,ez,face],[gleam,ex,ez,[2,1]])
        if (k==='cookson') {
          const press=hold(p,curse,wicked,hookQ,doomed)
          a.place(mix(a.x,-.987,press),mix(a.z,4.37,press),a.yaw)
        }
        if (k==='sailor') {
          const press=hold(p,tail,stare,wicked,hookQ)
          a.place(mix(a.x,-.58,press),mix(a.z,4.02,press),a.yaw)
          a.stride(1.44*press,sin(PI*press))
        }
      }
      a.mood.brow = -.52*gather+.35*peak(p,empty,blew,echo)
      a.mood.lean = .07*(i%2?1:-1)*gather
      a.mood.bend+=.16*peak(t-d.phase(doomed),-.43+i*.051,.06+i*.051,.78+i*.051)
      a.pose('argue',.44*gather,d.u(p,extra,doomed))
      eyes(d,a,t,hook,[inCabin,door],[stumble,hook],[mutter,faces[i%4]===a?hook:faces[i%4]],
        [extra,hook],[cheer,child.curly])
    }
    mullins.pose('brace',.88*peak(p,blew,echo,ask))
    mullins.mood.tilt=-.32*peak(p,last,tail,stare)
    cookson.mood.smile=.51*peak(p,wicked,hookQ,doomed)
    sailor.mood.nod=-.17*hold(p,tail,stare,wicked,hookQ)
    for (const [i,k] of boys.entries()) {
      const a=child[k], [x,z]=prisoners[k]
      const thrill=peak(t-d.phase(cheer),-.41+i*.037,.16+i*.037,.92+i*.037)
      a.route(p,[44,x,z,west],[dash,x,z,[.18,7.6]],[gleam,x,z,[-.45,5.45]])
      a.pose('jump',.61*thrill)
      a.pivot.position.y += .079*thrill
      a.mood.brow=.44*stagger
      a.mood.smile=.61*thrill
      a.mood.jaw=.7*thrill
      eyes(d,a,t,hook,[inCabin,door],[empty,hook],[curse,cookson],[wicked,sailor],[doomed,hook])
    }
    child.slightly.mood.round=.46*peak(p,wait,wet,out)
    child.slightly.mood.nod=-.17*peak(p,five,wet,out)
    child.slightly.mood.grief=.63*peak(p,out,stumble,blew)
    eyes(d,wendy,t,hook,[inCabin,door],[stumble,child.slightly],[curse,cookson],[round,hook])
  })

  d.contact((p,t) => {
    const reach=d.u(p,dare,seize), take=d.u(p,seize,light)
    const run=hold(p,threat,myself,dash,inCabin)
    const snuff=hold(t,d.phase(wait),d.phase(wet),dark,dark+.18)
    const lost=ease(t,dark+.095,dark+.63)
    const offered=offer.clone().lerp(hook.local(.31,1.28+.219*run,.459),take)
    const wick=peter.at('lips',0,-.019,.246)
    const target=offered.lerp(wick.add(vec(0,.267,0)),snuff)
    const letGo=d.u(p,light,threat)
    const give=smee.hand('right',target,1-letGo,.69*(1-letGo))
    const got=hook.hand('left',target,reach*(1-lost),.87*(1-lost))
    const bail=give.lerp(got,reach)
    if (lost) {
      // Fall from the last position at the wick, not the retreating hand.
      bail.lerp(snuffed,lost)
      bail.y+=.13*sin(PI*lost)
    }
    const glare=1-ease(t,dark-.098,dark)
    lamp.hang(t,bail,turn(turn(smee.yaw,hook.yaw,reach),-.46,lost),
      (.29*run*sin(t*6.32)+.18*peak(p,seize,light,threat))*(1-lost),glare,east*lost)
    hook.hand('right',hook.local(-.29,1.91,.33),hold(p,light,threat,myself,dash))
    hook.hand('left',handle(set),peak(p,out,stumble,empty),.48)
    hook.hand('left',hook.local(.23,1.26,.37),peak(p,empty,blew,echo),.19)
    hook.hand('left',hook.at('neck',.09,-.086,.17),peak(p,round,gleam,54),.42)
    hook.hand('right',hook.local(-.23,.94,.51),peak(p,ask,dead,reluctant))
    hook.hand('right',hook.local(-.22,1.21,.49),peak(p,wicked,hookQ,doomed))
    cookson.hand('left',cookson.local(.23,1.57,.31),peak(p,curse,extra,last),.91,.02)
    cookson.hand('left',hook.at('Hook point').add(vec(-.061,.045,-.064)),peak(p,wicked,hookQ,doomed),.87,.43)
    mullins.hand('right',mullins.at('head',-.119,.06,.12),peak(p,blew,echo,ask),.11)
    noodler.hand('right',noodler.local(-.32,1.37,.54),peak(p,echo,ask,dead),.18)
    tally(child.slightly,hold(p,inCabin,five,wet,stumble),4+.46*peak(p,five,wet,stumble))
    for (const [i,key] of boys.entries()) {
      const a=child[key], up=peak(t-d.phase(cheer),-.41+i*.037,.16+i*.037,.92+i*.037)
      for (const k of [-1,1]) a.hand(k<0?'right':'left',a.local(k*.13,1.88,.26),up,.76)
    }
    dagger(c)
  })
}
