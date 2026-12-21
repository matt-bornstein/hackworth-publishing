import type { Vector3 } from 'three'
import { front, pi, sequence, signs, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { ease, mix, ramp, vec } from '../direction'
import { centre, ink, joint, mark, stitches, work } from '../props/bench'

const {sin,cos} = Math
const wool=ink(0x59405c), lining=ink(0x9b5a60), seam=ink(0xdec4a0)

/** Only the loose state: the two worn states belong to the fitted rigs.
 * Keep the berry-coloured lining, twin bosses and narrow ivory welts of
 * the original pattern. Origin is the off-centre fastening, not the hem. */
export function loose(s: Stage) {
  const root=joint(s.live,'Wendy’s travelling cloak · loose')
  mark(root,'fastening',0,0,0)
  const cloth=(u:number,v:number,side=0):P=>{
    const w=2*u-1, tail=v*v
    const fold=sin(14*pi*u+.49*sin(v*8))+ .43*sin(31*pi*u+v*2)
    const sway=3*sin(v*18+u*7)
    return [
      w*(73+168*v+54*tail)+sway+43*tail,
      -v*(756+11*sin(pi*5*u))+18*w*w+2*cos(12*u),
      (4+31*v)*fold+5*sin(v*31+u*22)+side*1.8,
    ]
  }
  work(root,'Mantle · wool, worn hem and pleated silk','cloth',m=>{
    for (const k of signs) {
      m.patch(k>0?wool:lining,122,53,(u,v)=>{
        const [x,y,z]=cloth(u,v,k)
        return [x,y,z,.86+.08*sin(53*u+v*13)+.05*cos(17*v),u*641,v*756]
      },false,k>0)
    }
    for (const u of [0,1]) {
      m.tube(seam,sequence(77,j=>cloth(u,j/76)),2.81,9)
      m.tube(lining,sequence(77,j=>cloth(.011+.978*u,j/76,1)),1.46,7)
      stitches(m,seam,91,.49,t=>cloth(.02+.96*u,t,1.084))
    }
    for (const v of [0,1]) {
      m.tube(seam,sequence(123,j=>cloth(j/122,v)),2.4,8)
      m.tube(seam,sequence(123,j=>cloth(j/122,.013+.974*v,1)),1.29,6)
    }
  })
  work(root,'Mantle · seventeen links between two bosses','brass',m=>{
    for (const k of signs) m.at([24*k,0,6],front,()=>{
      m.turn(seam,centre,[[-7,8],[-3,11],[0,11],[5,7],[7,4],[8,0]],28)
      m.hoop(ink(0xffe4b8),[0,2,0],9,1.45,26,7)
    })
    for (let i=0;i<17;i++) {
      const u=(i+.5)/17
      m.at([48*u-24,-15*sin(pi*u),12],i%2?front:centre,()=>m.hoop(seam,centre,2.49,.67,19,6))
    }
  })
  const rest=vec(.91,.023,-4.37)
  function hang(at: Vector3, yaw: number, turn: number, spread: number) {
    root.visible=true
    root.position.copy(at)
    root.rotation.set(.16*turn,yaw,.16*sin(pi*turn),'YXZ')
    root.scale.set(.49+.52*spread,1,.97)
  }
  function fling(at: Vector3, elapsed: number) {
    const u=ramp(elapsed,0,.923), floor=ease(elapsed,.744,1.015), snap=ease(elapsed,0,.242)
    root.visible=elapsed>=0
    root.position.copy(at).lerp(rest,u)
    root.position.y+=2.61*u*(1-u)
    root.rotation.set(-pi/2*ease(elapsed,.185,.876),mix(-.39,2*pi+.17,ease(u,0,1)),
      -.51*sin(pi*snap),'YXZ')
    root.scale.set(.73+.4*snap-.18*floor,1-.06*floor,1-.77*floor)
    // The trailing hem meets the planks before the clasp.
    if (u<1) root.position.y=Math.max(root.position.y,.026+.76*cos(root.rotation.x))
  }
  return {root,hang,fling}
}
