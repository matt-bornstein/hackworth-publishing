import { Quaternion } from 'three'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { caskets, poppy } from './border'
import { crossing, pace, palmAtHeart } from './crossings'

const { sin, cos, exp } = Math

/** At this distance two eyes trained on the same *direction* will miss one
 * another. Let the sightlines converge, including during Mary's descent. */
function meet(a: Performer, b: Performer, w: number) {
  if (!w) return
  const centre = b.at('eyeL').lerp(b.at('eyeR'),.5)
  for (const side of ['eyeL','eyeR']) {
    const eye = a.part(side)
    const sight = eye.parent!.worldToLocal(centre.clone()).sub(eye.position).normalize()
    eye.quaternion.slerp(new Quaternion().setFromUnitVectors(vec(0,0,1),sight),w)
  }
}

export function flower(d: Direction) {
  const {s} = d
  const start = d.cue(1,'The child has a private occupation among the poppies. Mary has stopped hers.')
  const except = d.word(1,'except one','A listening turn, very briefly; no boy in this garden.')
  const know = d.word(1,'soon know','An open hand passes over the low bud, finding no red there.')
  const wendy = d.word(1,'Wendy knew','Follow the next stem up with the eyes. Come round it to the right.')
  const two = d.word(1,'two years old','A last short step, a little over-balanced at the toe.')
  const play = d.word(1,'playing','Sink on both knees and tickle the bottom of the blossom.')
  const garden = d.word(1,'a garden','Separate finger and thumb to admit the stalk.')
  const pinch = d.word(1,'plucked','Close on green below the calyx. Draw the whole plant towards the pinafore.')
  const breakAt = d.word(1,'another flower','The stem parts below her fist. Its other end lashes back into the border.')
  const turnAt = d.word(1,'flower and','Turn under the upright flower; look for the person to show it to.')
  const run = d.word(1,'ran with it','Push off; two uneven running strides and a very short one.')
  const mother = d.word(1,'mother.','Brake hard enough to make the flower nod. Mary gives ground at the knee.')
  const offer = d.word(1,'I suppose','Offer the flower up as high as the arm will go. Keep hold.')
  const eyes = d.word(1,'looked rather','Mary is looking at Wendy now, not at the flower. Wendy catches her eye.')
  const joy = d.word(1,'delightful','It is a laugh at first. Her left hand comes under the gift.')
  const hand = d.word(1,'put her hand','The other hand rises across the bodice, fingers spreading.')
  const heart = d.word(1,'her heart','Lay the palm against the left side. An intake of breath.')
  const cry = d.word(1,'Oh, why','The laugh catches halfway through. Ask it very much in earnest.')
  const stay = d.word(1,'remain','Draw the child close with the free hand; don’t break the gaze.')
  const ever = d.word(1,'for ever','The hand stays where it is, even after the words are out.')
  const pause = d.word(1,'all that passed','Wait for the child to speak. She does not.')
  const change = d.word(1,'henceforth','Wendy lowers her prize just enough to see the hand over the heart.')
  const must = d.word(1,'must grow up','Her own empty hand tries the position; it fits.')
  const always = d.word(1,'always know','Look back up, no longer expecting applause.')
  const end = d.word(1,'beginning of the end','A breath together, then Mary lets her hand fall before Wendy does.')
  const home = d.cue(2,'14 is across the square. Mary glances through the gate and back.')
  const chief = d.word(2,'the chief one','Tuck back a stray lock, once, against the child’s temple.')
  const mouth = d.word(2,'sweet mocking mouth','The smile returns on one side first.')
  const box = d.word(2,'tiny boxes','Find the brass catch on the lacquer box on the basket.')
  const within = d.word(2,'one within','Open the first lid with the side of a forefinger.')
  const east = d.word(2,'puzzling East','A second, smaller catch is waiting in the same place.')
  const more = d.word(2,'always one more','Leave the innermost lid quite shut; turn back to Wendy.')
  const kiss = d.word(2,'one kiss','Wendy notices that corner, lifts her empty hand towards it.')
  const missed = d.word(2,'could never get','Mary turns her cheek; the finger just misses the smile.')
  const right = d.word(2,'right-hand corner','The flower is still in the other hand. Let them enjoy the joke.')

  const child = d.actor('toddler',-14.28,12.48,-2.16)
  const mary = d.actor('mary',-12.18,12.13,-1.46)
  const {flower: bloom, head, breakPoint, bend} = poppy(s)
  const lids = caskets(s)
  d.follow(child,mary)
  s.view(-14.74,15.98,-13.692,12.07,.9)
  const arrival = crossing([-14.28,12.48],[-14.52,12.31],[-14.655,12.03])
  const path = crossing([-14.655,12.03],[-14.38,12.165],[-13.49,12.28],[-12.98,12.26])
  const runAt = (p:number) => pace(ramp(p,run,mother),.39,.25)
  const lookIn = (p:number) => hold(p,chief,box,more,kiss)
  const reach = (p:number) => hold(p,kiss,missed,missed+.038,right)
  const pull = (p:number) => ease(p,pinch,breakAt)
  const rock = (p:number) => {
    const t = Math.max(0,d.phase(p)-d.phase(breakAt))
    return exp(-5*t)*sin(19*t)
  }
  const holdHeart = (p:number) => hold(p,hand,heart,always,end)
  const present = (p:number) => hold(p,mother,eyes,pause,must)
  const together = (p:number) => hold(p,offer,eyes,pause,change)
    + d.u(p,must,always)*(1-d.u(p,home,chief)) + ease(p,missed,right)

  d.block((p,t)=>{
    const approach = arrival(d.u(p,know,two))
    const pluck = hold(p,two,garden,breakAt,run)
    const r = path(runAt(p)), push = peak(p,turnAt,run,mother)
    const arrive = peak(p,run,mother,offer), close = hold(p,stay,ever,chief,box)
    const forward = reach(p)
    const x = p<run ? approach.x : r.x+.092*close+.143*forward
    const z = p<run ? approach.z : r.z
    const into = turn(-2.16,-1.28,ease(p,wendy,two))
    const yaw = turn(turn(into, r.yaw, ease(p,breakAt,run)), 1.74, ease(p,mother,eyes))
    child.place(x,z, yaw-.08*close+.05*forward, .016*forward)
    if (p<run) child.stride(approach.distance,approach.weight)
    else child.stride(r.distance,r.weight,true)
    child.pose('crouch',.59*pluck+.12*arrive+.17*push)
    child.mood.bend = .065*pluck+.11*push-.067*arrive+.09*forward
    child.mood.swing = r.weight*sin(r.distance*7.9)
    child.mood.tilt = -.13*peak(p,start,except,know)+.09*peak(p,play,garden,pinch)
      + .061*hold(p,joy,heart,stay,pause) - .17*peak(p,change,must,always)
    child.mood.smile = .18+.5*hold(p,play,breakAt,ever,change)+.35*ease(p,missed,right)
    child.mood.brow = .31*peak(p,two,pinch,run)+.4*hold(p,cry,ever,must,end)
    child.mood.jaw = .16*peak(p,breakAt,run,offer)+.093*peak(p,cry,stay,pause)
    child.mood.flush = .27*hold(p,run,mother,always,home)

    const kneel = d.u(p,run,offer), bendDown = peak(p,run,offer,eyes)
    mary.place(-12.18+.045*arrive,12.13,turn(-1.43,-2.52,lookIn(p))-.085*close+.24*forward)
    mary.pose('kneel',kneel)
    mary.mood.lean = .095*bendDown-.083*holdHeart(p)+.15*close+.24*forward
    mary.mood.twist = -.14*lookIn(p)-.13*peak(p,chief,mouth,box)+.19*forward
    mary.mood.tilt = .11*peak(p,offer,joy,cry)-.13*hold(p,stay,ever,must,end)
      +.13*peak(p,more,kiss,missed)-.16*forward
    mary.mood.nod = -.072*peak(p,hand,cry,stay)+.065*peak(p,more,kiss,missed)
    mary.mood.brow = .45*peak(p,run,offer,joy)+.36*hold(p,hand,cry,ever,change)
    mary.mood.smile = .18+.58*hold(p,turnAt,joy,heart,stay)+.34*hold(p,chief,mouth,kiss,right)
    mary.mood.grief = .16*hold(p,cry,ever,change,always)
    mary.mood.flush = .26*hold(p,eyes,heart,stay,must)
    mary.mood.tears = .13*hold(p,heart,ever,change,end)

    const plant = vec(-14.92+.068*pull(p),.55,12)
    const basket = vec(-12.46,.52,11.62)
    const house = vec(0,8,-7)
    const atMother = d.u(p,breakAt,turnAt)
    const face = vec(mary.x,1.5-.47*kneel,mary.z)
    child.watch(plant.lerp(face,atMother)
      .lerp(vec(mary.x-.2,.8,mary.z),peak(p,pause,change,always)).lerp(basket,lookIn(p)))
    const gaze = vec(child.x,.755-.092*pluck,child.z)
    mary.watch(gaze.lerp(plant,hold(p,start,know,breakAt,turnAt))
      .lerp(vec(child.x+.22,.79,child.z+.086),peak(p,run,mother,eyes))
      .lerp(house,peak(p,home,home+.042,chief)).lerp(basket,lookIn(p)))

    // A tremor in a stalk is not a clock on the set. It dies completely
    // while she runs, and is present at the first frame of a direct seek.
    head.rotation.x = .65+.14*sin(t*1.8)*(1-atMother)-.41*rock(p)+.17*arrive
    head.rotation.z = -.21*push+.26*arrive-.12*present(p)
    lids[0].rotation.x = -1.91*ease(p,box,within)
    lids[1].rotation.x = -1.83*ease(p,east,more)
  })

  d.contact((p,t)=>{
    const lift = ease(p,breakAt,turnAt)
    const r = path(runAt(p)), wave = sin(r.distance*7.9)
    const show = present(p), tug = pull(p), flick = rock(p)
    const grasp = ease(p,garden,pinch)
    const stem = vec(-14.924+.068*tug,.414-.009*tug,12+.022*tug)
    const high = child.local(-.207+.055*show,1.04+.262*show+.066*r.weight*wave,.302+.116*show)
    const playHand = stem.clone().add(vec(.016,.094,0).multiplyScalar(peak(p,two,play,garden)))
    const target = playHand.lerp(high,lift)
    const touch = ease(p,two,garden)
    bloom.rotation.set(.117+.1*wave*r.weight+.11*show,.24*lift,
      -.052-.32*tug+.31*lift-.21*show+.25*flick+.19*r.weight*cos(r.distance*7.9),'YXZ')
    // The stalk runs from the little finger towards the index, even as
    // the wrist swings through the turn. Do not just impale an idle fist.
    const axis=vec(0,1,0).applyQuaternion(bloom.quaternion)
    const fingers=vec(0,0,1).applyQuaternion(child.pivot.quaternion).projectOnPlane(axis).normalize()
    const palm=axis.clone().cross(fingers)
    const fist = child.hand('right',target,touch,mix(.12,1.13,grasp),mix(.018,1.19,grasp),palm,fingers)
    bloom.position.copy(stem).lerp(fist,grasp)
    if (p<=breakAt) bend(point(breakPoint),tug)
    else {
      const elapsed = t-d.phase(breakAt)
      const recoil = exp(-5.6*elapsed)*cos(23*elapsed)
      bend(vec(-14.923+.043*recoil,.349-.005*recoil,11.992+.022*recoil),recoil)
    }

    palmAtHeart(mary,holdHeart(p),peak(p,heart,cry,stay))
    const lid = p<within+.045 ? 0 : 1, opening = hold(p,mouth,box,within,within+.044)
      + hold(p,within+.045,east,more,more+.029)
    const catchPoint = point(lids[lid],0,.012,.177-lid*.053)
    mary.hand('right',catchPoint,opening,.51,.023)
    const cradle = hold(p,eyes,joy,ever,must), stroke = peak(p,home,chief,mouth)
    const cheek = child.at('head',-.107,.049,.05)
    mary.hand('left',fist.clone().add(vec(.009,-.036,.015)).lerp(cheek,stroke),
      Math.max(cradle,stroke),.29,.13,vec(.02,1,.01))
    const imitate = d.u(p,change,must)*(1-d.u(p,end,home+.035))
    const empty = child.at('chest',.004,.167,.16)
    child.hand('left',empty,imitate,.074,.016,vec(.05,.1,-1).applyQuaternion(child.pivot.quaternion))
    child.hand('left',mary.at('lips',-.024,0,.029),reach(p),.497,.016)
    meet(mary,child,together(p))
    meet(child,mary,together(p))
  })
}
