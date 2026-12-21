import { type Direction, vec, ease, hold, peak, mix, turn } from '../direction'
import { seaLevel } from '../lagoon'
import { articulation } from '../voice'
import { castaway, brood } from './islet'
import { type Lagoon, east, west, PI, sin, cos, ahead, afloat, between, hands, side } from './navigation'
import { singers } from './song'

/** Chart a losing course with three brief gains. The wake, rowing effort
 * and applause all belong to those gains, not to a repeating cycle. */
export function paper(d: Direction, set: Lagoon) {
  const listen = d.cue(d.start,'At full height, hold still for the sound behind the rock.')
  const retire = d.word(1,'retiring one by one','The jade singer wheels first; the last is still singing.')
  const doors = d.word(1,'doors shut','Follow the answering gate to the right with one ear.')
  const bells = d.word(1,'tiny bell','One last bronze shiver; lower the hand.')
  const rise = d.cue(2,'Water is running into both shoes now.')
  const toes = d.word(2,'nibbling','Raise a foot and look for a dry place to put it.')
  const glance = d.word(2,'he watched','Turn towards the white scrap beyond the eastern gully.')
  const kite = d.word(2,'part of the kite','Compare its course with the one that carried Wendy away.')
  const shore = d.word(2,'drift ashore','Trace the likely landfall with one finger.')
  const purpose = d.cue(3,'The pale spot has altered course. His finger stops.')
  const fight = d.word(3,'fighting the tide','Turn in place as it goes broadside on to the tide.')
  const win = d.word(3,'sometimes winning','Both wing tips bite; the bow advances a full length.')
  const clap = d.word(3,'clapping','Palms meet twice in delight as another wave goes by.')
  const recognise = d.cue(4,'The mark on the water separates into bird, twigs and wings.')
  const oars = d.word(4,'working her wings','Two powerful strokes press the water behind her.')
  const guide = d.word(4,'guide her strange craft','Feather one oar and straighten the course.')
  const tired = d.word(4,'very exhausted','Her bill sinks to the gunwale. Peter’s hands fall still.')
  const nest = d.word(4,'give him her nest','She tries to raise her head above the lining.')
  const eggs = d.word(4,'eggs','A quick anxious look between her feet.')
  const tease = d.word(4,'tormented','Peter almost repeats his old tease; thinks better of it.')
  const teeth = d.word(4,'first teeth','His smile brings the mother’s head up again.')
  const { peter,bird,root } = castaway(d)
  singers(d,set)
  d.s.view(1.36,6.1,1.36,0,.68)
  const wake = set.wake()
  const runs: [number,number][] = [
    [listen,8.44],[glance,8.24],[shore,8.98],[purpose,8.79],[fight,8.18],
    [win,7.29],[clap-.12,7.63],[clap,6.48],[recognise,6.83],
    [oars,5.25],[guide,4.17],[tired,3.47],[nest,3.79],[eggs,3.64],[teeth,3.48],
  ]
  d.block((p,t) => {
    const x = between(p,runs), z = .7 + .67*sin(.69*x)+.14*cos(t*.82)
    const pull = hold(p,purpose,fight,win,clap-.12)+peak(p,clap-.12,clap,recognise)+hold(p,recognise,oars,guide,tired)
    const struggle = .18+.82*pull
    const yaw = west+.59*peak(p,purpose,fight,win)-.34*peak(p,recognise,oars,guide)+.05*cos(t*2)*struggle
    afloat(root,x,seaLevel(d.v,p),z,yaw,t)
    root.rotation.z += .057*pull*sin(t*5.3)
    brood(root,bird,yaw)
    bird.sample({ phase:t, crouch:1, swim:struggle, wings:struggle,
      pitch:.39*peak(p,guide,tired,nest)+.58*peak(p,nest,eggs,tease)-.17*ease(p,tease,teeth),
      turn:.53*peak(p,nest,eggs,tease)-.23*peak(p,glance,kite,shore) })
    wake(x,z,yaw,struggle*.81,1.4)
    const face = d.u(p,rise,glance)
    const foot = peak(p,rise,toes,glance)
    peter.place(.12+.12*face,.17-.09*face,turn(-PI+.1,east,face))
    peter.pose('brace',.47*foot)
    peter.mood.damp = 1
    peter.mood.tilt = .19*peak(p,retire,doors,bells)-.16*peak(p,shore,purpose,fight)
    peter.mood.smile = .46*hold(p,fight,win,recognise,tired)+.77*ease(p,tease,teeth)
    peter.mood.nod = .53*foot+.19*peak(p,nest,eggs,tease)
    peter.mood.bend = .15*foot+.22*peak(p,glance,kite,shore)+.09*peak(p,recognise,oars,tired)
    peter.mood.lean = -.11*foot
    peter.watch(vec(mix(-6,6,ease(p,retire,bells)),.5,-12.48).lerp(bird.root.position,face),1-foot)
  })
  d.contact((p,t) => {
    const heard = hold(p,retire,doors,bells,rise)
    peter.hand('right',peter.at('head',-.121,.02,-.028),heard,.24)
    const foot = peak(p,rise,toes,glance)
    peter.part('thighL').rotateX(-.55*foot)
    peter.part('calfL').rotateX(.84*foot)
    peter.hand('left',vec(1.15,.77,.12),hold(p,kite,shore,purpose,fight),.72,.02)
    const since = t-d.phase(clap)
    const applause = hold(since,-.84,-.19,.92,1.58)
    const meet = peak(since,-.29,0,.28)+peak(since,.29,.54,.86)
    for (const hand of hands) {
      const k = side(hand)
      peter.hand(hand,ahead(peter,k*mix(.211,.016,meet),.263,.927+.025*meet),
        applause,.05,.01,vec(0,0,k))
    }
    peter.hand('right',peter.at('lips',-.041,0,.052),peak(p,eggs,tease,teeth),.64,.08)
  })
  d.guide(peter)
  d.guide(bird.root,'The Never bird',true,.39)
}

export function quack(d: Direction, set: Lagoon) {
  const call = d.cue(d.start,'A call; a backward glance at the empty reach of the beach.')
  const answer = d.word(5,'he called out to her','Answer a question she never asked, hands about the mouth.')
  const language = d.word(5,'other’s language','First both tilt one way; then she tries the other.')
  const fable = d.word(5,'talk to the birds','She demonstrates: one tap on the rim, one wing towards land.')
  const clever = d.word(5,'replied intelligently','He salutes the wrong shore. She follows his finger.')
  const truth = d.word(5,'truth is best','Withdraw the flourish, looking blank.')
  const manners = d.word(5,'forgot their manners','Peter sets his hands on his hips; she puffs up.')
  const spell = d.cue(6,'Enunciate each word; bend low to name the nest.')
  const distinct = d.word(6,'slowly','Present the rim to him a second time.')
  const ashore = d.word(6,'drift—ashore','Point the bill towards the sand.')
  const tired = d.word(6,'too—tired','The wing tips fall into the water, so does her voice.')
  const swim = d.word(6,'swim—to—it','Demonstrate the required two strokes.')
  const what = d.cue(7,'He mistakes the strokes for quacking; shrug with both palms up.')
  const drift = d.word(7,'drift as usual','Sweep the entire nest back out to sea with one arm.')
  const repeat = d.cue(8,'She begins again with the same three stresses.')
  const all = d.word(8,'all over','Vainly show him the inside of the nest.')
  const slow = d.cue(9,'Count the beats off in the air before attempting her tempo.')
  const quacking = d.cue(10,'Five very separate words; his lips exaggerate the question.')
  const angry = d.cue(11,'Enough. Her feathers lift; the little boat heels.')
  const jay = d.cue(12,'She leans far out to deliver the insult.')
  const order = d.word(12,'I tell you','Snap the bill shut, flick spray at his knees.')
  const names = d.cue(13,'He receives the spray, blinks and checks his dignity.')
  const hot = d.word(13,'hotly','Go up on the toes to return the compliment.')
  const you = d.cue(14,'An accusing finger, all the way out.')
  const copy = d.cue(15,'Draw breath together, the heads almost mirror images.')
  const snap = d.cue(16,'Her bill shuts on the last consonant.')
  const retort = d.cue(17,'His last word leaves them in adjacent, affronted silences.')
  const { peter,bird,root } = castaway(d)
  const spatter = set.splash()
  d.s.view(1.7,5.94,1.75,0,.62)
  d.block((p,t) => {
    const worn = peak(p,ashore,tired,swim)
    const pointLand = peak(p,distinct,ashore,tired)
    const paddle = peak(p,tired,swim,what)
    const temper = hold(p,angry,jay,order,names)
    const flip = peak(p,copy,snap,retort)
    const spellOut = hold(p,spell,spell+.04,spell+.202,distinct)+hold(p,repeat,repeat+.08,all,slow)
    const show = peak(p,language,fable,clever)+peak(p,spell,distinct,ashore)+peak(p,repeat,all,slow)
    const misread = peak(p,fable,clever,truth)
    const bill = articulation(9,p,'never')[0]
    const x = 3.48+.13*sin(.53*t)+.36*ease(p,drift,all)-.21*temper-.36*ease(p,names,copy)
    const z = .93+.24*sin(.75*t)
    const yaw = west+.39*show-.58*misread+.11*cos(1.36*t)
    afloat(root,x,seaLevel(d.v,p),z,yaw,t)
    root.rotation.z += .104*temper+.12*paddle*sin(6*t)
    brood(root,bird,yaw)
    const callOut = peak(p,call,call+.048,answer)
    bird.root.rotation.y += 2.25*pointLand
    bird.root.rotation.z -= .23*peak(p,answer,language,fable)
    bird.sample({ phase:t, crouch:1-.63*temper-.42*flip-.24*spellOut,
      wings:.61*paddle+.44*temper+.24*show, swim:paddle, bite:Math.max(bill,callOut),
      shake:.56*peak(p,clever,truth,manners), turn:.64*misread-.31*show,
      pitch:.43*show +.21*bill*spellOut+.38*worn-.21*temper-.23*flip })
    spatter(x-.42,z,(t-d.phase(order))/.87,.61)

    const trySlow = hold(p,slow,quacking,quacking+.76,angry)
    const beats = trySlow*sin((p-quacking)*PI*14)
    const angryBoy = hold(p,names,hot,you,copy)
    const reply = peak(p,snap,retort,18)
    peter.place(.24,.08,east-.56*misread,.033*angryBoy)
    peter.mood.damp = 1
    peter.mood.flush = .63*angryBoy
    peter.mood.brow = .49*show-.63*(angryBoy+reply)
    peter.mood.lids = .88*peak(p,order,names,names+.34)
    peter.mood.smile = .51*misread
    peter.mood.tilt = .24*peak(p,answer,language,fable)-.19*peak(p,swim,what,drift)
    peter.mood.nod = .087*beats-.14*peak(p,you,copy,snap)+.12*reply
    peter.mood.bend = .12*show+.15*trySlow+.09*angryBoy+.24*reply
    peter.mood.jaw = .36*peak(p,answer,answer+.045,language)
    peter.watch(bird.root,1-misread)
  })
  d.contact((p,t) => {
    const cup = hold(p,answer,answer+.024,answer+.074,language)
    const hips = hold(p,truth,manners,swim,what)
    const palms = hold(p,tired,what,what+.51,drift)
    for (const hand of hands) {
      const k = side(hand)
      peter.hand(hand,peter.at('lips',k*.087,.002,.041),cup,.27)
      peter.hand(hand,peter.at('hips',k*.172,.059,.047),hips,.42)
      peter.hand(hand,ahead(peter,k*.282,.23,.82),palms,.09,.03,vec(0,1,0))
    }
    const sweep = ease(p,what+.53,drift)
    peter.hand('left',ahead(peter,.12+.26*sweep,.29-.19*sweep,.81),
      hold(p,what+.38,what+.53,drift,repeat),.09)
    peter.hand('right',vec(.67,1.21,1.02),peak(p,fable,clever,truth),.7,.03)
    peter.hand('right',ahead(peter,-.154,.31,.93+.065*sin(10*t)),hold(p,slow,quacking,10.72,angry),.88,.12)
    peter.hand('right',ahead(peter,-.132,.41,.92),hold(p,hot,you,you+.36,copy),.82,.01)
    peter.hand('left',peter.at('chest',.06,.08,.14),peak(p,order,names,hot),.14)
  })
  d.guide(bird.root,'A very slow explanation',false,.38)
  d.guide(peter,undefined,true)
}
