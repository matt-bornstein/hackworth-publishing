import { tone } from '../../../furniture/finishes'
import { front, mix, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { centre, clamp, coat, ink, mark, mount, piece } from './bench'

const { abs, cos, max, min, PI, sin, sqrt } = Math
const silver = ink(0xe2ddd2), blued = ink(0x425065), brass = ink(0xc19451)
const gold = ink(0xefca82), dark = ink(0x4d3827), iron = ink(0x656366)

// The blade is crowned at the shank and ground nearly flat underneath.
// Both bevels meet along one nicked edge. Author the wear on that surface
// so the plaster travels with the tool even when it is turned over.
function trowelPoint(side: number, u: number, v: number): P {
  const z = 49 + 236*v
  const heel = max(0, 1 - v/.162)
  const w = 62.75*sqrt(1 - heel*heel)*(1 - max(0, (v-.162)/.838)**1.24)
  const edge = abs(u)
  const burr = sin(1.36*z + 9*u)*.14 + .09*cos(z*.27) - .55*max(0, cos(.73*z)-.83)
  const x = u*w*(1 + edge**6*burr/63)
  const crown = side > 0 ? 2.15 + 1.24*(1-v)**4 : 1.37
  const face = (1-.55*edge**2)*min(1,(1-edge)*26)*clamp(w/7)
  const y = -54 + side*face*(crown + .055*sin(.21*z + .32*x) + .04*cos(.18*x))
  return [x, y, z]
}

function steelLeaf(m: Workshop) {
  const columns = [-1,-.982,-.961,-.924,...sequence(21,i => (i-10)*.085),.924,.961,.982,1]
  for (const side of signs) {
    m.patch(ink(0xb2b4b1), columns.length-1, 88, (_,t,i) => {
      const u = columns[i], v = t**1.42
      const [x,y,z] = trowelPoint(side,u,v)
      const burnish = abs(u) > .96 ? 1.34 : .83 + .16*abs(u) + .06*cos(x*.32+v)
      const scale = 1 - .51*max(0, 1 - Math.hypot(x, z-98)/38)
      return [x,y,z,burnish*scale,z,x]
    }, false, side > 0)
  }
  // The forged shank has an upsetting at both bends and a spreading weld.
  m.tube(iron, [[0,0,63],[0,0,77],[0,-1.8,84],[0,-6.4,90],[0,-34,100],
    [0,-41,105],[0,-46,112]], [8,7.7,7.9,7.2,5.8,6.1,8.2], 16, 30)
  m.turn(iron,[0,0,111],[[-51.5,12,.6],[-50,12],[-49.4,11.3],[-48.7,10.7],[-45,8],[-43.4,6]],40,1.74)
  const rng = random(75)
  radial(35, a => {
    m.bead(tone(iron,.58+.62*rng()),[11.2*sin(a),-49.6,111+19.6*cos(a)],
      [1.3+rng(),.5+.76*rng(),1.32+1.4*rng()],8,4)
  })
  m.at(centre,front,()=>{
    m.turn(iron,centre,[[-73,3],[-72.7,4.9],[-71.6,6],[-70.7,6]],32)
    m.turn(blued,centre,[[65,11.3],[67,11.9],[68.8,11.4],[70.5,9],[71,7.75]],40)
  })
}

function oldLime(m: Workshop) {
  const rng = random(77), lime = ink(0xc7bb9e)
  for (let i=0; i<96; i++) {
    const side = i < 76 ? 1 : -1
    const u = (2*rng()-1)*.88, v = .034 + (i%5 ? .26 : .66)*rng()
    const [x,y,z] = trowelPoint(side,u,v)
    const r = .36 + 2.18*rng()**3
    m.bead(tone(lime,.61+.45*rng()),[x,y,z],[r,.32*r,1.42*r],7,4)
    if (i%6 === 0) {
      m.tube(tone(lime,.75),sequence(9,j => trowelPoint(side,u+.006*sin(j*i),v+j*.009)),
        [.11,.41,.57,.32,.13],5)
    }
  }
  for (let j=0; j<11; j++) {
    const a = j*2.38
    m.bead(lime,[11.6*sin(a),-49.7,111+20.5*cos(a)],[1.17,1,2.46],8,4)
  }
}

export function trowel(s: Stage) {
  const root = mount(s.live,'Montresor’s trowel')
  piece(root, 'Steel leaf · forge weld and swan neck', coat('steel'), steelLeaf)
  piece(root, 'Ash haft · thumb wear and lathe stops', coat('wood'), m => m.at(centre,front,()=>{
    m.turn(ink(0xa56a3c),centre,[[-71,5,.66],[-70,11],[-68,14.3],[-65,16.3],[-61,17.2],
      [-57,17.3],[-56,16.8,.69],[-54.8,16.8,.7],[-54,17],[-40,16.4],[-22,17.7,1.11],
      [-9,18.3,1.19],[9,18.1,1.16],[23,17],[37,14.9,.92],[48,13.7],[53,14.5],[57,13.9,.7]],56,.94)
    for (const y of [-56,-54.7,48,51]) {
      const r = y<0 ? 16.87 : y===48 ? 13.8 : 14.31
      m.outline(dark,[0,y,0],sequence(52,i=>[r*sin(i*tau/52),.94*r*cos(i*tau/52)]),.35,6)
    }
  }))
  piece(root, 'Trowel · peened ferrule', coat('bronze'), m => m.at(centre,front,()=>{
    m.turn(brass,centre,[[54,13.3,.68],[54.8,14.6],[56,14.7],[57,14],[63.8,13.6],
      [64.6,13.87],[65.8,13.91],[67,12.5],[67.4,11.6,.72]],48)
    for (const y of [57.7,63.4]) m.hoop(dark,[0,y,0],y<60?13.93:13.65,.26,48)
    for (const side of signs) m.bead(silver,[side*13.72,60.3,0],[.81,1.7,1.81],14,6)
  }))
  piece(root,'Dry lime · grains and drag marks',coat('crumbs'),oldLime)
  mark(root,'Trowel tip',0,-.054,.285)
  return root
}

// A family weapon rather than a new dress sword. The shallow paired
// fullers die out well before the point; separate polished edge facets
// catch the light as the point feels its way through the dark.
function width(y: number) {
  return (10.4 - .0067*(y-118))*clamp((1000-y)/68)**.72
}

function facet(u: number, y: number): number {
  const flute = max(0,1-abs(abs(u)-.22)/.151)*clamp((410-y)/170)
  return (3.21 - .00227*(y-118))*(1-abs(u)-.208*flute)*clamp((1000-y)/68)**.73
}

function blade(m: Workshop) {
  const edges = [-1,-.972,-.81,-.36,-.274,-.22,-.16,-.067,-.022,0,.022,.067,.16,.22,.274,.36,.81,.972,1]
  const stops = [101,117,121,140,158,184,232,262,301,341,374,410,505,651,776,876,932,962,984,994,999,1000]
  for (const side of signs) {
    m.patch(ink(0xe2e3df),edges.length-1,stops.length-1,(_u,_v,i,j)=>{
      const y = stops[j], u = edges[i], x = width(y)*u
      const d = y<239 ? abs(u)<.39 ? .44 : .76 : 1
      const finish = abs(u)>.95 ? 1.33 : abs(u)===.22 ? d*.66 : d
      return [x,y,side*facet(u,y),finish,y,x]
    },false,side<0)
  }
}

function inlay(m: Workshop) {
  for (const side of signs) {
    const point = (u: number,y: number): P => [width(y)*u,y,side*(facet(u,y)+.047)]
    for (const k of signs) {
      m.tube(brass,sequence(19,j=>point(k*.373,122+j*6.34)),[.27,.16,.16,.07],5)
      for (let i=0; i<5; i++) {
        const y = 134+i*19
        m.tube(gold,sequence(25,j=>{
          const a = j*tau/24
          return point(k*(.3+.192*sin(a)+.084*cos(a)),y+7.2*cos(a))
        }),[.04,.22,.15,.21,.04],5)
        m.bead(gold,point(k*.28,y),[.72,1.34,.19],8,4)
      }
    }
    m.tube(gold,sequence(31,i=>point(0,121+i*5)),[.18,.21,.08],5)
  }
}

function pommel(m: Workshop) {
  m.turn(brass,centre,[[-115,0],[-114.6,2],[-113.5,3.7],[-111.1,4.2],[-110,6.5],
    [-108,7],[-107,6.8],[-105.7,8.5],[-104,9.5]],44)
  const rows: P[] = [[-105,8.1,0],[-101,13.3,1.2],[-96,16.9,2],[-90,18.6,2.3],
    [-85,18.8,2.2],[-80,18,1.98],[-73,15.7,1.6],[-68,11.8,1],[-66,11.1,0]]
  m.flutes(ink(0xb68b52),centre,14,rows,.256)
  radial(14,a=>m.tube(gold,rows.map(([y,r],i)=>{
    const q = a+.256*i/(rows.length-1)
    return [r*sin(q),y,r*cos(q)]
  }),[.23,.6,.74,.56,.26],7))
  m.turn(dark,centre,[[-66.4,11.2],[-65,11.7],[-62,11.5],[-59,11.8],[-57,12.8]],40)
  for (const [y,r] of [[-105,8.6],[-66,11.4],[-62,11.7],[-58,12.4]]) m.hoop(gold,[0,y,0],r,.89,36,7)
}

function grip(m: Workshop) {
  // A pair of opposed, twisted silver wires wound over dark leather.
  for (const k of signs) {
    m.tube(k>0 ? silver : brass,sequence(466,i=>{
      const a = tau*i/31, r = 12.43 + 1.34*sin(PI*i/465)
      return [r*sin(a),-55+106*i/465+.54*k,r*.872*cos(a)]
    }),.62,9,0,false,5.3)
  }
  for (const y of [-55,51]) {
    for (const k of signs) {
      m.tube(gold,sequence(112,i=>{
        const a = tau*i/112, r = 12.96 + .48*k*cos(9*a)
        return [r*sin(a), y + 1.39*k*sin(9*a), r*.88*cos(a)]
      }),1.04,7,0,true)
    }
  }
}

function quillons(m: Workshop) {
  m.turn(brass,centre,[[49,12.6],[52,13.4],[56,14.6],[66,12.4],[69,10.5]],40)
  for (const side of signs) {
    m.tube(brass,[[0,61,0],[side*24,63,0],[side*49,62,0],[side*77,57,0],
      [side*92,59,0],[side*100,66,0],[side*106,68,0]],[7,4.8,4,3.47,3.3,3.9,4.6],14,27)
    m.bead(gold,[side*106,68,0],[6,6.9,6.5],18,9)
    // Finger rings loop back upon the cross. Neither closes the grip.
    m.tube(brass,[[side*9,59,2],[side*14,76,2],[side*28,82,2],[side*37,76,2],
      [side*39,62,2]],[3.2,2.37,2.13,2.63],10,21)
  }
  // Knuckle bow sweeps out from the cross and returns to the pommel.
  const bow: P[] = [[64,59,0],[66,47,0],[65,23,0],[60,0,0],[49,-27,0],
    [36,-46,0],[26,-55,0],[10,-63,0]]
  m.tube(brass,bow,[4.1,3.6,3.2,4.5,4,3.3,3.1,4.4],14,38)
  for (const side of signs) {
    m.tube(gold,bow.map(([x,y,z])=>[x,y,z+side*3.42]),[.89,.45,.93,.51],7,34)
  }
}

function cup(m: Workshop) {
  // Pierced cup, open towards the hand. Ribs and doubled scrolls run on
  // the same domed surface. What shows through the filigree is the hand.
  const dome = (a: number,t: number,lift=0): P => {
    const arc = mix(.249,1.457,t), r = (58+lift)*sin(arc)
    return [r*sin(a),64+(47+lift)*cos(arc),r*cos(a)]
  }
  m.turn(brass,centre,[[66,54],[66,58.1],[67,59.4],[69,59.8],[71,58.8],
    [72,57.4],[72,54.3],[70,54],[66,54]],80,1,false)
  for (const y of [66.9,70.6]) m.hoop(gold,[0,y,0],58.9,.97,80,8)
  radial(64,a=>m.bead(gold,[59.5*sin(a),68.71,59.5*cos(a)],1.22,7,4))
  radial(12,(a,i)=>{
    const b = a + PI/12
    m.tube(brass,sequence(15,j=>dome(a,j/14)),[3.6,2.4,2,2.44,3.28],10)
    m.tube(gold,sequence(17,j=>dome(a,j/16,2.14)),[.39,.82,.54,.68],6)
    for (const k of signs) {
      m.tube(k===1?gold:brass,sequence(26,j=>{
        const t = j/25
        return dome(b+k*(.037+.147*sin(PI*t)),.108+.891*t)
      }),[1.67,1.18,1.61,1.03,2],7)
      m.tube(brass,sequence(22,j=>{
        const t = j/21, a = t*tau*1.13
        return dome(b+k*(.078+.085*(1-t*.81)*sin(a)),.655+.238*(1-t)*cos(a),.56)
      }),[1.14,.91,.86,1.12],7)
    }
    m.bead(i%2 ? gold : brass,dome(b,.421,1.36),2.38,12,6)
  })
  m.turn(brass,centre,[[102,12],[104,18],[106,19.6],[109,17.1],[110.5,15.6],[113,14],
    [115,14.5],[116.6,14.4],[118,12]],56)
  m.hoop(gold,[0,109,0],17,.96,52,7)
}

function scabbard(s: Stage) {
  const root = mount(s.live,'Rapier · leather scabbard')
  piece(root,'Ox-blood hide · welt and hollow throat',coat('leather'),m=>m.at(centre,front,()=>{
    const sections: P[] = [[145,15,7],[159,15,7],[177,14.8,7],[310,14.1,6.7],[564,12.4,6.24],
      [815,10.5,5.4],[909,9.5,5.1],[969,8.28,4.7],[994,7.7,4.6],[1007,6.1,4.2],
      [1008,0,0],[1005,0,0],[1004,3.7,2.7],[994,4.2,3.2],[963,6.3,3.4],[908,7.46,3.68],
      [815,8.13,3.85],[564,9.85,4.32],[310,11.3,4.66],[145,12.34,5.1],
      [118.28,12.57,5.25],[118.08,12.73,5.47],[118.12,13.46,6.52]]
    const wall = (p: P[], inside: boolean) => m.patch(ink(inside?0x291d19:0x642e24),48,p.length-1,
      (u,_v,_i,j)=>{
        const [y,x,z] = p[j], a = tau*u
        const welt = max(0, cos(a))**84
        return [x*sin(a),y,z*(cos(a) + (inside ? 0 : .133)*welt),1-.32*welt,y,u*76]
      },true)
    wall(sections.slice(0,11),false)
    wall(sections.slice(11),true)
    const outer = (y: number) => {
      const i = sections.findIndex(row=>row[0]>y)
      const [a,,r] = sections[i-1], [b,,p] = sections[i]
      return mix(r,p,(y-a)/(b-a))
    }
    for (const side of signs) m.tube(ink(0x291919),sequence(62,i=>{
      const y = 155 + i*12.9
      return [side*1.28,y,outer(y)*1.06]
    }),.48,6)
    for (let i=0; i<134; i++) {
      const y = 159+i*5.8, t = outer(y)*1.13
      m.tube(ink(0xb69369),[[-1.34,y,t-.47],[0,y+1.66,t+.2],[1.34,y+3.52,t-.46]],.34,5)
    }
  }))
  piece(root,'Scabbard · frog stud, locket and chape',coat('bronze'),m=>m.at(centre,front,()=>{
    // Open mouth with a rolled lip; there is no disc across the blade.
    m.turn(brass,centre,[[145,14.1],[141,14.1],[121,13],[118.7,12.85],[118,13.34],[118,16.9],
      [119,17.15],[121,17.1],[122,16.3],[148,15.81],[151,16],[153,15.9],[154,15.4],
      [154,14.54],[145,14.1]],56,.46,false)
    for (const y of [124,126,145,151]) {
      m.outline(y===126 ? dark : gold,[0,y,0],sequence(42,i=>[16*sin(tau*i/42),7.48*cos(tau*i/42)]),.59,7)
    }
    m.at([0,136,6.9],front,()=>m.turn(brass,centre,[[0,6],[1.2,6],[3.1,3.4],[8.4,3.4],
      [9,6],[10,7],[12.2,7],[13.1,6.8],[14.7,2.4],[14.8,0]],30))
    m.turn(brass,centre,[[942,8.11],[942,10.81],[944,11.1],[948,10.43],[978,9.11],
      [1006,8.22],[1013,7.2],[1016,5.4],[1019,5.2],[1021,6.11],[1025,6],
      [1028,4.2],[1030,0]],36,.58,false)
    for (const k of signs) {
      m.tube(gold,[[k*8,950,3.81],[k*3.7,966,5.2],[0,983,5.07],[k*4.7,997,4.11],
        [k*5.1,1009,3.65],[0,1019,3.24]], [.8,.52,.49,.82],7,27)
    }
  }))
  return root
}

/** Grip at zero for both pieces. The point is 882 mm beyond the locket. */
export function rapier(s: Stage) {
  const root = mount(s.live,'Montresor’s rapier')
  piece(root,'Rapier · diamond blade and paired fullers',coat('steel'),m=>m.at(centre,front,()=>blade(m)))
  piece(root,'Rapier · plaited wire and pierced cup',coat('bronze'),m=>m.at(centre,front,()=>{
    grip(m)
    pommel(m)
    cup(m)
    quillons(m)
    inlay(m)
  }))
  piece(root,'Rapier · leather grip',coat('leather'),m=>m.at(centre,front,()=>{
    m.turn(ink(0x301e1a),centre,[[-58,12],[-52,12.52],[-36,13.06],[-18,13.45],
      [0,13.59],[23,13.32],[35,12.93],[51,12.54]],40,.87)
  }))
  mark(root,'Rapier point',0,0,1)
  return { blade:root, sheath:scabbard(s) }
}
