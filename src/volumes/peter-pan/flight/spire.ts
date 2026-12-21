import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { leaf, rosette } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, half } from '../../../world/workshop'
import { flightMarks } from './marks'
import { copper, flint, frame, iron, make, oak, origin, panel, piercing, rectangle, rim, roundBlock,
  station, stone } from './studio'

const { sin,cos,atan,abs } = Math

/** Each half of a lancet is struck about a separate centre, sharing the
 * vertical tangent of its own jamb. The last voussoir closes the point. */
function lancet(x: number, base: number, spring: number, r: number, rise: number) {
  const d = (rise*rise-r*r)/(2*r), limit = atan(rise/d)
  return [[x-r,base],[x+r,base],...sequence<XY>(33,i=>{
    const a = (1-abs(i-16)/16)*limit
    return [x+(i<=16?1:-1)*((r+d)*cos(a)-d),spring+(r+d)*sin(a)]
  })] satisfies XY[]
}

function foil(x: number, y: number, r: number, lobes: number) {
  return sequence<XY>(54,i=>{
    const t = tau*i/54, w = r*(.813+.187*cos(lobes*(t-half)))
    return [x+w*cos(t),y+w*sin(t)]
  })
}

/** Looking clean through the spire, one sees the bronze lip, the
 * clapper, and a piece of sky through the far side of the chamber. */
function soundLight(m: Workshop) {
  const lanc = lancet(0,.803,2.144,.352,.703), rose = foil(0,3.217,.246,4)
  piercing(m,stone,rectangle(0,2.12,.978,3.011),1.04,1.183,[lanc,rose])
  rim(m,tone(stone,1.086),lanc,[[-.015,1.03,.46],[-.015,1.146,.64],[0,1.172,.71],[.009,1.211],
    [.023,1.224],[.037,1.203],[.05,1.191,.74],[.063,1.212],[.079,1.246],
    [.092,1.254],[.104,1.237],[.113,1.203],[.125,1.167]])
  rim(m,tone(stone,1.11),rose,[[-.017,1.055],[-.017,1.185],[.012,1.211],[.025,1.196],[.04,1.162]])
  rim(m,brass,rose,[[.013,1.206],[.017,1.218],[.021,1.203]])
  for (const k of signs) {
    const x = k*.413
    m.turn(flint,[x,.704,1.223],[[0,.071],[.061,.073],[.073,.057],[.089,.057],[.103,.043],
      [.116,.049],[.127,.04],[.141,.035],[1.283,.035],[1.306,.042],[1.32,.046],[1.352,.051],
      [1.379,.076],[1.413,.066],[1.437,.057]],22)
    m.flutes(stone,[x,.835,1.223],8,[[0,.038,0],[.057,.042,.007],[1.119,.04,.007],[1.156,.035,0]])
    for (let j=0;j<7;j++) {
      const a = tau*j/7
      m.at([x,2.001,1.223],[0,a,0],()=>leaf(m,stone,[0,0,.042],.09,.017))
    }
    for (let i=0;i<5;i++) {
      const y = 1.047+.304*i
      m.block(iron,[k*.312,y,1.111],[.059,.031,.081],.005)
      m.bead(brass,[k*.313,y,1.157],.008)
    }
    m.rod(iron,[k*.294,.816,1.115],[k*.294,2.49,1.115],.009)
    m.at([.341*k,3.015,1.177],[0,0,.312*k],()=>leaf(m,stone,origin,.371,.075))
  }
  m.block(tone(stone,.84),[0,.705,1.198],[.937,.121,.209],.011)
  m.block(stone,[0,.787,1.174],[.932,.044,.303],.009)
  m.block(flint,[0,3.592,1.195],[.964,.064,.207],.011)
  for (let i=-4;i<=4;i++) {
    m.block(stone,[i*.093,3.652,1.243],[.064,.081,.113],.01)
    m.bead(brass,[i*.093,3.653,1.301],.012,10)
  }
}

function pinnacle(m: Workshop) {
  for (let j=0;j<14;j++) {
    const d = j<3?.452:j<9?.355:.304
    m.block(tone(stone,.83+.144*cos(j*2.7)),[0,.132+j*.262,1.319],[.268,.259,d],.013)
  }
  for (const y of [.32,.74,2.34,3.553,3.716]) {
    const d = y<1?.53:.449
    m.block(stone,[0,y,1.324],[.321,.082,d],.011)
    m.block(flint,[0,y-.059,1.338],[.278,.046,d-.044],.009)
  }
  const narrow = lancet(0,.949,1.881,.061,.186)
  rim(m,stone,narrow,[[0,1.489],[0,1.556],[.019,1.568],[.047,1.524],[.051,1.46]])
  for (const h of [1.152,1.457,1.786]) rosette(m,[0,h,1.493],.049,stone)
  for (const k of signs) {
    const pos: P = [k*.114,2.41,1.472]
    m.turn(stone,pos,[[0,.042],[.036,.051],[.05,.035],[.134,.031],[.909,.031],[.974,.052],[1.124,.033]],16)
  }
  // Three leaves curve round the underside of the projecting waterspout.
  for (let j=-1;j<2;j++) {
    m.tube(stone,[[.037*j,2.824,1.455],[.059*j,3.01,1.544],[.079*j,3.15,1.693],
      [.073*j,3.146,1.771]],[.052,.063,.041,.022],10,24)
    m.at([.07*j,3.144,1.712],[-.68,0,.33*j],()=>leaf(m,stone,origin,-.163,.044))
  }
  m.block(flint,[0,3.206,1.613],[.204,.075,.424],.012)
  for (const k of signs) m.block(stone,[k*.091,3.266,1.63],[.041,.066,.358],.009)
  m.turn(stone,[0,3.74,1.413],[[0,.156],[.132,.184],[.184,.175],[.202,.113],[.303,.147],[.41,.14],
    [.434,.164],[.521,.149],[1.264,.026],[1.319,.069],[1.372,.047],[1.541,0]],8)
  radial(4,a=>m.at([0,4.214,1.414],[0,a,0],()=>{
    for (let j=0;j<4;j++) {
      const z = .147-.029*j
      m.tube(stone,[[0,j*.181,z-.03],[0,j*.181+.074,z+.04],[0,j*.181+.149,z+.031]],
        [.039,.031,.011],8,12)
    }
  }))
}

/** Laid in courses on eight tapering planes; the lower edge of each
 * shingle actually stands off the preceding one. */
function shingle(m: Workshop) {
  const radius = (t: number) => 1.437*(1-t)+.112*t+.241*Math.exp(-13*t)
  const side = (t: number,k: number,lap: number): P => {
    const r = radius(t)
    return [r*k*sin(pi/8),3.936+10.631*t,r*cos(pi/8)+lap]
  }
  for (let i=0;i<43;i++) {
    const n = 1+Math.floor(4*(1-i/43))
    for (let j=0;j<n;j++) {
      const ox = tone(copper,.54+.24*cos(9.7*i+3.83*j))
      m.patch(ox,6,4,(u,v)=>{
        const k = 2*(j+u)/n-1, lap = .023*(1-v)+.009*sin(pi*u)
        const p = side((i+v)/43,k,lap)
        return [...p,.69+.37*sin(pi*v*.91)-.11*cos(tau*u),p[0],p[1]]
      })
      m.patch(ox,6,1,(u,v)=>{
        const p = side(i/43,2*(j+u)/n-1,.023+.009*sin(pi*u)-.035*v)
        return [...p,.61,p[0],.035*v]
      },false,true)
    }
  }
  m.tube(gilt,sequence(53,i=>side(i/52,1,.016)),[.039,.025,.011],12)
  for (let j=1;j<=18;j++) {
    const [x,y,z] = side(j/20,1,.01)
    m.at([x,y,z],[0,pi/8,0],()=>{
      const r = .224-.0071*j
      m.tube(copper,[[0,0,-.032],[0,.049,r*.79],[0,.14,r],[0,.214,r*.5],[0,.159,r*.36]],
        [.044,.027,.014,.008,.018],9,16)
      leaf(m,gilt,[0,.009,0],.154,.044,r*.15)
    })
  }
}

function bell(m: Workshop) {
  m.turn(bronze,origin,[[-1.69,.661],[-1.676,.708],[-1.655,.727],[-1.606,.69],[-1.547,.672],
    [-1.523,.657],[-1.478,.603],[-1.358,.536],[-1.149,.467],[-.85,.426],[-.712,.386],
    [-.67,.367],[-.624,.336],[-.603,.331],[-.577,.305],[-.526,.137]],72,1,false)
  m.turn(tone(bronze,.44),origin,[[-.591,.091],[-.766,.28],[-1.183,.368],[-1.48,.459],[-1.64,.539],[-1.69,.664]],56,1,false)
  for (const [r,y] of [[.671,-1.551],[.664,-1.532],[.508,-1.276],[.438,-.919],[.428,-.874]]) {
    m.hoop(brass,[0,y,0],r,.009,72,7)
  }
  radial(12,a=>m.at(origin,[0,a,0],()=>leaf(m,brass,[0,-1.28,.467],.32,.067)))
  m.turn(iron,origin,[[-.541,.127],[-.495,.102],[-.461,.056],[-.242,.054],[-.123,.132],[.03,.131]],24)
  m.block(oak,[0,-.171,0],[1.635,.239,.26],.031)
  for (const k of signs) {
    m.block(iron,[.579*k,-.17,0],[.093,.264,.277],.014)
    m.bead(brass,[.579*k,-.17,.14],.035,16,9)
  }
}

export function spire(s: Stage) {
  const [x,,z] = flightMarks.spire
  const tower = station(s.fixed,'The bell chamber · St Catherine’s',x,z)
  roundBlock(s,x,z,1.644)
  const eight = (turn=0) => sequence(8,i=>frame(0,0,0,turn+i*pi/4))
  make(tower,'The spire · weathered base and drip course',m=>{
    m.at(origin,[0,pi/8,0],()=>{
      m.turn(flint,origin,[[-.12,1.509],[.114,1.509],[.134,1.486],[.147,1.44],[.18,1.44],[.195,1.423],
        [.208,1.4],[.267,1.4],[.286,1.346],[.323,1.323],[.351,1.305],[.481,1.305],[.514,1.316],
        [.563,1.366],[.591,1.373],[.627,1.34],[.646,1.305]],8)
      m.turn(stone,origin,[[3.612,1.282],[3.684,1.393],[3.722,1.449],[3.763,1.448],
        [3.781,1.386],[3.826,1.392],[3.881,1.517],[3.925,1.521],[3.943,1.619]],8)
      m.turn(tone(copper,.47),origin,[[3.921,1.654],[4.42,1.516],[4.9,1.378],[14.611,.132]],8)
    })
    m.rod(iron,[-1.207,3.001,0],[1.207,3.001,0],.071)
    m.turn(brass,[0,14.445,0],[[0,.129],[.099,.151],[.143,.167],[.21,.157],[.296,.085],[.322,.043],
      [1.027,.033],[1.139,.079],[1.198,.048],[1.562,0]],32)
    m.flutes(gilt,[0,14.934,0],24,[[0,.093,0],[.074,.179,.023],[.213,.187,.025],[.309,.091,0]],.2)
  })
  make(tower,'Eight open lancets · foliate capitals and drip mouldings',soundLight,eight())
  make(tower,'Crockets and projecting waterspouts',pinnacle,eight(pi/8))
  make(tower,'Seamed copper · fish-scale spire',shingle,eight())
  const pivot = group(s.live,x,3.001,z)
  pivot.name = 'The great bell'
  make(pivot,'The lip and the waist of the bell',bell)
  const tongue = group(pivot,0,-.505)
  make(tongue,'Iron clapper',m=>{
    m.rod(iron,origin,[0,-1.297,0],.032)
    m.bead(tone(iron,.64),[0,-1.134,0],[.107,.145,.107],24,14)
  })
  const vane = group(s.live,x,15.386,z)
  make(vane,'A gilt, fork-tailed vane',m=>{
    panel(m,gilt,[[-.839,-.191],[-.548,-.031],[.471,-.031],[.415,-.136],[.903,0],[.415,.136],[.471,.031],
      [-.548,.031],[-.839,.191],[-.632,0]],-.017,.017)
    m.at([0,0,0],front,()=>m.hoop(brass,origin,.147,.023,32,9))
    m.at([0,0,0],[0,half,0],()=>m.disc(brass,origin,.086,.216,22))
  })
  s.script!.details.push((t,line)=>{
    // The rush of air from the orbit stirs the bell but not enough to strike.
    const p = line-40000
    pivot.rotation.x = .068*sin(3.8*t)*Math.exp(-3*(p-3.68)**2)
    tongue.rotation.x = -.56*pivot.rotation.x
    vane.rotation.y = -.28+.24*sin(t*.67)+.07*sin(t*1.87)
  })
}
