import { Quaternion, type Vector3 } from 'three'
import type { Stage } from '../../../world/stage'
import { along, bell, blend, clamp, ease, fade, Rig, spline, tau, v, type Joint } from './armature'
import { groom, type Pelt } from './groom'
import type { Pose } from './index'
import { muzzle } from './muzzle'
import { bonnet, collar } from './nurse'
import { limbs } from './paws'

const { sin, cos, max, PI } = Math
export type Mammal = 'nana' | 'wolf' | 'whelp' | 'lion' | 'tiger' | 'bear'

// Measurements are in metres, not root scales. In particular a whelp has a
// deep rib cage and a big forehead, but scarcely any bridge to its nose.
export interface Study {
  hip: number
  reach: number
  chest: number
  foot: number
  step: number
  tail: number
  poll: Vector3
  skull: Vector3
  coat: number
  bib: number
  iris: number
}
const measurements: Record<Mammal, Study> = {
  nana:  {hip:.545,reach:.273,chest:.186,foot:.13,step:.74,tail:.647,poll:v(0,.800,.464),
    skull:v(1,1,1),coat:0x37323a,bib:0xdfd3bf,iris:0x874627},
  wolf:  {hip:.616,reach:.335,chest:.149,foot:.106,step:.92,tail:.561,poll:v(0,.753,.617),
    skull:v(.773,.842,1.19),coat:0x817768,bib:0xdacdb0,iris:0xe2a543},
  whelp: {hip:.264,reach:.144,chest:.085,foot:.057,step:.39,tail:.234,poll:v(0,.352,.245),
    skull:v(.535,.578,.494),coat:0x776455,bib:0xeadabe,iris:0xa39e74},
  lion:  {hip:.861,reach:.499,chest:.263,foot:.175,step:1.29,tail:.928,poll:v(0,1.005,.866),
    skull:v(1.48,1.4,1.28),coat:0xd09b55,bib:0xf3d296,iris:0xe7ae47},
  tiger: {hip:.797,reach:.535,chest:.244,foot:.154,step:1.33,tail:1.016,poll:v(0,.9,.891),
    skull:v(1.37,1.33,1.24),coat:0xdb772c,bib:0xffedd2,iris:0xd9aa47},
  bear:  {hip:.862,reach:.502,chest:.313,foot:.216,step:1.12,tail:.14,poll:v(0,.976,.827),
    skull:v(1.28,1.216,1.32),coat:0x63432e,bib:0xb48a65,iris:0x804720},
}

function trunk(kind: Mammal, d: Study, hind: Joint, loin: Joint, shoulder: Joint): Pelt {
  const bear = kind === 'bear', feline = kind === 'tiger' || kind === 'lion'
  const wolf = kind === 'wolf' || kind === 'whelp', dog = kind === 'nana'
  const ribs = [hind,hind,loin,shoulder,shoulder]
  const half = d.reach, h = d.hip, r = d.chest
  return {
    resolution: dog || kind === 'tiger' ? [68,68] : [48,48], locks: dog ? 1590 : bear ? 984 : 688,
    section(u,t) {
      const a = tau*u, x = sin(a), y = cos(a)
      const z = half*spline([-1.56,-1.41,-1.05,-.57,-.10,.38,.82,1.18,1.44,1.54],t)
      const width = spline([.015,.547,.82,.86,.909,.991,1.017,.931,.62,.019],t)
      const height = spline([.023,.667,.99,1.02,.996,1.053,1.114,1.103,.74,.023],t)
      const flank = bell(t,.37,.15), withers = bell(t,.679,.107), haunch = bell(t,.214,.116)
      const muscle = .059*haunch + .051*withers - (bear ? .059 : .18)*flank + .009*sin(119*t+2*y)*bell(t,.55,.1)
      const waist = max(0,-y)*flank*(feline || wolf ? .44 : .156)
      const hump = max(0,y)*(bear ? .51 : .082)*withers
      const p = v(x*r*width*(1+muscle), h+r*(y*height*(1+waist*(-.74)+hump) + .1*haunch-.134*t), z)
      const rolls = .073*sin(21*t+4*x)*cos(a*5) + .063*sin(81*t-8*y)
      const pale = ease(.71,.18,y+1) * (wolf || feline ? .91 : .12)
      let ink = blend(d.coat,d.bib,dog ? ease(.73,.94,t)*ease(.42,-.24,y) : pale)
      if (kind === 'tiger') {
        const band = .121*y+.044*sin(13*y+14*t)+.032*cos(21*y+x)
        const fork = cos(52*t-band*9+17*x) + .4*sin(y*8)
        const stripe = max(cos(73*t+band*10),fork*ease(-.1,.83,y))
        ink = blend(ink,0x241719,ease(.62,.926,stripe)*ease(-.91,-.44,y))
      } else if (wolf) {
        ink = blend(ink,0x302e33,ease(.04,.72,y+rolls))
      } else if (bear) {
        ink = blend(ink,d.bib,.09+withers*.41)
      }
      return [p,fade(ink,.99+.22*y+rolls),along(ribs,t)]
    },
    comb(u,t) {
      const a = tau*u, front = ease(.71,.99,t)
      const out = v(sin(a),cos(a),1.1*front-ease(.27,0,t))
      const fall = v(.31*sin(a),-.67-.35*front,-.88+1.05*front)
      const ruff = bear || dog ? .44 : wolf ? .31 : .136
      return [out,fall,r*ruff*(1-.35*cos(a)+.24*front), r*(dog ? .051 : .044)]
    },
  }
}

function ruff(kind: Mammal, d: Study, shoulder: Joint, neck: Joint, head: Joint): Pelt {
  const mane = kind === 'lion', dog = kind === 'nana', bear = kind === 'bear'
  const dz = head.at.z-neck.at.z, dy = head.at.y-neck.at.y, tilt = Math.atan2(dz,dy)
  const chain = [shoulder,neck,neck,head]
  return {
    resolution: [52,32],locks: mane ? 1640 : dog ? 621 : 352,
    section(u,t) {
      const a = tau*u, c = cos(a), x = sin(a)
      const w = d.chest*(1.02-.37*t+.13*sin(PI*t)+(mane ? .38 : 0))
      const p = neck.at.clone().lerp(head.at,t*1.055-.069)
      const drape = w*c*(c>0 ? 1.08+.17*(1-t) : 1)
      p.add(v(x*w,-sin(tilt)*drape,cos(tilt)*drape))
      const bib = dog ? ease(.788,.981,c+.143*cos(5*a-t*6)) : bear ? .12 : ease(-.04,.77,c)
      const dark = mane ? blend(0x63371d,0x2d1c19,.47*c+.36*cos(6*a)) : d.coat
      const ink = blend(dark,mane ? 0xb46c31 : d.bib,mane ? .13+.41*t : bib)
      return [p,fade(ink,1+.099*cos(13*a+t*7)),along(chain,t)]
    },
    comb(u,t) {
      if (dog && t>.39 && t<.66) return
      const a = tau*u, n = v(sin(a),-cos(a)*sin(tilt),cos(a)*cos(tilt))
      const length = mane ? .89 : dog ? .448 : bear ? .39 : .267
      const fall = mane ? .94-.246*cos(a) : 1+.21*cos(a)
      return [n,v(.13*sin(a),-.82,-.48),d.chest*length*fall,d.chest*(mane ? .081 : .043)]
    },
  }
}

function brush(rig: Rig, kind: Mammal, d: Study, hind: Joint) {
  const cat = kind === 'tiger' || kind === 'lion', dog = kind === 'nana', bear = kind === 'bear'
  const root = v(0,d.hip+d.chest*.39,-d.reach*1.28)
  const vertebrae: Joint[] = []
  const n = bear ? 3 : 8
  for (let i=0; i<=n; i++) {
    const p = root.clone().add(v(0,0,-d.tail*i/n))
    vertebrae.push(rig.joint(i === n ? 'tailTip' : `tail${i}`,p,vertebrae.at(-1) ?? hind))
  }
  groom(rig,'Brush',[{
    resolution:[28,42],locks: dog ? 585 : bear ? 69 : 265,
    section(u,t) {
      const a = tau*u, tuft = kind === 'lion' ? bell(t,.915,.063) : 0
      const radius = d.chest*(cat ? .153-.061*t+.047*tuft : .256+.061*cos(2*tau*t))
      const w = radius*(1-.971*ease(.85,1,t))*(1+.54*(1-t)**6)
      const p = root.clone().add(v(w*sin(a),w*cos(a),-d.tail*t))
      const black = kind === 'tiger' ? ease(-.1,.17,cos(66*t)+.098*sin(3*a)) :
        kind === 'lion' ? ease(.83,.92,t) : ease(.79,.942,t)
      const ink = blend(d.coat,0x241c1b,black)
      return [p,fade(ink,.92+.21*cos(a)),along(vertebrae,t)]
    },
    comb(u,t) {
      const a = tau*u
      const tuft = kind === 'lion' ? .38*bell(t,.912,.062) : 0
      return [v(sin(a),cos(a),-.09),v(.19*sin(a),-.49,-1),d.chest*((cat ? .075 : .41)+tuft),d.chest*.039]
    },
  }],573,dog)
  const target = new Quaternion()
  const previous = new Quaternion()
  return (p: Pose) => {
    const {phase,tail=dog ? .32 : .48,walk=0,stride=0,sleep=0,shake=0} = p
    const wag = tail*(1-sleep)
    const level = max(.05,hind.position.y-.081)
    const drop = Math.asin(clamp(level/(d.tail+.044)))
    previous.copy(hind.quaternion)
    for (let i=0; i<n; i++) {
      const t = i/n, oscillation = sin(phase*(dog ? 7.3 : 3.07)-2.41*t)
      const height = (-.921+1.27*wag)*drop + t**2*(cat ? .89 : .33) + wag*.13*oscillation
      const sweep = (wag*(dog ? .87 : .44)+.12*shake)*oscillation + .22*walk*sin(tau*stride-t*3)
      const axis = v(sin(sweep)*cos(height),sin(height),-cos(sweep)*cos(height))
      target.setFromUnitVectors(v(0,0,-1),axis)
      vertebrae[i].quaternion.copy(previous).invert().multiply(target)
      previous.copy(target)
    }
  }
}

export function mammal(s: Stage, kind: Mammal) {
  const d = measurements[kind], dog = kind === 'nana', bear = kind === 'bear'
  const rig = new Rig(s,kind)
  const hind = rig.joint('hips',v(0,d.hip,-d.reach))
  const loin = rig.joint('middle',v(0,d.hip,0),hind)
  const shoulder = rig.joint('withers',v(0,d.hip,d.reach),loin)
  const neck = rig.joint('neck',v(0,d.hip+d.chest*.35,d.reach*.85),shoulder)
  const head = rig.joint('head',d.poll,neck)
  rig.socket('back',v(0,d.hip+d.chest*1.105,0),loin)
  groom(rig,'Ribs and shoulders',[trunk(kind,d,hind,loin,shoulder)],74394,dog)
  groom(rig,kind === 'lion' ? 'Mane' : 'Ruff',[ruff(kind,d,shoulder,neck,head)],5878,dog)
  const walkLegs = limbs(rig,kind,d,hind,shoulder)
  const tail = brush(rig,kind,d,hind)
  const {jaw,express} = muzzle(rig,kind,d,head)
  const starched = dog ? bonnet(rig,head) : undefined
  const chain = dog ? collar(rig,neck,head) : undefined
  const radius = max(1.08,d.hip*3.25,d.tail+d.reach*1.8+.23)

  return rig.mount(jaw,radius,p => {
    const {phase,stride=0,walk=0,turn=0,pitch=0,shake=0,sleep=0,rear=0,crouch=0,tear=0} = p
    const lap = (p.lap ?? 0)*(dog ? 1 : .72)
    const low = max(crouch,sleep)*(1-lap)*(1-rear)
    const step = stride*tau, heave = walk*sin(2*step), pant = sin(phase*(bear ? 1.68 : 2.46))
    const twitch = shake*sin(phase*19.34)
    const rise = rear*1.077, bow = lap*.21
    const settle = kind === 'lion' ? .294 : bear ? .336 : dog ? .366 : .438
    hind.position.y = d.hip*(1-settle*low-.138*lap+.025*heave-.061*rear)
    hind.position.x = d.foot*walk*(bear ? .27 : .09)*sin(step)
    hind.rotation.set(bow-rise, .051*walk*sin(step), .023*walk*cos(step))
    loin.rotation.set(.027*low, -.065*walk*sin(step), .043*twitch)
    shoulder.position.y = d.hip*(.0074*pant-.017*heave)
    shoulder.rotation.z = -.046*walk*cos(step)
    // The pitch adjustment for the bowl is solved at neck and poll: the
    // rib cage need not sink through the floor to bring the tongue to milk.
    neck.rotation.set(lap*.963+.214*low+.328*sleep+.548*rear+.27*pitch,turn*.41,.071*twitch,'YXZ')
    head.rotation.set(.73*pitch+.039*heave-.87*lap-.197*sleep+.329*rear+.062*tear,
      .59*turn+.34*twitch, .046*tear+.087*shake*cos(phase*19.34),'YXZ')
    walkLegs(p,low)
    tail(p)
    express(p)
    starched?.(p)
    chain?.(p)
  })
}
