import { ease, hold, peak, vec, type Direction } from '../direction'
import { company, course, fly, guides, indicate, sin, type Land } from './air'
import { sleeper } from './resistance'

/** Peter never conjures the actual man. Everything John learns about
 * Hook's missing hand he sees performed by a boy who has both of his. */
export function promise(d:Direction,set:Land) {
  const start=d.cue(d.start,'John overtakes Peter to ask a question, expecting a different answer.')
  const captain=d.word(69,'captain','Look towards the quarterdeck. John expects to be told a great deal.')
  const hook=d.word(70,'Hook','Peter loses the smile and the last inch of forward motion at once.')
  const stern=d.word(70,'very stern','Turn his whole chest, not just his head, towards John.')
  const james=d.word(71,'Jas.','John tries out the familiar abbreviation, astonished.')
  const ay=d.word(72,'Ay','A single curt nod. Leave a silence for Michael.')
  const cry=d.word(73,'cry','Michael screws up one eye first; Wendy draws his head in.')
  const gulps=d.word(73,'gulps','John’s throat works. He has to pull his collar away.')
  const mate=d.word(74,'Blackbeard’s','The boys’ private history of pirates begins with a whispered confidence.')
  const worst=d.word(74,'worst','Michael listens between sobs.')
  const barbecue=d.word(74,'Barbecue','John has to lean closer still to deliver the last comparison.')
  const him=d.word(75,'him','Nor does Peter dispute a word of it.')
  const big=d.word(76,'big','John measures a giant from his own toes.')
  const less=d.word(77,'not so big','Peter pushes down the supposed ceiling.')
  const mean=d.word(78,'mean','John checks the measurement again.')
  const bit=d.word(79,'bit of him','Peter indicates very little between finger and thumb.')
  const you=d.word(80,'You','An accusing forefinger; Peter is affronted by the disbelief.')
  const me=d.word(81,'me','Peter taps his own chest with the same emphasis.')
  const sorry=d.word(82,'disrespectful','John folds in the finger and ducks his head.')
  const right=d.word(83,'all right','The captain gives him leave to resume the interrogation.')
  const which=d.word(84,'what bit','John stops at the end of his patience.')
  const hand=d.word(85,'right hand','Frame the wrist with the other thumb and fingers.')
  const fight=d.word(86,'fight','John tries to fence without his own right hand.')
  const just=d.word(87,'just','An incredulous look at the attempt.')
  const left=d.word(88,'Left-hander','Try a left-handed guard instead.')
  const iron=d.word(89,'iron hook','Curl Peter’s right fingers together.')
  const claw=d.word(89,'claws','A descending rake, through empty air. John starts backwards.')
  const echo=d.word(90,'Claws','Try the shape of that hook on his own hand.')
  const call=d.word(91,'John','Peter calls him to attention. The imitation stops.')
  const yes=d.word(92,'Yes','The reply is much too familiar.')
  const correct=d.word(93,'Ay, ay','Show him precisely where the hand ought to be.')
  const salute=d.word(94,'sir','John copies the salute just under the brim.')
  const one=d.word(95,'one thing','Peter holds up one finger and no more.')
  const serve=d.word(95,'under me','The finger turns in towards Peter.')
  const must=d.word(95,'must you','Turn it out again to single out John.')
  const pale=d.word(96,'paled','John loses the colour the hard flying put into his cheeks.')
  const open=d.word(97,'open fight','The outline of the distant ship comes back into the gesture.')
  const mine=d.word(97,'leave him to me','Peter places a flat palm emphatically against his breast.')
  const word=d.word(98,'promise','John mirrors the gesture, this time without an order.')
  const loyal=d.word(98,'loyally','A small, unforced nod brings the two of them into line.')
  const {peter,wendy,john,michael,tink}=company(d)
  guides(d,john,peter)
  sleeper(d,set)
  const leader=course(d,[start,-.48,1.74,.39,1.13,.51,.14],[hook,-.66,1.7,.44,1.81,.34,.22],
    [stern,-.54,1.69,.56,1.31,.04,0],[cry,-.42,1.71,.57,.88,.23,.09],
    [barbecue,-.34,1.62,.64,1.16,.19,.17],[less,-.7,1.77,.46,1,.16,-.09],
    [me,-.34,1.81,.32,1.19,.28,.24],[hand,-.49,1.71,.44,.91,.19,-.12],
    [just,-.69,1.89,.12,1.34,.41,.13],[iron,-.57,1.94,.17,.93,.26,-.14],
    [claw,-.37,1.58,.48,1.19,.73,.22],[call,-.64,1.89,.51,1.04,.17,.13],
    [correct,-.59,1.78,.51,1.17,.13,.02],[must,-.58,1.82,.34,.98,.17,-.11],
    [open,-.94,1.89,-.37,2.39,.69,.21],[mine,-.93,1.82,-.46,.99,.33,-.14],
    [loyal,-1.07,1.86,-.54,.64,.22,.08])
  const brother=course(d,[start,.53,1.65,.31,-1.13,.67,-.17],[hook,.35,1.69,.64,-1.67,.28,.1],
    [james,.78,1.73,.83,-1.08,-.14,.28],[gulps,.66,1.59,.82,-1.53,.19,.08],
    [barbecue,.32,1.57,.76,-1.51,.41,-.11],[big,.59,1.83,.47,-1.14,.11,-.19],
    [you,.43,1.75,.5,-1.16,.61,-.16],[sorry,.87,1.52,.44,-1.32,.2,.14],
    [hand,.58,1.67,.59,-1.47,.4,-.19],[fight,.89,1.63,.73,-.66,.28,.34],
    [left,.47,1.62,.46,-1.22,.71,-.29],[iron,.71,1.68,.42,-1.37,.48,.09],
    [claw,1.27,1.81,.54,-1.21,-.19,.36],[echo,1.07,1.67,.41,-.64,.34,.17],
    [yes,.57,1.68,.53,-1.28,.59,-.21],[salute,.57,1.83,.65,-1.28,.03,.03],
    [serve,.36,1.76,.61,-1.06,.19,.08],[pale,.23,1.58,.58,-1.2,.13,.15],
    [mine,-.23,1.71,.46,-1.86,.42,-.16],[loyal,-.44,1.73,.56,-1.78,.25,-.09])
  const sister=course(d,[start,-1.37,1.66,-.53,.87,.53,.18],[ay,-1.13,1.58,-.87,1.67,.44,.13],
    [cry,-.91,1.6,-.82,1.19,.28,-.11],[worst,-.73,1.57,-.85,.98,.29,-.14],
    [just,-.91,1.64,-1.07,.71,.34,-.07],[echo,-.48,1.69,-1.24,.79,.43,.09],
    [one,.05,1.67,-.87,.74,.74,.24],[mine,.74,1.74,.06,-.46,.42,.14],
    [loyal,.53,1.69,.54,-.86,.32,-.09])
  const little=course(d,[start,-.62,1.39,-1.1,.41,.53,.17],[ay,-.44,1.49,-1.05,-.6,.31,.24],
    [cry,-.46,1.42,-.76,-1.09,.1,.02],[worst,-.32,1.37,-.84,-1.21,.14,.16],
    [just,-.32,1.42,-1.12,.31,.49,.14],[echo,.15,1.4,-1.37,.21,.14,.21],
    [one,.91,1.47,-.91,-.4,.76,-.13],[loyal,1.14,1.43,-.54,-.56,.55,-.1])
  const light=course(d,[start,.17,2.32,-.71,1.47,.53,-.21],[ay,1.54,1.92,-.14,-.31,.58,.14],
    [mate,1.06,2.27,-2.64,-2.19,1.29,.5],[big,-1.53,2.77,-1.52,-1.09,.63,-.32],
    [me,-.96,2.13,.69,.74,.61,-.16],[iron,-1.52,2.04,-.28,-2.46,.94,.36],
    [echo,-.37,2.68,-2.62,2.03,1.07,-.61],[correct,2.06,1.98,-.63,1.61,.81,.54],
    [one,1.64,2.37,1.26,-.64,.74,-.27],[mine,-1.48,2.03,.94,-1.39,1.19,.46],
    [loyal,-2.22,2.13,-.34,-2.91,.97,.19])
  d.block((p,t)=>{
    const order=hold(p,echo,call,correct,one)
    const fear=hold(p,ay,cry,worst,big), sob=.5+.5*sin(t*5.91)
    const halt=hold(p,captain,hook,stern,james)
    fly(peter,t,leader(t),.04,1,1-halt)
    fly(john,t+.48,brother(t),.52*(1-order),1,1-.8*order)
    fly(wendy,t+1.3,sister(t),.18)
    fly(michael,t+2.17,little(t),.31)
    fly(tink,t,light(t),.09)
    peter.watch(john,1-peak(p,pale,open,mine))
    peter.watch(vec(...set.muzzle),peak(p,pale,open,mine))
    peter.mood.smile=.35*(1-ease(p,captain,hook))+.24*peak(p,fight,just,left)
    peter.mood.brow=-.7*hold(p,captain,hook,stern,ay)-.44*peak(p,you,me,sorry)-.42*order
    peter.mood.nod+=.26*peak(p,james,ay,cry)+.15*peak(p,barbecue,him,big)
    peter.mood.tilt+=.26*peak(p,sorry,right,which)
    john.watch(vec(...set.watch),peak(p,start,captain,hook))
    john.watch(peter,ease(p,captain,hook))
    john.mood.smile=.14*(1-fear)
    john.mood.jaw=.45*peak(p,stern,james,ay)+.41*peak(p,cry,gulps,mate)
    john.mood.nod+=.29*peak(p,me,sorry,right)+.21*peak(p,word,loyal,d.end)
    john.mood.tilt+=.16*peak(p,less,mean,bit)
    john.mood.brow=.61*peak(p,bit,you,me)-.56*peak(p,must,pale,open)
    john.mood.flush=.37*(1-ease(p,must,pale))
    john.mood.grief=.37*peak(p,must,pale,mine)
    john.mood.lids=.54*peak(p,iron,claw,echo)
    michael.watch(wendy,fear)
    michael.watch(peter,1-fear)
    michael.mood.lids=.58*fear*sob
    michael.mood.jaw=.57*fear*sob
    michael.mood.bend+=.09*fear*sob
    michael.mood.grief=fear+.36*peak(p,iron,claw,yes)
    michael.mood.tears=hold(p,ay,cry,me,mine)
    wendy.watch(michael,hold(p,james,ay,him,big))
    wendy.watch(john,ease(p,big,less))
    wendy.mood.grief=.43*fear
    tink.watch(peter)
  })
  d.contact(p=>{
    const console=hold(p,ay,cry,worst,him)
    wendy.hand('left',michael.at('head',-.09,-.025,-.061),console,.26)
    michael.hand('right',wendy.at('armL'),console,.68)
    john.hand('right',john.at('neck',-.04,-.04,.083),peak(p,cry,gulps,mate),.83)
    john.hand('left',john.at('lips',.069,-.021,.093),hold(p,gulps,mate,barbecue,him),.24)
    const height=peak(p,him,big,less)+.72*peak(p,less,mean,bit)
    john.hand('left',john.local(.24,1.87,.26),height,.11)
    peter.hand('right',peter.local(-.19,1.56,.34),peak(p,big,less,mean),.08)
    peter.hand('left',peter.local(.16,1.44,.33),peak(p,mean,bit,you),.96,.63)
    indicate(john,'right',peter.at('chest'),peak(p,bit,you,me))
    peter.hand('right',peter.at('chest',-.02,.04,.123),peak(p,you,me,sorry),.81,.18)
    const wrist=hold(p,which,hand,fight,just)
    peter.hand('right',peter.local(-.084,1.5,.39),wrist,.24)
    peter.hand('left',peter.at('handR',.014,.019,0),wrist,.75)
    john.hand('right',john.local(-.19,1.07,-.18),hold(p,hand,fight,just,left),.7)
    john.hand('left',john.local(.15,1.33,.49),peak(p,just,left,iron),.84)
    const rake=d.u(p,iron,claw)
    peter.hand('right',peter.local(-.32+.44*rake,1.65-.63*rake,.38),
      hold(p,left,iron,claw,echo),.98,.86)
    john.hand('right',john.local(-.14,1.41,.39),peak(p,claw,echo,call),.93,.8)
    peter.hand('right',peter.at('head',-.119,.065,.063),peak(p,yes,correct,salute),.09)
    john.hand('right',john.at('head',-.121,.057,.084),hold(p,correct,salute,one,serve),.07)
    peter.hand('left',peter.local(.24,1.69,.26),peak(p,salute,one,serve),.88,.03)
    peter.hand('left',peter.at('chest',.04,.04,.11),peak(p,one,serve,must),.73,.06)
    indicate(peter,'left',john.at('chest'),peak(p,serve,must,pale))
    indicate(peter,'right',vec(...set.watch),peak(p,pale,open,mine))
    peter.hand('right',peter.at('chest',-.038,.03,.115),hold(p,open,mine,word,d.end),.14)
    john.hand('right',john.at('chest',-.035,.04,.124),ease(p,mine,word),.17)
  })
}
