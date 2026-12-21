import { brass, bronze, ebony, gilt, mahogany, paint, rosewood, silver, tone, walnut } from './finishes.ts'
import { dialFace, leaf, rosette, screw } from './ornament.ts'
import { model, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from './workshop.ts'

const { sin, cos } = Math
const shellac = paint('lacquer', 0x15131a)

function cabinet(m: Workshop) {
  for (const s of signs) {
    for (const end of signs) {
      const x = .139 * s, z = .127 * end
      m.turn(rosewood, [x, 0, z], [[0, .014], [.007, .02], [.016, .022], [.028, .012]], 10)
      m.turn(mahogany, [x, .046, .148 * end], [
        [0, .017], [.016, .018], [.024, .012], [.082, .013], [.093, .018], [.106, .017],
      ], 16)
      m.flutes(mahogany, [x, .046, .148 * end], 7, [
        [.024, .012, 0], [.029, .014, .002], [.078, .015, .002], [.082, .013, 0],
      ])
      m.hoop(brass, [x, .122, .148 * end], .013, .0021, 10)
    }
  }
  m.block(rosewood, [0, .036, 0], [.359, .024, .343], .005, .014)
  m.block(mahogany, [0, .054, 0], [.344, .014, .321], .004)
  m.block(walnut, [0, .103, 0], [.32, .098, .294], .006)
  m.block(rosewood, [0, .151, 0], [.341, .019, .328], .004)
  m.block(mahogany, [0, .165, 0], [.356, .016, .339], .004, .012)
  for (const h of [.042, .157]) m.outline(brass, [0, h, 0], oval(.353, .336, .012), .0025)
  m.block(rosewood, [0, .1, .147], [.232, .082, .012], .004)
  m.block(walnut, [0, .1, .154], [.213, .067, .008], .002)
  rosette(m, [0, .1, .16], .027)
  for (const s of signs) {
    for (let i = 0; i < 4; i++) {
      m.at([s * .03, .085 + .01 * i, .1585], [0, 0, -s * pi / 2], () =>
        leaf(m, i % 2 ? brass : gilt, [0, 0, 0], .048 + .005 * i, .0047, -.004 * i))
    }
  }
  m.at([.16, .105, .01], [0, 0, -pi / 2], () => {
    m.disc(brass, [0, 0, 0], .021, .006, 12)
    m.disc(bronze, [0, .005, 0], .012, .008, 12)
    radial(3, a => screw(m, [.016 * sin(a), .003, .016 * cos(a)], .0024, silver))
    m.tube(brass, [[0, .006, 0], [0, .032, 0], [.048, .034, .036], [.052, .055, .039]], .004, 10, 14)
    m.turn(ebony, [.052, .051, .039], [[0, .006], [.013, .009], [.035, .007], [.043, .009], [.049, .002]], 18)
    m.hoop(brass, [.052, .094, .039], .009, .001, 14)
  })
}

function speedControl(m: Workshop) {
  m.at([.128, .174, .106], [0, pi / 4, 0], () => {
    m.disc(brass, [0, 0, 0], .021, .003, 24)
    for (let i = -5; i <= 5; i++) {
      const a = i * .249, r = i % 5 ? .0155 : .013
      m.rod(bronze, [r * sin(a), .0017, -r * cos(a)], [.019 * sin(a), .0017, -.019 * cos(a)], .00065)
    }
    m.block(bronze, [0, .003, -.003], [.004, .002, .029], .0005)
    screw(m, [0, .004, 0], .004, silver)
    m.bead(ebony, [0, .006, .013], [.005, .004, .005])
  })
  // Hand brake and a felt shoe riding just beside the turntable.
  m.at([-.142, .175, .064], [0, .314, 0], () => {
    m.block(brass, [0, 0, 0], [.023, .005, .057], .002, .007)
    for (const z of signs) screw(m, [0, .003, z * .02], .003)
    m.rod(silver, [0, .004, 0], [0, .01, .033], .0036)
    m.bead(ebony, [0, .014, .032], .006)
    m.block(bronze, [.009, .009, -.009], [.011, .011, .012], .002)
  })
}

function record(m: Workshop) {
  const z = .014
  m.turn(ebony, [0, 0, z], [[.172, .023], [.182, .037], [.184, .135], [.193, .135]], 72)
  m.hoop(silver, [0, .188, z], .135, .002, 64)
  m.disc(paint('satin', 0x344b44), [0, .193, z], .134, .003, 64)
  m.disc(shellac, [0, .195, z], .131, .004, 72)
  // Slightly undulating annuli catch a moving highlight as the viewer walks.
  m.patch(tone(shellac, 1.19), 72, 40, (u, v, _i, j) => {
    const r = .129 - v * .087
    return [r * sin(u * tau), .1973 + .00039 * (j % 2), z + r * cos(u * tau), j % 2 ? 1.41 : .73]
  }, true)
  dialFace(m, [0, .198, z], .039, 2)
  m.turn(silver, [0, .198, z], [[0, .004], [.012, .004], [.016, 0]], 8)
}

/** A fluted, petal-cut flower horn. The interior has its own inward-facing
 * normals and a dark throat; each soldered seam follows the bell's true flare. */
function flowerHorn(m: Workshop) {
  const root: P = [.035, .361, -.09]
  m.tube(brass, [[.081, .22, -.147], [.081, .301, -.17], [.07, .334, -.162],
    [.048, .351, -.126], root], [.019, .018, .018, .02, .022], 18, 24)
  m.at(root, [0, -.225, 0], () => {
    m.at([0, 0, 0], [.974, 0, 0], () => {
      function bell(a: number, v: number, offset = 0): P {
        const wave = .5 - .5 * cos(12 * a)
        const r = .021 + .025 * v + (.125 + .019 * wave) * v ** 3.45 + offset
        return [r * sin(a), .283 * v + .008 * wave * v ** 7, r * cos(a)]
      }
      for (const inside of [false, true]) {
        m.patch(inside ? gilt : brass, 132, 21, (u, v) => {
          const light = (.87 - .135 * cos(12 * tau * u)) * (inside ? .093 + .93 * v ** 1.58 : .88)
          return [...bell(u * tau, v, inside ? -.001 : 0), light]
        }, true, inside)
      }
      radial(12, a => {
        m.tube(gilt, sequence(20, j => bell(a, j / 19)), .0019, 6)
        m.patch(bronze, 12, 1, (u, v) => {
          const angle = a + pi * u / 6
          const line = .966 - .016 * sin(pi * u) + .004 * v
          return bell(angle, line, -.0028)
        }, false, true)
      })
      m.tube(gilt, sequence(144, i => bell(i * tau / 144, 1)), .0037, 9, 0, true)
      m.hoop(gilt, [0, .018, 0], .023, .003, 24)
      m.hoop(bronze, [0, .033, 0], .024, .001, 24)
      m.disc(ebony, [0, .008, 0], .021, .001, 24)
      radial(8, a => m.rod(bronze, [0, .009, 0], [.021 * sin(a), .01, .021 * cos(a)], .0008))
    })
  })
}

function reproducer(m: Workshop) {
  m.turn(brass, [.081, .16, -.147], [
    [0, .024], [.016, .027], [.024, .021], [.061, .021], [.073, .025], [.084, .023], [.091, .019],
  ], 14)
  m.tube(silver, [[.081, .245, -.147], [.116, .246, -.137], [.137, .247, -.095],
    [.128, .247, -.054], [.089, .244, .021], [.063, .235, .041]], [.015, .013, .011, .009, .008, .009], 16, 26)
  m.at([.064, .236, .041], [0, .97, 0], () => {
    m.at([0, 0, 0], [pi / 2, 0, 0], () => {
      m.disc(ebony, [0, 0, 0], .023, .014, 18)
      m.hoop(silver, [0, .007, 0], .02, .003, 18)
      m.disc(brass, [0, .008, 0], .016, .003, 14)
      m.disc(silver, [0, .01, 0], .008, .002, 12)
      radial(5, a => screw(m, [.012 * sin(a), .0095, .012 * cos(a)], .0019, silver))
      m.rod(silver, [0, .012, 0], [0, .011, .024], .0015)
    })
    m.rod(silver, [0, -.016, .006], [-.006, -.038, .005], .0027, .00055)
  })
}

export function gramophone() {
  return model('Mahogany gramophone · Crescent Records', m => m.at([-.026, 0, -.036], [0, 0, 0], () => {
    cabinet(m)
    speedControl(m)
    record(m)
    reproducer(m)
    flowerHorn(m)
  }))
}
