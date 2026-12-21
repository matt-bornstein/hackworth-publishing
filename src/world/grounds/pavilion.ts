import * as T from 'three'
import { brass, paint, tone } from '../../furniture/finishes'
import { leaf, rosette } from '../../furniture/ornament'
import { model, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { group, half, PI, put } from '../workshop'
import { pillar, rail } from './colonnade'
import { cast, goldLeaf, iron, lantern, mount, patina, scroll } from './forge'
import { vine } from './vines'

const { sin, cos } = Math
const cream = paint('alabaster',0xf5ebd3)
const green = paint('alabaster',0x3c6459)
const stone = paint('alabaster',0xccbaa4)
const pitch = tau/24
const arc = PI/8
const reach = 2.06*cos(arc)
const panel = 2.06*sin(arc)

/** A pressed copper gore. Use the same meridian for the rolling field,
 * the raised standing seam and the copper clips that fold over it. */
function copperwork(m: Workshop) {
  const meridian = new T.CatmullRomCurve3([
    [2.433,3.55],[2.241,3.622],[1.918,3.721],[1.62,3.866],[1.34,4.063],[1.09,4.287],
    [.869,4.48],[.646,4.61],[.36,4.72],[.076,4.76],
  ].map(([r,y])=>new T.Vector3(0,y,r))).getPoints(36)
  const seam = (i:number, h:number): P => [0,meridian[i].y+h,meridian[i].z]
  m.patch(patina,14,36,(u,v,_i,j)=>{
    const a = pitch*u, r = meridian[j].z
    const rib = Math.abs(2*u-1)**12
    const crown = .022*sin(PI*u) + .023*rib - .004*sin(PI*u*3)*cos(22*v)
    return [r*sin(a),meridian[j].y+crown*(1-v*v),r*cos(a),.82+.152*sin(PI*u)-.14*rib]
  })
  m.tube(goldLeaf,sequence(34,i=>seam(i,.022)),.014,10)
  for (const j of [2,9,17,24,31]) {
    const [x,y,z] = seam(j,.019)
    const slope = Math.atan2(meridian[j+1].y-meridian[j-1].y,meridian[j-1].z-meridian[j+1].z)
    m.at([x,y,z],[slope,0,0],()=>{
      m.block(brass,[0,0,0],[.099,.016,.044],.004)
      for(const k of signs) m.bead(iron,[k*.038,.007,0],.008)
    })
  }
  // From below, each of these radial ribs returns to the lantern boss.
  m.block(cream,[0,3.404,1.226],[.077,.082,1.879],.012)
  m.block(goldLeaf,[0,3.36,1.226],[.029,.019,1.873],.004)
  m.at([0,3.49,2.394],[0,0,0],()=>rosette(m,[0,0,0],.065,cream))
  for(const k of signs) m.at([k*.081,3.482,2.404],[0,0,-k*1.471],()=>{
    leaf(m,goldLeaf,[0,0,0],.193,.039,-k*.009)
  })
}

function cupola(m: Workshop) {
  // Coved cornice with a shadow gap and an overturned lip.
  m.turn(cream,[0,0,0],[
    [3.394,2.161],[3.379,2.19],[3.361,2.23],[3.382,2.271],
    [3.399,2.277],[3.414,2.308],[3.43,2.399],[3.517,2.399],[3.537,2.431],[3.564,2.438],
  ],160,1,false)
  m.disc(cream,[0,3.43,0],2.177,.045,128)
  m.hoop(patina,[0,3.546,0],2.428,.031,144,10)
  m.hoop(goldLeaf,[0,3.431,0],2.387,.016,144,8)
  m.turn(goldLeaf,[0,0,0],[
    [4.717,.322],[4.731,.353],[4.758,.339],[4.784,.265],[4.797,.204],[4.868,.141],
    [4.886,.153],[4.901,.151],[4.941,.093],[4.984,.098],[5.173,.072],[5.257,.063],
    [5.274,.082],[5.3,.075],[5.31,.048],[5.587,0],
  ],48)
  m.flutes(brass,[0,0,0],18,[
    [4.94,.099,0],[4.96,.113,.008],[5.014,.142,.019],[5.081,.151,.018],
    [5.124,.139,.013],[5.203,.081,0],
  ],.236)
  for (const [r,y] of [[.36,3.369],[1.511,3.352],[2.039,3.361]]) m.hoop(brass,[0,y,0],r,.025,120,8)
  m.turn(iron,[0,0,0],[[3.278,.065],[3.303,.097],[3.317,.151],[3.367,.299],[3.399,.381],[3.421,.372]],48)
  for (let i=0;i<4;i++) {
    m.at([0,3.266-.06*i,0],[half,0,i*half],()=>m.outline(brass,[0,0,0],[
      [-.015,-.036],[.015,-.036],[.019,0],[.015,.036],[-.015,.036],[-.019,0],
    ],.005,8))
  }
}

function step(m: Workshop) {
  m.turn(stone,[0,0,0],[
    [-.031,2.326],[.012,2.338],[.071,2.341],[.079,2.359],[.094,2.368],
    [.113,2.361],[.121,2.338],[.121,2.191],[.186,2.185],[.191,2.23],[.21,2.24],[.221,2.218],
  ], 144)
  m.turn(cream,[0,0,0],[[.22,2.13],[.25,2.13]],128)
  m.disc(green,[0,.251,0],1.382,.008,120)
  for(const r of [.213,1.351,1.393,1.918,1.98]) m.hoop(goldLeaf,[0,.252,0],r,.008,144,6)
  radial(16, (a,i) => m.at([0,.256,0],[0,a,0],()=>{
    for (const k of signs) {
      m.face(k<0 ? cream : tone(stone,.8),[0,0,0],[[0,.204],[k*.123,.511],[0,i%2 ? .892 : 1.303]])
    }
  }))
}

function brackets(m: Workshop) {
  m.block(cream,[0,3.332,0],[panel*2+.098,.166,.199],.012)
  m.block(brass,[0,3.286,0],[panel*2,.022,.216],.004)
  for (const k of signs) {
    const curve: XY[] = [[0,0], [.114,.01],[.133,.166],[.256,.302],[.44,.419],[.583,.344],
      [.571,.227],[.499,.213],[.461,.274],[.494,.311]]
    const x = k*panel
    scroll(m,patina,curve.map(([u,v])=>[x-k*u,2.751+v]),0,.043,.092,42)
    scroll(m,brass,[[x-k*.058,2.79],[x-k*.201,2.86],[x-k*.278,3.015],
      [x-k*.203,3.12],[x-k*.162,3.063],[x-k*.218,3.054]],0,.024,.039)
    m.block(goldLeaf,[x-k*.471,3.207,0],[.069,.124,.119],.008)
    for (const side of signs) m.at([x-k*.471,3.201,side*.066],[0,side<0 ? PI : 0,0],()=>{
      rosette(m,[0,0,0],.048)
    })
  }
}

export function pavilion(s: Stage, x: number, z: number, radius: number) {
  const g=group(s.fixed,x,0,z,arc)
  const scale=radius/2.35
  g.scale.setScalar(scale)
  put(g,model('Circular stone stair and compass',step),0,0,0)
  put(g,model('Verdigris cupola',cupola),0,0,0)
  cast(g,'Folded copper seams and soffit ribs',sequence(24,i=>mount(0,0,0,i*pitch)),copperwork)
  cast(g,'Pierced cast braces',sequence(8,i=>mount(0,0,0,i*2*arc).multiply(mount(0,0,reach))),brackets)
  for(let i=0;i<8;i++) {
    const a = i*PI/4
    const bay=group(g,reach*sin(a),0,reach*cos(a),a)
    pillar(bay,-panel,0,3.352,.083)
    s.block(x+2.06*scale*sin(a),z+2.06*scale*cos(a),.23,.23)
    if (i%2===0) continue
    rail(bay,0,.181,0,1.536)
    vine(bay,-.77,3.438,.08,1.571,i*951)
    // Follow the four oblique grilles, leaving the alternate bays open.
    for (let j=-3;j<=3;j++) {
      const u = j*panel/4
      s.block(x+scale*(reach*sin(a+arc)+u*cos(a+arc)),
        z+scale*(reach*cos(a+arc)-u*sin(a+arc)),.16,.16)
    }
  }
  lantern(g,0,2.59,0,s.late || s.light==='dusk')
  const ground=s.heightAt
  s.heightAt = (u,v) => Math.max(ground(u,v), .254 * scale *
    (1 - T.MathUtils.smoothstep(Math.hypot(x-u,z-v), radius*.84, radius*1.05)))
}
