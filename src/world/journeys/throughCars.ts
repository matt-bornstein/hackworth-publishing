import { chair, table } from '../../furniture/tables'
import { paint } from '../../furniture/finishes'
import { oval, signs, tau, type P } from '../../furniture/workshop'
import { actor, alternate, linen, navy, pace } from '../acting'
import { camera, gladstone, parcel, picnic, rug, teacup } from '../boroughs/belongings'
import { coffeeUrn, deskBell, lampShade, paperbacks, seltzer } from '../boroughs/counters'
import { black, brass, Detail, iron, lamp, nickel, plates, trim } from '../boroughs/detail'
import { bolt, hinge, panel, rivet, rosette, scroll, surround } from '../boroughs/relief'
import { valise } from '../boroughs/terminal'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, plane, put, sign, surface } from '../workshop'
import { hat } from './millinery'

const oak = paint('veneer',0x844623), walnut = paint('veneer',0x472415)
const bronze = iron(0x493931), pine = iron(0x24463b), hide = paint('batiste',0x372925)
const china = paint('lacquer',0xffefd2)
export const carriagePitch = 17.6
const { cos, sin } = Math

function vestibules(s: Stage) {
  // All five openings have actual jambs. The outer ends are a closed door
  // in the express car and a protected observation platform in the other.
  for (const [z,k,title] of [
    [-7.94,1,'REFRESHMENTS'], [7.94,-1,'EXPRESS'],
    [-carriagePitch+7.94,-1,'DAY COACH'], [carriagePitch-7.94,1,'DAY COACH'],
    [-carriagePitch-7.94,1,'OBSERVATION'],
  ] as const) {
    const g=group(s.fixed,0,0,z,k>0 ? 0 : PI),m=new Detail()
    for (const d of signs) {
      const x=1.149*d
      box(g,surface('panel'),1.11,3.32,.184,x,1.596,0)
      panel(m,oak,walnut,[x,.523,.094],.861,.776,.081)
      surround(m,brass,[x,.523,.139],.672,.583,.017,true)
      m.block(walnut,[x,1.61,.108],[.842,1.216,.041])
      m.print(d<0 ? plates.advert : plates.tattle,[x,1.61,.132],.769,1.139)
      surround(m,brass,[x,1.61,.131],.761,1.141,.063)
      m.block(oak,[.601*d,1.226,.074],[.124,2.452,.173],.014)
      for (const y of [.259,1.175,2.048]) hinge(m,brass,[d*.607,y,.164],.133)
      m.tube(brass,[[d*.638,.821,.162],[d*.639,.905,.247],[d*.639,1.547,.247],[d*.638,1.606,.162]],.017,10,15)
      rosette(m,oak,[x,2.506,.113],.171)
    }
    box(g,surface('panel'),1.24,.926,.183,0,2.856,0)
    m.block(oak,[0,2.391,.113],[1.309,.119,.128],.02)
    m.block(pine,[0,2.551,.116],[1.096,.208,.044],.013)
    sign(g,title,.986,.165,0,2.553,.141)
    m.mount(g,'open vestibule doors')
  }
  const m=new Detail()
  for (const k of signs) {
    const z=k*carriagePitch/2
    box(s.fixed,surface('metal',0x756d5e),1.32,.112,1.61,0,-.053,z)
    m.block(black,[0,2.447,z],[1.442,.164,1.663])
    for (const d of signs) {
      s.block(d*1.126,z,1.21,2.056)
      // Concertina canvas bellows with raised metal frames at each fold.
      m.patch(hide,56,9,(u,v)=>{
        const fold=.5+.5*cos(tau*7*u)
        return [d*(.609+.124*fold),2.423*v,z+(u-.5)*1.656,.96-.47*fold,u*4,v*4]
      },false,d<0)
      for(let i=0;i<8;i++) {
        const v=z+(i-3.5)*.232
        m.block(bronze,[.605*d,1.208,v],[.036,2.391,.04],.007)
        m.block(bronze,[0,2.33,v],[1.216,.068,.051],.007)
        for(const y of [.151,1.016,2.208]) m.bead(nickel,[.586*d,y,v],.017)
      }
      m.rod(brass,[.548*d,.966,z-.841],[.548*d,.966,z+.841],.022)
    }
    for(let j=-7;j<=7;j++) {
      m.block(j===0 ? brass : bronze,[0,.009,z+.106*j],[1.18,.017,.037],.005)
      for(const d of signs) m.at([.523*d,.019,z+.106*j],[-half,0,0],()=>bolt(m,nickel,[0,0,0],.013))
    }
  }
  m.mount(s.fixed,'tread plates and folded leather diaphragms')
}

function observation(s:Stage) {
  const end=-carriagePitch-8,g=group(s.fixed,0,0,end),m=new Detail()
  const canvas=paint('batiste',0xe4c797)
  box(g,surface('weathered'),3.24,.188,1.864,0,-.094,-.932)
  box(g,surface('panel'),3.42,.16,2.137,0,2.735,-1.027)
  for(const k of signs) {
    s.block(1.128*k,end+.043,1.224,.341)
    m.turn(pine,[1.493*k,0,-1.714],[[0,.11],[.19,.106],[.28,.063],[2.377,.064],[2.563,.161],[2.681,.159]],14)
    for(const y of [.126,1.02,1.126,2.398]) m.hoop(brass,[k*1.493,y,-1.714],.087,.014)
    m.beam(pine,[k*1.493,1.96,-1.714],[k*.973,2.679,-1.714],.053)
    m.at([1.526*k,0,-.853],[0,-half*k,0],()=>{
      for(let j=-4;j<=4;j++) m.turn(pine,[.19*j,0,0],[[0,.033],[.269,.026],[.305,.041],[.321,.029],[1.122,.022]],10)
      for(const y of [.123,1.079]) m.block(pine,[0,y,0],[1.678,.082,.086],.014)
      m.rod(brass,[-.871,1.131,0],[.871,1.131,0],.034)
    })
  }
  for(let j=-8;j<=8;j++) {
    const x=j*.174
    m.block(pine,[x,.539,-1.743],[.031,1.065,.034],.005)
    scroll(m,bronze,[x,.84,-1.72],.074,half,j%2 ? 1 : -1)
    rivet(m,nickel,[x,.293,-1.685],.013)
  }
  for(const y of [.046,.291,.637,1.029]) m.block(pine,[0,y,-1.732],[3.147,.063,.078],.008)
  m.rod(brass,[-1.465,1.086,-1.732],[1.465,1.086,-1.732],.04,.04,16)
  // The folding chair in the open vestibule on the Louisville journey.
  m.at([-.966,0,-.973],[0,-.26,0],()=>{
    for(const d of signs) {
      const x=d*.261
      m.beam(oak,[x,0,.296],[x,.946,-.294],.041,.044,.004)
      m.beam(oak,[x,0,-.271],[x,.507,.264],.038,.039,.006)
      m.at([x,.286,.021],[0,d*half,0],()=>bolt(m,brass,[0,0,0],.029))
    }
    m.patch(canvas,18,4,(u,v)=>[(u-.5)*.534,.451-.033*sin(PI*u),.26-.429*v,.88+.11*cos(PI*u*8),u,v])
    for(const d of signs) m.patch(canvas,18,4,(u,v)=>[(u-.5)*.532,.673+.246*v,
      -.153-.14*v-.047*sin(PI*u)+d*.008,.83+.116*cos(PI*u*8),u,v],false,d<0)
    if (s.id==='train') m.at([.021,.423,.016],[0,.111,0],()=>gladstone(m))
    else m.at([-.044,.426,.032],[-half,0,-.221],()=>m.print(plates.ticket,[0,0,0],.092,.151))
  })
  s.block(-.966,end-.973,.706,.756)
  m.mount(g,'observation platform and folding chair')
}

function readingLights(s:Stage) {
  const m=new Detail(), points:P[]=[]
  m.rod(bronze,[0,2.711,0],[0,3.21,0],.029)
  m.turn(brass,[0,2.675,0],[[0,.224],[.032,.241],[.053,.228],[.128,.072],[.167,.061],[.19,.023]],32)
  m.turn(lamp,[0,2.675,0],[[-.219,.057],[-.195,.122],[-.112,.186],[-.041,.199],[0,.191]],32)
  m.hoop(brass,[0,2.624,0],.203,.012,28)
  for (let i=0;i<6;i++) m.at([0,2.469,0],[0,i*PI/3,0],()=>{
    m.tube(brass,[[0,0,0],[.116,.007,0],[.2,.087,0],[.214,.203,0]],.008,8,12)
  })
  for(const k of signs) for(let i=-2;i<=2;i++) {
    const z=carriagePitch*k+3.119*i
    points.push([0,0,z])
    if(i%2===0) s.lightAt(0,2.483,z,0xffd392,5.6,5.64)
  }
  m.mount(s.fixed,'opal-glass reading lights',{},points)
}

function buffet(s:Stage) {
  const m=new Detail(), z=-carriagePitch+3.99
  m.at([1.144,0,z],[0,-half,0],()=>{
    m.block(walnut,[0,.477,0],[3.573,.954,.609],.032)
    for(let j=-2;j<=2;j++) {
      panel(m,oak,walnut,[.693*j,.482,.316],.624,.737,.052)
      m.tube(brass,[[.693*j-.076,.673,.341],[.693*j,.673,.415],[.693*j+.076,.673,.341]],.013,8,12)
    }
    m.block(paint('alabaster',0xf2deb4),[0,.991,0],[3.664,.081,.72],.016)
    m.block(brass,[0,.982,.366],[3.642,.018,.014])
    for(const x of [-1.396,-.884]) m.at([x,1.032,-.057],[0,0,0],()=>coffeeUrn(m))
    for(let j=0;j<5;j++) {
      teacup(m,[j*.233-.541,1.034,.196])
      m.at([j*.218-.541,1.036,-.094],[0,.091*j,0],()=>seltzer(m,j%2 ? 0x387a66 : 0x458493))
    }
    for(let i=0;i<7;i++) m.disc(china,[.746,1.048+.026*i,-.053],.174,.026)
    m.at([1.284,1.036,-.089],[0,.072,0],()=>picnic(m))
    m.at([1.536,1.032,.233],[0,0,0],()=>deskBell(m))
  })
  s.block(1.144,z,.812,3.678)
  m.mount(s.fixed,'coffee and seltzer service')
}

function refreshmentCar(s: Stage) {
  const m=new Detail(),linenColor=paint('damask',s.id==='train' ? 0xc1a968 : 0x588773)
  const x=-.938
  for(let i=-1;i<=1;i++) {
    const z=-carriagePitch+i*4.063
    put(s.fixed,table('cafe'),x,0,z)
    s.block(x,z,.968,.993)
    contact(s.fixed,x,0,z,1.557,1.462)
    for(const d of signs) {
      put(s.fixed,chair(),x,0,z+.796*d,d>0 ? PI : 0)
      s.block(x,z+.796*d,.52,.514)
      const v=z+.236*d
      m.disc(china,[x,.767,v],.143,.014)
      m.hoop(brass,[x,.778,v],.122,.002)
      m.block(linenColor,[x,.786,v],[.129,.017,.177],.005)
      teacup(m,[x+.229*d,.763,v])
      m.rod(nickel,[x-.199*d,.781,v+.091],[x-.199*d,.781,v-.091],.005)
      m.bead(nickel,[x-.199*d,.783,v+.091],[.019,.007,.032],12,6)
    }
    if(!i) m.at([x-.177,.764,z],[0,.752,0],()=>camera(m))
    else {
      m.at([x,.763,z],[0,.124*i,0],()=>seltzer(m,0x346f65))
      m.at([x-.197,.763,z],[0,.12,0],()=>{
        m.block(walnut,[0,.018,0],[.131,.029,.083],.006)
        m.block(trim,[0,.126,0],[.128,.214,.011])
        for(const k of signs) m.at([0,.126,k*.008],[0,k>0 ? 0 : PI,0],()=>m.print(plates.menu,[0,0,0],.127,.213))
      })
    }
  }
  m.mount(s.fixed,'monogrammed dining service')
  const carpet=surface('rug',s.id==='train' ? 0x994f43 : 0x6f864d)
  plane(s.fixed,carpet,.826,15.84,0,.004,-carriagePitch,true)
  buffet(s)
}

function express(s: Stage) {
  const m=new Detail(), green=paint('lacquer',0x325141)
  const canvas=paint('batiste',0xbca06f)
  // A working sorter's desk with sloped mail slots. The labels, wax seals
  // and curved envelopes face out toward the car's clear central lane.
  m.at([1.057,0,carriagePitch-2.76],[0,-half,0],()=>{
    m.block(walnut,[0,.494,.003],[4.219,.073,.691],.009)
    m.block(oak,[0,.933,0],[4.343,.097,.729],.018)
    for (let j=-2;j<=2;j++) {
      m.block(walnut,[j*1.032,.468,0],[.104,.938,.606],.016)
      if(j!==2) panel(m,oak,walnut,[j*1.032+.516,.722,.297],.914,.31,.038)
    }
    m.block(walnut,[0,1.521,-.269],[4.131,1.105,.046])
    for(let j=0;j<=4;j++) m.block(oak,[0,1.02+.245*j,-.107],[4.16,.033,.328],.004)
    for(let i=-6;i<=6;i++) {
      m.block(oak,[i*.337,1.508,-.104],[.029,.976,.313],.004)
      if (i===6) continue
      for(let j=0;j<4;j++) {
        const x=i*.337+.168, y=1.018+j*.245
        m.block(brass,[x,y,.061],[.102,.048,.012],.005)
        m.block(trim,[x,y,.069],[.087,.026,.004])
        if((i+j*3)%5===0) continue
        const n=(i*i+j)%4+1
        for(let a=0;a<n;a++) {
          m.at([x,y+.039+a*.042,-.072],[.087,(a+j)*.059,0],()=>{
            m.block(a%2 ? trim : china,[0,0,0],[.236,.037,.188],.003)
            m.block(canvas,[0,0,0],[.04,.04,.193])
          })
        }
      }
    }
    m.at([1.381,.984,.227],[0,.225,0],()=>paperbacks(m,3))
    m.at([-1.528,.984,.216],[0,-.094,0],()=>lampShade(m))
    m.at([.149,.994,.211],[-half,0,.033],()=>m.print(plates.ticket,[0,0,0],.291,.192))
    m.rod(black,[-.293,1.004,.098],[-.152,1.004,.277],.008)
  })
  s.block(1.057,carriagePitch-2.76,.873,4.36)
  for(const [x,z,d] of [[-1.067,11.844,1],[1.067,21.393,-1]]) {
    m.at([x,0,z],[0,d*half,0],()=>{
      for(const k of signs) for (const j of signs) {
        m.turn(green,[1.369*k,0,.312*j],[[0,.063],[.094,.067],[.166,.037],[1.823,.037],[1.872,.052]],12)
        m.bead(brass,[1.369*k,1.899,.312*j],.047)
      }
      for(const y of [.124,.809,1.472]) {
        m.block(oak,[0,y,0],[2.838,.082,.721],.014)
        m.block(brass,[0,y+.091,.326],[2.749,.033,.041])
        for(const k of signs) m.beam(green,[1.369*k,y+.342,-.312],[1.369*k,y,.312],.041)
      }
      for(let j=-1;j<=1;j++) {
        const u=.88*j
        valise(m,[u,.168,-.014],.121*j,j===1 ? 0x70382a : 0x896127)
        if (!j) m.at([0,.447,.024],[0,.106*d,0],()=>rug(m,0x304553))
        m.at([u,.857,-.028],[0,-.106*j,0],()=>parcel(m,.58+.09*j,.182+.065*(j+1),.444))
        m.at([u,1.517,-.113],[0,.042*j,0],()=>gladstone(m,j===d ? 0x353028 : 0x753627))
      }
    })
    s.block(x,z,.841,2.918)
  }
  for(const [i,z] of [17.71,18.5,19.25].entries()) {
    const x=-1.11+.052*sin(z)
    m.mould(canvas,[x,0,z],[
      [0,oval(.442,.562,.139)],[.16,oval(.638,.718,.286)],
      [.452,oval(.613,.651,.241)],[.747,oval(.196,.171,.074)],[.908,oval(.347,.242,.078)],
    ])
    for(let j=0;j<4;j++) m.hoop(walnut,[x,.741+.012*j,z],.102,.007)
    m.at([x+.312,.339,z],[0,half,-.079*i],()=>m.print(plates.ticket,[0,0,0],.187,.244))
  }
  s.block(-1.089,18.49,.755,2.37)
  m.mount(s.fixed,'the railway express and mail desk')
}

function passengers(s:Stage) {
  const hot=s.id==='train'
  actor(s,'guest',0,0,0,pace([.037,2.678],[.037,7.339],[1.02,3.244],hot ? 'talk' : 'reach',5.3,1.42),
    {name:hot ? 'The Long Island conductor' : 'The brakeman',prop:'letter',color:navy,fit:hat(s,'uniform',0x253149)})
  actor(s,'guest',1.064,-5.388,PI,hot ? 'sitTalk' : 'read',
    {name:hot ? 'A commuter from Queens' : 'A travelling salesman',color:'#ad8962',fit:hat(s,'straw',0x662137)})
  actor(s,'lady',-1.064,-5.388,2.87,'sit',
    {name:'A passenger at the window',color:hot ? '#88a189' : '#632539',fit:hat(s,'cloche',hot ? 0xc07b53 : 0x674644)})
  actor(s,'guest',-1.064,5.212,PI,'read',{name:'A man with his newspaper',color:'#706559'})
  actor(s,'lady',1.064,5.212,-2.83,'sitTalk',{name:'A passenger with a folded parasol',color:'#b2675e',delay:3.76})
  actor(s,'guest',-.938,-carriagePitch-.796,0,'sitTalk',
    {name:'The travelling photographer',color:'#677884',fit:hat(s,'cloth',0x6b5541)})
  actor(s,'lady',-.938,-carriagePitch+.796,PI,'sit',{name:'His travelling companion',color:'#885b70'})
  actor(s,'guest',0,0,0,pace([.427,-23.04],[.427,-15.94],[-.938,-17.6],'reach',3.14,1.7),
    {name:'The dining-car steward',color:linen})
  actor(s,'lady',-.938,-12.741,PI,'read',{name:'A lady taking tea',color:'#a2764c',delay:2.36})
  actor(s,'guest',.221,14.928,half,alternate(1.317,'reach','idle'),
    {name:'The mail sorter',prop:'letter',color:'#555848',fit:hat(s,'cloth',0x565640)})
  actor(s,'guest',0,0,0,pace([.079,18.142],[.079,22.576],[1.04,21.01],'reach',3.62,4.3),
    {name:'The express messenger',color:'#4d3a35',fit:hat(s,'uniform',0x593b2c)})
}

export function throughCars(s:Stage) {
  vestibules(s)
  observation(s)
  readingLights(s)
  refreshmentCar(s)
  express(s)
  s.company.push(()=>passengers(s))
  if (s.id==='train') s.hideaway(-.879,23.816,half)
  else s.hideaway(.879,-23.99,-half)
}
