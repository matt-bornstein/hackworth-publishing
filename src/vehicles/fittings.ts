import { letters } from './lettering.ts'
import {
  black, brass, ivory, lacquer, nickel, satin, shade, sides, steel, type Skin, type V, type Workshop,
} from './workshop.ts'

const red = lacquer(0x9a2422)
const thread = satin(0xb6976b)

export function stitches(m: Workshop, count: number, point: (t: number) => V, skin = thread, r = .0011) {
  for (let i = 0; i < count; i++) {
    m.rod(skin, point((i + .11) / count), point((i + .82) / count), r, 4, r, false)
  }
}

/** Turned bezels and engraved, inset gauges, read from the driver's side. */
export function instrument(m: Workshop, [x, y, z]: V, r: number, kind: 'speed' | 'clock' | 'oil' | 'fuel') {
  const speed = kind === 'speed'
  const clock = kind === 'clock'
  const dial = speed || clock ? ivory : black
  const ink = speed || clock ? shade : ivory
  const at = (dx: number, dy: number, depth: number): V => [x - r * dx, y + r * dy, z - r * depth]
  const polar = (a: number, rho: number, d: number) => at(Math.sin(a) * rho, Math.cos(a) * rho, d)
  const n = speed || clock ? 28 : 20
  m.turn(clock ? brass : nickel, [x, y, z], [0, 0, -1], [
    [.87 * r, -.04 * r], [r, .04 * r], [r, .18 * r],
    [.941 * r, .278 * r], [.829 * r, .264 * r], [.813 * r, .138 * r],
  ], n)
  m.rod(dial, at(0, 0, 0), at(0, 0, .177), .854 * r, n)
  const ticks = clock ? 24 : speed ? 32 : 12
  const sweep = clock ? Math.PI : 2.26
  for (let i = 0; i <= ticks - Number(clock); i++) {
    const a = sweep * (i * 2 / ticks - 1)
    const main = i % (clock ? 2 : 4) === 0
    m.rod(ink, polar(a, main ? .606 : .7, .194), polar(a, .774, .194),
      (main ? .024 : .012) * r, 4, .013 * r, false)
    if (speed && i % 8 === 0) letters(m, ink, `${i * 2.5}`, polar(a, .467, .193), .133 * r, -1)
  }
  if (speed) letters(m, ink, 'MPH', at(0, -.346, .194), .136 * r, -1)
  if (kind === 'oil') letters(m, ink, 'OIL', at(0, -.381, .194), .159 * r, -1)
  if (kind === 'fuel') {
    letters(m, ink, 'E', at(-.407, -.303, .194), .184 * r, -1)
    letters(m, ink, 'F', at(.407, -.303, .194), .184 * r, -1)
  }
  const angle = { speed: -.604, clock: .965, oil: .336, fuel: 1.051 }[kind]
  m.rod(clock ? black : red, polar(angle, -.14, .232), polar(angle, .676, .232), .052 * r, 6, .014 * r)
  if (clock) m.rod(black, at(0, 0, .228), polar(-1.078, .39, .228), .051 * r, 6, .027 * r)
  m.rod(brass, at(0, 0, .195), at(0, 0, .273), .085 * r, 10)
}

/** Chased fan motif with a sunburst centre, scaled to each piece of hardware. */
export function sunburst(m: Workshop, [x, y, z]: V, size: number, color: Skin, facing = 1) {
  const at = (u: number, v: number, h: number): V => [x + size * u, y + size * v, z + facing * size * h]
  for (const s of sides) {
    for (let i = 0; i < 4; i++) {
      const y = .12 - .078 * i
      m.rod(brass, at(s * .116, y, .023), at(s * (.982 - .13 * i), y + .085, .019),
        .041 * size, 6, .014 * size)
    }
  }
  m.rod(brass, at(0, 0, 0), at(0, 0, .079), .225 * size, 18, .214 * size)
  m.rod(color, at(0, 0, .078), at(0, 0, .096), .18 * size, 18)
  for (let j = 0; j < 8; j++) {
    const a = j * Math.PI / 4
    m.rod(j % 2 ? steel : nickel, at(0, 0, .106), at(.146 * Math.sin(a), .146 * Math.cos(a), .103),
      .023 * size, 5, .006 * size, false)
  }
}
