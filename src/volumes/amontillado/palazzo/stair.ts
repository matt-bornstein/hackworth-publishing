import { brass, bronze, ebony, paint, walnut } from '../../../furniture/finishes'
import { leaf, rosette } from '../../../furniture/ornament'
import { front, mix, oval, pi, radial, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { at } from '../phrasing'
import { carve, ground, iron, origin, scan, verdigris, type Palace } from './shop'

const { sin, cos, min, max, sqrt, abs, atan2 } = Math
const radius = 2.1, run = .32, rise = .144, head = -8.9
const flight = 7, winders = 20, count = 2*flight + winders
const bend = head - flight*run, arc = pi*radius, flat = -.36 - head, bottom = 2.2
const length = flat + 2*flight*run + arc + bottom
export const landing = -count*rise

// A station is a tread index, including fractions. Side is a distance to
// the walker's RIGHT, on both straight flights and round the central well.
// No floor crosses over another: the observer can take the inside line.
function plan(n: number, side = 0): [number, number] {
  if (n <= flight) return [side, head - n*run]
  if (n >= count-flight) return [2*radius - side, head - (count-n)*run]
  const a = pi*(n-flight)/winders
  return [radius-(radius-side)*cos(a), bend-(radius-side)*sin(a)]
}

export function stairPath(u: number): [number, number] {
  const d = length * min(1, max(0, u))
  if (d <= flat + flight*run) return [0, -.36-d]
  if (d < flat + flight*run + arc) return plan(flight + winders*(d-flat-flight*run)/arc)
  return [2*radius, head + bottom - (length-d)]
}

function station(x: number, z: number) {
  if (z >= head) return z < -4.75 && x > radius ? count : 0
  if (z < bend) return flight + winders*atan2(bend-z, radius-x)/pi
  const t = (head-z)/run
  return x < radius ? t : count-t
}

function path(n: number, side: number, height: number): P {
  const [x,z] = plan(n,side)
  return [x, height-n*rise, z]
}

/** The physical rail, not the rim of the void, bounds the walk. A band
 * uses the most restrictive radius across its width; the floor continues
 * a few cm into the masonry on the outside and under the rail feet. */
function well(s: Stage) {
  s.heightAt = (x,z) => 0 - rise*station(x,z)
  const inner = radius-.747, outer = radius+1, [left,right,back] = s.bounds
  s.walls.push([left, radius-outer, back, head], [radius+outer, right, back, head],
    [radius-inner, radius+inner, bend, head])
  for (let i = 0; i < 80; ++i) {
    const a = outer*(i/40 - 1), b = outer*((i+1)/40 - 1)
    const far = max(abs(a),abs(b)), near = min(abs(a),abs(b))
    s.walls.push([radius+a, radius+b, back, bend-sqrt(max(0,outer**2-far**2))])
    if (near < inner) s.walls.push([radius+a, radius+b, bend-sqrt(inner**2-near**2), bend])
  }
}

/** The continuous walking grade runs through the centre of the worn
 * paving, not the back edge of each step. Return the drip mould beneath
 * every nosing, closing even the little half-risers at the two landings. */
function treads(m: Workshop) {
  const rng = random(1778)
  const top = (i: number) => -(i+.5)*rise
  m.patch(ground(), 12, 1, (u,v) => path(0, mix(-1.09,1.02,u), v*(top(0)+.04)))
  for (let i = 0; i < count; ++i) {
    const h = top(i), next = i === count-1 ? landing : top(i+1)+.04
    const cut = rng(), crop = rng(), stain = .94-.27*i/count+.07*rng()
    // Dished limestone with a rounded back fillet and rolled-over lip.
    // The sheltered riser is still vertical, but even its highest edge
    // is within four centimetres of the continuous walking grade.
    const lip=h-.049
    const section = [
      [0,h+.04,.57], [.022,h+.033,.72], [.074,h+.027,.87], [.182,h+.019,.93],
      [.37,h+.009,1], [.6,h-.001,.99], [.78,h-.009,.98], [.886,h-.018,.96],
      [.946,h-.027,.99], [.978,h-.036,1], [1,lip,.96], [1,mix(lip,next,.22),.82],
      [.983,mix(lip,next,.36),.52], [.983,mix(lip,next,.79),.61], [1,next,.5],
    ]
    m.patch(ground(), 36, section.length-1, (u,_v,_j,k) => {
      const [d,y,ao] = section[k], w = mix(-1.09,1.02,u)
      const n = i+d, [x,z] = plan(n,w)
      const worn = k<10 ? (.009 + .002*sin(w*15+cut*7))*sin(pi*u)**4*sin(pi*d) : 0
      return [x,y-worn,z,stain*ao*(1-.32*(2*u-1)**6),cut+w,crop+d*.34-y+h]
    })
    // Two bands of hammered lead protect each exposed end of the tread.
    for (const side of signs) for (const stripe of [.74,.772]) {
      m.patch(side === 1 ? bronze : verdigris, 1, 9, (u,_v,_j,k) => {
        const [d,y] = section[k], [x,z] = plan(i+d, stripe*side + .008*(u-.5))
        return [x,y+.001,z,1,u,d]
      })
    }
  }
  // Curved stringer and the deep arch under it are visible across the well.
  m.patch(ground(0xa38d71), 136, 1, (u,v) => path(u*count,1.02,-.48+.56*v))
  m.patch(ground(0x86765c), 1, 136, (u,v) => path(v*count, mix(-1.09,1.02,u),-.48), false, true)
  for (const y of [-.424,-.16]) m.tube(ground(0xdac5a4),sequence(137,i=>path(i/4,1.02,y)),.026,10)
}

function outerWall(m: Workshop) {
  const rng = random(311)
  m.patch(ground(0x5a5047), 136, 1, (u,v) => path(u*count,-1.083,-.39+3.02*v))
  // Each stretcher has its own veining, worn arrises, recessed bed and
  // bevel. The courses run on the rake of the stone, including the turn.
  for (let j = 0; j < 10; ++j) {
    const y0 = -.32 + j*.287
    for (let a = 0; a < count;) {
      const b = min(count, a + (a === 0 && j%2 ? .76 : 1.44+rng()*.62))
      const cut = rng(), hue = rng(), shade = .96 - .38*a/count + .14*rng()
      const face = [.0,.018,.047,.23,.42,.57,.76,.953,.982,1]
      const bed = [0,.034,.087,.5,.92,.966,1]
      m.patch(ground(hue < .3 ? 0xffefe0 : hue < .7 ? 0xfff5d9 : 0xdedbcb), 9, 6, (_u,_v,i,k) => {
        const u=face[i], v=bed[k], n=mix(a,b,u)
        const bevel = min(1,u*23,(1-u)*23,v*12,(1-v)*12)
        const rough = sin(12.9*i+k*9+cut*168)
        const d = -1.087 + bevel*(.047+.011*hue+.006*rough)
        const h = y0+.287*v+.003*sin(11*n-j*9)
        return [...path(n,d,h),(.48+.52*bevel)*shade,cut+u*.68,h+cut]
      })
      a = b
    }
  }
}

function vault(m: Workshop) {
  const rng = random(1092)
  const roof = (n: number, a: number, r: number) =>
    path(n,-1.065*r*cos(a),2.34+.86*r*sin(a))
  m.patch(ground(0x72635b), 32, 136, (u,v) => roof(v*count, u*pi, 1.024), false, true)
  for (let j = 0; j < 19; ++j) for (let k = 0; k < 24; ++k) {
    const a = pi*j/19, s = count*k/24, shade = .84+.16*rng(), cut = rng()
    const edge = [0,.035,.09,.48,.92,.966,1]
    m.patch(ground(),6,6,(_u,_v,i,l) => {
      const u = edge[i], v = edge[l], n = s+v*count/24
      const bevel = min(1,u*11,(1-u)*11,v*17,(1-v)*17)
      return [...roof(n,a+pi*u/19,1.029-.032*bevel),shade*(.44+.56*bevel),cut+a+u*.17,.49*v+cut]
    },false,true)
  }
  for (const n of [0,7,12,17,22,27,34]) {
    for (const [offset, r, wire] of [[0,.98,.071],[-.29,.988,.024],[.29,.988,.024]]) {
      const station = n+offset
      if (station < 0 || station > count) continue
      m.tube(ground(0xd4bf9e),sequence(55,i=>roof(station,pi*i/54,r)),wire,12)
    }
  }
}

function spindle(m: Workshop) {
  m.turn(iron,origin,[[0,.026],[.06,.026],[.077,.019],[.085,.023],[.112,.014],
    [.181,.013],[.205,.023],[.229,.016],[.654,.016],[.676,.024],[.697,.017],
    [.731,.013],[.804,.017],[.834,.024],[.875,.024]],12)
  for (const h of [.078,.669]) m.hoop(brass,[0,h,0],.022,.004,16)
  m.flutes(bronze,origin,7,[[.209,.02,0],[.278,.026,.006],[.481,.022,.007],[.63,.017,0]],.64)
  for (const k of signs) {
    m.tube(iron,[[0,.257,0],[k*.032,.331,0],[k*.061,.422,0],[k*.052,.497,0],[k*.016,.542,0],
      [k*.023,.513,0],[k*.037,.502,0]], [.012,.008,.006,.01],7,17)
    m.bead(verdigris,[k*.036,.502,0],.009)
  }
}

function grille(p: Palace) {
  const g = p.place('Raked ironwork · the well of the stair',origin)
  carve(g,m=>{
    // The offset grab rail passes through Fortunato's right palm at
    // "cautious". His fingers can close behind it without hitting a post.
    m.tube(bronze,sequence(137,i=>path(i/4,.79,.974)),.029,18)
    for (const h of [.86,.148]) m.tube(iron,sequence(137,i=>path(i/4,.946,h)),.021,16)
    for (const n of [0,7,12,17,22,27,34]) {
      const [x,z] = plan(n,.946)
      const h = -rise*n
      m.turn(iron,[x,h,z],[[-.21,.081],[.014,.081],[.057,.06],[.138,.043],
        [.781,.046],[.86,.065],[.951,.074],[.982,.032]],19)
      m.bead(bronze,[x,h+1.027,z],[.062,.079,.062],20,12)
      for (const t of [.117,.815,.96]) m.hoop(brass,[x,h+t,z],.057,.009,24)
      m.tube(bronze,[path(n,.946,.829),path(n,.84,.854),path(n,.79,.897),path(n,.79,.951)],
        [.026,.015,.018],10,9)
    }
  })
  for (let n = .5; n < count; n++) {
    const a = min(pi,max(0,(n-flight)*pi/winders))
    p.stamp(g,'Ferro battuto · double C baluster',path(n,.946,0),[0,pi/2-a,0],spindle)
  }
  // The high piers, narrow enough to see through, bear the inner spring
  // of the descending barrel. They run all the way down to the sump.
  const piers = p.place('Cistern · spiral springers', origin)
  carve(piers,m=>{
    for (const n of [0,7,12,17,22,27,34]) {
      const [x,z] = plan(n,1.17), h = 2.49-n*rise
      m.turn(ground(),[x,h,z],[[landing-h-.71,.165],[-.334,.123],[-.32,.143],
        [-.29,.134],[-.207,.131],[-.103,.177],[-.09,.196],[.076,.204]],24)
      m.flutes(ground(),[x,h,z],15,[[-.303,.148,0],[-.269,.15,.01],[-.13,.17,.026],
        [-.112,.186,.016]],.15)
    }
    m.patch(ground(0xae9c85),136,1,(u,v)=>path(u*count,1.056,2.3+v*.49))
    m.patch(ground(0x837561),136,1,(u,v)=>path(u*count,.976,2.3+v*.49),false,true)
    m.tube(ground(),sequence(137,i=>path(i/4,1.017,2.312)),.07,10)
    // Close the shaft above the vault and *below* its exposed soffit.
    // Looking back between the posts must reveal neither sky nor a void.
    m.block(ground(0x74634d),[radius,landing-.81,-11.688],[6.61,.22,5.614])
    m.block(ground(0x756657),[radius,-1.128,head],[2.34,9.06,.32])
    m.block(ground(0x594b42),[radius,3.44,-11.688],[6.61,.24,5.614])
    m.block(ground(0x7f7366),[0,-2.91,head+.09],[2.28,5.609,.17])
    m.block(ground(0x70675c),[2*radius,1.006,head+.09],[2.28,5.11,.17])
    m.patch(ground(0x796a58),68,1,(u,v)=>{
      const [x,z]=plan(u*count,-1.116)
      return [x,mix(landing-.725,3.379,v),z,.63,u*12,v*9]
    })
  },scan('granite',0xfff7e6,1.1,.54))
  hoist(p)
}

/** An old chain block above the well. Its support and lower weight can
 * be seen in succession through the openings in the descending gallery. */
function hoist(p:Palace) {
  const g=p.place('Cistern · the old chain block',[radius,0,bend+.368])
  carve(g,m=>{
    m.block(walnut,[0,3.174,0],[.29,.324,2.723],.027)
    for(const k of signs) {
      m.block(iron,[k*.153,2.827,0],[.029,.977,.149],.008)
      m.at([k*.176,2.423,0],[0,0,pi/2],()=>m.disc(bronze,origin,.043,.045,17))
    }
    m.at([0,2.423,0],[0,0,pi/2],()=>{
      m.turn(iron,origin,[[-.14,.049],[-.116,.064],[-.092,.039],[.092,.039],[.116,.064],[.14,.049]],16)
      radial(10,a=>m.at(origin,[0,a,0],()=>{
        m.rod(bronze,[0,0,.039],[0,0,.251],.02,.013)
      }))
      for(const k of signs) m.hoop(verdigris,[0,k*.037,0],.238,.026,39,9)
    })
    m.turn(ground(),[0,-4.54,.247],[[0,.092],[.04,.141],[.252,.123],[.296,.08]],11)
    for(const h of [-4.49,-4.31]) m.hoop(iron,[0,h,.247],.137,.016,18)
  },scan('granite',0xa4a29a,.86,.81))
  for(let i=0;i<72;i++) {
    p.stamp(g,'Black iron · hanging link',[0,2.447-i*.094,.247],[0,i%2?pi/2:0,0],
      m=>m.at(origin,front,()=>m.outline(ground(),origin,oval(.052,.11,.025),.009,8)),
      undefined,.8+.186*cos(i*8),scan('iron',0x9e8d77,.45,.48))
  }
}

function ironGate(m: Workshop) {
  for (let i = -7; i <= 7; ++i) {
    const x = .135*i, h = 1.67 + sqrt(1.05**2-x**2)
    m.turn(iron,[x,0,0],[[.01,.022],[.11,.025],[.146,.017],[h-.24,.016],[h-.214,.024],
      [h-.19,.015],[h-.056,.016],[h,.028]],8)
    for (const y of [.31,1.09,1.59]) m.bead(bronze,[x,y,.032],.019)
    if (i === 7) continue
    for (const k of signs) {
      const edge = x + .0675
      m.tube(iron,[[edge,.335,0],[edge+.048*k,.544,0],[edge+.024*k,.716,0],
        [edge,.859,0],[edge+.041*k,.923,0],[edge+.037*k,.874,0]], [.007,.011,.008],6,22)
    }
    m.bead(verdigris,[x+.0675,.859,0],[.022,.036,.019])
  }
  for (const y of [.31,1.09,1.59]) m.block(iron,[0,y,0],[2.1,.048,.067],.004)
  m.block(iron,[.061,1.065,.033],[.216,.276,.048],.018)
  rosette(m,[.061,1.097,.062],.071,bronze)
  m.at([.061,1.049,.089],front,()=>m.hoop(verdigris,origin,.084,.012,38,9))
  m.disc(ebony,[0,.034,0],.034,.04)
}

function burial(p: Palace) {
  const g = p.place('Montresor · grille of the family burial ground',[4.2,landing,-4.94],pi,2.76,.27)
  carve(g, ironGate)
  carve(g,m=>{
    // Deep dark gallery continues under the music room; the lip of the
    // table tomb projects in front of the loculi, behind the locked bars.
    m.block(ground(0x554943),[0,1.63,-3.25],[3.1,3.4,.3])
    m.block(ground(),[0,-.1,-1.52],[3.1,.2,3.28])
    m.block(ground(),[0,3.19,-1.52],[3.1,.32,3.28])
    for(const k of signs) m.block(ground(),[k*1.39,1.4,-1.47],[.25,3.3,3.5])
    for(let i=0;i<3;i++) {
      const y = .28+i*.653
      m.block(ground(0x9a8a70),[0,y,-2.97],[2.42,.59,.28],.036)
      m.block(ground(0x796552),[0,y+.297,-2.94],[2.51,.067,.37],.01)
      m.block(ground(0xb69f7d),[0,y,-2.795],[.93,.331,.104],.018)
      for(const side of signs) rosette(m,[side*.807,y,-2.821],.12,bronze)
    }
    for(let j=0;j<17;j++) {
      const a=(j+.5)*pi/17
      m.at([1.165*cos(a),1.67+1.165*sin(a),0],[0,0,a-pi/2],()=>{
        m.mould(ground(),origin,[
          [-.128,[[.093,.16],[.093,-.16],[-.093,-.16],[-.093,.16]]],
          [.16,[[.119,.16],[.119,-.16],[-.119,-.16],[-.119,.16]]],
        ])
      })
    }
    for (const k of signs) {
      for (let j = 0; j < 7; ++j) m.block(ground(),[k*1.18,.1195+j*.239,0],[.276,.236,.331],.013)
      m.block(ground(),[k*1.18,1.66,.024],[.363,.106,.402],.012)
    }
  },scan('limestone',0xcac1ad,.88,.58))
  // A low hammered votive basin and the red wick-lamp. Beneath it a drop
  // tarnishes the water as the men reach the foot of the last flight.
  const font = p.place('Holy water · the last step',[2.88,landing,-6.1],0,.77)
  carve(font,m=>{
    m.turn(ground(),origin,[[0,.266],[.038,.295],[.072,.289],[.09,.231],[.172,.141],
      [.193,.156],[.248,.112],[.584,.081],[.621,.141],[.658,.137],[.681,.193],
      [.719,.238],[.802,.296],[.844,.312],[.867,.289],[.84,.269],[.796,.248],[.734,0]],48)
    m.hoop(bronze,[0,.806,0],.3,.009,60)
    radial(18,a=>m.at(origin,[0,a,0],()=>leaf(m,verdigris,[0,.727,.25],.082,.028)))
    m.disc(paint('lacquer',0x314239),[0,.826,0],.26,.004,60)
    m.tube(bronze,[[0,0,-.256],[0,.545,-.329],[0,.946,-.302],[0,1.048,-.2],[0,.996,-.126]],.024,14,26)
    m.hoop(verdigris,[0,.998,-.126],.023,.006)
  },scan('marble',0xaea092,.8,.8))
  const drip=p.live('Seepage from the spout',[2.88,landing+.983,-6.226])
  const ring=p.live('A tremor in the basin',[2.88,landing+.83,-6.226])
  carve(drip,m=>m.bead(paint('prism',0xafe4e3),origin,[.004,.009,.004],9))
  carve(ring,m=>m.hoop(paint('prism',0x9fac9f),origin,.09,.002,48))
  const flicker=p.s.lightAt(5.63,landing+1.46,-5.88,0xff9952,3.4,4.8)
  const altar=p.place('Red lamp · votive for the dead',[5.63,landing,-5.88],0,.59)
  carve(altar,m=>{
    m.turn(iron,origin,[[0,.184],[.033,.222],[.077,.106],[.198,.05],[.856,.026],[.879,.068],
      [1.106,.042],[1.19,.168],[1.219,.176],[1.239,.149]],36)
    m.turn(paint('prism',0xad211c),origin,[[1.21,.135],[1.3,.152],[1.42,.114],[1.51,.113]],32,1,false)
    for (const h of [1.214,1.49]) m.hoop(brass,[0,h,0],h<1.4?.16:.122,.009,36)
    radial(12,a=>m.at(origin,[0,a,0],()=>{
      m.tube(bronze,[[0,1.215,.16],[0,1.327,.16],[0,1.485,.119]],.005,6,9)
      leaf(m,brass,[0,1.19,.161],.086,.021)
    }))
    m.bead(paint('filament',0xffaf54),[0,1.39,0],[.021,.069,.02],16,8)
  })
  const drop=at(25,'damp ground')
  p.s.script!.details.push((_t,line)=>{
    const p = line-10000, t = .43+(p-drop)*13.19, u = t-Math.floor(t)
    drip.position.y=landing+.982-.154*(u/.43)**2
    drip.visible=u<.43
    ring.visible=u>=.43
    ring.scale.set(max(.025,(u-.43)*2.1),max(.06,1-u),max(.025,(u-.43)*2.1))
    flicker.intensity=3.42+.25*sin(193*p)+.19*cos(72*p)
  })
}

export function staircase(p: Palace) {
  well(p.s)
  carve(p.place('Thirty-four limestone treads · hollow nosings',origin),treads,scan('limestone',0xefe6d5,1.2,.51))
  carve(p.place('Well stair · skew courses',origin),outerWall,scan('granite',0xf5ead3,.95,.69))
  carve(p.place('Well stair · helical barrel',origin),vault,scan('limestone',0xd4c4aa,.87,.47))
  grille(p)
  burial(p)
}
