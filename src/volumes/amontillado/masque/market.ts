import { CatmullRomCurve3, Mesh, MeshStandardMaterial, Raycaster, TubeGeometry, type Group } from 'three'
import { sequence, tau } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { at, ease, hold, mix, peak } from '../phrasing'
import { admission, brush, brushTip, coin, glass, mount, purse, spindle, workpiece } from './goods'
import { here, LocalPlayer, prop, v } from './motion'
import { ribbon } from './ribbons'

const { cos, sin, PI, max } = Math
const price = at(7, 'price'), bargain = at(7, 'bargain'), rival = at(13, 'Luchesi')
const compare = at(15, 'match'), snub = at(22, 'imposed upon')

/** Transfer the tracing to the actual pasteboard once, in its own frame.
 * The visible gilt and the bristles then use the very same arc length
 * through turns of the handle, rests and backwards seeks. */
function gild(mask: Group) {
  mask.updateWorldMatrix(true, true)
  const probe = new Raycaster(v(), v(0, 0, -1).transformDirection(mask.matrixWorld), .001, .36)
  const points = sequence(67, j => {
    const u = j / 66, y = .0371 + .0042 * sin(u * 7 * PI)
    probe.ray.origin.set(mount[0] - .057 + .114 * u, mount[1] + y, .265).applyMatrix4(mask.matrixWorld)
    const hit = probe.intersectObjects(mask.children, false)[0]
    if (!hit) throw new Error('Shell gold outside the mask')
    return mask.worldToLocal(hit.point).add(v(0, 0, .00048))
  })
  const line = new CatmullRomCurve3(points)
  const gold = new Mesh(new TubeGeometry(line, 128, .00132, 6), new MeshStandardMaterial({
    name: 'Shell gold', color: 0xf6c975, roughness: .31, metalness: .74,
  }))
  gold.name = 'Wet gilding'
  gold.castShadow = gold.receiveShadow = true
  mask.add(gold)
  return (n: number) => {
    gold.geometry.setDrawRange(0, 36 * Math.round(128 * n))
    return line.getPointAt(n).applyQuaternion(mask.quaternion).add(mask.position)
  }
}

function mascareri(s: Stage) {
  const artisan = new LocalPlayer(s, 'maker', -7.25, -2, PI / 2, .973)
  const buyer = new LocalPlayer(s, 'loupe', -5.42, -2.8, [-7.25, -2], .966)
  const woman = new LocalPlayer(s, 'mirror', -5.4, -1.28, [-7.25, -2])
  const blank = prop(artisan.pivot, 'The unfinished colombina', workpiece)
  const paint = gild(blank)
  const pen = prop(artisan.pivot, 'Sable brush', brush)
  const lens = prop(buyer.pivot, 'Quizzing glass', m => glass(m, false))
  const bid = prop(buyer.pivot, 'Coin offered for a mask', coin)
  const mirror = prop(woman.pivot, 'Engraved hand mirror', m => glass(m, true))
  const strokes = [[4, 4.241], [4.367, 4.688], [5.38, 5.967], [7.56, 8.492],
    [10, 13.078], [14.631, 15.593], [19.109, 20.168], [21.34, 22.53]]
  return (t: number, p: number) => {
    const show = hold(p, 4.706, 4.783, 5.127, 5.328) + hold(p, 6.046, 6.349, price, 7.514) +
      hold(p, 13.213, 13.477, 14.083, 14.474) + hold(p, 16, 17, 18, 19) + ease(p, 22.564, 22.863)
    const respond = peak(p, 4.711, 4.839, 5.302) + peak(p, 6.241, 7, 7.651) + peak(p, 22.681, 23.21, 23.711)
    let progress = 0, drawing = 0
    for (const [a, b] of strokes) {
      progress += ease(p, a, b)
      drawing += hold(p, a - .047, a, b, b + .047)
    }
    artisan.lean(.223 - .17 * show, .124 * sin(t * .8) * show, -.067 * drawing)
    artisan.expression('speak', respond * (.252 + .21 * sin(t * 17.1)))
    artisan.expression('brow', .27 * show - .181 * drawing)
    const offer = v(.16 - .132 * show, 1.161 + .176 * show + .017 * sin(t * .93), .403 + .139 * show)
    blank.position.copy(artisan.grip(1, offer, { curl: .948 }))
    blank.rotation.set(-.187 + .082 * cos(t), PI - 2.971 * show, -.116 + .081 * sin(1.31 * t), 'YXZ')
    const target = paint(progress / strokes.length)
    artisan.look(target.clone().lerp(v(.13 + .54 * cos(.76 * t), 1.62, 1.741), show), t, .088 * drawing)
    const axis = v(.824, .497, .271 + .138 * sin(5.33 * t)).normalize()
    const wrist = target.clone().addScaledVector(axis, -brushTip)
    pen.position.copy(artisan.grip(-1, v(-.26, 1.051 + .089 * show, .335).lerp(wrist, drawing),
      { curl: .854, index: .69 }))
    pen.quaternion.setFromUnitVectors(v(0, 1, 0), v(-.31, .925, .226).lerp(axis, drawing).normalize())

    // The bidder peers first, shows his coin at the mention of the price,
    // then withdraws it until the maker displays the finished article.
    const inspect = hold(p, 4.037, 4.118, 4.249, 4.361) + hold(p, 4.787, 4.846, 5.174, 5.439) +
      hold(p, 9.582, 11, 12.418, rival) + hold(p, 19.71, 20.752, 21.219, 21.44)
    const pay = hold(p, 7, price, bargain, 8.26) + peak(p, 15, compare, 16.718) + ease(p, 22.74, 23.031)
    buyer.lean(.074 + .126 * inspect, -.139 * pay)
    const article = buyer.pivot.worldToLocal(here(blank, ...mount))
    buyer.look(article, t, .062 * inspect)
    const eye = buyer.at('eyeR')
    const through = article.sub(eye).normalize()
    const position = eye.addScaledVector(through, .112).add(v(0, -.137, 0))
    lens.position.copy(buyer.grip(-1, v(-.184, 1.259, .323).lerp(position, inspect), { curl: .833 }))
    lens.rotation.set(0, Math.atan2(through.x, through.z), .29 * (1 - inspect))
    const priceHand = v(.238, 1.091 + .214 * pay, .243 + .273 * pay)
    const money = buyer.grip(1, priceHand, { palm: v(-.31, .87, .03), curl: .673, index: .371 })
    bid.position.copy(money).add(v(-.026, -.006, .026))
    bid.rotation.set(.16 + .59 * pay, .682 * sin(t), -.26)

    // A moretta is kept in place with the teeth. She never talks through
    // it: turn the mirror and tip a finger against the other cheek instead.
    const adjust = hold(p, 4.223, 4.316, 4.428, 4.513) + hold(p, 7.096, price, 8.16, 9) +
      peak(p, 15.257, 16, 17.457) + peak(p, 21.526, 21.741, 22.29)
    const compareMask = hold(p, 4.71, 4.819, 5.289, 5.551) + hold(p, 13.41, 14.101, 14.438, 15.03) +
      hold(p, snub, 22.855, 23.361, 23.714)
    woman.lean(.034, -.133 * compareMask)
    const holdGlass = v(.129 + .077 * cos(.713 * t), 1.284 + .061 * sin(.879 * t), .389)
      .lerp(v(.256, 1.002, .262), compareMask)
    mirror.position.copy(woman.grip(1, holdGlass, { curl: .946 }))
    mirror.rotation.set(.173, .341 + .258 * sin(1.31 * t), -.052 * cos(t))
    woman.look(holdGlass.clone().add(v(0, .202, 0)).lerp(woman.pivot.worldToLocal(here(blank, ...mount)),
      compareMask), t, .143 * sin(1.52 * t))
    woman.grip(-1, v(-.324, .932, .189).lerp(woman.at('head', -.124, .015, .078), adjust),
      { curl: .297, index: .121, forward: v(.224, .896 * adjust - .217, 1 - .786 * adjust) })
  }
}

function nastri(s: Stage) {
  const draper = new LocalPlayer(s, 'silk', 5.3, -8.25, 0)
  const lady = new LocalPlayer(s, 'purse', 4.35, -6.42, [5.31, -8.25])
  const customer = new LocalPlayer(s, 'broker', 6.18, -6.42, [5.31, -8.25])
  const reel = prop(draper.pivot, 'Rotating silk bobbin', spindle)
  const red = ribbon(draper.pivot, 'Madder silk · measured length', 0xb23545, .046)
  const purseHeld = prop(lady.pivot, 'Beaded velvet purse', purse)
  const payment = prop(lady.pivot, 'A piece of gold', coin)
  const green = ribbon(customer.pivot, 'Emerald silk · cuff sample', 0x30685e, .054)
  return (t: number, p: number) => {
    // Count off a length, let it fall slack, take in the slack and show
    // the colour against the light. The bobbin turns by the amount paid out.
    const measure = hold(p, 4.011, 4.142, 4.232, 4.318) + hold(p, 4.479, 4.583, 4.749, 4.951) +
      hold(p, 5.31, 5.592, 5.886, 6.18) + hold(p, 7, price, 7.603, 7.878) + hold(p, 9, 10.611, 11, 12.777) +
      hold(p, rival, 13.764, 14.373, 15.233) + hold(p, compare, 17, 18.546, 19.247) +
      hold(p, 19.534, 19.934, 21.221, 21.582) + hold(p, 22.2, 22.625, 23.375, 23.742)
    const lift = hold(p, 4.093, 4.152, 4.234, 4.321) + hold(p, 7, 7.149, price, 7.672) +
      hold(p, 13.574, 14.136, 14.514, 15.32) + hold(p, 21.227, 21.546, 21.839, 22.132)
    draper.lean(.168 - .116 * lift, .154 * sin(.541 * t))
    draper.expression('smile', .164 + .191 * measure)
    draper.expression('speak', (.23 + .191 * sin(t * 18.413)) * (.5 + .5 * sin(.51 * t)))
    const right = draper.grip(-1, v(-.078 - .279 * measure, 1.064 + .163 * lift, .336 + .056 * sin(1.27 * t)))
    const left = draper.grip(1, v(.11 + .307 * measure, 1.191 + .253 * lift + .061 * cos(1.43 * t), .389),
      { curl: .77, index: .497 })
    reel.position.copy(right)
    const from = right.clone().add(v(0, .096, .055))
    reel.rotation.y = -from.distanceTo(left) / .055
    red((u, at) => {
      at.lerpVectors(from, left, u)
      at.y -= sin(PI * u) * (.141 - .112 * measure)
      at.z += .017 * sin(PI * u) * sin(13 * u - t * 3.66)
    }, 2.64 - 2.38 * measure, .5 * PI)
    draper.look(left.clone().lerp(v(-.49, 1.591, 1.85), .32 + .41 * measure), t, .093 * lift)

    const offer = hold(p, 4.606, 4.751, 4.843, 5.058) + hold(p, 7.033, price, bargain, 8.931) +
      hold(p, 13.41, 14.242, 15.69, 17) + hold(p, 21.81, 22.235, 23.31, 23.815)
    const check = hold(p, 4, 4.119, 4.309, 4.624) + hold(p, 5.672, 6.267, 6.683, 7) +
      hold(p, 11.17, 12, rival, 13.501) + hold(p, 18.107, 19.915, 20.731, 21.81)
    lady.lean(.08 + .127 * check, -.15 * offer)
    const wrist = lady.grip(1, v(.176 - .109 * check, 1.113 + .091 * check, .317), { curl: .924 })
    purseHeld.position.copy(wrist)
    purseHeld.rotation.set(.116 * cos(t * 3.86), .419 * sin(1.025 * t), .15 * sin(3.31 * t))
    const paying = v(-.193, 1.267 + .062 * sin(1.72 * t), .296 + .246 * offer)
    paying.lerp(wrist.clone().add(v(-.057, -.061, .021)), check)
    payment.position.copy(lady.grip(-1, paying, { palm: v(.617, .86, .047), curl: .682, index: .452 }))
    payment.position.add(v(.026, .003, .028))
    payment.rotation.set(.84 * offer, sin(.731 * t), .127)
    lady.look(payment.position.clone().lerp(lady.pivot.worldToLocal(here(draper.socket(1))), 1 - check), t, -.091)

    const compareSilk = .093 + .766 * (.5 - .5 * cos(.871 * t)) + .13 * lift
    customer.lean(.052 + .092 * compareSilk, .117 * sin(.768 * t))
    const sample = customer.grip(1, v(.327 - .257 * compareSilk, 1.263 + .085 * compareSilk, .319),
      { palm: v(-.79, .458, .116), curl: .747 })
    const cuff = customer.grip(-1, v(-.317 + .181 * compareSilk, 1.081 + .214 * compareSilk, .381),
      { palm: v(.216, .904, -.145), curl: .613 })
    green((u, at) => {
      at.lerpVectors(sample, cuff, u)
      at.y -= (.076 + .136 * compareSilk) * sin(PI * u)
      at.z += .058 * sin(tau * u + t) * sin(PI * u)
    }, .883 + 1.8 * sin(.527 * t))
    customer.look(cuff.lerp(sample, .531).lerp(v(.467, 1.611, 1.672), .56 * showToMerchant(p)), t, .063 * sin(t))
  }
}

function showToMerchant(p: number) {
  return hold(p, 4.731, 5, 5.257, 5.431) + hold(p, 7, 7.265, bargain, 8) +
    hold(p, 16, 17, 18.191, 19) + hold(p, 21.781, 22.234, 22.536, 23)
}

/** One token goes from the patron to the usher and back before he opens
 * his arm toward the entrance. Neither hand retains a second ticket. */
function theatre(s: Stage) {
  const usher = new LocalPlayer(s, 'usher', -11.62, -3.95, [-11.48, -2.79], .956)
  const patron = new LocalPlayer(s, 'patron', -11.48, -2.79, [-11.62, -3.95])
  const pass = prop(s.live, 'Stamped theatre admission', admission)
  return (t: number, p: number) => {
    const tender = hold(p, 4.217, 4.331, 4.422, 4.597)
    const back = hold(p, rival, 13.772, 14.294, 14.811)
    const meeting = tender + back
    const his = p >= 4.37 && p < 14, inspect = hold(p, 4.612, 4.731, 5.31, 5.627) +
      hold(p, 6.601, 7.203, 7.616, 8) + hold(p, 9.617, 10.613, 11.561, rival)
    const admit = hold(p, 15, compare, 17.142, 19) + hold(p, 21.183, 21.473, 21.687, 22)
    const nod = peak(p, 4.351, 4.408, 4.487) + peak(p, 14.152, 14.437, 15) +
      peak(p, 19, 19.443, 20.983) + peak(p, 22, 22.216, 22.531)
    usher.lean(.069 + .18 * inspect + .083 * nod, -.31 * admit)
    patron.lean(.067 + .141 * nod, .107 * sin(t * .792))
    const exchange = v(-11.766, 1.293, -3.37)
    const lady = here(patron.pivot, .204, 1.09 + .067 * sin(.912 * t), .286)
    const door = here(usher.pivot, -.157, 1.213 + .206 * inspect, .347)
    pass.position.copy(his ? door : lady).lerp(exchange, meeting)
    pass.rotation.set(.564 * inspect + .116 * cos(t), .183 * sin(t), .212 * cos(.82 * t))
    const holdAt = (end: number) => here(pass, 0, 0, .06 * end)
    const view = max(meeting, inspect)
    usher.look(usher.pivot.worldToLocal(here(patron.bones.eyeL).lerp(pass.position, view)), t, -.144 * inspect)
    patron.look(patron.pivot.worldToLocal(here(usher.bones.eyeR).lerp(pass.position, .87 * view)), t, .091 * nod)
    const accept = usher.pivot.worldToLocal(holdAt(-1))
    const give = patron.pivot.worldToLocal(holdAt(1))
    usher.grip(-1, v(-.217 - .427 * admit, 1.208 + .241 * admit, .247 - .141 * admit).lerp(accept, his ? 1 : meeting),
      { curl: .653 - .45 * admit, index: .44 - .486 * admit, palm: v(.37, .831, .021) })
    patron.grip(1, v(.261, 1.131, .189).lerp(give, his ? meeting : 1),
      { curl: .617, index: .414, palm: v(-.358, -.923, .063) })
    usher.grip(1, v(.351 - .207 * admit, 1.115 + .161 * admit, .197 + .156 * inspect),
      { palm: v(-.43, .842, 0), curl: .18 + .178 * inspect })
    const ask = (.5 + .5 * sin(.77 * t)) * (1 - meeting)
    patron.grip(-1, v(-.227 + .081 * ask, 1.113 + .215 * ask, .213 + .172 * ask),
      { palm: v(.831, .571, -.333), curl: .541, index: mix(.413, -.013, ask) })
    patron.expression('speak', ask * (.214 + .19 * sin(19.37 * t)))
    usher.expression('speak', (1 - ask) * (.194 + .147 * sin(18.49 * t)))
    usher.expression('brow', .214 * admit - .272 * inspect)
  }
}

export function trading(s: Stage) {
  const calls = [mascareri(s), nastri(s), theatre(s)]
  s.script!.details.push((t, line) => {
    for (const call of calls) call(t, line - 10000)
  })
}
