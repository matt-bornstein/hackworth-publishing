import { Euler, IcosahedronGeometry, InstancedMesh, Object3D, Quaternion } from 'three'
import { random } from '../../../world/workshop'
import { ease, hold, mix, peak, vec, type Performer } from '../direction'
import { stock } from '../materials'
import { bindles, carryingHand } from './bindles'
import { address, boys, glance, half, ledge, mark, path, rack, type Company, type Mark } from './company'
import { part } from './parting'

// The guide and the eye lines follow Peter all the way to the lower
// pegs. Keep the path of the blade well beyond the reaching hands.
const rally: Mark = [3.315, -.892, -.726]
const east = vec(4.76, 1.594, -.27)
const roof = vec(1.731, 3.816, .814)
const alarm = (i: number) => vec(.421 * i - .75, 3.93, .391 * i - .58)
const armed = new Quaternion().setFromEuler(new Euler(.276, -.643, .319, 'YXZ'))
const poised = (peter: Performer) => peter.local(-.381, 1.26, .352)

/** Show the impact above by its consequences below. Each bit of earth
 * detaches from a real crossing rib, falls and rebounds once. The small
 * scatter left on the earth is still there after the chapter break. */
function shower(c: Company, clash?: number) {
  const { d } = c, seed = random(11128)
  const dust = new InstancedMesh(new IcosahedronGeometry(1, 0), stock('earth', 0xecbb83, .29), 126)
  const pieces = Array.from({ length: dust.count }, (_, i) => ({
    x: 1.044 + seed() * 2.11, y: 2.905 + .469 * seed(), z: [-.828, .61, 1.96][i % 3] + .067 * seed(),
    vx: .75 * (seed() - .5), vz: .48 * (seed() - .5), size: .0027 + .0093 * seed() ** 3,
    drop: .159 * seed() + Math.floor(i / 19) * .341, spin: 7 + seed() * 21,
  }))
  dust.name = 'The first clang · earth from the cross-roots'
  dust.castShadow = dust.receiveShadow = true
  d.s.live.add(dust)
  const o = new Object3D()
  d.after((_, t) => {
    const time = clash === undefined ? 20 : t - d.phase(clash)
    dust.visible = time >= 0
    for (const [i, a] of pieces.entries()) {
      const fall = Math.sqrt(2 * a.y / 9.81)
      const dt = Math.min(fall + .186, Math.max(0, time - a.drop))
      const hop = Math.max(0, dt - fall)
      const y = Math.max(0, a.y - 4.905 * dt * dt) + 4.905 * hop * (.186 - hop)
      o.position.set(a.x + dt * a.vx, y + a.size * .64, a.z + dt * a.vz)
      o.rotation.set(dt * a.spin, i, dt * a.spin * .48)
      const r = a.size * Math.max(.0001, ease(dt, 0, .042))
      o.scale.set(r, .781 * r, 1.184 * r)
      o.updateMatrix()
      dust.setMatrixAt(i, o.matrix)
    }
    dust.instanceMatrix.needsUpdate = true
    dust.computeBoundingSphere()
  })
}

// The standard kneel is a working pose with one foot planted. In alarm
// BOTH knees buckle. Reflect the supporting leg's partner across the hips.
function supplication(w: Performer, amount: number) {
  for (const joint of ['thigh', 'calf', 'foot']) {
    const q = w.part(joint + 'R').quaternion
    w.part(joint + 'L').quaternion.slerp(new Quaternion(q.x, -q.y, -q.z, q.w), amount)
  }
}

function facePanic(a: Performer, shock: number, mouth: number, reach: number, i: number) {
  a.mood.smile = -.159 * shock
  a.mood.brow += (.71 + .025 * i) * shock
  a.mood.jaw = (.781 - .029 * i) * mouth
  a.mood.round = (.47 + .058 * i) * mouth
  a.mood.grief += (.213 + .034 * i) * reach
  a.mood.bend += .136 * reach
  a.mood.pupil += .531 * shock
}

function arms(c: Company, knees: (p: number) => number, reach: (p: number, i: number) => number) {
  const { d, wendy: w, peter } = c
  d.contact(p => {
    supplication(w, knees(p))
    for (const [i, name] of [...boys, 'wendy' as const].entries()) {
      const a = c[name], weight = reach(p, i)
      if (!weight) continue
      const bearing = address(a, peter)
      const ahead = vec(Math.sin(bearing), 0, Math.cos(bearing))
      const across = vec(ahead.z, 0, -ahead.x)
      for (const sign of [-1, 1]) {
        const side = sign > 0 ? 'left' : 'right'
        if (name !== 'wendy' && side === carryingHand(name)) continue
        const shoulder = a.at(sign > 0 ? 'armL' : 'armR')
        const target = shoulder.addScaledVector(ahead, .54 * a.scale)
          .addScaledVector(across, sign * .043)
        target.y += (name === 'wendy' ? .205 : .086) + sign * .029 + .033 * Math.sin(i)
        a.hand(side, target, weight, .094, .029, vec(0, 1, 0))
      }
    }
  })
}

export function clang(c: Company) {
  const { d, set, wendy: w, peter, tink, sword, john, michael, tootles, nibs } = c
  d.s.view(1.155, 3.382, 2.692, .069, 1.017)
  d.guide(peter)
  mark(d, 'The first clang', true, p => peter.at('head', 0, .262, 0).lerp(sword.position, .71 * ease(p, 128.781, 128.862)))
  const everything = d.cue(d.start, 'Two empty hands where the handshake had been.')
  const pause = d.word(125, 'awkward pause', 'Wendy looks down. Peter examines the medicine as if for the first time.')
  const however = d.word(125, 'however', 'He glances at the boys to see if they have noticed.')
  const tears = d.word(125, 'breaks down', 'Swallow and raise the chin. Turn the wet eyes away.')
  const ready = d.word(125, 'Are you ready', 'A piercing call towards the little curtain.')
  const reply = d.cue(126, 'Tink draws the drapery wide and gives the response in flight.')
  const lead = d.cue(127, 'Peter dispatches the pilot with a flick of his fingers.')
  const away = d.cue(128, 'She shoots for the nearest open shaft, over Slightly’s low door.')
  const tree = d.word(128, 'nearest tree', 'Through the gap above the catch; turn vertically inside the tree.')
  const stop = d.word(128, 'no one followed', 'John checks the foot that was about to follow.')
  const attack = d.word(128, 'dreadful attack', 'Every eye travels from the opening to the roof.')
  const still = d.word(128, 'so still', 'For an instant listen to the empty air.')
  const cry = d.word(128, 'shrieks', 'Michael shrinks under his pole. Wendy winces.')
  const steel = d.word(128, 'clash of steel', 'A shudder in the oil lamp. Earth rains off the roots.')
  const silence = d.word(128, 'dead silence', 'The company below holds its breath.')
  const mouths = d.word(128, 'Mouths opened', 'The mouths open without a sound.')
  const fall = d.word(128, 'fell on', 'Both knees give under Wendy.')
  const knees = d.word(128, 'her knees', 'She is down but her palms are still rising.')
  const beg = d.word(128, 'arms were extended', 'Put out both arms to Peter.')
  const all = d.word(128, 'All arms', 'One great movement from shoulder to fingertip down the line.')
  const gust = d.word(128, 'blown', 'Hold the ends of the staffs in the outstretched hands.')
  const plea = d.word(128, 'beseeching', 'From his face follow him to the pegs, without taking a step.')
  const boy = d.word(128, 'As for Peter', 'The last stride. His fingers search for the hilt.')
  const seize = d.word(128, 'seized his sword', 'Close on the handle before lifting it out of the horn rests.')
  const memory = d.word(128, 'Barbecue', 'A quick look along the remembered blade.')
  const battle = d.word(128, 'lust of battle', 'Show them his face again. He alone is thrilled.')
  const gleam = d.word(128, 'in his eye', 'Hold guard and the unfinished appeal for the change of chapter.')
  const down = (p: number) => ease(p, fall - .013, knees)
  const reach = (p: number, i: number) => i === 8 ? ease(p, fall, beg)
    : ease(p, all - .017 + i * .005, gust - .016 + i * .002)
  const hung = sword.quaternion.clone()
  d.block((p, time) => {
    const hurt = peak(p, everything, pause, ready)
    const shake = Math.max(0, time - d.phase(steel))
    const wave = Math.sin(5.86 * shake) * Math.exp(-.69 * shake)
    const shock = ease(p, cry, silence), jaw = ease(p, silence, mouths)
    const listen = hold(p, stop, attack, silence, fall)
    set.lamp(.78 - .153 * shock + .141 * wave, .127 * wave)
    set.fire(.25 - .071 * shock)
    set.curtains(.12 + .88 * ease(p, tears, reply))
    tink.route(p, [everything, 3.04, -4.093, -.11, .862], [however, 3.04, -4.093, -.11, .862],
      [tears, 3.04, -3.973, .038, .82], [ready, 3.04, -3.968, .152, .857],
      [reply, 3.042, -3.846, .029, .94, .163], [lead, 2.944, -2.281, -.019, 1.204, .491, -.194],
      [away, 3.186, -.727, .806, 1.261, .169, -.229],
      [128.019, 4.098, -.332, 1.501, 1.338, .603, -.116],
      [tree, 4.743, -.274, 1.611, 1.302, .143], [stop, 4.828, -.309, 2.058, 2.56, .117])
    tink.pose('sit', 1 - ease(p, however, tears))
    tink.fly(ease(p, tears - .041, ready), .34)
    tink.visible = tink.y < 2.184
    tink.mood.glow = .539 + .917 * ease(p, tears, reply)
    tink.mood.tilt = .209 * peak(p, ready, reply, lead)
    tink.mood.brow = -.316 * peak(p, tears, ready, lead)
    glance(d, p, tink, w, [tears, peter], [lead, east], [tree, vec(4.83, 4.885, -.305)])

    peter.route(p, [everything, ...part.peter], [however, 2.773, .574, -.784],
      [ready, 2.74, .406, -3.361], [lead, 2.779, .32, 2.749],
      [tree, 2.863, .156, 1.951], [attack, 2.864, .114, 1.634],
      [steel, 2.864, .114, -.724], [all, 2.864, .114, -.947], [plea, 3.267, -.279, 2.677],
      [boy, 3.766, -1.486, 2.207], [seize, 3.785, -1.604, half],
      [128.851, 3.785, -1.604, half], [128.881, 3.401, -1.446, 1.279], [memory, ...rally])
    peter.mood.grief = .326 * hurt + .231 * peak(p, however, tears, ready)
    peter.mood.tears = .55 * peak(p, pause, tears, ready)
    peter.mood.smile = -.063 + .12 * peak(p, ready, reply, away) + .49 * ease(p, seize, battle)
    peter.mood.lids = .719 * peak(p, however, tears, ready) + .294 * peak(p, cry, steel, silence)
    peter.mood.bend = -.107 * peak(p, however, tears, ready) + .174 * peak(p, boy, seize, memory)
    peter.mood.brow = -.278 * peak(p, tears, ready, lead) + .437 * shock - .688 * ease(p, plea, gleam)
    peter.mood.nod = .128 * peak(p, everything, pause, however) - .14 * listen
    peter.mood.twist = .17 * peak(p, ready, reply, lead) - .33 * peak(p, seize, memory, battle)
    peter.mood.flush = .73 * ease(p, all, gleam)
    peter.mood.pupil += .413 * shock
    glance(d, p, peter, w, [pause, ledge()], [however, john], [tears, tink], [tree, east], [attack, roof],
      [mouths, w], [all, tootles], [plea, rack()], [memory, vec(3.108, 1.58, -1.399)], [battle, roof])

    w.route(p, [everything, ...part.wendy], [ready, 2.159, .777, 2.45],
      [tree, 2.159, .777, 2.085], [mouths, 2.159, .777, 2.34], [gust, 2.159, .777, 2.518])
    w.pose('kneel', down(p))
    w.mood.bend = -.367 * down(p) + .11 * hurt + .237 * peak(p, fall, knees, beg)
    w.mood.lids = .824 * peak(p, cry, steel, silence)
    w.mood.grief = .35 * hurt + .19 * shock
    w.mood.tilt = .17 * peak(p, pause, however, ready)
    w.mood.tears = .24 + .437 * shock
    facePanic(w, shock, jaw, reach(p, 8), 7)
    glance(d, p, w, peter, [pause, vec(2.391, .491, .638)], [tears, peter], [reply, tink],
      [tree, east], [attack, roof], [silence, peter])
    for (const [i, name] of boys.entries()) {
      const a = c[name], [x, z, yaw] = part[name]
      const yawTo = Math.atan2(peter.x - x, peter.z - z)
      const headFor = Math.atan2(4.83 - x, -.3 - z)
      const turn = ease(p, ready, tree)
      const pleaTurn = ease(p, silence, all)
      const tryStep = name === 'john' ? peak(p, away, stop, attack) : 0
      a.place(x + .118 * tryStep, z - .101 * tryStep, mix(mix(yaw, headFor, turn), yawTo, pleaTurn))
      a.stride(.16 * tryStep, .41 * tryStep)
      a.mood.lids = .67 * peak(p, cry + i * .002, steel, silence)
      a.mood.lean = (.212 - .047 * i) * peak(p, steel, silence, mouths)
      a.mood.wind = .24 * wave
      a.mood.swing = -.421 * peak(p, cry, silence, mouths)
      facePanic(a, shock, jaw, reach(p, i), i)
      glance(d, p, a, w, [however, peter], [ready, tink], [tree, east], [attack, alarm(i)], [mouths, peter])
    }
    michael.pose('crouch', .37 * peak(p, still, cry, silence))
    nibs.mood.tilt = .212 * peak(p, attack, still, cry)
  })
  d.contact(p => {
    peter.hand('left', peter.local(.436, 1.305, .403), peak(p, reply, lead, away), .751, .022)
    john.hand('left', john.local(.267, 1.004, .288), peak(p, away, stop, attack), .128)
    for (const k of [-1, 1]) {
      const side = k > 0 ? 'left' : 'right'
      tink.hand(side, vec(3.04 + k * mix(.041, .094, ease(p, tears, ready)), .962, -3.912),
        peak(p, however, tears, ready), .481)
      w.hand(side, w.local(.249 * k, .816, .277), peak(p, everything, pause, however), .26, .15, vec(0, 1, 0))
    }
    const take = ease(p, boy, seize)
    const destination = path(p, [seize, rack()], [128.851, vec(4.124, .931, -1.482)],
      [128.878, vec(3.771, .997, -1.413)], [memory, poised(peter)])
    const grip = peter.hand('right', destination, take, .966)
    sword.position.copy(destination).lerp(grip, ease(p, seize, 128.851))
    sword.quaternion.copy(hung).slerp(armed, ease(p, 128.854, memory))
  })
  arms(c, down, reach)
  bindles(c, reach)
  shower(c, steel)
}

/** Come back from the hill to the very same unanswered appeal. No drum
 * in this scene: the first beat belongs to Smee in the next one. */
export function signal(c: Company) {
  const { d, set, peter, wendy: w, tink, sword, john, michael: m, nibs, curly, twin1, twin2, slightly, tootles } = c
  d.s.view(2.913, 3.113, 2.371, -.408, .956)
  mark(d, 'The children', false, () => w.at('head', 0, .269, 0))
  d.guide(peter, undefined, true)
  const meanwhile = d.cue(d.start, 'The same outstretched arms. Peter alone has a weapon in his hand.')
  const echo = d.word(14, 'first clang', 'His eyes search for the last echo, left to right along the roof.')
  const figures = d.word(14, 'stone figures', 'Catch sight of their faces. The sword point stops him going up.')
  const armsOut = d.word(14, 'outstretched', 'Read the appeal from the farthest boy to Wendy on her knees.')
  const returnNow = d.word(14, 'return to them', 'The first breath released is Michael’s.')
  const mouths = d.word(14, 'mouths close', 'The last mouth shuts and the eyes drop to Peter.')
  const fall = d.word(14, 'arms fall', 'Hands lose their height; the poles pivot down beside them.')
  const sides = d.word(14, 'their sides', 'Peter lowers the sword. Nobody makes a sound.')
  const ceased = d.word(14, 'ceased', 'Everyone listens to the absolute silence upstairs.')
  const gust = d.word(14, 'gust of wind', 'A belated shiver runs down the line.')
  const fate = d.word(14, 'their fate', 'Wendy gets one foot under her but does not rise.')
  const which = d.cue(15, 'The eight boys put the same short question.')
  const won = d.word(15, 'won', 'The twins look up different trunks for an answer.')
  const listening = d.cue(16, 'John walks towards his own opening. Wendy stops him with a look.')
  const trees = d.word(16, 'mouths of the trees', 'One ear to the shaft. The wrong people are listening at the far end.')
  const question = d.word(16, 'question put', 'The unsatisfied question passes from face to face.')
  const every = d.word(16, 'every boy', 'Even Tootles, who ordinarily says nothing.')
  const alas = d.word(16, 'alas', 'Peter starts forward, quite unaware that his voice carries.')
  const answer = d.cue(17, 'Silence the boys with the free hand.')
  const ifWon = d.word(17, 'have won', 'He leaves the condition hanging for one instant.')
  const beat = d.word(17, 'beat the tom-tom', 'Describe a drum stroke in air; arrest it short of the knee.')
  const always = d.word(17, 'always', 'He has never known the signal fail.')
  const victory = d.word(17, 'sign of victory', 'Turn an ear up the tree. Wait.')
  const down = (p: number) => 1 - ease(p, gust, fate)
  const drop = (p: number, i: number) => ease(p, fall - .026 + .002 * i, sides + .002 * i)
  const reach = (p: number, i: number) => 1 - drop(p, i)
  const blade = new Quaternion().setFromEuler(new Euler(.467, -.629, 1.127, 'YXZ'))
  const trunk = vec(4.748, 2.371, 2.281)
  d.block(p => {
    set.lamp(.627 - .109 * ease(p, ceased, gust))
    set.fire(.179 - .035 * ease(p, ceased, gust))
    tink.visible = false
    tink.place(4.828, -.309, 2.058, 2.56, .117)
    peter.route(p, [meanwhile, ...rally], [sides, ...rally], [ceased, 3.277, -.769, -.299],
      [fate, 3.237, -.728, -.985], [alas, 3.237, -.728, -.985],
      [answer, 2.991, -.49, -.887], [always, 2.991, -.49, -.887], [18, 3.162, -.389, .441])
    peter.mood.brow = -.251 - .31 * peak(p, mouths, ceased, fate) + .54 * peak(p, answer, ifWon, beat)
    peter.mood.smile = .427 - .43 * ease(p, figures, armsOut) + .127 * peak(p, beat, always, victory)
    peter.mood.flush = .73 - .273 * ease(p, mouths, sides)
    peter.mood.pupil += .413
    peter.mood.tilt = .116 * peak(p, echo, figures, armsOut) - .231 * peak(p, sides, ceased, gust)
      + .31 * ease(p, always, 18)
    peter.mood.nod = .161 * peak(p, ifWon, beat, always) - .146 * peak(p, always, victory, 18)
    peter.mood.bend = .219 * peak(p, ifWon, beat, always)
    glance(d, p, peter, roof, [echo, east], [figures, curly], [armsOut, w], [sides, roof],
      [fate, m], [listening, john], [question, nibs], [every, tootles], [answer, w], [victory, trunk])
    w.place(2.159, .777, 2.518)
    w.pose('kneel')
    w.mood.bend = -.367 + .194 * peak(p, mouths, sides, ceased)
    w.mood.tears = .677
    facePanic(w, reach(p, 8), 1 - ease(p, returnNow, mouths), reach(p, 8), 7)
    w.mood.grief += .19 + .146 * drop(p, 8)
    w.mood.tilt = .155 * peak(p, sides, ceased, gust) - .21 * peak(p, listening, trees, question)
    glance(d, p, w, peter, [ceased, roof], [which, m], [listening, john], [alas, peter], [victory, trunk])
    const next = [twin1, twin2, tootles, m, nibs, slightly, john, curly]
    for (const [i, name] of boys.entries()) {
      const a = c[name], [x, z] = part[name]
      const turn = Math.atan2(rally[0] - x, rally[1] - z)
      const waiting = Math.atan2(2.962 - x, -.232 - z)
      a.route(p, [meanwhile, x, z, turn], [sides, x, z, turn], [which, x, z, waiting])
      facePanic(a, reach(p, i), 1 - ease(p, returnNow - .006 * i, mouths + .001 * i), reach(p, i), i)
      const shiver = peak(p, ceased + i * .013, gust + i * .008, fate + i * .003)
      a.mood.lids += .491 * shiver
      a.mood.bend += .107 * shiver
      a.mood.lean = .081 * shiver * (i % 2 ? 1 : -1)
      a.mood.brow += .37 * peak(p, fate, which + .281, won)
      a.mood.nod += .099 * peak(p, trees, question + i * .017, alas)
      a.mood.tilt = .109 * (i % 2 ? 1 : -1) * ease(p, always, victory)
      a.mood.grief += .273 * drop(p, i)
      glance(d, p, a, peter, [ceased, alarm(i)], [fate, peter], [won, name === 'twin1' ? roof : trunk],
        [question + i * .029, next[i]], [alas, peter], [victory, east])
    }
    if (p >= won) john.route(p, [won, john.x, john.z, john.yaw],
      [listening, 1.814, 2.108, 1.333], [trees, 3.683, 2.235, 1.449],
      [question, 3.683, 2.235, 1.449], [alas, 3.487, 2.12, -2.95])
    john.mood.tilt = -.346 * peak(p, listening, trees, question)
    nibs.mood.bend += .189 * peak(p, which, won, listening)
    m.mood.nod += .238 * peak(p, returnNow, mouths, sides)
    tootles.mood.brow += .425 * peak(p, question, every, alas)
  })
  d.contact(p => {
    const relaxed = ease(p, fall, sides)
    const hand = poised(peter).lerp(peter.local(-.354, .939, .227), relaxed)
    sword.position.copy(peter.hand('right', hand, 1, .966))
    sword.quaternion.copy(armed).slerp(blade, relaxed)
    peter.hand('left', peter.local(.251, 1.245, .392), peak(p, alas, answer, ifWon), .071)
    const stroke = peak(p, ifWon, beat + .168, always)
    peter.hand('left', peter.local(.233, 1.359 - .493 * stroke, .396),
      hold(p, answer, ifWon, beat + .204, always), .763)
    john.hand('left', john.at('head', .122, .082, .01), peak(p, listening, trees, question), .184)
    // The kneeling study normally keeps the forearms above a lap. Here
    // the hands drop beside the skirts just like the standing children's.
    for (const k of [-1, 1]) w.hand(k > 0 ? 'left' : 'right',
      w.local(.248 * k, .471, .043), drop(p, 8), .137)
    w.hand('left', w.local(.301, .816, .423), peak(p, listening, trees, question), .133)
    tootles.hand('left', tootles.local(.269, 1.132, .342), peak(p, question, every, alas), .138)
  })
  arms(c, down, reach)
  bindles(c, reach, drop)
  shower(c)
}
