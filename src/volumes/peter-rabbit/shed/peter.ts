import { QuadraticBezierCurve3, Vector3 } from 'three'
import type { Rabbit, RabbitPose } from '../../../cast/peter-rabbit/rabbits'
import { ease, hold, mix, pulse, u } from '../play'
import { mouth, yaw } from './can'
import { windowZ } from './house'
import { after, clog, hide, jump, launch, plunge, sneeze, water } from './marks'
import { target } from './mcgregor'
import { floor } from './paint'

const { cos, sin, PI, hypot } = Math
const landing = 21.419
const wetFooting = { x: -6.776, z: 14.435 }
const rushIn = new QuadraticBezierCurve3(new Vector3(-9.21, 0, 8.818),
  new Vector3(-9.21, 0, 10.459), new Vector3(mouth[0] - .929, 0, mouth[2] - .91))

/** The dive in plate 36 is head first. Pivot the crouched puppet, keeping
 * its spine over the open half of the can while the feet go over the top.
 * As it folds upright under the water its ears surface before the nose. */
export function peter(bunny: Rabbit, p: number, t: number) {
  const { root } = bunny
  const rush = u(p, 18, jump), jumpUp = u(p, jump, plunge), duck = ease(p, plunge, 18.416)
  const dive = ease(p, 18.281, plunge), hop = hold(p, 18, 18.018, 18.224, jump)
  const cold = pulse(p, 18.801, water, 19.126)
  const listen = hold(p, 18.871, 19.32, 19.921, 20.136)
  const breath = pulse(p, 20.029, sneeze - .021, sneeze + .044)
  const sneezeDown = pulse(p, sneeze - .009, sneeze + .058, 20.519)
  const spring = u(p, 20.564, 20.819), leave = ease(spring, .264, 1)
  const chase = ease(p, 20.819, 21.007), dodge = ease(p, clog, launch)
  const leap = u(p, launch, landing), recover = ease(p, landing, 21.575)
  const reach = pulse(p, launch, 21.264, 21.391)
  const dash = hold(p, 20.79, 20.85, 20.974, 21.006) + hold(p, clog, 21.134, 21.166, launch)
  const quiver = recover * (1 - ease(p, 21.891, 22))
  const tremble = sin(26 * t) * quiver

  const waiting = .212 + .105 * pulse(p, plunge, 18.467, hide) - .047 * hold(p, 18.519, hide, 18.787, water)
    + .068 * cold - .017 * listen + .207 * breath - .054 * sneezeDown + .008 * sin(4.19 * t)
  // The head and heels pass the rolled edge on opposite sides. Tuck
  // across the diameter before turning to listen for the garden steps.
  const centre = .313 * dive * (1 - duck) + .267 * sin(PI * duck) + .144 * sneezeDown + .03 * cold
  const tuck = .036 * hold(p, 18.318, 18.364, 20.565, 20.602) + .104 * sin(PI * duck) + .059 * cold + .121 * sneezeDown
  const entry = rushIn.getPointAt(rush), nose = rushIn.getTangentAt(rush)
  let heading = mix(Math.atan2(nose.x, nose.z), yaw, dive) - (yaw + .569) * ease(p, 18.395, 18.459)
    - .163 * listen + .723 * ease(p, 20.386, 20.621)
  let angle = -.247 * pulse(p, jump, 18.277, 18.307) + 1.562 * dive * (1 - duck)
  const approach = ease(jumpUp, 0, .934)
  let x = mix(entry.x, mouth[0], approach) - sin(yaw) * centre
  let z = mix(entry.z, mouth[2], approach) - cos(yaw) * centre
  let y = mix(floor * ease(entry.z, 9.237, 9.342) + 1.434 * jumpUp + 4.317 * jumpUp * (1 - jumpUp), waiting, duck)
  let steps = rushIn.getLength() * rush / bunny.stride
  if (spring > 0) {
    // Clear the bail on the near side before turning across McGregor's path.
    x = mix(mouth[0], wetFooting.x, leave * leave)
    z = mix(mouth[2], wetFooting.z, leave)
    y = mix(waiting, floor, ease(spring, 0, 1)) + 5.891 * spring * (1 - spring)
    heading += 1.809 * ease(spring, .61, 1)
    angle = -.209 * sin(2 * PI * spring)
  }
  if (chase > 0) {
    const x0 = target[0] - .119, z0 = target[1] + .061
    x = mix(mix(wetFooting.x, x0, chase), -4.414, dodge)
    z = mix(mix(wetFooting.z, z0, chase), 12.826, dodge)
    steps += (hypot(x0 - wetFooting.x, z0 - wetFooting.z) * chase + hypot(x0 + 4.414, z0 - 12.826) * dodge) / bunny.stride
    heading += .416 * ease(p, 21.01, clog) - .502 * dodge
  }
  if (leap > 0) {
    // Skim along the sill, through all three heads of geranium, then
    // turn back towards the path. His muzzle leads; the scut follows.
    x = mix(-4.414, -1.9, leap)
    z = windowZ + .826 * (1 - leap) + .27 * sin(2 * PI * leap) - .367 * sin(PI * leap)
    y = floor * (1 - leap) + 5.537 * leap * (1 - leap)
    heading += .627 * pulse(leap, 0, .437, .767) - .787 * ease(leap, .603, 1) + .008 * tremble
    angle = -.529 * pulse(leap, 0, .23, .511) + .328 * pulse(leap, .459, .71, 1)
  }
  root.position.set(x + cos(yaw) * tuck, y, z - sin(yaw) * tuck)
  root.rotation.set(angle, heading, 0, 'YXZ')
  const inside = hold(p, plunge, 18.416, 20.579, 20.692)
  const pose: RabbitPose = {
    phase: t, steps, coat: 'bare', wet: ease(p, plunge - .005, 18.393),
    hop: hop + dash, crouch: 1 - duck + ease(spring, .207, .685) - recover,
    lean: .233 * cold + .781 * sneezeDown + .25 * pulse(p, 20.507, 20.561, 20.68) + .12 * quiver,
    flat: .658 * pulse(p, 21.022, clog, 21.17) + .241 * reach,
    turn: -.27 * pulse(p, 18.028, 18.084, 18.154) - .411 * listen + .121 * sin(5 * t) * cold
      + .228 * pulse(p, 21.383, 21.472, 21.683) + .021 * tremble,
    pitch: -.364 * pulse(p, 18.173, jump, 18.307) - .226 * inside - .25 * cold - .287 * breath
      + .581 * sneezeDown + .079 * quiver + .016 * tremble,
    ears: Math.min(1, (.76 + .157 * ease(p, 18, 18.143)) * (1 - duck)
      + .327 * pulse(p, hide, 18.739, 18.834) + .297 * cold
      + .216 * breath + .824 * sneezeDown + .92 * ease(spring, .11, .613) - .62 * recover),
    blink: Math.max(hold(p, 18.319, plunge, 18.402, 18.451), pulse(p, 18.791, 18.838, water),
      hold(p, 20.218, sneeze, 20.429, 20.516), pulse(p, 21.369, landing, 21.496)),
    liftL: .53 * cold + .886 * breath, liftR: .473 * cold + .949 * breath,
    reachL: .51 * pulse(p, 20.596, after, 20.814) + .331 * reach,
    reachR: .611 * pulse(p, 20.596, after, 20.814) + .288 * reach,
  }
  bunny.pose(pose)
}
