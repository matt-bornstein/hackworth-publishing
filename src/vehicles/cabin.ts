import { carSeats, type Car } from './design.ts'
import { instrument, stitches, sunburst } from './fittings.ts'
import { letters } from './lettering.ts'
import {
  black, brass, glass, lens, matte, nickel, satin, shade, sides, steel, tau, walnut,
  type V, type Workshop,
} from './workshop.ts'

function bench(m: Workshop, p: Car, z: number, row: number) {
  const w = p.body - .097
  const y = p.seat + row * .04
  const hide = p.hide
  const welt = { ...hide, color: hide.color.clone().multiplyScalar(1.48) }
  m.box(shade, [0, (p.floor + y - .104) / 2, z], [w * 1.89, y - .104 - p.floor, .489], .033)
  m.box(hide, [0, y - .099, z], [2 * w, .168, .556], .057)
  m.box(hide, [0, y + .213, z - .329], [2 * w, .501, .129], .054, [-.143, 0, 0])

  // French pleats are continuous, shaded skins, not stacks of intersecting boxes.
  const pleats = p.kind === 'gatsby' ? 14 : 11
  const cols = Array.from({ length: pleats * 8 + 1 }, (_, i) => i)
  const x = (i: number) => (2 * i / (pleats * 8) - 1) * (w - .027)
  const tuck = (i: number) => [1, .456, .146, .033, 0, .033, .146, .456][i % 8]
  const shadow = (i: number) => 1 - tuck(i) * .41
  const seat = [[-.24, -.008], [-.166, .004], [.052, .004], [.174, .008],
    [.232, 0], [.254, -.009], [.269, -.022], [.277, -.041], [.281, -.069]]
  m.panel(hide, seat.map(([dz, dy]) => cols.map((i): V => [x(i), y + dy - .012 * tuck(i), z + dz])), true, shadow)
  const back = [[-.017, -.212], [.063, -.209], [.123, -.211], [.221, -.231], [.337, -.254],
    [.418, -.266], [.439, -.276], [.453, -.29], [.462, -.307], [.465, -.333]]
  m.panel(hide, back.map(([dy, dz]) => cols.map((i): V => [x(i), y + dy, z + dz - .015 * tuck(i)])), false, shadow)
  m.rod(welt, [-w + .02, y - .014, z + .256], [w - .02, y - .014, z + .256], .006)
  m.rod(welt, [-w + .02, y + .444, z - .281], [w - .02, y + .444, z - .281], .006)
  stitches(m, 68, u => [(w - .04) * (u * 2 - 1), y + .446, z - .275])
  stitches(m, 68, u => [(w - .04) * (u * 2 - 1), y - .012, z + .262])
  for (let i = 1; i < pleats; i += 2) {
    m.oval(hide, [x(i * 8), y + .221, z - .239], [.014, .014, .009], 10)
  }
  for (const s of sides) {
    m.box(walnut, [s * (p.body - .067), p.waist + .001, z + .096], [.071, .029, .88], .013)
    m.box(hide, [s * (w - .021), y + .157, z + .051], [.09, .076, .344], .03)
    m.pipe(welt, back.map(([dy, dz]) => [s * (w - .026), y + dy, z + dz - .012]), .006, 16)
    m.pipe(welt, seat.map(([dz, dy]) => [s * (w - .026), y + dy - .012, z + dz]), .006, 15)
    const trim = s * (w - .059)
    m.rod(welt, [trim, y + .18, z - .096], [trim, y + .18, z + .195], .005)
    m.rod(brass, [s * w, y + .249, z + .244], [s * (w - .033), y + .249, z + .244], .024, 12)
    m.rod(nickel, [s * (w - .033), y + .249, z + .244], [trim, y + .187, z + .323], .008)
    m.oval(walnut, [trim, y + .187, z + .323], [.021, .015, .016], 10)
  }
}

function cockpit(m: Workshop, p: Car) {
  const x = carSeats(p.kind)[0][0]
  const z = p.screen - .124
  const y = p.waist
  m.box(walnut, [0, y - .046, z + .028], [(p.body - .058) * 2, .302, .073], .028)
  m.box(nickel, [0, y + .084, z - .009], [(p.body - .102) * 2, .012, .012])
  const w = p.body - .09
  // Book-matched walnut veneer with a moulded lower edge.
  const grain = Array.from({ length: 17 }, (_, j) => Array.from({ length: 35 }, (_, i): V => [
    (i / 17 - 1) * w, y + .075 - j * .015, z - .01 - .004 * Math.sin(j * Math.PI / 16),
  ]))
  m.panel(walnut, grain, false, (i, j) =>
    1.05 + .281 * Math.sin(j * 2.16 + Math.cos(i * 1.26) + .121 * Math.abs(i - 17)))
  m.box(steel, [0, y - .023, z - .016], [.472, .169, .022], .01)
  m.box(black, [0, y - .023, z - .024], [.455, .154, .015], .007)
  const gauges = ['fuel', 'speed', 'clock', 'oil'] as const
  for (const [i, cx] of [-.174, -.069, .063, .17].entries()) {
    instrument(m, [cx, y - .02, z - .032], i === 1 || i === 2 ? .061 : .039, gauges[i])
    m.rod(brass, [cx, y - .13, z - .009], [cx, y - .13, z - .037], .014, 12)
    m.rod(black, [cx, y - .13, z - .036], [cx, y - .13, z - .053], .012, 10, .016)
  }
  sunburst(m, [-x * 1.263, y + .005, z - .015], .109, p.rim, -1)
  const centre: V = [x, p.seat + .374, p.rows[0] + (p.kind === 'ford' ? .282 : .353)]
  const [cx, cy, cz] = centre
  m.rod(black, [x, p.floor, p.screen], centre, .024)
  m.rod(nickel, [cx, cy - .037, cz + .037], [cx, cy + .022, cz - .022], .043, 24)
  m.rod(black, [cx, cy + .022, cz - .022], [cx, cy + .029, cz - .029], .034, 24)
  m.ring(brass, [cx, cy + .029, cz - .029], [0, 1, -1], .027, .003)
  m.ring(walnut, centre, [0, 1, -1], .19, .014, 56, 10)
  for (let i = 0; i < 4; i++) {
    const a = i * tau / 4 + .35
    for (const s of sides) {
      const d = .134 * Math.sin(a + s * .063)
      m.rod(nickel, centre, [cx + .19 * Math.cos(a + s * .063), cy + d, cz + d], .006, 7)
    }
  }
  for (let i = 0; i < 3; i++) {
    const dx = x + (i - 1) * .103
    m.rod(steel, [dx, p.floor, z], [dx, p.floor + .124, z - .087], .013)
    m.box(black, [dx, p.floor + .123, z - .087], [.074, .106, .021], .009, [.475, 0, 0])
  }
  const shift: V = [0, p.seat + .131, p.rows[0] + .329]
  m.rod(steel, [0, p.floor, p.rows[0] + .461], shift, .012)
  m.turn(shade, [0, p.floor + .005, p.rows[0] + .461], [0, 1, -.333],
    [[.059, 0], [.058, .026], [.032, .037], [.049, .047], [.021, .062], [.036, .069], [.012, .084]], 16)
  m.oval(black, shift, [.034, .034, .034], 18)
  m.ring(brass, shift, [0, 1, -.333], .033, .003)
}

const canopy = matte(0x211e1c)
const folded = matte(0xc4a572)
const seam = satin(0x876d4c)

function windshield(m: Workshop, p: Car, high: number, rake: number, second = false) {
  const low = p.waist + (second ? .048 : .115)
  const w = p.body - .057
  const z = second ? p.rows[0] - .562 : p.screen
  const trim = p.kind === 'ford' ? black : nickel
  const point = (s: number, t: number): V => [s * (w - .016 * t), low + (high - low) * t, z - rake * t]
  m.quad(glass, point(-1, 0), point(1, 0), point(1, 1), point(-1, 1))
  m.rod(trim, point(-1, 0), point(1, 0), .021)
  m.rod(trim, point(-1, 1), point(1, 1), .014)
  if (!second) {
    m.rod(trim, point(-1, .42), point(1, .42), .009)
    const driver = p.kind === 'gatsby' ? -1 : 1
    const pivot = point(driver * .55, 1)
    const tip = point(driver * .266, .454)
    pivot[2] += .012
    tip[2] += .012
    m.rod(steel, pivot, tip, .006, 5)
    m.rod(shade, [tip[0] + .107, tip[1], tip[2]], [tip[0] - .113, tip[1], tip[2]], .008, 5)
    m.rod(nickel, point(0, 1), [0, high - .061, z - rake - .083], .009)
    m.box(nickel, [0, high - .074, z - rake - .083], [.209, .079, .022], .01)
    m.box(steel, [0, high - .074, z - rake - .095], [.195, .065, .011], .005)
  } else {
    m.box(walnut, [0, low - .036, z], [w * 2, .076, .105], .024)
    m.rod(nickel, point(0, 0), point(0, 1), .009)
  }
  for (const s of sides) {
    m.rod(trim, point(s, -.31), point(s, 1), .017, 12)
    m.rod(nickel, point(s, .42), point(s * 1.052, .42), .024, 16)
    m.rod(brass, point(s * 1.051, .42), point(s * 1.063, .42), .017, 8)
    m.rod(black, point(s * .977, .026), point(s * .977, .974), .004, 6)
    if (p.kind === 'coupe' || (p.kind === 'roadster' && s > 0)) {
      const x = s * (w + .189)
      const y = low + .181
      m.pipe(nickel, [point(s, .276), [x - s * .049, y - .057, z + .029],
        [x, y, z + .038]], .011, 11, 8)
      m.rod(nickel, [x, y, z + .061], [x, y, z + .017], .045, 28, .076)
      m.rod(steel, [x, y, z + .016], [x, y, z + .011], .067, 28)
      m.ring(nickel, [x, y, z + .011], [0, 0, 1], .07, .005)
    }
    if (p.kind === 'gatsby') {
      // The tourer's main & passenger screens each have two pivoting wind wings.
      const a = point(s, .066)
      const b = point(s, .968)
      const c: V = [s * (w + .101), high - .07, z - .303]
      const d: V = [s * (w + .121), low + .038, z - .227]
      m.quad(glass, a, b, c, d)
      m.rod(nickel, b, c, .009)
      m.rod(nickel, c, d, .009)
      m.rod(nickel, d, a, .009)
      for (const u of [.134, .842]) {
        m.rod(brass, point(s, u - .035), point(s, u + .035), .022, 12)
        m.rod(nickel, point(s * 1.019, u), point(s * 1.054, u), .009, 8)
      }
    }
  }
}

function foldingTop(m: Workshop, p: Car) {
  const y = p.waist + .08
  const w = p.body - .038
  const z = p.back - .097
  m.box(folded, [0, y, z], [w * 2, .174, .267], .074)
  for (let i = 0; i < 3; i++) {
    const h = y + i * .042 - .03
    m.pipe(i === 0 ? seam : folded, [
      [-w, h, z + .085], [-w + .019, h + .007, z - .099], [-w * .67, h, z - .137],
      [.04, h - .022, z - .132], [w * .67, h, z - .137], [w - .019, h + .007, z - .099], [w, h, z + .085],
    ], .021, 31, 8)
  }
  for (const s of sides) {
    m.box(seam, [s * w * .68, y + .085, z], [.064, .019, .249])
    m.box(seam, [s * w * .68, y, z - .143], [.064, .151, .025])
    m.box(brass, [s * w * .68, y + .092, z - .037], [.077, .016, .064], .007)
    m.box(seam, [s * w * .68, y + .099, z - .037], [.054, .012, .045])
    for (const d of sides) {
      stitches(m, 18, u => [s * w * .68 + d * .024, y + .095, z - .12 + .24 * u])
    }
    m.rod(nickel, [s * w, y + .047, z - .11], [s * p.body, y - .17, z + .288], .016)
    m.rod(nickel, [s * w, y + .038, z + .101], [s * p.body, y - .131, z + .093], .013)
  }
}

function roof(m: Workshop, p: Car, high: number, rake: number) {
  const soft = p.kind === 'ford'
  const finish = soft ? canopy : p.paint
  const w = p.body
  const bottom = p.waist + .018
  const rear = p.back - (p.kind === 'coupe' ? .289 : .124)
  const fore = p.screen - rake
  const length = fore - rear
  const mid = (rear + fore) * .5
  const h = high - bottom
  m.box(black, [0, high + .027, mid + .021], [2 * w + .053, .084, length + .221], .038)
  const cap = (u: number, v: number): V => {
    const rise = .092 * (1 - (2 * u - 1) ** 6) * (1 - v ** 6)
    return [v * (w + .012), high + .057 + rise, rear - .081 + (length + .202) * u]
  }
  const top = Array.from({ length: 23 }, (_, i) => Array.from({ length: 21 }, (_, j) => cap(i / 22, j / 10 - 1)))
  m.panel(canopy, top, true)
  if (!soft) {
    m.box(p.wings, [0, high - .034, fore + .148], [2 * w, .042, .202], .018, [.283, 0, 0])
    m.rod(nickel, [-w, high - .061, fore + .245], [w, high - .061, fore + .245], .01)
  }
  for (const s of sides) {
    const edge = s * (w + .016)
    m.pipe(soft ? canopy : nickel, [[edge, high + .031, rear - .068], [edge, high + .017, rear + .094],
      [edge, high + .014, fore], [edge, high + .036, fore + .112]], .014, 21)
    m.pipe(black, top.map(r => r[s < 0 ? 1 : 19]), .008, 27)
    stitches(m, 103, u => cap(.03 + .94 * u, .898 * s), satin(0x645347), .0015)
  }
  // The rear pane is a true opening in the headboard.
  const rw = w * (soft ? .455 : .61)
  const low = bottom + .183
  const up = high - .15
  m.box(finish, [0, bottom + .053, rear], [w * 1.922, .26, .076], .022)
  m.box(finish, [0, up + .075, rear], [w * 1.922, .15, .076], .022)
  m.quad(glass, [-rw, low, rear], [rw, low, rear], [rw, up, rear], [-rw, up, rear])
  for (const y of [up, low]) m.rod(nickel, [-rw, y, rear - .034], [rw, y, rear - .034], .011)
  m.rod(walnut, [-rw, up, rear + .061], [rw, up, rear + .061], .034, 16)
  for (const s of sides) {
    m.box(finish, [s * (rw + w * .96) / 2, (low + up) / 2, rear],
      [w * .96 - rw, up - low, .076])
    const x = s * (w - .056)
    const post = p.kind === 'coupe' ? .281 : .17
    const z = rear + post
    m.box(finish, [x, bottom + h * .5, rear + post * .5], [.085, h + .065, post], .024)
    m.rod(soft ? steel : nickel, [x, high - .026, rear], [x, high - .026, fore], .016)
    m.rod(nickel, [s * rw, low, rear - .034], [s * rw, up, rear - .034], .011)
    if (soft) {
      m.rod(black, [x, high, p.rows[0] - .152], [x, bottom, p.rows[0] - .394], .017)
      m.rod(steel, [x, high, p.rows[0] - .994], [x, bottom, p.rows[0] - .394], .015)
      continue
    }
    m.quad(glass, [x, bottom, z], [x, bottom, p.screen], [x, high, fore], [x, high, z])
    m.rod(finish, [x, bottom, p.screen], [x, high, fore], .045)
    m.rod(nickel, [x, bottom, p.screen - .045], [x, high, fore - .045], .013)
    m.rod(nickel, [x, bottom, z], [x, high, z], .015)
    m.box(finish, [x, bottom, mid], [.093, .069, length + .047], .017)
    m.box(nickel, [s * (w - .008), bottom + .031, mid], [.014, .018, length + .061])
    if (p.kind === 'taxi') {
      m.box(black, [x, bottom + h * .5, p.rows[0] - .396], [.074, h, .087], .015)
    } else {
      // A plated landau iron and two pivot rosettes on the coupé quarter.
      const iron: V[] = [[x + s * .051, bottom + .144, rear + .068],
        [x + s * .061, bottom + .238, rear + .157], [x + s * .063, bottom + .347, rear + .136],
        [x + s * .063, bottom + .471, rear + .105], [x + s * .051, bottom + .561, rear + .205]]
      m.pipe(nickel, iron, .017, 19, 8)
      for (const [, y, z] of [iron[0], iron[2], iron[4]]) {
        m.rod(brass, [x + s * .043, y, z], [x + s * .073, y, z], .036, 18, .031)
        m.rod(p.rim, [x + s * .071, y, z], [x + s * .078, y, z], .022, 16)
        m.rod(nickel, [x + s * .078, y, z], [x + s * .083, y, z], .011, 8)
      }
      const latch = s * (w - .046)
      m.rod(nickel, [latch, bottom, p.screen - .266], [latch, high, fore - .178], .013, 12)
      m.rod(brass, [latch, bottom + .079, p.screen - .257], [latch + s * .021, bottom + .079, p.screen - .323], .009)
    }
  }
  if (p.kind === 'taxi') {
    m.box(black, [0, high + .216, mid + .366], [.52, .176, .171], .028)
    for (const s of sides) {
      m.box(lens, [0, high + .219, mid + .366 + s * .085], [.489, .141, .017], .007)
      letters(m, black, 'TAXI', [0, high + .218, mid + .366 + s * .095], .098, s)
    }
  }
}

export function cabin(m: Workshop, p: Car) {
  p.rows.forEach((z, i) => bench(m, p, z, i))
  cockpit(m, p)
  const high = { gatsby: 1.795, roadster: 1.658, coupe: 1.895, taxi: 1.967, ford: 1.878 }[p.kind]
  const rake = { gatsby: .111, roadster: .176, coupe: .079, taxi: .044, ford: .038 }[p.kind]
  windshield(m, p, high, rake)
  if (p.kind === 'gatsby') windshield(m, p, 1.583, .065, true)
  if (p.kind === 'gatsby' || p.kind === 'roadster') foldingTop(m, p)
  else roof(m, p, high, rake)
}
