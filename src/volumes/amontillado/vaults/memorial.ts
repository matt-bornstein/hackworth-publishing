import { brass, bronze, paint, tone } from '../../../furniture/finishes'
import { garland, leaf, shell } from '../../../furniture/ornament'
import { front, oval, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { rivet, rosette, surround } from '../../../world/boroughs/relief'
import { scroll } from '../../../world/grounds/forge'
import { half, PI } from '../../../world/workshop'
import { legend } from './inscriptions'
import { table } from './masonry'
import { ash, cotto, ivory, lime, oak, place, verde, zero, type Yard } from './yard'

const { cos, sin } = Math

function paws(m: Detail) {
  for (const k of signs) for (const j of signs) {
    m.at([k*.882,.164,j*.335],[0,(j>0?0:PI)+k*j*.42,0],()=>{
      m.turn(verde,zero,[[0,.118],[.033,.123],[.056,.127],[.097,.095],[.143,.094],
        [.171,.113],[.18,.127]],24,.856)
      for (let i=-1;i<=1;i++) {
        m.at([.067*i,.047,.078-.019*i*i],[0,.28*i,0],()=>{
          m.bead(ivory,zero,[.041,.045,.055],10,6)
          m.tube(verde,[[0,.009,.028],[0,0,.059],[0,-.026,.067]], [.022,.016,.006],8,8)
          leaf(m,ivory,[0,.019,.028],.079,.021,-i*.016)
        })
      }
    })
  }
}

/** The S-curves are strigils cut down into the sides of the chest.
 * Turn them round the ends, leaving a flat centre for the bronze tablet. */
function fluting(m: Detail, length: number, count: number) {
  m.patch(lime,9*count,16,(u,v)=>{
    const t = .5-.5*cos(tau*u*count)
    const curve = sin(v*PI)**.46
    const x = length*(u-.5)+.054*sin(tau*v)
    const y = .34+.532*v
    return [x,y,.052-.044*t*curve,.96-.39*t*curve,x,y]
  })
}

export function tomb(yard: Yard, at: P, yaw: number, date: string) {
  yard.piece(`Strigillated tomb · ${date}`,at,yaw,m=>{
    table(m,ash,zero,2.258,.946,[[-.022,.037],[.041,.064],[.081,.062],[.091,.014],
      [.109,-.012],[.133,.013],[.156,.012],[.166,-.006]])
    paws(m)
    table(m,lime,zero,2.026,.874,[[.295,.048],[.324,.051],[.372,.009],[.381,-.023],
      [.461,-.02],[.704,-.016],[.841,-.019],[.858,.032],[.876,.036],[.895,.013]])
    for (const k of signs) {
      m.at([0,0,.422*k],[0,k<0?PI:0,0],()=>{
        for (const j of signs) {
          m.at([j*.697,0,0],zero,()=>fluting(m,.502,8))
          for (const a of [-1,1]) {
            m.tube(ivory,sequence<P>(14,i=>{
              const v = i/13
              return [.697*j+a*.252+.054*sin(tau*v),.34+.532*v,.034]
            }),.024,9)
          }
        }
        m.block(verde,[0,.608,.038],[.883,.501,.094],.021,.039)
        surround(m,ivory,[0,.608,.073],.747,.379,.068)
        legend(m,'PAX',[0,.681,.085],.453,.117)
        legend(m,date,[0,.546,.085],.591,.073)
        for (const j of signs) {
          rosette(m,bronze,[j*.289,.685,.084],.048,9)
          rivet(m,brass,[j*.346,.455,.084],.012)
        }
      })
      m.at([k*.995,0,0],[0,k*half,0],()=>{
        fluting(m,.732,11)
        shell(m,[0,.474,.063],.263,verde)
        garland(m,[0,.397,.059],.561,ivory)
      })
    }
    // A pitched lid with a cavetto below the eave and scrolled acroteria.
    table(m,ivory,zero,2.064,.91,[[.883,.012],[.894,.032],[.908,.053],[.928,.06],
      [.949,.055],[.956,.02],[.978,.046],[.989,.066],[1.01,.068],[1.022,.044]])
    m.mould(lime,zero,[[1.017,oval(2.14,.981,.029)],[1.061,oval(2.061,.918,.028)],
      [1.185,oval(1.839,.086,.024)],[1.204,oval(1.823,.041,.018)]])
    for (const k of signs) for (const j of signs) {
      m.at([k,1.093,.419*j],[0,j<0?PI:0,0],()=>{
        m.at(zero,front,()=>m.turn(verde,zero,[[-.114,.093],[.048,.091],[.067,.104],[.084,.096]],24))
        rosette(m,ivory,[0,0,.081],.088)
      })
    }
  },2.405,1.121)
}

/** Porphyry cinerary vessel with chased double handles, on a water-stained
 * fluted pedestal. Raised ridges alternate with open handholds. */
function urn(m: Detail) {
  table(m,ash,zero,.575,.575,[[-.027,.054],[.083,.047],[.113,.027],[.132,-.009],[.148,-.011]])
  m.turn(ivory,zero,[[.134,.26],[.157,.268],[.179,.25],[.197,.22],[.223,.194]],36)
  m.flutes(verde,zero,18,[[.218,.199,0],[.25,.198,.017],[.701,.18,.022],[.751,.194,0]],.32)
  table(m,ivory,[0,.761,0],.434,.434,[[-.042,-.008],[.019,.019],[.029,.041],[.071,.047],[.085,.038]])
  for (const y of [.241,.712,.78]) m.hoop(bronze,[0,y,0],.189,.01,39)
  const clay = tone(cotto,.69)
  m.turn(clay,[0,.841,0],[[0,.148],[.023,.162],[.045,.159],[.051,.141],[.072,.092],
    [.106,.081],[.124,.096],[.137,.125],[.181,.171],[.269,.219],[.337,.229],
    [.406,.193],[.463,.133],[.508,.113],[.525,.133],[.538,.154],[.561,.162],[.574,.158]],48)
  m.flutes(verde,[0,.841,0],22,[[.246,.219,0],[.281,.236,.009],[.344,.239,.015],
    [.39,.221,.013],[.419,.187,0]],.171)
  for (const y of [1.1,1.127,1.242,1.261]) m.hoop(brass,[0,y,0],y>1.2?.2:.227,.006,55)
  radial(16,a=>m.at([0,.996,0],[0,a,0],()=>{
    m.at([0,0,.15],[.577,0,0],()=>leaf(m,bronze,zero,.132,.029,.007))
  }))
  for (const k of signs) {
    scroll(m,bronze,[[k*.184,1.218],[k*.263,1.266],[k*.271,1.364],
      [k*.228,1.421],[k*.174,1.374],[k*.193,1.337],[k*.218,1.356]],0,.023,.033)
    rosette(m,brass,[.209*k,1.247,.026],.032)
  }
  m.turn(verde,[0,1.416,0],[[0,.154],[.012,.151],[.018,.143],[.049,.122],[.077,.062],
    [.089,.031],[.107,.022],[.128,.031],[.142,.033],[.164,0]],40)
}

export function urns(yard: Yard, x: number, z: number, yaw: number, spacing: number) {
  for (const k of signs) {
    const u = x+k*spacing*cos(yaw), v = z-k*spacing*sin(yaw)
    yard.stamp('Cinerary porphyry on verde antico',place([u,yard.s.heightAt(u,v),v],yaw),urn,k>0?.85:1)
    yard.s.block(u,v,.693,.693)
  }
}

/** A floor ledger, worn nearly level with the paving. The lifting rings
 * fold flat on the two lead sockets, not above the path of the reader. */
export function ledger(yard: Yard, x: number, z: number, yaw: number, date: string) {
  yard.piece(`Ledger stone · ${date}`,[x,yard.s.heightAt(x,z),z],yaw,m=>{
    table(m,ash,zero,1.013,2.067,[[-.026,.042],[.004,.037],[.009,.029],[.012,0]])
    m.block(tone(verde,.63),[0,.009,0],[.836,.011,1.869],.003,.024)
    for (const size of [.953,.887]) m.outline(ivory,[0,.011,0],oval(size,size+1.029,.023),.006,7)
    m.at([0,.0145,0],[-half,0,0],()=>{
      legend(m,'MONTRESOR',[0,-.329,0],.736,.083)
      legend(m,date,[0,-.467,0],.541,.057)
      for (const k of signs) for (const j of signs) rosette(m,bronze,[k*.321,j*.828,0],.042,8)
      m.block(ivory,[0,.236,0],[.05,.723,.01],.002)
      m.block(ivory,[0,.413,.001],[.426,.046,.01],.002)
      for (const k of signs) {
        m.at([k*.062,.026,0],[0,0,-k*.65],()=>leaf(m,bronze,zero,.144,.023,k*.036))
        const u = k*.732
        m.at([0,u,0],front,()=>{
          m.disc(bronze,zero,.067,.008,24)
          m.hoop(brass,[0,.009,.046*k],.048,.006,35,9)
          m.block(brass,[0,.011,0],[.033,.009,.032],.004)
        })
      }
    })
  })
}

export function kneeler(yard: Yard, [x,y,z]: P, yaw: number) {
  yard.piece('Kneeler · the beads left on the rail',[x,y,z],yaw,m=>{
    for (const k of signs) {
      const u = .438*k
      m.block(oak,[u,.069,0],[.113,.143,.679],.016)
      m.turn(oak,[u,0,-.239],[[.119,.064],[.213,.057],[.226,.064],[.237,.055],
        [.314,.036],[.569,.029],[.663,.059],[.702,.063],[.713,.054],[.759,.057]],18)
      m.tube(oak,[[u,.14,.113],[u,.173,-.026],[u,.273,-.144],[u,.471,-.233]],
        [.041,.029,.033,.041],9,22)
    }
    m.block(oak,[0,.161,.141],[1.035,.079,.347],.012)
    const damask = paint('damask',0x783832)
    m.mould(damask,[0,.2,.149],[[0,oval(.887,.247,.029)],[.024,oval(.93,.273,.04)],
      [.037,oval(.924,.271,.044)],[.051,oval(.861,.239,.062)]])
    m.outline(tone(damask,.59),[0,.227,.149],oval(.929,.273,.041),.004)
    for (let i=-7;i<=7;i++) rivet(m,bronze,[i*.06,.182,.314],.006,8)
    m.block(oak,[0,.749,-.242],[1.132,.063,.231],.011)
    m.block(oak,[0,.224,-.241],[.864,.121,.04],.007)
    const cord = sequence<P>(39,i=>{
      const a = tau*i/39
      return [.103+.123*cos(a),.787,-.24+.057*sin(a)]
    })
    m.tube(bronze,cord,.0019,5,0,true)
    cord.forEach((p,i)=>m.bead(i%7?tone(verde,.32):brass,p,.0067,10,5))
    m.block(brass,[-.041,.784,-.239],[.061,.005,.009],.001)
    m.block(brass,[-.034,.783,-.239],[.009,.006,.039],.001)
  },1.141,.718)
}
