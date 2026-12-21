import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, satinwood, silver, tone, walnut, type Paint } from '../../../furniture/finishes'
import { front, mix, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { brocade, copper, darkWood, enamel, fabric, flat, iron, velvet } from '../studio'
import { bow, claret, cream, half, hatbox, hide, wheel } from './shop'

const { cos, sin } = Math

/** A headless tailor's form with a dropped sash, pleated gores and a scored
 * brass ferrule at the neck. The bridal train pools farther back on the rug. */
export function gown(m: Workshop, bridal = false) {
  const silk = bridal ? velvet(0xfff2d8) : velvet(0xc04a4c)
  const sash = bridal ? fabric(0xe1b882) : velvet(0x651b36)
  m.turn(rosewood, [0, 0, 0], [
    [0, .167], [.021, .185], [.047, .162], [.074, .091], [.118, .05], [.153, .061],
    [.178, .039], [.24, .034], [.91, .025],
  ], 24)
  for (const y of [.14, .29, .44]) m.hoop(brass, [0, y, 0], y < .19 ? .059 : .035, .005)
  const panels = [
    [bridal ? .058 : .348, bridal ? .421 : .283, .047], [.473, .267, .036], [.684, .228, .022],
    [.847, .216, .017], [.909, .181, .008], [.979, .178, .009], [1.061, .186, .015],
    [1.138, .167, .013], [1.259, .186, .008], [1.327, .202, .007],
    [1.402, .212, .005], [1.429, .198, .004], [1.458, .091, .002],
  ]
  function cut(u: number, j: number, lift = 0): P {
    const a = u * tau, [y, radius, fold] = panels[j]
    const train = bridal ? Math.max(0, -cos(a)) ** 3 * (j === 0 ? .32 : j === 1 ? .069 : 0) : 0
    const r = radius + fold * (cos(16 * a + y) + .24 * sin(9 * a)) + lift
    return [r * sin(a), y + (j ? 0 : .012 * sin(9 * a)), (r * .715 + train) * cos(a)]
  }
  m.patch(silk, 112, panels.length - 1, (u, v, _i, j) =>
    [...cut(u, j), .88 + .1 * cos(16 * tau * u + panels[j][0]), u * 3, v * 2], true)
  for (const j of [0, 3, 12]) {
    m.tube(sash, sequence(112, i => cut(i / 112, j)), .007, 7, 0, true)
  }
  m.patch(sash, 64, 2, (u, _v, _i, j) => [...cut(u, 3 + j, .009), 1, 2 * u, j * .15], true)
  bow(m, [.116, .92, .131], .118, sash)
  m.turn(cream, [0, 0, 0], [[1.386, .101], [1.45, .095], [1.493, .069], [1.537, .069]], 28, .8)
  m.turn(brass, [0, 1.533, 0], [[0, .073], [.016, .073], [.022, .056], [.043, .023], [.058, .029], [.08, 0]], 22)
  // Scalloped seed-bead fringe around the lower skirt.
  radial(16, a => {
    const line = sequence<P>(10, k => {
      const u = (a + k * tau / 144) / tau
      const [x, y, z] = cut(u, 0, .004)
      return [x, y - .031 * sin(pi * k / 9), z]
    })
    m.tube(gilt, line, .002, 5)
    m.bead(ivory, line[5], [.006, .012, .006])
  })
  if (bridal) {
    for (const s of signs) {
      m.patch(tone(brocade, 1.25), 44, 24, (u, v) => {
        const wave = cos(u * 19 + 4 * v)
        return [s * (.185 + (u - .27) * (.16 + .32 * (1 - v))) * (1.12 - v ** 8 * .34),
          .166 + v * 1.299 + .017 * (1 - v) * sin(22 * u), -.168 - .33 * (1 - v) + .09 * v ** 8 + .032 * wave,
          .9 + .1 * wave, 1.2 * u, v * 3]
      })
    }
  } else {
    // Black jet and cream glass follow the actual neckline.
    for (let i = -18; i <= 18; i++) {
      const a = i * .074
      m.bead(i % 3 ? ebony : ivory, [.134 * sin(a), 1.456 - .143 * cos(a), .159 * cos(a)], .0076)
    }
  }
}

function spool(m: Workshop, p: P, cloth: Paint) {
  m.turn(satinwood, p, [[0, .033], [.008, .033], [.009, .018], [.079, .018], [.08, .033], [.09, .033]], 16)
  m.disc(cloth, [p[0], p[1] + .044, p[2]], .029, .069, 20)
  for (let i = 0; i < 5; i++) m.hoop(cloth, [p[0], p[1] + .019 + i * .012, p[2]], .029, .0016, 16)
}

export function treadle(m: Workshop) {
  const japan = enamel(0x181a17)
  for (const s of signs) {
    const x = .45 * s
    m.rod(iron, [x, .044, -.273], [x, .044, .273], .023)
    for (const k of signs) {
      m.bead(iron, [x, .031, .273 * k], [.031, .031, .031])
      m.tube(iron, [[x, .041, k * .254], [x, .169, k * .181], [x, .48, .119 * k], [x, .731, k * .243]],
        [.019, .024, .017, .029], 10, 18)
    }
    m.at([x, .403, 0], [0, half, 0], () =>
      m.at([0, 0, 0], front, () => m.outline(iron, [0, 0, 0], oval(.241, .432, .12, 8), .016)))
    m.block(walnut, [s * .429, .652, 0], [.29, .124, .491], .012)
    m.bead(brass, [s * .431, .651, .266], [.023, .019, .024])
  }
  m.rod(iron, [-.472, .148, 0], [.472, .148, 0], .022)
  m.rod(iron, [-.472, .507, -.063], [.472, .507, -.063], .022)
  m.at([.322, .324, -.014], [0, half, 0], () => wheel(m, [0, 0, 0], .213, iron))
  m.at([0, .147, .028], [.216, 0, 0], () => {
    m.outline(iron, [0, 0, 0], oval(.442, .256, .049), .013)
    for (let j = -7; j <= 7; j++) m.rod(iron, [j * .027, 0, -.12], [j * .027, 0, .12], .006)
    m.rod(iron, [.188, 0, .085], [.321, .241, .088], .008)
  })
  m.block(walnut, [0, .75, 0], [1.235, .068, .607], .011, .063)
  m.outline(brass, [0, .747, 0], oval(1.235, .608, .063), .002)
  m.block(japan, [.053, .795, -.033], [.654, .026, .292], .008, .041)
  m.outline(gilt, [.053, .809, -.033], oval(.604, .246, .029), .0022)
  m.turn(japan, [.189, .801, -.044], [[0, .096], [.027, .084], [.051, .068], [.164, .056], [.23, .064], [.28, .057]], 24, .826)
  m.tube(japan, [[.21, 1.017, -.044], [.127, 1.069, -.044], [-.134, 1.064, -.044], [-.184, 1.035, -.044]],
    [.069, .059, .042, .053], 16, 18)
  m.turn(japan, [-.182, .912, -.044], [[0, .031], [.022, .044], [.12, .057], [.16, .051], [.181, .025]], 22)
  for (const y of [.939, 1.054]) m.hoop(gilt, [-.182, y, -.044], y > 1 ? .053 : .046, .0034)
  m.rod(silver, [-.182, .811, -.044], [-.182, .942, -.044], .004)
  m.block(silver, [-.182, .818, -.046], [.061, .011, .072], .002)
  m.rod(brass, [.19, 1.04, -.044], [.352, 1.04, -.044], .012)
  m.at([.316, 1.04, -.044], [0, half, 0], () => wheel(m, [0, 0, 0], .111, japan, 8))
  for (const s of signs) m.rod(hide, [.322, .324, -.014 + .211 * s], [.316, 1.039, -.044 + .111 * s], .004)
  spool(m, [.105, 1.124, -.044], claret)
  m.tube(claret, [[.093, 1.174, -.017], [-.188, 1.103, -.022], [-.209, .971, .003], [-.182, .823, -.041]], .0016)
  for (const [i, col] of [0x516f7c, 0xbb894e, 0xe5d4be].entries()) spool(m, [.447 + .039 * (i % 2), .784, -.162 + .104 * i], fabric(col))
  // Half-hemmed cotton spilling off the work surface in small pleats.
  for (const s of signs) m.patch(fabric(0x8aadb3), 28, 20, (u, v) => {
    const hanging = Math.max(0, .54 - v)
    const ripple = .012 * sin(27 * u + 2 * v)
    return [-.354 + (u - .5) * .48, .825 - .89 * hanging + .57 * ripple + s * .001,
      .328 - .891 * Math.max(0, v - .54) + .064 * hanging + ripple, 1 + 9 * ripple, u, v]
  }, false, s < 0)
}

export function washday(m: Workshop) {
  m.turn(iron, [0, 0, 0], [[0, .336], [.025, .345], [.314, .422], [.333, .421], [.331, .404], [.039, .33]], 40, .762)
  for (const y of [.036, .226, .317]) m.outline(silver, [0, y, 0], sequence(40, i => {
    const a = tau * i / 40, r = .342 + y * .246
    return [r * sin(a), .76 * r * cos(a)]
  }), .007)
  for (const s of signs) {
    m.tube(iron, [[.389 * s, .268, -.088], [.48 * s, .289, -.059], [.48 * s, .289, .059], [.389 * s, .268, .088]], .015, 9, 12)
  }
  m.at([-.082, .07, .067], [-.366, -.132, .077], () => {
    for (const s of signs) m.block(satinwood, [.166 * s, .411, 0], [.041, .82, .049], .006)
    for (const h of [.117, .73]) m.block(walnut, [0, h, 0], [.319, .142, .045], .005)
    for (let i = 0; i < 20; i++) m.rod(silver, [-.149, .181 + i * .024, 0], [.149, .181 + i * .024, 0], .015, .015, 10)
  })
  for (let j = 0; j < 6; j++) {
    const a = j * tau / 6
    m.bead(fabric(j % 2 ? 0x878b83 : 0xffe6bb), [.23 * sin(a), .23, .13 * cos(a)], [.152, .126, .102], 16, 8)
  }
  m.block(flat(0xd1af72), [.218, .341, .086], [.105, .04, .051], .012)
}

export function stove(m: Workshop) {
  const blue = enamel(0x404847)
  for (const s of signs) for (const d of signs) {
    m.rod(iron, [.223 * s, .018, .202 * d], [.139 * s, .261, .162 * d], .024, .039)
    m.bead(iron, [.223 * s, .023, .202 * d], [.049, .023, .036])
  }
  m.turn(blue, [0, 0, 0], [
    [.167, .269], [.193, .322], [.237, .299], [.263, .271], [.339, .252], [.39, .282],
    [.508, .308], [.743, .274], [.812, .204], [.896, .19], [.922, .27], [.957, .267],
  ], 38)
  for (const y of [.203, .383, .507, .932]) m.hoop(iron, [0, y, 0], y === .383 ? .285 : y === .932 ? .27 : .312, .009, 36)
  for (const [y, h, z] of [[.293, .128, .256], [.595, .244, .288]]) {
    m.block(iron, [0, y, z], [.328, h, .064], .017, .036)
    m.at([0, y, z + .032], front, () => {
      m.outline(bronze, [0, .003, 0], oval(.287, h - .026, .036), .009)
      for (let i = -2; i <= 2; i++) m.block(ebony, [.041 * i, .003, 0], [.022, .009, h * .52], .004)
      m.bead(brass, [.13, .026, 0], .023)
    })
  }
  m.turn(copper, [.083, .957, .037], [[0, .105], [.033, .132], [.138, .101], [.151, .081], [.17, .066], [.185, .026]], 28)
  m.bead(ebony, [.083, 1.149, .037], .023)
  m.tube(copper, [[-.017, 1.014, .038], [-.082, 1.041, .038], [-.129, 1.112, .038], [-.17, 1.108, .038]],
    [.045, .035, .022, .017], 12, 16)
  m.tube(iron, [[.08, 1.063, -.072], [.08, 1.261, -.056], [.08, 1.274, .108], [.08, 1.061, .129]], .012, 9, 16)
  m.tube(iron, [[-.104, .819, -.128], [-.104, 1.719, -.128], [-.104, 1.849, -.217], [-.104, 1.863, -.433]], .077, 20, 20)
  for (const y of [1, 1.589]) m.hoop(ebony, [-.104, y, -.128], .079, .009)
}

function slipper(m: Workshop, pos: P, p: Paint) {
  m.at(pos, [0, -.144, 0], () => {
    const shape = sequence<[number, number]>(32, i => {
      const a = tau * i / 32
      return [sin(a) * (.042 + .012 * cos(a)), .129 * cos(a)]
    })
    m.rod(mahogany, [0, 0, -.091], [0, .071, -.094], .009, .022)
    m.patch(p, 32, 6, (u, v) => {
      const [x, z] = shape[Math.round(u * 32) % 32]
      const h = .005 + .066 * Math.min(1, Math.max(0, .37 - 8 * z))
      return [x * (1 - .13 * v), h + v * (.034 + .018 * cos(u * tau)), z * (1 - .16 * v), 1, u, v]
    }, true)
    m.bead(p, [0, .028, .078], [.043, .027, .056], 20, 8)
    m.bead(cream, [0, .069, -.07], [.031, .013, .042], 16, 6)
    bow(m, [0, .05, .056], .036, claret)
  })
}

export function fitting(m: Workshop, bridal = false) {
  hatbox(m, [-.15, 0, -.085], .213, bridal ? velvet(0xe9b0a3) : fabric(0x729692))
  hatbox(m, [.229, 0, -.144], .139, cream, velvet(0x325961))
  for (const s of signs) slipper(m, [.11 + s * .061, .003, .163 + .021 * s], bridal ? cream : enamel(0x444142))
  m.at([-.212, .018, .188], [0, -.32, 0], () => {
    // Hinged clasp on a gathered little evening purse.
    m.bead(claret, [0, .067, 0], [.111, .081, .047], 24, 8)
    m.rod(gilt, [-.086, .123, 0], [.086, .123, 0], .007)
    for (const s of signs) m.bead(brass, [s * .01, .143, 0], .011)
    m.tube(gilt, sequence(27, i => [.083 * cos(i * pi / 26), .128 + .076 * sin(i * pi / 26), 0]), .003)
  })
}

export function foldingFan(m: Workshop, p: P, color = claret) {
  m.at(p, [-1.361, .22, 0], () => {
    const tip = (u: number, r: number): P => {
      const a = mix(-1.163, 1.163, u)
      return [sin(a) * r, cos(a) * r, .008 * cos(36 * pi * u)]
    }
    m.patch(color, 36, 5, (u, v) => [...tip(u, .113 + v * .13), .91 + .09 * cos(36 * pi * u), u, v])
    for (let i = 0; i <= 18; i++) m.rod(satinwood, [0, 0, 0], tip(i / 18, .243), .004, .0028, 6)
    m.tube(gilt, sequence(37, i => tip(i / 36, .239)), .002, 5)
    m.bead(brass, [0, 0, 0], .011)
  })
}

export function vanityStool(m: Workshop, shade: Paint) {
  for (const k of signs) for (const s of signs) m.turn(rosewood, [.231 * k, 0, .143 * s], [
    [0, .021], [.046, .028], [.068, .019], [.284, .027], [.31, .035], [.363, .029],
  ], 14)
  m.block(darkWood, [0, .353, 0], [.561, .056, .398], .014, .041)
  m.block(shade, [0, .399, 0], [.584, .093, .413], .033, .079)
  m.outline(gilt, [0, .417, 0], oval(.58, .412, .073), .004)
}
