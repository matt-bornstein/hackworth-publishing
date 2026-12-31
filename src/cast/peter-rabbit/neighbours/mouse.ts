import { Quaternion } from 'three'
import type { Stage } from '../../../world/stage'
import type { NeighbourPose } from '../neighbours'
import { eye } from './eyes'
import {
  along, bell, blend, disk, ease, fade, Figure, hinge, mix, origin, profile, random, sides, spline,
  step, tau, v, type Anchor, type Joint,
} from './figure'
import { nose, pelt, sweep, whiskers } from './fur'

const { abs, cos, sin, PI } = Math
const biscuit = 0xc99557, russet = 0x916139, flax = 0xffefd1, pink = 0xdd9981

function coat(fig: Figure, hips: Joint, head: Joint) {
  const body = profile('y',[
    [.016,.002,-.016,-.012],[.028,.036,-.048,.016],[.052,.049,-.057,.044],
    [.079,.049,-.048,.056],[.103,.044,-.028,.065],[.125,.038,0,.068],
    [.139,.035,.01,.07],[.155,.02,.028,.063],[.163,.002,.041,.045],
  ])
  pelt(fig,'Nut-brown mantle and white belly',(u,t) => {
    const a = tau*u, belly = ease(.267,.632,cos(a)+.037*sin(42*a+24*t))
    const shade = blend(russet,biscuit,.69+.33*cos(a)+.085*cos(18*t+7*a))
    const nape = .347*bell(t,.695,.177)*ease(.41,-.256,cos(a))
    return [body(u,t),blend(shade,flax,belly+nape),[hips,head,ease(.616,.989,t)]]
  },872,(u,t) => {
    if (t>.857) return
    const a = tau*u
    return [v(sin(a),t-.47-.32*cos(a),cos(a)),v(.16*sin(a),-1,-.53),.009+.004*sin(PI*t)]
  },[53,58])
}

function ear(fig: Figure, head: Joint, k: number) {
  const id = k>0 ? 'L' : 'R'
  const ear = fig.joint(`ear${id}`,head.at.clone().add(v(.026*k,.014,-.007)),head)
  const rim = fig.joint(`earTip${id}`,ear.at.clone().add(v(.01*k,.015,-.004)),ear)
  const at = (a: number,r: number,back = false) => {
    const notch = k<0 ? bell(a,.92,.096)*r**6 : 0
    const x = r*sin(a)*(.024-.0034*notch), y = r*cos(a)*(.027-.0041*notch)
    const cup = back ? -.0078 : -.0057+.0034*r*r+.0021*bell(r,.777,.118)
    const p = ear.at.clone().add(v(k*(.012+x+.21*y),.017+y-.002*sin(a)*r,
      -.002+cup-.54*x-.212*y))
    return {p,bind:[ear,rim,ease(-.011,.018,y)] as Anchor}
  }
  fig.draw(`Rose concha ${id}`,'horn',m => {
    for (const back of [true,false]) m.patch(32,32,(u,t) => {
      const {r,a} = disk(u,t), {p,bind} = at(a,r,back)
      const vein = bell(sin(7*a+4*r),0,.29)
      const tint = blend(0xb5675c,0xffceab,.8*r-.12*vein+.18*cos(a))
      return [p,back ? biscuit : blend(tint,flax,ease(.817,1,r)),bind]
    })
    m.patch(128,3,(u,t) => {
      const {p,bind} = at(tau*u,1)
      return [p.lerp(at(tau*u,1,true).p,t),blend(flax,biscuit,t),bind]
    })
    m.pipe(0xd5a16e,t => at(tau*t,1).bind,.00236,t => at(tau*t,.993).p,56,9)
    for (let j=0; j<3; j++) {
      const vein = (t: number) => at(2.69-(1.33+.56*j)*t,.3+.584*t)
      m.pipe(0xc37163,t => vein(t).bind,t => .00042-.000376*t,t => vein(t).p,16,4)
    }
  })
  fig.draw(`Fringed ear ${id}`,'fur',m => {
    const rng = random(172+k)
    for (let i=0; i<155; i++) {
      const a = tau*(i+rng())/155, {p,bind} = at(a,.967)
      const l = .002+.0037*rng()
      m.pipe(i%4 ? flax : russet,bind,t => .00029-.000277*t,t =>
        p.clone().add(v(k*l*t*sin(a),l*t*cos(a),.0026*sin(PI*t))),6,4)
    }
  })
  return ({steps=0,walk=0,turn=0}: NeighbourPose) => {
    const step = walk*sin(tau*steps+k)
    ear.rotation.set(-.122*step,.113*turn,.076*step-.043*k)
    rim.rotation.x = .159*step-.067*turn*k
  }
}

/** The flat scar where the seed parted from its pod sits in a shallow
 * furrow. The mouth holds the opposite side, between the incisor tips. */
function seed(fig: Figure, head: Joint) {
  const pea = fig.joint('pea',head.at.clone().add(v(0,-.026,.079)),head)
  const skin = (a: number,r: number,k: number) => {
    const arc = sin(PI*r/2), x = arc*sin(a), y = arc*cos(a), z = k*cos(PI*r/2)
    const seam = bell(x+.21*y,0,.077)
    const dimple = bell(x,.229,.217)*bell(y,.23,.147)*ease(.466,.911,z)
    const p = pea.at.clone().add(v(.022*x,.022*y,.0225*(z-.12*dimple-.017*seam)))
    const gold = .44+.119*sin(14*y+7*x)+.24*y+.143*cos(6*x-5*z)
    const tint = blend(0x688430,0xd4de60,gold)
    return {p, ink:fade(tint,1-.27*dimple-.096*seam)}
  }
  fig.draw('The large pea','scale',m => {
    for (const k of sides) m.patch(38,38,(u,t) => {
      const {a,r} = disk(u,t)
      const {p,ink} = skin(a,r,k)
      return [p,ink,pea]
    })
    const scar = (t: number) => skin(.79+.438*cos(tau*t),.22+.067*sin(tau*t),1).p
    m.pipe(0xe6d085,pea,.000736,scar,24,7)
    m.pipe(0x9a7a35,pea,.00049,t => skin(.42+.7*t,.215,1).p,12,5)
    m.pipe(0xf5edac,pea,t => .00016+.00042*sin(PI*t),t => skin(-.882+.613*t,.334,1).p,19,6)
  })
  return (amount: number) => {
    // Withdraw into the muzzle when empty. Never leave a collapsed normal
    // matrix or a second seed at the doorstep on a reverse seek.
    pea.position.copy(pea.rest)
    pea.position.z -= .038*(1-amount)
    pea.position.y += .021*(1-amount)
    pea.scale.setScalar(Math.max(.001,amount))
  }
}

function snout(fig: Figure, head: Joint) {
  const point = (x: number,y: number,z: number) => head.at.clone().add(v(x,y,z))
  const face = profile('z',[
    [-.041,.001,-.004,.003],[-.033,.025,-.024,.023],[-.015,.038,-.033,.034],
    [.003,.039,-.033,.037],[.023,.033,-.026,.032],[.037,.028,-.021,.022],
    [.049,.021,-.014,.011],[.06,.013,-.009,.008],[.068,.002,-.004,.005],
  ],head.at)
  const centres = sides.map(k => point(.0287*k,.011,.0287))
  const distance = (p: ReturnType<typeof v>) => Math.min(...centres.map(e => e.distanceTo(p)))
  pelt(fig,'Grey brows and tapering muzzle',(u,t) => {
    const a = tau*u, p = face(u,t)
    const socket = ease(.013,.004,distance(p))
    p.x -= .0028*socket*sin(a)
    p.z -= .002*socket
    const silver = .741*bell(cos(a),.59,.211)*bell(t,.559,.21)
    const stripe = ease(.39,-.186,cos(a))*ease(.146,.36,t)
    return [p,blend(biscuit,flax,silver+stripe+.11*sin(t*27+7*a)),head]
  },534,(u,t,p) => {
    if (distance(p)<.0122) return
    const a = tau*u
    return [v(sin(a),cos(a),t-.24),v(.24*sin(a),-.321,-1),mix(.009,.0026,ease(.44,.841,t))]
  },[52,64])

  const lower = fig.joint('mandible',point(0,-.011,.022),head)
  const mouth = fig.socket('mouth',point(0,-.012,.0615),head)
  const chin = profile('z',[
    [.019,.019,-.023,-.01],[.035,.021,-.023,-.011],[.052,.014,-.019,-.01],
    [.061,.006,-.016,-.011],
  ],head.at)
  fig.draw('Chin','fur',m => m.patch(23,26,(t,u) => [chin(u,t),flax,lower]))
  fig.draw('Lips and paired incisors','horn',m => {
    for (const k of sides) {
      m.pipe(0x7a4631,head,.00076,t => point(k*.011*t,-.008-.003*sin(PI*t),.063-.01*t),14)
      for (const jaw of [head,lower]) m.patch(12,10,(u,t) => {
        const x = k*.0024+.00236*cos(tau*u), z = .0615+.00149*sin(tau*u)-.002*(1-t)**2
        return [point(x,jaw===head ? -.006-.006*t : -.016+.0068*t,z),blend(0xd69852,0xffefb6,t),jaw]
      })
    }
  })
  nose(fig,head,point(0,0,.065),v(.0078,.0053,.006),false)
  const expressions = sides.map((k,i) => {
    const blink = eye(fig,head,'mouse',k,centres[i],.892,.0078,0x6c402b,0xba835e)
    const listen = ear(fig,head,k)
    whiskers(fig,head,k,.062,(row,j) =>
      face(k*(.232+.032*row),.701+.038*j+.012*(row%2)))
    return (p: NeighbourPose) => { blink(p.blink); listen(p) }
  })
  const carry = seed(fig,head)
  return { mouth, move(p: NeighbourPose) {
    const {pea=0,call=0} = p
    carry(pea)
    lower.rotation.x = mix(.334*call,.532,pea)
    for (const move of expressions) move(p)
  }}
}

function leg(fig: Figure, hips: Joint, k: number, fore: boolean) {
  const mark = (fore ? 'fore' : 'hind')+(k>0 ? 'L' : 'R')
  const upper = fig.joint(`upper ${mark}`,fore ? v(.032*k,.111,.041) : v(.032*k,.061,-.012))
  const bend = fig.joint(`bend ${mark}`,fore ? v(.037*k,.078,.027) : v(.047*k,.035,.021))
  const paw = fig.joint(`paw ${mark}`,fore ? v(.025*k,.082,.074) : v(.033*k,.006,-.023))
  const sole = paw.at.clone()
  sole.y -= .006
  fig.socket(`sole ${mark}`,sole,paw)
  const axis = sweep([upper.at,bend.at,paw.at],v(1))
  const radius = fore ? [.011,.012,.009,.006,.005] : [.02,.027,.024,.012,.0053]
  pelt(fig,fore ? 'Forearms' : 'Round haunches',(u,t) => {
    const {centre,normal} = axis(u,t)
    const bind: Anchor = t<.68 ? [upper,bend,ease(.281,.68,t)] : [bend,paw,ease(.72,1,t)]
    return [centre.addScaledVector(normal,spline(radius,t)),blend(biscuit,flax,.32+.59*t),bind]
  },fore ? 119 : 219,(u,t) => {
    if (t>.682) return
    const {normal,along} = axis(u,t)
    return [normal,along,(fore ? .0051 : .0091)*(1-.59*t)]
  },[34,24])
  fig.draw('Bare feet and fingers','horn',m => {
    const width = fore ? .0087 : .0114
    m.oval(pink,paw,paw.at,v(width,.006,fore ? .01 : .016),12)
    const n = fore ? 4 : 5
    for (let i=0; i<n; i++) {
      const q = 2*i/(n-1)-1
      const l = (fore ? .023 : .034)*(1-.29*abs(q))
      const toe = (t: number) => paw.at.clone().add(v(q*width*(.39+.732*t),
        -.0027*t+.0011*sin(t*PI*2),.002+l*t))
      m.pipe(t => fade(pink,.94+.071*cos(t*PI*6)),paw,
        t => .00251-.00136*t+.00023*sin(17*t),toe,18,8)
      m.pipe(t => blend(0xbb8763,0xffebc4,t),paw,t => .00136-.00127*t,
        t => toe(.966+.19*t).add(v(0,-.00342*t*t,0)),8,6)
    }
  })
  return ({walk=0,steps=0}: NeighbourPose) => {
    const {travel,lift} = step(steps+(k>0 ? 0 : .5)+(fore ? .5 : 0))
    const contact = v(k*(fore ? .029 : .033),.006+.019*lift,(fore ? .079 : -.036)+.135*travel)
    const target = paw.at.clone().lerp(contact,walk)
    hinge(upper,bend,paw,origin(hips,upper.at),target,v(k*.414,fore ? -.174 : .13,fore ? -1 : 1))
    paw.rotation.set(fore ? -.28*(1-walk) : 0,.11*k,0)
  }
}

function tail(fig: Figure, hips: Joint) {
  const points = [v(0,.049,-.041),v(.009,.037,-.074),v(.018,.021,-.111),
    v(.035,.024,-.148),v(.053,.05,-.187),v(.052,.079,-.219),v(.039,.091,-.258),v(.012,.087,-.288)]
  const bones: Joint[] = []
  points.forEach((p,i) => bones.push(fig.joint(i ? `tail ${i}` : 'tail',p,bones.at(-1) ?? hips)))
  const line = sweep(points,v(0,1))
  const tip = fig.socket('tailTip',points[7],bones[7])
  const at = (u: number,t: number) => {
    const {centre,normal} = line(u,t)
    const radius = (.00428-.00402*t)*(1+.059*sin(83*t*tau))
    return centre.addScaledVector(normal,radius)
  }
  fig.draw('Ringed pink tail','horn',m => {
    m.patch(332,15,(t,u) => {
      const tint = blend(0xbb7750,0xf1c3a1,.37+.45*t+.17*cos(tau*u))
      return [at(u,t),fade(tint,.92+.147*cos(83*t*tau)),along(bones,t)]
    })
    const rng = random(1709)
    for (let i=0; i<374; i++) {
      const u = rng(), t = rng()*.972
      const {normal,along:flow} = line(u,t)
      m.pipe(0xdeb688,along(bones,t),f => .000123-.000115*f,f =>
        at(u,t).addScaledVector(normal,.00119*f).addScaledVector(flow,.003*f),5,4)
    }
  })
  return {tip, move({walk=0,steps=0,tail=0}: NeighbourPose) {
    bones[0].quaternion.copy(hips.quaternion).invert()
    for (let i=1; i<bones.length; i++) {
      const a = .078*walk*sin(steps*tau-.647*i)
      bones[i].rotation.set(.075*tail,a+.028*tail,0)
    }
  }}
}

export function mouse(s: Stage) {
  const fig = new Figure(s,'mouse')
  const hips = fig.joint('hips',v(0,.064,0))
  const head = fig.joint('head',v(0,.15,.044),hips)
  coat(fig,hips,head)
  const face = snout(fig,head)
  const feet = sides.flatMap(k => [leg(fig,hips,k,true),leg(fig,hips,k,false)])
  const train = tail(fig,hips)
  const cancel = new Quaternion()
  return fig.mount(head,face.mouth,train.tip,.42,p => {
    const {walk=0,steps=0,turn=0,pitch=-.21*(1-walk)} = p
    hips.position.y = hips.at.y+.0047*walk*sin(tau*2*steps)
    hips.rotation.set(.919*walk,.066*walk*sin(tau*steps),0)
    // Lower onto all fours without tilting the pea into the doorstep.
    head.rotation.set(pitch,turn,0,'YXZ')
    head.quaternion.premultiply(cancel.copy(hips.quaternion).invert())
    face.move(p)
    for (const move of feet) move(p)
    train.move(p)
  })
}
