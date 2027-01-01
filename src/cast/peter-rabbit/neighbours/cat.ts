import type { Stage } from '../../../world/stage'
import { eye } from './eyes'
import {
  along, bell, blend, ease, Figure, mix, profile, random, sides, spline, tau, v, type Joint, type Surface,
} from './figure'
import { nose, pelt, sweep, whiskers } from './fur'

const { abs, cos, sin, PI } = Math
const ivory = 0xfffefa, shadow = 0xb0aebe

// Plate 47 leaves the sunlit side almost blank; in the shade are broken
// lavender-grey pencil marks on the haunch and under the ruff.
function white(a: number,t: number, shade: number) {
  const cloud = .5+.5*cos(7*a+4*t)*sin(16*t+.7*sin(5*a))
  const veil = blend(0xf7eee6,shadow,.34+.23*cloud)
  return blend(ivory,veil,shade+.12*cloud)
}

function sitting(fig: Figure, seat: Joint, head: Joint) {
  const back = profile('y',[
    [.018,.033,-.171,-.119],[.049,.148,-.271,.048],[.133,.21,-.343,.115],
    [.261,.217,-.35,.146],[.398,.205,-.297,.207],[.524,.196,-.219,.278],
    [.635,.203,-.135,.33],[.731,.183,-.035,.349],[.799,.158,.053,.362],
    [.873,.12,.14,.38],[.929,.043,.212,.284],
  ])
  const coat: Surface = (u,t) => {
    const a = tau*u, p = back(u,t)
    p.z += .011*bell(cos(a),1,.29)*bell(t,.64,.19)
    const collar = bell(t+.035*sin(3*a),.726,.023)
    const tint = white(a,t,.514-.28*cos(a)+.38*collar)
    return [p,tint,[seat,head,ease(.713,1.04,t)]]
  }
  pelt(fig,'White shoulders and chest',coat,1572,(u,t) => {
    if (t<.136 || t>.92) return
    const a = tau*u, ruff = bell(t,.683,.103)*ease(-.6,.77,cos(a))
    return [v(sin(a),-.24*cos(a),cos(a)),v(.23*sin(a),-1,-.43+.38*ruff),.038+.028*ruff]
  },[74,78])
}

function legs(fig: Figure, seat: Joint, k: number) {
  const hind = profile('y',[
    [.023,.026,-.14,-.05],[.053,.08,-.208,.095],[.138,.112,-.258,.127],
    [.22,.111,-.242,.134],[.297,.092,-.202,.111],[.363,.072,-.163,.071],
    [.407,.027,-.127,-.006],
  ],v(k*.153))
  pelt(fig,'Folded haunches',(u,t) => {
    const a = tau*u, p = hind(u,t)
    const hairs = ease(.85,.96,cos(11*a+32*t+sin(19*t)))*bell(t,.577,.226)
    const tint = blend(white(a,t,.62-.21*cos(a)),0x9b8790,.51*hairs)
    return [p,tint,seat]
  },461,(u,t) => {
    if (t<.151) return
    const a = tau*u
    return [v(sin(a),t-.42,cos(a)),v(0,-1,-.37),.033]
  })
  const arm = profile('y',[
    [.036,.037,.214,.275],[.083,.054,.192,.296],[.176,.051,.178,.289],
    [.291,.055,.172,.284],[.377,.064,.127,.271],[.493,.081,.064,.284],
    [.585,.088,.043,.279],[.666,.062,.064,.237],
  ],v(k*.094))
  pelt(fig,'Straight forelegs',(u,t) => {
    const a = tau*u, p = arm(u,t)
    p.x += k*.014*sin(PI*t)
    return [p,white(a,t,.41-.34*cos(a)+.197*bell(t,.112,.041)),seat]
  },299,(u,t) => {
    const a = tau*u
    return [v(sin(a),.06,cos(a)),v(.137*k,-1,.086),.015+.011*t]
  })
  for (const fore of [true,false]) {
    const p = v(k*(fore ? .094 : .186),0,fore ? .246 : .077)
    const id = (fore ? 'paw' : 'hindPaw')+(k>0 ? 'L' : 'R')
    const foot = fig.joint(id,p,seat)
    const at = (x: number,y: number,z: number) => p.clone().add(v(x,y,z))
    const toe = (j: number) => {
      const x = (j-1.5)*.0288
      return at(x,.028,.061-.306*abs(x))
    }
    fig.draw('Velvet paws','fur',m => {
      m.oval(0xf3edea,foot,at(0,.04,-.001),v(.063,.038,.078),18)
      for (let j=0; j<4; j++) {
        const centre = toe(j)
        const dome = (u: number,t: number) => {
          const span = spline([.69,.953,.994,.973,.851,.017],t)
          return centre.clone().add(v(.022*span*sin(u),.026*span*cos(u),-.043+.081*t))
        }
        m.patch(23,32,(t,u) => {
          const a = tau*u
          return [dome(a,t),white(a,t,.45-.34*cos(a)),foot]
        })
        for (let i=0; i<21; i++) {
          const a = (i/20-.5)*2.57
          m.pipe(i%3 ? 0xfffef6 : 0xcbc2c1,foot,t => .00038*(1-.94*t),
            t => dome(a,.452+.461*t).add(v(.00122*t*sin(a),.0016*sin(PI*t),.0032*t)),8,4)
        }
      }
      if (fore) m.oval(0xf5efea,foot,at(-k*.045,.104,-.021),v(.016,.028,.024),10)
    })
    fig.draw('Rose pads','horn',m => {
      m.oval(0xb76f68,foot,at(0,.012,.003),v(.042,.012,.036),12)
      for (let j=0; j<4; j++) {
        const p = toe(j).setY(.008)
        m.oval(0xd69484,foot,p,v(.015,.008,.021),10)
      }
    })
  }
}

function ear(fig: Figure, head: Joint, k: number) {
  const id = k>0 ? 'L' : 'R'
  const root = head.at.clone().add(v(.128*k,.083,-.012))
  const pinna = fig.joint(`ear${id}`,root,head)
  // The cup tips away from the pond. Both rims turn in, meeting in a
  // small tuft; the shaded pocket at the outside edge is a real fold.
  const surface = (t: number,s: number,back = false) => {
    const w = spline([.075,.074,.06,.041,.021,.0018],t)
    const nick = bell(s,.94,.13)*bell(t,.193,.105)
    const x = w*s+.044*t-.006*nick
    const y = .154*t+.017*s*(1-t)-.006*s*s
    const cup = .051*(1-s*s)*(.84+.22*sin(PI*t))
    const z = .083-.096*t-.021*t*t-(.04*s+cup+(back ? .011 : 0))*(1-t)
    return root.clone().add(v(k*x,y,z))
  }
  fig.draw(`Folded pinna ${id}`,'fur',m => {
    for (const back of [true,false]) m.patch(34,34,(t,u) => {
      const s = u*2-1, rim = ease(.61,.98,abs(s))+.64*ease(.68,.978,t)
      const pink = blend(0xae645e,0xf9c2ac,.66*t+.33*(1-s*s))
      const tint = back ? white(PI*s,t,.44) : blend(pink,ivory,rim)
      return [surface(t,s,back),tint,pinna]
    })
    for (const sign of sides) {
      m.pipe(t => blend(0xd4bfba,ivory,t),pinna,t => .011*(1-.884*t),
        t => surface(t,sign),33,10)
      if (sign<0) continue
      m.pipe(0xe2aa97,pinna,t => .009*(1-.934*t),
        t => surface(.073+.459*t,.62-.24*sin(t*PI)),21,8)
    }
    const rng = random(4281+k)
    for (let i=0; i<145; i++) {
      const t = rng()*.854, side = i%2 ? 1 : -1
      const p = surface(t,side*(.8+.19*rng()))
      const h = .018+rng()*.024
      m.pipe(i%6 ? ivory : 0xc4abb1,pinna,f => .000611*(1-.96*f),
        f => p.clone().add(v(-side*k*h*.69*f,h*f,.009*sin(PI*f))),7,4)
    }
  })
}

function muzzle(fig: Figure, head: Joint, k: number) {
  const pad = (t: number,a: number) => {
    const w = spline([.038,.056,.059,.051,.038,.002],t)
    const x = .059-.029*t+w*sin(a)
    return head.at.clone().add(v(k*x,-.066+w*.721*cos(a),.093+.096*t))
  }
  pelt(fig,'Whisker pads',(u,t) => [pad(t,tau*u),white(u*tau,t,.27),head],118,
    u => [v(k*sin(tau*u),cos(tau*u),.44),v(k,-.13,-.324),.012],[28,32])
  whiskers(fig,head,k,.214,(row,j) => pad(.502+.071*j+.022*(row%2),1.323+.189*row))
  fig.draw('Lip line and eyebrows','fur',m => {
    m.pipe(0x6a433d,head,t => .0011+.00134*sin(PI*t),
      t => head.at.clone().add(v(k*.079*t,-.082-.015*sin(PI*t),.186-.031*t*t)),22,7)
    for (let i=0; i<9; i++) {
      const start = head.at.clone().add(v(k*(.069+.0042*i),.065,.123-.0022*i))
      m.pipe(i%3 ? ivory : 0x8d7260,head,t => .00075*(1-.94*t),t =>
        start.clone().add(v(k*.129*t,.095*t-.069*t*t,.036*t-.071*t*t)),17,5)
    }
  })
}

function face(fig: Figure, head: Joint) {
  const q = (x: number,y: number,z: number) => head.at.clone().add(v(x,y,z))
  const skull = profile('z',[
    [-.187,.004,-.019,.012],[-.158,.107,-.085,.073],[-.108,.164,-.13,.134],
    [-.047,.184,-.148,.167],[.024,.191,-.152,.157],[.075,.171,-.143,.131],
    [.113,.143,-.123,.102],[.135,.11,-.101,.063],[.151,.081,-.088,.037],
    [.159,.042,-.071,-.006],[.165,.005,-.056,-.034],
  ],head.at)
  const eyes = sides.map(k => q(k*.077,.019,.141))
  const well = (p: ReturnType<typeof v>) => Math.min(p.distanceTo(eyes[0]),p.distanceTo(eyes[1]))
  pelt(fig,'Brow and cheeks',(u,t) => {
    const p = skull(u,t), a = tau*u
    const orbit = ease(.05,.019,well(p))
    p.z -= .021*orbit
    p.x += sin(a)*.011*bell(cos(a),-.36,.27)*bell(t,.462,.142)
    const tint = blend(white(a,t,.36-.29*cos(a)),0x947172,.63*orbit)
    return [p,tint,head]
  },974,(u,t,p) => {
    if (well(p)<.052 || t>.814) return
    const a = tau*u, fringe = bell(t,.422,.206)*bell(cos(a),-.46,.48)
    return [v(sin(a),cos(a),2.14*(t-.36)),v(.392*sin(a),-.29,-1),.017+.026*fringe]
  },[66,76])
  const bridge = profile('z',[
    [.116,.043,-.08,.063],[.139,.038,-.079,.043],[.163,.036,-.082,.003],
    [.18,.031,-.079,-.022],[.187,.008,-.073,-.034],
  ],head.at)
  fig.draw('Nasal bridge and chin','fur',m => {
    m.patch(26,30,(t,u) => [bridge(u,t),white(tau*u,t,.16),head])
    m.oval(0xfff8f0,head,q(0,-.101,.117),v(.076,.038,.065),19)
    m.pipe(0x87544c,head,.00147,t => q(0,-.043-.042*t,.19-.005*t),16,8)
  })
  nose(fig,head,q(0,-.041,.177),v(.038,.02,.023),true)
  const mouth = fig.socket('mouth',q(0,-.082,.186),head)
  const lids = sides.map((k,i) => {
    ear(fig,head,k)
    muzzle(fig,head,k)
    return eye(fig,head,'cat',k,eyes[i],.264,.035,0x9baa57,0xebcec2)
  })
  return {mouth,lids}
}

function brush(fig: Figure, seat: Joint) {
  const points = [
    v(0,.211,-.269),v(.047,.131,-.354),v(.159,.077,-.381),v(.277,.063,-.418),
    v(.425,.06,-.434),v(.56,.066,-.441),v(.658,.075,-.43),v(.738,.097,-.406),
    v(.807,.128,-.375),v(.852,.176,-.349),v(.877,.218,-.325),
  ]
  const base = fig.joint('tail',points[0],seat)
  const first = fig.joint('tail flexion',points[6],base)
  const last = fig.joint('tail curl',points[8],first)
  const tuft = fig.joint('tail tuft',points[9],last)
  const tip = fig.socket('tailTip',points[10],tuft)
  const line = sweep(points,v(0,1))
  const skin = [base,base,base,base,base,base,base,first,last,tuft,tuft]
  pelt(fig,'The tip of her tail',(u,t) => {
    const {centre,normal} = line(u,t)
    const r = spline([.059,.057,.053,.048,.045,.044,.04,.034,.03,.024,.00038],t)
    return [centre.addScaledVector(normal,r),white(tau*u,t,.47-.41*normal.y),along(skin,t)]
  },618,(u,t,p) => {
    if (p.y<.033) return
    const {normal,along} = line(u,t)
    return [normal,along,mix(.029,.015,ease(.68,.979,t))]
  },[96,38])
  return {tip, flick(tail: number) {
    first.rotation.z = .218*tail
    last.rotation.set(.16*tail,.27*tail,.421*tail)
    tuft.rotation.set(-.331*tail,.248*tail,.363*tail)
  }}
}

export function cat(s: Stage) {
  const fig = new Figure(s,'cat')
  const seat = fig.joint('haunch',v(0,.267,-.128))
  const head = fig.joint('head',v(0,.869,.315),seat)
  sitting(fig,seat,head)
  for (const k of sides) legs(fig,seat,k)
  const {mouth,lids} = face(fig,head)
  const tail = brush(fig,seat)
  return fig.mount(head,mouth,tail.tip,1.45,p => {
    // No clock at all on this animal, not even breathing. In particular
    // neither the line of sight nor the long resting tail follows a fish.
    head.rotation.set(p.pitch ?? .55,p.turn ?? 0,-.024,'YXZ')
    for (const close of lids) close(p.blink)
    tail.flick(p.tail ?? 0)
  })
}
