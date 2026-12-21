import { paint, tone } from '../../../furniture/finishes'
import { mix, pi, sequence, tau, type P, type Sample, type Workshop } from '../../../furniture/workshop'
import { clamp, samples, section } from './carving'

// Sections of the relief, in mm. Each joins the shin / dorsum to the
// Achilles / heel / sole; the section turns ninety degrees at the ankle.
const outline = [
  // anterior x and y, posterior x and y, height of chase
  [-93,445,-349,478,91],[-85,407,-339,422,94],[-77,350,-322,354,95],
  [-59,277,-303,293,94],[-49,220,-279,232,91],[-34,171,-258,175,92],
  [-18,132,-239,128,93],[5,99,-233,90,98],[26,79,-239,55,99],
  [40,69,-244,22,100],[54,60,-236,-22,101],[65,54,-214,-56,100],
  [76,49,-179,-78,97],[86,45,-119,-88,93],[99,41,-75,-79,87],
  [114,38,-26,-58,79],[131,34,27,-41,75],[150,31,82,-39,74],
  [175,26,134,-50,80],[207,20,173,-68,87],[234,15,214,-82,91],
  [265,10,252,-87,92],[293,5,287,-86,88],[318,-5,314,-82,78],
  [340,-17,331,-72,63],[353,-34,344,-64,44],[354,-49,354,-51,21],
]
const gold = paint('satin',0xffce68), pale = paint('satin',0xffdc88)
const gaussian = (x: number)=>Math.exp(-x*x)

function cut(u: number,row: number[]): Sample {
  const [ax,ay,bx,by,h] = row
  const phi = pi*u, k = (1-Math.cos(phi))*.5
  const x = mix(ax,bx,k), y = mix(ay,by,k)
  const dome = Math.sin(phi)**.82
  const leg = clamp((y-77)/158)
  const malleolus = gaussian((x+161)/41)*gaussian((y-141)/44)
  const tendon = gaussian((x+.27*y+15)/17)
  const hollow = gaussian((x+214)/28)*gaussian((y-106)/63)
  const plantar = gaussian((x-80)/105)*gaussian((y+17)/21)
  const knuckle = gaussian((x-262)/35)*gaussian((y+37)/28)
  const extensor = gaussian((x-147)/142)*gaussian((y-.094*(233-x)+.4)/18)
  const crease = gaussian((x+49)/67)*(gaussian((y+11*Math.sin(x*.031)-116)/3.4)
    +.58*gaussian((y+7*Math.sin(x*.031)-128)/3))
  const relief = h+15*malleolus+6*leg*tendon-12*hollow-10*plantar+9*knuckle
    +3*extensor*Math.sin((y+.19*x)*.44)-3.1*crease+2.2*leg*Math.cos((x+.217*y)*.056)
  return [x,y,49+relief*dome,.69+.3*dome-.16*hollow-.157*plantar-.12*crease,x,y]
}

// Project the toes slightly into the plane of the viewer. The great toe
// bears the load; each of the others rises behind it on a different axis.
const digits = [
  // origin, length, height at tip, vertical and lateral radius
  [269,-39,111,165,-58,25,30],[261,-24,96,173,-28,18,21],
  [256,-16,82,157,-9,15,17],[248,-8,70,136,6,13,15],[238,-7,60,115,13,11,13],
]
const phalanx = [
  [0,.65,0],[.165,1.08,0],[.32,1.07,1],[.445,.94,2],[.526,.81,1],
  [.57,.78,-.5],[.635,.87,-1],[.747,.91,0],[.86,.88,1],[.937,.73,1],[.986,.4,2],[1,0,2],
]

function toe(m: Workshop, which: number) {
  const [x,y,z,length,tip,height,width] = digits[which]
  function digit(angle: number,v: number,extra = 0): P {
    const [t,size,dy] = section(phalanx,v)
    const joint = 3.7*Math.sin(pi*t)*(1+which*.24)
    const c = Math.cos(angle), s = Math.sin(angle)
    const pad = (height*size+extra)*c
    return [x+length*t,Math.max(-81,mix(y,tip,t)+joint+dy+pad),
      z+(width*size+extra)*s+2.5*Math.sin(t*pi)]
  }
  m.patch(tone(gold,1-.047*which),32,23,(u,v)=>{
    const a = u*tau, [x,y,z] = digit(a,v)
    const shade = .84+.14*Math.sin(a)-.14*gaussian((v-.46)/.048)
    return [x,y,z,shade,x,u*tau*width]
  },true)
  // A separate arched plate and a turned cuticle, not a coloured spot.
  m.patch(pale,10,9,(u,v)=>{
    const theta = .114+1.46*u, b = Math.abs(2*u-1)
    const t = mix(.563+.044*b**3,.844-.036*b**3,v)
    const raised = 1.18+1.39*Math.sin(pi*u)*Math.sin(pi*v)
    const [x,y,z] = digit(theta,t,raised)
    return [x,y,z,.82+.18*v,x,u*width]
  })
  const lip: P[] = []
  for (let i=0;i<=16;i++) lip.push(digit(.114+1.46*i/16,.56+.044*Math.abs(i/8-1)**3,1.14))
  m.tube(tone(gold,.56),lip,.76,6)
}

export function foot(m: Workshop) {
  const rows = samples(outline,114)
  m.patch(gold,76,rows.length-1,(u,_v,_i,j)=>cut(u,rows[j]))
  // The cut upper end slopes back into the field. A rolled lip catches
  // the light along the arris without putting a shoe on the foot.
  m.patch(tone(gold,.84),76,5,(u,v)=>{
    const [x,y,z] = cut(u,rows[0])
    return [x,y+14*v,mix(z,44,v),.91-.29*v,x,z]
  },false,true)
  m.tube(pale,sequence<P>(77,i=>{
    const [x,y,z] = cut(i/76,rows[0])
    return [x,y,z]
  }),2.28,8)
  for (let i=4;i>=0;i--) toe(m,i)
}
