import type { Vector3 } from 'three'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { atTree, boys, bundle, line, shore, station, travelling, waiting, type Picket } from './company'
import { drum } from './instruments'
import { aboutWaist, atan2, cos, fold, half, home, mark, outside, PI, settle, sin, type Wood } from './marks'

type Foot = readonly [x: number, z: number, yaw: number]
type Catch = {
  man: Performer
  receive: number
  throw: number
  feet: Foot
  deliver: Foot
  tree: boolean
}
type Support = { centre: Vector3; fold: number; yaw: number; roll: number; pitch: number }

// Receive on the right side, close the elbows through the dip and push
// off the left foot. The FREE part of the arc joins the very same poses
// used by the fingers. Don't blend two actors' hands in mid-air.
function cradled(c: Catch, p: number): Support {
  const u = ramp(p,c.receive,c.throw), load = sin(PI*u)
  const gather = c.tree ? ease(u,.08,.57) : 1
  const [ax,az,a] = c.feet, [bx,bz,b] = c.deliver
  const step = ease(u,.18,1)
  const yaw = turn(a,b,step), x = mix(ax,bx,step), z = mix(az,bz,step)
  const reach = .418 - .042*load
  const y = mix(.91,1.29,gather) + .145*u - .119*load*gather
  return { centre:vec(x+reach*sin(yaw),y,z+reach*cos(yaw)), fold:gather,
    yaw, roll:-half*gather, pitch:-.104*load*gather }
}

function airborne(out: Catch, into: Catch, p: number, turnOver: boolean): Support {
  const u = ramp(p,out.throw,into.receive), rise = 4*u*(1-u)
  const a = cradled(out,out.throw), b = cradled(into,into.receive)
  const centre = a.centre.lerp(b.centre,u)
  // The throws from the back of the house must clear a standing man.
  centre.y += (out.tree && out.deliver[1]<2 ? 1.32 : .61)*rise
  centre.z += .17*rise
  return { centre, fold:1, yaw:turn(a.yaw,b.yaw,u), pitch:.39*rise,
    roll:-half - (turnOver ? 2*PI*ease(u,0,1) : .67*sin(2*PI*u)) }
}

const feeds: Record<Picket, [first: number, delivery: Foot]> = {
  nibs:[4,[3.88,1.15,-.21]], john:[3,[1.31,5.24,PI+.16]],
  twin2:[3,[2.04,1.27,-.51]], michael:[2,[-.42,5.1,PI+.17]],
  tootles:[0,[-4.03,.68,-.22]], twin1:[1,[-2.54,1.06,-.09]],
  slightly:[4,[3.54,5.26,PI+.34]],
}

/** The named relay is in foreground time. The rest is a pipeline:
 * one pair of hands cannot be supporting two different boys at once.
 * Work back from Noodler, with a separate slot for every one of them. */
function crossings(d: Direction, wood: Wood, pair: Performer[], posts: Record<Picket,Performer>) {
  d.cue(d.start,'Cecco listens with his ear against the opening. Leave his hands quite empty.')
  const first = d.word(1,'first to emerge','Curly starts up the shaft; his fist leads the crown of the head.')
  d.word(1,'He rose','The soles clear the last dark ring. Cecco gives ground.')
  const seize = d.word(1,'arms of Cecco','Catch Curly upright; fold him across both arms and turn for the line.')
  const loose = d.word(1,'flung him','Cecco steps clear of the root flare. No cut between release and reception.')
  const smee = d.word(1,'Smee','The boatswain dips his elbows to spare the small of the back.')
  const starkey = d.word(1,'Starkey','Catch the turning jacket, draw in, transfer the weight to the other foot.')
  const jukes = d.word(1,'Bill Jukes','Bill takes him on two tattooed forearms; the other mouths are stirring.')
  const noodler = d.word(1,'Noodler','An awkward catch in the reversed hands; hold a beat longer.')
  const toss = d.word(1,'tossed','Let the jacket clear the fingers. The tall man stands aside.')
  const drop = d.word(1,'feet of','Curly lands in a fold of fur against the tall man’s boots.')
  const all = d.word(1,'All the boys','The two courses past the sides of the cottage join the first line.')
  d.word(1,'plucked','Turn at each mouth before the arms open; the twins come from opposite sides.')
  d.word(1,'ruthless manner','Michael tries to hold his knees high. No breath between catches.')
  d.word(1,'several of them','Keep the two lines in counterpoint; one goes up as the other comes down.')
  d.word(1,'bales of goods','Slightly is last and heaviest. Noodler has to take him lower.')
  const end = d.word(1,'hand to hand','Clear the avenue, shutting the boys in between the crew and the cottage.')
  const main = [seize,smee,starkey,jukes,noodler]
  const chains = boys.map((boy,i) => {
    const child = d.actor(travelling[boy],wood.trees[boy].x,wood.trees[boy].z)
    const chain: Catch[] = []
    let rise = first, land = drop
    const receive = (man: Performer, from: number, to: number, feet: Foot, deliver: Foot, tree=false) =>
      chain.push({man, receive:from, throw:to, feet, deliver, tree})
    if (boy==='curly') {
      main.forEach((p,j) => {
        const begin: Foot = j ? [...station(j),-.52] : atTree(wood,'curly')
        receive(pair[j],p,j===0 ? loose : j===4 ? toss : mix(p,main[j+1],.435),
          begin,[...station(j),.5],j===0)
      })
    } else {
      const [entry,send] = feeds[boy]
      const period = (end-all)/6.57
      land = end-period*(7-i)
      const at = (j: number) => land - .029 - period*(4-j) - .018
      const take = at(entry)-.146
      rise = take-.066
      receive(posts[boy],take,at(entry)-.038,atTree(wood,boy),send,true)
      for (let j=entry; j<5; ++j) receive(pair[j],at(j),at(j)+.018,
        [...station(j),-.52],[...station(j),.5])
    }
    return { boy, child, i, chain, rise, land, baggage:bundle(d,wood,boy) }
  })
  return chains
}

function body(wood: Wood, track: ReturnType<typeof crossings>[number], p: number) {
  const {boy,chain,i,rise,land} = track
  const start = chain[0], last = chain.at(-1)!
  if (p<start.receive) {
    const t = wood.trees[boy]
    const up = ease(p,rise,mix(rise,start.receive,.69))
    const step = ease(p,mix(rise,start.receive,.68),start.receive)
    const tip = cradled(start,start.receive)
    const centre = outside(t,0,0,mix(-1.16,.787,up))
    centre.y += .016*sin(4*PI*up)
    return { ...tip, centre:centre.lerp(tip.centre,step), yaw:turn(t.yaw,tip.yaw,step) }
  }
  for (const [j,c] of chain.entries()) {
    if (p>=c.receive && p<=c.throw) return cradled(c,p)
    if (p<c.receive) return airborne(chain[j-1],c,p,(i+j)%3===2)
  }
  const [x,z,yaw] = shore[boy]
  const fall = ramp(p,last.throw,land), bounce = ramp(p,land,land+.026)
  const stop = ease(p,land,land+.038)
  const reel = sin(PI*bounce)
  const ground = vec(station(5)[0]-.27,.31,2.94)
  const centre = cradled(last,last.throw).centre.lerp(ground,fall)
  centre.y += 4*fall*(1-fall)*.38
  centre.lerp(vec(x,.31,z),stop)
  centre.y += .125*reel
  return { centre, fold:1, yaw:turn(.5,yaw,ease(p,last.throw,land+.036)), pitch:-.21*reel,
    roll:mix(-half,0,ease(fall,.15,1))+.34*reel }
}

function receive(man: Performer, child: Performer, c: Catch, p: number, folded: number) {
  const close = hold(p,c.receive-.012,c.receive,c.throw,c.throw+.01)
  if (close<=0) return
  for (const left of [true,false]) {
    // At the shaft both hands are at the two side seams of a vertical
    // jacket. As the child tips, slide one under the shoulders, the
    // other under the seat. Use *this* sample's sockets on the coat.
    const side = left ? 'left' : 'right'
    const hip = child.at('waist',left ? .15 : -.15,0,-.04)
    const under = left ? child.at('chest',.113,.024,-.064) : child.at('hips',.121,-.054,-.063)
    man.hand(side,hip.lerp(under,folded),close,.37,.29,vec(0,1,0))
  }
}

function relayLine(d: Direction, wood: Wood) {
  const men = line.map((id,i) => d.actor(id,...station(i),i===5 ? -half : -.52))
  const posts = waiting(d,wood)
  const tracks = crossings(d,wood,men,posts)
  const loaders = [...men.slice(0,5), ...Object.values(posts)].map(man => {
    const events = tracks.flatMap(t => t.chain.filter(c=>c.man===man).map(c=>({c,t})))
      .sort((a,b)=>a.c.receive-b.c.receive)
    return { man, events }
  })
  const follow = mark(d,'From hand to hand')
  const tall = men[5]
  d.block(p=>{
    for (const {man,events} of loaders) {
      const event = events.find(({c})=>p<=c.throw) ?? events.at(-1)!
      const {c,t} = event
      const previous = events[events.indexOf(event)-1]?.c
      const f = ease(p,c.receive,c.throw), enter = ease(p,c.receive-.032,c.receive)
      const after = ease(p,c.throw,c.throw+.017)
      const brace = peak(p,c.receive-.014,mix(c.receive,c.throw,.38),c.throw+.006)
      const [sx,sz,a] = c.feet, [tx,tz,b] = c.deliver
      const move = ease(ramp(p,c.receive,c.throw),.18,1)
      const step = move*Math.hypot(tx-sx,tz-sz)
      const home = men.indexOf(man)
      const withdraw = ease(p,events.at(-1)!.c.throw+.011,events.at(-1)!.c.throw+.082)
      const reset = previous ? turn(previous.deliver[2],a,ease(p,previous.throw,c.receive)) : a
      const rotation = turn(reset,b,move)
      man.place(mix(sx,tx,move)+(home>=0 ? -.23 : .47)*withdraw,
        mix(sz,tz,move)+(home>=0 ? -.77 : sz>5 ? .97 : -.32)*withdraw,turn(rotation,.52,withdraw))
      if (step) man.stride(step,Math.sin(PI*move))
      man.pose('brace',(t.boy==='slightly' ? .83 : .52)*brace)
      man.pose('embrace',.72*enter*(1-after))
      man.mood.twist = -.19 + .44*f - .19*after
      man.mood.bend = .18*brace + .32*(c.tree ? enter*(1-f) : 0)
      man.mood.brow = -.22*enter+.21*after
      man.watch(t.child,1-.54*after)
    }
    let attention = tracks[0]
    for (const t of tracks) {
      const { child, rise, land, chain, i } = t
      const pose = body(wood,t,p)
      child.visible = p>=rise
      if (!child.visible) continue
      aboutWaist(child,pose.centre,pose.yaw,pose.roll,pose.pitch)
      child.pose('sit',pose.fold)
      child.mood.bend = .42*pose.fold
      child.mood.nod = .29*pose.fold
      child.mood.lids = .7*peak(p,land-.012,land,land+.017)
      child.mood.jaw = .39*hold(p,chain[0].receive-.02,chain[0].receive,land,land+.03)
      child.mood.grief = (.36+i*.037)*ease(p,land-.015,land+.04)
      child.mood.tears = (i===4 ? .91 : .33)*ease(p,land,land+.111)
      if (p>land) child.watch(tall, .63)
      if (p>=attention.land && p<=land) attention = t
    }
    const catchUp = tracks.find(t=>p<t.land) ?? tracks.at(-1)!
    const duck = tracks.reduce((v,t)=>Math.max(v,peak(p,t.land-.016,t.land,t.land+.022)),0)
    tall.place(station(5)[0]+.097*duck,2.58,-1.02-.33*duck)
    tall.pose('crouch',.27*duck+.67*ease(p,1.986,2.22))
    tall.mood.nod = .18*duck
    tall.watch(catchUp.child)
    follow(p<tracks[0].rise+.062 ? vec(men[0].x,1.79,men[0].z) :
      body(wood,attention,p).centre.add(vec(0,.49,0)))
  })
  d.contact(p=>{
    for (const t of tracks) {
      const state = body(wood,t,p)
      if (t.child.visible) settle(t.child,state.centre)
      t.baggage(t.child,p,t.chain[0].receive)
      if (!t.child.visible) continue
      fold(t.child,state.fold)
      for (const c of t.chain) receive(c.man,t.child,c,p,state.fold)
    }
  })
  return { men, tracks }
}

export function relay(d: Direction, wood: Wood) {
  home(d,.04)
  drum(d)
  const { men, tracks } = relayLine(d,wood)
  const tree = wood.trees.wendy
  const hook = d.actor('hook',-3.77,6.53,1.51)
  const wendy = d.actor('wendyCloak',tree.x,tree.z,tree.yaw)
  const tink = d.actor('tink',-1.37,1.34)
  const hat = prop(d.s,'hookHat')
  hat.name = 'Formal salute · loose hat'
  const follow = mark(d,'Wendy Darling',true)
  const clear = d.cue(2,'The noise dies with the last catch. Hook steps out of the avenue.')
  const arrival = d.word(2,'Wendy','Her face comes into the light last of all; not a hand is laid on her.')
  const last = d.word(2,'last','A half-step on the grass. The escort draws back his heels.')
  const politeness = d.word(2,'ironical politeness','Hide the hook behind the frock coat; fingers find the brim.')
  const salute = d.word(2,'hat to her','Lift the hat in a very correct arc, inclining the head separately.')
  const offer = d.word(2,'offering','Replace the hat. Leave the left elbow out instead of taking her hand.')
  const elbow = d.word(2,'his arm','Wendy takes hold of that sleeve of her own accord.')
  const walk = d.word(2,'escorted','Do not hurry her; shorten the stride to match her short legs.')
  const halt = d.word(2,'being gagged','The other boys are silenced; her eyes are still on his face.')
  const bow = d.word(2,'distingué','The captain gives a second bow without relinquishing the arm.')
  const silence = d.word(2,'too fascinated','Wendy starts a cry and thinks better of it.')
  const confide = d.word(3,'entranced','Hold that tiny upward turn at both corners of her mouth.')
  const slip = d.word(3,'unhanded','Loosen just the forefinger; she could have let go. She did not.')
  const horror = d.word(3,'hurled','She glances across at the line of throwers.')
  const turnTo = d.word(3,'tying of the children','Set her down with her brothers and turn the captain’s attention.')
  const find = d.word(3,'Slightly’s secret','The captain notices one knot that will not come home.')
  const slightly = tracks.at(-1)!.child
  const grip = (p: number) => hold(p,offer,elbow,horror,turnTo)
  const raise = (p: number) => peak(p,politeness,salute,offer)
  d.s.view(-2.03,7.12,-4.04,4.86,1.18)
  d.block(p=>{
    const f = ease(p,walk,halt)
    const stage = ease(p,clear,last), ready = ease(p,last,offer)
    const retreat = ease(p,horror,turnTo)
    const yaw = atan2(1.45+3.77,4.65-6.53)
    const x = mix(-3.77,1.45,f), z = mix(6.53,4.65,f)
    const u = mix(-.21,-.48,ready)
    hook.place(x-.78*retreat,z-.98*retreat,turn(turn(1.37+u,yaw,ready),1.99,retreat))
    hook.stride(5.55*f,sin(PI*f))
    hook.mood.bend = .23*raise(p)+.31*peak(p,halt,bow,silence)
    hook.mood.tilt = .073*stage
    hook.mood.smile = .46*hold(p,clear,salute,turnTo,find)
    hook.mood.flush = .6*ease(p,turnTo,find)
    wendy.visible = p>=clear
    const up = ease(p,clear,arrival)
    const step = ease(p,arrival,last)
    const [wx,wz,wa] = shore.wendy
    wendy.place(mix(mix(tree.x,x+.5*cos(yaw),step),wx,retreat),
      mix(mix(tree.z,z-.5*sin(yaw),step),wz,retreat),
      turn(turn(tree.yaw,yaw,ready),wa,retreat),-1.62*(1-up))
    wendy.stride(1.81*step+5.55*f,Math.max(sin(PI*step),sin(PI*f)))
    wendy.pose('crouch',retreat)
    wendy.mood.jaw = .25*peak(p,bow,silence,confide)
    wendy.mood.brow = .41*stage-.52*retreat
    wendy.mood.smile = .26*peak(p,silence,confide,horror)
    hook.watch(p<2 ? men[0] : p<horror ? wendy : slightly,.85)
    wendy.watch(p<horror ? hook : slightly)
    tink.route(p,[1,-1.37,1.34,0,1.61],[clear,-1.2,1.44,-.31,1.86],
      [elbow,-1.29,1.42,-.55,1.58],[bow,.69,1.57,.62,2.07],[find,1.39,1.33,.57,1.71])
    tink.fly(.8)
    tink.mood.glow = .14
    tink.watch(p<2 ? tracks[0].child : wendy)
    follow(p<arrival ? vec(tree.x,1.4,tree.z) : vec(wendy.x,1.35-.24*retreat,wendy.z))
  })
  d.contact(p=>{
    const saluteHeight = raise(p)
    const remove = p>=politeness && p<offer
    const worn = hook.part('Hook hat')
    hook.part('Hook holder').visible = false
    worn.visible = !remove
    hat.visible = remove
    if (remove) {
      hat.position.copy(point(worn,.145*saluteHeight,.223*saluteHeight,.043*saluteHeight))
      worn.getWorldQuaternion(hat.quaternion)
      hat.rotateX(-.43*saluteHeight).rotateZ(-.29*saluteHeight)
      hook.hand('left',point(hat.getObjectByName('brim')!),1,.84)
    } else if (p>=offer && p<turnTo) {
      const weight = grip(p)
      hook.hand('left', hook.local(.31,1.081,.182),weight,.37)
      wendy.hand('right',hook.at('twistL',.028,0,.037),weight,.75,.63*(1-peak(p,confide,slip,horror)))
    }
    if (p>=halt) for (const {child,i} of tracks) {
      child.hand('right',child.at('lips',-.023,-.012,.023),ease(p,halt+i*.016,bow+i*.016),.19)
    }
  })
}
