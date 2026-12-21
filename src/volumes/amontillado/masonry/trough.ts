import { tone } from '../../../furniture/finishes'
import { front, pi, signs, Workshop, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, mesh, random } from '../../../world/workshop'
import { mix } from '../phrasing'
import { cast } from '../relics/carving'
import { dye, plain, type Finishes } from './finishes'

/** A lime-encrusted mixing trough. The plaster between the boards stays
 * in the crevices as the fresh batch, with its trowel furrows, runs out. */
export function trough(s: Stage, finish: Finishes) {
  const mark = group(s.fixed, -1.955, 0, .30, -.057), art = group(mark)
  mark.name = art.name = 'The mason’s trough · wrought bail and split elm'
  s.block(mark.position.x, mark.position.z, .502, .526)
  const wood = new Workshop(), metal = new Workshop(), dry = new Workshop(), batch = new Workshop()
  const elm = dye(0xcaa47b), strap = dye(0x968676), dried = dye(0xf2dcc0)
  const rng = random(3875)
  for (let i = -1; i <= 1; i++) wood.block(elm, [0, .013, .125 * i], [.387, .026, .124], .002)
  for (const side of signs) {
    for (let i = 0; i < 3; i++) {
      const y = .052 + i * .061
      wood.block(tone(elm, .72 + .26 * rng()), [0, y, side * .18], [.421, .061, .019], .0022)
      wood.block(tone(elm, .75 + .24 * rng()), [side * .194, y, 0], [.025, .061, .344], .0017)
      for (const x of signs) {
        metal.at([x * .194, y, side * .194], front, () => {
          metal.turn(plain, [0, 0, 0], [[-.005, .0054], [.003, .005], [.004, .0046]], 7)
        })
      }
    }
    for (const x of signs) metal.block(strap, [.194 * x, .108, .191 * side], [.022, .185, .006], .0015)
    // Pegged side cheeks and drop handle, grooved by the moving eye.
    metal.at([side * .206, .154, 0], [0, 0, -side * pi / 2], () => {
      metal.turn(strap, [0, 0, 0], [[-.011, .012], [.003, .016], [.006, .015], [.0065, .008],
        [.02, .008], [.021, .014], [.024, .013], [.026, .009]], 19)
      metal.hoop(plain, [0, .013, 0], .013, .0041, 23, 10)
    })
    metal.tube(strap, [[side * .219, .15, .012], [side * .219, .133, .132],
      [side * .215, .107, .203], [side * .191, .104, .223], [0, .104, .226]], .0043, 11, 22)
    for (let n = 0; n < 32; n++) {
      const x = (rng() - .5) * .345, length = .006 + .067 * rng() ** 3
      dry.tube(dried, [[x, .197, side * .167], [x, .205, side * .178],
        [x + .001, .201, side * .188], [x + .002, .203 - length, side * .189]],
        [.009, .005 + .006 * rng(), .0031, .00061], 6, 7)
    }
  }
  wood.at([0, .104, .226], [0, 0, -pi / 2], () => {
    wood.turn(elm, [0, 0, 0], [[-.07, .009], [-.066, .014], [-.052, .014],
      [-.048, .012], [.048, .012], [.052, .014], [.066, .014], [.07, .009]], 21)
  })
  for (let i = 0; i < 57; i++) {
    const x = (rng() - .5) * .342, h = .04 + rng() * .15
    const at: P = [x, h, .189]
    dry.bead(dried, at, [.001 + .006 * rng(), .002 + .005 * rng(), .0024], 8)
  }
  for (const [model, mat, name] of [
    [wood, finish.wood, 'Pegged elm trough'], [metal, finish.iron, 'Bail and straps'],
    [dry, finish.mortar, 'Dried lime on the rim'],
  ] as const) mesh(art, cast(model, plain, name), mat, 0, 0, 0).name = name

  batch.patch(plain, 54, 49, (u, v) => {
    const x = .368 * (u - .5), z = .348 * (.5 - v)
    const ridge = Math.cos(26 * z + .35 * Math.sin(37 * x)) - .42 * Math.cos(25 * x)
    const furrow = Math.max(0, 1 - ((x + .56 * z + .02) / .068) ** 2)
    const h = .024 + .008 * ridge - .024 * furrow + .004 * rng()
    return [x, h, z, .846 + .057 * ridge + .097 * rng(), x, z]
  })
  const mortar = mesh(s.live, cast(batch, plain, 'Slaked lime'), finish.mortar, -1.955, .163, .30)
  mortar.rotation.y = mark.rotation.y
  mortar.name = 'Fresh mortar · trowel furrows'
  return (progress: number, plaster: number) => {
    mortar.position.y = mix(.163, .038, (progress + plaster) / 24)
  }
}
