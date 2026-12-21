import { brass, bronze, dial, gilt, ivory, paint, satinwood, silver, tone } from './finishes.ts'
import { leaf, screw, shell } from './ornament.ts'
import { mix, model, pi, radial, sequence, signs, type P, type Workshop, type XY } from './workshop.ts'

const japan = paint('lacquer', 0x151313)
const sharps = paint('lacquer', 0x0e0d0d)
const felt = paint('batiste', 0xa8292a)

/** Bent rim, from the treble cheek round the tail to the bass cheek. */
function rim(scale = 1): XY[] {
  const plan: XY[] = [[.774, .663], [.774, .321]]
  function bend(p: XY, q: XY, end: XY) {
    const start = plan[plan.length - 1]
    for (let i = 1; i <= 16; i++) {
      const t = i / 16, u = 1 - t
      const axis = (k: number) => u ** 3 * start[k] + 3 * u * t * (u * p[k] + t * q[k]) + t ** 3 * end[k]
      plan.push([axis(0), axis(1)])
    }
  }
  bend([.774, -.026], [.419, .037], [.333, -.37])
  bend([.235, -.84], [.126, -1], [-.306, -1])
  bend([-.631, -1], [-.774, -.881], [-.774, -.657])
  plan.push([-.774, .663])
  return plan.map(([x, z]) => [x * scale, z * scale])
}

function casework(m: Workshop) {
  const plan = rim()
  m.mould(japan, [0, 0, 0], [[.539, rim(.964)], [.55, plan], [.615, plan]])
  // Return the rim down the inside. The soundboard is recessed inside the
  // resulting well; the raised lid is a second copy of the actual silhouette.
  m.mould(japan, [0, 0, 0], [
    [.607, plan], [.88, plan], [.893, rim(.986)], [.893, rim(.916)], [.88, rim(.904)], [.625, rim(.904)],
  ], false)
  m.outline(brass, [0, .864, 0], plan, .0024)
  m.outline(brass, [0, .894, 0], rim(.93), .0024)
  m.outline(japan, [0, .563, 0], rim(.994), .0063, 8)
  m.face(satinwood, [0, .683, 0], rim(.923), false, (x, z) => [z * .8, x * 1.6])
  const support = .535
  const offset = (s: number) => rim(s).map<XY>(([x, z]) => [x + .769, z])
  m.at([-.769, .918, 0], [0, 0, support], () => {
    m.mould(japan, [0, 0, 0], [
      [-.02, offset(.99)], [-.013, offset(1)], [.014, offset(1)], [.022, offset(.99)],
    ])
    m.outline(brass, [0, -.021, 0], offset(.961), .0022)
    m.outline(blackwood, [0, -.021, 0], offset(.922), .004, 7)
    m.block(japan, [.769, .034, .51], [1.517, .021, .292], .006)
    m.rod(gilt, [.03, .026, .654], [1.51, .026, .654], .004)
    for (const x of [.136, .548, .998, 1.414]) {
      m.block(brass, [x, .045, .634], [.088, .002, .041], .0006)
      for (const s of signs) screw(m, [x + s * .026, .046, .632], .005)
      for (let i = -2; i <= 2; i++) {
        const dx = x + i * .017
        m.rod(i % 2 ? bronze : gilt, [dx - .008, .04, .653], [dx + .008, .04, .653], .006)
      }
    }
  })
  for (const z of [-.567, -.019, .52]) {
    m.rod(bronze, [-.772, .909, z - .068], [-.772, .909, z + .068], .007)
    for (let i = -2; i <= 2; i++) {
      const dz = z + i * .025
      m.rod(brass, [-.772, .909, dz - .0115], [-.772, .909, dz + .0115], .01, .01, 12)
    }
    m.block(gilt, [-.758, .899, z], [.036, .026, .075], .003)
    m.at([-.775, .865, z], [0, 0, pi / 2], () => {
      m.block(brass, [0, 0, 0], [.074, .003, .093], .001)
      for (const s of signs) screw(m, [-.014, .002, s * .028], .006, bronze)
    })
  }
  const end: P = [-.769 + 1.399 * Math.cos(support), .903 + 1.399 * Math.sin(support), .227]
  m.block(blackwood, [.687, .853, .227], [.091, .048, .077], .005)
  m.rod(japan, [.68, .857, .227], end, .016, .012, 16)
  m.bead(gilt, end, .019, 12, 6)
  for (const s of signs) screw(m, [.687, .877, .227 + .025 * s], .0065)
}

const blackwood = paint('veneer', 0x281a18)
function harp(m: Workshop) {
  m.block(brass, [0, .748, .47], [1.32, .052, .184], .011)
  m.block(gilt, [0, .776, .558], [1.295, .008, .011], .002)
  m.block(felt, [0, .783, .429], [1.287, .018, .021])
  // Graduated unisons: wound singles in the bass, pairs in the tenor and
  // three plain steel wires per treble note. Each has a square tuning head.
  for (let i = 0; i < 88; i++) {
    const t = i / 87, bass = i < 21
    const start = mix(-.634, .616, t)
    const x = bass ? mix(-.555, -.232, t * 4) : mix(-.475, .419, t)
    const z = bass ? -.736 + .19 * t : -.718 + .73 * t ** 1.35
    const y = bass ? .806 : .777
    const copies = i < 13 ? 1 : i < 27 ? 2 : 3
    for (let k = 0; k < copies; k++) {
      const dx = (k - .5 * (copies - 1)) * .0039
      const pos = .476 + .025 * k + .009 * (i % 2)
      m.turn(bronze, [start + dx, y, pos], [
        [-.034, .0037], [.004, .0037], [.006, .0028],
      ], 6, 1, false)
      m.block(silver, [start + dx, y + .009, pos], [.005, .008, .005])
      const r = bass ? .00128 : .0007
      m.rod(bass ? brass : silver, [start + dx, y, pos], [x + dx, y, z], r, r, 5)
    }
    m.disc(bronze, [x, y - .006, z], .004, .028, 7)
  }
  // Cast plate, curved bridges, plate screws and individual raised dampers.
  m.tube(brass, [[-.657, .774, .52], [-.647, .74, -.666], [-.53, .749, -.79],
    [-.177, .755, -.79], [.134, .739, -.57], [.34, .731, -.124],
    [.619, .736, .297], [.632, .778, .484]], .027, 9)
  m.tube(blackwood, sequence<P>(27, i => {
    const t = i / 26
    return [mix(-.479, .424, t), .757, -.718 + .73 * t ** 1.35]
  }), .02, 12)
  m.tube(blackwood, [[-.58, .788, -.75], [-.207, .788, -.685]], .018, 12)
  // Tapered plate webs bed into the curved rim. Keep all but the wound
  // strings under the ironwork and leave the soundboard visible between.
  m.mould(brass, [0, .716, 0], [[0, rim(.871)], [.018, rim(.871)], [.028, rim(.796)], [0, rim(.777)]], false)
  for (const [x, z, end] of [[-.639, -.685, -.547], [-.311, -.745, -.292], [.141, -.533, .026], [.405, -.06, .46]]) {
    m.rod(brass, [x, .826, .434], [end, .817, z], .022, .014, 14)
    m.rod(gilt, [x, .847, .434], [end, .83, z], .003)
    for (const v of [0, .971]) {
      const px = mix(x, end, v), py = .848 - v * .013, pz = mix(.43, z, v)
      m.disc(bronze, [px, py, pz], .014, .011, 12)
      screw(m, [px, py + .005, pz], .01, gilt)
    }
  }
  for (let i = 0; i < 58; i++) {
    const x = -.603 + i * .0161, z = .317 + .055 * i / 58
    m.block(blackwood, [x, .822, z], [.014, .017, .081], .0015)
    m.block(felt, [x, .805, z], [.013, .018, .073])
  }
}

function keyboard(m: Workshop) {
  m.block(japan, [0, .609, .813], [1.54, .123, .371], .012, .023)
  m.block(blackwood, [0, .677, .875], [1.342, .076, .213], .007)
  m.block(japan, [0, .704, .892], [1.365, .013, .197])
  m.rod(brass, [-.751, .57, .998], [.751, .57, .998], .0026)
  const step = .0236
  for (let i = 0; i < 52; i++) {
    const x = (i - 25.5) * step
    const key = tone(ivory, .955 + .045 * Math.sin(8 * i))
    m.block(key, [x, .719, .903], [step - .00072, .022, .194], .0013)
    m.block(tone(key, .79), [x, .705, .994], [step - .001, .018, .009], .00065)
    // Naturals run from A0 through C8. No accidental after B or E.
    if (i !== 51 && i % 7 !== 1 && i % 7 !== 4) {
      m.block(sharps, [x + step / 2, .735, .862], [.0138, .018, .107], .0018, .0035)
    }
  }
  m.block(felt, [0, .737, .814], [1.24, .012, .013])
  for (const s of signs) {
    m.block(japan, [s * .689, .702, .812], [.151, .127, .36], .013, .031)
    m.block(japan, [s * .731, .791, .69], [.073, .201, .222], .014, .025)
    m.block(japan, [s * .73, .719, .882], [.073, .106, .224], .018)
    m.tube(japan, [[s * .732, .744, .96], [s * .732, .77, .876],
      [s * .732, .845, .791], [s * .732, .855, .67]], .037, 9, 10)
    m.rod(brass, [s * .642, .758, .994], [s * .734, .758, .994], .0025)
    m.at([s * .659, .766, .858], [-pi / 2, 0, 0], () =>
      leaf(m, brass, [0, 0, 0], .096, .014, .004 * s))
  }
  m.at([0, .811, .77], [-.121, 0, 0], () => {
    m.block(japan, [0, 0, 0], [1.404, .162, .072], .008)
    m.patch(dial, 1, 1, (u, v) =>
      [mix(-.155, .155, u), mix(-.026, .026, v), .0367, 1, .002 + .996 * u, (.01 + .975 * v) / 3])
    m.rod(gilt, [-.695, .067, .036], [.695, .067, .036], .0025)
    m.block(brass, [0, .067, .037], [.048, .012, .005], .002)
  })
  m.block(japan, [0, .869, .685], [1.442, .049, .184], .009)
}

function rack(m: Workshop) {
  m.block(japan, [0, .903, .634], [1.449, .03, .18], .01)
  m.block(japan, [0, .928, .65], [.814, .028, .124], .005)
  m.rod(brass, [-.405, .943, .701], [.405, .943, .701], .004)
  m.at([0, .927, .612], [-.254, 0, 0], () => {
    m.block(japan, [0, .161, 0], [.704, .032, .022], .005)
    for (const s of signs) {
      m.block(japan, [s * .341, .087, 0], [.024, .172, .022], .004)
      for (let j = 0; j < 3; j++) {
        const x = .073 + j * .098
        m.tube(japan, [[s * x, 0, 0], [s * (x + .02), .039, 0], [s * (x - .023), .111, 0],
          [s * (x + .017), .155, 0]], .009, 7, 9)
        m.tube(japan, [[s * (x + .063), 0, 0], [s * (x + .025), .104, 0], [s * (x + .049), .154, 0]],
          .006, 6, 8)
      }
    }
    m.block(japan, [0, .081, 0], [.049, .165, .021], .006)
    shell(m, [0, .047, .011], .064, brass)
    for (const s of signs) {
      m.tube(brass, [[s * .025, .064, .012], [s * .065, .036, .012],
        [s * .139, .045, .012], [s * .213, .111, .012], [s * .301, .137, .012], [s * .342, .1, .012]],
      [.004, .004, .002, .002, .003, .004], 6, 24)
      for (const y of [.017, .152]) m.at([s * .341, y, .012], [pi / 2, 0, 0], () => screw(m, [0, 0, 0], .006))
    }
  })
}

function leg(m: Workshop, x: number, z: number) {
  m.at([x, .033, z], [0, 0, -pi / 2], () => {
    m.disc(brass, [0, 0, 0], .033, .042, 24)
    m.disc(bronze, [0, 0, 0], .012, .057, 12)
    for (const s of signs) {
      m.hoop(gilt, [0, s * .021, 0], .025, .003, 18)
      m.block(bronze, [-.021, s * .025, 0], [.057, .006, .027], .002)
    }
    screw(m, [0, .029, 0], .009)
  })
  m.turn(brass, [x, 0, z], [[.052, .034], [.066, .037], [.088, .031], [.113, .035]], 12)
  m.turn(japan, [x, 0, z], [
    [.106, .034], [.137, .045], [.159, .033], [.383, .057], [.393, .065],
    [.414, .066], [.436, .053], [.482, .069], [.509, .079], [.546, .078],
  ], 24)
  m.flutes(japan, [x, 0, z], 10, [
    [.159, .033, 0], [.182, .039, .004], [.347, .058, .005], [.382, .058, 0],
  ])
  radial(10, a => {
    const line = (r: number, y: number): P => [x + r * Math.sin(a), y, z + r * Math.cos(a)]
    m.rod(japan, line(.032, .16), line(.054, .374), .003, .007, 5)
  })
  m.hoop(brass, [x, .403, z], .066, .003, 28)
  m.block(japan, [x, .536, z], [.182, .045, .179], .009)
}

function pedals(m: Workshop) {
  m.block(japan, [0, .161, .637], [.29, .046, .103], .011)
  m.block(japan, [0, .513, .619], [.258, .071, .12], .009)
  for (const s of signs) {
    m.tube(japan, [[s * .123, .172, .638], [s * .108, .247, .637],
      [s * .078, .432, .62], [s * .098, .489, .62]], [.015, .019, .013, .023], 8, 10)
    m.rod(brass, [s * .067, .176, .607], [s * .059, .526, .249], .008)
  }
  for (let i = -1; i <= 1; i++) {
    m.rod(brass, [i * .052, .125, .644], [i * .048, .51, .624], .005)
    m.tube(brass, [[i * .052, .148, .644], [i * .055, .105, .67],
      [i * .063, .085, .716], [i * .066, .084, .784]], [.009, .01, .009, .013], 8, 10)
    m.bead(gilt, [i * .066, .085, .808], [.019, .01, .053], 20, 8)
    m.disc(bronze, [i * .052, .134, .644], .012, .018, 12)
    for (let j = -2; j <= 2; j++) {
      m.rod(brass, [i * .066 - .014, .092 - j * j * .0005, .808 + j * .013],
        [i * .066 + .014, .092 - j * j * .0005, .808 + j * .013], .0014)
    }
  }
}

export function piano() {
  return model('Ebony baby grand · Belmont & Sons', m => {
    casework(m)
    harp(m)
    keyboard(m)
    rack(m)
    for (const s of signs) leg(m, .669 * s, .77)
    leg(m, -.305, -.759)
    pedals(m)
  })
}
