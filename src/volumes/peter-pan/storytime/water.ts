import { CylinderGeometry, Mesh, MeshPhysicalMaterial, SphereGeometry, TorusGeometry } from 'three'
import { refract } from '../../amontillado/objects/glass'
import { ease, hold, mix, peak, point, ramp, vec } from '../direction'
import { bottleDose, bottleScale, cupDose, half, initial, ledge, path, type Company } from './company'

type Marks = {
  reach: number, pour: number, shake: number, one: number, two: number,
  quality: number, offer: number, ready: number, see: number,
}

/** The lip passes over the cup twice. First an absurdly generous measure
 * of plain water; then the two ceremonious, separately audible drops.
 * Account for the time in the air: the cup cannot fill at the instant
 * the neck tips over, or before a bead actually breaks the surface. */
export function water(c: Company, marks: Marks) {
  const { d, wendy: w, cup, bottle } = c
  const { reach, pour, shake, one, two, quality, offer, ready, see } = marks
  const cork = bottle.getObjectByName('cork')!, home = bottle.position.clone()
  const neck = bottle.getObjectByName('mouth')!, handle = cup.getObjectByName('handle')!
  const liquid = refract(new MeshPhysicalMaterial({
    name: 'Water · lamp reflection', color: 0xc4ebf0, transparent: true, opacity: .64, depthWrite: false,
    ior: 1.336, clearcoat: 1, clearcoatRoughness: .027, roughness: .074, envMapIntensity: 2.32,
  }))
  const stream = new Mesh(new CylinderGeometry(.0059, .0041, 1, 28, 1), liquid)
  stream.name = 'Far too much · pour'
  const lip = vec(4.114, 1.213, -.688)
  const start = d.phase(pour), stop = d.phase(103.457)
  const drops = [one, two].map((word, i) => {
    const drop = new Mesh(new SphereGeometry(1, 32, 18), liquid)
    drop.name = `Wendy’s count · ${i + 1}`
    const ripple = new Mesh(new TorusGeometry(1, .043, 8, 54), liquid)
    ripple.name = `Wendy’s ripple · ${i + 1}`
    const hit = d.phase(word), radius = i ? .00467 : .00512
    const flight = Math.sqrt(2 * (lip.y - 2.5 * radius - (ledge().y + .026)) / 9.81)
    return { drop, hit, radius, ripple, flight, leave: hit - flight, ml: 4 * Math.PI * radius ** 3 * 1e6 / 3 }
  })
  for (const mesh of [stream, ...drops.flatMap(({ drop, ripple }) => [drop, ripple])]) {
    mesh.renderOrder = 3
    mesh.receiveShadow = true
    d.s.live.add(mesh)
  }
  const volume = cupDose - drops[0].ml - drops[1].ml
  const wave = (t: number, from: number, to: number) => {
    const u = ramp(t, from, to)
    return mix(u, ease(u, 0, 1), .44)
  }
  d.contact((p, time) => {
    const shiver = hold(p, shake - .028, shake, shake + .008, 103.553)
    const beat = (time - d.phase(shake)) * 19.93
    const bulk = wave(time, start, stop)
    const tip = hold(p, 103.328, pour, 103.457, 103.497)
    const count = hold(p, 103.55, 103.565, two, quality)
    const angle = -(1.563 + .83 * bulk) * tip - 2.398 * count + .52 * shiver * Math.sin(beat)
    const grip = hold(p, reach, 103.283, 103.731, offer)
    // Pivot about the wetted edge for the last two measures. The bottom
    // of the bottle may still be moving when the first bead forms.
    bottle.rotation.z = angle
    const spout = vec(.005, .096, 0).multiplyScalar(bottleScale).applyQuaternion(bottle.quaternion)
    const high = lip.clone().sub(spout)
    const raised = vec(3.973, 1.043, -.732)
    const desired = path(p, [103.283, home], [103.313, vec(3.964, 1.188, -.814)], [103.328, raised],
      [pour, high], [103.457, high], [103.496, raised], [103.549, raised], [103.565, high], [two, high],
      [quality, raised], [103.696, vec(3.964, 1.188, -.814)], [103.731, home])
    desired.y += .089 * shiver * Math.cos(beat)
    // Give the throat sufficient clearance while turning it over.
    desired.y += .145 * (peak(p, 103.328, 103.352, pour) + peak(p, 103.457, 103.473, 103.496)
      + peak(p, 103.549, 103.557, 103.565) + peak(p, two, 103.63, quality))
    const carry = w.hand('left', desired, grip, .529, .46)
    bottle.position.copy(grip === 1 ? carry : home)

    // Lift the actual stopper, hold it with the other hand, and push
    // it back before the cup is touched. No hidden second cork.
    const untap = hold(p, 103.328, 103.353, 103.62, quality)
    const pinch = hold(p, 103.299, 103.326, quality, 103.712)
    const plug = point(neck)
    plug.y += .042 * ease(untap, 0, .37)
    plug.lerp(vec(3.907, 1.111, -.485), ease(untap, .37, 1))
    const stopper = w.hand('right', plug, pinch, .791, .711)
    if (pinch === 1) cork.position.copy(bottle.worldToLocal(stopper))
    else cork.position.set(0, .096, 0)
    cork.quaternion.copy(bottle.quaternion).invert()
    cork.rotateX(-.21 * untap)

    // Both the column and the drops travel on the same gravity curve.
    const received = wave(time, start + .153, stop + .128)
    let delivered = volume * received, poured = volume * bulk
    const surface = ledge().y + mix(-.039, .026, received ** .846)
    const source = bottle.position.clone().add(spout)
    const highY = mix(lip.y, surface, ramp(time, stop, stop + .128) ** 2)
    const lowY = mix(lip.y, surface, ramp(time, start, start + .153) ** 2)
    stream.visible = time > start && time < stop + .128
    stream.scale.set(1, Math.max(.00001, highY - lowY), 1)
    stream.position.set(lip.x, (lowY + highY) / 2, lip.z)
    for (const { hit, leave, flight, radius, ml, drop, ripple } of drops) {
      const grow = ease(time, leave - .149, leave)
      const u = ramp(time, leave, hit), join = ease(time, hit, hit + .047)
      const elongation = .87 + .38 * grow - .247 * Math.sin(Math.PI * u) - .94 * join
      const width = Math.max(.00001, radius * grow / Math.sqrt(elongation))
      const height = Math.max(.00001, radius * grow * elongation)
      drop.position.copy(time < leave ? source : lip)
      drop.position.y -= time < leave ? height : radius * 1.25 + 4.905 * (flight * u) ** 2 + radius * 1.1 * join
      drop.scale.set(width, height, width)
      drop.visible = grow > 0 && join < 1
      ripple.visible = time >= hit && time < hit + .23
      const ring = ramp(time, hit, hit + .23)
      ripple.rotation.x = half
      ripple.scale.setScalar(.0034 + .0251 * ring)
      ripple.position.set(lip.x, surface + .00046 - .0024 * ring ** 4, lip.z)
      poured += ml * grow ** 3
      delivered += ml * join
    }
    bottle.userData.fill(initial - poured / bottleDose, time)
    cup.userData.fill(delivered / cupDose, time)
    // A little start towards Peter and then back onto the ledge on
    // “prepared it”. She never gets as far as offering him the drink.
    cup.position.copy(ledge())
    const take = hold(p, offer, 103.791, see, 103.989)
    const offerAt = peak(p, 103.791, 103.829, ready)
    const target = point(handle).add(vec(-.154, .084, .028).multiplyScalar(offerAt))
    const hand = w.hand('left', target, take, .761)
    if (take === 1) cup.position.add(hand.sub(point(handle)))
  })
}
