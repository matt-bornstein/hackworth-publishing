import type { Performer } from '../direction'

/** Shared with the cut to "Put up your swords". The claw takes the coat
 * high up the back, not the child's neck. Constrain the passenger to the
 * iron *after* both rigs are posed and before fitting the two weapons. */
export function buckler(hook: Performer, boy: Performer, weight = 1, lift = 1) {
  if (!weight) return
  hook.hand('right', hook.local(-.268, .701+.419*lift, .474), weight)
  const collar = boy.at('chest', 0, .171, -.143)
  boy.pivot.position.addScaledVector(hook.at('Hook point').sub(collar), weight)
}
