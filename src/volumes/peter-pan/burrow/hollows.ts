import { paint, tone } from '../../../furniture/finishes'
import { pi, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { bolt } from '../../../world/boroughs/relief'
import { half, random } from '../../../world/workshop'
import { ash, bark, board, brass, bronze, flax, glass, indigo, iron, nail, oak,
  scarlet, string, whipping, zero, type Lodge } from './atelier'
import { cut } from './bark'
import { lantern } from './light'
import { trestle } from './pantry'
import { basket } from './textiles'

const { cos, sin } = Math
const jade = paint('prism',0x49806a)

// A network of individual diamond openings. Double the binding cord at
// the selvedges and put the floats on the high line, not the low one.
function drying(m: Detail) {
  const nx=24,ny=14
  const knot=(i:number,j:number):P=>{
    const u=i/nx,v=j/ny
    return [3.14*(u-.5),1.87-.976*v-.239*sin(pi*u)-.039*sin(v*5),
      .032+.071*sin(u*11)*v+.057*sin(v*5-u*9)]
  }
  for(const j of [0,ny]) {
    m.tube(string,sequence(nx+1,i=>knot(i,j)),.008,10,89,false,.041)
    for(let i=1;i<nx;i+=2) {
      const point=knot(i,j)
      m.at(point,[0,0,half-.27*cos(i*pi/nx)],()=>{
        m.turn(j?iron:ash,zero,[[-.039,.018],[-.03,.023],[.028,.023],[.037,.017]],13)
        if(!j) m.disc(scarlet,zero,.024,.023)
      })
    }
  }
  for(let j=0;j<=ny;j++) for(let i=j%2;i<=nx;i+=2) {
    const here=knot(i,j)
    m.bead(string,here,.0065)
    if (j<ny) for (const k of signs) {
      if (i+k>=0 && i+k<=nx) m.rod(flax,here,knot(i+k,j+1),.0029,.0029,5)
    }
  }
  for(const k of signs) {
    m.turn(bark,[1.572*k,0,0],[[0,.069],[.091,.067],[.218,.049],[1.832,.042],[2.08,.044]],21)
    cut(m,[1.572*k,2.082,0],.047,901)
    for(const y of [1.871,.936]) whipping(m,[1.572*k,y,0],.045,.0063,7)
    m.beam(board,[1.572*k,.47,0],[1.572*k,.02,.236],.042,.064,.004)
  }
  m.rod(oak,[-1.57,.17,0],[1.57,.17,0],.044)
}

// One split hazel branch, with an old French twist round the joint.
function pole(m: Detail) {
  m.turn(ash,zero,[[0,.018],[.051,.02],[.46,.017],[1.21,.011],[1.914,.006],[2.239,.004]],19)
  m.turn(oak,zero,[[.017,.023],[.026,.029],[.196,.027],[.234,.021]],18)
  for(const [y,r] of [[.253,.021],[.781,.015],[1.31,.011],[1.84,.009],[2.219,.007]]) {
    whipping(m,[0,y,0],r,.0027,6)
    m.hoop(bronze,[0,y,.029],.011,.0017,15)
  }
  m.rod(string,[0,.118,.031],[0,2.225,.031],.001)
}

/** A bench with the whistle still between centres. The frill of pale
 * shavings here repeats the telltale marks inside Slightly's shaft. */
function carving(m: Detail) {
  trestle(m)
  m.block(oak,[-.191,.864,-.057],[1.184,.089,.231],.006)
  for(const k of signs) {
    const x=-.183+.40*k
    m.at([x,.919,-.052],zero,()=>{
      m.block(board,[0,.086,0],[.105,.259,.128],.009)
      m.block(iron,[0,.187,0],[.131,.068,.142],.007)
      for(const j of signs) bolt(m,brass,[.039*j,.187,.072],.009)
      m.rod(bronze,[-.127,.186,0],[.127,.186,0],.014)
      m.at([k*.1,.186,0],[0,0,-k*half],()=>{
        m.turn(ash,zero,[[-.029,.086],[-.02,.094],[-.013,.094],[-.009,.081],
          [.015,.081],[.018,.096],[.024,.096],[.032,.091]],37)
        m.disc(brass,[0,.032,0],.038,.016)
        m.rod(iron,[.052,.022,0],[.052,.079,0],.006)
        m.turn(oak,[.052,.062,0],[[0,.009],[.012,.016],[.046,.016],[.053,.009]],17)
      })
    })
  }
  m.at([-.183,1.105,-.052],[0,0,half],()=>{
    m.turn(ash,zero,[[-.303,.017],[-.274,.024],[-.26,.027],[-.25,.023],
      [.186,.026],[.248,.031],[.26,.036],[.278,.037],[.282,.022],[.31,.016]],31)
    for(const y of [-.223,.166,.174,.219]) m.hoop(bronze,[0,y,0],.026,.0023)
    for(let i=0;i<7;i++) {
      const y=-.171+i*.041
      m.bead(tone(iron,.19),[0,y,.024],[.007,.007,.0018],12,5)
    }
    m.block(iron,[.021,-.233,.016],[.006,.036,.014],.0021)
  })
  // Gouges are displayed in the rack handle up so that the different
  // widths register below the lower batten.
  for(const k of signs) m.block(oak,[.618+.178*k,1.01,-.232],[.036,.374,.046],.004)
  for (const y of [.946,1.096]) m.block(ash,[.617,y,-.197],[.424,.042,.054],.003)
  for(let j=-2;j<=2;j++) {
    const x=.62+j*.061
    m.turn(oak,[x,1.11,-.197],[[0,.012],[.022,.017],[.041,.014],[.108,.021],
      [.152,.017],[.157,.013]],16)
    m.hoop(brass,[x,1.126,-.197],.017,.0027)
    m.block(iron,[x,.976,-.197],[.017+.005*j,.224,.007],.002)
  }
  const rand=random(135)
  for(let j=0;j<42;j++) {
    m.at([rand()*1.19-.73,.841,.133+.22*rand()],[.24*rand(),tau*rand(),0],()=>{
      m.patch(ash,28,3,(u,v)=>{
        const a=tau*u*1.325,r=.018-.009*u
        return [u*.046+v*.014,r*cos(a),r*sin(a),.68+.26*sin(a),u*.099,v*.014]
      })
    })
  }
  // Folded rule of two colours, stamped in inches and shorter eighths.
  for(let i=0;i<2;i++) m.at([.584,.828+.012*i,.193],[0,i?.489:0,0],()=>{
    m.block(ash,zero,[.523,.012,.036],.002)
    for(let j=-78;j<=78;j++) {
      const n = j%8===0?.015:j%2===0?.011:.006
      m.rod(iron,[j*.003175,.006,.017],[j*.003175,.006,.017-n],.00048)
    }
    for(const k of signs) nail(m,[k*.246,.007,0],.0063,brass)
  })
}

function flasks(m: Detail) {
  trestle(m)
  // Brass and mica trial panels, not a second light in the house.
  m.at([-.48,.976,0],zero,()=>lantern(m))
  for (let i=0;i<3;i++) m.at([-.124+i*.209,.82,-.143],zero,()=>{
    m.turn(glass,zero,[[0,.052],[.012,.056],[.024,.049],[.106,.062],[.163,.056],
      [.198,.036],[.267,.036],[.272,.038],[.276,.037],[.276,.035],[.266,.034]],33,1,false)
    m.hoop(bronze,[0,.012,0],.057,.0027)
  })
  m.at([.588,.821,.03],zero,()=>{
    m.turn(jade,zero,[[0,.068],[.011,.077],[.079,.092],[.149,.087],[.179,.052],
      [.217,.029],[.264,.029],[.271,.034],[.291,.033],[.29,.023]],37)
    m.disc(ash,[0,.308,0],.026,.052)
    m.hoop(brass,[0,.279,0],.032,.0031,28)
    m.tube(iron,[[0,.21,0],[.064,.24,0],[.137,.259,.006],[.206,.337,.009]],
      [.031,.021,.016,.009],14,21)
    m.tube(iron,[[-.069,.154,0],[-.132,.192,0],[-.124,.284,0],[-.024,.241,0]],
      .009,10,19)
  })
  for(let i=0;i<5;i++) {
    const x=.04+.07*cos(2.64*i),z=.198+.045*sin(2.7*i)
    m.turn(i%2?brass:bronze,[x,.821+.011*i,z],[[0,.031],[.002,.034],[.004,.034],
      [.006,.012],[.009,.01],[.009,.007],[0,.007]],28,1,false)
  }
  for(let i=0;i<4;i++) {
    const x=.394+.034*i
    m.tube(flax,sequence(17,k=>[x+.014*sin(.68*k+i),.826+.006*cos(k),.069+k*.017]),
      .0063,9,25,false,.017)
  }
}

function kite(m: Detail) {
  // A bow of wet cane holds the skin taut. Two sheets overlap in the
  // centre where the pull-string is pierced through a button.
  const point = (u:number,v:number,side:number):P=>{
    const x=v<.36?.493*v/.36:.493*(1-v)/.64
    return [side*u*x,.72-1.5*v,.087*(1-u*u)*sin(pi*v)+.011*cos(v*2.3)]
  }
  for (const k of signs) {
    m.patch(k>0?flax:indigo,17,25,(u,v)=>[...point(u,v,k),.9+.064*sin(31*v),.49*u,1.5*v],false,k>0)
    m.tube(scarlet,sequence(26,i=>point(1,i/25,k)),.009,7)
    m.tube(brass,sequence(26,i=>point(.893,i/25,k)),.0022,6)
  }
  m.tube(ash,sequence(28,i=>point(0,i/27,1)),.011,9)
  m.tube(ash,sequence(25,i=>point(Math.abs(i-12)/12,.36,i<12?-1:1)),.009,9)
  m.tube(string,[point(0,.24,1),[.016,.061,.261],point(0,.64,1)],.003)
  m.bead(brass,point(0,.36,1),.021)
  m.tube(string,[point(0,1,1),[.16,-.821,.019],[.092,-.929,.04],[.029,-1.138,.028]],.006,8,19)
  for (const [x,y] of [[.132,-.818],[.04,-1.044]]) for (const k of signs) {
    m.patch(scarlet,12,6,(u,v)=>[x+k*(.009+.092*u),y+(v-.5)*(.017+.064*u),.041+.013*sin(tau*v),
      .86+.13*sin(tau*v),.091*u,.055*v])
  }
}

function reels(m: Detail) {
  for (const k of signs) {
    m.block(ash,[k*.503,.332,0],[.076,.649,.081],.009)
    m.block(oak,[k*.503,.047,0],[.11,.094,.464],.005)
    m.beam(iron,[k*.501,.242,0],[k*.501,.077,.197],.027,.032,.003)
  }
  m.rod(bronze,[-.612,.574,0],[.612,.574,0],.019)
  for(let i=0;i<4;i++) m.at([.221*(i-1.5),.574,0],[0,0,half],()=>{
    m.disc(ash,zero,.113,.188)
    for(const k of signs) {
      m.disc(tone(oak,.73),[0,k*.094,0],.173,.013,41)
      m.hoop(iron,[0,k*.095,0],.172,.007,43,6)
    }
    m.tube(i%2?flax:string,sequence(317,j=>{
      const a=tau*j/19,r=.125+.003*cos(2*i+a)
      return [r*sin(a),-.085+.171*j/316,r*cos(a)]
    }),.0063,8)
  })
  m.block(bronze,[.602,.664,0],[.026,.224,.034],.004)
  m.rod(oak,[.593,.749,0],[.739,.749,0],.021)
  m.hoop(iron,[.66,.749,0],.018,.002)
}

/** Carving, tackle and kite repair in the dry side of the diggings. */
export function hollows(lodge: Lodge) {
  lodge.piece('Slightly’s small lathe',[7.1,0,1.981],half,carving,1.82,.85)
  lodge.piece('New chimneys and old burners',[11.58,0,3.311],-half,flasks,1.868,.846)
  lodge.piece('A cork line on the stretch',[9.216,0,-5.31],0,drying,3.31,.541)
  for(let i=0;i<6;i++) {
    const x=7.131+i*.076
    lodge.stamp('Jointed fishing canes',pole,[x,0,-5.19],[.015,i*.334,.012*i])
  }
  lodge.s.block(7.316,-5.19,.55,.355)
  lodge.piece('A second kite on the stocks',[11.98,1.27,6.831],-half,kite,1.18,.58)
  lodge.piece('The winding rack',[11.216,0,6.938],-half,reels,1.5,.531)
  for(const [x,z] of [[7.133,.481],[11.68,4.838]]) {
    lodge.stamp('Baskets under the bench',m=>basket(m,.54,.515,.306,106),[x,0,z])
    lodge.s.block(x,z,.575,.551)
  }
}
