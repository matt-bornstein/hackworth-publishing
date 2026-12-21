import { paint } from '../../furniture/finishes'
import { oval, sequence, signs, tau } from '../../furniture/workshop'
import { actor, alternate, pace } from '../acting'
import { water } from '../atmosphere'
import { black, brass, Detail, iron, lamp, matte, nickel } from '../boroughs/detail'
import { barrel, crate } from '../boroughs/freight'
import { Masonry } from '../boroughs/masonry'
import { creek, railbed } from '../boroughs/rail'
import { board, bolt, rivet } from '../boroughs/relief'
import type { Stage } from '../stage'
import { box, group, half, PI, plane, sign, surface } from '../workshop'
import { hat } from './millinery'

const { sin,cos }=Math
const ironwork=iron(0x465453), rust=iron(0x744331), tar=iron(0x332b26)
const rope=paint('batiste',0xba9e6e), timber=paint('veneer',0x7a573d)
const {center}=creek

function scow(s:Stage) {
  const hull=group(s.live,center,-1.337,20.451),m=new Detail()
  hull.name='The Flushing scow'
  m.mould(tar,[0,0,0],[[-.41,oval(4.58,15.09,.631)],[.831,oval(4.919,15.762,.899)],
    [1.081,oval(4.989,15.873,.901)]])
  m.outline(rust,[0,1.073,0],oval(4.983,15.86,.894,7),.086,7)
  for (let i=-16;i<=16;i++) {
    const z=.439*i
    m.block(timber,[0,1.114,z],[4.674,.071,.432],.018)
  }
  for(const d of signs) {
    m.block(tar,[2.319*d,1.368,0],[.112,.426,14.422])
    for(let j=-4;j<=4;j++) {
      const z=j*1.594
      m.at([2.509*d,.768,z],[0,0,half],()=>m.hoop(black,[0,0,0],.329,.072,17))
      m.rod(rope,[2.51*d,1.101,z],[2.337*d,1.567,z],.026)
    }
    m.block(ironwork,[1.876*d,1.687,.983],[.126,1.087,8.363])
    for(let i=-4;i<=4;i++) m.block(rust,[1.966*d,1.716,.989+i],[.099,1.171,.113])
    for(let i=0;i<3;i++) crate(m,[d*1.297,1.154,-5.978+i*.823],.821)
    barrel(m,[d*.813,1.155,6.424])
  }
  for(let j=0;j<8;j++) for (let i=-2;i<=2;i++) {
    const tint=matte((i+j)%2 ? 0x5d564d : 0x524c44)
    m.bead(tint,[.663*i,1.917,j*.931-2.364],[.632,.451+.19*sin(i+j),.923],9,6)
  }
  m.block(rust,[0,1.567,-6.912],[1.438,.823,.094],.024)
  sign(hull,'FLUSHING',1.31,.34,0,1.621,-6.86)
  m.mount(hull,'scow moored by the drawbridge')
  s.company.push(()=>{
    actor(s,'guest',0,-5.336,[-1.3,-5.07],alternate(3.1,'reach','idle'),
      {name:'A lighterman at the bow',parent:hull,y:1.156,color:'#635545',fit:hat(s,'cloth',0x4e524f)})
  })
  s.script?.details.push(t=>{
    hull.position.y=-1.337+.059*sin(.829*t)
    hull.rotation.x=.011*cos(t*.577)
  })
}

function mooring(m:Detail) {
  m.block(tar,[0,.057,0],[.709,.127,.648],.023,.067)
  for (const k of signs) {
    m.turn(ironwork,[k*.172,.109,0],[[0,.128],[.094,.129],[.269,.103],[.32,.147],[.368,.143]],18)
    for (const d of signs) m.at([k*.289,.121,d*.256],[-half,0,0],()=>bolt(m,nickel,[0,0,0],.031))
  }
  m.tube(rope,sequence(128,i=>{
    const a=i*.182
    return [.332*sin(a),.144+i*.0021,.156*cos(a)]
  }),.033,9,0,false,.126)
  m.tube(rope,sequence(141,i=>{
    const a=i*.216,r=.08+.00178*i
    return [r*cos(a),.043,.733+r*sin(a)]
  }),.026,9,0,false,.103)
}

function wharves(s:Stage) {
  const m=new Detail(),ashlar=new Masonry('gray',surface('gray',0xa29e94))
  for(const k of signs) {
    const x=center+7.5*k
    box(s.fixed,surface('gray'),.699,2.452,176,x+k*.333,-1.198,0)
    ashlar.wall([x-k*.019,-1.593,.76],52,1.639,-k*half)
    for(let i=-42;i<=42;i++) {
      const z=i*2.049
      if (Math.abs(i)<=2 || i===-7 || i===-8) continue
      m.block(timber,[x-.225*k,-.742,z],[.219,2.11,.327],.043)
      m.block(ironwork,[x-.225*k,.267,z],[.251,.124,.356],.012)
      for(const h of [-.664,-.299,.083]) m.block(tar,[x-.225*k,h,z],[.278,.061,.362])
      m.block(ironwork,[x+.219*k,.543,z],[.121,1.076,.133],.008)
      for(const h of [.342,.898]) {
        m.block(rust,[x+.22*k,h,z],[.103,.072,2.049],.011)
        if(Math.abs(i)<10) m.at([x+.284*k,h,z],[0,k*half,0],()=>rivet(m,nickel,[0,0,0],.028))
      }
    }
    for(const z of [-6.276,8.062,12.939]) {
      const u=x+.887*k
      m.at([u,0,z],[0,k*half,0],()=>mooring(m))
      s.block(u+.334*k,z,1.514,.736)
    }
  }
  ashlar.mount(s.fixed)
  m.mount(s.fixed,'tarry bulkheads and paired mooring bitts')
  // Continuous along both banks, except where the bridge deck bears on
  // the abutments. Leave the water itself strictly outside the walk.
  s.block(center,-8.422,15.673,8.974)
  s.block(center,10.113,15.673,12.351)
  for (const k of signs) s.block(center,4.116*k,16.93,.562)
}

function drawbridge(s:Stage) {
  const lifts=s.id==='ashes'
  const m=new Detail(),towers=new Detail(),g=group(s.fixed,center,0,0)
  const deck=lifts?group(s.live,center):g
  if(lifts) {
    deck.name='The road and railway lift spans'
    plane(deck,surface('drive',0x9b9695),creek.half*2,8.63,0,0,0,true)
    railbed(group(deck,0,0,-15),creek.half)
    const floor=s.heightAt
    s.heightAt=(x,z)=>Math.abs(x-center)<creek.half&&Math.abs(z)<4.3?deck.position.y:floor(x,z)
  }
  box(deck,surface('weathered',0xb5a78a),16.841,.657,8.604,0,-.339,0)
  box(deck,surface('metal'),16.796,.58,3.667,0,-.302,-15)
  for(const side of signs) {
    const z=4.177*side
    m.at([0,0,z],[0,side>0 ? PI : 0,0],()=>{
      for(const h of [-.528,-.111,.097,.983]) {
        m.block(ironwork,[0,h,0],[16.84,.136,.247],.017)
        if(h<0) m.block(tar,[0,h-.013,.114],[16.86,.047,.089])
      }
      for(let i=-14;i<=14;i++) {
        const x=.582*i
        m.block(ironwork,[x,.526,0],[.081,.977,.076],.007)
        m.block(rust,[x,.148,.041],[.165,.144,.123],.018)
        for(const d of signs) rivet(m,nickel,[x+d*.041,.154,.103],.016)
        if(i!==14) {
          const a=i%2 ? .221 : .819
          m.beam(ironwork,[x,a,.047],[x+.582,1.04-a,.047],.054,.036,.004)
        }
      }
    })
    towers.at([0,0,z],[0,side>0 ? PI : 0,0],()=>{
      const m=towers
      for(const k of signs) {
        const x=k*7.042
        m.block(ironwork,[x,3.267,0],[.442,7.311,.351],.021)
        m.beam(ironwork,[x,.07,0],[k*3.439,6.681,0],.271,.279)
        m.beam(rust,[k*3.371,6.722,0],[0,.136,0],.187,.113)
        m.block(steelPlate,[x,1.795,.216],[.571,.641,.122],.038)
        m.at([x,1.795,.288],[half,0,0],()=>{
          m.disc(tar,[0,0,0],.236,.086,28)
          m.hoop(nickel,[0,.043,0],.206,.019,32)
          m.disc(brass,[0,.093,0],.128,.117,14)
          for (let j=0;j<10;j++) m.bead(rust,[.172*sin(j*tau/10),.063,.172*cos(j*tau/10)],.026)
        })
        for (let j=0;j<9;j++) {
          const h=1.194+j*.591
          m.block(rust,[x,h,.196],[.568,.172,.061],.012)
          for (const d of signs) bolt(m,nickel,[x+d*.199,h,.233],.031)
        }
        m.at([x,7.217,0],[half,0,0],()=>{
          m.hoop(tar,[0,0,0],.532,.063,32)
          m.hoop(ironwork,[0,.039,0],.474,.043,32)
          m.disc(ironwork,[0,.052,0],.169,.411,16)
          for(let j=0;j<10;j++) m.rod(ironwork,[0,.05,0],[.497*sin(j*tau/10),.05,.497*cos(j*tau/10)],.035)
        })
        if(!lifts)m.rod(black,[x,7.751,0],[0,1.117,0],.035)
        m.bead(lamp,[x,6.184,.413],.134,14,7)
        m.rod(tar,[x,6.468,.141],[x,6.274,.408],.036)
      }
      m.block(ironwork,[0,6.788,0],[14.474,.27,.312])
    })
    const v=side*7.042
    towers.block(ironwork,[v,6.711,0],[.279,.318,8.576])
    towers.beam(ironwork,[v,5.031,4.161],[v,6.606,2.618],.137)
    towers.beam(ironwork,[v,5.031,-4.161],[v,6.606,-2.618],.137)
    if(lifts) {
      for(const k of signs) {
        const z=-15+k*2.207
        towers.block(ironwork,[v,3.267,z],[.41,7.311,.32],.019)
        towers.beam(ironwork,[v,.07,z],[v*.48,6.641,z],.109)
        towers.at([v,7.217,z],[half,0,0],()=>{
          towers.hoop(tar,[0,0,0],.48,.061,30)
          towers.disc(nickel,[0,0,0],.19,.37,18)
          for(let i=0;i<8;i++)towers.rod(ironwork,[0,0,0],[.452*sin(i*tau/8),0,.452*cos(i*tau/8)],.03)
        })
      }
      towers.beam(ironwork,[v,6.771,-17.406],[v,6.771,-12.594],.299)
    }
    for(let j=-3;j<=3;j++) {
      const x=side*(6.281+j*.111)
      m.block(rust,[x,.027,0],[.082,.036,7.876],.006)
    }
    // Separate riveted plate girder bridge beneath the passing train.
    m.at([0,.158,-15+side*1.982],[0,side>0 ? 0 : PI,0],()=>{
      m.block(tar,[0,0,0],[16.444,1.264,.118])
      for(const d of signs) m.block(steelPlate,[0,d*.639,0],[16.544,.093,.261])
      for(let i=-9;i<=9;i++) {
        const x=i*.866
        m.block(ironwork,[x,0,.092],[.114,1.214,.124])
        for(let j=-3;j<=3;j++) rivet(m,rust,[x,j*.174,.163],.024)
      }
    })
  }
  towers.mount(g,'creek bridge towers and sheaves')
  m.mount(deck,'the two creek bridges')
  for(const x of [-6.612,6.612]) {
    m.at([x,.014,0],[0,half,0],()=>board(m,timber,8.07,.117,.042,x))
  }
  m.mount(deck,'timber bridge ends')
  if(s.late) s.lightAt(center-7,6.19,3.778,0xffcf77,17,8.7)
}

const steelPlate=iron(0x596057)

export function ashCreek(s:Stage) {
  water(s,center,-1.337,0,15.807,178)
  wharves(s)
  drawbridge(s)
  scow(s)
  s.company.push(()=>{
    actor(s,'guest',0,0,0,pace([43.513,6.426],[43.513,12.776],[53.5,15.01],'reach',5.72,3.16),
      {name:'A dock hand signaling the scow',color:'#625f52',fit:hat(s,'cloth',0x514332)})
    actor(s,'guest',62.344,-3.66,[52.901,-1.671],alternate(4.81,'talk','idle'),
      {name:'The bridge tender',color:'#485359',fit:hat(s,'uniform',0x344344)})
  })
}
