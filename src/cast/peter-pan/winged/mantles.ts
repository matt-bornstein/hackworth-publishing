import { stitch } from '../../amontillado/loom'
import { bell, blend, disk, ease, fade, folds, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import { band, roll } from '../../fitting/seams'
import { finish as close, tailor, type Suit, type Top } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { film } from './film'
import { studies, type Swimmer } from './studies'

const { sin, cos, PI } = Math
const sizes: Record<Swimmer, Pick<Top, 'frame' | 'arm' | 'neck'>> = {
  mermaid: {
    frame: [[187, 135, 123], [161, 128, 113], [193, 148, 124], [194, 124, 118]],
    arm: [81, 68, 48, 54, 36], neck: [73, 68, 16],
  },
  mermaid2: {
    frame: [[181, 124, 106], [146, 109, 98], [173, 132, 101], [181, 104, 98]],
    arm: [69, 64, 42, 44, 33], neck: [65, 62, 10],
  },
  mermaid3: {
    frame: [[167, 119, 111], [135, 108, 87], [156, 124, 104], [162, 102, 91]],
    arm: [63, 56, 39, 46, 32], neck: [60, 58, 14],
  },
}

function jacket(who: Swimmer): Top {
  const { name, dye: [ground, facing, bead] } = studies[who]
  return {
    ...sizes[who], name: name + ' · closed sea-silk tunic',
    // End above the thigh weighting zone. The tail continues *inside*
    // this doubled hem; the selvedge of the mantle covers the join.
    length: -68, crumple: .71,
    relief: (a, h) => 2.14 * sin(17 * a + 6 * h) + 3.13 * bell(h, .27, .08) * cos(42 * h + 4 * a),
    armRelief: (a, h) => 2.17 * sin(7 * a - 13 * h) + 2.14 * bell(h, .82, .096) * cos(75 * h),
    dye: (a, h) => blend(facing, ground, .4 + .19 * cos(13 * a + 8 * h)),
    sleeve(a, t, k) {
      const ray = sin(a * 6 - 11 * t * k + 1.1 * sin(t * 7))
      return blend(ground, bead, .16 * ray * ray * ease(.38, .91, t))
    },
  }
}

// Warp and weft both follow the fitted body. Their displacements are
// equal and opposite at each crossing. The narrow gaps reveal the opaque
// tunic, including along the backbone and under the raised arms.
function basket(s: Suit, who: Swimmer) {
  const [ground, facing, trim] = studies[who].dye
  const n = who === 'mermaid' ? 22 : who === 'mermaid2' ? 18 : 24
  const rows = who === 'mermaid2' ? 10 : 12, weft = new Piece()
  function knot(x: number, y: number, over: number) {
    const r = x / n, t = y / rows
    const a = tau * r + (who === 'mermaid2' ? -.67 : .24) * t + .016 * cos(tau * t)
    const drape = who === 'mermaid' ? .061 * sin(a) : who === 'mermaid2' ? .024 * cos(a * 6) : -.071 * cos(2 * a)
    const h = mix(.184, .839, t) + drape * t ** 2
    const lift = 10.1 + over * 3.3 * cos(PI * x) * cos(PI * y)
    return s.body(a, h, lift)
  }
  for (let i = 0; i < n; i++) {
    const warp = i % 4 === 0 ? blend(ground, trim, .16) : ground
    s.trousers.patch(rows * 5, 5, (t, u) => {
      const w = u - .5, ridge = sin(PI * u)
      return [knot(i + w * .834, t * rows, 1), fade(warp, .77 + .25 * ridge + .049 * sin(tau * 9 * t))]
    })
  }
  for (let j = 0; j <= rows; j++) {
    const silk = j === 0 || j === rows ? trim : j % 2 ? blend(ground, facing, .58) : ground
    weft.patch(n * 6, 6, (u, t) => {
      const width = (t - .5) * (.74 + .07 * sin(tau * 12 * u))
      return [knot(u * n, j + width, -1), fade(silk, .73 + .24 * sin(PI * t))]
    })
  }
  const weftMesh = stitch(s.f, 'Woven kelp · transverse bands', weft, film(s.f, 'kelp'))
  folds(weftMesh.geometry, s.f.p.hips.y, s.f.p.calfL.y)
  weftMesh.updateMorphTargets()
  weftMesh.userData.followsCloth = true
}

// A frilled mantle is stitched to the standing collar, with uneven,
// rolled ends over the shoulders. The solar, cockle and crescent clasps
// below mark the same women in daylight and at the turn of the moon.
function ruff(s: Suit, who: Swimmer) {
  const { body } = s, [ground, facing, trim, nacre] = studies[who].dye
  const fronds = new Piece(), cord = new Piece(), n = who === 'mermaid' ? 16 : who === 'mermaid2' ? 23 : 13
  const jade = who === 'mermaid', coral = who === 'mermaid2'
  for (let i = 0; i < n; i++) {
    const a = i * tau / n
    const reach = jade ? .231 + .098 * sin(a) : coral ? .177 + .066 * cos(7 * a) : .26 + .076 * cos(2 * a)
    const at = (t: number, w: number, d = 0) => {
      const flare = .53 + .52 * sin(PI * t * .84) + .056 * cos(9 * t)
      const twist = jade ? .34 : coral ? -.11 : .28 * sin(a)
      const angle = a + .96 * PI / n * w * flare + twist * t
      const h = .968 - reach * t + .051 * t * w * w
      const ripple = (coral ? 6.72 : 3.17) * sin(7 * w - 4 * t)
      const lift = 10 + 14.4 * t + 9.3 * sin(PI * t) + (3.16 + ripple) * (1 - w * w)
      return body(angle, h, lift + d)
    }
    const tip = i % 3 ? nacre : trim
    fronds.patch(24, 13, (t, u) => {
      const dye = blend(i % 3 ? ground : facing, tip, .079 + .54 * ease(.69, 1, t))
      return [at(t, 2 * u - 1), fade(dye, .87 + .134 * sin(PI * u))]
    })
    for (const k of sides) {
      cord.cord(trim, 1.43, t => at(t, k), 24, 5)
      for (let j = 0; j < 4; j++) cord.cord(fade(trim, .81), .82,
        t => at(.11 + j * .172 + .25 * t, k * .89 * t, .88), 13, 4)
    }
    cord.cord(nacre, 1.25, t => at(t, 0, .63), 24)
    cord.stud(at(1, 0), v(sin(a), 0, cos(a)), 3.57, nacre, 2.5)
  }
  roll(s, facing, 11, 7.42)
  band(s.coat, body, s.hem + .003, .19, ground, 8.3, 72)
  for (const h of [s.hem + .016, .169]) {
    s.coat.cord(trim, 1.84, t => body(t * tau, h, 9.55), 72)
  }
  // Each bracer flares towards the wrist and has a laced inner seam.
  for (const { at, side } of s.arms) {
    for (let i = 0; i < 7; i++) {
      const blade = (t: number, u: number) => {
        const a = (i + .935 * u) / 7 * tau + side * .67 * t
        return at(a, .717 + .246 * t - .031 * (1 - t) * sin(PI * u), 5.1 + t * 6.8 + 3 * sin(PI * u))
      }
      fronds.patch(14, 8, (t, u) => [blade(t, u), blend(facing, ground, u)])
      cord.cord(trim, 1.41, t => blade(t, .026), 15, 5)
      cord.stud(blade(.903, .52), blade(1, .52).p.sub(blade(.81, .52).p), 3.6, nacre, 3.4)
    }
    for (const h of [.705, .962]) band(s.coat, at, h, h + .032, facing, 7, 34)
  }
  stitch(s.f, 'Kelp shoulder fronds and bracers', fronds, film(s.f, 'kelp')).userData.refineAs = 'Fabric'
  stitch(s.f, 'Stipes and salt pearls', cord, { ...film(s.f, 'fin'), metalness: .26 })
}

function clasp(s: Suit, who: Swimmer) {
  const [, facing, trim, nacre] = studies[who].dye
  const jade = who === 'mermaid', coral = who === 'mermaid2'
  const angle = jade ? -.316 : coral ? .14 : .39
  const centre = s.body(angle, .736, 32), normal = v(sin(angle), .19, cos(angle)).normalize()
  const across = v(normal.z, 0, -normal.x).normalize(), up = normal.clone().cross(across)
  function at(a: number, r: number, height = 0): Pin {
    const x = cos(a), y = sin(a)
    const w = coral ? 1 + .096 * cos(11 * a) : 1
    const relief = coral ? 4.1 * cos(11 * a) : 1.2 * sin(3 * a)
    const p = centre.p.clone().addScaledVector(across, mm * x * 40 * r * w)
      .addScaledVector(up, mm * y * (jade ? 39 : 46) * r * w)
      .addScaledVector(normal, mm * (height + 12 * (1 - r * r) + relief * r))
    return { p, bind: centre.bind }
  }
  const shell = s.shoes
  shell.patch(31, 31, (u, t) => {
    const { a, r } = disk(u, t)
    const light = coral ? .67 + .25 * cos(a * 11) : jade ? .31 + .27 * cos(a * 2 - r * 14) : .78 * ease(.48, -.04, cos(a) * r)
    return [at(a, r), blend(facing, nacre, light)]
  })
  shell.patch(84, 4, (u, t) => [at(tau * u, 1 - .21 * t, -23 * t), fade(trim, .94 - .44 * t)])
  shell.cord(trim, 1.96, u => at(u * tau, 1), 84, 7)
  if (jade) {
    shell.cord(trim, 1.83, t => at(tau * 2.73 * t, .053 + .92 * t ** 1.4, 1.1), 116)
    for (let j = 0; j < 24; j++) {
      const t = .41 + .024 * j
      shell.cord(nacre, .93, u => at(tau * (t * 2.73 + .063 * sin(PI * u)),
        .053 + .92 * (t - u / 2.73) ** 1.4, .56), 14, 5)
    }
  } else if (coral) {
    for (let j = 0; j < 11; j++) shell.cord(trim, 1.47, t => at(tau * j / 11, .14 + .86 * t, 1.4), 16)
  } else {
    for (const k of sides) shell.cord(trim, 2.26, t => at((t - .5) * PI, 1 - (.52 + k * .29) * sin(PI * t), 2), 42)
  }
  for (let j = 0; j < 21; j++) shell.stud(at(j * tau / 21, .93, 1.9), normal, 2.14, nacre, 2.53)
  shell.stud(at(0, 0, 1), normal, 7.11, nacre, 6.9)
}

export function mantle(f: PortraitFit, who: Swimmer) {
  // Common waterline but different upper bodies. The yoke, neck, face,
  // wrists and their bind positions stay exactly where they were fitted.
  f.p.hips.y = .876
  f.p.waist.y = .969
  const s = tailor(f, jacket(who), { dye: 0, width: [29, 48, 46, 79] }, { last: 'wrap', edge: 0, upper: 0, sole: 0 })
  // The shared cutter returns lower-body patterns. Repurpose both worker
  // slots BEFORE finishing so no shoe or trouser is ever made into a mesh.
  s.trousers = new Piece()
  s.shoes = new Piece()
  basket(s, who)
  ruff(s, who)
  clasp(s, who)
  close(s)
  f.fabric.material.setValues(film(f, 'kelp'))
  f.trim.material.setValues({ ...film(f, 'kelp'), name: 'Woven kelp · warp' })
  folds(f.trim.geometry, f.p.hips.y, f.p.calfL.y)
  f.trim.updateMorphTargets()
  f.trim.userData.followsCloth = true
  f.jewels.material.setValues({
    ...film(f, 'fin'), name: `${studies[who].look} · shell clasp`, metalness: .33, iridescence: .93,
  })
}
