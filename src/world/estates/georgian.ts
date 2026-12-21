import { half, PI } from '../workshop'
import { handrail, spindle } from './balustrade'
import { climber } from './climbers'
import { brass, brick, iron, ivory, limestone, paint, verdigris } from './finishes'
import { entrance, roundel, Wall, windowBay } from './joinery'
import { both, Mason, rect, seq, tau } from './mason'
import { cornice, cyma, flower, frieze, pendant, quoins, spiral, steps } from './ornament'
import { basement, chimney, dormer, drain, gable, hip } from './roof'

const eave=7.924
const holly=paint('cut',0x1f3c32)
const bone=paint('cut',0xefdfc8)
const stripe=paint('fabric',0x718a75)
const canvas=paint('fabric',0xffedd2)

function ionic(m: Mason) {
  m.block(limestone,0,.09,0,1.016,.207,1.016,.019)
  m.block(ivory,0,.239,0,.949,.121,.949,.017)
  m.turn(ivory,0,0,0,[
    [.473,.291],[.472,.339],[.43,.35,.68],[.469,.388],[.472,.413],[.45,.442],
    [.411,.452,.77],[.382,.483,.57],[.38,.531,.64],[.41,.554],[.411,.579],[.387,.612],[.353,.651],
  ],44)
  // A slight entasis, with twenty-four hollow flutes fading into the fillets.
  const rings=[.647,.664,.699,.814,1.26,2.68,4.947,6.289,6.45,6.493,6.52]
  const flutes=m.fine ? 24 : 16
  m.grid(ivory,flutes*(m.fine ? 7 : 3),rings.length-1,(u,_v,_i,j) => {
    const a=tau*u, h=rings[j], t=(h-.647)/5.873
    const r=.351-.063*t+.019*Math.sin(PI*t)
    const f=Math.abs(Math.sin(a*flutes*.5))*Math.min(1,t*81,(1-t)*81)
    return [(r-.019*f)*Math.sin(a),h,(r-.019*f)*Math.cos(a),1-.258*f,u*tau*r,h]
  })
  m.turn(ivory,0,0,0,[
    [.289,6.51],[.326,6.546],[.334,6.583],[.312,6.609,.69],[.32,6.741],[.351,6.773],
    [.348,6.834,.67],[.382,6.866],[.397,6.938],[.412,6.97],[.398,6.993,.66],[.443,7.03],
  ],42)
  m.grid(paint('relief'),72,1,(u,v) => {
    const r=.334+v*.027
    return [r*Math.sin(tau*u),6.611+.147*v,r*Math.cos(tau*u),.89,u*7,.255+.237*v]
  })
  for (let j=0;j<28;j++) {
    const g=m.at(0,6.686,0,j*tau/28)
    g.bead(ivory,0,0,.347,.026,.054,.021,9)
    g.beam(ivory,[.034,-.049],[.042,.056],.351,.011,.017,.003)
  }
  for (let j=0;j<4;j++) {
    const foot=m.at(0,0,0,j*half)
    foot.rim(ivory,rect(.841,.099,0,.099),[[0,.509],[.012,.521],[.028,.516],[.034,.504]])
  }
  m.block(ivory,0,7.081,0,.887,.149,.779,.025)
  m.block(ivory,0,7.194,0,1.068,.107,.958,.017)
  for (const s of both) {
    const g=m.at(0,7.006,0,s>0 ? 0 : PI)
    for (const d of both) {
      const x=d*.384
      g.at(x,0,0,0,0,half).turn(bone,0,0,0,[[0,.315],[.134,.315],[.14,.382],[.155,.409],[0,.409]],20)
      spiral(g,ivory,x,0,.414,.145,d)
    }
    frieze(g,0,.053,.397,.472,.109,0)
    if (m.fine) for (let i=-2;i<=2;i++) flower(g,ivory,i*.1,-.091,.36,.063,6)
  }
}

/** Painted canvas over bent irons. Each stripe ends in a pendant scallop. */
function awning(m: Mason, w: number) {
  const n=11, width=w/n
  for (let j=0;j<n;j++) {
    const p=j%2 ? canvas : stripe
    const x=(j/n-.5)*w
    m.grid(p,2,m.fine ? 9 : 5,(u,v) => {
      const a=(1-v)*half
      return [x+width*u,.49*(Math.cos(a)-1)-.014*Math.sin(PI*u),.077+.579*Math.sin(a),
        .779+.21*v,u,v]
    })
    m.grid(p,6,1,(u,v) => [x+width*u,-.503-(1-v)*(.077+.059*Math.sin(PI*u)),.656,v ? .71 : .99,u,v])
  }
  for (const s of both) m.tube(iron,[[s*w*.47,-.791,0],[s*w*.47,-.481,.644]],.015)
  m.block(verdigris,0,.006,.071,w+.091,.074,.158,.01)
}

function railing(m: Mason, w: number) {
  m.block(bone,0,.063,0,w,.138,.227,.011)
  const count=Math.round(w/.231)
  for (let j=0;j<count;j++) {
    const x=w*((j+.5)/count-.5)
    spindle(m.at(x,.123),false)
  }
  m.block(ivory,0,.712,0,w,.115,.201,.012)
  handrail(m.at(0,.806),bone,w+.04,.137)
  for (const s of both) {
    const x=s*(w/2-.079)
    m.block(ivory,x,.399,0,.265,.823,.262,.018)
    m.rim(bone,rect(.162,.532,x,.391),[[0,.128],[.006,.149],[.02,.154],[.033,.129]])
    m.turn(bone,x,.893,0,[[.124,0],[.122,.031],[.089,.046],[.081,.071]],18)
    m.block(ivory,x,.857,0,.316,.088,.311,.014)
    m.bead(ivory,x,.995,0,.107,.118,.107,11)
  }
}

function pediment(m: Mason) {
  const w=9.356, r=w/2, rise=2.546
  m.panel(bone,[[-r,0],[r,0],[0,rise]],-2.859,.036)
  cornice(m,ivory,w+.382,.074,.481,3)
  gable(m.at(0,.091,.342),w+.407,6.789,rise+.061,ivory)
  for (const s of both) {
    m.beam(ivory,[s*r,-.119],[0,rise-.119],.141,.218,.36,.014)
    m.beam(holly,[s*r,.071],[0,rise+.071],.212,.038,.255)
    if (m.fine) for (let i=0;i<22;i++) {
      const t=.033+i/24
      m.at(s*r*t,rise*(1-t)-.216,.166,0,-s*Math.atan2(rise,r))
        .block(ivory,0,0,0,.079,.111,.149,.006)
    }
  }
  roundel(m.at(0,1.085,.038),.944,.565,ivory,false,12)
  for (const s of both) {
    const garland=m.at(1.996*s,.789,.084)
    for (const r of [.457,.323]) {
      garland.tube(ivory,seq(21,i => [s*(i/10-1)*.794,.39-.036*i-r*Math.sin(PI*i/20),0]),.039,.029,7)
    }
    flower(garland,ivory,-s*.798,.39,.036,.171)
    flower(garland,ivory,s*.798,-.337,.038,.114)
  }
}

function portico(m: Mason) {
  steps(m)
  for (const x of [-3.8,-1.58,1.58,3.8]) ionic(m.at(x,0,2.38))
  m.block(ivory,0,7.612,1.39,9.217,.774,3.059,.035)
  for (const s of both) {
    const side=m.at(s*4.609,0,1.414,s*half)
    cornice(side,ivory,3.045,8.037,.32,3)
    cyma(side,ivory,3.066,7.421,.163)
  }
  const ceiling=m.at(0,7.221,1.48,0,0,half)
  if (m.fine) for (let j=-3;j<=3;j++) for (const z of [-.618,.618]) {
    ceiling.rim(bone,rect(1.056,1.039,j*1.204,z),[[0,0,.57],[.032,.063],[.061,.063],[.074,.051],[.081,0,.68]])
  }
  pendant(m.at(0,0,1.479),7.229,1.367,1.318)
  pediment(m.at(0,7.935,2.866))
}

function brickwork(wall: Wall, base = .411) {
  const { frame:m, w }=wall
  wall.close(brick)
  basement(m,w,limestone,ivory,base)
  quoins(m,ivory,w,7.236,.327,base)
  m.block(ivory,0,4.015,.037,w+.064,.124,.155,.011)
  cyma(m,ivory,w+.13,4.167,.173)
  cornice(m,ivory,w+.237,eave,.434,2)
}

function frenchPair(wall: Wall, x: number, downstairs: number, upstairs: number, view: number,
  open = false, shaded = false) {
  windowBay(wall,x,.603,1.421,2.704,{french:true,open,view,light:downstairs})
  windowBay(wall,x,4.673,1.205,2.084,{shutters:holly,view:(view+1)%6,light:upstairs})
  if (shaded) awning(wall.frame.at(x,3.558),1.857)
  for (const y of [.557,4.631]) {
    wall.frame.block(holly,x,y+.054,-.024,1.268,.057,.079,.008)
  }
  // Gauged jack arches: brick soldiers fan out from the opening, leaving
  // narrow joints and a pale central key. Their orientation follows the cut.
  if (wall.frame.fine) for (const [y,w] of [[3.529,1.672],[6.978,1.431]]) {
    const head=wall.frame.at(x,y)
    for (let i=-6;i<=6;i++) {
      const l=(i-.467)/13, r=(i+.467)/13, h=i===0 ? .257 : .211
      const p=i===0 ? bone : paint('cut',[0x954933,0x81372d,0xa0513b][Math.abs(i)%3])
      head.panel(p,[[l*w,0],[r*w,0],[r*(w+.173),h],[l*(w+.173),h]],-.016,.059,.007)
    }
  }
}

function front(m: Mason) {
  const centre=new Wall(m,9.18,eave)
  const on = m.bright ? 1 : 0
  entrance(centre,'buchanan')
  for (const s of both) {
    windowBay(centre,s*1.352,.497,.381,2.335,{light:.67*on,view:1,small:true})
    frenchPair(centre,s*2.942,s<0 ? .85*on : 0,s>0 ? 1.051*on : 0,s>0 ? 1 : 3,!on)
    // Side lights of the Palladian window over the entrance.
    windowBay(centre,s*1.283,4.637,.457,1.679,{small:true,light:0})
    m.block(ivory,s*1.312,6.402,.06,.781,.138,.209,.012)
  }
  windowBay(centre,0,4.637,1.593,2.481,{arch:.788,light:0,french:true})
  m.block(ivory,0,4.463,.1,3.537,.121,.293,.013)
  brickwork(centre,.322)
  portico(m)
  for (const s of both) {
    const wing=m.at(7.545*s,0,-.416)
    const wall=new Wall(wing,5.91,eave)
    // During the vigil two upstairs lights shine among the vines; below
    // them the curtains of Daisy's room glow pink (chap. VII).
    frenchPair(wall,-1.435*s,s>0 ? .831*on : 0,s>0 ? .922*on : 0,s>0 ? 4 : 1,!on)
    frenchPair(wall,1.435*s,s<0 ? .699*on : 0,0,5,false,!on)
    brickwork(wall)
    drain(wing,s*2.687,7.64)
    m.block(brick,s*4.517,3.959,-.207,.144,7.912,.427)
    for (const x of [-1.435,1.435]) dormer(wing.at(x,7.98,.607),false,1.531)
    climber(wing,[[s*2.422,.052],[s*2.461,1.563],[s*2.47,3.831],[s*.624,4.035],[s*.228,5.617]],.237)
    climber(wing,[[-s*2.281,0],[-s*2.473,2.748],[-s*2.202,3.726],[-s*2.416,5.075],[-s*2.479,7.081]],.279)
    climber(m,[[s*4.116,.113],[s*4.366,1.858],[s*3.949,3.615],[s*4.164,5.972],[s*4.002,7.161]],.216)
  }
  const rosy=m.at(7.545,0,-.416)
  climber(rosy,[[-2.39,6.124],[-2.112,6.96],[-1.272,7.221],[-.229,6.792],[-.177,5.871]],.213)
  climber(rosy,[[-2.308,3.813],[-1.464,3.992],[-.312,4.031],[.081,3.219]],.193)
}

function veranda(m: Mason) {
  const centre = new Wall(m,7.314,eave)
  for (const x of [-2.171,0,2.171]) {
    windowBay(centre,x,.561,1.561,2.736,{french:true,open:x!==0,light:m.bright ? .673 : 0})
    windowBay(centre,x,4.662,1.308,2.039,{light:m.bright && x>0 ? .71 : 0})
  }
  brickwork(centre)
  // Garden-side terrace, imposts and turned balusters.
  m.block(limestone,0,.128,.432,7.271,.287,.882,.021)
  m.block(ivory,0,4.032,.423,7.488,.254,1.19,.018)
  cornice(m.at(0,0,.963),ivory,7.429,4.141,.209,2)
  for (const x of [-3.346,-1.076,1.076,3.346]) {
    const g=m.at(x,.266,.736)
    g.block(ivory,0,.105,0,.451,.211,.436,.022)
    g.turn(ivory,0,0,0,[[.193,.172],[.218,.239],[.182,.283],[.154,.36],[.122,3.225],
      [.143,3.302],[.147,3.365],[.199,3.437],[.219,3.459]],24)
    g.block(ivory,0,3.546,0,.441,.212,.451,.014)
  }
  railing(m.at(0,4.13,.856),6.945)
}

export function georgian(root: Mason) {
  const m=root.closeUp()
  front(m)
  const rear=m.at(0,0,-8,PI)
  veranda(rear.at(0,0,.327))
  for (const s of both) {
    const wing=rear.at(s*7.0785)
    const wall=new Wall(wing,6.843,eave)
    for (const x of [-1.653,1.653]) frenchPair(wall,x,0,0,x>0 ? 3 : 5,false,true)
    brickwork(wall)
    drain(wing,s*3.131,eave)
    rear.block(brick,s*3.613,3.943,.163,.1,7.917,.357)
    const side=m.at(10.5*s,0,-4.208,s*half)
    const end=new Wall(side,7.584,eave)
    for (const x of [-2.376,0,2.376]) frenchPair(end,x,x===0 && m.bright ? .629 : 0,0,x>0 ? 3 : 0,x===0,x!==0)
    brickwork(end)
    drain(side,s*3.578,7.673)
    climber(side,[[-3.426,.023],[-3.413,2.992],[-2.368,4.083],[-1.125,4.223],[-1.361,6.759]],.291)
    climber(side,[[-1.158,.043],[-1.276,1.539],[-1.177,3.126],[-.441,4.13],[.884,4.217]],.205)
    climber(wing,[[.054,.021],[-.046,1.832],[-.244,3.689],[-.632,5.97]],.211)
  }
  hip(m.at(0,eave,-4.17),[[21.97,8.67,0],[15.628,2.03,2.705]])
  for (const x of [-8.316,-5.157,-2.245,0,2.245,5.157,8.316]) dormer(rear.at(x,8.021,.462))
  for (const s of both) {
    chimney(m.at(7.252*s,9.311,-3.286,half),1.331,2.824,3)
    chimney(m.at(9.564*s,8.238,-5.67,half),1.157,3.013,3)
    dormer(m.at(10.841*s,8.093,-3.623,s*half))
  }
  const walk=m.at(0,10.704,-4.17)
  walk.block(verdigris,0,0,0,8.712,.141,2.041,.009)
  for (const s of both) {
    railing(walk.at(0,.05,s*.843),8.243)
    railing(walk.at(s*4.027,.05,0,s*half),1.736)
    for (let i=0;i<3;i++) walk.bead(brass,(i-1)*2.142,.863,s*.843,.047)
  }
}
