import { road } from '../gatsby/score'
import type { Group } from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau } from '../../furniture/workshop'
import { actor, ivory, linen, navy } from '../acting'
import { black, brass, Detail, iron, lamp, matte, nickel, trim } from '../boroughs/detail'
import { lorry } from '../boroughs/freight'
import { bolt, rivet } from '../boroughs/relief'
import type { Stage } from '../stage'
import { contact, group, half, PI, random, sign } from '../workshop'
import { hat } from './millinery'
import { motorCoach } from './motorCoach'
import { automobile } from './traffic'

const { cos,sin }=Math
const enamel=iron(0x303e35),steel=iron(0x363431),hide=paint('lacquer',0x6f3219)

function patrol(s:Stage) {
  const x=-.214,z=-3.064, bike=group(s.live,x,0,z)
  const m=new Detail()
  for(const k of signs) {
    const u=k*.768
    const wheel=group(bike,u,.356,0),rim=new Detail()
    rim.at([0,0,0],[half,0,0],()=>{
      rim.hoop(black,[0,0,0],.307,.049,44,12)
      rim.hoop(nickel,[0,0,0],.267,.014,40,8)
      rim.disc(steel,[0,0,0],.067,.151,24)
      for(let j=0;j<36;j++) {
        const a=j*tau/36
        rim.rod(nickel,[.037*sin(a-.221),j%2 ? .052 : -.052,.037*cos(a-.221)],
          [.267*sin(a),0,.267*cos(a)],.002,.002,4)
      }
    })
    rim.mount(wheel,'patrol cycle spoke wheels')
    road(s,d=>{wheel.rotation.z=-d/.356})
    m.patch(enamel,32,12,(a,b)=>{
      const q=PI*(a-.58),r=.396+.018*sin(PI*b)
      return [u+r*sin(q),.361+r*cos(q),.144*(b-.5),.77+.23*sin(PI*b),a,b]
    })
    for(const d of signs) {
      m.tube(nickel,sequence(35,i=>{
        const q=PI*(i/34-.58)
        return [u+.396*sin(q),.36+.396*cos(q),d*.073]
      }),.009)
      m.rod(steel,[u,.353,d*.089],[u-.186*k,.627,d*.08],.013)
      m.at([u,.356,d*.089],[0,d<0 ? PI : 0,0],()=>bolt(m,nickel,[0,0,0],.041))
    }
    m.rod(enamel,[.762,.356,k*.079],[.395,1.097,k*.082],.031)
    m.tube(enamel,[[-.777,.343,.089*k],[-.147,.244,.096*k],[.233,.292,.083*k],[.412,.938,.074*k]],.026,9,15)
    m.rod(enamel,[-.765,.333,k*.079],[-.246,.667,.066*k],.029)
    m.rod(steel,[-.843,.168,k*.181],[.362,.168,k*.181],.022)
    m.block(black,[.209,.298,k*.17],[.231,.037,.143],.014)
    m.block(hide,[-.721,.54,.159*k],[.377,.332,.163],.026,.041)
    m.block(hide,[-.721,.672,.234*k],[.371,.126,.046],.012)
    m.block(brass,[-.71,.604,.264*k],[.063,.063,.014],.006)
    m.at([.073,.411,0],[0,0,k*.412],()=>{
      m.disc(black,[0,.102,0],.089,.181,20)
      for(let j=0;j<12;j++) m.disc(nickel,[0,.022+j*.016,0],.104,.006,19)
    })
    m.tube(nickel,[[.434,.918,0],[.391,1.198,.091*k],[.29,1.297,.209*k],[.136,1.255,.173*k]],.018,9,19)
    m.rod(black,[.272,1.292,.208*k],[.146,1.258,.177*k],.026)
    m.tube(black,[[.136,1.258,.18*k],[.297,1.149,.138*k],[.274,.875,.116*k],[.08,.421,.09*k]],.005,5,17)
  }
  m.block(enamel,[.115,.786,0],[.561,.192,.219],.086,.103)
  m.block(hide,[-.271,.741,0],[.348,.123,.253],.056,.104)
  m.at([.536,.952,0],[0,0,-half],()=>{
    m.disc(steel,[0,0,0],.123,.172,24)
    m.hoop(brass,[0,.088,0],.114,.014)
    m.bead(lamp,[0,.098,0],[.109,.022,.109],24,8)
  })
  for (const d of signs) m.at([.034,.303,d*.117],[half*d,0,0],()=>{
    m.disc(steel,[0,0,0],.136,.033)
    m.disc(nickel,[0,.019,0],.087,.012)
    for(let j=0;j<9;j++) m.bead(brass,[.111*sin(j*tau/9),.023,.111*cos(j*tau/9)],.013)
  })
  m.mount(bike,'the patrolman’s motorcycle')
  contact(bike,0,.019,0,2.783,1.13)
  s.block(x,z,2.316,.854)
  s.company.push(()=>{
    actor(s,'guest',-.257,0,half,'drive',
      {parent:bike,name:'The motorcycle patrolman',color:navy,y:.321,fit:hat(s,'uniform',0x27333d)})
  })
  bike.name='Patrol motorcycle'
}

function mourningCoach(car:Group,blooms:boolean) {
  const m=new Detail(), silk=paint('damask',0x282127),rand=random(2371)
  for(const k of signs) {
    m.at([.594*k,1.521,-.956],[0,k*half,0],()=>{
      m.patch(silk,64,9,(u,v)=>{
        const fold=cos(tau*16*u)
        return [(u-.5)*1.048,.711*(v-.5),.014*fold+.036*sin(PI*v),.79+.192*fold,u,v]
      })
      for(const d of signs) {
        m.rod(brass,[.536*d,-.364,.026],[.536*d,.367,.026],.021)
        m.rod(brass,[-.535,.353*d,.018],[.535,.353*d,.018],.017)
      }
      m.tube(trim,sequence(25,i=>[i*.044-.53,.246-.193*sin(i*PI/24),.077]),.009,9,0,false,.031)
    })
  }
  if(blooms) {
    // Gardenias, daisies and ferns sewn to a shallow curved roof blanket.
    const leaf=matte(0x42502b)
    for(let i=0;i<84;i++) {
      const x=(rand()-.5)*1.239,z=.323-1.869*rand(),y=2.022+.157*cos(2.39*x)
      const shade=matte(i%4===1 ? 0xdeb7aa : 0xfaf2ce)
      m.rod(leaf,[.76*x,1.934,z],[x,y,z],.015)
      m.at([x,y,z],[.339*cos(i),i*2.4,.37*sin(i)],()=>{
        for(let j=0;j<8;j++) m.at([0,0,0],[0,j*PI/4,0],()=>{
          m.bead(leaf,[0,-.036,.103],[.037,.028,.127],7,3)
          m.bead(tone(shade,.787+.213*rand()),[0,.022,.037],[.026,.019,.041],10,5)
        })
        m.bead(brass,[0,.029,0],.021,9,5)
      })
    }
  }
  m.mount(car,blooms ? 'a hearse covered with flowers' : 'drawn mourning blinds')
}

function procession(s:Stage) {
  const cab=automobile(s,'ford',11.773,-2.727,half,[
    ['The limousine chauffeur',navy],['A young man in evening dress','#50333d'],
    ['A gentleman from the city','#695042'],['A fashionably dressed passenger','#9b3855',true],
  ])
  const m=new Detail()
  for(const k of signs) {
    m.block(brass,[k*.598,1.11,-.536],[.027,.032,1.946])
    for(let j=0;j<14;j++) rivet(m,brass,[.527*k,1.186,-1.391+.096*j],.012,8)
  }
  m.mount(cab,'brass limousine trim')
  const drivers=['The hearse driver','The first funeral chauffeur','The second funeral chauffeur']
  for (const [i,x] of [37.64,30.42,23.87].entries()) {
    const car=automobile(s,'ford',x,2.969,half,[[drivers[i],'#2f2b31']])
    mourningCoach(car,!i)
  }
  automobile(s,'ford',15.122,2.947,half,[
    ['The driver of the last carriage','#38373a'],['A mourner','#47383d',true],['A friend of the family','#3b4340'],
  ])
}

function delivery(s:Stage) {
  const x=-10.883,z=1.706
  const van=group(s.live,x,0,z,PI)
  van.name='The express truck'
  const m=new Detail()
  lorry(m,true)
  for(const d of signs) {
    const side=group(van,.973,0,.873*d,d>0 ? 0 : PI)
    sign(side,'QUEENS    •    EXPRESS',2.139,.354,0,1.719,.008)
    m.block(brass,[.996,1.488,d*.864],[2.132,.052,.029])
  }
  m.mount(van,'Astoria express wagon')
  s.block(x,z,4.758,1.954)
  s.company.push(()=>actor(s,'guest',-.794,-.183,-half,'drive',
    {name:'The impatient truck driver',parent:van,color:'#6f5339',y:.398,fit:hat(s,'cloth',0x57382a)}))
}

export function convoy(s:Stage,bridge:boolean) {
  const astoria=s.id==='astoria'
  s.bounds=bridge ? [-65.7,65.7,-5.3,5.3] : [-57.4,57.4,-6.01,6.01]
  motorCoach(s,-33.64,1.448)
  if (s.id==='ride') patrol(s)
  if (s.id==='bridge') procession(s)
  else {
    const young=s.id==='driving'
    if(astoria) delivery(s)
    else {
      automobile(s,'ford',-10.482,young ? 2.216 : -2.766,half,[
        [young ? 'A country-club member' : 'A salesman driving home',young ? linen : '#614632'],
        [young ? 'A golfer on the way to the club' : 'A Long Island passenger',young ? '#a65f75' : '#586c68',true],
      ])
    }
    automobile(s,bridge ? 'taxi' : 'ford',20.716,-2.717,half,[
      [bridge ? 'A Queens cabman' : 'A family motorist',navy],
      [bridge ? 'An office clerk' : 'A holiday-maker',ivory],
    ])
    automobile(s,'ford',39.448,1.763,half,[['A commuter from the city','#724e3d']])
  }
  // The discovery travels with the cars, clear of the passing fence,
  // bridge trusses, trolley tracks and the two omnibus entrances.
  if (bridge) s.hideaway(-41.615,-2.123,half)
  else s.hideaway(32.441,2.564,-half)
}
