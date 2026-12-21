import { Mesh, type Group, type MeshPhysicalMaterial } from 'three'
import { front, mix, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { refract } from '../../amontillado/objects/glass'
import { cellar } from '../../amontillado/objects/liquid'
import {
  brass, bronze, centre, clamp, gold, ink, inkBlue, ivory, joint, mark, silver, work,
} from './bench'

const { cos, max, sin } = Math

// Like the tasting glasses, these have actual cavities and a clipped free
// surface. The fraction is of the *dose*, not the height of the vessel.
// A pint tumbler of George's medicine would spoil the joke in II:68.
function measure(parent: Group, bore: P[], tint: number, dose: number, opacity: number) {
  const fill = cellar(parent,tint,bore)
  const water = parent.getObjectByName('Wine · free surface and meniscus') as Mesh
  water.name = 'liquid'
  const liquid = water.material as MeshPhysicalMaterial
  liquid.name = 'Medicine · surface tension'
  if (opacity<1) {
    liquid.transparent = true
    liquid.opacity = opacity
    liquid.depthWrite = false
    water.castShadow = false
    refract(liquid)
  }
  water.renderOrder = 1
  const set = (f: number, phase = 0) => fill(false,dose*clamp(f),phase)
  set(1)
  return set
}

// Outer profile, rolled lip and the return to the inside of the foot
// share a single skin. Radius in the liquid mesh falls just inside it.
function bore(y: number,r: number): P {
  return [y,r,r]
}
const returnWall = (rows: P[]) => rows.slice().reverse().map(([h,r]): P => [h,r ? r+.13 : 0,.86])

const vial: P[] = [
  bore(-56,0),bore(-57,19),bore(-57.8,26),bore(-57.2,28),bore(-55,29),bore(-52,29.8),
  bore(30,29.8),bore(34,29.5),bore(40,28),bore(44,25),bore(49,19),bore(52,13.7),
  bore(55,11.1),bore(61,9.48),bore(78,9.36),bore(94,9.5),bore(95.4,9.78),
]

// A corked, mould-blown medicine bottle. Double ridges pick out the
// ounce marks; air bells lie *in* the wall, not on the meniscus.
export function bottle(root: Group) {
  const aqua = ink(0x8dbbae)
  work(root,'Bottle · rolled throat, heel and bubbles','glass',m => {
    m.turn(aqua,centre,[[-61,0],[-61.4,17],[-63,25],[-63,29.31],[-62,31.2],
      [-60,32.66],[-56,33],[-53,32.3],[-52,32.15],[31,32.15],[35,32.33],[38,31.83],
      [42,30.48],[46,27.3],[49,23.9],[53,17.88],[57,14.9],[60,13.3],[64,12.91],
      [73,12.89],[74,13.24],[75.31,13.51],[76.7,13.27],[78,12.84],[83,12.85],
      [84,14.2],[84.73,16.14],[86,16.83],[92,16.77],[94.13,16.4],[95.54,15.66],
      [96,14.78],[96,10.82],...returnWall(vial)],72,1,false)
    radial(28,(a,i) => {
      m.bead(ivory,[31*sin(a),31*sin(12.5*a)-13,31*cos(a)],[.24,.51+.71*(i%3),.24],9,5)
      m.tube(aqua,sequence(19,j => {
        const b = a+.02*sin(pi*j/18)
        return [32.22*sin(b),-52+j*4.72,32.22*cos(b)]
      }),[.1,.56,.44,.19],6)
    })
    // Half and full measures on the two opposite broad faces.
    for (const side of signs) for (let i=0; i<13; i++) {
      const y = -46+6.15*i
      m.tube(aqua,sequence(11,j => {
        const a = .55+(i%2 ? .033 : .066)*j
        return [side*32.32*sin(a),y,32.32*cos(a)]
      }),[.46,.97,.76,.34],7)
    }
    // The chemist's three-lobed mortar in relief.
    for (const k of signs) m.tube(aqua,[[k*11,4,30.91],[k*10,-5,31.26],[k*6,-11,31.96],
      [k*4,-13,32.08],[k*7,-17,31.89],[0,-17,32.43]],[1.6,1.35,1.45],9,23)
    m.tube(aqua,[[-11.8,4,30.33],[0,4,32.44],[11.8,4,30.33]],1.57,10,13)
    m.rod(aqua,[-2,4,32.46],[9,18,31.34],1.52,2.32,10)
    m.bead(aqua,[9,18,31.34],2.66,12,6)
  }).renderOrder = 2
  const cork = joint(root,'cork',0,.096)
  work(cork,'Bottle · bark stopper and knife marks','oak',m => {
    const bark = ink(0xbc8651)
    m.turn(bark,centre,[[-15,8.64],[-14.3,9.03],[-.3,9.64],[.3,10.68],
      [2,11.55],[12,11.81],[13,11.46],[13.6,10.3]],36)
    radial(46, (a,i) => {
      const r = 11.61+.12*cos(43*a)
      m.bead(i%3 ? bronze : ivory,[r*sin(a),7+4*sin(13*a),r*cos(a)],[.32,.32+.83*(i%4),.34],6)
    })
  })
  mark(root,'mouth',0,.096,0)
  mark(root,'base',0,-.063,0)
  root.userData.fill = measure(root,vial,0xc4e5de,.68,.48)
}

const tumbler = [
  bore(-39,0),bore(-39.3,14),bore(-39.4,22),bore(-38.76,24),bore(-37.1,25.2),
  bore(-34,25.7),bore(24,29.35),bore(47,30.57),bore(50.3,31.22),
]

export function glass(root: Group) {
  const clear = ink(0xe0ede8)
  work(root,'Glass · pressed facets and star foot','glass',m => {
    m.turn(clear,centre,[[-45.16,0],[-45.56,20],[-47,24],[-47,26.6],[-46.4,27.87],
      [-45.8,28.44],[-44,28.97],[-42,28.98],[-41,28.6],[-40,28.34]],80,1,false)
    m.patch(clear,96,19,(u,v) => {
      const y = mix(-40,39,v), a = tau*u, facet = max(0,sin(pi*v))**.66*(.5+.5*cos(16*a))
      const r = 28.34+v*4.18+facet*1.25
      return [r*sin(a),y,r*cos(a),1-.17*facet,u*193,y]
    },true)
    m.turn(clear,centre,[[39,32.52],[47,32.68],[49,33.13],[50.3,33.12],[51,32.61],
      [51,31.78],...returnWall(tumbler)],96,1,false)
    radial(16, a => m.at(centre,[0,a,0],() => {
      m.tube(clear,[[0,-45.26,4],[-1.87,-45.5,14],[0,-45.73,22],
        [1.87,-45.5,14],[0,-45.26,4]],[.14,.61,.21,.61,.14],7)
      for (const k of signs) m.tube(clear,sequence(14,i => {
        const t = i/13, b = k*t*pi/16, r = 29.51+.61*t
        return [r*sin(b),-31+11.9*t,r*cos(b)]
      }),[.13,.44,.15],5)
    }))
  }).renderOrder = 2
  mark(root,'base',0,-.047,0)
  mark(root,'rim',0,.051,-.033)
  mark(root,'mouth',0,.051,0)
  root.userData.fill = measure(root,tumbler,0xfff2d3,.231,1)
}

// The surface of the untouched draught meets the ripples in XIII:18:
// radius 40.3 mm at y=26.0. A second director adds the five drops.
const basin = [
  bore(-39,0),bore(-39,18),bore(-37,27),bore(-35,30),bore(-30,32),bore(-21,35),
  bore(-4,38),bore(12,39.7),bore(26,40.3),bore(41,40.9),bore(44.3,41.29),
]
function body(m: Workshop) {
  m.turn(ivory,centre,[[-41,0],[-41.6,18],[-42,21],[-44.68,22],[-45,23],[-45,25],
    [-44,26],[-42,25.91],[-41,26.5],[-39,30.49],[-35,33.7],[-30,35.4],[-21,38.37],
    [-4,41.3],[12,42.81],[26,43.1],[40,43.8],[43,44.36],[44.14,44.31],[45,43.2],
    [45,42.31],...returnWall(basin)],88,1,false)
  const handle: P[] = [[41,23,0],[52,26,0],[66,28,0],[74,22,0],[75,12,0],[68,-4,0],
    [54,-18,0],[43,-24,0],[36,-19,0]]
  m.tube(ivory,handle,[6.43,4.92,5.19,4.44,5.16,4.02,5.67],16,48)
  m.bead(ivory,[43,23,0],[6,8.21,7.54],20,9)
  m.bead(ivory,[37,-19,0],[5.12,8.41,6.46],20,9)
  m.tube(inkBlue,handle.map(([x,y]) => [x,y,4.61]),.84,7,48)
  for (const [y,r] of [[-40,28],[27,43.22],[34.3,43.6],[42.8,44.28]]) {
    m.hoop(inkBlue,[0,y,0],r,y>40 ? 1.13 : .87,84,8)
  }
  // Tiny blue forget-me-nots growing round both sides, stem engraved
  // in a wave in the foot. Keep the handle joins clear of decoration.
  radial(11,(a,i) => {
    if (i===3) return
    m.at(centre,[0,a,0],() => {
      const y = 9+5*sin(a*4), z = 42.55+.078*(y-10)
      radial(5,b => {
        const x = 3.63*sin(b), h = 3.51*cos(b)
        m.at([x,y+h,z+.089*h-.16],[0,0,-b],() => {
          m.bead(inkBlue,centre,[2.34,3.14,.52],11,6)
        })
      })
      m.bead(gold,[0,y,z+.17],[1.97,1.67,.66],13,6)
      m.tube(ink(0x376561),[[0,y-1,z-.18],[2,-1,41.78],[0,-7,40.72],
        [-4,-16,39.11],[1,-22,38.21]],[.48,.81,.38],6,16)
      for (const k of signs) m.tube(ink(0x305a64),[[-1,-10,40],[5*k,-6,40.76],
        [10*k,-4,40.17]],[.57,1.82,.16],8,11)
    })
  })
  m.tube(inkBlue,sequence(181,i => {
    const a = tau*i/181,y = -23+2.74*sin(11*a)
    const r = 38.36+(y+21)*.31
    return [r*sin(a),y,r*cos(a)]
  }),.89,7,0,true)
}

export function cup(root: Group) {
  work(root,'Draught · rolled edge, forget-me-nots and loop handle','enamel',body)
  mark(root,'base',0,-.045,0)
  mark(root,'rim',0,.045,-.043)
  mark(root,'mouth',0,.045,0)
  mark(root,'handle',.074,.011,0)
  // Frusta with common faceting: the scale factor cancels. Allow for
  // the cellar's headspace and the .28 mm rise at the wet edge.
  let volume = 0, dose = 0
  for (let i=1; i<basin.length; i++) {
    const [a,r] = basin[i-1], [b,s] = basin[i]
    volume += (b-a)*(r*r+r*s+s*s)
    if (b===26) dose = volume + .28*3*s*s
  }
  root.userData.fill = measure(root,basin,0xc6e7e7,dose/(.961*volume),.68)
}

const spoonBowl: P[] = [[-7.8,0,0],[-7.42,4.57,8.42],[-6.24,9.1,15.8],
  [-4.46,12.49,21.1],[-2,15.74,26.71],[-.44,16.61,29.12],[0,16.77,29.41]]

export function spoon(root: Group) {
  work(root,'Teaspoon · returned bowl and fiddle stem','steel',m => {
    m.at([0,107,0],front,() => {
      const profile: P[] = [[-9.23,0,0],[-8.82,5.18,9.72],[-7.31,10.61,17.3],[-5.56,13.8,22.2],
        [-3.1,16.87,27.73],[-1.25,17.74,29.77],[-.28,17.77,30],[.29,17.41,29.76],
        ...spoonBowl.slice().reverse()]
      m.patch(silver,64,profile.length-1,(u,_v,_i,j) => {
        const [h,x,z] = profile[j]
        return [x*sin(u*tau),h,z*cos(u*tau),1,u*136,h]
      },true)
      for (const k of signs) m.tube(brass,sequence(25,i => {
        const a = i*pi/24
        return [k*14.06*sin(a),-5.11+1.31*cos(2*a),22.3*cos(a)]
      }),[.19,.48,.16],6)
    })
    // Model the neck as one continuous hollow-ground strip. A raised
    // rat-tail becomes the back rib of the bowl.
    const rows: P[] = [[-61,0,-1],[-60,5,-1],[-57,8,-1],[-50,9.32,-.5],[-41,7.76,0],
      [-34,5.52,0],[-5,4,0],[34,3.51,0],[57,3.22,-1],[68,3.42,-2],[76,4.73,-3.2],
      [83,5.91,-4.49],[92,3.5,-7.32],[106,0,-8.8]]
    m.patch(silver,24,rows.length-1,(u,_v,_i,j) => {
      const [y,r,z] = rows[j], a = u*tau
      return [r*sin(a),y,z+clamp(r)*1.91*cos(a),1-.21*sin(3*a),y,u*31]
    },true)
    for (const k of signs) m.tube(brass,rows.slice(1,-2).map(([y,r,z]) =>
      [k*.71*r,y,z+1.42]),[.26,.49,.33,.18],7,58)
    for (const k of signs) m.tube(gold,sequence(34,i => {
      const a = i*1.25*tau/33, r = 4.4-i*.1
      return [k*(2+r*sin(a)),-47+r*cos(a)*1.78,1.21]
    }),[.36,.52,.19],6)
  })
  mark(root,'dose',0,.107,0)
  mark(root,'tip',0,.137,0)
  const bowl = joint(root,'bowl',0,.107)
  root.userData.fill = measure(bowl,spoonBowl,0xe1a05a,.61,.88)
  bowl.rotation.x = pi/2
}
