import { paint } from '../../furniture/finishes'
import { oval, signs } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, sign, surface } from '../workshop'
import { boater, camera, gladstone, parcel, parasol, rug, teacup } from './belongings'
import { cashRegister, coffeeUrn, deskBell, lampShade, paperbacks } from './counters'
import { black, brass, Detail, glass, iron, lamp, nickel, plates, trim } from './detail'
import { bolt, panel, rivet, rosette, scroll, surround } from './relief'

const green=iron(0x274238), oak=paint('veneer',0x79431f), cherry=paint('veneer',0x4e2114)
const burgundy=paint('batiste',0x6f1f2a), steel=iron(0x4e514f)

function scale(s: Stage,m: Detail) {
  const x=-2.308,z=.137
  m.at([x,.003,z],[0,.123,0],()=>{
    m.block(green,[0,.059,.071],[.532,.114,.801],.028,.126)
    m.block(brass,[0,.124,.205],[.431,.029,.447],.008,.046)
    m.block(black,[0,.149,.205],[.394,.037,.417],.011,.044)
    for (let i=-8;i<=8;i++) m.block(green,[i*.021,.167,.21],[.009,.009,.368])
    m.turn(green,[0,0,-.178],[[.101,.178],[.229,.144],[.279,.112],[.766,.106],[.806,.134],[.881,.142],
      [.913,.119],[1.297,.091],[1.391,.202]],24,.81)
    for (const y of [.219,.821,1.321]) m.disc(brass,[0,y,-.177],.147,.027)
    m.at([0,1.595,-.15],[half,0,0],()=>{
      m.turn(green,[0,0,0],[[-.121,.283],[-.096,.337],[.051,.34],[.091,.318]],36)
      m.hoop(brass,[0,.093,0],.31,.022,40,7)
      m.disc(trim,[0,.098,0],.289,.011,40)
      m.hoop(black,[0,.104,0],.211,.003,40)
      for (let j=-30;j<=30;j++) m.at([0,.105,0],[0,.085*j,0],()=>{
        m.block(black,[0,0,-.247],[j%5 ? .004 : .011,.005,j%5 ? .026 : .055])
      })
      m.beam(black,[.144,.109,-.166],[-.044,.109,.053],.011)
      m.disc(brass,[0,.117,0],.038,.022)
    })
    m.at([0,1.595,-.036],[0,0,0],()=>m.panel(glass,[0,0,0],.421,.421))
    m.block(brass,[0,1.183,-.068],[.108,.191,.059],.013)
    m.block(black,[0,1.197,-.032],[.014,.083,.013])
    m.print(plates.monogram,[0,.762,-.043],.143,.143)
  })
  const face=group(s.fixed,x,.003,z,.123)
  sign(face,'ONE CENT',.253,.071,0,1.477,-.041,'#dfc99a','#2c241c')
  contact(s.fixed,x,.008,z,.967,1.33)
  s.block(x,z,.57,.89)
}

function newsstand(s:Stage,winter:boolean) {
  const x=7.063,z=.437
  const g=group(s.fixed,x,0,z,-1.103)
  const m=new Detail()
  const finish=winter ? iron(0x73332a) : green
  m.block(finish,[0,.446,0],[2.706,.893,1.144],.048,.148)
  m.block(cherry,[0,.91,0],[2.812,.093,1.227],.019,.156)
  m.block(brass,[0,.933,0],[2.831,.014,1.248],.004,.168)
  for(const k of signs) m.at([k*1.357,.446,0],[0,k*half,0],()=>{
    panel(m,oak,brass,[0,0,0],.889,.728,.071)
    rosette(m,brass,[0,0,.057],.14)
  })
  m.block(oak,[0,1.583,-.548],[2.351,1.412,.072])
  for(const x of [-1.192,1.192]) for(const z of [-.497,.49]) {
    m.turn(finish,[x,0,z],[[.924,.092],[1.06,.078],[1.111,.052],[2.286,.051],[2.348,.094]],14)
    for(const y of [1.094,2.205]) m.disc(brass,[x,y,z],.065,.046,12)
    m.flutes(finish,[x,1.114,z],13,[[0,.063,0],[.07,.064,.008],[.982,.064,.008],[1.07,.063,0]])
  }
  m.mould(finish,[0,2.293,0],[[0,oval(3.018,1.634,.16)],[.207,oval(2.837,1.489,.166)],
    [.311,oval(2.316,1.125,.197)],[.422,oval(2.176,.681,.161)]])
  m.outline(brass,[0,2.322,0],oval(3.021,1.635,.162),.021,7)
  for (let i=-6;i<=6;i++) m.bead(lamp,[i*.207,2.276,.71],.031)
  m.block(finish,[0,2.413,.791],[2.699,.369,.12])
  surround(m,brass,[0,2.413,.856],2.547,.29,.051)
  sign(g,winter ? 'COFFEE   •   POST CARDS' : 'NEWS   •   BOOKS   •   MAGAZINES',2.572,.297,0,2.411,.856)
  const covers=[plates.tattle,plates.follies,plates.hour,plates.advert,plates.paper,plates.rose,plates.yale]
  for (let i=0;i<7;i++) {
    for(let j=0;j<2;j++) m.at([i*.313-.939,1.452+.441*j,-.411],[-.195,0,0],()=>{
      m.block(trim,[0,0,0],[.284,.407,.052])
      m.print(covers[(i+j+Number(winter))%7],[0,0,.031],.281,.403)
    })
    m.at([i*.338-1.014,.469,.653],[-.262,0,0],()=>{
      m.block(trim,[0,0,0],[.309,.559,.111])
      m.print(covers[6-i],[0,0,.061],.305,.539)
    })
  }
  for(const y of [1.23,1.67]) m.block(brass,[0,y,-.36],[2.301,.027,.247])
  for(const y of [.219,.498]) m.rod(brass,[-1.312,y,.786],[1.312,y,.786],.012)
  for(const k of signs) m.rod(brass,[1.312*k,.151,.786],[1.312*k,.816,.593],.018)
  m.at([.673,.959,.201],[0,-.141,0],()=>cashRegister(m))
  m.at([.231,.959,.368],[0,0,0],()=>deskBell(m))
  if(winter) {
    m.at([-.731,.96,-.007],[0,.181,0],()=>coffeeUrn(m))
    for (let i=0;i<4;i++) teacup(m,[-.934+i*.24,.959,.383])
    for (let i=0;i<9;i++) m.turn(trim,[-.322,.96+.017*i,-.012],[[0,.037],[.134,.063],[.125,.059]],14,1,false)
  } else {
    for(const [u,v,n] of [[-.88,.187,5],[-.58,.131,3],[-.326,.297,6]]) m.at([u,.959,v],[0,u*.087,0],()=>paperbacks(m,n))
    m.at([-.604,.959,-.174],[0,.4,0],()=>lampShade(m))
  }
  m.mount(g,'platform newsagent')
  s.block(x,z,2.674,2.91)
  contact(g,0,.007,0,3.56,2.036)
}

function ticketOffice(s:Stage) {
  const g=group(s.fixed,3.161,0,7.683,PI),m=new Detail()
  m.block(cherry,[0,1.67,-.622],[4.12,3.338,.199])
  m.block(oak,[0,.546,.131],[4.114,1.094,1.687],.03)
  m.block(cherry,[0,1.103,.22],[4.363,.109,1.916],.022)
  for (const k of signs) {
    m.block(cherry,[k*2.045,2.176,.127],[.131,2.199,1.471])
    m.block(brass,[k*1.021,2.866,.881],[1.648,.328,.078])
    m.print(k<0 ? plates.penn : plates.west,[k*1.021,2.865,.925],1.553,.28)
    surround(m,cherry,[k*1.021,2.865,.921],1.544,.268,.049)
  }
  for (const x of [-1.982,0,1.982]) {
    m.turn(oak,[x,0,.841],[[1.148,.138],[1.264,.133],[1.306,.099],[2.739,.09],[2.849,.137],[3.18,.131]],14)
    m.flutes(brass,[x,1.29,.84],16,[[0,.104,0],[.071,.106,.008],[1.294,.099,.009],[1.452,.103,0]])
  }
  for (const k of signs) {
    const center=k*.987
    for(let i=-5;i<=5;i++) {
      const u=i*.148
      const base=Math.abs(i)>1 ? 1.161 : 1.46
      m.rod(brass,[center+u,base,.829],[center+u,2.7,.829],.013)
      for(let j=0;j<3;j++) {
        const v=1.362+j*.329
        m.block(oak,[center+u,v,-.486],[.137,.313,.193],.005)
        m.block(trim,[center+u,v+.051,-.384],[.1,.038,.017])
        m.bead(brass,[center+u,v-.031,-.356],.018)
      }
    }
    for(const y of [1.472,2.39,2.661]) m.block(brass,[center,y,.819],[1.754,.035,.048])
    for(let i=-5;i<5;i++) {
      const u=center+.148*(i+.5)
      scroll(m,brass,[u,2.51,.839],.069,half,i%2 ? 1 : -1)
      for(const d of signs) {
        m.beam(brass,[u,2.612,.84],[u+.074*d,2.662,.84],.011)
        m.beam(brass,[u,2.612,.84],[u+.074*d,2.548,.84],.011)
        rivet(m,brass,[u+.074*d,2.391,.844],.021)
      }
    }
    m.at([center,1.893,.857],[half,0,0],()=>{
      m.hoop(brass,[0,0,0],.189,.021,28,6)
      for (let j=-3;j<=3;j++) m.rod(nickel,[-.17,0,.03*j],[.17,0,.03*j],.005)
    })
    m.at([center-.512,1.16,.474],[0,.227,0],()=>lampShade(m))
    m.at([center+.36,1.16,.29],[0,0,0],()=>paperbacks(m,3))
    m.at([center+.398,1.163,1.031],[0,0,0],()=>deskBell(m))
    m.at([center,1.164,.973],[-half,0,.42],()=>m.print(plates.ticket,[0,0,0],.121,.168))
    m.block(cherry,[center,.601,.994],[1.761,.804,.081],.021)
    m.block(oak,[center,.601,1.04],[1.525,.608,.036],.013)
    m.dial(plates.monogram,[center,.614,1.061],.22)
    surround(m,cherry,[center,.601,1.042],1.521,.608,.076)
    surround(m,brass,[center,.601,1.074],1.579,.666,.021,true)
    m.at([center,.614,1.066],[half,0,0],()=>m.hoop(brass,[0,0,0],.227,.016,32))
    for(const d of signs) {
      rosette(m,oak,[center+.487*d,.602,1.067],.144)
      for(const j of signs) bolt(m,brass,[center+.693*d,.602+j*.219,1.062],.013,true)
    }
  }
  m.block(cherry,[0,3.213,.043],[4.422,.352,1.917],.033)
  m.block(brass,[0,3.397,.043],[4.521,.071,1.954],.014)
  surround(m,brass,[0,3.222,1.009],2.627,.307,.054)
  sign(g,'TICKET OFFICE',2.641,.313,0,3.222,1.006)
  m.mount(g,'ticket wickets')
  s.block(3.161,7.494,4.364,2.136)
  const line=new Detail()
  for(const k of signs) {
    const x=3.161+k*1.041
    for(const z of [3.79,5.72]) {
      line.turn(brass,[x,0,z],[[.002,.162],[.026,.167],[.069,.107],[.087,.063],
        [.184,.041],[.872,.033],[.912,.054],[.96,.042]],18)
      line.bead(brass,[x,1.015,z],.068,12,7)
    }
    line.tube(burgundy,[[x,.934,3.79],[x,.606,4.745],[x,.934,5.72]],.029,12,44,false,.071)
    s.block(x,4.756,.283,2.187)
  }
  line.mount(s.fixed,'queue ropes')
}

function stairHall(s: Stage) {
  // The passenger stair is behind a closed concertina gate. Leave both
  // sides clear so a traveller can walk to either end of the platform.
  for(const k of signs) {
    const g=group(s.fixed,0,0,0,k>0 ? 0 : PI), m=new Detail()
    const z=2.47*k
    box(g,surface('stone'),2.821,1.1,21.48,26.121,4.557,-1.71*k)
    s.block(21.512*k,2.47,7.128,3.227)
    m.at([18.122,0,z],[0,-half,0],()=>{
      for(const d of signs) {
        const x=1.477*d
        m.turn(green,[x,0,0],[[0,.108],[.179,.109],[.277,.076],[1.222,.074],[1.264,.092]],12)
        m.bead(brass,[x,1.312,0],.084)
        m.block(green,[0,.652+.518*d,0],[2.943,.071,.076],.012)
        for (let j=-4;j<=4;j++) {
          const u=.321*j
          m.beam(green,[u-.16*d,.132,.026*d],[u+.16*d,1.169,.026*d],.041,.024,.005)
          rivet(m,brass,[u,.651,.047],.032)
        }
        s.block(k*26.1,2.47+d*1.455,.416,.414)
      }
    })
    for(let j=0;j<36;j++) {
      const x=18.471+j*.178,h=.141*(j+1)
      m.block(steel,[x,h-.107,z],[.213,.217,3.01])
      m.block(trim,[x,h,z],[.22,.033,3.019])
      if(!(j%2)) for(const d of signs) m.block(green,[x,h+.51,z+d*1.427],[.036,1.01,.037])
    }
    for(const d of signs) {
      const u=z+d*1.455
      m.beam(green,[18.34,.021,u],[24.954,4.999,u],.263)
      m.beam(brass,[18.426,1.08,u],[24.961,6.071,u],.077)
      m.block(green,[26.1,2.203,u],[.386,4.424,.386])
    }
    for(let j=0;j<31;j++) {
      const u=(j-15)*.681-1.718*k
      m.block(green,[24.761,5.773,u],[.071,1.496,.071])
    }
    m.block(green,[24.753,6.531,-1.718*k],[.101,.078,21.3])
    m.at([24.678,4.563,z],[0,-half,0],()=>{
      m.block(green,[0,0,0],[4.274,.818,.142])
      m.print(k>0 ? plates.subway : plates.west,[0,0,.081],4.096,.725)
    })
    // Flanking columns, deep carriage tunnel and voussoirs beyond the signs.
    const arch=group(g,31.797,-1,-4.112*k,-half)
    const wall=surface('gray')
    box(arch,wall,21,12,.691,0,5.973,-.371)
    m.mount(g,'station footbridge')
    m.block(black,[0,1.994,0],[6.188,4.403,.117])
    m.at([0,4.131,.021],[half,0,0],()=>m.disc(black,[0,0,0],3.103,.067,40))
    for(const d of signs) m.block(trim,[3.28*d,2.02,.144],[.41,4.226,.33])
    for(let j=-12;j<=12;j++) m.at([0,4.181,.14],[0,0,j*PI/25],()=>{
      m.block(trim,[0,3.242,0],[.384,.433,.344])
    })
    m.mount(arch,'arched rail portals')
  }
}

export function concourse(s: Stage,winter:boolean) {
  const m=new Detail()
  scale(s,m)
  newsstand(s,winter)
  ticketOffice(s)
  stairHall(s)
  // A travelling photographer has claimed one end of the bench.
  const seat=winter ? -5.119 : .622
  m.at([seat+.806,.479,.045],[0,-.204,0],()=>{
    if (winter) parcel(m,.498,.273,.383,true)
    else gladstone(m)
  })
  m.at([2.418,.291,.092],[0,.31,0],()=>{
    if(winter) rug(m,0x732835)
    else camera(m)
  })
  if(winter) m.at([seat-.557,.476,.012],[0,.184,0],()=>rug(m,0x28543b))
  m.at([-8.34,1.273,1.968],[0,.491,0],()=>{
    if(winter) parcel(m,.534,.296,.347,true)
    else boater(m)
  })
  for(const x of [-17,-10,9.8,16.2]) {
    m.at([x+.647,.47,4.863],[0,.184,0],()=>parcel(m,.536,.316,.341,winter))
    m.at([x-.751,.47,4.873],[0,.23,0],()=>gladstone(m,x<0 ? 0x503421 : 0x974e27))
    m.at([x+1.222,.01,5.24],[-.244,0,.071],()=>parasol(m,0x222e39))
  }
  m.mount(s.fixed,'checked luggage and penny scale')
}
