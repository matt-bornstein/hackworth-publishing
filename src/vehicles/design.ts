import { black, ivory, lacquer, nickel, satin, sides, type Skin, type V } from './workshop.ts'

export type CarKind = 'gatsby' | 'coupe' | 'taxi' | 'ford' | 'roadster'

interface Model {
  width: number
  length: number
  radius: number
  front: number
  rear: number
  seat: number
  rows: number[]
  waist: number
  paint: Skin
  wings: Skin
  hide: Skin
  stripe: Skin
  rim: Skin
}

const racingGreen = lacquer(0x174037)
const oxblood = lacquer(0x872c24)
const models: Record<CarKind, Model> = {
  gatsby: {
    width: 2, length: 5.9, radius: .446, front: 1.99, rear: -1.84,
    seat: .782, rows: [-.21, -1.48], waist: 1.155,
    paint: lacquer(0xffdd81), wings: lacquer(0xeeb34b), hide: satin(0x285844),
    stripe: racingGreen, rim: racingGreen,
  },
  coupe: {
    width: 1.9, length: 4.95, radius: .421, front: 1.61, rear: -1.54,
    seat: .762, rows: [-.265], waist: 1.162,
    paint: lacquer(0x214979), wings: lacquer(0x101e33), hide: satin(0x9c5831),
    stripe: ivory, rim: lacquer(0x1a3960),
  },
  taxi: {
    width: 1.9, length: 4.84, radius: .418, front: 1.585, rear: -1.55,
    seat: .798, rows: [.13, -1.02], waist: 1.213,
    paint: lacquer(0xf6ad28), wings: black, hide: satin(0x522d21),
    stripe: black, rim: lacquer(0xe2a12e),
  },
  ford: {
    width: 1.72, length: 3.96, radius: .377, front: 1.27, rear: -1.28,
    seat: .747, rows: [-.01, -.966], waist: 1.145,
    paint: lacquer(0x24262a), wings: black, hide: satin(0x282120),
    stripe: nickel, rim: satin(0x94562e),
  },
  roadster: {
    width: 1.86, length: 4.5, radius: .396, front: 1.46, rear: -1.41,
    seat: .683, rows: [-.31], waist: 1.05,
    paint: lacquer(0xfff9e9), wings: lacquer(0xeee5cc), hide: satin(0x89332d),
    stripe: oxblood, rim: oxblood,
  },
}

export function design(kind: CarKind) {
  const p = models[kind]
  const track = .4 * p.width // half-track, like the other lateral offsets
  return {
    ...p, kind, track, body: track - .105,
    step: p.seat - .405, floor: p.seat - .265,
    screen: p.rows[0] + (kind === 'ford' ? .57 : .675),
    back: p.rows.at(-1)! - .465,
    nose: p.front + p.radius * (kind === 'gatsby' ? .95 : 1.04),
  }
}

export type Car = ReturnType<typeof design>

/** Shared by the chrome housings and the moving beams, in chassis space. */
export function headlampMount(p: Car) {
  const radius = p.kind === 'ford' ? .112 : p.kind === 'gatsby' ? .159 : .137
  return { radius, height: p.waist - .154, offset: p.body * .595 + radius + .03, z: p.nose + .026 }
}

/** Driver, front passenger, then the rear bench. Y is the character root, not the cushion. */
export function carSeats(kind: CarKind): V[] {
  const p = design(kind)
  // US left-hand drive (+X looking forward), except the early right-hand-drive tourer.
  const driver = kind === 'gatsby' ? -1 : 1
  return p.rows.flatMap((z, i) => sides.map((s): V => [
    -s * driver * p.body * .47, p.seat + i * .04 - .45, z,
  ]))
}

/** Maximum width and overall length, including bumpers, in metres. */
export function carSize(kind: CarKind): [number, number] {
  const { width, length } = models[kind]
  return [width, length]
}
