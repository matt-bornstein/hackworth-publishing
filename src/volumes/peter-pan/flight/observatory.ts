import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { garland, screw } from '../../../furniture/ornament'
import { front, pi, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { half } from '../../../world/workshop'
import { chartDesk, transit } from './instruments'
import { copper, flint, frame, glass, iron, lime, make, oak, origin, panel, piercing, rectangle,
  rim, station, stone, vault } from './studio'

const {sin,cos} = Math

const radius = 2.16, width = 2*radius*Math.tan(pi/12)
function casement(m: Workshop) {
  const light = vault(0,.812,1.792,.383,.424)
  piercing(m,lime,rectangle(0,1.178,width,2.356),2.048,radius,[light])
  rim(m,stone,light,[[-.013,2.01],[-.013,2.036],[.019,2.044],[.031,2.012],[.053,2.029],[.074,2.067]])
  rim(m,stone,light,[[-.009,2.051],[-.009,2.152],[0,2.164],[.021,2.181],[.029,2.202],
    [.057,2.214],[.077,2.186],[.083,2.149]])
  m.block(oak,[0,.768,2.121],[.957,.062,.381],.007)
  m.block(stone,[0,.707,2.201],[.918,.063,.187],.008)
  for (const k of signs) {
    m.block(iron,[.531*k,1.166,2.171],[.076,2.341,.083],.008)
    m.block(brass,[.531*k,1.166,2.214],[.014,2.342,.012],.003)
    m.block(oak,[.531*k,1.166,2.016],[.073,2.331,.087],.006)
    m.at([.521*k,1.166,2.218],front,()=>{
      for (let j=-3;j<4;j++) screw(m,[0,0,.313*j],.012)
    })
    m.block(oak,[.362*k,1.296,2.102],[.051,.962,.064],.006)
    m.rod(brass,[.132*k,.81,2.097],[.132*k,1.819,2.097],.009)
  }
  panel(m,glass,light,2.09,2.096,0)
  for (const y of [.821,1.292,1.791]) m.block(oak,[0,y,2.104],[.764,.042,.073],.006)
  for (let i=1;i<8;i++) {
    const a = pi*i/8
    m.rod(brass,[0,1.79,2.1],[.376*cos(a),1.79+.419*sin(a),2.1],.008)
  }
  m.at([0,1.791,2.116],front,()=>m.hoop(bronze,origin,.121,.012,32,8))
  rim(m,flint,rectangle(0,.372,.786,.392),[[0,2.157],[.008,2.184],[.042,2.198],[.074,2.139]])
  garland(m,[0,.349,2.158],.712,copper)
  m.block(flint,[0,.068,2.146],[width,.136,.231],.011)
  m.block(oak,[0,.092,2.027],[width,.184,.082],.009)
}

function dome(m: Workshop) {
  // Leave a meridian open *all* the way to the crown. The vertical
  // tracks at the bottom carry the folded-back shutter and its rollers.
  m.turn(iron,origin,[[2.302,2.001],[2.306,2.291],[2.318,2.359],[2.383,2.359],[2.414,2.261],
    [2.461,2.231],[2.463,2.013],[2.302,2.001]],72,1,false)
  for (const h of [2.312,2.393]) m.hoop(brass,[0,h,0],2.344,.021,88,9)
  const arc = tau-.45
  const d = (t: number,v: number,r: number): P=>{
    const a = pi+.225+arc*t, b = v*half
    return [r*sin(a)*cos(b),2.419+sin(b)*r,r*cos(a)*cos(b)]
  }
  for (let j=0;j<18;j++) {
    const patina = tone(copper,.71+.235*sin(j*7.3))
    for (let k=0;k<6;k++) {
      m.patch(patina,10,8,(u,v)=>{
        const [x,y,z] = d((j+u)/18,(k+v)/6,2.233+.02*(1-v)+.008*sin(pi*u))
        return [x,y,z,.76+.24*sin(pi*v),u*.726,(k+v)*.59]
      })
    }
    m.patch(oak,10,30,(u,v)=>[...d((j+u)/18,v,2.214),.8,u*.702,v*3.56],false,true)
  }
  for (let i=0;i<=18;i++) {
    m.tube(copper,sequence(38,j=>d(i/18,j/37,2.26)),.029,9)
    m.tube(bronze,sequence(38,j=>d(i/18,j/37,2.20)),i%3?.012:.036,9)
    for (let j=0;j<22;j++) m.bead(brass,d(i/18,j/24,2.291),.011,9)
  }
  m.at([0,4.661,0],origin,()=>{
    m.turn(iron,origin,[[0,.268],[.036,.257],[.049,.217],[.155,.139],[.193,.136],[.221,.119]],40)
    m.turn(gilt,origin,[[.219,.079],[.287,.126],[.319,.113],[.38,.038],[.566,0]],30)
  })
  for (const j of [0,1]) {
    for (const r of [2.226,2.282,2.339]) m.tube(iron,sequence(53,i=>d(j,i/52,r)),.031,12)
    for (let i=0;i<9;i++) {
      const p = d(j,i/10,2.316)
      m.bead(gilt,p,.041,16,8)
    }
  }
}

export function observatory(s: Stage) {
  const x = 8, z = 4.6, room = station(s.fixed,'The meridian room · rotating copper dome',x,z)
  const bays = []
  for (let i=0;i<12;i++) {
    const yaw = pi*i/6
    if (i===9) continue // west door
    bays.push(frame(0,0,0,yaw))
    for (let j=0;j<5;j++) {
      const u = width*(j-2)/5
      s.block(x+u*cos(yaw)+2.126*sin(yaw),z+2.126*cos(yaw)-u*sin(yaw),.442,.442)
    }
  }
  make(room,'Fanlights and starry casements',casement,bays)
  make(room,'Slit in the patinated hemisphere',dome)
  make(room,'Transit telescope · graduated verniers and lenses',transit)
  s.block(x,z,1.123,1.81)
  chartDesk(s,9.46,4.6,-half,true)
}
