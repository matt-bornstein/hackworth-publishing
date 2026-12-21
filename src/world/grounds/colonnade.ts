import * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { leaf } from '../../furniture/ornament'
import { model, oval, radial, sequence, tau, type P, type Workshop } from '../../furniture/workshop'
import { brass, buff, ivory, paint as stucco } from '../estates/finishes'
import { both, Mason, rect } from '../estates/mason'
import { cornice, flower } from '../estates/ornament'
import { group, half, PI, put, type Finish } from '../workshop'
import { cast, goldLeaf, grille, iron, mount } from './forge'

const { sin, cos } = Math
const stone = paint('alabaster', 0xe2ccaa)
const rebate = tone(stone, .68)

/** The visible underside of the veranda. Return the same carved profile
 * on both sides of the entablature, including the edge facing the sea. */
export function porchCeiling(g: T.Group) {
  const m = new Mason(false).closeUp()
  const celadon = stucco('cut',0xb7c1af)
  for(const k of both) {
    m.block(ivory,k*5.801,4.068,-.044,.181,.371,8.433,.012)
    for(const side of both) cornice(m.at(k*5.801,0,-.044,side*half),ivory,8.413,4.262,.302,1)
  }
  cornice(m.at(0,0,-4.53,PI),ivory,12.66,4.406,.294,3)
  const ceiling=m.at(0,4.26,.24,0,0,half)
  for(let j=-2;j<=2;j++) {
    const x=j*2.051
    ceiling.block(ivory,x,0,.058,.182,9.071,.128,.012)
    ceiling.block(brass,x,0,.127,.074,9.071,.024,.007)
    ceiling.block(buff,x,0,.14,.05,9.071,.017,.005)
  }
  for(let j=-2;j<=2;j++) {
    ceiling.block(ivory,0,j*2.18,.037,11.69,.133,.089,.012)
  }
  for(let j=-2;j<2;j++) for(let i=-3;i<3;i++) {
    const end = i===-3 || i===2
    const x = end ? Math.sign(i)*4.951 : (i+.5)*2.051
    ceiling.at(x,(j+.5)*2.18).stamp('Plaster ceiling coffers',[end ? .776 : 1,1,1],master=>{
      master.panel(celadon,rect(1.792,1.92),-.019,.011,.009)
      master.rim(ivory,rect(1.699,1.841),[
        [0,.009,.69],[.013,.037],[.028,.037],[.033,.024,.61],[.045,.028],
        [.066,.061],[.076,.066],[.087,.066],[.099,.054],[.104,-.036,.71],
      ])
      master.rim(brass,rect(1.524,1.672),[[0,.008],[.001,.018],[.012,.017],[.016,.01]])
      flower(master,ivory,0,0,.01,.167,12)
    })
  }
  m.assemble(g)
}

export function pillar(parent: T.Object3D, x: number, z: number, h: number, r: number, finish: Finish = 0xfff9ec) {
  const tint = typeof finish === 'number' ? finish : 0xffffff
  const column = model(`Fluted portico · ${h} × ${r} · ${tint}`, m => {
    const p = paint('alabaster', tint)
    const foot = .7*r, top = h - .68*r
    m.block(p, [0, foot/2, 0], [2.92*r,foot,2.92*r], r*.058)
    m.turn(p,[0,foot,0],[
      [0,1.38],[.043,1.439],[.19,1.439],[.238,1.38],[.26,1.235],[.294,1.229],
      [.314,1.275],[.374,1.345],[.463,1.359],[.544,1.332],[.6,1.274],[.619,1.203],
      [.629,1.144],[.714,1.144],[.751,1.08],[.859,1.046],[.932,1.063],[1.02,1.173],
      [1.085,1.194],[1.15,1.164],[1.19,1.056],[1.255,1.056],[1.285,1.00],
    ].map(([y,b]) => [r*y,r*b]), 64)
    const from = foot + 1.28*r, to = top - 1.66*r, fillet = r*.36
    const large = r > .15
    const count = large ? 24 : 16
    // The first and last rings of each flute follow a semicircle, so the
    // channels fade into the stone instead of ending in a straight cut.
    const rings = [0, .1, .2, .34, .53, .76, 1].map(t => t*fillet)
    const length = to - from
    const rows = [...rings, ...sequence(7,i => fillet+(length-2*fillet)*(i+1)/8), ...rings.map(t => length-t).reverse()]
    m.patch(p, count*10, rows.length-1, (u,_v,i,j) => {
      const a = tau*u
      const flute = Math.max(0, Math.sin(PI*(i%10)/10)-.152) / .848
      const inset = Math.sqrt(flute)
      const end = Math.min(rows[j], length-rows[j]) / fillet
      const fall = T.MathUtils.smoothstep(end, .45-.38*inset, 1-.32*inset)
      const t = rows[j]/length
      const radius = r * (1-.122*t+.028*sin(PI*t) - .064*inset*fall)
      return [radius * sin(a), from + rows[j], radius*cos(a), 1-.164*inset*fall, u*r*tau, rows[j]]
    }, true)
    m.turn(p,[0,top,0],[
      [-1.668,.88],[-1.623,.929],[-1.59,1.023],[-1.549,1.052],[-1.502,1.05],[-1.44,.969],
      [-1.39,.932],[-1.06,.945],[-1.034,.994],[-.916,1.017],[-.832,1.08],
      [-.741,1.192],[-.549,1.261],[-.453,1.246],[-.422,1.17],[-.347,1.17],
      [-.28,1.324],[-.134,1.424],[-.091,1.424],[0,1.379],
    ].map(([y,b]) => [r*y,r*b]), 64)
    radial(count, a => m.at([0,top,0],[0,a,0],() => {
      leaf(m,p,[0,-1.413*r,.928*r],.39*r,r*.108)
      m.bead(p,[0,-.639*r,1.186*r],[.134*r,.192*r,.164*r],12,7)
      if (large) m.at([0,0,0],[0,PI/count,0],() => {
        leaf(m,p,[0,-.762*r,1.217*r],.322*r,r*.044)
        m.bead(p,[0,-1.184*r,.934*r],r*.041)
      })
    }))
    m.block(p,[0,top+r*.129,0],[r*2.96,r*.27,r*2.96],r*.032)
    m.block(p,[0,h-r*.216,0],[r*3.12,r*.432,r*3.12],r*.055)
  })
  if (typeof finish !== 'number') {
    for (const child of column.children) if (child instanceof T.Mesh) child.material = finish
  }
  return put(parent,column,x,0,z)
}

function baluster(m: Workshop) {
  m.block(stone,[0,.209,0],[.222,.049,.222],.006)
  m.turn(stone,[0,0,0],[
    [.231,.108],[.243,.108],[.247,.104],[.248,.086],[.26,.089],[.265,.095],[.272,.098],
    [.278,.096],[.285,.089],[.29,.082],[.293,.066],[.301,.064],[.307,.055],[.32,.05],
    [.334,.051],[.341,.056],[.345,.068],[.352,.071],[.359,.069],[.364,.063],
  ], 40)
  m.flutes(stone,[0,0,0], 16, [
    [.362,.063,0],[.378,.069,.004],[.405,.088,.009],[.441,.103,.012],
    [.473,.11,.014],[.508,.111,.013],[.535,.106,.009],[.559,.094,.003],[.565,.09,0],
  ], .174)
  m.turn(stone,[0,0,0],[
    [.563,.091],[.568,.093],[.571,.101],[.583,.101],[.586,.09],[.605,.083],
    [.631,.063],[.66,.05],[.69,.043],[.726,.041],[.751,.045],[.759,.049],[.762,.058],
    [.771,.059],[.774,.052],[.78,.052],[.788,.067],[.793,.081],[.805,.087],
    [.815,.098],[.826,.106],[.831,.11],[.839,.109],
  ], 40)
  m.block(stone,[0,.854,0],[.221,.041,.221],.004)
}

// Width and projection vary separately. The small undercuts leave a
// shadow line along both sides of each slab, also visible from the garden.
function coping(m: Workshop, span: number, p: Paint) {
  const course = (rows: P[]) => m.mould(p,[0,0,0],rows.map(([y,d,shade]) =>
    [y,oval(span-.003, d, .009, 3),shade]))
  course([[.003,.309,.69],[.119,.309,.91],[.135,.29,.83],[.139,.256,.62],
    [.155,.256,.73],[.159,.306,.83],[.174,.322,.96],[.19,.321,1],[.198,.304,1]])
  course([[.871,.239,.67],[.879,.244,.69],[.891,.267,.819],[.898,.266,1],
    [.904,.245,.64],[.919,.253,.763],[.936,.295,.91],[.948,.321,.81],[.956,.332,.99],
    [.966,.339,1],[.984,.338,1],[.994,.33,1],[1.013,.292,1],[1.016,.268,1]])
}

export function rail(parent: T.Object3D, x: number, y: number, z: number, length: number, yaw = 0, solid = false) {
  const g = group(parent,x,y,z,yaw)
  const places = (n: number) => sequence(n, i => mount(((i+.5)/n-.5)*length))
  if (solid) {
    const n = Math.ceil(length / .35)
    cast(g,'Sculpted garden balusters', places(n), baluster)
    const slabs = Math.ceil(n / 4)
    cast(g,'Limestone coping', places(slabs), m => coping(m,length/slabs,stone))
    if (slabs > 1) cast(g,'Coping joints',sequence(slabs-1,i=>mount(((i+1)/slabs-.5)*length)),m=>{
      m.block(rebate,[0,.097,0],[.007,.181,.246])
      m.block(rebate,[0,.941,0],[.007,.124,.228])
    })
  } else {
    const count = Math.ceil(length / .39), interval = length / count
    cast(g,'Pavilion ironwork',places(count),m=>{
      m.at([0,.506,0],[0,0,0],()=>grille(m,interval,.799,iron))
      m.turn(iron,[-interval/2,0,0],[[.085,.028],[.155,.031],[.183,.014],[.843,.014],[.865,.032],[.936,.028]],16)
      for(const h of [.164,.86]) m.disc(goldLeaf,[-interval/2,h,0],.03,.016)
    })
    cast(g,'Rolled rails',[mount(0)],m=>{
      m.block(iron,[interval*count/2,.497,0],[.037,.884,.044],.004)
      for (const h of [.1,.939]) m.block(iron,[0,h,0],[length,.064,.069],.008)
    })
  }
  return g
}
