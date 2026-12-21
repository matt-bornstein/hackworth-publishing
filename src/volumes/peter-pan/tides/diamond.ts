import { DoubleSide, PlaneGeometry, Vector3, type Group } from 'three'
import { batch, ball, group, mesh, rod, type XYZ } from '../../../world/workshop'
import { type Direction, point, mix } from '../direction'
import { stock } from '../materials'
import { cord } from '../raid/cord'
import { PI, sin, cos } from './navigation'
import { rush } from './rush'

/** Four pasted gores, a bowed cane spreader, reed spine and a double
 * bridle. The lower of the two toggles, not the centre of the paper,
 * takes the pull of the tail. All measurements in metres. */
function diamond(root: Group) {
  const cane = stock('timber',0xf0bd6b,.22)
  const flax = stock('linen',0xeabb7c,.08)
  const indigo = stock('linen',0x355586,.43).clone(), ivory = stock('linen',0xffe9b2,.43).clone()
  const red = stock('linen',0xde6241,.27).clone()
  for (const paper of [indigo,ivory,red]) paper.side = DoubleSide
  for (const side of [-1,1]) for (const half of [-1,1]) {
    const h = half>0 ? .57 : -.87
    const patch = new PlaneGeometry(1,1,26,29)
    const { position, uv } = patch.attributes
    const at = (u: number, v: number): XYZ => {
      const x = side*.647*u*(1-.999*v), y = h*v
      const wind = .084*sin(PI*u)*sin(PI*v)+.009*sin(PI*v)*sin(6*PI*u)
      return [x,y,.022-.166*x*x-wind]
    }
    for (let i=0; i<position.count; i++) {
      const p = at(uv.getX(i),uv.getY(i))
      position.setXYZ(i,...p)
      uv.setXY(i,p[0],p[1])
    }
    patch.computeVertexNormals()
    mesh(root,patch,half*side>0 ? ivory : half>0 ? indigo : red,0,0,0)
    rush(root,flax,.0051,Array.from({length:19},(_,i) => at(1,i/18)))
    // Coloured patch across a tear and a hasty seam of little white dashes.
    rush(root,half>0 ? red : ivory,.007,Array.from({length:19},(_,i)=>at(.83,.92*i/18)))
    for (let i=0; i<31; i++) {
      const a = at(.91,i/34), b = at(.91,(i+.53)/34)
      rod(root,flax,.0016,a,b)
    }
    for (const v of [.16,.47,.73]) {
      const [x,y,z] = at(.27,v)
      ball(root,half*side>0 ? indigo : ivory,.035,.035,.007,x,y,z).rotation.y = -.17*side
    }
  }
  rush(root,cane,.009,Array.from({length:17},(_,i): XYZ => {
    const x = .649*(i/8-1)
    return [x,0,.011-.166*x*x]
  }))
  rod(root,cane,.0093,[0,-.9,.012],[0,.596,.012],.0061)
  for (const y of [.57,0,-.879]) {
    rush(root,flax,.0026,Array.from({length:52},(_,i): XYZ =>
      [.013*sin(.57*i),y+.00046*i,.012+.014*cos(.57*i)]))
  }
  for (const y of [-.59,.31]) rod(root,flax,.0023,[0,y,.012],[0,-.14,.28])
  ball(root,red,.018,.015,.018,0,-.14,.28)
  batch(root)
}

/** A bow tied in scraps of fabric, with the selvedge rolled inwards. */
function bow(parent: Group, blue: boolean) {
  const g = group(parent)
  const fabric = stock('linen',blue ? 0x57a39a : 0xe97739,.095).clone()
  fabric.side = DoubleSide
  for (const k of [-1,1]) {
    const loop = new PlaneGeometry(1,1,20,6)
    const { position,uv } = loop.attributes
    for (let i=0; i<position.count; i++) {
      const u = uv.getX(i), a = (uv.getY(i)-.5)*1.56*PI
      const w = .007+.021*sin(2.2*u)
      position.setXYZ(i,k*(.007+.091*u),w*sin(a)+.02*u*u,.009*cos(a)-.028*sin(u*PI))
      uv.setXY(i,.092*u,.05*uv.getY(i))
    }
    loop.computeVertexNormals()
    mesh(g,loop,fabric,0,0,0)
  }
  ball(g,stock('linen',0xf6cd84,.056),.014,.018,.013,0,0,0)
  batch(g)
  return g
}

/** All knots are attached to the very same curve as the flax. The fingers
 * can pick any material point on it even in the middle of the gust. */
export function makeKite(d: Direction, memory = false) {
  const root = group(d.s.live), paper = group(root)
  root.name = memory ? 'Michael’s kite · an earlier flight' : 'Michael’s kite'
  paper.name = memory ? 'Kite · newly made' : 'Kite · four gores'
  diamond(paper)
  const clew = group(paper,0,-.892,.012)
  clew.name = 'Kite · tail toggle'
  const tail = cord(root,'Kite · flax tail',.0061,4.65)
  const ribbons = [bow(root,true),bow(root,false)]
  for (let i=2;i<11;i++) {
    const copy = ribbons[i%2].clone()
    root.add(copy)
    ribbons.push(copy)
  }
  const end = new Vector3(), start = new Vector3()
  let air = 0, gravity = 0
  function knot(u: number, out = new Vector3()) {
    const v = Math.sin(u*PI)
    out.lerpVectors(start,end,u)
    out.x += gravity*v*(.32*sin(3*PI*u+air*.93)+.065*cos(u*11-air))
    out.y -= gravity*v*(.46+.18*sin(5*u-2*air))
    out.z += gravity*v*(.32*cos(7*u+air*.67)+.22*sin(4*u+air))
    return out
  }
  function fly(at: Vector3, to: Vector3, slack: number, t: number, load = 0) {
    air = t
    gravity = slack
    paper.position.copy(at)
    paper.rotation.set(-.47+.14*cos(.73*t),.15*sin(.94*t),.32+.18*cos(t*1.34),'YXZ')
    start.copy(point(clew))
    end.copy(to)
    if (load) {
      // The wrap takes up part of the tail. Once the wind is carrying
      // Wendy the free run cannot stretch as the kite pitches and banks.
      const offset = start.clone().sub(end)
      offset.multiplyScalar(load*(3.04/offset.length()-1))
      start.add(offset)
      paper.position.add(offset)
    }
    tail.shape(knot)
    ribbons.forEach((r,i) => {
      const u = mix(.046,.987,i/10)
      knot(u,r.position)
      r.rotation.set(.29*sin(t*5+i),.68*cos(t*4-i*.64),.46*sin(4*u-t*2.51))
    })
  }
  return { root, fly, knot }
}

export function fasten(d: Direction) {
  const loop = cord(d.s.live,'Wendy · the doubled turn',.008,.91)
  const knot = bow(d.s.live,false)
  knot.name = 'Wendy · the knot'
  return (at: (a: number) => Vector3, amount: number) => {
    loop.root.visible = amount>.001
    knot.visible = amount>.98
    knot.position.copy(at(0))
    if (loop.root.visible) loop.shape((u,out) => {
      out.copy(at(2*PI*amount*u))
      out.y += .016*sin(PI*u)
    })
  }
}
