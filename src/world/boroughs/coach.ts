import { Group } from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import { throughCars, carriagePitch } from '../journeys/throughCars'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, plane, random, spark, surface } from '../workshop'
import { black, brass, Detail, glass, iron, lamp, matte, nickel, plates, trim } from './detail'
import { boater, camera, gladstone, parasol, parcel, picnic, rug, teacup } from './belongings'
import { coachLining, endDoor, seatCastings } from './carriageRelief'
import { passing } from './passing'
import { bolt, surround } from './relief'
import { valise } from './terminal'

const { cos, sin }=Math
const walnut=paint('veneer',0x63321a), mahogany=paint('veneer',0x74351a)
const bronze=iron(0x4a3828)
const step=1.767

function seats(s:Stage) {
  const m=new Detail(), seats:P[]=[]
  const cane=paint('batiste',s.id==='train' ? 0xc48b49 : 0x688574)
  const reed=tone(cane,.71)
  for(const k of signs) {
    // Reversible seat supported by a cast-iron rocker at each end.
    const x=.434*k
    seatCastings(m,k)
    m.block(bronze,[x,.037,0],[.101,.069,.583],.016)
    m.tube(bronze,[[x,.061,-.211],[x,.156,-.153],[x,.247,.037],[x,.297,.267],[x,.337,.268]],.041,7,9)
    m.tube(bronze,[[x,.045,.237],[x,.22,.207],[x,.274,-.211],[x,.412,-.247]],.044,7,11)
    m.block(walnut,[x,.341,-.018],[.077,.094,.678],.018)
    m.beam(bronze,[x,.296,-.021],[x,.829,.327],.049,.056)
    m.beam(bronze,[x,.366,-.211],[x,.698,-.136],.051)
    m.block(walnut,[x,.693,.014],[.087,.071,.531],.022,.028)
    m.at([x,.38,-.034],[0,0,half],()=>{
      m.disc(brass,[0,0,0],.068,.096,12)
      m.disc(bronze,[0,0,0],.033,.112,6)
    })
    m.tube(walnut,[[x,.511,.232],[x,.91,.31],[x,1.131,.336],[x*.913,1.17,.336]],.039,8,9)
  }
  m.block(walnut,[0,.358,-.066],[.883,.091,.646],.024)
  m.block(cane,[0,.43,-.066],[.857,.09,.618],.039)
  m.at([0,.852,.291],[.165,0,0],()=>{
    m.block(walnut,[0,0,0],[.869,.689,.086],.026)
    m.block(cane,[0,0,-.059],[.78,.579,.059],.024)
    m.block(tone(walnut,.66),[0,0,.046],[.742,.553,.024],.009)
    surround(m,mahogany,[0,0,.053],.71,.481,.044)
    for (let i=-3;i<=3;i++) m.block(mahogany,[i*.102,-.028,.073],[.062,.478,.031],.008)
    m.block(mahogany,[0,.296,.028],[.857,.089,.114],.018)
    m.tube(brass,[[-.107,.206,.092],[-.081,.262,.144],[.078,.262,.144],[.11,.206,.092]],.011,7,11)
    // A shallow wire literature pocket and the clip for the conductor's check.
    m.block(brass,[.293,.205,.091],[.074,.029,.026],.004)
    for(const k of signs) {
      bolt(m,bronze,[k*.293,.286,.086],.014,true)
      bolt(m,bronze,[k*.297,-.157,.144],.012,true)
    }
    for (const k of signs) m.block(bronze,[.299*k,-.111,.109],[.025,.279,.062])
    for (let j=0;j<4;j++) m.rod(brass,[-.314,-.238+.087*j,.144],[.314,-.238+.087*j,.144],.005)
    for (let j=-4;j<=4;j++) m.rod(bronze,[.068*j,-.247,.143],[.068*j,.022,.143],.004)
    // Real alternating reed relief catches the grazing light at every crossing.
    m.patch(reed,78,44,(u,v,i,j)=>{
      const depth=(i+j)%2
      return [(u-.5)*.724,(v-.5)*.524,-.098-.003*depth-.026*sin(u*PI)*sin(v*PI),
        (.69+.36*depth)*(j%6===1 ? .64 : 1),u,v]
    },false,true)
  })
  for(const z of [-.339,.179]) m.rod(brass,[-.402,.459,z],[.402,.459,z],.007)
  for(let i=0;i<23;i++) m.rod(reed,[-.391,.477,-.307+i*.021],[.391,.477,-.307+i*.021],.006,.006,5)
  for(let i=-4;i<=4;i++) for (const d of signs) {
    const x=d*1.068,z=i*step
    seats.push([x,0,z])
    s.block(x,z,.968,.877)
    contact(s.fixed,x,.005,z,1.37,1.24)
  }
  m.mount(s.fixed,'walkover cane seats',{},seats)
}

function pocketbook(m:Detail) {
  m.at([0,-.185,0],[0,-.264,0],()=>{
    const p=paint('lacquer',0x5c3027)
    m.block(p,[0,.053,0],[.242,.124,.127],.036,.044)
    m.block(brass,[0,.118,0],[.208,.021,.061],.006)
    for(const d of signs) m.bead(brass,[.011*d,.139,0],.009)
    m.tube(p,[[-.083,.119,0],[-.071,.193,0],[.061,.199,0],[.083,.124,0]],.009,7,21)
    m.at([-.119,-.018,-.027],[-half,0,.117],()=>m.print(plates.ticket,[0,0,0],.089,.152))
  })
}

function lights(s:Stage,m:Detail) {
  for (let i=-3;i<=3;i++) {
    const z=i*2.267
    m.turn(brass,[0,2.693,z],[[0,.139],[.05,.143],[.128,.088],[.167,.041],[.284,.041],[.327,.119],[.381,.133]],20)
    m.turn(lamp,[0,2.698,z],[[-.256,.036],[-.214,.111],[-.106,.163],[-.031,.151],[0,.118]],20)
    m.disc(brass,[0,2.438,z],.038,.018,12)
    for(let j=0;j<6;j++) {
      const a=j*PI/3
      m.tube(brass,[[.113*cos(a),2.711,.113*sin(a)+z],[.168*cos(a),2.598,.168*sin(a)+z],
        [.107*cos(a),2.474,.107*sin(a)+z],[0,2.436,z]],.005,5,9)
    }
    if(Math.abs(i)<2) spark(s.fixed,0,2.55,z,0xffcd87,.788,.22)
    if (i === 0) s.practical('Carriage globe', {
      at: [0,2.55,z], aim: [0,.4,-.63], color: 0xffdaaa, intensity: 12.8, range: 5.8,
    })
    else s.lightAt(0,2.55,z,0xffd69d,3.1,4.2)
  }
  for(const k of signs) {
    const z=k*3.39
    const rot=group(s.live,0,2.736,z)
    m.turn(bronze,[0,2.711,z],[[0,.078],[.062,.076],[.114,.122],[.232,.12],[.261,.036],[.482,.036]],18)
    for(const y of [2.672,2.736,2.812]) m.hoop(brass,[0,y,z],.366,.009,29)
    const vanes=new Detail()
    for(let j=0;j<4;j++) {
      vanes.at([0,0,0],[0,half*j,0],()=>vanes.at([.192,0,0],[.18,0,0],()=>{
        vanes.block(walnut,[0,0,0],[.319,.024,.107],.008,.048)
      }))
    }
    vanes.mount(rot,'electric fan')
    s.ticks.push(t=>{rot.rotation.y=t*9.31})
  }
}

function fittings(s:Stage,m:Detail,k:number,g:Group,annex=false) {
  const rand=random((annex ? 2334 : 1322)*k)
  const shades=paint('batiste',0xd7b888)
  const drape=paint('batiste',annex ? 0x324449 : s.id==='train' ? 0x474c3f : 0x712d32)
  for(let i=-4;i<=4;i++) {
    const z=i*step
    m.at([1.615*k,1.623,z],[0,-half*k,0],()=>{
      m.panel(glass,[0,0,0],1.649,1.473)
      for(const d of signs) {
        m.block(walnut,[.823*d,0,0],[.123,1.648,.186],.017)
        m.block(walnut,[0,.753*d,0],[1.717,.105,.186],.017)
        m.block(brass,[d*.779,0,.091],[.021,1.461,.012])
        m.block(brass,[0,d*.694,.091],[1.556,.019,.017])
      }
      m.block(mahogany,[0,.284,.06],[1.592,.041,.045])
      m.rod(brass,[-.792,.678,.091],[.792,.678,.091],.019)
      const h=i===0 ? .094 : .064+rand()*.536
      m.panel(shades,[0,.684-h/2,.108],1.524,h)
      m.rod(walnut,[-.759,.686-h,.117],[.759,.686-h,.117],.021)
      m.tube(oakCord,[[-.042,.681-h,.112],[0,.592-h,.149],[.037,.681-h,.112]],.006,5,10)
      for (const d of signs) {
        m.patch(drape,16,12,(u,v)=>{
          const fold=.017*cos(u*PI*8)
          const breadth=.128+.058*cos(v*PI*2)
          return [.706*d+(u-.5)*breadth,(v-.5)*1.416,.111+fold+.017*sin(v*PI),.74+9*fold,u,v]
        })
        m.block(brass,[d*.706,-.12,.116],[.117,.049,.051],.005)
      }
    })
    box(g,surface('panel'),.18,.933,step,1.666*k,.43,z)
    box(g,surface('cherry'),.214,.153,step,1.626*k,.846,z)
    box(g,surface('panel'),.181,.412,step,1.666*k,2.524,z)
    // A brass shelf with woven wire net and scroll brackets.
    m.tube(brass,[[1.531*k,1.813,z+.827],[1.439*k,2.028,z+.827],[1.157*k,2.161,z+.827],[.977*k,2.169,z+.827]],.019,7,10)
    for(let j=0;j<13;j++) {
      const u=z-step/2+j*step/13
      m.rod(brass,[1.521*k,2.167,u],[.987*k,2.156,u+.136],.005,.005,4)
      m.rod(brass,[1.521*k,2.167,u+.136],[.987*k,2.156,u],.005,.005,4)
    }
    if (i%(annex ? 3 : 2)===0) valise(m,[1.282*k,2.181,z-.17],k*half+.043*(i%3),i===0 ? 0x59341d : 0x975423)
    else if(i===-1 || i===3) {
      m.disc(trim,[1.263*k,2.332,z],.229,.324)
      m.disc(walnut,[1.263*k,2.49,z],.239,.046)
    }
  }
  for (const x of [.977,1.241,1.526]) m.rod(brass,[x*k,2.166,-7.982],[x*k,2.166,7.982],.017)
  m.rod(brass,[1.497*k,.197,-8.213],[1.497*k,.197,8.213],.028)
  // The ceiling sweeps up into a narrow raised lantern.
  const points=[[1.753,2.584],[1.56,2.737],[1.232,2.887],[.838,2.918],[.76,3.142],[.53,3.197],[0,3.213]]
  // Concave, pressed panels between the same structural ceiling bows.
  const cove=sequence<P>(points.length*5-4,i=>{
    const edge=Math.min(points.length-2,Math.floor(i/5))
    const a=i/5-edge
    const [x0,y0]=points[edge],[x1,y1]=points[edge+1]
    const lip=.021*sin(a*PI)
    return [(x0+(x1-x0)*a)*k,y0+(y1-y0)*a+lip,.76+.031*edge+.09*sin(a*PI)]
  })
  m.patch(trim,cove.length-1,108,(_u,_v,i,j)=>{
    const [x,y,t]=cove[i], a=((j+6)%12)/12
    const inset=sin(PI*a)**.56
    return [x,y+.031*inset,(j/12-4.5)*step,t*(.818+.171*inset)]
  },false,k>0)
  for (const [x,y] of points.slice(1,6)) m.block(walnut,[x*k,y,0],[.037,.037,15.91])
  for (let i=-4;i<=4;i++) {
    const z=step*i
    m.tube(brass,points.map(([x,y])=>[k*x,y-.036,z]),.025,7)
    for(let n=-3;n<=3;n++) m.block(mahogany,[.788*k,3.012,z+n*.239],[.061,.139,.04])
  }
}

function closedEnd(s:Stage) {
  const m=new Detail()
  box(s.fixed,surface('panel'),3.44,3.346,.558,0,1.607,carriagePitch+8.193)
  m.at([0,0,carriagePitch+7.896],[0,PI,0],()=>{
    endDoor(m)
    m.block(walnut,[0,1.267,.077],[1.109,2.547,.189],.016)
    m.block(bronze,[0,1.756,.179],[.903,1.268,.032],.012)
    m.panel(matte(0xa69b73),[0,1.751,.199],.791,1.164)
    m.panel(glass,[0,1.751,.227],.876,1.197)
    m.print(plates.smoking,[0,1.838,.205],.618,.149)
    m.print(plates.yale,[1.108,1.593,.009],.724,1.109)
    m.block(brass,[.413,1.028,.189],[.105,.263,.031])
    m.bead(brass,[.421,1.092,.247],.053)
    for (let j=0;j<3;j++) m.block(tone(walnut,.71),[0,.289+j*.294,.171],[.811,.253,.034],.013)
  })
  m.mount(s.fixed,'end of the baggage car')
}

const oakCord=matte(0x8c6935)

function cooler(m: Detail) {
  const green = iron(0x3e6259)
  m.block(walnut,[0,1.243,0],[.622,1.818,.072],.014)
  m.block(green,[0,.936,.122],[.486,.081,.316],.014)
  m.turn(green,[0,0,.156],[[1.191,.097],[1.237,.167],[1.28,.175],[1.781,.174],
    [1.861,.188],[1.904,.158],[1.968,.054],[1.981,.031]],32,.767)
  for (const y of [1.236,1.306,1.752,1.84]) m.turn(brass,[0,y,.156],[[0,.187],[.026,.187]],30,.771)
  for (const k of signs) m.flutes(brass,[.124*k,1.318,.251],12,[[0,.012,0],[.248,.012,.002],[.441,.012,0]])
  m.bead(brass,[0,2,.156],.045)
  m.at([0,1.536,.293],[half,0,0],()=>{
    m.disc(brass,[0,0,0],.082,.019)
    m.disc(trim,[0,.011,0],.069,.014)
  })
  m.dial(plates.monogram,[0,1.534,.314],.065)
  m.tube(nickel,[[0,1.248,.218],[0,1.202,.271],[0,1.172,.305],[0,1.106,.307]],.023,11,11)
  m.rod(black,[-.065,1.236,.312],[.065,1.236,.312],.014)
  m.rod(brass,[0,1.206,.299],[0,1.228,.309],.016)
  for (let i=0;i<13;i++) m.block(nickel,[(i-6)*.014,.986,.208],[.007,.018,.152])
  for (let i=0;i<7;i++) m.turn(trim,[.167,.976+i*.013,.167],[[0,.029],[.101,.046],[.103,.044],[.026,.03]],16,1,false)
  for(const k of signs) m.beam(brass,[k*.195,.704,.038],[k*.195,.91,.249],.021)
}

function seatChecks(m: Detail) {
  for (const d of signs) for (let i=-4;i<4;i++) {
    if ((i+d)%3===0) continue
    m.at([d*1.068,.852,i*step+.291],[.165,0,0],()=>{
      m.at([.291,.158,.114],[0,0,.094*sin(i)],()=>m.print(plates.ticket,[0,0,0],.068,.128))
      if (!(i%2)) return
      const issue = [plates.advert,plates.tattle,plates.paper,plates.follies][((i+4+d)/2)%4]
      m.at([.054*d,-.038,.111],[-.028,0,.107*d],()=>{
        m.block(trim,[0,0,0],[.266,.353,.018],.005)
        m.print(issue,[0,0,.011],.266,.353)
      })
    })
  }
}

function shelfTables(s: Stage, m: Detail) {
  const eastbound = s.id==='train'
  for(const k of signs) {
    const x=1.331*k
    // Hinge at the window sill so the things laid out here read above
    // the high wicker rail of the preceding seat.
    s.block(x,-.849,.472,.746)
    m.at([x,.953,-.849],[0,-k*half,0],()=>{
      m.block(mahogany,[0,-.028,0],[.747,.052,.48],.009,.053)
      m.block(brass,[0,-.038,0],[.753,.008,.489],.003,.054)
      for(const j of signs) {
        m.beam(bronze,[j*.256,-.389,-.231],[j*.256,-.042,.122],.022)
        m.rod(nickel,[j*.307,-.007,-.21],[j*.307,-.007,-.151],.011)
      }
      if (k<0) {
        // Summer picnic, or a letter slipped under the bed of a folding camera.
        m.at([-.11,.008,.017],[-half,0,-.126],()=>m.print(eastbound ? plates.paper : plates.ticket,[0,0,0],.311,.409))
        if (eastbound) {
          m.at([.009,.017,.032],[0,.212,0],()=>boater(m))
          teacup(m,[-.269,.009,.143])
        } else {
          m.at([-.09,.012,-.041],[0,.573,0],()=>camera(m))
          m.at([.219,.004,.004],[-half,0,.129],()=>m.print(plates.advert,[0,0,0],.142,.216))
          m.rod(black,[.149,.014,.161],[.314,.014,.069],.007)
          m.rod(brass,[.284,.014,.086],[.302,.014,.076],.008)
        }
      } else {
        teacup(m,[-.197,.006,.054])
        m.at([.152,.008,.022],[-half,0,.166],()=>m.print(plates.tattle,[0,0,0],.236,.319))
        // A pleated fan with a tortoiseshell handle and brass pivot.
        m.at([.147,.024,.134],[-half,0,-.163],()=>{
          for(let i=-8;i<8;i++) {
            m.patch(paint('batiste',i%2 ? 0xa34f3c : 0xca775d),2,4,(u,v)=>{
              const a=(i+u)*.073, r=.065+v*.174
              return [r*sin(a),r*cos(a),.014*(.5+.5*cos(PI*(i+u))),.8+.18*v]
            })
            m.rod(walnut,[0,0,0],[.237*sin(i*.073),.237*cos(i*.073),i%2 ? 0 : .014],.002)
          }
          m.bead(brass,[0,0,.012],.009)
        })
      }
    })
  }
}

function passengerEffects(s: Stage) {
  const m=new Detail()
  seatChecks(m)
  shelfTables(s,m)
  // Leave broad gaps in the overhead racks: a few people have just stepped
  // away from their seats, each leaving a different collection behind.
  m.at([-1.101,.487,1.764],[0,PI+.211,0],()=>picnic(m))
  m.at([1.071,.485,3.514],[0,PI-.106,0],()=>gladstone(m))
  m.at([-.994,.486,-3.611],[0,.132,0],()=>parcel(m,.472,.233,.32))
  m.at([1.123,.489,-1.821],[0,-.118,0],()=>boater(m,0x242c44))
  m.at([1.221,2.182,-5.344],[0,half,0],()=>rug(m,0x3d694d))
  m.at([-1.241,2.181,1.594],[0,half,0],()=>rug(m,0x8b3525))
  m.at([-1.253,2.189,-5.346],[0,half,0],()=>gladstone(m,0x574334))
  m.at([-.741,.015,.669],[.12,-.32,.161],()=>parasol(m,0x27283a))
  s.block(-.803,.719,.284,.254)
  m.at([1.481,.008,-3.268],[-.115,.12,.136],()=>parasol(m,0x742837))
  m.at([.947,.494,1.747],[-half,0,-.532],()=>m.print(plates.paper,[0,0,0],.366,.469))
  m.at([1.071,0,7.846],[0,PI,0],()=>cooler(m))
  s.block(1.071,7.696,.631,.35)
  // Pressed brass ventilators above the vestibules, separate from the fans.
  for (const k of signs) m.at([0,2.831,7.887*k],[0,k>0 ? PI : 0,0],()=>{
    m.block(walnut,[0,0,.023],[1.161,.412,.086],.016)
    for(let i=-2;i<=2;i++) m.at([i*.212,0,.066],[half,0,0],()=>{
      m.disc(black,[0,0,0],.089,.015)
      m.hoop(brass,[0,.007,0],.089,.007)
      m.disc(nickel,[0,.022,0],.027,.024)
      for(let j=0;j<9;j++) {
        const a=j*tau/9
        m.tube(brass,sequence(6,t=>[.018*t*sin(a+t*.1),.022,.018*t*cos(a+t*.1)]),.004,5)
      }
    })
  })
  m.mount(s.fixed,'passengers’ effects')
}

export function dayCoach(s:Stage) {
  const g=s.fixed,m=new Detail()
  s.shelter=s.inside=true
  s.bounds=[-1.354,1.354,-carriagePitch-9.53,carriagePitch+7.47]
  box(g,surface('oak'),3.49,.3,16,0,-.15,0)
  plane(g,surface('rug',0x978571),1.13,15.8,0,.005,0,true)
  seats(s)
  coachLining(g,step)
  for (const k of signs) fittings(s,m,k,g)
  lights(s,m)
  if (s.id==='train') {
    const bag=group(s.live), leather=new Detail()
    bag.name='The fallen pocketbook'
    pocketbook(leather)
    leather.mount(bag,'Leather bag and brass clasp')
  }
  m.mount(g,'day coach')
  passengerEffects(s)
  // The clerestory, luggage slings and coachwork share buffers in the
  // adjoining cars. The two interiors and their end walls are different.
  const shell=new Group()
  box(shell,surface('oak'),3.49,.3,16,0,-.15,0)
  coachLining(shell,step)
  for (const k of signs) fittings(s,m,k,shell,true)
  m.mount(shell,'through carriage fittings')
  g.add(shell,shell.clone().translateZ(-carriagePitch))
  shell.position.z=carriagePitch
  closedEnd(s)
  throughCars(s)
  passing(s,true)
}
