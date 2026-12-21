import { Vector3, type Group, type Matrix4 } from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, pi, sequence, signs, tau, type Workshop } from '../../../furniture/workshop'
import { Growth, leaves, plant, pose, radial, spiral } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import type { Visit } from '../story'
import { at, ease } from '../time'
import { beach, headland, waterline } from './sea'
import { bark, carve, clamp, dye, frame, joint, reef, sand, station, zero } from './yard'

const { abs, cos, max, sin }=Math
const bank=(k:number,z:number)=>k>0?beach(z):headland(z)

// One open strand at the foot of the tracks. Keep the final few metres
// clear of vegetation and level across the two exits to shore.
function height(k:number,z:number,d:number) {
  const channel=clamp((abs(z+1.65)-3)/5), slope=k===1?.21:.63
  const ridges=.52*cos(.369*z)+.39*sin(.587*d+z*.144)+.15*cos(.7*z+.96*d)
  const r=max(0,d-(k>0?4.3:1.4))
  const bluff=.65*r*(1+1.13*ridges) + .31*r*sin(z*.134+2.18)
  const ripples=channel*(.051*sin(6.34*d+.39*z)+.042*sin(3*z-4.65*d))
  const crest=waterline+d*slope+ripples+bluff
  const end=clamp(max((abs(z)-54)/9,(d-21)/9))
  return mix(crest,-5,end*end*(3-2*end))
}

function shores(m: Workshop) {
  for(const k of signs) {
    const flats=k>0?sand:reef
    const rise=k>0?dye(reef,0x636f51):dye(reef,0x6d726b)
    for (const [from,to,paint] of [[-4,5.5,flats],[5.5,30,rise]] as const) {
      m.patch(paint,352,48,(u,v)=>{
        const z=126*u-63, d=mix(from,to,v), x=bank(k,z)+k*d
        const y=height(k,z,d)
        const salt=.73+.27*clamp((y-waterline)*2.3)
        const drag=.069*sin(z*.339+d)+.077*cos(z*.461-.726*d)
        return [x,y,z,salt+drag,x+.23*y,z+.41*y]
      },false,k<0)
    }
  }
}

/** Basalt beds split vertically as well as along their bedding planes.
 * Narrow shoulders at the tide mark carry a darker, wet overhang. */
function crag(m: Workshop, seed: number) {
  const rng=random(seed), drift=.24*rng(), erosion=.12+.13*rng()
  const p=tone(reef,.54+.29*rng())
  const outline=[
    [-.73,.54,.41],[-.17,1,.47],[.03,.836,.65],[.11,.988,.56],
    [.17,1,.86],[.36,.846,.81],[.4,.672,.55],[.43,.775,.74],[.477,.803,.76],
    [.57,.747,.84],[.719,.574,.89],[.766,.49,.66],[.78,.553,.81],
    [.865,.462,.81],[.916,.352,.91],[.947,.211,.94],[.962,.097,.95],[.976,0,1],
  ]
  m.patch(p,39,outline.length-1,(u,_v,_i,j)=>{
    const a=tau*u, [h,w,gain]=outline[j]
    const cut=cos(a*5+seed+1.46*h), vein=sin(a*11+seed-1.6*h)
    const r=w*(1+erosion*cut+.063*vein-.101*max(0,vein)**6)
    const bend=.016*cos(a*3+h)*w+.031*vein*w
    return [r*sin(a)+h*drift,h+bend,r*cos(a),gain*(1+.16*cut-.07*vein),u*7,h*2.4]
  },true)
}

function stacks(g: Group, far: boolean) {
  const rng=random(36971)
  const castings: Matrix4[][]=[[],[],[]]
  function stone(x:number,y:number,z:number,w:number,h:number,d:number) {
    const which=Math.floor(rng()*3)
    castings[which].push(frame(x,y,z,6.28*rng(),.116*(rng()-.5),.198*(rng()-.5)).scale(new Vector3(w,h,d)))
  }
  // Seen beyond the stern the next morning: the same cleft ridge over a
  // low shoulder. The reef itself is well astern by then.
  for(let j=0;j<27;j++) {
    const x=-63+4.51*j
    const peak=9+7*sin(.29*j)+rng()*6
    stone(x,waterline-.16,57+8*cos(j*.38)+rng()*16,6+rng()*8,peak,8+rng()*7)
  }
  if(!far) {
    for (const k of signs) {
      for(let i=0;i<74;i++) {
        const d=2.3+rng()*10,z=-53+rng()*103
        if(k===1 && abs(z+1.65)<9) continue
        const x=bank(k,z)+k*d,size=.931+rng()*3.7
        stone(x,height(k,z,d)-.46,z,size,1.23+size*rng(),size*1.23)
      }
      for(let i=0;i<23;i++) {
        const x=k*(22+17*rng()), z=-56+23*rng()
        stone(x,waterline-.61,z,2+3*rng(),1+7*rng(),1.8+3*rng())
      }
    }
    // The navigable cleft beside the port-hand needles is a real arch.
    for (const k of signs) stone(-18+k*4.54,waterline,-43,3.338,8.633,2.885)
    stone(-18,5.086,-43.04,6.861,2.007,2.151)
  }
  for(const [i,places] of castings.entries()) {
    carve(g,'The river mouth · fretted basalt',m=>crag(m,i*33+41),places)
  }
}

/** Stilt roots and arching trunks are cast apart from their foliage. That
 * lets Growth carry the identical wind displacement into the depth shader. */
function mangrove(m: Workshop) {
  const wood=dye(bark,0xd4b887), rng=random(414)
  m.tube(wood,[[0,-.2,0],[0,.497,0],[.24,1.15,-.22],[.11,1.99,.1],
    [.25,2.72,.12],[0,3.77,0]],[.349,.342,.206,.224,.146,.077],15,15)
  for(let j=0;j<12;j++) {
    const a=j*spiral,w=sin(a),d=cos(a),r=1.102+.92*rng()
    m.tube(wood,[[.19,1.671,-.098],[.593*w,1.31,.599*d],
      [r*.738*w,.881,r*.743*d],[r*.92*w,.355,r*.94*d],[r*w,-.721,r*d]],
    [.105,.08,.063,.068,.044],9,14)
    m.tube(wood,[[r*.738*w,.881,r*.743*d],[1.318*w,.331,1.32*d],
      [r*sin(a+.22),-.521,r*cos(a+.22)]],[.057,.041,.015],7,8)
    const end=[w*1.688,3.676+.481*sin(j),d*1.688] as const
    m.tube(wood,[[.17,1.9,.076],[.25+w*.641,2.532,.084+d*.653],[...end]],[.096,.061,.016],9,8)
  }
}

function mangroveLeaves() {
  const g=new Growth(p=>.053*clamp((p.y-2.87)*.67)),rng=random(94626)
  for(let j=0;j<12;j++) {
    const a=j*spiral,p=radial(a,1.688,3.676+.481*sin(j))
    for(let i=0;i<13;i++) {
      const spur=p.clone().add(radial(i*spiral,1.363*rng(),rng()+.091))
      g.sweep([p,spur],[.029,.008],4,0x816c47)
      for(let l=0;l<7;l++){
        const d=radial(i+a+l*spiral,.267+.307*rng(),.471*rng()-.196)
        g.blade(spur,d,.108+.06*rng(),.087,rng()>.28?0x789149:0xb6bd69,3,0,.74)
      }
    }
  }
  return g.finish('Mangrove · low leathery leaf crowns')
}

function palm(m: Workshop) {
  m.patch(bark,15,72,(u,v)=>{
    const a=tau*u,r=(.239-.091*v+.043*sin(65*pi*v))*(1+.084*cos(5*a))
    return [r*sin(a)-.99*v*v+.284*sin(pi*v),v*7.48-.47,r*cos(a)+.29*sin(tau*v),.84+.157*cos(65*pi*v),u,v*7.48]
  },true)
  for(let j=0;j<19;j++){
    const a=spiral*j,h=6.657+.017*j
    m.bead(dye(bark,0xcc966e),[-.974+.172*sin(a),h,.168*cos(a)],[.148,.247,.119],8,4)
  }
}

function fan() {
  const crown=new Vector3(-.99,7,0)
  const g=new Growth(p=>.057*p.distanceTo(crown)), rng=random(1422)
  for(let j=0;j<18;++j) {
    const a=j*spiral, reach=1.543+1.781*rng(), rise=2.18-.228*j
    const at=(u:number)=>crown.clone().add(radial(a,reach*u,rise*u+1.39*sin(.91*pi*u)))
    const shaft=sequence(14,i=>at(i/13))
    g.sweep(shaft,shaft.map((_,i)=>.047-.003*i),5,0x9c9553)
    for(let i=0;i<21;i++) for(const k of signs) {
      const t=.144+.041*i,s=sin(pi*t)
      const d=radial(a+k*(.62+.917*s),.197+.661*s,-.72*s*rng())
      g.blade(at(t),d,.046+.029*s,.083,rng()>.31?0x879f49:0xb0b654,4,2,k*.72)
    }
  }
  return g.finish('River palms · split fronds')
}

function sedge() {
  const g=new Growth(p=>.137*p.y),rng=random(8018)
  for(let i=0;i<51;i++){
    const a=i*spiral
    const d=radial(a,.271+.333*rng(),.18+.64*rng())
    g.blade(radial(a,.18*rng(),-.05),d,.022+.029*rng(),.162,0xb9a347,4,2)
  }
  return g.finish('Salt grass and cane')
}

function cape(x: number, d: number) {
  const z=46+3.2*cos(x*.24)+.0021*x*x+d
  const rise=(.485+.127*cos(x*.6)+.095*sin(x*.23))*d
  const cut=clamp((d-19)/12)+clamp((abs(x)-53)/14)
  return new Vector3(x,mix(waterline+rise,waterline-3,clamp(cut)),z)
}

function forest(g: Group, far: boolean) {
  const rng=random(15864), palms:Matrix4[]=[], trees:Matrix4[]=[], reeds:Matrix4[]=[]
  for(const k of signs) {
    for(let j=0;j<(far?50:148);j++) {
      const z=-48+90*rng()
      if(k>0 && abs(z+1.65)<6) continue
      const type=j%8
      const d=type<2?4.7+5*rng():type<4?.46+3*rng():3*rng()
      const p=far ? cape(k*(9+39*rng()),d) :
        new Vector3(bank(k,z)+k*d,height(k,z,d)-.082,z)
      const size=far?.522+.58*rng():.711+.677*rng()
      if(type<2) palms.push(pose(p,tau*rng(),.13*rng(),size))
      else if(type<4) trees.push(pose(p,tau*rng(),.088*rng(),size))
      else if(!far) reeds.push(pose(p,tau*rng(),.1*rng(),size))
    }
  }
  carve(g,'Brown lozenges on the palm bark',palm,palms)
  carve(g,'A tangle of mangrove roots',mangrove,trees)
  function grove(shape: ReturnType<Growth['finish']>, frames:Matrix4[]) {
    // Share one master but cull individual stretches of shore. A glance
    // through one porthole needn't submit the canopy on both banks.
    const stretches=new Map<number, Matrix4[]>()
    for (const mat of frames) {
      const e=mat.elements
      const id=far ? Math.floor(e[12]/31) : 10*Math.sign(e[12])+Math.floor(e[14]/23)
      if (!stretches.has(id)) stretches.set(id,[])
      stretches.get(id)!.push(mat)
    }
    for (const batch of stretches.values()) {
      const patch=plant(g,shape,leaves(),batch.length)
      for(const [i,mat] of batch.entries()) patch.setMatrixAt(i,mat)
    }
  }
  grove(fan(),palms)
  grove(mangroveLeaves(),trees)
  if(reeds.length) grove(sedge(),reeds)
}

export function island(s: Stage, v: Visit) {
  const offshore=v.chapter===16
  const g=offshore?joint(s,'Neverland · falling astern',...zero):station(s,'Kidd’s Creek · two shores')
  if (offshore) {
    carve(g,'The cape · bare shelves of reef',m=>{
      m.patch(dye(reef,0xa1a38c),158,34,(u,v)=>{
        const {x,y,z}=cape(134*u-67,36*v-4)
        return [x,y,z,.84+.162*sin(x*.46),x,z]
      },false,true)
    })
  } else carve(g,'The water crossing · sand and a reef wall',shores)
  stacks(g,offshore)
  forest(g,offshore)
  if(offshore) {
    const order=at(16,2,'turned the ship round')
    // Change bearing about the anchored reader and the entire vessel.
    // An entry at the chart begins with the island already well astern.
    s.script!.details.push((_t,line)=>{
      const p=line-160000
      const turn=ease(p,order,2.99)
      g.rotation.y=(1-turn)*pi
      g.position.z=32*ease(p,2.99,4.6)
    })
  }
}
