import type { Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { front, mix, oval, pi, radial, ring, sequence, signs, tau, type Workshop, type XY } from '../../../furniture/workshop'
import {
  brass, bronze, centre, chalk, ebony, flax, gold, ink, inkBlue, iron, ivory, joint, mark, oak, silver, work,
} from './bench'

const { cos, sin } = Math

// I:5–11. A little account book, long enough to fit a year's household
// figures. Sewn gatherings, marbled endleaf, blind and gold tooling.
function gatherings(m: Workshop) {
  m.block(ink(0xc7aa83),[2,0,0],[151,208,25.15],1.07)
  for (let i=0; i<58; i++) {
    const z = -12.4+i*.43
    const dye = tone(ivory,.82+.14*cos(37*i))
    for (const k of signs) m.rod(dye,[-73,k*104,z],[77.4,k*(104+.36*sin(19*i)),z],.22,.28,5)
    m.tube(dye,[[77.4,-104,z],[77.81+.31*cos(7*i),-44,z],[77.68+.52*sin(3*i),92,z],
      [77.4,104,z]],.32,5)
  }
  m.block(ivory,[2,0,12.62],[152,208,.39],.14)
  for (let i=0; i<24; i++) {
    const y = 77-7.43*i
    m.rod(ink(0x69869b),[-66,y,12.86],[71,y,12.86],.16,.16,5)
  }
  for (const x of [-63,-51,35,57,65]) m.rod(ink(0xaa5d4e),[x,-94,12.89],[x,91,12.89],.19,.19,5)
  // The red tape actually comes over the head of the block.
  m.patch(ink(0x933745),8,34,(u,v) => {
    const x = 48+7.32*u-3*sin(6*v), y = mix(103,-117,v)
    return [x,y,13.08+.22*sin(14*v),.91+.073*cos(18*u),x,y]
  },false,true)
}

function hinges(m: Workshop) {
  const claret = ink(0x612e31)
  m.block(claret,[3,0,-15],[164,220,4],1.22,3.14)
  m.patch(claret,24,5,(u,v) => {
    const a = pi*u
    return [-79-6.21*sin(a),220*v-110,-17*cos(a),.81+.24*sin(a),u*45,220*v]
  })
  for (const y of [-97,-68,67,96]) m.tube(ink(0x773a35),sequence(19,j => {
    const a = pi*j/18
    return [-79-6.63*sin(a),y,-16.41*cos(a)]
  }),1.74,8)
  for (const end of signs) {
    m.bead(claret,[-79,end*108,0],[6.46,2.45,16.41],22,8)
    for (let i=0; i<16; i++)
      m.bead(i%2 ? ivory : inkBlue,[-76,end*105,-11.4+i*1.52],[3.11,1.31,1.12],9,5)
  }
}

function tooling(m: Workshop) {
  m.at([82,0,2],front,() => {
    for (const d of [0,6,12]) m.outline(d===6 ? bronze : brass,centre,oval(146-d,202-d,7,6),.56,7)
    m.outline(gold,centre,ring(32,56,41),.88,7)
    m.outline(brass,centre,ring(35,60,44),.56,7)
  })
  for (const x of [22,142]) for (const y of [-88,88]) {
    radial(8,a => m.tube(gold,sequence(19,i => {
      const r = 7.16*sin(i*pi/18), b = a+.23*sin(i*tau/18)
      return [x+r*sin(b),y+r*cos(b),2.09]
    }),[.12,.47,.18],5))
    m.bead(brass,[x,y,2.09],[2.11,2.11,.86],12,7)
  }
  // Darling's initial, with a separate, finer bright cut in the stem.
  for (const x of [69,71.72]) m.rod(gold,[x,-23,2.22],[x,24,2.22],.83)
  for (const k of signs) m.rod(gold,[63,23*k,2.22],[82,23*k,2.22],.94)
  m.tube(gold,[[79,23,2.22],[93,20,2.22],[100,9,2.22],[101,-6,2.22],
    [95,-17,2.22],[88,-21.31,2.22],[79,-23,2.22]],[.88,2.34,2.68,1.29,.78],9,38)
}

export function book(root: Group) {
  work(root,'Ledger · laid paper, tape and ruling','paper',gatherings)
  work(root,'Ledger · rounded back and headbands','cloth',hinges)
  const cover = joint(root,'cover',-.079,0,.015)
  work(cover,'Ledger · cloth case and marbled endleaf','cloth',m => {
    m.block(ink(0x612e31),[82,0,0],[164,220,4],1.24,3.14)
    m.block(ink(0x606461),[82,0,-2.1],[149,205,.21],.08)
    for (let j=0; j<23; j++) m.tube(j%3 ? ink(0xc49a69) : ink(0xc9c1ab),sequence(57,i => {
      const y = i*3.56-100
      return [13+6.21*j+2.42*sin(y*.224+.4*j)+1.13*sin(.072*y),y,-2.26]
    }),[.12,.76,1.24,.42,.91,.32],5)
  })
  work(cover,'Ledger · gilt flower tools and cipher','brass',tooling)
}

// VII:11–12. A smooth face for the actual moving chalk from the script.
// Four mitres meet around the stone; dowels and the little ring
// sit outside the writing rectangle.
export function slate(root: Group) {
  work(root,'Slate · rubbed writing surface','slate',m =>
    m.block(ink(0x394442),centre,[245,165,10],.74))
  work(root,'Slate · mitred oak rails and dowels','oak',m => {
    for (const k of signs) {
      m.at(centre,[0,0,k>0 ? 0 : pi],() => {
        // Project mitred plan profiles onto XY. The two neighbouring
        // shoulders stop .18 mm short to leave a visible join line.
        m.at(centre,front,() => {
          const cross = (inset: number): XY[] => [[-121-inset,-81-inset],[121+inset,-81-inset],
            [140-inset,-100+inset],[-140+inset,-100+inset]]
          const upright = (inset: number): XY[] => [[140-inset,100-inset-.18],[140-inset,-100+inset+.18],
            [121+inset,-81-inset+.18],[121+inset,81+inset-.18]]
          for (const rail of [cross,upright]) m.mould(oak,centre,[
            [-8,rail(2)],[-6,rail(0)],[6,rail(0)],[8,rail(2)],
          ])
          for (const s of signs) {
            m.turn(ebony,[s*111,0,-90],[[-8.12,2.98],[-7,3.44],[7,3.44],[8.16,3.13]],20)
            m.hoop(flax,[s*111,8,-90],3.4,.28,23)
          }
        })
        for (const y of [85,95]) m.rod(ebony,[-119,y,8.04],[119,y,8.04],.38,.38,6)
        for (const x of [125,135]) m.rod(ebony,[x,-80,8.04],[x,80,8.04],.39,.39,6)
      })
    }
  })
  work(root,'Slate · hanging ring and corner staples','brass',m => {
    m.at([-130,69,8],front,() => {
      m.hoop(brass,centre,4.31,.88,26,7)
      m.disc(bronze,centre,3.66,.47,26)
    })
    for (const k of signs) for (const j of signs) {
      m.tube(iron,[[k*127,j*82,7.98],[k*127,j*91,8.06],[k*119,j*91,7.98]],1.21,8)
      m.bead(brass,[k*127,j*82,8.11],[2.22,2.22,1.37],12,6)
    }
  })
  const crosses = joint(root,'crosses')
  crosses.visible = false
  work(crosses,'Slate · the unanswered questions','paper',m => {
    for (let i=0; i<10; i++) for (const k of signs) {
      const x = -79+28*(i%6), y = i<6 ? 41 : 14
      m.tube(chalk,[[x-8,y+k*7,5.28],[x,y+sin(i),5.33],[x+7,y-k*8,5.27]],[.63,1.06,.39],6,8)
    }
  })
  mark(root,'surface',0,0,.005)
}

export function pen(root: Group) {
  work(root,'Pen · black chased hard rubber','enamel',m => {
    const gum = ink(0x281c1f)
    m.turn(gum,centre,[[-119,0],[-118,3.71],[-115,5.83],[-109,6.44],[-100,6.77],
      [-26,6.81],[-17,6.33],[-16,5.48],[-10,4.92],[11,4.67],[19,5.12],[21,5.47],
      [23,5.47],[24,4.98]],32)
    m.turn(ebony,[0,0,-1.22],[[23,3.39],[30,3.31],[36,2.42],[42,.83]],20,.76)
    for (let j=0; j<9; j++) m.block(ink(0x1c1312),[0,25+j*1.32,-1.82],
      [6.42-.24*j,.63,3.77],.28)
  })
  work(root,'Pen · rolled gold nib and pocket clip','brass',m => {
    for (const [y,r] of [[-110,6.55],[-104,6.81],[-26,6.98],[-23,6.94],[-19,6.78],[22,5.47]])
      m.hoop(brass,[0,y,0],r,.59,34,7)
    m.tube(gold,[[0,-109,6],[0,-108,9.43],[0,-94,9.7],[0,-72,9],[0,-69,8.78]],
      [2.24,1.58,1.37,1.71],10,27)
    m.bead(brass,[0,-69,8.59],2.11,14,7)
    for (const k of signs) {
      // Two tines, with a breather punched between them at the shoulder.
      m.patch(gold,9,32,(u,v) => {
        const y = 23+25*v, width = (1-v)**.56*(4.62+2.41*sin(pi*v))
        const hole = Math.sqrt(Math.max(0,1.25-(y-33)**2))
        const x = k*mix(hole+.09*(1-v),width,u)
        return [x,y,3.71*(1-v)-.09*x*x,.82+.21*cos(4*u),x,y]
      },false,k<0)
      m.tube(brass,[[k*.49,24,3.82],[k*2.16,28,2.69],[k*.37,31,2.71]],[.14,.29,.13],6,14)
    }
    m.bead(silver,[0,47.39,0],.61,12,5)
  })
  mark(root,'tip',0,.048,0)
}

export function pencil(root: Group) {
  work(root,'Pencil · six shaved facets and lead','oak',m => {
    const cedar = ink(0xe2b776)
    radial(6,a => m.at(centre,[0,a+pi/6,0],() => {
      m.patch(cedar,6,9,(u,v) => {
        const angle = (u-.5)*pi/3, y = mix(25.14+1.46*cos(tau*u),45.4,v)
        const r = mix(3.72/cos(angle),.79,v)
        return [r*sin(angle),y,r*cos(angle),.96-.14*cos(u*pi),y,u*4]
      })
    }))
    m.turn(ink(0x3d3936),centre,[[44.9,.82],[46.14,.77],[47.91,.41],[48,.26]],16)
    m.turn(ink(0xb86757),centre,[[-120,2.58],[-119.74,3.41],[-119,3.87],[-111,4.01]],22)
  })
  work(root,'Pencil · claret lacquer and stamping','enamel',m => {
    m.turn(ink(0x802c21),centre,[[-100,4.27],[26.8,4.27]],6)
    // A flash of worn foil still visible down one face.
    m.at(centre,[0,pi/6,0],() => {
      for (const k of signs) m.rod(gold,[k*1.31,-87,3.71],[k*1.31,-34,3.71],.18)
      for (let i=0; i<7; i++) m.tube(gold,sequence(16,j => {
        const a = j*tau/16
        return [sin(a),-79+6*i+2.61*cos(a),3.74]
      }),.19,5,0,true)
    })
  })
  work(root,'Pencil · rolled ferrule','brass',m => {
    m.turn(brass,centre,[[-113,4],[-112.61,4.51],[-98.39,4.52],[-98,4.21]],30)
    for (const y of [-112,-110,-108,-103,-101,-99]) m.hoop(gold,[0,y,0],4.49,.33,32)
  })
  mark(root,'tip',0,.048,0)
}
