import { DynamicDrawUsage, InstancedMesh, Matrix4, Quaternion, TorusGeometry, Vector3 } from 'three'
import { sequence } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { half, pi } from '../firsts/room'
import { stock } from '../materials'
import { brass, bronze, centre, gold, iron, joint, silver, work } from '../props/bench'

/** Half a turn at every other weld would slip the eyes through one
 * another. Transport the section along the paid-out length and alternate
 * by a quarter-turn. Recompute sag for the distance between this sample's
 * D-ring and hand (later the ring on the post). All lengths in metres. */
export function lead(s: Stage) {
  const root = joint(s.live, 'Nana · travelling lead')
  const clip = joint(root, 'The spring hook')
  const gate = joint(clip, 'Thumb-slide', 0, .016, .011)
  work(clip, 'Brass swivel and spring hook', 'brass', m => {
    m.tube(brass, [[0, 14, 11], [0, 4, 12], [0, -3, 9], [0, -4, 0], [0, -1, -8],
      [0, 14, -11], [0, 29, -6], [0, 34, 0]], 3.1, 12, 39)
    m.turn(bronze, centre, [[29, 2.8], [31, 6.1], [33, 6.1], [34, 4], [42, 4], [44, 6.4], [48, 5]], 20)
    m.at([0, 55, 0], [half, 0, 0], () => m.hoop(brass, centre, 10.3, 2.9, 24, 10))
    m.hoop(gold, [0, 33, 0], 5.6, 1, 18)
    m.tube(bronze, [[0, 32, -4], [0, 34, 8], [0, 32, 11], [0, 23, 11]], 3.9, 11, 14)
  })
  work(gate, 'Knurled tab and sprung tongue', 'steel', m => {
    m.disc(silver, [0, 4.3, 0], 2.22, 13.9, 16)
    m.block(iron, [0, 0, 3.5], [7, 4.1, 5.2], 1)
    for (let i = -2; i <= 2; i++) m.rod(silver, [-3, i * .71, 6], [3, i * .71, 6], .24)
  })
  const n = 35, subdivisions = 96, length = (n - 1) * .0311
  const eyes = new InstancedMesh(new TorusGeometry(.0116, .00247, 11, 34).scale(1.54, .83, 1),
    stock('iron', 0xb9bcb5, .21, .17), n)
  eyes.name = 'Thirty-five interlocked eyes'
  eyes.instanceMatrix.setUsage(DynamicDrawUsage)
  eyes.castShadow = eyes.receiveShadow = true
  root.add(eyes)
  const points = sequence(subdivisions + 1, () => new Vector3()), lengths = new Float64Array(points.length)
  const centres = sequence(n, () => new Vector3())
  const tangent = new Vector3(), last = new Vector3(), minor = new Vector3(), width = new Vector3()
  const normal = new Vector3(), spin = new Quaternion(), matrix = new Matrix4()
  function hang(first: Vector3, end: Vector3, sway: number) {
    function measure(drop: number) {
      for (let i = 0; i <= subdivisions; i++) {
        const u = i / subdivisions, bow = 4 * u * (1 - u)
        const at = points[i].lerpVectors(first, end, u)
        at.y -= drop * bow
        at.x += sway * bow * drop
        at.z += drop * bow * (.12 + .035 * Math.sin(u * pi))
        if (i) lengths[i] = lengths[i - 1] + at.distanceTo(points[i - 1])
      }
      return lengths[subdivisions]
    }
    let low = 0, high = length * .55
    for (let k = 0; k < 14; k++) {
      const mid = (low + high) / 2
      if (measure(mid) < length) low = mid
      else high = mid
    }
    const span = measure((low + high) / 2)
    let k = 1
    for (let i = 0; i < n; i++) {
      const d = span * i / (n - 1)
      while (k < subdivisions && lengths[k] < d) k++
      centres[i].lerpVectors(points[k - 1], points[k], (d - lengths[k - 1]) / (lengths[k] - lengths[k - 1]))
    }
    for (let i = 0; i < n; i++) {
      tangent.subVectors(centres[Math.min(i + 1, n - 1)], centres[Math.max(i - 1, 0)]).normalize()
      if (i === 0) {
        minor.set(0, 0, 1)
        if (Math.abs(tangent.z) > .97) minor.set(1, 0, 0)
        minor.addScaledVector(tangent, -minor.dot(tangent)).normalize()
      } else minor.applyQuaternion(spin.setFromUnitVectors(last, tangent))
      width.copy(minor).applyAxisAngle(tangent, (i % 2) * half + .039 * Math.sin(i * 2.73))
      normal.crossVectors(tangent, width).normalize()
      eyes.setMatrixAt(i, matrix.makeBasis(tangent, width, normal).setPosition(centres[i]))
      last.copy(tangent)
    }
    eyes.instanceMatrix.needsUpdate = true
    eyes.computeBoundingSphere()
    eyes.boundingBox = null
  }

  const axis = new Vector3(), swivel = new Vector3()
  function sample(start: Vector3, end: Vector3, open: number, sway: number) {
    gate.position.y = .016 + .0104 * open
    clip.position.copy(start)
    axis.subVectors(end, start).normalize()
    axis.y -= .49
    if (!axis.lengthSq()) axis.z = 1
    clip.quaternion.setFromUnitVectors(swivel.set(0, 1, 0), axis.normalize())
    swivel.copy(clip.position).addScaledVector(axis, .063)
    hang(swivel, end, sway)
  }
  return { root, sample }
}

/** The yard is below the bay, not on the nursery floor. Put the last
 * eye right through the staple and let the sliding pin drop through it. */
export function staple(s: Stage) {
  const post = joint(s.live, 'Back yard · tethering post', .232, -8.404, -6.93)
  const bolt = joint(post, 'Yard · sliding pin', -.092, .672)
  work(post, 'Snow-capped cast iron', 'steel', m => {
    m.turn(iron, centre, [[0, 103], [12, 111], [24, 112], [41, 98], [63, 61],
      [129, 48], [585, 41], [601, 54], [607, 53], [613, 45], [716, 45], [723, 57],
      [737, 52], [741, 37], [766, 29], [783, 40], [812, 31], [826, 0]], 34)
    m.flutes(iron, centre, 13, [[137, 48, 0], [161, 48, 6], [549, 42, 6], [581, 41, 0]])
    for (const y of [643, 701]) {
      m.block(iron, [-62, y, 0], [97, 12, 37], 3, 8)
      m.hoop(silver, [-92, y + 5, 0], 8.1, 2.22)
    }
    m.turn(silver, [0, 797, 0], [[0, 38], [6, 41], [22, 35], [33, 24], [38, 0]], 24)
  })
  work(bolt, 'Yard · pin and copper knob', 'brass', m => {
    m.turn(brass, centre, [[-43, 2], [-39, 4], [39, 4], [43, 11], [54, 9], [57, 0]], 20)
  })
  return { post, bolt }
}
