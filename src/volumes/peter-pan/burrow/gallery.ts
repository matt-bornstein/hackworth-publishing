import { paint, tone, type Paint } from '../../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, tau, type P, type XY } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { bolt, rivet } from '../../../world/boroughs/relief'
import { half, lit, spark, turned } from '../../../world/workshop'
import type { Visit } from '../story'
import { ash, board, brass, bronze, flax, glass, indigo, iron, joint, nail, oak,
  scarlet, string, whipping, zero, type Lodge } from './atelier'
import { cut } from './bark'
import { tun } from './pantry'
import { bent, stocking } from './textiles'

const { cos, sin } = Math

function laundry(m: Detail) {
  // The heads of the staves are notched on opposite sides to seat the
  // board. A damp flannel falls over the other side of the tub.
  radial(31,(a,i)=>m.at(zero,[0,a,0],()=>{
    m.at([0,.356,.442],[.121,0,0],()=>m.at(zero,[0,0,half],()=>{
      m.block(tone(board,.69+.14*sin(i*4)),zero,[.708,.088,.029],.005)
    }))
    rivet(m,iron,[0,.494,.477],.0084)
  }))
  for (const y of [.054,.16,.549,.666]) {
    const r=.411+y*.121
    m.turn(iron,[0,y,0],[[-.018,r-.004],[-.014,r+.004],[.014,r+.006],[.018,r+.002]],57,1,false)
  }
  m.disc(oak,[0,.034,0],.403,.052,48)
  m.disc(tone(glass,.75),[0,.487,0],.436,.006,47)
  m.at([-.099,.673,-.397],[-.387,0,-.01],()=>{
    for(const k of signs) {
      m.block(ash,[.205*k,0,0],[.061,.902,.049],.008)
      m.block(oak,[0,.321*k,0],[.449,.076,.058],.004)
    }
    m.block(board,zero,[.357,.611,.021],.005)
    for(let i=-11;i<=11;i++) {
      const a=.023*i
      m.rod(iron,[-.178,a,.013],[.178,a,.013],.0102,.0102,12)
    }
    m.tube(ash,[[-.183,.413,0],[-.12,.431,0],[0,.431,0],[.136,.434,0],[.18,.421,0]],.018,11,19)
  })
  m.patch(indigo,36,30,(u,v)=>{
    const x=.198+.31*(u-.5), a=(u-.5)*27+v*.71
    const r=.469+.081*(v-.42)+.016*sin(a)
    return [x,.735-.48*Math.abs(v-.44)**1.23+.016*cos(23*u),Math.sqrt(r*r-x*x),
      .81+.14*cos(29*u),.32*u,.61*v]
  })
}

function winterBoot(m: Detail) {
  const leather=paint('veneer',0x96512f)
  const sole: XY[]=oval(.12,.252,.054,5)
  m.mould(tone(iron,.61),zero,[[.012,sole],[.032,sole],[.039,oval(.113,.243,.052,5)]])
  m.block(oak,[0,.007,-.083],[.106,.017,.079],.004,.019)
  m.outline(string,[0,.035,0],sole,.0027)
  const ring = (w:number,d:number,z:number):XY[]=>oval(w,d,.057,5).map(([x,t])=>[x,z+t])
  m.mould(leather,zero,[
    [.035,ring(.116,.242,0)],[.056,ring(.112,.237,0)],[.073,ring(.103,.205,-.006)],
    [.09,ring(.101,.141,-.031)],[.142,ring(.098,.121,-.047)],[.159,ring(.102,.119,-.049)],
    [.227,ring(.116,.131,-.046)],[.239,ring(.132,.14,-.048)],
    [.251,ring(.127,.139,-.048)],[.246,ring(.111,.121,-.048)],
    [.226,ring(.105,.116,-.046)],[.163,ring(.085,.098,-.051),.16],
  ],false)
  m.bead(tone(oak,.21),[0,.136,-.041],[.052,.041,.061])
  for(const k of signs) {
    for(let i=0;i<6;i++) {
      const x=.021*k,y=.103+.018*i
      rivet(m,brass,[x,y,.016],.006)
      if (i<5) m.tube(string,[[x,y,.017],[0,y+.008,.027],[-x,y+.018,.017]],.0019,5,6)
    }
    bent(m,flax,[0,.193,.024],[[0,0],[k*.026,.017],[k*.043,.003],[k*.029,-.003],[0,0],[k*.028,-.034]],.0022)
  }
}

function linenRail(m: Detail) {
  for(const k of signs) {
    m.turn(oak,[k*1.29,0,-.14],[[0,.052],[.119,.061],[.167,.044],
      [1.759,.044],[1.827,.061],[1.922,.049]],20)
    cut(m,[k*1.29,1.922,-.14],.053,14)
    whipping(m,[k*1.29,1.825,-.14],.061,.0044)
    m.block(ash,[k*1.29,.046,-.03],[.156,.093,.555],.009)
  }
  m.block(board,[0,.257,0],[2.71,.069,.475],.009)
  m.block(ash,[0,.214,.207],[2.617,.035,.054],.005)
  m.rod(ash,[-1.384,1.774,-.14],[1.384,1.774,-.14],.037)
  for(let i=-3;i<=3;i++) {
    const x=i*.36
    m.tube(iron,[[x,1.796,-.196],[x,1.829,-.139],[x,1.79,-.088],
      [x,1.636,-.062],[x,1.603,.004],[x,1.699,.079]],.009,9,21)
    m.bead(brass,[x,1.699,.079],.014)
  }
}

function flannel(m: Detail,p:Paint) {
  // The folded shoulder and the wider hanging end share one cutting.
  m.patch(p,38,19,(u,v)=>{
    const a=5*tau*u+1.31*v,w=.044+.25*Math.sqrt(v)
    return [w*(u-.5),-.709*v+.021*sin(a)*v,.026*sin(a)+.06*v,
      .82+.1*sin(a),.315*u,.717*v]
  })
  for(const v of [.89,.958]) {
    m.tube(flax,sequence(47,i=>{
      const u=i/46,a=5*tau*u+1.31*v
      return [(.044+.25*Math.sqrt(v))*(u-.5),-.709*v+.021*sin(a)*v,.026*sin(a)+.06*v]
    }),.0026,6)
  }
  m.at([0,.012,0],front,()=>m.hoop(flax,zero,.025,.003,24,8))
}

function chest(m: Detail) {
  const strap=paint('veneer',0x994628)
  for(let i=-1;i<=1;i++) {
    m.block(tone(board,.84+.12*i),[0,.227+.129*i,0],[.828,.127,.559],.006,.017)
  }
  for(const k of signs) {
    m.block(ash,[0,.08,k*.265],[.872,.112,.049],.008)
    m.block(iron,[0,.443,k*.275],[.841,.044,.041],.007)
    m.at([k*.424,.25,0],[0,k*half,0],()=>{
      bent(m,iron,[0,0,.026],[[-.069,.029],[-.063,-.029],[0,-.044],[.061,-.029],[.068,.029]],.009)
      for(const j of signs) bolt(m,brass,[.069*j,.031,.028],.014)
    })
  }
  for(let i=0;i<11;i++) {
    const a=(i-5)*.256
    m.at([0,.383+.296*cos(a),.284*sin(a)],[a,0,0],()=>{
      m.block(tone(board,.86+.19*sin(i*3)),zero,[.832,.031,.074],.003)
    })
  }
  for(const k of signs) {
    const x=.274*k
    m.patch(strap,4,41,(u,v)=>{
      const a=(v-.5)*2.99
      return [x+.047*(u-.5),.384+.319*cos(a),.304*sin(a),.91+.09*sin(pi*u),v*.99,.047*u]
    },false,true)
    for(const j of signs) {
      m.block(strap,[x,.251,j*.286],[.047,.427,.026],.004)
      for(let i=0;i<5;i++) rivet(m,bronze,[x,.08+i*.079,j*.303],.008)
    }
    m.at([k*.409,.39,0],[0,0,-k*half],()=>m.disc(oak,zero,.261,.019,38))
  }
  m.block(brass,[0,.41,.296],[.111,.126,.014],.006,.02)
  m.block(iron,[0,.434,.31],[.05,.133,.011],.004)
  for(const k of signs) for(const j of signs) bolt(m,bronze,[k*.038,.413+.044*j,.309],.006)
  m.at([0,.361,.333],front,()=>m.hoop(brass,zero,.029,.006))
}

/** The outlying galleries use weighted, ribbed seed cases rather than
 * duplicates of Peter's personal lamp. The point sources live right
 * inside the frosted glass; their range stops short of the great bed. */
function pod(m: Detail) {
  const verdigris=paint('metal',0x61947e)
  m.turn(glass,zero,[[-.166,.032],[-.149,.08],[-.119,.106],[-.086,.12],
    [0,.135],[.071,.128],[.114,.091],[.156,.061],[.181,.04]],38)
  radial(11,a=>m.at(zero,[0,a,0],()=>{
    m.tube(verdigris,[[0,-.166,.038],[0,-.114,.111],[.004,-.019,.138],
      [0,.046,.133],[0,.111,.097],[0,.175,.044]],.0042,7,19)
    m.bead(brass,[.003,-.123,.104],.007)
  }))
  for(const j of signs) {
    m.hoop(brass,[0,.16*j,0],.056,.006)
    m.turn(bronze,[0,.176*j,0],[[-.019,.017],[-.006,.04],[.002,.037],[.012,.021]],19)
  }
  m.tube(string,[[0,.162,0],[.01,.44,0],[-.012,1.013,0],[.021,1.52,0]],.009,10,84,false,.046)
  m.tube(bronze,[[0,-.174,0],[.01,-.201,0],[0,-.226,0]],.004,8,8)
  m.bead(verdigris,[0,-.239,0],[.013,.023,.013],17,9)
}

function lights(lodge: Lodge) {
  const {s}=lodge
  const sites: P[]=[[-9.28,2.48,-3.477],[-9.78,2.519,3.839],[8.93,2.624,-2.141],
    [9.6,2.382,3.33],[-5.39,2.413,8.918],[4.709,2.353,8.884]]
  sites.forEach((p,i)=>{
    lodge.stamp('A lamp of frosted seed-glass',pod,p,2*i)
    const hue = [0xffb863,0xfad4a4,0x8ce5db,0xffbd7a,0x9ac4e9,0xffc888][i]
    const globe = joint(s.fixed,'Seed light',p)
    turned(globe,lit(hue,2.86),[[.003,-.117],[.06,-.08],[.086,.005],[.059,.108],[.004,.143]],0,0,0,27)
    spark(globe,0,0,0,hue,.751,.186)
    const bulb=s.lightAt(...p,hue,i===2?7.46:8.2,i===2?4.924:5.81)
    bulb.name=i===2?'A green light on the shoal':'A light in the root gallery'
  })
}

/** Ancillary, not extra bedrooms: the way back runs along the racks and
 * through the two openings either side of the tea circle. */
export function gallery(lodge: Lodge, v: Visit) {
  lights(lodge)
  lodge.piece('A rubbing board in the tub',[-11.07,0,4.14],half,laundry,1.056,1.16)
  lodge.piece('Two spare flannels for the morning',[-11.21,.691,5.13],.48,m=>{
    for (let i=0;i<4;i++) m.block(i===2?indigo:flax,[0,.04*i+.02,0],[.353,.043,.287],.017,.036)
    m.at([0,.209,0],[-half,.15,.53],()=>stocking(m,scarlet,.84,false))
    nail(m,[.146,.169,.09],.011)
  })
  lodge.stamp('Hooped barrels',tun,[-11.21,0,5.13],.48)
  lodge.s.block(-11.21,5.13,.579,.579)

  const gone=v.chapter>=12 || v.chapter===11 && v.start>=114
  for(const side of signs) {
    const x=side*3.21
    lodge.piece(side<0?'The flannel press':'Boots along the gallery',[x,0,10.332],pi,linenRail,2.794,.73)
    for(let i=-3;i<=3;i++) {
      if(!gone || i===-2 || i===1) {
        const variant=side<0 ? (i+4)%3 : (6-i)%3
        lodge.stamp(`A flannel on a peg · ${variant}`,m=>flannel(m,[indigo,flax,scarlet][variant]),
          [x+i*.36,1.663,10.227],pi+.063*cos(2*i),[.96,.76+.19*sin(3*i+side),1])
      }
      const size=.697+.231*cos(i*4.6+side)
      for(const k of signs) if(!gone || i%3===0) {
        lodge.stamp('A button boot',winterBoot,[x+i*.36+k*.071,.292,10.256],pi+k*.12,size)
      }
    }
  }
  // The same positions can hold luggage or the discovery, never both.
  const reserved=(v.chapter+v.start)%3
  for(const [i,x] of [-9.64,.35,10.12].entries()) {
    if(i===reserved) lodge.s.hideaway(x,9.94,pi)
    else {
      lodge.stamp('Trunk with a bent lid',chest,[x,0,9.94],pi)
      lodge.s.block(x,9.94,.924,.71)
    }
  }
}
