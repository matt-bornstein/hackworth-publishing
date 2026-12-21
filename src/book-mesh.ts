import { BufferGeometry, Float32BufferAttribute, Mesh, MeshBasicMaterial, NoBlending, type Object3D } from 'three'
import { board, H, profile, spineRound, thickness, W, type Binding } from './binding'

export type Surface = Mesh<BufferGeometry, MeshBasicMaterial>
type Print = (url: string, cloth: string) => MeshBasicMaterial

export function solid(color: string) {
  return new MeshBasicMaterial({
    color, vertexColors: true, toneMapped: false, blending: NoBlending,
    transparent: false, depthTest: true, depthWrite: true,
  })
}

// One set of indexed vertices for an entire print, including its edges.
// Shade the cloth at the seams, never by changing the material's opacity.
class Cut {
  private positions: number[] = []
  private uv: number[] = []
  private colors: number[] = []
  indices: number[] = []

  point(x: number, y: number, z: number, u: number, v: number, tone: number) {
    this.positions.push(x,y,z)
    this.uv.push(u,v)
    this.colors.push(tone,tone,tone)
    return this.positions.length / 3 - 1
  }

  quad(a: number, b: number, c: number, d: number) {
    this.indices.push(a,b,c, a,c,d)
  }

  finish() {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    g.setAttribute('uv', new Float32BufferAttribute(this.uv, 2))
    g.setAttribute('color', new Float32BufferAttribute(this.colors, 3))
    g.setIndex(this.indices)
    g.computeVertexNormals()
    return g
  }
}

// The central title and both shoulders are a single continuous UV chart.
// Along the curve, measure U by distance over the cloth, not its projection.
function bindingPrint(spine: boolean) {
  const cut = new Cut()
  const path = spine ? profile : [[0,-W/2], [0,-W/2+8], [0,W/2-8], [0,W/2]]
  let length = 0
  const arc = path.map(([x,z], i) => {
    if (i) length += Math.hypot(x - path[i-1][0], z - path[i-1][1])
    return length
  })
  const rows = [0, .035, .98, 1]
  path.forEach(([x,z], i) => {
    // The mesh's origin and axes match the center of its printed face.
    const shade = spine ? .32 + .68 * -x / spineRound : i === 0 || i === path.length-1 ? .62 : 1
    rows.forEach((v,j) => {
      const tone = shade * (v === 0 ? .45 : v === 1 ? .78 : 1)
      const n = cut.point(z, (v-.5)*H, spine ? -x-spineRound : 0, arc[i]/length, v, tone)
      if (i && j) cut.quad(n-rows.length-1, n-1, n, n-rows.length)
    })
  })
  return cut.finish()
}

function caps() {
  const cut = new Cut()
  for (const side of [-1,1]) {
    const y = side * H/2
    const center = cut.point(-spineRound/2, y, 0, 0, 0, 1)
    const rim = profile.map(([x,z]) => cut.point(x, y, z, 0, 0, .64))
    if (side < 0) rim.reverse()
    rim.forEach((n,i) => cut.indices.push(center, n, rim[(i+1)%rim.length]))
  }
  return cut.finish()
}

// In the local frame of each outside board, -Z points into the book.
// Paper and board meet edge to edge (no overlapping coplanar strips).
function edges(side: number, from: number, to: number) {
  const cut = new Cut()
  const x = W/2, y = H/2
  function strip(ax: number, ay: number, bx: number, by: number, light: number) {
    cut.quad(
      cut.point(ax, ay, -from, 0, 0, light * .72),
      cut.point(bx, by, -from, 1, 0, light * .72),
      cut.point(bx, by, -to, 1, 1, light),
      cut.point(ax, ay, -to, 0, 1, light),
    )
  }
  strip(-x, y, x, y, 1)
  strip(x, -y, -x, -y, .64)
  strip(side*x, side*y, side*x, -side*y, .91)
  return cut.finish()
}

const spinePrint = bindingPrint(true), facePrint = bindingPrint(false), headbands = caps()
const rims = [1,-1].map(side => ({
  board: edges(side, 0, board), paper: edges(side, board, thickness/2),
}))

export function dress(book: Binding, index: number, print: Print) {
  const { cloth, artwork } = book.edition
  const fabric = solid(cloth), pages = print('/binding/pages.webp', '#dbc9ab')
  const surfaces: Surface[] = []
  function attach(parent: Object3D, name: string, geometry: BufferGeometry, material: MeshBasicMaterial) {
    const mesh = new Mesh(geometry, material)
    mesh.name = name
    mesh.userData.book = index
    parent.add(mesh)
    surfaces.push(mesh)
    return mesh
  }
  const spine = attach(book.spine, 'spine', spinePrint, print(`${artwork}/spine.webp`, cloth))
  spine.position.x = -spineRound
  spine.rotation.y = -Math.PI/2
  attach(book.spine, 'headband', headbands, fabric)
  const [cover, back] = [book.cover, book.backCover].map((face,i) => {
    const name = i ? 'back' : 'cover'
    attach(face, 'board', rims[i].board, fabric)
    attach(face, 'pages', rims[i].paper, pages)
    return attach(face, name, facePrint, print(`${artwork}/${name}.webp`, cloth))
  })
  return { book, spine, cover, back, surfaces }
}
