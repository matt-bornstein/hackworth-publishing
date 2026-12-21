import { DoubleSide, Float32BufferAttribute, MeshPhysicalMaterial, PlaneGeometry, type Object3D, type Vector3 } from 'three'
import { mesh } from '../../../world/workshop'
import { clamp, ease, mix, vec, type Direction } from '../direction'
import { stock } from '../materials'
import { pi, piece } from './room'

const { sin, cos, abs } = Math

/** Two halves of the same length of grosgrain. The middle rests at the
 * nape; crossed ends become wings, on the same marks as the fitted bow.
 * Positions are evaluated in the world after the neck has moved. */
export function cravat(d: Direction) {
  const root = piece(d.s.live, 'Unmanageable silk')
  const weave = stock('linen', 0xfff3dc, .77)
  const satin = new MeshPhysicalMaterial({
    color: 0xefe2d3, roughness: .58, sheen: .63, sheenRoughness: .51, sheenColor: 0xf4edda,
    normalMap: weave.normalMap, vertexColors: true, side: DoubleSide,
  })
  satin.normalScale.setScalar(.26)
  function wing(k: number) {
    const g = new PlaneGeometry(1, 1, 14, 89)
    const { position, uv } = g.attributes
    const colour = new Float32BufferAttribute(new Float32Array(position.count * 3), 3)
    for (let i = 0; i < position.count; ++i) {
      const u = uv.getX(i), v = uv.getY(i)
      const ridge = abs(u - .5) > .45 ? .73 : .94 + .08 * sin(u * 26 + v * 16)
      colour.setXYZ(i, ridge, ridge, ridge)
    }
    g.setAttribute('color', colour)
    mesh(root, g, satin, 0, 0, 0).name = `Silk · ${k < 0 ? 'short' : 'long'} end`
    const pinch = piece(root, k < 0 ? 'Silk · right pinch' : 'Silk · left pinch')
    return {
      pinch,
      fit(grip: Vector3, bow: Object3D, t: number, neck: number, cross: number, knot: number,
        post: Object3D, postFit: number) {
        bow.updateWorldMatrix(true, false)
        post.updateWorldMatrix(true, false)
        const on = clamp(postFit + neck)
        const frame = vec(0, 0, 0), unbound = vec(0, 0, 0), pin = vec(0, 0, 0)
        function surface(u: number, v: number) {
          const w = u * 2 - 1, a = pi * clamp(v / .59)
          const out = clamp((v - .59) / .41)
          const width = .011 + .016 * sin(pi * out)
          const fold = .003 * sin(8 * w + 21 * v) * (1 - .51 * knot)
          const pull = sin(pi * out)
          const wrinkle = sin(37 * v + .63 * t) * .012
          // A handful of silk, with just enough weight in the two ends
          // for them to swing separately during the run from the washstand.
          unbound.set(k * (.046 * sin(13 * v) + .021 * v) + w * width + wrinkle,
            -.19 * v + .029 * sin(22 * v + k), .041 * sin(26 * v + k) + .038 * sin(t * 6 + k) * v + fold)
          unbound.add(grip)
          const x = k * ((.093 + fold) * sin(a) + .084 * out * (1 - 2 * cross))
          const y = .016 * (1 + cos(a)) - .185 * out + .063 * k * pull * cross
          const z = -.113 * (1 + cos(a)) + .061 * out + .016 * k * pull * cross
          const p = ease(v, .53, .64)
          frame.set(x + (1 - knot) * p * w * width,
            y + (1 - p) * w * width, z + fold)
          if (out > 0) {
            pin.set(k * (.005 + .049 * pull), .003 * k + width * w, .0081 * sin(2 * pi * out) + fold)
            frame.lerp(pin, knot)
          }
          frame.applyMatrix4(bow.matrixWorld)
          // On a post both hands come round the knob and meet over the
          // near face. The centre of the band goes round the far side.
          pin.set(-.052 * cos(a) + .076 * out + fold, -.138 + w * width - .082 * out,
            .034 * sin(pi * out) + .061 * k * sin(a) + .087 * k * out).applyMatrix4(post.matrixWorld)
          return unbound.lerp(frame.lerp(pin, postFit), on)
        }
        for (let i = 0; i < position.count; i++) {
          const p = surface(uv.getX(i), uv.getY(i))
          position.setXYZ(i, p.x, p.y, p.z)
        }
        position.needsUpdate = true
        g.computeVertexNormals()
        g.computeBoundingSphere()
        pinch.position.copy(surface(.5, mix(.016, .803, on)))
      },
    }
  }
  const left = wing(1), right = wing(-1)
  return {
    root, left: left.pinch, right: right.pinch,
    fit(...args: Parameters<typeof left.fit>) {
      left.fit(...args)
      right.fit(...args)
    },
  }
}
