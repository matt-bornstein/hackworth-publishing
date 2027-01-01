import type { Stage } from '../../../world/stage'
import type { Bunny, RabbitPose } from '../rabbits'
import { trunk } from './body'
import { face } from './face'
import { forelimb, hindlimb } from './limbs'
import { sides, Studio } from './studio'
import { fitting } from './tailor'

export function makeRabbit(s: Stage, id: Bunny) {
  const rig = new Studio(id,s.live)
  const {spine,head,tail,place} = trunk(rig)
  const {mouth,nose,express} = face(rig,head)
  const arms = sides.map(side => forelimb(rig,spine,head,side))
  const legs = sides.map(side => hindlimb(rig,spine,side))
  const {button,adjust} = fitting(rig,spine,head,arms,legs.map(leg => leg.foot))
  const {root,dress} = rig.mount(s)
  return {
    root,spine,head,nose,mouth,button,tail,
    stride:rig.d.stride*rig.d.size,
    left:arms[0].grip, right:arms[1].grip, footL:legs[0].sole, footR:legs[1].sole,
    pose(p: RabbitPose) {
      place(p)
      express(p)
      for (const arm of arms) arm.place(p)
      for (const leg of legs) leg.place(p)
      adjust(p)
      dress(p)
    },
  }
}
