import { Quaternion, type Vector3 } from 'three'
import type { Stage } from '../../../world/stage'
import type { Neighbour } from '../neighbours'
import { eye } from './eyes'
import { feet } from './feet'
import { bell, blend, ease, fade, Figure, profile, random, sides, tau, v, type Anchor, type Joint } from './figure'
import { train, wing } from './flight'

const { abs, cos, sin, PI, max } = Math
type Songbird = Extract<Neighbour, 'robin'|'sparrow'|'blackbird'>

// From vent to crown. The robin is all round breast and short nape; the
// thrush has a distinctly long sloping back, high heel and flatter skull.
const forms: Record<Songbird, Parameters<typeof profile>[1]> = {
  sparrow: [
    [.063,.0002,-.012,-.0116],[.072,.038,-.052,.041],[.092,.058,-.094,.076],
    [.112,.066,-.104,.094],[.137,.067,-.088,.102],[.16,.061,-.058,.106],
    [.178,.055,-.029,.109],[.194,.052,-.006,.115],[.211,.05,.003,.113],
    [.231,.038,.017,.103],[.244,.0002,.061,.0614],
  ],
  robin: [
    [.061,.0002,-.005,-.0046],[.072,.044,-.049,.05],[.092,.064,-.075,.084],
    [.121,.073,-.082,.107],[.146,.075,-.074,.122],[.172,.067,-.055,.127],
    [.194,.057,-.03,.123],[.213,.051,-.009,.123],[.232,.048,.001,.117],
    [.253,.035,.016,.099],[.263,.0002,.056,.0564],
  ],
  blackbird: [
    [.092,.0002,-.049,-.0486],[.104,.04,-.103,.02],[.126,.062,-.147,.073],
    [.159,.076,-.16,.113],[.188,.079,-.123,.141],[.224,.073,-.072,.153],
    [.25,.06,-.023,.151],[.274,.057,.018,.159],[.304,.056,.036,.16],
    [.325,.042,.049,.143],[.335,.0002,.096,.0964],
  ],
}

function study(kind: Songbird, variant: number) {
  const hen = variant===1, second = variant===2
  const build = forms[kind].map(([h,w,b,f]): [number,number,number,number] => {
    // Round, low cheek on the matron; the young cock has a shorter mantle
    // and a narrow crown. Keep the eyes and beak on these final contours.
    const high = ease(.62,.84,h/forms[kind][10][0])
    return [h*(hen ? .97 : second ? 1.018 : 1),
      w*(hen ? 1.045+.036*high : second ? .963-.033*high : 1),
      b*(second ? .914 : 1),f*(hen ? .964 : 1)]
  })
  const common = { kind, hen, variant, form:profile('y',build), wide:build[4][1],
    stand:build[4][0], height:build[10][0], rump:build[3][2] }
  switch (kind) {
    case 'sparrow': return {
      ...common, span:hen ? .613 : second ? .657 : .636, beat:4.86+variant*.177, train:.148,
      eye:.0093, iris:0x693d22, ring:0xc7a174, bill:hen ? 0xb28658 : 0x493528,
      tarsus:0x9e6652, back:hen ? 0xae8b64 : second ? 0xb97744 : 0xa26037,
      breast:hen ? 0xf5e5c7 : 0xfff2d7, covert:hen ? 0x896448 : 0x844725,
      quill:hen ? 0x745137 : 0x58301e, bar:0xffebbf,
    }
    case 'robin': return {
      ...common, span:.631, beat:5.21, train:.207, eye:.01, iris:0x562c1e,
      ring:0xc59b60, bill:0x513324, tarsus:0x78584b, back:0x9b8251,
      breast:0xfff8e7, covert:0x9a7541, quill:0x725338, bar:0xc99e60,
    }
    case 'blackbird': return {
      ...common, span:hen ? .854 : .9, beat:3.93+variant*.111, train:hen ? .211 : .237,
      eye:.0112, iris:0x6a3921, ring:hen ? 0xba8351 : 0xffbd3f,
      bill:hen ? 0xc38c47 : 0xffad28, tarsus:hen ? 0x846148 : 0x513c34,
      back:hen ? 0x816047 : second ? 0x383538 : 0x2d3342,
      breast:hen ? 0xc79864 : 0x39353a, covert:hen ? 0x775237 : 0x2b3037,
      quill:hen ? 0x603c28 : 0x27232a, bar:hen ? 0xaa754b : 0x4d5661,
    }
  }
}
export type Study = ReturnType<typeof study>

/** The colour boundaries belong to the skin, not to floating patches.
 * In particular the sparrow has the chestnut nape, grey cap, white cheek
 * and black bib visible even on the underside of the fleeing trio. */
function plumage(d: Study, a: number, t: number) {
  const front = cos(a), x = sin(a), side = abs(x)
  const fleck = .009*sin(32*a+41*t)+.006*sin(47*a-37*t)
  const chest = ease(-.32,.38,front+.37-.69*t)
  const face = ease(.55,.7,t), level = t+fleck
  let wash = blend(d.back,d.breast,chest)
  if (d.kind==='robin') {
    const border = Math.min(front-.19+.19*face,.94-t) + fleck
    const bib = Math.min(border,level-.373-.111*side**2)
    const red = blend(0xdc5524,0xff9c32,.23+.67*bell(t,.75,.21))
    wash = blend(wash,0x8b8983,bell(bib,-.021,.046))
    wash = blend(wash,red,ease(-.019,.021,bib))
    wash = blend(wash,0xfde0ab,.72*bell(level,.854,.016)*bell(front,.485,.41))
  } else if (d.kind==='sparrow') {
    const brow = bell(level,.86,.032)*ease(-.79,-.31,front)
    const cheek = bell(t,.735,.118)*ease(-.64,-.19,front)
    const mask = bell(level,.791,.047)*ease(-.413,.52,front)
    const bib = ease(.47,.52,level)*ease(.76,.65,t)*ease(.69,.91,front-fleck*3)
    const cap = ease(.892,.957,level)+ease(.842,.667,side)*face*ease(.72,.93,t)
    if (d.hen) {
      wash = blend(wash,0x886646,mask)
      wash = blend(wash,0xd0ac73,cap)
      wash = blend(wash,0xffedc3,brow)
    } else {
      wash = blend(wash,0x863e24,face*ease(.96,.79,front))
      wash = blend(wash,0xfff4e3,cheek*1.46)
      wash = blend(wash,0x30211d,mask+bib)
      wash = blend(wash,d.variant ? 0xa3a0a2 : 0x817d7d,cap)
    }
  } else {
    const chin = bell(t,.65,.22)*ease(.39,.97,front)
    wash = blend(wash,d.hen ? 0xe2b478 : 0x28222b,.82*chin)
    if (!d.hen) {
      const blue = bell(t,.58,.296)*bell(front,-.35,.63)
      wash = blend(wash,0x51657a,.67*blue)
    }
  }
  return fade(wash,.97+.064*sin(19*a+8*t)+.036*cos(24*a-52*t))
}

function contour(fig: Figure, d: Study, body: Joint, head: Joint, eyes: Vector3[]) {
  const bind = (t: number): Anchor => [body,head,ease(.494,.722,t)]
  function surface(u: number,t: number) {
    const p = d.form(u,t)
    const gap = Math.min(p.distanceTo(eyes[0]),p.distanceTo(eyes[1]))/d.eye
    const retreat = .36*d.eye*ease(1.41,.42,gap)
    p.x -= sin(u*tau)*retreat
    p.z -= cos(u*tau)*retreat
    return { p, gap, ink:plumage(d,u*tau,t) }
  }
  fig.draw('Nape, collar and breast','feather',m => {
    m.patch(82,88,(t,u) => {
      const { p, ink } = surface(1-u,t)
      return [p,ink,bind(t)]
    })
  })
  fig.draw('Contour feathers','feather',m => {
    const rng = random(14838+d.variant)
    for (let row=0; row<34; row++) {
      const n = Math.round(21+24*sin(PI*(row+.5)/34))
      for (let j=0; j<n; j++) {
        const u = (j+.47*(row%2)+.33*rng())/n, a = u*tau, t = (row+.66+.38*rng())/35
        const { p, gap, ink } = surface(u,t)
        if (gap<1.68 || t>.63 && t<.81 && cos(a)>.92) continue
        const across = d.form(u+.001,t).sub(d.form(u-.001,t))
        const up = d.form(u,t+.001).sub(d.form(u,t-.001))
        const normal = across.cross(up).normalize()
        const flow = v(.24*sin(a),-.67-.4*cos(a),-.65-.41*t)
        flow.addScaledVector(normal,-flow.dot(normal)).normalize()
        const width = normal.clone().cross(flow).normalize()
        const small = 1-.44*ease(.49,.733,t)
        const h = d.height*(.046+.029*rng())*small, w = (.37+.14*rng())*h
        const stripe = d.kind==='sparrow' || d.hen
        const bib = d.kind==='blackbird' && d.hen ? .47 : .23
        const mark = stripe && t<.64 && rng()<(cos(a)<.31 ? .67 : bib)
        const shade = fade(ink,.859+.237*rng())
        const sepia = blend(shade,d.quill,mark ? .81 : .11)
        m.patch(6,3,(q,x) => {
          const s = 2*x-1, edge = w*s*(.108+.89*sin(PI*q)**.44)
          const point = p.clone().addScaledVector(flow,h*q)
            .addScaledVector(width,edge).addScaledVector(normal,h*(.17*q-.046*s*s+.047*sin(PI*q)-.019))
          const nib = (1-s*s)*ease(.13,.62,q)
          return [point,blend(shade,sepia,nib),bind(t)]
        })
      }
    }
  })
}

function beak(fig: Figure, d: Study, head: Joint) {
  const sparrow = d.kind==='sparrow', thrush = d.kind==='blackbird'
  const base = d.form(0,.713)
  const length = thrush ? .075 : sparrow ? .041 : .045
  base.z -= .264*length
  const upper = fig.joint('culmen',base,head), lower = fig.joint('mandible',base,head)
  const w = sparrow ? .019 : thrush ? .0164 : .0133
  const width = (t: number) => w*(.036+(1-t)**(sparrow ? 1.17 : .824))
  function at(k: number,t: number,x: number) {
    const arch = (1-x*x)**.56
    const line = (thrush ? -.054 : .021)*length*t*t
    const h = arch*width(t)*(k>0 ? 1.04 : .65)*(sparrow ? 1 : .84)
    return base.clone().add(v(x*width(t),line+k*(h+.00019),length*t*(k>0 ? 1 : .969)))
  }
  const mouth = fig.socket('mouth',at(-1,.955,1).setX(0),lower)
  fig.draw('Bill, gape and tongue','horn',m => {
    for (const k of sides) {
      const fastening = k>0 ? upper : lower
      m.patch(29,22,(t,u) => {
        const x = sin((u-.5)*PI)
        const highlight = .83+.26*(1-x*x)+.14*bell(x,0,.14)
        const pigment = blend(d.bill,0x49301f,(thrush ? .49 : .7)*ease(.74,1,t))
        return [at(k,t,x),fade(pigment,highlight),fastening]
      })
      m.patch(18,12,(t,u) => {
        const p = at(k,t,1)
        p.x *= 2*u-1
        return [p,blend(0x733225,0xe59360,t),fastening]
      })
      for (const s of sides) {
        m.pipe(t => blend(0xe7ae63,0x48261a,ease(.13,.62,t)),fastening,
          t => .085*w*(1-.9*t),t => at(k,t,s),21,6)
        if (k<0) continue
        const nostril = at(1,.388,s*.65)
        m.oval(0x42211b,upper,nostril,v(w*.098,w*.086,length*.052),8)
        m.pipe(d.bill,upper,w*.027,t => at(1,.388+.063*sin(t*tau),s*(.65+.109*cos(t*tau))),19,6)
      }
    }
    m.patch(24,12,(t,u) => {
      const p = at(-1,.789*t,1)
      p.x *= .57*sin(tau*u)
      p.y += w*.15*(.31+.73*sin(Math.PI*t))*cos(tau*u)
      return [p,blend(0x9e4639,0xf89c79,t),lower]
    })
  })
  return {mouth, call(amount: number) {
    upper.rotation.x = -.16*amount
    lower.rotation.x = .55*amount
  }}
}

export function bird(s: Stage, kind: Songbird, variant: number) {
  const d = study(kind,kind==='robin' ? 0 : variant%3)
  const fig = new Figure(s,kind,d.variant)
  const body = fig.joint('breast',v(0,d.stand,0))
  const head = fig.joint('head',d.form(.25,.708).setX(0),body)
  const centres = sides.map(k => d.form(k*.159,.807))
  contour(fig,d,body,head,centres)
  const lids = sides.map((k,i) => eye(fig,head,'bird',k,centres[i],1.018,d.eye,d.iris,d.ring))
  const bill = beak(fig,d,head)
  const tail = train(fig,d,body)
  const flight = sides.map(k => wing(fig,d,body,k))
  const legs = sides.map(k => feet(fig,d,body,k))
  const cancel = new Quaternion()
  return fig.mount(head,bill.mouth,tail.tip,.89*d.span,p => {
    const { phase, call=0, walk=0, steps=0, turn=0, pitch=0, wings=0 } = p
    const wave = phase*tau*d.beat+d.variant*1.83
    const nod = max(0,walk-wings)*sin(steps*tau*2)
    // Lean the whole breast over the gate so the bill clears the bib.
    // The legs below solve back to the planted feet, and the head keeps
    // the director's line of sight even as the shoulders bank in flight.
    const lean = (1-wings)*.548*ease(.47,1.134,pitch)
    body.rotation.x = lean+wings*(.419+.036*cos(wave))+.061*nod
    body.position.y = d.stand*(1+.042*nod-.053*wings*sin(wave))
    head.rotation.set(pitch+.04*nod,turn,-.046*call,'YXZ')
    head.quaternion.premultiply(cancel.copy(body.quaternion).invert())
    for (const close of lids) close(p.blink)
    bill.call(call)
    tail.move(p)
    for (const flap of flight) flap(wings,wave)
    for (const move of legs) move(p)
  })
}
