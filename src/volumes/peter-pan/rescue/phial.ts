import { Euler, Mesh, Quaternion, Vector3, type Group } from 'three'
import { radial, sequence, type P } from '../../../furniture/workshop'
import { cellar } from '../../amontillado/objects/liquid'
import { brass, bronze, centre, gold, ink, iron, joint, mark, silver, work } from '../props/bench'
import { ease, mix } from '../time'

const { cos, sin } = Math
const honey = ink(0xd7dbbc), enamel = ink(0x153e52)
const lip = .084
const inside: P[] = [
  [-48,0,0],[-47.3,6,6],[-46,11,11],[-44,14,14],[-41,15,15],
  [38,15,15],[44,14.46,14.46],[48,13.5,13.5],[52,11,11],[55,6.4,6.4],
  [58,3.1,3.1],[61,1.86,1.86],[81,1.56,1.56],[84,1.64,1.64],
]

/**
 * No label. A pocket scent bottle that has had several owners. Five little
 * signets set into the gilt foot; the carried ring has become a spring cap.
 * The bore is open right down to the belly. Bench measurements in mm.
 */
export function phial(parent: Group) {
  const root = joint(parent,'The captain’s phial')
  // 35.19 mm across the proud parts of the cut glass, measured against
  // the closed thumb. Keep the full length and the location of the bore.
  root.scale.set(.934,1,.934)
  const mouth = mark(root,'Drawn neck',0,lip,0)
  const lid = joint(root,'Spring seal',.007,.081)
  work(root,'Phial · hollow and drawn lip','glass',m=>{
    m.turn(honey,centre,[[-53,0],[-52.9,13],[-51,16.8],[-46,18],[-43,18.2],
      [40,18.2],[45,17.6],[49,16.4],[53,14.27],[57,9.77],[60,6.96],[64,5.1],
      [75,4.88],[78,5.8],[79,5.7],[80,4.94],[82.9,4.3],[83.8,3.74],[84,2.3],
      ...inside.slice().reverse().map(([y,r]):[number,number]=>[y,r])],72,1,false)
    radial(12,(a,i)=>{
      const r=16.21+.28*sin(i*7)
      m.bead(honey,[r*sin(a),10*cos(a*6)+18*sin(a*5),r*cos(a)],
        [.31,1.11+.43*cos(7*a),.31],8,6)
    })
  }).renderOrder=2
  work(root,'Phial · spiral cuts','glass',m=>{
    m.flutes(ink(0xe3efdc),centre,24,[[-44,18.4,.02],[-39,18.84,.69],
      [31,18.84,.69],[39,18.49,.31],[44,17.8,.07]],.39)
  })
  work(root,'Phial · five broken rings','brass',m=>{
    m.turn(bronze,centre,[[-54,0],[-54,15],[-53,19],[-52,19.8],[-50,20],[-48,19.8],
      [-42,19.44],[-40,18.5],[-40,17.9],[-51,16.5],[-53,0]],64,1,false)
    for(const [y,r,gauge] of [[-51,19.8,.71],[-42,19.27,.67],[-40,18.48,.43],[38,18.5,.58],
      [40,18.36,.71],[60,7.1,.72],[62,6.17,.48],[68,5.19,.5],[76,5.92,.76]]) {
      m.hoop(gold,[0,y,0],r,gauge,72,7)
    }
    radial(5,(a,i)=>m.at([0,-46.36,0],[0,a,0],()=>{
      m.at([0,0,19.63],[Math.PI/2,0,0],()=>{
        m.hoop(gold,centre,3.63,.57,26,8)
        m.bead(enamel,[0,.26,0],[3.19,.55,3.19],21,9)
        // Five different old punches, each bitten out of the blue.
        radial(3+i,t=>m.bead(silver,[1.59*sin(t),.73,1.59*cos(t)],.47))
      })
      for(const s of [-1,1]) m.tube(brass,[[3.6*s,0,19.81],[6*s,.36,19.41],
        [9*s,2,17.94],[11.2*s,1.9,16.42],[10.8*s,.14,16.62]],[.7,.51,.29],7,12)
    }))
    // Two crossing strands guard the weak glass at the shoulder.
    radial(6,a=>m.tube(gold,sequence(23,j=>{
      const t=j/22, r=18.43-10.93*t*t, b=a+.76*t
      return [r*sin(b),40+20*t,r*cos(b)]
    }),[.45,.65,.48],7))
    m.turn(bronze,centre,[[74,5.09],[75,6.3],[79,6.47],[80,6.1],[80,4.95]],54,1,false)
    m.block(brass,[6.31,78.8,0],[3.03,4.5,4],.46)
    m.rod(iron,[7,81,-4],[7,81,4],.91,.91,12)
    for(const s of [-1,1]) m.bead(gold,[7,81,4*s],1.13,12,8)
  })
  work(lid,'Phial · hinged daisy','brass',m=>{
    m.turn(gold,[-7,0,0],[[3,5.3],[3.31,6.24],[4,6.7],[4.86,6.25],[5.96,5.72],[6.36,3.18]],48)
    m.disc(iron,[-7,3.09,0],3.34,.36,29)
    for(const s of [-1,1]) m.tube(brass,[[-4,5,1.53*s],[-1,4.95,2.81*s],
      [.1,2.44,2.87*s],[0,0,2.86*s]],1,9,9)
    radial(9,a=>m.at([-7,6,0],[0,a,0],()=>{
      m.bead(silver,[0,0,3.44],[.83,.72,2.02],11,7)
      m.bead(iron,[0,.6,3.38],[.14,.16,1.42])
    }))
    m.bead(enamel,[-7,6.4,0],[2.13,1.91,2.13],23,9)
  })
  const pour = cellar(root,0xffcf24,inside)
  const liquid = root.getObjectByName('Wine · free surface and meniscus') as Mesh
  liquid.name='Phial · yellow liquor'
  return {
    root, mouth,
    tilt(open: number, fraction: number, t: number) {
      lid.rotation.z=-2.31*open
      pour(false,fraction,t)
    },
  }
}

// The left hand trembles. The glass is positioned by its lip during
// the pour, so a detached drop can take the exact position of the lip
// *at release*, independent of the frame rate or direction of playback.
export function pouring(t: number) {
  const shake = .42+.58*ease(t,0,2.14)
  const yaw = -2.02+.08*sin(t*8)
  const pitch = mix(2.17,2.44,ease(t,0,2.55))+.035*sin(13*t)
  const angle = new Quaternion().setFromEuler(new Euler(pitch,yaw,.052*cos(t*15),'YXZ'))
  const spout = new Vector3(
    4.12+shake*(.009*sin(17.3*t)+.006*cos(10*t)),
    1.328+.004*sin(14.2*t),
    -.68+shake*(.011*cos(12.2*t)-.004*sin(9*t)))
  const grip = spout.clone().sub(new Vector3(0,lip,0).applyQuaternion(angle))
  return { angle, grip, spout }
}
