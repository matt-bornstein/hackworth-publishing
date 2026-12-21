import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, DynamicDrawUsage, InstancedMesh, Matrix4,
  Mesh, MeshPhysicalMaterial, Quaternion, type Object3D, type Vector3,
} from 'three'
import { bronze, ebony, gilt, ivory, paint } from '../../../furniture/finishes'
import { front, model, ring, sequence, signs, tau, type Workshop, type XY } from '../../../furniture/workshop'
import { pattern } from './loom'
import { prop, v } from './motion'

const { cos, sin, min, max } = Math

/** Narrow bias ribbon. The centreline passes through both hand positions;
 * the cross section travels down it without turning inside out at a bend.
 * Rebuild from the first knot on *every* seek, even going backwards. */
export function ribbon(parent: Object3D, name: string, dye: number, width: number) {
  const n = 42, weft = [-1, -.886, -.763, 0, .763, .886, 1]
  const rows = sequence(n + 1, () => v())
  const count = weft.length * rows.length
  const cloth = new BufferGeometry()
  const xyz = new BufferAttribute(new Float32Array(3 * count), 3).setUsage(DynamicDrawUsage)
  const uv = new BufferAttribute(new Float32Array(2 * count), 2)
  const rgb = new BufferAttribute(new Float32Array(3 * count), 3)
  const indices: number[] = []
  for (let j = 0; j <= n; j++) for (const [k, a] of weft.entries()) {
    const index = j * weft.length + k
    const shade = new Color(k === 1 || k === 5 ? 0xeec780 : dye).multiplyScalar(.86 + .131 * sin(j))
    rgb.setXYZ(index, shade.r, shade.g, shade.b)
    uv.setXY(index, a * width * .44, j / (2 * n))
    if (!k || !j) continue
    const i = index - weft.length
    indices.push(i - 1, i, index, i - 1, index, index - 1)
  }
  cloth.setAttribute('position', xyz)
  cloth.setAttribute('uv', uv)
  cloth.setAttribute('color', rgb)
  cloth.setIndex(indices)
  const satin = new MeshPhysicalMaterial({
    name: 'Woven taffeta', side: DoubleSide, map: pattern('rib'), vertexColors: true,
    roughness: .47, sheen: .563, sheenRoughness: .36, sheenColor: 0xfde5bd,
  })
  const sash = new Mesh(cloth, satin)
  sash.name = name
  sash.castShadow = sash.receiveShadow = true
  parent.add(sash)
  const next = v(), last = v(), cross = v(), warp = v(), normal = v(), q = new Quaternion()
  return (draw: (u: number, p: Vector3) => void, twist: number, offset = 0) => {
    for (let j = 0; j <= n; j++) draw(j / n, rows[j])
    for (let j = 0; j <= n; j++) {
      const row = rows[j], t = j / n
      next.subVectors(rows[min(j + 1, n)], rows[max(j - 1, 0)]).normalize()
      if (!j) {
        cross.set(0, 0, 1)
        if (Math.abs(next.z) > .959) cross.set(1, 0, 0)
        cross.addScaledVector(next, -cross.dot(next)).normalize()
      } else cross.applyQuaternion(q.setFromUnitVectors(last, next))
      last.copy(next)
      warp.copy(cross).applyAxisAngle(next, offset + t * twist + .32 * sin(t * 8))
      normal.crossVectors(next, warp)
      for (let k = 0; k < weft.length; ++k) {
        const index = j * weft.length + k, a = weft[k]
        const w = a * width * .5, relief = .0013 * cos(6 * a) + .002 * (1 - a * a)
        xyz.setXYZ(index, row.x + warp.x * w + normal.x * relief, row.y + warp.y * w + normal.y * relief,
          row.z + warp.z * w + normal.z * relief)
      }
    }
    xyz.needsUpdate = true
    cloth.computeVertexNormals()
    cloth.computeBoundingSphere()
  }
}

function stick(m: Workshop) {
  const hull: XY[] = [[.005, .017], [.006, -.034], [.018, -.206], [.021, -.233],
    [.013, -.246], [0, -.249], [-.013, -.246], [-.021, -.233], [-.018, -.206], [-.006, -.034], [-.005, .017]]
  const holes: XY[][] = []
  for (let i = 0; i < 4; i++) {
    const y = .062 + .027 * i, r = .0032 + .00062 * i
    holes.push(ring(r, 10, .0091).map(([x, z]) => [x, z - y]))
  }
  for (const k of signs) holes.push(ring(.0037, 12, .016).map(([x, z]) => [.009 * k + x, -.188 + z]))
  m.at([0, 0, 0], front, () => {
    for (const path of [hull, ...holes]) m.mould(ebony, [0, 0, 0], [[-.00065, path], [.00065, path]], false)
    for (const k of signs) {
      m.face(ivory, [0, .00065 * k, 0], hull, k < 0, undefined, holes)
      m.tube(gilt, [[-.015, .0007 * k, -.204], [0, .0007 * k, -.211], [.015, .0007 * k, -.204]], .00118, 6, 8)
      const petals = paint('lacquer', k < 0 ? 0x26766c : 0xaa352c)
      m.tube(petals, sequence(40, i => {
        const a = tau * i / 40, r = .0074 + .0031 * sin(a * 5)
        return [r * cos(a), .00072 * k, -.229 + r * sin(a)]
      }), .00112, 5, 0, true)
      m.bead(gilt, [0, k * .001, -.229], [.0035, .0011, .0035])
    }
  })
}

export function fan(parent: Object3D) {
  const handle = prop(parent, 'Fan · filigree rivet', m => {
    m.at([0, 0, 0], front, () => {
      m.disc(bronze, [0, 0, 0], .0034, .046)
      for (const k of signs) {
        m.disc(gilt, [0, k * .022, 0], .0094, .003)
        m.bead(ivory, [0, k * .024, 0], [.005, .003, .005])
      }
    })
    m.tube(gilt, [[0, 0, -.023], [0, -.033, -.021], [0, -.039, 0], [0, -.033, .021], [0, 0, .023]], .00219, 7, 18)
  })
  const total = 17, matrix = new Matrix4()
  const stacks = model('Campo · pierced brisé fan', stick).children.map(source => {
    if (!(source instanceof Mesh)) throw new Error('Invalid fan batch')
    const leaves = new InstancedMesh(source.geometry, source.material, total)
    leaves.name = 'Brisé · pierced sticks'
    leaves.castShadow = leaves.receiveShadow = true
    handle.add(leaves)
    return leaves
  })
  return {
    handle,
    open(u: number) {
      for (let j = 0; j < total; ++j) {
        const offset = j - (total - 1) / 2
        matrix.makeRotationZ(offset * (.007 + .164 * u)).setPosition(0, 0, .0025 * offset)
        for (const batch of stacks) batch.setMatrixAt(j, matrix)
      }
      for (const batch of stacks) {
        batch.instanceMatrix.needsUpdate = true
        batch.computeBoundingSphere()
      }
    },
  }
}
