import { brass, ebony, gilt, ivory, paint, rosewood, satinwood, tone } from '../../../furniture/finishes'
import { oval, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, vec, type Direction } from '../direction'
import { focus, half, pi, piece, reach, sleepers, type Nursery } from './room'

const { sin, cos } = Math

function boxOfThoughts(d: Direction, name: string, x: number, z: number, face: number) {
  const enamel = paint('lacquer', 0x397375)
  const casework = piece(d.s.live, `${name} · a mind`, m => {
    for (const h of [.005, .088, .179]) {
      m.block(enamel, [0, h, 0], [.355, .009, .209], .0018)
      m.outline(brass, [0, h + .002, 0], oval(.355, .206, .004), .0016)
    }
    m.block(rosewood, [0, .093, -.096], [.33, .174, .014], .003)
    for (const k of signs) {
      m.block(rosewood, [k * .169, .091, 0], [.016, .182, .204], .0022)
      m.rod(gilt, [k * .168, .005, .101], [k * .168, .181, .101], .006)
      for (let i = 0; i < 4; i++)
        m.hoop(brass, [k * .168, .034 + .035 * i, .101], .006, .0015)
    }
    for (let i = 0; i < 10; i++) {
      const a = tau * i / 10
      m.at([0, .185, 0], [0, a, 0], () => {
        m.bead(ivory, [0, 0, .04], [.0084, .0015, .031], 14, 7)
        m.bead(gilt, [0, 0, .073], [.003, .0016, .004])
      })
    }
    m.hoop(gilt, [0, .185, 0], .077, .0016, 44)
    m.bead(gilt, [0, .186, 0], [.011, .003, .011], 18)
  })
  casework.position.set(x, .828, z)
  casework.rotation.y = face
  const drawers = [.016, .099].map((h, index) => {
    const tray = piece(casework, `${name} · ${index ? 'aired' : 'hidden'}`, m => {
      m.block(satinwood, [0, .002, 0], [.314, .004, .18], .001)
      m.block(rosewood, [0, .032, .094], [.318, .066, .012], .0028)
      m.block(rosewood, [0, .03, -.089], [.313, .06, .005], .001)
      for (const k of signs) m.block(satinwood, [.154 * k, .029, 0], [.006, .057, .18], .001)
      m.at([0, .031, .101], [half, 0, 0], () => {
        m.outline(brass, [0, 0, 0], oval(.288, .045, .021), .0013)
        m.turn(brass, [0, 0, 0], [[0, .016], [.004, .017], [.006, .006], [.013, .005], [.017, .01]], 23)
        m.bead(gilt, [0, .018, 0], [.011, .0056, .011], 18, 9)
      })
    })
    tray.position.y = h
    const knob = piece(tray, `${name} · pull ${index}`)
    knob.position.set(0, .031, .119)
    return { tray, knob }
  })
  function pull(top: number, bottom = 0) {
    drawers[0].tray.position.z = bottom * .162
    drawers[1].tray.position.z = top * .162
  }
  return { top: drawers[1], bottom: drawers[0], pull }
}

/** Two opposite quarter-turns fold one side over the other. The upper
 * kerchief has a scalloped double hem; the untidy one a soot-dark darn. */
function thought(d: Direction, fair: boolean) {
  const root = piece(d.s.live, fair ? 'Prettier thoughts' : 'A folded passion')
  const warp = paint('batiste', fair ? 0xffedd1 : 0x49375c)
  const edge = paint('batiste', fair ? 0xa6574d : 0x846b78)
  const folds = signs.map(k => {
    const wing = piece(root, 'Corner of a thought', m => {
      const cloth = (u: number, v: number): P => {
        const x = .128 * u + .003 * u ** 6 * sin(14 * pi * v)
        const y = .004 * sin(11 * u + 5 * v) + .002 * sin(24 * v - 5 * u)
        return [x, y, (v - .5) * .139]
      }
      for (const side of signs) m.patch(warp, 31, 32,
        (u, v) => [...cloth(u, v), .94 + .046 * cos(14 * u + 5 * v), .13 * u, .14 * v], false, side > 0)
      for (const v of [.012, .05, .95, .988]) m.tube(edge, sequence(37, i => cloth(i / 36, v)), .0012)
      for (const u of [.92, .987]) m.tube(edge, sequence(67, i => cloth(u, i / 66)), .0013)
      for (let i = 0; i < 18; i++) {
        const h = i / 18
        m.tube(tone(edge, 1.2), sequence(12, j =>
          cloth(.82 + .04 * sin(j * tau / 11), h + (1.5 - cos(j * tau / 11)) / 88)), .00093)
      }
    })
    wing.rotation.y = k === 1 ? 0 : pi
    return wing
  })
  return {
    root,
    fold(u: number) {
      folds[0].rotation.set(0, pi, u * (pi - .052), 'YXZ')
      folds[0].position.y = u * .011
    },
  }
}

export function tidying(d: Direction, n: Nursery) {
  d.cue(17, 'Three drawers where the sleeping heads were. Mary opens John’s first.')
  const search = d.word(17, 'rummage', 'Recover his upturned boat from the wrong end of the quilt.')
  const straight = d.word(17, 'put things straight', 'Turn it keel down and seat it in its berth.')
  const pack = d.word(17, 'repacking', 'Push the drawer in with a knuckle. Move across the aisle to Michael.')
  const day = d.word(17, 'wandered during the day', 'Untangle a crooked flamingo and put it away beak first.')
  const awake = d.word(17, 'keep awake', 'When he moves, both her hands stop absolutely still.')
  const own = d.word(17, 'your own mother', 'Another small push: he has not woken. Turn back to Wendy.')
  const drawers = d.word(17, 'tidying up drawers', 'Take the high knob and ease the top box towards her.')
  const knees = d.word(17, 'on her knees', 'Go down on her right knee, close to the bed.')
  const find = d.word(17, 'lingering humorously', 'Lift something soft out of the drawer by its tuft.')
  const wonder = d.word(17, 'where on earth', 'Turn it to the light: a wolf cub. Where did she get this?')
  const sweet = d.word(17, 'sweet and not so sweet', 'Find a scandalous dark bundle beside the cub, and look back at the sleeping face.')
  const press = d.word(17, 'pressing this', 'Raise the woolly muzzle to the right cheek.')
  const kitten = d.word(17, 'nice as a kitten', 'Shut both eyes for the length of a purr.')
  const hide = d.word(17, 'hurriedly stowing', 'Let her other hand pull the low drawer open in haste.')
  const morning = d.word(17, 'wake in the morning', 'Slip the wolf back. Thumb the dark tangle flat.')
  const bad = d.word(17, 'evil passions', 'Take opposite corners of the offending scrap.')
  const folded = d.word(17, 'folded up small', 'Turn it over itself once more. It takes very little room.')
  const bottom = d.word(17, 'bottom of your mind', 'Press the folded packet deep down and slide the front flush.')
  const air = d.word(17, 'beautifully aired', 'A flick of both wrists shakes out the clean silk.')
  const pretty = d.word(17, 'prettier thoughts', 'Stretch the embroidered edges from corner to corner.')
  const ready = d.word(17, 'ready for you', 'Leave all the best things uppermost, and close without a sound.')

  sleepers(d, n)
  n.gas(.13)
  n.nights(1, 1, 1)
  n.fire(.51)
  d.s.view(.1, 3.96, 2.18, .88, 1.03)
  const mary = d.actor('mary', 3.06, 1.23)
  const chart = boxOfThoughts(d, 'John', 3.08, 1.84, pi)
  const bird = boxOfThoughts(d, 'Michael', -3.04, .46, pi)
  const cabinet = boxOfThoughts(d, 'Wendy', -3.12, -.91, 0)
  const boat = piece(d.s.live, 'John · the keel', m => {
    m.turn(satinwood, [0, 0, 0], [[-.019, .021], [-.014, .043], [0, .085], [.011, .097]], 30, .32)
    m.bead(rosewood, [0, .01, 0], [.088, .004, .026], 24, 8)
    for (let i = -2; i <= 2; i++)
      m.block(ivory, [.026 * i, .014, 0], [.008, .004, .044 - .004 * Math.abs(i)], .001)
  })
  const flamingo = piece(d.s.live, 'Michael · the bird', m => {
    const pink = paint('satin', 0xd36873)
    m.bead(pink, [0, -.006, 0], [.044, .018, .019], 24, 11)
    m.tube(pink, [[.029, -.005, 0], [.047, .011, 0], [.031, .032, 0], [.048, .052, 0]], .005, 10, 26)
    m.bead(pink, [.054, .051, 0], [.012, .008, .009], 18, 7)
    m.tube(ebony, [[.064, .051, 0], [.071, .047, 0], [.075, .035, 0]], [.006, .005, .001], 9, 11)
    for (const k of signs) {
      m.bead(ebony, [.055, .054, .008 * k], .0022)
      for (let i = 0; i < 8; i++)
        m.bead(tone(pink, 1 - .026 * i), [-.005 * i, -.011 + .002 * i, k * .014], [.016, .004, .004], 10)
    }
  })
  const cub = piece(d.s.live, 'Wendy · a woollen cub', m => {
    const wool = paint('damask', 0x95786b)
    m.bead(wool, [0, 0, 0], [.049, .042, .036], 26, 17)
    m.bead(ivory, [0, -.011, .032], [.027, .015, .028], 20, 11)
    m.bead(ebony, [0, -.004, .057], [.01, .008, .009], 18, 8)
    for (const k of signs) {
      m.turn(wool, [.036 * k, .022, 0], [[0, .021], [.032, .014], [.049, .001]], 16, .73)
      m.bead(ebony, [.023 * k, .009, .03], .0043)
      m.bead(gilt, [.024 * k, .011, .033], .0014)
      for (let i = 0; i < 12; i++) {
        const y = .005 * i - .026
        m.tube(wool, [[.036 * k, y, .011], [.052 * k, y - .008, .007], [.045 * k, y - .009, 0]], .0022, 6, 8)
      }
    }
  })
  const dark = thought(d, false), light = thought(d, true)
  focus(d, 'Mrs. Darling · sorting the night', false, () => mary.at('head', 0, .255, 0))
  d.block(p => {
    const crouch = hold(p, 17, search, straight, pack) + hold(p, pack, day, awake, own)
    const kneel = ease(p, drawers - .02, knees)
    mary.route(p, [17, 3.06, 1.23, 0], [straight, 3.06, 1.23, 0],
      [pack, 2.98, 1.2, -half], [mix(pack, day, .44), .64, .72, -1.97],
      [mix(pack, day, .71), -1.55, -.21, -half], [day, -3.07, -.229, 0],
      [awake, -3.07, -.229, 0], [own, -3.07, -.229, -.64], [drawers, -3.12, -.263, -pi])
    mary.pose('crouch', crouch * .62)
    mary.pose('kneel', kneel)
    mary.mood.bend = .16 * crouch - .14 * peak(p, find, wonder, sweet)
    mary.mood.tilt = .16 * peak(p, day, awake, own) + .23 * peak(p, find, wonder, sweet) - .18 * peak(p, press, kitten, hide)
    mary.mood.smile = .17 + .37 * peak(p, find, wonder, sweet) + .48 * peak(p, press, kitten, hide)
    mary.mood.brow = -.4 * peak(p, wonder, sweet, press) + .35 * peak(p, day, awake, own)
    mary.mood.lids = .93 * peak(p, press, kitten, hide)
    chart.pull(hold(p, 17, search, straight, pack))
    bird.pull(hold(p, day - .022, day, awake, own))
    cabinet.pull(hold(p, drawers, knees, hide, morning) + hold(p, bottom, air, ready, 17.998),
      hold(p, hide, morning, bottom - .012, bottom))
    mary.watch(p < pack ? chart.top.knob : p < own ? bird.top.knob : p >= find && p < hide
      ? vec(-3, 1.13, -.518) : cabinet.top.knob)
  })
  d.contact(p => {
    const right = (p0: number, p1: number, p2: number, p3: number) => hold(p, p0, p1, p2, p3)
    const toy = reach(p, [search, vec(2.84, .922, 1.67)], [mix(search, straight, .48), vec(2.94, 1.146, 1.49)],
      [straight, point(chart.top.tray, 0, .027, .015)])
    boat.rotation.z = pi * (1 - ease(p, search, straight))
    boat.position.copy(toy)
    mary.hand('right', toy, right(17, search, straight, pack), .55)
    mary.hand('left', point(chart.top.knob), right(17, 17.05, straight, pack), .67)
    const pink = reach(p, [day, vec(-3.29, .932, .343)], [mix(day, awake, .6), vec(-3.25, 1.252, .156)],
      [awake, point(bird.top.tray, 0, .026, .012)])
    flamingo.rotation.set(-half * ease(p, day, awake), .24, -.85 * (1 - ease(p, day, awake)))
    flamingo.position.copy(pink)
    mary.hand('right', pink, right(day - .017, day, awake, own), .62)
    mary.hand('left', point(bird.top.knob), right(day - .025, day, awake, own), .8)
    const drawerGrip = right(drawers - .025, drawers, knees, find) + right(hide, morning - .008, morning, bad) +
      right(folded, bottom - .01, bottom, air) + ease(p, pretty, ready)
    mary.hand('left', point((p >= hide && p < bottom ? cabinet.bottom : cabinet.top).knob), drawerGrip, .74)
    const cheek = mary.at('lips', -.073, .01, .002)
    const wool = reach(p, [find, point(cabinet.top.tray, .055, .03, .015)], [wonder, vec(-2.94, 1.14, -.557)],
      [sweet, vec(-2.92, 1.09, -.537)], [kitten, cheek], [hide - .008, cheek],
      [hide + .008, point(cabinet.top.tray, .055, .03, .015)])
    cub.rotation.set(.14, .76 * peak(p, find, wonder, sweet) - .55 * peak(p, press, kitten, hide), -.18)
    cub.scale.setScalar(.54 + .46 * hold(p, find, wonder, hide - .012, hide + .008))
    cub.position.copy(wool)
    mary.hand('right', wool.clone().add(vec(.037, -.02, -.012)), right(knees, find, hide + .008, morning), .53)
    dark.fold(.12 + .88 * ease(p, bad, folded))
    dark.root.position.copy(reach(p, [morning, vec(-3.108, 1.033, -.862)], [bad, vec(-3.12, .995, -.55)],
      [folded, vec(-3.17, .938, -.575)], [bottom - .012, point(cabinet.bottom.tray, -.065, .016, 0)]))
    dark.root.visible = p >= find
    const fold = right(morning - .012, morning, folded, bottom)
    mary.hand('right', point(dark.root, .117, .007, 0), fold, .53)
    const angle = pi * ease(p, bad, folded)
    mary.hand('left', point(dark.root, -.11 * cos(angle), .11 * sin(angle) + .01, 0), fold, .62)
    light.root.visible = p > bottom
    light.fold(1 - ease(p, bottom, air))
    light.root.position.copy(reach(p, [bottom, vec(-3.16, .931, -.489)],
      [air, vec(-3.12, 1.145, -.576)], [pretty, point(cabinet.top.tray, 0, .041, 0)]))
    const spread = right(bottom, air, pretty, ready)
    for (const k of signs) mary.hand(k < 0 ? 'left' : 'right',
      point(light.root, k * .122, .006, .031), spread, .39)
  })
}
