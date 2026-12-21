import * as T from 'three'
import { brass, bronze, gilt, marble, paint, tone } from '../../furniture/finishes'
import { leaf, rosette } from '../../furniture/ornament'
import { front, oval, pi, sequence, signs, type P, type Workshop, type XY } from '../../furniture/workshop'
import { half, material, plane, random, surface } from '../workshop'
import { castings, dressed, run, type Mount } from './relief'
import { craft, flat, iron } from './studio'
import type { Scheme } from './schemes'

const masonry = {
  firebrick: { scan:'brick',     color:0x53342b, mortar:0x210e0c, length:.218, rise:.081 },
  clinker:   { scan:'brick',     color:0xe4b693, mortar:0x847565, length:.264, rise:.104 },
  cellar:    { scan:'brick',     color:0xb99482, mortar:0x786356, length:.264, rise:.104 },
  ashlar:    { scan:'marble',    color:0xf1dbbe, mortar:0x65564b, length:.747, rise:.443 },
  limewash:  { scan:'wallpaper', color:0xa99472, mortar:0x816e54, length:.294, rise:.128 },
} as const
type Masonry = keyof typeof masonry

/** The visible surface of each brick samples the *inside* of a brick on
 * the existing scan, not its mortar. The pointing sits behind the faces.
 * Half units finish the staggered courses cleanly at a reveal or jamb. */
export function bond(
  parent: T.Object3D, kind: Masonry, [x,y,z]: P, width: number, height: number,
) {
  const stone=kind==='ashlar', burnt=kind==='firebrick'
  const { scan, color, mortar, length, rise }=masonry[kind]
  const mat=material(`masonry:${kind}`,()=>{
    const m=surface(scan,color).clone()
    m.vertexColors=true
    return m
  })
  const cols=Math.max(1,Math.round(width/length))
  const rows=Math.max(1,Math.round(height/rise))
  const a=width/cols,b=height/rows,gap=stone ? .0028 : .008
  const faces:Mount[][]=[[],[],[]], rng=random((19+width*411+height*37+x*71)|0)
  plane(parent,mortar,width,height,x,y+height*.5,z+.001)
  for(let row=0;row<rows;row++) {
    const offset=row%2 ? .5 : 0
    for(let col=0;col<cols+(row%2);col++) {
      const l=Math.max(0,col-offset), r=Math.min(cols,col+1-offset)
      const shade=(.767+.338*rng())*(burnt ? 1-.608*row/rows : 1)
      const depth=stone ? .008+.001*rng() : kind==='limewash' ? .005+.003*rng() : .009+.006*rng()
      faces[Math.floor(3*rng())].push({
        at:[x+((l+r)*.5-cols*.5)*a,y+(row+.5)*b,z+depth],
        scale:[(a*(r-l)-gap)/(a-gap),1,1], roll:stone ? 0 : .009*(rng()-.5),
        light:shade,
      })
    }
  }
  for (const [i,mounts] of faces.entries()) {
    // Slightly different knocked-off corners, brick crops and bevel radii
    // keep long courses varied without a unique buffer for every unit.
    const r=stone ? .006 : .004+.002*i
    const shape=oval(a-gap,b-gap,r,1)
    if(!stone) {
      const corner=shape[(i*3)%8]
      corner[0]*=.935
      corner[1]*=.949
    }
    castings(parent,kind,mounts,m=>{
      m.at([0,0,0],front,()=>{
        const uv=(u:number,v:number):XY=>{
          if(stone) return [[.17,.59,.751][i]+u/a*.147,[.543,.911,.19][i]-v/b*.142]
          if(kind==='limewash') return [[.68,.596,.407][i]+u/a*.112,[.92,.753,.57][i]-v/b*.029]
          return [[.187,.491,.779][i]+u/a*.153,[.953,.455,.104][i]-v/b*.041]
        }
        dressed(m,flat(0xffffff),shape,0,.018,stone ? .002 : .0029+.0004*i,uv)
      })
    },false,mat)
  }
}

function tiledSlip(m:Workshop,q:Scheme) {
  const blue=paint('lacquer',q.style==='cottage' ? 0x385e62 : q.dark ? 0x614132 : 0x425566)
  m.at([0,0,0],front,()=>{
    dressed(m,blue,oval(.108,.107,.007,2),.009,.011,.004)
    m.outline(gilt,[0,.011,0],oval(.091,.09,.013),.0018)
    m.disc(brass,[0,.014,0],.009,.007,14)
  })
  for(let j=0;j<4;j++) {
    m.at([0,0,.011],[0,0,j*half],()=>{
      leaf(m,marble,[0,.006,0],.034,.009)
    })
  }
}

/** Finish an existing hearth in its own frame; the top of the shelf, the
 * clock, candles, fire dogs and figure marks retain their original datum. */
export function chimneypiece(parent:T.Group,q:Scheme) {
  bond(parent,'firebrick',[0,.118,-.144],1.422,.877)
  const tiles:Mount[]=[]
  for(const k of signs) for(let i=0;i<7;i++) tiles.push({at:[k*.632,.2+i*.112,.159]})
  castings(parent,'Glazed fire slips',tiles,m=>tiledSlip(m,q))
  craft(parent,'Mantel carving and fitted fire surround',m=>{
    run(m,marble,[0,1.235,.321],2.393,[[-.053,-.067,.46],[-.044,.005,.72],[-.033,.018,.96],
      [-.023,.018,.96],[-.019,.01,.61],[-.011,.012,.83],[.009,.031,.94],[.024,.031,1],
      [.031,.023,1],[.038,.002,.84],[.046,-.021,.7]])
    run(m,marble,[0,.049,.363],2.384,[[-.041,-.031,.61],[-.027,.021,.86],[-.012,.026,1],
      [.017,.018,.96],[.026,.013,.66],[.039,.019,.91],[.058,.022,1],[.068,-.008,.93]])
    // The side cheeks and curved header frame the recessed firebrick.
    for (const k of signs) {
      m.block(iron,[k*.633,.547,.003],[.119,.817,.307],.009)
      m.block(bronze,[k*.633,.538,.158],[.124,.799,.012])
      m.rod(brass,[k*.564,.126,.169],[k*.564,.951,.169],.013,.013,12)
      m.block(marble,[k*1.063,.569,.184],[.071,.843,.097],.008)
      m.rod(brass,[k*1.063,.261,.233],[k*1.063,.89,.233],.005)
      rosette(m,[k*.881,1.071,.241],.087,q.metal)
      for(const direction of signs) {
        const scroll=sequence<P>(21,i=>{
          const t=i/20, r=.102*(1-.884*t), a=1.036+pi*2.25*t
          return [k*.88+direction*(.128+r*Math.cos(a)),1.061+.73*r*Math.sin(a),.251]
        })
        m.tube(marble,scroll,[.021,.014,.009],8)
        m.tube(q.metal,scroll.map(([x,y,z])=>[x,y,z+.011]),.0033,6)
      }
      for(const y of [.289,.829]) {
        run(m,tone(marble,.91),[k*.883,y,.216],.372,[[-.026,-.031,.68],[-.021,.004,.89],
          [-.014,.019,1],[.003,.026,.87],[.018,.021,.96],[.026,-.012,.78]])
      }
    }
    const crown=(u:number,v:number):P=>{
      const a=pi*u, x=-.574*Math.cos(a)
      return [x,.756+.201*Math.sin(a)+.223*v,.149+.006*Math.sin(a)]
    }
    m.patch(iron,48,1,crown)
    m.tube(bronze,sequence(49,i=>crown(i/48,0)),.033,10)
    m.tube(brass,sequence(49,i=>{
      const [x,y,z]=crown(i/48,.063)
      return [x,y,z+.029]
    }),.006,7)
    for(const k of signs) {
      m.rod(iron,[k*.561,.127,.15],[k*.561,.753,.15],.024,.031,14)
      for(let i=0;i<5;i++) m.bead(brass,[k*(.383+i*.037),.957,.164],.009)
    }
    for (let j=-11;j<=11;j++) {
      const x=j*.049
      m.tube(iron,[[x,.124,-.094],[x,.143,.107],[x,.177,.131]],.008,6)
    }
  })
}
