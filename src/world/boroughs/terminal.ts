import * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import { arrivalHall, opening } from '../journeys/arrivalHall'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, plane, random, spark, surface } from '../workshop'
import { black, brass, Detail, glass, iron, lamp, matte, plates, sash, stain, trim } from './detail'
import { concourse } from './concourse'
import { Masonry } from './masonry'
import { railway } from './rail'
import { archivolt, bolt, panel, rivet, rosette, scroll, surround, voussoirs } from './relief'

const { cos, sin }=Math
const steel=iron(0x3f4c48), copper=iron(0x487266)
const oak=paint('veneer',0x93562a), leather=paint('lacquer',0x5e301d)

export function valise(m:Detail,at:P,angle:number,color=0x976139) {
  const p=paint('veneer',color)
  m.at(at,[0,angle,0],()=>{
    m.block(p,[0,.136,0],[.671,.271,.387],.024,.034)
    m.block(leather,[0,.181,0],[.679,.018,.394],.005)
    for (const k of signs) {
      const x=k*.201
      m.block(leather,[x,.139,0],[.034,.283,.398],.004)
      m.block(brass,[x,.175,.202],[.073,.084,.017],.004)
      m.block(leather,[x,.173,.211],[.05,.057,.006])
      m.block(brass,[k*.298,.244,.162],[.081,.067,.069],.013)
    }
    m.tube(leather,[[-.086,.147,.196],[-.064,.136,.254],[.062,.136,.254],[.081,.147,.196]],.014,7,11)
    m.at([-.114,.274,-.027],[-half,0,.331],()=>m.print(plates.ticket,[0,0,0],.127,.184))
  })
}

function trolley(s:Stage,m:Detail,x:number,z:number) {
  m.at([x,0,z],[0,.28,0],()=>{
    for (let i=-3;i<=3;i++) m.block(oak,[0,.379,.117*i],[2.28,.073,.111],.009)
    for (const k of signs) {
      m.block(steel,[0,.316,k*.247],[2.206,.088,.084])
      m.block(steel,[k*1.107,.413,0],[.096,.148,.859])
      for (let j=-1;j<=1;j++) m.block(steel,[1.1*k,.657,.366*j],[.056,.597,.056])
      m.tube(steel,[[1.1*k,.808,-.366],[1.1*k,1.026,-.366],[1.1*k,1.026,.366],[1.1*k,.808,.366]],.029)
      m.rod(steel,[.743*k,.17,-.424],[.743*k,.17,.424],.038)
      for (const d of signs) m.at([.743*k,.178,.376*d],[half,0,0],()=>{
        m.hoop(black,[0,0,0],.15,.029,16)
        m.disc(steel,[0,0,0],.051,.119,10)
        for (let j=0;j<9;j++) m.rod(steel,[0,0,0],[.141*sin(j*tau/9),0,.141*cos(j*tau/9)],.01,.012,5)
      })
    }
    m.block(iron(0x43524c),[-.512,.694,0],[1.043,.567,.733],.038)
    for (const j of signs) {
      m.block(oak,[-.512+.363*j,.698,0],[.051,.591,.751],.004)
      m.block(brass,[-.512+.363*j,.812,.384],[.112,.126,.019],.008)
    }
    valise(m,[-.447,.993,-.04],.218)
    valise(m,[.553,.422,-.158],-.041,0x4d2d18)
    valise(m,[.324,.422,.221],.028)
    valise(m,[.297,.708,.009],-.182,0x8d3d29)
    m.disc(trim,[.385,1.16,0],.253,.332)
    m.disc(leather,[.385,1.308,0],.258,.063)
    m.block(brass,[.386,1.241,.251],[.062,.144,.017])
  })
  s.block(x,z,2.478,1.47)
  contact(s.fixed,x,.004,z,3.216,1.981)
}

function settee(s:Stage,m:Detail,x:number,z:number) {
  m.at([x,0,z],[0,0,0],()=>{
    for (let j=0;j<6;j++) {
      m.block(tone(oak,.86+.12*(j%3)),[0,.439+.019*cos(j),-.228+.093*j],[2.764,.042,.088],.006)
      m.at([0,.598+j*.107,-.272-.009*j],[.08,0,0],()=>m.block(oak,[0,0,0],[2.733,.094,.036],.006))
    }
    for (const k of signs) {
      for (const d of signs) m.beam(steel,[1.196*k,.043,.257*d],[1.196*k,.401,.163*d],.073)
      m.tube(steel,[[1.196*k,.419,.256],[1.196*k,.396,-.237],[1.196*k,1.183,-.342]],.046,7)
      m.tube(steel,[[1.222*k,.369,.151],[1.222*k,.724,.241],[1.222*k,.767,-.22]],.029,7,11)
      m.block(oak,[1.217*k,.759,0],[.078,.059,.462],.019)
      m.at([k*1.231,0,0],[0,k*half,0],()=>{
        scroll(m,steel,[0,.604,.017],.117,half,k)
        scroll(m,copper,[k*.037,.266,0],.113,-half,-k)
        m.beam(steel,[k*.169,.328,.013],[-k*.119,.71,.013],.026)
        rosette(m,brass,[0,.416,.032],.066,6)
      })
      for (let j=0;j<6;j++) {
        rivet(m,copper,[1.184*k,.598+j*.107,-.253-.009*j],.011,8)
        m.at([1.184*k,.459+.019*cos(j),-.228+.093*j],[-half,0,0],()=>rivet(m,brass,[0,0,0],.011,8))
      }
    }
  })
  s.block(x,z,2.787,.687)
  contact(s.fixed,x,.004,z,3.143,1.287)
}

function columnCasting(m:Detail,z:number,foot:number) {
  // Flutes stop short of the necking and the bronze base rings. Rolled
  // collars and a separate bolted shoe return all the way round the shaft.
  m.flutes(steel,[0,0,z],18,[[.338,.297,0],[.423,.271,.019],[.715,.265,.023],[.783,.251,0]])
  m.flutes(copper,[0,0,z],20,[[.892,.208,0],[1.012,.217,.019],
    [foot-.861,.193,.023],[foot-.731,.187,.011],[foot-.668,.176,0]])
  m.block(steel,[0,.086,z],[.771,.166,.774],.024,.061)
  for(const [h,r] of [[.217,.378],[.321,.315],[.802,.267],[.938,.214],
    [foot-.709,.192],[foot-.557,.214],[foot-.257,.391]]) {
    m.hoop(steel,[0,h,z],r,.018,27)
  }
  for(const k of signs) for(const d of signs) m.at([k*.313,.172,z+.309*d],[-half,0,0],()=>{
    bolt(m,brass,[0,0,0],.049)
  })
  for(let j=0;j<12;j++) {
    m.at([0,foot,z],[0,j*PI/6,0],()=>{
      m.tube(copper,[[0,-.48,.239],[0,-.361,.342],[0,-.244,.462],[0,-.169,.411]],.024,6,9)
      rivet(m,brass,[0,-.458,.249],.018)
    })
  }
}

function vault(g:T.Object3D,winter:boolean) {
  const m=new Detail(), dome=new Detail()
  const span=6.24, rise=winter ? 3.1 : 6.14
  const foot=winter ? 3.971 : 4.532
  const arch=(x:number,angle:number,r:number):P=>[x,foot+(rise+r)*sin(angle),-.71+(7.51+r)*cos(angle)]
  // Laminated steel barrel vault. Both chords are swept; almost the entire
  // web is open, throwing a lace of real three-dimensional shadows.
  for (const x of [-.119,.119]) {
    for (const r of [0,.641]) m.tube(steel,sequence(35,i=>arch(x,i*PI/34,r)),.081,7)
    for (let i=0;i<28;i++) {
      const p=arch(x,i*PI/28,0),q=arch(x,(i+.5)*PI/28,.64),b=arch(x,(i+1)*PI/28,0)
      m.beam(copper,p,q,.067)
      m.beam(copper,q,b,.067)
      if (x>0) m.bead(steel,p,.112,6,3)
    }
  }
  for (let i=0;i<=24;i++) {
    const a=i*PI/24
    m.block(steel,arch(0,a,.75),[span,.077,.111])
    if (!(i%4)) m.block(copper,arch(0,a,-.037),[span,.073,.066])
  }
  for (const d of signs) {
    const z=-.71+d*7.51
    if(d>0) columnCasting(m,z,foot)
    m.block(steel,[0,foot,z],[span,.293,.383])
    m.turn(steel,[0,0,z],[
      [0,.39],[.203,.39],[.313,.297],[.43,.244],[.788,.239],[.832,.26],[.891,.192],
      [foot-.697,.158],[foot-.557,.19],[foot-.512,.233],[foot-.403,.251],[foot-.212,.432],[foot,.464],
    ],d>0 ? 32 : 14)
    for (const h of [.269,.852,foot-.411]) m.disc(brass,[0,h,z],.273,.061,14)
    for (const k of signs) {
      m.beam(steel,[0,foot-1.33,z],[1.428*k,foot,z],.096)
      m.tube(copper,[[0,foot-1.56,z],[.426*k,foot-.781,z],[1.818*k,foot,z]],.063,7,9)
      if(d>0) {
        scroll(m,copper,[.688*k,foot-.378,z],.218,half,k)
        m.block(steel,[1.438*k,foot-.049,z],[.573,.211,.458],.019)
        for(let j=-2;j<=2;j++) rivet(m,copper,[1.436*k+j*.113,foot-.039,z-.23],.027)
      }
    }
    m.beam(steel,[0,foot-1.286,z],arch(0,d<0 ? 2.901 : .24,0),.127)
    m.tube(steel,[[0,3.072,z],[0,3.564,z-.621*d],[0,3.438,z-.85*d]],.038,7,10)
    m.turn(brass,[0,3.127,z-.85*d],[[0,.237],[.084,.189],[.21,.066],[.383,.041]],14)
    m.bead(lamp,[0,3.021,z-.85*d],[.142,.189,.142],12,6)
  }
  m.rod(steel,arch(0,half,0),[0,5.951,-.71],.024)
  m.turn(steel,[0,5.728,-.71],[[0,.389],[.116,.241],[.243,.067]],16)
  m.bead(lamp,[0,5.643,-.71],[.227,.226,.227],14,7)
  const copies=sequence<P>(9,i=>[(i-4)*span,0,0])
  m.mount(g,'iron vault',{},copies)
  for (let i=-1;i<=1;i++) dome.tube(steel,sequence(22,j=>arch(span*i/3,j*PI/21,.713)),.042,5)
  const panel=winter ? iron(0x534e42) : glass
  dome.patch(panel,2,32,(u,v)=>arch((.5-u)*span,v*PI,.796))
  dome.mount(g,'train shed',{},copies)
}

function platformWindows(row:T.Object3D,winter:boolean,finish:T.Material) {
  const m=new Detail(), ashlar=new Masonry(winter ? 'brick' : 'stone',finish)
  const positions=sequence<P>(7,i=>[(i-3)*6.24,0,0])
  for(const [x] of positions) ashlar.wall([x,.021,-.006],5.387,6.459,0,[[0,opening(x) ? 0 : .609,3.581,6.483]])
  ashlar.mount(row)
  // Moulded springing, coloured glazing and concentric ribs of the arch.
  m.patch(matte(0x57636c),40,4,(u,v)=>[-1.844*v*cos(PI*u),6.294+1.844*v*sin(PI*u),.062,.473+.37*v])
  voussoirs(m,trim,[0,6.29,.181],3.658,1.802,.333,19)
  archivolt(m,copper,[0,6.29,.316],3.41,1.691,.141)
  rosette(m,brass,[0,8.266,.47],.126,9)
  for (const r of [.61,1.071,1.538]) m.tube(copper,
    sequence(28,j=>[r*cos(j*PI/27),6.315+r*sin(j*PI/27),.184]),.026,7)
  m.mount(row,'fanlights',{},positions)
  surround(m,trim,[0,3.557,.109],3.514,5.783,.194)
  surround(m,copper,[0,3.557,.178],3.364,5.667,.081,true)
  m.block(trim,[0,.507,.248],[4.27,.178,.519],.031)
  m.block(steel,[0,.613,.319],[4.001,.08,.251],.012)
  for(const k of signs) for(const j of signs) bolt(m,brass,[k*1.579,.468+j*.054,.513],.019)
  m.mount(row,'platform window masonry',{},positions.filter(([x])=>!opening(x)))
  for(let i=0;i<14;i++) {
    const y=.294+.561*i
    m.block(i%2 ? matte(0xd6c6ac) : trim,[0,y,.331],[.978,.546,.176],.027)
  }
  panel(m,trim,copper,[0,1.807,.42],.811,2.649,.068)
  rosette(m,brass,[0,2.636,.474],.216,9)
  m.mount(row,'rusticated arcade piers',{},sequence(6,i=>[(i-2.5)*6.24,0,0]))
}

function hall(s:Stage,winter:boolean) {
  const g=s.fixed, m=new Detail()
  const stone=surface(winter ? 'brick' : 'stone',winter ? 0x9b8973 : 0xd1bfa8)
  for (const k of signs) {
    const row=group(g,0,0,k===-1 ? -12.66 : 8.91,k===-1 ? 0 : PI)
    if(k===1) {
      platformWindows(row,winter,stone)
      for (const j of signs) box(row,stone,3.58,10.93,1.061,29.87*j,4.452,-.536)
    } else box(row,stone,63.32,10.93,1.061,0,4.452,-.536)
    for (let i=-4;i<=4;i++) {
      const x=6.24*i
      const door=k===1 && opening(x)
      if(door) {
        for(const j of signs) box(row,stone,1.33,10.93,1.061,x+2.455*j,4.452,-.536)
        box(row,stone,3.58,6.02,1.061,x,6.907,-.536)
      } else {
        if(k===1) box(row,stone,6.24,10.93,1.061,x,4.452,-.536)
        sash(row,[x,3.56,.054],3.574,5.866,(i+1)%3!==0,Math.abs(i)%4)
        m.block(steel,[x,3.562,.089],[.163,5.96,.139])
        for (let j=-2;j<=2;j++) {
          m.block(steel,[x+j*.723,3.46,.116],[.057,5.771,.157])
          m.block(steel,[x,3.61+j*1.134,.111],[3.604,.079,.143])
        }
      }
      m.block(trim,[x,6.537,.104],[4.43,.257,.376])
      for (let j=-7;j<=7;j++) m.at([x,6.293,.105],[0,0,j*PI/15],()=>{
        if(k===-1 || Math.abs(i)===4) m.block(trim,[0,1.966,.053],[.408,.312,.384])
        m.block(steel,[0,.967,0],[.05,1.806,.14])
      })
      m.block(trim,[x+3.11,4.155,.132],[.916,9.484,.461])
      m.block(trim,[x+3.11,8.74,.216],[1.262,.606,.51])
      m.block(steel,[x,8.992,.321],[6.25,.225,.287])
      m.block(trim,[x,9.394,.368],[6.269,.372,.646])
      if (k===1 && !door && Math.abs(i)<3) {
        m.block(brass,[x,1.946,.237],[1.298,1.91,.114])
        m.print(i%2 ? plates.advert : plates.board,[x,1.946,.301],1.214,1.824)
        surround(m,steel,[x,1.946,.296],1.206,1.816,.074)
      }
    }
    m.mount(row,'arcades')
  }
}

function signsAndClock(m:Detail,winter:boolean) {
  const title=winter ? plates.west : plates.station
  m.block(steel,[1.051,3.776,-1.819],[5.314,.95,.163],.029)
  m.block(brass,[1.051,3.776,-1.731],[5.258,.852,.041])
  m.print(title,[1.051,3.776,-1.705],5.152,.786)
  surround(m,brass,[1.051,3.776,-1.704],5.149,.777,.083)
  for(const x of [-1.184,3.272]) m.rod(steel,[x,4.206,-1.82],[x,winter ? 7.187 : 10.526,-1.82],.032)
  for(const k of signs) {
    const x=6.239*k
    m.block(steel,[x,3.55,-1.81],[1.939,1.056,.129])
    m.print(k===1 ? plates.four : plates.seven,[x,3.55,-1.729],1.851,.934)
    surround(m,brass,[x,3.55,-1.727],1.839,.926,.062)
    for (const d of signs) m.rod(steel,[x+.733*d,4.053,-1.81],[x+.733*d,winter ? 7.14 : 10.5,-1.81],.02)
  }
  m.at([4.323,3.284,-1.312],[0,-.752,0],()=>{
    m.rod(steel,[0,.716,0],[0,winter ? 3.917 : 7.382,0],.041)
    m.at([0,0,0],[half,0,0],()=>{
      m.turn(steel,[0,0,0],[[-.176,.62],[-.129,.744],[-.077,.765],[.153,.736],[.203,.676]],40)
      m.hoop(brass,[0,.186,0],.696,.033,38)
    })
    m.dial(plates.clock,[0,0,.209],.649)
    for(let j=0;j<60;j++) {
      const a=j*PI/30
      m.at([0,0,.214],[0,0,a],()=>{
        m.block(black,[0,.544,0],[j%5 ? .009 : .017,j%5 ? .033 : .079,.011],.003)
        if (j%5===0) rivet(m,brass,[0,.708,.001],.019)
      })
    }
    m.beam(black,[0,.082,.222],winter ? [0,-.367,.222] : [.374,-.144,.222],.031)
    m.beam(black,[0,-.093,.224],[-.134,.467,.224],.023)
    m.bead(brass,[0,0,.252],.047)
  })
}

function holidays(s:Stage,m:Detail) {
  const green=matte(0x25412b), red=paint('lacquer',0x9b1719)
  for(const x of [-12.48,-6.24,0,6.24,12.48]) {
    m.at([x,2.857,6.441],[0,PI,0],()=>{
      m.at([0,0,0],[half,0,0],()=>m.hoop(green,[0,0,0],.386,.098,24))
      for(let i=0;i<20;i++) {
        const a=tau*i/20
        m.bead(i%3 ? red : lamp,[.393*sin(a),.393*cos(a),.093],.037,6,3)
        m.bead(green,[.468*sin(a),.468*cos(a),.049],[.072,.108,.076],6,3)
      }
      for(const k of signs) m.beam(red,[0,-.382,.188],[k*.176,-.673,.189],.106,.033)
    })
  }
  const rand=random(2677)
  for(const x of [-19,-6.09,7.51,19.41]) {
    m.block(matte(0xe3eef8),[x,.084,7.778],[3.641,.271,1.496],.112)
    for(let i=0;i<11;i++) {
      m.bead(matte(0xeeeefa),[x+rand()*2.66-1.33,.043,7.23+rand()*.632],
        [.47+rand()*.25,.149+rand()*.296,.42+rand()*.317],12,5)
    }
    s.block(x,7.579,4.12,1.963)
  }
}

export function terminal(s:Stage) {
  const g=s.fixed,m=new Detail(),winter=s.id==='winter'
  s.bounds=[-27,27,-1.841,24.56]
  box(g,surface('pavement'),76,1.122,10.96,0,-.56,3.348)
  plane(g,surface(winter ? 'snow' : 'garage'),140,92,0,-1.01,0,true)
  railway(s,false)
  vault(g,winter)
  hall(s,winter)
  signsAndClock(m,winter)
  for (let i=-17;i<=17;i++) {
    m.block(trim,[i*1.61,.006,-1.929],[1.597,.035,.314])
    m.block(steel,[i*1.611,.007,-1.668],[1.598,.011,.067])
    if (!(i%2)) stain(g,[i*1.578,.007,-.966],3.379,1.52,'dust',.37)
  }
  for(const x of [-17,-10,9.8,16.2]) {
    settee(s,m,x,4.878)
    s.block(x,4.444,1.494,.173)
    m.block(steel,[x,1.809,4.444],[1.47,1.974,.144],.018)
    m.print(x>0 ? plates.board : plates.advert,[x,1.825,4.527],1.173,1.811)
    for(const k of signs) m.block(steel,[x+.563*k,1.18,4.437],[.087,2.356,.135])
  }
  settee(s,m,winter ? -5.119 : .622,.062)
  trolley(s,m,4.45,.634)
  trolley(s,m,-7.9,1.884)
  valise(m,[2.404,0,.117],.354,0x7c2d1b)
  s.block(2.404,.117,.814,.534)
  if(winter) holidays(s,m)
  else m.at([-.138,.483,.078],[-half,0,.214],()=>m.print(plates.paper,[0,0,0],.343,.521))
  for (let i=-4;i<=4;i++) s.block(i*6.24,6.8,.796,.796)
  for(const k of signs) {
    trolley(s,m,k*23.9,13.747)
    for(const x of [4.962,8.177,16.106]) {
      settee(s,m,k*x,14.63)
      settee(s,m,k*x,18.577)
    }
    s.block(26.81*k,-2.098,.573,.581)
  }
  m.mount(g,'platform')
  concourse(s,winter)
  arrivalHall(s,winter)
  spark(g,0,5.631,-.72,0xffbd73,1.613,.34)
  s.practical('Platform pendant', {
    at: [0,5.643,-.71], aim: [0,.32,1.54], color: 0xffcf88, intensity: 64, range: 13,
  })
  for(const k of signs) s.lightAt(k*6.24,3.021,5.95,0xffb667,12,7)
}
