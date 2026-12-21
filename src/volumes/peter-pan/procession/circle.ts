import { type Direction, type Performer, ease, hold, mix, peak, turn, vec } from '../direction'
import { animal } from '../fauna'
import { creep } from './cane'
import { hatchet, kindling, knife, quiver } from './gear'
import { along, bearing, bend, boys, east, foot, six, trail, travelled, watch, type Steps } from './steps'

const { PI, sin, cos, abs } = Math

// Panther moves the supporting knee, then the opposite palm. One knee
// takes his weight while he looks along a print. No standing walk on a
// tipped-over figure: the hands, soles, pelvis and eye line all change.
function tracker(a: Performer, advance: number, looking: number, clear: number) {
  const step = travelled(a.x) * 2 * PI / .76
  a.part('hips').position.set(.042 * sin(step), .485 + .024 * advance * sin(2 * step), 0)
  bend(a, 'hips', 1, 1.43, .084 * cos(step), .034 * sin(step))
  bend(a, 'waist', 1, .14 + .13 * looking)
  bend(a, 'chest', 1, .04, -.11 * cos(step))
  bend(a, 'neck', 1, -.48 + .46 * looking)
  bend(a, 'head', 1, -.46 + .33 * looking, -.13 * looking)
  for (const side of [-1, 1] as const) {
    const air = Math.max(0, side * cos(step)) * advance
    const swing = side * .193 * sin(step) * advance
    const h = .071 * air + .122 * clear * air
    foot(a, side, [side * .172, .194 + h, -.392 - swing * .56], 1, 1.3, side * .06, [.19 * side, -1, .4])
    a.hand(side > 0 ? 'left' : 'right', a.local(side * .248, .047 + h, .525 + swing), 1, .045, .03, vec(0, -1, 0))
  }
}

export function circle(d: Direction) {
  const vanish = d.cue(d.start, 'Let the last leaf close behind the pirates. Panther finds their pressure marks with his fingertips.')
  const trace = d.word(15, 'not visible', 'Read the displaced grass at ground level; the heel has missed the stem by a hair.')
  const alert = d.word(15, 'eyes peeled', 'The two watchers divide the ridge and the lower wood between them.')
  const tools = d.word(15, 'tomahawks and knives', 'Swing the axe haft across a palm so the head cannot knock against a buckle.')
  const front = d.word(15, 'on all fours', 'Panther takes the load on his palms and swings his knees through in turn.')
  const snag = d.word(15, 'impede his progress', 'One hand checks at the tangle and then slips free over the splintered end.')
  const rear = d.word(15, 'Bringing up the rear', 'The last lookout cedes the exposed side to Lily.')
  const lily = d.word(15, 'Tiger Lily', 'Without stooping she takes in the whole bend, then the shadows behind her.')
  const axe = d.word(15, 'staves off', 'Reverse the little axe against the inside of her wrist: a definite refusal.')
  const sticks = d.word(15, 'fallen twigs', 'Bring the toe clean over the fork and lower it silently on the far side.')
  const breath = d.word(15, 'heavy breathing', 'She listens to her own breath; the lead pair move on.')
  const clear = d.word(15, 'chief danger', 'A final sweep behind; the sentry goes back to watching the trail ahead.')
  const shadows = d.cue(16, 'Their file slips away in the cane. A cub darts out from under the leaves.')
  const beasts = d.word(16, 'the beasts', 'The first two small runners break for cover on either side.')
  const lions = d.word(16, 'lions', 'The lions stride past with their shoulders exactly out of time.')
  const tigers = d.word(16, 'tigers', 'A second team threads the gap left between the cats.')
  const bears = d.word(16, 'bears', 'Both bears come heavily over the same track, their heads low.')
  const flee = d.word(16, 'flee from them', 'The whelp changes lanes without looking behind.')
  const pant = d.word(16, 'tongues are hanging out', 'The jaws hang heavily open in the warm air.')
  const last = d.cue(17, 'Leave the track bare behind the hindmost bear, then put an armoured nose into it.')
  const crocodile = d.word(17, 'gigantic crocodile', 'Her jaw works once but her eye stays on the distant march.')
  const search = d.word(17, 'looking presently', 'The ticking throat follows the bend; let the last heavy tail clear the path.')
  const circuit = d.word(18, 'boys appear again', 'Another circuit: six quick shadows fall in behind the last scales.')
  const pace = d.word(18, 'changes its pace', 'Tootles takes one short step; each succeeding interval closes a little later.')
  const ahead = d.word(19, 'in front', 'All six pairs of eyes on the next turn. No one looks over his shoulder.')
  const danger = d.word(19, 'from behind', 'A branch stirs at the back of the line; the Twins press forward together.')

  const file = (['panther', 'scout', 'leanWolf', 'sentinel', 'guard', 'lily'] as const)
    .map((name, i) => {
      const a = d.actor(name, -i, 0, east)
      return { a, knife: knife(d, a), axe: i === 2 || i === 5 ? hatchet(d, i === 5) : null }
    })
  const twigs = kindling(d)
  twigs.name = 'Unbroken twigs'
  twigs.position.set(1.06, .024, trail(1.06))
  twigs.rotation.y = -.13
  const frontTrack: Steps = [[vanish, -.97], [trace, -.68], [alert, -.68], [tools, -.16],
    [front, .52], [snag, .91], [rear, 4.36], [lily, 5.74], [axe, 6.31],
    [sticks, 6.97], [breath, 8.65], [clear, 14.27], [shadows, 15.42], [beasts, 23.4]]
  const herds = (['whelp', 'wolf', 'whelp', 'lion', 'lion', 'tiger', 'tiger', 'bear', 'bear'] as const)
    .map((kind, i) => {
      const step = { whelp: .39, wolf: .92, lion: 1.29, tiger: 1.33, bear: 1.12 }[kind]
      const body = animal(d.s, kind)
      const scale = i % 2 ? 1 : .9
      body.root.scale.setScalar(scale)
      return { ...body, step: step * scale }
    })
  const reptile = animal(d.s, 'crocodile')
  const cast = six(d), blades = boys.map(name => knife(d, cast[name]))
  const { sling } = quiver(d, cast.tootles)
  const first = watch(d, 'The trackers’ trail'), second = watch(d, 'Last in the circle', true)
  d.s.view(0, 4.5, -.05, 0, 1.04)
  const find = (p: number) => peak(p, vanish, trace, tools)
  const turnBack = (p: number) => hold(p, rear, lily, axe, sticks) + peak(p, breath, clear, shadows)
  const cave = (p: number) => hold(p, tools, front, rear, lily)
  const pass = (p: number) => peak(p, lily, axe, sticks)
  d.block((p, t) => {
    file.forEach(({ a }, i) => {
      const { x: at, walk } = along(d, t - .17 * i, frontTrack)
      const x = at - i * 1.126, high = peak(x, .68, 1.06, 1.51)
      const glance = i === 5 ? turnBack(p) : 0
      a.place(x, trail(x) + .079 * sin(i * 3 + x), bearing(x) - glance * 1.09)
      a.visible = x < 17
      a.stride(travelled(x) + i * .143, walk)
      a.mood.bend = i === 5 ? -.052 : .14 + .08 * walk + .13 * high
      if (!i) a.pose('kneel', 1)
      else if (i === 5) {
        a.watch(vec(x - 3, 1.3, a.z + 1.17), glance)
        a.mood.twist = -.39 * glance
        a.mood.nod = -.13 * pass(p)
        a.mood.brow = -.38 * pass(p)
        a.mood.bend += .13 * peak(p, sticks, breath, clear)
      } else {
        const sweep = hold(t - .39 * i, d.phase(trace), d.phase(alert), d.phase(tools), d.phase(front))
        a.watch(vec(x + 1.2, i % 2 ? 2.55 : .24, a.z + (i % 2 ? 2.1 : -2.9)), sweep)
        a.watch(file[i - 1].a, (1 - sweep) * .64)
      }
    })
    const chase: Steps = [[shadows, -14.9], [beasts, -4.18], [lions, 3.2],
      [tigers, 4.13], [bears, 5.34], [flee, 10.6], [pant, 22.5], [last, 27.1]]
    herds.forEach(({ root, sample, step }, i) => {
      const { x: lead, walk } = along(d, t - .071 * i, chase)
      const lane = i % 2 ? -1 : 1, rush = peak(p, bears, flee, pant)
      const x = lead - [0, .72, 1.68, 3.23, 4.15, 5.81, 7.07, 8.46, 9.71][i]
      root.visible = p >= shadows && abs(x) < 17.6
      root.position.set(x, 0, trail(x) + lane * (.46 + .052 * cos(x) + (i === 2 ? .57 * rush : 0)))
      root.rotation.y = bearing(x) + (i === 2 ? .17 * rush : .023 * lane)
      sample({ phase: t + i * .83, stride: travelled(x) / step + i * .371, walk,
        bite: .35 + .23 * sin(t * 3.5 + i) + .38 * ease(p, lions, pant),
        tail: .38 + .18 * sin(t + i), pitch: .075 + .146 * Number(i > 6), turn: .11 * sin(x * .8 + i) })
    })
    const croc = along(d, t, [[last, -9.84], [crocodile, -1], [search, 2.06], [circuit, 6.48], [pace, 20.9]])
    reptile.root.position.set(croc.x, 0, trail(croc.x) * .77)
    reptile.root.rotation.y = turn(east, bearing(croc.x), .76)
    reptile.root.visible = p >= last && croc.x < 20
    reptile.sample({ phase: t, stride: travelled(croc.x) / 1.19, walk: croc.walk, tick: 1,
      bite: .16 + .49 * peak(p, last, crocodile, search), tail: .6, turn: -.14 * peak(p, crocodile, search, circuit) })
    const returnTrack: Steps = [[search, -15.6], [circuit, -2.36], [pace, 2.79], [pace + .08, 2.79],
      [ahead, 4.46], [danger, 8.67], [20, 11.21]]
    boys.forEach((name, i) => {
      const a = cast[name], { x, walk } = along(d, t - .13 * i, returnTrack)
      const distance = i * .96 - (i === 5 ? .34 : 0)
      creep(a, x - distance, i % 2 ? .087 : -.064, walk, i)
      a.visible &&= p >= search
      a.watch(vec(a.x + 4, 1.72, trail(a.x + 4)), d.u(p, pace, ahead))
      if (i >= 4) a.mood.lean += (i === 4 ? .12 : -.09) * ease(p, ahead, danger)
    })
  })
  d.contact((p, t) => {
    const front = file[0].a
    tracker(front, along(d, t, frontTrack).walk, find(p), peak(p, tools, snag, rear))
    file.forEach(({ a, knife, axe }, i) => {
      knife()
      if (!i) return
      const feet = peak(a.x, .68, 1.06, 1.51)
      if (feet) {
        const side = i % 2 ? 1 : -1
        foot(a, side, [side * .11, .081 + .177 * feet, .2], feet, -.15)
      }
      if (!axe) return
      const present = i === 5 ? pass(p) : cave(p)
      const target = a.local(.24 - .18 * present, .95 + .28 * present, .18 + .19 * present)
      axe.visible = a.visible
      axe.position.copy(a.hand('left', target, 1, .92))
      axe.rotation.set(mix(2.43, -.26, present), a.yaw, .25 + present * .57, 'YXZ')
    })
    blades.forEach(set => set(1))
    sling()
  })
  d.after(p => {
    const nearest = herds.filter(b => b.root.visible).sort((a, b) => abs(a.root.position.x) - abs(b.root.position.x))[0]
    const lily = file.at(-1)!.a
    first(p < rear ? file[0].a : p < beasts && lily.visible ? lily :
      nearest ? nearest.jaw.getWorldPosition(vec(0, 0, 0)) : twigs.position.clone().add(vec(0, .29, 0)))
    second(p < circuit ? reptile.jaw.getWorldPosition(vec(0, 0, 0)) : p < ahead ? cast.tootles : cast.twin2)
  })
}
