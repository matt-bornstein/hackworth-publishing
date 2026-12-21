import { paint, tone } from '../../furniture/finishes'
import { oval, sequence, signs, tau } from '../../furniture/workshop'
import { half, PI } from '../workshop'
import { black, brass, Detail, glass, iron, lamp, nickel, trim } from './detail'

const { sin,cos }=Math
const walnut=paint('veneer',0x592f1c), bronze=paint('metal',0x8d5b32), ivory=paint('lacquer',0xf7e7c2)

/** Bell-top till, from the oak drawer up to the glass case of price flags. */
export function cashRegister(m:Detail) {
  m.block(walnut,[0,.074,0],[.483,.143,.424],.009,.021)
  m.block(brass,[0,.139,0],[.495,.016,.431],.005,.019)
  m.block(bronze,[0,.073,.212],[.461,.101,.017],.004)
  m.block(black,[0,.096,.224],[.168,.021,.008])
  m.tube(brass,[[-.082,.061,.218],[-.068,.063,.251],[.068,.063,.251],[.082,.061,.218]],.009,7,9)
  m.mould(bronze,[0,.144,-.069],[
    [0,oval(.456,.256,.018)],[.049,oval(.446,.251,.018)],[.211,oval(.441,.147,.016)],
    [.276,oval(.403,.119,.014)],[.298,oval(.346,.083,.017)],
  ])
  for(const k of signs) {
    m.tube(brass,[[.222*k,.161,.186],[.219*k,.296,.049],[.212*k,.367,.029],[.199*k,.418,-.04]],.014,8,11)
    m.at([k*.223,.289,-.054],[0,0,-k*half],()=>{
      m.disc(brass,[0,0,0],.054,.031,24)
      m.disc(black,[0,.024,0],.039,.022,16)
      m.rod(nickel,[0,.044,0],[.086,.046,.046],.011)
      m.rod(walnut,[.086,.043,.046],[.086,.124,.046],.014)
    })
  }
  m.at([0,.227,.094],[.528,0,0],()=>{
    m.block(black,[0,0,0],[.402,.059,.237],.01)
    for(let i=-4;i<=4;i++) for(let j=0;j<4;j++) {
      const x=.042*i,z=(j-1.5)*.053
      m.rod(nickel,[x,.026,z],[x,.057,z],.005)
      m.disc(brass,[x,.06,z],.018,.012,12)
      m.disc(i===4 ? paint('lacquer',0x8c271a) : j%2 ? black : ivory,[x,.067,z],.013,.004,12)
      m.block(j%2 ? trim : black,[x,.069,z],[.003,.002,.011])
    }
  })
  m.block(black,[0,.462,-.071],[.359,.093,.08],.009)
  for(let i=0;i<5;i++) {
    const x=.061*(i-2)
    m.block(ivory,[x,.461,-.027],[.05,.067,.007])
    m.block(black,[x,.459,-.021],[.008,.031,.004])
    for (const j of signs) m.block(black,[x+.004*j,.462+j*.014,-.021],[.022,.006,.004])
  }
  m.panel(glass,[0,.468,-.011],.353,.091)
  m.block(brass,[0,.515,-.071],[.384,.028,.101],.009)
  m.at([0,.517,-.07],[half,0,0],()=>m.disc(brass,[0,0,0],.055,.079,21))
  m.bead(brass,[0,.58,-.068],.016)
}

export function coffeeUrn(m:Detail) {
  m.turn(nickel,[0,0,0],[[0,.179],[.027,.19],[.066,.177],[.118,.13],[.176,.118],[.188,.173],
    [.226,.187],[.534,.187],[.559,.2],[.578,.179],[.61,.161],[.658,.064],[.664,.04]],32)
  for (const y of [.206,.533,.565]) m.hoop(brass,[0,y,0],.189,.008,32)
  m.flutes(brass,[0,0,0],21,[[.024,.181,0],[.058,.186,.009],[.127,.134,.012],[.176,.124,0]],.19)
  m.bead(black,[0,.689,0],[.043,.05,.043],16,7)
  for(const k of signs) {
    m.tube(brass,[[.176*k,.485,0],[.257*k,.478,0],[.279*k,.534,0],[.271*k,.555,0]],.012,7,13)
    m.tube(black,[[.219*k,.481,0],[.254*k,.48,0],[.274*k,.522,0]],.018,8,9)
    m.tube(brass,[[k*.071,.236,.149],[k*.071,.229,.211],[k*.071,.171,.235]],.016,8,8)
    m.rod(black,[k*.071,.252,.208],[k*.106,.311,.226],.014)
  }
  m.block(black,[0,.413,.187],[.11,.132,.009],.003)
  for(let i=0;i<7;i++) m.block(trim,[0,.362+.015*i,.194],[i%2 ? .051 : .082,.004,.002])
}

export function deskBell(m:Detail) {
  m.turn(black,[0,0,0],[[0,.053],[.014,.059],[.023,.051]],20)
  m.turn(brass,[0,.023,0],[[0,.047],[.017,.046],[.034,.034],[.043,.011],[.057,.007],[.063,.015]],24)
}

export function lampShade(m:Detail) {
  m.turn(brass,[0,0,0],[[0,.124],[.012,.129],[.033,.109],[.064,.037],[.091,.019],[.361,.013]],28)
  for (const d of signs) m.tube(brass,[[0,.337,0],[.111*d,.353,0],[.148*d,.424,.041],[.154*d,.439,.121]],.009,7,13)
  const green=paint('lacquer',0x1a573a)
  m.at([0,.454,.117],[.27,0,0],()=>{
    m.patch(green,16,22,(u,v)=>{
      const t=PI*v, r=.109-.019*(2*u-1)**10
      return [(u-.5)*.323,r*sin(t),r*cos(t)]
    })
    for (const d of signs) {
      m.at([d*.16,0,0],[0,0,half],()=>m.disc(brass,[0,0,0],.025,.034))
      m.rod(brass,[-.163,0,d*.106],[.163,0,d*.106],.005)
    }
    m.rod(lamp,[-.121,.029,0],[.121,.029,0],.038)
  })
  for(let i=0;i<16;i++) m.bead(brass,[.101,.43-.008*i,.116],.004,5,3)
  m.bead(brass,[.101,.295,.116],.011)
}

export function paperbacks(m:Detail, n:number) {
  for(let i=0;i<n;i++) {
    const spine = paint('batiste',[0x724431,0x3c574f,0x463b52,0x91723c][i%4])
    m.at([0,.039*i,0],[0,.083*sin(i*1.97),0],()=>{
      m.block(trim,[0,.019,0],[.166,.027,.232])
      for(const y of [.003,.036]) m.block(spine,[0,y,0],[.178,.006,.243],.002)
      m.block(spine,[0,.019,.121],[.179,.038,.017],.006)
      for(const k of signs) m.block(brass,[k*.069,.019,.13],[.008,.026,.003])
    })
  }
}

export function seltzer(m:Detail,tint:number) {
  const blue = paint('lacquer',tint)
  m.turn(blue,[0,0,0],[[0,.045],[.018,.066],[.222,.064],[.266,.053],[.284,.023],[.306,.021]],18)
  for (const y of [.021,.249]) m.hoop(nickel,[0,y,0],.065,.004,15)
  for (const k of signs) for (let i=0;i<7;i++) {
    m.tube(tone(nickel,.72),sequence(9,j=>{
      const a=i*tau/7+k*.993*j/8
      return [.066*sin(a),.019+.029*j,.066*cos(a)]
    }),.0022,4)
  }
  m.disc(nickel,[0,.32,0],.029,.064,14)
  m.tube(nickel,[[0,.337,0],[.044,.337,0],[.09,.324,0],[.103,.309,0]],.009,7,8)
  m.rod(iron(0x252825),[-.022,.336,0],[-.061,.301,0],.006)
}
