import { paint, tone } from '../../../furniture/finishes'
import { mix, pi, sequence, signs, tau, type P, type Sample, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { clamp, samples, section, type Detail } from './carving'
import { maxilla } from './dentition'

// Anatomical studies in millimetres, measured from the mid-sagittal plane.
// The face is not painted on the vault. The shell turns back above the
// eyes; the orbital roofs, floors and nasal conchae occupy the space below.
const bone = paint('satin',0xf2e7d3), oldBone = paint('satin',0xe2cfb2)
const seam = paint('satin',0x93785d)
const vault = [
  // Height, breadth/2, forehead, centre, occiput, value. Begin inside
  // the foramen magnum and turn over its rim into the occipital plane.
  [-7,0,-28,-28,-28,.08],[-12,12,-11,-28,-44,.15],[-28,13,-10,-28,-45,.27],
  [-31,14,-11,-28,-46,.57],[-33,22,-5,-32,-59,.81],[-30,36,6,-36,-73,.86],
  [-24,51,19,-32,-83,.85],[-17,60,27,-26,-90,.85],[-9,65,32,-21,-94,.88],
  [1,68,34,-19,-97,.92],[10,68,38,-18,-99,.95],[17,68,46,-16,-100,.91],
  [21,69,63,-14,-100,.84],[25,69,78,-13,-100,.93],[32,71,83,-12,-99,.986],
  [45,76,82,-13,-98,1],[59,79,78,-14,-94,.98],[71,76,72,-13,-88,1],
  [83,66,60,-11,-77,.975],[94,51,46,-11,-62,1],[101,31,24,-12,-45,1],
  [104.2,15,5,-13,-28,.99],[105,0,-13,-13,-13,.99],
]

function calvarium(m: Workshop, age: number, detail: Detail) {
  const n = [64,32,14][detail], count = [44,22,11][detail]
  const rows = samples(vault,count)
  const surface = (a: number,row: number[]): Sample => {
    const [y,w,f,k,b,light] = row, c = Math.cos(a), s = Math.sin(a)
    const p = 1-age*.024, side = s*s, atTemple = Math.exp(-((y-12)**2)/961)
    const edge = clamp(w/25)
    const notch = side*clamp(c*2.3)*atTemple
    const hollow = .064*c+.162*notch+.021*Math.sin(4*a+age)*edge
    const x = s*w*(1-hollow+age*.011)
    const dome = Math.exp(-((y-46)**2)/784)
    const boss = 2.34*dome*Math.cos(6*a+pi)*Math.max(c,0)**4
    const z = k+c*(c>0 ? (f-k) : (k-b))+boss*edge-3.6*notch
    const uneven = edge*(.68*Math.sin(7*a+.051*y+age)+.47*Math.cos(13*a-.1*y))
    return [x+uneven*.35,y+side*edge*(1.41+1.2*s)-age*dome, z+uneven*.81,
      light*p*(.968-.35*notch+.041*uneven),a*64+age*31,y-.54*w-.4*b]
  }
  m.patch(bone,n,count,(u,_v,_i,j)=>surface(u*tau,rows[j]),true)
  if (detail) return
  const rng = random(1919+age)
  // Interlocking margins follow the curved vault, with interrupted, more
  // obliterated sutures on the older studies.
  function sutures(lo: number,hi: number,bearing: (t: number)=>number) {
    const n = Math.ceil((hi-lo)*8)
    const path = sequence(n+1,i=>{
      const t = i/n
      const row = section(vault,mix(lo,hi,t)/22)
      const a = bearing(t)+(2.8*rng()-1.4+(i%2 ? -.84 : .84))/Math.max(15,row[1])
      const [x,y,z] = surface(a,row)
      return [x,y,z] as P
    })
    const ink = tone(seam,age===1 ? 1.45 : .86)
    m.tube(ink,path,path.map(()=>.22+.36*rng()),4)
  }
  sutures(16.5,21.9,()=>pi)
  for (const s of signs) {
    sutures(10.7,21.9,t=>s*(1.193+.16*t-.097*Math.sin(pi*t)))
    sutures(7.6,16.5,t=>pi+s*(.99-.89*t-.1*t*t))
  }
}

// Inner and outer landmarks run counter-clockwise about the right orbit,
// starting at the frontozygomatic suture. Note the receding lateral rim.
const orbit: P[] = [
  [51,-2,65],[50.7,6.1,66],[47,12,70],[40,16.4,75],[31,18.5,80],
  [23,18.2,84],[16.3,15.1,85.3],[12.2,10,85.1],[10.7,3,84.6],
  [11.8,-4.6,83.6],[15.9,-10.6,82],[22.3,-14.8,81],[30.6,-17,78],
  [39.2,-17.8,74.2],[46.2,-15.8,69.1],[50.1,-10.7,65.8],
]
const facial: P[] = [
  [60,0,39],[59,12,39],[56,21,41],[50,29.5,47],[37,33,64],[23,35,74],
  [10,35,79],[-.3,29,80],[-.37,12,85],[5.4,-3,86],[12,-26,80],[19,-39,74],
  [32,-37,65],[52,-30,54],[66,-21,44],[68,-12,39],
]
const aperture: P[] = [
  [12.4,-29,88],[10.9,-21,90],[8.1,-13.8,94.5],[5,-8.5,98],[0,-6,99],
  [-5,-9,97],[-7,-14,94.3],[-10.7,-22,90],[-11.8,-29,88],[-10.9,-36,87.5],
  [-7.4,-40.2,89],[-3.9,-40,90.8],[0,-37.2,94.2],[4,-40.3,91],[8.6,-40,89],[11.6,-35,87],
]
const nasal: P[] = [
  [25,-30,76],[23.8,-17,78],[16,0,82],[10,13,85],[0,25,85.1],
  [-10,13,85],[-16,0,82],[-23.8,-17,78],[-25,-30,76],[-22,-37,76],
  [-16,-45,80],[-9,-46,88],[0,-45,91],[9,-46,88],[16,-45,80],[22,-37,76],
]

function socket(m: Workshop, age: number, detail: Detail, side: number) {
  const nose = !side, count = (nose ? [32,16,10] : [48,20,10])[detail]
  const rim = samples(nose ? aperture : orbit,count,true)
  const wall = samples(nose ? nasal : facial,count,true)
  const [ax,ay,az] = nose ? [0,-24,36] : [23,1,27]
  const stages = detail===2 ? [1,3,5,8,12] : detail===1 ? [0,1,2,4,5,7,9,12] :
    [0,1,2,3,4,5,6,7,8,9,10,11,12]
  // The anterior lip turns through 100 degrees. Below it, the bone opens
  // slightly again before tapering into the posterior cleft and optic canal.
  m.patch(nose ? oldBone : bone,count,stages.length-1,(u,_v,i,k)=>{
    const j = stages[k], [bx,by,bz] = wall[i]
    let [x,y,z] = rim[i]
    const a = u*tau, arch = Math.max(Math.sin(a),0)
    const irregular = .39*Math.sin(7*a+.78*age)+.43*Math.cos(5*a+side*1.71)
    y += (age===2 ? -1.18 : .23)*arch+irregular
    x += nose ? .15*irregular : .37*age*Math.cos(a)
    z += irregular+(nose ? 0 : (1.36-age*.41)*arch)
    let shade: number
    if (j===0) {
      x = ax; y = ay; z = az-14; shade = .31
    } else if (j<5) {
      const t = [0,0,.47,.79,.946][j]
      const bulge = [0,0,1.51,2.15,1.34][j]
      x = mix(bx,x,t)
      y = mix(by,y,t)
      z = mix(bz,z,t)+bulge*(nose ? .56 : 1.38+arch*1.12)
      shade = [.31,.74,.91,.995,.96][j]
    } else {
      const [t,depth,value] = [
        [0,0,.86],[-.014,.045,.64],[-.046,.158,.41],[.056,.38,.25],
        [.27,.63,.154],[.65,.816,.111],[.882,.89,.076],[1,1,.047],
      ][j-5]
      const cleft = !nose && j===10 ? 2.91*Math.sin(3*a+1.76) : 0
      x = mix(x,ax,t)+cleft
      y = mix(y,ay,t)+cleft*.52
      z = mix(z,az,depth)
      shade = value
    }
    return [x*(side || 1),y,z,shade*(.95+.061*irregular),u*(nose ? 112 : 164),z+.37*j]
  },true,side<0)
}

function nasalBones(m: Workshop, detail: Detail) {
  // The vomer stops short of the broken, pear-shaped anterior margin.
  m.tube(oldBone,[[0,-41,92],[0,-37,90],[0,-22,84],[0,-8,88]],
    [2.51,1.5,.79,1.02],detail ? 5 : 9,detail ? 5 : 11)
  if (detail) return
  for (const s of signs) {
    for (const y of [-33,-23]) {
      m.patch(tone(oldBone,.42),12,8,(u,v)=>{
        const a = u*1.53*pi+.21, r = (4.31-2*u)*(1-.38*v)
        return [s*(6.01+r*Math.cos(a)),y+r*Math.sin(a),81-v*23+1.68*Math.sin(a),.85-.54*v]
      },false,s>0)
    }
    m.tube(seam,[[.18*s,17,86],[.13*s,7,91.4],[.16*s,.5,96],[.18*s,-6,99]],
      [.36,.32,.27,.39],4,8)
  }
}

function zygoma(m: Workshop, s: number, detail: Detail) {
  // Air passes behind this curved bridge. The malar buttress tapers to a
  // very thin shelf as it approaches the mandibular fossa.
  const curve = [
    [41,-23,58,8,6],[55,-19,50,11,12],[64,-14,41,8.7,10],
    [70,-12,32,5.1,6.4],[72,-11,20,3.2,4.2],[71,-9,8,3.1,3.8],
    [67,-7,-.5,4.71,5.4],[62,-6,-5,6.1,6.9],
  ]
  const stations = samples(curve,[21,8,5][detail])
  m.patch(oldBone,[14,8,5][detail],stations.length-1,(u,v,_i,j)=>{
    const [x,y,z,w,h] = stations[j], a = tau*u, c = Math.cos(a)
    return [s*(x+w*c),y+h*Math.sin(a),z+.83*c,.74+.18*c+.076*Math.sin(a),74*v,45*u]
  },true,s>0)
  if (detail===2) return
  // The tympanic ring around a real meatus, mastoid below and the narrow
  // broken styloid just medial to it.
  const mastoid = [[-37,0],[-35,4.4],[-31,6.31],[-23,9.3],[-14,11.2],[-6,9.6],[0,0]]
  m.turn(oldBone,[s*57,0,-15],mastoid as [number,number][],detail ? 8 : 16,1.32)
  if (detail) return
  m.tube(oldBone,[[49*s,-17,.6],[47*s,-24,1],[43*s,-33,4],[42*s,-36.7,5.3]],
    [3.89,2.2,1.32,.53],8,8)
  m.at([s*65,-15,-5],[0,0,-s*pi/2],()=>{
    m.turn(oldBone,[0,0,0],[[-6,10,.62],[1,9,.77],[4,7,.95],[4.2,5.14,.86],
      [2.5,4.46,.46],[-3.1,3.9,.28],[-5.8,0,.15]],18,.83,false)
  })
  // Zygomaticofacial and supraorbital foramina pick out the process.
  m.tube(tone(seam,.72),[[s*51,-21.2,64.4],[s*51.8,-20.1,64],[s*52.5,-19.3,63.3]],.85)
  m.tube(tone(oldBone,.61),[[s*26,19,84.6],[s*25.6,21.2,85.1],[s*25.7,24,83.4]],.89)
}

export function cranium(m: Workshop, age: number, detail: Detail) {
  calvarium(m,age,detail)
  for (const side of signs) {
    socket(m,age,detail,side)
    zygoma(m,side,detail)
  }
  socket(m,age,detail,0)
  if (detail<2) nasalBones(m,detail)
  maxilla(m,age,detail)
}
