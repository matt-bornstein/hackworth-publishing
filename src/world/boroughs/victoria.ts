import * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { cushion, quilt } from '../../furniture/upholstery'
import { oval, sequence, signs, tau, type P } from '../../furniture/workshop'
import { contact, group, half, PI, random, spark } from '../workshop'
import { black, brass, Detail, iron, lamp, matte, nickel } from './detail'

const { cos, sin, abs }=Math
const tack=paint('lacquer',0x332018), hair=paint('batiste',0x221612)
const shaft=paint('veneer',0x74401b)

// Each horizontal section defines [height, fore/aft centre, half-breadth,
// depth radius, lateral offset, value]. Profiles are measured in metres.
type Section = [number,number,number,number,number?,number?]
function loft(m:Detail,p:Paint,shape:Section[],n=24) {
  m.patch(p,n,shape.length-1,(u,_v,_i,j)=>{
    const [y,z,w,d,x=0,shade=1]=shape[j]
    const a=tau*u
    return [x+w*sin(a),y,z+d*cos(a),shade*(.98+.082*sin(3*a)),u*1.8,y*1.3]
  },true)
}

function limbs(m:Detail,p:Paint,k:number,fore:boolean,blaze:boolean) {
  const x=k*(fore ? .197 : .203)
  const step=fore ? .098*k : -.131*k
  const z=(fore ? .531 : -.622)+step
  const ankle=z-.046
  const knee=fore ? .516+.32*step : -.717+.46*step
  const upper:Section[]=fore ? [
    [.686,.471,.071,.103,x-.008*k,.7],[.773,.459,.084,.125,x,.87],
    [.917,.439,.097,.144,x],[1.061,.451,.137,.172,x],
    [1.268,.432,.171,.203,x-.026*k],[1.462,.38,.145,.188,x-.063*k],
    [1.589,.309,.071,.107,x-.078*k],[1.626,.303,0,0,x-.082*k],
  ] : [
    [.681,-.627,.079,.118,x,.68],[.746,-.553,.093,.139,x,.84],
    [.891,-.469,.113,.181,x],[1.039,-.484,.158,.196,x],
    [1.167,-.559,.172,.248,x-.036*k],[1.349,-.609,.181,.221,x-.048*k],
    [1.514,-.613,.162,.179,x-.077*k],[1.598,-.57,.083,.121,x-.099*k],
    [1.617,-.551,0,0,x-.102*k],
  ]
  loft(m,p,[
    [.082,z-.007,.055,.058,x,.319],[.157,z-.014,.045,.057,x,.28],
    [.194,ankle,.058,.067,x,.28],[.225,ankle-.011,.057,.056,x,.32],
    [.277,ankle-.006,.039,.047,x,.3],[.43,.45*ankle+.55*knee,.038,.051,x,.34],
    [.492,knee,.05,.06,x,.36],[.541,knee,.063,.077,x,.43],
    [.585,knee-.009,.066,.076,x,.48],[.632,knee,.062,.081,x,.62],
    ...upper,
  ],18)
  loft(m,matte(0x45352c),[[.013,z+.019,.086,.11,x],[.046,z+.022,.081,.101,x],
    [.085,z+.011,.076,.091,x],[.125,z,.069,.072,x],[.138,z,.056,.061,x]],20)
  m.turn(iron(0x505052),[x,0,z+.023],[[0,.084],[.018,.087]],20,1.298)
  if (blaze) loft(m,paint('batiste',0xe3d5b6),[
    [.102,z,.072,.085,x],[.159,z-.011,.052,.066,x],[.211,ankle-.008,.061,.071,x],
    [.234,ankle-.009,.057,.061,x],[.268,ankle-.006,.044,.049,x],
  ],16)
}

function head(m:Detail,p:Paint,white:boolean) {
  loft(m,p,[
    [1.25,.514,.221,.224],[1.416,.536,.248,.251],[1.557,.571,.222,.232],
    [1.681,.612,.192,.219],[1.813,.658,.16,.211],[1.938,.731,.139,.203],
    [2.047,.785,.128,.172],[2.13,.817,.103,.134],[2.168,.827,.072,.097],
    [2.191,.843,0,0],
  ],28)
  loft(m,p,[
    [1.584,1.165,0,0,0,.26],[1.619,1.181,.087,.092,0,.25],[1.674,1.19,.114,.127,0,.41],
    [1.753,1.151,.105,.132,0,.56],[1.812,1.098,.098,.134,0,.91],[1.867,1.027,.114,.162],
    [1.914,.959,.139,.193],[1.974,.923,.154,.184],[2.028,.906,.144,.169],
    [2.085,.881,.133,.157],[2.134,.849,.123,.156],[2.18,.839,.092,.105],[2.194,.818,0,0],
  ],32)
  if(white) {
    m.patch(paint('batiste',0xdcc9a9),8,7,(u,_v,_i,j)=>{
      const [y,z,w]=[[1.731,1.301,.017],[1.811,1.239,.038],[1.871,1.19,.022],[1.919,1.157,.018],
        [1.979,1.111,.047],[2.034,1.079,.079],[2.087,1.046,.029],[2.114,1.028,.008]][j]
      return [(u-.5)*w,y,z-.021*(u-.5)**2]
    })
  }
  for(const k of signs) {
    // Concave nostril rims, independent lids, highlights and soft inner ears.
    m.at([k*.082,1.697,1.269],[-.264,k*.72,k*.37],()=>{
      m.bead(black,[0,0,0],[.027,.041,.011],14,7)
      m.tube(tone(p,.53),sequence(16,i=>[.028*cos(i*PI/8),.039*sin(i*PI/8),.006]),.006,6,0,true)
    })
    m.at([.133*k,2.011,.992],[.019,1.014*k,.079*k],()=>{
      m.bead(black,[0,0,0],[.034,.026,.018],20,8)
      m.bead(paint('lacquer',0x422314),[0,.002,.011],[.022,.024,.015],14,6)
      m.bead(black,[0,0,.024],[.016,.012,.005],10)
      m.bead(nickel,[.007,.009,.031],.005)
      m.tube(tone(p,.58),[[-.04,.002,0],[-.021,.029,.009],[0,.034,.013],[.041,.011,0]],.008,7,10)
    })
    m.at([.084*k,2.126,.82],[.159,.32*k,-.225*k],()=>{
      loft(m,p,[[0,0,.047,.049],[.084,0,.042,.06],[.161,.008,.026,.033],[.204,.036,0,0]],14)
      m.bead(hair,[0,.101,.047],[.028,.077,.019],10,5)
    })
    m.bead(tone(p,.91),[k*.107,1.929,.921],[.065,.097,.117],14,8)
    m.tube(tack,[[k*.103,2.151,.802],[k*.158,2.066,.913],[k*.159,1.957,.998],[k*.117,1.762,1.178]],.015,7,18)
    m.tube(tack,[[k*.113,1.778,1.106],[k*.122,1.799,1.166],[k*.052,1.808,1.231],[0,1.808,1.249]],.017,8,10)
    m.at([k*.14,1.757,1.142],[0,0,half],()=>m.hoop(brass,[0,0,0],.049,.009,16))
    m.bead(brass,[k*.163,2.061,.914],.023)
    m.bead(brass,[k*.148,1.791,1.157],.014)
  }
  m.tube(hair,[[-.092,1.659,1.212],[-.052,1.651,1.295],[0,1.642,1.305],[.052,1.651,1.295],[.092,1.659,1.212]],.005,5,19)
  m.tube(tack,[[-.133,2.082,.884],[-.095,2.103,.998],[0,2.117,1.028],[.095,2.103,.998],[.133,2.082,.884]],.014,7,16)
}

function mane(m:Detail) {
  const rand=random(974)
  m.tube(hair,[[0,1.55,.266],[0,1.784,.454],[0,2.08,.637],[0,2.173,.829]],[.079,.064,.057,.052],10,18)
  for(let i=0;i<52;i++) {
    const v=i/51
    const p=tone(hair,.76+rand()*.78),s=i%4 ? -1 : 1
    const z=.268+.521*v, y=1.597+.571*Math.sin(v*1.456)
    m.tube(p,[[0,y,z],[.068*s,y+.067,z-.042],[s*.142,y-.028,z-.097],[s*(.21-.06*v),y-.109-.15*rand(),z-.113]],
      [.014,.026,.018,.002],6,9)
  }
  for(let i=0;i<13;i++) {
    const f=(i-6)/6
    m.tube(hair,[[.026*f,2.173,.864],[.044*f,2.199,.93],[.073*f,2.096,1.037],[.079*f+.033,2.043-.054*rand(),1.074]],
      [.013,.019,.009,.002],5,9)
  }
  for(let i=0;i<24;i++) {
    const a=i*tau/24
    m.tube(tone(hair,.82+.66*rand()),[[.05*sin(a),1.518,-.834],[.037+.066*sin(a),1.287,-.986],
      [.072+.075*sin(a),.889,-1.014-.061*cos(a)],[.08+.069*sin(a),.547,-1.111-.048*cos(a)],
      [.11+.091*sin(a),.146+.155*rand(),-1.197+.06*cos(a)]],[.043,.036,.047,.042,.004],6,16)
  }
}

function bridle(m:Detail,harness:boolean) {
  if(!harness) {
    m.patch(paint('batiste',0x762927),22,16,(u,v)=>{
      const a=(u-.5)*3.05
      return [.377*sin(a),1.236+.464*cos(a),-.476+.731*v]
    },false,true)
    cushion(m,tack,[0,1.652,-.118],[.513,.163,.637])
    m.bead(tack,[0,1.711,-.399],[.251,.147,.101],16,7)
  }
  for(const k of signs) {
    m.tube(tack,[[0,.821,.046],[.239*k,.897,.044],[k*.364,1.201,.048],[k*.286,1.493,.05],[0,1.702,.067]],.031,8,19)
    if(harness) {
      m.tube(tack,[[0,1.634,.277],[k*.202,1.471,.39],[k*.303,1.292,.576],[k*.245,1.094,.696],[0,1.042,.723]],.051,8,20)
      m.tube(tack,[[k*.144,1.76,1.144],[k*.268,1.534,.63],[k*.377,1.382,.13],[k*.434,1.221,-.914],[k*.51,1.273,-1.783]],.012,7,23)
      m.tube(shaft,[[.308*k,1.174,.59],[.399*k,1.006,.321],[.472*k,.921,-1.288],[.538*k,.683,-2.007]],.034,8,19)
      m.tube(tack,[[k*.318,1.29,.535],[k*.416,1.24,-.431],[k*.336,1.195,-.787],[0,1.217,-.94]],.021,8,18)
      m.tube(tack,[[.347*k,1.272,.059],[k*.399,.986,.033],[.467*k,.947,.079]],.023,6)
      for(const [x,y,z] of [[.331,1.303,.597],[.392,1.216,.046],[.438,.985,.011]]) {
        m.bead(brass,[k*x,y,z],[.033,.053,.053],12,6)
      }
    } else {
      m.tube(tack,[[.151*k,1.764,1.174],[.249*k,1.466,.671],[.31*k,1.458,.312],[.27*k,1.718,.082]],.013,6,18)
      m.tube(tack,[[k*.274,1.694,0],[k*.402,1.314,0],[k*.405,1.119,0]],.021,6)
      m.at([k*.409,1.051,0],[0,0,half],()=>m.hoop(nickel,[0,0,0],.079,.012,21))
    }
  }
}

export function horse(parent:T.Object3D,x:number,z:number,yaw:number,harness=false,moving=false) {
  const m=new Detail(), g=group(parent,x,0,z,yaw)
  const which=harness ? 0 : abs(Math.round((x+4.42)/2.25))%3
  const p=paint('batiste',[0x704028,0x432f29,0x976448][which])
  // Barrel, shoulders and croup are one skin with an asymmetric belly,
  // gently flattening along the spine under the saddle.
  const shape=[[-.916,1.393,0,0,0],[-.866,1.369,.151,.129,.174],[-.741,1.338,.268,.243,.289],
    [-.567,1.304,.334,.321,.349],[-.418,1.271,.297,.335,.359],[-.23,1.249,.32,.346,.391],
    [-.067,1.233,.357,.381,.414],[.102,1.239,.367,.399,.436],[.294,1.257,.331,.416,.453],
    [.443,1.274,.298,.378,.404],[.561,1.284,.261,.323,.345],[.687,1.286,.161,.209,.246],
    [.749,1.308,0,0,0]]
  m.patch(p,36,shape.length-1,(u,_v,_i,j)=>{
    const [z,y,w,top,bottom]=shape[j], v=cos(tau*u)
    return [w*sin(tau*u),y+v*(v<0 ? bottom : top),z,.854+.264*v,u*2,z]
  },true,true)
  for(const k of signs) for(const fore of [true,false]) {
    const leg=moving?new Detail():m
    limbs(leg,p,k,fore,fore?k>0:k===-1&&which!==1)
    if(moving) {
      const z=fore?.427:-.571
      const joint=group(g,0,1.33,z)
      joint.name=`${fore?'Fore':'Hind'} ${k<0?'right':'left'} leg`
      leg.mount(group(joint,0,-1.33,-z),'Fetlock and shod hoof')
    }
  }
  head(m,p,which!==1)
  mane(m)
  bridle(m,harness)
  m.mount(g,'bay horse')
  contact(g,0,.016,0,1.799,2.818)
  return g
}

const carriage=paint('lacquer',0x211e25), seat=paint('batiste',0x772431)

function wheel(fixed:Detail,k:number,z:number,r:number,parent:T.Group) {
  let m=new Detail()
  const x=.814*k
  m.at([x,r,z],[0,0,-half*k],()=>{
    m.hoop(black,[0,0,0],r-.034,.037,40,7)
    m.hoop(shaft,[0,0,0],r-.072,.029,40,6)
    m.hoop(brass,[0,.025,0],r-.063,.006,40,5)
    m.turn(carriage,[0,0,0],[[-.123,.07],[-.091,.116],[.075,.118],[.094,.089],[.127,.074]],21)
    m.disc(brass,[0,.139,0],.083,.036,18)
    m.disc(nickel,[0,.167,0],.052,.031,8)
    for(let i=0;i<16;i++) {
      const a=tau*i/16
      m.at([0,0,0],[0,a,0],()=>{
        m.tube(shaft,[[0,0,.098],[.004,.014,.143],[.003,.011,r-.126],[0,0,r-.073]],[.027,.021,.013,.018],7)
        if (!(i%2)) m.bead(brass,[0,.092,.096],.011)
      })
    }
  })
  const axle=group(parent,x,r,z)
  axle.name=z<0?'Back carriage wheel':'Front carriage wheel'
  m.mount(group(axle,-x,-r,-z),'Carriage hub and spokes')
  m=fixed
  // The polished splash guard rolls around the crown of each wheel.
  const point=(u:number,v:number):P=>{
    const a=2.155*(u-.5)
    return [x+.183*(v-.5),r+(.068+r+.009*sin(v*PI))*cos(a),z+(r+.079)*sin(a)]
  }
  m.patch(carriage,21,6,point)
  for(const d of [0,1]) m.tube(brass,sequence(22,i=>point(i/21,d)),.007)
  for(const d of signs) m.rod(carriage,[x-.154*k,r+.094,z],[x-.086*k,r+.476,z+.263*d],.023)
}

export function victoria(parent:T.Object3D) {
  const g=group(parent,0,0,0,half),m=new Detail()
  for (const k of signs) {
    wheel(m,k,-.81,.589,g)
    wheel(m,k,.881,.471,g)
    for (const [z,r] of [[-.81,.589],[.881,.471]]) {
      m.rod(black,[0,r,z],[k*.831,r,z],.047)
      for(let i=0;i<4;i++) m.tube(carriage,sequence(11,j=>[
        .602*k,r+.019*i+.086+.103*((j-5)/5)**2,z+(j-5)*(.096-.013*i),
      ]),.013,6)
      m.block(brass,[.602*k,r+.09,z],[.091,.177,.077],.009)
    }
  }
  m.mould(carriage,[0,0,-.046],[
    [.451,oval(1.079,1.692,.227)],[.562,oval(1.23,2.087,.255)],[.778,oval(1.36,2.41,.267)],
    [.834,oval(1.386,2.432,.278)],
  ])
  m.outline(brass,[0,.821,-.046],oval(1.38,2.432,.278),.012)
  m.block(carriage,[0,.943,-.48],[1.358,.214,.698],.068)
  cushion(m,seat,[0,1.036,-.508],[1.317,.154,.667])
  m.at([0,1.408,-.872],[-.117,0,0],()=>{
    m.block(carriage,[0,0,-.043],[1.403,.732,.143],.063,.097)
    quilt(m,seat,7,5,.038,(u,v,d)=>[(u-.5)*1.328,(v-.5)*.628,.036+d])
    m.tube(brass,[[-.641,-.306,.057],[-.648,.318,.057],[.647,.318,.057],[.641,-.306,.057]],.009)
  })
  // Folded calash: nested flexible bows taper down to the same pair of pivots.
  for(let j=0;j<5;j++) {
    const line:P[]=[[-.683,1.232,-.596],[-.734,1.28+j*.074,-.942],[-.574,1.391+j*.074,-1.212+j*.04],
      [0,1.381+j*.062,-1.251+j*.043],[.574,1.391+j*.074,-1.212+j*.04],[.734,1.28+j*.074,-.942],[.683,1.232,-.596]]
    m.tube(matte(0x2e2a28),line,.053,8,28)
    m.tube(tone(shaft,.73),line.map(([x,y,z])=>[x,y+.028,z-.04]),.011,6,26)
  }
  for (const k of signs) {
    m.block(carriage,[.631*k,1.117,-.463],[.127,.353,.683],.034,.057)
    m.block(seat,[.637*k,1.314,-.443],[.127,.079,.614],.027)
    m.bead(brass,[.711*k,1.234,-.588],.054)
    m.block(carriage,[.714*k,.571,.111],[.416,.052,.649],.011,.059)
    m.block(brass,[k*.756,.601,.107],[.296,.013,.431],.004)
    m.at([k*.652,1.09,.644],[0,0,0],()=>{
      m.turn(brass,[0,0,0],[[-.346,.044],[0,.044],[.084,.093],[.123,.092]],12)
      m.turn(lamp,[0,0,0],[[.116,.071],[.303,.094]],8)
      m.turn(brass,[0,0,0],[[.299,.118],[.346,.087],[.377,.042],[.413,.042]],12)
      for (let j=0;j<4;j++) {
        const a=half*j
        m.rod(black,[.087*cos(a),.099,.087*sin(a)],[.101*cos(a),.313,.101*sin(a)],.009)
      }
    })
    spark(g,.656*k,1.303,.651,0xffb551,.714,.32)
  }
  m.block(carriage,[0,1.023,.834],[1.172,.332,.527],.066)
  cushion(m,seat,[0,1.224,.833],[1.111,.137,.46])
  m.mount(g,'Victoria carriage')
  contact(g,0,.014,0,2.788,3.941)
  return g
}
