import { Matrix4, Quaternion } from 'three'
import { hold, peak, point, vec, type Performer } from '../direction'
import { prop } from '../props'
import { half, path, type Company } from './company'

/** Lift a real bolster by its piped corner. The thick part squashes on
 * the outside of the other boy's upper sleeve, not against his face. The
 * hand owns the corner until it has come to rest back on the mattress. */
export function pillows({ d, set, tootles, nibs }: Company, first: number, second: number) {
  function stroke(i: number, k: number, giver: Performer, other: Performer,
    start: number, seize: number, lift: number, hit: number, leave: number, down: number, release: number) {
    set.pillow(i, false)
    const pillow = prop(d.s, 'pillow')
    pillow.name = k > 0 ? 'Tootles’s pillow' : 'Nibs’s pillow'
    const piping = pillow.getObjectByName('corner')!
    const hand = k > 0 ? 'left' : 'right'
    const x = -2.28 + .55 * i, bed = vec(x, .534, -3.39)
    d.block(p => {
      const take = peak(p, start, seize, lift)
      const swing = peak(p, lift, hit, leave)
      const putBack = peak(p, leave, down, release)
      giver.mood.bend += -.539 * take - .41 * putBack + .114 * swing
      giver.mood.lean += k * (-.24 * take + .058 * swing - .24 * putBack)
      giver.mood.twist -= k * (.4 * take + .34 * putBack - .365 * swing)
      const recoil = peak(p, hit, hit + .32 * (leave - hit), leave)
      other.mood.lids = Math.max(other.mood.lids, peak(p, hit - .019, hit, leave))
      other.mood.lean -= k * .311 * recoil
      other.mood.bend -= .137 * recoil
      other.mood.tilt += k * .232 * recoil
      other.mood.flush += .51 * recoil
    })
    d.contact(p => {
      const dent = peak(p, hit - .032, hit, hit + .044)
      // Match the line of the moving upper arm, not a vertical plane at
      // the shoulder. Otherwise the lower half buries itself in the elbow
      // while the upper corner passes clear of the flannel.
      const side = k > 0 ? 'R' : 'L'
      const shoulder = other.at('arm' + side)
      const along = other.at('elbow' + side).sub(shoulder).normalize()
      const normal = vec(0, 0, 1).cross(along).normalize()
      const basis = new Matrix4().makeBasis(along, normal, along.clone().cross(normal))
      // About 50 mm from the humerus to the flannel and 40 mm of down
      // at maximum compression. The elbow is slimmer than the cap.
      const contact = shoulder.addScaledVector(along, .026).addScaledVector(normal, -k * .09)
      const turn = hold(p, seize, lift, leave, down)
      pillow.scale.set(1 + .038 * dent, 1 - .29 * dent, 1 + .05 * dent)
      pillow.rotation.set(.07 * turn * (1 - dent), .22 * k * peak(p, seize, lift, hit),
        (k > 0 ? 0 : Math.PI) - k * half * turn)
      pillow.quaternion.slerp(new Quaternion().setFromRotationMatrix(basis), peak(p, lift, hit, leave))
      pillow.position.copy(path(p,
        [seize, bed], [lift, vec(x + k * .237, 1.206, -3.263)],
        [hit, contact], [leave, vec(x + k * .178, 1.197, -3.19)], [down, bed]))
      const grip = hold(p, start, seize, down, release)
      if (!grip) return
      const target = point(piping)
      const actual = giver.hand(hand, target, grip, .692, .58)
      if (grip === 1) pillow.position.add(actual.sub(target))
    })
  }
  stroke(4, 1, tootles, nibs, 42.16, 42.304, 42.47, first, 42.682, 42.849, 42.923)
  stroke(5, -1, nibs, tootles, 42.944, 43.174, 43.632, second, 44.018, 44.133, 44.204)
}
