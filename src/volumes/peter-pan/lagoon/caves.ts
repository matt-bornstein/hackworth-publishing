import * as T from 'three'
import { Growth, turn } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { ball, group, mesh, metal, rod, turned } from '../../../world/workshop'
import type { Visit } from '../story'
import { tidalStock, type Field } from './water'

const { sin, cos, PI, abs, max } = Math

// A section runs up a jamb, round the arch and back down. Sweep it out
// of the rock, roll the lip over, and return on the OUTSIDE of the cave.
// The three galleries are open to the flats. Only the final well, where
// the doors sink below even the lowest tide, is too deep to wade.
function vault(seed: number) {
  const g = new Growth()
  const peach = new T.Color(0xffaf8e), cream = new T.Color(0xffedce), tint = new T.Color()
  for (let j = 0; j <= 112; j++) {
    const roll = T.MathUtils.smoothstep(j,42,65)
    const depth = j <= 42 ? -14.48 + j*.107 : j >= 65 ? -10 - (j-65)*.098 : -10
    const lip = sin(roll*PI)
    for (let i = 0; i <= 164; i++) {
      const a = PI*T.MathUtils.clamp((i-30)/104,0,1)
      const skirt = max(0,30-i,i-134)/30
      const u = i/164, phase = seed + u*turn
      const groove = .56*sin(17*phase + j*.27) + .29*cos(31*phase - j*.33) + .15*sin(u*318)
      const weather = .094*groove + .076*cos(4*phase) + .057*sin(.41*j+2*phase)
      const w = 1.72 + roll*1.43 + weather
      const h = 1.92 + roll*(1.04+.4*cos(seed)) + weather*1.4
      const p = new T.Vector3(-w*cos(a), .71 + h*sin(a) - 3.94*skirt, depth + lip*.657 + weather*1.24)
      const gain = (.59 + .37*roll + .41*lip + .16*groove) * (.71+.29*T.MathUtils.smoothstep(p.y,-.9,.5))
      g.point(p,tint.lerpColors(peach,cream,.42+.41*cos(phase*9)),gain,u*13.65,j*.102)
    }
    if (j) g.row(165)
  }
  return g.finish('Mermaids’ grotto · fluted vault')
}

// Annular, scalloped door surround. Its mouth remains genuinely hollow
// when the shutters fold aside; the outer rim meets the vault on all sides.
function chamber() {
  const stone = new Growth()
  for (let j = 0; j <= 33; j++) {
    const v = j/33, flare = T.MathUtils.smoothstep(j,6,33)
    for (let i = 0; i <= 148; i++) {
      const a = turn*i/148
      const shell = .025*sin(a*23) + .052*cos(a*11+v*9)
      const square = 1/max(abs(sin(a)),abs(cos(a)))
      const x = sin(a)*(.769 + flare*(2.1*square-.76+shell))
      const y = cos(a)*(.805 + flare*((cos(a) > 0 ? 4.48 : 1.68)*square-.8+shell))
      const z = -.32*(1-T.MathUtils.smoothstep(j,0,6)) + shell*v + .059*sin(38*v)
      stone.point(new T.Vector3(x,y,z),0xffd0a7,.81+.16*sin(v*38),a*1.31,v*2.4)
    }
    if (j) stone.row(149,true)
  }
  return stone.finish('Mermaids’ grotto · underwater threshold')
}

function shutter(side: number) {
  const valve = new Growth()
  const amber = new T.Color(0xf3ac83), pearl = new T.Color(0xf9efd8), tone = new T.Color()
  for (let j = 0; j <= 27; j++) {
    const r = .005+.995*j/27
    for (let i = 0; i <= 92; i++) {
      const a = PI*(i/92-.5), rib = (.5+.5*cos(32*a))**2
      const x = side*.762*(r*cos(a)-1), y = .795*r*sin(a)
      const z = .032 + .07*(1-r*r) + r*(.033*rib + .006*cos(66*r))
      valve.point(new T.Vector3(x,y,z),tone.lerpColors(amber,pearl,rib),.91+.09*sin(r*68),x,y)
    }
    if (j) valve.row(93)
  }
  return valve.finish('Mermaids’ grotto · scallop door')
}

function bedroom(s: Stage, v: Visit, x: number, order: number, reef: T.MeshStandardMaterial) {
  const threshold = group(s.fixed,x,-1.36,-12.76)
  mesh(threshold,chamber(),reef,0,0,0)
  const lining = new T.MeshPhysicalMaterial({
    name:'Nacre · door lining', side:T.DoubleSide, vertexColors:true, roughness:.37,
    clearcoat:.54, iridescence:.62, iridescenceIOR:1.38, iridescenceThicknessMinimum:210, iridescenceThicknessMaximum:361,
  })
  const brass = metal(0xd7954a)
  const hinges = [-1,1].map(side => {
    const hinge = group(s.live,x+side*.762,-1.36,-12.76)
    const valve = shutter(side)
    mesh(hinge,valve,lining,0,0,0).name = valve.name
    ball(hinge,brass,.052,.052,.037,-.69*side,0,.136)
    rod(threshold,brass,.018,[side*.766,-.249,.013],[side*.766,.248,.013])
    return hinge
  })
  // The mermaids close each door separately. The submerged pull is wired
  // up the wall to a little air bell, as on the door of a real house.
  rod(threshold,brass,.011,[.18,.784,.128],[.18,1.88,.128])
  rod(threshold,brass,.024,[.18,1.88,.128],[0,1.88,.266])
  const bell = group(s.live,x,.515,-12.494)
  bell.name = 'Mermaids’ grotto · door bell'
  const lip = turned(bell,brass,[
    [.015,0],[.043,-.013],[.071,-.043],[.078,-.113],[.097,-.168],[.123,-.19],
    [.125,-.202],[.117,-.211],[.104,-.203],[.086,-.177],[.054,-.057],[.014,-.038],
  ],0,0,0,48)
  lip.name = 'Mermaids’ grotto · flared bronze bell'
  const clapper = group(bell,0,-.021,0)
  rod(clapper,brass,.008,[0,0,0],[0,-.21,0])
  ball(clapper,brass,.032,.039,.032,0,-.214,0)
  const lamp = s.lightAt(x,-.49,-11.98,[0x63edf2,0x90ffda,0xffb98e][order],2.9,6.4)
  lamp.name = 'Lagoon · light under a coral arch'
  s.script!.details.push((_t,line) => {
    const p = line - v.chapter*10000
    const close = 1.31 + .227*order
    const shut = v.chapter < 9 ? 0 : T.MathUtils.smoothstep(p,close-.052,close)
    const swing = v.chapter === 9 ? T.MathUtils.clamp((p-close)*4.63,0,1) : 0
    const strike = (1-swing)**2*sin(turn*2.5*swing)
    hinges[0].rotation.y = -1.29*(1-shut)
    hinges[1].rotation.y = 1.17*(1-shut)
    bell.rotation.z = .49*strike
    clapper.rotation.z = -.32*strike
    lamp.intensity = 2.92-1.61*shut
  })
}

export function caves(s: Stage, v: Visit, field: Field) {
  const reef = tidalStock(field,'reef',1.04,.45)
  reef.side = T.DoubleSide
  s.block(0,-13.2,17.2,2.5)
  for (const x of [-9,-3,3,9]) s.block(x,-11.45,3.32,4.96)
  for (const [i,x] of [-6,0,6].entries()) {
    const shell = vault(i*2.39)
    mesh(s.fixed,shell,reef,x,0,0).name = shell.name
    bedroom(s,v,x,i,reef)
  }
}
