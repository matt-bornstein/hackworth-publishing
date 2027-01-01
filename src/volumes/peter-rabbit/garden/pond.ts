import { Group, Vector3 } from 'three'
import { neighbour } from '../../../cast/peter-rabbit/neighbours'
import { paint, tone } from '../../../furniture/finishes'
import { pi, sequence, signs, tau } from '../../../furniture/workshop'
import { Growth, leaves, plant, radial, spiral } from '../../../world/botany/growth'
import { water } from '../../../world/ripples'
import type { Stage } from '../../../world/stage'
import { contact, random } from '../../../world/workshop'
import { ash, brass, draw, frame, granite, impressions, iron, joint, lake, origin } from '../wood/ink'
import { pool } from './grounds'

const { cos, sin } = Math
const level = -.326
const rush = paint('satin',0x6f903e), lily = paint('satin',0xfff5dc)
const zinc = paint('metal',0xa7bbb7), seam = paint('metal',0x617777)

/** The spare can on the coping has a roller handle, a half-lid with a
 * real filling hole, a rose on the long spout and a riveted second grip. */
function zincCan(s: Stage) {
  draw(s.fixed,'The pond can',m=>{
    m.turn(zinc,origin,[[0,.327],[.018,.338],[.037,.338],[.045,.329],[.63,.332],
      [.646,.341],[.671,.339],[.677,.324],[.66,.32],[.041,.318]],64,1,false)
    m.disc(seam,[0,.026,0],.319,.022,58)
    for (const y of [.06,.163,.591,.658]) m.hoop(seam,[0,y,0],.331,.006,60)
    m.patch(zinc,40,17,(u,v)=>{
      const a = pi*u, r = .333*v
      return [r*cos(a),.65+.128*cos(v*1.57),r*sin(a)]
    })
    m.tube(seam,sequence(24,i=>[.333*(i/11.5-1),.651+.128*cos(pi*(i/23-.5)),0]),.009,9)
    m.patch(zinc,3,49,(u,v)=>{
      const a = pi*v
      return [(u-.5)*.086,.586+.501*sin(a),.347*cos(a)]
    })
    for (const k of signs) {
      m.tube(seam,sequence(33,i=>[k*.043,.586+.501*sin(pi*i/32),.347*cos(pi*i/32)]),.005,8)
      m.tube(zinc,[[k*.036,.14,-.324],[k*.036,.12,-.48],[k*.036,.327,-.555],
        [k*.036,.483,-.486],[k*.036,.55,-.324]],.022,10,25)
      m.rod(ash,[k*.038,.099,-.443],[k*.038,.162,-.505],.009)
      for (const y of [.528,.579]) m.bead(brass,[0,y,k*.335],.017,14,8)
    }
    m.at([0,.118,.281],[.718,0,0],()=>{
      m.turn(zinc,origin,[[0,.108],[.14,.092],[.82,.037],[.91,.041],[.941,.067],[1.023,.142],[1.04,.147]],47)
      for (const j of [0,1,2,3]) {
        const n = 1+7*j
        for (let i=0;i<n;i++) {
          const a = tau*i/n
          m.disc(iron,[.037*j*sin(a),1.041,.037*j*cos(a)],.005,.003,8)
        }
      }
      m.hoop(brass,[0,1.042,0],.144,.007,53)
    })
  },[9.27,0,2.38],-2.52)
  contact(s.fixed,9.27,0,2.38,1.24,1.05)
  s.block(9.27,2.38,.68,.68)
}

function pads(s: Stage) {
  const rng = random(84)
  const root = joint(s.live,'Water lilies',[0,level+.032,0])
  const flowers: Group[] = []
  // Each notched disk has a dished centre and turned-up rim. Leave an
  // opening in front of the cat so the school stays visible through it.
  for (const [x,z,size] of [[13.18,-.5,1],[9.25,-1.77,.86],[13.17,-2.05,.71]]) {
    const patch = draw(root,'Water lilies · folded hearts',m=>{
      for (let i=0; i<9; i++) {
        const a = spiral*i, w=.307-.082*rng(), r=.105+.116*i
        m.at([r*cos(a),rng()*.027,r*sin(a)],[0,rng()*tau,0],()=>{
          const ink = tone(rush,.76+.51*rng())
          m.patch(ink,42,8,(u,v)=>{
            const t=.22+u*(tau-.36), b = (.037+.986*v)*w*(1+.025*sin(11*t))
            return [sin(t)*b, .023*v+.04*v**8+.008*sin(5*t)*v, cos(t)*b, .84+.31*u]
          })
          for (let j=0;j<11;j++) {
            const t=.23+.53*j
            m.tube(tone(ink,1.46),sequence(8,k=>{
              const b=k/7
              return [sin(t)*w*b,.004+.023*b+.04*b**8+.008*sin(5*t)*b,cos(t)*w*b]
            }),[.004,.001],5)
          }
        })
      }
      for (let i=0; i<26; i++) {
        const y = i/26
        m.at([0,.066,0],[0,i*spiral,0],()=>{
          m.patch(tone(lily,1-.24*y),8,13,(u,v)=>{
            const fold=sin(pi*v)
            return [(u-.5)*(.006+.134*fold), .12*fold*(u-.5)**2+.047*fold+v*(.032+.184*y),
              v*(.249-.147*y), .53+.69*v]
          })
        })
        m.rod(brass,[0,.078,0],[.048*cos(i*spiral),.267+.029*rng(),.048*sin(i*spiral)],.005,.009)
      }
    },[x,0,z])
    patch.scale.setScalar(size)
    flowers.push(patch)
  }
  s.ticks.push(t=>flowers.forEach((g,i)=>{
    g.position.y=.015*sin(1.62*t+2*i)
    g.rotation.z=.017*cos(t+4*i)
  }))
}

function banks(s: Stage) {
  const rand = random(4247), grass = new Growth(p=>.043*Math.max(p.y,0)**1.5)
  const rim = [0xaaab72,0xa99c74,0x9f935f,0x928358,0xbac18d].map(c=>paint('alabaster',c))
  const { west:w,east:e,north:n,south:b }=pool
  s.block((w+e)/2,(n+b)/2,e-w,b-n)
  draw(s.fixed,'Lichen below the dipping step',m=>{
    m.block(lake,[11.25,-1.14,-.75],[6.62,.09,4.68])
    for (const k of signs) for (const along of [true,false]) {
      m.at(along ? [11.25,0,k===1?b:n] : [k===1?e:w,0,-.75], [0,along ? 0 : -pi/2,0],()=>{
        const count=along?10:7, width=(along?6.56:4.5)/count
        m.block(granite,[0,-.55,0],[count*width,1.089,.25])
        for (let i=0;i<count;i++) {
          const x=(i-(count-1)/2)*width
          m.block(tone(granite,1.1+rand()*.25),[x,.011,0],[width-.009,.135,.497],.023,.061)
          for (let j=0;j<5;j++) {
            const y=-.178-.206*j
            m.block(rim[(i+3*j)%rim.length],[x,y,0],[width-.003,.198,.36+rand()*.073],.031,.049)
          }
        }
      })
    }
  })
  impressions(s.fixed,'Pebbles on the bed',m=>m.bead(granite,origin,[.137,.076,.086],11,6),
    sequence(584,i=>frame([w+.22+rand()*(e-w-.44),-1.106,n+.23+rand()*(b-n-.46)],2.4*i,.48+rand()*.88)))
  for (const [x,z] of [[8.28,-2.37],[9.17,-2.72],[14.07,.87],[13.84,-2.62],[14.19,-1.58]]) {
    for (let i=0;i<51;i++) {
      const a=i*spiral, h=.64+rand()*.99
      const foot = radial(a,.27*rand(),-.63).add(new Vector3(x,0,z))
      grass.blade(foot,radial(a,.1+.43*rand(),h),.024+.037*rand(),.11+rand()*.2,
        i%3 ? 0x7d9f55 : 0xc0be60,9,2,.75)
      if (i%12===1) {
        const stalk = foot.clone().add(radial(a,.188,h+.12))
        grass.sweep([foot,stalk],[.013,.006],6,0x768541)
        grass.sweep([stalk,stalk.clone().add(radial(a,.019,.183))],[.03,.027],10,0x906139)
      }
    }
  }
  plant(s.fixed,grass.finish('Bulrushes · the dipping pond'),leaves())
}

export function pond(s: Stage) {
  banks(s)
  pads(s)
  zincCan(s)
  const surface = water(s,11.25,level,-.75,6.47,4.47,true)
  surface.name = 'The garden pond · silver over the fish'
  const poolGlass = surface.material
  poolGlass.defines.SHALLOW_WATER = 1
  poolGlass.transparent = true
  poolGlass.depthWrite = false
  poolGlass.uniforms.waterColor.value.set(0x679d90)
  poolGlass.uniforms.enclosed.value = .48
  poolGlass.uniforms.alpha.value = .31
  const school = [0,1,2,3,4].map(i=>neighbour(s,'goldfish',i))
  return (t:number) => {
    school.forEach((fish,i)=>{
      const a = t*(.393+i*.021)+i*2.45
      const rx=1+.28*i, rz=.64+.132*i
      fish.root.position.set(11.3+rx*cos(a),level-.26-.045*i+.054*sin(2*a),-.31+rz*sin(a))
      fish.root.rotation.y=Math.atan2(-rx*sin(a),rz*cos(a))
      fish.pose({phase:t+i*.31,steps:t*1.52+i*.174,walk:1})
    })
  }
}
