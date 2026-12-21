import type { Suit } from './wardrobe'
import {
  colour, fade, mix, sides, tau, type Dye, type Field, type Piece, type Pin, type Print,
} from './pattern'

const { sin, cos, min, max, PI } = Math
export type Edge = [angle: number, height: number][]

// A paper pattern is two polylines on the tailor's cylinder. A line can
// cross the back seam or wrap past a full turn. The same notation cuts
// the linings, lapels, sleeve tabs, skirt gores and boot trim.
function along(line: Edge, t: number) {
  const s = t * (line.length - 1), i = min(line.length - 2, Math.floor(s))
  const [a, h] = line[i], [b, k] = line[i + 1]
  return [mix(a, b, s - i), mix(h, k, s - i)]
}

export function welt(piece: Piece, at: Field, dye: Dye, line: Edge, radius = 1.8, depth = 3, n = 19) {
  piece.cord(dye, radius, t => {
    const [a, h] = along(line, t)
    return at(a, h, depth <= 3 ? min(depth, .8 * radius) : depth)
  }, n)
}

export function inset(piece: Piece, at: Field, ink: Print, left: Edge, right: Edge,
  depth = 6, width = 7, rows = 15, crown = 2, open?: 'mouth' | 'flap') {
  const cut = (u: number, t: number, lift: number, shade: number): [Pin, Dye] => {
    const [a, h] = along(left, t), [b, k] = along(right, t)
    const angle = mix(a, b, u), y = mix(h, k, u)
    return [at(angle, y, lift), fade(colour(ink, angle, y), shade)]
  }
  piece.patch(width, rows, (u, t) => {
    const roll = sin(PI * u) * sin(PI * t)
    const bevel = min(1, 12 * min(t, 1 - t, u, 1 - u))
    return cut(u, t, depth + crown * roll + 1.7 * bevel, .81 + .14 * bevel + .11 * roll)
  })
  // Turn the allowance into the supporting surface. Keep genuine openings
  // under flaps and inside pockets, but no floating single-sheet patches.
  if (open !== 'flap') {
    piece.patch(1, rows, (u, t) => cut(0, t, u ? depth : -1, .54 + .22 * u))
    piece.patch(1, rows, (u, t) => cut(1, t, u ? -1 : depth, .76 - .22 * u))
    piece.patch(width, 1, (u, t) => cut(u, 0, t ? depth : -1, .54 + .22 * t))
  }
  if (open !== 'mouth') piece.patch(width, 1, (u, t) => cut(u, 1, t ? -1 : depth, .76 - .22 * t))
}

export function band(piece: Piece, at: Field, low: number, high: number, ink: Print, depth = 4, n = 56) {
  piece.patch(n, 7, (u, v) => {
    const t = max(0, min(1, (v * 7 - 1) / 5))
    const a = (u - .5) * tau, h = mix(low, high, t)
    if (!v || v === 1) return [at(a, h, -1), fade(colour(ink, a, h), .55)]
    return [at(a, h, depth + 2.6 * sin(PI * t)), fade(colour(ink, a, h), .92 - .14 * cos(tau * t))]
  })
}

export function button(piece: Piece, at: Field, a: number, h: number, dye: Dye, radius = 7, depth = 9) {
  const pin = at(a, h, depth)
  if (depth > .4 * radius) {
    piece.cord(fade(dye, .62), .42 * radius, t => at(a, h, mix(-1, depth - .25 * radius, t)), 1, 7)
  }
  piece.stud(pin, at(a, h, depth + 1).p.sub(pin.p), radius, dye, radius * .49)
}

export function buttons(s: Suit, a: number, start: number, end: number, count: number,
  dye: Dye, radius = 7, depth = 9) {
  for (let j = 0; j < count; j++) {
    const h = mix(start, end, j / max(1, count - 1))
    button(h < .38 ? s.coat : s.metal, s.body, a, h, dye, radius, depth)
  }
}

export function cuffs(s: Suit, ink: Print, piping?: Dye, size = .092) {
  for (const { at } of s.arms) {
    band(s.coat, at, .989 - size, .989, ink, 2, 32)
    if (piping !== undefined) s.coat.cord(piping, 1.78, t => at(t * tau, .972, 5), 32)
  }
}

export function placket(s: Suit, ink: Dye, a: number, start: number, end: number, halfWidth = .092) {
  const line = (x: number): Edge => [[x, start], [x, end]]
  inset(s.coat, s.body, ink, line(a - halfWidth), line(a + halfWidth), 3, 4, 21)
  welt(s.coat, s.body, fade(ink, .52), line(a - halfWidth), 1.35, 4, 23)
}

/** A gusseted pocket with an actual shadow under its turned flap. */
export function pocket(s: Suit, a: number, h: number, w: number, drop: number,
  ink: Dye, flap: Dye, stud?: Dye, cant = 0) {
  const { body, coat } = s
  const line = (k: number): Edge => [
    [a + k * w * .338, h - drop], [a + k * w * .495, h - .809 * drop], [a + k * w * .5, h + k * cant],
  ]
  inset(coat, body, ink, line(-1), line(1), 5, 10, 10, 11, 'mouth')
  const edge: Edge = [...line(-1).reverse(), ...line(1)]
  welt(coat, body, fade(ink, 1.24), edge, 1.4, 5, 30)
  const end = (k: number): Edge => [[a + k * w * .505, h - .303 * drop + k * cant],
    [a + k * w * .55, h + .04 * drop + k * cant]]
  inset(coat, body, flap, end(-1), end(1), 13, 10, 5, 4, 'flap')
  if (stud !== undefined) button(h > .46 ? s.metal : coat, body, a, h - .185 * drop, stud, 6.6, 18)
}

export function belt(s: Suit, h: number, height: number, ink: Dye, buckle: Dye, a = 0) {
  const { coat, body } = s
  band(coat, body, h, h + height, ink, 6)
  for (const y of [h + .006, h + height - .006]) {
    coat.cord(fade(ink, 1.52), 1.42, t => body(t * tau, y, 8), 56, 5)
  }
  // The frame and tongue belong to Fabric: the whole waistband, including
  // this fastening, must follow the seated and kneeling shapes.
  const w = .184, y = h + height
  welt(coat, body, buckle, [[a - w, h], [a + w, h], [a + w, y], [a - w, y], [a - w, h]], 4, 12, 24)
  welt(coat, body, buckle, [[a - w, h + height * .5], [a + w - .04, h + height * .5]], 2.7, 12, 6)
  for (const x of [-2.49, -1.248, -.389, .501, 1.41, 2.871]) {
    inset(coat, body, fade(ink, 1.25), [[x - .04, h - .009], [x - .04, y + .009]],
      [[x + .04, h - .009], [x + .04, y + .009]], 10, 3, 5)
  }
}

export function knotted(s: Suit, h: number, ink: Dye, edge: Dye, a = .435, drop = .41) {
  const { coat, body } = s
  band(coat, body, h, h + .095, ink, 7)
  for (const k of sides) {
    const point = (j: number): Edge => [
      [a + .274 * k + j * .081, h - drop * (1 + k * .148) + j * .016],
      [a + .216 * k + j * .104, h - drop * .6], [a + .071 * k + j * .085, h + .056],
    ]
    inset(coat, body, ink, point(-1), point(1), 11, 6, 14, 6)
    welt(coat, body, edge, point(k), 1.56, 12, 18)
  }
  // Rounded knot with crossing folds instead of a sphere on the belt.
  coat.patch(14, 10, (u, t) => {
    const d = sin(PI * t) * sin(PI * u)
    return [body(a + (u - .5) * .363 + .091 * t, h + .123 * t - .015, 13 + d * 28),
      fade(ink, .81 + .33 * d - .123 * cos(15 * u - 6 * t))]
  })
}

export function crossover(s: Suit, ink: Dye, edge: Dye, h: number, width = .29, direction = 1) {
  const { coat, body } = s
  for (const k of [-direction, direction]) {
    const outside = k === direction
    const seam: Edge = outside ? [[.635 * k, h], [.13 * k, .562], [-.46 * k, .89], [-.874 * k, 1]] :
      [[-.124 * k, .69], [-.46 * k, .89], [-.874 * k, 1]]
    const side = (x: number): Edge => seam.map(([a, y]) => [a + x * width * (.36 + .3 * y), y])
    const d = outside ? 11 : 6
    inset(coat, body, ink, side(-1), side(1), d, 9, 21, 5)
    welt(coat, body, edge, side(k), 2.25, d + 2, 24)
  }
}

export function revers(s: Suit, shirt: Dye, facing: Dye, split: number, width = .81, trim?: Dye) {
  const { coat, body } = s
  const insetEdge = (k: number): Edge => [
    [.028 * k, split], [width * .28 * k, .733], [width * .333 * k, .781],
    [width * .417 * k, .819], [.87 * k, 1],
  ]
  inset(coat, body, shirt, insetEdge(-1), insetEdge(1), 4, 14, 24, 1.5)
  for (const k of sides) {
    const inner = insetEdge(k)
    const notch: Edge = [[.087 * k, split - .015], [.726 * k * width, .745],
      [.524 * k * width, .783], [.831 * k * width, .81], [1.288 * k, 1]]
    inset(coat, body, facing, k > 0 ? inner : notch, k > 0 ? notch : inner, 9, 7, 24, 6)
    welt(coat, body, trim ?? fade(facing, .63), notch, 1.6, 9, 24)
  }
}

export function tie(s: Suit, ink: Dye, bottom: number, width = .127, lean = 0) {
  const line = (k: number): Edge => [[lean + k * .009, bottom], [lean + k * width, bottom + .037],
    [k * width * .47, .865], [k * width * .6, .909]]
  inset(s.coat, s.body, ink, line(-1), line(1), 12, 6, 21, 5)
  inset(s.coat, s.body, fade(ink, 1.19), [[-.052, .87], [-.144, .957]], [[.062, .87], [.144, .957]], 16, 8, 6, 5)
}

/** A ribbed, rolled neck; the opening slopes down beneath the chin. */
export function roll(s: Suit, ink: Dye, height: number, bulk: number, ribs = 4) {
  s.coat.patch(64, ribs * 4, (u, t) => {
    const a = (u - .5) * tau, h = .917 + .082 * t
    const rib = sin(t * tau * ribs + .39 * sin(a * 5))
    const pin = s.body(a, h, 2 + bulk * sin(PI * t) + rib * 1.81)
    pin.p.y += .001 * height * t * (.76 - .32 * cos(a))
    return [pin, fade(ink, .861 + .124 * rib)]
  })
  s.coat.patch(64, 3, (u, t) => {
    const a = (u - .5) * tau
    const pin = s.body(a, .999, 2 + 1.81 * sin(.39 * sin(5 * a)) - 17 * t)
    pin.p.y += .001 * height * (1 - t ** 2) * (.76 - .32 * cos(a))
    return [pin, fade(ink, .86 - .37 * t)]
  })
}

export function piping(s: Suit, ink: Dye, h: number, radius = 2, depth = 3) {
  s.coat.cord(ink, radius, t => s.body(t * tau, h, min(depth, .8 * radius)), s.top.fall ? 96 : 72)
}
