import { ease, hold, mix, peak, vec, type Direction } from '../direction'
import { ashore, captain, iron } from './company'
import { droplets, east, mark, west, type Lagoon } from './waterline'

const { sin, cos, PI }=Math

export function questions(d: Direction,set: Lagoon) {
  const {hook,starkey,smee,lantern,wendy,peter}=captain(d,set)
  d.s.view(.88,6.44,1,.4,.69)
  d.guide(hook)
  const winner=mark(d,'A wonderful boy',true)
  const water=droplets(d,'Hook · the damp brow',26,8113)
  const beat=set.splash(), reply=set.splash()
  d.cue(90,'Leave Hook holding his breath in the curled palm a moment after the whisper.')
  const think=d.word(90,'intuitions','The eyes move before any other part of him. A thought, not hope yet.')
  const quick=d.word(90,'Suddenly','Look up as if he has recognised a rule of the nursery.')
  const play=d.word(90,'guessing game','Tilt the wrist: a question mark instead of a weapon.')
  const call=d.word(91,'Hook','Address his own name to the dark as courteously as possible.')
  const voice=d.word(91,'another voice','Hold a finger across the throat and offer it the question.')
  const game=d.word(92,'never resist','The boy hears a game in that intonation. Drop the heavy eyebrows.')
  const real=d.word(92,'own voice','Uncurl the imitation hook, breathe in high and answer as himself.')
  const have=d.word(92,'I have','A little leap with both shoulders. Wendy begins to understand.')
  const name=d.word(93,'another name','Tap a knuckle on his own chest. Two names for one man?')
  const ay=d.word(94,'Ay','Peter gives a nod for each syllable, fair warning of his good temper.')
  const vegetable=d.word(95,'Vegetable','Consider the tree with its broken fork. Turn the empty hand like a leaf.')
  const noLeaf=d.word(96,'No','Shake his head off the leaf, looking straight at the tree.')
  const mineral=d.word(97,'Mineral','Try the thing he knows is iron: a nail ringing off the bright point.')
  const noStone=d.word(98,'No','Peter’s lips barely part. Let the answer drop an inch.')
  const animal=d.word(99,'Animal','Find the pulse with the same two fingers.')
  const animalYes=d.word(100,'Yes','There is life. Peter shoots up and the two men start in different directions.')
  const man=d.word(101,'Man','Hook measures the height of a man beside his own head.')
  const noMan=d.word(102,'No','No man. Peter leans back so far the answer goes up into the sky.')
  const scorn=d.word(102,'scornfully','The look down the nose, long after the word has ended.')
  const boy=d.word(103,'Boy','Bring the same palm down by a foot and a half.')
  const boyYes=d.word(104,'Yes','With all his teeth. The captain takes a step in the right direction.')
  const ordinary=d.word(105,'Ordinary','A deliberately indifferent shrug, his men included in it.')
  const outrage=d.word(106,'No','Peter flings up his hands. An insult that needs no thinking about.')
  const wonderful=d.word(107,'Wonderful','The trap is laid in the tone, with a tiny bow to the voice.')
  const pain=d.word(108,'pain','Wendy shuts her eyes. She has the answer before he does.')
  const admit=d.word(108,'Yes','Say yes with no irony whatever. Thumbs to his own breast.')
  const england=d.word(109,'England','Look out to sea; even Starkey tries that distant bearing.')
  const noSea=d.word(110,'No','A laughing little dismissal to the west.')
  const here=d.word(111,'here','Reverse suddenly, indicating the ground they stand on.')
  const yes=d.word(112,'Yes','A low affirmative, just at water level. Smee stoops to hear where.')
  const lost=d.word(113,'puzzled','No further branch of the question. Hook tries to count backwards.')
  const ask=d.word(113,'You ask','Turn to his men, offering them the same question mark.')
  const wipe=d.word(113,'wiping','Use the back of the left hand. Leave the iron hanging free.')
  const pauses=d.word(114,'reflected','Smee raises a finger with a promising intake of breath.')
  const nothing=d.word(114,'think of a thing','The finger wilts before the sound comes out.')
  const regret=d.word(114,'regretfully','Smee apologises directly to the captain, not the voice.')
  const boast=d.word(115,'Can’t guess','Peter tries a crow with both elbows. Two small fans of water.')
  const again=d.word(115,'can’t guess','The second one is louder. Smee’s head comes up.')
  const crow=d.word(115,'crowed','Almost high enough to be seen, and delighted with himself.')
  const done=d.word(115,'give it up','Offer the game back to the three of them, then wait.')

  d.block((p,t)=>{
    const hand=1-ease(p,90,think), spark=peak(p,think,quick,play)
    const first=peak(p,voice,game,real), join=peak(p,game,have,name)
    const beam=peak(p,noStone,animalYes,man), size=hold(p,animalYes,man,scorn,boy)
    const outrageAt=peak(p,ordinary,outrage,wonderful)
    const unbearable=hold(p,wonderful,pain,admit,england)
    const vanity=peak(p,pain,admit,england)
    const insult=peak(p,man,noMan,scorn), stoop=peak(p,here,yes,lost)
    const blank=hold(p,yes,lost,ask,wipe)
    const hope=peak(p,wipe,pauses,nothing)
    const double=peak(p,regret,boast,again)+peak(p,boast,again,done)
    const big=peak(p,again,crow,done)
    hook.route(p,[90,-.408,.31,.41],[think,-.408,.31,.41],[quick,-.395,.32,east-.26],
      [play,-.213,.37,east],[name,-.103,.409,east-.32],[vegetable,.079,.489,east+.36],
      [mineral,.079,.489,east-.21],[animal,.134,.437,east],[scorn,.134,.437,east],
      [boyYes,.452,.47,east],[wonderful,.61,.46,east-.23],[admit,.61,.46,east-.23],
      [england,.491,.478,-.25],[noSea,.34,.43,west-.18],[here,.219,.378,east+.26],
      [lost,.183,.316,east],[ask,-.224,.34,west+.26],[wipe,-.463,.28,west+.34],
      [regret,-.463,.28,west+.34],[done,-.35,.32,east])
    smee.route(p,[90,-1.34,.9,east+.05],[game,-1.34,.9,east-.05],
      [animal,-1.12,.82,east],[man,-1.32,1.06,.88],[ordinary,-1.032,.97,east],
      [england,-1.032,.97,-.113],[here,-.833,.811,east+.47],
      [ask,-.844,.798,2.41],[pauses,-1.034,.808,2.241],
      [regret,-1.151,.86,2.283],[done,-1.34,.9,east+.05])
    starkey.route(p,[90,-1.66,-.26,east-.22],[mineral,-1.24,-.44,east-.25],
      [animal,-1.24,-.44,east],[animalYes,-1.39,-.58,1.97],
      [ordinary,-1.22,-.39,east],[england,-1.22,-.39,.62],
      [noSea,-1.22,-.39,-.28],[yes,-1.087,-.28,east],
      [ask,-1.087,-.28,.326],[pauses,-1.27,-.25,.16],[done,-1.66,-.26,east-.22])
    hook.mood.grief=.85*hand+.37*blank
    hook.mood.lids=.58*hand+.32*peak(p,vegetable,noLeaf,mineral)+.81*peak(p,ask,wipe,pauses)
    hook.mood.flush=.4*spark+.43*peak(p,outrage,wonderful,pain)+.37*blank
    hook.mood.smile=.28*spark+.19*join+.26*beam+.44*peak(p,outrage,wonderful,pain)
    hook.mood.brow=.76*spark+.44*first-.48*peak(p,man,noMan,boy)+.54*blank
    hook.mood.nod=.29*hand-.18*spark-.15*size+.31*peak(p,outrage,wonderful,pain)+.22*stoop
    hook.mood.lean+=-.12*peak(p,voice,game,real)+.08*peak(p,animalYes,man,noMan)
    hook.mood.bend=.28*hand+.27*first+.16*join+.094*beam-.1*size
      +.24*peak(p,scorn,boy,boyYes)+.31*peak(p,outrage,wonderful,pain)+.31*stoop
    hook.mood.tilt=.28*peak(p,have,name,ay)-.21*peak(p,yes,lost,ask)
    hook.mood.shake+=.041*blank*sin(11*t)
    hook.watch(p<quick?hook.local(.08,1.141,.33):p<vegetable?peter:p<noLeaf?vec(...set.fork):
      p<noStone?hook.local(-.17,1.18,.33):p<england?peter:p<here?vec(-17,.076,2):
        p<ask?peter:p<again?smee:peter)
    smee.mood.brow=.44*beam+.62*hope
    smee.mood.jaw=.34*hope+.26*beam
    smee.mood.bend=.16*join-.22*beam+.33*stoop+.19*peak(p,pauses,nothing,regret)
    smee.mood.grief=.61*peak(p,pauses,regret,crow)
    smee.mood.tilt=-.31*hope
    smee.mood.nod=.22*peak(p,nothing,regret,boast)
    smee.watch(p<ask?peter:p<again?hook:peter)
    starkey.mood.lean+=.17*beam
    starkey.mood.brow=-.51*peak(p,ask,pauses,regret)
    starkey.mood.tilt=.21*peak(p,boyYes,ordinary,outrage)
    starkey.watch(p>=england && p<here?vec(-19,.13,4):p>=ask && p<again?smee:hook)

    peter.pivot.position.y+=.121*join-.095*peak(p,mineral,noStone,animal)+.16*beam
      +.096*insult+.081*peak(p,boy,boyYes,ordinary)+.11*outrageAt+.184*vanity-.077*stoop+.174*big
    peter.mood.tilt+=.29*first-.22*peak(p,vegetable,noLeaf,mineral)+.15*peak(p,pain,admit,england)
    peter.mood.brow=-.47*hand-.77*outrageAt+.41*join
    peter.mood.nod+=.333*sin(4*PI*ease(p,ay,vegetable))*hold(p,name,ay,ay+.71,vegetable)
      -.36*insult-.24*peak(p,noMan,scorn,boy)+.33*peak(p,boy,boyYes,ordinary)
      -.29*vanity-.38*big+.22*stoop
    peter.mood.shake+=.41*sin(t*8)*peak(p,vegetable,noLeaf,mineral)
      -.09*peak(p,mineral,noStone,animal)+.43*peak(p,england,noSea,here)
    peter.mood.smile=.56*join+.4*beam-.17*insult+.7*vanity+.68*double
    peter.mood.bend-=.39*insult+.23*outrageAt+.31*big
    peter.mood.lids=.49*peak(p,noMan,scorn,boy)
    peter.mood.flush=.41*outrageAt+.36*vanity
    peter.watch(p<game?wendy:p<vegetable?hook:p<mineral?vec(...set.fork):hook)
    wendy.mood.grief=.19*join+.81*unbearable+.36*big
    wendy.mood.tears=.35*unbearable
    wendy.mood.lids=.96*unbearable
    wendy.mood.shake=.27*sin(4*t)*unbearable
    wendy.mood.nod=.32*unbearable
    wendy.mood.smile=.24*peak(p,animalYes,noMan,boy)
    wendy.watch(peter)
  })

  d.contact((p,t)=>{
    ashore(d,lantern,t)
    const throat=hook.at('neck',.062,-.031,.088)
    hook.hand('left',hook.at('lips',.023,-.021,.086),1-ease(p,90,think),.79)
    iron(hook,hook.local(-.236,1.48,.381),peak(p,quick,play,call),vec(0,1,0))
    hook.hand('left',throat,peak(p,call,voice,game),.62,.09)
    hook.hand('left',hook.at('chest',.048,.036,.182),peak(p,have,name,ay),.7)
    const tree=peak(p,ay,vegetable,noLeaf)
    hook.hand('left',hook.local(.15,1.77,.397),tree,.13,.04,vec(0,1,0))
    const proof=peak(p,noLeaf,mineral,noStone)
    iron(hook,hook.local(-.147,1.23,.285),proof,vec(0,1,0))
    hook.hand('left',hook.at('Hook point'),proof,.74,.13)
    hook.hand('left',throat,peak(p,noStone,animal,animalYes),.32,.14)
    const measure=hold(p,animalYes,man,boy,boyYes)
    hook.hand('left',hook.local(.39,mix(1.74,1.147,ease(p,scorn,boy)),.214),
      measure,.04,.01,vec(0,-1,0))
    hook.hand('left',hook.local(.492,1.324,.263),peak(p,boyYes,ordinary,outrage),.13,.04,vec(0,1,0))
    hook.hand('left',hook.local(.083,1.004,.551),peak(p,outrage,wonderful,pain),.24,.02,vec(0,1,0))
    hook.hand('left',hook.at('eyeL',0,.11,.068),peak(p,admit,england,noSea),.11)
    iron(hook,hook.local(-.27,.744,.33),peak(p,noSea,here,yes))
    hook.hand('left',hook.local(.337,1.144,.387),peak(p,lost,ask,wipe),.136)
    const wipeHand=hook.at('eyeL',mix(-.105,.09,ease(p,ask,wipe)),.057,.047)
    hook.hand('left',wipeHand,hold(p,ask,wipe,wipe+.07,pauses),.12,.03)
    water(hook.at('handL'),t-d.phase(wipe),.064,.29,.23,.23)
    const notion=peak(p,wipe,pauses,nothing)
    smee.hand('right',smee.at('head',-.141,.087,.064),notion,.82,.02)
    smee.hand('right',smee.local(-.288,1.042,.432),peak(p,pauses,nothing,regret),.19,.08,vec(0,1,0))
    starkey.hand('left',starkey.at('eyeL',.031,.111,.091),peak(p,admit,england,here),.06)
    peter.hand('right',peter.local(-.161,1.71,.28),hold(p,call,voice,real,have),
      mix(.94,.1,ease(p,game,real)),.38)
    for(const k of [-1,1]) {
      const side=k<0?'right':'left'
      peter.hand(side,peter.local(k*.372,1.81,.18),peak(p,ordinary,outrage,wonderful),.07)
      peter.hand(side,peter.at('chest',k*.098,.064,.143),peak(p,pain,admit,england),.72)
      const wing=peak(p,regret,boast,again)+peak(p,boast,again,done)
      peter.hand(side,peter.local(k*(.44+.08*cos(t*9)),1.52+.11*wing,.241),
        hold(p,regret,boast,crow,done),.28)
    }
    beat(3.41,.39,(t-d.phase(boast))/.96,.42)
    reply(3.31,.939,(t-d.phase(again))/.935,.46)
    winner.copy(peter.eye).lerp(wendy.eye,peak(p,wonderful,pain,admit))
  })
}
