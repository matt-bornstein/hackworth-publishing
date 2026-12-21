import { brass as gilt, bronze, ivory as porcelain } from '../../furniture/finishes'
import { sequence, signs } from '../../furniture/workshop'
import { actor, alternate, navy } from '../acting'
import { ashlar, brass, buff, iron, limestone, marble, paint, slate, verdigris } from '../estates/finishes'
import { Mason, oval, rect, seq } from '../estates/mason'
import { cornice, flower, frieze, pinnacle, spiral } from '../estates/ornament'
import { hip } from '../estates/roof'
import { flowers, grasses } from '../garden'
import { lantern } from '../grounds/forge'
import { inset, litter, path } from '../grounds/landscape'
import { pave } from '../grounds/paving'
import { bench, sundial } from '../grounds/sculpture'
import { vine } from '../grounds/vines'
import { craft, fabric } from '../interiors/studio'
import type { Stage } from '../stage'
import { box, group, half, PI, random, surface } from '../workshop'
import { border, copse, nursery } from './gardens'
import { clipped, lamppost, parked, site } from './plan'

const {cos,sin} = Math
const granite = paint('ashlar',0x817c6d,1.817)
const patina = paint('bronze',0x426457,.351)

/** Covered walks at either end of the cross lane. Recess the marble
 * tablets between pilasters and build the arches from individual stones. */
function cloister(s: Stage, k: number) {
  const x=k*34.381, z=-10.013, yaw=-k*half
  const g=group(s.fixed,x,0,z,yaw)
  const {solid,at,landing}=site(s,x,z,yaw)
  const m=new Mason(true).closeUp()
  box(g,surface('stone'),13.431,.173,4.166,0,-.065,1.613)
  pave(group(g,0,0,1.613),'marble',13.431,4.166,.033)
  landing((u,v)=>Math.abs(u)<6.714 && v>-.47 && v<3.695 ? .033 : 0)
  m.block(granite,0,1.926,0,13.234,3.931,.584,.019)
  solid(0,0,13.248,.914)
  for(let j=-2;j<=2;j++) {
    const u=j*3.142
    const pier=m.at(u,0,3.188)
    solid(u,3.188,.662,.662)
    pier.block(granite,0,.158,0,.663,.307,.656,.013)
    pier.turn(limestone,0,.298,0,[[.263,0],[.302,.033],[.302,.091],[.267,.127],[.244,.169],
      [.239,.228],[.186,.267],[.176,1.944],[.216,2.012],[.239,2.023],[.237,2.12],[.279,2.193]],34)
    pier.block(buff,0,2.574,0,.638,.218,.64,.017)
    for(let i=0;i<12;i++) {
      const side=pier.at(0,0,0,i*PI/6)
      side.tube(marble,[[0,.539,.16],[0,.629,.179],[0,2.204,.172],[0,2.296,.16]],.016,.014,8)
      flower(side,limestone,0,2.369,.232,.057,6)
    }
    m.block(buff,u,2.026,.299,.388,3.86,.221,.018)
    m.block(limestone,u,.168,.268,.547,.298,.498,.015)
    pinnacle(m,u,4.083,3.291,.911,limestone)
  }
  for(let i=0;i<4;i++) {
    const u=(i-1.5)*3.142
    const bay=m.at(u,0,.316)
    for(let j=0;j<4;j++) for(let l=-1;l<=1;l++) {
      const slab=bay.at(l*.839,.671+.644*j)
      slab.stamp('Cloister · chased plaque and corner bosses',[1,1,1],p=>{
        p.block(marble,0,0,0,.824,.632,.116,.013)
        p.rim(buff,rect(.732,.536),[[0,.051],[.011,.074],[.027,.073],[.044,.049]])
        p.block(patina,0,0,.062,.482,.28,.041,.009)
        p.rim(brass,rect(.451,.246),[[0,.077],[.004,.089],[.012,.089],[.014,.078]])
        flower(p,brass,0,.066,.083,.044,8)
        for (const d of signs) for (const t of signs) p.bead(brass,d*.191,t*.089,.087,.009,.009,.005)
        for(let n=0;n<3;n++) p.block(buff,0,-.009-.027*n,.084,.202-.029*n,.008,.004)
      },.837+.142*cos(i+3*j*l))
    }
    const arch=m.at(u,2.638,3.188)
    const curve=seq<[number,number]>(37,j=>[1.296*cos(PI*j/36),.858*sin(PI*j/36)])
    arch.panel(ashlar,[[-1.571,0],...curve.toReversed(),[1.571,0],[1.571,1.286],[-1.571,1.286]],-.192,.163)
    for(let j=0;j<19;j++) {
      const at=(t:number,r:number):[number,number]=>[(1.296+r)*cos(t),(.858+r)*sin(t)]
      const a=(j+.021)*PI/19,b=(j+.979)*PI/19
      const rise=j===9 ? .281 : .193
      arch.panel(j===9 ? marble : limestone,[at(a,-.017),at(a,rise),at(b,rise),at(b,-.017)],-.234,.227,.012)
    }
    arch.rim(buff,curve,[[.174,.159],[.196,.238],[.219,.246],[.231,.187]],false)
    flower(arch,verdigris,0,.976,.231,.09)
    lights(bay,u)
  }
  function lights(bay: Mason, u: number) {
    bay.turn(iron,0,2.962,1.457,[[.013,0],[.013,.914]],10)
    lantern(g,u,2.601,1.773,true)
    if(u<0) {
      const [px,pz]=at(u,1.773)
      s.lightAt(px,2.601,pz,0xffc27c,5.17,4.824)
    }
  }
  m.block(limestone,0,3.927,1.646,13.716,.211,4.137,.022)
  cornice(m.at(0,0,3.499),limestone,13.451,4.068,.226,3)
  hip(m.at(0,4.061,1.637),[[13.752,4.182,0],[13.539,4.078,.123],[10.759,.321,1.131]],slate)
  m.assemble(g)
  vine(g,-6.497,3.943,3.641,12.992,6133*k)
}

function marbleChest(m: Mason) {
  const shade=paint('cut',0x7a746a)
  for (const [w,h,d,y,p] of [[1.641,.178,2.573,.079,granite],[1.48,.136,2.413,.21,limestone],
    [1.226,.524,2.133,.533,shade],[1.348,.095,2.279,.814,buff],[1.464,.137,2.32,.914,marble]] as const) {
    m.block(p,0,y,0,w,h,d,.028)
  }
  for(const k of signs) for(const v of signs) {
    m.turn(buff,k*.619,.307,v*1.047,[[.077,0],[.077,.048],[.054,.063],[.052,.397],[.068,.418],[.072,.489]],16)
    m.bead(brass,k*.619,.465,v*1.127,.024,.024,.012)
  }
  for (const k of signs) {
    const panel=m.at(k*.611,.517,0,k*half)
    panel.rim(limestone,rect(1.878,.327),[[0,.011],[.013,.034],[.042,.034],[.066,-.005]])
    frieze(panel,0,.009,.009,1.76,.218,3)
    flower(panel,brass,0,.015,.013,.129)
    for(const v of signs) spiral(panel,brass,.631*v,.02,.021,.104,v)
  }
  const top=m.at(0,.987,0,0,0,-half)
  top.rim(buff,oval(.481,.762,52),[[0,0],[.016,.022],[.029,.019],[.045,-.019]])
  top.block(limestone,0,0,.026,.147,1.311,.059,.019)
  top.block(limestone,0,.219,.026,.727,.154,.056,.016)
  flower(top,brass,0,.219,.054,.089)
}

function plots(s: Stage) {
  const m=new Mason(false), rand=random(7716)
  for(const k of signs) {
    cloister(s,k)
    for(const z of [-25.717,-21.874,-13.439,-9.742,-6.123,.779,4.479,8.015]) {
      for(const u of [20.721,26.978,30.449,34.498]) {
        if(u>30 && z<0 && z> -17) continue
        const x=k*(u+rand()*.283)
        const stone=m.at(x,0,z,(k<0 ? PI : 0)+.219*(rand()-.5))
        const index=Math.round(3*rand())
        stone.stamp(`Churchyard · ${index} carved return`,[1,.82+rand()*.347,1],p=>{
          p.block(granite,0,.073,0,1.021,.191,.626,.019)
          p.block(limestone,0,.189,0,.866,.073,.544,.011)
          if(index===0) {
            p.at(0,.211,0,PI/4).turn(buff,0,0,0,[[.341,0],[.356,.109],[.298,.152],[.249,1.076],[0,1.427]],4)
            p.rim(brass,oval(.081,.174).map(([u,v])=>[u,v+.696]),[[0,.216],[.017,.223],[.018,.161]])
          } else {
            const round=seq<[number,number]>(25,i=>[.354*cos(i*PI/24),.841+.193*sin(i*PI/24)])
            p.panel(index===1 ? buff : marble,[[-.354,.206],[.354,.206],...round],-.107,.121,.019)
            p.rim(iron,rect(.528,.263,0,.483),[[0,.114],[.008,.131],[.024,.132],[.038,.111]])
            flower(p,limestone,0,.826,.123,.127,6+index)
            for(const v of signs) spiral(p,brass,.18*v,.447,.121,.049,v)
            if(index===2) {
              p.block(limestone,0,1.178,0,.086,.486,.128,.011)
              p.block(limestone,0,1.256,0,.312,.079,.116,.009)
            }
          }
        },.671+rand()*.337)
        s.block(x,z,1.082,.714)
        if(rand()>.86) flowers(s.fixed,x+.296,.026,z+.462,0xe4bb82,false)
      }
    }
    for(const u of [14.49,21.06,27.57,34.08]) {
      m.at(k*u,0,24.416).stamp('Weathered family tombs',[1,1,1],marbleChest,.718+.237*rand())
      s.block(k*u,24.416,1.641,2.573)
      litter(s.fixed,k*u,23.749,4.273,5.226,42,true)
    }
    border(s,27.275*k,27.334,13.72,0,'wild')
    border(s,k*20.38,11.436,4.771,0,'wild')
    clipped(s,k*10.14,24.548,7.72,1.355,half)
    clipped(s,k*28.13,18.214,11.988,.84)
    lamppost(s,k*18.824,-1.134,true)
    bench(s,k*28.017,-18.497,.291*k)
    bench(s,k*30.849,11.422,PI)
    bench(s,k*12.948,19.237,.17*k)
    copse(s,[[k*4.417,11.801,9.95],[k*12.461,12.51,12.268],[k*24.118,8.317,9.522],
      [k*27.522,-.682,11.26],[k*36.529,3.819,13.228],[k*37.007,-8.246,11.653],[k*36.932,-17.774,10.198],
      [k*27.349,-28.776,10.922],[k*19.583,-19.67,9.835],[k*7.351,-30.539,11.599],[k*9.476,17.664,9.637],
      [k*17.145,21.814,13.105],[k*25.762,20.792,10.344],[k*37.11,23.422,11.613],[k*6.111,27.538,9.578]],true)
    for (const u of [6.31,17.72,32.549]) grasses(s.fixed,k*u,19.96,5.36,2.169,.316)
  }
  m.assemble(s.fixed)
  // A sheltered spot at the western end of the colonnade.
  s.hideaway(-33.378,-8.442,half)
}

function lane(s: Stage) {
  path(s,[[-42.774,12.044],[-31.846,14.792],[-14.716,14.751],[.416,14.608],
    [14.726,14.752],[28.377,14.615],[42.925,11.73]],5.138,'drive')
  path(s,[[0,10.971],[0,17.836],[-.747,21.957],[-5.375,25.981]],1.891,'drive',false)
  path(s,[[-2.483,-2.61],[-1.866,-6.861],[-1.781,-11.621],[.092,-17.286],[0,-21.182],[0,-29.881]],1.433,'drive',false)
  path(s,[[-1.722,-11.39],[1.552,-12.019],[4.163,-13.714]],1.577,'stone')
  for (const k of signs) {
    path(s,[[2.311*k,-2.727],[11.57*k,-2.619],[19.441*k,-2.669],[23.571*k,-2.628],[32.853*k,-2.79]],1.669,'drive',false)
    path(s,[[k*28.847,-26.959],[k*23.72,-20.53],[k*23.678,-2.52],[k*22.98,8.922],[k*25.319,13.692]],2.117,'drive')
    path(s,[[k*12.139,-17.134],[k*19.721,-17.102],[k*23.759,-16.987],[k*32.741,-17.785]],1.704,'drive')
    path(s,[[k*9.717,15.286],[k*12.035,20.972],[k*22.941,21.977],[k*34.679,21.235],[k*38.148,17.343]],1.75,'drive',false)
    for(const z of [-17.934,-3.18]) {
      litter(s.fixed,k*22.91,z,12.489,7.184,193,true)
      lamppost(s,k*29.261,z-1.241,true)
    }
  }
  inset(s.fixed,-8.057,-16.475,2.537,1.861)
  sundial(s,-8.057,-16.475)
  bench(s,-10.434,-17.146,half)
  nursery(s,5.672,21.889,-half)
  border(s,2.671,27.357,5.743,0,'wild')
  lamppost(s,-2.313,18.323,true)
}

// Three cars stopped at the gate: a closed black coach with a draped
// rear box, the family's saloon and a wood-sided station wagon.
function cars(s: Stage) {
  parked(s,'ford',.109,14.443,-half)
  for (const k of signs) {
    const x=k*6.626,z=14.546
    const body=parked(s,'ford',x,z,-half)
    const coach=k<0, finish=coach ? paint('bronze',0x17161b,.801) : paint('timber',0xcc923d,1.681)
    const m=new Mason(false)
    m.block(finish,0,.909,-1.56,1.528,.319,2.34,.054)
    m.block(finish,0,2.024,-1.277,1.588,.146,2.906,.048)
    m.block(finish,0,1.391,-2.697,1.471,1.215,.132,.033)
    m.block(iron,0,.721,-2.815,1.788,.113,.143,.026)
    for(const side of signs) {
      const panel=m.at(side*.689,0,-1.621,side*half)
      panel.block(finish,0,1.243,0,2.156,.396,.114,.039)
      for(let j=-1;j<=1;j++) {
        const u=j*.694
        panel.block(iron,u,1.679,0,.693,.511,.066)
        panel.rim(finish,rect(.577,.419,u,1.677),[[0,.037],[.023,.065],[.062,.066],[.074,.022]])
        if (coach) panel.grid(paint('fabric',0x3b3636),28,9,(a,b)=>{
          const fold=cos(a*PI*12)
          return [u+.571*(a-.5),1.498+.389*b-.032*sin(PI*a),.047+.009*fold,.811+.19*fold]
        })
        else panel.block(paint('glass',0xadc5c4),u,1.677,.052,.588,.423,.009)
        panel.rim(brass,rect(.61,.244,u,1.242),[[0,.055],[.011,.064],[.019,.064],[.025,.036]])
      }
      panel.tube(brass,[[-.443,1.26,.071],[-.341,1.233,.116],[.341,1.233,.116],[.443,1.26,.071]],.017,.017,10,17)
      if(coach) {
        for(const v of [-.569,-2.647]) {
          m.turn(iron,side*.683,1.899,v,[[.069,0],[.082,.129],[.062,.213],[.029,.253]],16)
          pinnacle(m,side*.683,2.146,v,.324,brass)
        }
      }
    }
    m.assemble(body)
  }
}

function mourners(s: Stage) {
  const g=group(s.live,0,.034,1.268)
  g.name='The protective roll'
  // The rolled protecting canvas lies just past the foot of the plot.
  craft(g,'Wet canvas and the two tied cords',m=>{
    const cloth=fabric(0x635d45)
    m.at([0,.077,0],[0,0,half],()=>{
      m.disc(cloth,[0,0,0],.083,1.252,32)
      for(const k of signs) {
        m.tube(cloth,sequence(128,i=>{
          const a=i*.249,r=.008+.000571*i
          return [r*cos(a),k*.628,r*sin(a)]
        }),.007,6)
        for(let j=-2;j<=2;j++) m.hoop(porcelain,[0,.429*k+.008*j,0],.084,.004,36,6)
        m.hoop(gilt,[0,.429*k,0],.09,.003)
        m.disc(bronze,[0,k*.632,0],.017,.009)
      }
    })
  })
  s.company.push(()=>{
    const party = [
      ['The butler',2.473,1.481,'#292b31'], ['The gardener',3.716,.128,'#4b4f44'],
      ['The chauffeur',2.733,-1.376,'#354153'], ['A housemaid',1.521,-2.846,'#4c4956'],
      ['The West Egg postman',-1.796,-2.552,navy],
    ] as const
    party.forEach(([name,x,z,color],i)=>{
      actor(s,i===3 ? 'lady' : 'guest',x,z,[0,.07],alternate(i*1.279,'idle','listen'),
        {name,color,prop:'umbrella',scale:1.018-.014*i,delay:1.429*i})
    })
  })
}

export function procession(s: Stage) {
  lane(s)
  plots(s)
  cars(s)
  mourners(s)
}
