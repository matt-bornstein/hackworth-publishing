import * as T from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, pi, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { half, mesh, random, spark } from '../../../world/workshop'
import { stock, type Stock } from '../materials'
import type { Air } from './air'
import { inverted } from './boats'
import { flightMarks } from './marks'
import { geology, rock, seaArch } from './rocks'
import { ocean } from './sea'
import { bark, canvas, dye, flint, frame, glow, hemp, make, oak, origin, station, stone } from './studio'

const { smoothstep } = T.MathUtils
const { sin,cos,abs,hypot,min,max } = Math
const {tide,brush,sand,smoke} = flightMarks

// The river cuts the terrain all the way down to navigable water. The
// camp stands on the far side of the S, not on a painted bank.
export function river(z: number) {
  return -3-3*smoothstep(-z,30,39)+7*smoothstep(-z,39,48)-12*smoothstep(-z,49,56)
    +8*smoothstep(-z,56,64)
}

function peak(x: number,z: number,a: number,b: number,w: number,d: number) {
  return Math.exp(-(((x-a)/w)**2+((z-b)/d)**2))
}

/** Breakwater to the west, an open creek for the brig, the hollow for
 * the lagoon, then a folded mountain spine beyond. Preserve the precise
 * level sand under the eggs and under the wolf and her litter. */
export function shore(x: number,z: number) {
  const ripple = .59*sin(x*.88+z*.45)+.41*cos(z*1.311-x*.43)+.16*cos(2.902*z+3*x)
  const west = min(39-abs(x+3),68+z,-34-z+1.8*sin(x*.21)+1.2*cos(x*.38))
  const spit = min(7.3-abs(x+10.67),-18.14-z,z+41)
  const head = min(8.7-abs(x+25),-23.19-z-.119*(x+20),z+43)
  const lagoon = (hypot((x+18)/6.051,(z+31)/5.681)-1)*5.36
  const cut = abs(x-river(z))-(1.235+.24*sin(z*.68))
  // The lagoon drains to sea through the western ridge. This is also
  // the downwind escape route after Long Tom's report (4:126).
  const strait = max(x+20.5,abs(z-x+9)-4.35+.53*ripple)
  const edge = min(max(west,spit,head)+ripple*.473,lagoon+.31*ripple,cut,strait)
  const coast = smoothstep(edge,-1.74,.96)
  const inland = smoothstep(edge,.46,5)
  const ridge = 10*peak(x,z,-20,-49,8,8)+16*peak(x,z,-9,-55,7,8)
    +19*peak(x,z,14,-54,11,9)+8*peak(x,z,28,-45,6,9)+2.9*peak(x,z,-25,-26,5,4)
  const fold = 1+.101*sin(.81*x+z*.55)+.142*cos(.86*z-x*.46)+.069*ripple
  const heights = ridge*fold+1+.33*sin(.66*x-z*.31)+.17*ripple
  const beach = 1-smoothstep(max(abs(x+10.65)-2.85,abs(z+21)-2.23),0,.612)
  const scrub = 1-smoothstep(max(abs(x+6)-2.168,abs(z+26)-.919),0,.613)
  const fire = 1-smoothstep(hypot(x-smoke[0],z-smoke[2]),1.43,2.8)
  const y = tide-2.92+3.69*coast+.091*ripple*coast+inland*heights
  return mix(mix(mix(y,sand[1],beach),brush[1],scrub),smoke[1],fire)
}

/** The eastern terrace and both shelters are level. Elsewhere feet,
 * the guide arrows and the observer all climb the same modest rises. */
export function bluff(x: number,z: number) {
  const roll = .052*sin(1.129*x+.38*z)+.033*cos(2.31*z-.73*x)+.009*cos(5*x+4.6*z)
  const rear = .218*sin(.54*z+.12*x)+.27*cos(.51*x+.14*z)
  const out = max(smoothstep(abs(x),5.61,8.16),smoothstep(z,5.79,9.2))
  const clearing = min(
    smoothstep(hypot(x-9.65,z-12.6),2.11,3.47),smoothstep(hypot(x-8,z-6.9),2.33,3.52),
    smoothstep(hypot(x+8.2,z-10.72),2.41,3.64),smoothstep(abs(x),1.31,2.48))
  const edge = max(abs(x)-12.628,-z-3.47,z-15.572)+roll*2.22
  const ground = .31*min(0,z)+out*clearing*(roll+rear*smoothstep(z,4.4,8.4))
  const knoll = .73*peak(x,z,-9,1.8,2.33,3.911)*smoothstep(-x,5.61,8.16)*clearing
  return ground+knoll-8.94*smoothstep(edge,0,1.78)
}

export function islandFloor(x: number,z: number) {
  return z < -12 ? shore(x,z) : bluff(x,z)
}

// Two winding paths, one entering the tunnel and one skirting it. A
// joining traverse runs past the fire and under both doorways.
export function trail(x: number,z: number) {
  const way = abs(x-.513*sin(z*.816))
  const arc = abs(hypot(x, .838*(z-7.343))-8.572+.42*cos(x*.921))
  const cut = abs(z-4.13-.832*sin(.513*x))
  const east = abs(x-8.379-.94*cos(.613*z))
  return min(way,arc,cut,east)
}

/** Split one continuous indexed height field by surface, never by shape:
 * the sand, reef and turf meet at shared edges with matching normals. */
function ground(s: Stage, near: boolean) {
  const [width,depth,nx,nz,cx,cz] = near?[30,24,240,192,0,6]:[89,55,300,194,-3.5,-42.5]
  const field = new T.PlaneGeometry(width,depth,nx,nz)
  field.rotateX(-half).translate(cx,0,cz)
  const {position,uv} = field.attributes
  const colors = new T.BufferAttribute(new Float32Array(position.count*3),3)
  const tint = new T.Color(), earth = new T.Color(0xffdfbf)
  const surface = near?bluff:shore
  for (let i=0;i<position.count;i++) {
    const x = position.getX(i), z = position.getZ(i), y = surface(x,z)
    position.setY(i,y)
    uv.setXY(i,x+.241*y,z+.711*y)
    const lichen = .88+.084*sin(4.07*x+z)+.071*cos(.59*x+z*1.28)
    tint.setHex(y<(near?-1.39:-4.71)?0xfff8e8:0xd4dfb2)
    if (near) tint.lerp(earth,1-smoothstep(trail(x,z),.52,1.68))
    colors.setXYZ(i,tint.r*lichen,tint.g*lichen,tint.b*lichen)
  }
  field.setAttribute('color',colors)
  field.computeVertexNormals()
  const trades = new Map<Stock,number[]>()
  const {normal} = field.attributes
  const idx = field.index!.array
  for (let i=0;i<idx.length;i+=3) {
    const j = idx[i], x = position.getX(j), y = position.getY(j), z = position.getZ(j)
    const finish: Stock = normal.getY(j)<.68 ? 'reef' : near
      ? trail(x,z)<1.16+.099*sin(7*x+z*3) ? 'earth' : 'moss'
      : y < -4.61 ? 'sand' : 'moss'
    if (!trades.has(finish)) trades.set(finish,[])
    trades.get(finish)!.push(j,idx[i+1],idx[i+2])
  }
  for (const [name,indices] of trades) {
    const geo = new T.BufferGeometry()
    for (const [key,a] of Object.entries(field.attributes)) geo.setAttribute(key,a)
    geo.setIndex(indices)
    const mat = stock(name,0xffffff,name==='sand'?2.68:near?1.72:3.26,name==='reef'?.86:.24).clone()
    mat.vertexColors = true
    const patch = mesh(s.fixed,geo,mat,0,0,0)
    patch.name = `${near?'The lookout':'Kidd’s Creek'} · ${name}`
  }
}

function tents(m: Workshop) {
  for (let i=0;i<12;i++) {
    const a = tau*i/12
    m.rod(bark,[1.19*sin(a),-.32,1.19*cos(a)],[-.149*sin(a),2.31,-.149*cos(a)],.032,.019)
    if (i===0 || i===11) continue
    m.patch(tone(canvas,.82+.111*cos(i)),8,6,(u,v)=>{
      const t = tau*(i+u)/12, r = 1.141-1.022*v-.106*sin(pi*u)*(1-v)
      return [r*sin(t),2.054*v+.038*sin(7*u),r*cos(t),.75+.24*v,u*.54,v*2.06]
    })
  }
  m.hoop(hemp,[0,2.021,0],.141,.027)
}

function camp(s: Stage, sky: Air) {
  const [x,y,z] = smoke
  const g = station(s.fixed,'A curl of smoke across the Mysterious River')
  const hearth = frame(x,y,z)
  make(g,'The camp on the other bank',tents,[[-1.19,-2.129],[1.052,-1.884],[2.992,.334]].map(([dx,dz])=>
    frame(x+dx,shore(x+dx,z+dz)-.061,z+dz,-.59*dx)))
  make(g,'Ash and embers',m=>{
    for (let i=0;i<8;i++) {
      const a = tau*i/8
      m.rod(oak,[.411*sin(a),.097,.411*cos(a)],[-.049*sin(a),.43,-.042*cos(a)],.063)
      m.bead(tone(dye(glow,0xff8528),3),[.154*sin(a),.331,.169*cos(a)],[.069,.22,.133])
    }
  },[hearth])
  s.lightAt(x,y+.621,z,0xff8a3b,8,5.1)
  spark(s.live,x,y+.43,z,0xff8037,1.67,.62)
  sky.smoke([x,y+.31,z],10.91)
}

function ridges(s: Stage) {
  const mass = [], reefs = [], rng = random(631)
  // Island after island slips behind the nearer ridge on the walk out
  // to the headland. Keep two true open-water channels between them.
  for (const [x,z,w,h] of [[-61,-71,21,18],[19,-97,39,32],[81,-51,29,21],[-79,-21,24,13],
    [-66,39,16,10],[50,45,22,16],[9,66,26,23],[-26,78,15,11]]) {
    for (let i=0;i<39;i++) {
      const a = i*2.4, r = Math.sqrt(i/39), dx = sin(a)*w*r, dz = cos(a)*w*.51*r
      mass.push(rock(x+dx,tide-2,z+dz,4+4.1*rng(),3+h*(1-r*.84)*(.59+rng()*.59),
        3+5*rng(),a,-.35*rng()))
    }
  }
  geology(s.fixed,'The blue fold of the distant mountains',mass,false)
  for (let i=0;i<183;i++) {
    const x = rng()*74-37, z = -18-rng()*32
    if (x>-23 && x<22 || abs(z-x+9)<6.1 || shore(x,z)<-6.84) continue
    const r = .374+1.72*rng()
    reefs.push(rock(x,shore(x,z)-.77,z,r,1.8+rng()*2.17,r*.86,rng()*tau,.23*rng()))
  }
  geology(s.fixed,'The limestone shoulders of the lagoon',reefs)
  const [x,y,z] = flightMarks.cave
  const cave = station(s.fixed,'Michael’s cave over the lagoon',x,z)
  // The rear arch drops towards the water. Keep its eastern shoulder
  // below the descending line into the strait, even at its highest tooth.
  make(cave,'A high, tide-cut opening',seaArch,[frame(0,y-1.94,0,.194).scale(new T.Vector3(.651,.617,1.28)),
    frame(-.627,y-1.92,-2.631,.19).scale(new T.Vector3(.69,.466,1.12))])
  const flanks = []
  for (const k of signs) for (let i=0;i<12;i++) {
    const w = k>0?.727:1.056, away = k>0?2.808+.284*rng()-i*.083:3.166+1.546*rng()
    flanks.push(rock(away*k,y-2.629,-i*.339,w,2.75+rng()*(k>0?.84:2.894),.998,i*.62))
  }
  geology(cave,'Folded rock at the cave mouth',flanks)
}

function cliff(s: Stage) {
  const ledges = [], scree = [], rng = random(124)
  for (let i=0;i<137;i++) {
    const a = tau*i/137, dx = cos(a), dz = sin(a)
    const t = 1/max(abs(dx/13.073),abs(dz/10.104))
    const x = t*dx, z = 6.082+t*dz, w = .347+rng()*.841
    const h = z<0 && abs(x)<5.2 ? 4.61 : 5.511
    ledges.push(rock(x,tide-.877,z,w,h-.83*rng(),w*1.31,2.4*i))
    for (let j=0;j<3;j++) {
      const q = 1.027+rng()*.19
      scree.push(rock(x*q,tide-.68,6.082+t*q*dz,.43+rng()*.811,1+rng()*2,.718,rng()*6))
    }
  }
  geology(s.fixed,'Hanging reef at the foot of the crag',ledges)
  geology(s.fixed,'Waterworn skerries',scree,false)
  const chips = sequence(1329,i=>{
    const x = rng()*23-11.5, z = 14.89*rng()-.08
    const r = .013+.059*rng()
    return rock(x,bluff(x,z)-r*.38,z,r,r*(.46+.183*rng()),r*.76,i)
  })
  geology(s.fixed,'White chert underfoot',chips,false)
}

/** Darkness under the real bridge. Inside and outside are two different
 * eroded surfaces; close both portals with a broad broken lip. */
export function passage(s: Stage) {
  const rng = random(449), g = station(s.fixed,'Passage through the living rock',0,10.241)
  const vault = (u: number,v: number,outside: number): P=>{
    const a = (u-.5)*pi, z = (v-.5)*6.402
    const fissure = .111*sin(11*a+.68*z)+.134*cos(3.91*z+3*a)+.079*sin(13.6*z-6*a)
    const w = 2.343+fissure+outside*(1.288+.24*cos(10*a+2*z))
    const h = 3.614+fissure+outside*(1.318+.728*sin(5*v))
    return [w*sin(a),h*cos(a)-.471,z+.131*sin(3*a)+.053*cos(31*a)]
  }
  make(g,'Vault, mineral lips and the damp soffit',m=>{
    for (const i of [0,1]) {
      m.patch(i?flint:stone,94,74,(u,v)=>[...vault(u,v,i),.81+.183*cos(7*u+4*v),u*9.21,v*6.43],false,!!i)
      m.patch(flint,94,12,(u,v)=>[...vault(u,i,v),.86+.14*sin(pi*v),u*9.21,v*2.21],false,!i)
    }
    for (let i=0;i<59;i++) {
      const u = .27+.47*rng(), t = rng()
      const [x,y,z] = vault(u,t,0)
      const length = Math.min(y-2.164,.137+.519*rng())
      if (length<.12) continue
      m.turn(tone(stone,.714+.28*rng()),[x,y,z],[[-length,.006],[-.57*length,.041],[-.46*length,.052],
        [-.389*length,.067],[-.089*length,.087],[.171,.139]],11)
    }
    for (let j=0;j<26;j++) {
      const t = (j+.43)/26
      m.tube(tone(stone,1.15),sequence(76,i=>{
        const [x,y,z] = vault(.12+.74*i/75,t+.008*sin(i*.417),0)
        return [x*.997,y-.008,z]
      }),.013,7)
    }
  },undefined,{prism:['reef',1.681,.77],alabaster:['limestone',1.181,.84]})
  const rockfall = []
  for (const k of signs) {
    s.block(k*3.096,10.241,3.438,6.971)
    for (let j=0;j<31;j++) {
      rockfall.push(rock((3.267+.346*rng())*k,-.735,5.38*(rng()-.5),.416+rng()*.53,2.36+1.98*rng(),.859,j))
    }
  }
  geology(g,'Weathered pillars of the cut',rockfall)
  make(g,'Amber heart of the mountain',m=>{
    for (let i=0;i<47;i++) {
      const x = -1.91+.266*rng(), z = -.373+.79*rng()
      m.at([x,-.043,z],[.2*sin(i),2.4*i,-.39*rng()],()=>{
        const r = .083*rng()+.036, h = .247+.462*rng()
        m.turn(i%7?tone(stone,1.43):tone(dye(glow,0xffb55a),2.7),origin,[[0,r],[h,r],[h+.137,0]],6)
      })
    }
  })
  s.lightAt(-1.559,.667,10.29,0xffb868,3.73,4.2)
  spark(s.live,-1.66,.531,10.26,0xffbb75,.877,.33)
  const drop = new T.Mesh(new T.SphereGeometry(.013,12,8),new T.MeshPhysicalMaterial({
    color:0x92d8ec,roughness:.079,metalness:.321,clearcoat:1,
  }))
  drop.name = 'A bead of water on the limestone'
  const [x,y,z] = vault(.66,.33,0)
  drop.scale.y = 1.76
  s.live.add(drop)
  s.script!.details.push(t=>{
    const u = Math.max(0,(t%3.49)-2.56)
    drop.position.set(x,y-.026-4.9*u*u,z+10.241)
    drop.visible = drop.position.y>0
  })
}

export function shores(s: Stage, sky: Air) {
  ocean(s,sky,tide,islandFloor)
  ground(s,true)
  ground(s,false)
  cliff(s)
  ridges(s)
  inverted(s)
  camp(s,sky)
  passage(s)
}
