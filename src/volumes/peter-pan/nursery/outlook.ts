import {
  AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, Points, PointsMaterial,
} from 'three'
import { brass, bronze, gilt, ivory, paint, tone } from '../../../furniture/finishes'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { tree } from '../../../world/garden'
import { dial } from '../../../world/interiors/heirlooms/bench'
import { canvasMap, group, random, spark } from '../../../world/workshop'
import { build, cornice, enamel, iron, slate, stone, stoneware, stucco } from '../london/atelier'
import { bond, type Opening } from '../london/courses'
import { doorPanel, portico, sashes } from '../london/joinery'
import { roof } from '../london/terrace'
import type { Visit } from '../story'
import { blued, carve, cut, origin, scan, type House } from './workroom'

const { cos, sin } = Math
const pavement = .74 - 30 * .3048

// Turn the London set round to stand in the nursery: the window is 2 m
// east of its front door on the reverse shot. The same cutters make No. 27,
// right down to the lion ring, leaded fanlight and slope of its roof.
function opposite(p: House, snow: boolean, smoke: P[]) {
  const g = p.place('Across the square · supper at No. 27', [-.4, pavement, -18.6])
  const ground: Opening = [1.75, .547, 2.954, 2.068]
  const windows: Opening[] = [], dark: Opening[] = []
  const lit = p.s.late || p.s.light === 'dusk'
  for (const y of [3.724, 6.41, 9.372]) for (const k of [-1, 0, 1]) {
    const pane: Opening = [2.63 * k, y, 1.38, y < 5 ? 1.951 : 1.662]
    if (lit && (k === 0 && y !== 6.41 || k < 0 && y < 8 || k > 0 && y === 6.41)) windows.push(pane)
    else dark.push(pane)
  }
  bond(g, 8.8, 12.022, [[-1.6, 0, 1.94, 2.99], ground, ...windows, ...dark], 0xe3d6bc)
  sashes(g, windows, snow, 'lit')
  sashes(g, dark, snow, 'day')
  sashes(g, [ground], snow, 'clear')
  build(portico(g, -1.6, 27), 'The dinner party · front door', m => doorPanel(m, enamel(0x1d3436)))
  build(g, 'Party wall, pilasters and interiors', m => {
    m.block(tone(stucco, .246), [0, 6, -2.753], [8.8, 12, .11])
    for (const h of [3.462, 6.119, 8.822]) {
      cornice(m, stone, 8.8, h, .03, h < 4 ? .267 : .11)
      m.block(tone(stucco, .527), [0, h - .137, -1.456], [8.689, .118, 2.569])
    }
    for (const k of signs) {
      for (let i = 0; i < 34; ++i) {
        const w = i % 2 ? .269 : .438
        m.block(tone(stone, .904 + .069 * cos(i)), [k * (4.4 - w / 2), .174 + i * .348, .047],
          [w, .34, .176], .01)
      }
      m.block(stoneware, [k * 4.299, 6.01, -3.932], [.188, 12.022, 7.869])
    }
    // Tall dining-room windows left uncurtained. On Friday the silver
    // candelabra are alight; later there is just the empty sideboard.
    m.block(enamel(0x453023), [1.697, .706, -1.4], [3.073, .119, 1.064], .016)
    for (const side of signs) {
      m.turn(brass, [1.697 + .747 * side, .771, -1.054], [[0, .091], [.066, .072], [.094, .044],
        [.339, .032], [.368, .057], [.383, .024]], 13)
      for (let j = -1; j <= 1; j++) {
        const x = 1.697 + .747 * side + j * .196
        m.rod(brass, [1.697 + .747 * side, 1.075, -1.054], [x, 1.199, -1.054], .014)
        m.disc(ivory, [x, 1.313, -1.054], .019, .24)
        if (lit) m.bead(paint('filament', 0xffcb83), [x, 1.464, -1.054], [.024, .046, .024])
      }
    }
    for (const [x, y] of dark) {
      m.block(enamel(0x523b2c), [x + .144, y + .102, -1.311], [.912, .068, .598], .006)
      m.turn(enamel(0x7e9988), [x + .329, y + .136, -1.263], [[0, .086], [.137, .146], [.263, .084], [.418, .064]], 14)
      for (let k = -2; k <= 2; k++) {
        m.rod(iron, [x + .329, y + .536, -1.263], [x + .329 + .092 * k, y + .864, -1.25], .005)
        m.bead(enamel(0xe1c3ac), [x + .329 + .092 * k, y + .864, -1.25], .054, 9, 5)
      }
    }
  })
  roof(g, 8.8, 12.022, 7.86, smoke, snow)
}

function mews(p: House, snow: boolean, smoke: P[]) {
  const randomWindow = random(974)
  for (const side of signs) for (let i = 0; i < 3; i++) {
    const x = -.4 + side * (7.924 + 7.046 * i), z = -18.754 - 1.56 * i
    const row = p.place('The mews · sashes, parapets and slate ridges', [x, pavement, z])
    const h = 11.493 - ((side + i + 1) % 3 === 0 ? 2.526 : .03)
    const lit: Opening[] = [], dark: Opening[] = []
    for (const y of [1.041, 3.692, 6.348, 8.967]) {
      if (y + 2 > h) break
      for (const j of [-1, 0, 1]) {
        const list = p.s.late && randomWindow() < .397 ? lit : dark
        list.push([j * 2.065, y, 1.22, 1.652])
      }
    }
    bond(row, 7.044, h, [...lit, ...dark], side < 0 ? 0xd1a289 : 0xe4c7a3, i ? 'limestone' : 'brick')
    sashes(row, lit, snow, 'lit')
    sashes(row, dark, snow)
    build(row, 'Deep reveals · zinc pipe and limestone bands', m => {
      for (const y of [3.056, 5.89, 8.571]) m.block(stone, [0, y, .049], [7.057, .121, .15], .009)
      m.block(tone(stucco, .22), [0, h / 2, -1.039], [7.043, h, .19])
      for (const end of signs) m.block(stoneware, [end * 3.429, h / 2, -3.444], [.17, h, 6.896])
      m.rod(iron, [-3.244, 0, .122], [-3.244, h - .086, .122], .058)
      for (let j = 0; j < h; ++j) {
        m.disc(iron, [-3.244, j, .122], .074, .056, 12)
        m.block(iron, [-3.244, j, .071], [.191, .041, .093])
      }
      if (snow) m.block(stucco, [0, h, .115], [7.04, .042, .278], .014)
    })
    roof(row, 7.046, h, 6.884, smoke, snow)
  }
}

/** This is Peter's recollection, not the house across from No. 27. In
 * the break in the terrace there is a walled garden and a dark villa. */
function remembered(p: House, smoke: P[]) {
  const villa = p.place('A different childhood · lights behind the plane tree', [0, pavement, -29])
  const windows: Opening[] = []
  for (const sill of [.751, 3.511, 6.389]) {
    windows.push([-2.29, sill, 1.571, 1.774], [2.29, sill, 1.571, 1.774])
  }
  bond(villa, 9.293, 9.378, windows, 0x988d97, 'limestone')
  sashes(villa, windows, false, 'day')
  build(villa, 'Night shutters and pilasters', m => {
    m.block(tone(stucco, .117), [0, 4.608, -1.24], [9.242, 9.288, .185])
    for (const x of [-3.924, -.671, .671, 3.924]) {
      m.block(stone, [x, 4.573, .06], [.349, 9.114, .106], .012)
      m.block(marbleCap, [x, 9.054, .088], [.448, .211, .177], .016)
    }
  })
  roof(villa, 9.293, 9.378, 5.974, smoke, false)
  const foot = p.place('Walled garden · flint coping', [-.4, pavement, -18.84])
  bond(foot, 8.793, 2.074, [], 0xbd9384)
  build(foot, 'Gable of a locked gate', m => {
    for (const side of signs) {
      m.block(stone, [0, 1.696 + .327 * side, 0], [8.842, .143, .436], .016)
      m.block(stone, [side * 1.43, 1.307, 0], [.56, 2.731, .625], .029)
      m.bead(stone, [side * 1.43, 2.831, 0], .21, 13, 7)
    }
    for (let j = -10; j <= 10; j++) {
      m.block(iron, [j * .103, 1.078, .261], [.098, 2.164, .077], .006)
      m.turn(iron, [j * .103, 2.123, .261], [[0, .016], [.263, .016], [.289, .04], [.394, 0]], 8)
    }
  })
  tree(foot, 2.96, -4.6, 11.03)
}
const marbleCap = tone(stone, .723)

function steeple(p: House) {
  const g = p.place('The parish church · skeleton clock and spire', [-4.48, pavement, -45.1])
  build(g, 'Stone belfry · quatrefoil lantern', m => {
    m.block(stoneware, [0, 6.92, 0], [4.57, 13.84, 4.57])
    m.block(stone, [0, 15.704, 0], [4.22, 3.744, 4.22])
    for (const y of [13.351, 13.767, 17.502, 17.81]) m.block(stone, [0, y, 0], [4.832, .26, 4.832], .04)
    for (const k of signs) for (const j of signs) {
      const corner: P = [2.13 * k, 0, 2.13 * j]
      m.turn(stone, corner, [[13.021, .333], [17.92, .321], [18.262, .272],
        [18.324, .317], [19.204, .124], [19.579, 0]], 8)
    }
    radial(4, a => m.at(origin, [0, a, 0], () => {
      for (let i = -2; i <= 2; ++i) {
        const x = .674 * i
        m.block(iron, [x, 12.102, 2.339], [.592, 1.988, .174], .045)
        for (let j = 0; j < 13; ++j) {
          m.at([x, 11.206 + .149 * j, 2.482], [.369, 0, 0],
            () => m.block(slate, origin, [.591, .044, .296]))
        }
      }
    }))
    m.turn(stone, origin, [[17.769, 2.257], [18.283, 2.19], [18.382, 2.328], [19.134, 1.852]], 8)
    m.turn(slate, origin, [[19.123, 2.111], [20.057, 1.711], [26.671, .091]], 8)
    radial(8, a => {
      m.rod(iron, [2.111 * sin(a), 19.124, 2.111 * cos(a)], [.091 * sin(a), 26.671, .091 * cos(a)], .043)
    })
    m.disc(brass, [0, 27.079, 0], .051, 1.751)
    m.bead(gilt, [0, 26.69, 0], .175, 16, 9)
    m.block(gilt, [0, 27.401, 0], [.86, .086, .086])
  })
  carve(g, m => {
    dial(m, [0, 15.66, 2.195], 1.41, p.s.late ? 7 : 4, p.s.late ? 24 : 16)
    m.at([0, 15.66, 2.195], front, () => m.hoop(bronze, origin, 1.464, .089, 48))
  })
}

function streetLight(m: Workshop) {
  m.turn(blued, origin, [[0, .153], [.059, .167], [.184, .126], [.726, .097], [.751, .129],
    [.873, .086], [2.734, .038], [2.819, .074], [2.871, .062], [2.933, .147]], 14)
  m.flutes(blued, origin, 9, [[.881, .086, 0], [.904, .088, .011], [2.681, .046, .006], [2.722, .042, 0]])
  m.rod(blued, [-.336, 2.468, 0], [.336, 2.468, 0], .024)
  m.turn(paint('glass', 0xf8d692), origin, [[2.926, .147], [3.491, .26]], 6)
  m.turn(blued, origin, [[3.49, .292], [3.515, .311], [3.681, .094], [3.709, .109],
    [3.741, .062], [3.806, 0]], 6)
  radial(6, a => m.rod(blued, [.147 * sin(a), 2.926, .147 * cos(a)],
    [.26 * sin(a), 3.492, .26 * cos(a)], .012))
}

function street(p: House, snow: boolean) {
  const g = p.place('Thirty feet down · pavement outside the door', [0, pavement, 0])
  const rng = random(498)
  carve(g, m => {
    m.block(cut(0x403933), [0, -.242, -12], [95, .222, 18])
    for (const z of [-17.076, -5.929]) {
      m.block(cut(0x877e73), [0, -.116, z], [92, .214, 3.29])
      for (let i = -25; i < 26; ++i) for (let row = 0; row < 4; row++) {
        const x = i * 1.29 + (row % 2 ? .645 : 0)
        const c = tone(cut(snow ? 0xe1e9e8 : 0xafa28d), .861 + rng() * .19)
        m.block(c, [x, -.047, z + (row - 1.5) * .816], [1.285, .094, .812], .005)
      }
    }
  }, scan('paving', 0xfff9ed, 1.432, snow ? .035 : .201))
  carve(g, m => {
    m.block(cut(0xceb398), [0, 4.091, -4.26], [25.51, 8.618, .513])
    // Nothing projects under the actual measuring line.
    for (const k of signs) {
      m.block(cut(), [k * 1.942, 4.382, -4.438], [.33, 8.748, .498])
      for (const h of [2.86, 5.957, 8.56]) {
        m.block(cut(), [k * 6.479, h, -4.512], [8.71, .156, .257], .009)
      }
    }
  }, scan('brick', 0xe5b793, .965))
  for (const k of signs) {
    for (let i = -2; i <= 2; i++) {
      const x = 3.652 + 10.03 * i + 1.373 * k, z = -11.482 + k * 4.152
      p.stamp(g, 'Gas lanterns · the square', [x, 0, z], origin, streetLight)
      if (p.s.late) {
        carve(g, m => m.bead(paint('filament', 0xffd496), [x, 3.18, z], [.071, .131, .071], 15, 7))
        spark(g, x, 3.206, z, 0xffbf7e, 1.1, .356)
        if (!i && k > 0) p.s.lightAt(x, pavement + 3.192, z, 0xffb768, 18, 5.9).name = 'Street gas'
      }
    }
  }
  if (!snow) {
    tree(g, -8.86, -14.87, 9.526)
    tree(g, 8.81, -15.02, 8.237)
    tree(g, 16.411, -8.13, 9.83, true)
  } else {
    for (const k of signs) for (let i = 0; i < 3; i++) {
      p.stamp(g, 'Pollards · bare limbs', [(6.3 + 5.619 * i) * k, 0, i === 1 ? -7.26 : -15.52],
        [0, 1.12 * i, 0], pollard, [1, 1.13 - i * .128, 1], 1, scan('bark', 0x9b866c, 1.43))
    }
  }
}

function pollard(m: Workshop) {
  const rng = random(1969)
  const wood = cut()
  m.tube(wood, [[0, 0, 0], [.073, .44, 0], [-.143, 1.308, .085], [0, 4.152, 0]],
    [.324, .209, .171, .145], 13, 22)
  radial(7, a => {
    const end: P = [1.611 * sin(a), 5.285 + 2.966 * rng(), 1.511 * cos(a)]
    m.tube(wood, [[0, 3.431, 0], [.396 * sin(a), 4.291, .312 * cos(a)],
      [1.124 * sin(a), 4.817, .924 * cos(a)], end], [.121, .095, .073, .049], 9, 12)
    m.bead(wood, end, [.101, .122, .113])
    for (let i = 0; i < 11; ++i) {
      const b = a + rng() * 4 - 2, r = .29 + 1.18 * rng()
      const tip: P = [end[0] + r * sin(b), end[1] + .31 + rng() * 1.431, end[2] + r * cos(b)]
      m.rod(wood, end, tip, .032, .013)
      for (let j = 0; j < 3; ++j) {
        const c = b + .56 * j
        m.rod(wood, tip, [tip[0] + .313 * sin(c), tip[1] + .211 + .563 * rng(), tip[2] + .313 * cos(c)], .014, .002, 5)
      }
    }
  })
}

function nest(p: House) {
  const g = p.place('Under the eaves · a good place to hear a story', [1.43, 3.027, -4.793])
  const rng = random(627)
  carve(g, m => {
    m.block(cut(), [0, .057, .049], [.64, .064, .297], .014)
    for (let i = 0; i < 108; ++i) {
      const a = i * 2.397, y = (i + 1) / 109, r = .124 * Math.sqrt(y)
      m.bead(tone(cut(0xaf855c), .707 + rng() * .49), [r * sin(a), .076 + .117 * y, .056 + r * cos(a)],
        [.023, .014, .023], 7, 5)
    }
    for (let i = 0; i < 32; ++i) {
      const theta = rng() * tau
      m.tube(tone(cut(0xc6a164), .771 + .29 * rng()), sequence(11, j => {
        const a = theta + j * .152, r = .088 + .033 * rng()
        return [r * sin(a), .151 + .043 * rng(), .051 + r * cos(a)]
      }), .0027, 5)
    }
    for (let i = -1; i <= 1; ++i) m.bead(ivory, [i * .034, .172, .046 + i * i * .013],
      [.014, .018, .014], 11, 7)
  }, scan('earth', 0xffddbb, .34))
}

/** The sky in an interior has no automatic stars. Put them outside the
 * houses in world space, plus thin plumes from the actual chimney pots. */
function air(p: House, smoke: P[], snow: boolean) {
  const rng = random(633)
  const haze = canvasMap(64, 64, c => {
    const grad = c.createRadialGradient(32, 32, 0, 32, 32, 32)
    grad.addColorStop(0, '#ffffffdb')
    grad.addColorStop(.54, '#ffffff4f')
    grad.addColorStop(1, '#ffffff00')
    c.fillStyle = grad
    c.fillRect(0, 0, 64, 64)
  })
  const steam = new Float32BufferAttribute(new Float32Array(smoke.length * 19 * 3), 3)
  const shape = new BufferGeometry().setAttribute('position', steam)
  const soot = new Points(shape, new PointsMaterial({ name: 'Sea coal', color: 0x898386, map: haze,
    transparent: true, opacity: .169, depthWrite: false, size: 1.318 }))
  soot.name = 'Plumes above the chimney pots'
  soot.frustumCulled = false
  p.s.live.add(soot)
  p.s.ticks.push(t => {
    smoke.forEach(([x, y, z], i) => {
      for (let j = 0; j < 19; ++j) {
        const h = ((j + i * .19) / 19 + t * .139) % 1
        steam.setXYZ(i * 19 + j, x + 2.83 * h ** 1.3 + .219 * sin(8 * h + i), y + h * 3.028,
          z - .389 * sin(4 * h + i))
      }
    })
    steam.needsUpdate = true
  })
  if (p.s.late) {
    for (let i = 0; i < 4; ++i) {
      const vertices: number[] = []
      for (let j = 0; j < 489; ++j) {
        const a = (rng() - .5) * pi, h = .109 + .816 * rng()
        vertices.push(166 * sin(a) * cos(h), 166 * sin(h), -166 * cos(a) * cos(h))
      }
      const stars = new Points(new BufferGeometry().setAttribute('position', new Float32BufferAttribute(vertices, 3)),
        new PointsMaterial({ size: 1.86 + .524 * i, sizeAttenuation: false, map: haze, transparent: true,
          blending: AdditiveBlending, color: new Color(i % 2 ? 0xcfedff : 0xffebc2).multiplyScalar(1.648),
          fog: false, depthWrite: false }))
      stars.name = 'Peppered with stars'
      p.s.live.add(stars)
      p.s.ticks.push(t => { stars.material.opacity = .752 + .234 * sin(t * (1 + i) + 4.7 * i) })
    }
  }
  if (snow) {
    const fall = group(p.s.live, 0, 0, -12)
    fall.name = 'Light snow beyond the bay'
    const seeds = sequence(318, () => [32 * rng() - 16, 17 * rng() - 8, -5.3 + 11 * rng()])
    const flakes = new Float32BufferAttribute(new Float32Array(seeds.length * 3), 3)
    const flurry = new Points(new BufferGeometry().setAttribute('position', flakes),
      new PointsMaterial({ color: 0xecf4ff, size: .052, map: haze, opacity: .73, transparent: true, depthWrite: false }))
    flurry.frustumCulled = false
    fall.add(flurry)
    p.s.ticks.push(t => {
      seeds.forEach(([x, y, z], i) => flakes.setXYZ(i, x + sin(t * .72 + i) * .371,
        8 - ((y + 8 + t * .693) % 16.4), z + .113 * sin(2 * t + y)))
      flakes.needsUpdate = true
    })
  }
}

export function outlook(p: House, v: Visit) {
  const snow = v.chapter === 3 || v.chapter === 2 && v.start >= 19
  const smoke: P[] = []
  if (v.beat === 'barred') remembered(p, smoke)
  else opposite(p, snow, smoke)
  mews(p, snow, smoke)
  street(p, snow)
  steeple(p)
  nest(p)
  air(p, smoke, snow)
}
