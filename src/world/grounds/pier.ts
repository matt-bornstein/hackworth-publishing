import * as T from 'three'
import { paint } from '../../furniture/finishes'
import { model, oval, sequence, signs, tau, type P, type Sample, type Workshop } from '../../furniture/workshop'
import { half, material, mesh, random, surface } from '../workshop'
import { belayingTurns, dockLines, railRope } from './pier-rope'

// Use the joinery workshop as a single vertex-colour batch for each finish.
// The dock keeps the estate's weather-sensitive pier material on the timbers.
const wood = paint('satin', 0xd1bd9b)
const pale = paint('satin', 0xe0d2b8)
const iron = paint('satin', 0x5d635e)
const bronze = paint('satin', 0x85572b)
const oxide = paint('satin', 0x474035)
const { abs, cos, exp, sin, sqrt } = Math
const { smoothstep } = T.MathUtils
const pileX = 1.163
const spacing = 1.521
const cant = random(5268)

// The texture contains nine vertical boards. Take one cut per physical board,
// aligning the two rows of ironwork with the fixing marks in the timber.
function plank(index: number) {
  const rng = random(1729 + index * 357)
  const z = .061 - index * .246
  const top = .0295 + cant() * .003
  const slope = cant() * .004
  const phase = rng() * tau
  const swatch = ((index * 7) % 9) / 9
  const knot = rng() * 1.35 - .675
  const heart = (rng() - .5) * .096
  const knotted = index % 3 !== 2
  const split = index % 5 !== 2
  const check = (index % 7 - 3) * .015
  const end = rng() > .5 ? 1 : -1
  const length = .372 + rng() * .551
  const colour = index % 4 ? wood : pale
  const halfLength = 1.2425 - .003 * rng()
  const bruise = .755 * sin(phase * 2)
  const shade = .947 + .109 * rng()

  // Each checked board has a real V-shaped split widening toward one end.
  // Put the extra rows just at the split, knot, rounded arrises and nail beds.
  const xs = sequence(21, i => (i - 10) * .121)
  for (const s of signs) {
    for (const x of [halfLength, halfLength - .003, halfLength - .012, .919, .895, .871]) xs.push(s * x)
  }
  if (knotted) {
    for (let j = -8; j <= 8; j++) {
      const x = knot + j * .015
      if (xs.every(u => abs(x - u) > .004)) xs.push(x)
    }
  }
  xs.sort((a, b) => a - b)
  const across = [0]
  for (const s of signs) {
    for (const d of [.015, .03, .045, .055, .069, .081, .096, .106, .112, .116, .118]) across.push(s * d)
    if (split) across.push(check + s * .003)
  }
  across.sort((a, b) => a - b)

  function sample(x: number, d: number): Sample {
    const edge = d / .118
    const arris = Math.max(0, (abs(d) - .106) / .012)
    const corner = Math.max(0, (abs(x) - halfLength + .012) / .012)
    const flare = exp(-((x - knot) ** 2 * 32 + (d - heart) ** 2 * 208))
    const wear = split ? smoothstep(end * x, halfLength - length, halfLength) : 0
    const crack = wear * Math.max(0, 1 - abs(d - check) / .003)
    const chip = exp(-((x - bruise) ** 2 * 101)) * arris ** 2 * (d * end > 0 ? 1 : 0)
    const twist = (.0011 * sin(x * 11 + phase) + .0006 * sin(x * 31)) * (1 - edge * edge)
    const drift = twist + .0038 * sin(phase + x * 16) * wear * (1 - edge * edge)
    const warp = knotted ? .19 * (d - heart) * flare * (1 - edge * edge) : 0
    const v = d + drift + warp - .004 * end * chip
    const rho = Math.hypot((x - knot) / .073, (v - heart) / .035)
    const annual = knotted ? exp(-rho * rho) * (.63 + .37 * cos(rho * 15)) : 0
    const cup = .00133 * sin(phase + 2.2 * x) - .0019 * edge * edge
    const relief = .00057 * sin(153 * v + phase + 3 * x) - .0043 * annual - .005 * crack
    const roll = .008 * (1 - sqrt(Math.max(0, 1 - Math.max(arris, corner) ** 2)))
    const y = top + cup + relief - roll - .005 * chip
    const colour = shade + .039 * sin(198 * v + 2 * x) - .49 * annual - .59 * crack - .083 * arris
    return [x, y, z + v - x * slope, Math.max(.213, colour),
      swatch + v * .408, .505 + x * .222 + .031 * warp]
  }
  return { xs, across, sample, colour, swatch }
}

const boards = sequence(39, plank)
const bottom = -.0635

function deck(m: Workshop) {
  for (const { xs, across, sample, colour, swatch } of boards) {
    const nx = xs.length - 1, nz = across.length - 1
    const rows = xs.map(x => across.map(d => sample(x, d)))
    m.patch(colour, nz, nx, (_u, _v, i, j) => rows[j][i])
    m.patch(colour, 1, nx, (_u, _v, i, j) => {
      const [x, , z] = rows[j][i * nz]
      return [x, bottom, z, .45, swatch + .069 * i, x * .28]
    }, false, true)
    for (const s of signs) {
      m.patch(colour, nx, 2, (_u, v, i) => {
        const [x, y, z] = rows[i][s < 0 ? 0 : nz]
        return [x, bottom + v * (y - bottom), z, .43 + .35 * v, swatch + v * .031, x * .276]
      }, false, s < 0)
      // The sawn ends show arcs from the growth rings, with small variations
      // in the depth of the cut. Keep the rim continuous with the top surface.
      m.patch(colour, nz, 7, (u, v, i) => {
        const [x, y, z] = rows[s < 0 ? 0 : nx][i]
        const ring = sin(Math.hypot(across[i] + .032, .13 * v + .059) * 221)
        return [x + .0017 * ring * sin(u * Math.PI) * sin(v * Math.PI),
          bottom + v * (y - bottom), z, .73 + .142 * ring, swatch + .087 * u, .19 + .074 * v]
      }, false, s > 0)
    }
  }
}

// A post is one taper with crooked fibres, knots, and a deep split, rather
// than stacked cylinders. The silver salt line follows the splash zone.
function pile(m: Workshop, s: number, i: number) {
  const phase = i * 2.17 + s * .53
  const levels = [-1.524, -.581, -.471, -.416, -.378, -.31, -.215, -.079, .007,
    .059, .118, .17, .241, .277, .299, .315, .336, .351, .396, .458, .527, .633, .691, .739]
  if (i === 0) levels.push(.821, .923, 1.029, 1.191, 1.348, 1.505, 1.643, 1.731)
  const bark = ((i * 2 + (s < 0 ? 0 : 3)) % 9) / 9
  const gap = 5 + (i * 9 + (s > 0 ? 34 : 7)) % 47
  m.patch(wood, 56, levels.length - 1, (u, _v, a, j) => {
    const y = levels[j]
    const theta = tau * u + .065 * sin(6 * y + phase) + .032 * cos(14 * y)
    const gash = Math.max(0, 1 - abs(a - gap) / 1.32) * smoothstep(y, -.09, .41)
    const knot = Math.hypot((a - (s > 0 ? 43 : 14)) * .453, (y - .315) * 24)
    const eye = exp(-knot * knot) * (.66 + .34 * cos(knot * 7))
    const grain = .0026 * sin(3 * theta + phase) + .0016 * cos(7 * theta + y)
      + .0012 * sin(19 * theta - 3 * y + phase)
    const radius = .108 - .013 * Math.min(1, (y + 1.524) / 2.29) + grain - .015 * gash - .008 * eye
    const salt = .61 + .344 * smoothstep(y, -.42, -.225) + .178 * exp(-((y + .381) ** 2 * 431))
    return [radius * sin(theta), y, radius * cos(theta), salt * (1 + 32 * grain - .443 * eye - .427 * gash),
      bark + .086 * (u - .5), phase * .27 + y * .527]
  }, true)
}

function timber(m: Workshop, at: P, rotation: P, w: number, h: number, length: number) {
  // Extrude along local Z. The small roundover catches a line of light even
  // when the viewer is looking almost straight down the length of the pier.
  m.at(at, rotation, () => {
    const section = oval(w, h, .009, 3)
    const n = section.length
    m.patch(wood, n, 2, (u, v, i) => {
      const [x, y] = section[i % n]
      return [x, y, length * (v - .5), .831 + y / h * .24, .392 + .099 * u, v * length * .36]
    }, true, true)
    for (const s of signs) {
      m.at([0, 0, s * length / 2], [half, 0, 0], () => m.face(wood, [0, 0, 0], section, s < 0))
    }
  })
}

function structure(m: Workshop) {
  for (const s of signs) {
    timber(m, [s * .893, -.174, -4.63], [0, 0, 0], .148, .24, 9.65)
    for (const [a, b] of [[-9.443, -4.566], [-4.56, .183]]) {
      timber(m, [s * 1.24, -.042, (a + b) / 2], [0, 0, 0], .063, .142, b - a)
    }
    for (let i = 0; i < 7; i++) {
      m.at([s * pileX, 0, -spacing * i], [0, 0, 0], () => pile(m, s, i))
      if (s < 0) timber(m, [0, -.209, -spacing * i], [0, half, 0], .172, .121, 2.411)
    }
  }
  m.at([-1.175, .704, -6.184], [0, half, 0], () => {
    timber(m, [0, .058, 0], [half, 0, 0], .135, .119, 1.433)
    timber(m, [0, .031, 0], [0, half, 0], .128, .093, .826)
  })
}

function fixing(m: Workshop) {
  m.turn(oxide, [0, 0, 0], [[-.003, .017], [.0003, .016], [.001, .012]], 12)
  m.turn(iron, [0, 0, 0], [[.0006, .012], [.0036, .011], [.005, .009]], 8)
  m.block(oxide, [0, .0051, 0], [.013, .0008, .002])
}

function postBands(m: Workshop) {
  for (const h of [-.23, .727]) {
    const r = h < 0 ? .114 : .108
    m.turn(iron, [0, h, 0], [[-.036, r - .007], [-.034, r], [-.027, r + .002], [-.025, r],
      [.026, r], [.028, r + .002], [.035, r], [.037, r - .005]], 36, 1, false)
    for (let j = 0; j < 6; j++) {
      m.at([0, h, 0], [0, j * tau / 6, 0], () => {
        m.at([0, 0, r], [half, 0, 0], () => m.turn(oxide, [0, 0, 0],
          [[-.002, .014], [.004, .014], [.008, .008]], 6))
      })
    }
  }
  // Through-bolted seat for the cross ledger and a strap over the kerb.
  m.block(iron, [0, -.192, 0], [.239, .103, .101], .008)
  m.block(iron, [.088, -.052, 0], [.055, .15, .073], .005)
  for (const y of [-.199, -.067]) {
    m.at([.118, y, 0], [0, 0, -half], () => {
      m.disc(oxide, [0, 0, 0], .026, .008, 12)
      m.turn(iron, [0, 0, 0], [[.002, .017], [.015, .017], [.018, .014]], 6)
    })
  }
}

function crown(m: Workshop) {
  m.turn(bronze, [0, 0, 0], [[.751, .098], [.763, .103], [.77, .111], [.776, .114],
    [.781, .113], [.789, .098], [.793, .08], [.796, .022]], 44)
  m.hoop(oxide, [0, .791, 0], .083, .0025, 36)
  m.turn(iron, [0, 0, 0], [[.794, .014], [.799, .012], [.801, .009]], 8)
}

function cleat(m: Workshop) {
  m.block(iron, [0, .012, 0], [.286, .026, .133], .006, .027)
  m.turn(iron, [0, 0, 0], [[.02, .065], [.033, .061], [.042, .047],
    [.103, .041], [.127, .059], [.143, .063]], 24, .831)
  for (const s of signs) {
    m.tube(iron, [[0, .142, 0], [.066 * s, .145, 0], [.127 * s, .159, 0],
      [.159 * s, .162, 0]], [.032, .029, .019, .016], 12, 13)
    m.bead(iron, [s * .159, .162, 0], .016, 12, 6)
    for (const j of signs) {
      m.turn(oxide, [s * .104, .024, j * .036], [[0, .014], [.009, .013], [.011, .009]], 6)
    }
  }
}

function rescueRack(m: Workshop) {
  m.at([-1.175, .704, -6.184], [0, half, 0], () => {
    m.block(iron, [0, .779, 0], [.147, .023, .133], .006)
    for (const s of signs) {
      m.block(iron, [s * .337, .033, 0], [.044, .104, .137], .005)
      m.tube(iron, [[s * .33, .009, .049], [s * .33, -.071, .066],
        [s * .33, -.092, .155], [s * .33, -.074, .213]], .013, 8, 15)
      m.bead(bronze, [s * .33, -.074, .213], .017)
      m.bead(iron, [s * .039, .043, .064], .011)
    }
  })
}

type Placement = [x: number, y: number, z: number, yaw?: number]

export function pier(g: T.Group) {
  const salt = surface('pier', 0xffffff, .59)
  salt.vertexColors = true
  const casting = material('Dock bolts', () => new T.MeshStandardMaterial({
    vertexColors: true, roughness: .51, metalness: .77,
  }))
  const hemp = material('Dock canvas', () => new T.MeshStandardMaterial({
    vertexColors: true, roughness: .78,
  }))
  const parts = (label: string, finish: T.Material, draw: (m: Workshop) => void, sites?: Placement[]) => {
    const name = `Timber pier · ${label}`
    const template = model(name, draw)
    const geometry = (template.children[0] as T.Mesh).geometry
    if (!sites) {
      mesh(g, geometry, finish, 0, 0, 0).name = name
      return
    }
    const copies = new T.InstancedMesh(geometry, finish, sites.length)
    const matrix = new T.Matrix4()
    sites.forEach(([x, y, z, yaw = 0], i) => copies.setMatrixAt(i, matrix.makeRotationY(yaw).setPosition(x, y, z)))
    copies.castShadow = copies.receiveShadow = true
    copies.name = name
    g.add(copies)
  }

  const posts: Placement[] = [], rails: Placement[] = [], heads: Placement[] = [], bolts: Placement[] = []
  for (const s of signs) {
    for (let i = 0; i < 7; i++) {
      const post: Placement = [s * pileX, 0, -i * spacing, s < 0 ? Math.PI : 0]
      posts.push(post)
      if (i > 0) heads.push(post)
      if (i < 6) rails.push([s * pileX, 0, -i * spacing])
    }
    for (const {sample} of boards) {
      for (const j of signs) {
        const [x, y, z] = sample(s * .895, j * .069)
        bolts.push([x, y, z, 29 * z])
      }
    }
  }
  parts('deck', salt, deck)
  parts('piles and ledgers', salt, structure)
  parts('fasteners', casting, fixing, bolts)
  parts('straps', casting, postBands, posts)
  parts('caps', casting, crown, heads)
  parts('cleats', casting, cleat, [[-.52, .029, -8.601], [.52, .029, -8.601]])
  parts('life ring support', casting, rescueRack)
  parts('turns', hemp, belayingTurns, posts)
  parts('handline', hemp, railRope, rails)
  parts('hawser and life ring', hemp, dockLines)
  return hemp
}
