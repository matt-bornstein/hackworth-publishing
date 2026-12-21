import * as T from 'three'
import { brass, ivory, paint, tone } from '../../furniture/finishes'
import { signs, type XY, Workshop } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { group, half, random, spark } from '../workshop'

const blue = paint('lacquer', 0x193039)
const copper = paint('metal', 0x557269)
const claret = paint('satin', 0x872d22)
const coal = paint('satin', 0x242529)

// A double-ended passenger ferry. The shallow hull has a landing apron
// at either end, so she can shuttle across the Sound without turning.
function steamPacket(lights: boolean) {
  const m = new Workshop()
  const windows = lights ? tone(paint('filament', 0xffb25e), .73) : paint('lacquer', 0x2e404a)
  const chine = (length: number, beam: number): XY[] => {
    const port: XY[] = [
      [length, .48*beam], [length*.93, .72*beam], [length*.78, .93*beam],
      [length*.55, beam], [-length*.55, beam], [-length*.78,.93*beam],
      [-length*.93,.72*beam], [-length,.48*beam],
    ]
    return port.concat(port.slice().reverse().map(([x,z]) => [x,-z] as XY)).reverse()
  }
  m.mould(claret,[0,0,0],[[-.66,chine(8.62,1.84)],[.16,chine(9.68,2.32)]])
  m.mould(blue,[0,0,0],[[.16,chine(9.68,2.32)],[1.31,chine(10.32,2.53)]])
  m.outline(coal,[0,.972,0],chine(10.29,2.52),.12)
  m.outline(ivory,[0,1.32,0],chine(10.32,2.53),.08)
  m.block(ivory,[0,2.357,0],[16.2,2.01,3.64],.079,.68)
  m.block(copper,[0,3.42,0],[17.48,.159,4.681],.033,.65)
  m.block(ivory,[0,4.224,0],[9.91,1.624,3.16],.078,.64)
  m.block(copper,[0,5.091,0],[10.23,.156,3.68],.037,.614)
  for (const k of signs) {
    for (let row=0; row<2; row++) {
      const width = row ? 5 : 9, z = k*(row ? 1.58 : 1.82)
      for (let j=-width; j<=width; j++) {
        const x = j*.784, y = row ? 4.303 : 2.447
        m.block(lights && (j+row)%6===1 ? coal : windows,[x,y,z],[.563,.907,.036])
        m.block(blue,[x,y+.193,z+.03*k],[.592,.046,.045])
        m.block(brass,[x,y-.48,z],[.614,.04,.12])
      }
    }
    for (let i=-14; i<=14; i++) {
      const x = i*.57
      m.rod(ivory,[x,3.52,k*2.19],[x,4.264,k*2.19],.029)
      if (!(i%2)) m.rod(ivory,[x,1.32,k*2.19],[x,3.44,k*2.19],.039)
    }
    for (const y of [3.909,4.262]) m.rod(blue,[-8,y,k*2.19],[8,y,k*2.19],.039)
    for (const d of signs) {
      m.at([d*6.22,3.48,k*1.61],[half,0,0],()=>m.hoop(claret,[0,0,0],.274,.086,20))
      m.rod(coal,[d*3.733,5.12,k*1.349],[0,7.784,0],.019)
    }
    m.block(ivory,[6.535*k,4.398,0],[2.226,1.826,2.51],.081,.279)
    m.block(blue,[6.535*k,5.352,0],[2.464,.186,2.83],.046)
    for (const side of signs) {
      for(let i=-1;i<=1;i++) {
        m.block(windows,[6.54*k+i*.58,4.648,1.26*side],[.497,.724,.04])
        m.block(windows,[7.65*k,4.648,i*.643],[.043,.724,.594])
      }
    }
    m.rod(coal,[4.932*k,4.93,0],[4.932*k,8.039,0],.052,.031)
    m.rod(coal,[4.932*k,7.85,0],[8.682*k,3.54,0],.016)
    m.bead(windows,[4.932*k,8.068,0],.122)
  }
  m.turn(coal,[0,5.06,0],[[0,.943],[.197,.912],[.667,.714],[3.128,.626],[3.24,.717],[3.46,.686]],24)
  m.disc(claret,[0,7.421,0],.672,.964)
  m.disc(ivory,[0,7.362,0],.689,.195)
  return m
}

export function ferry(s: Stage, edge: number) {
  const boat = group(s.live)
  boat.name = 'Sound ferry'
  const lights = s.late || s.light === 'dusk'
  const model = steamPacket(lights)
  for (const [finish, geometry] of model.batches) boat.add(geometry.mesh(finish))
  if (lights) for (const k of signs) {
    spark(boat,6.54*k,4.57,1.48,0xffae5b,3.3,.44)
    spark(boat,4.932*k,8.076,.16,0xffbb61,1.671,.7)
  }

  const spray = new T.BufferGeometry()
  const pos = new T.BufferAttribute(new Float32Array(810),3)
  spray.setAttribute('position',pos)
  const wake = new T.Points(spray,new T.PointsMaterial({
    transparent:true, color:0xa3c4cd, size:.139, opacity: s.late ? .214 : .477, depthWrite:false,
  }))
  wake.frustumCulled = false
  boat.add(wake)
  const rng = random(4271)
  const seeds = Array.from({ length:pos.count }, () => [rng(),rng()])
  const finalNight = s.id === 'beach' || s.id === 'light'
  const crossing=(t:number) => {
    // Keep the distant green beacon unobstructed in the two dock scenes.
    const a = t*(finalNight ? .061 : .026) + (finalNight ? .42 : .316)
    const scale = finalNight ? 17.12 : 51.53
    if (s.id!=='beach') {
      boat.position.set((finalNight ? -38 : 0)+scale*Math.sin(a),-.452 + .068*Math.cos(t),edge-53.67)
      boat.rotation.z = Math.sin(t*.826)*.007
    }
    const direction = s.id==='beach'?1:Math.cos(a)
    for (let i=0;i<pos.count;i++) {
      const [phase,spread] = seeds[i]
      const u = (phase + t*.221) % 1
      const beam = 2.43 + spread*.48 + u*1.58
      pos.setXYZ(i,-Math.sign(direction)*(u*12.36+2.43),.15*spread*Math.abs(direction), i%2 ? beam : -beam)
    }
    pos.needsUpdate = true
  }
  if(s.id==='beach') s.script?.details.push(crossing)
  else s.ticks.push(crossing)
}
