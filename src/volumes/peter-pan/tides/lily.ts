import { BufferAttribute, Color, DoubleSide, MeshPhysicalMaterial, PlaneGeometry } from 'three'
import { ball, batch, group, mesh, random, type XYZ } from '../../../world/workshop'
import { type Direction, type Performer, point, vec, hold, peak, mix, turn, ease, ramp } from '../direction'
import { seaLevel } from '../lagoon'
import { stock } from '../materials'
import { swimHands } from './combatants'
import { type Lagoon, PI, west, sin, cos, surface, afloat } from './navigation'
import { rush } from './rush'

/** Two leaves of one blade, peeling apart along the long midrib. Raised
 * branching veins, a waxy rolled edge and beads of the lagoon. */
function broadLeaf(d: Direction) {
  const leaf = group(d.s.live), rng = random(71961)
  leaf.name = 'Tink · the great floating leaf'
  const wax = stock('moss',0xd7fc73,.83,.93).clone()
  wax.side = DoubleSide
  wax.vertexColors = true
  const beads = new MeshPhysicalMaterial({
    name:'Leaf dew',color:0xbaf9e7,roughness:.06,clearcoat:1,opacity:.71,transparent:true,
  })
  const fibre = stock('timber',0xaccc4d,.154,.78)
  const sides = [-1,1].map(k => {
    const half = group(leaf)
    half.name = `Leaf · ${k<0 ? 'port' : 'starboard'} lobe`
    function at(u: number, t: number): XYZ {
      const rim = sin(t*PI)**.64
      const wave = .019*cos(34*t+u*3)+.013*sin(109*t-u*7)
      const x = k*u*(.006+(.54+.071*cos(7*t)+u*wave)*rim)
      const y = .049+.011*rim+.078*u*u+u*wave+.019*(1-rim)
      return [x,y,(t-.5)*1.868]
    }
    const patch = new PlaneGeometry(1,1,44,94)
    const { position,uv } = patch.attributes
    const color = new Color()
    const pigment = new BufferAttribute(new Float32Array(position.count*3),3)
    for (let i=0; i<position.count; i++) {
      const u = uv.getX(i), t = uv.getY(i)
      const v = sin(98*(t+.16*u))
      color.setRGB(.81-.44*u+.13*v,1-.12*u+.09*v,.57+.14*v)
      pigment.setXYZ(i,color.r,color.g,color.b)
      position.setXYZ(i,...at(u,t))
      uv.setXY(i,.53*u,t*1.868)
    }
    patch.setAttribute('color',pigment)
    patch.computeVertexNormals()
    mesh(half,patch,wax,0,0,0)
    for (const u of [.016,1]) rush(half,fibre,u===1 ? .008 : .014,
      Array.from({length:90},(_,i)=>at(u,i/89)),.41)
    for (let i=1; i<19; i++) {
      const base = .038+i*.047
      const path = (u: number) => at(u,base+.143*(u-.33*u*u)*(base<.5 ? 1 : -1))
      rush(half,fibre,.0058,Array.from({length:12},(_,j)=>path(j/11)),.72)
      for (let j=1; j<7; j++) {
        const u = j*.124
        const [x,y,z] = path(u)
        rush(half,fibre,.0018,[[x,y,z],[x+.047*k,y+.012,z-.036],path(u+.134)],.85,5)
      }
    }
    for (let i=0; i<36; i++) {
      const [x,y,z] = at(.61+.37*rng(),.18+.63*rng())
      const r = .003+.011*rng()**2
      ball(half,beads,r,.76*r,1.2*r,x,y+.43*r,z)
    }
    batch(half)
    return half
  })
  return { leaf,sides }
}

export function ferry(d: Direction, set: Lagoon, wendy: Performer) {
  const thought = d.word(19,'A shorter adventure','Make room in the other channel for a less benevolent rescue.')
  const tink = d.word(19,'Tinker Bell’s attempt','Tink investigates the stem, then beckons with both hands.')
  const street = d.word(19,'street fairies','Her two helpers take the side veins; she takes the stem.')
  const sleeping = d.word(19,'sleeping Wendy','No movement but her breathing and the rise of the leaf.')
  const tow = d.word(19,'conveyed','All three pull at once, skipping low across the crests.')
  const shore = d.word(19,'mainland','A last heave; the midrib begins to split.')
  const tear = d.word(19,'gave way','The two halves buckle away from the sleeping child.')
  const awake = d.word(19,'woke','The cold wakes her; the three little lights scatter.')
  const bath = d.word(19,'bath-time','She rubs a wet eye as if in her own bath.')
  const back = d.word(19,'swam back','Turn east and strike out for the shore under the fig tree.')
  const end = d.at(19,'choose Peter’s')
  const { leaf,sides } = broadLeaf(d)
  const flare = (['tink','mab','cobweb'] as const).map(role=>d.actor(role,0,0))
  const splash = set.splash(), wash = set.wake()
  d.block((p,t) => {
    const water = seaLevel(d.v,p), pull = ease(p,tow,tear)
    const burst = ease(p,tear,awake), flee = ease(p,tear,end)
    const split = ease(p,shore,tear)
    const arrive = ease(p,thought,sleeping)
    const x = mix(8.65,8.02,arrive)-3.36*pull, z = 1.33-.56*pull
    afloat(leaf,x,water,z,west,t)
    leaf.visible = p>=thought && p<end
    sides.forEach((half,i) => {
      const k = i*2-1
      half.position.set(k*(.017*split+.77*flee),-.23*burst+.071*flee,-.26*flee)
      half.rotation.set(-.31*burst,.46*k*flee,k*1.08*burst,'YXZ')
    })
    const float = 1-ease(p,tear,bath)
    splash(x+.1,z,(t-d.phase(tear))/.84,.95)
    wash(x,z,west,.82*sin(PI*pull),1.93)
    if (p<end) {
      wendy.visible = leaf.visible
      const turnBack = ease(p,bath,end)
      const swim = ramp(p,bath,end)
      const pitch = mix(.99*turnBack,-PI/2,float)
      surface(wendy,x+.53+3.78*swim*swim,water,z,turn(west,-west,turnBack),t,pitch,
        .066*burst,.153-.181*peak(p,tear,awake,bath),swim)
      wendy.rest(float)
      wendy.mood.damp = burst
      wendy.mood.lids = 1-ease(p,tear,awake)
      wendy.mood.nod = -.18*peak(p,tear,awake,bath)-.56*swim
      wendy.mood.brow = .68*peak(p,tear,awake,bath)
      wendy.mood.smile = .27*peak(p,awake,bath,back)
    }
    for (const [i,a] of flare.entries()) {
      const side = i===1 ? -1 : i===2 ? 1 : 0
      const come = ease(p,i ? tink : thought,i ? sleeping : street)
      const start = point(leaf,.31*side,.105,i ? .58 : .89)
      const beat = .005*sin(t*14+2*i)
      a.place(start.x-.067-.79*(1-come)-.32*flee,start.z+.87*side*(1-come)+1.41*side*flee,
        1.36+.14*side,start.y-1.128*a.scale+beat+.83*(1-come)+(i ? 1.69 : 1.08)*flee,
        .23+.077*pull,.075*side+flee*side)
      a.fly(1,.72)
      a.visible = leaf.visible && (i===0 || p>=tink)
      a.mood.glow = .68+.78*peak(p,tear,awake,bath)
      a.mood.jaw = .51*burst
      a.watch(wendy,.61)
    }
  })
  d.contact((p,t) => {
    if (p<end) {
      wendy.hand('right',wendy.at('eyeR',0,0,.032),peak(p,awake,bath,back),.48)
      swimHands(wendy,5.67*t,ease(p,bath,back))
    }
    flare.forEach((a,i) => {
      const k = i===1 ? -1 : i===2 ? 1 : 0
      const handle = point(leaf,.31*k,k ? .099 : .073,k ? .58 : .89)
      const grip = hold(p,i ? street : tink,sleeping,tear,tear+.004)
      a.hand('left',handle.clone().add(vec(0,0,-.015)),grip,.79)
      a.hand('right',handle.clone().add(vec(0,0,.015)),grip,.79)
      if (!i) a.hand('right',a.local(-.76,1.43,.24),peak(p,thought,tink,street),.54,.07)
    })
  })
  return { thought,tear,end,leaf }
}
