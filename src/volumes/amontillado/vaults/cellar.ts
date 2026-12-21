import { brass, bronze, tone } from '../../../furniture/finishes'
import { shell } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { board, rivet, rosette, surround } from '../../../world/boroughs/relief'
import { half } from '../../../world/workshop'
import { table } from './masonry'
import { drip } from './water'
import { ash, footprint, iron, ivory, lime, oak, verde, zero, type Yard } from './yard'

const { cos, sin } = Math

/** Soldered pail: turn the lip all the way inside; the bail works in two
 * peened ears, not through the copper. */
function pail(m: Detail, at: P) {
  m.at(at,zero,()=>{
    m.turn(bronze,zero,[[.001,.128],[.007,.14],[.016,.138],[.022,.133],
      [.239,.161],[.248,.161],[.252,.17],[.26,.171],[.268,.166],[.269,.159],
      [.259,.155],[.043,.13],[.026,.122],[.022,0]],42)
    for (const h of [.063,.079,.21]) m.hoop(brass,[0,h,0],.135+.112*h,.0036,40)
    m.at([0,.216,0],[.29,0,0],()=>{
      m.tube(iron,sequence<P>(29,i=>[.18*cos(pi*i/28),.195*sin(pi*i/28),0]),.0067,8)
    })
    for (const k of signs) {
      m.at([k*.158,.223,0],[0,k*half,0],()=>{
        m.block(brass,zero,[.049,.084,.019],.004)
        for (const j of signs) rivet(m,iron,[0,j*.026,.009],.0066)
        rivet(m,bronze,[0,0,.013],.019)
      })
    }
  })
}

/** Basket press in the upper working bays. The spindle has a cut helical
 * thread, and the individual staves have gaps above the draining dish. */
export function press(yard: Yard, at: P, yaw: number) {
  yard.piece('Cellar · basket press, screw and must pail',at,yaw,m=>{
    for (const k of signs) {
      const u = k*.72
      m.block(oak,[u,.129,0],[.259,.263,1.016],.017)
      m.at([u,1.136,0],[0,0,half],()=>board(m,oak,1.91,.217,.202,16+k))
      m.at([u,.172,0],zero,()=>{
        for (const j of signs) {
          m.beam(oak,[0,0,.367*j],[0,.481,j*.051],.088,.097,.006)
          m.block(iron,[0,.011,.412*j],[.267,.034,.077],.004)
        }
      })
      for (const h of [.244,.583,1.66,1.934]) {
        m.block(iron,[u,h,0],[.239,.064,.231],.007)
        for (const j of signs) rivet(m,tone(brass,.68),[u+j*.067,h,.114],.012)
      }
    }
    for (const [i,y] of [.29,.47,1.792].entries()) {
      m.at([0,y,0],zero,()=>board(m,tone(oak,.76),1.818,i===2?.233:.17,.254,89+i))
      for (const k of signs) {
        m.block(iron,[k*.713,y,0],[.1,i===2?.252:.18,.279],.006)
        rivet(m,bronze,[k*.713,y,.137],.036,12)
      }
    }
    m.turn(oak,zero,[[.484,.49],[.5,.561],[.534,.573],[.608,.573],[.618,.565],[.619,.529],
      [.605,.515],[.562,.514],[.549,.467],[.548,0]],56)
    m.hoop(iron,[0,.582,0],.568,.011,68)
    radial(32,(a,i)=>m.at([0,.839,0],[0,a,0],()=>{
      m.at([0,0,.421],[0,0,half],()=>board(m,tone(oak,.67+.17*cos(7*i)),.571,.072,.038,i*91,7))
    }))
    for (const y of [.632,.8,1.047]) {
      m.turn(iron,[0,y,0],[[0,.436],[.003,.448],[.014,.451],[.041,.45],
        [.046,.444],[.046,.435]],76,1,false)
      radial(32,a=>m.at(zero,[0,a,0],()=>rivet(m,bronze,[0,y+.021,.449],.006)))
    }
    m.disc(tone(oak,.56),[0,1.037,0],.394,.088,56)
    m.turn(oak,zero,[[1.072,.172],[1.119,.153],[1.141,.089],[1.17,.062],[2.102,.062],
      [2.127,.082],[2.154,.081],[2.178,.037]],36)
    m.tube(tone(oak,.771),sequence<P>(669,i=>{
      const a = tau*i/29
      return [.068*sin(a),1.158+i*.001414,.068*cos(a)]
    }),.012,8)
    m.at([0,1.344,0],zero,()=>{
      m.turn(iron,zero,[[-.091,.129],[-.078,.148],[-.048,.132],[.07,.132],[.079,.144],[.091,.137]],12)
      m.at(zero,[.059,.38,-half],()=>m.turn(oak,zero,[[-.933,.037],[-.914,.047],[-.887,.031],
        [-.722,.028],[-.69,.037],[.451,.043],[.474,.052],[.496,.04]],21))
    })
    // A channel cut in the press bed leads over the pail.
    m.block(iron,[0,.535,.592],[.129,.023,.248],.005)
    for (const k of signs) m.block(bronze,[k*.061,.559,.598],[.017,.052,.239],.005)
    pail(m,[0,0,.716])
  },1.897,1.102)
  footprint(yard.s,at[0]+.745*sin(yaw),at[2]+.745*cos(yaw),yaw,.393,.493)
}

/** A draw-well for the seepage. The pulley, its turned journals, rope and
 * crank sit above a hollow curb with a real water level below the rim. */
export function sump(yard: Yard, [x,y,z]: P, yaw: number) {
  yard.piece('Cistern · well-head and windlass',[x,y,z],yaw,m=>{
    m.turn(ash,zero,[[0,.798],[.054,.808],[.111,.763],[.123,.728],[.19,.684],
      [.638,.664],[.712,.756],[.753,.731],[.772,.617],[.75,.544],[0,.53]],44,1,false)
    m.flutes(lime,zero,32,[[.119,.729,0],[.217,.719,.034],[.587,.703,.028],[.639,.694,0]])
    m.turn(verde,zero,[[.612,.677],[.652,.701],[.683,.748],[.694,.771],[.748,.769],
      [.787,.742],[.801,.624],[.787,.587],[.753,.573]],74,1,false)
    for (const k of signs) {
      m.block(iron,[.646*k,1.225,0],[.078,1.156,.083],.01)
      m.at([k*.646,1.718,0],[0,0,half],()=>{
        m.turn(iron,zero,[[-.067,.091],[-.061,.106],[-.034,.101],[.022,.096],[.047,.117],[.063,.11]],26)
        m.hoop(brass,[0,.041,0],.113,.0053,33)
      })
      for (const j of signs) {
        m.tube(iron,[[.636*k,.781,.212*j],[.633*k,.821,.212*j],[.644*k,1.316,.032*j]],
          [.037,.022,.023],8,16)
        m.disc(iron,[k*.637,.8,.213*j],.078,.032)
        for (const t of signs) m.disc(bronze,[k*.637+t*.041,.824,.213*j],.011,.017)
      }
    }
    m.at([0,1.718,0],[0,0,-half],()=>{
      m.turn(oak,zero,[[-.796,.08],[-.777,.093],[-.524,.093],[-.501,.151],[-.469,.168],
        [-.439,.147],[-.426,.1],[.437,.1],[.449,.167],[.48,.169],[.514,.142],[.525,.086],[.829,.084]],36)
      m.tube(tone(oak,.78),sequence<P>(991,i=>{
        const a = i*tau/33
        return [.111*sin(a),-.4+i*.000801,.111*cos(a)]
      }),.0126,10,0,false,.092)
    })
    m.block(iron,[.819,1.565,0],[.054,.371,.06],.007)
    m.at([.89,1.422,0],[0,0,half],()=>m.turn(oak,zero,[[-.109,.029],[-.083,.034],[.06,.023],[.101,.031]],13))
    m.tube(tone(oak,.7),sequence(74,i=>[.381+.006*sin(i/19),1.717-i*.021,.111-.013*cos(i/7)]),.013,10,0,false,.11)
    m.turn(tone(ash,.5),zero,[[.021,.524],[.034,.53],[.134,.532],[.292,.531]],44)
  },2.01,1.637)
  // The emerging line sheds water at its lowest turn.
  drip(yard.s,[x-.28*cos(yaw),y+1.599,z+.28*sin(yaw)],.541,.541,{surface:y+.33,yaw,centre:[.28,0]})
}

/** A wall piscina: shell hood, lead outlet, and a fluted bowl, with
 * water dropping from the mouth into the hollow of the stone. */
export function basin(yard: Yard, [x,y,z]: P, yaw: number) {
  yard.piece('Piscina · cockle shell and weeping lead',[x,y,z],yaw,m=>{
    m.block(verde,[0,1.238,.031],[1.234,1.508,.142],.017,.059)
    surround(m,ivory,[0,1.248,.088],1.066,1.351,.106)
    shell(m,[0,1.434,.146],.396,ivory)
    m.at([0,1.31,.126],front,()=>m.turn(iron,zero,[[-.032,.081],[0,.119],[.027,.136],
      [.053,.11],[.061,.054]],29))
    rosette(m,bronze,[0,1.31,.174],.123)
    m.tube(iron,[[0,1.31,.168],[0,1.31,.29],[0,1.291,.413],[0,1.223,.478]],.035,12,19)
    m.turn(bronze,[0,1.21,.479],[[0,.039],[.009,.043],[.021,.038],[.041,.035]],19)
    table(m,ash,[0,0,.437],.591,.412,[[-.031,.08],[.059,.072],[.092,.039],[.115,.023]])
    m.turn(verde,[0,0,.437],[[.113,.238],[.172,.217],[.208,.149],[.282,.107],
      [.424,.112],[.473,.178],[.524,.187]],34,.93)
    const centre: P = [0,.493,.445]
    m.turn(lime,centre,[[0,.19],[.072,.256],[.156,.434],[.232,.491],[.277,.526],[.301,.524],
      [.312,.514],[.313,.454],[.306,.439],[.263,.426],[.214,.38],[.154,.133],[.151,0]],56,.718)
    radial(34,a=>{
      m.tube(ivory,[[.217*sin(a),.538,.445+.156*cos(a)],[.417*sin(a),.638,.445+.296*cos(a)],
        [.511*sin(a),.741,.445+.371*cos(a)]],[.011,.023,.006],7,11)
    })
    for (const k of signs) m.at([k*.456,1.226,.122],zero,()=>{
      m.at(zero,front,()=>m.hoop(bronze,zero,.029,.007))
      rivet(m,brass,zero,.022)
    })
  })
  footprint(yard.s,x+.419*sin(yaw),z+.419*cos(yaw),yaw,1.31,.852)
  drip(yard.s,[x+.479*sin(yaw),y+1.208,z+.479*cos(yaw)],.427,.307,{surface:y+.749,yaw,centre:[0,-.034]})
}
