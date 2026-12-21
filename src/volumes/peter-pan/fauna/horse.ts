import type { Vector3 } from 'three'
import { disk } from '../../../cast/fitting/pattern'
import type { Stage } from '../../../world/stage'
import {
  along, bell, blend, ease, fade, hinge, mix, origin, random, Rig, sides, spline, tau, v, type Joint,
} from './armature'
import { eye } from './eyes'
import { groom } from './groom'
import type { Pose } from './index'

const { abs, cos, max, sin, PI } = Math
const bay = 0x884527, seal = 0x322220, black = 0x261e21, sock = 0xe6ceac
const leather = 0x41261d, brass = 0xd4a656
const line = (a: Vector3,b: Vector3) => (t: number) => a.clone().lerp(b,t)

function barrel(rig: Rig, rump: Joint, chest: Joint) {
  const section = (u: number,t: number) => {
    const a = tau*u, x = sin(a), y = cos(a)
    const width = spline([.039,.284,.341,.298,.339,.371,.352,.308,.285,.205,.021],t)
    const top = spline([1.297,1.49,1.56,1.518,1.478,1.473,1.514,1.588,1.536,1.435,1.231],t)
    const bottom = spline([1.226,1.022,.974,.923,.833,.806,.815,.836,.866,.924,1.195],t)
    const z = 1.824*t-.972
    const rib = .009*cos(t*124)*bell(t,.535,.096)
    return v(width*x*(1+rib),mix(bottom,top,.5+.5*y),z)
  }
  const bind = (t: number) => along([rump,chest],ease(.28,.76,t))
  groom(rig,'Bay hunter',[{
    resolution:[56,69],locks:526,
    section(u,t) {
      const light = .91+.19*cos(tau*u)+.083*cos(24*t+8*u)
      return [section(u,t),fade(bay,light),bind(t)]
    },
    comb(u) { return [v(sin(tau*u),cos(tau*u)),v(0,-.59,-1),.026,.0064] },
  }],810)

  // The tugs hang over the two actual shafts of the cab. The lower contact
  // stays with the vehicle while the padded back band follows the trot.
  const carriage = rig.joint('shaft bearings',v(0,1.12,-.11))
  const strap = (u: number,t: number,extra=0) => {
    const f = .459+.058*t
    return section(u,f).add(v(sin(tau*u),cos(tau*u),0).multiplyScalar(.015+extra))
  }
  rig.draw('Stitched girth and breast collar','hide',m => {
    m.patch(96,8,(u,t) => [strap(u,t),leather,bind(.49)])
    for (const k of sides) {
      const pad = (t: number) => v(k*(.166+.142*sin(PI*t)),1.554-.625*t,.248+.452*t)
      m.pipe(0x2a1916,chest,t => .051+.032*sin(PI*t),pad,27,11)
      m.pipe(leather,chest,.039,t => pad(t).add(v(k*.052,0,.023)),26,9)
      m.pipe(leather,chest,.057,line(pad(1),v(0,.903,.782)),16,9)
      const ring = (t: number) => v(.423*k,1.117+.092*sin(t*tau),-.108+.053*cos(t*tau))
      m.pipe(leather,carriage,.016,ring,28,8)
      m.pipe(leather,carriage,.026,line(v(.423*k,1.193,-.11),v(.345*k,1.38,-.087)),8,8)
      m.pipe(leather,t => [carriage,chest,t],.019,line(v(.428*k,1.119,-.108),pad(.59)),14,8)
    }
  })
  rig.draw('Hames and tug buckles','brass',m => {
    for (const k of sides) {
      const edge = (t: number) => v(k*(.227+.168*sin(PI*t)),1.593-.621*t,.287+.436*t)
      m.pipe(brass,chest,.0163,edge,29,9)
      m.oval(brass,chest,edge(0),v(.029,.03,.029))
      m.pipe(brass,carriage,.0069,t=>v(.456*k,1.174+.034*cos(t*tau),-.11+.04*sin(t*tau)),22,7)
      for (let i=0; i<7; i++) {
        const p = edge(.143+i*.116)
        m.oval(brass,chest,p,v(.018,.019,.018),7)
      }
    }
  })
  rig.draw('Girth seams','horn',m => {
    for (const edge of [.071,.929]) {
      m.pipe(0x986644,bind(.49),.0024,t => strap(t,edge,.001),91,6)
      for (let j=0; j<137; j++) m.pipe(0xceac76,bind(.49),.0011,
        t => strap((j+.65*t)/137,edge,.003),3,4)
    }
  })
}

function forelock(rig: Rig, chest: Joint, neck: Joint, head: Joint) {
  const section = (a: number,t: number) => {
    const w = spline([.236,.256,.178,.126,.088],t)
    const forward = .432+.506*t, crest = spline([.273,.317,.242,.201,.141],t)
    const r = cos(a)*crest
    return v(sin(a)*w,1.28+.589*t-r*.693,forward+.728*r)
  }
  const bind = (t: number) => along([chest,neck,neck,head],t)
  groom(rig,'Arched neck',[{
    resolution:[42,46],locks:313,
    section(u,t) {
      const a = tau*u
      return [section(a,t),blend(bay,seal,ease(-.51,-.998,cos(a))),bind(t)]
    },
    comb(u) { return [v(sin(tau*u),-.693*cos(tau*u),.728*cos(tau*u)),v(0,-1,-.38),.023,.0031] },
  }],312)
  const rng = random(1455)
  for (const fine of [false,true]) rig.draw(fine ? 'Mane flyaways' : 'Pulled mane','guard hair',m => {
    for (let i=0; i<(fine ? 493 : 224); i++) {
      const r = .124+.866*rng(), a = PI-.128*rng(), phase = rng()*tau
      const f = section(a,r), length = .112+.107*rng(), side = i%7 ? 1 : -1
      const tip = head.at.clone().add(v(side*.043,.014,.156))
      const ink = blend(0x22191a,0x776451,.47*rng()**2)
      m.patch(13,fine ? 1 : 3,(t,u) => {
        const w = (u*2-1)*(fine ? .00013 : .009)*(1-.947*t)
        const bend = .009*sin(phase+t*7)*t
        const q = section(PI-side*t*1.084,r-.016*t)
        q.x += side*(.04*sin(PI*t)+bend)
        q.y += w + .053*sin(PI*t)-length*t*t
        q.z += w-.017*t+.026*sin(PI*t+phase)*t
        if (r>.903) q.lerp(tip,t)
        q.lerp(f,1-ease(0,.103,t))
        q.z += w*.189
        return [q,fade(ink,.83+.23*t),bind(r)]
      })
    }
  },fine)
}

function face(rig: Rig, head: Joint) {
  const station = (u: number,t: number) => {
    const a = tau*u
    const c = spline([.031,.129,.148,.136,.108,.094,.085,.093,.091,.014],t)*cos(a)
    const w = spline([.037,.109,.129,.134,.109,.102,.082,.095,.092,.013],t)
    return v(w*sin(a),1.864-.484*t+c*.74,.808+.575*t+c*.674)
  }
  const bit = v(0,1.402,1.276)
  const jaw = rig.socket('jaw',bit,head)
  const chin = rig.joint('mandible',v(0,1.56,1.06),head)
  rig.draw('Blaze, cheekbones and nose','guard hair',m => {
    m.patch(52,49,(u,t) => {
      const x = sin(tau*u), y = cos(tau*u)
      const blaze = ease(.291,.084,abs(x-.037*cos(23*t)))*ease(.07,.85,y)
      const ink = blend(blend(bay,sock,blaze),seal,ease(.639,.861,t))
      return [station(u,t),fade(ink,.95+.181*y),head]
    })
    m.oval(seal,chin,v(0,1.403,1.239),v(.079,.064,.098),14)
    m.oval(0x4e3431,head,v(0,1.388,1.353),v(.081,.048,.068),15)
  })
  const responses = sides.map(k => {
    const name = k>0 ? 'L' : 'R'
    const ear = rig.joint(`ear${name}`,v(.078*k,1.904,.91),head)
    rig.draw(`Listening ear ${name}`,'guard hair',m => {
      m.patch(20,18,(u,t) => {
        const w = .044*(.081+.91*sin(t*PI)**.61), a = tau*u
        const p = ear.at.clone().add(v(.025*k*t+w*sin(a),.168*t,.022*t+.447*w*cos(a)))
        return [p,blend(seal,0xde987a,.63*ease(.181,.981,cos(a))),ear]
      })
    })
    const blink = eye(rig,head,{side:k,type:'hound',centre:v(k*.114,1.791,1.023),
      radius:.025,iris:0x974b25,rim:0x412619,yaw:k*1.169})
    const nostril = rig.joint(`nostril${name}`,v(k*.076,1.477,1.353),head)
    rig.draw(`Flared nostril ${name}`,'nose',m => {
      m.oval(0x1b1414,nostril,nostril.at,v(.026,.034,.028))
      m.pipe(0x503639,nostril,.0089,t => nostril.at.clone().add(
        v(k*(.019-.012*sin(tau*t)),.033*cos(tau*t),.029*sin(tau*t))),22,8)
      m.pipe(0x2e191a,head,.0062,line(v(k*.084,1.384,1.369),v(k*.072,1.462,1.199)))
    })
    rig.draw('Bridle','hide',m => {
      for (const t of [.118,.695]) m.patch(41,4,(u,f) => {
        const p = station(u*.5+(k>0 ? 0 : .5),t+.032*f)
        p.x += .006*k
        return [p,leather,head]
      })
      m.pipe(leather,head,.014,t => v(k*(.117+.032*sin(PI*t)),1.932-.531*t,.904+.371*t),22,7)
      m.pipe(leather,head,.012,line(v(k*.123,1.907,.939),v(k*.066,1.897,.745)),11,8)
    })
    rig.draw('Bit rings and rosettes','brass',m => {
      const q = bit.clone().add(v(k*.108,0,0))
      m.pipe(0xb4ab97,head,.0067,t => q.clone().add(v(0,.039*sin(tau*t),.039*cos(tau*t))),27,8)
      m.pipe(0xb4ab97,head,.009,line(bit,q),8,8)
      const rosette = v(k*.131,1.893,.928)
      m.oval(brass,head,rosette,v(.011,.033,.033))
      for (let i=0; i<13; i++) m.oval(brass,head,rosette.clone().add(
        v(.009*k,.021*sin(i*tau/13),.021*cos(i*tau/13))),v(.004,.004,.004),6)
    })
    return (p: Pose) => {
      blink(p)
      ear.rotation.set(-.259*(p.sleep??0),.33*k*sin(1.8*p.phase),k*.106*cos(p.phase*3.26))
      nostril.scale.y = 1+.11*sin(phaseBreath(p))
    }
  })
  return {jaw,express(p: Pose) {
    for (const sample of responses) sample(p)
    chin.rotation.x = .117*(p.bite??0)
  }}
}

function phaseBreath({phase,walk=0,stride=0}: Pose) {
  return 1.843*phase + .34*walk*sin(stride*tau)
}

function leg(rig: Rig, parent: Joint, k: number, fore: boolean) {
  const label = (fore ? 'fore' : 'hind') + (k>0 ? 'L' : 'R')
  const x = k*.163
  const arm = rig.joint(`upper ${label}`,v(x,1.236,fore ? .551 : -.643))
  const knee = rig.joint(`knee ${label}`,v(x,.832,fore ? .369 : -.389))
  const hock = rig.joint(`hock ${label}`,v(x,.517,fore ? .625 : -.762))
  const fetlock = rig.joint(`fetlock ${label}`,v(x,.174,fore ? .559 : -.702))
  const hoof = rig.joint(`hoof ${label}`,v(x,.061,fore ? .686 : -.576))
  rig.socket(`sole ${label}`,hoof.at.clone().setY(0),hoof)
  const points = [arm,knee,hock,fetlock,hoof].map(b => b.at)
  const ys = points.map(p => p.y), zs = points.map(p => p.z)
  const white = !fore && k>0
  const mark = (t: number) => along([parent,arm,knee,hock,fetlock,hoof],ease(-.083,1.074,t))
  rig.draw(`Cannon and tendons ${label}`,'guard hair',m => {
    m.patch(30,44,(u,t) => {
      const a = tau*u
      const w = spline([.174,.161,.103,.072,.069,.041,.052,.047,.035],t)
      const z = spline(zs,t)+w*(1.19+.076*cos(4*a))*cos(a)
      const ink = blend(bay,seal,ease(.206,.611,t))
      const hair = white ? blend(ink,sock,ease(.68,.712,t+.037*sin(a*3))) : ink
      return [v(x+w*sin(a),spline(ys,t),z),fade(hair,.926+.113*sin(a*3)),mark(t)]
    })
  })
  rig.draw(`Hoof wall ${label}`,'horn',m => {
    const horn = white ? 0xb58763 : 0x493732
    const edge = (a: number,t: number,r=1) => {
      const w = r*(.083-.021*t+.0023*sin(t*41))
      return v(x+w*sin(a),.013+.094*t,hoof.at.z+w*1.37*cos(a)-.036*t)
    }
    m.patch(40,13,(u,t) => [edge(tau*u,t),fade(horn,.741+.236*t+.062*cos(47*tau*u)),hoof])
    // The frog projects out of the recessed sole inside the shoe. Close
    // the coronet too: a raised hoof can be inspected from either side.
    for (const top of [0,1]) m.patch(10,10,(u,t) => {
      const {a,r} = disk(u,top ? t : 1-t)
      const p = edge(a,top,r)
      p.y += (1-r)*(top ? .041 : .015)
      return [p,fade(horn,top ? .807 : .61),hoof]
    })
    for (const k of sides) m.pipe(0x7c6453,hoof,t => .018-.012*t,t =>
      v(x+k*.034*(1-t),.02,hoof.at.z-.073+.105*t),10,7)
  })
  rig.draw(`Iron shoe ${label}`,'brass',m => {
    const shoe = (t: number) => {
      const a = (t-.5)*5.41
      return v(x+.073*sin(a),.013,hoof.at.z+.102*cos(a))
    }
    m.pipe(0x686564,hoof,.013,shoe,45,8)
    for (let j=1; j<=7; j++) m.oval(0xc4bda9,hoof,shoe(j/8),v(.013,.012,.013),6)
  })
  return ({stride=0,walk=0}: Pose) => {
    const beat = stride + (k>0 ? 0 : .5)+(fore ? 0 : .438)
    const f = beat-Math.floor(beat), swing = max(0,(f-.565)/.435)
    const travel = 1.87*(f<.565 ? .2825-f : -.2825*cos(PI*swing))*walk
    const lift = sin(PI*swing)**2*walk
    hoof.position.copy(hoof.at).add(v(0,lift*.149,travel))
    hoof.rotation.x = lift*(.17+.43*cos(PI*swing))
    const where = origin(parent,arm.at)
    where.z += .17*travel
    const ankle = fetlock.at.clone().sub(hoof.at).applyQuaternion(hoof.quaternion).add(hoof.position)
    const bend = ankle.clone().lerp(where,.327)
    bend.z += (fore ? .083 : -.141)*(1-.7*abs(travel))+.119*lift
    hinge(arm,knee,hock,where,bend,v(.127*k,0,fore ? -1 : 1))
    fetlock.position.copy(ankle)
    fetlock.quaternion.copy(hoof.quaternion)
    hock.quaternion.setFromUnitVectors(fetlock.at.clone().sub(hock.at).normalize(),ankle.sub(bend).normalize())
  }
}

export function horse(s: Stage) {
  const rig = new Rig(s,'horse')
  const rump = rig.joint('croup',v(0,1.23,-.579))
  const chest = rig.joint('withers',v(0,1.237,.444),rump)
  const neck = rig.joint('neck',v(0,1.371,.561),chest)
  const head = rig.joint('head',v(0,1.799,.876),neck)
  const dock = rig.joint('dock',v(0,1.387,-.871),rump)
  const switchTip = rig.joint('switch',v(0,.849,-1.128),dock)
  barrel(rig,rump,chest)
  forelock(rig,chest,neck,head)
  const faceRig = face(rig,head)
  const hooves = sides.flatMap(k => [leg(rig,chest,k,true),leg(rig,rump,k,false)])
  groom(rig,'Black switch',[{
    resolution:[23,33],locks:722,
    section(u,t) {
      const a = u*tau, w = spline([.048,.067,.059,.041,.011],t)
      const p = v(w*sin(a),1.387-t*.99,-.901-.261*ease(0,.58,t)+w*cos(a))
      return [p,black,[dock,switchTip,ease(.287,.788,t)]]
    },
    comb(u) { return [v(sin(tau*u),.04,cos(tau*u)),v(0,-1,-.169),.193,.005] },
  }],762,true)
  return rig.mount(faceRig.jaw,2.58,p => {
    const {phase,walk=0,stride=0,turn=0,pitch=0,tail=.286,shake=0,sleep=0} = p
    const beat = tau*stride
    rump.position.y = rump.rest.y + .026*sin(2*beat)*walk
    rump.rotation.z = .041*walk*sin(beat)
    chest.rotation.x = .037*walk*cos(2*beat)
    neck.rotation.set(.316*pitch+.152*sleep+.029*walk*sin(2*beat),.41*turn,0)
    head.rotation.set(.684*pitch+.014*sin(phaseBreath(p)),.59*turn,shake*.086*cos(phase*16))
    dock.rotation.set(tail*.081+.027*sin(phase*1.83),0,tail*.267*sin(phase*2.54))
    switchTip.rotation.z = tail*.246*sin(phase*2.54-1.49)
    faceRig.express(p)
    for (const move of hooves) move(p)
  })
}
