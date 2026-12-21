import { Color, CylinderGeometry, InstancedMesh, MeshStandardMaterial, Object3D, Quaternion } from 'three'
import { ease, hold, mix, peak, ramp, vec } from '../direction'
import { pinch, pocket } from './articles'
import { between, cheek, eyes, glance, glide, half, mark, onRug, palmUp, seat, type Room } from './room'

const { PI, sin, cos } = Math

// One little lock gathered from under the back of the hair. The root
// follows the head, the free ends follow the much smaller pair of hands.
function lock({ d, tink, wendy }: Room, tug: number, cry: number) {
  const hairs = 17, n = 22
  const lock = new InstancedMesh(new CylinderGeometry(1, 1, 1, 6),
    new MeshStandardMaterial({ color: 0xffffff, roughness: .57 }), hairs * n)
  lock.name = 'The pulled curl'
  lock.castShadow = lock.receiveShadow = true
  lock.frustumCulled = false
  const bead = new Object3D()
  for (let i = 0; i < hairs; i++) {
    const tint = new Color(i % 5 ? 0x562e1f : 0xb57748)
    for (let j = 0; j < n; j++) lock.setColorAt(i * n + j, tint)
  }
  d.s.live.add(lock)
  d.contact(p => {
    const gather = hold(p, 99.72, 100.227, cry, 100.84)
    lock.visible = gather > 0
    if (!gather) return
    const pull = hold(p, 100.253, tug, cry - .043, cry + .054)
    const root = wendy.at('head', -.078, .026, -.076)
    const end = wendy.at('head', -.102, -.088, -.124)
    end.add(vec(-.09 * pull, .095 * pull, -.039 * pull))
    end.y += .018 * peak(p, cry, cry + .1, 100.84)
    // A hovering fairy can take up the last centimetre with her body.
    const centre = tink.at('chest', 0, .10, .37)
    tink.pivot.position.addScaledVector(end.clone().sub(centre), gather)
    for (const side of ['left', 'right'] as const) {
      const target = end.clone().add(vec(0, side === 'left' ? .005 : -.005, 0))
      tink.hand(side, target, gather, .83)
    }
    const tip = tink.grip('right').lerp(tink.grip('left'), .5)
    const stretch = ease(p, 99.72, 100.229)
    const tail = root.clone().lerp(tip, stretch * gather)
    for (let j = 0; j < hairs; j++) {
      const phase = j * 2.4
      let last = root.clone()
      for (let i = 1; i <= n; i++) {
        const u = i / n, wiggle = .007 * sin(PI * u) * (1 - .73 * pull)
        const here = root.clone().lerp(tail, u)
        here.x += gather * (wiggle * sin(11 * u + .37 * j) + .003 * cos(phase))
        here.y -= gather * (.041 * sin(PI * u) * (1 - .86 * pull) + wiggle * cos(17 * u + j))
        here.z += gather * (.002 * sin(phase) + wiggle * sin(24 * u + .16 * j))
        bead.position.copy(last).lerp(here, .5)
        const diff = here.clone().sub(last), r = (.00065 - .00039 * u) * gather
        bead.scale.set(r, diff.length() * 1.12, r)
        bead.quaternion.setFromUnitVectors(palmUp(), diff.normalize())
        bead.updateMatrix()
        lock.setMatrixAt(j * n + i - 1, bead.matrix)
        last = here
      }
    }
    lock.instanceMatrix.needsUpdate = true
  })
}

export function pinchScene(r: Room) {
  const { d, wendy, peter, thimble, tink } = r
  d.s.view(-.736, 2.857, 1.417, .54, 1.07)
  d.guide(peter)
  mark(d, 'Wendy', () => eyes(wendy))
  d.cue(d.start, 'Peter looks for a second time at the small gift concealed in the leaves.')
  const returnIt = d.word(94, 'want it back', 'The reluctant thumb works the thimble out; the eyes stay on the giver.')
  const bitter = d.word(94, 'bitterly', 'He turns it over once before parting with it.')
  const offer = d.word(94, 'offered', 'Present the thimble on the flat of the hand, withholding the last inch.')
  const silver = d.word(95, 'Oh dear', 'Wendy stays his wrist and gently pushes the present back.')
  const keep = d.word(95, 'mean a thimble', 'The fingers fold over it and it goes back into the leaf.')
  const what = d.word(96, 'What', 'His head tips to one side. She takes the question quite literally.')
  const first = d.word(97, 'kissed', 'A quick, matter-of-fact peck on the offered cheek; his eyes widen.')
  const funny = d.word(98, 'Funny', 'He feels the spot and considers the experiment very gravely.')
  const tryIt = d.word(98, 'shall I', 'Gesture the other way; Tink streaks back from the bathroom.')
  const erect = d.word(99, 'erect', 'Wendy draws herself up to her full height; no inclining this time.')
  const answer = d.word(100, 'thimbled', 'Return the little cheek peck; Tink gathers a curl from behind.')
  const pull = d.word(100, 'immediately', 'A sharp tug; the curl straightens. Wendy’s head follows it.')
  const cry = d.word(100, 'screeched', 'Tink lets go. Wendy snatches at the sore spot and Peter jumps back.')
  const hair = d.word(101, 'hair', 'Wendy combs out the tight lock, checking the tips of her fingers.')
  const name = d.word(102, 'Tink', 'Look for the flash of light above the bed. He steps between the two.')
  const dart = d.word(103, 'darting', 'Cross his line of sight twice, the second time almost under his chin.')
  const every = d.word(104, 'every time', 'Translate the threat with a hand to his own head. Wendy ducks.')
  const why = d.word(105, 'why', 'Wendy asks the boy, not the messenger.')
  const repeat = d.word(106, 'Tink', 'The same question is passed on, palm up.')
  d.block((p, t) => {
    const touch = hold(p, 97.296, first, first + .095, funny + .053)
    const back = hold(p, erect, answer, answer + .083, pull)
    const snatch = peak(p, answer + .16, pull, cry + .095)
    const recoil = peak(p, pull, cry, 101.09)
    const shame = hold(p, bitter, offer, silver, keep)
    peter.route(p, [94, 1.662, .636, -1.32], [offer, 1.661, .636, -1.395],
      [keep, 1.587, .635, -1.36], [what, 1.565, .628, -.973],
      [first, 1.557, .633, -.07], [first + .109, 1.557, .633, -.07],
      [funny, 1.622, .628, -1.36], [tryIt, 1.577, .666, -1.236],
      [erect, 1.499, .686, -1.37], [answer, 1.423, .764, -1.59],
      [answer + .104, 1.423, .764, -1.59], [cry, 1.619, .849, -1.671],
      [hair, 1.643, .66, -1.777], [name, 1.366, .448, -2.67],
      [dart, 1.258, .145, 2.371], [every, .822, .023, -1.87],
      [why, .663, .034, -1.928], [repeat, .559, -.049, .344])
    wendy.route(p, [94, 1.148, .707, 1.64], [offer, 1.162, .704, 1.42],
      [keep, 1.21, .741, 1.693], [what, 1.21, .743, 1.625],
      [first, 1.262, .741, 1.637], [first + .109, 1.262, .741, 1.637],
      [funny, 1.165, .722, 1.59], [erect, 1.141, .645, .17], [pull, 1.141, .645, .17],
      [cry, 1.011, .56, .38], [hair, 1.016, .638, 1.48],
      [name, .94, .482, 1.795], [dart, .651, .327, 1.757],
      [every, .227, -.086, 1.185], [repeat, -.025, -.254, 1.08])
    peter.mood.bend = .16 * shame + .148 * back - .18 * recoil
    peter.mood.tilt = -.19 * peak(p, keep, what, first) + .16 * touch - .19 * peak(p, why, repeat, 107)
    peter.mood.grief = .28 * shame
    peter.mood.brow = .76 * peak(p, first - .054, first + .137, funny + .174) - .48 * peak(p, hair, name, dart)
    peter.mood.smile = .037 + .215 * back - .29 * recoil
    wendy.mood.tilt = -.15 * peak(p, bitter, silver, keep) + .23 * snatch - .17 * recoil
    wendy.mood.bend = .19 * touch - .093 * back + .226 * peak(p, dart, every, why)
    wendy.mood.lean = .21 * snatch - .18 * recoil
    wendy.mood.nod = -.099 * back + .236 * peak(p, cry, hair, name)
    wendy.mood.smile = .13 + .21 * peak(p, keep, first, tryIt) - .211 * snatch
    wendy.mood.jaw = .68 * recoil
    wendy.mood.lids = .47 * touch + .89 * recoil
    wendy.mood.brow = .53 * shame + .65 * peak(p, every, why, 107)
    wendy.mood.grief = .57 * peak(p, pull, cry + .184, name)
    const under = .79 + .025 * sin(t * 1.84)
    glide(d, tink, p,
      [tryIt - .074, -5.97, under, 2.02, 2.92, .30, -.14],
      [tryIt + .08, -5.14, 1.18, 2.42, half, .88, -.52],
      [98.779, -3.747, 1.45, 2.46, 1.501, 1.11, .281],
      [99.171, -.361, 2.01, .211, 1.906, .81, .47],
      [99.826, 1.024, 1.073, .48, .14, .133, -.047],
      [cry, .955, 1.104, .421, .21, .265, -.083],
      [100.904, .176, 1.971, -.276, -2.75, .695, -.62],
      [hair, 1.927, 1.677, -.463, 1.626, .685, .292],
      [name, 2.728, 1.381, 1.917, -.39, .514, .404],
      [103, .664, 2.128, .68, -1.977, .88, -.26],
      [dart, 1.965, 1.516, -.337, 1.431, .71, .48],
      [103.611, 1.108, .81, -.058, -1.132, .27, -.24],
      [104, -.297, 1.883, -.41, -1.832, .57, -.21],
      [every, .262, 1.51, -.448, .581, .23, .204],
      [why, -.18, 1.214, .58, 2.11, .31, -.217],
      [repeat, .768, 1.26, .624, -2.956, .42, -.17])
    tink.fly(.91 - .24 * snatch, .57)
    tink.mood.brow = -.62
    tink.mood.shake = .22 * sin(t * 14.1) * peak(p, name, dart, every)
    tink.mood.glow = .72 + .857 * peak(p, pull, dart, repeat)
    tink.watch(wendy, 1 - ease(p, why, repeat))
    tink.watch(peter, ease(p, why, repeat))
    glance(peter, wendy, [vec(1.584, 1.17, 2.12), touch], [tink, hold(p, hair, name, dart, every) + ease(p, why, repeat)])
    glance(wendy, peter, [vec(1.121, 1.17, 2.217), back], [tink, peak(p, hair, dart, every)])
  })
  d.contact(p => {
    const offerIt = hold(p, returnIt, offer, silver, keep)
    const weight = 1 - ease(p, keep, what)
    const home = pocket(peter)
    const returnTo = between(p, [returnIt, home], [bitter, peter.at('chest', -.137, .084, .293)],
      [offer, vec(1.37, .845, .759)], [silver, vec(1.365, .88, .759)],
      [keep, home])
    const grip = peter.hand('right', returnTo, weight, .77 - .571 * offerIt, .69 - .55 * offerIt, palmUp())
    thimble.position.copy(home).lerp(grip, hold(p, returnIt - .051, returnIt, keep - .046, keep))
    thimble.quaternion.copy(peter.part('waist').getWorldQuaternion(new Quaternion()))
      .slerp(new Quaternion(), offerIt)
    thimble.rotateZ(.52 * peak(p, returnIt, bitter, offer))
    pinch(peter, 'right', thimble.position, .01, weight * (1 - .77 * offerIt))
    wendy.hand('left', peter.at('handR', 0, .02, 0), hold(p, offer, silver, 95.43, keep), .29, .13, vec(0, -1, 0))
    cheek(wendy, peter, -1, hold(p, 97.437, first, first + .092, first + .27))
    cheek(peter, wendy, 1, hold(p, 99.907, answer, answer + .084, pull))
    peter.hand('right', peter.at('lips', -.063, .045, .002), peak(p, first + .1, funny + .19, tryIt), .18)
    peter.hand('right', wendy.at('armL', 0, -.05, .025), peak(p, pull, cry + .19, hair), .15)
    wendy.hand('right', wendy.at('head', -.102, .029, -.128), hold(p, cry, 100.97, 101.52, 101.98), .36, .157)
    wendy.hand('right', wendy.at('chest', -.118, .157, .343), peak(p, hair, 102.173, name), .131, .09, palmUp())
    peter.hand('left', peter.at('head', .132, .129, -.024), peak(p, dart, every, why), .39)
    peter.hand('left', peter.at('chest', .111, .173, .358), peak(p, why, repeat, 107), .2, .07, palmUp())
  })
  lock(r, pull, cry)
}

export function slipper({ d, wendy, peter, tink }: Room) {
  d.s.view(-.76, 2.617, .24, -.159, .942)
  d.follow(wendy, peter)
  d.cue(d.start, 'Tink leans forward on a tiny gust, the children still waiting for an explanation.')
  const foolish = d.word(107, 'silly ass', 'An answering toss of the head; Peter cannot make it out.')
  const understands = d.word(107, 'understood', 'Wendy does not ask again. Sink to the rug by degrees.')
  const hurt = d.word(107, 'disappointed', 'She glances at the button, then at the place where he listened.')
  const listen = d.word(107, 'listen to stories', 'A cupped ear and one finger towards the opening tell her the truth.')
  const none = d.word(108, 'any stories', 'Two quite empty palms. He turns them over to make certain.')
  const awful = d.word(109, 'awful', 'Wendy’s hand goes to her mouth in real consternation.')
  const eaves = d.word(110, 'eaves', 'One hand makes an eave; dart the other under it and fold the wings.')
  const mother = d.word(110, 'mother', 'Peter lowers his voice, leaning in to hear Mrs Darling all over again.')
  const which = d.word(111, 'Which', 'Her head tips sharply up at the chance of a familiar tale.')
  const search = d.word(112, 'couldn’t find', 'He looks right and left and back at the little shoe in his hands.')
  const shoe = d.word(112, 'slipper', 'Trace the curve from heel to toe over his open palm.')
  const end = d.word(113, 'Cinderella', 'Wendy takes possession of the ending; he straightens in astonishment.')
  const ever = d.word(113, 'happily', 'Press both palms together. His first movement is to get his feet underneath him.')
  const glad = d.word(114, 'glad', 'A delighted little bounce off the heels of the hands.')
  const rose = d.word(114, 'rose', 'He leaves the rug, eager to carry the news.')
  const hurry = d.word(114, 'hurried', 'Three quick paces towards the open bay. She scrambles up after him.')
  const stop = d.word(115, 'going', 'She cannot quite reach his departing shoulder.')
  const boys = d.word(116, 'other boys', 'Point out through the casements without turning the feet.')
  const plea = d.word(117, 'Don’t go', 'Both her hands reach after him, then one goes to her heart.')
  const bait = d.word(117, 'lots of stories', 'He stops on one toe. One ear comes back, then the eyes.')
  const tempted = d.word(118, 'first tempted', 'The turn is nearly complete. Wendy lowers her hands and waits.')
  d.block((p, t) => {
    const down = ease(p, understands, hurt), rise = ease(p, ever, rose + .194)
    const follow = ease(p, rose, hurry)
    const sitP = down - rise, sitW = down - follow
    const springs = peak(p, ever, glad, rose + .242)
    peter.route(p,
      [107, .559, -.049, .344], [understands, .55, -.159, -1.826],
      [hurt, .544, -.241, -.97, seat(peter, 0)], [ever, .544, -.241, -.97, seat(peter, 0)],
      [rose + .194, .563, -.261, -2.791], [hurry, .278, -1.42, -3.06],
      [stop, .139, -2.983, PI], [boys, .137, -3.269, -2.381],
      [bait, .082, -3.426, -2.48], [tempted, .112, -3.327, -.231])
    wendy.route(p,
      [107, -.025, -.254, 1.08], [understands, -.147, -.391, .968],
      [hurt, -.175, -.36, .813, seat(wendy, 0)], [rose, -.175, -.36, .813, seat(wendy, 0)],
      [hurry, -.193, -.378, 2.38], [stop, -.277, -.876, 2.96], [bait, -.298, -1.049, 2.972])
    peter.pose('sit', sitP)
    wendy.pose('sit', sitW)
    peter.pose('crouch', .371 * springs)
    peter.mood.bend = .192 * peak(p, eaves, mother, which) + .177 * peak(p, which, shoe, end) + .339 * springs
    peter.mood.tilt = .21 * peak(p, foolish, understands, hurt) - .148 * peak(p, none, awful, eaves)
    peter.mood.smile = .116 + .529 * hold(p, shoe, end, stop, boys)
    peter.mood.shake = .24 * sin(PI * 2 * ramp(p, search - .089, shoe)) * peak(p, which, search, shoe)
    peter.mood.brow = .413 * peak(p, shoe, end, glad) + .316 * ease(p, plea, tempted)
    wendy.mood.grief = .264 * peak(p, understands, hurt, none) + .211 * peak(p, hurry, stop, plea)
    wendy.mood.brow = .37 * peak(p, none, awful, mother) + .36 * peak(p, mother, which, search)
    wendy.mood.nod = .185 * peak(p, understands, hurt, listen) - .11 * peak(p, shoe, end, ever)
    wendy.mood.bend = .21 * peak(p, shoe, end, glad) + .236 * peak(p, boys, plea, bait)
    wendy.mood.smile = .075 + .417 * peak(p, which, ever, hurry) + .281 * ease(p, plea, bait)
    wendy.pose('yearn', hold(p, hurry, stop, plea, bait), ramp(p, hurry, bait))
    const sash = vec(0, 1.713, -4.62)
    const shoeAt = vec(.231, .44, -.005)
    glance(wendy, peter, [sash, peak(p, hurt, listen, none)], [shoeAt, peak(p, which, shoe, end)])
    glance(peter, wendy, [tink, 1 - ease(p, foolish, understands)], [sash, peak(p, hurt, listen, none)],
      [shoeAt, peak(p, which, search, end)], [sash, hold(p, glad, hurry, plea, bait)])
    glide(d, tink, p,
      [foolish, .768, 1.26, .624, -2.956, .42, -.17],
      [hurt, 1.334, 1.86, -.492, -2.83, .66, .367],
      [none, .625, 1.194, -1.762, -1.167, .324, -.37],
      [eaves, -.863, 2.025, -2.044, .435, .17, .184],
      [shoe, -.897, 1.047, -.592, 1.191, .13, -.214],
      [ever, -.881, 1.263, -.996, 1.747, .27, -.147],
      [hurry, 1.038, 1.824, -2.267, 2.923, .942, .72],
      [stop, .881, 1.597, -3.905, 2.614, .46, .202],
      [tempted, .795, 1.599, -3.437, -.678, .12, .127])
    tink.fly(.9, .391)
    tink.watch(peter)
    tink.mood.nod = -.22 * peak(p, 107, foolish, understands)
    tink.mood.shake = .22 * sin(t * 13.4) * peak(p, 107, foolish, understands)
  })
  d.contact(p => {
    onRug(peter, hold(p, understands, hurt, ever, rose))
    onRug(wendy, hold(p, understands, hurt, rose, hurry))
    wendy.hand('left', wendy.at('chest', 0, .118, .13), peak(p, understands, hurt, listen), .263)
    wendy.hand('right', wendy.at('lips', -.014, .013, .033), peak(p, none, awful, eaves), .17)
    wendy.hand('right', wendy.at('chest', .017, .13, .137), peak(p, plea, bait, tempted), .26)
    peter.hand('right', peter.at('head', -.106, .084, .01), peak(p, hurt, listen, none), .16)
    const empty = peak(p, listen, none, awful), roof = peak(p, awful, eaves, mother)
    const wing = ramp(p, eaves - .216, eaves + .19)
    const fit = hold(p, which, search, shoe, end)
    const read = ramp(p, search, shoe)
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left'
      const height = k > 0 ? .246 : .142
      const mime = peter.at('chest', k * .172, -.057, .304)
      const bird = peter.at('chest', k > 0 ? .033 : mix(-.3, .109, wing), height, .284)
      const give = vec(.262, .429, -.043)
      if (k < 0) give.add(vec(.069 - .141 * read, .052 + .044 * sin(PI * read), .016 + .105 * read))
      const line = k > 0 ? vec(0, 1 - 2 * roof, .112) : vec(.17, 1 - fit, .12 + fit)
      peter.hand(side, mime.lerp(bird, roof).lerp(give, fit), Math.max(empty, roof, fit),
        .11 + (k < 0 ? .49 * fit : 0), .082, line)
      wendy.hand(side, wendy.at('chest', k * .033, .131, .259), peak(p, end, ever, rose), .17)
    }
    peter.hand('left', vec(.031, 1.469, -3.682), peak(p, stop, boys, bait), .762, .042)
    peter.part('footR').rotateX(.28 * peak(p, plea, bait, tempted))
  })
}
