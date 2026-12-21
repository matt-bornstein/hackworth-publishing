import { ease, hold, mix, peak, turn, vec } from '../direction'
import { breast, castOff, folds, foot, heels, knee, stool, teller } from './bed'
import { glance, mark, row, seat, up, type Boy, type Company, type Mark } from './company'

// Leave a break in the near arc for Wendy to run through and for the
// return from the nursery memory. Keep the passage to Peter's shaft free.
export const circle: Record<Boy | 'wendy', Mark> = {
  curly: [-1.35, .25, 1.66], twin1: [-.87, -.43, 1.4], twin2: [-.37, -1.01, 1.17],
  john: [.25, -.59, 1.12], tootles: [.93, -1.01, .6], nibs: [1.69, -.97, -.1],
  slightly: [2.35, -.56, -.94], michael: [.193, .517, 1.93], wendy: [.955, .32, 1.95],
}

/** Involve the knees, both palms and the hem of the common quilt. The
 * rail is 48 cm up; don't walk the children *through* the end of it. */
function outOfBed(c: Company, p: number, i: number) {
  const name = row[i], actor = c[name]
  const up = castOff(p, i), x = -2.28 + .55 * i
  const launch = 60.122 + .014 * i, land = launch + .096
  const jump = ease(p, launch, land)
  const heading = .067 - .025 * i
  const side = [0, .015, .073, .126, .159, .214, .263][i]
  const floor = x + side
  if (p < land) {
    const tuck = ease(up, .13, 1)
    const y = mix(seat(actor, .48), .48, tuck) - .48 * ease(jump, .52, 1)
      + (.188 + .01 * i) * Math.sin(Math.PI * jump)
    actor.place(mix(x, floor, jump), -3.03 + .856 * tuck + .96 * jump, turn(heading, 0, tuck), y)
    actor.pose('sit', 1 - tuck)
    actor.pose('jump', .67 * Math.sin(Math.PI * jump))
    actor.mood.bend += .4 * Math.sin(Math.PI * tuck)
    actor.mood.swing += Math.sin(Math.PI * jump) * .91
  } else {
    actor.route(p, [land, floor, -1.214, 0], [land + .043, floor, -1.214, .56],
      [60.693 + .027 * i, ...circle[name]])
  }
  const jar = peak(p, land - .008, land + .014, land + .065)
  actor.pose('brace', .59 * jar)
  actor.mood.nod += .14 * jar
}

export function groan(c: Company) {
  const { d, set, wendy: w, peter, michael: m, john, tootles: t, nibs, curly, twin1, twin2, slightly } = c
  d.s.view(.06, 3.38, .286, -.64, .933)
  mark(d, 'Wendy Darling', false, () => w.at('head', 0, .272, 0))
  mark(d, 'Peter Pan', true, () => peter.at('head', 0, .26, 0))
  const pleased = d.cue(d.start, 'The veil comes down in Wendy’s hands. The last flight is over.')
  const herself = d.word(53, 'narrator herself', 'She accepts the twins’ approval with a little seated bow.')
  const skip = d.word(53, 'Off we skip', 'Michael’s fingers run away up his own sleeve.')
  const selfish = d.word(53, 'selfish time', 'Nibs and Tootles try a secret handshake over the seam.')
  const need = d.word(53, 'special attention', 'Slightly holds up a knee as if applying for repairs.')
  const reward = d.word(53, 'rewarded', 'Wendy promises to attend to it with her hands.')
  const smack = d.word(53, 'smacked', 'Curly ducks a wholly imaginary reprisal.')
  const faith = d.cue(54, 'John looks at Michael; the little boy has no doubts at all.')
  const callous = d.word(54, 'callous', 'They are already looking about for another game.')
  const exception = d.cue(55, 'Silence from the other stool. Peter is watching his empty place.')
  const finish = d.word(55, 'Wendy finished', 'The last smile leaves his mouth; his head sinks.')
  const sound = d.word(55, 'hollow groan', 'His whole middle folds. An intake of breath down the bed.')
  const question = d.cue(56, 'Wendy whips round and gets her feet under her.')
  const rush = d.word(56, 'running', 'Run round Michael to the other stool. His feet draw in.')
  const ill = d.word(56, 'ill', 'Drop beside Peter. Search his face.')
  const feel = d.word(56, 'felt him', 'The first light pressure below his ribs.')
  const low = d.word(56, 'lower down', 'Move the palm down, feeling through the coat of leaves.')
  const where = d.word(56, 'Where', 'She waits, keeping her hand perfectly still.')
  const pain = d.cue(57, 'He takes her by the wrist and gently moves the hand away.')
  const darkly = d.word(57, 'darkly', 'The wrist released. He cannot look at her.')
  const kind = d.cue(58, 'She opens both empty hands.')
  const wrong = d.cue(59, 'Peter meets her eyes at last.')
  const mothers = d.word(59, 'mothers', 'At that word the quilting slides and the first pair of heels comes in.')
  const gather = d.cue(60, 'All seven come up off the bed. Wendy makes a little space.')
  const affright = d.word(60, 'affright', 'A cascade of landings over the foot rail.')
  const agitation = d.word(60, 'agitation', 'Stand back from the hands that will not be quiet.')
  const candour = d.word(60, 'fine candour', 'The hands go quite still. He gives them his whole face.')
  const concealed = d.word(60, 'concealed', 'Peter looks up towards a window only he can see.')

  d.block(p => {
    const content = 1 - ease(p, exception, sound)
    const ache = hold(p, finish, sound + .022, question, ill)
    const rise = d.u(p, question, 56.133)
    const attend = hold(p, 56.365, feel, wrong, 59.928)
    const comeOut = ease(p, 56.521, 57.113)
    set.stool(0, 1 - ease(p, 56.295, 56.462))
    w.route(p, [pleased, ...teller, seat(w, .36)], [finish, ...teller, seat(w, .36)],
      [question, -.975, -.81, 1.32, seat(w, .36)], [56.133, -.91, -.719, .9],
      [rush, -.33, -.236, 1.13], [56.334, .68, .186, 1.36],
      [ill, 1.179, .253, 2.103], [kind, 1.179, .253, 2.103], [gather, ...circle.wendy])
    w.pose('sit', 1 - rise)
    w.pose('kneel', attend)
    w.mood.bend = .23 * peak(p, pleased, herself, skip) - .085 * peak(p, skip, selfish, need)
      + .154 * peak(p, need, reward, smack) + .23 * peak(p, sound, question, rush)
      - .213 * attend + .24 * peak(p, ill, low, where)
    w.mood.twist = -.32 * peak(p, herself, skip, selfish) - .29 * peak(p, selfish, need, reward)
      - .44 * peak(p, exception, sound, question)
    w.mood.tilt = -.138 * peak(p, need, reward, smack) + .19 * peak(p, ill, feel, where)
      - .16 * peak(p, darkly, kind, wrong)
    w.mood.brow = .21 * content + .71 * peak(p, finish, question, rush) + .29 * attend
      + .53 * peak(p, darkly, kind, wrong)
    w.mood.smile = .62 * content - .091 * attend
    w.mood.grief = .256 * attend + .43 * ease(p, wrong, mothers)
    w.mood.nod = .17 * peak(p, pleased, herself, skip) - .123 * peak(p, feel, where, pain)
    glance(d, p, w, twin1, [skip, m], [selfish, t], [need, slightly], [smack, curly],
      [callous, john], [sound, peter], [feel, vec(1.456, .57, .031)], [where, peter])

    peter.place(stool[0], stool[1], mix(stool[2], -1.156, d.u(p, question, feel)), seat(peter, .36))
    peter.pose('sit')
    peter.mood.bend = .116 + .45 * ache - .113 * peak(p, low, where, pain)
      - .142 * ease(p, agitation, candour)
    peter.mood.twist = -.271 * peak(p, skip, need, faith) + .316 * peak(p, where, pain, kind)
    peter.mood.nod = .319 * ache + .112 * peak(p, pain, darkly, wrong) - .175 * ease(p, candour, concealed)
    peter.mood.lids = .16 * content + .919 * ache + .27 * peak(p, low, where, pain)
    peter.mood.jaw = .91 * ache
    peter.mood.round = .656 * ache
    peter.mood.smile = -.26
    peter.mood.grief = .22 + .45 * ache + .314 * peak(p, pain, darkly, wrong)
    peter.mood.brow = -.48 * peak(p, feel, pain, kind) - .54 * peak(p, kind, wrong, affright)
    peter.mood.flush = .156 + .41 * peak(p, wrong, agitation, candour)
    peter.mood.tears = .114 + .19 * ease(p, finish, sound)
    glance(d, p, peter, vec(1.82, .59, -3.39), [selfish, t], [smack, w], [exception, vec(1.82, .59, -3.39)],
      [sound, vec(1.306, .099, 0)], [ill, w], [low, vec(1.37, .587, .035)],
      [darkly, vec(2.37, .8, 1.06)], [wrong, w], [candour, john], [concealed, vec(-1, 2.91, .72)])

    m.route(p, [pleased, ...foot, seat(m, 0)], [sound, ...foot, seat(m, 0)],
      [56.521, -.52, -1.13, .868, seat(m, 0)], [57.113, -.45, -.986, .72],
      [darkly, .1, -.12, .57], [kind, ...circle.michael])
    m.pose('sit', 1 - comeOut)
    m.mood.smile = .63 * content
    m.mood.brow = .54 * peak(p, sound, rush, ill) + .416 * ease(p, pain, wrong)
    m.mood.grief = .414 * ease(p, question, feel)
    m.mood.bend = .19 * peak(p, herself, skip, selfish) + .189 * Math.sin(Math.PI * comeOut)
    m.mood.tilt = .224 * peak(p, smack, faith, callous) - .16 * peak(p, rush, low, where)
    glance(d, p, m, w, [skip, vec(-.63, .33, -1)], [need, slightly], [faith, john], [sound, peter],
      [rush, w], [where, peter], [gather, john], [candour, peter])

    const secret = peak(p, skip, selfish, need)
    const handUp = peak(p, selfish, need, reward)
    curly.mood.bend = .32 * peak(p, reward, smack, faith)
    curly.mood.tilt = -.273 * peak(p, reward, smack, faith)
    curly.mood.lids = .78 * peak(p, reward, smack, faith)
    t.mood.twist = .45 * secret
    nibs.mood.twist = -.367 * secret
    slightly.mood.bend = .281 * handUp
    slightly.mood.nod = .214 * handUp
    twin1.mood.tilt = .136 * peak(p, pleased, herself, skip)
    twin2.mood.nod = .24 * peak(p, pleased, herself, skip)
    john.mood.brow = .317 * peak(p, smack, faith, callous)
    const playmates = [twin1, twin2, twin1, m, nibs, t, w]
    for (const [i, name] of row.entries()) {
      const a = c[name]
      outOfBed(c, p, i)
      const shock = peak(p, sound - .042, question + .023 * i, rush)
      a.mood.smile = (.58 + .177 * secret) * content
      a.mood.bend += -.169 * shock + (.129 + .011 * i) * peak(p, rush, feel, where)
      a.mood.brow += .49 * shock + .36 * ease(p, darkly, wrong)
      a.mood.jaw = .35 * shock
      a.mood.grief = (.49 - .038 * i) * ease(p, low, mothers)
      glance(d, p, a, w, [skip, playmates[i]], [need, slightly === a ? vec(1, .78, -2.81) : slightly],
        [reward, w], [callous, playmates[i]], [sound + .009 * i, peter], [rush, w], [where, peter],
        [affright, vec(a.x, .16, -1.21)], [agitation, peter])
    }
  })

  d.contact(p => {
    const rising = ease(p, 56.521, 57.113)
    if (rising < 1) heels(m, 0, .69, .57, rising)
    for (const [i, name] of row.entries()) {
      const actor = c[name], up = castOff(p, i)
      if (up < 1) heels(actor, .48, ...folds[i], ease(up, .13, 1))
      const help = peak(up, .026, .483, 1)
      for (const sign of [-1, 1]) actor.hand(sign > 0 ? 'left' : 'right',
        vec(actor.x + .19 * sign, .516, actor.z + .196), help, .11, .07, vec(0, -1, 0))
    }
    const veil = 1 - ease(p, pleased, herself)
    const shake = hold(p, skip, selfish, selfish + .039, need)
    const join = t.hand('left', vec(.184, .958, -2.895), shake, .62)
    nibs.hand('right', join.add(vec(.016, 0, -.017)), shake, .556)
    m.hand('right', m.at('elbowL').lerp(m.at('armL'), ease(p, skip, selfish)),
      hold(p, herself, skip, skip + .045, selfish), .631, .053)
    slightly.hand('left', knee(slightly, 1), peak(p, selfish, need, reward), .291)
    slightly.hand('right', knee(slightly, 1), peak(p, need, reward, smack), .64, .02)
    curly.hand('left', curly.at('head', 0, .21, .088), peak(p, reward, smack, faith), .096)
    w.hand('left', w.local(.061, .934, .262), peak(p, need, reward, smack), .438)
    w.hand('right', w.local(-.055, 1.073, .28), peak(p, need, reward, smack), .671)
    const touch = hold(p, ill, feel, where, darkly)
    const below = ease(p, feel, low)
    const resist = peak(p, where, pain + .176, darkly)
    const here = peter.at('waist', -.022, .093 - .099 * below, .154)
    w.hand('right', here.lerp(w.local(-.124, .958, .23), resist), touch, .144, .11)
    w.hand('left', peter.at('armR', 0, -.094, .032), hold(p, ill, feel, low, pain), .22)
    peter.hand('right', w.at('handR').add(vec(-.012, .016, .02)), hold(p, low, pain, pain + .214, darkly), .491)
    for (const sign of [-1, 1]) {
      const side = sign > 0 ? 'left' : 'right'
      w.hand(side, w.local(sign * .347, 1.311, .416), veil, .095)
      w.hand(side, w.local(sign * .34, .946, .35), peak(p, darkly, kind, mothers), .134, .097, up())
      peter.hand(side, peter.local(.158 * sign, .714, .249), hold(p, finish, sound, question, rush), .82)
      const tremor = peak(p, mothers, agitation, candour)
      const twitch = Math.sin(22 * (d.phase(p) - d.phase(agitation))) * tremor
      peter.hand(side, peter.local(.261 * sign, .952 + .041 * twitch * sign, .303),
        tremor, .39, .297)
    }
    peter.hand('left', breast(peter), peak(p, agitation, candour, 61), .122)
  })
}
