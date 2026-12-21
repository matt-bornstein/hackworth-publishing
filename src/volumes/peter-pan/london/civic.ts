import type { Group } from 'three'
import { chair, desk } from '../../../furniture'
import { brass, ebony, gilt, ivory, mahogany, tone } from '../../../furniture/finishes'
import { garland, leaf, rosette } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { tickerWaste } from '../../../world/interiors/collections/keepsakes'
import { exchange } from '../../../world/interiors/collections/offices'
import { bentwoodRack, consoleTable, floor, mounted } from '../../../world/interiors/collections/shop'
import { postbox } from '../../../world/interiors/collections/voyage'
import { envelope, place } from '../../../world/interiors/curios'
import { dial } from '../../../world/interiors/heirlooms/bench'
import { moulding } from '../../../world/interiors/studio'
import type { Stage } from '../../../world/stage'
import { box, half, put, random, surface } from '../../../world/workshop'
import type { Visit } from '../story'
import { ash, bronze, build, cornice, enamel, frame, glass, iron, letters, marble,
  oak, origin, panel, station, stone, stucco } from './atelier'
import { wall, type Opening } from './courses'
import { arch, doubleDoors, sashes } from './joinery'
import { boards, dado, pendant } from './rooms'
import { roof } from './terrace'

/** The letterpress uses *no* words from the performance. The ledger is
 * ruled in the two inks of a cash book; two blue blotters keep the leaves
 * apart and a pen is balanced on the glass well. */
function books(m:Workshop) {
  const rng=random(9049)
  m.block(mahogany,[0,.006,0],[.507,.012,.341],.004)
  for (const k of signs) {
    const x=.119*k
    m.at([x,.031,0],[0,0,-k*.035],()=>{
      m.block(ivory,origin,[.231,.034,.311],.003)
      for (let j=0;j<11;j++) m.block(tone(ivory,.67),[0,.003*j-.014,.155],[.231,.0006,.001])
      for (let j=-8;j<=8;j++) {
        const z=.0152*j
        m.block(enamel(0x607b93),[0,.0174,z],[.202,.0003,.00064])
        if (j>=4*k && k===1) continue
        m.tube(ebony,sequence(28,i=>[-.091+.0039*i,.0178,z-.002-.005*rng()]),.00066,4)
        for (let d=0;d<3;d++) m.tube(ebony,sequence(4,i=>[.039+.019*d+.002*i,.0178,z-.003-.006*rng()]),.00061,4)
      }
      for (const dx of [-.097,.013,.034,.053,.072,.091]) {
        m.block(enamel(0x9e5751),[dx,.0178,0],[.00071,.0005,.273])
      }
    })
  }
  m.block(enamel(0x7f98a6),[.171,.031,-.156],[.078,.001,.068])
  m.turn(enamel(0x183934),[-.371,0,-.083],[[0,.041],[.011,.053],[.047,.051],
    [.068,.024],[.084,.029],[.086,.019],[.037,.021]],12)
  m.at([-.292,.051,-.064],[0,-.157,.436],()=>{
    m.rod(ebony,[-.111,0,0],[.111,0,0],.004,.006)
    m.rod(gilt,[.109,0,0],[.143,0,0],.005,.0007)
  })
  for (let i=0;i<3;i++) envelope(m,[.418,.008*i,.12],.117*i)
}

function scale(m:Workshop) {
  // Fine chains pass through all three eyes in each of the two dishes.
  m.turn(mahogany,origin,[[0,.139],[.021,.153],[.036,.111],[.047,.098]],28)
  m.turn(brass,origin,[[.047,.103],[.072,.083],[.104,.04],[.482,.018],
    [.51,.034],[.533,.023],[.571,.024],[.591,0]],20)
  m.at([0,.442,0],[0,0,.116],()=>{
    m.block(bronze,origin,[.562,.022,.027],.004)
    m.at(origin,front,()=>rosette(m,origin,.044))
    for (const k of signs) {
      m.at([.263*k,-.013,0],[0,0,-.116],()=>{
        m.turn(brass,origin,[[-.25,.047],[-.23,.09],[-.209,.114],[-.207,.109],[-.242,.047]],32)
        m.hoop(gilt,[0,-.208,0],.112,.004,27)
        radial(3,a=>{
          const line = sequence<P>(21,i=>[.111*Math.cos(a)*i/20,-.209*i/20,.111*Math.sin(a)*i/20])
          m.tube(bronze,line,.0015)
          for (let j=0;j<21;j++) m.at(line[j],[half,a+j*half,0],()=>m.hoop(gilt,origin,.005,.0011,7,4))
        })
      })
    }
  })
}

function files(m:Workshop) {
  const rng=random(9578), covers=[0x69231c,0x2b3b37,0x6d4c23,0x423128]
  m.block(oak,[0,1.135,-.142],[1.37,2.263,.097],.012)
  for (const k of signs) m.block(oak,[k*.642,1.12,0],[.074,2.212,.329],.007)
  for (let i=0;i<=5;i++) {
    m.block(ash,[0,.172+i*.401,0],[1.355,.036,.37],.005)
    if (i===5) continue
    for (let j=0;j<13;j++) {
      const p = enamel(covers[(j+2*i)%4]), h = .247+.097*rng()
      m.at([(j-6)*.091,.191+i*.401,.048+.018*rng()],origin,()=>{
        m.block(p,[0,h/2,0],[.087,h,.239],.005)
        m.block(stucco,[0,h+.0006,-.002],[.079,.002,.219])
        for (const y of [.034,.055,h-.044,h-.061]) m.block(brass,[0,y,.119],[.085,.003,.002])
        m.block(tone(stucco,.87),[0,h-.096,.121],[.054,.046,.003],.001)
        for (let l=0;l<3;l++) m.block(iron,[0,h-.093-.008*l,.123],[.031-.004*l,.002,.001])
      })
    }
  }
}

function offices(s:Stage) {
  const g=station(s.fixed,'Counting house · gilt rails and glazed counters')
  boards(g,[4.8,11.7,7,15])
  build(g,'A dado the colour of the ink',m=>{
    m.at([5.073,0,10.985],[0,half,0],()=>dado(m,7.384,0x1f4943))
    m.at([11.58,0,10.985],[0,-half,0],()=>dado(m,7.384,0x1f4943))
  })
  for (const k of signs) {
    const x=8.126+k*2.361,z=k>0?11.321:10.031
    const base=place(s,x,z,1.719,.868,-k*half)
    put(base,desk(),0,0,0)
    const seat=place(s,x-k*.743,z,.532,.536,k*half)
    put(seat,chair(),0,0,0)
    mounted(s,'Dr. to Cr. · opened ledgers, blotters and sealing wax',[x,.783,z],-k*half,books)
  }
  floor(s,'The rate sheet unrolled',5.643,11.447,.503,.591,.614,tickerWaste)
  floor(s,'Telephones to the City',5.624,13.212,1.231,.694,half,exchange)
  floor(s,'Letters for the first post',10.771,13.93,.906,.535,pi,postbox)
  floor(s,'Umbrellas left until six',10.883,8.074,.783,.767,-.41,bentwoodRack)
  mounted(s,'Office regulator',[5.116,2.312,11.313],half,m=>dial(m,origin,.356,8,56))
  pendant(s,8.405,11.016,3.938,3.034,17)
}

function court(s:Stage) {
  const g=station(s.fixed,'The court · inlaid bar and shelves of briefs')
  boards(g,[11.7,19,7,15])
  build(g,'The clerk’s rail · bobbin spindles',m=>{
    for (const k of signs) {
      m.at([15.363+k*3.411,0,10.957],[0,-k*half,0],()=>dado(m,7.301,0x513728))
      m.at([15.5+k*2.104,0,12.629],origin,()=>{
        for (const y of [.117,.978]) m.block(oak,[0,y,0],[1.918,.106,.186],.017)
        for (let i=-6;i<=6;i++) {
          m.turn(oak,[.14*i,0,0],[[.009,.042],[.217,.042],[.269,.058],[.313,.034],
            [.389,.041],[.512,.029],[.659,.018],[.815,.057],[.857,.046],[.947,.033]],12)
          m.hoop(brass,[.14*i,.281,0],.054,.004,12)
        }
      })
      s.block(15.5+k*2.104,12.629,1.927,.224)
    }
  })
  build(g,'Bound calf and ribboned briefs',files,[frame(12.305,0,9.046,half),frame(12.305,0,10.663,half),
    frame(18.404,0,8.97,-half),frame(18.404,0,10.447,-half)])
  for (const x of [12.306,18.405]) s.block(x,9.821,.488,3.144)
  floor(s,'The goldsmith’s scales',13.324,13.598,1.357,.798,pi,m=>{
    consoleTable(m,1.276,.692,.914)
    m.at([0,.914,0],origin,()=>scale(m))
    for (let i=0;i<5;i++) envelope(m,[.46,.916+.008*i,.038],i*.045)
  })
  mounted(s,'Judicial day book and two quills',[17.661,.936,13.737],pi,books)
  floor(s,'An open warrant desk',17.661,13.737,1.465,.721,pi,m=>consoleTable(m,1.443,.687,.936))
  const chairBase=place(s,17.661,11.946,.56,.583,pi)
  put(chairBase,chair(),0,0,0)
  pendant(s,15.462,11.142,3.938,2.93,16)
}

function colonnade(g:Group, width:number, entrance:number, law:boolean) {
  const w=law?1.272:1.19
  const head=law?'COUNTY   COURT':'STOCK   EXCHANGE    •    OFFICES'
  build(g,'Portland stone · engaged columns and tympanum',m=>{
    for (let j=0;j<3;j++) cornice(m,stone,width,3.943+j*3.391,.021,.248)
    for (const x of [-width/2+.26,entrance-w-.207,entrance+w+.207,width/2-.26]) {
      m.at([x,0,.115],origin,()=>{
        m.block(stone,[0,.262,0],[.448,.537,.457],.017)
        m.turn(stone,origin,[[.523,.212],[.561,.234],[.596,.181],[.626,.213],[.646,.166]],24)
        m.flutes(marble,origin,16,[[.642,.171,.001],[.709,.184,.013],[2.998,.151,.012],[3.128,.143,0]])
        m.turn(stone,origin,[[3.12,.151],[3.17,.166],[3.188,.14],[3.388,.218],[3.427,.224]],24)
        m.block(stone,[0,3.477,0],[.478,.106,.468],.01)
        radial(11,a=>m.at([0,3.181,0],[0,a,0],()=>leaf(m,stone,[0,0,.157],.206,.044)))
      })
    }
    m.at([entrance,0,0],origin,()=>{
      arch(m,2.651,w,.783)
      m.patch(glass,32,2,(u,v)=>[w*Math.cos(pi*u),2.651+.783*Math.sin(pi*u)*v,-.078])
      for (let j=0;j<=13;j++) {
        const a=pi*j/13
        m.rod(bronze,[0,2.651,0],[w*Math.cos(a),2.651+.783*Math.sin(a),0],.014)
      }
      m.block(iron,[0,2.643,0],[w*2,.069,.121],.004)
    })
    m.block(marble,[0,3.902,.166],[width-.219,.602,.263],.021)
    moulding(m,bronze,[0,3.902,.298],width-.591,.442,.029)
    panel(m,stone,[[-width/2,10.777],[width/2,10.777],[0,12.241]],-.569,.216)
    for (const k of signs) m.rod(stone,[k*width/2,10.777,.234],[0,12.241,.234],.117,.117,8)
    garland(m,[0,11.134,.231],2.865,brass)
    rosette(m,[0,11.478,.232],.371,marble)
  })
  letters(g,head,[0,3.902,.301],width-.617,.432,'#372e27')
}

export function civic(s:Stage,v:Visit,smoke:P[]) {
  for (const law of [false,true]) {
    const w=law?7.3:6.9, centre=law?15.35:8.25, door=law?15.5:8, x=centre-door
    const windows:Opening[] = []
    for (const y of [.712,4.972,8.179]) {
      for (const k of signs) windows.push([k*(w/2-1.075),y,1.052,y<4?2.05:1.762])
      if (y>4) windows.push([0,y,1.591,1.762])
    }
    const g=wall(s,law?'The judge’s entrance':'To the City',centre,7,pi,w,10.759,
      [[x,0,law?2.544:2.38,3.434],...windows],law?0xf5eeda:0xd6dcda,'limestone',.382)
    colonnade(g,w,x,law)
    sashes(g,windows,s.late,'clear')
    doubleDoors(s,door,7.051,law?2.524:2.364,2.599,law)
    const rear=wall(s,'Passage to the inner court',centre,15,0,w,10.759,
      [[-x,0,2.263,2.658],...windows],0xc5bfab,'limestone')
    sashes(rear,windows,s.late)
    build(g,'High corniced ceilings',m=>{
      for (const h of [4.005,7.308]) m.block(stucco,[0,h,-4],[w,.134,7.918])
    })
    roof(g,w,10.759,8,smoke,s.late)
  }
  wall(s,'Stone return · entrance to the court',4.8,11,-half,8,10.759,[],0xd5d7ce,'limestone')
  box(s.fixed,surface('plaster'),.176,10.759,7.981,11.7,5.3795,11)
  s.block(11.7,11,.261,7.991)
  offices(s)
  court(s)
  wall(s,'Mews · wall of the inner court',11.852,22.061,pi,14.295,2.383,[],0xcdb9a4)
  s.block(16,23.36,22.27,2.741)
  const rear=station(s.fixed,'The benches where petitioners wait')
  build(rear,'Stone benches · bullnose and ovolo',m=>{
    for (const k of signs) {
      m.block(stone,[k*.621,.201,0],[.217,.402,.494],.019)
      garland(m,[k*.621,.208,.245],.161,bronze)
    }
    m.block(marble,[0,.439,0],[1.788,.093,.552],.018,.043)
  },[frame(8,0,21.221,pi),frame(15.5,0,21.221,pi)])
  for (const x of [8,15.5]) s.block(x,21.221,1.808,.581)
  if (v.beat==='grown') floor(s,'The barristers’ umbrellas left by the court',12.67,13.941,.781,.781,-.392,bentwoodRack)
}
