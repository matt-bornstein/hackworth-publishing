import { Color, Vector3 } from 'three'
import { paint } from '../../../furniture/finishes'
import { sequence } from '../../../furniture/workshop'
import { Growth, plant } from '../../../world/botany/growth'
import { Mason } from '../../../world/estates/mason'
import { paint as pigment } from '../../../world/estates/finishes'
import { flowerBed, grasses, tree } from '../../../world/garden'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { stock } from '../../peter-pan/materials'
import { crops, type Crop } from '../crops'
import { ease } from '../play'
import { ash, brass, frame, impressions, oak, wash } from '../wood/ink'

const { abs, cos, max, min, sin, PI } = Math

// The same map on both sides of every cut. From the barrow one can
// actually see the gate between the onions and the black-currant walk.
export const pool = { west: 8, east: 14.5, north: -3, south: 1.5 }

type Plot = [crop: Crop, x: number, z: number, columns: number, rows: number, dx: number, dz: number, scale?: number]
const plots: Plot[] = [
  ['lettuce', -6.1,-12, 4,2,.87,.85],
  ['bean', -10,-12, 5,1,.77,.92],
  ['radish', -9.56,-10.8, 6,2,.34,.36],
  ['parsley', -12.67,-10.44, 5,2,.48,.49],
  ['cabbage', -15.22,-11.86, 3,2,1.02,.96],
  ['cucumber', -13.5,-6.65, 4,2,1,.96,.74],
  ['cabbage', -6.37,-1.64, 4,3,1.04,.98],
  ['potato', -6.24,3.42, 5,3,.89,.9],
  ['potato', -16.87,-1.79, 3,5,.96,1.02],
  ['gooseberry', -12.56,4.48, 3,1,1.29,1.4],
  ['gooseberry', -17.63,6.05, 1,4,1.5,1.36],
  ['onion', -2.76,-9.2, 5,9,.43,.43],
  ['currant', 1.61,-3.24, 1,9,1.44,1.31],
  ['cabbage', 5.62,-4.49, 3,9,.99,1.03],
  ['lettuce', 11.27,-7.33, 7,3,.91,.9],
  ['bean', 14.15,-11.68, 7,1,.74,.83],
  ['radish', 16.75,-6.86, 4,5,.44,.44],
  ['parsley', 7.35,6.56, 4,3,.53,.55],
  ['onion', 12.26,6.48, 8,4,.44,.44],
  ['bean', 10.51,16.64, 10,1,.88,.9],
  ['lettuce', 9.22,14.57, 5,2,.9,.9],
]

// Soft-edged sandy paths, with a shallow double rut left by the barrow.
// Leave a real opening in the earth for the goldfish, right to the corners.
function paths(s: Stage) {
  const g = new Growth(), p = new Vector3(), rand = random(481)
  const green = new Color(0x859b54), yellow = new Color(0xc5c979)
  const sand = new Color(0xf2d4a0), umber = new Color(0xb88756), far = new Color(0x97b38a)
  const ink = new Color(), lawn = new Color()
  const ticks = sequence(457, i => {
    const j = i - 228
    return j*.125 + Math.sign(j)*max(0,abs(j)-186)**2*.027
  })
  const previous = new Int32Array(ticks.length)
  for (const [j, z] of ticks.entries()) {
    let left = 0, diagonal = 0
    for (const [i, x] of ticks.entries()) {
      if (x>pool.west && x<pool.east && z>pool.north && z<pool.south) continue
      const reach = max(abs(x), abs(z))
      const out = ease(reach,22,43)
      const grove = z < -14
      const meander = x - .15*max(0, -z-16)**1.3
      const fine = rand() - .5
      const blot = .4*sin(x*1.65-z*2) + .26*cos(4.2*x+z*1.16) + .13*sin(9*z-8*x) + .41*fine
      const path = min(
        abs(grove ? meander : x)-1.08,
        grove ? abs(z+16.35)-.77 : abs(x-3.24)-.81,
        grove ? 6 : min(abs(z-10.28)-1.22, abs(z-3.62)-.83, abs(z+.02)-.91,
          abs(z+4.69)-1.09, abs(z+9.78)-.97, abs(z-18.57)-.84,
          abs(x+9.2)-1.24, abs(x+15.56)-.79, abs(x-15.81)-.71),
      ) + blot*.38
      const sward = ease(path, -.34,.48)
      const rut = max(0,1-10*abs(abs(meander)-.36))**2
      lawn.copy(green).lerp(yellow, ease(blot + .43*sin(.6*z+.73*x),-.84,1))
      ink.copy(sand).lerp(umber,.24 + .17*blot + .13*rut).lerp(lawn,sward).lerp(far,out*.8)
      const hills = out * (2.71 + 1.12*sin(x*.36+z*.14) + 1.54*cos(z*.22-x*.071))
      const relief = (.003 + sward*.014)*fine - .007*rut
      const n = g.point(p.set(x,hills+relief,z), ink, 1+.12*blot, x*.47,-z*.47)
      if (i && j && !(x>pool.west && x<=pool.east && z>pool.north && z<=pool.south)) {
        g.face(diagonal,left,previous[i])
        g.face(left,n,previous[i])
      }
      diagonal = previous[i]
      previous[i] = left = n
    }
  }
  plant(s.fixed, g.finish('Sand, moss and twin barrow ruts'), wash('sand'))
}

function vegetables(s: Stage) {
  const sow = crops(s), rand = random(251), beds = new Growth(), clods = new Mason(true)
  const earth = stock('earth', 0xfff1cd, 1.63, .09).clone()
  earth.vertexColors = true
  const labels = [], colour = new Color()
  const pebble = pigment('cut', 0xa97d54)
  for (const [kind,x,z,n,k,dx,dz,size=1] of plots) {
    const w=n*dx, d=k*dz, nx=Math.ceil(w*13), nz=Math.ceil(d*13)
    for (let j=0; j<=nz; j++) {
      for (let i=0; i<=nx; i++) {
        const xx = x + w*(i/nx-.5), zz = z + d*(.5-j/nz)
        const edge = ease(min(i,nx-i,j,nz-j),0,2.3)
        const rake = .5+.5*sin(xx*32+.38*sin(zz*4))
        const grain = .063 + .016*rake + .041*rand()
        colour.setRGB(1.26,1.62,1.94).multiplyScalar(.76+.43*rand()+.23*rake)
        beds.point(new Vector3(xx,grain*edge-.032,zz),colour,1,xx,-zz)
      }
      if (j) beds.row(nx+1)
    }
    for (let i=0; i<n*k*11; i++) {
      const a = (rand()-.5)*(w-.12), b = (rand()-.5)*(d-.12)
      const r = .009+.032*rand()**2
      clods.at(x+a,.048,z+b,rand()*PI).stamp('Flints and crumbs of loam',[r,.63*r,1.2*r],
        m => m.bead(pebble,0,0,0,1,.92,.86,8), .53+rand()*.93)
    }
    for (let i=0; i<n; i++) for (let j=0; j<k; j++) {
      const xx = x + (i-(n-1)/2)*dx, zz = z + (j-(k-1)/2)*dz
      const yaw = k>n ? PI/2 : 0
      const angle = ['currant','gooseberry','bean'].includes(kind) ? yaw+.14*(rand()-.5) : rand()*6.28
      sow(kind,xx+rand()*.09-.045,zz+rand()*.09-.045,(.89+.2*rand())*size,angle)
    }
    if (kind === 'cucumber') continue // the glass frame owns this footprint
    s.block(x,z,w,d)
    if (kind !== 'gooseberry' && kind !== 'currant') {
      labels.push(frame([x-w/2+.077,0,z+d/2-.093],[-.22,.17+rand()*.4,.08*rand()]))
    }
  }
  const bed = plant(s.fixed, beds.finish('Kitchen garden · newly forked beds'), earth)
  bed.position.y = -.008
  clods.assemble(s.fixed)
  impressions(s.fixed,'Copper seed labels',m => {
    m.block(oak,[0,.156,0],[.044,.41,.021],.005)
    m.block(ash,[0,.335,.02],[.224,.097,.02],.008)
    for (const k of [-1,1]) m.bead(brass,[k*.09,.335,.031],.006)
    for (let i=0;i<12;i++) m.rod(oak,[-.073+i*.012,.318,.032],[-.066+i*.012,.335+.011*sin(i*8),.032],.0018)
  },labels)
}

function coppice(s: Stage) {
  const rand = random(635)
  for (const [x,z,h] of [
    [-7.9,-17.95,10],[-13.5,-19.85,9.5],[-19,-16.2,11.6],[6.1,-19.85,9.5],
    [10.5,-17.7,9],[15.7,-20.65,11.8],[-18.06,13.51,7],[2.6,16.4,8.3],[15.6,18.97,9.1],
  ]) {
    tree(s.fixed,x,z,h)
    s.block(x,z,h*.116,h*.116)
    grasses(s.fixed,x,z,2.08,2.4,.2)
  }
  for (let i=0; i<55; i++) {
    const a = i*2.4, r = 27+rand()*20
    const x = cos(a)*r, z = sin(a)*r
    if (abs(z)<23 && abs(x)<23) continue
    tree(s.fixed,x,z,8.4+rand()*9.5)
  }
  for (const [x,z,w,d] of [
    [-11,-18.7,15,4.3],[13.74,-19.4,16,4.5],[.28,-21.51,4,.75],
    [5.18,-12.45,5.64,1.1],[-16.36,-6.52,.83,5.7],[-.87,15.2,2,4],
    [16.44,5.52,2.3,4.39],[15.9,-1.85,1.76,3.3],[-18.35,11.5,2.5,3.55],
  ]) grasses(s.fixed,x,z,w,d,.24)
  for (const [i,[x,z,w,d]] of [
    [-3.07,-14.81,2.41,.64],[5.08,-14.87,5.32,.64],[-9,-13.23,5.54,.54],
    [9.17,-10.18,3.1,.92],[10.88,-4.86,5.32,.72],[15.23,-3.13,2.12,.72],
    [4.8,19.58,6.72,.9],[18.07,14.8,.77,4.6],[17.99,6.5,.85,3.79],
    [-17.8,16.62,3.5,1.06],[-19.61,-2.91,.98,8.49],[-15.93,-6.89,.68,3.88],
    [-5.38,8.52,3.35,.64],[-12.58,8.38,3.83,.78],[3.63,13.76,2.28,1.19],
  ].entries()) {
    flowerBed(s.fixed,x,z,w,d,0, (['blue','wild','rose'] as const)[i%3])
    s.block(x,z,w,d)
  }
  // Fallen last year's leaves with ribbed ochre backs along the wood road.
  const leaf = paint('satin',0xc38a45)
  const prints = sequence(320,i => {
    const x = (rand()-.5)*36
    return frame([x,.008,-14.29-rand()**2*6.87],i*2.4,.61+rand()*.84)
  })
  impressions(s.fixed,'Beech litter',m=>{
    m.patch(leaf,8,11,(u,v)=>{
      const dx = u-.5, w = .004+.114*sin(v*PI)
      return [dx*w,.011*v+.031*dx*dx+.015*v**4,-v*.189,.73+u*.34]
    })
    m.tube(ash,[[0,.008,.024],[0,.004,-.056],[0,.011,-.149],[0,.028,-.19]],.0019)
  },prints)
}

export function grounds(s: Stage) {
  s.bounds = [-20.68,18.64,-22,20.85]
  paths(s)
  vegetables(s)
  coppice(s)
}
