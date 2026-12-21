import { paint, tone } from '../../../furniture/finishes'
import { pi, tau, type Workshop } from '../../../furniture/workshop'
import { clamp, samples, type Detail } from './carving'

const cortex = paint('satin',0xede2ce), end = paint('satin',0xe3ccad)

// Cross-sections along the diaphysis: axial position, offset of the
// centreline in Y and Z, two semi-axes and the value of the exposed bone.
const thigh = [
  [-198,-23,0,0,0,.49],[-196,-23,0,8,12,.65],[-191,-21,1,14,17,.83],
  [-182,-19,2,19,19,.92],[-166,-16,1,22,19,.91],[-151,-16,-1,21,17,.93],
  [-138,-13,0,18,15,.91],[-109,-11,4,14,14,.96],[-64,-8,10,12,14,1],
  [-12,-5,15,12.8,13.3,1],[43,-2,14,12,13.7,1],[98,1,10,13.7,15,.98],
  [141,3,5,18,17,.97],[157,4,4,24,21,.91],[177,5,1,31,27,.89],
  [190,6,-3,37,31,.81],[204,6,-5,39,31,.96],[213,6,-6,36,28,.92],
  [219,7,-9,29,21,.82],[220,7,-9,21,13,.76],[213,7,-10,0,0,.44],
]
const shin = [
  [-157,0,2,0,0,.44],[-158,0,0,23,12,.76],[-153,0,1,34,23,.91],
  [-147,0,0,34,24,.75],[-135,0,0,30,21,.89],[-118,0,3,24,19,.92],
  [-84,1,5,14,16,.99],[-29,4,6,10,13,1],[45,3,5,10,12,.99],
  [96,1,2,13,12,.96],[128,0,0,17,14,.91],[148,2,0,21,17,.78],
  [155,3,0,18,12,.86],[153,4,1,0,0,.58],
]

function shaft(m: Workshop, age: number, detail: Detail, tibia: boolean) {
  const profile = tibia ? shin : thigh
  const path = samples(profile,(tibia ? [32,13,8] : [53,20,10])[detail])
  const points = (tibia ? [18,9,6] : [28,10,7])[detail]
  m.patch(tone(cortex,1-age*.04),points,path.length-1,(u,v,_i,j)=>{
    const [x,y,z,w,h,shade] = path[j]
    const a = u*tau, c = Math.cos(a), s = Math.sin(a)
    const distal = clamp((x-(tibia ? 121 : 157))/48)
    const proximal = clamp((-x-114)/42)
    const edge = clamp(w/14)
    const texture = Math.sin(a*7+.073*x+age)+.57*Math.sin(a*9-.11*x)
    const worn = texture*(.33+.37*age)*(distal+.74*proximal+.24)
    const back = Math.max(-s,0), front = Math.max(s,0)
    // Intercondylar notch behind and patellar groove in front. On a
    // tibia the flatter plateau carries two raised intercondylar spines.
    const notch = tibia ? distal*clamp(c)*clamp(c) :
      -(distal**2)*(18*back**7+7*front**5+2.8*s*s)
    const ridge = tibia ? Math.cos(a*3+pi/2)*2.1+3.2*front**9 :
      2.28*back**9*(.19+.81*Math.cos(a*11)**2)
    const stain = Math.abs(texture)*(.12*proximal+.094*distal)
    const lip = tibia ? -proximal*(6.1-11*c*c)*s**6 : 0
    const wear = (age===1 ? 1.12 : .31)*texture
    const r = edge*(worn+ridge*(1-distal)*(1-proximal))
    return [x+edge*(notch+lip+wear*(distal+proximal)),y+(w+r)*c+1.7*v,
      z+(h+r-(tibia ? 0 : edge*distal*back**6*12))*s,shade*(.975-stain+.016*texture),x,u*119+age*41]
  },true)
}

export function femur(m: Workshop, age: number, detail: Detail) {
  shaft(m,age,detail,false)
  // The oblique neck meets the shaft some way below the top of the
  // greater trochanter. Its offset leaves a real saddle between them.
  const stations = samples([
    [-152,-11,2,16,17],[-169,-3,4,18,16],[-177,6,7,16,15],
    [-183,16,9,15,14],[-186,24,10,18,17],[-192,32,11,22,22],
    [-199,40,12,20,20],[-205,46,12,14,15],[-208,50,12,7,8],[-206,48,12,0,0],
  ],[21,9,5][detail])
  m.patch(end,[22,10,6][detail],stations.length-1,(u,v,_i,j)=>{
    const [x,y,z,w,h] = stations[j]
    const a = tau*u, s = Math.sin(a), c = Math.cos(a)
    const k = clamp(w/15), dent = k*(.59*Math.sin(a*6+v*2)+age*.51*Math.sin(a*9-v*7))
    const reach = (w+dent)*c
    return [x+.744*reach,y+.667*reach,z-(h+dent)*s,
      (.77+.21*v+.034*dent)*(1-.42*clamp(9*v-8)),v*92,149*u]
  },true)
  if (detail===2) return
  m.tube(end,[[-165,-11,-3],[-161,-5,-13],[-154,0,-16],[-149,3,-16],[-147,1,-14]],
    [13,12,9,5,.35],detail ? 6 : 14,detail ? 5 : 13)
  if (!detail) {
    m.tube(tone(cortex,.867),[[-186,-32,-8],[-178,-25,-15],[-170,-17,-18],
      [-160,-8,-19],[-154,0,-22]], [2.73,4.07,3.18,3,1.27],8,11)
    m.tube(tone(end,.51),[[-180,-26,-15],[-176,-22,-16],[-172,-21,-17],
      [-164,-14,-19],[-163,-10,-19]],.52,4,8)
  }
}

export function tibia(m: Workshop, detail: Detail) {
  shaft(m,0,detail,true)
  if (detail===2) return
  m.tube(end,[[140,13,1],[150,17,1],[158,18,0],[165,17,-1],[165,16,-2]],
    [10,9,7,3,.4],detail ? 6 : 12)
}

export function costa(m: Workshop, age: number, detail: Detail) {
  // Faceted vertebral head, constricted neck, tubercle and angle. The
  // blade twists as it approaches the sternal end; the groove is on the
  // inferior, inward-facing border, rather than a stripe on a round tube.
  const path = samples([
    [-89,2,-36,0,0,.35],[-91,2,-36,7,8,.41],[-98,3,-32,6,6,.38],
    [-104,4,-25,4.3,4.4,.31],[-109,5,-16,6,6,.22],[-111,4,-7,8.4,5.2,.14],
    [-108,4,11,8,3.4,.14],[-96,4,26,8,3.2,.1],[-65,2,40,8,2.9,.03],
    [-23,1,44,7.1,3,-.16],[25,-1,38,7.7,2.8,-.28],[59,-4,25,8,3,-.24],
    [86,-6,6,8.6,3.5,-.25],[100,-7,-8,8.8,4.9,-.33],[104,-6,-12,9,5,-.4],
    [103,-6,-11,5.8,3,-.38],[101,-6,-9,0,0,-.36],
  ],[48,16,9][detail])
  m.patch(tone(cortex,1-age*.047),[14,7,5][detail],path.length-1,(u,v,_i,j)=>{
    const [x,y,z,w,h,twist] = path[j]
    const a = tau*u, c = Math.cos(a), s = Math.sin(a)
    const before = path[Math.max(0,j-1)], after = path[Math.min(path.length-1,j+1)]
    const b = Math.atan2(after[2]-before[2],after[0]-before[0])
    const groove = clamp(-Math.cos(a-.54))**14
    const blade = w*c-Math.sin(twist)*h*s, offset = h*s*(1-.69*groove)+Math.sin(twist)*w*c
    return [x-Math.sin(b)*offset,y+blade+age*v*1.43,z+Math.cos(b)*offset,
      (.95-.29*groove+.04*c)*(1-clamp(v*17-15)*.39),v*322,u*38]
  },true)
}
