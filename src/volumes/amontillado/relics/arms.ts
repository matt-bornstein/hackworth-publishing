import type { Group, MeshStandardMaterial } from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import { front, mix, pi, sequence, signs, tau, Workshop, type P, type XY } from '../../../furniture/workshop'
import { mesh } from '../../../world/workshop'
import { cast, samples } from './carving'
import { foot } from './foot'
import { legend, motto, ribbon } from './motto'
import { patina } from './patina'
import { fangs, scales, serpentHead } from './serpent'
import { weathered } from './stone'

// An Italian scudo, a dished field of smalt and a water-gilt cartouche.
// The working drawings of the relief, including the lettering, are in mm.
const azure = paint('enamel',0x1b5798), marble = paint('alabaster',0xeac7a7)
const gold = paint('satin',0xeab45a), bright = paint('satin',0xffda81)
const bole = paint('satin',0x92552f)

function scudo(m: Workshop) {
  const half: XY[] = [
    [0,624],[53,610],[127,581],[213,564],[304,567],[388,588],
    [435,577],[450,551],[448,524],[465,490],[529,488],[552,465],
    [548,424],[516,382],[514,318],[530,253],[538,154],
    [525,43],[491,-68],[431,-164],[342,-246],[207,-322],
    [97,-376],[37,-441],[0,-487],
  ]
  const line = half.concat(half.slice(1,-1).reverse().map(([x,y]): XY=>[-x,y]))
  const path = samples(line,192,true)
  const scale = (s: number)=>path.slice(0,-1).reverse().map(([x,y]): XY=>[s*x,-s*y])
  m.at([0,0,0],front,()=>{
    m.mould(marble,[0,0,0],[[1,scale(1.001),.59],[9,scale(1.023),.73],
      [19,scale(1.027)],[27,scale(1.012)],[35,scale(.996),.81]])
  })
  m.patch(azure,192,17,(_u,v,i)=>{
    const [x,y] = path[i], factor = .94*(1-v)
    return [x*factor,y*factor,48+11*(1-factor**2),.71+.29*(1-factor**3),x*factor,y*factor]
  },true,true)
  const rim = [
    [.893,43,.46],[.901,52,.82],[.905,58,1],[.913,59,1],[.919,53,.79],
    [.928,49,.61],[.94,49,.73],[.951,53,.88],[.959,57,.93],[.963,59,1],
    [.971,59,.97],[.98,55,.8],[.987,47,.66],[.993,47,.83],
    [1.004,52,1],[1.013,52,1],[1.024,45,.73],[1.024,29,.51],[1.01,23,.42],
  ]
  m.patch(gold,192,rim.length-1,(_u,_v,i,j)=>{
    const [x,y] = path[i], [r,z,k] = rim[j]
    return [x*r,y*r,z,k,x*r,y*r]
  },true)
  // The punches alternate bright bosses and dark quatrefoils.
  for (let i=0;i<192;i+=2) {
    const [x,y] = path[i]
    m.at([x*.963,y*.963,57],front,()=>{
      if (i%4===0) m.turn(bright,[0,0,0],[[-6,8,.52],[1,8.37],[5,7.6],[8,5],[9,0]],12)
      else m.patch(bole,16,3,(u,_v,_i,j)=>{
        const a = u*tau, r = [7,7,4,0][j]*(1+.16*Math.cos(4*a))
        return [r*Math.sin(a),3*j-3,r*Math.cos(a),.68+.1*j]
      },true)
    })
  }
}

function palmette(m: Workshop, s: number) {
  const center = 572
  m.patch(gold,126,22,(u,v)=>{
    const a = (u-.5)*2.54, fold = .5+.5*Math.cos(9*tau*u)
    const r = 17+v*(147+15*fold)
    const z = 39+23*v+13*Math.sin(pi*v)+v*(22*fold+7*Math.cos(a))
    return [r*Math.sin(a),s*(center+r*Math.cos(a)),z,.59+.37*fold,r*a,r]
  },false,s<0)
  for (let i=1;i<9;i++) {
    const a = (i/9-.5)*2.54
    m.tube(bright,sequence<P>(23,j=>{
      const v = j/22, r = 17+v*162
      return [r*Math.sin(a),s*(center+r*Math.cos(a)),39+23*v+13*Math.sin(pi*v)+v*(22+7*Math.cos(a))]
    }),[1.3,2.8,2.24],7)
  }
  m.at([0,s*(center+37),68],front,()=>{
    m.turn(bole,[0,0,0],[[-33,35,.49],[-3,37],[8,29],[12,24],[14,0]],34,.83)
    m.turn(bright,[0,0,0],[[7,29],[10,30],[13,28],[15,23],[18,20]],34,.82)
    m.turn(azure,[0,0,0],[[15,22],[22,18],[25,9],[26,0]],26,.82)
  })
}

// A carved acanthus blade, with paired lobes, a hooked point and a sharp
// keel. The second half of the section is the underside of the carving.
function acanthus(m: Workshop, side: number, from: XY, to: XY, bend: number, width: number, z: number) {
  const dx = to[0]-from[0], dy = to[1]-from[1], length = Math.hypot(dx,dy)
  const nx = dy/length, ny = -dx/length
  m.patch(gold,20,26,(u,v)=>{
    const a = tau*u, t = pi*v
    const blade = .1+Math.sin(t)**.66
    const margin = .74+.195*Math.cos(9*t+.38)+.062*Math.cos(18*t)
    const span = bend*Math.sin(t)-width*blade*margin*Math.cos(a)
    const keel = Math.max(0,Math.sin(a))**10
    const x = mix(from[0],to[0],v)+nx*span
    const y = mix(from[1],to[1],v)+ny*span
    const d = z+26*Math.sin(t)+blade*(8.74*Math.sin(a)+9.3*keel)+14*v**8
    return [side*x,y,d,.74+.14*Math.sin(a)+.12*keel,u*width*4,v*length]
  },true,side<0)
}

function cartouche(m: Workshop) {
  for (const s of signs) {
    palmette(m,s)
    for (const [x,y,r,phase] of [[533,464,81,.12],[557,124,69,2.46],[432,-319,84,4.18],
      [218,-511,78,1.65],[109,606,57,4.2]]) {
      const scroll = sequence<P>(61,i=>{
        const t = i/60, a = phase+t*2.7*pi, size = r*(1-.94*t)
        return [s*(x+size*Math.cos(a)),y+size*Math.sin(a),41+8*Math.sin(pi*t)]
      })
      m.tube(bole,scroll,[12,18,15,11,2.1],14)
      m.tube(gold,scroll.map(([a,b,c])=>[a,b,c+11]),[7,11,8,6,1.1],12)
      m.tube(bright,scroll.map(([a,b,c])=>[a,b,c+20]),[1.6,2.8,2,1,.42],6)
    }
    acanthus(m,s,[126,574],[376,613],-64,38,33)
    acanthus(m,s,[348,568],[547,507],-58,35,34)
    acanthus(m,s,[556,409],[586,163],-42,36,32)
    acanthus(m,s,[526,218],[584,-59],-51,42,36)
    acanthus(m,s,[502,19],[457,-244],-66,49,29)
    acanthus(m,s,[511,-203],[336,-402],-36,43,29)
    acanthus(m,s,[399,-355],[177,-522],-33,56,31)
    acanthus(m,s,[312,-439],[74,-633],-57,61,32)
    acanthus(m,s,[269,-549],[22,-685],-48,45,37)
  }
}

export function armorial(parent: Group) {
  const leaf = patina('gilding'), glass = patina('enamel')
  function mount(m: Workshop, p: Paint, name: string, stock: MeshStandardMaterial) {
    const g = cast(m,p,`Montresor · ${name}`,.001)
    mesh(parent,g,stock,0,0,0).name = g.name
  }
  const setting = new Workshop()
  scudo(setting)
  cartouche(setting)
  mount(setting,marble,'marble scudo',weathered('marble',1.14,.26))
  mount(setting,azure,'field azure',glass)
  mount(setting,gold,'gilt cartouche',leaf)
  const figure = new Workshop()
  foot(figure)
  mount(figure,gold,'human foot d’or',leaf)
  const beast = new Workshop()
  scales(beast)
  serpentHead(beast)
  mount(beast,gold,'serpent rampant',leaf)
  mount(beast,azure,'garnet eye',glass)
  const bite = new Workshop()
  fangs(bite)
  mount(bite,azure,'fangs embedded in heel',glass)
  const band = new Workshop()
  ribbon(band)
  motto(band)
  mount(band,gold,'folded scroll',leaf)
  mount(band,azure,legend,glass)
}
