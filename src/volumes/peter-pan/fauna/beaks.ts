import { bell, blend, ease, fade, mix, sides, spline, tau, v, type Joint, type Rig } from './armature'
import type { Bird, Study } from './birds'
import { eye } from './eyes'
import type { Pose } from './index'
import { feather, mantle } from './plumes'

const { cos, sin, abs, PI, max } = Math

function bill(rig: Rig, head: Joint, kind: Bird, d: Study) {
  const flamingo = kind === 'flamingo', eagle = kind === 'eagle', duck = kind === 'never'
  const len = d.bill, scale = d.skull.x
  const base = head.at.clone().add(v(0,-.132*d.skull.y,d.skull.z*.601))
  const lower = rig.joint('mandible',base,head)
  const upper = rig.joint('culmen',base,head)
  const pinch = rig.joint('occlusion',base,head)
  const dip = (t: number) => {
    if (flamingo) return -.43*len*ease(.331,1,t)
    if (eagle) return -.224*len*t**6
    if (duck) return -.058*len*sin(PI*t)
    return -.053*len*t*t
  }
  const width = (t: number) => {
    const cut = duck ? [ .537,.434,.476,.513,.49,.061 ] :
      flamingo ? [.486,.541,.556,.456,.286,.023] :
        eagle ? [.468,.396,.308,.205,.134,.036] : [.37,.235,.184,.171,.118,.021]
    return scale*spline(cut,t)
  }
  const vertex = (x: number,t: number,k: number) => {
    const up = k>0
    const section = Math.sqrt(max(.0001,1-x*x))
    const height = flamingo ? up ? .194 : .474 :
      eagle ? up ? .461 : .207 : duck ? up ? .242 : .129 : up ? .199 : .121
    const ridge = up && !duck ? .094*bell(x,0,.238) : 0
    const depth = scale*(height+ridge)*section*(.91+.64*(1-t)**3)*(1-.89*t**8)
    const z = len*t*(up ? 1 : eagle ? .901 : .969)
    const p = v(x*width(t)*(up ? 1 : .94),dip(t)+k*(depth+.008*scale),z)
    return p.add(base)
  }
  const jaw = rig.socket('jaw',base.clone().add(v(0,dip(.925),len*.925)),pinch)
  rig.draw('Upper and lower bill','horn',m => {
    for (const k of sides) {
      const bone = k>0 ? upper : lower
      m.patch(24,32,(u,t) => {
        const x = sin((u-.5)*PI)
        const tint = flamingo ? blend(0xf9b7aa,0x21191b,ease(.509,.631,t)) :
          duck ? blend(0x6b838a,0xd38b3f,ease(.57,.94,t)) :
            eagle ? blend(0xeeaf40,0x53402e,ease(.731,.935,t)) : d.beak
        const spot = kind==='gull' && k<0 ? bell(t,.794,.084)*ease(.43,.71,abs(x)) : 0
        return [vertex(x,t,k),fade(blend(tint,0xb33521,spot),.86+.19*(1-x*x)),bone]
      })
      for (const side of sides) {
        m.pipe(0x543429,bone,scale*.017,t => vertex(side,t,k),26,6)
        if (duck || flamingo) for (let i=0; i<29; i++) {
          const f = .171+.668*i/29
          m.pipe(0xb5a184,bone,scale*.0081,t => vertex(side*.96,f-.006*t,k)
            .add(v(0,-k*scale*.056*t,0)),3,4)
        }
      }
    }
    // Paired nostrils on the cere and the hard terminal nail.
    for (const side of sides) {
      const p = vertex(.484*side,.322,1)
      m.oval(0x32241e,upper,p,v(.081*scale,.05*scale,.076*len),9)
      m.pipe(d.beak,upper,.019*scale,t => vertex(side*(.484+.101*sin(tau*t)),.322+.078*cos(tau*t),1),23,6)
    }
    if (duck) m.oval(0x343231,upper,vertex(0,.964,1),v(.014,.004,.009))
  })
  rig.draw('Bill lining and tongue','moist',m => {
    for (const k of sides) m.patch(12,22,(u,t) => {
      const pt = vertex(1,t,k)
      pt.x *= 2*u-1
      return [pt,blend(0x6a312c,0xd39274,t*.65),k>0 ? upper : lower]
    })
    m.patch(14,22,(u,t) => {
      const a = u*tau, shape = sin(PI*t)**.511+.021
      const p = v(width(.89*t)*.712*shape*sin(a),dip(.89*t)+.074*scale*shape*cos(a),.887*len*t)
      return [p.add(base),fade(0xcc7561,.84+.16*t),lower]
    })
  })
  return {jaw, voice(bite: number) {
    const angle = (duck ? .759 : .592)*bite
    upper.rotation.x = -.23*angle
    lower.rotation.x = .77*angle
    pinch.rotation.x = angle*.27
    jaw.position.z = len*.925*cos(angle*.5)
    jaw.position.y = dip(.925)*cos(angle*.5)
  }}
}

export function headPlumes(rig: Rig, head: Joint, kind: Bird, d: Study) {
  const duck = kind === 'never', eagle = kind === 'eagle'
  const plain = kind === 'gull' || kind === 'flamingo'
  const centres = sides.map(k => head.at.clone().add(v(k*.818,.117,.507).multiply(d.skull)))
  const mask = duck ? 0x275d65 : eagle ? 0x5f3c25 : 0x162029
  const plume = (u: number,t: number) => {
    const a = tau*u, b = (t-.5)*3.12, x = sin(a)*cos(b), y = cos(a)*cos(b), z = sin(b)
    const patch = bell(y,.118,.193)*ease(.81,.114,z)*ease(-.981,-.447,z)
    const cap = duck ? blend(d.bib,mask,.73*patch) : plain ? d.bib :
      eagle ? blend(0xc78d50,mask,.68*patch) : blend(d.coat,0xba5935,ease(.66,.85,z))
    const p = v(x,y,z).multiply(d.skull).add(head.at)
    const normal = v(x,y,z)
    const gap = Math.min(...centres.map(e => p.distanceTo(e)))
    const well = gap < d.eye*2.36
    p.addScaledVector(normal,-d.eye*.41*ease(1.48,.79,gap/d.eye))
    return {p,normal,ink:fade(cap,.948+.145*y+.046*cos(t*26)),well}
  }
  rig.draw('Cheeks and crown','vane',m => {
    m.patch(48,36,(u,t) => {
      const f = plume(u,t)
      return [f.p,f.ink,head]
    })
    const n = duck ? 23 : 14
    for (let j=0; j<n; j++) for (let i=0; i<34; i++) {
      const t = .089+.794*j/n, u = (i+.5*(j%2))/34
      const {p,normal,ink,well} = plume(u,t)
      if (!well) mantle(m,p,normal,v(0,-.12,-1),d.skull.x*.149,d.skull.z*.236,
        ink,head,i*43+j)
    }
  })
  // A swept plume breaks the paper-white contour when she loses her temper.
  const crest = rig.joint('crest',head.at.clone().add(v(0,d.skull.y*.85,0)),head)
  if (duck || eagle) rig.draw(duck ? 'Breaking wave' : 'Golden hackles','vane',m => {
    for (let i=0; i<19; i++) {
      const x = (i-9)/9, rise = d.skull.y*(.371-.43*x*x)
      const origin = crest.at.clone().add(v(x*d.skull.x*.45,-d.skull.y*.069,0))
      const end = origin.clone().add(v(x*d.skull.x*.322,rise,-d.skull.z*(1.55-.346*x*x)))
      const ink = duck ? blend(d.bib,0x548582,.44*abs(x)) : blend(d.coat,0xefbc70,.46)
      feather(m,{origin,end,out:v(0,1),width:d.skull.x*.166,arch:d.skull.y*.14,
        ink,trim:d.trim,bind:crest,id:i},'covert')
    }
  })

  const eyes = sides.map((side,i) => eye(rig,head,{
    centre:centres[i],yaw:(eagle ? .637 : 1.006)*side,radius:d.eye,side,
    iris:d.iris,rim:kind==='flamingo' ? 0xe99674 : mask,type:'bird',
  }))
  const {jaw,voice} = bill(rig,head,kind,d)
  return {jaw, express(p: Pose) {
    const {bite=0,shake=0,sleep=0,phase} = p
    voice(bite)
    crest.rotation.x = mix(.043*sin(phase*4.26)+.328*shake+.186*bite,-.29,sleep)
    for (const sample of eyes) sample(p)
  }}
}
