import { stitch } from '../../amontillado/loom'
import { bell, blend, disk, fade, mix, Piece, sides, tau, v, type Dye, type Field } from '../../fitting/pattern'
import { band, button, inset, welt } from '../../fitting/seams'
import { tailor, type Legs, type Suit, type Top } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { bead, braid, flax, garment, milk, needle, yarn } from './atelier'
import type { Fitting } from './studies'

const { abs, cos, sin, PI } = Math

// Most changes of clothes start from the same paper pattern. Add ease,
// sleeve head and fullness independently of the frame beneath the garment.
type Style = Pick<Top, 'name' | 'dye'> & Partial<Omit<Top, 'frame'>> & {
  allowance?: number; pants: Legs['dye']; crease?: number; width?: Legs['width']; knee?: Legs['relief']
}

export function pattern(f: PortraitFit, fitting: Fitting, style: Style) {
  const { sitter } = fitting, { body, arm, leg } = sitter
  const { allowance = 0, knee, width, crease, pants, ...cut } = style
  const frame = body.map(([w, b, z], i) =>
    [w + allowance, b + allowance * (i === 3 ? .63 : 1), z + allowance * .81]) as Top['frame']
  const breadth = sitter.young ? 69 : 78
  const top: Top = {
    frame, arm, neck: [breadth, breadth - 6, 10],
    relief(a, h) {
      const dart = bell(abs(a), 1.16, .36) * bell(h, .69, .16)
      return 2.3 * sin(37 * h + 5 * cos(a * 2)) * bell(h, .28, .21) + dart * (6.3 * sin(h * 36 + a) - 5.1)
    },
    armRelief(a, h) {
      return 3.1 * cos(h * 71 + 4.16 * sin(2 * a)) * bell(h, .585, .094)
    },
    ...cut,
  }
  return tailor(f, top, {
    width: width ?? leg, crease: crease ?? .58, dye: pants, ripple: .8,
    relief(a, h, side) {
      const drag = 3.9 * sin(78 * h + 2 * sin(a * 2) + side) * bell(h, .51, .11)
      return drag + (knee?.(a, h, side) ?? 0)
    },
  }, { last: 'deck', upper: 0x55351f, sole: 0x332119, edge: 0x704e30 })
}

// Lock each fell and piping to the very same location (and hence weights)
// on the sleeves and back. Set-in sleeves, yoke and the deep turned hem
// all have narrow lines of individual pick stitches.
export function seams(s: Suit, thread: Dye, finish: Dye, rolled = false) {
  const stitches = new Piece()
  for (const { side, at } of s.arms) {
    const base = rolled ? .267 : .918
    const length = (t: number) => mix(.156, base, t)
    const a = (t: number) => side * (2.08 + .156 * sin(PI * t) - .48 * t)
    stitches.cord(finish, 1.76, t => at(a(t), length(t), .86), 33, 5)
    needle(stitches, thread, rolled ? 9 : 51, (t, lift) => at(a(t) + .051, length(t), 1.53 + lift))
    needle(stitches, thread, 42, (t, lift) => at(tau * t, .161, lift + .83))
    if (rolled) continue
    needle(stitches, thread, 37, (t, lift) => at(tau * t, .91, lift + 5.36))
    stitches.cord(finish, 1.44, t => at(PI * t * 2, .922, 4.1), 46)
  }
  const { body, hem } = s
  for (const k of sides) {
    const seam = (t: number) => k * (2.41 + .38 * sin(PI * t) - .08 * t)
    const level = (t: number) => mix(hem + .026, .894, t)
    stitches.cord(finish, 1.44, t => body(seam(t), level(t), 1.27), s.top.fall ? 85 : 49)
    needle(stitches, thread, s.top.fall ? 121 : 74,
      (t, d, h) => body(seam(t) - k * .026 + h * .0018, level(t), d + 1.39))
  }
  const yoke = (u: number, rise: number, over: number) =>
    body(PI + (u - .5) * 2.64, .837 + rise + .051 * cos(PI * u * 2), over)
  stitches.cord(fade(finish, 1.21), 1.73, u => yoke(u, 0, .86), 46)
  needle(stitches, thread, 61, (t, d) => yoke(t, .0067, .91 + d))
  stitches.cord(fade(finish, 1.27), 1.89, t => body(tau * t, hem + .013, 1.04), s.top.fall ? 144 : 93)
  needle(stitches, thread, 137, (t, d) => body(tau * t, hem + .026, 1.39 + d))
  garment(s, 'Felled seams · yoke and sleeve', stitches, yarn(s.f, 'satin', .32))
}

// Three- or four-ply braid worked round the wrist, stopping at the
// buttonholes. Roll the lining down inside the sleeve instead of painting
// an ending on the surface. The wrist opening clears the finger joints.
export function cuff(s: Suit, facing: Dye, binding: Dye, buttonMetal: Dye, length: number, puff: number) {
  const piece = new Piece()
  for (const { at, side } of s.arms) {
    const fold: Field = (a, h, over = 0) => {
      const arc = sin(PI * h)
      const start = .984 - length + .011 * sin(a + side)
      const curl = puff * (.43 + .57 * cos(6 * a - 5 * h)) * (1 - h) ** 1.6
      return at(a, mix(start, .984, h), 5.3 + 4.6 * arc + curl + over)
    }
    piece.patch(48, 13, (u, t) => [fold(u * tau, t), fade(facing, .85 + .14 * sin(PI * t) - .094 * cos(18 * t))])
    for (const h of [0, 1]) {
      piece.patch(48, 3, (u, t) => [fold(u * tau, h, -t * (9 + puff)), fade(facing, .8 - .39 * t)])
      piece.cord(binding, 1.63, t => fold(tau * t, h), 48)
      needle(piece, fade(binding, 1.36), 42, (u, d) => fold(tau * u, h ? .91 : .09, d), .52)
    }
    for (let i = 0; i < (length > .096 ? 3 : 2); i++) {
      const a = -side * (1.31 + .063 * i), h = .29 + i * (length > .096 ? .21 : .38)
      button(s.metal, fold, a, h, buttonMetal, 4.86, 2.3)
      piece.cord(fade(binding, .83), .66, u => fold(a + .17 * cos(tau * u), h + .046 * sin(tau * u), 1.13), 22, 4)
    }
  }
  stitch(s.f, 'Turned cuffs and buttonholes', piece, yarn(s.f, 'cloth', .66)).userData.refineAs = 'Fabric'
}

export function hose(s: Suit, ink: Dye, trim: Dye, boots = false) {
  const guards = new Piece()
  for (const { at } of s.legs) {
    const top = boots ? .324 : .411
    braid(guards, at, top - .021, boots ? .061 : .045, ink, trim, 48, 4.71, boots ? 0 : 11)
    for (const k of sides) {
      const seam = PI / 2 + k * .13
      needle(guards, fade(trim, .86), 42, (u, d) => at(seam, .042 + u * (top - .08), d + 1.3), .44)
    }
    if (boots) {
      band(s.trousers, at, .112, .172, fade(ink, .76), 6)
      for (const k of sides) guards.cord(trim, 1.23, u => at(tau * u, .142 + .028 * k, 7.7), 47)
      for (let j = 0; j < 4; j++) button(s.metal, at, PI / 2, .188 + .032 * j, trim, 4.31, 3.36)
      continue
    }
    // The little diamonds are actual thread, not a flat printed stripe.
    for (let j = 0; j < 7; j++) for (const k of sides) guards.cord(ink, .86, u => {
      const a = PI / 2 + k * (.19 * sin(PI * u) + .04 * cos(tau * u))
      return at(a, .071 + (j + u) * .039, 2.08)
    }, 11, 4)
    for (let j = 0; j < 4; j++) button(s.metal, at, PI / 2, top + .041 + .027 * j, trim, 4.18, 4)
  }
  stitch(s.f, boots ? 'Turnovers and boot straps' : 'Clocked stockings and knee ties',
    guards, yarn(s.f, boots ? 'calf' : 'cloth', .63))
}

// One deep leather belt with an actual rounded pin and stitched keeper.
// Running a point along a belt goes all the way around the body chart,
// including the back; the same morph drives the brass and the waist.
export function cinch(s: Suit, h: number, span: number, colour: Dye, stud: Dye, turn: number, thickness = 9) {
  const leather = new Piece(), buckle = new Piece()
  const at: Field = (a, y, d = 0) => s.body(a, h + y * span + .024 * sin(a - turn), d + thickness)
  leather.patch(96, 9, (u, t) => {
    const edge = sin(PI * t)
    return [at(tau * u, t, edge), fade(colour, .79 + .19 * edge - .08 * sin(u * tau * 13 + t * 3))]
  })
  for (const y of [0, 1]) {
    leather.patch(96, 3, (u, t) => [at(tau * u, y, -(thickness + 1) * t), fade(colour, .71)])
    leather.cord(fade(colour, 1.64), 1.37, u => at(u * tau, y, .7), 96)
    needle(leather, flax, 117, (u, d) => at(u * tau, y ? .911 : .089, d + .4), .43)
  }
  for (let j = 0; j < 6; j++) {
    const x = turn + tau * (j + .42) / 6
    inset(leather, at, fade(colour, 1.42), [[x - .057, -.12], [x - .057, 1.12]],
      [[x + .057, -.12], [x + .057, 1.12]], 4, 5, 9, 3)
    for (const y of [.084, .896]) button(buckle, at, x, y, stud, 3.23, 5.67)
  }
  const round = (a: number) => Math.sign(a) * abs(a) ** .47
  for (const k of sides) {
    buckle.cord(k < 0 ? stud : fade(stud, 1.27), k < 0 ? 3.6 : 1.78, u =>
      at(turn + (.181 + k * .018) * round(cos(tau * u)), .5 + (.61 + k * .073) * round(sin(tau * u)), 6.8), 48, 8)
  }
  buckle.cord(stud, 2.41, u => at(turn - .04, u, 6.9), 9)
  buckle.cord(stud, 2.03, u => at(turn - .043 + .232 * u, .52, 8.8 + sin(PI * u)), 11)
  for (let i = 0; i < 5; i++) {
    const a = turn - .31 - i * .12, pin = at(a, .5, 1.77)
    buckle.stud(pin, at(a, .5, 5).p.sub(pin.p), 3.1, stud, 1.18, true)
  }
  garment(s, 'Curried hide and keeper', leather, yarn(s.f, 'calf', .47))
  garment(s, 'Frame, tongue and ferrules', buckle, yarn(s.f, 'filigree'), 'Jewels')
}

// Soft gathers drawn over a double thread. Face the return with the same
// stock, never leave the viewer looking through an empty coat from above.
export function collar(s: Suit, linen: Dye, piping: Dye, width: number, count: number) {
  const ruff = new Piece()
  const at = (a: number, t: number, over: number) => {
    const wave = sin(a * count + t * 1.43)
    const h = .998 - width * (.81 + .14 * cos(a) + .052 * wave) * t
    return s.body(a + .013 * t * wave, h, 4.8 + t * (10 + 5.64 * wave) + 3.3 * sin(t * PI) + over)
  }
  ruff.patch(128, 12, (u, t) => {
    const a = tau * u
    return [at(a, t, 0), fade(linen, .86 + .09 * cos(a * count + t) + .09 * t)]
  })
  ruff.patch(128, 3, (u, t) => [at(tau * u, 0, -t * 8), fade(linen, .73)])
  ruff.cord(piping, 1.53, u => at(tau * u, 1, .73), 144, 6)
  needle(ruff, fade(piping, .83), 112, (u, d) => at(tau * u, .94, d))
  stitch(s.f, 'Gathered linen collar', ruff, yarn(s.f, 'satin', .72)).userData.refineAs = 'Fabric'
}

export function patches(s: Suit, wool: Dye, thread: Dye) {
  const cloth = new Piece()
  for (const { at, side } of s.legs) {
    const start = .435 + .016 * side
    const edge = (a: number, r: number, lift: number) =>
      at(.87 * r * sin(a) + .03, start + .073 * r * cos(a), lift)
    for (const layer of [0, 1]) {
      const height = 3.57 + layer * 3.41
      const radius = 1 - layer * .107
      cloth.patch(14, 14, (u, t) => {
        const { a, r } = disk(u, t)
        const pin = edge(a, radius * r, height + 1.61 * cos(a * 3 + r) * sin(PI * r))
        return [pin, blend(wool, thread, .06 + .091 * sin(a * 4 + r * 3) + layer * .122)]
      })
      cloth.patch(56, 2, (u, t) => [edge(tau * u, radius, height - 4.8 * t), fade(wool, .72)])
      cloth.cord(fade(wool, 1.6), 1.3, u => edge(tau * u, radius, height), 56)
      needle(cloth, thread, 34, (u, d) => edge(tau * u, radius - .051, height + d), .72)
    }
    // One more repair across the edge, with the thread deliberately
    // taking uneven bites across the rent.
    for (let j = 0; j < 9; j++) cloth.cord(thread, .82, t =>
      at(.084 * (j - 4) + .069 * t, start + .006 * sin(j) + .019 * (t - .5), 7.16 + 1.86 * sin(PI * t)), 5, 5)
  }
  stitch(s.f, 'Double knees and darning', cloth, yarn(s.f, 'cloth', .75)).userData.refineAs = 'Trim'
}

// Narrow linen bib with a rolled edge, lace loops and a deep turned hem.
export function apron(s: Suit, apron: Dye, edge: Dye, starched: boolean) {
  const linen = new Piece()
  const skirt = (u: number, t: number, depth = 0) => {
    const w = 2 * u - 1, flare = .98 + .11 * (1 - t)
    const a = w * flare
    const height = mix(s.hem + .113 + .08 * w ** 6, .31, t)
    const pinch = 4.7 * sin(19 * a + .52 * t) * bell(t, .86, .19)
    return s.body(a, height, depth + 11 + pinch + 2.61 * sin(7 * a + t))
  }
  linen.patch(52, 61, (u, t) => [skirt(u, t), fade(apron, .9 + .069 * cos(43 * u + t * 2))])
  for (const u of [0, 1]) {
    linen.cord(edge, 2.37, t => skirt(u, t), 62)
    needle(linen, fade(edge, .87), 69, (t, d) => skirt(u ? .987 : .013, t, d))
  }
  for (const t of [.003, .028, .034]) linen.cord(edge, t < .01 ? 2.42 : .93, u => skirt(u, t), 74)
  for (const k of sides) {
    inset(linen, s.body, apron, [[.32 * k - .075, .31], [.87 * k - .14, .93], [1.48 * k - .14, .98]],
      [[.32 * k + .075, .31], [.87 * k + .14, .93], [1.48 * k + .14, .98]], 6, 6, 23)
    welt(linen, s.body, edge, [[.32 * k, .31], [.87 * k, .93], [1.48 * k, .98]], 1.34, 8.5, 24)
  }
  inset(linen, s.body, apron, [[-.33, .29], [-.638, .762]], [[.33, .29], [.638, .762]], 9.14, 28, 24, 3)
  if (starched) {
    for (let j = 0; j < 22; j++) {
      linen.cord(edge, .94, u => s.body(-.636 + 1.272 * (j + u) / 22, .762 + .012 * sin(PI * u), 9.26), 11, 5)
      bead(linen, s.body(-.636 + 1.272 * (j + .5) / 22, .776, 10.1), v(1.7, 1.81, 1.4), milk, 4)
    }
  }
  braid(linen, s.body, .265, .064, apron, edge, 72, 15.4)
  garment(s, starched ? 'Pintucked apron and broderie' : 'Galley apron', linen, yarn(s.f, 'cloth', .68), 'Fabric')
}
