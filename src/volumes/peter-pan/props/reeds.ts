import type { Group } from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { brass, bronze, centre, ebony, flax, gold, ink, ivory, mark, oak, work } from './bench'

const { atan2, cos, sin } = Math

// I:44. A lacework leaf from the nursery floor. Peter has a smaller,
// still-green one caught in the lashing of his pipes. Build the two from
// the same curved vein map, including the little loops between laterals.
function venation(m: Workshop, green: boolean) {
  const l = green ? .46 : 1
  const rib = ink(green ? 0xc5c56b : 0xc09353), fine = ink(green ? 0x9dba56 : 0xe2c985)
  const at = (x: number, t: number): P => {
    const margin = t === 1 ? 0 : sin(pi*t)**.73 * (31 + 4*cos(pi*t) + .72*cos(57*t))
    const bow = sin(tau*t)
    return [l*(x*margin + 2*bow), l*(19+107*t),
      l*(3.5*bow - 5.4*x*x*sin(pi*t) + 1.84*x*sin(13*t))]
  }
  if (green) {
    for (const side of signs) m.patch(ink(0x538037), 16, 64, (u,v) => {
      const x = u*2-1, [px,y,z] = at(x,v)
      return [px,y,z+side*.098,.73+.34*u+.078*sin(72*v-8*Math.abs(x)),px,y]
    }, false, side < 0)
  }
  m.tube(rib, [[-3, -7, 1],centre, ...sequence(41, i => at(0,i/40))],
    [1.34*l,1.1*l,.84*l,.49*l,.14*l], 9)
  for (const side of signs) {
    m.tube(fine, sequence(112, i => at(side,i/111)), l*.29, 5)
    const branch = (row: number, x: number) => {
      const t = .025 + row*.082 + .012*side
      return at(side*x, t + (1-t)*(.172*x + .086*x*x))
    }
    for (let j=0; j<12; j++) {
      m.tube(rib, sequence(21, i => branch(j,i/20)), [.65*l,.42*l,.18*l], 6)
      if (!j) continue
      // Alternate forks: their ends land on the next secondary, rather
      // than leaving a comb of disconnected wires.
      for (let i=0; i<6; i++) {
        const from = (i+.23)/6, to = (i+.87)/6
        m.tube(fine, sequence(9, k => branch(j-1+k/8, mix(from,to,k/8)+.023*sin(pi*k/4))),
          [.24*l,.18*l,.14*l], 5)
        if (!green) m.tube(fine, [
          branch(j-1,from), branch(j-.82,from-.014), branch(j-.50,Math.max(0,from-.054)),
          branch(j-.40,Math.max(0,to-1/6)),
        ], [.18,.11], 5)
      }
    }
  }
}

export function leaf(root: Group) {
  work(root, 'Skeleton leaf · intercostal net', 'leaf', m => venation(m,false))
  mark(root,'tip',0,.126,0)
}

// One blind internode per note. Set the cut lip on the same line, but
// let the lower joints follow the pitch. The bore goes down to the septum.
const lengths = [201,179,160,150,134,120,107,101,90]
function reeds(m: Workshop) {
  const rng = random(1911)
  lengths.forEach((length,i) => {
    const x = 16*(i-4), y = 80-length, cane = tone(ink(0xd4a355),.81+.28*rng())
    const r = 7.89, bore = 6.11-.12*i
    m.turn(cane,[x,0,0],[
      [y,0,.5],[y,6.3,.56],[y+.39,7.34,.78],[y+1.1,r],[y+2.1,r+.15],
      [y+2.81,r,.58],[y+3.3,7.3,.72],[y+4.8,7.42],[y+7.4,7.79],[69,r],
      [78.6,r,1.11],[79.62,r-.19],[80,7.11,1.2],[80,bore+.4],[79.53,bore,.75],
      [77.4,bore,.44],[65,bore,.16],[y+5,bore-.6,.09],[y+3.9,0,.12],
    ], 40, 1, false)
    m.hoop(oak,[x,y+3.18,0],7.6,.35,36)
    // Longitudinal vascular bundles, browned where the pipe was singed.
    radial(14, a => {
      const low = y+7+11*rng(), high = mix(44,78,rng())
      m.tube(tone(cane,.56+.62*rng()), sequence(9,j => {
        const yy = mix(low,high,j/8), b = a+.017*sin(yy*.059)
        const rr = mix(7.74,r,(yy-y)/length)
        return [x+rr*sin(b),yy,rr*cos(b)]
      }), [.04,.18,.11,.035], 4)
    })
  })
}

function lash(m: Workshop) {
  const dye = ink(0x713c24)
  for (const y of [6,38]) {
    for (const side of signs) {
      m.block(tone(oak,.77),[0,y,side*9.1],[142,10,2.86],1.05)
      for (const i of signs) m.rod(flax,[-70,y+i*3,10.51*side],[70,y+i*3,10.51*side],.57)
    }
    // Weave through each nip, around both rails; the crossing is a
    // second pass at a different angle, not a stripe on the bamboo.
    for (let i=0; i<=9; i++) for (const side of signs) {
      const x = 16*i-72, spread = i===0 || i===9 ? .8 : 2.17
      m.tube(side>0 ? dye : flax, sequence(42,j => {
        const a = j*tau/42, h = cos(a)
        return [x+side*spread*h, y+7.8*sin(a), (13+.68*side*sin(2*a))*h]
      }), .81, 7, 0, true, 4)
    }
  }
  m.tube(flax, [[-10,37,11],[-7,39,16],[3,40,16],[7,38,11],[3,36,14],[-8,36,11]],
    .89, 7, 28, false, 4)
}

export function pipes(root: Group) {
  work(root,'Pipes · lips, cane fibres and nodes','oak',reeds)
  work(root,'Pipes · two rows of waxed flax','cloth',lash)
  work(root,'Pipes · last green leaf','leaf',m =>
    m.at([-7,38,14],[0,0,-2.36],() => venation(m,true)))
  mark(root,'mouth',0,.08,-.008)
}

// V:8. Slightly cuts his own whistles. Each tone hole has a rounded entry
// and a real throat: unwrap a rectangular part of the tube, fan it out
// from the hole and wind it back round the bore. No dark spots or decals.
const holes = [-87,-65,-41,-12,11,33,69]
function whistle(m: Workshop) {
  const wood = ink(0xb87133), cuts = [-100,-76,-53,-26,-1,22,51,81]
  const outside = 10.6, inside = 6.25, sector = .98
  for (const r of [outside,inside]) {
    m.patch(wood, 32, 2, (u,v) => {
      const a = sector+(tau-2*sector)*u, y = mix(-100,81,v)
      return [r*sin(a),y,r*cos(a),r===inside ? .42 : .94,y,r*a]
    }, false, r===inside)
  }
  holes.forEach((y,i) => {
    const wind = i===6, r = wind ? 4.3 : 3.56+.37*sin(i*5)
    const circle = (u: number) => {
      const b = u*tau, x = sin(b), h = cos(b)
      const dx = x*Math.min(1/Math.abs(x),1/Math.abs(h))
      const dy = h*Math.min(1/Math.abs(x),1/Math.abs(h))
      const hole = wind ? atan2(dx,2) : Math.asin(x*r/outside)
      return [hole, wind ? y+dy*6 : y+h*r, dx*sector, mix(cuts[i],cuts[i+1],.5+.5*dy)]
    }
    // Sample the same perimeter vertices at all four shared edges.
    for (const radius of [outside,inside]) m.patch(wood,40,5,(u,v) => {
      const [a,b,c,d] = circle(u)
      const angle = mix(a,c,v)
      const yy = mix(b,d,v)
      return [radius*sin(angle),yy,radius*cos(angle),radius===inside ? .32 : 1-.36*(1-v)**6,yy,radius*angle]
    }, true, radius===inside)
    m.patch(wind ? ebony : oak,40,4,(u,v) => {
      const [a,yy] = circle(u), radius = mix(inside,outside,v)
      return [radius*sin(a),yy,radius*cos(a),.3+.68*v,radius,u*tau*r]
    }, true)
    if (!wind) m.tube(tone(wood,1.24),sequence(40,j => {
      const [a,yy] = circle(j/40)
      return [outside*sin(a),yy,outside*cos(a)]
    }), .32, 6, 0, true)
  })
  m.turn(wood,centre,[[-100,inside],[-123,6.8],[-142,8.6],[-145,9.2],[-145,12.2],
    [-144.5,13],[-143,13.4],[-140,13.4],[-137,12.3],[-132,12],[-130,13],[-126,13],
    [-124,11.74],[-113,10.6],[-100,outside]],56,1,false)
  m.turn(wood,centre,[[81,outside],[86,11],[90,11.4],[94,10.4],[102,9.7],[109,9],[110,8.4],
    [110,4],[108,3.6,.43],[88,5.19,.33],[81,inside,.2]],48,1,false)
  // Fipple, its open air channel and a small rear thumb stop.
  m.turn(ink(0xe3ba75),[0,0,-1.43],[[81,4.31],[88,3.7],[108,2.12],[110,2.31]],26)
  m.bead(ebony,[0,25,-10],[4.7,6,2.1],20,9)
}

export function flute(root: Group) {
  work(root,'Tree whistle · six open stops and windway','oak',whistle)
  work(root,'Tree whistle · chased rings and sprigs','brass',m => {
    for (const y of [-132,-112,50,88]) {
      const r = y === -132 ? 13 : y===88 ? 11.38 : 10.82
      m.turn(brass,[0,y,0],[[-2.5,r],[-1.92,r+.76],[1.92,r+.76],[2.5,r]],48,1,false)
      for (const sign of signs) m.hoop(gold,[0,y+sign*1.9,0],r+.68,.43,48,6)
      radial(19,(a,j) => m.bead(j%2 ? bronze : ivory,[(r+.85)*sin(a),y,(r+.85)*cos(a)],
        [.61,.88,.61],8,5))
    }
    for (const side of signs) m.tube(gold,sequence(111,i => {
      const a = side*(1.65+.245*sin(i*.28))
      return [10.53*sin(a),i*1.36-104,10.53*cos(a)]
    }), [.14,.58,.49,.17], 7)
  })
  mark(root,'mouth',0,.11,0)
}
