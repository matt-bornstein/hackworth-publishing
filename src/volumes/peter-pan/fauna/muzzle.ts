import type { Vector3 } from 'three'
import { disk } from '../../../cast/fitting/pattern'
import {
  bell, blend, ease, fade, mix, random, sides, spline, tau, v,
  type Anchor, type Joint, type Rig, type Surface,
} from './armature'
import { eye } from './eyes'
import { groom, type Pelt } from './groom'
import type { Pose } from './index'
import type { Mammal, Study } from './mammals'

const { sin, cos, abs, max, PI } = Math
type Point = (x: number, y: number, z: number) => Vector3

// Occiput, high vault, stop, bridge, end of muzzle. Cut recesses for the
// orbits before seating the brows, eyelids and roots of the surrounding down.
function skull(kind: Mammal, d: Study, head: Joint, point: Point, eyes: Vector3[]): Pelt {
  const dog = kind === 'nana', cat = kind === 'lion' || kind === 'tiger'
  const cub = kind === 'whelp', bear = kind === 'bear'
  const width = cat ? [.006,.092,.14,.139,.132,.114,.093,.08,.074,.052,.006] :
    dog ? [.005,.091,.132,.138,.126,.105,.084,.077,.073,.056,.005] :
      [.008,.072,.119,.126,.121,.098,.072,.062,.054,.047,.005]
  return {
    resolution:[76,56], locks: dog ? 724 : 384,
    section(u,t) {
      const a = tau*u, x = sin(a), y = cos(a)
      let z = spline([-.116,-.089,-.032,.053,.119,.152,.176,.195,.232,.256,.261],t)
      const top = spline([.027,.102,.138,.146,.124,.088,.056,.044,.042,.033,.013],t)
      const low = spline([.019,-.067,-.104,-.11,-.096,-.067,-.049,-.045,-.043,-.041,-.018],t)
      const crown = bell(t,.28,.193)*max(0,y)
      const cheek = bell(t,.425,.116)*bell(y,-.33,.48)
      const x1 = x*(spline(width,t)+.009*cheek)
      const y1 = mix(low,top,(1+y)/2) + crown*(cub ? .032 : bear ? -.017 : .006)
      const socket = bell(abs(x1),.072,.024)*bell(y1,.044,.024)*ease(.108,.15,z)
      z -= .024*socket
      const blaze = bell(x,0,.182)*ease(.4,.75,y)*bell(t,.46,.28)
      const mask = ease(.027,.07,y1)*ease(.054,.125,z)
      let ink = blend(d.coat,d.bib,cat ? .71*ease(.004,-.074,y1) : cub ? .9*blaze : 0)
      if (kind === 'wolf' || cub || bear) {
        ink = blend(ink,d.bib,ease(.13,-.34,y)*.77+bell(abs(x),.64,.23)*mask*.42)
        ink = blend(ink,0x332923,.51*mask*bell(x,.32,.211)+.46*socket)
      } else if (kind === 'tiger') {
        const band = cos(t*72 + 2.8*cos(a*4)+x*5)
        ink = blend(ink,0x211819,ease(.46,.87,band)*ease(.637,.501,t))
      } else if (kind === 'lion') ink = blend(0x57301b,ink,ease(.2,.428,t))
      const relief = 1.02+.15*y+.076*cos(22*a+t*9)-.54*socket
      return [point(x1,y1,z),fade(ink,relief),head]
    },
    comb(u,t,p) {
      if (t>.82 || dog && p.y > head.at.y+.083 && t<.452) return
      if (eyes.some(e => e.distanceTo(p) < .029*d.skull.x)) return
      const a = tau*u, m = ease(.23,.77,t)
      const ruff = kind === 'lion' || kind === 'tiger' ? .06*bell(t,.28,.14) : 0
      const h = d.skull.y*((dog ? .053 : .04)*(1-.87*m)+ruff)
      return [v(sin(a),cos(a),m-.21),v(.58*sin(a),-.43,-.95),h,.0048*d.skull.x]
    },
  }
}

function ears(rig: Rig, kind: Mammal, d: Study, head: Joint, point: Point, side: number) {
  const dog = kind === 'nana', cub = kind === 'whelp', alert = kind === 'wolf' || cub
  const suffix = side > 0 ? 'L' : 'R'
  const hinge = rig.joint(`ear${suffix}`,point(.103*side,.082,.023),head)
  const lobe = rig.joint(`earTip${suffix}`,point(.147*side,dog ? -.003 : .143,.045),hinge)
  const edge = (u: number,t: number) => {
    const a = tau*u, front = cos(a)
    if (dog) {
      // A small triangular ear folded over at its set. Flatten the upper
      // flap against the skull, letting the rounded tip stand free of it.
      const r = spline([.021,.053,.066,.064,.044,.005],t)
      return point(side*(spline([.097,.139,.151,.155,.162],t)+front*.017),
        spline([.084,.099,.045,-.036,-.088,-.123],t),
        .022+.032*t+sin(a)*r+.018*front*sin(PI*t))
    }
    const radius = alert ? .071*(1-.93*t**1.5) : .057*(.098+.91*sin(PI*t)**.46)
    const height = alert ? cub ? .126 : .166 : .112
    return point(side*(.096+.041*t+sin(a)*radius),.071+t*height,
      .004+.035*t-.057*t**3+front*.026+.013*t*sin(a))
  }
  const section: Surface = (u,t) => {
    const a = tau*u
    let ink = dog ? 0x282329 : blend(0x261c18,0xb78369,ease(.19,.938,cos(a)))
    if (kind === 'tiger') ink = blend(ink,0xf9ead4,bell(t,.61,.239)*ease(-.45,-.84,cos(a)))
    return [edge(u,t),ink,[hinge,lobe,ease(.21,.87,t)]]
  }
  groom(rig,`Pinna ${suffix}`,[{
    resolution:[28,24],section,locks:dog ? 243 : 85,
    comb(u,t) {
      const a = tau*u
      if (dog) return [v(side*cos(a),-.12,sin(a)),v(.02,-1,-.25),.043+.014*t,.0036]
      return [v(side*sin(a),.22,cos(a)),v(.12,1,-.2),.023*d.skull.y,.0028*d.skull.x]
    },
  }],1799+side,dog)
  return ({phase,stride=0,walk=0,shake=0,tear=0,sleep=0,tail=.35}: Pose) => {
    const bob = walk*sin(stride*tau+side*.71), swing = shake*sin(phase*18+side*.6)
    const listen = .18*sin(phase*3.8+side)*max(0,cos(phase*1.33+side))**12
    hinge.rotation.set(.061*bob+.14*swing+listen+.14*tear, .23*swing+.071*side*sleep,
      side*(dog ? .062*walk : .25*(.36-tail)+.23*sleep))
    lobe.rotation.set(.18*tear+.12*bob-.13*swing,side*.07*bob,side*(.17*bob+.29*swing+.09*sleep))
  }
}

function nose(rig: Rig, kind: Mammal, head: Joint, point: Point) {
  const cat = kind === 'lion' || kind === 'tiger'
  const ink = cat ? 0x9a5849 : 0x272327
  const tip = point(0,.006,.287)
  rig.socket('nose',tip,head)
  // A pebbled, bifid rhinarium with a raised wing above each curved inlet.
  // Depress the surface itself. The dark comma is down in the well.
  function pad(x: number,y: number) {
    const q = abs(x)-.515, h = y-.064+.52*q*q-.184*q
    const well = bell(q,0,.231)*bell(h,0,.265)
    const centre = bell(x,0,.035)*ease(.51,-.6,y)
    const ridge = bell(h,.32,.154)*bell(q,0,.313)
    const z = .238 + .049*Math.sqrt(max(0,1-x*x-y*y))-.0157*well-.0023*centre+.0039*ridge
    return {p:point(x*(cat ? .054 : .059)*(.893+.151*y),.007+.035*y,z),well}
  }
  rig.draw('Nose leather','nose',m => {
    m.patch(54,54,(u,t) => {
      const {a,r} = disk(u,t), {p,well} = pad(r*sin(a),r*cos(a))
      return [p,blend(ink,0x090809,ease(.081,.51,well)),head]
    })
    for (const side of sides) {
      m.pipe(0x191314,head,t => .00091+.0017*sin(PI*t),t => {
        const a = -.64*PI+1.49*PI*t
        return pad(side*(.508+.281*sin(a)),.089+.254*cos(a)+.048*sin(a)).p
      },19,7)
    }
    m.pipe(0x211516,head,.0021,t => point(0,-.018-.023*t,.269+.004*t-.005*t*t),12)
  })
}

function flews(rig: Rig, kind: Mammal, d: Study, head: Joint, point: Point) {
  const dog = kind === 'nana', cat = kind === 'lion' || kind === 'tiger'
  const jawWidth = dog || cat ? 1 : .772
  const fields: Pelt[] = []
  const pads = sides.map(k => rig.joint(k>0 ? 'jowlL' : 'jowlR',point(.052*k,0,.135),head))
  const fasten = (k: number,a: number): Anchor => [head,pads[k>0 ? 1 : 0],ease(.674,-.42,sin(a))]
  const cheek = (k: number,a: number,t: number) => {
    const x = cos(a), y = sin(a), lip = dog ? .034 : .006
    const w = .047*(.089+.911*sin(PI*t)**.53)
    const sag = lip*bell(t,.492,.283)
    const z = .112+.162*t
    return point(k*jawWidth*(.029+.028*(1-t)+w*x),-.012-sag+y*w*(.873+sag*6),z)
  }
  const colour = dog ? 0x423637 : cat ? 0xe1c396 : d.bib
  for (const side of sides) fields.push({
    resolution:[40,24],locks:dog ? 152 : 88,
    section(u,t) {
      const k = sin(u*tau)
      return [cheek(side,u*tau,t),fade(colour,.951+.33*k),fasten(side,u*tau)]
    },
    comb(u) {
      return [v(side*cos(tau*u),sin(tau*u),.31),v(.35*side,-.17,-.77),.0108*d.skull.x,.00164*d.skull.y]
    },
  })
  groom(rig,'Flews',fields,769,dog)
  rig.draw('Lip edges','moist',m => {
    for (const side of sides) {
      m.pipe(0x271419,fasten(side,-1.03),t => (.003+.004*sin(t*PI))*d.skull.x,
        t => cheek(side,-1.03,t*.89+.048),22,7)
    }
  })
  rig.draw('Whisker beds and vibrissae','guard hair',m => {
    const rng = random(58031)
    for (const side of sides) for (let row=0; row<4; row++) for (let j=0; j<8; j++) {
      const t = .533+.054*j+.016*(row%2), a = -.17+row*.206+rng()*.046
      const p = cheek(side,a,t)
      const length = (.046+.067*rng())*d.skull.x*(cat ? 1.37 : 1)
      const ink = j%4 ? 0xdbceb1 : 0x685849
      const seat = fasten(side,a)
      m.oval(0x2f211f,seat,p,v(.0018,.00231,.00217).multiplyScalar(d.skull.x),5)
      m.pipe(ink,seat,t => .000315*(1-.93*t)*d.skull.x,q => {
        const rise = .121*(row-1)-.39*q, bend = .29-.17*j/8-.31*q
        return p.clone().add(v(side*q,q*rise,q*bend).multiplyScalar(length))
      },12,4)
    }
  })
  // A Newfoundland's loose lips lag the head on a shake. The cats pull
  // theirs up and away from the canines; the whisker roots must go too.
  return ({phase,stride=0,walk=0,shake=0,tear=0}: Pose, gape: number) => {
    const delay = (dog ? .157 : .042)*shake*sin(19.34*phase-1.143)
    const sag = (dog ? .083 : -.116)*gape+.036*tear
    pads.forEach((pad,i) => {
      const k = sides[i]
      pad.rotation.set(sag+.033*walk*cos(2*tau*stride+.309*k),.079*k*gape+delay,.61*delay)
    })
  }
}

function mouth(rig: Rig, kind: Mammal, d: Study, head: Joint, point: Point) {
  const dog = kind === 'nana', cat = kind === 'lion' || kind === 'tiger'
  const hinge = point(0,-.049,.094)
  const lower = rig.joint('mandible',hinge,head)
  const grip = rig.joint('occlusion',hinge,head)
  const jaw = rig.socket('jaw',point(0,-.05,.265),grip)
  const tongue = rig.joint('tongue',point(0,-.061,.137),lower)
  const tip = rig.joint('curl',point(0,-.06,.217),tongue)
  rig.socket('tongueTip',point(0,-.058,.254),tip)
  const wide = dog || cat ? 1 : .814
  const pads = flews(rig,kind,d,head,point)

  const chin: Pelt = {
    resolution:[38,28], locks:dog ? 162 : 86,
    section(u,t) {
      const a = tau*u, w = spline([.054,.068,.064,.057,.048,.004],t)
      const p = point(w*wide*sin(a),-.078+w*cos(a)*.365,.087+t*.177)
      return [p,blend(d.coat,d.bib,ease(.42,.89,t)*ease(.77,-.55,cos(a))),lower]
    },
    comb(u) { return [v(sin(u*tau),cos(u*tau),.17),v(0,-.32,-1),.017*d.skull.y,.0031*d.skull.x] },
  }
  groom(rig,'Chin',[chin],9988,dog)
  const arc = (side: number,k: number,t: number) => {
    const x = side*wide*(k>0 ? .054 : .047)*sin(PI*.5*t**.72)
    return point(x,-.049+k*.008-.002*sin(PI*t),.257-.156*t**1.69+(k>0 ? .003 : -.004))
  }
  rig.draw('Gums, tongue and palate','moist',m => {
    for (const k of sides) {
      const part = k > 0 ? head : lower
      for (const side of sides) {
        m.pipe(0x713a3c,part,.0084*d.skull.y,t => arc(side,k,t),29,8)
      }
      m.patch(22,31,(u,t) => {
        const q = 2*u-1, palate = k>0 ? .00142*cos(t*67+.97*q*q) : 0
        const arch = arc(1,k,t)
        arch.x *= q
        arch.y += k*d.skull.y*(palate+.0063*(1-q*q))
        return [arch,blend(0x99484a,0x391b23,t),part]
      })
    }
    // The root is fixed, the muscular tip can slide forward and curl down
    // without exposing a gap. A median trough runs between the two halves.
    m.patch(36,48,(u,t) => {
      const a = u*tau, w = .036*wide*(.044+.956*(1-t**11)**.492)
      const ridge = .0031*bell(sin(a),0,.18)
      const p = point(w*sin(a),-.058+w*cos(a)*.191-ridge,.109+.145*t)
      const ink = blend(0x883a42,0xed9388,.76*t+.14*cos(a))
      return [p,fade(ink,.92+.083*cos(47*t+a*13)),[tongue,tip,ease(.15,.91,t)]]
    })
    if (dog) {
      const rng = random(6314)
      for (let i=0; i<103; i++) {
        const x = (rng()-.5)*.052, z = .139+rng()*.097, y = -.058+.0069*Math.sqrt(1-(x/.036)**2)
        m.oval(0xcf776d,[tongue,tip,ease(.15,.91,(z-.109)/.145)],
          point(x,y-.0031*bell(x,0,.0065),z),v(.00061,.00056,.00107),4)
      }
    }
  })
  rig.draw('Incisors, canines and carnassials','horn',m => {
    for (const side of sides) for (const k of sides) {
      const part = k>0 ? head : lower
      const places = k>0 ? [.029,.082,.153,.264,.396,.513,.647,.749,.841,.936]
        : [.031,.102,.177,.223,.352,.456,.568,.70,.791,.895,.983]
      places.forEach((t,i) => {
        const root = arc(side,k,t), fang = i === 3
        const r = (fang ? .0069 : i<3 ? .0039 : .0053)*d.skull.x
        const h = (fang ? cat ? .057 : .034 : i<3 ? .014 : .017+.0036*cos(i*2.1))*d.skull.y
        m.pipe(q => blend(0xb08460,0xf8edce,ease(0,.69,q)),part,
          q => r*(1-.968*q**(fang ? 1.47 : 3)),q =>
            root.clone().add(v(side*.18*r*q,-k*h*q,-(fang ? .26*q*q : .02)*h)),9,9)
      })
    }
  })
  return {jaw,move(p: Pose) {
    const {phase,lap=0,bite=0} = p
    const scoop = .5+.5*cos(phase*17.4)
    const gape = mix(bite,.166+.081*scoop,lap)
    pads(p,gape)
    const angle = (cat ? .82 : .64)*gape
    lower.rotation.x = angle
    grip.rotation.x = angle*.5
    // Follow the chord between the two incisor rows, not the arc outside it.
    jaw.position.z = .171*d.skull.z*cos(angle*.5)
    tip.position.z = tip.rest.z+d.skull.z*mix(.104*gape,.037+.071*scoop,lap)
    tip.rotation.x = .72*gape+.42*lap*(1-scoop)
    tongue.rotation.z = .093*sin(phase*7.8)*gape
  }}
}

export function muzzle(rig: Rig, kind: Mammal, d: Study, head: Joint) {
  const dog = kind === 'nana', cat = kind === 'lion' || kind === 'tiger'
  const point: Point = (x,y,z) => v(x,y,z).multiply(d.skull).add(head.at)
  const centres = sides.map(side => point(side*.072,.044,.167))
  const expressions = sides.map((side,i) => {
    const ear = ears(rig,kind,d,head,point,side)
    const brow = rig.joint(side > 0 ? 'browL' : 'browR',point(side*.064,.072,.146),head)
    const blink = eye(rig,head,{
      side,centre:centres[i],yaw:side*(cat ? .19 : .341),
      radius: (kind === 'whelp' ? .023 : kind === 'bear' ? .0156 : .0204)*d.skull.x,
      type: cat ? 'cat' : 'hound',iris:d.iris,rim:dog ? 0x453437 : 0x34251f,
      tear:dog && side===1,
    })
    groom(rig,side > 0 ? 'Left brow' : 'Right brow',[{
      resolution:[26,17],locks: dog ? 143 : 67,
      section(u,t) {
        const a = tau*u, h = .0117*(.03+sin(t*PI)**.641)
        const p = point(side*(.032+.081*t),.069+h*cos(a)-.016*t+.011*sin(PI*t),.168-.029*t+.009*sin(a))
        const ink = dog ? 0x503e36 : blend(d.coat,d.bib,.41)
        return [p,ink,brow]
      },
      comb(u) { return [v(0,cos(tau*u),sin(tau*u)),v(side,.143,-.4),.019*d.skull.x,.0016*d.skull.x] },
    }],2281+side,dog)
    return (p: Pose) => {
      ear(p)
      blink(p)
      brow.rotation.z = side*(-.168*(p.tear??0) + .071*(p.bite??0))
      brow.position.y = brow.rest.y + d.skull.y*(.0034*(p.tear??0)-.005*(p.sleep??0))
    }
  })
  groom(rig,'Skull and cheeks',[skull(kind,d,head,point,centres)],3812,dog)
  nose(rig,kind,head,point)
  const mouthRig = mouth(rig,kind,d,head,point)
  return {jaw:mouthRig.jaw, express(p: Pose) {
    mouthRig.move(p)
    for (const pose of expressions) pose(p)
  }}
}
