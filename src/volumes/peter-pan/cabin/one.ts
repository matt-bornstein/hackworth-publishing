import { ease, hold, mix, peak, ramp, turn, vec } from '../direction'
import {
  bow, boys, crew, dagger, east, edge, eyes, huddle, ladder, rail, relay, tally, west,
  type Deck,
} from './company'
import { wash } from './wash'

const {PI,sin} = Math
const bearers = [
  ['nibs',1,1.262], ['tootles',-1,1.262], ['twin1',-1,.87], ['twin2',1,.87],
] as const

export function one(c: Deck) {
  const {d,hook,men,peter,wendy,child,knife} = c
  const {johnIsland: john, slightly} = child
  const ed = d.actor('teynte',0,-10.8)
  const spray = wash(d.s,'The first splash',7.79,-1.65)
  d.s.view(1.31,1.22,3.85,-1.69,1.11)
  d.guide(peter)

  d.cue(4,'A bare foot tests the still deck. Peter expects to surprise the ship.')
  const abject = d.word(4,'cowering','Find the black hat almost on the boards between the men’s boots.')
  const tick = d.word(5,'heard the ticking','A click under his own tongue; his eyes go to the rail before he does.')
  const behind = d.word(5,'looked behind','Twist far enough to see the ladder. Nothing on the rungs.')
  const himself = d.word(5,'doing it himself','Listen to the sound inside his cheek. The next one is quite deliberate.')
  const clever = d.word(5,'clever of me','The left corner of his mouth rises. John has nearly started to clap.')
  const quiet = d.word(5,'signed','One upright finger; still the hands, keep the smile.')
  const port = d.word(6,'quartermaster','Something moving in the fore hatch. Nibs sees the boots first.')
  const out = d.word(6,'emerged','Teynte steps into the clear; come down the starboard side of the mast.')
  const approach = d.word(6,'came along','The children open a lane. Peter moves in its shadow.')
  const wheel = d.word(6,'time what happened','The twins work round the outside. Nibs changes sides behind Peter.')
  const watch = d.word(6,'your watch','Teynte turns to the ladder; Peter takes the last pace on the ball of his foot.')
  const hit = d.word(6,'struck','A single short thrust into the fold of the coat. Pull the point clear at once.')
  const clap = d.word(6,'clapped','John catches the cry with both palms as the big man tips towards him.')
  const mouth = d.word(6,'mouth','Hold the two hands there, even as the knees begin to go.')
  const fall = d.word(6,'fell forward','Feet still aft of the shoulders; let the weight turn over his toes.')
  const catchAt = d.word(6,'caught him','Nibs and Tootles take the shoulders. The twins catch the belt.')
  const sag = d.word(6,'thud','Four pairs of knees give, then hold. No sound on deck.')
  const signal = d.word(6,'signal','Turn the palm out; carry at a trot and heave together.')
  const cast = d.word(6,'cast overboard','Push the weight up past the rail, head first; fingers open on release.')
  const splash = d.word(6,'splash','A hollow crown in the water, and nothing under the children’s hands.')
  const silence = d.word(6,'silence','Look back across the deck. Not one pirate has turned round.')
  const count = d.word(7,'One!','Slightly lifts just his first finger as if timing the whole exercise.')
  const toe = d.word(8,'tiptoe','Peter skirts the chart, heels raised, keeping his face turned to port.')
  const vanished = d.word(8,'vanished','Slip through the open door; leave the boys in the moonlight.')
  const courage = d.word(8,'look round','First Bill, then Cecco, dare a look at the ladder.')
  const breath = d.word(8,'breathing','The ring finds the noise is its own breathing; the shoulders come down.')
  relay(d,'The count',p => p < out ? peter : p < clap ? ed : p < cast ? john : p < toe ? slightly : men.smee)

  const impact = d.phase(splash), release = impact-1.32
  const bent = (p: number) => ease(p,hit,clap)
  const caught = (p: number) => ease(p,fall,catchAt)
  const around = {
    twin1:[[port,4.66,-2.968,west],[approach,3.21,-2.88,.05]],
    twin2:[[port,4.46,.41,west],[approach,3.03,.415,-2.88],[watch,2.98,-.57,bow]],
    nibs:[[wheel,3.57,-2.42,0],[clap,3.57,-1,.02]],
    tootles:[[watch,4.08,-2.34,west],[clap,3.64,-2.38,.04]],
  } as const
  d.block((p,t) => {
    const startle = hold(p,abject,tick,behind,himself)
    const proud = hold(p,himself,clever,quiet,out)
    const thrust = peak(t,d.phase(hit)-.35,d.phase(hit),d.phase(hit)+.38)
    const wink = peak(t,d.phase(clever)-.16,d.phase(clever),d.phase(clever)+.21)
    peter.route(p,[4,4.88,-1.65,west],[abject,4.76,-1.65,west],
      [tick,4.76,-1.65,west],[behind,4.87,-1.62,1.28],[himself,4.87,-1.62,.16],
      [clever,4.82,-1.65,west],[out,4.82,-1.65,west],
      [approach,4.23,-1.1,-1.27],[watch,2.47,-1.06,-2.85],
      [hit,2.38,-1.12,-2.96],[clap,2.15,-.91,2.61],
      [fall,2.11,-.92,2.34],[signal,2.15,-.85,2.13],[cast,2.45,-1.01,east],
      [silence,2.45,-1.01,east],[count,2.35,.41,-.33],[8,.21,4.64,-.08,.045],[toe,.15,6.07,-.04,.045],
      [vanished,.18,7.87,.06,.045],[courage,.04,9.56,-.77],[breath,-.92,10.16,2.07])
    peter.pose('brace',.43*startle+.71*thrust)
    peter.mood.jaw = .18*startle+.21*proud
    const click = (1-ease(t,impact-.37,impact))*Math.max(0,sin(4*PI*t))**6
    peter.mood.round = .22*(1-d.u(p,himself,quiet))+.31*click
    peter.mood.jaw+=.06*click
    peter.mood.smile= .74*proud
    peter.mood.brow = .53*startle-.42*thrust
    peter.mood.lids = .59*wink
    peter.mood.tilt = .18*proud-.13*startle
    peter.mood.bend = .23*thrust+.14*hold(p,silence,count,courage,breath)
    peter.mood.lean = .13*hold(p,tick,behind,behind,himself)
    hook.pose('kneel')
    hook.mood.bend = .43-.06*d.u(p,courage,breath)
    hook.mood.lids = .48
    hook.mood.grief = .82
    hook.mood.nod = .28
    hook.watch(vec(-4.67,.02,1))
    for (const [i,key] of crew.entries()) {
      const a=men[key], [x,z]=huddle[key]
      const turnHead = key==='bill'||key==='cecco' ? ease(t-d.phase(courage),key==='bill'?-.48:0,.82) : 0
      const fear = 1-ease(t-d.phase(breath),i*.051,1.19+i*.04)
      a.place(x,z,turn(Math.atan2(-5.04-x,1-z),east,turnHead*.63))
      a.pose('crouch',(.19+.06*(i%4))*fear)
      a.mood.bend = (.12+.034*sin(4.4*t+i))*fear
      a.mood.brow = .45*fear
      a.mood.grief = .54*fear
      a.mood.jaw = fear*(.18+.12*sin(4.4*t+i))
      a.watch(hook,1-turnHead)
      a.watch(vec(4.96,1,-1.65),turnHead)
    }

    // Head-first over the cap. Keep his feet on the planks while John
    // stifles the cry; only the four boys lift them. The second pitch
    // takes up the weight as they straighten under him.
    const meet = caught(p), heave = ease(t,d.phase(signal)-.18,release)
    const lift = ease(t,release-.65,release)
    const run = ramp(t,release,impact+.39)*1.71/1.32
    const dip = peak(p,catchAt,sag,signal)
    const cradle = .872*meet-.116*dip
    const y = cradle+.43*lift+5.5*run-8.45*run*run
    const x = 2.36+1.49*heave+3.12*run
    const tilt = .733*bent(p)+.838*meet-.109*lift+.226*run
    ed.visible = t < impact+.34
    if (p < hit) {
      ed.route(p,[4,0,-10.8,0],[port,0,-9.79,0],[out,.04,-8.49,.11],
        [approach,1.17,-5.39,.24],[watch,1.68,-1.89,1.06],[hit,2.36,-1.65,east])
    } else {
      ed.place(x,-1.65,east,y,tilt,-.044*meet+.24*run)
      ed.rest(bent(p))
    }
    ed.mood.lids = bent(p)
    ed.mood.jaw = .53*thrust
    ed.mood.brow = .58*peak(p,watch,hit,clap)
    ed.watch(peter,1-bent(p))
    const hush = hold(p,hit,clap,mouth,catchAt)
    john.route(p,[4,...ladder.johnIsland,east],[approach,...ladder.johnIsland,east],
      [watch,4.18,-1.66,west],[clap,3.92,-1.65,west],[fall,3.92,-1.65,west],
      [catchAt,4.51,-1.65,west],[signal,4.97,-.76,west],[cast,4.97,-.64,-2.68],
      [splash,...rail.johnIsland,2.08],[breath,...rail.johnIsland,west])
    john.pose('brace',.38*hush)
    john.mood.bend = .084*hush+.29*peak(p,fall,catchAt,signal)
    john.mood.grief = .54*hush

    for (const [key,k,station] of bearers) {
      const a=child[key], facing=k<0 ? 0 : bow
      const distance = 1.49*heave
      a.route(p,[4,...ladder[key],east],[quiet,...ladder[key],west],...around[key],
        [fall,2.36+station,-1.65+k*.659,facing],[catchAt,2.36+station,-1.65+k*.402,facing],
        [signal,2.36+station,-1.65+k*.402,facing],[cast,3.85+station,-1.65+k*.402,facing],
        [splash,...rail[key],east],[breath,...rail[key],west])
      if (p > catchAt && t <= impact) {
        const after=ease(t,release,impact), [rx,rz]=rail[key]
        a.place(mix(2.36+station+distance,rx,after),mix(-1.65+k*.402,rz,after),
          turn(facing,east,after),.06*lift*(1-ease(t,release,release+.14)))
        a.stride(distance+after*.51, sin(PI*heave)+sin(PI*after),true)
      }
      const loaded = hold(t,d.phase(fall),d.phase(catchAt),release,release+.34)
      a.pose('crouch',(.31*loaded+.48*dip)*(1-lift))
      a.mood.bend = .18*loaded-.15*lift*(1-ease(t,release,release+.34))
      a.mood.lean = .1*k*loaded
      a.mood.brow = -.55*loaded
      a.mood.jaw = .27*dip
      a.mood.flush = .38*loaded
    }
    for (const key of ['slightly','michaelIsland','curly'] as const) {
      const a=child[key]
      a.route(p,[4,...ladder[key],east],[quiet,...ladder[key],east],
        [approach,...rail[key],west],[splash,...rail[key],east],[breath,...rail[key],west])
      a.pose('brace',.47*peak(p,hit,clap,catchAt))
      a.mood.tilt = key==='slightly' ? -.18*peak(p,silence,count,toe) : .12*thrust
    }
    const wake = vec(7.79,-1.63,-1.65)
    for (const key of boys) {
      const a = child[key]
      a.mood.smile = .5*proud
      eyes(d,a,t,peter,[key==='nibs'?port:out,ed],[cast,wake],[silence,hook],[count,peter],[vanished,hook])
    }
    eyes(d,wendy,t,peter,[approach,ed],[splash,hook],[count,peter],[vanished,men.smee])
    eyes(d,peter,t,hook,[tick,vec(6,-.9,-1.65)],[himself,john],[out,ed],[sag,child.nibs],
      [splash,hook],[toe,vec(.11,1,8.3)],[breath,vec(-.49,.88,11.8)])
    spray(t-impact)
  })

  d.contact((p,t) => {
    const stop = 1-d.u(p,quiet,out)
    const cue = peak(t,d.phase(signal)-.43,d.phase(signal),d.phase(signal)+.49)
    peter.hand('left',peter.at('lips',.059,-.093,.073).lerp(peter.local(.47,1.51,.35),cue),
      stop+cue,.82-.51*cue,.027)
    const attack = hold(t,d.phase(hit)-.39,d.phase(hit),d.phase(hit)+.048,d.phase(hit)+.51)
    if (attack) {
      const cloth=ed.at('chest',-.102,-.097,.093)
      const start=peter.local(-.27,1.12,.21)
      const target=cloth.clone().addScaledVector(start.clone().sub(cloth).normalize(),.29)
      const grip=peter.hand('right',start.lerp(target,attack),1,.98)
      edge(knife,grip,peter.local(-.38,1.76,.68).lerp(cloth,attack))
    } else dagger(c,hold(p,approach,watch,hit,clap))
    const hush = hold(t,d.phase(clap)-.35,d.phase(clap),d.phase(fall)+.02,d.phase(fall)+.36)
    for (const k of [-1,1]) {
      john.hand(k<0?'right':'left',ed.at('lips',-.028*k,.012*k,.032),hush,.19,.12,vec(-1,0,0))
    }
    const support = hold(t,d.phase(catchAt)-.59,d.phase(catchAt),release,release+.22)
    if (support) for (const [key,k,station] of bearers) {
      for (const j of [-1,1]) {
        const padded=ed.at(station>1?'chest':'hips',-.13*k,-.097*j*k,.073)
        child[key].hand(j<0?'right':'left',padded,support,.39-.2*ease(t,release,release+.12),.25,vec(0,1,0))
      }
    }
    tally(slightly,hold(t,d.phase(count)-.44,d.phase(count),d.phase(count)+.59,d.phase(toe)))
  })
}
