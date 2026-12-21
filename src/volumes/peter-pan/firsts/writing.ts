import {
  BufferGeometry, CatmullRomCurve3, DoubleSide, Float32BufferAttribute, MeshStandardMaterial,
  type Group, type Vector3,
} from 'three'
import { brass, gilt, ivory, paint, rosewood, tone } from '../../../furniture/finishes'
import { oval, pi, sequence, signs, type XY } from '../../../furniture/workshop'
import { mesh } from '../../../world/workshop'
import { clamp, ease, mix, point, ramp, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { precisionGrip } from './grip'
import { piece } from './room'

// Coordinates in millimetres on the open sheet, X to the writer's right,
// positive second coordinate towards the writer. Even corrections are pen
// paths: their start, order, pressure and lift are part of the performance.
export type Path = XY[]
const alphabet: Record<string, Path[]> = {
  0: [[[4, 0], [1, 2], [0, 7], [2, 10], [5, 9], [6, 4], [5, 1], [3, 0]]],
  1: [[[0, 3], [3, 0], [3, 10]], [[0, 10], [6, 10]]],
  2: [[[0, 3], [2, 0], [5, 1], [6, 3], [1, 9], [0, 10], [6, 10]]],
  3: [[[0, 1], [4, 0], [6, 2], [2, 5], [5, 5], [6, 8], [4, 10], [0, 9]]],
  4: [[[5, 10], [5, 0], [0, 7], [7, 7]]],
  5: [[[6, 0], [1, 0], [0, 5], [4, 4], [6, 6], [5, 9], [2, 10], [0, 9]]],
  6: [[[5, 0], [2, 2], [0, 6], [1, 9], [4, 10], [6, 8], [5, 5], [2, 5], [0, 7]]],
  7: [[[0, 1], [6, 0], [2, 10]], [[1, 5], [6, 5]]],
  8: [[[3, 0], [0, 2], [6, 8], [4, 10], [0, 9], [1, 6], [6, 2], [3, 0]]],
  9: [[[5, 4], [3, 6], [0, 5], [0, 2], [3, 0], [6, 2], [5, 7], [1, 10]]],
  '.': [[[3, 9], [3, 10]]], '-': [[[0, 6], [6, 6]]],
  W: [[[-1, 0], [0, 10], [3, 3], [5, 10], [7, 0]]],
  J: [[[5, 0], [5, 7], [3, 10], [0, 9]]],
  M: [[[0, 10], [0, 0], [3, 6], [6, 0], [6, 10]]],
  P: [[[-1, 4], [0, 1], [6, 0], [8, 2], [6, 5], [0, 5]], [[2, 0], [2, 9], [-1, 12], [1, 9], [9, 7]]],
  e: [[[0, 8], [4, 7], [5, 5], [3, 4], [0, 7], [1, 10], [4, 10], [9, 7]]],
  t: [[[0, 7], [4, 0], [2, 6], [2, 9], [4, 10], [9, 7]], [[0, 4], [7, 3]]],
  r: [[[0, 7], [2, 4], [1, 10], [2, 7], [6, 4], [8, 6], [13, 2]]],
}

export function lettering(text: string, x: number, y: number, size = 1): Path[] {
  return [...text].flatMap((c, i) => c === ' ' ? [] : alphabet[c].map(path =>
    path.map(([u, v]): XY => [
      x + size * (u + 9 * i + .16 * (10 - v)),
      y + size * (v + .29 * Math.sin(i * 4.1)),
    ])))
}

/** Raised graphite with a continuous moving endpoint and a lift between
 * disjoint marks. One indexed draw for a whole word or sum, never a canvas
 * refreshed from earlier samples. */
export function ink(parent: Group, name: string, paths: Path[], width = .37, dream = false) {
  const positions: number[] = [], index: number[] = []
  const points: Vector3[] = [], counts: number[] = []
  for (const stroke of paths) {
    const curve = new CatmullRomCurve3(stroke.map(([x, y]) => vec(.001 * x, .00045, .001 * y)))
    const dots = curve.getSpacedPoints(Math.max(stroke.length * 4, Math.ceil(curve.getLength() * 1500)))
    if (points.length) {
      const last = points.at(-1)!
      for (let j = 1; j < 8; j++) {
        const pos = last.clone().lerp(dots[0], j / 8)
        pos.y += .004 * Math.sin(pi * j / 8)
        points.push(pos)
        counts.push(index.length)
      }
    }
    dots.forEach((p, j) => {
      const tangent = dots[Math.min(j + 1, dots.length - 1)].clone()
        .sub(dots[Math.max(0, j - 1)]).normalize()
      const r = .001 * width * (.78 + .26 * tangent.z + .09 * Math.cos(j * .37))
      const k = positions.length / 3
      for (const sign of signs)
        positions.push(p.x + sign * r * tangent.z, p.y, p.z - sign * r * tangent.x)
      if (j) index.push(k - 2, k, k - 1, k, k + 1, k - 1)
      points.push(p)
      counts.push(index.length)
    })
  }
  const g = new BufferGeometry()
  g.setAttribute('position', new Float32BufferAttribute(positions, 3))
  g.setIndex(index)
  g.computeVertexNormals()
  const material = new MeshStandardMaterial({
    name: 'Soft pencil', color: dream ? 0xf9d582 : 0x343549, roughness: .72,
    emissive: dream ? 0xffbe54 : 0, side: DoubleSide,
  })
  const mark = mesh(parent, g, material, 0, 0, 0)
  mark.name = name
  mark.castShadow = false
  return (fraction: number) => {
    const at = (points.length - 1) * clamp(fraction), i = Math.floor(at)
    g.setDrawRange(0, counts[i])
    mark.visible = fraction > 0
    return points[i].clone().lerp(points[Math.min(i + 1, points.length - 1)], at - i)
  }
}

// Child-sized faceless cameos: there is no body under the crossed bands.
export function guesses(x: number, y: number): Path[] {
  return [
    sequence<XY>(25, i => [x + 8 * Math.sin(i * pi / 12), y + 8 * Math.cos(i * pi / 12)]),
    [[x - 5, y + 6], [x - 10, y + 11], [x - 6, y + 26], [x, y + 32],
      [x + 7, y + 28], [x + 10, y + 12], [x + 5, y + 6]],
    [[x - 9, y + 11], [x - 2, y + 17], [x + 8, y + 22]],
    [[x - 7, y + 22], [x + 9, y + 13]],
    [[x - 5, y + 27], [x + 7, y + 20]],
  ]
}

export type Entry = [start: number, end: number, x: number, y: number, mark: string | Path[]]

export function accountsBook(d: Direction, writer: Performer, heading: string, entries: Entry[]) {
  const root = piece(d.s.live, heading, m => {
    const paper = paint('batiste', 0xffedc7), leather = paint('damask', 0x4a342b)
    const ruling = paint('satin', 0x679399), margin = paint('satin', 0xc58268)
    m.block(rosewood, [0, -.033, .008], [.375, .017, .27], .004, .014)
    for (const side of signs) {
      const x = .082 * side
      m.block(leather, [x, -.021, 0], [.163, .007, .225], .003, .005)
      m.outline(gilt, [x, -.017, 0], oval(.158, .221, .004), .00076)
      m.block(ivory, [x, -.009, 0], [.157, .017, .214], .0008)
      for (let i = 0; i < 9; i++)
        m.block(tone(paper, .77 + .22 * Math.sin(i * i)), [x, -.016 + .0018 * i, 0],
          [.1578 + Math.sin(4 * i) * .0005, .0007, .2145], .0002)
      m.block(paper, [x, -.0006, 0], [.157, .0012, .214], .0003)
      for (let i = -5; i <= 5; i++)
        m.rod(ruling, [x - .074, 0, .017 * i], [x + .074, 0, .017 * i], .00021)
      for (let i = 0; i < 3; i++)
        m.rod(margin, [x + .025 * i, 0, -.096], [x + .025 * i, 0, .096], .00024)
      for (const k of signs) {
        m.block(brass, [side * .18, -.023, .125 * k + .008], [.013, .004, .018], .001)
        m.bead(gilt, [side * .18, -.021, .125 * k + .008], .0019)
      }
    }
    for (let i = -7; i < 8; i++) m.tube(paper,
      [[-.006, .0003, i * .013], [0, -.005, i * .013], [.006, .0003, i * .013]], .00052, 6, 8)
    m.block(paint('damask', 0x8d3140), [0, -.003, .024], [.006, .001, .206], .0002)
  })
  const steps = entries.map(([start, end, x, y, mark], i) => ({
    start: d.phase(start), end: d.phase(end),
    show: ink(root, `${heading} · ${i + 1}`, typeof mark === 'string' ? lettering(mark, x, y) : mark),
  }))
  const pen = prop(d.s, 'pencil')
  pen.name = `${heading} · pencil`
  const close = precisionGrip(writer, pen)
  const graphite = piece(root, `${heading} · last figure`)
  function draw(t: number, grasp: number, admonition = 0) {
    root.position.copy(writer.local(-.01, .786, .352))
    root.rotation.set(.15, writer.yaw + pi, 0, 'YXZ')
    const path = steps.map(({ start, end, show }) => show(ramp(t, start, end)))
    let i = steps.findIndex(({ end }) => t < end)
    if (i === -1) i = path.length - 1
    const target = path[i]
    if (i > 0 && t < steps[i].start) {
      const u = ease(t, steps[i - 1].end, steps[i].start)
      target.lerp(path[i - 1], 1 - u)
      target.y += .022 * Math.sin(pi * u)
    }
    graphite.position.copy(target)
    const off = 1 - grasp
    target.y += admonition * .135
    target.lerp(vec(.096, .006, .096), off)
    const tip = point(root, target.x, target.y, target.z)
    const shaft = vec(-.47, mix(-.83, 0, off), -.39).normalize()
      .lerp(vec(-1, 0, 0), off).normalize().applyQuaternion(root.quaternion)
    pen.quaternion.setFromUnitVectors(vec(0, 1, 0), shaft)
    pen.position.copy(tip).addScaledVector(shaft, -.048)
    const grip = writer.hand('right', pen.position.clone(), clamp(grasp * 2), .2 + .91 * grasp,
      .21 + .79 * grasp, vec(.75, -.45, -.19))
    // During the upward warning the pencil follows the fist rather than
    // puncturing an invisible extension of the sheet.
    pen.position.lerp(grip, admonition)
    close(grasp)
  }
  return { root, pen, draw }
}
