import * as T from 'three'
import { mesh, PI, type XYZ } from '../workshop'
import { finish, type Paint } from './finishes'

export type XY = [number, number]
export type Point = [x: number, y: number, z: number, shade?: number, u?: number, v?: number]
export type Section = [offset: number, height: number, shade?: number][]
export const both = [-1, 1]
export const tau = PI * 2
export const seq = <R>(n: number, fn: (i: number) => R) => Array.from({ length: n }, (_, i) => fn(i))
export const mix = (a: number, b: number, t: number) => a + (b - a) * t

export function rect(w: number, h: number, x = 0, y = 0): XY[] {
  const a = w / 2, b = h / 2
  return [[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b]]
}

export function oval(r: number, s = r, n = 32): XY[] {
  return seq(n, i => [r * Math.cos(tau * i / n), s * Math.sin(tau * i / n)])
}

function edge(a: XY, b: XY): XY {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy)
  return [dy / d, -dx / d]
}

// Intersect adjacent offset lines; a path runs counter-clockwise in x,y.
function mitres(path: XY[], closed: boolean): XY[] {
  const n = path.length
  return path.map((p, i) => {
    if (!closed && !i) return edge(p, path[1])
    if (!closed && i === n - 1) return edge(path[i-1], p)
    const [u,v] = edge(path[(i+n-1)%n], p), [s,t] = edge(p, path[(i+1)%n])
    const m = Math.max(.15, 1 + s*u + t*v)
    return [(u+s)/m, (v+t)/m]
  })
}

class Course {
  position: number[] = []
  color: number[] = []
  uv: number[] = []
  index: number[] = []

  vertex(frame: T.Matrix4, p: Paint, [x,y,z,b = 1,u = x,v = y]: Point) {
    const e = frame.elements, c = p.color
    this.position.push(e[0]*x + e[4]*y + e[8]*z + e[12],
      e[1]*x + e[5]*y + e[9]*z + e[13], e[2]*x + e[6]*y + e[10]*z + e[14])
    this.color.push(c.r*b, c.g*b, c.b*b)
    this.uv.push(u/p.tile, v/p.tile)
  }

  geometry() {
    const geo = new T.BufferGeometry()
    geo.setAttribute('position', new T.Float32BufferAttribute(this.position, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(this.color, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    geo.setIndex(this.index)
    geo.computeVertexNormals()
    return geo
  }
}

type Pattern = { master: Mason, matrices: number[], colors: number[] }

/** A local drawing frame, not a scene node. Unique work goes straight into
 * indexed surface buffers; repeated castings share a master per house. */
export class Mason {
  readonly bright: boolean
  readonly fine = true
  readonly carved: boolean
  private readonly frame: T.Matrix4
  private readonly courses: Map<Paint['skin'], Course>
  private readonly patterns: Map<string, Pattern>

  constructor(bright: boolean, frame = new T.Matrix4(), courses = new Map<Paint['skin'], Course>(),
    patterns = new Map<string, Pattern>(), carved = false) {
    this.bright = bright
    this.frame = frame
    this.courses = courses
    this.patterns = patterns
    this.carved = carved
  }

  // Only the four walk-up houses opt in. Shared construction methods must
  // stay inexpensive for the supporting buildings on the far shore.
  closeUp() {
    return new Mason(this.bright,this.frame,this.courses,this.patterns,true)
  }

  at(x: number, y = 0, z = 0, yaw = 0, roll = 0, pitch = 0) {
    const frame = new T.Matrix4()
    if (yaw || roll || pitch) frame.makeRotationFromEuler(new T.Euler(pitch, yaw, roll, 'YXZ'))
    frame.setPosition(x,y,z).premultiply(this.frame)
    return new Mason(this.bright,frame,this.courses,this.patterns,this.carved)
  }

  /** The master is drawn once in its own coordinates. Scale and patina vary
   * per impression. Nothing survives the normal Stage disposal cycle. */
  stamp(key: string, scale: XYZ, draw: (master: Mason) => void, tint: number | T.Color = 1) {
    let pattern = this.patterns.get(key)
    if (!pattern) {
      const master = new Mason(this.bright)
      draw(master)
      pattern = { master, matrices: [], colors: [] }
      this.patterns.set(key,pattern)
    }
    const e = this.frame.elements, [w,h,d] = scale
    pattern.matrices.push(w*e[0],w*e[1],w*e[2],0,h*e[4],h*e[5],h*e[6],0,
      d*e[8],d*e[9],d*e[10],0,e[12],e[13],e[14],1)
    if (typeof tint === 'number') pattern.colors.push(tint,tint,tint)
    else pattern.colors.push(tint.r,tint.g,tint.b)
  }

  assemble(parent: T.Group) {
    for (const [skin,b] of this.courses) {
      const m = mesh(parent, b.geometry(), finish(skin), 0, 0, 0)
      m.name = m.material.name
      if (skin === 'room' || skin === 'ivy') m.castShadow = false
    }
    for (const [name,pattern] of this.patterns) {
      for (const [skin,b] of pattern.master.courses) {
        const copies = new T.InstancedMesh(b.geometry(),finish(skin),pattern.matrices.length/16)
        copies.instanceMatrix.array.set(pattern.matrices)
        copies.instanceColor = new T.InstancedBufferAttribute(new Float32Array(pattern.colors),3)
        copies.castShadow = copies.receiveShadow = true
        copies.name = `Estate · ${name}`
        parent.add(copies)
      }
    }
    this.patterns.clear()
    this.courses.clear()
  }

  private course(p: Paint) {
    let b = this.courses.get(p.skin)
    if (!b) { b = new Course(); this.courses.set(p.skin, b) }
    return b
  }

  quad(p: Paint, a: Point, b: Point, c: Point, d?: Point) {
    const strip = this.course(p), k = strip.position.length / 3
    strip.vertex(this.frame,p,a); strip.vertex(this.frame,p,b); strip.vertex(this.frame,p,c)
    strip.index.push(k,k+1,k+2)
    if (d) { strip.vertex(this.frame,p,d); strip.index.push(k,k+2,k+3) }
  }

  grid(p: Paint, nu: number, nv: number, sample: (u: number, v: number, i: number, j: number) => Point) {
    const b = this.course(p), row = nu+1
    for (let j = 0; j <= nv; j++) {
      for (let i = 0; i <= nu; i++) {
        const k = b.position.length / 3
        b.vertex(this.frame, p, sample(i/nu,j/nv,i,j))
        if (i && j) b.index.push(k-row-1,k-row,k,k,k-1,k-row-1)
      }
    }
  }

  /** May contain holes (open windows, fanlights, traceries). */
  face(p: Paint, path: XY[], z = 0, holes: XY[][] = [],
    uv?: (x: number, y: number) => [shade: number, u: number, v: number], reverse = false) {
    const b = this.course(p), k = b.position.length/3
    const xy = (pts: XY[]) => pts.map(([x,y]) => {
      b.vertex(this.frame, p, uv ? [x,y,z,...uv(x,y)] : [x,y,z])
      return new T.Vector2(x,y)
    })
    const faces = T.ShapeUtils.triangulateShape(xy(path), holes.map(xy))
    for (const [a,c,d] of faces) b.index.push(k+a,k+(reverse ? d : c),k+(reverse ? c : d))
  }

  /** Sweep the stonecutter's [outset, depth, light] template along a reveal.
   * Profiles change direction at arrises; distinct facets catch the light. */
  rim(p: Paint, path: XY[], profile: Section, closed = true) {
    const normals = mitres(path,closed), n = path.length
    let run = 0
    for (let i = 0; i < (closed ? n : n-1); i++) {
      const j = (i+1)%n
      const [x,y] = path[i], [u,v] = path[j], next = run + Math.hypot(u-x,v-y)
      const [a,b] = normals[i], [c,d] = normals[j]
      let section = 0
      for (let k = 1; k < profile.length; k++) {
        const [r,z,s] = profile[k], [q,h,t] = profile[k-1]
        const t1 = section + Math.hypot(r-q,z-h)
        this.quad(p,
          [x+a*r,y+b*r,z,s,run,t1], [u+c*r,v+d*r,z,s,next,t1],
          [u+c*q,v+d*q,h,t,next,section], [x+a*q,y+b*q,h,t,run,section])
        section = t1
      }
      run = next
    }
  }

  /** Extrude a counter-clockwise contour towards the observer. */
  panel(p: Paint, path: XY[], back: number, front: number, bevel = 0) {
    this.face(p,path,back,[],undefined,true)
    if (bevel > 0 && this.fine) {
      const m = mitres(path,true)
      this.face(p,path.map(([x,y],i) => [x-m[i][0]*bevel,y-m[i][1]*bevel]),front)
      this.rim(p,path,[[-bevel,front],[0,front-bevel,.96],[0,back,.63]])
    } else {
      this.face(p,path,front)
      this.rim(p,path,[[0,front],[0,back,.68]])
    }
  }

  block(p: Paint, x: number, y: number, z: number, w: number, h: number, d: number, bevel = 0) {
    if (bevel && this.fine) {
      this.panel(p,rect(w,h,x,y),z-d/2,z+d/2,Math.min(bevel,w*.4,h*.4,d*.8))
      return
    }
    const l=x-w/2, r=x+w/2, b=y-h/2, t=y+h/2, f=z+d/2, a=z-d/2
    this.quad(p,[l,b,f,.85],[r,b,f,.85],[r,t,f],[l,t,f])
    this.quad(p,[r,b,a,.79],[l,b,a,.79],[l,t,a,.87],[r,t,a,.87])
    this.quad(p,[l,b,a,.71,a,b],[l,b,f,.88,f,b],[l,t,f,.92,f,t],[l,t,a,.75,a,t])
    this.quad(p,[r,b,f,.88,f,b],[r,b,a,.71,a,b],[r,t,a,.75,a,t],[r,t,f,.92,f,t])
    this.quad(p,[l,t,f,1,l,f],[r,t,f,1,r,f],[r,t,a,.89,r,a],[l,t,a,.89,l,a])
    this.quad(p,[l,b,a,.58,l,a],[r,b,a,.58,r,a],[r,b,f,.69,r,f],[l,b,f,.69,l,f])
  }

  beam(p: Paint, [x,y]: XY, [u,v]: XY, z: number, w: number, d: number, bevel = 0) {
    this.at((x+u)/2,(y+v)/2,z,0,Math.atan2(v-y,u-x))
      .block(p,0,0,0,Math.hypot(u-x,v-y),w,d,bevel)
  }

  /** Revolve [radius, height, light] around Y. A zero radius is a pole. */
  turn(p: Paint, x: number, y: number, z: number, profile: Section, n = 14, squash = 1) {
    const b = this.course(p)
    const steps = this.fine ? n : Math.max(5,Math.floor(.6*n))
    const perimeter = tau*Math.max(...profile.map(row => row[0]))
    let prev = 0
    for (let j = 0; j < profile.length; j++) {
      const [r,h,light] = profile[j], k = b.position.length/3
      for (let i = 0; i <= (r ? steps : 0); i++) {
        const a = tau*i/steps-PI
        b.vertex(this.frame,p,[x+r*Math.sin(a),y+h,z+r*squash*Math.cos(a),light,x+i*perimeter/steps,y+h])
      }
      if (j) for (let i = 0; i < steps; i++) {
        const below = profile[j-1][0]
        if (below) b.index.push(prev+i,prev+i+1,r ? k+i : k)
        if (r) b.index.push(k+i,below ? prev+i+1 : prev,k+i+1)
      }
      prev = k
    }
  }

  bead(p: Paint, x: number, y: number, z: number, r: number, h = r, depth = r, n = 10) {
    const count = this.fine ? Math.max(4,Math.floor(n/2)) : 3
    this.turn(p,x,y,z,seq(count+1,i => [i === count ? 0 : r*Math.sin(PI*i/count),
      -h*Math.cos(PI*i/count),.74+.26*i/count]),n,depth/r)
  }

  /** Sweep a wire, vine, or staff. Carry the cross-section around the bend. */
  tube(p: Paint, path: XYZ[], radius: number, end = radius, sides = 6, steps = 0) {
    const pts = path.map(t => new T.Vector3(...t))
    const arc = steps ? new T.CatmullRomCurve3(pts).getPoints(this.fine ? steps : Math.ceil(steps*.55)) : pts
    const n = new T.Vector3(), bin = new T.Vector3(), tan = new T.Vector3()
    let length = 0
    this.grid(p,this.fine ? sides : Math.max(3,sides-2),arc.length-1,(u,v,i,j) => {
      const origin = arc[j]
      if (!i) {
        tan.subVectors(arc[Math.min(j+1,arc.length-1)],arc[Math.max(0,j-1)]).normalize()
        if (!j) n.set(0,0,1)
        if (Math.abs(tan.dot(n)) > .99) n.set(1,0,0)
        bin.crossVectors(tan,n).normalize()
        n.crossVectors(bin,tan).normalize()
        if (j) length += origin.distanceTo(arc[j-1])
      }
      const r = mix(radius,end,v), a = r*Math.cos(tau*u), b = r*Math.sin(tau*u)
      return [origin.x+a*n.x+b*bin.x,origin.y+a*n.y+b*bin.y,origin.z+a*n.z+b*bin.z,1,length,u*tau*r]
    })
  }
}
