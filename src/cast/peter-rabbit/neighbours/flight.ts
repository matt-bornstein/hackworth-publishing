import type { Vector3 } from 'three'
import type { NeighbourPose } from '../neighbours'
import type { Study } from './birds'
import {
  along, bell, blend, ease, fade, mix, sides, tau, v,
  type Dye, type Figure, type Joint, type Sheet,
} from './figure'

const { PI, sin, cos, abs, min, max } = Math

interface Quill {
  bone: Joint
  root: Vector3
  length: number
  width: number
  dark: Dye
  rim: Dye
  pattern: number
}

/** Each feather is cut down -Z. The convex side has a narrow, light
 * vane; pale splits interrupt the long edge on the other side. */
function vane({root,length,width,pattern}: Quill, short = false) {
  const i = pattern*12.117
  const split = .64+.13*cos(i), part = .818+.061*sin(i)
  return (t: number,s: number) => {
    const gap = .49*bell(t,split,.023)+.42*bell(t,part,.016)
    const edge = (.043+.957*sin(t*PI)**(short ? .374 : .516))*(1-gap*max(0,s)**4)
    const x = width*(edge*s*(1+.154*s)+.16*t*t*cos(i))
    const y = width*(.393*sin(t*PI)-.137*s*s+.046*sin(i+PI*t))
    return root.clone().add(v(x,y,-length*t))
  }
}

// Three scales of marks: the broad bar, the strokes, and the barbules
// engraved into the UVs.
function feather(m: Sheet, q: Quill, rank: 'long'|'covert'|'barbs', bar = false) {
  const { bone, width, dark, rim, pattern } = q
  const short = rank==='covert', i = pattern*12.117, at = vane(q,short)
  if (rank==='barbs') {
    for (const k of sides) for (let j=0; j<44; j++) {
      const dye = .5+.49*sin(i+j*4.3)
      const start = .166+.711*(j+.29)/44
      m.patch(4,1,(u,f) => {
        const t = start+.092*u+(f-.5)*.0026*(1-.918*u)
        const p = at(t,k*(.37+(.606+.107*dye)*u))
        p.y += (.019+.082*u*u*dye)*width
        return [p,blend(dark,rim,.16+.441*dye),bone]
      })
    }
    return
  }
  m.patch(short ? 9 : 26,short ? 5 : 9,(t,u) => {
    const s = 2*u-1
    const streak = .5+.5*cos(t*32+4*s+i)
    const pen = ease(.58,.99,abs(s))*(.73-.18*streak)
    const band = bar ? ease(.766,.868,t+.112*s*s) : .26*ease(.857,.965,t)
    const ink = blend(dark,rim,max(band,pen))
    return [at(t,s),fade(ink,.886+.157*streak+.096*bell(s,0,.19)),bone]
  })
  if (!short) m.pipe(t => blend(rim,dark,ease(.17,.96,t)),
    bone,t => width*(.056-.052*t),t => at(t,0),21,6)
}

export function train(fig: Figure, d: Study, body: Joint) {
  // On the D-handle the robin's tail hangs behind the grip, visible
  // below the bar (plate 20). It cocks back up when he steps off.
  const robin = d.kind==='robin'
  const base = v(0,d.stand-(robin ? .781 : .117)*d.wide,d.rump*(robin ? .553 : .665))
  const joint = fig.joint('tail',base,body)
  const feathers = Array.from({length:12},(_,i) => {
    const k = (i-5.5)/5.5
    const root = joint.at.clone().add(v(.014*k,-abs(k)*.004,0))
    const bone = fig.joint(`rectrix ${i+1}`,root,joint)
    const length = d.train*(1-(d.kind==='robin' ? .132 : .074)*k*k)
    const width = d.train*(.087-.024*abs(k))
    return { bone,root,length,width,k,dark:fade(d.quill,.93+.134*sin(i)),rim:d.covert,pattern:i }
  })
  const central = feathers[5]
  const tip = fig.socket('tailTip',vane(central)(1,0),central.bone)
  for (const fine of [false,true]) fig.draw(fine ? 'Tail fringe' : 'Twelve rectrices','feather',m => {
    for (const f of feathers) feather(m,f,fine ? 'barbs' : 'long')
  },fine)
  return {tip, move({tail=0,wings=0,perch=0,turn=0}: NeighbourPose) {
    const slope = d.kind==='robin' ? -.188-1.113*perch : d.kind==='blackbird' ? .159 : -.103
    joint.rotation.set(slope+.564*tail-.265*wings,-turn*.23*wings,0)
    for (const {bone,k} of feathers) {
      bone.rotation.y = -k*(.118+.051*tail+.387*wings)
      bone.rotation.z = .152*k
    }
  }}
}

/** In the folded wing the ribs run DOWN the shoulder. In flight they open
 * out along the humerus and ulna; the hand lags the elbow on the recovery.
 * The remiges are rigid about their own roots: they fan and slide over
 * each other instead of stretching the length of a feather to fake span. */
export function wing(fig: Figure, d: Study, body: Joint, k: number) {
  const id = k>0 ? 'L' : 'R'
  const h = d.stand, w = d.wide, reach = d.span/2-w*.637
  const pivot = (q: number) => v(k*(.637*w+.504*q*reach),h+.362*w,.462*w)
  const ribs = Array.from({length:13},(_,i) =>
    fig.joint(`wing ${id} ${i}`,pivot(i/12),body))
  const long = Array.from({length:20},(_,i) => {
    const primary = i>=10, f = (i%10)/9
    const q = primary ? .635+.365*f : .036+.577*f
    const bone = fig.joint((primary ? 'primary' : 'secondary')+id+(i%10+1),pivot(q),body)
    const flare = primary ? .377+1.065*f : .034+.283*f
    const length = reach*(primary ? .419+.116*sin(f*PI*.73) : .368+.051*f)
    const width = reach*(primary ? .057-.02*f : .054)
    const root = bone.at.clone().add(v(0,.004*(q-.5),-.016*reach))
    const dark = fade(d.quill,.935+.143*cos(i*8.37))
    return { bone,root,q,flare,length,width,dark,rim:blend(d.covert,d.bar,.42),pattern:i+11 }
  })
  const end = long.at(-1)!
  fig.socket(`wingTip${id}`,vane(end)(1,0),end.bone)
  fig.draw(`Leading edge ${id}`,'feather',m => {
    m.patch(38,18,(q,u) => {
      const a = tau*u, r = reach*(.086-.052*q)
      const p = pivot(q).add(v(0,r*.477*cos(a),r*(sin(a)-.417)))
      return [p,blend(d.covert,d.breast,ease(.14,-.71,cos(a))*.58),along(ribs,q)]
    })
  })
  for (const fine of [false,true]) fig.draw(fine ? `Barbs ${id}` : `Remiges ${id}`,'feather',m => {
    for (const f of long) feather(m,f,fine ? 'barbs' : 'long')
  },fine)
  fig.draw(`Coverts and alula ${id}`,'feather',m => {
    for (const face of sides) for (let row=0; row<(face>0 ? 4 : 2); row++) for (let j=0; j<15; j++) {
      const q = (j+.5+.29*(row%2))/15
      const bone = ribs[Math.round(q*12)]
      const root = pivot(q).add(v(0,face*reach*(.026+.008*row-.013*q),reach*(.029*row-.081)))
      const length = reach*(.175-.019*row), width = .039*reach
      const tone = face>0 ? blend(d.quill,d.back,.23+.23*row) : blend(d.covert,d.breast,.47)
      const dark = fade(tone,.93+.17*sin(8*j+row))
      const bar = d.kind==='sparrow' && row%2===0
      const rim = bar ? d.bar : blend(d.bar,d.covert,.46)
      feather(m,{root,bone,length,width,dark,rim,pattern:59+19*row+j},'covert',bar)
    }
    for (let i=0; i<3; i++) {
      const root = pivot(.91-.062*i).add(v(0,.029*reach,.015*reach))
      feather(m,{root,bone:ribs[11-i],length:(.248-.025*i)*reach,width:.041*reach,
        dark:d.quill,rim:d.covert,pattern:120+i},'covert')
    }
  })
  return (open: number, wave: number) => {
    const elbow = .116+.781*sin(wave), wrist = elbow-.37*cos(wave-.42)
    function set(bone: Joint, q: number, flare = 0) {
      const half = .252*reach, a = min(1,q*2)*half, b = max(0,q*2-1)*half
      const flightX = .637*w+a*cos(elbow)+b*cos(wrist)
      const flightY = .362*w+a*sin(elbow)+b*sin(wrist)
      const foldedX = w*(.702+.268*sin(PI*q)+.2*q)
      const foldedZ = w*(.25+.493*sin(PI*q)+.074*q)
      const y = mix((.677-1.011*q)*w,flightY,open)
      bone.position.set(k*mix(foldedX,flightX,open),y,
        mix(foldedZ,w*.462+.044*reach*sin(PI*q),open))
      const slope = mix(elbow,wrist,ease(.386,.606,q))
      const curve = -.15*cos(wave)*open+.016*sin(wave+q)*open
      // A little twist places the long folded points on the back of
      // the shoulder; the exposed white bars stay on the outside.
      const tuck = .39-.451*q
      bone.rotation.set(curve,-k*mix(tuck,flare,open),k*mix(-1.467,slope,open),'ZYX')
    }
    ribs.forEach((rib,i) => set(rib,i/12))
    long.forEach(f => set(f.bone,f.q,f.flare))
  }
}
