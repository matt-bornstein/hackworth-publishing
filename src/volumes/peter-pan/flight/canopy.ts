import { Color, MathUtils, Vector3 as V, type Group, type Matrix4 } from 'three'
import { tone } from '../../../furniture/finishes'
import { pi, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { tree } from '../../../world/botany/crown'
import { Growth, leaves, levels, plant, pose, radial, spiral } from '../../../world/botany/growth'
import { leaf, pleated } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { stock } from '../materials'
import type { Visit } from '../story'
import { flightMarks } from './marks'
import { bluff, river, shore, trail } from './shores'
import { bark, frame, make, roundBlock } from './studio'

const { sin,cos,abs,hypot,max } = Math
const {smoothstep} = MathUtils

/** Blade by blade along a drooping rachis. Near the observer both rows
 * of pinnae have their own pleats, keel and twist, even on the underside. */
function palmHead(close: boolean) {
  const g = new Growth(p=>.063*Math.min(3,p.length())**1.31)
  const rng = random(632)
  for (let i=0;i<18;i++) {
    const a = i*spiral, reach = 2.863-.109*i, rise = -1.286+.167*i
    const spine = (t: number) => radial(a+.091*sin(t*pi),t*reach,t*rise+.861*sin(pi*t))
    const n = close?24:12
    g.sweep(sequence(n+1,j=>spine(j/n)),sequence(n+1,j=>.059-.054*j/n),close?9:5,0xa6ab53)
    for (let j=0;j<n;j++) for (const k of signs) {
      const t = .131+.86*(j+.31+.176*k)/n, size = (.09+.69*sin(pi*t)**.71)*(1-.024*i)
      const base = spine(t)
      const delta = radial(a+k*(1.33-.333*t),size,-size*(.43+.42*t+.19*rng()))
      const color = i%4?0x74963e:0x9bb852
      const turn = k*(.39+rng()*.732), width = close?.072:.118
      if (close) pleated(g,base,delta,width,.087,color,2,turn)
      else g.blade(base,delta,width,.081,color,2,2,turn)
    }
  }
  return g.finish(close?'Wind palm · pleated pinnae':'Wind palm · folded fronds')
}

function palms(s: Stage) {
  const positions = [[-10.946,-1.196,1.13],[-5.791,-.417,1.29],[5.936,-1.644,1.18],
    [10.737,2.106,.971],[11.582,8.987,1.131],[-11.582,6.016,1.099],
    [5.841,12.127,.927],[-5.624,12.819,1.147]]
  const close = palmHead(true), mid = palmHead(false)
  const feet = []
  // The base bends away from the action; fronds overhang the paths
  // but their lowest tips stay above the observer's head.
  for (const [x,z,r] of positions) {
    const y = bluff(x,z), a = x<0?-1.22:1.22
    const root = group(s.fixed,x,y,z,a)
    root.scale.setScalar(r)
    feet.push(frame(x,y,z,a).scale(new V(r,r,r)))
    const tip = group(root,0,5.571,.91)
    const [near,far] = levels(tip,0,0,12)
    plant(near,close,leaves())
    plant(far,mid,leaves())
    roundBlock(s,x,z,.531*r)
  }
  make(s.fixed,'Salt palms · annular scars and buttressed roots',m=>{
    function axis(h: number): P { return [0,h,.91*(h/5.571)**2] }
    m.patch(bark,34,76,(u,v)=>{
      const h = v*5.62, a = tau*u
      const r = .279-.099*v+.178*Math.exp(-h*3)-.012*cos(7*a+h*.86)
      return [r*sin(a),h,axis(h)[2]+r*cos(a),.84+.116*sin(h*8.4),u*1.692,h]
    },true)
    for (let i=0;i<61;i++) {
      const h = .053+.091*i, r = .29-.099*h/5.62+.178*Math.exp(-h*3)
      m.tube(tone(bark,i%5?.667:.891),sequence(36,j=>{
        const a = tau*j/36, d = r-.011*cos(7*a+h*.86)
        return [d*sin(a),h+.026*sin(3*a+i*.4),axis(h)[2]+d*cos(a)]
      }),.019,7,0,true)
    }
    for (let j=0;j<18;j++) {
      const a = j*spiral
      m.at([0,0,0],[0,a,0],()=>{
        m.tube(bark,[[0,.562,.238],[.085,.317,.31],[.036,.159,.46],[.061,-.165,.584]],
          [.071,.082,.051,.009],9,12)
      })
      m.at(axis(5.421),[0,a,0],()=>{
        m.tube(bark,[[0,-.531,.146],[.047,-.239,.224],[0,.054,.276],[0,.293,.373]],
          [.051,.122,.081,.013],9,12)
        if (j%3===0) m.bead(tone(bark,.619),[0,.193,.381],[.142,.199,.135],14,7)
      })
    }
  },feet)
}

/** A wind-bent branch from the cliff. Its terminal leaf is the actual
 * half-metre mark the director solves Michael's foot against at 4:53. */
function graze(s: Stage) {
  const [x,y,z] = flightMarks.canopy
  const limb = new Growth(), buds = new Growth(p=>.016*smoothstep(p.y,0,.39))
  const stem = [new V(-7.071,-1.61,-3.384),new V(-6.924,-.27,-3.42),
    new V(-6.77,.341,-3.547),new V(-5.978,.411,-3.56),new V(-4.574,.36,-3.67),
    new V(-3.331,.266,-3.821),new V(x,y-.134,z),new V(x,y-.028,z)]
  limb.sweep(stem,[.266,.214,.187,.136,.111,.084,.061,.019],21,0xe9dfd1,.068)
  for (let j=0;j<54;j++) {
    const a = j*spiral
    const q = stem[4+j%3].clone()
    const start = q.clone().add(radial(a,.128+.386*abs(sin(7*j)),-.146*abs(cos(a))))
    limb.sweep([q,q.clone().lerp(start,.61).add(new V(0,.036,0)),start],[.023,.018,.006],7,0xeee0c2)
    for (let i=0;i<12;i++) {
      const bud = radial(a+spiral*i,.11+.086*abs(sin(a*4.1+i)),.044+.031*cos(i*5.13))
      leaf(buds,'ash',start,bud,.049,i%3?0x779d4b:0xacc956,a+i)
    }
  }
  // The last reach of the stem is stiff. The many surrounding leaves
  // bend under the same pressure wave in both the colour and depth passes.
  const tip = new Growth()
  tip.blade(new V(x-.149,y-.062,z+.078),new V(.149,.062,-.078),.071,.011,0xc8cf57,6,0,.11)
  const wood = stock('bark',0xffffff,1.32,.14).clone()
  wood.vertexColors = true
  plant(s.fixed,limb.finish('A bough high above the shingle'),wood)
  plant(s.fixed,buds.finish('The leaves beside the boy’s heel'),leaves())
  plant(s.fixed,tip.finish('Heel contact · 4:53'),leaves())
  s.block(-7.013,-3.117,.673,.454)
}

function plume() {
  const grass = new Growth(p=>.212*max(0,p.y)**1.6)
  for (let j=0;j<17;j++) {
    const a = j*spiral
    const point = radial(a,.29+.157*cos(a*9),.28+.073*sin(5*a))
    grass.blade(radial(a,.071),point,.019,.13,0xb8ae58,6,2,.72*sin(a))
  }
  const tufts = [new V(),new V(.021,.331,-.023),new V(.049,.668,-.06),new V(.114,.951,-.054)]
  grass.sweep(tufts,[.008,.007,.004,.002],5,0xb59b5c)
  for (let j=0;j<48;j++) {
    const t = j/48, a = j*spiral, p = tufts[2].clone().lerp(tufts[3],t)
    grass.blade(p,radial(a,.069-.052*t,.053+.024*sin(j)),.013,.008,j%3?0xf2d791:0xdabe82,3,2,a)
  }
  return grass.finish('Pampas · ivory plumes about the sleeper')
}

function rosette(bloom: boolean) {
  const fan = new Growth(p=>.198*max(0,p.y)**1.63)
  for (let j=0;j<14;j++) {
    const a = spiral*j, d = .471-.021*j
    pleated(fan,radial(a,.01),radial(a,d,.089+.02*j),.081,.161,j%2?0x87ab43:0x4a8237,3,.439*sin(a))
  }
  if (bloom) {
    for (const k of signs) {
      const tip = new V(k*.172,.631,.137)
      fan.sweep([new V(),new V(.032,.271,0),tip],[.017,.009,.004],6,0x74924c)
      for (let n=0;n<8;n++) {
        const a = tau*n/8
        fan.blade(tip,radial(a,.137,.046),.046,.046,n%2?0xef683b:0xf4ae42,5,1,.296*sin(a))
        fan.sweep([tip,tip.clone().add(radial(a,.017,.08))],[.003,.006],5,0xffe999)
      }
    }
  }
  return fan.finish(bloom?'Torch lilies and shining leaves':'The striped leaves of the understory')
}

function undergrowth(s: Stage, dream: boolean) {
  const rng = random(1821), plumes = [], green: Matrix4[] = [], bloom: Matrix4[] = []
  for (let i=0;i<300;i++) {
    const a = i*spiral, r = .81+.34*rng()
    const x = 2.65+1.573*r*cos(a), z = -2.071+.746*r*sin(a)
    if (z>-2.28 && x<3.83 || z< -3) continue
    plumes.push(pose(new V(x,bluff(x,z)-.016,z),rng()*.72,0,.47+.53*rng()))
  }
  for (let i=0;i<1082;i++) {
    const x = 24.214*(rng()-.5), z = -2.67+17.9*rng()
    if (abs(x)<5.73 || trail(x,z)<.983 || hypot(x-9.65,z-12.1)<1.95
      || hypot(x-8,z-6.9)<2.23 || hypot(x+8.2,z-10.72)<2.34) continue
    const r = .391+.598*rng(), h = bluff(x,z)
    const bunch = rng()>.76?bloom:green
    bunch.push(pose(new V(x,h-.018,z),i*.619,0,r))
  }
  const frame = (shapes: Matrix4[],g: ReturnType<typeof plume>)=>{
    const cluster = plant(s.fixed,g,leaves(),shapes.length)
    shapes.forEach((m,i)=>{
      cluster.setMatrixAt(i,m)
      const hue = dream ? new Color().setHSL((i*.289)%1,.81,.64) : new Color(i%3?0xdbefce:0xedddbc)
      cluster.setColorAt(i,hue.multiplyScalar(.81+.29*rng()))
    })
  }
  frame(green,rosette(false))
  frame(bloom,rosette(true))
  frame(plumes,plume())
}

/** Smaller crowns along the river: each fork still has its own set of
 * leaves, and each of those its own underside. No camera-facing trees. */
function grove(parent: Group,dream: boolean) {
  const rng = random(66263)
  const cuts = [new Growth(p=>.039*max(0,p.y)),new Growth(p=>.044*max(0,p.y))]
  for (let j=0;j<2;j++) {
    const g = cuts[j], n = j===0?12:17, tip = new V(.087,1,.087)
    g.sweep([new V(0,-.286,0),new V(0,.389,.013),tip],[.1,.074,.039],7,0x80623b)
    for (let i=0;i<n;i++) {
      const a = i*spiral
      const fork = j===0?tip:tip.clone().multiplyScalar(.38+.592*i/n)
      const twig = fork.clone().add(radial(a,.21+.237*rng(),.189+rng()*.13))
      g.sweep([fork,twig],[.029,.009],4,0x896137)
      for (let k=0;k<13;k++) {
        const base = fork.clone().lerp(twig,.31+.686*rng())
        const point = radial(j===0?a+1.349*sin(k):k*spiral,.129+.143*rng(),j===0?-.151:.153*rng())
        g.blade(base,point,j===0?.107:.162,.18,j===0?0x8da340:0x669539,2,j===0?2:0,a)
      }
    }
  }
  const clusters: Matrix4[][] = [[],[]]
  for (let i=0;i<1907;i++) {
    const x = rng()*76-41, z = -20-rng()*46
    if (z>-29 && x>-25 || abs(x-river(z))<2.51 || abs(z-x+9)<6.1
      || hypot(x+1,z+38)<4.616 || hypot(x+20,z+24)<4) continue
    const y = shore(x,z)
    if (y< -5.18) continue
    const r = 1.231+2.686*rng()
    clusters[i%2].push(pose(new V(x,y-.176,z),tau*rng(),.191*rng(),r))
  }
  clusters.forEach((poses,j)=>{
    const crowns = plant(parent,cuts[j].finish(j?'Mysterious River · woodland':'Mysterious River · palms'),
      leaves(),poses.length)
    poses.forEach((placement,i)=>{
      crowns.setMatrixAt(i,placement)
      const tint = dream?new Color().setHSL((i*.37)%1,.91,.668):new Color(i%4?0xc9f1d7:0xeebc74)
      crowns.setColorAt(i,tint.multiplyScalar(.46+.654*rng()))
    })
  })
}

export function canopy(s: Stage,v: Visit) {
  for (const [x,z,h] of [[-11.079,3.276,8.792],[9.213,-1.496,8.912],[11.237,11.891,7.341],
    [-10,13.932,7.963],[-4.613,14.297,8.631],[4.314,14.621,9.11]]) {
    const plant = tree(s.fixed,x,z,h,v.chapter===1 && x>0)
    plant.position.y = bluff(x,z)
    roundBlock(s,x,z,.71)
  }
  palms(s)
  graze(s)
  undergrowth(s,v.chapter===1)
  grove(s.fixed,v.chapter===1)
}
