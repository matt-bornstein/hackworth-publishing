import { paint, tone } from '../../../furniture/finishes'
import { mix, pi, sequence, type P, type Sample, type Workshop } from '../../../furniture/workshop'
import { clamp, samples, section } from './carving'

const jade = paint('satin',0x679678), dark = paint('satin',0x244440)
const brass = paint('satin',0xe3b05f), patinated = paint('satin',0x95a56f)
const pupil = paint('enamel',0x251716), iris = paint('enamel',0x9a3921)
const tooth = paint('enamel',0xffedba)

// XY centreline, half-breadth and relief, millimetres. The upright tail
// disappears under the metatarsals. The coil broadens and is pressed
// almost flat at the ball of the foot, then rises again towards the heel.
const coil = [
  [354,370,1,1],[338,396,6,8],[301,401,10,13],[275,379,14,17],
  [274,340,16,21],[306,311,19,23],[351,291,20,27],[369,249,23,32],
  [350,203,25,36],[303,178,27,39],[257,145,28,43],[236,103,29,43],
  [238,67,31,33],[256,23,32,15],[268,-38,40,12],[270,-81,46,18],
  [271,-127,46,45],[249,-176,46,57],[199,-199,46,61],[145,-190,46,62],
  [90,-155,46,64],[27,-136,47,64],[-24,-150,47,66],[-64,-196,46,62],
  [-94,-231,46,64],[-146,-248,44,65],[-193,-228,44,64],[-222,-181,42,63],
  [-241,-139,40,61],[-276,-114,39,58],[-330,-93,37,57],[-363,-60,37,59],
  [-372,-18,39,63],[-361,21,42,68],[-338,46,41,71],
]

export function scales(m: Workshop) {
  // Work in arc length: the same punched scale fits through a tight bend
  // and along a straight flank. The bearing is transported in the plaque.
  const spine = samples(coil,384), distances = [0]
  const frames = spine.map(([x,y,r,h],i)=>{
    const a = spine[Math.max(0,i-1)], b = spine[Math.min(i+1,spine.length-1)]
    const d = Math.hypot(b[0]-a[0],b[1]-a[1])
    if (i) distances.push(distances[i-1]+Math.hypot(x-a[0],y-a[1]))
    return [x,y,r,h,(a[1]-b[1])/d,(b[0]-a[0])/d]
  })
  const length = distances.at(-1)!
  function point(u: number,run: number,lift: number): P {
    const d = Math.min(length,Math.max(0,run))
    let l = 0, r = frames.length-1
    while (l+1<r) {
      const mid = (l+r)>>1
      if (distances[mid]<d) l = mid
      else r = mid
    }
    const t = (d-distances[l])/(distances[r]-distances[l])
    const a = frames[l], b = frames[r]
    const phi = pi*u, offset = Math.cos(phi)*mix(a[2],b[2],t)
    return [mix(a[0],b[0],t)+offset*mix(a[4],b[4],t),
      mix(a[1],b[1],t)+offset*mix(a[5],b[5],t),51+Math.sin(phi)*mix(a[3],b[3],t)+lift]
  }
  m.patch(dark,26,258,(u,v)=>[...point(u,length*v,0),.75,u*123,v*length])
  let row = 0
  for (let d=6;d<length-8;row++) {
    const pitch = 7+7*clamp(d/711)
    const count = d<172 ? 5 : d<419 ? 7 : 9
    for (let i=0;i<count;i++) {
      const ventral = i===0, gutter = .136+.037*Math.sin(d*.018)
      const span = ventral ? gutter : (.965-gutter)/count
      const center = ventral ? .033+span*.5 : gutter+span*(i-(row%2 ? .1 : .53))
      const colour = ventral ? brass : (i+row*3)%7===1 ? patinated : jade
      const ink = tone(colour,.81+.17*Math.cos(d*.032+i*7))
      m.patch(ink,6,4,(u,v)=>{
        const wing = Math.abs(2*u-1)
        const half = span*(ventral ? .45 : .53-.18*(1-v)**3-.072*v*v)
        const angular = center+half*(2*u-1)
        const tip = (1-v)*(1-wing*wing)*(ventral ? .16 : .6)
        const run = d+(v-.25-.59*tip)*pitch
        const keel = (1-wing)**3
        const height = (.84+1.84*(1-v)+2.14*keel)*(1-.43*wing)
        return [...point(angular,run,height),.59+.28*(1-v)+.14*keel,angular*127,run]
      })
    }
    d += pitch
  }
}

// From the snout back to the jaw hinge. The two banks have independent
// silhouettes so blue daylight between the teeth is real negative space.
const crown = [
  [-211,89,93,23],[-218,78,108,62],[-234,74,121,87],[-256,71,130,96],
  [-279,65,137,102],[-309,55,140,105],[-337,41,132,99],[-365,22,111,89],
  [-384,11,79,72],[-388,7,41,42],[-379,2,25,26],
]
const jaw = [
  [-184,-53,-48,28],[-205,-59,-36,55],[-224,-57,-29,67],
  [-245,-53,-22,72],[-268,-47,-11,74],[-289,-38,7,77],
  [-325,-26,32,84],[-351,-15,46,78],[-376,-4,41,55],[-379,5,32,29],
]

function muzzle(m: Workshop, upper: boolean) {
  const shape = upper ? crown : jaw
  const skin = (u: number,v: number,lift: number): Sample=>{
    const [x,bottom,top,h] = section(shape,v)
    const a = pi*u, curve = Math.sin(a)
    const y = mix(bottom,top,.5-.5*Math.cos(a))
    return [x,y,52+curve**.72*h+lift,.61+.39*curve,x,y]
  }
  m.patch(upper ? jade : dark,38,50,(u,v)=>skin(u,v,0))
  // The larger labial plates turn into small polygonal scales at the brow.
  for (let i=0;i<14;i++) for (let j=0;j<6;j++) {
    const lip = upper ? j===0 : j===5
    m.patch(lip ? brass : (i+j)%5 ? jade : patinated,4,4,(u,v)=>{
      const a = (j+.123+.975*u+.11*Math.cos(pi*v))/6.3
      const t = (i+.16+.995*v+.32*Math.sin(pi*u)+.22*(j%2))/14.8
      const ridge = Math.sin(pi*u)*Math.sin(pi*v)
      const [x,y,z] = skin(a,t,.64+2.1*ridge)
      return [x,y,z,.66+.33*ridge,x,y]
    })
  }
  const lip: P[] = sequence(40,i=>{
    const [x,y,z] = skin(upper ? .143 : .857,.046+i*.021,1.7)
    return [x,y,z]
  })
  m.tube(brass,lip,2.38,8)
}

export function serpentHead(m: Workshop) {
  muzzle(m,false)
  muzzle(m,true)
  // Supraocular shield, garnet iris and a narrow vertical pupil.
  m.tube(brass,[[-265,116,138],[-281,124,143],[-304,128,142],
    [-325,121,140],[-337,110,138]],[2.4,6.2,7.7,4.1,1.4],10,21)
  m.at([-297,108,152],[pi/2,0,0],()=>{
    m.turn(brass,[0,0,0],[[-7,18,.62],[2,15],[5,13],[4,11]],28,.86)
    m.turn(iris,[0,0,0],[[2,12],[6,10],[8,8],[9,0]],32,.91)
    m.turn(pupil,[0,0,0],[[6,2.47],[9.4,2.04],[10,0]],16,3.9)
  })
  m.at([-242,105,143],[pi/2,0,.42],()=>{
    m.turn(tone(dark,.52),[0,0,0],[[-6,6],[2,5.8],[3,4.4],[2.6,0]],16,.56)
  })
}

export function fangs(m: Workshop) {
  // The white enamel tips terminate *inside* the chased heel. Shorter
  // recurved marginal teeth alternate along the exposed section of palate.
  m.tube(tooth,[[-237,90,130],[-232,78,143],[-222,49,151],
    [-213,24,143],[-206,6,123],[-202,-4,94]],[8.4,9.3,7.1,4.8,2.68,.18],16,24)
  m.tube(tooth,[[-262,82,115],[-259,61,126],[-251,28,122],
    [-240,9,116],[-228,-6,103],[-212,-16,81]],[8.6,8.1,5.9,4.2,2.91,.17],16,24)
  for (let i=0;i<5;i++) {
    const x = -278-10*i, y = 72-3.9*i
    m.tube(tooth,[[x,y,106],[x+2,y-10,111],[x+1,y-17,110],[x-2,y-21,106]],
      [3.15,3.41,1.85,.15],8,7)
  }
}
