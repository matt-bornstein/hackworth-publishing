import * as T from 'three'
import { paint, type Paint } from '../../furniture/finishes'
import { signs, type P } from '../../furniture/workshop'
import { canvasMap, group, half, material, PI, random } from '../workshop'
import { black, Detail, matte, trim } from './detail'

// A far-field office bay is under a dozen pixels across. Paint its reveals,
// offsets and sash bars into a repeating elevation; reserve actual geometry
// for the silhouettes, pilasters, crowns, tank stages and parapets.
function elevation(night: boolean) {
  return material('river front'+night, () => {
    const windows = (emit: boolean) => {
      const rand = random(7781)
      const map = canvasMap(768,1024, c => {
        const fill = (color: string, x: number, y: number, w: number, h: number) => {
          c.fillStyle = color
          c.fillRect(x,y,w,h)
        }
        fill(emit ? '#000' : '#c7b8a9',0,0,768,1024)
        for (let r=0;r<16;r++) {
          const occupancy = .12 + rand()*.47
          for (let i=0;i<16;i++) {
            const x = 48*i, y = 64*r, on = night && rand()<occupancy
            const tint = Math.floor(rand()*3), blind = Math.floor(rand()*17)
            if (!emit) {
              fill('#30251850',x,y,2,64)
              fill('#fff6d570',x+4,y,3,64)
              fill('#301c1228',x+34,y,8,64)
              fill('#362618',x+9,y+6,27,42)
              fill('#faebc0',x+7,y+47,31,3)
              fill('#2d1e1355',x+9,y+50,30,6)
              fill('#23181133',x,y+61,48,2)
              if (r%6===0) fill('#ffedb85a',x,y+57,48,4)
            }
            if (emit && !on) continue
            const ramp = c.createLinearGradient(x,y+9,x,y+44)
            ramp.addColorStop(0,on ? '#ac652e' : '#263645')
            ramp.addColorStop(.33,on ? ['#fff0a1','#ffbb65','#ffe5b6'][tint] : ['#638398','#607484','#afb2b8'][tint])
            ramp.addColorStop(1,on ? '#905536' : '#1b252b')
            c.fillStyle = ramp
            c.fillRect(x+12,y+10,21,35)
            fill(on ? '#582d224f' : '#30282878',x+12,y+10,21,blind)
            fill('#322b20',x+22,y+10,1,35)
            fill('#302724',x+12,y+26,21,2)
          }
        }
      })
      map.wrapS = map.wrapT = T.RepeatWrapping
      return map
    }
    return new T.MeshStandardMaterial({
      map: windows(false), vertexColors: true, roughness: .68,
      emissiveMap: night ? windows(true) : null, emissive: night ? new T.Color(2.1,1.46,.85) : 0,
    })
  })
}

const copper = matte(0x4b746f), tar = matte(0x403839)

export function cistern(m: Detail, [x,y,z]: P, scale = 1) {
  const s = scale, r = .95*s
  for (const k of signs) {
    for (const i of signs) {
      const u = z+i*.6*s
      m.beam(tar, [x+k*.65*s,y,u], [x+k*.65*s,y+1.2*s,u], .11*s)
      m.beam(tar, [x+k*.65*s,y,u], [x-k*.65*s,y+1.2*s,u], .05*s)
    }
  }
  m.turn(matte(0x6b5141),[x,y,z],[[1.15*s,r],[3.29*s,r]],12)
  for (const dy of [1.3,2.07,3.14]) m.disc(black,[x,y+s*dy,z],r*1.02,.057*s,12)
  m.turn(tar,[x,y,z],[[3.28*s,s],[3.91*s,.04*s]],12)
}

function crown(m: Detail, [x,y,z]: P, kind: number, s: number, night: boolean) {
  const stone = kind===2 ? matte(0xb88b68) : trim
  const top = kind===1 ? copper : matte(0x506067)
  const light = night ? paint('filament',0xffb550) : matte(0x48565f)
  const at = (i: number, j: number, k: number): P => [x+s*i,y+s*j,z+s*k]
  m.block(stone,at(0,1.35,0),[3.57*s,2.9*s,3.57*s])
  for (let i=0;i<4;i++) {
    m.at(at(0,0,0), [0,i*half,0], () => {
      if (kind===0) {
        m.at([0,1.49*s,1.81*s],[half,0,0],()=>{
          m.disc(tar,[0,0,0],1.07*s,.08*s,24)
          m.disc(night ? light : trim,[0,.064*s,0],.91*s,.06*s,24)
          m.beam(black,[0,.1*s,0],[.6*s,.1*s,-.26*s],.087*s)
          m.beam(black,[0,.1*s,0],[-.3*s,.1*s,.63*s],.071*s)
        })
      } else {
        for (let j=-1;j<=1;j++) {
          m.block(light,[.87*j*s,1.51*s,1.79*s],[.47*s,1.85*s,.09*s])
          m.block(stone,[.87*j*s,1.31*s,1.85*s],[.07*s,2*s,.07*s])
        }
      }
    })
  }
  for (const i of signs) for (const j of signs) {
    m.block(stone,at(i*1.71,1.39,j*1.71),[.39*s,3.7*s,.39*s])
    m.turn(top,at(1.71*i,3.18,1.71*j),[[0,.29*s],[s*(kind===1 ? 2.15 : .7),.02*s]],5)
  }
  m.block(stone,at(0,2.96,0),[4*s,.35*s,4*s])
  if (kind===2) {
    m.turn(copper,at(0,3,0),[[0,1.94*s],[.48*s,1.73*s],[1.11*s,1.51*s],[1.59*s,.91*s],[1.77*s,.45*s]],16)
  } else {
    m.at(at(0,3,0),[0,PI/4,0],()=>{
      m.turn(top,[0,0,0],[[0,2.57*s],[.64*s,2.01*s],[4.51*s,.44*s]],4)
    })
    for (const i of signs) for (const j of signs)
      m.rod(stone, at(i*1.47,3.25,j*1.47), at(i*.31,7.48,j*.31), .08*s)
  }
  const h = kind===2 ? 4.72 : 7.43
  m.turn(stone,at(0,h,0),[[0,.42*s],[.68*s,.28*s],[1.58*s,.12*s],[3.2*s,.025*s]],8)
  m.bead(stone,at(0,h+.8,0),.22*s)
}

/** The city before the Chrysler and Empire State buildings: the copper,
 * stone, clock and lantern towers of a much earlier Manhattan. */
export function skyline(parent: T.Object3D, z: number, night: boolean, height = 1) {
  const rand = random(1922)
  const g = group(parent,0,0,z)
  const m = new Detail()
  const shades = [0xd3bda0,0xdba687,0xb9c0c3,0xb58174,0x9f968c,0xffefd9]
  function block(p: Paint, x: number, y: number, z: number, w: number, h: number, d: number) {
    const rows = Math.max(2,Math.round(h/1.4))
    for (let i=0;i<4;i++) {
      const width = i%2 ? d : w, depth = i%2 ? w : d
      const cols = Math.max(2,Math.round(width/.91))
      const offset = Math.floor(16*rand())
      m.at([x,y,z],[0,half*i,0],()=>{
        m.patch(p,1,1,(u,v) => [(u-.5)*width,h*v,depth*.5,.68+v*.43,(u*cols+offset)/16,(v*rows+offset)/16])
      })
    }
    m.block(tar,[x,y+h,z],[w+.24,.28,d+.24])
    m.block(matte(p.color.getHex()),[x,y+h-.19,z],[w+.46,.29,d+.46])
  }
  for (let j=0;j<3;j++) {
    for (let x=-119+j*1.31;x<114;) {
      const w=5+rand()*7, d=5+rand()*6
      const u=x+w/2, v=-j*13-rand()*3
      const h=(j===0 ? 4+rand()*10 : j===1 ? 9+rand()*15 : 10+rand()*22)*height
      const color=shades[Math.floor(rand()*shades.length)]
      const stone=matte(color), p=paint('bindings',color)
      block(p,u,-2,v,w,h+2,d)
      if (j<2 && rand()<.43) cistern(m,[x+w*.32,h,v],.63+rand()*.4)
      else if (rand()<.7) {
        m.block(stone,[u,h+.93,v],[w*.54,1.86,d*.61])
        m.block(tar,[u,h+1.87,v],[w*.58,.16,d*.66])
      }
      for (const k of signs) {
        m.block(stone,[u+k*(w/2-.16),h*.5,v+d*.5],[.38,h,.29])
        if (rand()<.55) m.block(tar,[u+k*w*.39,h+.61,v-d*.26],[.36,1.41+rand()*2,.39])
      }
      x+=w+.29+rand()*.47
    }
  }
  for (const [x,h,kind,s] of [[-86,33,2,1],[-56,41,0,1.28],[-26,31,2,1.18],[-8,36,0,1.09],[12,45,1,1.32],[37,30,2,1.08],[62,33,1,.89],[94,39,0,1.1]]) {
    const y=h*height, v=-15-rand()*6
    const p = paint('bindings',kind===2 ? 0xb28477 : 0xe4d8c4)
    block(p,x,0,v,8*s,y*.74,7*s)
    block(p,x,y*.74,v,5.2*s,y*.26,5.2*s)
    for (let i=-2;i<=2;i++) m.block(trim,[x+i*1.23*s,y*.87,v+2.63*s],[.16,y*.26,.13])
    crown(m,[x,y,v],kind,s,night)
  }
  m.mount(g,'Manhattan',{bindings:elevation(night)})
}
