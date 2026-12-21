import { Quaternion, type Group } from 'three'
import { ease, hold, peak, point, ramp, vec, type Direction } from '../direction'
import { half, nurse, pi, reach, type Nursery } from '../firsts/room'
import { prop } from '../props'
import { brass, bronze, gold, ink, joint, work } from '../props/bench'
import { pour } from './draught'
import { doses, family, gaze, passGlass, rotation, spoonAtJaw, tincture, up, type Dose, type Family, type Nurse } from './family'

/** A little folding flight of library steps for the two excursions to the
 * cornice. It belongs to the recollection only, as does its footprint. */
function steps(d: Direction) {
  const stair = joint(d.s.live, 'The hiding place · four steps', 3.17, 0, 3.95)
  const cherry = ink(0x784229), end = ink(0xb77c52)
  work(stair, 'Folding library steps · treads and stringers', 'oak', m => {
    for (const k of [-1, 1]) {
      m.at([226 * k, 504, -31], [.77, 0, 0], () => m.block(cherry, [0, 0, 0], [43, 1362, 76], 4))
      m.at([187 * k, 482, 421], [-.124, 0, 0], () => m.block(cherry, [0, 0, 0], [34, 966, 51], 5))
    }
    for (let j = 0; j < 4; j++) {
      const y = (j + 1) * 252, z = j * 235 - 350
      m.block(cherry, [0, y - 15, z], [511, 30, 243], 4, 9)
      for (let i = -6; i <= 6; i++) m.rod(end, [-237, y, z + i * 15], [237, y, z + i * 15], 2, 2, 7)
    }
  })
  work(stair, 'Finger plates and tread screws', 'brass', m => {
    for (const k of [-1, 1]) {
      m.at([218 * k, 893, 323], [0, 0, half], () => {
        m.disc(bronze, [0, 0, 0], 41, 69)
        m.disc(brass, [0, -37 * k, 0], 27, 14)
        m.hoop(gold, [0, -45 * k, 0], 20, 1.6)
      })
      for (let j = 0; j < 4; j++) for (const i of [-1, 1]) {
        const z = j * 235 - 350 + i * 101, h = (j + 1) * 252
        m.disc(brass, [224 * k, h, z], 6, 2)
        m.block(bronze, [224 * k, h + 1, z], [8, .8, 1])
      }
    }
  })
  d.s.block(3.17, 3.95, .513, 1.03)
  const footprint = d.s.walls.at(-1)!
  return (on: boolean) => {
    stair.visible = on
    footprint[0] = on ? 2.9135 : d.s.bounds[1] + 1
    footprint[1] = footprint[0] + .513
  }
}

// The cork moves along its own neck before it goes sideways into the
// palm. The fork in the fingers is also the return route on a seek.
function stopper(bottle: Group) {
  const cork = bottle.getObjectByName('cork')!, closed = cork.position.clone()
  return (u: number) => {
    cork.position.copy(closed)
    cork.position.y += .029 * ease(u, 0, .55)
    cork.position.x += .034 * ease(u, .42, 1)
    cork.rotation.z = -.462 * ease(u, .33, 1)
    cork.visible = u < 1
    return point(cork)
  }
}

function teaspoon(r: Family, { spoon }: Dose, nana: Nurse) {
  const { d, mother: m } = r
  const bottle = prop(d.s, 'bottle'), cork = stopper(bottle)
  bottle.name = 'The nurse’s bottle'
  tincture(bottle, 0xe1a05a, .84)
  const fall = pour(d.s, 'Rhubarb · a spoonful', .0028, 0xb96535)
  d.contact((p, t) => {
    const jaw = point(nana.jaw)
    const give = ease(p, 52.165, 52.26), release = 1 - ease(p, 52.272, 52.336)
    const lid = hold(p, 52.014, 52.058, 52.087, 52.158)
    const tip = hold(p, 52.304, 52.397, 52.471, 52.527)
    const offered = m.local(.142, .99, .292)
    const open = m.local(-.083, .989, .297)
    const grip = m.hand('right', reach(p, [51.777, jaw], [52.03, open], [52.143, open],
      [52.26, m.local(-.176, .923, .366)], [52.392, jaw.clone().add(vec(0, .158, -.052))],
      [52.464, jaw.clone().add(vec(0, .158, -.052))], [52.55, m.local(-.16, .90, .304)],
      [52.875, m.local(-.28, 1.04, .283)]), ease(p, 51.598, 51.778), .64)
    const lift = ease(p, 51.778, 52.023)
    bottle.visible = p >= 51.318 && m.visible
    bottle.position.copy(p < 51.778 ? jaw : grip)
    bottle.quaternion.copy(nana.jaw.getWorldQuaternion(new Quaternion())).multiply(rotation(0, 0, half))
      .slerp(rotation(0, 0), lift).slerp(rotation(-1.70, -half, .19), tip)
    const plug = cork(hold(p, 52.065, 52.104, 52.553, 52.607))
    const target = offered.lerp(plug, lid).lerp(jaw.clone().add(vec(.044, 0, 0)), give)
    const palm = m.hand('left', target, ease(p, 51.356, 51.55) * release, .48, .27)
    spoon.visible = p >= 51.356 && nana.root.visible
    spoonAtJaw(spoon, nana)
    if (p < 52.263) {
      spoon.position.copy(palm).add(vec(-.044, 0, 0))
      spoon.quaternion.slerp(rotation(-half, -2.73), 1 - give)
    }
    const dose = ramp(p, 52.38, 52.47)
    fall(dose, point(bottle.getObjectByName('mouth')!), point(spoon.getObjectByName('dose')!), t)
    bottle.userData.fill(.91 - .117 * ease(dose, 0, .84), t)
    spoon.userData.fill(ease(dose, .16, 1), t)
  })
}

function lost(r: Family, articles: Dose, start: number, plant: number, found: number) {
  const { d, n, father: g, wendy: w } = r
  const { bottle, glass } = articles
  const liza = d.actor('liza', .38, 6, pi), stair = steps(d)
  const cornice = vec(3.069, 2.2565, 4.558)
  const stand = vec(-4.79, .953, -.79), measure = vec(-4.79, .937, -.644)
  const removed = 57.759, replaced = 58.112
  const stopperAt = stopper(bottle)
  const milky = pour(d.s, 'The measure · white medicine', .0044)
  d.block(p => {
    liza.visible = p >= 57.32 && p < 58.48
    stair(p >= 56.879 && p < 57.912)
    liza.route(p, [57.32, .33, 6.88, pi], [57.456, .62, 3.62, 2.41],
      [57.564, 2.34, 3.19, 1.54], [57.604, 3.13, 3.32, .07],
      [57.632, 3.17, 3.605, 0, .252], [57.66, 3.17, 3.84, 0, .504],
      [57.686, 3.17, 4.074, 0, .756], [57.719, 3.17, 4.32, 0, 1.008],
      [removed, 3.17, 4.32, 0, 1.008], [57.786, 3.17, 4.074, -.18, .756],
      [57.811, 3.17, 3.84, -.25, .504], [57.836, 3.17, 3.605, -.58, .252],
      [57.864, 2.81, 3.32, -1.84], [57.913, 1.45, 3.07, -1.73],
      [57.987, -1.21, 2.23, -1.83], [58.071, -5.24, 2.38, -2.67],
      [58.106, -5.23, -.12, 2.59], [replaced, -5.085, -.75, half],
      [58.219, -5.085, -.75, half], [58.45, -6.52, .51, -.91])
    liza.mood.bend = .19 * peak(p, 57.516, found, 57.906) + .13 * peak(p, 58.069, replaced, 58.194)
    liza.mood.brow = .71 * peak(p, 57.57, found, 57.904)
    liza.mood.smile = .42 * peak(p, found, 58.114, 58.42)
    gaze(d, p, liza, cornice, [57.828, stand])
  })
  d.contact((p, t) => {
    const hide = hold(p, start, 57.184, plant, 57.523)
    const find = hold(p, 57.646, removed, replaced, 58.21)
    const measureOut = hold(p, 58.826, 58.904, 59.819, 59.865)
    const cork = hold(p, 58.977, 59.139, 59.642, 59.782)
    const tilt = hold(p, 59.143, 59.31, 59.568, 59.675)
    const pour = ramp(p, 59.285, 59.602)
    const put = g.local(-.242, 1.21, .327).lerp(cornice, ease(p, 57.363, plant))
    const lift = cornice.clone().lerp(liza.local(-.153, 1.183, .329), ease(p, removed, 57.813))
      .lerp(stand, ease(p, 58.094, replaced))
    const over = measure.clone().add(vec(-.046, .161, -.078))
    const position = stand.clone().lerp(w.local(-.022, 1.381, .298),
      hold(p, 58.904, 58.983, 59.715, 59.819)).lerp(over, tilt)
    // The stops themselves never depend on an actor's reach while unheld.
    bottle.visible = p > start
    bottle.position.copy(cornice)
    if (hide) {
      const at = g.hand('right', put, hide, .62)
      if (p <= plant) bottle.position.copy(at)
      g.hand('left', vec(3.321, 2.172, 4.491), hold(p, 57.21, 57.348, 57.501, 57.56), .21)
    }
    if (find) {
      const at = liza.hand('right', lift, find, .59)
      if (p >= removed && p < replaced) bottle.position.copy(at)
      liza.hand('left', vec(3.309, 2.13, 4.468), hold(p, 57.629, 57.716, removed, 57.822), .44)
    }
    if (p >= replaced) bottle.position.copy(stand)
    if (measureOut) {
      const at = w.hand('left', position, measureOut, .65)
      if (p >= 58.904 && p < 59.819) bottle.position.copy(at)
    }
    bottle.rotation.set(-1.676 * tilt, -.51, 0, 'YXZ')
    const plug = stopperAt(cork)
    bottle.userData.fill(.96 - .68 * ease(pour, 0, .84), t)
    glass.position.copy(measure)
    const handoff = ease(p, 59.86, 60.007)
    glass.rotation.set(0, -.34 * handoff, 0)
    if (p >= 59.843) {
      const grip = measure.clone().lerp(w.local(.007, 1.164 + .016 * Math.sin(6.3 * t), .348), handoff)
      const under = w.hand('right', grip.clone().add(vec(0, -.052, 0)), ease(p, 59.843, 59.876), .22, .13, up())
      w.hand('left', grip.clone().add(vec(-.017, -.026, -.024)), ease(p, 59.866, 59.964), .43, .31, vec(.3, 0, 1))
      if (p >= 59.876) glass.position.copy(under).y += .052
    } else {
      const pinch = hold(p, 58.934, 58.985, 59.126, 59.195) + hold(p, 59.582, 59.653, 59.793, 59.836)
      w.hand('right', plug, pinch, .74, .51)
    }
    milky(pour, point(bottle.getObjectByName('mouth')!), point(glass.getObjectByName('mouth')!), t)
    if (p < 60.022) glass.userData.fill(ease(pour, .16, 1), t)
    else passGlass(r, glass, p, t)
  })
  n.wardrobe(0)
}

export function bottle(d: Direction, n: Nursery) {
  const r = family(d, n), { mother: m, father: g, michael: child, wendy: w, john: j } = r
  const articles = doses(r)
  const memory = d.cue(d.start, 'George finds the empty place where Michael stood; only Mary answers his eyes.')
  const enter = d.word(51, 'Nana came', 'Let the door of the bathroom fill with the nurse and the brown bottle.')
  const never = d.word(51, 'never carry', 'He bends towards the very teeth carrying it, unable to check the memory.')
  const mouth = d.word(51, 'your mouth', 'Mary takes the bottle transversely from the dog’s jaws.')
  const blame = d.word(51, 'my fault', 'A hand to his own breast; he cannot bear to touch her.')
  const brave = d.cue(52, 'Friday’s light. He swells his chest; Mary eases the stopper free.')
  const foolish = d.word(52, 'foolishly', 'Exchange the bottle for the turned-down handle of the spoon.')
  const weakness = d.word(52, 'weakness', 'Decant a measure of amber syrup into the hollow silver.')
  const boast = d.word(52, 'boldly', 'Mr Darling pantomimes a heroic swallow, and the boy sees through it.')
  const dodge = d.word(52, 'dodged', 'Nose left, chin back, and the nurse finds an ear in front of the dose.')
  const reproach = d.word(52, 'Be a man', 'A severe forefinger replaces the spoon at eye level.')
  const wont = d.cue(53, 'Michael counters with two vigorous refusals, ending safely behind his elbow.')
  const leave = d.word(53, 'left the room', 'Mary rises with the bottle and goes through the double door.')
  const firm = d.word(53, 'want of firmness', 'The father turns from the boy to pursue his wife with an objection.')
  const pamper = d.cue(54, 'Call after Mary. Too late. Catch the lapels and begin again at a lower pitch.')
  const age = d.word(54, 'your age', 'Mark a height in the air and bow to two very imaginary parents.')
  const parents = d.word(54, 'kind parents', 'A little ceremonial cup made of the palms, accepted in gratitude.')
  const believe = d.cue(55, 'Wendy imitates the small formal bow. John follows the bright spoon, unconvinced.')
  const encourage = d.word(55, 'encourage Michael', 'She steps to Michael’s side and lays a hand on his shoulder.')
  const father = d.word(55, 'father,', 'Turn the question on her father, leaving the little boy to watch his face.')
  const nastier = d.cue(56, 'The worse the taste, the wider the expansive movement.')
  const example = d.word(56, 'example', 'Offer to take the dose here and now; feel for it in the empty pocket.')
  const escape = d.word(56, 'lost the bottle', 'His eyes give away the hiding place; turn round John’s footboard.')
  const night = d.cue(57, 'The light withdraws to show George on the forbidden errand.')
  const climb = d.word(57, 'climbed', 'Mount four steps, clinging to the front of the tall cedar press.')
  const crest = d.word(57, 'top of the wardrobe', 'Brace against the cornice; the other hand lifts the draught over it.')
  const hidden = d.word(57, 'hidden', 'Set it firmly behind the moulding. Back down, checking for witnesses.')
  const faithful = d.word(57, 'faithful', 'Liza is already up the same steps, the cornice level with her eyes.')
  const found = d.word(57, 'found it', 'She brings the missing article down with enormous satisfaction.')
  const stand = d.word(57, 'wash-stand', 'Slip past the bath and restore it beside the empty measuring glass.')
  const know = d.cue(58, 'Light and conversation return; Wendy points straight through the west doorway.')
  const bring = d.word(58, 'bring it', 'She breaks away from the proffered hand and runs round the end of the bed.')
  const stop = d.word(58, 'stop her', 'The father’s fingers close on air and the nurse lifts her head.')
  const sank = d.word(58, 'spirits sank', 'His fine posture collapses just as Wendy locates the right bottle.')
  const shiver = d.cue(59, 'Confide in John; Wendy twists out the stopper.')
  const beast = d.word(59, 'beastly stuff', 'He shivers; the white stream answers the description in the room beyond.')
  const sticky = d.word(59, 'sticky, sweet', 'He pulls his fingers apart as though glued; she replaces the cork.')
  const soon = d.cue(60, 'John pats the sleeve his father is still shaking.')
  const returnOf = d.word(60, 'rushed Wendy', 'Wendy hurries past the bath; a palm under the measure saves the milk-white dose.')
  const full = d.word(60, 'glass', 'Brake with a last little step. The liquid has yet to come to rest.')
  d.s.view(1.26, 3.68, .13, .41, 1.24)
  d.follow(g, w)
  g.look('georgeWaiting')
  g.look('george')
  m.look('maryWaiting')
  const nana = nurse(d, [51.31, -5.04, 2.37, half], [enter, -4.14, 2.4, half],
    [51.488, -2.05, 1.825, 2.07], [never, -1.494, 1.013, half], [boast, -1.494, 1.013, half],
    [dodge, -1.257, 1.023, half], [52.79, -1.249, 1.023, half], [52.9, -1.463, 1.033, half],
    [bring, -1.463, 1.033, half], [stop, -1.299, 1.032, half])
  d.block((p, t) => {
    const dream = hold(p, 56.894, 57.109, stand, 58.024)
    const regret = 1 - ease(p, enter, never)
    const start = ease(p, 51.32, 51.42)
    const peacock = peak(p, brave, weakness, dodge)
    const scold = hold(p, 52.817, reproach, wont, 53.27)
    const bow = peak(p, age, parents, 54.975)
    const shaken = hold(p, shiver, 59.176, beast, sticky)
    n.gas(.65 * (1 - dream) * (1 - .77 * regret))
    n.fire(.93 - .62 * dream - .32 * regret)
    d.s.exposure = 1 - .32 * dream - .137 * regret
    if (p < enter) { g.wear('georgeWaiting'); m.wear('maryWaiting') }
    if (p >= night && p < 57.808) g.wear('george')
    m.visible = p < 53.835
    for (const a of [w, child, j]) a.visible = start > 0 && dream < .99
    nana.root.visible = dream < .99
    nana.move(p, { bite: .59 * hold(p, 51.31, enter, mouth, 51.844) + .13 * ease(p, 52.17, 52.27),
      tail: .25 * start, pitch: -.181 * peak(p, enter, never, 51.749) - .116 * hold(p, 52.63, dodge, 52.83, 53.01),
      turn: -.24 * peak(p, dodge, 52.811, 53) + .18 * peak(p, 53.12, leave, firm) })
    g.route(p, [memory, .36, .1, -1.36], [never, .36, .1, -.94],
      [reproach, .36, .1, -.64], [leave, .36, .1, -.62], [firm, .36, .1, .17],
      [pamper + .162, .36, .1, .17], [age, .36, .1, -.64], [example, .36, .1, -.64],
      [escape, .72, .5, .63], [57.06, 1.414, 2.76, .37], [climb, 3.167, 3.32, .07],
      [57.221, 3.17, 3.605, 0, .252], [57.266, 3.17, 3.84, 0, .504],
      [57.303, 3.17, 4.074, 0, .756], [crest, 3.17, 4.31, 0, 1.008],
      [hidden + .021, 3.17, 4.31, 0, 1.008], [57.515, 3.17, 4.074, .22, .756],
      [57.538, 3.17, 3.84, .38, .504], [57.565, 3.17, 3.605, .55, .252],
      [57.606, 3.68, 3.27, 2.751], [faithful, 2.51, 3.004, -1.735],
      [57.805, 1.35, 2.635, -2.8], [stand, .36, .1, -.96],
      [stop, .36, .1, -1.11], [shiver, .36, .1, .67], [soon, .36, .1, .67],
      [full, .36, .1, -.96])
    g.mood.grief = .54 * regret + .86 * peak(p, never, blame, 52.13) + .317 * peak(p, bring, sank, full)
    g.mood.smile = .26 * peacock + .438 * bow + .51 * peak(p, believe, nastier, escape)
    g.mood.bend = .21 * peak(p, enter, mouth, brave) - .101 * peacock + .31 * scold + .28 * bow +
      .18 * peak(p, know, stop, sank) + .16 * shaken + .21 * peak(p, bring, shiver, 60.57)
    g.mood.brow = -.84 * scold - .54 * peak(p, leave, pamper, age) + .61 * peak(p, 56.707, escape, climb) +
      .78 * peak(p, bring, sank, shiver) - .58 * shaken
    g.mood.shake = .046 * shaken * Math.sin(t * 19)
    g.mood.lean = .092 * peak(p, stop, shiver, soon) + .057 * shaken * Math.cos(t * 13)
    g.mood.lids = .84 * peak(p, shiver, 59.21, beast)
    g.pose('brace', .38 * peak(p, stop, sank, shiver))
    g.pose('reach', .71 * peak(p, 58.434, stop, 58.792))
    gaze(d, p, g, m, [enter, nana.jaw], [boast, child], [leave, vec(0, 1.45, 5.8)], [age, child],
      [father, w], [example, child], [escape, vec(3.123, 2.24, 4.562)], [hidden, vec(3.17, 0, 3.22)],
      [stand, w], [sank, j], [returnOf, w])
    m.route(p, [51, -.62, .34, 1.27], [51.517, -.754, .596, -.045],
      [53.126, -.754, .596, -.045], [leave, .1, 1.719, .21],
      [53.593, 0, 5.422, .02], [53.809, 0, 8.599, 0])
    m.pose('kneel', hold(p, 51.507, 51.653, 52.666, 52.88))
    m.mood.bend = .17 * peak(p, weakness, foolish + .209, boast)
    m.mood.grief = .42 * regret
    m.mood.tilt = .127 * peak(p, dodge, 53.021, leave)
    m.mood.smile = .41 * peak(p, dodge, 53.121, 53.41)
    gaze(d, p, m, g, [enter, nana.jaw], [boast, child], [leave, vec(0, 1, 5.84)])
    const evade = hold(p, dodge - .046, dodge, 52.786, 52.893)
    const refuse = peak(p, wont, 53.051, 53.111) - peak(p, 53.111, 53.175, 53.265)
    child.route(p, [52, -.27, 1.03, -half], [dodge - .045, -.27, 1.03, -half],
      [dodge, -.04, 1.29, -.236], [52.81, -.04, 1.29, -.236], [wont, -.27, 1.092, -1.914],
      [53.46, -.27, 1.03, 2.544], [escape, -.27, 1.03, 2.544], [know, -.27, 1.03, 2.544],
      [returnOf, -.27, 1.03, -half])
    child.mood.bend = -.225 * evade - .138 * Math.abs(refuse)
    child.mood.nod = -.21 * evade
    child.mood.shake = .57 * refuse
    child.mood.smile = .54 * peak(p, dodge, 53.114, leave) - .27 * peak(p, 54, age, 55)
    child.mood.brow = .67 * evade - .6 * peak(p, 53.756, age, believe)
    child.pose('brace', .68 * evade)
    gaze(d, p, child, nana.jaw, [dodge, m], [reproach, g], [leave, m], [age, g], [encourage, w],
      [nastier, g], [know, w], [shiver, g], [returnOf, nana.jaw])
    w.route(p, [51, -.606, -.181, .236], [believe, -.606, -.181, .236],
      [encourage, -.454, .673, .242], [father, -.43, .414, 1.75], [bring, -.43, .414, 1.75],
      [58.517, -.12, .042, -2.494], [58.589, -1.84, .351, -.661],
      [58.672, -1.82, 1.934, -1.35], [58.749, -4.915, 2.337, -1.81],
      [58.836, -5.256, .64, 3.06], [58.899, -5.074, -.695, half],
      [60.073, -5.074, -.695, half], [60.369, -5.17, 2.421, .28],
      [returnOf, -3.541, 2.25, half], [60.756, -.784, 1.936, 2.16],
      [60.846, .171, 1.436, 2.965], [full, -.43, .36, 1.59])
    w.mood.bend = .179 * peak(p, believe, 55.36, encourage) + .143 * peak(p, bring, 58.589, sank) +
      .123 * peak(p, soon, returnOf, full) + .059 * ease(p, returnOf, full)
    w.mood.smile = .354 * peak(p, believe, encourage, father) + .484 * peak(p, know, 58.239, stop)
    w.mood.brow = .491 * peak(p, father, 55.929, 56.243)
    w.mood.tilt = .123 * peak(p, believe, encourage, 56.3)
    w.mood.flush = .39 * ease(p, soon, full)
    gaze(d, p, w, m, [dodge, child], [pamper, g], [encourage, child], [father, g],
      [bring, vec(-5.25, 1, 2.33)], [stop, vec(-4.79, .955, -.614)], [returnOf, g])
    j.route(p, [51, 1.01, .86, -2.09], [know, 1.01, .86, -2.09],
      [shiver, .812, .432, -2.214], [soon, .812, .432, -2.214],
      [full, 1.01, .86, -2.09])
    j.mood.smile = .381 * peak(p, foolish, dodge, 53.263) + .587 * peak(p, shiver, soon, returnOf)
    j.mood.brow = .59 * peak(p, 58.745, shiver, beast)
    j.mood.tilt = -.161 * peak(p, example, know, stop)
    gaze(d, p, j, nana.jaw, [dodge, child], [firm, g], [father, w], [nastier, g], [returnOf, w])
  })
  d.contact(p => {
    const pity = peak(p, enter, blame, 52.184)
    g.hand('left', g.at('chest', .048, .131, .139), pity, .12, .09)
    const pantomime = peak(p, 52.401, boast, 52.69)
    g.hand('right', g.at('lips', -.047, 0, .07), pantomime, .83)
    g.hand('right', g.local(-.14, 1.112, .446), hold(p, 52.844, reproach, 53.126, leave), .91, .03)
    g.hand('left', g.local(.236, 1.558, .363), peak(p, firm, pamper, 54.241), .15)
    g.hand('right', g.local(-.303, .982, .381), peak(p, 54.211, age, 54.543), .04, 0, vec(0, -1, 0))
    for (const side of ['right', 'left'] as const) {
      const k = side === 'left' ? 1 : -1
      g.hand(side, g.local(.059 * k, 1.187, .368), hold(p, 54.55, parents, 54.83, 55.097), .35, .163, up())
      g.hand(side, g.local(.399 * k, 1.289, .387), peak(p, 55.956, 56.173, example), .186, .031, up())
      g.hand(side, g.local(.201 * k, .939, .056), peak(p, example, 56.801, escape), .68)
      g.hand(side, g.local(k * (.061 + .24 * ease(p, 59.721, 59.899)), 1.267, .332),
        hold(p, beast, sticky, 59.905, soon), .76, .341)
    }
    child.hand('left', child.at('lips', .014, .022, .068), hold(p, dodge, 52.83, 53.175, leave), .336)
    w.hand('left', child.at('armL', .011, .038, 0), peak(p, 55.433, encourage, father), .13)
    w.hand('right', w.local(-.265, 1.461, .421), peak(p, know, 58.166, bring), .83, .04)
    j.hand('left', g.at('elbowL', .025, .063, .014), peak(p, 59.896, 60.19, 60.398), .26)
  })
  teaspoon(r, articles, nana)
  lost(r, articles, night, hidden, found)
}
