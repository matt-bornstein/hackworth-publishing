import { AdditiveBlending, DoubleSide, MeshBasicMaterial, PlaneGeometry, type Object3D } from 'three'
import { ivory, paint, tone, type Paint } from '../../furniture/finishes'
import { pi, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { canvasMap, group, material, mesh, plane, random, surface, texture } from '../../world/workshop'
import { form, Impressions, zero } from './yard'

const { sin, cos, max, min, abs, pow } = Math
export type Stone = 'basalt'|'limestone'|'ice'|'granite'
const minerals: Record<Stone,number> = {basalt:0x474550,limestone:0x988870,ice:0xc4e6ff,granite:0x766c6b}
export const rock = (kind: Stone) => paint('alabaster',minerals[kind])

/** Wind-cut facets, ledges and faults; the irregular elliptical foot is
 * deliberately below the origin so the same drawing beds into a slope. */
export function outcrop(kind: Stone, n=0) {
  return form(`${kind} outcrop ${n}`,m=>{
    const p=rock(kind), rng=random(210+n*19)
    for(let j=0;j<5;j++){
      const dir=1.19*j+.16*n, f=j?.39:.65, h=j?.34+.53*rng():1
      const cx=j?.51*sin(dir):0, cz=j?.51*cos(dir):0
      const scale=(t:number)=>.86+.11*sin(t*5+dir)+.061*cos(t*9+dir)+.047*sin(t*17-3*dir)
      const fan = kind==='basalt'?9:kind==='ice'?11:29
      const radii=[1,1,.95,.96,.82,.86,.59,.44,0], heights=[-.29,0,.34,.39,.48,.52,.9,1,1.03]
      m.patch(tone(p,.74+.42*rng()),fan,8,(u,v,_i,k)=>{
        const a=tau*u, r=f*radii[k], wave=scale(a)
        const rise=h*heights[k]+r*(.112*sin(a*3+dir)+.08*cos(a*5-dir))
        return [cx+r*wave*sin(a)+.124*heights[k],rise,cz+r*wave*cos(a),
          (.68+v*.32)*(k===4?.59:.98)*wave,a*f,rise]
      },true)
      for(const k of [2,3,6]) m.tube(tone(p,k===3?.44:1.12),sequence(fan,i=>{
        const a=tau*i/fan,r=f*radii[k],t=r*scale(a)
        return [cx+t*sin(a)+.124*heights[k],h*heights[k]+r*(.112*sin(a*3+dir)+.08*cos(a*5-dir)),cz+t*cos(a)]
      }),.009,5,0,true)
    }
  })
}

type Surface = 'sand'|'sea'|'volcanic'|'turf'|'snow'|'pack'|'shore'
const mosaic = {
  sand:['beach',0xe4bc77], sea:['beach',0x7bb9ac], volcanic:['ashes',0x686273],
  turf:['turf',0x8eae61], snow:['snow',0xdeefff], pack:['snow',0xa2d5e9], shore:['beach',0xc7b78a],
} as const

// The observer and the tessellated ground use the same smooth profile. A
// level terrace keeps the miniature and its walk-up position on dry ground.
export function terrain(s: Stage, finish: Surface, beach=false) {
  const [tile,tint]=mosaic[finish]
  const secret = finish==='turf'||finish==='snow'?-16:16
  s.bounds=[-20.4,20.4,beach?-4.8:-17.7,beach?23.5:17.7]
  const flat=finish==='pack'
  s.heightAt=(x,z)=>{
    const rise = min(1,max(0,(Math.hypot(x,z)-4.45)/5))
    const t = flat?.03:finish==='volcanic'?1.2:beach?.54:.66
    const shelf = min(1,max(0,(Math.hypot(x-secret,z-13.78)-3)*.43))
    const hill = t*(.44+.36*sin(.49*x+.32*z)+.24*cos(.62*z)+.07*cos(1.6*x)+.052*sin(2*z+1.1*x))
    if (beach) return rise*shelf*max(0,min(1,(z+4.26)*.136))*hill - max(0,(-4.42-z)*.23)
    return rise*shelf*hill
  }
  const geo=new PlaneGeometry(119,119,294,294)
  geo.rotateX(-pi/2)
  const {position:p,uv}=geo.attributes
  for(let i=0;i<p.count;i++) {
    const contract=(u:number)=>u*(.56+.44*(u/59.5)**2)
    const x=contract(p.getX(i)), z=contract(p.getZ(i))
    p.setXYZ(i,x,s.heightAt(x,z),z)
    uv.setXY(i,x/3.75,z/3.75)
  }
  geo.computeVertexNormals()
  const substrate=surface(tile,tint,flat?.31:.78)
  const base=mesh(s.fixed,geo,substrate,0,0,0)
  base.name='Terrace · '+finish
  s.hideaway(secret,14.3,pi)
  if(!beach) refract(s,substrate)
}

// A moving network of refracted light, in world metres, superimposed on
// the actual textured receiver. Existing pigment and patina hooks remain.
function refract(s: Stage, base: ReturnType<typeof surface>) {
  const before = base.onBeforeCompile.bind(base), time = {value:0}
  const water = texture('water',true)
  base.onBeforeCompile = (shader,renderer)=>{
    before(shader,renderer)
    shader.uniforms.glitter = {value:water}
    shader.uniforms.seaTime = time
    shader.vertexShader = 'varying vec2 reefUV;\n'+shader.vertexShader.replace('#include <project_vertex>',
      '#include <project_vertex>\nreefUV = position.xz;')
    shader.fragmentShader = `varying vec2 reefUV;
      uniform sampler2D glitter;
      uniform float seaTime;
    `+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec2 fine = texture2D(glitter, reefUV * .029 + vec2(seaTime*.0086,0.)).rg;
      vec2 roll = texture2D(glitter, reefUV.yx * .075 - vec2(0.,seaTime*.012)).rg;
      float line = pow(max(0., 1. - abs(fine.x+roll.y-1.)), 26.);
      diffuseColor.rgb *= .88 + vec3(.31,.55,.66)*line;
    `)
  }
  base.customProgramCacheKey=()=>`reef-floor-${base.name}`
  s.ticks.push(t=>time.value=t)
  s.cleanup.push(()=>water.dispose())
}

export function rays(s: Stage, x: number, z: number, tint: number) {
  const light=material(`leagues rays ${tint}`,()=>{
    const map=canvasMap(256,512,ctx=>{
      const g=ctx.createLinearGradient(0,0,256,0)
      for(const t of [0,.14,.19,.23,.35,.52,.79,.83,1]) {
        g.addColorStop(t,`rgba(255,255,255,${sin(t*pi)**2*(.62+.34*sin(43*t))})`)
      }
      ctx.fillStyle=g
      ctx.fillRect(0,0,256,512)
    })
    return new MeshBasicMaterial({map,color:tint,transparent:true,side:DoubleSide,opacity:.08,
      blending:AdditiveBlending,depthWrite:false})
  })
  const veil=group(s.live,x,7,z)
  for(let i=0;i<9;i++){
    const p=plane(veil,light,1.67+.95*sin(5*i),23,(i-4)*4,0,2.19*cos(i))
    p.rotation.z=.29+.058*sin(i)
  }
  s.ticks.push(t=>{veil.position.x=x+.28*sin(t*.42)})
}

const ocean = [0xc7543f,0xfe8464,0xffbb51,0x694883,0x16847b,0xb39c4e]
const leaf = (color: number)=>paint('satin',color)

export function antler(m: Workshop, p: Paint, height: number, fingers=5, seed=1) {
  const rng=random(seed)
  function fork(x:number,y:number,z:number,h:number,r:number,theta:number,depth:number) {
    const dx=x+h*sin(theta), dy=y+h*cos(theta), dz=z+h*(rng()-.5)*.49
    const next=r*(depth?.62:.37)
    m.tube(p,[[x,y,z],[x*.48+dx*.52,y*.44+dy*.56,z-.3*r],[dx,dy,dz]],[r,r*.91,next],8,4)
    m.bead(depth?p:tone(p,1.48),[dx,dy,dz],next*1.12,8,4)
    if(!depth) return
    for(const k of signs) fork(dx,dy,dz,h*(.64+.18*rng()),next,theta*.55+k*(.29+.58*rng()),depth-1)
  }
  fork(0,0,0,height*.331,height*.052,0,fingers)
}

function blade(m: Workshop, p: Paint, height: number, width: number, curve: number, kelp: boolean) {
  const point=(u:number,v:number,back=false):P=>{
    const t=u*2-1, spread=width*pow(max(0,sin(v*pi)),.61)*(.9+.094*cos(28*v))
    const ripple=kelp?.89*sin(v*5+.22):.44
    const y=height*(kelp?v:sin(pi*v*.89)*.71)
    return [spread*t+curve*v,y,height*(kelp?.061*sin(pi*2*v):v*.94)+
      spread*(.29*abs(t)+ripple*t+(back?.001:.058))]
  }
  for(const side of [true,false]) m.patch(p,6,13,(u,v)=>
    [...point(u,v,side),.61+.46*v+.133*sin(42*v),u,v],false,side)
  m.tube(tone(p,1.18),sequence(16,j=>point(.5,j/15)),[width*.067,width*.026,.001],6)
}

type Growth = 'kelp'|'fan'|'brush'|'sponge'|'star'|'table'|'tuft'
export function bloom(kind: Growth, n=0) {
  return form(`Reef · ${kind} ${n}`,m=>{
    const p=leaf(ocean[n%ocean.length]), rng=random(n*206+31)
    switch(kind) {
      case 'kelp': case 'tuft':
        radial(kind==='tuft'?9:13,(a,i)=>m.at([.143*sin(a),0,.143*cos(a)],[0,a,.1*cos(4*i)],()=>{
          blade(m,tone(p,.63+.37*rng()),.73+rng()*.58,.086+.042*rng(),.12*sin(i),kind==='kelp')
        }))
        return
      case 'fan':
        antler(m,p,1,6,19+n)
        for(const k of signs) m.at([0,.086,0],[0,k*.47,k*.64],()=>antler(m,p,.72,4,n*29))
        return
      case 'sponge':
        radial(7,(a,i)=>m.at([.205*cos(a),0,.205*sin(a)],[.19*sin(a),0,-.24*cos(a)],()=>{
          const h=.39+rng()*.51
          m.turn(tone(p,.74+i*.042),zero,[[0,.093],[h*.41,.101],[h*.85,.138],[h,.152],[h+.014,.145],
            [h+.005,.127],[h*.86,.091,.44],[h*.22,0,.1]],18,1,false)
          for(let j=0;j<14;j++) m.bead(tone(p,.51),[.126*sin(j),h-.081+(j%4)*.017,.126*cos(j)],.018,7,4)
        }))
        return
      case 'table':
        for(let j=0;j<5;j++){
          const r=.61-j*.076
          m.at([.11*sin(j*3),.13+j*.15,.076*cos(3*j)],[.12*sin(j*7),0,.13*cos(5*j)],()=>{
            m.turn(p,zero,[[-.18,.082],[-.059,r*.62],[0,r],[.012,r*.94],[.029,.098]],39)
            m.hoop(ivory,zero,r,.007,42,6)
            radial(26,a=>m.rod(tone(p,1.31),[0,.043,0],[r*sin(a),.007,r*cos(a)],.008,.002))
          })
        }
        return
      case 'star':
        radial(5,a=>m.at(zero,[0,a,0],()=>{
          m.tube(p,[[0,.054,0],[.012,.052,.096],[0,.016,.284]],[.081,.057,.008],11,11)
          for(let j=0;j<8;j++) m.bead(inkSpot,[.006,.132-j*.014,j*.032],.007)
        }))
        return
      case 'brush':
        m.bead(p,[0,.1,0],[.33,.183,.33],29,12)
        for(let i=0;i<97;i++) {
          const a=i*2.39996,r=.27*sqrtRatio(i,97),h=.38+.14*rng()-.12*r
          const top:P=[(r+.088)*sin(a),h,(r+.099)*cos(a)]
          m.tube(p,[[r*sin(a),.102,r*cos(a)],[r*sin(a+.19),.36,r*cos(a+.19)],top],[.019,.013,.006],7,7)
          m.bead(i%3===1?ivory:tone(p,1.46),top,.014)
        }
    }
  })
}
const inkSpot=leaf(0x663449)
const sqrtRatio=(i:number,n:number)=>Math.sqrt(i/n)

export function coralGarden(parent: Object3D, at: P, width: number, variation: number, count=22) {
  const nursery=new Impressions(), rng=random(variation*349)
  const forms=[bloom('fan',0),bloom('sponge',2),bloom('kelp',4),bloom('tuft',5),bloom('brush',3),bloom('table',1)]
  for(let i=0;i<count;i++) {
    const x=width*(rng()-.5),z=(rng()-.5)*2
    nursery.add(forms[i%forms.length],x,0,z,rng()*tau,.35+.87*rng())
  }
  nursery.mount(group(parent,...at))
}

export function kelpTree(fossil=false) {
  return form(fossil?'Mineral tree':'Giant laminaria',m=>{
    const p=fossil?rock('granite'):leaf(0x497451), rng=random(366)
    const curve=(t:number):P=>[.074*sin(5*t),4.63*t,.134*sin(7*t)]
    m.tube(p,sequence(26,i=>curve(i/25)),[.179,.12,.071,.057,.031,.015],20)
    radial(11,a=>m.at(zero,[0,a,0],()=>{
      m.tube(tone(p,.7),[[0,.41,0],[.018,.14,.181],[0,-.02,.563]],[.043,.038,.016],9,9)
    }))
    for(let i=0;i<23;i++) {
      const a=i*2.4,h=.131+i*.035
      m.at(curve(h),[0,a,0],()=>{
        const t=.48+.56*rng()
        m.tube(tone(p,.8),[[0,0,0],[.014,.138,t*.56],[.032,.467,t*.72],[0,.82,t*.73]],[.04,.034,.019,.008],8,12)
        if(fossil) m.at([0,.34,t*.69],[0,.41,0],()=>antler(m,p,.73,2,i+7))
        else for(const j of signs) m.at([0,.35,t*.68],[.14*j,j*.43,.27*j],()=>
          blade(m,tone(p,.66+rng()),1.52*t,.161,.28*j,true))
      })
    }
  })
}

export function palm(sago=false) {
  return form(sago?'The sago palm':'Fruit-bearing palm',m=>{
    const bark=paint('veneer',0x745035), foliage=leaf(sago?0x317349:0x4b762b)
    for(let i=0;i<28;i++){
      const a=i/28, r=.209-.067*a
      m.turn(tone(bark,.72+.25*sin(47*a)),[.39*a*a,i*.161,0],[[0,r],[.119,r*.89],[.145,r],[.176,r*.93]],19)
    }
    radial(13,(a,i)=>m.at([.39,4.46,0],[0,a,.17*sin(i)],()=>{
      const h=.29+.57*sin(i*7)
      const path=(v:number):P=>[0,h*v+sin(pi*v)*.69,2.03*v]
      m.tube(foliage,sequence(23,j=>path(j/22)),[.033,.021,.003],8)
      for(let j=2;j<23;j++) for(const k of signs) {
        const f=j/23, l=(.21+.44*sin(pi*f))*(1.16-f*.37)
        m.at(path(f),[0,k*.68,k*1.29],()=>blade(m,tone(foliage,.87+.26*sin(i*17+j*.3)),l,.069,k*.12,false))
      }
      if(!(i%2)) m.bead(leaf(sago?0x9ca230:0x9a613a),[0,-.077,.236],[.138,.171,.144],18,11)
    }))
  })
}
