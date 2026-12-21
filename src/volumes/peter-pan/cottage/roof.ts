import { Color, Object3D, type Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { front, mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { stick } from './branches'
import { bind, brass, carve, casting, dye, ease, heartwood, osier, pin, pins, skin, straw, zero } from './joinery'

const { abs, atan, cos, hypot, sin } = Math
const ridge = 2.54, pitch = .397, edge = 1.663, half = 1.402
const height = (x: number) => ridge - pitch * abs(x)
const red = dye(0xfb6948)

function truss(parent: Group, z: number, index: number) {
  const g = pin(parent, `Forked couple · ${index + 1}`)
  const outside = abs(z) > 1.18
  carve(g, outside ? 'Gable · a wheel of rose canes' : 'Paired poles · saddle joint', skin('bark'), m => {
    for (const k of signs) {
      stick(m, red, [k * edge, height(edge), 0], [0, ridge, 0], .04, 3817 + index + k)
      bind(m, [k * 1.566, height(1.566), 0], .046, [0, 0, pi / 2 - k * atan(pitch)], 3, straw)
      if (!outside) {
        stick(m, osier, [k * 1.434, 1.834, 0], [k * 1.168, height(1.168), 0], .023, 58 + index)
      }
    }
    if (!outside) return
    stick(m, osier, [-1.52, 1.97, 0], [1.52, 1.97, 0], .046, 171 * index)
    // Lots of little holes to see the lantern through. The fan leans off
    // centre, like the circle the children drew with a piece of string.
    m.at([0, 2.215, 0], [0, z > 0 ? 0 : pi, 0], () => {
      m.at(zero, front, () => {
        m.hoop(heartwood, zero, .151, .023, 53, 11)
        for (const h of [-.017, .017]) m.hoop(red, [0, h, 0], .148, .007, 56, 8)
        radial(7, a => {
          m.at(zero, [0, a, 0], () => {
            for (const k of signs) m.tube(osier, [[0, 0, 0], [k * .028, -.004, .085], [0, 0, .151]],
              [.005, .006, .01], 7, 9)
          })
        })
        m.bead(osier, zero, .02, 14, 7)
      })
      for (let i = 0; i < 31; i++) {
        const x = (i - 15) * .089
        for (const upper of [true, false]) {
          const y = upper ? height(x) - 2.215 : -.231
          const gap = hypot(x, y)
          const a: P = [x * .157 / gap, y * .157 / gap, .014 * sin(i)]
          const b: P = [x, y, -.012 * cos(3 * i)]
          m.tube(i % 4 ? red : heartwood, [a, [mix(a[0], x, .5), mix(a[1], y, .5), .013 * sin(5 * i)], b],
            [.0083, .011, .019], 8, 9)
        }
      }
    })
  })
  return (build: number) => {
    const t = ease(build, .709 + .008 * index, .751 + .008 * index)
    g.visible = t > 0
    g.position.set(.08 * sin(pi * t), .47 * (1 - t), z + .232 * (1 - t))
    g.rotation.y = -.082 * sin(pi * t)
  }
}

// The ridgepole, deck, turf and wick collar all stop short of the same
// opening. Nothing runs through the cylinder of John's Sunday hat.
function deck(parent: Group) {
  const purlins = pin(parent, 'Ridgepole · two stopped ends')
  carve(purlins, 'Coppiced purlins', skin('bark'), m => {
    for (const [a, b] of [[-half, -.917], [-.683, half]]) {
      stick(m, red, [0, ridge - .03, a], [0, ridge - .03, b], .052, 479)
    }
    for (const k of signs) {
      for (const x of [.772, 1.454]) {
        stick(m, osier, [k * x, height(x) - .044, -half], [k * x, height(x) - .044, half], .033, 3920 * k)
      }
      stick(m, red, [k * .121, ridge - .038, -1.041], [k * .121, ridge - .038, -.555], .024, 165)
    }
  })
  const lining = signs.map(k => {
    const g = pin(parent, 'Split boards · under the sod')
    carve(g, 'Cleft chestnut · pegged and lapped', skin('plank'), m => {
      for (let j = 0; j < 21; j++) {
        const z = (j - 10) * half / 10.5, end = edge + .011 * sin(j * 21)
        const foot = abs(z + .8) < .175 ? .112 : 0, x = (end + foot) * .5
        m.at([k * x, height(x) + .052, z], [0, 0, -k * atan(pitch)], () => {
          m.block(tone(heartwood, .75 + .119 * sin(j * 63)),
            zero, [hypot(end - foot, pitch * (end - foot)), .032, .134], .0031)
          for (const t of [.13, .52, .94]) {
            m.disc(osier, [k * (t - .5) * (end - foot), -.016, .009], .009, .002, 9)
          }
        })
      }
    })
    return g
  })
  const throat = pin(parent, 'Smoke-hole · a socket for the brim', 0, 2.77, -.8)
  carve(throat, 'Blackened willow · open throat', skin('plank'), m => {
    m.turn(osier, zero, [
      [-.411, .212], [-.404, .221], [-.389, .215], [-.315, .134],
      [-.27, .124], [-.094, .128], [-.05, .117], [-.007, .111], [0, .106], [0, .079],
    ], 42, 1, false)
    m.turn(dye(0x2c1b16), zero, [[0, .079], [-.014, .073], [-.316, .085], [-.411, .212]], 42, 1, false)
    for (const [y, r] of [[-.405, .22], [-.366, .19], [-.315, .135]]) m.hoop(brass, [0, y, 0], r, .004, 42, 7)
    bind(m, [0, -.031, 0], .116, zero, 4)
  })
  return (build: number) => {
    const t = ease(build, .753, .796)
    purlins.visible = t > 0
    purlins.position.y = (1 - t) * .29
    lining.forEach((g, i) => {
      const press = ease(build, .774 + .007 * i, pins.door)
      g.visible = press > 0
      g.position.set(signs[i] * .359 * (1 - press), .316 * (1 - press), 0)
    })
    const seat = ease(build, .793, pins.door)
    throat.visible = seat > 0
    throat.position.y = 2.77 - .418 * (1 - seat)
  }
}

function turf(row: number, side: number, z0: number, z1: number, seed: number) {
  const atFlue = row === 3 && abs((z0 + z1) / 2 + .8) < .09
  const x0 = atFlue ? .107 : row === 3 ? -.009 : (3 - row) * .42
  const x1 = atFlue ? .464 : x0 + .464
  const a = seed * .135
  // Both elevations of the ragged cut share their edge path. Draw roots
  // from it too so the visible underside never floats below a tile.
  return (u: number, v: number, top = 1): P => {
    const x = side * (mix(x0, x1, u) + .008 * sin(a + 17 * v + u) + .005 * cos(37 * v))
    const z = mix(z0 - .01, z1 + .01, v) + .011 * cos(21 * u + a + v)
    const pad = .088 + .013 * sin(a + 37 * x) * cos(z * 26) + .006 * sin(83 * z + 78 * x)
      + .029 * sin(pi * u) * sin(pi * v) + .013 * u
    return [x, height(x) + .064 + top * pad, z]
  }
}

// Seen from the ground, it's chiefly the folded edge of a sod that
// catches the light. Curl the moss over the outside cuts only, leaving
// broken pockets of peat and long roots visible beneath the eaves.
function fringe(m: Workshop, edge: (t: number) => P, dx: number, dz: number, reverse: boolean) {
  const chartreuse = dye(0xd8ff9a)
  function curl(t: number, v: number): P {
    const [x, y, z] = edge(t)
    const lobe = .54 + .29 * cos(63 * x + 58 * z) + .17 * sin(115 * x - 81 * z)
    const bulge = (.018 + .039 * lobe) * sin(pi * v)
    const drop = (.032 + .034 * lobe) * (1 - cos(pi * v))
    return [x + dx * bulge, y - drop, z + dz * bulge]
  }
  m.patch(chartreuse, 37, 10, (u, v) => {
    const [x, y, z] = curl(u, v)
    return [x, y, z, 1.07 - .54 * v * v, x + z, y]
  }, false, reverse)
  for (let j = 0; j < 27; j++) {
    const t = j / 27, [x, y, z] = curl(t, .59)
    const length = .022 + .017 * cos(31 * x + 112 * z)
    const end: P = [x + dx * .006, y - length, z + dz * .006]
    m.tube(chartreuse, [[x, y, z], [x + dx * .008, y - .009, z + dz * .008], end],
      [.005, .006, .001], 5, 5)
    if (j % 3 === 0) {
      m.rod(heartwood, [x, y, z], [x + dx * .024, y + .035, z + dz * .024], .0011)
      m.bead(heartwood, [x + dx * .024, y + .036, z + dz * .024], [.0023, .0047, .0023])
    }
  }
}

function grass(m: Workshop) {
  const green = dye(0x92b041), lime = dye(0xb9be52)
  radial(7, (a, i) => {
    const x = sin(a), z = cos(a)
    const reach = .023 + .014 * cos(17 * a), length = .034 + .018 * sin(a * 13)
    m.patch(i % 4 ? green : lime, 3, 4, (s, t) => {
      const r = .0039 * (.08 + 1.24 * (1 - t * t)), y = length * t
      const far = .006 + reach * t * t + r * .21 * cos(tau * s)
      const across = r * sin(tau * s)
      return [x * far + z * across, y, z * far - x * across, .33 + .68 * t, s * .011, y]
    }, true)
  })
}

function cuckooFlower(m: Workshop) {
  const white = dye(0xfff1df), heart = dye(0xffb420), reed = dye(0x83a24a)
  m.tube(reed, [[0, 0, 0], [.004, .062, -.008], [-.006, .093, .011]], [.0021, .0015, .001], 5, 7)
  m.at([-.006, .093, .011], [.57, .11, .314], () => {
    radial(5, a => {
      m.at(zero, [0, a, 0], () => {
        m.patch(white, 4, 6, (u, v) => [
          (u - .5) * .019 * (.08 + sin(v * pi) ** .54), .006 * v + .002 * cos(u * tau), .022 * v, .74 + .33 * v,
        ])
      })
    })
    m.bead(heart, [0, .004, 0], [.0047, .003, .0047])
  })
}

function meadow(parent: Group) {
  const sprig = casting('Feather grass · jointed blades', skin('leaf'), grass)
  const flower = casting('Cuckoo flowers · five petals', skin('leaf'), cuckooFlower)
  const shade = new Color(), blade = new Object3D()
  return signs.flatMap(k => sequence(4, row => {
    const rng = random(87379 + 35672 * k + 3447 * row)
    const g = pin(parent, `Green sod · ${k < 0 ? 'west' : 'east'} course ${row + 1}`)
    const ends = [-1.444, -.925, -.669, -.264, .179, .557, 1.043, 1.444]
    const tiles = sequence(7, j => turf(row, k, ends[j], ends[j + 1], rng() * 2713))
    carve(g, 'Velvet moss · pinched crowns', skin('moss'), m => {
      for (const [i, tile] of tiles.entries()) {
        const colour = dye(rng() > .4 ? 0xd3ffac : 0xfff397)
        m.patch(colour, 15, 17, (u, v) => {
          const [x, y, z] = tile(u, v)
          return [x, y, z, .72 + .32 * sin(pi * u) * sin(pi * v), x, z]
        }, false, k > 0)
        if (i === 0) fringe(m, t => tile(t, 0), 0, -1, k < 0)
        if (i === 6) fringe(m, t => tile(t, 1), 0, 1, k > 0)
        if (row === 0) fringe(m, t => tile(1, t), k, 0, k < 0)
      }
    })
    carve(g, 'Torn peat · cut edges and trailing roots', skin('earth'), m => {
      for (const [j, tile] of tiles.entries()) {
        const peat = dye(0xf5d78e)
        m.patch(peat, 5, 7, (u, v) => {
          const [x, y, z] = tile(u, v, 0)
          return [x, y, z, .58, x, z]
        }, false, k < 0)
        for (const side of [0, 1, 2, 3]) {
          const along = (t: number, rise: number) => {
            const f = side > 1 ? 1 - t : t
            return side % 2 ? tile(side === 1 ? 1 : 0, f, rise) : tile(f, side ? 1 : 0, rise)
          }
          m.patch(peat, side % 2 ? 17 : 15, 3, (u, v) => {
            const [x, y, z] = along(u, v)
            return [x, y, z, .62 + v * .38, x + z, y]
          }, false, k > 0)
          if (!(side === 1 && row === 0 || side === 0 && !j || side === 2 && j === 6)) continue
          for (let i = 0; i < 22; i++) {
            const [x, y, z] = along(rng(), .67)
            const length = .064 + rng() * .091
            const tx = .016 * k, tz = .014 * (j ? 1 : -1)
            m.tube(heartwood, [[x, y, z], [x + tx, y - .044, z + tz],
              [x + tx * 1.76, y - length, z + tz]], [.004, .0023, .00059], 5, 6)
          }
        }
      }
    })
    for (const [cut, number] of [[sprig, 27], [flower, 2]] as const) {
      const instances = cut(g, number * tiles.length)
      for (let i = 0; i < instances.count; i++) {
        const tile = tiles[i % tiles.length]
        blade.position.set(...tile(rng(), rng()))
        blade.position.y -= .005
        blade.rotation.set(.19 * rng(), tau * rng(), -.29 * k, 'ZXY')
        blade.scale.setScalar(.58 + rng() * .84)
        blade.updateMatrix()
        instances.setMatrixAt(i, blade.matrix)
        instances.setColorAt(i, shade.setScalar(.68 + rng() * .46))
      }
    }
    return { g, k, row }
  }))
}

export function roof(root: Group) {
  const trusses = [-1.19, -.995, -.57, -.232, .092, .47, .82, 1.19].map((z, i) => truss(root, z, i))
  const boards = deck(root), sod = meadow(root)
  return {
    sod: sod.map(b => b.g),
    sample(build: number) {
      for (const raise of trusses) raise(build)
      boards(build)
      // Start at the eaves: each succeeding course laps over the one
      // beneath it. Carry the turf over the preceding lip, then tamp.
      for (const { g, k, row } of sod) {
        const first = pins.door + .04 * row + (k > 0 ? .01 : 0)
        const u = ease(build, first, first + .05)
        g.visible = u > 0
        g.position.set(k * (.54 + .43 * row) * (1 - u), .21 * (1 - u) + .19 * sin(pi * u), 0)
        g.rotation.z = -.039 * k * sin(pi * u)
      }
    },
  }
}
