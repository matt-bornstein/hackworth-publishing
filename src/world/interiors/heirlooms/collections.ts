import { brass, bronze, ebony, gilt, ivory, mahogany, marble, paint, rosewood, satinwood, silver, walnut } from '../../../furniture/finishes'
import { garland, rosette, shell } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { group, half } from '../../workshop'
import { atlas, craft, darkWood, enamel, field, flat, moulding, papers, print } from '../studio'
import { dial, exhibit, jade, oxblood } from './bench'

const { sin, cos } = Math
const glass = paint('glass',0xb9d5ce)

/** The same case returns throughout the novel. Its two hands reflect
 * different hours; the pendulum finally stops when his father visits. */
export function longcase(s:Stage) {
  const x=1.662,z=-3.544,yaw=-.137
  const time=s.id==='singing' ? [11,47] : s.id==='piano' ? [6,24] : s.id==='sleepless' ? [4,17] :
    s.id==='dawn' ? [5,43] : s.id==='riders' ? [3,26] : [2,41]
  exhibit(s,'Moon-phase regulator',[x,z,yaw],.849,.47,m=>{
    m.block(darkWood,[0,.904,-.072],[.557,1.802,.231],.014)
    m.block(ebony,[0,1.03,.051],[.519,1.238,.036],.011)
    for(const k of signs) {
      m.block(mahogany,[k*.244,1.037,.148],[.089,1.274,.208],.011)
      m.flutes(rosewood,[k*.241,0,.246],11,[[.424,.041,0],[.46,.039,.008],[1.58,.039,.01],[1.64,.044,0]],.23)
      m.rod(silver,[k*.146,.763,.088],[k*.146,1.703,.088],.004)
      m.turn(gilt,[k*.146,.751,.106],[[0,.018],[.024,.028],[.28,.029],[.302,.018]],16)
      for (const d of signs) {
        m.turn(rosewood,[k*.257,0,d*.152],[[0,.041],[.031,.063],[.087,.052],[.124,.078]],20)
      }
    }
    m.block(mahogany,[0,.229,0],[.688,.291,.398],.022)
    field(m,rosewood,gilt,[0,.234,.21],.521,.164,.028)
    m.block(mahogany,[0,1.983,0],[.649,.749,.369],.016)
    for(const y of [.129,.377,1.664,2.337]) {
      m.block(rosewood,[0,y,.018],[.739,.081,.462],.009,.026)
      m.outline(brass,[0,y+.024,.018],oval(.741,.462,.026),.008)
    }
    m.block(glass,[0,.995,.221],[.403,1.221,.008])
    moulding(m,brass,[0,1.016,.232],.39,1.174,.018)
    dial(m,[0,1.991,.231],.264,time[0],time[1])
    m.at([0,2.372,0],front,()=>{
      m.disc(rosewood,[0,.062,0],.214,.215,36)
      m.disc(enamel(0x202e45),[0,.179,0],.148,.027,36)
      m.hoop(gilt,[0,.191,0],.158,.014,40)
      m.disc(gilt,[-.047,.194,-.036],.057,.008,22)
      m.disc(enamel(0x273247),[-.027,.198,-.045],.053,.006,22)
      for(let j=0;j<14;j++) m.bead(gilt,[.112*sin(1.61*j),.201,.107*cos(1.61*j)],.005)
    })
    for(const k of signs) {
      m.turn(brass,[k*.296,2.366,0],[[0,.043],[.067,.013],[.11,.037],[.159,0]])
      m.tube(mahogany,[[0,2.561,.1],[.137*k,2.541,.1],[.249*k,2.445,.1],[.361*k,2.349,.1]],.041,9,14)
    }
    shell(m,[0,2.563,.124],.104)
  })
  const axis=group(s.live,x,0,z,yaw)
  const pendulum=group(axis,0,1.626,.15)
  craft(pendulum,'Compensated pendulum',m=>{
    for(let j=-2;j<=2;j++) m.rod(j%2 ? brass:silver,[.014*j,0,0],[.014*j,-.883,0],.004)
    m.at([0,-.896,0],front,()=>{
      m.bead(brass,[0,0,0],[.121,.023,.121],28,10)
      m.hoop(gilt,[0,.011,0],.107,.006,30)
      m.bead(gilt,[0,.023,0],.019)
    })
  })
  if(s.id!=='father') s.ticks.push(t=>{ pendulum.rotation.z=.081*sin(pi*t) })
}

function easterEgg(m:Workshop,p:P,index:number) {
  m.at(p,[0,0,0],()=>{
    m.turn(gilt,[0,0,0],[[0,.097],[.016,.101],[.028,.071],[.051,.033],[.068,.086]],22)
    const colors = [jade,oxblood,enamel(0x35578b)]
    m.patch(colors[index],48,28,(u,v)=>{
      const r=.129*sin(pi*v)*(1-.267*(v-.4))
      return [r*sin(tau*u),.049+.336*v,r*cos(tau*u),.747+.29*sin(pi*v)]
    },true)
    for(const v of [.073,.361,.703,.879]) {
      const r=.129*sin(pi*v)*(1-.267*(v-.4))
      m.hoop(gilt,[0,.049+.336*v,0],r,.004,32)
    }
    radial(10,(a,i)=>{
      const point=(v:number,b:number):P=>{
        const r=.129*sin(pi*v)*(1-.267*(v-.4))
        return [r*sin(a+b),.049+.336*v,r*cos(a+b)]
      }
      m.tube(gilt,sequence(14,j=>point(.073+.806*j/13,.311*sin(j*pi/6.5))),.003,5)
      if(i%2===0) m.bead(ivory,point(.525,0),.011,10)
      else m.bead(paint('prism',0x9cd0ee),point(.525,0),.012,8)
    })
    m.bead(gilt,[0,.387,0],.017,12)
  })
}

/** A bowed étagère: enamel eggs, footed art glass and coral curiosities.
 * Shelves are open on three sides so it reads in profile on arrival. */
function collection(m:Workshop) {
  const footprint=oval(1.559,.563,.206,9)
  for(const y of [.164,.72,1.264,1.868]) {
    m.mould(rosewood,[0,y,0],[[-.052,footprint],[-.034,oval(1.597,.586,.209,9)],[0,footprint]])
    m.outline(gilt,[0,y-.022,0],oval(1.59,.578,.207,9),.006,7)
    for(const k of signs) {
      m.rod(brass,[k*.686,y+.068,-.176],[k*.686,y+.068,.171],.006)
      m.bead(gilt,[k*.686,y+.068,.174],.018)
    }
  }
  for(const k of signs) {
    for(const d of signs) {
      const p:P=[.676*k,0,d*.183]
      m.turn(mahogany,p,[[0,.043],[.057,.049],[.127,.031],[.188,.037],[1.847,.031],
        [1.917,.041],[1.947,.025],[1.982,.032],[2.032,0]],18)
      for (const y of [.176,.691,1.264,1.88]) m.disc(brass,[p[0],y,p[2]],.046,.023,16)
    }
  }
  for(let i=-1;i<=1;i++) {
    easterEgg(m,[i*.374,1.265,0],i+1)
    const blue=enamel(0x284c72)
    m.at([i*.413,.171,0],[0,0,0],()=>{
      m.turn(blue,[0,0,0],[[0,.089],[.024,.107],[.098,.083],[.241,.157],[.291,.156],
        [.338,.104],[.393,.033],[.428,.061],[.448,.056],[.434,.044],[.353,.033]],24)
      for(const [y,r] of [[.021,.099],[.29,.157],[.409,.053]]) m.hoop(gilt,[0,y,0],r,.006)
      m.at([0,.218,.158],[0,0,0],()=>rosette(m,[0,0,0],.074))
    })
    m.at([i*.348,.722,.013],[0,.317*i,0],()=>{
      m.turn(brass,[0,0,0],[[0,.102],[.013,.116],[.027,.049],[.176,.021],[.211,.057]],22)
      m.flutes(paint('prism', i===0 ? 0xe8b275 : 0xa6dbca),[0,0,0],18,[
        [.194,.043,0],[.226,.156,.013],[.309,.138,.01],[.361,.151,0]])
      m.hoop(gilt,[0,.361,0],.153,.007,32)
    })
  }
  garland(m,[0,1.851,.298],.859,brass)
  for (const k of signs) {
    m.at([.317*k,1.868,0],[0,.446*k,.026*k],()=>{
      m.turn(marble,[0,0,0],[[0,.117],[.019,.132],[.059,.114],[.083,.046]],18)
      for(let i=-2;i<=2;i++) {
        const t=i*.097, red=flat(i%2 ? 0xbd4b2c:0xd36046)
        m.tube(red,[[0,.053,0],[.059*i,.146,t*.4],[t,.247,t],[t*.8,.343,t*.69]],
          [.021,.017,.009,.004],7,12)
        for(const j of signs) m.tube(red,[[t,.247,t],[t+.044*j,.316,t*.715],
          [t+.063*j,.414,.073*i]],[.013,.007,.001],6,8)
      }
    })
  }
}

export function cabinets(s: Stage) {
  exhibit(s,'Cabinet of enamel, coral and glass',[4.917,1.129,-half],1.659,.697,collection)
}

export function armillary(m: Workshop) {
  m.turn(darkWood,[0,0,0],[[0,.324],[.043,.334],[.076,.267],[.116,.244],[.157,.159],
    [.184,.121],[.243,.113],[.283,.151],[.316,.127]],28)
  m.flutes(mahogany,[0,0,0],16,[[.306,.131,0],[.361,.111,.014],[.679,.084,.017],[.767,.164,0]],.32)
  m.turn(gilt,[0,.752,0],[[0,.151],[.027,.161],[.074,.106],[.161,.053],[.177,.097]],28)
  m.at([0,1.391,0],[.067,0,-.381],()=>{
    m.rod(brass,[0,-.521,0],[0,.521,0],.011)
    m.patch(papers,48,24,(u,v)=>{
      const a=tau*u, b=pi*v
      return [.169*sin(b)*sin(a),-.169*cos(b),.169*sin(b)*cos(a),1,...atlas(print.world,u,v)]
    },true)
    m.hoop(brass,[0,0,0],.366,.009,52,8)
    for(const k of signs) {
      for (const angle of [.59,1.014]) {
        const r=.366*cos(angle)
        m.hoop(brass,[0,.366*sin(angle)*k,0],r,.009,52,8)
      }
      m.bead(gilt,[0,.526*k,0],.032)
    }
    for(let j=0;j<4;j++) m.at([0,0,0],[0,j*pi/4,0],()=>{
      m.at([0,0,0],front,()=>m.hoop(gilt,[0,0,0],.361,.007,50))
    })
    m.at([0,0,0],[.688,0,-.43],()=>{
      m.turn(brass,[0,0,0],[[-.05,.381],[-.05,.399],[.05,.399],[.05,.381],[-.05,.381]],72,1,false)
      radial(144,(a,i)=>{
        m.rod(darkWood,[.401*sin(a),-.044,.401*cos(a)],[.401*sin(a),i%6 ? -.021 : .029,.401*cos(a)],i%6 ? .002 : .003)
      })
      for(const k of signs) m.hoop(gilt,[0,.039*k,0],.401,.006,62)
    })
    m.at([0,0,0],front,()=>m.hoop(bronze,[0,0,0],.483,.022,70,9))
  })
  for (const k of signs) m.tube(gilt,[[0,.811,0],[k*.209,.876,0],[k*.353,1.046,0]],.023,8,16)
}

export function pieces(m:Workshop) {
  // Rolled rugs and the reverse of crated canvases in an unused corner.
  for(let i=0;i<3;i++) m.at([-.209+.224*i,.011,-.087],[.134,.68,.141-.09*i],()=>{
    const h=1.776-.264*i
    m.turn([jade,oxblood,mahogany][i],[0,0,0],[[0,.099],[h,.114],[h,.093],[h-.044,.088]],27)
    for(const y of [.079,.386,h-.343,h-.081]) m.hoop(satinwood,[0,y,0],.111,.011)
    radial(20,a=>m.rod(ivory,[.1*sin(a),h,.1*cos(a)],[.109*sin(a),h+.059,.109*cos(a)],.003))
  })
  m.at([0,.456,.241],[-.23,0,.008],()=>{
    m.block(walnut,[0,0,0],[1.124,.886,.071],.006)
    field(m,ivory,mahogany,[0,0,.039],1.003,.744)
    m.rod(walnut,[-.494,-.361,.073],[.491,.356,.073],.036)
    moulding(m,brass,[0,0,-.047],1.049,.81,.029)
  })
}
