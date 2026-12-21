import { tone } from '../../../furniture/finishes'
import { signs, type XY } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { half, random } from '../../../world/workshop'
import { portal } from './courts'
import { cramp, paving, pier, table, wall } from './masonry'
import { arch, barrel, vault } from './vault'
import { ash, bed, lime, zero, type Yard } from './yard'

const { exp, sin } = Math
const jamb = .4572, back = -1.2192, head = 2.09
const halfWidth = 3.3, depth = 7.4

/** The corner of each granite drum runs continuously out of the recess
 * and round onto the room face. Nothing projects past the closure plane.
 * The old bed is visible through the long, uneven horizontal joints. */
function abutment(m: Detail, k: number) {
  const rand = random(1393+13607*k)
  const full = 1.673, outer = jamb+full
  m.block(bed,[k*(outer+jamb+.04)/2,1.19,-.685],[full-.04,2.4,1.286])
  const courses = [-.024,.282,.629,.93,1.386,1.656,head,2.413]
  const corner: XY[] = [[0,-.043],[.001,-.027],[.003,-.015],[.008,-.008],[.018,-.002],[.035,0]]
  const points: XY[] = []
  for (let i=0;i<27;i++) points.push([0,back-.068+i*.046])
  points.push(...corner)
  for (let i=0;i<=38;i++) points.push([.068+(full-.068)*i/38,0])
  const lip = [0,.003,.009,.021,.04,.086,.19,.34,.56,.77,.871,.934,.974,.994,1]
  for (let c=0;c<courses.length-1;c++) {
    const low = courses[c]+.004, h = courses[c+1]-low-.005
    const fault = 11+rand()*47
    const granite = tone(ash,(c%3===1?1.04:.906)*(c===0?.63:1))
    m.patch(granite,points.length-1,lip.length-1,(_u,_v,i,j)=>{
      const [a,b] = points[i], v = lip[j]
      const u = Math.min(1,Math.max(0,(i-27)/5))
      const chip = exp(-((fault-i)**2*.27+(v-.986)**2*187))
      const roll = .048*exp(-v*88)+.041*exp((v-1)*114)
      const peck = .0013*rand()+.0011*(1+sin(i*3.87+v*9))
      const cut = roll+.021*chip+peck
      const rim = .0025*sin(i*3.31+c*7)+.0016*rand()
      const dark = i<26?.61+.396*i/26:1
      return [
        k*(jamb+a+cut*(1-u)),low+h*v+rim,b-u*cut,
        dark*(1-.14*chip-7.5*cut),a+b+c*.283,h*v+c*.621,
      ]
    },false,k<0)
  }
  // Set the springing blocks back to receive the relieving arch. The
  // flaking string course stops here, rather than continuing into the void.
  table(m,lime,[k*1.32,2.414,-.585],1.532,.925,[
    [-.058,.027],[-.041,.05],[-.018,.062],[.005,.038],[.019,.025],[.047,.034],
    [.061,.014],[.075,.039],[.088,.037],[.091,.092],[.117,.101],[.143,.09],[.166,.024],
  ])
}

/** The deep crypt opens into the smaller one through the third bone wall.
 * Cut masonry outside the jambs; the staged wall and all its fittings are
 * separate from this permanent shell. */
export function recess(yard: Yard) {
  const s = yard.s
  paving(yard,[0,0,depth/2],2*halfWidth,depth)
  paving(yard,[0,0,back/2],2*jamb,-back)
  vault(yard,[0,0,depth/2],2*halfWidth,depth,2.54,1.224)
  // The stripped face steps back twice: the outer blocks by 152 mm and
  // the spandrels by 551 mm. Continue the crown and both side walls past
  // those setbacks, right into the granite. A butt joint at z=0 leaves a
  // view out at each corner and above the relieving arch.
  barrel(yard,[0,2.54,-.501],2*halfWidth,1.002,1.224,0)
  const backStone = 'Unbroken granite at the end of the recess'
  yard.piece(backStone,[0,0,back],0,m=>{
    // One solid rock, not a coursed veneer at the two attachment points.
    m.block(tone(ash,.763),[0,1.212,-.231],[halfWidth*2+.236,2.6,.462],.016)
  })
  s.block(0,back-.23,halfWidth*2,.46)
  yard.piece('The interval between the roof supports',zero,0,m=>{
    for (const k of signs) abutment(m,k)
    m.block(ash,[0,head+.16,back/2-.07],[jamb*2+.078,.32,-back+.124],.012)
    m.block(tone(ash,.763),[0,2.826,-.844],[4.42,.971,.71])
    m.block(tone(bed,.7),[0,3.219,-.973],[6.836,1.363,.339])
  })
  arch(yard,[0,0,-.399],0,2.676,2.53,1.146)
  const middle = (jamb+halfWidth)/2
  for (const k of signs) {
    s.block(k*middle,back/2,halfWidth-jamb,-back)
    wall(yard,[k*2.738,0,-.152],0,1.338,3.425,'granite')
    yard.piece('Footing below the setback',[k*2.738,0,-.164],0,m=>{
      table(m,ash,zero,1.324,.261,[[-.069,.018],[.047,.027],[.076,.018],[.088,-.008],[.103,-.024]])
    })
    yard.piece('Iron dogs in the outer footing',[k*2.533,0,-.16],0,m=>{
      cramp(m,[0,1.142,0],k*.073)
      cramp(m,[k*.122,1.931,0],k*1.071)
    })
    // Corbel and wall packing above the stripped piers.
    wall(yard,[k*2.013,2.444,-.551],0,2.735,1.29)
    wall(yard,[k*halfWidth,0,(depth+back)/2],-k*half,depth-back,3.766,'granite')
    arch(yard,[k*halfWidth,0,depth/2],half,depth,2.54,1.224)
    pier(yard,[k*1.523,0,depth],2.142,.63,.688)
    for (const side of signs) {
      wall(yard,[k*2.42,0,depth+side*.23],side<0?Math.PI:0,1.84,3.81,'ashlar',.254)
    }
    // The rear nave is wider, but there is no way to walk round the back.
    s.block(k*5.55,depth/2+back/2,4.5,depth-back)
  }
  portal(yard,[0,0,depth],3.046,2.142,.931,3.837)
}
