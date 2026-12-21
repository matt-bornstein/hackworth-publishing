import { brass, bronze, tone } from '../../../furniture/finishes'
import { front, sequence, signs, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { rivet, scroll } from '../../../world/boroughs/relief'
import { half, random } from '../../../world/workshop'
import { portal } from './courts'
import { paving, pier, wall } from './masonry'
import { arch, barrel } from './vault'
import { ash, bed, iron, place, zero, type Yard } from './yard'

const rise = .14, going = .33, n = 8
const run = going*n, fall = n*rise
const upper = -3, lower = -11+run
const spring = 1.938, crown = .991, span = 3.78
export const landing = -2*fall

// The eye interpolates across just the nosing. At the centre of every
// tread the actors and the observer stand at the measured cut height.
function flight(distance: number) {
  const t = Math.max(0,Math.min(n,distance/going))
  const i = Math.floor(t), f = Math.max(0,Math.min(1,(t-i-.274)/.38))
  return -rise*(i+f*f*(3-2*f))
}

function level(_x: number, z: number) {
  return flight(upper-z) + flight(lower-z) || 0
}

// A single tread is three stones, the middle one cupped and polished
// by traffic. Each row continues round the lip onto the vertical face.
function step(m: Detail, depth: number, id: number) {
  const rand = random(id*61+1634)
  const cut = [-1.724,-.61+rand()*.23,.41+rand()*.19,1.724]
  const profile: P[] = [
    [depth+.003,-.003,.75],[depth-.011,-.002,.88],[depth*.61,0,1],
    [.043,0,1],[.017,-.002,.95],[.007,-.005,1.03],[.002,-.01,1],
    [0,-.023,.97],[.005,-.034,.87],[.021,-.038,.63],[.026,-.044,.49],
    [.03,-.084,.69],[.026,-.121,.67],[.024,-.144,.44],
  ]
  // Keep the bedding behind the riser except where the bottom stone
  // meets the landing. Overlap that joint under the two wearing surfaces.
  const front = id===n ? -.016 : .045
  m.block(bed,[0,-.113,(depth+.041+front)/2],[3.45,.16,depth+.041-front])
  for (let i=0;i<3;i++) {
    const w = cut[i+1]-cut[i], breakAt = rand()
    const stone = tone(ash,i===1?1.14:.92)
    m.patch(stone,22,profile.length-1,(u,_v,j,k)=>{
      const x = cut[i]+.004+(w-.008)*u, [z,y,t] = profile[k]
      const bruise = Math.exp(-((u-breakAt)**2*225+(k-5)**2*.45))
      const cup = Math.exp(-x*x*1.742)
      const wear = .007*cup+.003*rand()+.013*bruise
      const joint = j===0 || j===22 ? .02 : 0
      return [x,y-wear-joint,z+(k<3?0:wear+joint),t*(1-.27*bruise-11*joint),x+id,y-z]
    })
  }
}

function rail(m: Detail, side: number) {
  // Round iron lets into drilled sockets. Plates and stems go into the
  // wall; the small curled support actually touches the palm rail.
  const y = (z: number) => .944 + Math.max(-1,Math.min(0,z/run))*fall
  const rail = sequence<P>(29,j=>{
    const z = -run-.264+(run+.528)*j/28
    return [0,y(z),z]
  })
  const first = rail[0], last = rail.at(-1)!
  m.tube(iron,[[side*.335,first[1]-.113,first[2]-.07],[side*.063,first[1],first[2]-.051],
    ...rail,[side*.063,last[1],last[2]+.04],[side*.335,last[1]-.113,last[2]+.07]],.027,14,88)
  m.tube(tone(brass,.69),rail.map(([x,h,z])=>[x-side*.016,h+.017,z]),.0038,7)
  for (const z of [-.173,-run/2,-run+.174]) {
    m.at([side*.249,y(z)-.133,z],[0,-side*half,0],()=>{
      m.at(zero,front,()=>{
        m.turn(iron,zero,[[-.034,.051],[-.011,.074],[.002,.081],[.011,.079],[.016,.069]],25,1.34)
        m.turn(bronze,zero,[[.012,.047],[.021,.046],[.025,.038],[.042,.033]],19)
      })
      for (const k of signs) for (const j of signs) rivet(m,brass,[k*.04,j*.061,.015],.009)
      m.tube(iron,[[0,0,.031],[0,-.006,.167],[0,.021,.231],[0,.111,.249]],.016,11,16)
      m.at([0,.007,.142],[0,half,0],()=>scroll(m,bronze,[0,-.055,0],.061,1.571,-1))
      m.turn(iron,[0,.085,.249],[[0,.016],[.01,.029],[.018,.036],[.032,.036]],18)
    })
  }
}

export function stair(yard: Yard) {
  const s = yard.s
  s.heightAt = level
  paving(yard,[0,-fall,-7],3.46,8-2*run)
  for (const [z,y] of [[upper,0],[lower,-fall]]) {
    for (let i=0;i<=n;i++) {
      const nose = z-Math.min(n,i+.5)*going
      const depth = i===0 || i===n ? going/2 : going
      yard.stamp(`Hollowed step · ${i}`,place([0,y-i*rise,nose]),m=>step(m,depth,i))
    }
    for (const k of signs) {
      yard.stamp(`Raking handrail · ${k}`,place([k*1.463,y,z]),m=>rail(m,k))
      s.block(k*1.574,z-run/2,.308,run+.656)
    }
    barrel(yard,[0,y+spring-fall/2,z-run/2],span,run,crown,fall/run)
  }
  barrel(yard,[0,spring-fall,-7],span,8-2*run,crown,0)
  for (const k of signs) {
    const x = 1.704*k
    wall(yard,[x,landing,-7],-k*half,8,spring-landing+.61,'granite',.49)
    // Beyond the descending side walls there is solid ground, not a
    // second walkable route to the lower floor at the wrong elevation.
    s.block(k*4.164,-7,5,8)
    s.block(k*6.317,-13.3,.654,4.6)
  }
  for (const z of [-4.32,-5.64,-7,-8.36,-9.68]) {
    const y = level(0,z)
    arch(yard,[0,y,z],0,span,spring,crown)
    for (const k of signs) pier(yard,[k*span/2,y-.127,z],spring+.127,.576,.533)
  }
  portal(yard,[0,0,upper],span,spring,crown,3.8)
  portal(yard,[0,landing,-11],span,spring,crown,3.48)
}
