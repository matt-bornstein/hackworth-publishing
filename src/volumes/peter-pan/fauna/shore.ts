import type { Stage } from '../../../world/stage'
import { along, blend, ease, fade, mix, random, Rig, sides, spline, tau, v, type Joint } from './armature'
import { eye } from './eyes'
import type { Pose } from './index'
import { scute, type Hide } from './scutes'

const { abs, sin, cos, max, PI } = Math

const slate = 0x566b78, chin = 0xd6d7c9
function jaws(rig: Rig, head: Joint) {
  const pivot = rig.joint('mandible',v(0,.224,1.121),head)
  const jaw = rig.socket('jaw',v(0,.169,1.4),pivot)
  rig.draw('Chin and dental bands','moist',m => {
    m.oval(chin,pivot,v(0,.171,1.219),v(.152,.068,.207),18)
    for (const k of sides) {
      const bind = k>0 ? head : pivot
      const lip = (t: number) => v(.146*sin((t-.5)*PI),.176+k*.014+.022*cos(tau*t),1.142+.263*sin(PI*t))
      m.pipe(0x955e5b,bind,.021,lip,37,7)
      m.patch(22,11,(u,t) => {
        const p = lip(u)
        p.z = mix(p.z,1.099,t)
        p.y += k*.019*sin(PI*t)
        return [p,fade(0x703c37,1-.52*t),bind]
      })
    }
  })
  rig.draw('Three ranks of cutting teeth','horn',m => {
    for (const k of sides) for (let row=0; row<3; row++) for (let i=0; i<23; i++) {
      const f = (i+.235+.469*(row%2))/23
      const x = .146*sin((f-.5)*PI), y = .176+k*.014+.022*cos(tau*f)
      const z = 1.15+.263*sin(PI*f)-row*.019
      m.patch(8,6,(u,t) => {
        const edge = (1-.974*t)*(.997+.104*cos(t*15.416))
        const p = v(x+.011*edge*cos(tau*u),y-k*t*.039,z+.005*edge*sin(tau*u)-.013*t*t)
        return [p,blend(0xb9956c,0xefe5bf,t),k>0 ? head : pivot]
      })
    }
  })
  return {jaw,bite(amount: number) { pivot.rotation.x = .513*amount }}
}

export function shark(s: Stage) {
  const rig = new Rig(s,'shark')
  const trunk = rig.joint('barrel',v(0,.352,.108))
  const head = rig.joint('head',v(0,.354,.824),trunk)
  const tail1 = rig.joint('caudal 1',v(0,.368,-.394),trunk)
  const tail2 = rig.joint('caudal 2',v(0,.383,-.893),tail1)
  const tail = rig.joint('peduncle',v(0,.401,-1.313),tail2)
  const fin = rig.joint('upper lobe',v(0,.791,-1.554),tail)
  const tip = v(0,1.336,-1.921)
  rig.socket('tailTip',tip,fin)
  const stroke = [tail,tail2,tail1,trunk,trunk,head,head]
  const side = (a: number,t: number,extra=0) => {
    const beam = spline([.064,.093,.154,.212,.268,.28,.266,.234,.188,.126,.005],t)
    const girth = spline([.067,.105,.159,.211,.276,.314,.312,.292,.207,.112,.006],t)
    const centre = spline([.401,.371,.345,.357,.392,.369],t)
    return v((beam+extra)*sin(a),centre+(girth+extra)*cos(a),-1.348+t*2.986)
  }
  rig.draw('Mackerel-blue countershading','hide',m => {
    m.patch(52,73,(u,t) => {
      const a = tau*u, dark = ease(-.537,-.16,cos(a)+.047*sin(34*t+2*a))
      const pigment = blend(chin,slate,dark)
      return [side(a,t),fade(pigment,1-.168*cos(a)+.061*sin(43*u+t*77)),along(stroke,t)]
    })
    for (const k of sides) {
      for (let i=0; i<5; i++) {
        const gill = (t: number) => side(k*(1.296+.68*t),.734-i*.018+.016*sin(PI*t),.005)
        m.pipe(0x32232a,head,t=>.0037+.0069*sin(PI*t),gill,19,7)
        m.pipe(slate,head,t=>.004+.013*sin(PI*t),t => gill(t).add(v(.003*k,0,.014)),19,7)
      }
      m.pipe(0x8799a0,t => along(stroke,t*.69),.0027,t => side(k*1.545,t*.69,.0018),58,5)
    }
  })
  rig.draw('Falcate dorsal fins','horn',m => {
    for (const second of [false,true]) {
      const root = second ? tail2 : trunk, scale = second ? .289 : 1
      m.patch(23,24,(u,t) => {
        const a = tau*u, w = scale*(1-.984*t**.81)
        const p = v(.048*sin(a)*w,(second ? .492 : .604)+scale*.288*t,
          (second ? -.891 : .021)+w*.296*cos(a)-t*scale*.314)
        return [p,blend(slate,0x354457,t),root]
      })
    }
  })
  const fins = sides.map(k => {
    const wing = rig.joint(k>0 ? 'pectoralL' : 'pectoralR',v(k*.183,.239,.617),trunk)
    rig.draw('Pectoral and pelvic fins','hide',m => {
      for (const pelvic of [false,true]) {
        const scale = pelvic ? .309 : 1
        m.patch(26,22,(u,t) => {
          const a = tau*u, w = (1-.973*t**.984)*scale
          const p = v(k*(.167+.567*t*scale),.244-.081*t+.033*sin(a)*w,
            (pelvic ? -.511 : .576)+.262*cos(a)*w-.48*t*scale)
          return [p,blend(slate,chin,ease(.27,-.31,sin(a))),pelvic ? tail1 : wing]
        })
      }
    })
    const blink = eye(rig,head,{side:k,centre:v(.169*k,.388,1.183),yaw:1.233*k,
      radius:.026,iris:0x273033,rim:0x445159,type:'bird'})
    return (p: Pose) => {
      wing.rotation.z = k*(.063*sin(p.phase*3.03)-.166*(p.swim??0))
      blink(p)
    }
  })
  rig.draw('Asymmetric caudal lobes','horn',m => {
    for (const k of sides) {
      const length = k>0 ? .935 : .401
      m.patch(26,31,(u,t) => {
        const w = spline([.127,.148,.108,.071,.049,.029,.0001],t)
        const notch = .042*ease(.2,-.86,cos(tau*u))*Math.exp(-(((t-.79)/.026)**2))
        const z = k>0 ? mix(-1.313,tip.z,t) : -1.313-.44*t
        const p = v(w*.214*sin(tau*u),.401+k*t*length,z+w*cos(tau*u)+notch)
        return [p,blend(slate,0x293645,t),k>0 ? [tail,fin,ease(.188,.648,t)] : tail]
      })
    }
  })
  const mouth = jaws(rig,head)
  return rig.mount(mouth.jaw,2.54,p => {
    const {phase,swim=0,tail:lash=.59,turn=0,pitch=0,bite=0} = p
    const wave = 4.62*phase, weight = swim*(.69+.31*lash)
    trunk.rotation.z = .038*weight*cos(wave)
    tail1.rotation.y = .22*weight*sin(wave)
    tail2.rotation.y = .281*weight*sin(wave-1.31)
    tail.rotation.y = .358*weight*sin(wave-2.32)
    fin.rotation.z = .156*weight*sin(wave-2.63)
    head.rotation.set(pitch,turn+.089*weight*sin(wave+1.27),0)
    for (const sample of fins) sample(p)
    mouth.bite(bite)
  })
}

const tortoise = 0x726037, amber = 0xb4964f

function shell(rig: Rig, trunk: Joint) {
  // Five vertebrals, four pairs of costals, a continuous lighter border.
  // Both the growth grooves and the yellow rays follow each separate shield.
  const at = (x: number,z: number,h=0) => {
    const spread = Math.sqrt(max(.0001,1-z*z))
    const height = spread*Math.sqrt(max(.0001,1-x*x))
    return v(x*.291*spread*(1+.133*z),.125+.191*height+h,z*.368)
  }
  rig.draw('Plastron and shell','horn',m => {
    m.oval(0xbb9f63,trunk,v(0,.102,0),v(.291,.102,.361),24)
    m.patch(36,42,(u,t) => [at(2*u-1,1.993*t-.9965),0x423724,trunk])
    const rng = random(7115)
    for (const side of [-1,0,1]) {
      const n = side ? 4 : 5
      for (let i=0; i<n; i++) {
        const ink = blend(tortoise,amber,rng()*.4)
        m.patch(19,17,(u,t) => {
          const a = 2*u-1, b = 2*t-1, r = max(abs(a),abs(b))
          const z = -.933+1.866*(i+.016+.968*t)/n
          const w = .323+.051*cos(5*PI*z)
          const x = side ? side*(w+.009+(.921-w)*u) : w*a
          const ray = .6+.4*sin(Math.atan2(a,b)*19+r*3)
          const ridge = .015+.006*cos(31*r+ray)+.004*ray
          const colour = fade(ink,.72+.303*ray+.15*cos(41*r+.33*ray))
          return [at(x,z,.002+ridge*(1-ease(.61,1,r))),colour,trunk]
        })
      }
    }
    for (let j=0; j<26; j++) m.patch(10,9,(u,t) => {
      const a = tau*(j+.03+.94*u)/26
      const r = .901+.112*t
      const p = v(.293*r*sin(a)*(1+.133*cos(a)),.126+.082*(1-t)**.628,.368*r*cos(a))
      return [p,blend(tortoise,amber,.43*t),trunk]
    })
  })
}

function paddle(rig: Rig, trunk: Joint, k: number, front: boolean) {
  const id = (front ? 'fore' : 'hind')+(k>0 ? 'L' : 'R')
  const start = v(k*(front ? .213 : .161),.116,front ? .192 : -.204)
  const end = v(k*(front ? .507 : .119),.016,front ? .014 : -.477)
  const arm = rig.joint(`flipper ${id}`,start,trunk)
  const palm = rig.joint(`scoop ${id}`,start.clone().lerp(end,.561),arm)
  rig.socket(`paddle ${id}`,end,palm)
  const chart: Hide = (u,t,h) => {
    const a = tau*u, w = .021+.069*max(0,sin(PI*t))**.514
    const p = start.clone().lerp(end,t)
    p.y += (w*.265+h)*cos(a)
    p.x += k*(front ? w*.51 : w)*sin(a)+k*.044*sin(PI*t)
    p.z += (front ? w : .27*w)*sin(a)-.017*sin(PI*t)
    return [p,blend(tortoise,amber,.57*t),[arm,palm,ease(.389,.765,t)]]
  }
  rig.draw('Scaly flippers','hide',m => {
    m.patch(21,24,(u,t) => chart(u,t,0))
    for (let i=0; i<9; i++) for (let j=0; j<8; j++)
      scute(m,chart,(j+.5)/8,(i+.5)/9,.058,.049,.0049,0,i*31+j,5)
  })
  return ({phase,walk=0,stride=0,swim=0,crouch=0}: Pose) => {
    const beat = stride*tau + (k>0 ? 0 : PI)+(front ? 0 : PI)
    const dig = walk*(.498+.502*crouch)
    const raise = max(0,sin(beat))
    arm.rotation.set(front ? 0 : .371*dig*raise,k*dig*(front ? .37 : .74)*cos(beat),
      k*(swim*.78*sin(phase*4.12)+.18*dig*raise))
    palm.rotation.set(front ? 0 : -.26*dig*cos(beat),k*dig*.3*sin(beat),k*.397*swim*cos(phase*4.12))
  }
}

export function turtle(s: Stage) {
  const rig = new Rig(s,'turtle'), trunk = rig.joint('shield',v(0,.132,0))
  shell(rig,trunk)
  const head = rig.joint('head',v(0,.156,.304),trunk)
  const chin = rig.joint('mandible',v(0,.162,.401),head)
  const jaw = rig.socket('jaw',v(0,.169,.498),chin)
  const legs = sides.flatMap(k => [paddle(rig,trunk,k,true),paddle(rig,trunk,k,false)])
  const eyes = sides.map(k => eye(rig,head,{side:k,centre:v(k*.064,.211,.449),yaw:k*.927,
    radius:.0147,iris:0x805722,rim:0x877241,type:'reptile'}))
  rig.draw('Turtle neck and jaws','hide',m => {
    const chart: Hide = (u,t,h) => {
      const a = tau*u, r = .058+.027*sin(PI*t)-.047*t**6+h
      const p = v(r*sin(a),.166+.7*r*cos(a)+.033*sin(PI*t),.264+.231*t)
      return [p,blend(0xb49859,tortoise,.33+.26*cos(a)),[trunk,head,ease(.024,.311,t)]]
    }
    m.patch(29,25,(u,t) => chart(u,t,0))
    for (let j=0; j<11; j++) for (let i=0; i<7; i++)
      scute(m,chart,(j+.5)/11,(i+.5)/7,.042,.064,.004,0,j+i*19)
    m.oval(0xbb9a61,chin,v(0,.151,.439),v(.057,.024,.063),13)
    m.oval(0xcab073,head,v(0,.18,.472),v(.048,.019,.037),12)
  })
  return rig.mount(jaw,.66,p => {
    const {walk=0,stride=0,crouch=0,turn=0,pitch=0,bite=0} = p
    trunk.position.y = trunk.rest.y-.011*crouch+.014*walk*abs(sin(tau*stride))
    head.rotation.set(pitch+.12*crouch,turn+.107*walk*sin(tau*stride),0)
    chin.rotation.x = bite*.434
    for (const move of legs) move(p)
    for (const sample of eyes) sample(p)
  })
}
