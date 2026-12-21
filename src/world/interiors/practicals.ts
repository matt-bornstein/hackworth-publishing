import * as T from 'three'
import { chandelier } from '../../furniture'
import { brass, bronze, gilt, ivory, lit, paint, type Paint } from '../../furniture/finishes'
import { shell } from '../../furniture/ornament'
import { front, pi, radial, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { group, half, put, spark } from '../workshop'
import { craft, enamel, iron, porcelain } from './studio'
import type { Scheme } from './schemes'

const { sin, cos } = Math
const opal = paint('filament', 0xf9cc81)
const jade = enamel(0x29504b)

// Compensate for different suspension heights. The falloff is inverse
// square, so a high chandelier needs more candela than a kitchen light.
function downlight(s: Stage, name: string, at: P, color = 0xffd39b) {
  const [x,y,z] = at
  const intensity = (s.late ? 2.55 : 2.05) * (y*y + .75*(x*x + z*z))
  s.practical(name, { at, aim: [0, .32, -.42], intensity, color, range: y+5.4 })
}

export function chandelierLight(s: Stage, height: number, size: number) {
  // Cast from just beneath a candle arm, clear of the central brass shaft.
  // A softer light on the opposite arm lets the ceiling catch the spill.
  downlight(s, 'Crystal chandelier', [-.451*size,height-.85*size,.451*size])
  s.lightAt(.638*size,height-.46*size,0,0xffbe72,2.1*size,4.6)
}

function candleCup(m: Workshop,x:number,y:number,z:number,on:boolean) {
  m.turn(brass,[x,y,z],[[-.09,0],[-.062,.023],[-.04,.016],[-.026,.049],[-.01,.071],[0,.074],[.018,.033],[.052,.028]],14)
  m.turn(ivory,[x,y,z],[[.04,.021],[.186,.022],[.194,.019]],12)
  m.turn(on?lit:ivory,[x,y,z],[[.192,.006],[.218,.022],[.237,.018],[.276,0]],10)
}

export function sconce(parent:T.Object3D,q:Scheme,x:number,y:number,z:number) {
  const g=group(parent,x,y,z)
  const ornate=q.gilded || q.dark
  craft(g,'Twin scroll sconce',m=>{
    m.at([0,0,0],front,()=>{
      m.turn(bronze,[0,0,0],[[-.053,.134],[.017,.156],[.042,.126],[.057,.117],[.07,.082]],24,1.56)
      m.hoop(gilt,[0,.059,0],.118,.009,24,6)
    })
    if (ornate) {
      shell(m,[0,.146,.04],.16)
      m.turn(brass,[0,0,.141],[[-.306,0],[-.242,.032],[-.204,.022],[-.158,.052],
        [-.106,.024],[.062,.032],[.126,.059],[.17,.015],[.193,0]],12)
      for(const k of signs) {
        m.tube(q.metal,[[0,.04,.069],[k*.121,-.085,.141],[k*.186,-.193,.196],
          [k*.274,-.139,.215],[k*.246,-.063,.243],[k*.204,-.074,.265]],
          [.027,.019,.018,.017,.015,.026],8,19)
        candleCup(m,k*.209,-.026,.263,q.lit)
        if (!q.dark) m.turn(paint('prism',0xffedcd),[k*.176,-.193,.196],
          [[-.118,0],[-.07,.026],[-.032,.013],[0,0]],6)
      }
    } else {
      m.tube(brass,[[0,-.06,0],[0,-.113,.104],[0,-.077,.178],[0,.022,.209]],.023,7,8)
      m.turn(bronze,[0,.013,.209],[[-.09,.019],[-.053,.052],[.012,.062],[.026,.101]],18)
      m.turn(opal,[0,0,.209],[[.038,.092],[.063,.116],[.201,.138],[.251,.092],[.291,.044],[.295,0]],20)
      m.hoop(brass,[0,.203,.209],.139,.009,20)
    }
  })
  if (q.lit) {
    const light = new T.PointLight(0xffb568, ornate ? .51 : .34, 1.9)
    light.name = 'Wall sconce'
    put(g,light,0,.18,ornate ? .271 : .212)
  }
}

function drop(s: Stage, m: Workshop, x: number, y: number, z: number, length: number, finish: Paint, key: boolean) {
  const h=y-length
  m.turn(brass,[x,y,z],[[-.103,.019],[-.047,.069],[-.009,.098],[.029,.106]],16)
  m.rod(iron,[x,y,z],[x,h,z],.009)
  m.turn(finish,[x,h,z],[[-.076,.292],[-.044,.275],[.035,.178],[.065,.154],
    [.082,.085],[.161,.063],[.166,.042],[.23,.024]],32)
  m.hoop(brass,[x,h-.078,z],.291,.012,32)
  m.turn(opal,[x,h,z],[[-.237,0],[-.221,.099],[-.16,.186],[-.109,.184],[-.064,.147]],24)
  m.turn(brass,[x,h-.245,z],[[-.036,0],[-.016,.043],[.028,.047]],16)
  if (key) downlight(s,'Pendant lamp',[x,h-.21,z])
  else s.lightAt(x,h-.18,z,0xffd6a8,2.8,4.6)
}

/** A ribbed inverted dome with chains, counterweight and scalloped rim. */
function basket(m:Workshop,h:number,count:number) {
  const y=h-.576
  m.turn(brass,[0,h,0],[[-.239,.036],[-.201,.064],[-.145,.041],[-.11,.083],[-.058,.176],[0,.183]],24)
  const shape = [[.069,-.301],[.159,-.284],[.317,-.216],[.406,-.114],[.434,-.026],[.437,0]]
  const point=(u:number,i:number):P=>{
    const [r,b]=shape[i]
    const a=u*tau
    return [r*sin(a),y+b-.018*cos(a*count),r*cos(a)]
  }
  m.patch(opal,count*4,shape.length-1,(u,_v,_i,j)=>[...point(u,j),.74+.23*sin(2*count*pi*u)],true)
  radial(count,(a,j)=>{
    m.tube(bronze,shape.map((_,i)=>point(j/count,i)),.009,6)
    m.bead(gilt,point(j/count,4),.017)
    if(j%3===0) m.rod(brass,[.092*sin(a),h-.083,.092*cos(a)],point(j/count,5),.009)
  })
  m.hoop(brass,[0,y,0],.434,.028,40,8)
  m.hoop(gilt,[0,y-.053,0],.426,.011,40)
  m.turn(brass,[0,y,0],[[-.432,0],[-.391,.026],[-.352,.035],[-.338,.079],[-.291,.099]],18)
}

function ceilingFan(s:Stage,x:number,z:number,h:number) {
  const axis=group(s.fixed,x,h,z)
  craft(axis,'Suspended motor',m=>{
    m.rod(brass,[0,0,0],[0,.79,0],.02)
    m.turn(iron,[0,0,0],[[-.034,.102],[0,.137],[.089,.142],[.121,.11],[.14,.059],[.17,.034]],20)
    m.hoop(gilt,[0,.061,0],.141,.008)
  })
  const blades=group(s.live,x,h,z)
  craft(blades,'Belt-driven fan',m=>{
    radial(4,a=>m.at([0,0,0],[0,a,0],()=>{
      m.block(brass,[0,-.037,.192],[.081,.022,.213],.005)
      m.at([0,-.036,.55],[0,0,.093],()=>m.block(bronze,[0,0,0],[.195,.012,.65],.005,.071))
    }))
  })
  s.ticks.push(t=>{blades.rotation.y=3.57*t})
}

export function lighting(s: Stage,q:Scheme) {
  const {style,height:h}=q
  const grand=style==='grand'
  const crystal=q.gilded || style==='boudoir'
  if (crystal) {
    const size=grand ? 1.48 : style==='palms' ? 1.22 : 1.07
    const drop=grand ? .71 : style==='palms' ? .46 : .114
    const fixture=put(s.fixed,chandelier(),0,h-drop,0)
    fixture.scale.setScalar(size)
    if (!q.lit) {
      fixture.traverse(obj=>{
        const bulb=obj as T.Mesh<T.BufferGeometry,T.MeshStandardMaterial>
        if (bulb.material?.name==='Atelier · filament') {
          bulb.material=bulb.material.clone()
          bulb.material.emissiveIntensity=0
        }
      })
    }
    craft(s.fixed,'Chandelier suspension',m=>{
      m.rod(gilt,[0,h,0],[0,h-drop,0],.022)
      for(let i=0;i<drop/.057;i++) m.at([0,h-i*.057,0],[half,0,(i%2)*half],()=>{
        m.hoop(brass,[0,0,0],.031,.009,10)
      })
    })
    if (q.lit) {
      spark(s.fixed,.26,h-drop-.48*size,.29,0xffc677,1.54,.27)
      chandelierLight(s,h-drop,size)
    }
    return
  }
  if (style==='cellar') for(const k of signs) ceilingFan(s,k*3.78,.56,h-.76)
  craft(s.fixed,'Practical lights',m=>{
    if(style==='gothic') {
      m.rod(iron,[0,h,0],[0,h-.49,0],.027)
      radial(10,(a,i)=>{
        const [x,z]=[.876*sin(a),.876*cos(a)]
        if(i%2) m.rod(brass,[0,h-.39,0],[x,h-1.32,z],.016)
        m.at([x,h-1.32,z],[0,a,0],()=>{
          m.tube(brass,[[0,0,0],[0,-.081,.15],[0,-.012,.251],[0,.057,.231]],.024,7,9)
          candleCup(m,0,.112,.231,true)
          m.bead(gilt,[0,0,.032],.039)
        })
      })
      m.turn(iron,[0,h,0],[[-1.405,.822],[-1.405,.914],[-1.243,.914],[-1.243,.822],[-1.405,.822]],56,1,false)
      for(const dy of [1.251,1.398]) m.hoop(gilt,[0,h-dy,0],.913,.018,48)
      downlight(s,'Library candle ring',[0,h-1.38,1.107],0xffbf78)
      s.lightAt(0,h-.985,-1.107,0xffb35d,3.6,5)
    } else if(style==='office' || style==='cellar' || style==='club') {
      for(const k of signs) for(const x of [-3.72,0,3.72])
        drop(s,m,x,h-.096,k*2.29,style==='cellar' ? .459 : .77,jade,x===0 && k===1)
    } else if(style==='kitchen' || style==='cottage') {
      // During the preparations the left lamp shines past Gatsby through
      // the casement. The right lamp catches him against the chimney breast.
      const key=s.id==='preparations' ? 1 : -1
      for(const k of signs) drop(s,m,k*1.56,h-.134,0,.433,style==='kitchen' ? jade : porcelain,k===key)
    } else if(style==='worn') {
      m.tube(iron,[[-1.62,h-.185,0],[-1.071,h-.235,0],[-.581,h-.196,0],[0,h-.16,0],[.018,h-.508,0]],.008,6,16)
      m.turn(bronze,[0,h-.558,0],[[0,.044],[.086,.041],[.103,.012]],14)
      m.bead(opal,[0,h-.625,0],[.067,.093,.067],16,9)
      s.practical('Bare bulb', { at: [0,h-.625,0], color: 0xffbc77, intensity: 10.5, range: 7 })
    } else {
      basket(m,h-.104,15)
      s.practical('Opal bowl', { at: [0,h-.797,0], color: 0xffd29d, intensity: 13, range: 7.4, near: .48 })
    }
  })
}
