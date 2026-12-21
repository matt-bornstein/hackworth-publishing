import { Float32BufferAttribute, type Group } from 'three'
import { Workshop, mix, pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { brass, bronze, centre, clamp, ebony, flax, gold, ink, iron, ivory, mark, oak, silver, work } from './bench'

const { cos, sin } = Math

// Two profiled limbs, each with a rounded belly and a broad sapwood
// back. At full draw the upper limb shortens a little more, because
// Tootles rests the arrow just above the centre of the stave.
function limb(side: number, t: number, draw: number): P {
  const shorten = side>0 ? 51 : 41
  return [0, side*(66+434*t-draw*shorten*t*t), -(140+107*draw)*t**1.83]
}
const nockAt = (u: number): P => [18,50,-140-315*u]

function stave(m: Workshop, u: number) {
  for (const side of signs) {
    function at(t: number, a: number, lift = 0): P {
      const [x,y,z] = limb(side,t,u), r = 12.1 - 7*t
      const f = cos(a), xRadius = r + 4*sin(pi*t)
      return [x+(xRadius+lift)*sin(a),y,z+(r+lift)*(f>0 ? f*.62 : f)]
    }
    m.patch(oak,24,42,(a,t) => {
      const [x,y,z] = at(t,tau*a), pale = cos(tau*a)>.36
      return [x,y,z,pale ? 1.47 : .91+.11*sin(3*tau*a),y,80*a]
    },true,side<0)
    for (const f of signs) {
      m.tube(flax,sequence(41,i => at(i/40,f*1.15)),[.5,.81,.38],6)
      m.tube(ink(0xb57639),sequence(61,i => at(i/60,f*(1.44+.03*sin(8*i)))),[.14,.49,.21],5)
    }
    for (const f of [.07,.892,.907,.922,.938]) m.tube(ebony,sequence(32,i =>
      at(f,tau*i/32,.34)),1.04,6,0,true)
    const [x,y,z] = limb(side,1,u)
    m.bead(ebony,[x,y,z],[5.9,6.92,6.64],18,9)
    m.tube(ink(0x423727),[limb(side,.95,u),limb(side,.99,u),[0,y,z],[0,y+8*side,z-4]],
      [5.88,5.91,4.81,1.09],12)
  }
}

function cord(m: Workshop, u: number) {
  const nock = nockAt(u)
  for (const side of signs) {
    const [x,y,z] = limb(side,1,u)
    m.tube(flax,sequence(159,i => {
      const t = i/158
      return [mix(nock[0],x,t),mix(nock[1],y,t),mix(nock[2],z,t)]
    }),1.12,11,0,false,12)
    m.tube(ivory,sequence(32,i => {
      const a = tau*i/32
      return [6.51*sin(a),y+side*2.49*cos(a),z+5.76*cos(a)]
    }),1.23,8,0,true,4)
    m.tube(ink(0x6b4030),sequence(116,i => {
      const t = .006+.044*i/115, a = tau*i/12
      return [mix(nock[0],x,t)+1.21*sin(a),mix(nock[1],y,t),mix(nock[2],z,t)+1.21*cos(a)]
    }),.62,6)
  }
}

// Immutable geometry is shared by the whole company. Only the influences
// and the hand socket belong to an individual actor.
function flex(root: Group, name: string, stock: 'oak' | 'cloth', sculpt: (m: Workshop, draw: number) => void) {
  const mesh = work(root,name,stock,m => sculpt(m,0))
  const { morphAttributes } = mesh.geometry
  if (!morphAttributes.position) {
    const mould = new Workshop()
    sculpt(mould,1)
    const { xyz, normal } = mould.batches.get('satin')!
    for (let i=0; i<xyz.length; i++) xyz[i] *= .001
    morphAttributes.position = [new Float32BufferAttribute(xyz,3)]
    morphAttributes.normal = [new Float32BufferAttribute(normal,3)]
    mesh.updateMorphTargets()
  }
  return mesh
}

export function bow(root: Group) {
  const limbs = flex(root,'Bow · bending heartwood and horn tips','oak',stave)
  const string = flex(root,'Bow · twisted cord and serving','cloth',cord)
  work(root,'Bow · stitched grip and shelf','hide',m => {
    m.turn(ebony,centre,[[-69,12.4],[-63,14],[-51,14],[-49,12],[3,13.3],[34,12.5],
      [43,12],[58,14],[61,13.72],[66,12.4],[69,12.3]],32,.92)
    m.block(oak,[10,43,0],[26,6.1,17],1.47)
    for (const k of signs) m.tube(k>0 ? flax : bronze,sequence(329,i => {
      const a = tau*i/24, y = -57+113*i/328+k*.85, r = 13.44+.59*cos(y*.09)
      return [r*sin(a),y,r*.91*cos(a)]
    }),1.07,7)
    for (const side of signs) for (let i=0; i<4; i++)
      m.hoop(flax,[0,side*(58+2.31*i),0],13.83-.21*i,1.27,36,7)
  })
  mark(root,'rest',.018,.05,0)
  const nock = mark(root,'nock',.018,.05,-.14)
  root.userData.draw = (draw: number) => {
    const u = clamp(draw)
    limbs.morphTargetInfluences![0] = string.morphTargetInfluences![0] = u
    nock.position.set(...nockAt(u)).multiplyScalar(.001)
  }
}

// V:87–VI:43. The point comes to rest on the face of a brass button.
// Fletchings use split, swept vanes and individual feather barbs; the
// split at the other end takes the serving of the string along local Z.
export function arrow(root: Group) {
  work(root,'Arrow · ash shaft and forked nock','oak',m => {
    m.turn(ink(0xc48e54),centre,[[-266,4.54],[-253,4.54],[-250,4.2],[-161,4.2],[-146,4.33],
      [0,4.24],[240,4.31],[263,4.02],[280,3.87],[291,3.11]],28)
    for (const k of signs) m.block(ivory,[k*2.91,-270,0],[3.02,11,6.31],1.21,1.72)
  })
  work(root,'Arrow · three vanes, quills and whipping','cloth',m => {
    radial(3,(angle,index) => m.at(centre,[0,angle,0],() => {
      const paint = index ? ivory : ink(0x9d3d2c)
      const vane = (v: number,u: number, side: number): P => {
        const h = 13.46*(1-v**2.4)
        return [side*.23+v*u*1.4,-244+83*v-11*u,4.21+u*h]
      }
      for (const k of signs) m.patch(paint,7,36,(u,v) => {
        const [x,y,z] = vane(v,u,k)
        return [x,y,z,.87+.12*sin((84*v-u)*pi),y,z]
      }, false,k>0)
      for (let j=1; j<38; j++) {
        const t = j/38, p = j%4 ? paint : ink(0xaa845e)
        m.tube(p,[vane(t,0,1),vane(t,.63,1),vane(t,1.08+.04*sin(19*j),1)],[.44,.27,.081],5)
      }
      m.rod(flax,[0,-254,4.1],[0,-154,4.1],.94,.57,8)
    }))
    for (const start of [-264,-159,263,274]) m.tube(ink(0x57302b),sequence(172,i => {
      const a = tau*i/22, r = start>0 ? 4.63 : 4.49
      return [r*sin(a),start+i*.057,r*cos(a)]
    }),.69,6,0,false,3)
  })
  work(root,'Arrow · socket, barbs and chased spine','steel',m => {
    m.turn(iron,centre,[[271,4.81],[273,5.43],[279,5.39],[281,4.91],[291,4.46],[304,3.74]],32)
    for (const y of [273,279,286,290]) m.hoop(brass,[0,y,0],y<285 ? 5.12 : 4.59,.62,32,7)
    for (const side of signs) {
      m.patch(silver,16,18,(u,v) => {
        const f = 2*u-1, x = 13.46*f*(1-v)**.74, rib = 1-Math.abs(f)
        return [x,340-(1-v)*(46+10*f*f),side*(1-v)*rib*(2.42+1.21*rib**8),
          .84+.51*f**8,x,v*49]
      },false,side<0)
      m.tube(gold,[[0,295,3.63*side],[0,308,2.57*side],[0,331,.7*side]],[.58,.49,.05],6)
    }
  })
  mark(root,'tip',0,.34,0)
  mark(root,'nock',0,-.27,0)
}
