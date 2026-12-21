import { Group } from 'three'
import { east, eyes, west } from '../cabin/company'
import { clamp, ease, hold, mix, peak, point, vec, type Performer } from '../direction'
import type { Fight } from './company'
import { exchanges, footwork } from './measure'
import { edge, grasp, plant, type Foot } from './rig'
import { between, fall, oppose, pinned, released, touch, wield } from './steel'

const { sin, cos, max } = Math
export const front = 1.598, rear = .282, sole = .0305
export function spare(b: Performer) {
  return {grip:vec(b.x-.343,.965,b.z-.163),q:edge(vec(-.94,.236,.15),'right',-.25)}
}

function guard(a: Performer, lead: Foot, heel: Foot, weight: number, yaw: number, lift = 0) {
  a.place(mix(heel.x,lead.x,weight),mix(heel.z,lead.z,weight),yaw,lift)
}

/** XV:71–78. Opposed lead feet: from the mast both weapon hands are in
 * the light. James fences off the left boot. Peter can leave the deck,
 * but repeatedly chooses to come back to it to gain the last inch. */
export function duel({d,peter:b,hook:h,child,rapier,sword}: Fight) {
  d.s.view(.11,-2.79,.08,0,1.15)
  const crossing = new Group()
  crossing.name = 'The engagement'
  d.s.live.add(crossing)
  d.guide(b)
  d.guide(crossing,'A matter of reach',true,.24)

  d.cue(71,'Break into the circle with the point up and the left palm towards the boys.')
  const order = d.word(71,'swords','The palm cuts straight across the six other points.')
  const free = d.word(71,'newcomer','Michael’s coat slides off the iron. John goes for him.')
  const mine = d.word(71,'mine','Peter cocks his head towards the captain; leave the left hand behind.')
  const turn = d.word(72,'face to face','Turn out the back foot, bringing the sword shoulder forward.')
  const ring = d.word(72,'ring','The two of them alone within the circle of discarded steel.')
  const look = d.word(73,'looked','Raise the glance from the other’s hilt until the eyes lock.')
  const chill = d.word(73,'shuddering','A tremor at the collar travels down to the tip of the long sword.')
  const smile = d.word(73,'smile','Peter’s upper lip lifts to show the line of little teeth.')
  const so = d.word(74,'So, Pan','James lets go his long breath with the two short words.')
  const accuse = d.word(74,'your doing','Mark out the boy with a small turn of the bell guard.')
  const name = d.word(75,'James Hook','His opponent lends him back his full name, without a title.')
  const stern = d.word(75,'stern','The smile squeezes down to a hard little line.')
  const admit = d.word(75,'my doing','Touch the leaf collar with the empty hand.')
  const proud = d.word(76,'Proud','Rise in the stirrups; speak down the nose.')
  const ready = d.word(76,'prepare','Set the back heel and take the iron high.')
  const doom = d.word(76,'doom','Drop the point under the boy’s guard.')
  const dark = d.word(77,'sinister','Peter copies the grand manner almost exactly.')
  const salute = d.word(77,'have at thee','Short blade up past the chin, then fall into guard.')
  const stroke = exchanges(d)
  const {gather,feint,first,miss,short,reach,beat,steel,home,press,trap,prepare,rio,
    surprise,second,third,fourth} = stroke
  const close = d.word(78,'close','Steal a whole pace. The right shoulder comes through for the first time.')
  const seize = d.word(78,'iron hook','Open the arm to rake across the boy’s path.')
  const paw = d.word(78,'pawing','The last little paw at the air conceals the gathering sweep.')
  const under = d.word(78,'doubled','Fold at the waist. Let the iron cross the space the head has left.')
  const lunge = d.word(78,'lunging fiercely','Drive low, turning the point up inside the raised arm.')
  const hit = d.word(78,'pierced','Catch the seam at the ribs. The coat moves away with the point.')
  const clear = d.word(78,'ribs','Take the steel out of line as James folds about the touch.')
  const glance = d.word(78,'sight','Follow his glance down into the folds of his doublet.')
  const colour = d.word(78,'colour','The red lights go out. The hand on the rapier scarcely knows it is a hand.')
  const repulse = d.word(78,'offensive','Avert the face. Bring the knuckle bow over and loose the fingers.')
  const clang = d.word(78,'sword fell','The brass rim meets oak first; the foible skips twice.')
  const floor = d.word(78,'hand,','Empty fingers close against the doublet; Peter comes off the back foot.')
  const pin = d.word(78,'Peter’s mercy','Set the sole of the right foot across the flat, point still on guard.')

  const release = d.phase(clang)-Math.sqrt(2*(released.grip.y-pinned.grip.y)/9.81)
  const hLead = footwork(d,front,[71,-.51,-.14],[turn,-.411,-.18],[ready,-.337,-.159],
    [78.044,-.23,-.117],[78.09,-.39,-.14],[78.184,-.502,-.12],[short,-.631,-.095],
    [78.345,-.373,-.146],[78.405,-.218,-.198],[press,-.036,-.187],[78.461,.174,-.139],
    [78.51,.037,-.101],[78.56,.133,-.176],[second,.208,-.157],[close,.271,-.103],
    [paw,.356,-.065],[hit,.041,-.11],[glance,.094,-.106])
  const hRear = footwork(d,rear,[71,-1.17,.06],[ring,-1.064,.133],[78.056,-.923,.08],
    [78.084,-1.096,.1],[feint,-1.29,.11],[78.25,-1.38,.123],[78.365,-1.073,.11],
    [78.418,-.891,.092],[78.439,-.69,.141],[78.475,-.503,.123],[prepare,-.664,.157],
    [close,-.391,.186],[seize,-.31,.247],[under,-.41,.28],[lunge,-.694,.251],[clear,-.656,.218])
  const bLead = footwork(d,-front,[71,.9,-.135],[salute,.765,-.096],[78.051,.691,-.112],
    [78.09,.593,-.064],[78.163,.682,-.05],[first,.191,-.149],[78.246,.486,-.146],
    [reach,.117,-.132],[beat,.47,-.161],[steel,.101,-.185],[78.356,.591,-.139],
    [78.418,.733,-.14],[78.442,.95,-.126],[78.47,1.156,-.147],[78.54,1.298,-.098],
    [second,1.37,-.102],[close,.994,-.039],[78.724,.837,.043],[under,.583,.133],
    [hit,.529,.055],[clear,.562,.02],[colour,.716,-.023],[pin,.84,-.215,sole])
  const bRear = footwork(d,-rear,[71,1.34,.055],[doom,1.207,.099],[78.067,1.116,.12],
    [gather,1.042,.125],[short,.917,.143],[78.337,1.159,.131],[78.39,1.295,.122],
    [78.427,1.479,.096],[78.454,1.731,.147],[78.507,1.826,.142],[third,1.895,.126],[78.652,1.668,.162],
    [78.696,1.461,.172],[paw,1.208,.239],[lunge,1.247,.278],[glance,1.259,.223],
    [floor,1.35,.165])

  function motion(p:number,t:number) {
    const note = stroke.sample(t)
    const drive = note?.drive ?? 0, deflect = note?.deflect ?? 0
    const readyFeet = d.u(p,free,turn)
    const shiver = peak(t,d.phase(chill)-.39,d.phase(chill)+.34,d.phase(chill)+1.29)
    const shortfall = max(peak(p,feint+.021,first,miss),peak(p,short,reach,beat-.011),peak(p,beat+.012,steel,home))
    const leap = .229*peak(p,miss,reach,beat)+.14*peak(p,78.398,press,78.448)
    const feintHigh = peak(p,gather,feint,feint+.011)
    const low = hold(p,paw+.008,under,under+.012,lunge+.008)
    const thrust = hold(t,d.phase(lunge),d.phase(hit),d.phase(hit)+.19,d.phase(clear))
    const duck = hold(p,seize,paw,under,lunge)
    const across = ease(t,d.phase(under)-.24,d.phase(under)+.34)
    const reachIron = hold(p,close,seize,under,lunge+.008)
    const recoiling = peak(p,hit,clear,glance+.018)
    const lost = ease(p,clear,colour)
    const backing = hold(p,trap,prepare,rio,78.56)
    return {note,drive,deflect,readyFeet,shiver,shortfall,leap,feintHigh,low,thrust,
      duck,across,reachIron,recoiling,lost,backing}
  }

  d.block((p,t)=>{
    const {drive,deflect,readyFeet,shiver,shortfall,leap,feintHigh,low,thrust,across,reachIron,
      recoiling,lost,backing} = motion(p,t)
    const retreat = hold(p,first,miss,steel,home)
    const assertion = peak(p,so,accuse,name)
    const consent = peak(p,name,admit,proud)
    const proudest = peak(p,proud,76.38,doom)
    const irony = peak(p,doom,dark,salute)
    const point = hold(p,ready,doom,77.78,78.024)
    const sweep = reachIron*(.51+.43*across)
    guard(h,hLead(t),hRear(t),.5+.131*drive-.094*retreat-.065*backing,
      east-readyFeet*.46-.084*drive+.78*sweep+.102*lost)
    guard(b,bLead(t),bRear(t),.5+.104*shortfall+.149*thrust-.071*drive,
      west+.443*readyFeet+.266*shortfall+.203*thrust-.136*deflect,leap)
    h.pose('brace',1-.57*readyFeet+.36*drive+.18*lost-.25*proudest)
    b.pose('brace',.39+.27*shortfall+.31*thrust+.23*deflect)
    b.pose('crouch',.997*low)
    b.fly(clamp(6*leap),.39)
    h.mood.bend = .084*assertion-.093*proudest-.08*retreat+.181*drive+.14*sweep+.25*recoiling+.166*lost
    h.mood.lean = .067*shiver*sin(t*22.3)-.14*sweep+.119*recoiling-.08*lost
    h.mood.twist = .04*shiver*cos(t*27)-.247*drive-.106*point+.403*sweep+.13*lost
    h.mood.nod = -.07*proudest+.091*assertion+.13*hold(p,glance,colour,repulse,floor)
    h.mood.shake = .032*shiver*sin(t*24.7)+.17*peak(p,colour,repulse,clang)
    h.mood.brow = -.28*assertion-.47*point-.32*drive+.86*peak(p,rio,surprise,second)
      -.62*reachIron+.91*recoiling+.48*lost
    h.mood.lids = .21*point+.47*peak(p,hit,clear,glance)+.32*peak(p,colour,repulse,clang)
    h.mood.grief = .17*shiver+.36*recoiling+.65*lost
    h.mood.flush = .21*drive+.96*hold(p,fourth,seize,under,clear)
    h.mood.pupil = 2.75+.52*shiver-.66*drive-.87*reachIron+.5*lost
    h.mood.jaw = .19*peak(p,ring,look,chill)+.51*recoiling+.14*lost
    h.mood.smile = -.16+.192*backing
    b.mood.smile = .061+.77*hold(p,chill,smile,so,stern)+.33*irony+.18*feintHigh-.1*thrust
    b.mood.nod = .117*consent-.14*irony-.36*low-.093*shortfall
    b.mood.tilt = .179*peak(p,free,mine,turn)-.11*peak(p,chill,smile,accuse)
    b.mood.brow = .24*hold(p,ring,smile,so,stern)-.54*consent-.5*shortfall-.81*thrust+.17*lost
    b.mood.lids = .12*irony+.23*low
    b.mood.pupil = 2.91-.38*drive-.74*thrust
    b.mood.bend = .064*consent-.084*irony+.199*shortfall+.17*low+.317*thrust
    b.mood.lean = .142*deflect+.18*shortfall+.24*low-.151*thrust
    b.mood.twist = .18*feintHigh+.14*shortfall+.11*drive-.241*low+.21*thrust
    b.mood.wind = .56*shortfall+.53*leap
    const hilt = vec(h.x+.31,1.07,h.z-.23)
    const breast = vec(h.x+.169,1.222,h.z+.08)
    eyes(d,h,t,child.michaelIsland,[mine,b],[ring,vec(.75,.87,-.14)],[look,b],
      [surprise,hilt],[second,b],[glance,breast],[clang,pinned.grip],[pin,b])
    eyes(d,b,t,child.nibs,[order,child.johnIsland],[free,h],[ring,hilt],[look,h],
      [trap,hilt],[rio,h],[repulse,hilt],[clang,pinned.grip],[pin,h])
  })

  d.contact((p,t)=>{
    const {note,drive,deflect,readyFeet,shiver,shortfall,leap,feintHigh,low,thrust,
      duck,across,reachIron,recoiling,lost,backing} = motion(p,t)
    plant(h,hLead(t),hRear(t),readyFeet)
    plant(b,bRear(t),bLead(t),1-clamp(leap*6))

    // The missing hand keeps moving even during the exchanges. The
    // deliberate late sweep travels from the stern side to the bow.
    const pawing = peak(p,76.21,ready,doom)+peak(p,78.092,78.115,78.156)
      +peak(p,78.231,78.251,78.282)+peak(p,78.38,78.402,press)
      +peak(p,prepare,rio,surprise)+peak(p,surprise,second,third)
    const claw = h.local(-.481,1.197+.43*pawing-.29*lost,.214+.201*pawing)
    const rake = vec(h.x+.545+.266*duck+.076*sin(across*Math.PI),
      1.657+.133*peak(p,seize,paw,under)-.563*ease(p,paw,under)+.18*across,.463-.758*across)
    h.hand('right',claw.lerp(rake,reachIron),1,.1,.1,vec(.17,-.94,-.21))
    const refuse = hold(p,71,order,free,mine)
    const admission = peak(p,stern,admit,proud)
    const freeHand = b.local(.48,1.28+.23*deflect-.22*lost,-.23-.31*shortfall-.16*thrust)
    freeHand.lerp(b.local(.574,1.514,.13),refuse).lerp(b.at('chest',-.03,.142,.166),admission)
    b.hand('left',freeHand,.79+.21*max(refuse,admission),.22-.21*refuse,.09)

    const lead = hold(p,turn,ready,78.003,78.02)
    const threaten = peak(p,so,accuse,name)+peak(p,ready,doom,dark)
    const saluteUp = peak(p,dark,salute,78.013)
    const wrist = note?.roll ?? 0
    const hl = vec(h.x+.465+.199*drive-.084*backing-.27*reachIron+.13*threaten,
      1.233-.105*drive+.097*lead-.144*threaten+.027*shiver*sin(t*21.3),h.z-.24-.248*reachIron)
    const before = {
      grip:hl,
      q:edge(vec(.83-.29*backing,.53-.54*threaten+.081*shiver*sin(t*23)+.38*reachIron-.86*backing,
        -.38-.26*reachIron),'left',-.289-.19*drive+.461*backing),
    }
    const left = between(before,released,ease(p,glance,repulse))
    const right = between({
      grip:vec(b.x-.324-.067*drive+.139*low,.877+leap+.133*feintHigh+.161*saluteUp
        -.208*low+.053*drive,b.z-.157-.071*deflect-.092*low),
      q:edge(vec(-.76+.58*saluteUp+.49*feintHigh,.84+.29*saluteUp-.982*low,
        .26-.68*feintHigh-.76*low),'right',.133+.397*saluteUp-.549*feintHigh),
    },spare(b),ease(p,clear,colour))
    if (note) {
      const contact = oppose(h,rapier,left,b,sword,right,note.bind,.48*wrist,-wrist)
      crossing.position.copy(rapier.position).lerp(sword.position,.55).lerp(contact,note.bind.force)
    } else {
      const releaseIn = t-release
      const closeHand = 1-ease(releaseIn,-.157,.052)
      if (releaseIn<=0) {
        wield(h,'left',rapier,left,closeHand)
      } else {
        h.hand('left',h.at('chest',-.066,-.071,.14),1,.56)
        grasp(h,'left',released.grip,released.q,closeHand,1-ease(releaseIn,0,.572))
        fall(rapier,released,pinned,releaseIn)
      }
      if (shortfall) {
        const away = h.at('chest',.093,.05,.145).add(vec(.165,.032,0))
        const axis = away.sub(right.grip)
        const toward = {grip:right.grip.clone().add(vec(-.118,.072,.071)),q:edge(axis,'right',-.47)}
        wield(b,'right',sword,between(right,toward,shortfall))
      } else if (thrust) touch(b,sword,right,h,h.at('chest',-.067,-.053,.012),thrust,-.16)
      else wield(b,'right',sword,right)
      crossing.position.copy(rapier.position).lerp(sword.position,.55)
        .lerp(point(sword,0,.6),thrust).lerp(h.at('chest'),recoiling)
        .lerp(point(rapier,0,.57),ease(t,release,release+.51))
    }
  })
}
