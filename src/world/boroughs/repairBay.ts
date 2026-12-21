import type * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { oval, ring, sequence, signs, tau, type P, type XY } from '../../furniture/workshop'
import { contact, half, PI } from '../workshop'
import { teacup } from './belongings'
import { black, brass, Detail, iron, lamp, matte, nickel, plates, trim } from './detail'

const { cos,sin }=Math
const red=iron(0x9b3223), teal=iron(0x356561), dark=iron(0x404543), brassWire=paint('metal',0xa07445)
const timber=paint('veneer',0x775330), cloth=paint('batiste',0x786c58)

function drillPress(m:Detail) {
  // Stepped cone pulleys joined by a taut flat belt above the quill.
  m.block(dark,[0,.052,0],[.542,.091,.718],.024,.044)
  m.turn(teal,[0,0,-.191],[[.066,.183],[.126,.176],[.207,.092],[.23,.091]],24)
  m.disc(nickel,[0,.927,-.191],.073,1.46,20)
  m.block(teal,[0,.784,.024],[.188,.123,.531],.029)
  m.disc(dark,[0,.841,.177],.238,.054)
  for(let j=-3;j<=3;j++) {
    m.block(black,[.047*j,.871,.177],[.014,.007,.324])
    m.disc(nickel,[j*.049,.879,.185],.017,.02,6)
  }
  m.block(teal,[0,1.493,.011],[.319,.313,.621],.054)
  m.disc(dark,[0,1.321,.178],.114,.188,22)
  m.turn(nickel,[0,.921,.178],[[0,.009],[.123,.012],[.132,.03],[.188,.047],[.219,.051],
    [.223,.054],[.242,.052],[.251,.038],[.307,.037]],18)
  m.tube(brassWire,sequence(44,i=>[.013*sin(i*.524),.935+.0025*i,.177+.013*cos(i*.524)]),.004,5)
  for(const z of [-.182,.191]) m.turn(dark,[0,1.628,z],[[0,.047],[.057,.122],[.124,.122],
    [.13,.097],[.192,.097],[.196,.074],[.248,.074],[.253,.043]],24)
  m.outline(black,[0,1.792,0],oval(.201,.571,.095,8),.024,8)
  m.at([.174,1.46,.12],[0,0,-half],()=>{
    m.disc(nickel,[0,.016,0],.067,.14,21)
    for(let i=0;i<3;i++) {
      const a=i*tau/3
      const p:P=[.271*cos(a),.092,.271*sin(a)]
      m.rod(nickel,[0,.061,0],p,.014)
      m.bead(red,p,.037,12,6)
    }
  })
  m.tube(black,[[-.106,1.459,-.288],[-.269,1.231,-.288],[-.277,.213,-.174],
    [-.207,.069,-.22],[-.441,.022,-.151]],.012,6,19)
}

function compressor(m:Detail) {
  for(const d of signs) {
    m.block(dark,[.301*d,.099,0],[.093,.184,.433],.018)
    m.at([.301*d,.112,.182],[half,0,0],()=>{
      m.disc(black,[0,0,0],.106,.098,19)
      m.disc(nickel,[0,.051,0],.054,.017,12)
    })
  }
  m.at([0,.325,0],[0,0,-half],()=>{
    m.turn(red,[0,0,0],[[-.503,.03],[-.487,.12],[-.451,.174],[-.411,.198],[-.377,.208],
      [.378,.208],[.408,.202],[.449,.175],[.484,.123],[.504,.044]],32)
    for(const k of signs) m.disc(dark,[0,k*.315,0],.211,.04,32)
  })
  m.block(dark,[0,.554,0],[.729,.047,.307],.009)
  m.block(teal,[-.167,.679,0],[.267,.216,.224],.027)
  m.at([.184,.669,-.031],[0,0,half],()=>m.disc(dark,[0,0,0],.111,.264,18))
  for (const k of signs) m.at([-.167,.713,0],[0,0,k*.578],()=>{
    m.disc(dark,[0,.137,0],.066,.236,16)
    for(let j=0;j<7;j++) m.disc(j===6 ? nickel : teal,[0,.111+j*.021,0],.091,.012,16)
    m.disc(brass,[0,.278,0],.042,.069,7)
  })
  m.at([-.166,.712,.152],[half,0,0],()=>{
    for(const r of [.207,.229]) m.hoop(dark,[0,0,0],r,.015,28)
    m.disc(brass,[0,.021,0],.039,.067,9)
    for(let i=0;i<7;i++) {
      const a=i*tau/7
      m.rod(teal,[0,0,0],[.21*cos(a),0,.21*sin(a)],.016)
    }
  })
  m.tube(brassWire,[[-.313,.921,0],[-.391,1.002,-.078],[-.42,.644,.007],[-.43,.474,.012]],.016,9,18)
  m.rod(brass,[.354,.523,0],[.354,.983,0],.016)
  m.at([.354,.968,0],[half,0,0],()=>{
    m.disc(dark,[0,0,0],.12,.089)
    m.hoop(nickel,[0,.048,0],.109,.009)
  })
  m.dial(plates.gauge,[.354,.968,.054],.103)
  m.beam(black,[.354,.968,.057],[.414,1.002,.058],.006)
  m.tube(black,[[.405,.484,.037],[.646,.243,.031],[.541,.033,.404],
    [.217,.022,.521],[-.196,.023,.529],[-.283,.019,.42]],.022,8,19)
  for (let j=0;j<4;j++) m.hoop(black,[.033,.043*j+.024,.633],.283,.022,21)
}

function toolCart(m:Detail) {
  for(const k of signs) for(const d of signs) {
    m.at([k*.379,.091,d*.178],[half,.259*d,0],()=>{
      m.disc(black,[0,0,0],.089,.04,18)
      m.disc(nickel,[0,0,0],.049,.048,12)
    })
    m.block(dark,[k*.379,.153,d*.178],[.058,.161,.079])
  }
  m.block(red,[0,.518,0],[.934,.668,.532],.016,.024)
  m.block(black,[0,.501,.267],[.856,.587,.019])
  for(let i=0;i<5;i++) {
    const y=.279+i*.113
    m.block(tone(red,.831+.072*(i%3)),[0,y,.286],[.841,.099,.042],.008)
    m.block(nickel,[0,y+.013,.312],[.612,.021,.028],.006)
    m.block(trim,[-.367,y+.006,.309],[.082,.028,.005])
  }
  m.block(timber,[0,.873,0],[.977,.071,.57],.016)
  m.at([0,1.103,-.228],[-.13,0,0],()=>{
    m.block(red,[0,0,0],[.908,.411,.058],.012)
    m.block(dark,[0,0,.032],[.834,.341,.017])
    for(let j=0;j<9;j++) {
      const x=-.333+j*.086
      m.rod(nickel,[x,-.127,.051],[x,.119-.009*j,.051],.009)
      m.rod(j%3 ? timber : red,[x,-.118,.049],[x,-.033,.049],.021,.025)
      m.block(nickel,[x,.111-.009*j,.05],[.029,.025,.015])
    }
    m.block(brass,[0,-.069,.081],[.747,.024,.021])
  })
  // Socket trays with true open bores. Several pieces are lying loose.
  for(let j=0;j<11;j++) {
    const x=-.382+.058*j,r=.026-.001*j
    m.turn(nickel,[x,.911,-.082],[[0,r],[.066,r],[.077,r-.002],[.077,.68*r],[.024,.68*r]],14,1,false)
    m.disc(black,[x,.942,-.082],.72*r,.003,10)
  }
  m.at([-.094,.929,.139],[.028,.186,0],()=>{
    m.rod(nickel,[-.197,0,0],[.13,0,-.037],.018)
    m.rod(black,[.016,0,-.021],[.143,0,-.037],.024)
    m.disc(dark,[-.213,.004,0],.048,.037,13)
    m.disc(nickel,[-.213,.019,0],.027,.021,8)
  })
  m.tube(dark,[[-.441,.741,-.188],[-.578,.792,-.171],[-.582,.792,.173],[-.441,.741,.191]],.017,8,13)
  m.print(plates.oil,[.342,1.012,.228],.096,.169)
  m.turn(red,[.342,.91,.148],[[0,.081],[.202,.076],[.216,.039],[.238,.037]],18)
  m.disc(brass,[.342,1.156,.148],.044,.027,14)
}

function lunchPail(m:Detail) {
  m.block(iron(0x63706c),[0,.091,0],[.309,.187,.166],.018,.037)
  m.at([0,.188,0],[0,0,half],()=>m.disc(dark,[0,0,0],.087,.301))
  m.block(nickel,[0,.141,0],[.314,.016,.172],.005,.035)
  m.tube(black,[[-.071,.249,0],[-.063,.31,0],[.069,.31,0],[.077,.248,0]],.012,6,10)
  m.block(brass,[0,.153,.093],[.037,.057,.013],.004)
}

function breakTime(m:Detail,mourning:boolean) {
  m.turn(timber,[0,0,0],[[.649,.327],[.693,.329],[.711,.314]],28)
  for(let i=0;i<4;i++) {
    const a=i*half+PI/4
    m.beam(timber,[.316*sin(a),0,.316*cos(a)],[.225*sin(a),.671,.225*cos(a)],.044)
  }
  m.hoop(dark,[0,.22,0],.279,.014)
  teacup(m,[.164,.715,.084],trim)
  if (mourning) {
    teacup(m,[-.152,.716,.088],trim)
    m.disc(trim,[0,.72,-.128],.144,.013)
    for(const x of [-.056,.057]) m.block(matte(0xbd884c),[x,.754,-.118],[.095,.041,.148],.017)
  } else m.at([-.061,.711,-.104],[0,.211,0],()=>lunchPail(m))
  m.at([.021,.716,.157],[-half,0,.189],()=>m.print(plates.bill,[0,0,0],.147,.206))
  for(const k of signs) m.at([k*.519,0,-.064],[0,-k*1.319,0],()=>{
    m.disc(timber,[0,.46,0],.21,.057,24)
    for(let i=0;i<3;i++) {
      const a=i*tau/3
      m.rod(timber,[.188*sin(a),0,.188*cos(a)],[.119*sin(a),.449,.119*cos(a)],.023)
    }
    m.hoop(dark,[0,.17,0],.162,.013)
    if(k===1 && !mourning) {
      m.patch(cloth,23,16,(u,v)=>{
        const fold=.019*sin(u*31)
        return [(u-.5)*.269,.497+fold-.211* Math.max(0,1-v*3),.249-.336*v,.91+fold*9]
      })
    }
  })
}

function workshopWall(m: Detail) {
  const path=ring(.059,20)
  // Spare four-cylinder head gasket hanging on a nail.
  const holes:XY[][]=[]
  for(let i=0;i<4;i++) holes.push(path.map(([x,z])=>[x+(i-1.5)*.14,z]))
  m.at([-.886,2.411,-6.592],[half,0,.167],()=>{
    m.face(nickel,[0,0,0],oval(.627,.19,.041),false,undefined,holes)
  })
  m.rod(brass,[-.887,2.486,-6.806],[-.887,2.486,-6.569],.014)
  m.at([-4.626,1.255,-2.221],[0,half,0],()=>{
    for(const i of [-1,0,1]) {
      const x=i*.227
      m.turn(teal,[x,0,0],[[0,.054],[.166,.054],[.185,.031],[.251,.023]],17)
      m.disc(brass,[x,.252,0],.027,.026,12)
      m.panel(trim,[x,.088,.056],.083,.091)
    }
  })
  m.at([1.754,2.371,-6.622],[0,0,-.021],()=>{
    m.block(timber,[0,0,0],[1.301,.784,.071])
    m.panel(matte(0x202822),[0,0,.043],1.231,.701)
    for(let i=0;i<8;i++) {
      const y=.243-.063*i
      m.print(plates.bill,[-.466+.042*cos(i),y,.05+i*.001],.169,.134)
      for(let j=0;j<11;j++) m.block(trim,[-.272+j*.076,y+.007*sin(i+3*j),.046],[.046+.031*cos(i+j),.011,.003])
    }
  })
  // Swinging trouble lamp, suspended clear of the Ford and its chain tackle.
  const at:P=[.962,2.109,-2.442]
  m.tube(black,[[1.887,3.094,-2.464],[1.321,2.723,-2.378],at],.013,7,15)
  m.turn(dark,at,[[-.118,.063],[-.037,.061],[0,.038]],16)
  m.bead(lamp,[.962,1.911,-2.442],[.053,.094,.053],13,8)
  for(let i=0;i<9;i++) {
    const x=.091*sin(i*tau/9),z=.091*cos(i*tau/9)
    m.tube(nickel,[[.962+.66*x,2.011,-2.442+.66*z],[.962+x,1.873,-2.442+z],[.962,1.778,-2.442]],.004,5,6)
  }
}

export function repairBay(g:T.Object3D,mourning:boolean) {
  const m=new Detail()
  m.at([1.114,.037,-1.321],[0,-.228,0],()=>toolCart(m))
  m.at([-4.278,.035,-4.551],[0,.738,0],()=>drillPress(m))
  m.at([-3.21,.035,-3.892],[0,.321,0],()=>compressor(m))
  m.at([-3.011,.034,-2.249],[0,.135,0],()=>breakTime(m,mourning))
  workshopWall(m)
  for(const [x,z,w,d] of [[1.114,-1.321,1.693,1.231],[-4.278,-4.551,1.222,1.363],
    [-3.21,-3.892,1.911,1.366],[-3.011,-2.249,2.133,1.131]]) contact(g,x,.033,z,w,d)
  m.mount(g,'compressor, tool cart and lunch pails')
}
