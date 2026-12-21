import type { Group, Vector3 } from 'three'
import { type Direction, type Hand, ease, hold, mix, peak, point, vec, turn } from '../direction'
import { seaLevel } from '../lagoon'
import { hoard } from './hoard'
import { castaway, inHat, onWing, tarpaulin } from './islet'
import { type Lagoon, afloat, ahead, atan2, east, west, PI, sin, cos, focus } from './navigation'
import { eggSeat } from './nest'
import { onStave, hatYaw } from './stave'

// The eggs belong to a vessel only when at rest. During a handoff the
// socket supplies their centre but gravity, not the wrist, sets the axis.
function seat(egg: Group, parent: Group, at: Vector3, invert = false) {
  if (egg.parent !== parent) parent.add(egg)
  egg.position.copy(at)
  egg.rotation.set(invert ? PI : 0,0,0)
}

export function eggs(d: Direction, set: Lagoon) {
  const resolve = d.cue(d.start,'The bird turns back. All her remaining strength goes into the downstroke.')
  const effort = d.word(18,'last mighty effort','Both wing tips scoop; carry the rushes across the drowned shelf.')
  const hit = d.word(18,'against the rock','The gunwale checks; her body keeps going.')
  const up = d.word(18,'up she flew','Jump clear of both white eggs.')
  const clear = d.word(18,'meaning clear','Hold above the empty seat instead of flying away.')
  const know = d.cue(19,'His eyes follow the arc back down to the nest.')
  const grip = d.word(19,'clutched','Catch the nearest binding with the left hand and draw it in.')
  const wave = d.word(19,'waved','Free hand high: three extravagant sweeps of thanks.')
  const high = d.word(19,'fluttered overhead','The bill follows the rim, not his greeting.')
  const look = d.word(19,'not even','The wave runs down. Trace her gaze towards the lining.')
  const count = d.cue(20,'Count them, touching neither yet.')
  const fingers = d.word(20,'two large white eggs','Open a palm on each side of the pair.')
  const lift = d.word(20,'lifted','Take one in each hand. Keep them upright and together.')
  const ponder = d.word(20,'reflected','Stand up slowly to consider them at eye height.')
  const cover = d.word(20,'covered','She screens both eyes with her primaries.')
  const peep = d.word(20,'peeping','Open the narrowest gap in the right fan.')
  const spy = d.cue(21,'One side of his head turns towards the old marker.')
  const mark = d.word(21,'stave on the rock','Measure the two eggs against the shape on the post.')
  const { peter,bird,root,eggs:pair,hat } = castaway(d)
  hoard(d,set)
  const spare = d.word(21,'The stave was still','Set the left egg softly back into its hollow to free one hand.')
  const brim = d.word(21,'Starkey','A hand under the brim; lift the tarpaulin clear of the stake.')
  const flip = d.word(21,'deep tarpaulin','Roll it over the wrist without tipping the other egg.')
  const level = d.word(21,'broad brim','Test the depth with a glance. Steady the open crown.')
  const first = d.word(21,'put the eggs','The egg in the right palm passes over the near edge.')
  const fetch = d.word(21,'into this hat','Slip that hand back to the one in the lining.')
  const second = d.word(21,'and set','Place the second beside the first. Keep the brim level.')
  const launch = d.word(21,'lagoon','Transfer the weight to the water. Do not let go too early.')
  const float = d.word(21,'beautifully','Let the little vessel rock free of his fingertips.')
  const wake = set.wake(), spray = set.splash(), ripple = set.splash()
  d.s.view(1.52,4.39,.9,.04,.77)
  d.block((p,t) => {
    const surge = ease(p,effort,hit), brake = peak(p,hit-.05,hit,up)
    const draw = ease(p,grip,wave), air = ease(p,up,clear)
    const water = seaLevel(d.v,p)
    const x = mix(3.48,1.03,surge)-.184*draw
    const z = mix(.86,.08,surge)
    afloat(root,x,water,z,west,t,1-.64*draw)
    root.rotation.x += .15*brake
    const fly = onWing(t)
    bird.root.position.copy(point(root,0,.12,0)).lerp(fly,air)
    bird.root.position.y += .23*sin(PI*air)
    bird.root.rotation.set(.24*brake-.13*sin(PI*air),
      turn(west,atan2(.75-fly.x,-fly.z),air),-.08*sin(3*t)*air,'YXZ')
    const coverFace = hold(p,cover,cover+.091,peep-.04,peep)
      +.42*hold(p,peep-.04,peep,spy,mark)
    bird.sample({ phase:t, wings:air+(1-air)*hold(p,resolve,effort,hit,up),
      swim:hold(p,resolve,effort,hit,up), crouch:1-air, cover:coverFace,
      pitch:.12+.52*air-.21*peak(p,lift,ponder,cover)+.14*peak(p,wave,high,look),
      turn:-.16*peak(p,high,look,count)+.34*peak(p,brim,level,launch) })
    wake(x,z,west,.96*hold(p,resolve,effort,hit,up),1.34)
    spray(.63,z,(t-d.phase(hit))/.95,.58)
    ripple(.19,-.29,(t-d.phase(launch))/.76,.29)

    const crouch = hold(p,know,grip,lift,ponder)+hold(p,21.60,spare,spare+.006,brim)
      +ease(p,flip,level)
    const stake = hold(p,spare,brim,brim+.015,level)
    const towardsHat = ease(p,first-.012,first)
    const setDown = ease(p,second,launch)
    const move = d.u(p,hit,grip)
    peter.place(.24+.187*move+.038*stake,.08-.11*stake-.074*towardsHat,
      east+1.03*stake+.43*towardsHat+1.51*setDown)
    peter.pose('crouch',crouch)
    peter.mood.damp = 1
    peter.mood.bend = .29*crouch-.24*hold(p,grip,wave,look,count)+.14*setDown
      +.172*hold(p,count,fingers,lift,ponder)
    peter.mood.smile = .89*hold(p,know,grip,high,look)+.57*ease(p,launch,float)
    peter.mood.tilt = -.21*peak(p,lift,ponder,peep)+.16*peak(p,spy,mark,21.5)
    peter.mood.brow = .45*peak(p,up,clear,grip)+.2*peak(p,cover,peep,spy)
    const eyes = bird.root.position.clone().lerp(root.position,hold(p,look,count,lift,ponder))
    eyes.lerp(vec(.68,.94,.08),hold(p,lift,ponder,spy,mark))
    eyes.lerp(vec(...onStave),hold(p,spy,mark,brim,flip))
    eyes.lerp(vec(.78,.52,-.11).lerp(vec(.19,.25,-.29),setDown),ease(p,brim,flip))
    peter.watch(eyes)
  })

  d.contact((p,t) => {
    const thank = hold(p,grip,wave,high,look)
    peter.hand('left',point(root,-.136,.153,.38),hold(p,know,grip,count,fingers),.8)
    const arc = 4.9*PI*ease(p,wave,high)
    peter.hand('right',ahead(peter,-.17-.166*cos(arc),.21,.972+.073*sin(arc)),thank,.07)

    // The near edge is a moving socket throughout the inversion. First
    // clear the full length of the stave before rotating over the palm.
    const draw = ease(p,brim,brim+.022), invert = ease(p,brim+.022,level)
    const send = ease(p,second,launch)
    tarpaulin(hat,d,p,t,.19,-.29)
    const water = hat.position.clone(), angles = hat.rotation.clone()
    hat.rotation.set(PI*invert+(angles.x-PI)*send,turn(mix(hatYaw,east,invert),angles.y,send),
      angles.z*send,'YXZ')
    hat.position.set(...onStave)
    hat.position.y += .197*draw
    hat.position.lerp(vec(.771,.552,-.178),invert).lerp(water,send)
    hat.position.z += .176*sin(PI*invert)
    const socket = point(hat,0,0,.208)
    const carrying = hold(p,spare+.002,brim,launch,float)
    const left = peter.hand('left',socket,carrying,.69)
    // Clearances at the wrist during the roll come from this sample's arm.
    const free = hold(p,brim,brim+.023,second,launch)
    hat.position.addScaledVector(left.sub(socket),free)

    function cup(hand: Hand, target: Vector3, weight = 1) {
      const centre = vec(0,.018,hand === 'left' ? .021 : -.021)
      const palm = vec(0,.78,hand === 'left' ? .63 : -.63)
      const actual = peter.hand(hand,target.clone().sub(centre),weight,.54,.43,palm)
      return actual.add(centre)
    }
    const placed = first+.009
    for (const i of [0,1]) {
      const home = vec(...eggSeat(i)), bowl = point(root,home.x,home.y,home.z)
      const landed = inHat(i), under = point(hat,landed.x,landed.y,0)
      const hand = i ? 'right' : 'left'
      const start = i ? level : fetch, end = i ? placed : second
      if (p <= lift) {
        seat(pair[i],root,home)
        cup(hand,bowl,ease(p,fingers,lift))
      } else if (p >= end) {
        seat(pair[i],hat,landed,true)
      } else if (p >= start) {
        // Raise clear of the lip, lower, open the palm. Leave the last
        // short drop to gravity rather than following it into the crown.
        const held = i ? vec(.72,.71,.12) : bowl
        const over = end-.006
        const u = ease(p,start,over)
        const target = held.lerp(under.clone().add(vec(0,.15,0)),u)
        target.y += (i ? .084 : .186)*sin(PI*u)
        const guided = cup('right',target)
        target.lerp(guided,hold(p,start,start+.002,over-.003,over))
        seat(pair[i],d.s.live,target.lerp(under,ease(p,over,end)))
      } else if (!i && p>=spare) {
        seat(pair[i],root,home)
        cup('left',bowl,1-ease(p,spare,spare+.014))
        if (p>=placed) {
          // Return from the far side of the crown to the open lining.
          const u = ease(p,placed,fetch)
          const to = point(hat,.044,-.053,0).lerp(bowl,u)
          to.y += .11*sin(PI*u)
          cup('right',to)
        }
      } else {
        const up = ease(p,lift,ponder)
        const back = ease(p,21.60,spare)
        const held = vec(.679,.948+.014*sin(2*t+i),i ? .205 : -.036)
        if (i) held.lerp(vec(.72,.71,.12),ease(p,spare,level))
        const u = up*(i ? 1 : 1-back)
        const target = bowl.clone().lerp(held,u)
        target.y += .04*sin(PI*u)
        const guided = cup(hand,target)
        seat(pair[i],d.s.live,target.lerp(guided,ease(u,0,.08)))
      }
    }
    if (p>=second) cup('right',point(hat,-.044,-.053,0),1-ease(p,second,launch))
  })
  d.guide(root,'The last stroke',false,.36)
  focus(d,'Two white eggs',true,() => point(pair[0]).lerp(point(pair[1]),.5).add(vec(0,.112,0)))
}
