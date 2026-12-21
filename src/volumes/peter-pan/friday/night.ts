import { ease, hold, point, vec, type Direction, type Performer } from '../direction'
import { asleep, half, seat, type Nursery } from '../firsts/room'
import { shadow } from '../firsts/shadow'
import { onRug } from '../lessons/room'
import { prop } from '../props'
import { outstretched, sitUp } from './bed'
import { dish } from './draught'
import { scatter } from './drawers'
import { dust } from './light'

export type Night = ReturnType<typeof night>
export const boy = vec(-.578, 0, -.83)
export const loose = vec(-.186, .011, -.942)
export const angle = -1.23
export const soapRest = vec(-.209, .032, -.449)

/** The cut is a different point of attention, not a reset of the room.
 * The same boys, sleeping heads, spilled linen, empty taper, nursery
 * crock, hat and (later) incarcerated fairy persist across the cuts. */
export function night(d: Direction, n: Nursery) {
  const peter = d.actor('peter', boy.x, boy.z, -1.699)
  const wendy = d.actor('wendy', -2.56, -1.18, half)
  const john = d.actor('john', 2.61, 2.1), michael = d.actor('michael', -2.79, .72)
  const tink = d.actor('tink', -2.97, -3.17)
  const hat = prop(d.s, 'topper'), taper = prop(d.s, 'candle')
  hat.position.set(-3.49, 1.074, -3.24)
  hat.rotation.y = .29
  taper.name = 'Spent taper'
  taper.position.set(-2.98, 1.132, -3.128)
  taper.userData.burn(0, 0)
  const basin = dish(d.s)
  basin.root.rotation.y = -half
  basin.fill(.657, 0)
  const cloth = shadow(d.s)
  if (d.start === 1) cloth.sample(1, 0, 0)
  n.gas(0)
  n.fire(.32)
  n.window(1)
  n.nights(0, 0, 0)
  n.john.tuck(1)
  n.michael.tuck(1)
  n.wendy.tuck(d.start <= 9 ? 1 : 0)
  n.door(0)
  d.block((p, t) => {
    asleep(john, 'john')
    asleep(michael, 'michael')
    if (d.start < 9) asleep(wendy, 'wendy')
    if (d.start > 7) {
      // Small enough to fit, with a glimmer escaping through the keyhole.
      tink.place(-2.97, -3.17, .24, .836)
      tink.pose('crouch')
      tink.mood.glow = .04
      tink.mood.brow = -.56
      tink.mood.shake = .12 * Math.sin(4 * t)
      if (p < 39) {
        cloth.root.position.copy(loose)
        cloth.root.rotation.set(0, angle, 0)
        cloth.sample(0, .849, t)
      }
    }
    if (d.start > 1) {
      n.curtains(0, .096 * Math.sin(1.84 * t))
      d.s.exposure = 1.034
    }
  })
  if (d.start === 1) d.contact(() => cloth.root.position.copy(point(n.drawers[0], 0, -.04, .17)))
  scatter(d, n, peter)
  dust(d, peter)
  return { d, n, peter, wendy, john, michael, tink, cloth }
}

export function weeping(a: Performer, weight: number, t: number, tears: number) {
  const sob = (.5 + .5 * Math.sin(6.3 * t + Math.sin(t * .84))) ** 3 * weight
  a.place(boy.x, boy.z, -1.699, seat(a, 0) * weight)
  a.pose('sitWeep', weight)
  a.mood.bend = .16 * weight + .071 * sob
  a.mood.grief = tears * .87
  a.mood.tears = tears
  a.mood.jaw = .24 * sob
  a.mood.lids = .624 * weight
  a.mood.nod = -.048 * sob
}

export function offTheFloor(a: Performer, sitting: number, hands = sitting) {
  onRug(a, sitting)
  a.hand('right', a.at('eyeR', -.019, -.026, .068), hands, .836)
  a.hand('left', a.at('eyeL', .016, -.034, .071), hands, .678)
}

export function waking({ d, n, wendy: w }: Night) {
  const rise = (p: number) => ease(p, 9.123, 9.296)
  d.block(p => {
    const up = rise(p)
    sitUp(w, 'wendy', up)
    n.wendy.tuck(1 - .627 * up)
    w.mood.lids = 1 - ease(p, 9.045, 9.164)
    w.mood.tilt = .145 * (1 - up) - .096 * hold(p, 9.22, 9.71, 10, 10.454)
  })
  d.contact(p => outstretched(w, half, ease(rise(p), 0, .29)))
}
