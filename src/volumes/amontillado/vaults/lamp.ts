import { LatheGeometry, Vector2 } from 'three'
import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { leaf } from '../../../furniture/ornament'
import { front, oval, radial, signs } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { rivet, scroll } from '../../../world/boroughs/relief'
import { group, half, lit, mesh, spark } from '../../../world/workshop'
import { footprint, iron, place, zero, type Yard } from './yard'

const { sin, cos } = Math

// A copper oil cup in a wrought bracket. No electric bulb or open
// chandelier in the vaults: the two carried flambeaux are the key.
function bracket(m: Detail) {
  m.at([0,-.17,0],front,()=>{
    m.mould(iron,zero,[[-.026,oval(.196,.45,.056)],[.018,oval(.196,.45,.056)],
      [.027,oval(.171,.421,.046)]])
    m.outline(bronze,[0,.028,0],oval(.147,.389,.042),.0047)
  })
  for (const k of signs) for (const j of signs) rivet(m,brass,[k*.057,-.17+.151*j,.028],.0087)
  m.at([0,-.148,.057],[0,half,0],()=>{
    m.tube(iron,[[0,0,0],[-.116,-.038,0],[-.193,-.038,0],[-.264,.029,0]],.021,10,15)
    scroll(m,iron,[-.107,-.131,0],.102,.899,-1)
    scroll(m,bronze,[-.206,-.057,0],.056,-1.319)
    rivet(m,brass,[-.128,-.033,.019],.012)
  })
  m.at([0,0,.321],zero,()=>{
    m.turn(bronze,zero,[[-.144,.021],[-.138,.039],[-.112,.035],[-.107,.049],
      [-.095,.105],[-.087,.116],[-.081,.115],[-.079,.107],[-.087,.091],[-.09,.043]],38)
    m.turn(brass,zero,[[-.092,.039],[-.083,.059],[-.062,.076],[-.029,.084],
      [-.019,.08],[-.012,.067],[-.011,.061],[-.017,.057],[-.031,.054]],36)
    m.disc(tone(iron,.58),[0,-.028,0],.055,.008)
    radial(18,a=>m.at(zero,[0,a,0],()=>leaf(m,bronze,[0,-.081,.066],.059,.011,.009)))
    for (const h of [-.039,-.031]) m.hoop(gilt,[0,h,0],.083,.0018,48)
    m.turn(iron,zero,[[-.026,.009],[-.021,.012],[-.011,.006],[0,.005]],16)
    m.tube(bronze,[[0,-.02,0],[.005,0,0],[.002,.007,0]],.0034,7)
  })
}

/** Coordinates are the wall attachment at the height of the wick. */
export function lamp(yard: Yard, x: number, y: number, z: number, yaw: number, flux = 2.24) {
  const { s } = yard
  yard.stamp('Votive · hammered cup and wick',place([x,y,z],yaw),bracket)
  const u = x+.321*sin(yaw), v = z+.321*cos(yaw)
  footprint(s,x+.217*sin(yaw),z+.217*cos(yaw),yaw,.238,.44)
  const flame = group(s.live,u,y,v)
  flame.name = 'Votive · burning oil'
  const points = [[0,0],[.008,.005],[.012,.016],[.011,.025],[.007,.041],[.004,.057],[0,.079]]
  mesh(flame,new LatheGeometry(points.map(([a,b])=>new Vector2(a,b)),14),lit(0xffad3e,3.21),0,0,0)
  const light = s.lightAt(u,y+.038,v,0xffaf62,flux,5.27)
  light.name = 'Votive · pool of light'
  const halo = spark(flame,0,.027,0,0xffb455,.48,.27)
  let fuel = 1
  const phase = 2*x-z, flicker = (t: number) => {
    const sway = .07*sin(7*t+phase)+.046*cos(31*t-phase)+.043*sin(12.3*t)
    flame.rotation.z = sway*1.32
    flame.scale.set(1-sway,1+sway*2.25,1).multiplyScalar(Math.max(.001,fuel))
    halo.scale.setScalar(.48+sway*.17)
    light.intensity = fuel*flux*(.968+sway)
  }
  s.ticks.push(flicker)
  return (remaining: number) => {
    fuel = remaining
    flame.visible = fuel>0
    flicker(s.elapsed)
  }
}
