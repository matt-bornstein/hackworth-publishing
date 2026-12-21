import type { Vector3 } from 'three'
import type { Stage } from '../../../world/stage'
import { along, blend, ease, fade, mix, Rig, sides, spline, tau, v, type Joint } from './armature'
import { headPlumes } from './beaks'
import type { Pose } from './index'
import { mantle, train } from './plumes'
import { feet } from './tarsi'
import { wing } from './wings'

const { cos, sin, PI, max, min } = Math
export type Bird = 'never' | 'eagle' | 'flamingo' | 'gull' | 'swallow'

export interface Study {
  half: number
  wide: number
  deep: number
  stand: number
  head: Vector3
  skull: Vector3
  eye: number
  bill: number
  span: number
  tail: number
  beat: number
  coat: number
  bib: number
  trim: number
  beak: number
  legs: number
  iris: number
}

const studies: Record<Bird,Study> = {
  // The Never bird must read as a scrap of paper from across the lagoon.
  // Pearl and sea-glass above, unmarked white breast, ochre nail on a blue bill.
  never: {half:.208,wide:.108,deep:.096,stand:.216,head:v(0,.347,.144),skull:v(.065,.068,.075),
    eye:.0117,bill:.121,span:1.27,tail:.169,beat:3.21,
    coat:0xd6e4df,bib:0xfffdf5,trim:0x608685,beak:0x728e97,legs:0xbb7a4b,iris:0xe0a754},
  eagle: {half:.326,wide:.139,deep:.161,stand:.333,head:v(0,.569,.206),skull:v(.085,.099,.101),
    eye:.0162,bill:.115,span:2.268,tail:.309,beat:1.79,
    coat:0x4e392b,bib:0x765436,trim:0x302523,beak:0xe8ab47,legs:0xd39243,iris:0xe6b155},
  gull: {half:.193,wide:.089,deep:.087,stand:.202,head:v(0,.328,.167),skull:v(.052,.059,.068),
    eye:.0094,bill:.094,span:1.379,tail:.147,beat:2.42,
    coat:0xadbac7,bib:0xfffdf4,trim:0x2d353f,beak:0xf8b342,legs:0xc88471,iris:0xebb859},
  swallow: {half:.061,wide:.026,deep:.026,stand:.052,head:v(0,.074,.043),skull:v(.02,.021,.024),
    eye:.0041,bill:.017,span:.337,tail:.096,beat:6.24,
    coat:0x1f394f,bib:0xe0bc94,trim:0x1a202c,beak:0x36251e,legs:0x463431,iris:0x68442c},
  flamingo: {half:.316,wide:.143,deep:.149,stand:.824,head:v(0,1.436,.447),skull:v(.064,.071,.084),
    eye:.0105,bill:.153,span:1.758,tail:.106,beat:2.17,
    coat:0xf88972,bib:0xffc9ad,trim:0x382d34,beak:0x30252b,legs:0xdb756c,iris:0xf9ce53},
}

function body(rig: Rig, kind: Bird, d: Study, breast: Joint, tail: Joint) {
  const duck = kind==='never'
  function surface(u: number,t: number) {
    const a = u*tau, x = sin(a), y = cos(a)
    const w = spline([.074,.59,.817,.967,1,.94,.731,.384,.033],t)
    const lift = .31*(1-t)**3+.17*t**5, z = (2*t-1)*d.half
    const base = breast.at.clone().add(v(x*d.wide*w,d.deep*(lift+w*y*(y<0 ? 1.07 : 1)),z))
    const normal = v(x,y,1.27*(t-.5)).normalize()
    const throat = ease(.713,.94,t)
    const bib = kind==='swallow' && t>.784 ? 0xad5037 : d.bib
    const ink = blend(d.coat,bib,ease(.49,-.16,y)+.46*throat)
    const bind = along([tail,breast],ease(.025,.213,t))
    return {base, normal,ink,bind}
  }
  rig.draw('Keel and contour plumage','vane',m => {
    m.patch(42,38,(u,t) => {
      const {base,ink,bind} = surface(u,t)
      return [base,ink,bind]
    })
    const rows = duck ? 27 : 19
    for (let i=0; i<rows; i++) {
      const t = .076+.892*i/rows
      const n = Math.round((duck ? 48 : 33)*(.479+.528*sin(PI*t)))
      for (let j=0; j<n; j++) {
        const u = (j+.5*(i%2))/n
        const {base,normal,ink,bind} = surface(u,t)
        const sheen = .932+.137*cos(i*2+j*18.72)
        const h = d.half*(.172+.038*sin(j*7.48+i*2))
        mantle(m,base,normal,v(.19*sin(tau*u),-.29,-1),d.wide*.129,h,fade(ink,sheen),bind,j*17+i)
      }
    }
  })
  rig.draw('Twelve rectrices','vane',m => {
    train(m,[d.coat,d.trim],tail,tail.at,d.tail,kind==='swallow',kind==='eagle' ? .5 : .352)
  })
}

function neck(rig: Rig, d: Study, breast: Joint, kind: Bird) {
  const tall = kind === 'flamingo'
  const stations = tall ?
    [v(0,.841,.173),v(0,.949,.347),v(0,1.083,.444),v(0,1.201,.392),
      v(0,1.332,.316),v(0,1.415,.356),d.head] :
    [v(0,d.stand,d.half*.358),v(0,d.stand+d.deep*.66,d.half*.48),
      d.head.clone().add(v(0,-d.skull.y*.54,-d.skull.z*.455)),d.head]
  const bones: Joint[] = []
  const last = stations.length-1
  const ys = stations.map(p => p.y), zs = stations.map(p => p.z)
  const axis = (t: number) => v(0,spline(ys,t),spline(zs,t))
  const line = (u: number,t: number) => {
    const a = u*tau
    const tangent = axis(min(1,t+.006)).sub(axis(max(0,t-.006))).normalize()
    const r = tall ? spline([.075,.042,.031,.03,.03,.033,.042],t) :
      mix(d.wide*.87,d.skull.x*.863,ease(.141,.815,t))
    const n = v(sin(a),tangent.z*cos(a),-tangent.y*cos(a))
    const p = axis(t).addScaledVector(n,r)
    const ink = blend(d.coat,d.bib,.49-.42*cos(a))
    return {p,n,ink,bind:along(bones,t)}
  }
  stations.forEach((at,i) => bones.push(rig.joint(i===last ? 'head' : `neck ${i}`,at,bones.at(-1) ?? breast)))
  rig.draw('Gorget','vane',m => {
    m.patch(28,tall ? 54 : 24,(u,t) => {
      const {p,ink,bind} = line(u,t)
      return [p,ink,bind]
    })
    const rows = tall ? 36 : 13
    for (let i=0; i<rows; i++) for (let j=0; j<19; j++) {
      const u = (j+.5*(i%2))/19, t = .197+.666*i/rows
      const {p,n,ink,bind} = line(u,t)
      mantle(m,p,n,axis(t-.042).sub(axis(t)),d.skull.x*.15,d.skull.y*.409,ink,bind,i*41+j)
    }
  })
  const angles = stations.slice(1).map((p,i) => Math.atan2(p.y-ys[i],p.z-zs[i]))
  return {head:bones[last],move({phase,wings=0,turn=0,pitch=0,crouch=0,swim=0,shake=0,sleep=0,cover=0,walk=0,stride=0,broken=0}: Pose) {
    const flying = wings*(1-swim)*(1-crouch)*(1-broken)
    const veil = ease(0,.409,cover)
    const unfold = (tall ? .941 : .28)*flying*(1-veil)
    const nod = (pitch*(1-.91*veil)+.061*sin(phase*15)*shake+.101*walk*sin(stride*tau*2))
    const yaw = turn+.189*sin(phase*14.11)*shake
    let previous = 0
    for (let i=0; i<last; i++) {
      const angle = angles[i]*unfold+nod*.47*i/last
      bones[i].rotation.set(angle-previous,yaw*.426/last,0,'YXZ')
      previous = angle
    }
    bones[last].rotation.set(nod-previous+.62*sleep,.574*yaw+.792*sleep,
      .139*shake*cos(phase*12.04)-.033*veil,'YXZ')
  }}
}

export function bird(s: Stage, kind: Bird) {
  const d = studies[kind], rig = new Rig(s,kind)
  const breast = rig.joint('breast',v(0,d.stand,0))
  const tail = rig.joint('tail',v(0,d.stand+d.deep*.171,-d.half*.714),breast)
  body(rig,kind,d,breast,tail)
  const {head,move} = neck(rig,d,breast,kind)
  const {jaw,express} = headPlumes(rig,head,kind,d)
  const fans = sides.map(k => wing(rig,breast,kind,d,k))
  const legs = feet(rig,breast,kind,d)
  return rig.mount(jaw,max(d.head.y+d.bill+d.half,.627*d.span+d.stand),p => {
    const {phase,walk=0,stride=0,crouch=0,wings=0,swim=0,tail:spread=.33,cover=0,broken=0} = p
    const still = ease(.023,.416,cover)
    const flex = sin(phase*tau*d.beat-.93)*wings*(1-still)*(1-swim)
    const brooding = d.stand-d.deep*1.276
    const roll = .036*walk*sin(tau*stride)+.029*swim*cos(phase*6.42)
    breast.position.y = d.stand-brooding*crouch+d.deep*(.047*walk*sin(tau*2*stride)-.083*flex)
    breast.position.x = kind==='flamingo' ? broken*d.wide*.217 : 0
    breast.rotation.set(.053*flex+.089*swim*sin(phase*7.62),0,roll)
    tail.rotation.set(.14*spread+.116*flex,.161*spread*sin(phase*3.57),-.21*roll)
    tail.scale.x = .86+.49*spread
    move(p)
    express(p)
    for (const pose of fans) pose(p)
    legs(p)
  })
}
