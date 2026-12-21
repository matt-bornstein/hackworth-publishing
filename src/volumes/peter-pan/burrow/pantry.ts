import { paint, tone, type Paint } from '../../../furniture/finishes'
import { pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { bolt, rivet } from '../../../world/boroughs/relief'
import { half, random } from '../../../world/workshop'
import { ash, board, brass, bronze, china, clamp, flax, glass, indigo, iron, moss, nail, oak,
  scarlet, whipping, zero, type Lodge } from './atelier'
import { cut } from './bark'
import { basket } from './textiles'

const { cos, sin } = Math
const blue = paint('prism',0x245475), honey = paint('prism',0xe29637)

/** A trestle 1.82 × .774 m, working height .82 m. The doubled tenon on
 * the transverse stretcher projects through each slotted end skid. */
export function trestle(m: Detail) {
  for(let i=-2;i<=2;i++) {
    m.block(tone(board,.82+.11*cos(i*2)),[0,.787,.155*i],[1.82,.066,.153],.007)
    for (const k of signs) nail(m,[k*.706,.818,i*.155],.011)
  }
  for (const k of signs) {
    m.block(ash,[k*.703,.708,0],[.132,.096,.731],.008)
    m.block(oak,[k*.703,.049,0],[.142,.097,.742],.012)
    m.block(ash,[k*.703,.371,0],[.127,.622,.162],.009)
    for (const j of signs) {
      m.beam(oak,[k*.703,.311,j*.032],[k*.703,.704,j*.281],.078,.091,.007)
      m.beam(tone(ash,.67),[k*.693,.083,j*.25],[k*.693,.214,j*.043],.092,.065,.006)
    }
    m.block(iron,[k*.79,.205,0],[.029,.157,.082],.006)
    m.rod(iron,[k*.821,.22,.063],[k*.821,.227,-.063],.014)
    m.at([k*.761,.596,0],[0,k*half,0],()=>bolt(m,bronze,zero,.022))
  }
  m.block(board,[0,.223,0],[1.684,.102,.093],.005)
}

/** A small hooped cask. The staves have open joints, curved bellies
 * and an inset head of parallel, individually cut pieces. */
export function tun(m: Detail) {
  const n=19
  radial(n,(a,i)=>{
    const rim = [[0,.241],[.04,.244],[.155,.266],[.323,.282],
      [.401,.28],[.531,.27],[.659,.244],[.682,.242]]
    m.patch(tone(i%4?ash:oak,.64+.25*cos(i*6)),8,rim.length-1,(_u,_v,j,k)=>{
      const [h,r] = rim[k], taper=[.926,.987,.999,1,1,1,.999,.987,.926][j]
      const d=r*taper, phi=a+tau/n*[.008,.026,.053,.254,.5,.724,.947,.974,.992][j]
      return [d*sin(phi),h,d*cos(phi),j%8?.98:.56,h,r*phi]
    })
  })
  const p=tone(iron,.57)
  m.turn(tone(oak,.55),zero,[[0,.226],[.206,.253],[.379,.261],[.627,.228],[.679,.218]],41)
  for(const [y,r] of [[.058,.253],[.228,.28],[.481,.281],[.629,.257]]) {
    m.turn(p,[0,y,0],[[-.021,r-.005],[-.018,r],[.018,r],[.019,r-.006]],42,1,false)
    radial(12,a=>m.bead(iron,[r*sin(a),y,r*cos(a)],.0052))
  }
  for(let i=-4;i<=4;i++) m.block(board,[i*.048,.676,0],[.047,.014,Math.sqrt(.219**2-(i*.048)**2)*2],.002)
  m.hoop(oak,[0,.678,0],.224,.011,37,8)
  m.disc(tone(ash,.73),[.127,.686,-.081],.039,.024)
  cut(m,[.127,.70,-.081],.038,33)
}

function crock(m: Detail, hue: Paint, trim: Paint) {
  m.turn(hue,zero,[[0,.072],[.006,.076],[.013,.075],[.016,.069],[.042,.089],
    [.08,.101],[.138,.106],[.182,.094],[.224,.062],[.267,.051],[.278,.056],[.284,.056],
    [.285,.048],[.256,.044],[.20,.067],[.15,.091],[.095,.092],[.039,.077],[.023,.044]],43)
  for (const [y,r] of [[.034,.084],[.16,.101],[.17,.099],[.229,.061],[.282,.053]]) {
    m.hoop(trim,[0,y,0],r,.0026,44)
  }
  m.tube(hue,[[.055,.256,0],[.118,.265,0],[.14,.249,0],[.144,.204,0],
    [.129,.156,0],[.101,.123,0]],[.014,.011,.014,.017],14,28)
  radial(17,a=>m.at(zero,[0,a,0],()=>{
    m.rod(trim,[-.018,.091,.101],[0,.133,.106],.0022)
    m.rod(trim,[0,.133,.106],[.018,.091,.101],.0022)
    m.bead(trim,[0,.101,.106],.0037)
  }))
}

function jar(m: Detail) {
  m.turn(honey,zero,[[0,.068],[.011,.077],[.023,.078],[.126,.079],[.142,.073],
    [.153,.054],[.169,.052],[.176,.057]],31)
  m.hoop(bronze,[0,.032,0],.078,.003)
  m.mould(flax,zero,[[.178,sequence(39,i=>{
    const a=tau*i/39, r=.058+.005*cos(13*a)
    return [r*sin(a),r*cos(a)]
  })],[.182,sequence(39,i=>[.057*sin(tau*i/39),.057*cos(tau*i/39)])]])
  m.patch(flax,70,6,(u,v)=>{
    const a=tau*u,r=.055+.014*v**2+.004*sin(13*a)
    return [r*sin(a),.179-.061*v+.009*v*cos(a*6),r*cos(a),.84+.17*sin(a*13),.35*u,v*.067]
  },true,true)
  whipping(m,[0,.164,0],.059,.0027,3)
  m.tube(scarlet,[[0,.165,.059],[.023,.184,.066],[.036,.165,.071],[.004,.163,.062],
    [-.039,.142,.079],[-.03,.129,.079],[.003,.161,.066],[.02,.083,.091]],.0021,6,37)
}

function saucers(m: Detail) {
  for(let i=0;i<4;i++) m.at([i*.001,i*.025,0],[0,.052*i,0],()=>{
    m.turn(china,zero,[[0,.069],[.007,.07],[.008,.087],[.027,.124],[.033,.135],
      [.037,.138],[.039,.133],[.037,.127],[.018,.089],[.016,.059]],41)
    m.hoop(blue,[0,.038,0],.133,.0014,46)
    if (i===3) radial(21,a=>m.at(zero,[0,a,0],()=>m.bead(blue,[0,.028,.108],[.004,.002,.006])))
  })
}

function fruit(m: Detail, kind: number) {
  const skin=paint('prism',[0xca4531,0xeeb54d,0xa7b449][kind])
  const stem=kind===2?.054:.041
  m.patch(skin,24,12,(u,v)=>{
    const a=tau*u,s=v===1?0:sin(pi*v),r=.036*(1+.14*v)*s**.62*(1+.043*sin(a*5))
    return [r*sin(a),stem*(2*v-1)-.008*v**12,r*cos(a),
      .73+.19*v+.13*sin(a*2.6+v*4),.219*u,.099*v]
  },true)
  m.tube(oak,[[0,stem-.018,0],[0,stem,.003],[.005,stem+.009,.012]],.0021,6,8)
  m.patch(moss,4,9,(u,v)=>{
    const dx=u*2-1
    return [.003+.039*v,stem+.012*sin(pi*v)+.005*dx*dx,.012+.014*dx*sin(pi*v),1,.029*u,.046*v]
  })
}

function dresser(m: Detail) {
  for(let i=0;i<19;i++) {
    const x=(i-9)*.239
    m.at([x,1.13,-.246],[0,0,half],()=>m.block(tone(board,.62+.23*cos(i*8)),zero,[2.183,.234,.038],.004))
  }
  for(let i=-2;i<=2;i++) {
    const x=i*1.115
    m.at([x,1.134,0],[0,0,half],()=>m.block(ash,zero,[2.274,.073,.566],.006))
    for (const y of [.22,.77,1.264,1.82]) {
      m.beam(oak,[x,y-.114,.222],[x,y-.044,.292],.054,.046,.004)
      rivet(m,brass,[x,y-.123,.285],.012)
    }
  }
  for(const y of [.22,.77,1.264,1.82,2.254]) {
    m.block(ash,[0,y-.029,0],[4.627,.058,.568],.007)
    m.block(oak,[0,y-.017,.285],[4.617,.028,.014],.004)
    m.rod(iron,[-2.27,y+.036,.261],[2.27,y+.036,.261],.006)
    for(let i=-2;i<=2;i++) m.rod(iron,[i*1.115,y,.261],[i*1.115,y+.062,.261],.007)
  }
}

function shelves(lodge: Lodge) {
  lodge.piece('A dresser under the roots',[-9.251,0,-5.289],0,dresser,4.63,.632)
  const rng=random(916)
  for(let bay=0;bay<4;bay++) {
    const x=-9.251+(bay-1.5)*1.115
    for(let i=0;i<3;i++) {
      const dx=x+(i-1)*.306
      const k=(i+bay)%3
      lodge.stamp(`A chipped pitcher · ${k}`,m=>crock(m,[china,blue,honey][k],[blue,china,blue][k]),
        [dx,1.264,-5.289],.71*rng()-.38,.81+.29*rng())
      lodge.stamp('Stacks of blue willow saucers',saucers,[dx,.77,-5.291],rng()*.42,.83+.21*rng())
    }
    for(let i=-2;i<=2;i++) {
      lodge.stamp('A kerchief of preserves',jar,[x+i*.182,1.82,-5.243-.09*rng()],rng()-.5,.84+.23*rng())
    }
    for(const k of signs) {
      const center=x+k*.245
      lodge.stamp('Baskets of windfalls',m=>{
        basket(m,.454,.379,.219,3)
        m.block(flax,[0,.108,0],[.349,.186,.304],.045,.118)
      },[center,.22,-5.271])
      for(let i=0;i<16;i++) {
        const mod=(i+bay)%3
        lodge.stamp(`Little apple · ${mod}`,m=>fruit(m,mod),
          [center+(i%4-1.5)*.079,.433+.037*rng(),-5.29+(Math.floor(i/4)-1.5)*.076],
          [rng()-.5,rng()*tau,rng()-.5],.83+.27*rng())
      }
    }
  }
  for(const k of signs) {
    // A smoke-blackened pan with an open rolled lip beneath each rack.
    lodge.piece('Waiting for scouring',[k*.923-9.09,0,-4.41],.22*k,m=>{
      m.turn(bronze,zero,[[0,.138],[.011,.171],[.023,.169],[.058,.216],[.089,.218],
        [.096,.212],[.094,.201],[.069,.197],[.017,.143]],43)
      m.hoop(brass,[0,.091,0],.213,.003)
      m.tube(iron,[[.196,.077,.038],[.243,.09,.013],[.322,.105,.003],[.37,.107,.003]],.011,8,17)
      m.hoop(iron,[.381,.11,.003],.022,.005)
    },.756,.536)
  }
}

function pump(m: Detail) {
  // Pierced granite sink and pump handle, with an open-ended spout.
  trestle(m)
  m.turn(bronze,[0,.82,.019],[[0,.191],[.011,.223],[.022,.226],[.044,.241],
    [.171,.278],[.182,.286],[.196,.284],[.199,.275],[.183,.269],[.052,.231],[.022,.196]],53)
  m.disc(tone(glass,.79),[0,.912,.019],.236,.002,41)
  for (const k of signs) {
    m.hoop(brass,[k*.27,.955,0],.048,.008)
    m.tube(iron,[[k*.262,.943,0],[k*.303,.961,0],[k*.296,1,.009]],.012,8,11)
  }
  m.at([-.443,.82,-.073],zero,()=>{
    m.turn(iron,zero,[[0,.128],[.017,.132],[.041,.098],[.049,.096],[.117,.066],[.334,.066],
      [.352,.079],[.381,.077],[.398,.069],[.601,.074],[.616,.081],[.638,.081],[.651,.066]],28)
    m.hoop(brass,[0,.335,0],.068,.007)
    for(const y of [.101,.377,.617]) m.hoop(bronze,[0,y,0],.077,.005)
    radial(6,a=>nail(m,[.106*sin(a),.021,.106*cos(a)],.009,brass))
    m.tube(iron,[[0,.509,0],[.134,.496,.019],[.296,.493,.043],[.33,.417,.062]],.029,19,24)
    m.hoop(brass,[.33,.417,.062],.028,.0037)
    m.tube(iron,[[0,.628,0],[-.116,.684,-.026],[-.207,.516,-.061],
      [-.252,.196,-.037]],.014,11,29)
    m.turn(ash,[-.252,.196,-.037],[[-.024,.023],[-.017,.029],[.033,.026],[.087,.017]],17)
    m.rod(iron,[0,.678,0],[0,.537,0],.014)
    bolt(m,brass,[0,.673,.021],.014)
  })
  m.block(china,[.581,.852,0],[.131,.064,.089],.017,.04)
  for(let j=0;j<4;j++) {
    m.block(j%2?indigo:flax,[.532,.843+.046*j,-.163],[.38,.047,.193],.02,.044)
  }
}

function dough(m: Detail) {
  trestle(m)
  m.block(ash,[.098,.846,.075],[.768,.052,.452],.012,.046)
  const bread = paint('batiste',0xcc7937)
  m.at([.087,.866,.069],[0,.086,0],()=>{
    m.turn(bread,zero,[[0,.194],[.018,.257],[.047,.271],[.091,.244],[.124,.197],[.139,.097]],
      44,.507)
    for(let i=-2;i<=2;i++) {
      m.tube(tone(flax,.71),[[-.08+.074*i,.067,-.104],[.071*i,.135,-.037],
        [.052+.07*i,.129,.04],[.082+.069*i,.079,.093]],[.002,.007,.009,.001],8,19)
    }
  })
  m.at([.518,.856,.217],[0,.31,0],()=>{
    m.block(oak,zero,[.191,.039,.045],.009)
    m.block(iron,[-.182,0,0],[.215,.009,.048],.003)
    for (const k of signs) nail(m,[k*.053,.02,0],.005,brass)
  })
  m.at([-.557,.82,-.01],zero,()=>{
    m.turn(china,zero,[[0,.113],[.021,.134],[.042,.14],[.156,.198],[.195,.207],
      [.206,.212],[.214,.212],[.215,.201],[.194,.193],[.047,.122],[.023,.084]],49)
    m.hoop(blue,[0,.207,0],.212,.0024)
    m.bead(flax,[0,.141,0],[.173,.043,.172],19,11)
    m.tube(oak,[[0,.095,0],[.073,.232,.013],[.171,.37,.083]],.011,12,13)
    m.bead(ash,[.172,.372,.082],.016)
  })
  const rand=random(112)
  for(let i=0;i<74;i++) {
    m.bead(flax,[.054+.49*(rand()-.5),.829,-.16-.163*rand()],[.0025,.0021,.0031],6,3)
  }
}

export function pantry(lodge: Lodge) {
  shelves(lodge)
  lodge.piece('Wendy’s proving board',[-9.226,0,-2.131],-.06,dough,1.87,.813)
  lodge.piece('The pump and copper sink',[-11.583,0,-2.18],half,pump,1.863,.815)
  const bead = lodge.draw(lodge.s.live,'A leak from the pump',m=>m.bead(glass,zero,1,13,8),
    [-11.594,1.237,-2.067])
  lodge.s.script?.details.push(t=>{
    const age = t%3.731, drop = Math.max(0,age-3.474)
    const size = .0007+.007*clamp(age/3.474)
    bead.position.y=1.237-4.905*drop*drop
    bead.scale.set(size,1.36*size,size)
  })
  const casks: P[]=[[-6.79,0,-4.99],[-6.86,0,-4.28],[-6.789,0,-3.603],
    [-11.642,0,1.223],[-11.541,0,2.048],[-10.986,0,1.569]]
  casks.forEach(([x,y,z],i)=>{
    lodge.stamp('Hooped barrels',tun,[x,y,z],1.4*i)
    lodge.s.block(x,z,.562,.562)
  })
  lodge.stamp('Hooped barrels',tun,[-11.41,.697,1.61],.77,.93)
}
