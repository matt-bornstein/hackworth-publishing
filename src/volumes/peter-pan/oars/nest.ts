import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import { seaLevel } from '../lagoon'
import { afloat } from '../tides/navigation'
import { nest } from '../tides/nest'
import { captain, float, hush, inBoat, iron, lanternAt, shoes, seat } from './company'
import { droplets, west, type Lagoon } from './waterline'

const { sin,cos }=Math

export function mother(d: Direction,set: Lagoon) {
  const c=captain(d,set)
  const {boat,hook,starkey,smee,lantern,peter,wendy}=c
  const home=nest(d.s), bird=animal(d.s,'never')
  const wash=set.wake(), first=set.splash(), second=set.splash()
  const tear=droplets(d,'A drop flung away with the memory',9,8543)
  d.s.view(-4.81,5.69,-4.84,.57,.51)
  d.guide(hook)
  d.guide(home.root,'A mother',true,.486)

  d.cue(47,'The breath catches a fourth time, but this time words come out.')
  const burst=d.word(47,'passionately','Lift the head, leaving the weight on the iron for a beat.')
  const gone=d.word(48,'game’s up','Bite down on the news; fling the hand out on the last word.')
  const word=d.word(48,'mother','Leave both men leaning into the terrible word.')
  const pride=d.word(49,'swelled','Wendy rises to the shoulder seams, pleased in spite of herself.')
  const evil=d.word(50,'evil day','Starkey turns his hat away as though it ought to come off.')
  const what=d.word(51,'What’s a mother','Smee peers round his spectacles, waiting for an explanation.')
  const shock=d.word(52,'shocked','Her answer is out before Peter can stop it.')
  const know=d.word(52,'doesn’t know','Point at the one man who has succeeded in disarming Wendy.')
  const pet=d.word(52,'pet pirate','Pity wins. Peter’s hand is already under her arm.')
  const pull=d.word(53,'pulled','Duck hard, taking Wendy with him.')
  const below=d.word(53,'water','Lose the two faces in one spreading ring.')
  const leap=d.word(53,'started up','Spring off the thwart; check the roll with the feet.')
  const listen=d.word(53,'What was that','Throw the question into the place the children have just vacated.')
  const lamp=d.word(54,'raising','Starkey hoists the lantern above the others’ heads.')
  const seek=d.word(54,'waters','Sweep the beam back along the wash under the lee rail.')
  const something=d.word(54,'strange sight','The near glimmer moves independently of its reflection.')
  const reeds=d.word(54,'the nest','Follow the floating rushes. The bird scarcely raises her head.')
  const reveal=d.word(54,'Never bird','She turns one eye into the beam, then shelters the eggs from it.')
  const see=d.word(55,'See','Hook opens his good palm. Everyone looks where he points.')
  const answer=d.word(55,'that is a mother','Say it to Smee but keep watching the little craft.')
  const lesson=d.word(55,'What a lesson','His expression softens; the left hand, still extended, goes slack.')
  const eggs=d.word(55,'her eggs','She snuggles back onto the eggs that made his point for him.')
  const no=d.word(55,'No.','Hook shakes his head once and stops, surprised.')
  const breakAt=d.word(56,'break','The captain cannot quite swallow. He loses sight of the adult faces.')
  const recall=d.word(56,'innocent days','Rock an absent child for the length of a dash.')
  const brush=d.word(56,'brushed away','Wipe under one eye with the back of the hook, then flick outward.')
  const impressed=d.word(57,'impressed','Smee leans over until the stern dips under his weight.')
  const pass=d.word(57,'borne past','A second look over the shoulder; this time he finds the bird for himself.')
  const spying=d.word(57,'suspicious','Starkey shuts an eye and pursues her with his light.')
  const danger=d.word(57,'help Peter','An ill-chosen name. The hook drops like a plummet.')
  const wince=d.word(58,'winced','A pinch at the eyes, then he says yes to his own fear.')
  const fear=d.word(58,'haunts me','Lose the craft in the dark; leave a hollow in the shoulders.')

  d.block((p,t)=>{
    const startle=hold(p,pull,leap,listen,lamp)
    const affection=hold(p,see,lesson,recall,brush)
    const shame=peak(p,recall,brush,impressed)
    const look=hold(p,listen,something,pass,fear)
    const leaning=hold(p,brush,impressed,pass,spying)
    const rising=d.u(p,below,leap)
    const sea=seaLevel(d.v,p)
    float(boat,t,sea-.018*startle,-5.04,0,-.036*leaning,.077*startle+.033*leaning)
    inBoat(c,1-rising)
    hook.pivot.rotateY(-1.32*look-.47*startle)
    hook.mood.bend=.34*(1-ease(p,47,gone))-.17*peak(p,burst,gone,word)
      +.24*affection+.11*look+.31*ease(p,danger,fear)
    hook.mood.twist=-.53*startle+.14*shame
    hook.mood.brow=-.63*peak(p,burst,gone,word)-.78*startle+.31*affection
    hook.mood.grief=.84*(1-ease(p,47,burst))+.28*affection+.58*peak(p,no,recall,brush)
      +.73*ease(p,danger,wince)
    hook.mood.lids=.37*peak(p,breakAt,recall,brush)+.93*shame+.81*peak(p,danger,wince,fear)
    hook.mood.flush=.35*startle+.17*shame
    hook.mood.shake=.28*peak(p,eggs,no,breakAt)
    hook.mood.nod=.19*peak(p,answer,lesson,eggs)+.13*shame+.19*ease(p,danger,fear)
    hook.mood.tears=.76*peak(p,breakAt,recall,brush)
    hook.mood.tilt=.22*peak(p,lesson,eggs,no)-.27*peak(p,danger,wince,fear)
    hook.mood.smile+=.29*peak(p,no,breakAt,brush)
    smee.pivot.rotateY(-1.89*leaning)
    smee.mood.bend=.36*peak(p,evil,what,shock)+.46*leaning
    smee.mood.tilt=.48*peak(p,evil,what,know)
    smee.mood.brow=.68*peak(p,word,what,know)
    smee.mood.jaw=.27*peak(p,seek,reeds,see)+.39*leaning
    starkey.pivot.rotateY(.84*look)
    starkey.mood.grief=.72*peak(p,word,evil,what)
    starkey.mood.twist=-.49*peak(p,pride,evil,what)
    starkey.mood.lean=.24*hold(p,listen,lamp,reveal,see)
    starkey.mood.brow=-.61*hold(p,pass,spying,danger,wince)
    starkey.mood.lids=.42*peak(p,pass,spying,danger)

    const proud=peak(p,word,pride,what), taken=hold(p,what,shock,know,pet)
    wendy.pivot.position.y+=.13*proud+.07*taken
    wendy.mood.smile=.78*proud+.49*peak(p,know,pet,pull)
    wendy.mood.nod-=.27*proud
    wendy.mood.jaw=.53*taken
    wendy.mood.brow=.74*taken
    peter.mood.brow=-.76*peak(p,know,pet,below)
    peter.pivot.rotateY(.92*peak(p,know,pull,below))
    const disappear=d.u(p,pull,below)
    hush(peter,disappear)
    hush(wendy,ease(disappear,.12,1))
    wendy.watch(smee)
    peter.watch(wendy)
    first(3.34,.69,(t-d.phase(pull)-.31)/1.54,.72)
    second(3.47,1.13,(t-d.phase(pull)-.57)/1.66,.66)

    // The nest floats along the illuminated side of the hull and past
    // its stern. The mother and both eggs are passengers in that frame.
    const current=d.u(p,54,pass), out=d.u(p,pass,59)
    const x=mix(-3.38,-6.65,current)-5.85*out
    const z=1.51+.08*cos(.51*t)+.13*current
    const yaw=west-.43-.24*sin(.31*t)
    const close=hold(p,something,reveal,eggs,no)
    afloat(home.root,x,sea,z,yaw,t)
    home.root.visible=bird.root.visible=p>=54
    bird.root.position.copy(point(home.root,0,.12,0))
    bird.root.rotation.copy(home.root.rotation)
    bird.sample({phase:t,crouch:1,turn:.51*peak(p,seek,something,reveal)-.19*close,
      pitch:.39*close+.25*peak(p,lesson,eggs,no),sleep:.46*peak(p,lesson,eggs,no)})
    wash(x,z,west,p>=54?.19+.36*out:0,1.09)
    hook.watch(p<leap?starkey:p<something?peter:home.root,1-.84*peak(p,no,recall,brush))
    smee.watch(p<something?hook:bird.root)
    starkey.watch(p<seek?hook:p<danger?home.root:hook)
  })

  d.contact((p,t)=>{
    shoes(smee,.143,.37,.045-seat(smee))
    if(p<below) shoes(hook,.167,.447,.045-seat(hook))
    const answerHim=hold(p,see,answer,lesson,eggs)
    const memory=peak(p,breakAt,recall,brush), strike=peak(p,recall,brush,impressed)
    const keep=hold(p,know,pet,pull,below)
    wendy.hand('right',wendy.local(-.18,1.68,.35),peak(p,shock,know,pet),.81,.03)
    peter.hand('left',wendy.at('armR'),keep,.84)
    hook.hand('left',hook.local(.23,1.39,.38),peak(p,47,gone,word),.08)
    hook.hand('left',hook.local(.24,1.12,.552),answerHim,.57,.04)
    hook.hand('left',hook.local(-.036,1.04,.282),memory,.23,.15)
    iron(hook,hook.at('lips',-.049,-.053,-.041),1-ease(p,47,burst),vec(.87,.16,-.63))
    iron(hook,hook.at('eyeR',-.036,-.042,.071),strike,vec(1,0,-.23))
    hook.hand('right',hook.local(-.52,1.26,.39),peak(p,brush,56.92,impressed))
    smee.hand('left',smee.at('eyeL',0,-.036,.062),peak(p,evil,what,shock),.42,.12)
    const rail=point(boat.root,-.62,.493,-1.61)
    smee.hand('right',rail,hold(p,brush,impressed,pass,spying),.63)
    const height=hold(p,listen,lamp,seek,see)+.38*peak(p,pass,spying,danger)
    const hand=starkey.hand('left',starkey.local(.25,1.17+.684*height,.328),1,.94)
    const beam=hook.at('chest').lerp(vec(-4.36,-.32,1.98),d.u(p,listen,lamp))
    const tracking=hold(p,lamp,something,danger,fear)
    beam.lerp(bird.root.position,tracking)
    beam.lerp(hook.at('chest'),d.u(p,danger,fear))
    lanternAt(lantern,hand,beam,t,1,.31+.69*tracking)
    tear(hook.at('Hook point'),t-d.phase(brush),.028,.157,.45,.29)
  })
}
