import {
  Color, DirectionalLight, HemisphereLight, Mesh, MeshBasicMaterial, Quaternion, SphereGeometry,
  type Group,
} from 'three'
import { brass, bronze, ebony, gilt, paint, silver } from '../../../furniture/finishes'
import { front, oval, pi, ring, sequence, signs, type P } from '../../../furniture/workshop'
import { group } from '../../../world/workshop'
import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { carve, heart, joint, oak, station, zero } from '../ship/yard'
import type { Ship } from './company'
import type { machine } from './machine'

const { sin, cos }=Math
const damask=paint('damask',0x332a40), facing=paint('damask',0x643348), galloon=paint('batiste',0xd2a562)

/** A folded doublet in Hook's colours, brass and silk down to the loops
 * of the braid. A second, newly shortened cuff lies across the work. */
function coat(root:Group) {
  carve(root,'Hook’s damask · an unpicked sleeve',m=>{
    for(let j=0;j<3;j++) {
      m.block(j===1?facing:damask,[0,.019+j*.026,0],[.134,.03,.307-j*.014],.008)
      m.outline(galloon,[0,.026+j*.026,0],oval(.131,.297-j*.014,.011),.0017)
    }
    for(const k of signs) {
      m.tube(facing,[[k*.018,.094,-.114],[k*.043,.102,-.06],[k*.042,.104,.032],
        [k*.021,.091,.114]], [.02,.027,.019,.017],14,19)
      m.tube(galloon,[[k*.018,.113,-.114],[k*.044,.129,-.06],[k*.042,.123,.032],
        [k*.021,.11,.114]],.0021,7,32)
    }
    for(let i=0;i<7;i++) {
      const z=-.094+.029*i
      for(const k of signs) {
        m.outline(galloon,[.029*k,.124,z],ring(.019,18,.007),.0014)
        m.disc(gilt,[.026*k,.123,z],.006,.005,14)
      }
    }
    m.at([-.056,.084,-.073],[0,.43,.142],()=>{
      m.block(damask,zero,[.092,.022,.14],.008)
      for (const z of [-.031,-.039,-.054]) m.block(galloon,[0,.012,z],[.089,.002,.004])
    })
  })
}

function shears(d:Direction) {
  const root=joint(d.s,'Wendy · tailor’s shears',0,0,0)
  const blades=signs.map(k=>{
    const pivot=group(root,0,.0016*k,.057)
    carve(pivot,'Honed cutting edge and finger bow',m=>{
      m.outline(brass,[k*.021,0,-.057],ring(.016,24,.025),.0028,9)
      m.tube(bronze,[[k*.021,0,-.034],[k*.019,0,-.026],[0,0,0]],.003,9,9)
      const edge=oval(.012,.1,.005).map(([x,z])=>[x*(.56-7*z)+k*.004,z+.048] as [number,number])
      m.mould(silver,zero,[[-.001,edge],[.001,edge]])
      m.disc(brass,zero,.008,.006)
      m.disc(ebony,[0,.003,0],.003,.002)
    })
    return pivot
  })
  return {root,blades}
}

export function tailoring(d:Direction,wendy:Performer,drive:ReturnType<typeof machine>,
  suspect:number,ready:number,will:number,make:number,fold:number,secret:number) {
  const pile=joint(d.s,'Wendy · the captain’s old things',-2.966,.764,3.211)
  coat(pile)
  const trim=joint(d.s,'Wendy · offcut',-3.042,.795,3.101)
  carve(trim,'Damask · surplus at the knee',m=>{
    m.patch(damask,17,28,(u,v)=>{
      const x=(u-.5)*.085,z=(v-.5)*.273
      return [x,.006*sin(3*pi*v)*sin(8*u+3*v),z,1,x,z]
    },false,true)
    for (const k of signs) m.tube(galloon,sequence<P>(30,i=>{
      const v=i/29,u=.5+.41*k
      return [(u-.5)*.085,.006*sin(3*pi*v)*sin(8*u+3*v)+.001,.273*(v-.5)]
    }),.0015)
  })
  const {root,blades}=shears(d)
  const mark=d.at(4,'wickedest')
  d.block((p,t)=>{
    const reluctant=hold(p,suspect,ready,will,make)
    const done=ease(p,make,fold)
    drive.sew(1.17*Math.min(0,t-d.phase(make))*(1-ease(p,will,make)))
    wendy.mood.grief=.16+.338*reluctant
    wendy.mood.smile=.034+.114*done
    wendy.mood.nod=.149*peak(p,will,make,fold)
    wendy.mood.tilt=-.129*peak(p,make,mark,secret)
    wendy.mood.shake=.097*sin(t*7.5)*reluctant
    wendy.mood.bend=.289-.063*done
    wendy.watch(drive.guide,1-done)
    wendy.watch(vec(-3.042,.795,3.101),done)
  })
  d.contact(p=>{
    const cut=hold(p,will,make,fold,secret)
    const nip=peak(p,make,mark,fold)
    const drop=ease(p,mark,secret)
    const reach=hold(p,will-.024,make,fold,secret+.053)
    root.position.set(-2.984,.774,3.011).lerp(vec(-3.198,.832,3.007),cut)
    root.rotation.set(-.037*cut,1.23-.118*cut,.148*cut,'YXZ')
    for(const [i,blade] of blades.entries()) blade.rotation.y=signs[i]*.274*(1-nip)*cut
    trim.position.set(-3.042+.172*drop,.795+.15*sin(drop*pi)-.029*drop,3.101-.063*drop)
    trim.rotation.set(.288*drop,.492*drop,.191*drop)
    wendy.hand('right',point(drive.grip),1-ease(p,will,make),1.057,1.047,vec(0,-1,0),vec(0,-.11,1))
    wendy.hand('left',point(drive.guide),1-reach,.076,.036,vec(0,-1,0))
    wendy.hand('left',point(root),reach,.737+.267*nip,.313+.63*nip,vec(0,-1,0))
    wendy.hand('right',vec(-3.295,.824,3.019),cut,.17,.071,vec(0,-1,0))
  })
}

/** Only the empty two-way holder survives. The sockets show their bores;
 * there is no tobacco, ember, flame or smoke in the boy's hand. */
function holder(d:Direction) {
  const mouth=joint(d.s,'The captain · empty holder',0,0,0)
  carve(mouth,'Horn stem, divided sockets and collars',m=>{
    m.at(zero,front,()=>m.turn(ebony,zero,[[-.004,.005],[.015,.003],[.027,.004],[.049,.006]],24))
    for(const k of signs) {
      m.tube(brass,sequence(29,j=>[.025*k*sin(j*pi/56),0,.035+.042*j/28]),[.004,.006,.009],14)
      m.at([.025*k,0,.074],front,()=>{
        m.turn(bronze,zero,[[-.003,.009],[.002,.011],[.009,.011],[.011,.009],[.011,.007],
          [.009,.007],[.004,.007]],28,1,false)
        m.disc(ebony,[0,.004,0],.007,.001)
        m.hoop(gilt,[0,.009,0],.01,.0014)
      })
    }
  })
  return mouth
}

/** The last paragraph moves from the sunny deck to a night recollection.
 * Keep the direction of the moon and the sky disk aligned; take the light
 * down in colour and power together, including through the cabin lights. */
function twilight(d:Direction,set:Ship,story:number,night:number) {
  const scene=d.s.scene
  let adjust:((n:number)=>void)[]|undefined
  d.after(p=>{
    if(!adjust) {
      const base=scene.environmentIntensity
      adjust=[n=>{ scene.environmentIntensity=mix(base,.236,n) }]
      for(const o of scene.children) {
        if(o instanceof DirectionalLight || o instanceof HemisphereLight) {
          const power=o.intensity, color=o.color.clone()
          const target=new Color(o instanceof HemisphereLight?0x617eb1:0x99c2fa)
          adjust.push(n=>{
            o.intensity=power*mix(1,o instanceof HemisphereLight?.398:.323,n)
            o.color.copy(color).lerp(target,n)
          })
        }
        if(o instanceof Mesh && o.geometry instanceof SphereGeometry && o.material instanceof MeshBasicMaterial) {
          const mat=o.material, colour=mat.color.clone()
          const end=new Color(o.geometry.parameters.radius>200?0x213a63:0xacc8ec)
          adjust.push(n=>mat.color.copy(colour).lerp(end,n))
        }
      }
    }
    const n=ease(p,story,night)
    for(const change of adjust) change(n)
    set.cabin(mix(1,.388,n))
    d.s.exposure=mix(1.04,.928,n)
  })
}

export function imitation(d:Direction,set:Ship,peter:Performer,secret:number,night:number,wear:number,
  sit:number,stem:number,fist:number,except:number,bent:number,hook:number) {
  twilight(d,set,secret,night)
  peter.look('peterCaptain')
  const table=station(d.s,'Captain · candle stool',-2.892,12.557,.349,.353)
  carve(table,'Cabin stool and scalloped saucer',m=>{
    m.turn(heart,zero,[[0,.144],[.018,.147],[.046,.116],[.098,.064],
      [.131,.062],[.141,.043],[.601,.038],[.645,.071],[.706,.079]],21)
    m.disc(oak,[0,.718,0],.177,.036,31)
    m.hoop(gilt,[0,.72,0],.175,.003)
    m.at([-.048,.737,-.04],zero,()=>{
      m.turn(brass,zero,[[0,.049],[.012,.068],[.018,.061],[.008,.041],[.007,.023],
        [.041,.02],[.049,.022],[.049,.014],[.021,.014]],33,1,false)
    })
  })
  const taper=prop(d.s,'candle')
  taper.name='Captain · cabin taper'
  taper.position.set(-2.94,.826,12.517)
  const mouth=holder(d)
  const identity=new Quaternion()
  d.block((p,t)=>{
    if(p>=wear) peter.wear('peterCaptain')
    const late=ease(p,secret,night)
    const still=ease(p,sit,stem)
    const close=ease(p,fist,except)
    peter.pose('sit',ease(p,wear,sit+.018))
    peter.mood.bend+=.134*late-.121*still
    peter.mood.brow-=.283*late+.231*close
    peter.mood.smile-=.093*late+.127*close
    peter.mood.tilt-=.097*peak(p,sit,stem,except)
    peter.mood.nod+=.198*peak(p,wear,sit,stem)-.073*close
    peter.mood.pupil+=.978*late
    peter.mood.wind*=1-late
    peter.watch(vec(-2.804,.748,12.593),hold(p,wear,sit,stem,stem+.019))
    peter.watch(peter.local(-.241,1.41,.384),ease(p,stem,fist))
    taper.userData.burn(t,late,.026*cos(t*4))
  })
  d.contact(p=>{
    const pick=ease(p,sit+.004,stem)
    const press=hold(p,wear,sit,stem,fist)
    mouth.position.set(-2.804,.748,12.593).lerp(peter.at('lips',.003,-.004,.008),pick)
    mouth.quaternion.setFromAxisAngle(vec(0,1,0),-.816)
    mouth.quaternion.slerp(peter.part('head').getWorldQuaternion(new Quaternion()),pick)
    mouth.rotateX(.123*pick)
    mouth.rotateY(-.188*pick)
    peter.hand('left',point(mouth,0,.005,.046),press,.72,.36)
    const lift=hold(p,stem,fist,4.996,5.182)
    const bend=ease(p,bent,hook)
    const curl=1.188-1.163*ease(p,fist,except)+.953*bend
    peter.hand('right',peter.local(-.371,1.409+.039*bend,.301),lift,1.267,curl,vec(-1,0,0),vec(0,1,0))
    if(bend>0) {
      // The first joint stays straight; the two outer ones curl in,
      // a tiny echo of the iron hand arrested over the sewing table.
      peter.part('f21R').quaternion.slerp(identity,.846*bend)
      for (const name of ['f22R','f23R']) {
        const q=peter.part(name).quaternion
        q.multiply(identity.clone().slerp(q,.537*bend))
      }
    }
  })
}
