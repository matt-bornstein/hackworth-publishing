import { paint, tone } from '../../furniture/finishes'
import { oval, sequence, signs, type P } from '../../furniture/workshop'
import { half, PI } from '../workshop'
import { black, brass, Detail, iron, lamp, matte, nickel, plates, trim } from './detail'

const { sin,cos } = Math
const oak = paint('veneer',0x9c7042), steel = iron(0x4b4c49), rust = iron(0x77452f)

export function crate(m:Detail, at:P, width=1) {
  const w=width
  m.at(at,[0,0,0],()=>{
    m.block(tone(oak,.75),[0,.411*w,0],[.951*w,.797*w,.871*w])
    for(const k of signs) {
      for(const d of signs) m.block(oak,[k*.463*w,.409*w,d*.417*w],[.077*w,.816*w,.083*w])
      for(const h of [.079,.739]) m.block(oak,[0,h*w,.442*k*w],[w,.092*w,.062*w])
      m.beam(oak,[-.416*w,.133*w,.459*w*k],[.416*w,.703*w,.459*w*k],.076*w,.057*w)
    }
    m.print(plates.ticket,[.236*w,.284*w,.453*w],.18*w,.208*w)
  })
}

export function barrel(m: Detail, at:P) {
  m.turn(oak,at,[[0,.286],[.131,.304],[.462,.337],[.795,.302],[.914,.281]],14)
  for (const y of [.054,.223,.683,.846]) m.disc(steel,[at[0],at[1]+y,at[2]],y<.1||y>.8 ? .313 : .336,.048,14)
}

/** A flat-bed dray for the ash yard, or a high-sided delivery van for the shops. */
export function lorry(m:Detail, enclosed:boolean) {
  const color=iron(enclosed ? 0x284539 : 0x916331)
  const chassis=iron(0x303331)
  m.block(chassis,[0,.483,0],[4.497,.191,1.136])
  m.block(oak,[.98,.746,0],[2.712,.204,1.759])
  m.block(color,[-1.597,.984,0],[1.113,.732,1.13],.053)
  m.block(black,[-2.176,.976,0],[.088,.784,.891],.042)
  m.block(color,[-.789,.913,0],[.894,.739,1.358],.05)
  m.block(chassis,[-.772,2.016,0],[1.292,.127,1.497],.056)
  m.block(color,[-.329,1.476,0],[.093,.987,1.437])
  m.panel(matte(0x425355),[-.773,1.622,.682],.846,.686)
  for(const k of signs) {
    m.beam(chassis,[-1.126,1.26,.661*k],[-1.199,1.99,.67*k],.059)
    m.block(brass,[-.634,1.213,.696*k],[.154,.04,.028])
    m.rod(chassis,[-2.288,.367,.796*k],[2.208,.367,.796*k],.044)
    m.rod(nickel,[-2.241,1.035,.584*k],[-2.101,1.035,.584*k],.119)
    m.bead(lamp,[-2.234,1.035,.584*k],[.038,.095,.095])
    for(const x of [-1.578,1.422]) {
      m.at([x,.416,.754*k],[half,0,0],()=>{
        m.hoop(black,[0,0,0],.343,.076,26,7)
        m.hoop(oak,[0,0,0],.274,.027,24)
        m.disc(steel,[0,0,0],.069,.169,12)
        for(let j=0;j<12;j++) m.rod(oak,[0,0,0],[.288*sin(j*PI/6),0,.288*cos(j*PI/6)],.021,.014,5)
      })
      m.tube(chassis,sequence(14,j=>[x+.496*cos(j*PI/13),.438+.443*sin(j*PI/13),.742*k]),.056,6)
    }
    for(let j=0;j<9;j++) m.block(black,[-1.979+j*.091,.976,.574*k],[.027,.376,.018])
  }
  if (enclosed) {
    m.block(color,[.996,1.546,0],[2.53,1.573,1.682])
    m.block(tone(oak,.72),[.996,2.34,0],[2.662,.109,1.741],.047)
    m.print([8,5,8,1],[.997,1.739,.856],2.174,.476)
    for(const k of signs) {
      m.block(oak,[.997,1.673+.591*k,.856],[2.49,.076,.068])
      m.block(oak,[.997+1.157*k,1.661,.824],[.089,1.341,.081])
    }
  } else {
    for(const k of signs) {
      for(let i=0;i<3;i++) m.block(oak,[.964,.93+i*.184,k*.842],[2.661,.127,.078])
      for(let i=0;i<4;i++) m.block(steel,[-.216+i*.776,1.093,k*.865],[.049,.717,.057])
    }
    for(let j=0;j<3;j++) barrel(m,[.186+j*.792,.836,.168])
    crate(m,[1.636,.841,-.397],.823)
  }
}

/** Portal derrick, built in the lifting plane. Narrow paired trusses,
 * sheaves and a sagging return cable read in silhouette from across water. */
export function derrick(m:Detail) {
  for (const k of signs) {
    for(const d of signs) {
      m.beam(steel,[1.911*k,0,1.47*d],[1.417*k,4.216,1.181*d],.298)
      m.beam(steel,[1.811*k,.276,1.454*d],[-1.396*k,4.096,1.184*d],.179)
      m.block(steel,[1.972*k,.136,1.531*d],[.684,.296,.673])
    }
    m.block(steel,[0,4.231,k*1.211],[4.47,.396,.348])
    m.beam(rust,[-1.181,6.011,k*.786],[.204,11.974,k*.399],.211)
    m.beam(rust,[1.223,6.011,k*.786],[.204,11.974,k*.399],.208)
  }
  m.block(steel,[0,4.542,0],[4.35,.316,2.978])
  m.disc(rust,[0,4.914,0],1.532,.438,14)
  m.block(steel,[0,5.26,0],[5.011,.324,3.014])
  m.block(rust,[-1.191,6.343,0],[2.479,1.872,2.739])
  for(const k of signs) {
    m.block(black,[-1.161,6.686,1.391*k],[2.132,.784,.098])
    for(let i=0;i<4;i++) m.block(matte(i===3 ? 0xddab70 : 0x7c827b),[-1.939+.523*i,6.688,k*1.444],[.443,.692,.031])
  }
  m.block(steel,[-1.191,7.354,0],[2.693,.181,2.88])
  m.at([1.021,5.81,0],[0,0,.654],()=>{
    for(const k of signs) {
      for(const d of signs) m.beam(rust,[0,.556*k,.386*d],[13.847,.298*k,.26*d],.139)
      for(let i=0;i<18;i++) {
        const h=.546-i*.014,x=i*.769,r=.371-i*.006
        m.beam(steel,[x,h*k,r],[x+.769,-h*k,r],.066)
        m.beam(steel,[x,h*k,-r],[x+.769,-h*k,-r],.066)
      }
    }
    m.at([13.839,0,0],[half,0,0],()=>{
      m.disc(black,[0,0,0],.366,.636,12)
      m.disc(rust,[0,0,0],.303,.696,12)
    })
  })
  const x=1.021+13.847*cos(.654),h=5.81+13.847*sin(.654)
  for(const k of signs) {
    m.tube(black,[[.206,11.978,.308*k],[6.496,12.773,.31*k],[x,h+.181,.14*k]],.046,5,9)
    m.rod(black,[x+.14*k,h,0],[x,4.637,.049*k],.036)
    m.rod(black,[x,4.669,0],[x+.853*k,3.718,0],.041)
  }
  m.block(steel,[x,4.638,0],[.378,.451,.341],.048)
  crate(m,[x-.483,2.955,0],.948)
  crate(m,[x+.483,2.955,0],.948)
  m.block(oak,[x,2.903,0],[2.154,.141,1.094])
  for(const k of signs) m.rod(black,[x+.853*k,3.718,0],[x+1.043*k,2.9,0],.039)
}

export function warehouse(m:Detail,w:number,h:number) {
  const siding=iron(0x715444)
  m.block(siding,[0,h*.5,0],[w,h,6])
  for (const k of signs) {
    m.at([0,h+.555,1.596*k],[k*.382,0,0],()=>m.block(steel,[0,0,0],[w+.481,.151,3.604]))
    m.block(siding,[0,h,.664*k],[w-.101,.886,1.322])
  }
  for(let i=-3;i<=3;i++) {
    const x=w*i/7
    m.block(black,[x,1.288,3.028],[w*.116,2.601,.079])
    m.block(trim,[x,2.693,3.089],[w*.124,.116,.116])
    m.block(steel,[x,h-.836,3.109],[w*.119,1.168,.123])
    for(let j=-1;j<=1;j++) m.block(matte(j===0 ? 0x8e998f : 0x48606a),[x+w*j*.039,h-.833,3.191],[w*.032,.982,.062])
    m.block(steel,[x+w*.067,h*.498,3.119],[.133,h,.144])
  }
  m.mould(steel,[w*.267,h+.872,0],[[0,oval(2.667,1.48,.179)],[1.942,oval(1.817,1.046,.273)]])
}
