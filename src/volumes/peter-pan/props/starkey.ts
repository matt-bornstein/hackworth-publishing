import type { Group } from 'three'
import { front, mix, pi, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { blue, brass, bronze, centre, gold, ink, iron, joint, mark, oak, silver, work } from './bench'

const { cos, sin } = Math

// V:30–32. A gentleman's travelling piece. Hook stops Starkey before
// anything happens; the stock, furniture and lock are exterior sculpture.
// The grain follows the wrist round the heel of the butt.
const wrist: P[] = [
  [-59,-46,23],[-55,-41,23],[-42,-30,21],[-16,-13,18],[1,0,17],
  [17,9,17.6],[30,10,19],[43,12,26],[54,15,28],[66,19,26],[73,21,19],
]
function stock(m: Workshop) {
  m.patch(oak,56,wrist.length-1,(u,_v,_i,j) => {
    const a = tau*u, [y,z,r] = wrist[j]
    return [.83*r*sin(a),y,z+1.17*r*cos(a),1+.109*sin(a*5+y*.054),y,u*106]
  },true)
  // Slightly asymmetric chequering, worn smooth by the heel of a hand.
  for (const side of signs) for (let i=0; i<9; i++) for (const k of signs) {
    m.tube(ink(0x5a2e19), sequence(15,j => {
      const t = j/14, y = mix(-37,21,t), a = side*pi/2+(i-4)*.14+.58*k*(t-.5)
      const s = wrist.findIndex(v => v[0] > y), [lo,b,w] = wrist[s-1], [hi,c,h] = wrist[s]
      const u = (y-lo)/(hi-lo), r = mix(w,h,u)
      return [.83*r*sin(a),y,mix(b,c,u)+1.17*r*cos(a)]
    }), [.12,.42,.38,.11], 6)
  }
  m.at([0,55,0],front,() => {
    m.mould(oak,centre,[
      [-25,13],[-18,18],[-4,22],[49,22],[81,20],[162,13],[239,11],
      [258,10.5],[263,10],[265,8],
    ].map(([z,r]) => [z,sequence(44,i => {
      const a = tau*i/44
      return [r*sin(a),r*.78*cos(a)+z*.027]
    })]))
  })
}

function furniture(m: Workshop) {
  // A broad butt cap with returns along both sides.
  m.at([0,-58,-45],[.69,0,0],() => {
    m.turn(brass,centre,[[-12,0],[-11,5.4],[-8.4,12],[-4,18],[-1,21],
      [1,21.6],[2,21.4],[2.65,20],[4.61,20.22],[5,19.86]],52,1.32)
    m.bead(bronze,[0,-10,0],[6,3.51,6],22,8)
  })
  for (const side of signs) m.tube(brass,[[side*18,-57,-45],[side*18.4,-44,-31],
    [side*15.3,-20,-15],[side*14.2,-14,-12]],[3.6,2.61,2.1,.57],9,23)
  for (const z of [113,201,248]) {
    m.at([0,62,z],front,() => {
      const r = z===113 ? 17.7 : 14.72
      m.turn(brass,centre,[[-5,r-.31],[-4,r+1.12],[-3.11,r+.54],[3.1,r+.57],[4,r+1.17],[5,r-.3]],48,1.32,false)
      for (const side of signs) m.outline(gold,[0,3.5*side,0],sequence(44,i =>
        [(r+.98)*sin(tau*i/44),1.32*(r+.98)*cos(tau*i/44)]),.68,6)
    })
  }
  // Real opening below the stock. The silver scroll returns into the
  // underside in front of the trigger; both ends are peened.
  m.tube(brass,[[0,7,17],[0,-4,31],[0,-6,55],[0,1,76],[0,24,83],[0,39,87],
    [0,41,102],[0,40,103]],[5.2,3.45,2.89,4.43],12,43)
  for (const side of signs) {
    m.tube(gold,[[3*side,8,15],[3*side,-4,34],[3*side,1,70],
      [3*side,36,84],[3*side,41,99]],[2,.86,1.26,.54],8,28)
    m.bead(brass,[side*18.7,56,34],[4.12,17.83,47],36,16)
    // Centre the inlay and screw heads on the convex lock plate.
    const at = (y: number,z: number,h = 0): P => [
      side*(18.7+h+4.12*Math.sqrt(Math.max(0,1-((y-56)/17.83)**2-((z-34)/47)**2))),y,z,
    ]
    for (const j of [-1,1]) {
      m.tube(bronze,sequence(46,i => {
        const a = tau*i/45, r = 10-i*.186
        return at(56+r*sin(1.61*a),34+j*(13-r*cos(1.61*a)),.07)
      }),[.33,.72,.31,.13],7)
      m.at(at(56,34+33*j),[0,0,-side*pi/2],() => {
        m.turn(iron,centre,[[-2,4],[.8,4],[1.2,3.77],[1.55,3.4]],18)
        m.block(blue,[0,1.53,0],[6,.22,.81])
      })
    }
    m.tube(gold,sequence(68,i => {
      const a = tau*i/68
      return at(56+13*sin(a),34+38*cos(a),.03)
    }),.52,6,0,true)
  }
}

function barrel(m: Workshop) {
  m.at([0,72,0],front,() => {
    m.turn(ink(0x606d76),centre,[[-12,12],[-10,15.7],[3,16.1],[8,14.87],
      [89,14.17],[100,13.5],[112,13.3]],8)
    m.turn(iron,centre,[[104,13.27],[110,14.63],[111,14.71],[113,14.1],[115,13.35],
      [275,12.4],[290,13.12],[296,14],[304,14.32],[305.1,14.72],[307.6,14.88],
      [309,14.5],[310,13.46,1.26],[310,9.81],[309,9.24,.52],[303,9.21,.19],
      [277,9.1,.037],[275,0,.024]],52,1,false)
    for (const [z,r] of [[117,13.48],[121,13.4],[298,14.18],[306,14.82]]) m.hoop(gold,[0,z,0],r,.76,54,6)
    for (const side of signs) for (let k=0; k<2; k++) m.tube(brass,sequence(84,j => {
      const t = j/83, a = pi+side*(.72+.12*cos(8*tau*t+k*pi))
      const r = 13.21-.68*t
      return [r*sin(a),124+t*139,r*cos(a)]
    }),[.24,.51,.34,.21],6)
  })
  m.block(brass,[0,87,276],[3,7,12],1.09)
}

export function pistol(root: Group) {
  work(root,'Pistol · chequered oak wrist and fore-end','oak',stock)
  work(root,'Pistol · octagon, banded muzzle and sight','steel',barrel)
  work(root,'Pistol · cast furniture, chased lock plate','brass',furniture)
  const hammer = joint(root,'hammer',-.024,.058,.014)
  work(hammer,'Pistol · swan neck on stud','steel',m => {
    m.tube(iron,[[0,0,0],[0,13,-4],[0,27,8],[0,40,3],[0,48,-6],[0,52,-7]],
      [7.44,5.18,6.12,4.1,2.48],16,34)
    m.block(blue,[0,35,11],[13,5.6,26],1.41)
    m.block(iron,[0,44,9],[12,4,17],.89)
    m.block(silver,[0,39,19],[10,4.8,16],1.41)
    m.turn(brass,[0,0,7],[[38,2.17],[51,2.17],[52,4],[54.51,4.4],[55.7,3.71]],24)
    m.at(centre,[0,0,pi/2],() => {
      m.turn(iron,centre,[[-3,9],[3,9],[5,8.51],[7.1,5.8]],32)
      m.hoop(gold,[0,5,0],8.31,.58,30)
      m.block(blue,[0,7.2,0],[9,.21,1.6])
    })
  })
  const trigger = joint(root,'trigger',0,.042,.049)
  work(trigger,'Pistol · curled trigger','steel',m => {
    m.tube(iron,[[0,3,0],[0,-6,-1],[0,-18,-5],[0,-25,-2],[0,-29,4]],
      [4.1,2.96,2.51,1.97,1.26],12,27)
    m.bead(silver,[0,-29,4],[2.23,2.17,2.51],12,6)
  })
  mark(root,'muzzle',0,.072,.31)
}
