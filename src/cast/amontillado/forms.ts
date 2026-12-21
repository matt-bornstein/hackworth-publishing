import { BufferAttribute, BufferGeometry, InterleavedBuffer, InterleavedBufferAttribute, type Mesh } from 'three'

// Absolute points from the cutter, relative targets on the live mesh.
// Re-evaluate the tangent planes on the new surface, before quantization.
export function form(m: Mesh, name: string, points: Float32Array) {
  const g = m.geometry, { position, normal } = g.attributes
  const scratch = new BufferGeometry().setIndex(g.index)
  scratch.setAttribute('position', new BufferAttribute(points, 3))
  scratch.computeVertexNormals()
  const n = scratch.attributes.normal
  const offsets = new Float32Array(points.length), delta = new Int8Array(position.count * 4)
  for (let i = 0; i < position.count; i++) for (let c = 0; c < 3; c++) {
    offsets[i * 3 + c] = points[i * 3 + c] - position.getComponent(i, c)
    const change = n.getComponent(i, c) - normal.getComponent(i, c)
    delta[i * 4 + c] = Math.max(-127, Math.min(127, Math.round(127 * change)))
  }
  const target = new BufferAttribute(offsets, 3)
  target.name = name
  g.morphTargetsRelative = true
  ;(g.morphAttributes.position ??= []).push(target)
  ;(g.morphAttributes.normal ??= []).push(
    new InterleavedBufferAttribute(new InterleavedBuffer(delta, 4), 3, 0, true))
  m.updateMorphTargets()
}
