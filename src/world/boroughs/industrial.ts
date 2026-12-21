import * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { box, contact, group, half, mesh, PI, plane, random, surface, texture } from '../workshop'
import { black, Detail, ink, iron, lamp, matte, nickel, stain } from './detail'
import { banks, creek } from './rail'
import { railYard } from './railYard'
import { board, bolt, rivet } from './relief'
import { cistern } from './skyline'

const { cos, sin, max, abs } = Math
const rust = iron(0x76432c), steel = iron(0x4d504a)
const timber = paint('veneer',0x69503b)

// A single streaming mesh, including the low wisps of blowing fly ash.
// The cloudy alpha tile has irregular edges; rotate them independently as
// each successive eddy rolls off its stack, drifts, expands and dissipates.
export function smoke(s: Stage, stacks: P[], dust = false, parent: T.Object3D = s.live) {
  const n = stacks.length*14
  const geo = new T.BufferGeometry()
  const pos = new T.BufferAttribute(new Float32Array(n*4*3),3).setUsage(T.DynamicDrawUsage)
  const col = new T.BufferAttribute(new Float32Array(n*4*4),4).setUsage(T.DynamicDrawUsage)
  const indices: number[] = [], uv: number[] = []
  for (let i=0;i<n;i++) {
    const j=i*4
    indices.push(j,j+1,j+2,j+2,j+3,j)
    uv.push(.002,.502, .498,.502, .498,.998, .002,.998)
  }
  geo.setIndex(indices)
  geo.setAttribute('position',pos)
  geo.setAttribute('color',col)
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const haze = mesh(parent,geo,new T.MeshBasicMaterial({
    color: dust ? 0xbdb09e : 0x292423, alphaMap: texture('city-grime',true),
    vertexColors:true, transparent:true, depthWrite:false, side:T.DoubleSide, forceSinglePass:true,
  }),0,0,0)
  haze.frustumCulled = false
  s.ticks.push(t=>{
    for (let i=0;i<n;i++) {
      const [x,y,z] = stacks[Math.floor(i/14)]
      const a = (i/14+t*(dust ? .064 : .107)+x*.227+30)%1
      const r = dust ? 1.4+a*3.2 : .89+5.7*a
      const u = x + (dust ? 24*a : 13*a**1.7) + a*sin(8*i+t)
      const v = y + (dust ? a*.89 : 8*(1-(1-a)**2)) + a*sin(2*t+i)*.7
      const q = i*.7+t*.16, c = cos(q), b = sin(q)
      const alpha = (dust ? .26 : .57)*Math.min(1,a*18)*(1-a)**1.2
      for (let j=0;j<4;j++) {
        const dx=j===0||j===3 ? -r : r, dy=j<2 ? -r : r
        pos.setXYZ(i*4+j, u+c*dx+b*dy, v+(c*dy-b*dx)*(dust ? .36 : 1), z+sin(i)*.37)
        col.setXYZW(i*4+j,1,1,1,alpha)
      }
    }
    pos.needsUpdate=col.needsUpdate=true
  })
}

function slag(s: Stage) {
  const g=s.fixed, m=new Detail(), rand=random(713)
  // Break the ground at the two bulkheads. The road and the railroad
  // continue on independent spans over the creek.
  const ash=surface('ashes',0xbfbab7)
  plane(g,ash,154,178,-31,-.023,0,true)
  plane(g,ash,47,178,84.5,-.023,0,true)
  const road=surface('drive',0x9b9695)
  if(s.id==='ashes') {
    for(const [a,b] of banks(96))plane(g,road,b-a,8.63,(a+b)/2,0,0,true)
  } else plane(g,road,192,8.63,0,0,0,true)
  // Warped scree fans with off-centre summits, runoff grooves and a ragged
  // toe. World-space texture projection keeps rock grain aligned at overlaps.
  function heap(cx: number, cz: number, width: number, depth: number, height: number) {
    const phase=rand()*tau
    const tint=matte([0xe1dbd8,0xb0aba9,0xa39f9f,0xc5c2be][Math.floor(rand()*4)])
    const detail = width>4 ? 40 : 21
    let l=Infinity,r=-Infinity,b=Infinity,front=-Infinity
    m.patch(tint,detail,width>4 ? 14 : 7,(u,v,i,j)=>{
      const a=u*tau, f=1-v
      const flank=.85+.094*sin(a*3+phase+v)+.054*sin(a*9+v*3)+.072*sin(a*5-phase)
      const radial=f**.74*flank
      const x=cx+width*(radial*sin(a)+v*.25*cos(phase))
      const z=cz+depth*(radial*cos(a)+v*.19*sin(phase))
      const rough=(j && i%detail ? rand()-.5 : 0)*radial
      const y=height*(v**1.47+.042*sin(a*5+phase)*f*v)+rough*max(.09,height*.135)-.15
      if (y>.084) {
        l=Math.min(l,x)
        r=max(r,x)
        b=Math.min(b,z)
        front=max(front,z)
      }
      const shade=.48+v*.62+(flank-.85)*1.28+.33*rough
      return [x,y,z,shade,(x+.28*y)/3.1,(z+.6*y)/3.1]
    },true)
    if (b<s.bounds[3] && front>s.bounds[2]) s.block((l+r)/2,(b+front)/2,r-l+.171,front-b+.171)
    contact(g,cx,-.022,cz,width*2.4,depth*2.43)
  }
  for (let i=-7;i<=7;i++) {
    heap(5*i,-21-rand()*4,4+rand()*5,4.2,2+rand()*4.9)
    heap(5*i,(abs(i)>3 ? 20 : 14)+rand()*4,4+rand()*5,5.2,2+rand()*6.3)
  }
  for (let i=0;i<25;i++) heap(rand()*34-17,9.34+rand()*2,2.63+rand(),1.27,.6+rand()*1.32)
  for (const [x,z,r,h] of [[-7.4,-11.69,4.4,1.35],[-14,-9.1,3,2.4],[-2.5,-11,2.2,1.26],[-10.21,-9.3,2,.78],[-18.98,-6.79,3.65,2.7],[11,9.65,2.5,1.3]]) {
    heap(x,z,r,r*.47,h)
  }
  for (const k of signs) {
    for (let i=-12;i<=14;i++) {
      const x=i*4.8
      if(s.id==='ashes'&&abs(x-creek.center)<creek.half+2.82)continue
      stain(g,[x,.005,k*(2.13+.06*sin(i*.83))],4.81,2.54,'ruts',.37)
      stain(g,[x,.004,k*3.89],5.62,1.05,'dust',.61)
    }
    for (let i=0;i<531;i++) {
      const x=rand()*42-21, z=k*(3.82+rand()**1.95*4.22)
      if (x>-.99 && z< -5.39) continue
      const r=.012+rand()**3*(abs(z)>4.41 ? .142 : .041)
      const color=matte([0x59544f,0x9c9790,0xd7d0c0,0x77716e][i%4])
      m.patch(color,5,1,(u,v)=>[x+r*sin(tau*u)*(1-v),-.024+r*v,z+r*cos(tau*u)*(1-v)*.84,.58+v*.49],true)
    }
  }
  m.mount(g,'cinders and clinker',{satin:new T.MeshStandardMaterial({
    map:texture('ashes'), normalMap:texture('ashes-n',true), color:0xfff9f2,
    vertexColors:true, normalScale:new T.Vector2(1.5,1.5), roughness:.94,
  })})
  smoke(s,[[-24,.52,-11],[-15,.38,7.66],[-9,1.37,-17.7]],true)
}

function works(s: Stage) {
  const g=s.fixed, rand=random(1931), m=new Detail()
  const stacks: P[] = []
  const brick = paint('bindings',0xf0d9c1)
  for (const [x,z,h,r] of [[-23,-25,16,.91],[-17.7,-28,13,.86],[-3.81,-24,16.81,1.17],[.52,-28,21.3,1.05],[17,-28,14,.97],[6,20,17,1.14]]) {
    stacks.push([x,h,z])
    m.patch(brick,28,5,(u,v)=>{
      const a=u*tau, d=r*(1.34-.64*v)
      return [x+d*sin(a),v*h,z+d*cos(a),.94-.54*v**5,u*4,v*h/2.1]
    },true)
    for (const t of [.36,.47,.58,.69,.8,.89,.96,.98,1]) {
      m.disc(t>.8 ? steel : rust,[x,t*h,z],r*(1.41-.64*t),t===1 ? .39 : .108,24)
    }
    for (const d of signs) m.beam(steel,[x+.19*d,4,z+1.2*r],[x+.19*d,h,z+.73*r],.048)
    for (let y=5;y<h;y+=.53) m.block(steel,[x,y,z+r*(1.39-.67*y/h)],[.4,.036,.06])
  }
  smoke(s,stacks)
  const gray=surface('gray',0xa29c95)
  for (const [x,z,h] of [[-19,-28,6.43],[-7,-32,8.83],[5,-31,7.12],[16,-29,8.1],[-13,22,7.95],[3,23,7.46]]) {
    box(g,gray,12.1,h,6.36,x,h/2,z)
    m.block(steel,[x,h,z],[12.54,.31,6.91])
    m.at([x,h,z],[0,z<0 ? 0 : PI,0],()=>{
      for (let j=-1;j<=1;j++) {
        const a=3.99*j
        m.block(steel,[a,.47,0],[3.76,.94,6])
        m.beam(steel,[a-1.94,.84,0],[a+1.94,2.34,0],.21,6.06)
        m.block(black,[a+1.77,1.48,0],[.083,1.58,6])
        m.panel(black,[a,-1.58,3.19],3.45,2.34)
        for (let i=-3;i<=3;i++) for (let r=0;r<3;r++) {
          const lit=s.late && rand()<.29
          m.panel(lit ? lamp : matte(rand()<.8 ? 0x526061 : 0x202d2d),[a+i*.479,-2.33+r*.73,3.21],.421,.658)
        }
      }
      if (rand()<.61) cistern(m,[1.7,2.13,0],1.08)
    })
  }
  // Corrugated hoppers on a steel gantry feeding a long inclining conveyor.
  for (const x of [-16.4,-13.6,-10.8]) {
    for (const k of signs) {
      m.block(steel,[x+k*1.15,4.11,-20.27],[.18,8.22,.18])
      m.beam(steel,[x+k*1.15,2.1,-20.27],[x-k*1.15,6.8,-20.27],.08)
    }
    m.turn(rust,[x,0,-21.6],[[4.84,.29],[6.79,1.31],[10.45,1.31],[10.69,1.4],[11.35,.14]],14)
    for (const y of [6.83,8,9.2,10.42]) m.disc(steel,[x,y,-21.6],1.36,.1,14)
  }
  const point=(i:number,y:number): P=>[-12+i*1.39,10.65+y-i*.52,-19.87]
  for (const y of [0,.71]) m.beam(rust,point(0,y),point(16,y),.14,.44)
  for (let i=0;i<16;i++) m.beam(steel,point(i,i%2*.71),point(i+1,(i+1)%2*.71),.082)
  const map=texture('brick')
  m.mount(g,'smelting works',{bindings:new T.MeshStandardMaterial({
    map, normalMap:texture('brick-n',true), vertexColors:true, roughness:.9,
  })})
}

function billboard(s: Stage) {
  const g=group(s.fixed,-8.684,0,-9.77,.41), m=new Detail(), rand=random(583)
  const wood=surface('weathered')
  for (const x of [-4.14,-1.42,1.49,4.14]) {
    const h=7.99-rand()*.21
    m.at([x,h/2,-.27],[0,0,half],()=>board(m,timber,h,.225,.22,x*197,35))
    m.beam(timber,[x,4.6,-.41],[x,0,-1.92],.16,.14,.014)
    m.beam(steel,[x,2.4,-.19],[x,3.34,.71],.093,.093,.011)
    m.block(steel,[x,3.36,.24],[.14,.12,1.19],.012)
    m.block(rust,[x,.14,-.28],[.36,.31,.33],.015)
    for (const y of [.309,2.393,3.287]) {
      m.block(steel,[x,y,-.27],[.271,.119,.247],.011)
      for(const k of signs) bolt(m,rust,[x+k*.067,y,-.143],.026)
    }
    for (const d of signs) {
      m.block(steel,[x+d*.137,.201,-.254],[.044,.424,.26],.005)
      m.at([x+d*.161,.298,-.259],[0,d*half,0],()=>bolt(m,rust,[0,0,0],.033))
    }
    const u=-8.684+x*cos(.41)-.27*sin(.41), v=-9.77-x*sin(.41)-.27*cos(.41)
    s.block(u,v,.36,.36)
    s.block(u-.471,v-1.083,.716,1.129)
  }
  for (const y of [3.65,5.87,8.06]) m.block(timber,[0,y,-.144],[9.7,.24,.17])
  m.beam(timber,[-4,3.58,-.43],[1.26,7.89,-.43],.16,.087)
  m.beam(timber,[1.6,7.89,-.43],[4,3.58,-.43],.16,.087)
  const eyes=surface('eyes').clone(), lettering=new Detail()
  eyes.vertexColors=true
  for (let i=0;i<8;i++) {
    const y=7.888-i*.589, z=rand()*.039
    const u=rand()*.038-.018, roll=(rand()-.5)*.004
    // The poster conforms to each cupped slat; the painted ends pull
    // in where the paper has broken away along the horizontal joints.
    m.at([u,y,z],[0,0,roll],()=>board(m,timber,9.44,.579,.109,i,33))
    lettering.at([u,y,z],[0,0,roll],()=>{
      lettering.patch(ink,55,7,(a,b)=>{
        const wear=.014*(1-sin(b*PI))*(.5+.5*cos(i*43+a*128))
        return [(a-.5)*9.419,(b-.5)*(.576-wear),.061+.011*sin(b*PI)+.003*cos(i+a*46),
          1-.1*(1-sin(b*PI)),a*.998+.001,1-(i+1-b)/8]
      })
    })
    for (const x of [-4.56,-1.38,1.3,4.48]) {
      bolt(m,rust,[x,y+.188,z+.069],.024)
      stain(g,[x,y+.017,z+.078],.13,.35,'drip',.52)
    }
  }
  lettering.mount(g,'Eckleburg’s painted planks',{bindings:eyes})
  for (const k of signs) {
    m.block(rust,[4.78*k,5.827,0],[.116,4.9,.25],.012)
    m.block(rust,[0,5.827+2.412*k,0],[9.66,.108,.25],.011)
    for(let j=-7;j<=7;j++) rivet(m,steel,[j*.657,5.827+2.412*k,.126],.024)
  }
  for (let i=0;i<3;i++) box(g,wood,9.61,.079,.205,0,3.45,.21+i*.217)
  for (const x of [-3.15,0,3.15]) {
    m.tube(steel,[[x,7.9,-.27],[x,8.48,-.2],[x,8.51,.64],[x,8.23,.84]],.037,7,10)
    m.turn(steel,[x,8.05,.84],[[0,.265],[.031,.269],[.159,.08],[.237,.079]],16)
    m.bead(s.late && x!==0 ? lamp : matte(0xaf9d79),[x,8.048,.84],[.126,.089,.126])
  }
  for (const x of [-4.13,-3.72]) m.beam(rust,[x,0,1.31],[x,3.59,.78],.063,.063,.009)
  s.block(-11.779,-7.12,.613,.591)
  for (let i=1;i<=9;i++) {
    m.block(timber,[-3.925,.36*i,1.31-i*.053],[.462,.058,.093],.008)
    for(const x of [-4.13,-3.72]) bolt(m,rust,[x,.36*i,1.357-i*.053],.013)
  }
  m.mount(g,'Eckleburg')
}

function wires(s: Stage) {
  for (const k of signs) {
    const m=new Detail()
    const z=k*5.46
    const x0=k<0 ? -2.46 : 6.87
    const span=14.64
    const last=k>0 ? 2 : 3
    for (let n=-3;n<=last;n++) {
      const x=x0+n*span
      const h=7.61
      m.turn(timber,[x,0,z],[[-.09,.147],[.72,.134],[h,.083]],abs(n)<2 ? 32 : 11)
      m.block(timber,[x,h-.38,z],[.14,.136,1.99])
      for (const d of signs) m.beam(steel,[x,h-1.01,z],[x,h-.38,z+.71*d],.047)
      for (const u of [-.87,-.48,.47,.89]) {
        m.turn(matte(0x567771),[x,h-.33,z+u],[[0,.042],[.1,.071],[.123,.051],[.18,.052]],7)
        if (n<last) m.tube(black,sequence(7,i=>[x+i*span/6,h-.16-.74*sin(PI*i/6),z+u]),.014,4)
      }
      s.block(x,z,.308,.308)
      if (abs(n)<2) {
        for (const y of [.26,1.42,5.79]) {
          const r=.149-.0067*y
          m.turn(steel,[x,y,z],[[-.049,r-.006],[-.041,r],[.041,r],[.048,r-.006]],28)
          for(const d of signs) m.at([x,y,z],[0,d*1.082,0],()=>bolt(m,rust,[0,0,r],.021))
        }
        for(let j=0;j<9;j++) {
          const d=j%2 ? 1 : -1
          m.rod(steel,[x+d*.093,2.059+j*.356,z],[x+d*.249,2.114+j*.356,z],.016)
          m.rod(rust,[x+d*.249,2.095+j*.356,z],[x+d*.249,2.148+j*.356,z],.019)
        }
        contact(s.fixed,x,-.023,z,.74,.71)
      }
    }
    m.mount(s.fixed,'telegraph wires')
  }
}

function salvage(s: Stage) {
  const m=new Detail(), rand=random(52)
  const ashWood=paint('veneer',0xc4bbae)
  for (let i=-17;i<19;i++) {
    const x=i*1.63, lean=rand()*.2-.1
    const h=.74+.21*rand()
    if (abs(x)<16) {
      m.at([x+lean*.5,h*.5,-13],[0,0,Math.atan2(h,lean)],()=>{
        board(m,ashWood,Math.hypot(h,lean),.106,.103,111*i)
      })
    } else m.beam(ashWood,[x,0,-13],[x+lean,h,-13],.094,.094)
    if (i!==-3 && i!==-4) {
      for (const y of [.32,.68]) {
        const rise=i===-7 ? -.41 : rand()*.067
        if (abs(x)>16) m.beam(ashWood,[x,y,-12.92],[x+1.64,y+rise,-12.92],.146,.036)
        else m.at([x+.82,y+.5*rise,-12.928],[0,0,Math.atan2(rise,1.64)],()=>{
          board(m,ashWood,Math.hypot(1.625,rise),.147,.046,i*133+y,12)
          for(const k of signs) for(const d of signs) rivet(m,rust,[k*.773,d*.039,.023],.009)
        })
      }
    }
  }
  for (const [x,z] of [[-12.2,-6.49],[-4.51,-7.91],[11.44,6.93],[-8.92,7.91],[-1.58,8.04]]) {
    for (let i=0;i<9;i++) {
      const y=rand()*.25
      m.at([x+rand()*1.8-.9,y,z+rand()*1.14-.57],[rand()*.53,rand()*2,rand()*.34],()=>{
        if (i<2) {
          m.block(rust,[0,0,0],[1.64,.21,.056])
          for (const k of signs) m.block(rust,[0,.106*k,0],[1.66,.04,.21])
        } else m.block(tone(timber,.46+rand()),[0,0,0],[.66+rand(),.11,.146])
      })
    }
    // Offcuts of corroded drainage pipe, open at both ends.
    m.at([x,.33,z],[1.24,0,.24],()=>{
      m.turn(rust,[0,0,0],[[-.61,.236],[-.59,.232],[.45,.232],[.46,.27],[.55,.27],[.55,.198],[.36,.198],[-.61,.198]],19,1,false)
    })
    contact(s.fixed,x,-.022,z,3.24,2.94)
    s.block(x,z,2.921,2.419)
  }
  // A forgotten ash skip, perched on flanged wheels beside the low fence.
  m.at([-6.34,0,-8.53],[0,-.27,0],()=>{
    m.block(steel,[0,.36,0],[1.72,.18,.89])
    for (const k of signs) {
      m.beam(steel,[.56*k,.202,-.51],[.56*k,.202,.51],.092)
      for (const d of signs) m.at([.56*k,.203,.438*d],[half,0,0],()=>{
        m.turn(rust,[0,0,0],[[-.048,.201],[.048,.201],[.063,.242],[.089,.242]],13)
        m.disc(nickel,[0,.096,.01],.063,.064,8)
      })
    }
    m.mould(rust,[0,.44,0],[[0,[[.58,.29],[.58,-.29],[-.58,-.29],[-.58,.29]]],
      [.78,[[.91,.53],[.91,-.53],[-.91,-.53],[-.91,.53]]]])
    m.block(steel,[0,1.21,0],[1.89,.082,1.099],.014)
    for(const k of signs) m.at([0,0,0],[0,k<0 ? PI : 0,0],()=>{
      m.block(steel,[0,.487,.307],[1.319,.092,.077],.011)
      for(let i=-6;i<=6;i++) rivet(m,nickel,[i*.135,1.213,.553],.016)
      for(const d of signs) m.beam(steel,[.599*d,.473,.325],[.918*d,1.184,.524],.056,.042,.008)
    })
    for (let i=0;i<24;i++) m.bead(matte(0x625f55),[rand()*1.46-.73,1.19+rand()*.12,rand()*.65-.32],[.188,.14,.127],6,3)
    m.beam(timber,[.35,1.16,.07],[.86,2.28,.06],.052)
    m.rod(timber,[.72,2.336,.06],[.98,2.232,.06],.039)
    for (const x of [-.54,0,.54]) m.beam(steel,[x,.46,.31],[x*1.41,1.2,.56],.055)
  })
  s.block(-6.34,-8.53,2.199,1.582)
  for (let i=0;i<160;i++) {
    const x=rand()*36-18, z=rand()<.5 ? 6+rand()*3 : -11+rand()*6
    if (z<0 && x> -1.66) continue
    for (let j=0;j<7;j++) {
      const h=.06+rand()*.31, dx=(rand()-.5)*.21
      m.patch(matte(j%2 ? 0x7a633c : 0x585239),1,2,(u,v)=>[
        x+v*dx+u*(1-v)*.018,-.04+v*h,z+sin(j)*v*.112,.49+v*.51,
      ])
    }
  }
  m.mount(s.fixed,'railway scrap and skip')
}

export function wasteland(s: Stage) {
  s.bounds=[-52.1,63.9,-12.3,13.73]
  slag(s)
  works(s)
  billboard(s)
  wires(s)
  salvage(s)
  railYard(s)
}
