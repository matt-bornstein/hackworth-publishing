import type * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { oval, signs, type P } from '../../furniture/workshop'
import { half, PI, surface } from '../workshop'
import { brass, Detail, iron, matte, nickel } from './detail'
import { Masonry } from './masonry'
import { board, bolt, rivet, rosette, scroll } from './relief'

const { sin,cos }=Math
const green=iron(0x224237), patina=iron(0x596858), bronze=paint('metal',0x876137)
const stone=matte(0xcac0a4)
const pitch=.274

function picket(m:Detail) {
  m.turn(green,[0,0,0],[[.019,.029],[.088,.028],[.121,.021],[.209,.021],[.238,.014],
    [.68,.014],[.726,.028],[.784,.023],[.811,.016],[.949,.016],[.977,.036],[1.003,.036]],11)
  // A cast fleur, with a ridge along each folded leaf and a collared neck.
  for(const d of signs) {
    m.at([0,.988,0],[0,d<0 ? PI : 0,0],()=>{
      m.patch(patina,8,6,(u,v)=>{
        const r=sin(PI*v)**.81
        return [(u-.5)*.077*r,.147*v,.02*r*sin(PI*u),.71+.26*sin(PI*u)]
      })
    })
    m.tube(green,[[0,1.001,0],[.043*d,1.031,0],[.054*d,1.062,0],[.042*d,1.077,0]],
      [.011,.009,.013,.002],6,7)
  }
  m.disc(bronze,[0,1.008,0],.031,.013,12)
  for(const y of [.186,.74,.942]) rivet(m,bronze,[0,y,.039],.013,8)
}

function stanchion(m:Detail) {
  m.mould(green,[0,0,0],[[.022,oval(.151,.152,.012,1)],[.094,oval(.148,.15,.012,1)],
    [.147,oval(.112,.114,.017,1)],[.222,oval(.108,.107,.021,1)]])
  m.flutes(green,[0,0,0],12,[[.166,.062,0],[.247,.057,.008],[.927,.052,.008],[1.014,.058,0]],.186)
  m.turn(green,[0,.975,0],[[0,.069],[.072,.069],[.081,.056],[.089,.047],[.109,.061],
    [.143,.052],[.161,.064],[.172,.049]],20)
  for (const y of [.147,.217,.947,1.063]) m.hoop(bronze,[0,y,0],.058,.008,18)
  m.bead(brass,[0,1.214,0],[.069,.088,.069],18,9)
  m.disc(patina,[0,1.291,0],.024,.023,13)
  for(const y of [.21,.738,.945]) for(const k of signs) {
    m.block(green,[.074*k,y,.041],[.113,.064,.031],.006)
    rivet(m,bronze,[.086*k,y,.057],.014)
  }
}

function casting(m:Detail,park:boolean) {
  for(const k of signs) {
    const y=.469+k*.137
    scroll(m,green,[0,y,.009],.112,k*half,k)
    m.tube(green,[[k*.121,.322,0],[k*.103,.366,.004],[k*.046,.461,.019],
      [k*.031,.51,.031],[k*.051,.567,.019],[k*.124,.631,0]],.011,6,13)
  }
  rosette(m,park ? patina : bronze,[0,.469,.027],.044,6)
  m.at([0,.837,0],[half,0,0],()=>{
    m.hoop(green,[0,0,0],.084,.011,20)
    if(!park) m.hoop(bronze,[0,0,0],.066,.006,16)
  })
  for(const d of signs) m.rod(green,[.083*d,.837,0],[.128*d,.837,0],.011)
}

/** All 100 panels and their individual pickets are cast from three indexed
 * patterns. The two gaps and the end posts retain the old fence footprint. */
export function gardenFence(g:T.Object3D,park:boolean) {
  const m=new Detail()
  const bars:P[]=[], pillars:P[]=[], panels:P[]=[]
  const z=-7.304
  for(const k of signs) {
    const centre=k*10.169
    for(const y of [.187,.741,.936]) {
      m.block(green,[centre,y,z],[50*pitch,.048,.073],.008)
      m.rod(patina,[centre-25*pitch,y+.022,z],[centre+25*pitch,y+.022,z],.018,.018,10)
    }
    for(let i=-25;i<=25;i++) {
      const x=centre+i*pitch
      if(i%5===0) pillars.push([x,0,z])
      else bars.push([x,0,z])
      if(i<25) panels.push([x+pitch*.5,0,z])
    }
  }
  m.mount(g,'moulded handrails')
  picket(m)
  m.mount(g,'leaf pickets',{},bars)
  stanchion(m)
  m.mount(g,'cast posts',{},pillars)
  casting(m,park)
  m.mount(g,'wrought scroll panels',{},panels)
  if(park) return
  const piers=new Masonry('stone',surface('stone'))
  for(const k of signs) {
    const x=3.107*k
    for(const d of signs) {
      piers.wall([x,.321,-7.718+.418*d],.836,1.044,d>0 ? 0 : PI)
      piers.wall([x+.416*d,.321,-7.718],.835,1.044,d*half)
    }
    m.at([x,0,-7.718],[0,0,0],()=>{
      for(const y of [1.361,1.524,1.637]) m.block(stone,[0,y+.041,0],[.986,.068,1.028],.018)
      m.flutes(stone,[0,0,0],16,[[1.815,.177,0],[1.856,.158,.012],[1.923,.137,.018],[1.985,.154,0]])
      m.flutes(stone,[0,0,0],18,[[2.112,.219,0],[2.173,.289,.026],[2.239,.344,.017],[2.271,.336,0]],.126)
      for(const y of [1.129,1.608]) {
        m.block(green,[0,y,.451],[.256,.087,.103],.012)
        m.disc(brass,[0,y,.477],.058,.051,18)
        for(const d of signs) bolt(m,bronze,[.091*d,y,.506],.014)
      }
    })
  }
  piers.mount(g)
  m.mount(g,'gatepost stonework')
}

export function benchSide(m: Detail,x:number) {
  const k=Math.sign(x)
  m.at([x+.039*k,0,0],[0,k*half,0],()=>{
    scroll(m,green,[.121*k,.562,0],.119,-half,k)
    scroll(m,green,[-.118*k,.252,0],.104,half,-k)
    m.tube(patina,[[-.231*k,.032,0],[-.231*k,.216,0],[-.074*k,.366,0],
      [.092*k,.395,0],[.251*k,.246,0],[.251*k,.053,0]],.019,7,15)
    for (const d of signs) {
      m.block(green,[d*.247,.033,0],[.152,.063,.117],.014)
      bolt(m,bronze,[d*.239,.112,.016],.022)
    }
    rosette(m,bronze,[0,.363,.037],.043,6)
  })
  for (let i=0;i<11;i++) {
    const a=i*PI/20
    m.at([x,.44+.551*(1-cos(a)),.286-.62*sin(a)],[a-half,0,0],()=>{
      bolt(m,brass,[0,0,.021],.008,true)
    })
  }
}

/** A complete mortised post and two boards, in the same 2.35 m rhythm as
 * the roadside texture. The broad faces are oriented towards the roadway. */
export function roadside(m:Detail,p:Paint,x:number,z:number,length:number,dir:number,seed:number) {
  m.at([x,0,z-.526*dir],[0,dir>0 ? PI : 0,0],()=>{
    m.at([0,.462,0],[0,0,half],()=>board(m,p,.974,.137,.137,54+seed,8))
    m.mould(tone(p,.919),[0,.932,0],[[0,oval(.139,.139,.009,1)],[.044,oval(.133,.133,.009,1)],
      [.083,oval(.024,.024,.004,1)]])
    for (const y of [.362,.784]) {
      m.at([-dir*length/2,y,.085],[0,0,0],()=>board(m,p,length-.012,.131,.048,y*91+seed,10))
      for (const k of signs) rivet(m,nickel,[k*.028,y,.112],.013,8)
    }
  })
}
