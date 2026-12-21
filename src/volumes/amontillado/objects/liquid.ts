import {
  BufferAttribute, BufferGeometry, DynamicDrawUsage, Mesh, ShapeUtils, Sphere, Vector2, Vector3,
  type Group,
} from 'three'
import { sequence, tau, type P } from '../../../furniture/workshop'
import { clamp, coat } from './bench'

// A closed description of the cavity, from the centre of the punt up to
// the stopper. The rings needn't be circular and y needn't be monotonic.
type Node = { p: Vector3; n: Vector3; height: number; id: number }
class Edge extends Vector2 {
  a: Node
  b: Node
  side = -1
  lip = -1
  water = -1
  next?: Edge
  constructor(a: Node, b: Node) {
    super()
    this.a = a
    this.b = b
  }
}
type Face = {
  a: Node; b: Node; c: Node; ab: Edge; bc: Edge; ca: Edge
  area: Vector3; base: number; slope: number; low: number; mid: number; high: number
}

const sides = 64
const { min, max, abs, cos, sin } = Math

function cavity(rows: P[]) {
  const nodes: Node[] = [], faces: Face[] = []
  const edges = new Map<number, Edge>()
  let capacity = 0
  function edge(i: number,j: number) {
    const key = min(i,j)*65536+max(i,j)
    let e = edges.get(key)
    if (!e) edges.set(key, e = new Edge(nodes[i],nodes[j]))
    return e
  }
  function face(i: number,j: number,k: number) {
    const a = nodes[i], b = nodes[j], c = nodes[k]
    const area = b.p.clone().sub(a.p).cross(c.p.clone().sub(a.p))
    const base = area.dot(a.p)
    capacity += base
    a.n.add(area); b.n.add(area); c.n.add(area)
    faces.push({a,b,c,ab:edge(i,j),bc:edge(j,k),ca:edge(k,i),area,base,slope:0,low:0,mid:0,high:0})
  }
  let prev: number[] = []
  const top: P = [rows.at(-1)![0],0,0]
  for (const [y,x,z] of [...rows,top]) {
    const row = sequence(x ? sides : 1,i=>{
      const p = new Vector3(x*sin(i*tau/sides),y,z*cos(i*tau/sides)).multiplyScalar(.001)
      return nodes.push({p,n:new Vector3(),height:0,id:-1})-1
    })
    if (prev.length) for (let i=0; i<sides; i++) {
      const j = (i+1)%sides
      if (prev.length>1) face(prev[i],prev[j],row[i]??row[0])
      if (row.length>1) face(prev[j]??prev[0],row[j],row[i])
    }
    prev = row
  }
  for (const node of nodes) node.n.normalize()
  return { nodes, faces, edges:[...edges.values()], capacity }
}

// Use the signed volumes of the *wet* triangles relative to a point on
// the waterplane. The cap contributes zero. Omitting the common 1/6 in
// numerator and denominator gives an exact volume fraction at any angle.
// Each triangle's wet area is quadratic between successive vertex heights.
function level(cell: ReturnType<typeof cavity>, up: Vector3, wanted: number) {
  let bottom = Infinity, top = -Infinity
  for (const node of cell.nodes) {
    node.height = node.p.dot(up)
    bottom = min(bottom,node.height)
    top = max(top,node.height)
  }
  for (const f of cell.faces) {
    const a = f.a.height, b = f.b.height, c = f.c.height
    f.low = min(a,b,c)
    f.high = max(a,b,c)
    f.mid = a+b+c-f.low-f.high
    f.slope = f.area.dot(up)
  }
  for (let i=0; i<20; i++) {
    const h = (bottom+top)*.5
    let volume = 0
    for (const f of cell.faces) {
      if (h<=f.low) continue
      let wet = 1
      if (h<f.high) wet = h<f.mid
        ? (h-f.low)**2/((f.mid-f.low)*(f.high-f.low))
        : 1-(f.high-h)**2/((f.high-f.mid)*(f.high-f.low))
      volume += (f.base-h*f.slope)*wet
    }
    if (volume<wanted) bottom = h
    else top = h
  }
  return (bottom+top)*.5
}

function contains(path: Edge[], p: Edge) {
  let inside = false
  for (let i=0,j=path.length-1; i<path.length; j=i++) {
    const a = path[i], b = path[j]
    if ((a.y>p.y)!==(b.y>p.y) && p.x<a.x+(b.x-a.x)*(p.y-a.y)/(b.y-a.y)) inside = !inside
  }
  return inside
}

/** Clip the actual contents, rather than turning a red disc at the old
 * fill height. The neck fills when the bottle lies on the rack, a tilted
 * bowl has a horizontal meniscus, and the last wine goes around the punt.
 * The caller, not the simulation, owns how much has been drunk. */
export function cellar(root: Group, tint: number, profile: P[], extra?: P[]) {
  const open = cavity(profile), closed = extra ? cavity(profile.concat(extra)) : open
  const g = new BufferGeometry()
  g.boundingSphere = new Sphere(new Vector3(),.216)
  // Allow for crossings on the punt, both sides of the belly and neck,
  // plus the two possible intersections with each oval latitude.
  const cap = 8*sides+3*(profile.length+(extra?.length??0))
  const size = closed.nodes.length + 3*cap
  function attribute(name: string, width: number) {
    const field = new BufferAttribute(new Float32Array(size*width),width).setUsage(DynamicDrawUsage)
    g.setAttribute(name,field)
    return field
  }
  const position = attribute('position',3), normal = attribute('normal',3)
  const uv = attribute('uv',2), color = attribute('color',3)
  const index = new BufferAttribute(new Uint16Array(3*(closed.faces.length+4*cap)),1).setUsage(DynamicDrawUsage)
  for (let i=0; i<size; i++) normal.setY(i,1)
  g.setIndex(index)
  const finish = coat('glass').clone()
  finish.name = 'Claret · specular meniscus'
  finish.color.setHex(tint)
  finish.ior = 1.35
  finish.roughness = .139
  finish.normalScale.setScalar(.04)
  finish.envMapIntensity = 1.36
  const liquid = new Mesh(g,finish)
  liquid.castShadow = liquid.receiveShadow = true
  liquid.name = 'Wine · free surface and meniscus'
  root.add(liquid)

  const up = new Vector3(), axis = new Vector3(), across = new Vector3()
  const p = new Vector3(), n = new Vector3(), bend = new Vector3()
  const cuts: Edge[] = []
  let vertices = 0, indices = 0
  function vertex(p: Vector3, n: Vector3, light: number) {
    const i = vertices++
    position.setXYZ(i,p.x,p.y,p.z)
    normal.setXYZ(i,n.x,n.y,n.z)
    uv.setXY(i,p.x+.32*p.z,p.y+.47*p.z)
    color.setXYZ(i,light,light*light,light*.93)
    return i
  }
  function triangle(a: number,b: number,c: number) {
    index.array[indices++] = a
    index.array[indices++] = b
    index.array[indices++] = c
  }
  // A is either the only wet or the only dry corner. Link intersections
  // in opposite winding to the side so we can trace each closed rim.
  function split(a: Node,b: Node,c: Node,ab: Edge,ca: Edge) {
    if (a.id>=0) {
      triangle(a.id,ab.side,ca.side)
      ca.next = ab
    } else {
      triangle(ab.side,b.id,c.id)
      triangle(ab.side,c.id,ca.side)
      ab.next = ca
    }
  }
  function lid() {
    const loops: Edge[][] = []
    for (const start of cuts) {
      if (!start.next) continue
      const path: Edge[] = []
      let a = start
      while (a.next) {
        path.push(a)
        const b: Edge = a.next
        triangle(a.lip,b.lip,b.water)
        triangle(a.lip,b.water,a.water)
        a.next = undefined
        a = b
      }
      loops.push(path)
    }
    const holes = loops.filter(path=>ShapeUtils.isClockWise(path))
    for (const loop of loops) {
      if (holes.includes(loop)) continue
      const inner = holes.filter(h=>contains(loop,h[0]))
      const faces = ShapeUtils.triangulateShape(loop,inner)
      const flat = loop.concat(...inner)
      for (const [i,j,k] of faces) triangle(flat[i].water,flat[j].water,flat[k].water)
    }
  }
  function cut(cell: ReturnType<typeof cavity>, fraction: number) {
    const h = fraction>0 ? level(cell,up,fraction*open.capacity*.961) : -Infinity
    const previous = vertices, previousIndices = indices
    if (abs(up.z)<.9) axis.set(up.y,-up.x,0).normalize()
    else axis.set(0,up.z,-up.y).normalize()
    across.crossVectors(up,axis)
    vertices = indices = cuts.length = 0
    for (const node of cell.nodes) {
      const depth = h-node.height
      node.id = depth<=0 ? -1 : vertex(node.p,node.n,.39+.74*Math.exp(-depth*66))
    }
    for (const e of cell.edges) {
      if ((e.a.id<0)===(e.b.id<0)) continue
      const t = (h-e.a.height)/(e.b.height-e.a.height)
      p.lerpVectors(e.a.p,e.b.p,t)
      n.lerpVectors(e.a.n,e.b.n,t).normalize()
      e.side = vertex(p,n,1.13)
      // Curl the edge up against the glass. Taper the bevel to zero where
      // the cavity is nearly tangent to the waterplane.
      bend.copy(n).addScaledVector(up,-n.dot(up))
      n.copy(up).addScaledVector(bend,-.48).normalize()
      e.lip = vertex(p,n,1.34)
      p.addScaledVector(bend,-.00063).addScaledVector(up,-.00028*bend.lengthSq())
      e.water = vertex(p,up,1)
      e.set(p.dot(axis),p.dot(across))
      cuts.push(e)
    }
    for (const f of cell.faces) {
      const a = f.a.id>=0, b = f.b.id>=0, c = f.c.id>=0
      if (a===b && b===c) {
        if (a) triangle(f.a.id,f.b.id,f.c.id)
      } else if (b===c) split(f.a,f.b,f.c,f.ab,f.ca)
      else if (a===c) split(f.b,f.c,f.a,f.bc,f.ab)
      else split(f.c,f.a,f.b,f.ca,f.bc)
    }
    lid()
    if (vertices>size || indices>index.count) throw new Error('Wine: section exceeds the cavity')
    // Don't leave a high-water mark in bounds or buffers on a reverse seek.
    for (let i=vertices; i<previous; i++) {
      position.setXYZ(i,0,0,0)
      normal.setXYZ(i,0,1,0)
      uv.setXY(i,0,0)
      color.setXYZ(i,0,0,0)
    }
    index.array.fill(0,indices,previousIndices)
    g.boundingBox = null
    g.setDrawRange(0,indices)
    for (const attr of [position,uv,color,index]) attr.needsUpdate = true
  }

  // Waves disturb the reflection at the waterline, not the contents.
  // Resting on a table requires no further clipping or triangulation.
  let last = -1, covered = false, previousPhase = NaN
  const local = new Vector3()
  return (intact: boolean, amount: number, phase: number) => {
    amount = clamp(amount)
    liquid.visible = amount>0
    if (!amount && !last) return
    root.updateWorldMatrix(true,false)
    const m = root.matrixWorld.elements
    local.set(m[1],m[5],m[9]).normalize()
    if (up.distanceToSquared(local)>1e-20 || last!==amount || covered!==intact) {
      up.copy(local)
      cut(intact?closed:open,amount)
      last = amount
      covered = intact
    } else if (previousPhase===phase) return
    previousPhase = phase
    for (const e of cuts) {
      n.copy(up).addScaledVector(axis,.016*sin(5.39*phase+81*e.x+35*e.y))
        .addScaledVector(across,.012*cos(3.7*phase+113*e.y)).normalize()
      normal.setXYZ(e.water,n.x,n.y,n.z)
    }
    normal.needsUpdate = true
  }
}
