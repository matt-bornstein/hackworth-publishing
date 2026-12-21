import { radial, sequence, signs, tau, type P, type XY } from '../../../furniture/workshop'
import type { Direction } from '../direction'
import { brass, bronze, centre, flax, gold, ink, iron, ivory, joint, mark, oak, silver, stitches, work } from '../props/bench'
import { cos, half, PI, sin } from './marks'

const hide = ink(0xac6e48), shell = ink(0x663522), ivoryWood = ink(0xedcf9f)

export function hatchet(d: Direction) {
  const tool = joint(d.s.live,'Island axe')
  work(tool,'Axe · ash haft','oak',m=>{
    m.tube(oak,[[0,-107,6],[0,-72,0],[0,27,0],[0,149,4],[0,234,0],[0,278,0]],
      [18,14.7,13,14,16,14],26,48)
    m.bead(oak,[0,278,0],[14,2.9,14],24,6)
  })
  work(tool,'Axe · binding','hide',m=>{
    for (let i=0;i<19;++i) {
      const y = -61+i*6
      m.hoop(i%3===0 ? shell : hide,[0,y,0],14,3.4,26,7)
    }
    m.tube(flax,sequence(83,i=>[17.8*sin(i*.29),-62+i*1.36,17.8*cos(i*.29)]),1.14,5)
    for (const k of signs) m.hoop(flax,[0,k*6+199,1.67],16.1,2.6,26,7)
  })
  work(tool,'Axe · socket, thin cheeks and polished edge','steel',m=>{
    m.turn(iron,centre,[[208,17.2],[214,19],[254,19.4],[261,21],[265,18.1]],32,1.6,false)
    m.at([0,229,20],centre,()=>{
      const side = (u:number,v:number): XY => [u*(14-12*v), v*108]
      const blade = (r: number) => [
        side(1,0), side(.88,.55), side(1,r), side(-1,r), side(-.88,.55), side(-1,0),
      ]
      m.mould(iron,centre,[[-56,blade(1)],[-21,blade(.91)],[19,blade(.83)],[36,blade(.804)]])
      m.tube(silver,[[0,-56,108],[0,-21,98],[0,19,89],[0,36,86.8]],[2,3,3,4],7)
    })
    m.block(iron,[0,236,-33],[29,39,42],2)
  })
  mark(tool,'bit',0,.208,.1183)
  return tool
}

// One used pipe, passed around the same watch. The mortise is bored
// through; the cold end is a black, polished horn mouthpiece.
export function pipe(d: Direction) {
  const pipe = joint(d.s.live,'The watch pipe')
  work(pipe,'Briar · bowl and heel','oak',m=>{
    m.turn(shell,[0,0,41],[[-64,9],[-54,21],[-34,25],[-19,31],[11,29],[29,34],[43,33],[47,28],
      [47,24],[41,21],[26,21],[-19,17],[-21,1]],42,1,false)
    m.turn(ink(0x443225),[0,0,41],[[21,17],[23,20],[27,1]],29)
    radial(26,(a,i)=>m.bead(i%3 ? bronze : ivory,[28*sin(a),32,41+28*cos(a)],[3,5,3],8,6))
    m.at(centre,[half,0,0],()=>{
      m.turn(oak,centre,[[-202,8],[-177,9],[-105,13],[-45,12],[14,13],[22,16]],26)
    })
  })
  work(pipe,'Briar · horn mouthpiece and socket','hide',m=>{
    m.at(centre,[half,0,0],()=>{
      m.turn(ink(0x311e17),centre,[[-239,9],[-235,9],[-232,6],[-194,8.7]],27,.62)
      for (const y of [-72,-57,-42,0,8]) m.hoop(ivoryWood,[0,y,0],12.6,1.6,27)
    })
    for (const y of [-17,-10,29]) m.hoop(hide,[0,y,41],30,2.3,41)
  })
  mark(pipe,'ember',0,.029,.041)
  mark(pipe,'mouth',0,0,-.239)
  return pipe
}

export const dx = 1.33, dz = 2.326, skinHeight = .422
export function drum(d: Direction) {
  const body = joint(d.s.live,'The watchers’ drum',dx,0,dz)
  d.s.block(dx,dz,.646,.646)
  // A hollow shell with distinct staves. Radius changes through the arch;
  // each V-shaped stay stands off it and passes through the lacing band.
  work(body,'Signal · steamed walnut shell','oak',m=>{
    radial(31,(a,i)=>{
      const rose = (angle: number, radius:number): XY => [sin(angle)*radius,cos(angle)*radius]
      const plank = (r:number) => [rose(a,r),rose(a+.2,r),rose(a+.2,r-24),rose(a,r-24)]
      m.mould(i%3===0 ? shell : oak,centre,[[7,plank(265)],[29,plank(286)],
        [113,plank(293)],[257,plank(293)],[377,plank(288)],[408,plank(274)]])
    })
    for (const y of [22,389]) {
      m.hoop(ink(0x362427),[0,y,0],288,13,87,9)
      m.hoop(ink(0x8a3c24),[0,y+3,0],298,8,87,8)
    }
  })
  work(body,'Signal · laced hide and sliding stays','hide',m=>{
    const eye = (a:number,y:number,r=306): P => [sin(a)*r,y,cos(a)*r]
    for (const y of [35,384]) {
      m.turn(hide,[0,y,0],[[-22,285],[-19,303],[-13,309],[15,307],[21,296],[21,285]],96,1,false)
      for (const k of signs) stitches(m,flax,148,1.54,(v,lift)=>eye(tau*v,y+k*11,308+lift))
    }
    radial(19,(a,i)=>{
      for (const sign of signs) {
        const b = a+PI/19*sign
        const path: P[] = [eye(b,378),eye(b,358,313),eye(a,58,312),eye(a,37)]
        m.tube(i%3 ? flax : ivoryWood,path,5.2,11,53,false,26)
        m.bead(shell,eye(b,377,309),8.4,11,8)
      }
      const y = 76+64*sin(i*34.3)**2, reach = y*.122
      m.at(eye(a,y,311),[0,a,0],()=>{
        m.block(i%2 ? shell : hide,centre,[2*reach+12,29,14],3)
        m.bead(brass,[0,0,6.8],[4.6,4.6,2.9],10,5)
        for (const k of signs) m.rod(flax,[-reach-5,k*8,6],[reach+5,k*8,6],1.6)
      })
    })
  })
  const skin = joint(body,'Striking surface',0,skinHeight)
  work(skin,'Signal · worn calfskin','hide',m=>{
    m.turn(ivoryWood,centre,[[-22,289],[-13,297],[-6,294],[-1,281],[0,263]],108,1,false)
    m.patch(ivoryWood,88,29,(u,v)=>{
      const x = 263*v*cos(tau*u), z = 263*v*sin(tau*u)
      const wear = Math.exp(-((x+42)**2+(z-23)**2)/16000)
      return [x,0,z,.95-.32*wear+.04*sin(11*x+21*z),x,z]
    },true)
    m.hoop(shell,[0,-3,0],288,3.2,92)
    m.hoop(flax,[0,-6,0],294,2.1,93)
  })
  const stick = joint(d.s.live,'Signal beater',dx-.37,.034,dz)
  stick.rotation.x = half
  work(stick,'Signal · maple wand','oak',m=>{
    m.turn(oak,centre,[[-93,6],[-89,13],[-73,14],[-51,12],[24,11],[54,10],[280,8],[318,11]],24)
    for (const y of [-68,-59,49,58,262,274]) m.hoop(brass,[0,y,0],y>=49 ? 10 : 13,1.76)
  })
  work(stick,'Signal · rolled felt and the seam around the head','cloth',m=>{
    m.bead(ivory,[0,313,0],[31,34,31],38,23)
    m.hoop(hide,[0,313,0],30.9,1.6,38,6)
    stitches(m,flax,44,1.34,(u,lift)=>[(31+lift)*sin(tau*u),313+3*cos(tau*u*22),(31+lift)*cos(tau*u)])
    for (let i=0;i<13;++i) m.hoop(i%3 ? hide : shell,[0,6*i-49,0],12.5,3.1,27,7)
    m.hoop(gold,[0,41,0],11,1.14)
  })
  mark(stick,'felt',0,.313,0)
  return { body, skin, stick }
}
