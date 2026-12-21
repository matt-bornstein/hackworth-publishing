import { chassis } from './chassis.ts'
import { cabin } from './cabin.ts'
import { design, headlampMount, type Car, type CarKind } from './design.ts'
import { stitches, sunburst } from './fittings.ts'
import { letters } from './lettering.ts'
import {
  black, brass, ivory, lacquer, lens, library, matte, nickel, satin, shade, sides, spline, steel,
  type Skin, type V, Workshop,
} from './workshop.ts'

const bronze = lacquer(0xb58136)
const stop = lacquer(0xb30e10)
const leather = satin(0x8a4523)
const strap = satin(0x492415)

/** Coachbuilder's stations [z, half breadth, crown]. Tangent shoulders,
 * nearly vertical flanks and a very shallow curve over the centreline. */
function shell(m: Workshop, skin: Skin, bottom: number, stations: V[]) {
  const run = stations.length > 2 ? spline(stations, 4 * (stations.length - 1)) : stations
  const rows = run.map(([z, w, h]) => {
    const half = [
      [w - .033, bottom], [w - .018, bottom + .005], [w - .007, bottom + .016],
      [w, bottom + .046], [w, h - .168], [w - .003, h - .14], [w - .01, h - .117],
      [w - .022, h - .095], [w - .038, h - .078], [w - .061, h - .066],
      [w * .756, h - .036], [w * .601, h - .022], [w * .402, h - .01],
      [w * .231, h - .003], [w * .076, h],
    ]
    return half.map(([x, y]): [V, V] => [[-x, y, z], [x, y, z]])
  })
  m.panel(skin, rows.map(row => [...row.map(pair => pair[0]), ...row.map(pair => pair[1]).reverse()]),
    true, i => [.46, .72, .91][Math.min(i, rows[0].length * 2 - 1 - i)] ?? 1)
  m.panel(skin, rows[0], true)
  m.panel(skin, rows.at(-1)!)
  m.panel(skin, rows.map(row => row[0]))
}

function bonnet(m: Workshop, p: Car) {
  const w = p.body
  const base = p.floor - .03
  const crown = p.waist + .112
  const joint = p.screen + .205
  const end = p.nose - .116
  const engine: V[] = [[joint, w * .844, crown - .014], [end, w * .563, crown - .066]]
  shell(m, p.paint, base, [
    [p.screen - .076, w, crown - .015], [p.screen, w, crown + .006],
    [p.screen + .073, w * .972, crown + .002], [joint - .004, w * .845, crown - .014],
  ])
  shell(m, p.paint, base, engine)
  const spine = (u: number): V => [0, crown - .013 - .052 * u, joint + u * (end - joint)]
  m.rod(nickel, spine(0), spine(1), .008)
  const knuckles = Math.ceil((end - joint) / .115)
  for (let i = 0; i < knuckles; i++) {
    m.rod(i % 2 ? steel : nickel, spine(i / knuckles), spine((i + .967) / knuckles), .011)
  }
  for (const s of sides) {
    const at = (t: number, y: number, out = 0): V => [
      s * (w * (.844 - .281 * t) + out), y, joint + (end - joint) * t,
    ]
    const count = Math.floor((end - joint) * 16)
    for (let i = 0; i < count; i++) {
      const t = .204 + i / count * .714
      const h = crown - .266 - .052 * t
      // Rolled opening, shadowed throat, then a shallow curved ramp pressed
      // out of the sheet metal. The ends roll back into the bonnet.
      const point = (dz: number, y: number, lift: number) => at(t + dz / (end - joint), y, lift)
      const sill = base + .119
      const lip = [[-.016, .002], [-.009, .018], [-.004, .021], [.005, .018], [.014, .011], [.021, .001]]
      const shape = [[sill, .065], [sill + .009, .64], [sill + .026, 1], [h - .021, 1], [h - .007, .57], [h, .062]]
      m.panel(p.paint, shape.map(([y, k]) => lip.map(([dz, lift]) => point(dz, y, lift * k))),
        s > 0, col => [.035, .16, .95, 1, .96, .89][col])
      m.quad(shade, point(-.019, sill, .001), point(-.008, sill, .001),
        point(-.008, h, .001), point(-.019, h, .001))
    }
    for (const t of [.064, .961]) {
      m.rod(steel, at(t, base + .025, .015), at(t, base + .182, .015), .012)
      m.box(nickel, at(t, base + .169, .018), [.032, .036, .062], .008)
      m.box(black, at(t, base + .059, .016), [.033, .046, .059], .008)
      m.rod(brass, at(t, base + .058, .029), at(t, base + .058, .04), .01, 6)
      m.pipe(nickel, [at(t - .011, base + .178, .02), at(t, base + .215, .041),
        at(t + .011, base + .178, .02)], .005, 8)
    }
    m.rod(nickel, at(0, base + .062), at(1, base + .062), .01)
    m.rod(p.stripe, at(0, crown - .191), at(1, crown - .243), .0048, 5)
    m.box(p.wings, [s * w * .71, base - .012, (joint + end) / 2],
      [w * .483, .134, end - joint + .48], .026)
  }
}

function mascot(m: Workshop, top: number, z: number) {
  // An original swept-wing swallow. The folded cast wings have a bright
  // leading edge and a splayed set of separate, tapering flight feathers.
  const at = (x: number, y: number, dz: number): V => [x, top + y, z + dz]
  m.turn(nickel, at(0, 0, -.049), [0, 1, 0], [[.042, .021], [.041, .037], [.024, .044],
    [.01, .063], [.009, .077], [.021, .089]], 24)
  m.oval(nickel, at(0, .093, -.043), [.022, .021, .045], 18)
  m.pipe(nickel, [at(0, .09, -.046), at(0, .105, -.013), at(0, .134, .006), at(0, .135, .025)], .01, 12, 10)
  m.oval(nickel, at(0, .135, .026), [.013, .012, .021], 14)
  m.rod(brass, at(0, .133, .041), at(0, .134, .066), .007, 8, .001)
  for (const s of sides) {
    m.rod(nickel, at(0, .091, -.067), at(s * .031, .107, -.151), .014, 9, .002)
    for (let i = 0; i < 6; i++) {
      const u = i / 5
      const point = (t: number): V => at(s * (.011 + (.118 - .047 * u) * t),
        .098 + (.108 - u * .081) * t ** 1.53, -.022 - .038 * u - (.089 + .047 * u) * t)
      const a = point(0), b = point(.45), c = point(.84), d = point(1)
      m.rod(nickel, a, b, .011, 8, .012, false)
      m.rod(nickel, b, c, .012, 8, .006, false)
      m.rod(nickel, c, d, .006, 8, .001)
    }
  }
}

function radiator(m: Workshop, p: Car) {
  const plain = p.kind === 'ford'
  const z = p.nose
  const w = p.body * .595
  const top = p.waist + .093
  const base = p.floor - .077
  const y = (top + base) / 2
  const h = top - base
  const trim = plain ? black : nickel
  m.box(trim, [0, y, z - .063], [2 * w, h, .185], .057)
  m.box(shade, [0, y - .017, z + .022], [2 * w - .092, h - .115, .054], .025)
  // Finned matrix visible in the slots behind the polished shutter blades.
  const bars = plain ? 21 : 35
  const low = base + .052
  const high = top - .084
  for (let j = 1; j < 32; j++) {
    const h = low + (high - low) * j / 32
    m.rod(steel, [-w + .059, h, z + .049], [w - .059, h, z + .049], .0025, 4, .0025, false)
  }
  for (let i = 0; i < bars; i++) {
    const x = (2 * i / (bars - 1) - 1) * (w - .067)
    const edge = [[-.005, .046], [-.005, .058], [-.003, .063], [.001, .064], [.004, .061], [.006, .047]]
    m.panel(plain ? steel : nickel, [low, high].map(dy => edge.map(([dx, dz]): V => [x + dx, dy, z + dz])),
      false, j => [.32, .8, 1, 1, .85, .34][j])
  }
  m.box(trim, [0, y - .022, z + .061], [.026, h - .12, .02])
  for (const s of sides) {
    m.rod(trim, [0, top + .014, z + .011], [s * (w - .032), top - .034, z + .011], .023)
    const x = s * (w - .053)
    m.pipe(trim, [[0, low, z + .057], [x * .81, low, z + .057], [x - s * .013, low + .007, z + .057],
      [x, low + .026, z + .057], [x, high - .033, z + .057], [x - s * .01, high - .007, z + .057],
      [x * .81, high, z + .057], [0, high, z + .057]], .013, 44, 8)
    m.rod(trim, [s * (w - .023), low, z + .018], [s * (w - .023), high, z + .018], .018, 12)
    for (const dy of [low, high]) m.oval(brass, [s * (w - .023), dy, z + .029], [.011, .011, .008], 10)
  }
  m.box(trim, [0, top - .044, z + .036], [.381, .073, .025], .011)
  sunburst(m, [0, top - .044, z + .049], .158, p.rim)
  m.rod(nickel, [0, top, z - .049], [0, top + .035, z - .049], .043, 28)
  m.ring(brass, [0, top + .017, z - .049], [0, 1, 0], .043, .004)
  if (p.kind === 'gatsby' || p.kind === 'roadster') {
    mascot(m, top, z)
  } else {
    // A radiator thermometer, readable from behind the windscreen.
    m.ring(brass, [0, top + .079, z - .052], [0, 0, 1], .046, .009, 24)
    m.rod(ivory, [0, top + .079, z - .059], [0, top + .079, z - .046], .042, 20)
    m.rod(stop, [0, top + .051, z - .06], [0, top + .089, z - .06], .003)
    sunburst(m, [0, top + .079, z - .046], .038, p.rim)
    if (p.kind === 'ford') {
      m.pipe(black, [[0, base + .118, z + .06], [0, base + .118, z + .123], [.132, base + .132, z + .125],
        [.143, base + .132, z + .177]], .011, 13)
    }
  }
}

function headlight(m: Workshop, [x, h, z]: V, r: number, finish: Skin) {
  const axis: V = [0, 0, 1]
  m.turn(finish, [x, h, z], axis, [
    [.01, -r], [.27 * r, -.967 * r], [.46 * r, -.90 * r], [.681 * r, -.784 * r],
    [.83 * r, -.63 * r], [.944 * r, -.47 * r], [r, -.286 * r], [r, .236 * r],
    [.995 * r, .28 * r], [.934 * r, .36 * r], [.82 * r, .37 * r],
  ], 40)
  m.ring(nickel, [x, h, z + .35 * r], axis, .913 * r, .013, 40, 8)
  m.ring(steel, [x, h, z + .179 * r], axis, 1.001 * r, .004, 40, 5)
  m.box(nickel, [x, h - r, z + .228 * r], [.03, .026, .046], .008)
  // Prismatic glass: 16 cylindrical flutes pressed into a convex lens. The
  // changing normal of each prism carries a distinct moving reflection.
  const louvres = Array.from({ length: 65 }, (_, i) => (i / 32 - 1) * .998)
  const lensRows = Array.from({ length: 13 }, (_, j) => louvres.map((u, i): V => {
    const v = (j / 6 - 1) * Math.sqrt(1 - u * u)
    const k = 1 - u * u - v * v
    const flute = [0, .013, .017, .013][i % 4]
    return [x + .867 * r * u, h + .867 * r * v, z + r * (.35 + .176 * k + flute)]
  }))
  m.panel(lens, lensRows, false, (i, j) =>
    (.95 - .23 * louvres[i] ** 2 - .21 * (j / 6 - 1) ** 2) * (i % 4 ? 1 : .76))
}

function lamps(m: Workshop, p: Car) {
  const { z, height: h, radius: r, offset } = headlampMount(p)
  m.rod(nickel, [-p.track, h - .126, z], [p.track, h - .126, z], .018)
  for (const s of sides) {
    const x = s * offset
    const finish = p.kind === 'taxi' || p.kind === 'ford' ? black : nickel
    m.rod(steel, [x, h - .128, z], [s * p.track, p.radius * 2.13, p.front], .026)
    headlight(m, [x, h, z], r, finish)
    if (p.kind === 'gatsby' || (p.kind === 'coupe' && s > 0)) {
      const cx = s * (p.body * .595 + .092)
      const y = h - .261
      m.rod(nickel, [cx, h - .126, z], [cx, y, z], .015)
      m.turn(nickel, [cx, y, z], [0, 0, 1], [[.024, -.216], [.025, -.043], [.034, .043],
        [.046, .087], [.068, .12], [.083, .13], [.082, .14], [.072, .139], [.042, .116]], 24)
      m.rod(shade, [cx, y, z + .1], [cx, y, z + .117], .053, 22)
    }
    const tail = -p.length / 2 + .343
    m.rod(steel, [s * p.track, p.step, tail - .068], [s * p.track, p.floor + .127, tail], .014)
    m.rod(nickel, [s * p.track, p.floor + .127, tail], [s * p.track, p.floor + .127, tail - .072], .067, 16)
    m.oval(stop, [s * p.track, p.floor + .127, tail - .072], [.058, .058, .029], 20)
    m.ring(brass, [s * p.track, p.floor + .127, tail - .073], [0, 0, 1], .06, .005)
    m.ring(stop, [s * p.track, p.floor + .127, tail - .096], [0, 0, 1], .034, .004)
    if (p.kind === 'gatsby' || p.kind === 'roadster') {
      const x = s * (p.body + .032)
      const y = p.waist + .095
      m.rod(nickel, [s * p.body * .88, y - .096, p.screen], [x, y, p.screen], .013)
      m.rod(nickel, [x, y, p.screen - .072], [x, y, p.screen + .038], .035, 12, .054)
      m.oval(lens, [x, y, p.screen + .04], [.044, .044, .021])
    }
  }
}

function doors(m: Workshop, p: Car) {
  const w = p.body
  const y = p.waist
  const base = p.floor - .034
  const end = p.screen + .012
  const mid = (end + p.back) / 2
  const length = end - p.back
  m.box(shade, [0, p.floor - .036, mid], [w * 1.91, .094, length])
  for (const s of sides) {
    const section = [
      [w - .078, base], [w - .022, base], [w - .007, base + .015],
      [w, base + .039], [w + .003, base + .139], [w + .004, y - .292], [w, y - .091],
      [w - .004, y - .043], [w - .011, y - .022], [w - .018, y - .012],
      [w - .028, y - .004], [w - .043, y], [w - .088, y],
    ]
    m.panel(p.paint, [p.back, end].map(z => section.map(([x, y]): V => [s * x, y, z])), s < 0,
      i => [.51, .69, .86, .94][i] ?? 1)
    m.box(p.hide, [s * (w - .061), (base + y) / 2, mid], [.06, y - base, length], .025)
    m.box(nickel, [s * w, y - .068, mid], [.018, .019, length], .006)
    m.box(p.stripe, [s * w, y - .091, mid], [.012, .008, length])
    m.box(nickel, [s * w, base + .054, mid], [.023, .028, length], .008)
    m.box(p.stripe, [s * (w + .002), base + .078, mid], [.012, .006, length])
    if (p.kind === 'taxi') {
      const count = Math.round(length / .056)
      const dx = length / count
      m.box(black, [s * w, y - .159, mid], [.015, .126, length])
      for (let i = 0; i < count; i++) {
        m.box(ivory, [s * (w + .009), y - .159 + (i % 2 ? .028 : -.028), p.back + (i + .5) * dx],
          [.006, .056, dx])
      }
    }
    p.rows.forEach((seat, i) => {
      const aft = seat - .382
      const fore = i ? p.rows[i - 1] - .403 : p.screen - .094
      const x = s * (w + .005)
      m.pipe(shade, [
        [s * (w - .008), y - .031, aft], [x, y - .32, aft], [x, base + .116, aft + .034],
        [x, base + .088, aft + .147], [x, base + .088, fore - .112],
        [x, base + .119, fore - .013], [x, y - .307, fore], [s * (w - .008), y - .031, fore],
      ], .004, 32, 5)
      const h = y - (p.kind === 'taxi' ? .271 : .153)
      m.rod(nickel, [x, h, aft + .109], [x + s * .042, h, aft + .109], .027, 16, .019)
      m.pipe(nickel, [[x + s * .041, h, aft + .099], [x + s * .049, h + .006, aft + .145],
        [x + s * .053, h, aft + .191], [x + s * .04, h - .009, aft + .232]], .012, 11, 8)
      m.rod(brass, [x - s * .004, h - .051, aft + .109], [x + s * .009, h - .051, aft + .109], .012, 12)
      m.box(shade, [x + s * .009, h - .052, aft + .109], [.003, .014, .004])
      for (const dy of [.21, .43]) {
        m.box(nickel, [x, y - dy, fore], [.023, .058, .026])
        m.rod(steel, [x + s * .01, y - dy - .036, fore], [x + s * .01, y - dy + .036, fore], .01, 9)
      }
      if (p.kind === 'gatsby' && i === 0) {
        const cy = y - .266
        const cz = seat + .192
        m.rod(brass, [x, cy, cz], [x + s * .009, cy, cz], .059, 24)
        m.rod(p.stripe, [x + s * .008, cy, cz], [x + s * .011, cy, cz], .053, 24)
        letters(m, brass, 'JG', [x + s * .012, cy, cz], .036, [0, 0, -s])
        for (const t of sides) m.rod(p.stripe, [x, cy, cz + t * .059], [x, cy, cz + t * .197], .005, 6, .001)
      }
    })
  }
}

function luggage(m: Workshop) {
  // The touring car carries a steamer trunk, a smaller valise and a round
  // hat-box. Keeping them separate preserves the irregular stack in silhouette.
  const z = -2.535
  for (const s of sides) {
    m.rod(nickel, [s * .497, .579, z + .49], [s * .497, .579, z - .278], .024)
    m.rod(steel, [s * .479, .383, z + .146], [s * .479, .579, z - .274], .021)
  }
  m.box(bronze, [0, .602, z], [1.139, .036, .529], .013)
  m.box(leather, [0, .813, z], [1.09, .39, .461], .04)
  m.box(strap, [0, .946, z], [1.092, .021, .465], .008)
  m.box(leather, [0, .988, z], [1.096, .081, .469], .032)
  for (const s of sides) {
    m.box(strap, [s * .343, .827, z - .229], [.058, .392, .021])
    m.box(strap, [s * .343, 1.027, z], [.058, .013, .458])
    m.box(brass, [s * .343, .889, z - .246], [.075, .074, .015], .006)
    m.box(strap, [s * .343, .889, z - .254], [.056, .051, .009])
    m.rod(brass, [s * .343, .922, z - .261], [s * .343, .871, z - .261], .004)
    m.box(brass, [s * .504, .656, z - .216], [.082, .068, .041], .016)
    m.box(brass, [s * .507, .992, z - .219], [.086, .069, .047], .019)
    for (const t of sides) {
      stitches(m, 27, u => [s * .343 + t * .022, .646 + u * .367, z - .24])
      m.rod(steel, [s * .504, .992 + .016 * t, z - .241], [s * .504, .992 + .016 * t, z - .247], .005)
    }
    for (let i = 0; i < 6; i++) {
      const y = .683 + .026 * i
      m.rod(shade, [s * .343, y, z - .237], [s * .343, y, z - .242], .004)
    }
  }
  m.pipe(strap, [[-.115, .83, z - .229], [-.097, .855, z - .277],
    [.097, .855, z - .277], [.115, .83, z - .229]], .014)
  letters(m, brass, 'JG', [0, .737, z - .232], .055, -1)
  m.rod(satin(0xc18950), [.252, 1.027, z], [.252, 1.246, z], .206, 44)
  m.rod(strap, [.252, 1.21, z], [.252, 1.249, z], .214, 44)
  m.ring(leather, [.252, 1.053, z], [0, 1, 0], .206, .006, 40)
  m.ring(brass, [.252, 1.244, z], [0, 1, 0], .214, .005, 40)
  m.box(brass, [.252, 1.209, z - .214], [.051, .064, .017], .007)
  m.box(leather, [-.244, 1.133, z], [.413, .215, .351], .024)
  m.box(strap, [-.244, 1.181, z], [.418, .015, .359])
  m.box(brass, [-.244, 1.164, z - .186], [.064, .061, .019], .008)
  m.pipe(strap, [[-.359, 1.233, z], [-.318, 1.281, z], [-.16, 1.281, z], [-.126, 1.233, z]], .011)
}

function rearDeck(m: Workshop, p: Car) {
  const w = p.body
  const y = p.waist
  const stations: V[] = [[p.back, w, y + .012]]
  if (p.kind === 'roadster' || p.kind === 'coupe') {
    const start = p.kind === 'coupe' ? p.back - .32 : p.back - .147
    const end = -p.length / 2 + (p.kind === 'coupe' ? .503 : .332)
    stations.push([start, w, y + .01], [start * .53 + end * .47, w * .937, y - .052],
      [end + .105, w * .803, y - .157], [end, w * .719, y - .241])
    for (const s of sides) {
      m.pipe(nickel, stations.slice(1).map(([z, b, h]) => [s * b * .4, h - .008, z]), .008, 24)
      m.pipe(p.stripe, stations.map(([z, b, h]) => [s * b, h - .179, z]), .006, 24)
      m.rod(nickel, [s * .172, y + .011, start], [s * .172, y + .006, start - .112], .014, 12)
      for (const dz of [.041, .075]) {
        m.rod(steel, [s * .172, y + .018, start - dz], [s * .172, y + .026, start - dz], .005, 6)
      }
    }
    m.rod(nickel, [-.087, y - .29, end - .014], [.087, y - .29, end - .014], .014)
    sunburst(m, [0, y - .355, end - .001], .151, p.rim, -1)
  } else {
    const end = p.kind === 'gatsby' ? -2.251 : p.kind === 'ford' ? -1.585 : -1.914
    stations.push([end + .083, w * .996, y], [end, w * .934, y - .047])
    if (p.kind === 'gatsby') luggage(m)
    if (p.kind === 'taxi') {
      m.box(black, [0, .764, -2.06], [.941, .482, .35], .03)
      m.box(matte(0x38342d), [0, .943, -2.06], [.954, .071, .366], .025)
      for (const s of sides) m.box(brass, [s * .343, .913, -2.248], [.058, .088, .018])
    }
  }
  shell(m, p.paint, p.floor - .034, stations.reverse())
}

export const motorcar = library((kind: CarKind) => {
  const m = new Workshop()
  const p = design(kind)
  chassis(m, p)
  doors(m, p)
  bonnet(m, p)
  radiator(m, p)
  lamps(m, p)
  rearDeck(m, p)
  cabin(m, p)
  return m.build(kind)
})
