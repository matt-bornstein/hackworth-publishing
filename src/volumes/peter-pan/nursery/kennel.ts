import { brass, bronze, gilt, paint, rosewood, satinwood, tone, walnut } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { cushion } from '../../../furniture/upholstery'
import { front, pi, sequence, signs, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { blued, carve, cut, footprint, origin, scan, type House } from './workroom'

const larch = cut(0xeac285), trim = paint('lacquer', 0x366562)
const arch = (r: number, h: number) => sequence<XY>(35, j => {
  const a = pi * j / 34
  return [-r * Math.cos(a), -.82 - h * Math.sin(a)]
})

/** Cut the door through both faces of the gable. No dog or man has to
 * emerge through a painted black oval; there's even room to curl up. */
function gable(m: Workshop, frontWall: boolean) {
  const cutout = (inset: number): XY[] => {
    const w = .63 - inset, bottom = -.078 - inset
    const profile: XY[] = [[w, bottom], [w, -1.015 + inset], [0, -1.386 + inset],
      [-w, -1.015 + inset], [-w, bottom]]
    return frontWall ? profile.concat([[-.49 - inset, bottom]], arch(.49 + inset, .41 + inset),
      [[.49 + inset, bottom]]) : profile
  }
  m.mould(larch, origin, [[-.036, cutout(.005)], [-.03, cutout(0)], [.022, cutout(0)], [.026, cutout(.006)]])
  for (let j = -6; j <= 6; j++) {
    const x = j * .094
    const stop = frontWall && Math.abs(x) < .49 ? .823 + .41 * Math.sqrt(1 - (x / .49) ** 2) : .093
    m.rod(tone(larch, .53), [x, .026, -stop], [x, .026, -1.366 + .594 * Math.abs(x)], .002)
  }
  if (!frontWall) return
  for (const [d, r, p] of [[0, .016, trim], [.026, .009, satinwood], [.046, .011, trim]] as const) {
    const points: P[] = arch(.494 + d, .414 + d).map(([x, z]) => [x, .028, z])
    m.tube(p, [[-.494 - d, .028, -.084], ...points, [.494 + d, .028, -.084]], r, 11)
  }
  for (const k of signs) {
    for (const y of [.14, .74, .978]) screw(m, [k * .579, .027, -y], .011)
    m.block(trim, [k * .621, .03, -.533], [.046, .027, .96], .005)
  }
  // Small hand-cut brass paw in the crown of the arch.
  m.bead(brass, [0, .036, -1.294], [.024, .006, .014], 14, 7)
  for (const k of signs) for (const j of [1, 2]) {
    m.bead(gilt, [k * (j * .02 - .006), .036, -1.339 + .012 * j], [.007, .004, .009])
  }
}

function body(m: Workshop) {
  m.block(walnut, [0, .061, 0], [1.325, .051, 1.72], .009)
  for (const k of signs) {
    const x = k * .617
    for (let j = 0; j < 9; j++) {
      const z = (j - 4) * .18
      m.block(tone(larch, .85 + .131 * Math.cos(26 * j)), [x, .559, z], [.041, .963, .179], .0026)
    }
    for (const y of [.113, .982]) {
      m.block(trim, [x, y, 0], [.092, .063, 1.684], .007)
      for (let i = -4; i <= 4; i++) {
        m.at([k * .664, y, i * .18], [0, 0, -k * pi / 2], () => screw(m, origin, .009))
      }
    }
    for (const side of signs) {
      const z = side * .714
      m.block(rosewood, [k * .586, .517, z], [.052, .914, .046], .004)
      m.block(blued, [k * .53, .02, z], [.086, .04, .102], .009)
      // Fold-flat bail handles on each rail for the journey to the cab.
      m.at([k * .639, .581, z * .654], [0, k * pi / 2, 0], () => {
        for (const j of signs) {
          m.block(bronze, [j * .112, 0, .007], [.052, .074, .015], .004, .014)
          for (const v of signs) m.at([j * .112, v * .025, .016], front, () => screw(m, origin, .005))
          m.bead(brass, [j * .112, 0, .018], [.016, .016, .017], 12, 6)
        }
        m.tube(brass, [[-.111, 0, .019], [-.111, -.056, .031], [-.084, -.079, .031],
          [.084, -.079, .031], [.111, -.056, .031], [.111, 0, .019]], .009, 9, 24)
        m.rod(rosewood, [-.073, -.079, .031], [.073, -.079, .031], .015, .015, 16)
      })
    }
    m.at([0, 0, k * .835], front, () => gable(m, k > 0))
    m.at([k * .329, 1.214, 0], [0, 0, -.533 * k], () => {
      m.block(walnut, origin, [.779, .041, 1.734], .006)
      for (let j = 0; j < 5; j++) {
        const u = k * (.308 - j * .155)
        m.at([u, .022, 0], [0, 0, -.076 * k], () => {
          m.block(tone(larch, .58 + .049 * j), origin, [.16, .022, 1.745], .005)
          for (const end of signs) screw(m, [0, .013, end * .762], .006, bronze)
        })
      }
      for (const j of signs) m.block(trim, [0, 0, j * .861], [.79, .061, .037], .007)
    })
  }
  m.rod(bronze, [0, 1.41, -.874], [0, 1.41, .874], .047, .047, 21)
  m.rod(brass, [0, 1.455, -.875], [0, 1.455, .875], .005)
  cushion(m, paint('batiste', 0xbb7960), [0, .095, 0], [1.075, .026, 1.575])
}

export function doghouse(p: House, belongs: boolean) {
  const kennel = p.live('Nana · travelling kennel with a pierced gable', [-2.76, 0, 4.23], pi / 2)
  const stop = footprint(p.s)
  let here = true, retired = false
  if (belongs) carve(kennel, body, scan('timber', 0xfff8ed, .91))
  function place() {
    const { x, z } = kennel.position
    kennel.visible = belongs && here && !retired
    stop(x, z, 1.38, 1.76, kennel.rotation.y, kennel.visible)
  }
  function moveKennel(x: number, y: number, z: number, yaw: number, visible = true) {
    kennel.position.set(x, y, z)
    kennel.rotation.y = yaw
    here = visible
    place()
  }
  place()
  return { kennel, moveKennel, retire(on: boolean) { retired = on; place() } }
}
