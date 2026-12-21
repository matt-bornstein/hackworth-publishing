import { type Direction, type Performer, ease, hold, peak, vec, turn } from '../direction'
import { fasten, makeKite } from './diamond'
import { childrenAtBay, sitOnRock } from './tide'
import { ahead, east, focus, hands, PI, side, sin, cos, west } from './navigation'

/** The memory plays on the far lip of the rock. Michael loses the line,
 * then the narrator recalls a successful lift and the failed double one.
 * The present-day tail never leaves Peter while he is telling Wendy. */
function trial(d: Direction, make: number, slip: number, lost: number, lifted: number, failed: number) {
  const michael = d.actor('michaelIsland',-1.43,-.66,west)
  const curly = d.actor('curly',-1.69,-1.03,west)
  const kite = makeKite(d,true)
  d.block(p => {
    const past = p>=make && p<156, once = p>=lifted && p<157.51
    const twice = hold(p,failed-.22,failed,failed+.21,160)
    const wing = peak(p,lifted,lifted+.235,157.51)
    const combined = peak(p,failed-.17,failed+.07,160)
    kite.root.visible = michael.visible = past || once || twice>0
    curly.visible = twice>0
    const x = -1.44-.17*wing
    michael.place(x,-.63,west,d.s.heightAt(x,-.63)+.59*wing+.044*combined,-.08*wing)
    michael.pose('kneel',past ? 1-ease(p,make,slip) : 0)
    michael.pose('brace',combined)
    michael.fly(wing,.83)
    michael.mood.smile = .77*wing
    michael.mood.brow = .38*ease(p,slip,lost)
    michael.watch(vec(-4,3,-1))
    curly.pose('brace',combined)
    curly.mood.bend = .24*combined
    curly.watch(michael)
  })
  d.contact((p,t) => {
    if (!kite.root.visible) return
    const escape = ease(p,slip,lost)
    const weight = p<156 ? 1-escape : 1
    const hand = michael.hand('right',michael.at('armR',-.087,.31,.17),weight,.77)
    const fly = p<156 ? escape : 0
    const free = hand.clone().add(vec(-2*fly,1.83*fly,-.73*fly))
    const slope = peak(p,failed-.17,failed+.07,160)
    kite.fly(free.clone().add(vec(-1.11,2.53+.67*slope,-.74)),free,.24,t)
    if (curly.visible) curly.hand('left',kite.knot(.93),1,.83)
  })
}

function coverEyes(a: Performer, amount: number) {
  for (const hand of hands) {
    const eye = side(hand)>0 ? 'eyeL' : 'eyeR'
    a.hand(hand,a.at(eye,side(hand)*.006,-.007,.051),amount,.15,.032)
  }
}

export function kite(d: Direction) {
  const shade = d.cue(d.start,'They sit with knees drawn up; neither likes to look.')
  const eyes = d.word(154,'over their eyes','Put two wet palms over each face.')
  const fear = d.word(154,'no more','A long breath in; a thin line drifts into the empty air.')
  const touch = d.word(154,'brushed','Let the last little bow brush Peter’s right cheek.')
  const stay = d.word(154,'stayed there','Peek out at the visitor without moving the head.')
  const tail = d.cue(155,'Sight up the tail all the way to the crossed sticks.')
  const make = d.word(155,'Michael had made','Michael is still on one knee when the first gust comes.')
  const slip = d.word(155,'torn itself','Open the little fist; let the line tear away.')
  const lost = d.word(155,'floated away','Look after Michael’s flying handiwork.')
  const name = d.cue(156,'Peter names it with no more feeling than a weather vane.')
  const thought = d.word(156,'next moment','An idea; turn his hand up beneath the tassel.')
  const seize = d.word(156,'seized','Close the fingers on the living end before it lifts again.')
  const haul = d.word(156,'pulling','Haul down, catch it higher with the left, test the resistance.')
  const lift = d.cue(157,'The earlier gust really lifted Michael’s two feet clear.')
  const wendyToo = d.word(157,'carry you','Offer the lift to Wendy, not yet the tail.')
  const both = d.cue(158,'Wendy reaches for Peter with one hand, the line with the other.')
  const no = d.cue(159,'He shakes his head emphatically; only the lighter load will fly.')
  const failed = d.word(159,'and Curly','Two sets of knees give, but the feet scarcely leave the rock.')
  const lots = d.cue(160,'Wendy opens two empty fists and offers to draw lots.')
  const honour = d.cue(161,'His refusal is final. Gather in the end of the cord.')
  const tie = d.word(161,'tied','Pass the turn about the outside of her dress.')
  const knot = d.word(161,'round her','Cinch the knot at her side, away from her face.')
  const cling = d.word(161,'clung','She catches his shoulders with both hands.')
  const refuse = d.word(161,'refused','Wendy shakes her head against him; let the line go taut.')
  const goodbye = d.word(161,'Good-bye','Look into her eyes. His palms flatten against her sleeves.')
  const push = d.word(161,'pushed','Extend the arms. Her hands are the last to part.')
  const off = d.word(161,'rock;','Take her weight on the tied cord, not on her own wings.')
  const vanish = d.word(161,'sight','The last bow goes out over the western rollers.')
  const alone = d.word(161,'alone','Knees give way. Hold the empty hand out a moment longer.')

  const { peter,wendy } = childrenAtBay(d)
  const sail = makeKite(d), loop = fasten(d)
  trial(d,make,slip,lost,lift,failed)
  d.s.view(-.39,5.3,-.37,.09,1.1)
  const sitP = (p: number) => 1-d.u(p,seize,lift)
  const sitW = (p: number) => 1-d.u(p,wendyToo,no)
  const pull = (p: number) => d.u(p,seize,wendyToo)
  const turnOut = (p: number) => ease(p,push,off)
  const flight = (p: number) => ease(p,off,vanish)
  d.block((p,t) => {
    const shut = hold(p,shade,eyes,touch,stay), cover = hold(p,shade,eyes,stay,name)
    const work = pull(p)
    const hug = hold(p,knot,cling,goodbye,push)
    const release = turnOut(p), far = flight(p)
    const kneel = 1-sitP(p)-d.u(p,no,lots)+ease(p,off,alone)
    const tender = hold(p,both,no,push,off)
    peter.place(.186-.146*work-.033*hug,.28+.03*work,turn(-.315,-1.48,work))
    peter.pose('sit',sitP(p))
    peter.pose('kneel',kneel)
    peter.pose('brace',.56*peak(p,goodbye,push,off))
    peter.mood.damp = 1
    peter.mood.lids = shut
    peter.mood.smile = .48*peak(p,thought,lift,no)+.28*peak(p,refuse,goodbye,push)
    peter.mood.grief = .63*hold(p,shade,fear,stay,thought)+.31*tender
    peter.mood.brow = .59*peak(p,name,thought,seize)
    peter.mood.shake = .24*sin(3*PI*ease(p,no,failed))
    peter.mood.tilt = -.17*peak(p,fear,touch,stay)+.096*hug
    peter.mood.bend = .081*shut+.19*peak(p,honour,tie,cling)+.17*peak(p,push,off,alone)
    peter.mood.nod = -.34*peak(p,stay,tail,thought)-.32*ease(p,push,alone)
    peter.watch(wendy,work)

    const lean = .045*sin(4.9*t)*release
    const rise = d.u(p,both,lots)
    wendy.place(-.35+.013*rise+.044*hug-.87*release-24*far,.21+.081*rise-.54*release-6.42*far,
      turn(.358,east,rise)-.41*far,.77*release+9.37*far+.054*sin(3*t)*far,
      .27*release-.19*far,-.123*release+lean)
    wendy.visible = p<vanish
    wendy.pose('sit',sitW(p))
    wendy.pose('kneel',1-sitW(p)-rise)
    wendy.fly(.49*release,.1)
    wendy.mood.grief = .48*cover+.56*hold(p,no,lots,push,vanish)
    wendy.mood.lids = cover+.49*hug
    wendy.mood.damp = 1
    wendy.mood.bend = .106*cover+.09*hug
    wendy.mood.tilt = -.16*hug
    wendy.mood.shake = .19*sin(3*PI*ease(p,refuse,goodbye))
    wendy.mood.wind = release
    wendy.watch(peter,1-cover)
    sail.root.visible = p<vanish
  })

  d.contact((p,t) => {
    sitOnRock(peter,sitP(p))
    sitOnRock(wendy,sitW(p))
    coverEyes(peter,hold(p,shade,eyes,touch,stay))
    coverEyes(wendy,hold(p,shade,eyes,stay,name))
    const taut = turnOut(p), work = pull(p)
    const bind = ease(p,honour,tie)
    const tied = ease(p,tie-.048,knot)
    // World position computed from the current waist, including while
    // banked in the air. The knot never passes round the neck.
    const belt = (a: number) => wendy.at('waist',.22*cos(a),.063,.204*sin(a))
    const waist = belt(0)
    const cheek = peter.at('head',-.099,.021,.102)
    const brush = vec(-2.47,3.8,-2.46).lerp(cheek,ease(p,fear,touch))
    const draw = ease(p,seize,haul)
    const at = brush.clone().lerp(ahead(peter,-.16,.214,.616+.208*work),draw).lerp(waist,bind)
    const grab = hold(p,thought,seize,knot,cling)
    const grip = peter.hand('right',at,grab,.83)
    const free = brush.lerp(grip,ease(p,thought,seize)).lerp(waist,bind)
    const swell = 1-ease(p,fear,touch)
    const wing = vec(-1.32+.42*sin(1.9*t)-4.7*swell,
      4.68+.24*sin(3*t)+1.73*swell,-1.93+.34*cos(1.72*t))
    wing.lerp(vec(-.93+.15*sin(t*3),3.16+.08*cos(3.5*t),-.59),work)
    wing.lerp(waist.clone().add(vec(-1.29,3.49,-1.14)),taut)
    sail.fly(wing,free,.04+(1-taut)*(.24+.48*(1-work)),t,taut)
    loop(belt,wendy.visible ? tied : 0)
    const other = hold(p,seize,haul,lift,wendyToo)
    peter.hand('left',sail.knot(.89+.061*work),other,.78)
    peter.hand('left',belt(2*PI*tied),hold(p,honour,tie,knot,cling),.61)
    wendy.hand('right',peter.at('elbowL'),peak(p,wendyToo,both,no),.47)
    wendy.hand('left',sail.knot(.938),peak(p,wendyToo,both,no),.55)
    const drawLots = peak(p,failed,lots,honour)
    const away = ease(p,push,push+.049)
    for (const hand of hands) {
      const k = side(hand)
      wendy.hand(hand,ahead(wendy,.116*k,.224,.86),drawLots,.13,.09,vec(0,1,0))
      const sleeve = k>0 ? 'armR' : 'armL'
      peter.hand(hand,wendy.at(sleeve,0,-.064,0),hold(p,knot,cling,push,push+.043),.12)
      wendy.hand(hand,peter.at(sleeve,0,.036,0),hold(p,knot,cling,push+.013,push+.049),.62)
    }
    peter.hand('left',peter.local(.12,1.07,.36),ease(p,push+.02,off),.08)
    wendy.hand('left',sail.knot(.915),away,.78)
    wendy.hand('right',wendy.local(-.11,1.556,.43),taut,.18)
  })
  focus(d,'Michael’s kite',false,p => p<touch ? peter.at('head') : sail.knot(.81))
  focus(d,'The farewell',true,p => p<off ? wendy.at('head',0,.17,0) : peter.at('head',0,.17,0))
}
