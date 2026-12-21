import { paint, tone } from '../../../furniture/finishes'
import { mix, pi, signs, tau, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { clamp, type Detail } from './carving'

// Landmarks in millimetres, anterior along +Z. The crowns are set one at a
// time: the incisors have a cutting edge, the canines a single point and
// the back teeth two or four cusps around an occlusal fissure.
const teeth = [
  // x, z, width, bucco-lingual depth, crown, yaw
  [4.24,91,8.23,6.3,10.6,.084], [11.68,89.3,6.67,6.1,9.4,.366],
  [17.99,85.59,7.48,7.1,11.1,.693], [22.31,79.8,6.91,8.3,8.45,1.03],
  [25.36,73.47,6.72,8.54,8.22,1.25], [27.83,65.42,9.75,10.63,7.53,1.36],
  [29.36,55.41,9.89,10.28,7.04,1.48], [29.38,45.83,9.07,9.21,6.92,1.63],
]
const cortex = paint('satin',0xeadbc1), root = paint('satin',0xb8a181)
const power = (n: number,exponent: number) => Math.sign(n)*Math.abs(n)**exponent

function arcade(m: Workshop, age: number, detail: Detail, lower: boolean) {
  const rng = random(1907*age+(lower ? 37 : 999))
  for (const s of signs) for (const [i,[x,z,w,d,length,yaw]] of teeth.entries()) {
    const lateral = i>2, worn = age===1 || age===3
    const lost = (worn && rng()<(i>4 ? .38 : .17)) || (age===2 && i===1 && s===1)
    const enamel = paint('satin',worn ? 0xe6ceab : 0xffefd2)
    const height = length-(worn ? .7+1.26*rng() : .44*rng())
    const y = -65.45+(lower ? -1-length : length)+(i>3 ? .338*(i-3) : 0)
    const width = w*(lower && i<2 ? .435 : .495)
    const depth = d*(lower ? .452 : .49)
    const angle = s*(yaw+.075*(rng()-.5))
    m.at([s*x*(lower ? .938 : 1),y,z-(lower ? 1.95 : 0)],[.065*(rng()-.5),angle,.056*(rng()-.5)],()=>{
      const steps = detail ? 6 : 12
      // A lost crown leaves an irregular empty socket, not a white stump.
      if (lost) {
        m.patch(root,steps,3,(u,_v,_k,j)=>{
          const r = [1.14,.9,.63,0][j]
          return [width*r*Math.sin(tau*u), (lower ? 1 : -1)*[-1.2,.38,.32,.26][j],
            depth*r*Math.cos(tau*u),[.83,.7,.24,.092][j]]
        },true,!lower)
        return
      }
      const cut = detail ? [-.23,.52,.869,1.01] : [-.27,.025,.215,.598,.808,.951,1,1.017]
      const chip = rng()>.84 && i<3
      m.patch(tone(enamel,.88+.12*rng()),steps,cut.length-1,(u,_v,_k,j)=>{
        const f = cut[j], a = tau*u, incisor = i<2, cuspid = i===2
        const r = detail ? [.65,1,.89,0][j] : [.69,.77,.912,1,.964,.84,.538,0][j]
        const front = Math.cos(a), side = Math.sin(a)
        const cusp = lateral ? Math.cos((i<5 ? 2 : 4)*a+(i<5 ? 0 : pi)) : -Math.abs(side)
        const crown = clamp((f-.8)*5), bevel = incisor ? .43 : cuspid ? .78 : 1
        const end = j===cut.length-1
        const dx = r*width*power(side,incisor ? .63 : .78)
        const dz = r*depth*power(front,.72)*(1-(1-bevel)*clamp((f-.35)*1.5))
        const wear = end ? (lateral ? -1.32 : .02) :
          (cuspid ? 2.27 : incisor ? .37 : .58)*cusp-(chip && side>.46 ? 1.3 : 0)
        const dy = height*f+crown*wear
        return [dx,(lower ? 1 : -1)*dy,dz-(incisor ? .71*f : 0),
          end && lateral ? .5 : .51+.42*clamp((f+.05)*2.31)+.035*front,dx+y,dy+dz*.41]
      },true,!lower)
    })
  }
}

/** The maxillary shelf, palatal vault and ridges over the tooth roots. */
export function maxilla(m: Workshop, age: number, detail: Detail) {
  const rows = [
    // half breadth, rear, projection, anterior height, rise below cheek, shade
    [0,51,0,-46,0,.28],[17,38,36,-48,0,.47],[23,37,47,-54,-1,.57],
    [29,38,52,-57,1,.66],[34,38,56,-56,2,.87],[35,38,56.7,-52,3,1],
    [35.8,39,54.8,-46.8,5,.93],[40,37,52,-42,14,.83],[48,36,47,-41,26,.76],
    [44,30,41,-43,32,.59],[29,27,34,-44,29,.42],[0,33,0,-44,0,.31],
  ]
  const path = detail===2 ? [rows[0],rows[3],rows[5],rows[8],rows[10],rows[11]] : rows
  m.patch(cortex,[76,32,12][detail],path.length-1,(u,_v,_i,j)=>{
    const a = (u-.5)*pi, s = Math.sin(a), c = Math.cos(a)
    const [w,z,r,y,rise,light] = path[j]
    const bump = detail===0 ? Math.sin(47*a+.24)**2*Math.exp(-.028*(y+54)**2) : 0
    const high = clamp((Math.abs(s)-.215)*1.52)
    return [(w+.79*bump)*s,y+rise*high*high+.54*bump,z+(r+1.25*bump)*c,
      light*(.92+.09*bump-.28*s*s),u*126,y+.29*r]
  })
  if (detail<2) arcade(m,age,detail,false)
  else m.turn(root,[0,-61,48],[[0,32],[6,33]],10,1.35)
}

// Each mandibular ramus branches into a low, broad condyle at the joint
// and a high, narrow coronoid process behind the zygomatic arch.
function rami(m: Workshop, detail: Detail) {
  for (const s of signs) {
    const rows = [
      [43,-73,16,0,0,.45],[46,-70,17,5.6,11,.77],[47,-63,16,8,18,.96],
      [48,-55,17,6.6,19.6,.91],[49.6,-44,18,5.6,18,.83],
      [51,-35,19,4.86,18.22,.78],[52,-31,19.7,4,18,.71],
      [52,-29,20,2.82,17,.64],[51,-28,19.5,0,0,.46],
    ]
    m.patch(cortex,detail ? 10 : 26,rows.length-1,(u,v,_i,j)=>{
      const [x,y,z,w,d,light] = rows[j]
      const a = tau*u, c = Math.cos(a)
      const fork = clamp((v-.55)*3.24)*(j===rows.length-1 ? 0 : 1)
      const notch = (10+5*c)*c*c*fork
      return [s*(x+w*Math.sin(a)-6*fork*c),y+notch,z+d*c,light,u*90,y+notch]
    },true,s<0)
    m.turn(cortex,[s*56,-22,5],[[-7,0,.41],[-4,6,.61],[1,10,.86],[5,9],[7,5],[8,0]],detail ? 8 : 16,.62,false)
  }
}

export function mandible(m: Workshop, age: number, detail: Detail) {
  // Cross-section from the lingual shelf around the inferior border to
  // the labial side. The chin comes forward again below the incisors.
  const shape = [
    // half breadth, front, rear, height at symphysis/angle, shade
    [25,81,22,-79,-57,.51],[29,78,13,-87,-60,.55],[34,76,6,-96,-64,.62],
    [37,80,3,-102,-69,.77],[39,87,1,-105,-71,.82],[41,94,2,-101,-71,.97],
    [41,96,4,-96,-67,1],[39,93,10,-89,-63,.89],[36,91,18,-83,-60,.86],
    [33,91,22,-78,-59,.96],[31,88,24,-75,-58,.76],[27,84,25,-75,-56,.61],[25,81,22,-79,-57,.51],
  ]
  const path = detail===2 ? [0,2,4,6,9,11,12].map(i=>shape[i]) : shape
  m.patch(cortex,[68,30,12][detail],path.length-1,(u,_v,_i,j)=>{
    const a = (u-.5)*pi, c = Math.cos(a), s = Math.sin(a)
    const [width,front,rear,chin,angle,light] = path[j]
    const w = mix(width,46.8,s**6)
    const jaw = s**6*(3.9+Math.sin(4*a))
    const ridge = detail===0 ? Math.sin(46*a)**2*Math.exp(-.042*(chin+76)**2) : 0
    const y = mix(chin,angle,s**4)+jaw+.48*ridge
    return [(w+.59*ridge)*s,y,mix(rear,front,c)+.73*ridge,
      light*(.93+.07*ridge-.15*s*s),u*188,y+j*2]
  })
  rami(m,detail)
  if (detail<2) arcade(m,age,detail,true)
  else m.turn(root,[0,-73,48],[[0,31],[6,31]],10,1.3)
  if (detail) return
  for (const s of signs) {
    // Small exits of the mental nerve, beneath the premolars.
    m.at([s*29.8,-87.8,62.3],[0,s*1.08,0],()=>{
      m.turn(tone(root,.45),[0,0,0],[[-1.37,0],[-1.1,1.54],[.4,1.88],[1,1.37],[1.43,0]],9,.73)
    })
  }
}
