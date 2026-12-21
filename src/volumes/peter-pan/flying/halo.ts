import { Quaternion } from 'three'
import { ease, hold, peak, vec, type Direction, type Performer } from '../direction'
import { axis, company, cos, course, fly, guides, indicate, into, PI, sin, tau, type Course, type Land } from './air'
import { transfer, tucked } from './topper'
import { haloLight } from './wake'

/** She has to fly *to* the moving sleeve. Land on the front of the
 * upper arm and gather a fold in both tiny hands; no invisible handle. */
function pinch(tink:Performer,friend:Performer,amount:number,close:number) {
  if (!amount) return
  const patch=friend.at('armR').lerp(friend.at('elbowR'),.32).add(axis(friend,0,0,.032))
  const face=new Quaternion().setFromAxisAngle(vec(0,1,0),PI)
  tink.pivot.quaternion.slerp(face,amount)
  const shoulders=tink.at('armR').lerp(tink.at('armL'),.5)
  tink.pivot.position.addScaledVector(patch.clone().add(vec(0,.011,.041)).sub(shoulders),amount)
  for (const s of [-1,1]) {
    const touch=patch.clone().add(vec(s*(.009-.005*close),0,.002*close))
    tink.hand(s>0 ? 'right' : 'left',touch,amount,.29+.59*close,.24+.63*close,vec(-s,0,0))
  }
}

export function halo(d:Direction,set:Land) {
  const start=d.cue(d.start,'Reassemble the four in the moving light. Wendy is the first to relax.')
  const distinguish=d.word(99,'distinguish','The faces appear in turn, each just after the last one has gone dark.')
  const round=d.word(99,'round and round','Tink cannot throttle back. She spends the excess speed on a circle.')
  const halo=d.word(99,'a halo','The rim of light almost catches its own tail.')
  const like=d.word(99,'liked it','Wendy tries to keep up with the light with her eyes.')
  const cost=d.word(99,'drawbacks','Peter interrupts her delight by indicating the ship.')
  const tells=d.word(100,'tells me','Listen to Tink in passing; she has seen them on deck.')
  const gun=d.word(100,'Long Tom','Follow the line from the muzzle to the ring.')
  const big=d.word(101,'big gun','John knows exactly how big it is.')
  const light=d.word(102,'her light','Peter draws a bright circle with one finger.')
  const fire=d.word(102,'let fly','Fling the finger through the middle of the ring.')
  const callW=d.word(103,'Wendy','Michael cries towards his sister.')
  const callJ=d.word(104,'John','She turns and passes the fear to John.')
  const callM=d.word(105,'Michael','His answer goes back round to the youngest.')
  const all=d.word(106,'at once','All three hands point out of the ring together.')
  const no=d.word(106,'refused','Peter puts himself between Tink and the hands.')
  const lost=d.word(107,'lost the way','He points down the empty flight lane and squares his shoulders.')
  const afraid=d.word(107,'rather frightened','Tink closes the circle a little.')
  const byHerself=d.word(107,'by herself','Peter extends one arm to shelter her on the near circuit.')
  const breakOff=d.word(108,'broken','The ring loses a piece: the light comes right down to his sleeve.')
  const caress=d.word(108,'loving little pinch','Gather a fold of leaf in two small hands and squeeze gently.')
  const please=d.word(109,'begged','Wendy offers an alternative with her hands like a shutter.')
  const out=d.word(109,'put out','Close the palms, leaving a little light between.')
  const cannot=d.word(110,'can’t put','Peter separates his hands to show that it cannot be done.')
  const stars=d.word(110,'stars','He closes his eyes for an instant and tips back towards the stars.')
  const sleep=d.word(111,'sleep at once','John illustrates his command by resting his cheek on both hands.')
  const sleepy=d.word(112,'she’s sleepy','Peter looks at the least sleepy creature in the world.')
  const two=d.word(113,'two things','John raises two fingers and counts the fairy’s deficiencies.')
  const sting=d.word(114,'a pinch','Tink catches the outside of his arm sharply.')
  const hurt=d.word(114,'not a loving','John’s shoulder jumps and he rubs the smarting sleeve.')
  const pocket=d.word(115,'a pocket','Peter feels along the edge of the leaves.')
  const nowhere=d.word(115,'not a pocket','Four unsuccessful searches: side seams, hem, collar, back.')
  const idea=d.word(116,'happy idea','He looks above John’s head; John’s hand goes up to protect the hat.')
  const hat=d.word(116,'John’s hat','Hook the left fingers under the front welt; lift it clear.')
  const agree=d.word(117,'agreed','The fairy consents, but only after a little hesitation.')
  const accept=d.word(117,'carried in the hand','Turn the crown down under Tink. She folds her wings and steps in.')
  const inside=d.word(117,'John carried','John supports the weight; Tink is below the rolled brim.')
  const hope=d.word(117,'carried by Peter','She looks back at the carrier she had hoped for.')
  const take=d.word(117,'took the hat','After a bump against his knee, Wendy catches the opposite welt.')
  const knee=d.word(117,'against his knee','John shows her where it struck; she carries it well clear of her legs.')
  const harm=d.word(117,'mischief','Wendy holds it steady with extraordinary care.')
  const debt=d.word(117,'obligation','Tink sits small and furious in the borrowed darkness.')
  const {peter,wendy,john,michael,tink}=company(d)
  guides(d,wendy,john)
  const captain=course(d,[start,-1.07,1.86,-.54,.64,.22,.08],[round,-1.21,1.69,-.51,1.43,.54,-.12],
    [cost,-.86,1.84,-.17,1.39,.22,.14],[gun,-.91,1.66,-.68,2.61,.74,.19],
    [light,-1.16,1.72,-.34,.94,.37,-.13],[callM,-.91,1.76,-.41,.54,.31,.06],
    [no,-.94,1.88,.1,.81,.21,.24],[afraid,-1.24,1.79,-.24,.67,.43,-.21],
    [caress,-1.16,1.84,-.11,.24,.23,.09],[cannot,-1.19,1.8,-.45,1.02,.32,.18],
    [stars,-.87,1.75,-.62,1.12,-.17,.06],[two,-1.22,1.7,-.46,1.13,.29,-.21],
    [pocket,-1.17,1.81,-.31,.12,.43,.09],[hat,-1.07,1.73,-.18,.74,.53,.27],
    [inside,-1.18,1.8,-.32,1.27,.32,.13],[debt,-1.4,1.73,-.76,1.42,.74,-.23])
  const brother=course(d,[start,-.44,1.73,.56,-1.31,.25,-.09],[halo,-.43,1.76,.84,.83,.27,-.18],
    [gun,-.28,1.73,.69,-1.91,.51,.09],[big,-.39,1.81,.71,-1.26,-.11,.18],
    [callJ,-.29,1.67,.89,1.27,.34,-.06],[all,-.27,1.79,.48,-1.54,.62,.23],
    [lost,-.31,1.66,.81,-1.16,.25,.14],[caress,-.28,1.63,.61,-1.92,.47,-.11],
    [sleep,-.31,1.69,.73,.31,.21,-.13],[two,-.35,1.7,.77,-.21,.18,.06],
    [sting,-.32,1.65,.71,.18,.24,.08],[hurt,-.18,1.92,.49,.47,.31,-.26],
    [nowhere,-.38,1.76,.69,-.13,.21,.19],[hat,-.44,1.68,.51,.11,.09,-.03],
    [inside,-.47,1.73,.59,.13,.19,-.06],[hope,-.44,1.7,.62,.12,.31,-.1],
    [take,-.43,1.72,.57,.11,.09,-.04],[knee,-.59,1.61,.36,-.34,.29,-.27],
    [debt,-.49,1.59,.63,.67,.58,.21])
  const sister=course(d,[start,.53,1.69,.54,-.86,.32,-.09],[distinguish,.48,1.57,.61,-.14,.44,.09],
    [like,.5,1.78,.62,-.36,.11,-.04],[gun,.57,1.67,.38,2.64,.61,-.31],
    [fire,.57,1.72,.7,-1.66,.34,-.18],[callW,.39,1.66,.48,1.91,.23,.08],
    [callJ,.41,1.64,.55,-.93,.54,.13],[no,.34,1.57,.82,-1.39,.42,-.17],
    [please,.44,1.51,.67,-1.19,.26,.03],[stars,.52,1.76,.54,-1.58,-.03,-.19],
    [hurt,.47,1.53,.72,-.93,.46,.09],[hat,.56,1.67,.38,-1.24,.35,-.13],
    [inside,.49,1.59,.56,-.81,.44,.13],[take,.37,1.67,.57,-.21,.18,.05],
    [harm,.57,1.69,.61,.24,.26,-.08],[debt,.59,1.73,.43,.21,.48,.11])
  const little=course(d,[start,1.14,1.43,-.54,-.56,.55,-.1],[halo,1.12,1.52,-.43,-.84,.34,.19],
    [big,1.36,1.36,-.59,2.8,.72,-.31],[callW,1.12,1.51,-.1,-1.04,.69,.23],
    [all,1.09,1.53,-.42,-1.42,.48,-.09],[caress,.99,1.42,-.46,-1.19,.62,.08],
    [sleep,.97,1.49,-.16,-.22,.31,.06],[pocket,1.31,1.36,-.41,-1.14,.55,.19],
    [agree,1.13,1.31,-.25,-.85,.62,-.18],[debt,1.34,1.52,-.56,-.79,.43,-.04])
  const first=d.phase(caress), second=d.phase(sting)
  // Choose a full number of turns plus the bearing between the two
  // shoulders. Tink need not cut through the other children to get there.
  const speed=(tau*Math.round((second-first)/3.48)-1.22)/(second-first)
  const orbit=(t:number):Course=>{
    const angle=PI+(t-first)*speed
    const radius=2.13-.31*peak(t,d.phase(lost),d.phase(afraid),d.phase(byHerself))
    return [radius*cos(angle),2+.21*sin(angle+.23)+.079*sin(4.23*t),
      .06+radius*.89*sin(angle),-angle,1.17+.13*sin(t),.49]
  }
  const final=course(d,[nowhere,-1.48,2.27,-.42,1.17,.79,-.06],[idea,-.83,2.48,-.12,.39,.37,.17],
    [hat,-.26,2.31,.64,-1.02,.24,-.36],[agree,-.05,2.48,.92,-1.77,.46,.13],
    [accept,-.11,2.01,.97,-2.36,.19,-.11],[inside,-.14,1.62,.93,-2.7,.04,.11])
  const stroke=haloLight(d,t=>{const [x,y,z]=orbit(t);return vec(x,y,z)},tau/speed)
  const land=(t:number)=>hold(t,first-1.17,first-.13,first+.25,first+1.16)
  const dart=(t:number)=>hold(t,second-.49,second-.05,second+.15,second+.6)
  d.block((p,t)=>{
    const aboard=d.u(p,accept,inside), dark=ease(aboard,.62,.94)
    fly(peter,t,captain(t),.05)
    fly(john,t+.37,brother(t),.49-.43*hold(p,idea,hat,take,knee))
    fly(wendy,t+.75,sister(t),.26)
    fly(michael,t+1.1,little(t),.67)
    const fold=ease(t,d.phase(idea)-.66,d.phase(idea))
    const hover=into(orbit(t),final(t),fold)
    const descend=land(t)+dart(t)
    hover[4]*=1-.91*descend
    hover[5]*=1-descend
    fly(tink,t,hover,.06,1-tucked(aboard),0)
    tink.pose('sit',tucked(aboard))
    tink.mood.glow=(1-dark)*(1.35-.43*peak(p,lost,afraid,byHerself))
    tink.mood.smile=.86*land(t)
    tink.mood.brow=-.87*dart(t)-.71*d.u(p,hope,debt)
    tink.mood.grief=.43*peak(p,lost,afraid,byHerself)
    tink.watch(peter,land(t)+peak(p,inside,hope,take))
    tink.watch(john,dart(t))
    stroke(t,hold(p,start,round,pocket,nowhere)*(1-descend))
    const circle=hold(p,start,distinguish,like,cost)
    for (const a of [john,michael,wendy]) {
      a.watch(tink,circle)
      a.watch(vec(...set.muzzle),peak(p,tells,gun,light))
      a.watch(peter,hold(p,callM,all,byHerself,breakOff))
      a.mood.grief=.57*hold(p,big,fire,no,caress)
      a.mood.jaw=.27*peak(p,fire,callW,all)
      a.mood.pupil+=.36*dark
    }
    michael.watch(wendy,peak(p,fire,callW,callJ))
    wendy.watch(john,peak(p,callW,callJ,callM)+hold(p,idea,hat,take,knee))
    john.watch(michael,peak(p,callJ,callM,all))
    wendy.mood.smile=.66*peak(p,distinguish,like,cost)+.19*peak(p,knee,harm,debt)
    wendy.mood.brow=.44*peak(p,caress,please,cannot)
    wendy.watch(peter,peak(p,caress,please,stars))
    wendy.watch(wendy.local(-.27,1.04,.38),ease(p,take,harm))
    john.watch(peter,peak(p,sleep,sleepy,two))
    john.watch(tink,peak(p,nowhere,agree,inside))
    john.mood.lids=peak(p,stars,sleep,sleepy)+.81*dart(t)
    john.mood.tilt+=.46*peak(p,stars,sleep,sleepy)
    john.mood.brow=-.69*peak(p,sleepy,two,sting)
    john.mood.grief+=.68*dart(t)+.4*peak(p,take,knee,harm)
    peter.mood.shake+=.27*peak(p,all,no,lost)
    peter.mood.smile=.59*land(t)+.67*peak(p,nowhere,idea,agree)
    peter.mood.lids=peak(p,cannot,stars,sleep)
    peter.watch(tink,peak(p,cost,tells,gun)+peak(p,sleep,sleepy,two))
    peter.watch(john,hold(p,nowhere,idea,inside,take))
  })
  d.contact((p,t)=>{
    indicate(peter,'right',vec(...set.muzzle),hold(p,like,cost,tells,big))
    const arc=tau*d.u(p,big,fire)
    peter.hand('left',peter.local(.21+.23*cos(arc),1.39+.24*sin(arc),.31),peak(p,big,light,fire),.73,.05)
    indicate(peter,'left',vec(4,3,2),peak(p,light,fire,callW))
    for (const a of [john,wendy,michael]) indicate(a,'right',vec(-5,3,-3),peak(p,callM,all,no))
    peter.hand('right',peter.local(-.51,1.34,.19),peak(p,lost,byHerself,breakOff),.09)
    for (const s of [-1,1]) {
      const hand=s<0 ? 'right' : 'left'
      const shut=peak(p,please,out,cannot)
      wendy.hand(hand,wendy.local(s*(.21-.16*shut),1.36,.36),hold(p,caress,please,out,cannot),.25)
      peter.hand(hand,peter.local(s*.46,1.31,.27),peak(p,out,cannot,stars),.21)
      john.hand(hand,john.at('head',-.147-.047*s,-.056,.044),peak(p,stars,sleep,sleepy),.13)
    }
    indicate(john,'left',vec(.4,3,-.15),peak(p,sleepy,two,sting))
    john.part('f31L').rotateX(-.54*peak(p,sleepy,two,sting))
    pinch(tink,peter,land(t),peak(t,first-.12,first,first+.28))
    pinch(tink,john,dart(t),peak(t,second-.07,second,second+.16))
    john.hand('left',john.at('armR').lerp(john.at('elbowR'),.32),peak(p,sting,hurt,pocket),.52)
    const search=peak(p,hurt,pocket,nowhere)
    peter.hand('left',peter.at('waist',.169,-.06,.051),search,.56)
    wendy.hand('left',wendy.at('hips',.19,-.09,.08),peak(p,pocket,nowhere,idea),.79)
    john.hand('right',john.at('neck',-.04,-.06,.08),peak(p,pocket,nowhere,idea),.51)
    michael.hand('right',michael.at('hips',-.16,0,-.12),peak(p,pocket,nowhere,idea),.68)
    indicate(peter,'left',john.at('head'),peak(p,nowhere,hat,agree))
    john.hand('right',john.at('calfL',-.02,0,.052),peak(p,take,knee,harm),.43)
  })
  transfer(d,john,wendy,tink,idea,hat,agree,accept,inside,take)
}
