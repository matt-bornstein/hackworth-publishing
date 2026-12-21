import { Euler, Quaternion, type Group, type Vector3 } from 'three'
import { ease, hold, peak, point, vec, type Direction, type Performer } from '../direction'
import { lodged } from '../procession/landing'
import { foot } from '../procession/steps'
import { prop } from '../props'
import { east, fallen, lost, north, path, raiseArm, sleeper, west, type Place } from './people'
import { archers, shield, spentHat } from './victory'

// Keep an empty strip between Wendy and the back row: Peter moves along
// it to take the arrow. The shaft never travels over the kneeling boy.
const witness:Place[] = [
  [-1.34, -.67, east], [-1.38, .17, 1.91], [1.35, .12, west],
  [-1.27, .88, 2.42], [.34, -1.49, -.65], [.98, -.99, -.88],
]
const judge:Place = [-.23, -.49, -.18]
const stayed:Place = [-.37, -.64, west]

export function glade(d:Direction) {
  const band = lost(d), { wendy, acorn } = sleeper(d)
  const peter = d.actor('peter', 0, 0)
  const shaft = prop(d.s, 'arrow')
  archers(d, band)
  spentHat(d)
  return { ...band, wendy, acorn, peter, shaft }
}

// Knuckle to nail, local radians. The set's ordinary handle curl fits
// neither Peter's short thumb nor an 8.48 mm shaft. Measured on his
// fitted hand: the index and ring use the ordinary solver at two separate
// pressures; the thumb, middle and little fingers each take their own set.
const fingers = Object.entries({
  1:[[.6956, -.5115, .2047], [.393, -.3256, .0745], [.2728, -.2339, .0386]],
  3:[[.3108, .3914, .332], [.34, .7202, .5696], [.2512, .4229, .3615]],
  5:[[.0495, .571, .552], [.3596, .9066, .7108], [.2911, .5324, .4387]],
}).flatMap(([digit, joints]) => joints.map(([x, y, z], i) => ({
  name:`f${digit}${i + 1}R`, curl:new Quaternion().setFromEuler(new Euler(x, y, z)),
})))

function grasp(peter:Performer, target:Vector3, axis:Vector3, weight:number) {
  const forward = vec(Math.sin(peter.yaw), 0, Math.cos(peter.yaw)).projectOnPlane(axis).normalize()
  const palm = forward.clone().cross(axis)
  const grip = peter.hand('right', target, weight, .946, 1.019, palm, forward)
  for (const finger of fingers) peter.part(finger.name).quaternion.slerp(finger.curl, weight)
  return grip
}

// At full stretch the forearm is *still*, not a stab. When it sinks it
// goes out to Peter's right. Keep the point both low and well to one side.
function suspend(peter:Performer, arrow:Group, up:number, turn:number, grip = 1) {
  const rest = peter.local(-.34, .91, .15)
  const check = peter.local(-.29, 1.76, .12)
  const axis = vec(-.12 * turn, -1, .26 * (1 - up)).normalize()
  arrow.position.copy(grasp(peter, rest.lerp(check, up), axis, grip))
  arrow.quaternion.setFromUnitVectors(vec(0, 1, 0), axis)
}

export function arrow(d:Direction) {
  const { boys, peter, wendy, acorn, tootles, nibs, twin1, twin2, shaft } = glade(d)
  d.s.view(-.48, 3.37, -.16, -.51, .75)
  d.follow(tootles, peter)
  d.cue(27, 'Tootles rises alone, facing Peter across a double row of shoulders.')
  const show = d.word(27, 'I will show', 'Draw a line with one finger from the captain to the girl.')
  const apart = d.word(27, 'Back, twins', 'An open palm to each side. The twins try to stay together.')
  const see = d.word(28, 'stood back', 'Part; leave a lane to the white dress. Nibs goes round her head.')
  const lost = d.word(28, 'did not know', 'Peter is stock still, one foot left in the air.')
  const dead = d.word(29, 'dead', 'Turn from Wendy to answer a question nobody has asked.')
  const afraid = d.word(29, 'frightened', 'Incline his own head to find out what being dead feels like.')
  const hop = d.word(30, 'hopping', 'A single abortive hop on one foot; he has all six poised to go too.')
  const stop = d.word(30, 'never going', 'The boys take half a pace after him and stop.')
  const shaftSeen = d.word(31, 'arrow', 'A glint makes him turn back. Lower one knee, reach between the flights.')
  const take = d.word(31, 'took', 'Close around the shaft while the point still rests on the button.')
  const face = d.word(31, 'faced', 'Lift it straight off the brass before turning to the band.')
  const whose = d.word(32, 'Whose', 'Present the evidence, fingers tight on it. Nobody meets his eyes.')
  const mine = d.word(33, 'Mine', 'Tootles comes down a second time and looks him in the face.')
  const hand = d.word(34, 'dastard hand', 'Look from the offending hand to the one that holds the arrow.')
  const dagger = d.word(34, 'raised', 'Turn the feather up and lift as if drawing a dagger.')
  const brave = d.word(35, 'did not flinch', 'Not even a blink of retreat. Tootles is the quieter of the two.')
  const offer = d.word(35, 'bared', 'Open both arms, empty hands out, chin up to the captain.')
  const trueAim = d.word(35, 'true', 'The first arrest: the arm goes slack before it can come forward.')
  const twice = d.word(36, 'raise', 'A second attempt. The line of the arm falters at the top.')
  const fall = d.word(36, 'fall', 'Drop the fist point down beside his own leg. A small wrist starts to turn on the grass.')
  const cannot = d.word(36, 'cannot', 'Peter stares at his hand as though it belonged to another.')
  const stay = d.word(36, 'stays', 'The stillest person in the clearing has an arm in the air.')

  d.block(p => {
    boys.forEach((a, i) => {
      if (a === tootles) return
      const [x, z, yaw] = witness[i]
      const delay = i === 4 ? .064 : 0
      // Two distinct retreats; neither boy goes through his sister.
      if (a === nibs) a.route(p, [apart, ...shield[i]], [28.27, -.79, -1.22, west], [lost, x, z, yaw])
      else if (a === twin2) a.route(p, [apart, ...shield[i]], [see, 1.36, .82, north], [lost, 2.19, .72, west],
        [hop, 2.19, .72, west], [stop, 1.86, -.96, west], [face, x, z, yaw])
      else a.route(p, [apart + delay, ...shield[i]], [28.57 + delay, x, z, yaw],
        [hop, x, z, yaw], [stop, x + .16, z - .05, yaw], [shaftSeen, x, z, yaw])
      a.pose('brace', .44 * peak(p, hop, stop, shaftSeen))
      a.mood.bend = .24 * hold(p, see, lost, stop, shaftSeen) - .18 * peak(p, dagger, offer, fall)
      a.mood.grief = .63 - .24 * ease(p, twice, cannot)
      a.mood.nod = .17 * hold(p, whose, mine, hand, dagger)
      a.mood.jaw = .18 * ease(p, twice, cannot)
      a.watch(tootles)
      a.watch(fallen, hold(p, see, lost, shaftSeen, face))
      a.watch(peter, ease(p, face, whose))
    })
    twin1.mood.twist = -.57 * peak(p, show, apart, see + .1)
    twin2.mood.twist = .57 * peak(p, show, apart, see + .1)
    tootles.route(p, [show, ...shield[0]], [see, ...witness[0]])
    tootles.pose('kneel', 1 - ease(p, 27, 27.11) + ease(p, mine, 33.7))
    tootles.mood.grief = .75 - .64 * ease(p, mine, brave)
    tootles.mood.brow = -.39 * ease(p, brave, offer)
    tootles.mood.bend = .29 * (1 - ease(p, 27, show)) - .34 * ease(p, hand, offer)
    tootles.mood.nod = -.18 * ease(p, hand, offer)
    tootles.watch(peter)
    tootles.watch(twin1, hold(p, show, apart, see, lost))
    const lift = peak(p, hop, hop + .146, stop)
    peter.route(p, [see, 1.7, -.57, -1.22], [lost, 1.06, -.43, -1.36],
      [dead, 1.06, -.43, -1.36], [afraid, .83, -.59, -1.05], [hop, .83, -.59, -.47],
      [hop + .146, .98, -.57, east, .126], [stop, 1.18, -.58, 1.82],
      [30.93, .25, -.58, west], [shaftSeen, ...judge], [take, ...judge], [face, ...judge], [whose, ...stayed])
    peter.pose('jump', .68 * lift)
    peter.pose('kneel', hold(p, 30.93, shaftSeen, take, face))
    peter.mood.tilt = .32 * peak(p, dead, afraid, hop)
    peter.mood.bend = .18 * hold(p, see, lost, afraid, hop) - .16 * peak(p, hand, dagger, offer)
    peter.mood.brow = -.82 * hold(p, face, whose, twice, cannot) + .51 * ease(p, fall, stay)
    peter.mood.grief = .35 * hold(p, lost, dead, hop, whose)
    peter.mood.smile = .29 * lift
    peter.watch(tootles)
    peter.watch(fallen, hold(p, see, lost, face, whose))
    peter.watch(vec(-.42, .84, -.97), ease(p, fall, cannot))
  })
  d.contact(p => {
    const spread = hold(p, show, apart, see, lost)
    const open = ease(p, brave, offer + .16)
    for (const [side, sign] of [['left', 1], ['right', -1]] as const) {
      tootles.hand(side, tootles.local(sign * .46, 1.27, .29), spread, .11, .02)
      tootles.hand(side, tootles.local(sign * .54, .77, .13), open, .16, .06, vec(0, 1, 0))
    }
    raiseArm(wendy, ease(p, fall, stay))
    foot(peter, 1, [.117, .187, .204], peak(p, see, lost, dead), .28)
    lodged(acorn, shaft)
    const lift = ease(p, take, face)
    const lift1 = hold(p, dagger, 34.9, offer + .24, trueAim)
    const lift2 = peak(p, trueAim, twice, fall)
    const joint = shaft.position.clone(), angle = shaft.quaternion.clone()
    if (p < face) {
      // Draw the first centimetres *along* the shaft; no sweep across her.
      const takeHold = ease(p, shaftSeen, take)
      const goal = joint.clone().add(vec(0, .216 * lift, 0)).lerp(peter.local(-.34, .91, .15), lift * lift)
      const upright = new Quaternion().setFromUnitVectors(vec(0, 1, 0), vec(0, -1, .26).normalize())
      shaft.quaternion.copy(angle).slerp(upright, lift)
      const palm = grasp(peter, goal, vec(0, 1, 0).applyQuaternion(shaft.quaternion), takeHold)
      shaft.position.lerp(palm, ease(p, take, take + .035))
    } else {
      suspend(peter, shaft, lift1 + lift2, ease(p, face, whose))
    }
  })
}

export const castOff = vec(-.76, .022, -1.03)

export function acorn(d:Direction) {
  const { boys, peter, wendy, acorn, tootles, nibs, slightly, shaft } = glade(d)
  d.s.view(-.84, 2.95, -.5, -.25, .64)
  d.guide(nibs)
  d.guide(acorn, 'The acorn button', true, .15)
  d.cue(37, 'Six pairs of eyes on the hand that could not strike. One boy looks down instead.')
  const alone = d.word(37, 'save Nibs', 'Nibs sees the other hand and slips round to her head.')
  const her = d.word(38, 'It is she', 'A startled finger points from one wrist to the other.')
  const arm = d.word(38, 'her arm', 'The twins look; a second later they draw the others’ eyes down too.')
  const bend = d.word(39, 'bent over', 'Kneel on her left. Put an ear close, and listen without touching her.')
  const listen = d.word(39, 'listened', 'Nibs turns the mouth away to hear. Tootles scarcely dares breathe.')
  const poor = d.word(39, 'Poor Tootles', 'Turn and give the message to the boy still on his knees.')
  const lives = d.word(40, 'lives', 'Peter lays the arrow aside, the first long breath from Tootles.')
  const shout = d.word(41, 'cried', 'Slightly takes the news to the trees and back in one bound.')
  const knee = d.word(42, 'knelt', 'Peter kneels back at the same point, now with his fingers open.')
  const found = d.word(42, 'found', 'Pinch the rim between thumb and finger. Keep the loop on the nape.')
  const chain = d.word(42, 'chain', 'Raise the gold as far as the little chain will let it come.')
  const show = d.word(43, 'arrow', 'Touch the point of impact, hold it up for the whole company.')
  const kiss = d.word(43, 'kiss', 'Realisation; Peter looks from the brass to the still-closed eyes.')
  const saved = d.word(43, 'saved', 'Let the arm subside. One of the twins leans against the other with relief.')
  const claim = d.word(44, 'remember', 'Slightly crowds Peter’s elbow, with proprietary interest.')
  const see = d.word(44, 'let me see', 'Try to get one finger in. Peter turns the brass back towards the sleeper.')
  const yes = d.word(44, 'Ay', 'A positive nod from Slightly, though Peter never looked round.')

  d.block(p => {
    boys.forEach((a, i) => {
      a.place(...witness[i])
      const relief = ease(p, poor + i * .034, shout + i * .049)
      a.mood.grief = .62 * (1 - relief)
      a.mood.smile = (.45 + .05 * i) * relief
      a.mood.brow = .51 * hold(p, her, arm, listen, poor)
      a.mood.bend = .22 * hold(p, arm, bend, poor, lives)
      a.watch(peter)
      a.watch(wendy, hold(p, her, arm, knee, found))
      a.watch(vec(-.29, .29, 0), ease(p, knee, found))
    })
    tootles.pose('kneel', 1 - ease(p, lives, 41.7))
    tootles.mood.tears = .93 * hold(p, listen, poor, show, saved)
    tootles.mood.bend += -.34 * (1 - ease(p, her, arm)) + .35 * peak(p, poor, lives, shout)
    tootles.mood.nod = .24 * peak(p, poor, lives, shout)
    tootles.watch(nibs, hold(p, bend, listen, poor, lives))
    nibs.route(p, [alone, ...witness[1]], [her, -1.08, -.24, 1.22],
      [arm, -.83, -.18, 1.12], [poor, -.83, -.18, 1.12], [lives, -1.12, -.24, -2.6],
      [shout, -1.35, .22, 1.66])
    nibs.pose('kneel', hold(p, her, arm, poor, shout))
    const ear = hold(p, bend, listen, poor - .12, poor)
    nibs.mood.bend = 1.87 * ear
    nibs.mood.tilt = .84 * ear
    nibs.mood.nod = .35 * ear
    nibs.mood.shake = .84 * ear
    nibs.watch(tootles, hold(p, poor - .06, poor, lives, shout))
    slightly.route(p, [lives, ...witness[2]], [shout + .16, 1.5, .42, 1.72, .18],
      [41.68, 1.64, .55, -.52], [knee, 1.64, .55, -1.96],
      [saved, .86, -.41, west], [claim, .4, -.44, -1.05], [see, .17, -.44, -.86])
    slightly.pose('jump', peak(p, lives, shout + .16, 41.68))
    slightly.pose('kneel', ease(p, claim, see))
    slightly.mood.bend += .42 * hold(p, claim, see, yes, 44.99)
    slightly.mood.nod += .32 * peak(p, see, yes, 44.98)
    boys[4].mood.lean = -.26 * peak(p, kiss, saved, claim)
    peter.route(p, [poor, ...stayed], [lives, -.51, -.66, -1.86], [41.37, ...judge])
    peter.pose('kneel', ease(p, lives, knee))
    peter.mood.bend = 1.09 * hold(p, knee, found, see, 44.99) - .37 * hold(p, found, chain, see, yes)
      + .24 * ease(p, see, yes)
    peter.mood.brow = .43 * (1 - ease(p, show, kiss))
    peter.mood.smile = .57 * ease(p, lives, kiss)
    peter.watch(path(p, [37, vec(-.42, .84, -.97)], [her, vec(-.33, .48, .17)],
      [arm, fallen], [knee, fallen], [show, vec(-.29, .32, 0)], [kiss, vec(-.52, .19, 0)]))
  })
  d.contact(p => {
    raiseArm(wendy, 1 - ease(p, lives, saved))
    nibs.hand('right', wendy.grip('right').add(vec(-.13, .08, -.06)), hold(p, alone, her, arm, bend), .79, .03)
    const drop = ease(p, lives, shout)
    suspend(peter, shaft, 0, 1, 1 - drop)
    shaft.position.lerp(castOff, drop)
    shaft.quaternion.slerp(new Quaternion().setFromAxisAngle(vec(0, 0, 1), east), drop)
    showButton(peter, acorn, hold(p, knee, found, see, 44.99), hold(p, found, chain, see, 44.9))
    peter.hand('left', point(acorn, .04, .01, .025), hold(p, chain, show, show + .18, kiss), .82, .04)
    slightly.hand('right', point(acorn, 0, 0, .14), peak(p, claim, see, yes), .77, .03)
  })
}

/** Do not unhook the necklace to show the button. Shorten the chain's rise
 * by the same amount the acorn moves towards the neck; lengthen its run
 * by the lift. The nape socket is invariant, even on a backwards seek. */
function showButton(peter:Performer, acorn:Group, grip:number, lift:number) {
  const chain = acorn.getObjectByName('chain')!
  const rise = .018 * lift, run = .089 * lift
  acorn.position.copy(point(acorn, 0, rise, run))
  chain.scale.y -= rise / .134
  chain.scale.z += run / .12
  peter.hand('right', point(acorn, 0, .004, .014), grip, .76, .57)
}
