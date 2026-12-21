import { Euler, Quaternion } from 'three'
import { east, eyes, sheathe, west, type Boy, type Marks } from '../cabin/company'
import { wash } from '../cabin/wash'
import { clamp, ease, hold, mix, peak, point, ramp, turn, vec } from '../direction'
import { animal } from '../fauna'
import { waterline } from '../ship/sea'
import { cloth } from './cloth'
import { aside, type Fight } from './company'
import { edge, grasp, kick, plant } from './rig'
import { shelter } from './shell'
import { between, fall } from './steel'

const { sin, cos, PI, atan2 } = Math
export const fringe: Marks<Boy> = {
  johnIsland:[-2.62,.067], michaelIsland:[-2.029,-.571], tootles:[-2.817,2.026], nibs:[-3.591,.089],
  slightly:[-3.978,1.81], curly:[-1.916,2.12], twin1:[-1.187,-.1], twin2:[-1.195,1.638],
}
const orbit: Boy[] = ['slightly','johnIsland','michaelIsland','twin1','nibs','tootles','twin2','curly']

export function farewell({d,peter:b,hook:h,child,wendy,knife}: Fight) {
  d.s.view(-1.93,-4.87,-1.585,.34,1.46)
  d.follow(h,b)
  const croc = animal(d.s,'crocodile')
  const spray = wash(d.s,'A last circle off the port rail',-7.25,1)
  d.cue(91,'The captain waits for some return from the water. The boy looks back at him instead.')
  const himself = d.word(91,'himself','James turns the empty hand up in the green light.')
  const judge = d.word(91,'glad','Look away from it, over the children’s heads.')
  const returnToForm = d.word(91,'true to','The old school gait returns, the knees not yet equal to it.')
  const fly = d.word(91,'flying around','Lift the last pair from the deck. Close a wheel in the air about the tall hat.')
  const mock = d.word(91,'flouting','Michael shakes an imaginary hook. Nibs has his thumb to his nose.')
  const stagger = d.word(91,'staggered','The left foot comes down badly. Let the cloak swing right.')
  const strike = d.word(91,'striking up','Claw after the soles of Nibs; turn and try again for Curly.')
  const impotent = d.word(91,'impotently','A last empty catch. He ceases even to see the faces.')
  const absent = d.word(91,'no longer','Let the iron dangle. The boys keep out of its way unnecessarily.')
  const school = d.word(91,'slouching','Settle into the deliberate slouch of an old boy.')
  const commend = d.word(91,'sent up','A younger and very serious face; incline the head for praise.')
  const wall = d.word(91,'wall-game','Track a ball no one else can see moving along the gunwale.')
  const shoes = d.word(91,'shoes','Present one buckled toe and inspect the shine.')
  const vest = d.word(91,'waistcoat','A single left-handed sweep down the braid.')
  const tie = d.word(91,'tie','Nudge the tie straight with the first two fingers.')
  const socks = d.word(91,'socks','Turn out the ankle. Nothing amiss, at least, with his clothes.')
  const brave = d.word(92,'unheroic','Recover every inch of his height and let the flying ring open.')
  const farewell = d.word(92,'farewell','The iron comes up once, very slightly, to the absent spectators.')
  const still = d.word(93,'last moment','A stillness in the company. Every face now turned to Peter.')
  const seen = d.word(94,'Seeing','James sees the boy first, the blade afterwards.')
  const advance = d.word(94,'advancing','Sail towards the captain without the slightest motion of the hands.')
  const poised = d.word(94,'dagger poised','Draw the dagger up beside the ear.')
  const spring = d.word(94,'sprang upon','One push off the planks and the heels clear the rail.')
  const rail = d.word(94,'bulwarks','Plant both buckled shoes on the cap; all the weight on the balls of the feet.')
  const water = d.word(94,'sea','He leans out but does not look down.')
  const beast = d.word(94,'crocodile','The black water opens over the ridge of the nose.')
  const waits = d.word(94,'waiting','Two eyes have arrived just below the rail.')
  const clock = d.word(94,'stopped the clock','The tail works quietly behind the silent body.')
  const respect = d.word(94,'respect','James has heard nothing. Keep his eyes level with the horizon.')
  const triumph = d.word(95,'last triumph','A thought; a corner of the lip moves first.')
  const glance = d.word(95,'looking over','Look under the brim and back over the left shoulder.')
  const glide = d.word(95,'gliding','Peter comes on without a single step.')
  const invitation = d.word(95,'invited','The captain’s eye drops to a small shoe. Open the free hand to it.')
  const gesture = d.word(95,'gesture','Beckon once and indicate the place behind the sash.')
  const foot = d.word(95,'foot','Peter looks down at his own boot. Draw up that knee.')
  const boot = d.word(95,'kick instead','The sole meets the coat; let the arm with the dagger fly back.')
  const instead = d.word(95,'stab','The captain pitches forward but hangs just in balance.')
  const win = d.word(96,'boon','Hook’s smile broadens. Peter relaxes his grip on the dagger.')
  const taunt = d.word(97,'Bad form','Twist one last time to give the boy his verdict.')
  const jeer = d.word(97,'jeeringly','On the last breath, let his feet leave the cap.')
  const went = d.word(97,'went content','The buckles flash once at the surface and go under in the white water.')
  const gone = d.word(98,'perished','Only the quiet animal turns away, and a ring on the tide is left to count.')
  const hit = d.phase(boot), impact = d.phase(went), leap = d.phase(spring)

  function blow(t: number) {
    return peak(t,d.phase(strike)-.57,d.phase(strike),d.phase(strike)+.476)+
      peak(t,d.phase(impotent)-.54,d.phase(impotent),d.phase(impotent)+.631)
  }
  d.block((p,t)=>{
    const lost = hold(p,impotent,absent,socks,brave)
    const stumble = peak(p,mock,stagger,strike)
    const schoolboy = hold(p,absent,school,commend,wall)
    const lookBack = hold(p,triumph,glance,taunt,jeer)
    const ask = hold(p,glide,invitation,gesture,foot)
    const struck = peak(t,hit,hit+.36,d.phase(instead)+.11)
    const dt = t-impact, off = ramp(t,d.phase(jeer),impact)
    const board = ramp(t,leap,d.phase(rail))
    const crouch = peak(t,leap-.654,leap-.097,leap+.17)
    if (t<leap) {
      h.route(p,[91,.68,1.706,.946],[himself,.655,1.68,.176],[judge,.39,1.54,-.882],
        [returnToForm,-.26,1.29,-1.544],[mock,-.861,1.06,-1.07],[stagger,-1.419,.73,-2.343],
        [strike,-1.046,.48,-.068],[impotent,-1.438,.857,2.643],[absent,-1.911,.837,west],
        [school,-2.291,1.21,-1.056],[commend,-2.76,1.427,-1.522],[wall,-3.596,1.326,-1.36],
        [shoes,-3.854,1.1,-1.81],[vest,-3.854,1.1,-1.378],[socks,-4.12,1.065,-1.019],
        [farewell,-4.313,1,.12],[still,-4.38,1,.633],[seen,-4.38,1,east],
        [poised,-4.716,1,.7],[spring,-4.943,1,west])
    } else {
      const flight = 1.02*board+2.77*board*(1-board)
      const y = flight+(waterline-1.02)*off+4.905*(impact-d.phase(jeer))**2*off*(1-off)
      h.place(mix(mix(-4.943,-5.575,board),-7.25,off),1,
        west+.162*board+.134*lookBack,y-2.56*ease(dt,0,.571),.079*off)
    }
    h.visible = dt<.56
    h.pose('brace',.41*(1-ease(p,91,himself))+.471*stumble+.35*blow(t)+.66*struck)
    h.pose('crouch',.58*crouch)
    h.pose('jump',.891*sin(PI*board)+.67*sin(PI*off))
    h.mood.twist = -.25*blow(t)+1.324*lookBack+.139*peak(p,taunt,97.166,jeer)
    h.mood.lean = .25*stumble-.142*blow(t)+.089*schoolboy+.19*ask
    h.mood.bend = .172*stumble-.122*blow(t)+.176*schoolboy+.127*peak(p,wall,shoes,vest)
      +.135*peak(p,tie,socks,brave)+.12*hold(p,rail,water,respect,triumph)+.258*struck
    h.mood.nod = -.116*lost+.154*peak(p,school,commend,wall)+.141*peak(p,glide,gesture,foot)
    h.mood.brow = -.51*blow(t)+.48*schoolboy+.271*ask+.53*struck
    h.mood.smile = -.24+.29*lost+.31*ease(p,respect,triumph)+.49*ease(p,boot,win)
    h.mood.grief = .53*(1-d.u(p,returnToForm,absent))+.196*lost
    h.mood.lids = .26*schoolboy+.29*peak(p,foot,boot,instead)
    h.mood.flush = .66*blow(t)
    h.mood.pupil = 2.74+.63*lost-.84*ask
    h.mood.swing = -.81*stumble+.51*sin(PI*board)+.91*sin(PI*off)
    const far = vec(-43,2.25,4.6)
    const ball = vec(-7.1+6.48*ease(p,commend,shoes),1.475+1.27*peak(p,commend,wall,shoes),-2.91)
    eyes(d,h,t,b,[himself,vec(.84,1.14,2.013)],[judge,far],[mock,child.nibs],
      [strike+.004,child.curly],[absent,far],[commend,vec(-5.29,2.13,1.641)],[wall,ball],
      [shoes,vec(-4.061,.031,.904)],[vest,vec(-4.187,1.085,1.032)],[socks,vec(-4.341,.128,.82)],
      [brave,far],[still,b],[spring,far],[glance,b],[invitation,vec(-4.52,1.51,1)],[boot,b])

    const receive = peak(t,hit-.45,hit,hit+.621)
    b.route(p,[91,4.849,4.296,1.77,.27],[himself,4.661,4.241,-1.538,.316],
      [returnToForm,2.927,1.034,west,.652,.243,-.198],[mock,2.227,-.218,-.98,.934],
      [absent,1.772,-.632,-1.092,.452],[socks,.916,.036,-1.31,.639],
      [still,.137,.416,-1.28,1.103],[advance,-.721,.671,west,1.31],
      [poised,-2.24,1,west,1.362],[rail,-2.741,1.12,west,1.259],
      [clock,-3.206,1.174,west,1.304],[glance,-3.881,1.114,west,1.345],
      [glide,-4.122,1.036,west,1.37],[foot,-4.535,.951,west,1.392],
      [boot,-4.883,.932,west,1.469],[instead,-4.55,.93,west,1.306],
      [win,-4.288,.836,west,1.165],[went,-4.413,.88,west,.684,.16],
      [gone,-4.699,.964,-2.092,.081],[99,-4.629,.985,west])
    b.fly(1-ease(p,went,98.66),.21+.26*receive)
    b.mood.bend = .14*peak(p,seen,poised,water)-.23*receive+.17*peak(p,jeer,went,gone)
    b.mood.lean = -.187*receive
    b.mood.brow = -.31*hold(p,advance,poised,glide,invitation)+.56*peak(p,gesture,foot,boot)
    b.mood.smile = .06+.57*peak(p,foot,instead,taunt)
    b.mood.tilt = .17*peak(p,gesture,foot,boot)-.18*peak(p,win,taunt,went)
    eyes(d,b,t,h,[invitation,vec(-5.315,2.046,1)],[foot,vec(-4.753,1.64,.92)],
      [boot,h],[jeer,vec(-7.25,waterline,1)])

    // Nibs and Curly successively occupy the dangerous inside lane.
    // The other six lean over a shoulder or jeer from the outside.
    for (const [i,key] of orbit.entries()) {
      const a = child[key], [sx,sz] = shelter[key], [x,z] = fringe[key]
      const rise = ease(p,returnToForm-.042+.009*i,fly+.006*i)
      const land = d.u(p,91.617+.033*i,92.627+.208*i)
      const turnIn = rise*(1-land)
      const f = d.u(p,returnToForm,91.872)
      const begin = .333+PI*i*.25
      const angle = begin+PI*1.97*f
      const near = key==='nibs' ? strike : key==='curly' ? impotent : 0
      const dodge = near ? peak(t,d.phase(near)-.638,d.phase(near),d.phase(near)+.49) : 0
      const radius = 1.503+.209*cos(3*angle+i)-.52*dodge
      const tx = h.x+radius*sin(angle), tz = h.z+radius*cos(angle)
      // Unwrap the facing through a whole turn. Taking a fresh shortest
      // arc every frame flips a boy halfway through takeoff or landing.
      const first = atan2(4.78-sx,4.42-sz), about = turn(first,begin+PI,1)
      const facing = mix(first,about+1.97*PI*f,rise)
      const last = turn(about+1.97*PI,atan2(-5.627-x,1-z),1)
      a.place(mix(mix(sx,tx,rise),x,land),mix(mix(sz,tz,rise),z,land),
        mix(facing,last,land),
        turnIn*(1.39+.165*(i%4)+.324*sin(angle*2+i)+.37*dodge),
        turnIn*(.17+.13*sin(angle+i)),turnIn*(.39+.21*cos(angle*2))-.39*dodge)
      a.fly(clamp(turnIn*2.63),.38+.26*dodge)
      const laughter = hold(p,fly,mock+.012*i,absent,wall)
      a.mood.smile = .07+.672*laughter
      a.mood.jaw = laughter*(.26+.22*cos(i+4*t))
      a.mood.brow = .21*laughter+.47*dodge+.41*receive
      a.mood.tilt = (i%2 ? .18 : -.13)*laughter
      a.mood.bend = .16*hold(p,taunt,went,98.6,99)
      eyes(d,a,t,h,[still,b],[spring,h],[gesture,b],[taunt,h],[went,vec(-7.25,waterline,1)])
    }
    wendy.route(p,[91,1.539,-1.081,.44],[returnToForm,1.684,-1.463,-.21],
      [absent,1.44,-1.611,-.52],[brave,.437,-1.748,-.401],[rail,-.552,-1.251,west],[99,-.89,-1.12,west])
    wendy.watch(b)
    wendy.mood.brow = .31*lost+.66*hold(p,spring,rail,foot,instead)
    wendy.mood.tilt = -.097*ask
    wendy.mood.jaw = .37*struck

    // Nothing drives the escapement, including a direct seek to the
    // moment the jaw emerges. The approach is along the port side.
    const arrive = d.u(p,school,waits), nose = d.u(p,water,beast)
    const mouth = hold(t,impact-1.62,impact-.127,impact+.312,impact+.76)
    const leave = ease(p,gone,99)
    croc.root.position.set(-7.25,waterline-1.25+.66*nose-.24*leave,15.3-11.991*arrive-1.8*leave)
    croc.root.rotation.y = PI+.27*leave
    croc.sample({phase:t,swim:1,tick:0,bite:mouth,tail:.68,pitch:-.138*mouth,turn:.058*leave})
    const correction = vec(-7.25,waterline,1).sub(point(croc.jaw))
    croc.root.position.addScaledVector(correction,hold(t,impact-1.31,impact-.47,impact+.25,impact+.635))
    spray(dt)
  })

  d.contact((p,t)=>{
    const plantBoot = hold(t,d.phase(rail)-.104,d.phase(rail),d.phase(jeer),d.phase(jeer)+.13)
    const shoe = {x:-5.569,yaw:west,lift:0,pitch:0}
    plant(h,{...shoe,z:1.153},{...shoe,z:.847},plantBoot)
    const air = hold(p,returnToForm,fly,absent,school)
    const tease = hold(p,fly,mock,stagger,strike)
    const {nibs,michaelIsland:m,curly,twin1,twin2,johnIsland:john,tootles,slightly} = child
    nibs.hand('right',nibs.at('head',-.045,.05,.136),tease,.091)
    m.hand('right',m.local(-.37,1.617,.43),air,.973,.426)
    john.hand('left',john.local(.411,.981,.349),air,.713,.013)
    twin1.hand('left',twin1.at('lips',.062,.01,.057),tease,.213)
    twin2.hand('right',twin2.at('lips',-.062,.01,.057),tease,.213)
    slightly.hand('left',slightly.at('chest',.113,-.16,.157),tease,.139)
    tootles.hand('right',tootles.local(-.576,1.163,.41),tease,.671,.013)
    const target = p<strike+.015 ? nibs : curly
    h.hand('right',target.at('footL').add(vec(0,-.19,0)),blow(t),.41)
    h.hand('right',h.local(-.492,1.381,.17),peak(p,brave,farewell,still))
    h.hand('left',h.local(.331,1.14,.401),peak(p,91,himself,judge),.147,.082,vec(0,1,0))
    h.hand('left',h.at('chest',.02,-.143,.159),peak(p,shoes,vest,tie),.247)
    h.hand('left',h.at('chest',.039,.223,.147),peak(p,vest,tie,socks),.43,.16)
    const request = hold(p,glide,invitation,gesture,foot)
    const beckon = peak(p,invitation,gesture,foot)
    const toward = h.at('hips',0,.176,-.289).lerp(b.at('footR'),.17*(1-beckon))
    h.hand('left',toward,request,.263+.52*beckon,.1,vec(1,.22,0))
    // The knee unfolds while the foot rotates. Keep the toe up and
    // put the ball of the shoe, not the ankle joint, against the mantle.
    const bootUp = hold(t,hit-.483,hit,hit+.046,hit+.442)
    if (bootUp) {
      const sash = h.at('hips',0,.059,-.076)
      const coat = cloth(h,sash.clone().add(vec(.75,0,0)),sash,'hips')
      const ankle = coat.add(vec(.079*b.scale,-.114*b.scale,0))
      kick(b,ankle,new Quaternion().setFromEuler(new Euler(-east,west,0,'YXZ')),bootUp)
    }

    const ready = ease(p,advance,poised), back = hold(p,foot,boot,win,jeer)
    if (p<advance) { sheathe(knife,b); return }
    const stop = t-d.phase(gone)
    const low = {grip:vec(-4.741,.804,.747),q:edge(vec(-.31,-.72,-.46),'right',-.41)}
    if (stop<=0) {
      sheathe(knife,b)
      const belt = {grip:knife.position.clone(),q:knife.quaternion.clone()}
      const held = {
        grip:b.local(-.39-.117*back,1.566-.32*back,.42-.621*back),
        q:edge(vec(-.45+1.06*back,.78,-.16),'right',.23),
      }
      const line = between(between(belt,held,ready),low,ease(p,went,gone))
      const close = hold(p,advance,poised,97.848,gone)
      const grip = grasp(b,'right',line.grip,line.q,close,ready)
      knife.position.lerpVectors(line.grip,grip,ready)
      knife.quaternion.copy(line.q)
    } else {
      grasp(b,'right',low.grip,low.q,0,1-ease(stop,0,.394))
      fall(knife,low,aside.dagger,stop)
    }
  })
}
