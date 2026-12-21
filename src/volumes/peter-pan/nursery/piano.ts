import { Color, InstancedMesh, Matrix4 } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, tone, walnut } from '../../../furniture/finishes'
import { garland, leaf, rosette, screw } from '../../../furniture/ornament'
import { seat } from '../../../furniture/seamwork'
import { front, oval, pi, signs, Workshop, type P, type XY } from '../../../furniture/workshop'
import { group } from '../../../world/workshop'
import { carve, clamp, cut, origin, panel, scan, type House } from './workroom'

const { cos, sin } = Math
const felt = paint('batiste', 0x9e3230), casewood = cut(0xc88b66)
const spacing = .02356, center = 6.7, pin = -.472, reach = .182
const accidental = (i: number) => i >= 0 && i < 51 && i % 7 !== 1 && i % 7 !== 4
const keyX = (i: number) => (i - 25.5) * spacing

/** The black keys are let into the sides of the naturals. B, C, E and
 * F are only notched on one side; top C has no adjacent sharps. */
function natural(notch: number) {
  const m = new Workshop()
  const edge = spacing / 2 - .00039
  const path = (b: number): XY[] => {
    const r = edge - b, outline: XY[] = [[r, .194 - b]]
    if (notch & 2) outline.push([r, .116 + b], [r - .007, .116 + b], [r - .007, b])
    else outline.push([r, b])
    if (notch & 1) outline.push([.007 - r, b], [.007 - r, .116 + b], [-r, .116 + b])
    else outline.push([-r, b])
    outline.push([-r, .194 - b])
    return outline
  }
  m.mould(ivory, origin, [[-.026, path(.0005)], [-.022, path(0)], [-.0014, path(0)], [0, path(.0011)]])
  m.block(tone(ivory, .75), [0, -.024, .191], [.021, .024, .006], .0007)
  return m.batches.get(ivory.finish)!.mesh(ivory.finish)
}

function keyboard(p: House) {
  const frame = p.live('Cottage piano · natural key balance rail', [center, .75, pin])
  const left = group(frame), right = group(frame)
  left.name = 'Bass · ivory contact'
  right.name = 'Treble · ivory contact'
  const keys: { mesh: InstancedMesh; slot: number }[] = []
  const mat = new Matrix4(), color = new Color()
  const indices = [0, 1, 2, 3].map(() => [] as number[])
  for (let i = 0; i < 52; i++) indices[+accidental(i - 1) + 2 * +accidental(i)].push(i)
  indices.forEach((row, notch) => {
    if (!row.length) return
    const pattern = natural(notch)
    const mesh = new InstancedMesh(pattern.geometry, pattern.material, row.length)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.name = 'Ivories · ' + row.length
    frame.add(mesh)
    row.forEach((i, slot) => {
      mesh.setColorAt(slot, color.setScalar(.929 + .049 * cos(i * 7)))
      keys[i] = { mesh, slot }
    })
  })
  function play(leftX: number, rightX: number, pressure = 1) {
    const index = (x: number) => Math.max(0, Math.min(51, Math.round(25.5 + (x - center) / spacing)))
    const l = index(leftX), r = index(rightX), angle = .054 * clamp(pressure)
    keys.forEach(({ mesh, slot }, i) => {
      mat.makeRotationX(i === l || i === r ? angle : 0).setPosition(keyX(i), 0, 0)
      mesh.setMatrixAt(slot, mat)
      if (!slot) mesh.instanceMatrix.needsUpdate = true
    })
    left.position.set(keyX(l), -reach * sin(angle), reach * cos(angle))
    right.position.set(keyX(r), -reach * sin(angle), reach * cos(angle))
  }
  play(6.55, 6.85, 0)
  return { left, right, play }
}

/** Straight-strung birdcage upright. The action is visible between the
 * lyre slats of the pierced upper panel. */
function action(m: Workshop) {
  m.block(satinwood, [0, .853, -.312], [1.358, .547, .031], .005)
  for (const side of signs) {
    m.block(brush, [side * .642, .868, -.237], [.055, .523, .106], .012)
    m.block(brass, [0, .868 + .233 * side, -.227], [1.293, .042, .081], .006)
  }
  for (let i = 0; i < 88; i++) {
    const x = (i - 43.5) * .01377
    const pair = i < 13 ? 1 : i < 29 ? 2 : 3
    for (let j = 0; j < pair; ++j) {
      const u = x + .0039 * (j - (pair - 1) / 2)
      const v = 1.043 + j * .017 + (i % 2) * .007
      const radius = pair === 1 ? .0013 : .00066
      m.rod(i < 28 ? bronze : silver, [u, v, -.174], [u * .971, .622 + .237 * (i / 87) ** 2, -.236], radius, radius, 5)
      m.at([u, v, -.167], front, () => {
        m.disc(brush, origin, .0026, .022, 6)
        m.block(silver, [0, .013, 0], [.004, .005, .004])
      })
    }
    const dx = i % 2 ? .0029 : -.0029
    m.rod(brass, [x + dx, .753, -.142], [x, .945, -.127], .0013, .0013, 6)
    m.rod(walnut, [x, .897, -.096], [x, .995, -.123], .0023, .0023, 6)
    m.block(felt, [x, .988, -.148], [.0105, .019, .048], .0023)
    if (i < 66) {
      m.block(ebony, [x, .923, -.158], [.011, .037, .021], .0017)
      m.block(felt, [x, .923, -.172], [.011, .038, .009])
    }
  }
  for (const x of [-.611, -.289, .198, .61]) {
    m.rod(brass, [x, .622, -.267], [x * .943, 1.104, -.267], .019, .019, 10)
    m.at([x, 1.096, -.171], front, () => screw(m, origin, .01))
  }
  m.rod(rosewood, [-.64, .955, -.086], [.64, .955, -.086], .008)
}
const brush = paint('metal', 0x665048)

function pedal(m: Workshop, x: number) {
  m.rod(brush, [x, .081, -.166], [x, .574, -.165], .006)
  m.tube(brass, [[x, .115, -.153], [x, .066, -.042], [x, .062, .021],
    [x, .075, .111]], [.011, .016, .013, .019], 14, 18)
  m.bead(gilt, [x, .078, .129], [.021, .012, .051], 22, 8)
  for (let i = -3; i < 4; ++i) m.rod(bronze, [x - .013, .087, .129 + .009 * i],
    [x + .013, .087, .129 + .009 * i], .0011)
}

function harp(m: Workshop) {
  m.block(casewood, [0, .591, -.356], [1.477, 1.077, .069], .008)
  // Four vertical braces give the back the same depth of finish as the front.
  for (const x of [-.632, -.21, .21, .632]) {
    m.block(casewood, [x, .592, -.413], [.062, 1.062, .066], .006)
    for (const h of [.146, 1.03]) m.at([x, h, -.448], [-pi / 2, 0, 0], () => screw(m, origin, .012))
  }
  m.block(rosewood, [0, .109, -.18], [1.535, .083, .506], .009)
  m.block(casewood, [0, .356, -.11], [1.426, .449, .089], .009)
  for (const side of signs) {
    panel(m, casewood, [side * .327, .359, -.063], .57, .322, satinwood)
    pedal(m, side * .046)
    const x = .705 * side
    m.block(casewood, [x, .603, -.142], [.101, 1.112, .433], .011)
    m.block(rosewood, [x, .084, .083], [.127, .062, .294], .007)
    for (const z of [-.338, .142]) m.at([x, .034, z], [0, 0, pi / 2], () => {
      m.disc(bronze, origin, .034, .042, 22)
      m.disc(gilt, origin, .017, .051, 16)
    })
    m.turn(rosewood, [x, 0, .127], [[.112, .054], [.137, .051], [.156, .036],
      [.41, .048], [.434, .056], [.461, .046], [.497, .054], [.563, .061], [.59, .056]], 27)
    m.flutes(casewood, [x, 0, .127], 14, [[.159, .041, 0], [.209, .043, .005],
      [.391, .049, .007], [.42, .051, 0]], .147)
    for (const h of [.117, .433, .571]) m.hoop(brass, [x, h, .127], .055, .004)
    m.block(rosewood, [x, .696, .087], [.123, .14, .26], .013)
    m.tube(casewood, [[x, .737, .167], [x, .783, .097], [x, .806, .031], [x, .881, -.041]],
      [.042, .05, .056, .038], 16, 19)
    rosette(m, [x, .717, .219], .039, brass)
  }
  m.block(casewood, [0, .619, -.069], [1.543, .094, .585], .009)
  m.block(ebony, [0, .676, .112], [1.273, .037, .22], .004)
  m.block(felt, [0, .708, .033], [1.266, .014, .081])
  m.rod(brass, [-.752, .604, .223], [.752, .604, .223], .003)
  for (let i = 0; i < 51; i++) if (accidental(i)) {
    m.block(ebony, [keyX(i) + spacing / 2, .744, .063], [.013, .04, .111], .0018)
  }
  m.block(felt, [0, .757, .008], [1.234, .014, .014], .003)
  m.block(rosewood, [0, .794, -.008], [1.447, .055, .037], .005)
  m.block(rosewood, [0, 1.106, -.007], [1.443, .052, .039], .007)
  for (const side of signs) {
    for (let i = 0; i < 8; i++) {
      const x = side * (.181 + i * .064)
      m.tube(casewood, [[x, .813, -.012], [x + .024 * side, .872, -.012],
        [x - .021 * side, 1.022, -.012], [x, 1.087, -.012]], [.011, .006, .009, .011], 9, 21)
      m.at([x, .821, 0], [0, 0, -side * .344], () => leaf(m, brass, origin, .067, .009, .008 * side))
    }
  }
  m.block(casewood, [0, .952, -.012], [.293, .314, .032], .012)
  panel(m, rosewood, [0, .952, .004], .258, .253)
  rosette(m, [0, .949, .035], .066, gilt)
  garland(m, [0, .875, .031], .207, brass)
  m.block(casewood, [0, 1.158, -.184], [1.568, .044, .534], .007, .019)
  for (const y of [1.145, 1.164]) m.outline(brass, [0, y, -.184], oval(1.57, .535, .019), .0033)
  for (const x of [-.618, -.387, .387, .618]) {
    m.block(bronze, [x, 1.178, -.211], [.083, .006, .057], .001)
    for (const k of signs) screw(m, [x + k * .027, 1.182, -.208], .005)
  }
  // Empty music shelf: she plays from memory, and can lay her head against
  // the front panel without passing through pasted-on sheet music.
  m.block(rosewood, [0, .842, .023], [.868, .021, .089], .005)
  m.rod(brass, [-.427, .856, .059], [.427, .856, .059], .005)
}

function stool(m: Workshop) {
  for (const k of signs) for (const j of signs) {
    const pos: P = [.251 * k, 0, .122 * j]
    m.turn(rosewood, pos, [[0, .027], [.019, .032], [.044, .024], [.301, .029],
      [.323, .039], [.337, .03], [.35, .042]], 18)
    m.flutes(walnut, pos, 10, [[.048, .026, 0], [.076, .028, .003], [.28, .033, .003], [.293, .031, 0]])
    m.hoop(brass, [pos[0], .043, pos[2]], .026, .0035)
  }
  m.block(rosewood, [0, .357, 0], [.628, .071, .349], .009)
  m.outline(brass, [0, .361, 0], oval(.63, .352, .021), .0036)
  seat(m, paint('damask', 0x804032), [0, .425, 0], [.647, .09, .367])
}

export function piano(p: House) {
  const g = p.place('Day-nursery · cottage upright', [center, 0, -.48])
  p.s.block(center, -.606, 1.571, .694)
  carve(g, action)
  carve(g, harp, scan('timber', 0xe7b496, 1.12, .116))
  const bench = p.place('Music stool · old garnet silk', [center, 0, .2], pi, .654, .378)
  carve(bench, stool)
  return { ...keyboard(p), bench: group(bench, 0, .47, 0) }
}
