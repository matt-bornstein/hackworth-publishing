import { Euler, Quaternion } from 'three'
import { along, blend, ease, fade, mix, tau, v, type Joint, type Rig } from './armature'
import type { Bird, Study } from './birds'
import type { Pose } from './index'
import { feather } from './plumes'

const { sin, cos, PI, max, atan2 } = Math

/** A Z-folded arm with a separate joint at the root of each long remex.
 * Coordinates are cut at full extension. The vane tips are free to overlap
 * when folded, not stretched between the humerus and wrist. */
export function wing(rig: Rig, breast: Joint, kind: Bird, d: Study, k: number) {
  const suffix = k>0 ? 'L' : 'R', never = kind === 'never'
  const x = d.wide*.69, reach = d.span*.5-x
  const at = (s: number,y: number,z: number) =>
    v(k*(x+s*reach),breast.at.y+d.deep*.33+y*reach,.261*d.half+z*reach)
  const arm = rig.joint(`shoulder${suffix}`,at(0,0,0),breast)
  const elbow = rig.joint(`elbow${suffix}`,at(.237,0,0),arm)
  const wrist = rig.joint(`wrist${suffix}`,at(.482,0,0),elbow)
  const joints = [arm,elbow,wrist]
  const dark = kind === 'flamingo' ? 0x241e2d : d.coat
  const bar = kind === 'eagle' ? 0x75543a : kind === 'flamingo' ? 0xdd4a43 : d.trim

  rig.draw(`Patagium ${suffix}`,'vane',m => {
    m.patch(36,21,(t,u) => {
      const r = .096*(1-.67*t), a = u*tau
      const p = at(.583*t,.443*r*cos(a),r*sin(a)-r*.46)
      return [p,blend(d.coat,d.bib,.53-.47*cos(a)),along(joints,ease(.131,.856,t))]
    })
  })
  const fan = Array.from({length:10},(_,i) => {
    const q = i/9, angle = mix(1.354,.066,q)
    const root = at(.48+.051*q,.009*(q-.5),-.047*(1-q))
    const pivot = rig.joint(`primary${suffix}${i}`,root,wrist)
    const splay = kind === 'eagle' ? .087*cos(PI*i)*q : 0
    const span = (.349+.126*sin(PI*.57*q)+splay)*reach
    const end = root.clone().add(v(k*cos(angle),-.019-.047*q*q,-sin(angle)).multiplyScalar(span))
    const id = i + k*731
    const ink = fade(dark,.851+.171*cos(id))
    const width = reach*(.061-.017*q)
    const cut = {origin:root,end,out:v(0,1),width,arch:.029*reach,ink,
      trim:kind==='gull' && i<6 ? d.bib : d.trim,bind:pivot,id}
    if (i===9) rig.socket(`wingTip${suffix}`,end,pivot)
    return {pivot,cut,angle,fold:.245-.207*q}
  })
  const secondaries = Array.from({length:12},(_,i) => {
    const q = i/11, x = .028+.403*q
    const root = at(x,.016*q,-.045), support = x<.236 ? arm : elbow
    const pivot = rig.joint(`secondary${suffix}${i}`,root,support)
    const offset = .052+.064*q, trail = .242+.074*sin(q*1.81)
    const end = at(x+offset,-.027,-.045-trail)
    const angle = atan2(trail,offset)
    const cut = {origin:root,end,out:v(0,1),width:reach*.052,arch:.022*reach,
      ink:blend(dark,bar,.61*ease(.831,.214,q)),trim:d.trim,bind:pivot,id:62+k*11+i}
    return {pivot,cut,angle,fold:support===arm ? .452 : PI-.397}
  })
  const remiges = [...fan,...secondaries]
  for (const fine of [false,true]) {
    rig.draw(`${suffix} ${fine ? 'free barbs' : 'flight feathers'}`,'vane',m => {
      for (const {cut} of remiges) feather(m,cut,'primary',fine)
    },fine)
  }
  rig.draw(`${suffix} alula and coverts`,'vane',m => {
    for (let row=0; row<4; row++) for (let j=0; j<17; j++) {
      const s = (j+.25+.33*(row%2))/17, x = .543*s
      const bind = x<.236 ? arm : x<.481 ? elbow : wrist
      const y = .026+.012*row-.031*s, z = -.059+.024*row
      const origin = at(x,y,z)
      const end = at(x+.088-.014*row,.008*row-.016*s,z-.108+.019*row)
      const ink = blend(d.coat,bar,row===0 ? .71 : .075)
      feather(m,{origin,end,out:v(0,1),width:reach*.034,arch:reach*.012,
        ink:fade(ink,.96+.077*sin(j*6.31+row)),trim:row===1 ? d.bib : undefined,
        bind,id:101+j+row*17},'covert')
    }
    for (let i=0; i<3; i++) feather(m,{origin:at(.463,.029,.012),end:at(.629,.044,.016-.016*i),
      out:v(0,1),width:reach*.025,arch:reach*.019,ink:bar,bind:wrist,id:550+i},'covert')
    if (never) {
      for (let j=0; j<18; j++) {
        const s = .012+j*.028, bind = s<.236 ? arm : s<.481 ? elbow : wrist
        feather(m,{origin:at(s,-.025,-.032),end:at(s+.037,-.011,-.134),out:v(0,-1),
          width:reach*.034,arch:reach*.017,ink:d.bib,bind,id:230+j},'covert')
      }
    }
  })

  const target = new Quaternion(), parent = new Quaternion(), axes = new Euler()
  return ({phase,wings=0,swim=0,cover=0,crouch=0,shake=0,turn=0}: Pose) => {
    // In 9:20 the first movement draws both fans across the eyes. The next
    // easing opens a gap on her right without dropping the other wing.
    const screen = ease(0,.412,cover)
    const peep = k<0 ? screen*(1-ease(.42,.91,cover)) : 0
    const open = max(wings,swim,screen)
    const time = phase*tau*mix(d.beat,1.212,swim)
    const pitch = [1.267,-1.469,1.66], rise = [-.013,.034,.01]
    const shelter = [-.831,-1.678,-3.04]
    parent.identity()
    for (let i=0; i<3; i++) {
      const sweep = sin(time-i*.52+.18*k*swim)
      const recovery = cos(time-i*.43)
      const stroke = .217+.074*i
      const bank = .59*turn*swim*k+.049*shake*sin(phase*13+k)
      const rowing = -.291+(.431+.093*i)*sweep+bank
      const up = .204+(.549+.09*i)*sweep-.168*ease(.56,1,crouch)
      const extend = mix(.041+.134*i*recovery,stroke+.571*recovery,swim)
      const angle = mix(mix(rise[i],mix(up,rowing,swim),open),[.39,.33,.745][i]-.14*peep,screen)
      const yaw = mix(mix(pitch[i],extend,open),shelter[i]+.054*peep,screen)
      const twist = mix(mix(-1.426,.213*recovery+.42*swim*sweep,open),[-.34,-.817,-1.557][i],screen)
      target.setFromEuler(axes.set(twist,k*yaw,k*angle,'YZX'))
      joints[i].quaternion.copy(parent).invert().multiply(target)
      parent.copy(target)
    }
    remiges.forEach(({pivot,angle,fold},i) => {
      const crack = i<4 ? .16 : i<10 ? -.124 : 0
      const furl = (fold-angle)*(1-open)
      const flutter = .029*open*(1-screen)*sin(time+1.94-i*.21)
      pivot.rotation.set(flutter,k*(furl+peep*crack),k*flutter*.37)
    })
  }
}
