import { Quaternion } from 'three'
import { ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { focus, half, nurse, pi, reach, type Nursery } from '../firsts/room'
import { basin, pour } from './draught'
import { crock, doses, down, family, gaze, glassRest, meniscus, rotation, smell, spoonRest, up } from './family'
import { tumbler } from './grasp'

const { sin } = Math

export function bowl(d: Direction, n: Nursery) {
  const r = family(d, n), { father: g, mother: mary, michael: m, wendy: w, john: j, bowl } = r
  const { glass, spoon } = doses(r)
  const fall = pour(d.s, 'The joke · milk-white stream', .0057)
  const start = d.cue(d.start, 'Make a small podium of Wendy’s left palm. Raise the right hand.')
  const one = d.word(79, 'one,', 'First stroke; the father takes a deep breath.')
  const two = d.word(79, 'two,', 'Second stroke; Michael opens his mouth and fixes his eyes on the glass.')
  const three = d.word(79, 'three,', 'Lift together on the third. Only one of the two will follow through.')
  const swallow = d.word(79, 'took his medicine', 'Set the silver to Michael’s lower lip and tip the syrup off the bowl.')
  const slip = d.word(79, 'slipped', 'Swerve wide of the cravat and carry the whole dose round his right hip.')
  const back = d.word(79, 'behind his back', 'Hide the tumbler in the small of his back. Hold there.')
  const rage = d.cue(80, 'Michael sees the trick, throws the empty spoon arm out and yells.')
  const father = d.word(80, 'O father!', 'Wendy catches her mouth. John checks behind the tails of the coat.')
  const demand = d.cue(81, 'George demands to know what she means, keeping one elbow clamped to his side.')
  const hush = d.word(81, 'Stop that row', 'Cut the shout in two with his free hand.')
  const missed = d.word(81, 'missed it', 'Sketch the unfortunate divergence of hand and mouth.')
  const stare = d.cue(82, 'The children condemn him in silence. Three chins lift by different degrees.')
  const entreat = d.word(82, 'Look here', 'He presents an upturned empty palm to each in succession.')
  const gone = d.word(82, 'gone into the bathroom', 'Nana goes through the opening. The glass reappears by the same route.')
  const splendid = d.word(82, 'splendid joke', 'The beginnings of his conspiratorial smile find no echo.')
  const promise = d.word(82, 'I shall pour', 'Invite them over to the dish without yet spilling a drop.')
  const milk = d.word(82, 'milk!', 'Hold it to the light and see how beautifully the deception will work.')
  const colour = d.cue(83, 'Turn it slowly, passing the measured side before the children’s eyes.')
  const reproach = d.word(83, 'reproachfully', 'He crouches over the bowl; a last glance to see if the nurse is coming.')
  const spill = d.word(83, 'poured', 'The mixture crests the rim and falls in one uninterrupted thread.')
  const fun = d.word(83, 'What fun!', 'Let the last bead strike, set down the empty glass and ask for applause.')
  const doubt = d.word(83, 'doubtfully', 'The appeal ebbs away as he looks from face to face.')
  const returnOf = d.word(83, 'Mrs. Darling and Nana', 'Their mother comes down the landing as the nurse returns from the bath.')
  const dog = d.cue(84, 'George hurries across to intercept the nurse.')
  const pat = d.word(84, 'patting', 'Lay a palm on the gathered bonnet twice, briskly and falsely.')
  const little = d.word(84, 'little milk', 'Withdraw to let the dog through, and indicate the bowl.')
  const wag = d.cue(85, 'Nana answers him all over, from the ribbons to the tip of her tail.')
  const run = d.word(85, 'ran to the medicine', 'Run, check her feet just short, bend from the neck.')
  const lap = d.word(85, 'lapping', 'The tongue actually breaks the white surface. The tail stops.')
  const then = d.word(85, 'Then she gave', 'Hold the last swallow and lift her face towards George.')
  const look = d.word(85, 'such a look', 'Nothing but a look. George’s smile slowly shuts.')
  const notAngry = d.word(85, 'not an angry look', 'Ears down rather than teeth bared. Lift the left cheek into the light.')
  const tear = d.word(85, 'red tear', 'One red bead below the lid. Let it grow as his eyes drop.')
  const creep = d.word(85, 'crept', 'A wide turn clear of the dish; back into the arch without turning away.')
  const kennel = d.cue(86, 'Nana comes to rest on the pad. A flush rises to George’s hairline.')
  const ashamed = d.word(86, 'ashamed', 'His shoulders buckle a fraction and he turns his face away.')
  const silence = d.word(86, 'horrid silence', 'Mary goes down on one knee and closes her hands round opposite sides.')
  const sniff = d.word(86, 'smelt the bowl', 'Bring the lip of the bowl under her nose. Breathe once and recoil.')
  const george = d.word(86, 'O George', 'Her eyes find him before her head quite comes round.')
  const recognise = d.word(86, 'your medicine!', 'Tell him what he has done, holding the last of it between them.')
  const nurseAtBowl = vec(-2.31, 0, 2.74)
  const nana = nurse(d,
    [start, -1.433, 1.23, 1.913], [stare, -1.433, 1.23, 1.913],
    [82.264, -1.684, 1.867, -.74], [entreat, -2.236, 2.302, -1.48],
    [gone, -5.019, 2.49, -1.6], [82.78, -5.042, 2.493, half],
    [83.763, -5.042, 2.493, half], [returnOf, -4.23, 2.401, half],
    [dog, -2.803, 2.327, 1.648], [wag, -2.803, 2.327, 1.648],
    [run, -2.718, 2.404, 1.077], [85.191, nurseAtBowl.x, nurseAtBowl.z, .943],
    [85.802, nurseAtBowl.x, nurseAtBowl.z, .943], [85.85, -1.867, 2.676, 1.52],
    [creep, -1.091, 3.493, .41], [85.936, -1.45, 4.136, 1.11],
    [85.969, -1.984, 4.228, half, .068], [kennel, -2.514, 4.23, half, .105])
  const face = nana.root.getObjectByName('head')!
  const tearDrop = nana.root.getObjectByName('tearL')!
  d.s.view(1.459, 3.704, -.236, 1.145, 1.073)
  d.guide(m)
  focus(d, 'Nana', true, p => point(p >= look ? tearDrop : face, 0, .19, 0))
  const count = (p: number) => peak(p, 79.144, one, two) + peak(p, one, two, three) +
    1.43 * peak(p, two, three, 79.39)
  const lapping = (p: number) => hold(p, 85.166, lap, then + .019, 85.382)
  d.block((p, t) => {
    const wagging = hold(p, little, wag, lap, then)
    const shock = hold(p, then, look, 85.754, 85.841)
    const guilt = ease(p, notAngry, tear)
    const nurseLow = ease(p, 85.868, kennel)
    nana.move(p, {
      tail: .117 * (1 - guilt) + .874 * wagging, lap: lapping(p),
      pitch: .143 * lapping(p) - .223 * shock - .146 * peak(p, dog, pat, little) + .123 * nurseLow,
      turn: 1.01 * shock + .094 * peak(p, 85, run, lap), bite: .23 * peak(p, dog, pat, little),
      tear: ease(p, 85.551, tear) * (1 - .74 * ease(p, creep, 86.843)),
      crouch: .592 * nurseLow,
    })
    const accuser = peak(p, three, father, demand)
    const slipAway = hold(p, swallow, slip, 81.84, 82.36)
    const sham = hold(p, gone, splendid, dog, lap)
    const plead = hold(p, stare, entreat, gone, splendid)
    const bow = hold(p, 83.248, reproach, 83.749, 83.834)
    const stoop = hold(p, dog, pat, pat + .115, little)
    g.route(p, [start, .36, .1, -.62], [back, .36, .1, -.62],
      [father, .54, .001, -.798], [hush, .46, .17, -.6], [stare, .46, .17, -.6],
      [entreat, .38, .023, -.938], [gone, .368, .859, -.92], [splendid, .232, 1.417, -.608],
      [promise, -.219, 1.976, -.54], [milk, -1.163, 3.223, -1.28],
      [colour, -1.163, 3.223, -1.28], [reproach, -1.112, 3.279, -1.445],
      [83.756, -1.112, 3.279, -1.445], [returnOf, -1.35, 2.358, -1.705],
      [dog, -1.871, 1.99, -1.031], [pat + .101, -1.871, 1.99, -1.031],
      [little, -1.188, 1.986, -.967], [then, -1.188, 1.986, -.967],
      [look, -1.121, 2.059, -.93], [tear, -1.121, 2.059, -.93],
      [creep, -.459, 1.838, -.938], [ashamed, -.459, 1.838, -.938],
      [silence, -.271, 1.846, .075], [recognise, -.271, 1.846, -.631])
    g.pose('kneel', bow)
    g.pose('crouch', .54 * stoop)
    g.mood.bend = -.083 * peak(p, start, two, swallow) + .13 * slipAway + .15 * plead + .607 * bow +
      .132 * stoop + .278 * peak(p, creep, ashamed, silence) + .81 * peak(p, fun, 83.735, 83.808)
    g.mood.lean = -.079 * slipAway + .194 * peak(p, swallow, slip, back) + .113 * bow
    g.mood.twist = -.214 * slipAway + .119 * peak(p, spill, fun, doubt)
    g.mood.smile = .34 * peak(p, start, three, slip) + .62 * sham + .249 * peak(p, dog, wag, look) - .37 * guilt
    g.mood.flush = .41 * slipAway + .58 * guilt
    g.mood.grief = .27 * peak(p, demand, missed, entreat) + .65 * peak(p, tear, ashamed, recognise + .08)
    g.mood.brow = -.49 * accuser - .695 * peak(p, demand, hush, missed) + .61 * plead +
      .41 * peak(p, colour, fun, returnOf) + .493 * shock
    g.mood.lids = .64 * peak(p, back, 79.987, 80.386) + .556 * peak(p, tear, 85.787, creep)
    g.mood.shake = .051 * peak(p, hush, missed, stare) * sin(13 * t)
    g.mood.nod = .247 * peak(p, look, tear, 85.801)
    gaze(d, p, g, w, [three, m], [slip, w], [rage, m], [father, w], [hush, m],
      [missed, j], [entreat, w], [gone, nana.jaw], [splendid, m], [promise, basin],
      [colour, w], [reproach, vec(-4.9, .82, 2.41)], [spill, basin], [fun, w], [doubt, m],
      [returnOf, face], [little, basin], [then, face], [tear, tearDrop], [creep, vec(-.5, .07, 2.121)],
      [ashamed, vec(.273, .613, 2.278)], [george, mary])
    const dose = hold(p, three, swallow, 79.542, 79.661)
    m.route(p, [start, -.27, 1.03, 2.535], [slip, -.27, 1.03, 2.535],
      [rage, -.069, .867, 2.634], [hush, -.069, .867, 2.634], [missed, -.32, 1.19, 2.38],
      [entreat, -.32, 1.19, 2.38], [gone, -.492, 1.52, 1.941],
      [milk, -.627, 2.376, -.368], [spill, -.627, 2.376, -.368],
      [returnOf, -.263, 2.752, -1.473], [kennel, -.263, 2.752, -.842],
      [recognise, -.367, 3.211, -1.658])
    m.mood.brow = .584 * peak(p, one, swallow, slip) - .946 * accuser + .479 * guilt
    m.mood.nod = -.19 * dose + .155 * peak(p, slip, stare, entreat)
    m.mood.lids = .928 * peak(p, 79.422, 79.543, 79.618) + .52 * peak(p, rage, 80.247, father)
    m.mood.jaw = .838 * dose + .99 * peak(p, rage, 80.262, father)
    m.mood.round = .569 * dose + .72 * accuser
    m.mood.grief = .321 * accuser + .328 * peak(p, colour, spill, dog) + .614 * guilt
    m.mood.bend = -.172 * dose + .23 * peak(p, rage, 80.217, demand) + .164 * peak(p, reproach, spill, fun)
    m.mood.tears = .62 * ease(p, tear, kennel)
    gaze(d, p, m, g, [promise, basin], [dog, face], [creep, mary])
    w.route(p, [start, -.618, .267, .926], [slip, -.618, .267, .926],
      [father, -.757, .059, 1.374], [stare, -.757, .059, 1.374],
      [gone, -.751, .86, 1.476], [milk, -1.507, 1.709, .119],
      [reproach, -1.531, 1.673, .045], [fun, -1.531, 1.673, .045],
      [returnOf, -.757, 1.503, -.754], [tear, -.757, 1.503, -.843],
      [creep, -1.203, 1.994, .03], [recognise, -1.781, 2.206, .136])
    w.mood.bend = .071 * count(p) + .16 * peak(p, milk, spill, doubt)
    w.mood.smile = .398 * (1 - ease(p, three, back)) - .391 * peak(p, demand, stare, entreat)
    w.mood.brow = .837 * accuser - .45 * peak(p, missed, stare, entreat) + .53 * guilt
    w.mood.grief = .226 * peak(p, stare, reproach, dog) + .68 * guilt
    w.mood.tears = .51 * guilt
    w.mood.nod = .162 * count(p)
    gaze(d, p, w, m, [slip, g], [reproach, basin], [fun, g], [dog, face], [look, tearDrop], [creep, face])
    j.route(p, [start, .916, 1.172, -2.357], [slip, .916, 1.172, -2.357],
      [father, 1.171, -.16, -1.323], [demand, .961, -.317, -.858], [stare, .83, .522, -2.256],
      [milk, .147, 2.497, -.935], [doubt, .147, 2.497, -.935],
      [returnOf, .233, 3.547, -1.82], [recognise, -.393, 3.794, -1.974])
    j.mood.bend = .329 * peak(p, back, father, demand) + .137 * peak(p, dog, lap, look)
    j.mood.brow = -.55 * peak(p, stare, reproach, doubt) + .57 * guilt
    j.mood.grief = .674 * guilt
    j.mood.tears = .58 * guilt
    gaze(d, p, j, m, [slip, g], [promise, basin], [fun, g], [wag, face], [creep, mary])
    mary.visible = p >= 83.826
    mary.route(p, [83.826, .061, 8.226, pi], [returnOf, .061, 5.792, pi],
      [dog, -.523, 4.646, -2.594], [wag, -.721, 3.917, -2.111],
      [85.78, -.721, 3.917, -2.111], [creep, -.538, 3.014, -1.734],
      [ashamed, -.644, 3.14, -1.57], [silence, -1.14, 3.177, -half])
    mary.pose('kneel', ease(p, 86.374, 86.534))
    mary.mood.bend = 1.193 * hold(p, 86.406, 86.537, 86.557, 86.647) + .186 * peak(p, silence, sniff, george)
    mary.mood.brow = .535 * peak(p, look, tear, ashamed) - .38 * peak(p, silence, sniff, george) + .716 * ease(p, sniff, george)
    mary.mood.lids = .841 * peak(p, 86.598, 86.676, george)
    mary.mood.grief = .488 * ease(p, george, recognise)
    mary.mood.nod = .314 * peak(p, silence, sniff, 86.718)
    gaze(d, p, mary, w, [dog, g], [lap, face], [ashamed, basin], [sniff, vec(-1.66, .835, 3.184)], [george, g])
  })
  d.contact((p, t) => {
    const lift = hold(p, three, swallow, 79.546, 79.731)
    const tip = ease(p, swallow, 79.537)
    const mouth = m.part('head').getWorldQuaternion(new Quaternion()).multiply(rotation(-half - .371 * tip, .143))
    spoon.quaternion.copy(rotation(-half, m.yaw, .396 * peak(p, rage, 80.273, demand))).slerp(mouth, lift)
    const lip = m.at('lips', 0, -.003, .003).sub(vec(0, .132, 0).applyQuaternion(mouth))
    const to = reach(p, [start, spoonRest(m)], [79.746, spoonRest(m)], [80.214, m.local(-.464, 1.374, .293)],
      [hush, m.local(-.28, 1.21, .319)], [stare, m.local(-.239, .848, .185)],
      [gone, m.local(-.268, 1.11, .243)], [spill, m.local(-.27, .939, .163)],
      [dog, m.local(-.21, 1.116, .254)], [recognise, m.local(-.237, .941, .152)])
    spoon.position.copy(m.hand('right', to.lerp(lip, lift), 1, .828, .61))
    spoon.userData.fill(1 - tip, t)
    m.hand('left', m.at('lips', 0, -.05, .037), peak(p, swallow, 79.623, slip), .172)
    m.hand('left', m.local(.283, 1.494, .472), hold(p, slip, rage, 80.225, hush), .79, .021)
    const mark = count(p)
    w.hand('left', w.local(.114, 1.139, .343), hold(p, start, one, three, swallow), .14, .023, up())
    w.hand('right', w.local(-.088, 1.623 - .274 * mark, .339), hold(p, start, 79.128, three, swallow), .81, .03)
    w.hand('right', w.at('lips', -.021, -.031, .035), hold(p, back, father, demand, hush), .24, .103)
    j.hand('left', g.at('elbowL', .048, .006, 0), peak(p, rage, father, demand), .332)
    const empty = ramp(p, spill, 83.606)
    const amount = 1 - ease(empty, 0, .84)
    const tipped = hold(p, 83.414, spill, 83.592, 83.667)
    // Inclinations at which the horizontal free surface reaches the lowest
    // point on the rolled lip. Fitted to the pressed glass's actual bore.
    const angle = (1.501 - .312 * Math.pow(amount, .71)) * tipped
    const attitude = reach(p, [start, glassRest(g)], [three, glassRest(g)],
      [swallow, g.at('lips', -.061, -.066, .128)], [79.614, g.at('lips', -.073, -.034, .137)],
      [slip, g.local(-.498, 1.242, -.015)], [back, g.local(-.11, 1.073, -.246)],
      [82.413, g.local(-.11, 1.073, -.246)], [82.498, g.local(-.443, 1.137, -.02)],
      [gone, glassRest(g)], [splendid, g.local(-.129, 1.283, .314)], [promise, glassRest(g)],
      [milk, g.local(-.194, 1.417, .281)], [colour, g.local(-.194, 1.417, .281)],
      [83.212, glassRest(g)], [83.384, g.local(-.163, .648, .427)],
      [reproach, vec(-1.537, .323, 3.124)], [spill, vec(-1.563, .29, 3.144)],
      [83.599, vec(-1.582, .286, 3.149)], [83.683, vec(-1.432, .208, 3.074)], [83.735, crock])
    const held = 1 - ease(p, 83.735, 83.791)
    const swing = peak(p, swallow, slip, back) - peak(p, 82.413, 82.498, gone)
    glass.rotation.set(-angle - .168 * peak(p, three, swallow, slip),
      mix(-.34, 1.267, ease(p, gone, reproach)), .144 * swing, 'YXZ')
    const behind = hold(p, 79.624, back, 82.413, gone)
    const grasp = tumbler(g, glass, attitude, held, 0, g.yaw - 2.14 * behind)
    glass.position.copy(p < 83.735 ? grasp : crock)
    meniscus(glass, t, amount, .247 * swing + .084 * peak(p, promise, milk, colour))
    const received = ease(empty, .16, 1) - .343 * ease(p, lap, then)
    const rim = point(glass.getObjectByName('rim')!)
    const pool = basin.clone().add(vec(0, bowl.height(received), 0))
    fall(empty, rim, pool, t)
    g.hand('left', g.local(.289, 1.436, .42), peak(p, demand, hush, 81.751), .142, .108, down())
    g.hand('left', g.at('lips', .122, .046, .093), peak(p, 81.78, missed, stare), .337)
    g.hand('left', g.local(.186, 1.218, .478), peak(p, stare, entreat, gone), .09, .022, up())
    g.hand('left', g.local(.213, 1.123, .479), peak(p, splendid, promise, milk), .85, .017)
    const patting = peak(p, 84.217, pat, 84.385) + peak(p, 84.385, 84.432, 84.517)
    const cap = point(nana.root.getObjectByName('bonnet')!, .019, .143, -.041)
    cap.y += .103 * (1 - patting)
    g.hand('right', cap, hold(p, dog, 84.213, 84.525, little), .12, .056, down())
    g.hand('left', g.local(.194, .953, .412), peak(p, pat, little, wag), .74, .021)
    g.hand('right', g.at('chest', -.09, .112, .146), peak(p, then, tear, creep), .31)
    smell(r, p, t)
    bowl.fill(received, t, empty, lapping(p), peak(p, silence, sniff, recognise))
  })
}
