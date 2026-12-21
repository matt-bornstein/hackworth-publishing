import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { focus, half, nurse, pi, seat, type Nursery } from '../firsts/room'
import { crock, doses, down, family, gaze, smell, up } from './family'
import { lead, staple } from './lead'

const { sin } = Math

export function knuckles(g: Performer, weight: number) {
  for (const k of [-1, 1]) {
    const socket = g.at(k < 0 ? 'eyeR' : 'eyeL', .011 * k, -.014, .064)
    g.hand(k < 0 ? 'right' : 'left', socket, weight, 1.09, 1, vec(-.41 * k, -.19, -1))
  }
}

export function banished(d: Direction, n: Nursery) {
  const r = family(d, n), { father: g, mother: m, wendy: w, michael: child, john: j, bowl } = r
  const { glass, spoon } = doses(r)
  glass.position.copy(crock)
  glass.rotation.set(0, 1.267, 0)
  glass.userData.fill(0)
  spoon.userData.fill(0)
  const chain = lead(d.s), { post, bolt } = staple(d.s)
  const start = d.cue(d.start, 'Still kneeling, Mary lowers the incriminating dish. Do not drop it.')
  const joke = d.word(87, 'joke', 'George’s palms open towards an audience which refuses to laugh.')
  const boys = d.word(87, 'comforted', 'Mary draws a boy to either shoulder. Leave the little silver spoon hanging.')
  const hug = d.word(87, 'hugged Nana', 'Wendy goes low enough to reach through the arch and gather the nurse in both arms.')
  const bone = d.word(87, 'to the bone', 'He pulls back a perfectly sound cuff in illustration.')
  const still = d.cue(88, 'Wendy presses her cheek closer, holding still through her father’s look.')
  const coddle = d.word(88, 'Coddle her!', 'A finger stabs the space between the two caps, very far from touching either.')
  const nobody = d.word(88, 'Nobody coddles me', 'He demonstrates the missing embrace on himself.')
  const bread = d.word(88, 'breadwinner', 'Tug at the white shirt front. Appeal three times in three directions.')
  const why = d.word(88, 'why should', 'First at Mary, then John, finally back at Mary.')
  const plead = d.cue(89, 'She eases the boys away just enough to intervene.')
  const hush = d.word(89, 'not so loud', 'Forefinger at the lips and an anxious look to the open door.')
  const servants = d.word(89, 'the servants', 'George follows the look to an empty landing.')
  const world = d.cue(90, 'Open both arms to admit the entire world. The children shrink into a corner.')
  const refuse = d.word(90, 'refuse', 'Walk past the boys. His arm comes down across the way to the kennel.')
  const weep = d.cue(91, 'The children give way first. Wendy lifts her hands from the dog’s ruff.')
  const run = d.word(91, 'ran to him', 'Nana comes under the arch with both ears lifted.')
  const beg = d.word(91, 'beseechingly', 'Reach up to his hand with her nose. His hand draws back.')
  const wave = d.word(91, 'waved her back', 'Palm out and a hard turn of the wrist: the nurse gives ground.')
  const strong = d.word(91, 'strong man', 'He grows taller as she retreats.')
  const vain = d.word(91, 'In vain', 'One refusal with each hand. Back he goes to the double doors.')
  const yard = d.word(91, 'yard,', 'He points down the stair; she lies still.')
  const instant = d.word(91, 'this instant', 'Close his fingers on an imaginary lead.')
  const warn = d.cue(92, 'Mary catches the sleeve from behind and speaks into the unturned ear.')
  const boy = d.word(92, 'that boy', 'Her second glance, at the window; his stays fixed on the arch.')
  const alas = d.cue(93, 'George frees his sleeve from her fingers, almost apologetically.')
  const master = d.word(93, 'master', 'He busies himself with a short steel lead.')
  const commands = d.word(93, 'commands', 'The blunt command is only an extra reason for the nurse to sink lower.')
  const lure = d.word(93, 'lured', 'Crouch a little and crook a forefinger, hiding the snap in the palm.')
  const honey = d.word(93, 'honeyed words', 'A very small wag. She comes far enough for him to get a grip.')
  const seize = d.word(93, 'seizing her', 'The sliding thumb-piece gives; close the hook through the brass D.')
  const drag = d.word(93, 'dragged her', 'The hanging links draw out in a hurry. Leave the dog a beat behind.')
  const exit = d.word(93, 'the nursery', 'George clears the threshold; the last paws follow on the landing.')
  const shame = d.word(93, 'ashamed', 'Over one shoulder he looks back at the three small witnesses.')
  const need = d.word(93, 'craved for admiration', 'Below the window, he takes up the loose end and kneels to the post.')
  const tie = d.word(93, 'tied her up', 'Pay the last link through the staple and drop the retaining pin.')
  const alone = d.word(93, 'wretched father', 'Nana looks up. George comes up the stairs without her.')
  const sit = d.word(93, 'sat in the passage', 'Turn and sit heavily on the passage bench.')
  const eyes = d.word(93, 'knuckles to his eyes', 'Make two fists and shut the nursery out.')

  const nana = nurse(d, [start, -2.514, 4.23, half, .105], [91.067, -2.514, 4.23, half, .105],
    [run, -1.878, 4.23, half], [beg, -.518, 4.169, half], [wave, -.52, 4.169, half],
    [91.344, -1.895, 4.23, half], [strong, -2.514, 4.23, half, .105],
    [lure, -2.514, 4.23, half, .105], [honey, -1.929, 4.23, half, .054],
    [seize, -1.248, 4.234, 1.328], [93.409, -1.248, 4.234, 1.328],
    [drag, -.798, 4.336, .95], [exit, -.287, 4.855, .18],
    [93.528, -.208, 5.806, 0], [93.61, -.128, 6.954, .107],
    [93.623, -.104, 7.379, 0], [93.666, -.104, 9.475, 0, -1.496])
  const collar = nana.root.getObjectByName('collar')!, poll = nana.root.getObjectByName('head')!
  const below = (p: number) => p >= 93.683
  const inYard = (p: number) => below(p) && p < 93.838
  const clasp = point(post, -.092, .672)
  const reachOut = (p: number) => hold(p, 87.283, hug, 91.017, 91.08)
  d.s.view(1.584, 1.722, -.92, 3.142, 1.048)
  d.guide(m)
  focus(d, 'The banishment', true, p => {
    if (p < 93.645) return point(poll, 0, .219, 0)
    if (p < 93.881) return w.at('head', 0, .264, 0)
    return g.at('head', 0, .287, 0)
  })
  d.block(p => {
    const arms = reachOut(p), hurt = peak(p, coddle, nobody, bread)
    const appeal = peak(p, why - .06, why, 88.85) + peak(p, 88.85, 88.931, 88.965) +
      1.24 * peak(p, 88.965, 88.991, 89.109)
    const rise = peak(p, weep, beg, wave)
    const kennel = 1 - hold(p, 91.046, run, 91.322, strong) - ease(p, lure, honey)
    const tired = ease(p, tie, sit)
    const take = hold(p, 93.332, seize, drag, exit)
    nana.move(p, {
      crouch: .59 * kennel + .24 * peak(p, commands, 93.25, lure) + .181 * take,
      pitch: .12 * kennel - .251 * rise - .138 * peak(p, lure, honey, drag),
      turn: -.171 * arms - .24 * peak(p, drag, exit, shame) + .162 * tired,
      bite: .18 * rise, paw: .73 * rise,
      tail: .123 * arms + .593 * rise + .396 * peak(p, lure, honey, seize),
      tear: .26 * (1 - ease(p, hug, still)) + .421 * peak(p, run, wave, strong),
    })
    if (below(p)) {
      nana.root.position.set(-.803, -8.404, -7.271)
      nana.root.rotation.y = mix(1.14, .171, ease(p, tie, alone))
    }
    g.route(p, [start, -.271, 1.846, -.631], [joke, -.132, 1.881, -.488],
      [hug, .442, 2.253, -.734], [still, .442, 2.253, -.734], [world, .442, 2.253, -.734],
      [refuse, .677, 3.107, -.227], [weep, .532, 4.183, -half],
      [wave, .532, 4.183, -half], [vain, .703, 4.419, -half],
      [yard, .51, 4.687, -1.026], [instant, .12, 4.656, -1.624],
      [alas, .12, 4.656, -1.624], [master, -.437, 4.467, -1.806],
      [honey, -.657, 4.477, -1.809], [seize, -.654, 4.519, -1.803],
      [drag, -.214, 4.962, .355], [exit, .094, 5.746, .16],
      [93.527, .115, 6.595, 0], [93.598, .113, 7.398, 0], [93.66, .081, 9.642, 0, -1.535],
      [93.837, .081, 8.641, pi, -.844], [alone, .003, 8.129, pi, -.507],
      [93.857, -.462, 6.837, -2.254], [93.878, -1.942, 7.294, -1.405],
      [sit, -2, 8.05, pi, seat(g, .45)])
    if (inYard(p)) g.place(.357, -7.41, -.586, -8.404)
    g.pose('kneel', hold(p, 93.682, need, 93.808, 93.837))
    g.pose('crouch', .51 * rise + .34 * hold(p, 93.263, lure, seize, drag))
    g.pose('sitWeep', ease(p, 93.878, sit))
    g.mood.flush = .58 + .34 * peak(p, coddle, bread, plead) - .41 * tired
    g.mood.nod = .134 * appeal + .147 * peak(p, drag, shame, need)
    g.mood.grief = .39 * hurt + .277 * peak(p, exit, shame, need) + .83 * tired
    g.mood.lids = .974 * ease(p, sit, eyes)
    g.mood.tears = .872 * tired
    g.mood.brow = -.668 * (1 - ease(p, warn, master)) + .31 * hurt + .636 * peak(p, commands, honey, seize)
    g.mood.smile = -.26 * (1 - ease(p, master, commands)) + .469 * peak(p, commands, honey, seize)
    g.mood.lean = .121 * peak(p, joke, hug, bone) + .123 * take
    g.mood.bend = .11 * peak(p, start, joke, boys) + .074 * appeal + .166 * rise -
      .095 * peak(p, wave, strong, vain) + .226 * take + .18 * tired
    g.mood.twist = -.478 * peak(p, exit, shame, 93.611)
    gaze(d, p, g, m, [hug, w], [bone, m], [coddle, w], [nobody, m], [88.896, j], [88.972, m],
      [servants, vec(0, 1.31, 6.21)], [refuse, poll], [yard, vec(0, .36, 7.734)],
      [warn, m], [alas, poll], [seize, collar], [drag, vec(0, .02, 7.39)], [need, clasp],
      [alone, vec(-2, .45, 8.05)])
    m.route(p, [start, -1.14, 3.177, -half], [87.116, -1.14, 3.177, -half],
      [boys, -.573, 3.113, -.034], [plead, -.573, 3.113, -.034], [hush, -.118, 2.833, 2.434],
      [world, -.118, 2.833, 2.434], [refuse, -.156, 2.686, .368],
      [yard, -.156, 2.686, .368], [warn, .146, 4.159, -.114],
      [alas, .146, 4.159, -.114], [commands, -.316, 3.51, -.367],
      [shame, -.316, 3.51, .151], [tie, -.316, 3.51, 2.734],
      [eyes, .93, 1.63, 2.409])
    m.pose('kneel', 1 - ease(p, plead, hush))
    m.mood.bend = 1.293 * peak(p, 87.014, 87.101, 87.221) + .102 * arms + .113 * peak(p, instant, boy, alas)
    m.mood.brow = .566 * peak(p, bread, plead, servants) + .58 * peak(p, weep, boy, master)
    m.mood.grief = .463 + .27 * ease(p, seize, need)
    m.mood.nod = .174 * peak(p, boys, hug, bone)
    gaze(d, p, m, g, [boys, child], [hug, j], [still, g], [hush, vec(.11, 1.2, 6.12)],
      [world, g], [run, poll], [vain, g], [boy, n.latch], [alas, g], [seize, poll], [shame, j])
    child.route(p, [start, -.367, 3.211, -1.658], [boys, -.795, 3.42, 2.51],
      [plead, -.795, 3.42, 2.51], [hush, -.807, 2.704, .42],
      [weep, -.825, 2.594, .518], [shame, -.825, 2.594, .518], [eyes, -1.894, 1.578, -1.57])
    j.route(p, [start, -.393, 3.794, -1.974], [boys, -.31, 3.45, -2.61],
      [plead, -.31, 3.45, -2.61], [world, .019, 3.428, 2.977],
      [weep, -.476, 2.674, .518], [shame, -.476, 2.674, .518], [eyes, 1.73, 1.185, .754])
    child.mood.grief = .662 + .318 * ease(p, world, weep)
    child.mood.tears = .62 + .37 * ease(p, world, weep)
    child.mood.bend = .182 * arms + .125 * peak(p, weep, strong, warn)
    child.mood.lids = .76 * arms
    j.mood.grief = .68 + .316 * ease(p, refuse, weep)
    j.mood.tears = .58 + .404 * ease(p, world, weep)
    j.mood.tilt = -.237 * arms
    j.pose('weep', .79 * hold(p, refuse, weep, shame, need))
    child.pose('weep', .72 * hold(p, weep, wave, boy, shame))
    gaze(d, p, child, m, [hush, g], [weep, poll], [strong, m], [seize, poll], [shame, m])
    gaze(d, p, j, g, [boys, m], [bread, g], [run, poll], [warn, m], [seize, g], [shame, m])
    w.route(p, [start, -1.781, 2.206, .136], [87.216, -1.303, 2.594, .464],
      [87.317, -1.27, 3.73, -.22], [hug, -1.566, 4.222, -half],
      [91.014, -1.566, 4.222, -half], [run, -1.373, 3.663, -1.217],
      [wave, -1.145, 3.57, 1.168], [strong, -1.236, 3.594, -.989],
      [master, -1.113, 3.47, -.327], [seize, -1.091, 3.47, .146],
      [shame, -1.016, 3.47, .38], [eyes, -1.238, .071, -2.474])
    w.pose('crouch', .34 * arms)
    w.pose('weep', .54 * hold(p, beg, strong, seize, shame))
    w.mood.bend = .31 * arms + .127 * peak(p, alas, honey, exit)
    w.mood.tilt = -.247 * arms
    w.mood.grief = .68 + .302 * ease(p, refuse, weep)
    w.mood.tears = .51 + .449 * ease(p, refuse, weep)
    w.mood.lids = .923 * hold(p, hug, still, refuse, weep)
    gaze(d, p, w, poll, [beg, g], [strong, poll], [drag, g], [shame, m])
    d.s.exposure = 1 - .166 * hold(p, exit, need, tie, alone)
    n.gas(.65 - .26 * ease(p, exit, eyes))
    n.fire(.93 - .34 * ease(p, exit, eyes))
  })
  d.contact((p, t) => {
    smell(r, p, t)
    bowl.fill(.657, t, 0, 0, peak(p, start, joke, boys))
    const arm = child.hand('right', child.local(-.238, .94, .15), 1, .737)
    spoon.position.copy(arm)
    spoon.rotation.set(-half - .267, child.yaw, 0, 'YXZ')
    const embrace = hold(p, 87.173, boys, plead, hush)
    m.hand('right', child.at('head', -.042, .106, -.054), embrace, .314)
    m.hand('left', j.at('head', .053, .066, -.063), embrace, .24)
    j.hand('left', m.at('armL', .01, -.053, .03), embrace, .476)
    child.hand('left', m.at('chest', -.096, -.071, .153), embrace, .41)
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left'
      const close = peak(p, hug, still, plead)
      const ruff = point(poll, -.147 * k, -.05 + .04 * k, .116 - .044 * close)
      w.hand(side, ruff, reachOut(p), .43, .294, vec(-.428, -.24, -k))
      g.hand(side, g.local(.387 * k, 1.276, .313), peak(p, start, joke, boys), .095, .074, up())
      g.hand(side, g.at(k < 0 ? 'armL' : 'armR', 0, -.093, .037), peak(p, coddle, nobody, bread), .322)
      g.hand(side, g.local(k * .228, 1.137 + .203 * Math.abs(sin(t * 4)), .374),
        hold(p, bread, why, 88.979, plead), .17, .11, up())
      g.hand(side, g.local(k * .644, 1.548, .183), peak(p, servants, world, refuse), .054, .021, up())
    }
    g.hand('left', g.at('handR', 0, .071, .036), peak(p, hug, bone, still), .631)
    g.hand('right', g.local(-.19, 1.166, .531), peak(p, 88.173, coddle, nobody), .844, .002)
    m.hand('right', m.at('lips', -.006, -.043, .043), peak(p, plead, hush, servants), .732, .058)
    const intercept = hold(p, run, beg, 91.229, 91.259)
    g.hand('right', point(nana.root.getObjectByName('nose')!, -.025, .018, .029), intercept, .236, .044, down())
    g.hand('right', g.local(-.45 + .619 * ease(p, 91.253, wave + .04), 1.134, .417),
      peak(p, 91.224, wave, strong), .176, .079)
    g.hand('left', g.local(.224, 1.23, .48), peak(p, strong, vain, 91.546), .211)
    g.hand('right', g.local(-.234, 1.271, .458), peak(p, vain, 91.561, yard), .114)
    g.hand('left', g.local(.437, 1.062, .296), peak(p, 91.637, yard, instant), .812, .031)
    g.hand('right', g.local(-.136, 1.11, .246), peak(p, yard, instant, warn), .98)
    m.hand('left', g.at('elbowR', -.024, .059, .024), hold(p, instant, warn, boy, alas + .051), .679)
    const coax = hold(p, commands, lure, honey, seize)
    g.hand('right', g.local(-.133, .91, .453), coax, .68, .158 + .731 * peak(p, lure, 93.329, honey))

    // The memory cuts from the foot of the stair to the yard below the
    // window. The same nurse, hook and links remain there after he returns.
    const ring = point(collar), clip = ease(p, honey, seize)
    const hook = g.local(-.167, 1.012, .257).lerp(ring, clip)
    const thumb = hold(p, master - .019, commands, seize + .019, drag)
    const locked = g.hand('right', hook, thumb, .767, .522)
    const loose = g.local(.149, 1.124, .188 - .404 * ease(p, seize, drag))
    if (inYard(p)) loose.lerp(clasp, ease(p, 93.686, tie))
    const end = g.hand('left', loose, hold(p, 93.081, master, tie, 93.817), .827)
    const open = peak(p, honey, seize, 93.402)
    chain.root.visible = p >= master
    chain.sample(p >= seize ? ring : locked, p >= tie ? clasp : end, open, .137 * sin(6 * t))
    const drop = ease(p, tie, 93.802)
    bolt.position.y = .672 + .093 * (1 - drop)
    g.hand('right', point(bolt, 0, .052, 0), hold(p, 93.691, need, 93.8, 93.828), .64)
    knuckles(g, ease(p, sit, eyes))
  })
}
