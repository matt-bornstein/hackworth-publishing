import type { Matrix4 } from 'three'
import { tone } from '../../../furniture/finishes'
import { front, mix, pi, sequence, signs, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { beam, bow, stern } from './hull'
import { bolt, carve, clamp, frame, heart, hemp, iron, oak, pinchbeck, plank, rectangle, station, tar, zero } from './yard'

const { abs, max, min, sin } = Math
const companion = -3.82, halfWidth = .74, head = -3.4, foot = -6.7, grille = -8
const step = (z: number) => -2.25 * clamp((head-z)/(head-foot))

// The shoulder of each board meets the actual swept side, not the corner
// of an enclosing rectangle. Invert the shipwright's half-breadth table.
function end(x: number, side: number) {
  const run = side < 0 ? bow : stern
  const f = clamp((5.65-abs(x))/(5.65-beam(run)))
  return mix(7*side, run, f**(side < 0 ? 1/2.8 : 1/3.4))
}

function weatherDeck(m: Workshop, plugs: Matrix4[]) {
  const rng = random(14403)
  const outline = signs.flatMap(k => sequence<XY>(119, i => {
    const z = mix(bow, stern, k === 1 ? i/118 : 1-i/118)
    return [k*beam(z), z]
  }))
  // Oakum shows down the seams, except where the hold is actually open.
  m.face(tone(tar, .42), [0, -.015, 0], outline, false, undefined,
    [rectangle(companion, (head+grille)/2, halfWidth*2, head-grille)])
  let row = 0
  function board(x0: number, x1: number, back: number, fore: number) {
    const start = (x: number) => max(back, end(x,-1))+.002
    const stop = (x: number) => min(fore, end(x,1))-.002
    const span = min(stop(x0), stop(x1)) - max(start(x0), start(x1))
    const grain = 2*rng(), brown = tone(plank, .74+.31*rng())
    const margin = .003/(x1-x0)
    const width = [0, margin, 2*margin, .22, .54, .89, 1-2*margin, 1-margin, 1]
    const length = [0, .002, .008, ...sequence(7,i => (i+1)/8), .992, .998, 1]
    m.patch(brown, width.length-1, length.length-1, (_u,_v,i,j) => {
      const a = width[i], b = length[j], x = mix(x0+.0018,x1-.0018,a)
      const z = mix(start(x),stop(x),b)
      const w = max(0, 1-min(1-a,a)/margin/2, 1-min(1-b,b)/.008)
      const warp = .00085*sin(x*23+grain)*sin(6*z)+.00061*sin(12*z+grain)
      return [x,warp-.012*w*w,z,1-.61*w,z+grain,x+.4*grain]
    }, false, true)
    // A pair of countersunk treenails at every beam and at both butts.
    const count = max(1, Math.ceil(span/1.38))
    for (let j=0; j<=count; ++j) for (const f of [.23,.77]) {
      const x = mix(x0,x1,f), z = mix(start(x)+.074,stop(x)-.074,j/count)
      plugs.push(frame(x,.00045,z,grain+f))
    }
    // Splits start at the cut end and follow the long fibres of the board.
    if (rng()>.62) {
      const x = mix(x0,x1,.18+.6*rng()), length = .06+.29*rng()
      m.patch(tone(tar,.61), 2, 9, (u,v) => [
        x+.0018*sin(v*20+grain)+(u-.5)*.004*(1-.91*v), .0018, start(x)+v*length,
      ], false, true)
    }
  }
  for (const [l, r, n] of [[-5.65,-4.56,6],[-4.56,-3.08,8],[-3.08,5.65,48]]) {
    for (let i=0; i<n; ++i,++row) {
      const a = mix(l,r,i/n), b = mix(l,r,(i+1)/n)
      const spans = n === 8 ? [[bow,grille],[head,stern]] : [[bow,stern]]
      for (const [start,stop] of spans) {
        const low = max(start,end(a,-1),end(b,-1)), high = min(stop,end(a,1),end(b,1))
        const seams = [start]
        for (let z=-20+1.36*(row%4); z<high-.92; z+=5.44) if (z>low+.92) seams.push(z)
        seams.push(stop)
        for (let j=1; j<seams.length; ++j) board(a,b,seams[j-1],seams[j])
      }
    }
  }
}

/** The last stair ends below the waterline. The grating opens visually into
 * the lower hold, under the forecastle. Keep collisions on this deck only. */
function stairs(s: Stage) {
  const g = station(s,'Companionway · down to the prisoners',companion)
  const steps: Matrix4[] = [], posts: Matrix4[] = []
  const n = 15, pitch = (head-foot)/n
  for (let i=0;i<n;++i) {
    const z = head-(i+.5)*pitch
    steps.push(frame(0,step(z),z))
  }
  carve(g,'Worn companion treads and brass nosings',m => {
    m.block(oak,[0,-.045,0],[1.43,.09,.246],.009)
    m.block(heart,[0,-.125,.1],[1.43,.162,.045],.004)
    m.block(pinchbeck,[0,-.005,-.104],[1.357,.011,.026],.002)
    for (const k of signs) for (const z of [.082,-.065]) bolt(m,[k*.602,0,z],.009)
    for (let i=-3;i<=3;i++) m.block(tar,[0,.0001,.021*i],[1.22,.002,.002])
  }, steps)
  carve(g,'Tarred linings · split uprights in the hold',m => {
    for (const k of signs) {
      for (let i=0;i<14;i++) {
        m.block(i%2 ? heart : oak,[k*.741,-.092-.18*i,-5.7],[.09,.178,4.6],.004)
      }
      for (const z of [-7.89,-6.59,-5.03,-3.52]) {
        m.block(tar,[k*.667,-1.15,z],[.085,2.3,.137],.007)
        for (const y of [-.29,-.6,-.93,-1.37,-1.85]) {
          m.at([k*.626,y,z],[0,0,k*pi/2],()=>bolt(m,zero,.013))
        }
      }
      const a = k*.775
      m.block(heart,[a,.086,-5.7],[.14,.172,4.66],.015)
      m.block(oak,[a,.867,-5.7],[.093,.084,4.736],.021)
      for (const z of [-7.96,-6.84,-5.7,-4.56,-3.44]) posts.push(frame(a,.154,z))
      // Rope handrails descend with the steps. The top rails guard the
      // opening, rather than hovering in front of the climber at eye height.
      m.tube(hemp,sequence(126,i=>{
        const z=mix(-3.52,-6.57,i/125)
        return [k*.598,step(z)+.81-.024*sin(i*pi*2/125)**2,z]
      }),.028,15,0,false,.16)
      for (const z of [-6.57,-5.045,-3.52]) {
        m.rod(iron,[a,step(z)+.77,z],[k*.597,step(z)+.8,z],.012)
        m.at([k*.598,step(z)+.81,z],front,()=>m.hoop(iron,zero,.035,.007,26,7))
      }
    }
    m.block(plank,[0,-2.315,-7.35],[1.464,.13,1.31],.006)
    for (let j=-3;j<=3;j++) m.block(tar,[j*.2,-2.25,-7.35],[.003,.002,1.29])
    m.block(heart,[0,.085,grille],[1.663,.17,.15],.008)
    m.block(oak,[0,.86,grille],[1.648,.098,.107],.016)
    for (let i=-4;i<=4;i++) {
      m.disc(iron,[i*.147,-1.15,grille],.014,2.28,12)
      for (const y of [-.48,-1.76]) m.hoop(iron,[i*.147,y,grille],.021,.007)
    }
    for (const y of [-.48,-1.76]) {
      m.block(iron,[0,y,grille],[1.424,.07,.028],.005)
      for (const k of signs) m.at([k*.55,y,grille+.014],front,()=>bolt(m,zero,.011))
    }
    for (let j=0;j<6;j++) m.rod(iron,[(j-2.5)*.24,.16,grille],[(j-2.5)*.24,.84,grille],.016)
    // Cargo and floor seen between the bars.
    m.block(heart,[0,-2.35,-9.7],[2.37,.19,3.7])
    for (const k of signs) m.block(tar,[.97*k,-1.18,-9.7],[.18,2.33,3.7])
    for (let i=0;i<14;++i) m.block(heart,[0,-.091-.164*i,-11.38],[1.84,.16,.085],.006)
    m.block(tar,[0,-.087,-9.7],[2.22,.147,3.48])
    for (const k of signs) m.at([.46*k,-2.25,-10.15+k*.39],[0,k*.113,0],()=>{
      for (let j=0;j<4;++j) m.block(j%2?oak:heart,[0,.072+j*.141,0],[.735,.139,.92],.006)
      for (const x of [-.25,.25]) {
        m.block(iron,[x,.277,.471],[.042,.553,.023],.003)
        m.block(iron,[x,.57,0],[.042,.017,.952],.004)
        for (const y of [.046,.52]) m.at([x,y,.48],front,()=>bolt(m,zero,.011))
      }
    })
  })
  carve(g,'Companion guard · tenoned newels',m=>{
    m.turn(heart,zero,[[0,.054],[.025,.061],[.062,.057],[.11,.036],[.25,.029],
      [.345,.053],[.375,.051],[.441,.038],[.6,.038],[.652,.056],[.692,.05]],18)
    for(const y of [.071,.353,.649]) m.hoop(pinchbeck,[0,y,0],.053,.005,24,7)
  },posts)
  s.block(companion,grille,1.7,.2)
  for (const k of signs) s.block(companion+.725*k,-5.7,.282,4.66)
}

export function deck(s: Stage) {
  s.bounds = [-5.45,5.45,-19.8,17.25]
  s.heightAt = (x,z) => abs(x-companion)<halfWidth && z>=grille ? step(z) : 0
  const deck = station(s,'The waist · four-shift oak decking')
  const plugs: Matrix4[] = []
  carve(deck,'Oakum and scarf joints',m=>weatherDeck(m,plugs))
  carve(deck,'Split oak treenails',m=>{
    m.turn(heart,zero,[[-.003,.0124,.31],[.001,.0114,.68],[.0014,.0091]],10)
    m.block(tar,[0,.00137,0],[.015,.0003,.0016])
  },plugs)
  // Inscribe short runs inside the curve, so the observer can look over
  // the stern without stepping through the inside of the bulwarks.
  for (const k of signs) {
    for (let z=-20; z<17.5; z+=.25) {
      const room = min(beam(z),beam(z+.25))-.213
      s.block(k*(6+room)/2,z+.125,6-room,.25)
    }
  }
  stairs(s)
}
