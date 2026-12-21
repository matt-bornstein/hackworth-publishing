import { Ray, SRGBColorSpace, type Vector3 } from 'three'
import { plate, seed, Wash } from '../../amontillado/dermis/plate'
import { stitch } from '../../amontillado/loom'
import { bell, blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { Suit } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { bead, brass, braid, pewter, yarn } from './atelier'
import type { Fitting } from './studies'

const { cos, sin, PI, max, min } = Math

// Build a local nail chart along each distal phalanx. Find the outer
// surface of that fingertip, not the axis of the joint or its bounding
// box. Keep the soft rounded cuticle, lunula and the paler free edge.
function fingertips(f: PortraitFit, fitting: Fitting) {
  const { index, attributes: { position, skinIndex } } = f.face.geometry
  const { p, ids } = f, nails = new Piece(), { sitter } = fitting
  const keratin = blend(sitter.study.pigment[0], 0xe4afa1, .57)
  for (const side of sides) {
    const k = side === 1 ? 'L' : 'R'
    const along = p['f31' + k].clone().sub(p['hand' + k]).normalize()
    const across = p['f21' + k].clone().sub(p['f51' + k]).normalize()
    const back = along.clone().cross(across).multiplyScalar(-side).normalize()
    for (let finger = 1; finger <= 5; finger++) {
      const bind = `f${finger}3${k}`, tip = p[bind]
      const axis = tip.clone().sub(p[`f${finger}2${k}`]).normalize()
      const dorsal = finger === 1 ? across.clone().lerp(back, .21) : back.clone()
      dorsal.addScaledVector(axis, -axis.dot(dorsal)).normalize()
      const right = axis.clone().cross(dorsal)
      const triangles: Vector3[] = []
      let left = Infinity, end = -Infinity, length = 0
      const stream = index!.array
      for (let i = 0; i < stream.length; i += 3) {
        if (skinIndex.getX(stream[i]) !== ids[bind]) continue
        for (let j = 0; j < 3; j++) {
          const point = v().fromBufferAttribute(position, stream[i + j])
          triangles.push(point)
          const d = point.clone().sub(tip)
          left = min(left, d.dot(right))
          end = max(end, d.dot(right))
          length = max(length, d.dot(axis))
        }
      }
      const ray = new Ray(v(), dorsal.clone().negate()), hit = v()
      nails.patch(15, 17, (u, t) => {
        const { a, r } = disk(u, t)
        const x = .5 * (left + end) + (end - left) * (.23 + .04 * cos(a)) * r * sin(a)
        const y = .615 + .247 * r * cos(a)
        ray.origin.copy(tip).addScaledVector(right, x).addScaledVector(axis, y * length).addScaledVector(dorsal, .023)
        let depth = Infinity
        for (let i = 0; i < triangles.length; i += 3) {
          if (ray.intersectTriangle(triangles[i], triangles[i + 1], triangles[i + 2], false, hit)) {
            depth = min(depth, ray.origin.distanceTo(hit))
          }
        }
        if (!Number.isFinite(depth)) throw new Error(`${f.role}: missing nail bed ${bind}`)
        const rise = mm * (.43 - .52 * r ** 5 + .13 * y)
        const cuticle = .36 * bell(y, .422 + .05 * (1 - r), .029)
        const white = ease(.774, .823, y)
        const ink = blend(keratin, 0xf7e5d5, .46 * white + cuticle)
        return [{ p: ray.at(depth - rise, v()), bind }, fade(ink, .96 - .08 * r)]
      })
    }
  }
  stitch(f, 'Nail beds and crescents', nails, { roughness: .48, clearcoat: .26, clearcoatRoughness: .27,
    specularIntensity: .59, userData: { uptake: .16 } })
}

function ring(f: PortraitFit, fitting: Fitting) {
  const rich = fitting.who === 'slightly', index = fitting.who === 'mullins'
  const side = index ? 'R' : 'L', digit = index ? 2 : 4, { p } = f
  const bind = `f${digit}1${side}`, base = p[bind], mid = p[`f${digit}2${side}`]
  const axis = mid.clone().sub(base).normalize()
  const dorsal = p['f31' + side].clone().sub(p['hand' + side])
    .cross(p['f21' + side].clone().sub(p['f51' + side])).multiplyScalar(index ? 1 : -1)
  dorsal.addScaledVector(axis, -axis.dot(dorsal)).normalize()
  const across = dorsal.clone().cross(axis), centre = base.clone().lerp(mid, .42).addScaledVector(dorsal, -.0084)
  const band = new Piece(), dye = rich ? brass : pewter
  const at = (x: number, y: number, z: number): Pin => ({
    p: centre.clone().addScaledVector(axis, y * mm).addScaledVector(dorsal, z * mm).addScaledVector(across, x * mm), bind,
  })
  const inside = (index ? 11.6 : 10.23) * fitting.sitter.frame[7]
  const circle = (a: number, h: number) => {
    const r = inside + 1.91 + .41 * cos(h * 4)
    return at(sin(a) * r, h * 3, cos(a) * r)
  }
  band.patch(46, 8, (u, t) => [circle(tau * u, 2 * t - 1), fade(dye, .77 + .18 * sin(14 * t))])
  for (const k of sides) band.cord(dye, 1.14, t => circle(tau * t, .91 * k), 43, 6)
  band.stud(at(0, 0, inside + 3.5), dorsal, 7.31, dye, 3)
  for (let j = 0; j < 12; j++) {
    const a = tau * j / 12
    bead(band, at(5.43 * sin(a), 5.43 * cos(a), inside + 6.2), v(.73, .78, .9), brass, 4)
  }
  stitch(f, 'Worked signet shank', band, yarn(f, 'filigree'))
  const glass = new Piece()
  glass.patch(12, 12, (u, t) => {
    const { a, r } = disk(u, t)
    return [at(4.7 * r * sin(a), 5.1 * r * cos(a), inside + 5.28 + 3.4 * (1 - r * r)),
      fade(rich ? 0x4f3038 : 0x275057, .84 + .16 * cos(6 * a))]
  })
  stitch(f, 'Signet · polished stone', glass, { clearcoat: .89, roughness: .23, clearcoatRoughness: .14 })
}

export function hands(f: PortraitFit, fitting: Fitting) {
  fingertips(f, fitting)
  if ((fitting.who === 'slightly' && fitting.look === 'grown') ||
    fitting.who === 'mullins' || fitting.who === 'teynte') ring(f, fitting)
}

// Jukes's logbook in blue-black ink: one arm for steering, one for
// anchoring. Use a wash on the skin itself so it can stretch with his
// forearm, and the narrowest lines filter away with the texture mipmaps.
function tattoo() {
  const n = 768, pixels = new Uint8Array(8 * n * n), random = seed(36941)
  for (const side of sides) {
    const ink = new Wash(n, 2)
    const draw = (width: number, path: (t: number) => [number, number], strength = .86) => {
      for (let j = 0; j <= 514; j++) {
        const [x, y] = path(j / 514)
        ink.spot(x, y, width, strength * (.87 + .13 * sin(j * .093)))
      }
    }
    const centred = side * -.392
    for (let i = -1; i <= 1; i++) {
      const h = i === -1 ? -.823 : i ? .85 : -.06
      for (const k of sides) {
        draw(.013, t => [2 * t - 1, h + k * .07])
        draw(.009, t => [2 * t - 1, h + k * .054 * sin(14 * tau * t)])
      }
    }
    for (const r of [.248, .261, .121]) draw(.012, t =>
      [centred + 1.22 * r * sin(tau * t), .37 + r * cos(tau * t)])
    for (let i = 0; i < 16; i++) {
      const a = tau * i / 16
      for (const k of sides) draw(.011, t => {
        const radius = mix(.064, i % 2 ? .14 : .338, t)
        return [centred + 1.26 * sin(a + k * .24 * (1 - t)) * radius, .37 + cos(a + k * .24 * (1 - t)) * radius]
      })
    }
    if (side === 1) {
      draw(.034, t => [centred, -.324 - .34 * t])
      draw(.027, t => [centred + (t - .5) * .34, -.404])
      draw(.018, t => [centred + .084 * cos(tau * t), -.275 + .051 * sin(tau * t)])
      draw(.034, t => [centred + .28 * cos(PI * t), -.51 - .16 * sin(PI * t)])
      for (const k of sides) draw(.021, t => [centred + k * (.17 + .1 * t), -.567 + .061 * t])
    } else {
      for (const h of [-.274, -.45, -.63]) for (const k of sides) {
        draw(.034, t => [centred + k * .31 * t, h - .04 + .096 * t + .044 * sin(PI * t)])
      }
    }
    // Knotted rope and fish scales run around the underside of each arm.
    for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) {
      const x = -centred + (i - 1.5) * .148, y = (j - 3) * .173
      draw(.013, t => [x + .099 * sin(tau * t), y + .124 * cos(tau * t)])
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const offset = 4 * (2 * n * j + (side > 0 ? n : 0) + i)
      const alpha = ink.values[i + j * n] * (.87 + .13 * random())
      pixels[offset] = 254 - 213 * alpha
      pixels[offset + 1] = 249 - 167 * alpha
      pixels[offset + 2] = 245 - 84 * alpha
      pixels[offset + 3] = 255
    }
  }
  const map = plate('Bill Jukes · compass, anchor, swallows and scales', pixels, 2 * n, n)
  map.colorSpace = SRGBColorSpace
  return map
}

// Remove the sleeve below each roll. Do not paint over a sleeve: expose a
// separate sculpt with a deltoid, flexors, elbow notch and tendons, fitted
// to this arm's joint line. The twist bone shares pronation into the wrist.
export function rolled(s: Suit, fitting: Fitting) {
  const { f } = s, { sitter, who } = fitting, { p } = f
  const { skinIndex } = f.fabric.geometry.attributes, index = f.fabric.geometry.index!.array
  const keep: number[] = []
  const fore = f.face.skeleton.bones.map(b => /^(arm|elbow|twist|hand)[LR]$/.test(b.name))
  for (let i = 0; i < index.length; i += 3) {
    if (!fore[skinIndex.getX(index[i])]) keep.push(index[i], index[i + 1], index[i + 2])
  }
  f.fabric.geometry.setIndex(keep)
  const skin = new Piece(), linen = new Piece()
  const [, bicep, crook, forearm, wrist] = sitter.arm
  const colour = sitter.study.pigment[0]
  for (const { side, at } of s.arms) {
    const suffix = side > 0 ? 'L' : 'R'
    const arm = 'arm' + suffix, elbow = 'elbow' + suffix, hand = 'hand' + suffix, twist = 'twist' + suffix
    const up = p[elbow].clone().sub(p[arm]).normalize(), down = p[hand].clone().sub(p[elbow]).normalize()
    const last = p[hand].clone().lerp(p['f31' + suffix], .095)
    skin.patch(66, 72, (u, t) => {
      const a = (u - .5) * tau, h = .278 + t * .722
      const axis = up.clone().lerp(down, ease(.431, .714, h)).normalize()
      const lateral = v(-axis.y, axis.x).normalize(), front = axis.clone().cross(lateral)
      const point = h < .572 ? p[arm].clone().lerp(p[elbow], (h - .15) / .422) :
        p[elbow].clone().lerp(last, (h - .572) / .428)
      const diameter = h < .572 ? mix(bicep, crook, ease(.371, .572, h)) :
        h < .716 ? mix(crook, forearm, ease(.572, .716, h)) : mix(forearm, wrist, ease(.716, .98, h))
      const flexor = 4.3 * sin(a * 3 + h * side) * bell(h, .41, .11) + 6.8 * cos(a) * bell(h, .37, .083)
      const tendon = 3.4 * sin(2 * a + 1.34 * h) * bell(h, .749, .176) + 1.87 * cos(6 * a) * bell(h, .926, .06)
      const notch = (.7 - cos(a)) * 3.21 * bell(h, .572, .052)
      const r = mm * (diameter + flexor + tendon + notch) * (1 - .59 * ease(.974, 1, h))
      point.addScaledVector(lateral, -r * sin(a)).addScaledVector(front, r * cos(a))
      const bind: Pin['bind'] = h < .4 ? ['collar' + suffix, arm, ease(.1, .32, h)] :
        h < .696 ? [arm, elbow, ease(.448, .696, h)] : h < .87 ?
          [elbow, twist, ease(.701, .87, h)] : [twist, hand, ease(.888, .997, h)]
      const shade = .91 + .057 * cos(a + h) - .138 * bell(h, .57, .028)
      return [{ p: point, bind }, fade(colour, shade)]
    })
    braid(linen, at, .257, .102, 0xe7d4b4, 0xa88d6b, 58, 8)
    for (const h of [.292, .317, .344]) linen.cord(h === .317 ? 0xd1b98f : 0xecdabb, 4.47, t =>
      at(t * tau, h + .012 * sin(tau * t + side), 11 + 1.71 * sin(32 * t)), 49)
  }
  const arm = stitch(f, 'Exposed forearms', skin, {
    map: who === 'bill' ? tattoo() : null, normalMap: f.face.material.normalMap,
    roughnessMap: f.face.material.roughnessMap, roughness: .62, userData: { uptake: .24 },
  })
  arm.userData.refineAs = 'Trim'
  if (who === 'bill') {
    const uv = arm.geometry.attributes.uv
    for (let i = 0; i < uv.count; i++) {
      const side = i < 67 * 73 ? 0 : 1
      uv.setXY(i, .5 * (side + i % 67 / 66), Math.floor(i / 67) % 73 / 72)
    }
    // Blue-black bands carried onto the hands beyond the atlas boundary.
    const { color, skinIndex, position } = f.face.geometry.attributes
    for (let i = 0; i < color.count; i++) {
      const joint = f.face.skeleton.bones[skinIndex.getX(i)].name
      if (!/^(hand|f\d1)/.test(joint)) continue
      const q = v().fromBufferAttribute(position, i).sub(p[joint])
      const ring = bell(q.length(), .017, .006) + bell(q.length(), .065 + .005 * sin(q.z * 193), .005)
      color.setXYZ(i, color.getX(i) * (1 - .69 * ring), color.getY(i) * (1 - .37 * ring), color.getZ(i) * (1 - .14 * ring))
    }
  }
  stitch(f, 'Rolled linen at the biceps', linen, yarn(f, 'cloth', .7))
}
