import * as T from 'three'
import { brass, tone } from '../../../furniture/finishes'
import { oval, sequence, signs } from '../../../furniture/workshop'
import type { Rect, Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { carve, frame, iron, porphyry, scan, station, stone } from './stonework'

export const bridges = [{z:3.6,width:3.18},{z:-12.15,width:2.68}]
export const stairs = [
  {lip:9,side:1,back:-4.7,front:-.9},
  {lip:16,side:-1,back:-10.05,front:-6.55},
]
export const riser = .136, going = .43, elevation = 9*riser
export const bridgeEnd = 5.25, stream = 12.5
export const run = .264, drop = .151

function ground(x: number,z: number) {
  const into = bridgeEnd-Math.abs(x-stream)
  if (into>0 && bridges.some(b=>Math.abs(z-b.z)<b.width/2)) {
    return Math.min(9,Math.ceil(into/going))*riser
  }
  for (const {lip,side,back,front} of stairs) {
    const left = (lip-x)*side
    if (z>=back && z<=front && left>=0 && left<4*run) return (Math.floor(left/run)-4)*drop
  }
  return 0
}

// A trachyte sett with a chipped corner, individual facets round the crown
// and a much darker skirt. Five different cuts, sawn in different parts of
// the stone. Turn them and vary the bond, hue and tilt on laying.
function sett(seed: number) {
  const rng = random(seed*843+7)
  const plan = oval(.393,.258,.009+rng()*.011,3)
  const body = new T.BufferGeometry(), points: number[] = [], uv: number[] = []
  const color: number[] = [], index: number[] = []
  const u = rng()*1.53, v = rng()*2.3, nick = Math.floor(rng()*plan.length)
  const rings = [[0,-.041,.38],[.001,-.013,.68],[.005,-.0048,.84],[.012,-.001,.96],[.028,.0002,1]]
  const n = plan.length
  const vert = (x: number,y: number,z: number,gain: number)=>{
    points.push(x,y,z)
    uv.push(u+x+.41*y,v-z+.83*y)
    color.push(gain,gain,gain)
  }
  const roughness = plan.map(()=>rng()-.5)
  for (const [k,[cut,h,light]] of rings.entries()) {
    for (const [j,[x,z]] of plan.entries()) {
      const chip = .009*Math.exp(-.51*(j-nick)**2)
      const trim = cut+.002*roughness[j]+chip
      vert(x*(1-5*trim),h+roughness[j]*.002-chip,z*(1-7*trim),light*(1+.08*roughness[j]))
      if (!k) continue
      const a = k*n+j, b = k*n+(j+1)%n
      index.push(a-n,b-n,a,a,b-n,b)
    }
  }
  vert(0,.0017*rng(),0,1.04)
  const top = (rings.length-1)*n
  for (let j=0;j<n;j++) index.push(top+j,top+(j+1)%n,top+n)
  body.setAttribute('position',new T.Float32BufferAttribute(points,3))
  body.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  body.setAttribute('color',new T.Float32BufferAttribute(color,3))
  body.setIndex(index)
  body.computeVertexNormals()
  return body
}

function lay(parent: T.Group) {
  const dice = sequence(5,sett), rng = random(11944)
  const damp = scan('paving',1.55,.78), shell = scan('limestone',1.16,.61)
  const dark = scan('granite',1.34,.87)
  const beds: Rect[] = []
  // 11 metre spatial batches across courses, not a new draw for each
  // strip of stone that ends at the water's edge.
  const lots = new Map<string,{die:number,mat:T.Material,places:T.Matrix4[],colors:T.Color[]}>()
  function pave(l: number,r: number,b: number,f: number, light=false) {
    beds.push([l,r,b,f])
    const cols = Math.max(1,Math.round((r-l)/.399)), rows = Math.max(1,Math.round((f-b)/.264))
    const w = (r-l)/cols, d = (f-b)/rows
    for (let j=0;j<rows;j++) {
      const off = cols===1 ? 0 : j%2/2
      for (let i=0;i<cols+off;i++) {
        const a = Math.max(0,i-off), c = Math.min(cols,i+1-off)
        const x = l+w*(a+c)/2, z = b+d*(j+.5)
        const wash = .44*Math.sin(x*1.03+.26*z)+.33*Math.sin(z*1.4-.4*x)+.23*Math.cos(x*5.43+2.9*z)
        const die = Math.floor(5*rng()), mat = light ? shell : wash>.57 ? dark : damp
        const key = `${die}:${mat.id}:${Math.floor((x+18)/11)}:${Math.floor((z+21.6)/11)}`
        if (!lots.has(key)) lots.set(key,{die,mat,places:[],colors:[]})
        const lot = lots.get(key)!
        const pose = frame(x,(rng()-.65)*.002,z,rng()<.5?Math.PI:0,(rng()-.5)*.014,(rng()-.5)*.009)
        lot.places.push(pose.scale(new T.Vector3(((c-a)*w-.006)/.393,1,(d-.006)/.258)))
        const tint = new T.Color(light?0xffedcb:rng()>.53?0xb6b1ad:0xa9abb1)
        // Warmth picked up from the open shop doors, especially in the low
        // polished runs under the eaves. Direct candle shadows are separate.
        const warm = Math.max(0,1-Math.min(13+x,11.8-z,23.4-x)/2.1)
        tint.lerp(new T.Color(0xd2a176),warm*.42)
        lot.colors.push(tint.multiplyScalar(.85+.3*rng()+wash*.12))
      }
    }
  }

  // A pair of pale processional lines leads through the loggia. No flat
  // floor runs through the landing stairs or under the canal itself.
  for (const [l,r] of [[-13.35,-2.19],[-2.19,-2.01],[-2.01,2.01],[2.01,2.19],[2.19,7.25],[17.75,23.4]]) {
    pave(l,r,-21.55,11.84,r-l<.24)
  }
  pave(-17.8,-13.35,-6.4,.8)
  for (const {lip,side,back,front} of stairs) {
    const edge = lip-side*1.75, from = lip-side*4*run
    const sections = [[-21.55,back],[front,11.84]]
    for (const [b,f] of sections) {
      const joints = [b,...bridges.flatMap(q=>[q.z-q.width/2,q.z+q.width/2]).filter(z=>z>b && z<f),f].sort((a,c)=>a-c)
      for (let i=1;i<joints.length;i++) {
        const lo = joints[i-1], hi = joints[i]
        if (!bridges.some(q=>Math.abs((lo+hi)/2-q.z)<q.width/2)) {
          const end = lip-side*.31
          pave(Math.min(edge,end),Math.max(edge,end),lo,hi)
          pave(Math.min(end,lip),Math.max(end,lip),lo,hi,true)
        }
      }
    }
    pave(Math.min(edge,from),Math.max(edge,from),back,front)
  }
  for (const {die,mat,places,colors} of lots.values()) {
    const field = new T.InstancedMesh(dice[die],mat,places.length)
    field.name = mat===shell?'Worn Istrian guidestone':'Damp trachyte · broken arris'
    field.castShadow = field.receiveShadow = true
    places.forEach((tr,i)=>{field.setMatrixAt(i,tr);field.setColorAt(i,colors[i])})
    parent.add(field)
  }
  carve(parent,'Pozzolana bedding',m=>{
    for (const [l,r,b,f] of beds) m.block(tone(porphyry,.36),[(l+r)/2,-.123,(b+f)/2],[r-l,.19,f-b])
  })
}

function landings(s: Stage, parent: T.Group) {
  for (const {lip,side,back,front} of stairs) {
    const x = lip-side*run*2, span = front-back
    // Cut the height change off at the cheeks rather than letting the
    // observer cross from the top straight onto the lowest step.
    for (const sign of signs) s.block(x,(back+front+sign*span)/2,4*run+.06,.148)
    carve(parent,'Four salt-darkened treads to the water',m=>{
      for (let i=0;i<4;i++) {
        const level = -(4-i)*drop, count = 5
        for (let j=0;j<count;j++) {
          const axis = lip-side*run*(i+.5), z = back+span*(j+.5)/count
          m.block(tone(stone,.47+i*.087),[axis,level-.087,z],[run-.002,.174,span/count-.009],.009)
          m.block(tone(porphyry,.69),[axis,level-.712,z],[run-.007,1.09,span/count-.008],.013)
        }
      }
      for (const z of [back,front]) {
        m.block(stone,[x,-.36,z],[4*run+.06,.83,.145],.014)
        m.block(stone,[x,.078,z],[4*run+.085,.036,.167],.007)
      }
    })
  }
}

// Cast-iron gratings in square marble intake stones. The slit between the
// bars looks down onto dark silt rather than another layer of paving.
function drains(parent: T.Group) {
  const positions = [-8.48,-3.05,2.08,8.45].flatMap(z=>[-2.1,2.1].map(x=>frame(x,.005,z)))
  carve(parent,'Rain channels · pierced grates',m=>{
    const dark = tone(porphyry,.08)
    m.block(dark,[0,-.003,0],[.152,.004,.29])
    for (const k of signs) {
      m.block(iron,[.072*k,.001,0],[.013,.008,.285],.001)
      m.block(iron,[0,.001,.142*k],[.154,.008,.014],.002)
      for (const j of signs) m.bead(brass,[.071*j,.005,.113*k],[.004,.0018,.004])
    }
    for (let i=-6;i<=6;i++) m.block(iron,[0,0,.02*i],[.136,.008,.008],.001)
  },positions)
}

export function paving(s: Stage) {
  s.bounds = [-17.33,22.84,-21.08,11.28]
  s.heightAt = ground
  // Only the bridges break the two blocked banks.
  const [north,south] = [bridges[1],bridges[0]]
  s.walls.push([9,16,-22,north.z-north.width/2],
    [9,16,north.z+north.width/2,south.z-south.width/2],[9,16,south.z+south.width/2,12])
  const base = station(s.fixed,'Campo · wet paving and landing stairs')
  lay(base)
  landings(s,base)
  drains(base)
}
