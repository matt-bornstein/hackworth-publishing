import type { Group } from 'three'
import { pi, sequence, Workshop, type XY } from '../../../furniture/workshop'
import { mesh, random } from '../../../world/workshop'
import { ease, mix } from '../phrasing'
import { cast } from '../relics/carving'
import { dye, plain, type Finishes } from './finishes'
import { opening, rise, type Cut } from './stone'

// Profile across the course and through its depth. There is no solid
// panel behind the masonry: the only backing is lime in the actual joints.
const bed: XY[] = [
  [.011, .142], [.015, .116], [.016, .041], [.015, -.049], [.009, -.067],
  [-.009, -.067], [-.015, -.049], [-.016, .04], [-.015, .116], [-.012, .144],
  [-.008, .15], [-.005, .151], [0, .148], [.006, .147], [.01, .149],
]
const pointing: XY[] = [
  [.034, .164], [.028, .155], [.013, .144], [.009, .124], [-.012, .121],
  [-.019, .145], [-.029, .161], [-.033, .164], [-.024, .168], [-.017, .169],
  [-.014, .172], [-.01, .171], [.001, .174], [.009, .171], [.017, .173], [.022, .168],
]

function trowel(seed: number) {
  const m = new Workshop(), rng = random(seed), lime = dye(0xfdeacc)
  function lay(x: number, y: number, length: number, angle: number, finish = false) {
    const n = Math.ceil(length / .008), phase = rng() * 17
    m.at([x, y, 0], [0, 0, angle], () => {
      m.mould(lime, [0, 0, 0], sequence(n + 1, j => {
        const run = length * j / n
        const wobble = Math.sin(48 * run + phase) + .63 * Math.sin(71 * run + phase * 2)
        const outline = (finish ? pointing : bed).map(([w,z]): XY => {
          const edge = finish ? Math.abs(w) ** 2 * 800 : .34
          const rough = rng() - .5
          return [
            w * (1 + edge * (.31 * rough + .093 * wobble)) + .0013 * wobble,
            z + .0026 * wobble + (.002 + .002 * edge) * rough,
          ]
        })
        return [run, outline, .867 + .045 * wobble + .1 * rng()]
      }))
    })
    // The underside of a bed sheds small tongues when the next course
    // bears down. The skim coat has a longer, torn margin.
    if (angle === -pi / 2 && y > .05) for (let i = 0; i < length * 14; i++) {
      const u = x + length * (.04 + .91 * rng()), z = finish ? .17 : .155
      const hang = .014 + .039 * rng(), r = .0024 + .0057 * rng()
      m.tube(lime, [[u, y, z - .01], [u, y - .006, z], [u + .003, y - hang * .47, z + .004],
        [u + .002, y - hang, z + .006]], [r * 1.1, r, .84 * r, .13 * r], 8, 8)
    }
  }
  const size = () => m.batches.get(plain.finish)?.indices.length ?? 0
  function pour(parent: Group, finish: Finishes, name: string) {
    const geometry = cast(m, plain, name), object = mesh(parent, geometry, finish.mortar, 0, 0, 0)
    m.batches.clear()
    object.name = name
    return (indices: number, pressure: number) => {
      object.visible = indices > 0
      object.scale.z = mix(.9, 1, pressure)
      geometry.setDrawRange(0, 3 * Math.floor(indices / 3))
    }
  }
  return { lay, size, pour }
}

export function bedding(parent: Group, finish: Finishes, index: number, cut: Cut) {
  const { leftEdge, rightEdge, row, span, right } = cut
  const low = row * rise, last = index === 22
  const m = trowel(7117 + 563 * index)
  m.lay(leftEdge, low, span, -pi / 2)
  const base = m.size()
  if (!right) m.lay(leftEdge, low + .007, rise - .014, 0)
  if (right || row < 10 || last) m.lay(rightEdge, low + .007, rise - .014, 0)
  if (row === 10) m.lay(rightEdge, low + rise, span, pi / 2)
  const total = m.size(), pour = m.pour(parent, finish, `Lime bed and returns · ${index + 1}`)
  return (u: number) => {
    const spread = last ? ease(u, .22, .45) : ease(u, .018, .31)
    const pressure = last ? ease(u, .88, 1) : ease(u, .74, .95)
    pour(spread * base + pressure * (total - base), pressure)
  }
}

export function repoint(parent: Group, finish: Finishes) {
  const m = trowel(2331), low = rise * 10, high = low + rise
  m.lay(-opening, low, 2 * opening, -pi / 2, true)
  m.lay(opening, low, rise, 0, true)
  m.lay(opening, high, 2 * opening, pi / 2, true)
  m.lay(-opening, high, rise, pi, true)
  const total = m.size(), pour = m.pour(parent, finish, 'Four trowel passes · fresh closing plaster')
  return (plaster: number) => pour(total * plaster, 1)
}
