import { Color, Group, Matrix4, Vector3 } from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { front, mix, oval, pi, sequence, signs, tau, Workshop, type P } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { cast, clamp, distances, impress, master, type Detail } from './carving'
import { patina } from './patina'
import { ashlar, lime, weathered } from './stone'

const iron = paint('bindings',0xac8d75), mould = paint('alabaster',0x859071)
const ochre = paint('alabaster',0xb7a08c), salt = paint('alabaster',0xfff4c9)
const flint = paint('satin',0x404832), pitch = paint('enamel',0x561f1c)
const wax = paint('enamel',0x892d29), straw = paint('veneer',0xceb58d)

function arch(m: Workshop) {
  const rng = random(1787)
  // The backs of both recesses are rough, small, damp stones. A narrow
  // gap at each springer carries the joints up into the radial voussoirs.
  m.block(tone(ochre,.61),[0,.011,-.298],[.672,.704,.088],.008)
  for (let row=0;row<6;row++) {
    const count = 3+row%2, w = .617/count
    for (let i=0;i<count;i++) {
      const center: P = [(i-(count-1)*.5)*w,-.259+.108*row,-.245+.007*rng()]
      ashlar(m,tone(ochre,.66+rng()*.27),center,[w-.004,.104,.061],i*448+row)
    }
  }
  const r = .275, outer = .381
  for (let i=0;i<11;i++) {
    const color = tone(i===5 ? salt : lime,.71+.29*rng())
    const k = i===5 ? .018 : .005*rng()
    const theta = (u: number)=>pi*(i+.006+.988*u)/11
    const face = .351+k
    for (const sign of signs) {
      m.patch(color,10,6,(u,v)=>{
        const t = theta(u), d = mix(r,outer,v)
        const wear = .009*clamp(1-Math.min(u,1-u,v,1-v)*10)
        const x = d*Math.cos(t), y = d*Math.sin(t)
        return [x,y,sign*(face-wear+.001*rng()),.976-23*wear,x,y]
      },false,sign>0)
    }
    // An actual intrados: tips of the voussoirs and joints are visible
    // to someone looking up from beneath the projecting nose of the ledge.
    m.patch(color,10,3,(u,v)=>{
      const a = theta(u), d = (face-.009)*(2*v-1)
      return [r*Math.cos(a),r*Math.sin(a),d,.55+.2*v,a*r,d]
    },false,true)
    for (const side of signs) m.patch(tone(color,.74),3,2,(u,v)=>{
      const a = theta(side<0 ? 0 : 1), radius = mix(r,outer,u)
      return [radius*Math.cos(a),radius*Math.sin(a),(face-.009)*(2*v-1),.71,radius,v*.67]
    },false,side>0)
  }
  for (const side of signs) {
    m.patch(ochre,44,3,(u,v)=>{
      const x = .792*(u-.5)
      const y = mix(Math.sqrt(Math.max(0,.377**2-x*x)),.393,v)
      return [x,y,.342*side,.82,x,y]
    },false,side<0)
  }
}

function staples(m: Workshop) {
  // Butterfly cramps follow old cracks across the joints below the ledge.
  for (const s of signs) for (const y of [.214,.519]) {
    const x = s*(y>.3 ? .804 : .764)
    m.at([x,y,.355],[0,0,s*(y>.3 ? -.058 : .137)],()=>{
      m.at([0,0,0],front,()=>{
        const dog: [number,number][] = [[.018,.014],[.034,.056],[.028,.069],[-.028,.069],
          [-.034,.056],[-.018,.014],[-.018,-.014],[-.034,-.056],[-.028,-.069],
          [.028,-.069],[.034,-.056],[.018,-.014]]
        dog.reverse()
        m.mould(iron,[0,0,0],[[-.021,dog,.46],[.009,dog,.91],[.012,dog.map(([a,b])=>[.89*a,.94*b]),1]])
        for (const v of signs) {
          m.turn(iron,[0,.013,.045*v],[[-.004,.008],[.002,.01],[.006,.0085],[.009,.005]],9)
        }
      })
    })
  }
}

function foundation() {
  const m = new Workshop()
  ashlar(m,ochre,[0,.038,0],[1.782,.076,.768],53,.012)
  for (const s of signs) m.at([s*.396,.39,0],[0,0,0],()=>arch(m))
  for (const x of [-.764,0,.764]) {
    for (let i=0;i<3;i++) {
      const width = x===0 ? .239 : .185
      ashlar(m,tone(lime,.73+.08*i),[x,.128+.104*i,0],[width,.102,.699],i*1134)
    }
    ashlar(m,lime,[x,.382,0],[x===0 ? .264 : .208,.043,.723],73)
  }
  for (const s of signs) {
    for (let i=0;i<3;i++) ashlar(m,lime,[s*.825,.463+.124*i,0],[.095,.122,.704],1868+i)
  }
  const frame = (w: number,d: number)=>oval(w,d,.014,4)
  m.mould(ochre,[0,.788,0],[[-.016,frame(1.727,.722),.63],[0,frame(1.74,.737),.67],
    [.007,frame(1.758,.751)],[.013,frame(1.761,.754)],[.024,frame(1.728,.741),.73],
    [.035,frame(1.733,.749),.89],[.044,frame(1.77,.779)]])
  // The pointer for the removable bottle is exactly 85 mm above this
  // plane. Leave the long middle stripe clear, including the mould bloom.
  m.mould(lime,[0,.832,0],[[0,frame(1.748,.757),.57],[.006,frame(1.787,.788),.74],
    [.012,frame(1.798,.79)],[.048,frame(1.8,.791)],[.063,frame(1.799,.8)],
    [.068,frame(1.792,.791),.89]])
  staples(m)
  const rng = random(1778)
  // Scalloped, chipped efflorescence adhering to the drip edge. The
  // colour thins at each fringe and returns to damp green under the shelf.
  for (let i=0;i<52;i++) {
    const x = 1.67*rng()-.835, z = .394+.0004*rng(), y = .857+.019*rng()
    const length = .003+.019*rng()
    m.patch(i%3 ? mould : salt,12,4,(u,v)=>{
      const a = tau*u, r = length*(1-v)*(.69+.125*Math.cos(5*a+i)+.14*Math.cos(8*a))
      return [x+1.76*r*Math.cos(a),y+r*Math.sin(a),z+.0046*v,
        .66+.27*v+.075*Math.sin(5*a),x+u*.044,y+v*.02]
    },true)
  }
  return [
    { geometry:cast(m,lime,'Cellar · paired limestone arches and mildewed ledge'), material:weathered('limestone',.97,.72) },
    { geometry:cast(m,iron,'Cellar · butterfly cramps'), material:weathered('iron',.51,.57) },
  ]
}

const profile = [
  // A mallet bottle like the one Montresor lifts: low shoulder, long
  // drawn neck and deep kick. Axial position, radius and value.
  [-.132,0,.46],[-.135,.015,.42],[-.144,.037,.51],[-.161,.056,.52],
  [-.169,.063,.63],[-.17,.069,.79],[-.168,.074,.96],[-.162,.078,.95],
  [-.144,.082,.93],[-.123,.084,1],[-.104,.0849,1],[-.083,.084,1],
  [-.073,.08,1],[-.063,.072,.97],[-.056,.06,.99],[-.049,.046,1],
  [-.04,.033,1],[-.023,.025,.94],[.006,.021,.83],[.072,.018,.76],
  [.129,.0154,.89],[.141,.0155,.98],[.149,.018,1],[.154,.0195,.96],
  [.157,.016,.87],[.164,.016,.73],[.171,.017,.93],[.174,.016,.94],[.175,.011,.58],
]

function glass(m: Workshop, detail: Detail, variant: number) {
  const rows = detail===2 ? [0,4,6,10,14,18,21,24,28] : detail ?
    [0,2,4,6,8,10,12,14,15,16,18,19,21,22,23,24,27,28] : profile.map((_,i)=>i)
  function gather(a: number,j: number): P {
    const [y,r] = profile[j], shoulder = clamp(1-Math.abs(y+.041)*19)
    const blow = 1+.005*Math.cos(3*a+2*y)+.003*Math.sin(5*a+21*y)
    const radius = r*blow*(1+variant*.086*shoulder)
    const lift = .001*clamp(r*30)*Math.sin(a*2+.17)
    return [radius*Math.sin(a),y+lift,radius*Math.cos(a)*(1-.036*clamp((r-.03)*25))]
  }
  m.patch(flint,[60,30,14][detail],rows.length-1,(u,_v,_i,j)=>{
    const a = tau*u, [y,,b] = profile[rows[j]]
    return [...gather(a,rows[j]),b*(.94+.04*Math.cos(17*a+22*y)),u*.45,y+.018*variant]
  },true)
  if (detail) return
  // A separately applied glass seal on the shoulder with a raised
  // cross and the scar of the pontil iron inside the punt.
  m.at(gather(0,10),[pi/2-.03,0,.17],()=>{
    m.turn(tone(flint,1.22),[0,0,0],[[-.003,.013],[.001,.016],[.003,.015],[.004,.011]],28)
    m.hoop(flint,[0,.004,0],.012,.001,32)
    for (const a of [0,pi/2]) m.at([0,.004,0],[0,a,0],()=>m.rod(flint,[-.009,0,0],[.009,0,0],.0012))
  })
  m.hoop(tone(flint,.76),[0,-.137,0],.0188,.0017,28)
  const beads = paint('satin',0x788574), rng = random(1660+variant)
  for (let i=0;i<28;i++) {
    const a = rng()*tau, j = 9+Math.floor(9*rng()), fraction = rng()
    const p = gather(a,j), q = gather(a,j+1)
    const r = .00031+.00082*rng()**2
    m.bead(beads,[mix(p[0],q[0],fraction),mix(p[1],q[1],fraction),mix(p[2],q[2],fraction)],
      [r,r*1.52,r],8,4)
  }
}

function stopper(m: Workshop, detail: Detail, variant: number) {
  m.turn(straw,[0,.169,0],[[-.002,.011,.66],[.01,.011],[.011,.01]],detail ? 12 : 24)
  const rim = [[.146,.017],[.15,.02],[.153,.0203],[.158,.019],
    [.165,.0176],[.177,.0179],[.181,.0169],[.182,.013],[.179,.01],[.179,0]]
  m.patch(variant ? pitch : wax,[42,20,10][detail],rim.length-1,(u,_v,_i,j)=>{
    const [y,r] = rim[j], a = tau*u
    const drip = Math.max(0,Math.cos(5*a+variant))**7
    const axial = y-(j<2 ? .019*drip*(1-.61*j)+.003*Math.sin(3*a) : 0)
    const radius = r*(1+.027*Math.sin(7*a+variant)+.013*Math.cos(13*a))
    return [radius*Math.sin(a),axial,radius*Math.cos(a),.93+.042*Math.cos(11*a),u*.121,axial]
  },true)
  if (detail===2) return
  m.hoop(pitch,[0,.181,0],.011,.00118,24)
  m.tube(wax,[[-.006,.18,-.007],[-.006,.18,.007],[0,.18,-.003],[.006,.18,.007],
    [.006,.18,-.007]],.00121,7)
  if (detail) return
  const a = variant ? 1.4 : .3
  m.tube(straw,sequence<P>(120,i=>{
    const t = i/119, angle = 3.41*t*tau+a
    return [.0169*Math.sin(angle),.131+.009*t,.0169*Math.cos(angle)]
  }),.00147,7,0,false,.009)
  for (const s of signs) {
    m.tube(straw,[[.003*s,.135,.017],[.006*s,.127,.018],[.003*s,.119,.018],
      [.011*s,.108,.017],[.007*s,.098,.017]],.00128,6,19,false,.007)
  }
}

export function bank(parent: Group) {
  const stone = weathered('limestone',.97,.72), vitreous = patina('glass')
  for (const part of master(stone,'wine-table',foundation)) impress(parent,part,[new Matrix4()])
  const levels = distances(parent,0,.9,0,3.93,8.29)
  const placements = sequence(2,()=>({ frames:[] as Matrix4[],tints:[] as Color[] }))
  const rng = random(272)
  for (const row of signs) for (let i=-4;i<=4;i++) {
    if (i===0 && row===1) continue
    const variant = (i+4+(row===1 ? 0 : 1))%2
    const {frames,tints} = placements[variant], radius = .953+.047*rng()
    const roll = Math.PI*(.572+rng()*.848)
    const length = .961+.069*rng(), center = row===1 ? .205 : -.196
    const pose = new Matrix4().makeRotationX(pi/2).multiply(new Matrix4().makeRotationY(roll))
      .scale(new Vector3(radius,length,radius))
    pose.setPosition(i*.193+.004*(rng()-.5),0,center+.009*(rng()-.5))
    frames.push(pose)
    tints.push(new Color(.68+.31*rng(),.78+.32*rng(),.74+.47*rng()))
  }
  levels.forEach((target,d)=>placements.forEach(({frames,tints},variant)=>{
    const detail = d as Detail
    const parts = master(vitreous,`wine:${d}:${variant}`,()=>{
      const m = new Workshop()
      glass(m,detail,variant)
      stopper(m,detail,variant)
      return [
        { geometry:cast(m,flint,'Bottle bank · blown glass and punt'),material:vitreous },
        { geometry:cast(m,pitch,'Bottle bank · sealing wax'),material:patina('enamel') },
        { geometry:cast(m,straw,'Bottle bank · cork and tow'),material:weathered('timber',.173,.21) },
      ]
    })
    // The glass is not a body of revolution: rest the lowest point of
    // each irregular gather on the ledger even after rolling the seal up.
    const body = parts[0].geometry.attributes.position
    for (const {elements:e} of frames) {
      let depth = 0
      for (let i=0;i<body.count;i++) depth = Math.max(depth,-e[1]*body.getX(i)-e[9]*body.getZ(i))
      e[13] = depth
    }
    parts.forEach(part=>impress(target,part,frames,tints))
  }))
}
