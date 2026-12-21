import {
  BufferAttribute, BufferGeometry, Color, DynamicDrawUsage, Mesh, Quaternion, Vector3, type Object3D,
} from 'three'
import { brass, gilt, paint, type Paint } from '../../../furniture/finishes'
import { model, tau, type P } from '../../../furniture/workshop'
import { group, material } from '../../../world/workshop'
import { stock } from '../materials'

const { cos, sin, PI } = Math

/** A cord that can part company with a hand at either end. Pitch and the
 * contrasting tracer stay in material coordinates, right round a bend. */
export function cord(parent: Object3D, name: string, radius: number, length: number, measure = false) {
  const root = group(parent)
  root.name = name
  const steps = measure ? 104 : 176, sides = 15, row = sides + 1
  const geometry = new BufferGeometry()
  const attribute = (key: string, size: number) => {
    const a = new BufferAttribute(new Float32Array(size * row * (steps + 1)), size)
    geometry.setAttribute(key, a)
    return a
  }
  const normals = attribute('normal', 3).setUsage(DynamicDrawUsage)
  const points = attribute('position', 3).setUsage(DynamicDrawUsage)
  const colors = attribute('color', 3), uv = attribute('uv', 2)
  const colour = new Color(measure ? 0xffdd97 : 0xd6aa71)
  const list: number[] = []
  const strand = new Float32Array(points.count)
  for (let i = 0; i <= steps; ++i) {
    const distance = i / steps * length
    for (let j = 0; j < row; ++j) {
      const k = i * row + j
      const valley = .5 - .5 * cos(tau * (3 * j / sides - distance / .033))
      const tone = 1 - .46 * valley
      strand[k] = radius * (1 - .17 * valley)
      uv.setXY(k, distance, tau * radius * j / sides)
      colors.setXYZ(k, colour.r * tone, colour.g * tone, colour.b * tone)
      if (i < steps && j < sides) list.push(k,k+1,k+row, k+row+1,k+row,k+1)
    }
  }
  geometry.setIndex(list)
  const flax = material('Glade · three-ply flax', () => {
    const m = stock('linen', 0xffffff, .125).clone()
    m.vertexColors = true
    return m
  })
  const mesh = new Mesh(geometry, flax)
  mesh.castShadow = mesh.receiveShadow = true
  root.add(mesh)
  const spine = Array.from({ length: steps+1 }, () => new Vector3())
  const along = new Vector3(), normal = new Vector3(), across = new Vector3()
  const axis = new Vector3(), last = new Vector3(), q = new Quaternion()
  const knots = measure ? Array.from({ length: 9 }, (_, i) => {
    const stop = model(`Glade · ${i===4 ? 'centre knot' : i%2 ? 'blue tracer' : 'copper tracer'}`, m => {
      const dye = i%2 ? paint('batiste', 0x25575f) : paint('batiste', 0x9b4427)
      m.turn(dye, [0,0,0], [[-.009,.005],[0,.009],[.009,.005]],14)
      m.hoop(i===4 ? gilt : dye,[0,0,0],.008,.0023)
      for (const y of [-.006,.006]) m.hoop(brass,[0,y,0],.006,.0017)
    })
    root.add(stop)
    return stop
  }) : []
  const a = group(root), b = group(root)
  a.name = 'first end'
  b.name = 'last end'
  function shape(path: (t: number, out: Vector3) => void) {
    for (let i=0; i<=steps; ++i) path(i/steps, spine[i])
    a.position.copy(spine[0])
    b.position.copy(spine[steps])
    // Pick a frame from this sample alone. A folded return or a run of
    // coincident knots inherits the last good tangent. If the first knots
    // coincide, look ahead; a completely gathered cord still has a frame.
    last.set(0,-1,0)
    for (let i=0; i<=steps; ++i) {
      along.subVectors(spine[Math.min(steps,i+1)], spine[Math.max(0,i-1)])
      if (!i) for (let j=2; j<=steps && along.lengthSq()<1e-18; ++j) along.subVectors(spine[j],spine[0])
      if (along.lengthSq()<1e-18) along.copy(last)
      else along.normalize()
      if (i) normal.applyQuaternion(q.setFromUnitVectors(last,along))
      else normal.set(0,1,Math.abs(along.y)>.99 ? 1 : 0)
      across.crossVectors(along,normal).normalize()
      normal.crossVectors(across,along)
      last.copy(along)
      if (measure && i % 13 === 0) {
        const stop = knots[i/13]
        stop.position.copy(spine[i])
        stop.quaternion.setFromUnitVectors(axis.set(0,1,0),along)
      }
      for (let j=0; j<row; ++j) {
        const k = i*row+j, theta = tau*j/sides
        axis.copy(normal).multiplyScalar(cos(theta)).addScaledVector(across,sin(theta))
        normals.setXYZ(k,axis.x,axis.y,axis.z)
        axis.multiplyScalar(strand[k]).add(spine[i])
        points.setXYZ(k,axis.x,axis.y,axis.z)
      }
    }
    normals.needsUpdate = points.needsUpdate = true
    geometry.computeBoundingSphere()
  }
  // A hidden prop may not be posed until well after the first frame.
  shape((u,out)=>{ out.set(0,-length*u,0) })
  return { root, a, b, shape }
}

/** Pleats and a contrasting hem on an open travelling rug. Turn the
 * selvedge back at the break of the knees, not straight through them. */
export function rug(parent: Object3D, tint: number) {
  const blanket = model(`Glade · trail rug ${tint}`, m => {
    const wool = paint('batiste',tint), hem = paint('batiste',0xf2cd8f)
    const nap = paint('batiste',0x343436)
    const fold = (u: number, v: number, lift=0): P => {
      const a = (u-.5)*PI*1.47
      const flute = .013 * (sin(15*a+v) + .64*cos(7*a-3*v)) + lift
      const knee = sin(PI*v)**2
      return [(.28+.062*knee+flute)*sin(a), .79*v+.048+.035*sin(2*a+3.3)*v,
        .142 + (.299+.059*knee+flute)*cos(a) - .06*v]
    }
    function band(colour: Paint, low: number, high: number, n: number, lift=0) {
      m.patch(colour, 72,n,(x,y) => {
        const v = low + (high-low)*y
        return [...fold(x,v,lift),.83+.14*cos(15*(x-.5)*4.618+v),x*1.35,v*.79]
      })
    }
    band(wool,0,1,32)
    for (const v of [.06,.115,.902]) {
      band(nap,v,v+.047,2,.002)
      band(hem,v+.007,v+.036,1,.0034)
    }
    for (const edge of [0,1]) {
      m.tube(hem,Array.from({length:19},(_,i)=>fold(edge,i/18)),.005,7)
      m.tube(hem,Array.from({length:73},(_,i)=>fold(i/72,edge)),.005,7)
    }
    for (let i=0; i<56; ++i) {
      const [x,y,z] = fold(i/55,0)
      m.tube(i%3 ? hem : wool,[[x,y,z],[x+.005,y-.023,z+.002],[x-.004,.006,z+.013]], [.0024,.002,.0007],5,4)
    }
  })
  parent.add(blanket)
  return blanket
}
