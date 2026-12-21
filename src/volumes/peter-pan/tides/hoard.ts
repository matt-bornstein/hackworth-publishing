import { CylinderGeometry, MeshPhysicalMaterial, OctahedronGeometry, SphereGeometry } from 'three'
import { mesh, metal, random } from '../../../world/workshop'
import { type Direction, point, vec, ease, peak, hold, ramp } from '../direction'
import { animal } from '../fauna'
import { seaLevel } from '../lagoon'
import { type Lagoon, PI, sin, cos, west, tau } from './navigation'

/** The stave calls up an older summer. On the other side of the rock
 * the children repeat the trick with three DIFFERENT kinds of bait.
 * Only these figures go away; Peter still has the two eggs in his hands. */
export function hoard(d: Direction, set: Lagoon) {
  const buried = d.word(21,'buried treasure','A bright memory breaks on the other side of the islet.')
  const find = d.word(21,'glittering hoard','Wendy kneels, John and Curly dip their hands into the light.')
  const throwAt = d.word(21,'fling showers','Gold and silver leave John’s palm first.')
  const pearls = d.word(21,'pearls','A milky arc of pearls and a last flash of cut stones.')
  const gulls = d.word(21,'pounced','The gulls strike the water and come up with the glitter in their bills.')
  const rage = d.word(21,'raging','Too hard to swallow. Each flicks the prize away.')
  const gone = d.at(21,'The stave was still')
  const rng = random(921)
  const pieces = [
    [new CylinderGeometry(.023,.023,.0036,32),metal(0xe4ac36,.23)],
    [new SphereGeometry(.013,16,10),new MeshPhysicalMaterial({
      name:'Salt pearl',color:0xf9efe2,roughness:.26,iridescence:.51,clearcoat:.48,
    })],
    [new OctahedronGeometry(.021),new MeshPhysicalMaterial({
      name:'Old cuts',color:0xc7faff,roughness:.043,metalness:.31,flatShading:true,
    })],
    [new CylinderGeometry(.019,.019,.003,32),metal(0xdce5e2,.26)],
  ] as const
  for (const [i,role] of (['johnIsland','wendyIsland','curly'] as const).entries()) {
    const x = i===1 ? -1.63 : -1.22, z = 1.04-i
    const child = d.actor(role,x,z,west)
    const bird = animal(d.s,'gull'), spray = set.splash()
    const drop = throwAt+.023*i, bite = gulls+.025*i, spit = rage+.016*i
    const prize = Array.from({length:14},(_,j) => {
      const [geo,material] = pieces[j%4===3 ? 3 : i]
      const item = mesh(d.s.live,geo,material,0,0,0)
      item.name = 'The gulls’ false supper'
      return { item, delay:rng()*.013, dx:rng()*.94, dz:rng()-.5, high:.65+rng()*.85, spin:rng()*17 }
    })
    d.block((p,t) => {
      const heave = peak(p,find,drop,pearls+.04)
      child.visible = p>=buried && p<gone
      child.pose('kneel',1-hold(p,find,drop,rage,gone))
      child.mood.smile = .91*hold(p,drop,bite,spit,gone)
      child.mood.twist = .25*heave
      const plunge = ease(p,drop,bite), rise = ease(p,bite,spit)
      bird.root.visible = child.visible
      bird.root.position.set(-8.5+4.49*plunge-6.42*ease(p,spit,gone),
        seaLevel(d.v,p)+2.81*(1-plunge)+2.15*rise+.25*cos(t*4)*rise,
        z+.53*(1-plunge)+.34*rise*(i-1))
      bird.root.rotation.set(.54*peak(p,drop,bite,bite+.013)-.38*rise,-west-PI*rise,.36*sin(PI*rise),'YXZ')
      bird.sample({ phase:t+i, wings:1, bite:peak(p,bite-.017,bite,bite+.006)+hold(p,spit-.01,spit,spit+.02,gone),
        pitch:.53*peak(p,drop,bite,bite+.015),shake:peak(p,bite,spit,gone) })
      child.watch(bird.root,ease(p,find,drop))
      spray(-4,z,(t-d.phase(bite))/.85,.71)
    })
    d.contact(p => {
      const hand = child.hand('right',child.local(-.17,1.32,.45),hold(p,drop-.03,drop,drop+.018,pearls+.036),.17)
      const mouth = point(bird.jaw)
      for (const [j,coin] of prize.entries()) {
        const { item, delay, dx,dz,high,spin } = coin
        const fly = ramp(p,drop+delay,bite)
        const dropAgain = ramp(p,spit,spit+.026)
        item.visible = child.visible && p>find-.025 && (j === 0 ? dropAgain<1 : fly<1)
        if (!item.visible) continue
        const end = j === 0 ? mouth : vec(-4+dx,seaLevel(d.v,p),z+dz)
        item.position.copy(hand).lerp(end,fly)
        item.position.y += 4*fly*(1-fly)*high
        if (dropAgain) item.position.lerp(vec(-4.7,0,z),dropAgain*dropAgain)
        item.rotation.set(fly*spin,fly*tau,cos(spin)*fly*12)
      }
    })
  }
}
