import * as T from 'three'
import { brass, gilt, tone } from '../../../furniture/finishes'
import { pi, radial, sequence, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import type { Visit } from '../story'
import { at, ease } from '../time'
import type { Air } from './air'
import { brig } from './brig'
import { canopy } from './canopy'
import { headland } from './headland'
import { watchFire } from './lights'
import { bluff, islandFloor, shore, shores } from './shores'
import { copper, dye, frame, glow, hemp, make, origin, station } from './studio'

const { sin,cos } = Math

/** Barrie's last sunlight has a point. Every quill extends from a
 * particular patch of shore back along the actual sun vector. Its vanes
 * are crossed, so it stays legible from either end of the headland. */
function arrows(s: Stage) {
  const positions: number[] = [], colors: number[] = []
  for (let j=0;j<3;j++) {
    const a = j*pi/3
    const tip = (x: number,y: number,alpha: number)=>{
      positions.push(x*cos(a),y,x*sin(a))
      colors.push(3.61,1.77,.267,alpha)
    }
    for (const k of [-1,1]) {
      tip(0,0,.681); tip(.256*k,.056,.28); tip(0,.037,.57)
      tip(0,.008,.371); tip(.038*k,.22,.412); tip(0,1,.001)
      tip(.038*k,.22,.414); tip(.324*k,1,.002); tip(0,1,.001)
      tip(0,.131,.231); tip(.038*k,.22,.412); tip(1.81*k,.864,.001)
    }
  }
  const n = 491, shape = new T.BufferGeometry()
  shape.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  shape.setAttribute('color',new T.Float32BufferAttribute(colors,4))
  const gleam = new T.MeshBasicMaterial({
    side:T.DoubleSide,vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,
  })
  const rays = new T.InstancedMesh(shape,gleam,n)
  rays.name = 'Sun arrows · all pointing at the island'
  rays.instanceMatrix.setUsage(T.DynamicDrawUsage)
  rays.frustumCulled = false
  s.live.add(rays)
  const rng = random(435)
  const tips = sequence(n,i=>{
    const x = -30+58*rng(), z = -24-29*rng()
    const y = Math.max(-5.87,shore(x,z))+.14+1.82*rng()
    return {end:new T.Vector3(x,y,z),size:new T.Vector3(.163+rng()*.349,7+29*rng(),.183+.29*rng()),
      speed:.86*rng()+.48,lag:2.396*i}
  })
  const up = new T.Vector3(0,1,0), direction = new T.Vector3(), pos = new T.Vector3()
  const tr = new T.Matrix4(), rotation = new T.Quaternion()
  const dark = at(4,50,'arrows went')
  s.script!.details.push((t,line)=>{
    const p = line-40000
    gleam.opacity = (.173+.45*ease(p,32.2,35))*(1-ease(p,49.86,dark+.257))
    rays.visible = gleam.opacity>.001
    if (!rays.visible) return
    tips.forEach(({end,size,speed,lag},i)=>{
      direction.copy(s.sun).multiplyScalar(196).sub(end).normalize()
      rotation.setFromUnitVectors(up,direction)
      pos.copy(end).addScaledVector(direction,1.6+1.55*sin(t*speed+lag))
      rays.setMatrixAt(i,tr.compose(pos,rotation,size))
    })
    rays.instanceMatrix.needsUpdate = true
  })
}

/** In the first chapter the land itself is a chart. A needle sweeps the
 * turf, three threads stitch the headland to the beach, and the fever
 * traces keep travelling even after the children have turned away. */
function embroidery(s: Stage) {
  const needle = group(s.live,0,.027,2.711)
  needle.name = 'Three norths · the revolving chart'
  const plate = station(s.fixed,'A compass let into the turf',0,2.711)
  make(plate,'The Round Pond · ring and graduations',m=>{
    for (const r of [.328,1.319,1.496]) m.hoop(brass,origin,r,.011,122,8)
    radial(96,(a,i)=>{
      const long = i%4===0
      m.rod(long?gilt:copper,[1.324*sin(a),.009,1.324*cos(a)],
        [(long?1.477:1.394)*sin(a),.009,(long?1.477:1.394)*cos(a)],long?.011:.006)
    })
    m.disc(copper,[0,.011,0],.201,.023,48)
  })
  const dyes = [0xff778c,0xffcf40,0x4addd9]
  make(needle,'Enamelled hands · three different answers',m=>{
    radial(3,(a,i)=>m.at(origin,[0,a,0],()=>{
      const hue = dye(glow,dyes[i])
      m.tube(hue,[[0,0,0],[0,0,1.051],[0,0,1.243]],[.031,.012,.002],8)
      for (const k of [-1,1]) m.rod(brass,[k*.084,0,.927],[0,0,1.246],.011)
    }))
    m.bead(gilt,origin,[.117,.034,.117],32,14)
  })
  for (let j=0;j<3;j++) {
    const path = (u: number): P=>{
      const x = 22*u-11, z = 2.619+.967*(j-1)+.421*cos(16*u+j)+.62*Math.abs(2*(u*11%1)-1)
      return [x,bluff(x,z)+.023,z]
    }
    make(s.fixed,`Stitches · mind ${j+1}`,m=>{
      m.tube(tone(dye(hemp,dyes[j]),2.81),sequence(353,i=>path(i/352)),.014,10,0,false,.173)
    })
    const pearl = group(s.live)
    make(pearl,'The course of a thought',m=>{
      m.bead(tone(dye(glow,dyes[j]),2.28),origin,.034,16,9)
    },[frame(0)])
    s.script!.details.push(t=>{ pearl.position.set(...path((t*.071+.31*j)%1)) })
  }
  s.script!.details.push(t=>{ needle.rotation.y = .41*t+.669*sin(1.135*t) })
}

export function island(s: Stage,v: Visit,sky: Air) {
  s.bounds = [-12,12,-3,15]
  s.heightAt = islandFloor
  shores(s,sky)
  canopy(s,v)
  headland(s,v.chapter===1)
  brig(s,v)
  watchFire(s,sky)
  if (v.chapter===1) embroidery(s)
  else if (v.start<=50) arrows(s)
  s.hideaway(9.65,12.6,pi)
}
