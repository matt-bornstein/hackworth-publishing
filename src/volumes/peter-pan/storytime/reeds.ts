import { Quaternion } from 'three'
import { ease, hold, mix, point, vec } from '../direction'
import { stow, type Company } from './company'

// The fifth and falling turn in audio/music.ts. Positions of the sounding
// canes either side of the central bore, rather than a continuous trill.
const holes = [
  -1, -1, 2, 1, 0, 0, -1, -2, -3, -4, -4, -4,
  -1, -1, 2, 1, 2, 3, 4, 2, 0, 1, 1, 1,
  2, 1, 0, -1, -1, -3, -2, -2, 0, 1.5, 1, 0,
  -1, 2, 1, 0, 0, -2, -1, -1, -1, -1, -4, -2,
]

export function reeds({ d, pipes, peter }: Company, skip: number, play: number, end: number) {
  const first = d.phase(play)
  const mouth = pipes.getObjectByName('mouth')!
  d.contact((p, t) => {
    stow(peter, pipes)
    const grasp = hold(p, skip - .115, skip, end + .347, end + .435)
    if (!grasp) return
    const lift = hold(p, skip, play, end, end + .347)
    const note = Math.max(0, (t - first) / .197)
    const here = Math.min(holes.length - 1, Math.floor(note))
    const into = ease(note - here, .693, 1)
    const index = mix(holes[here], holes[here + 1] ?? holes[here], into)
    const breathe = hold(note, 10.85, 11.23, 11.62, 11.951) + hold(note, 22.91, 23.21, 23.51, 23.98)
    const orientation = peter.part('head').getWorldQuaternion(new Quaternion())
    orientation.multiply(new Quaternion().setFromAxisAngle(vec(1, 0, 0), -.286 - .13 * breathe))
    const bore = mouth.position.clone()
    bore.x += index * .016
    const touch = peter.at('lips', 0, -.004 - .031 * breathe, .008 + .017 * breathe)
    pipes.position.lerp(touch.sub(bore.applyQuaternion(orientation)), lift)
    const arc = Math.sin(Math.PI * lift)
    pipes.position.add(peter.local(.064, 0, .231).sub(peter.pivot.position).multiplyScalar(arc))
    pipes.quaternion.slerp(orientation, lift)
    peter.hand('left', point(pipes, .054, .004, .003), grasp, .79, .52)
    peter.hand('right', point(pipes, -.058, .02, .003), ease(lift, .18, .79), .82, .55)
  })
}
