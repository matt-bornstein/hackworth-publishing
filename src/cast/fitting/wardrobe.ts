import { Color, DoubleSide, MeshPhysicalMaterial, Vector2, type Vector3 } from 'three'
import type { Bind } from './cut'
import type { PortraitFit as Fit } from '../portrait'
import {
  bell, clamp, colour, ease, fade, folds, mix, mm, Piece, sides, tau, v,
  type Field, type Pin, type Print,
} from './pattern'
import { shoemaker, type Shoes } from './shoes'

const { sin, cos, abs, min, max, PI } = Math

// Measurements in mm, taken from the actor axis, not the donor clothes.
type Section = [halfWidth: number, front: number, back: number]
type Relief = (angle: number, height: number, side: number) => number
export type Top = {
  name: string
  dye: Print
  frame: [hip: Section, waist: Section, chest: Section, shoulder: Section]
  arm: [cap: number, biceps: number, elbow: number, forearm: number, opening: number]
  sleeve?: Print
  neck?: [width: number, depth: number, stand: number]
  length?: number // below hip; negative for a cropped garment
  fall?: [floorClearance: number, spread: number, depth: number, pleats: number, flute: number]
  hemline?: (angle: number) => number
  relief?: Relief
  armRelief?: Relief
  crumple?: number
  finish?: [roughness: number, sheen: number, weave: number]
}
export type Legs = {
  dye: Print
  width: [ankle: number, calf: number, knee: number, thigh: number]
  boot?: [height: number, leather: number, binding: number]
  relief?: Relief
  crease?: number
  ripple?: number
}
type Limb = { side: number; at: Field }
export type Suit = {
  f: Fit
  top: Top
  last: Shoes
  body: Field
  hem: number
  arms: Limb[]
  legs: Limb[]
  coat: Piece
  trousers: Piece
  shoes: Piece
  metal: Piece
  hide: Piece
}

// Coordinates on the jacket: angle zero faces forward, height zero at
// the hips, one at the throat. The grain line continues below the hips.
function torso(f: Fit, cut: Top, cloth: Piece) {
  const { hips, waist, chest, neck, calfL, footL } = f.p
  const [hip, middle, breast, crest] = cut.frame
  const [collar, depth, stand] = cut.neck ?? [83, 76, 15]
  const rise = neck.y + stand * mm - hips.y
  const hem = cut.fall ? (cut.fall[0] * mm - hips.y) / rise : -mm * (cut.length ?? 56) / rise
  const center = neck.z * 1000 + 22
  const throat: Section = [collar, depth + center, depth - center]
  const { crumple = 1 } = cut
  const section = (a: number, h: number) => {
    const low = h < .29 ? hip : h < .66 ? middle : h < .833 ? breast : crest
    const high = h < .29 ? middle : h < .66 ? breast : h < .833 ? crest : throat
    const t = h < .29 ? ease(0, .29, h) : h < .66 ? ease(.29, .66, h) :
      h < .833 ? ease(.66, .833, h) : ease(.833, 1, h) ** 1.34
    let w = mix(low[0], high[0], t), front = mix(low[1], high[1], t), back = mix(low[2], high[2], t)
    // Vertical flutes start as tucks at the waist. The bias changes as
    // they descend, so the crests don't radiate like a rigid lampshade.
    const drop = hem < 0 ? clamp(h / hem) : 0
    let fold = 0
    if (cut.fall) {
      const [, spread, reach, n, flute] = cut.fall
      const flare = drop ** 1.29
      w = mix(w, spread, flare)
      front = mix(front, reach + 18, flare)
      back = mix(back, reach - 12, flare)
      const bias = a * n + 1.24 * h + .68 * sin(3 * a - 2 * drop)
      fold += flute * ease(.39, -.76, h) * (sin(bias) + .31 * cos(bias * 2) + .23 * sin(a * 7 + 3 * drop))
    } else {
      w += 7 * drop
      front += 5 * drop
      back += 3 * drop
    }
    const dart = sin(13 * a + 3 * h + .47 * cos(a * 2)) * bell(h, .59, .27)
    const pinch = sin(h * 49 + 4 * sin(a * 3) - cos(7 * a)) * bell(h, .19, .21)
    fold += crumple * (1.82 * dart + 2.96 * pinch + .86 * sin(9 * a - h * 22))
    fold += cut.relief?.(a, h, 0) ?? 0
    return { w, front, back, fold }
  }
  const weight = (p: Vector3): Pin['bind'] => {
    const y = p.y
    if (y < hips.y + .062) {
      const hip = ease(hips.y - .125, hips.y + .062, y)
      const knee = ease(calfL.y - .078, calfL.y + .114, y)
      // The forward flutes must clear the toes even in a deep crouch,
      // when the back shin points almost horizontally at the floor.
      const tip = .78 * ease(.012, .168, p.z) * ease(calfL.y - .078, footL.y + .054, y)
      const leg = (s: string): Bind => hip > 0 ? ['thigh' + s, 'hips', hip] :
        tip > 0 ? ['calf' + s, 'foot' + s, tip] : ['calf' + s, 'thigh' + s, knee]
      const fraction = ease(-.153, .153, p.x)
      if (fraction === 1 || !fraction) return leg(fraction ? 'L' : 'R')
      return { left: leg('L'), right: leg('R'), fraction }
    }
    if (y < waist.y) return ['hips', 'waist', ease(hips.y + .062, waist.y, y)]
    if (y < chest.y) return ['waist', 'chest', ease(waist.y, chest.y, y)]
    if (abs(p.x) > .112) return ['chest', p.x > 0 ? 'collarL' : 'collarR',
      .77 * ease(.112, .215, abs(p.x)) * ease(neck.y - .23, neck.y - .065, y)]
    return ['chest', 'neck', .57 * ease(neck.y - .061, neck.y + .044, y)]
  }
  const body: Field = (a, h, lift = 0) => {
    const { w, front, back, fold } = section(a, h)
    const bias = (cut.hemline?.(a) ?? 0) + (cut.fall ? 5.8 * sin(7 * a) + 2 * cos(15 * a) : 0)
    const y = hips.y + h * rise + mm * bias * ease(hem + .415, hem, h)
    const p = v(mm * (w + fold + lift) * sin(a), y,
      mm * ((front - back) * .5 + cos(a) * ((front + back) * .5 + fold + lift)))
    return { p, bind: weight(p) }
  }
  const columns = cut.fall ? 96 : 72
  const shade = new Color()
  const paint = (a: number, h: number, dark = 1) => {
    const seam = abs(sin(a + PI / 2)) < .014 && h < .824
    const nap = .912 + .056 * sin(a * 9 - h * 9) + crumple * .044 * sin(a * 14 + h * 27)
    const light = cut.fall ? .094 * sin(cut.fall[3] * a + 1.24 * h) * ease(.11, -.9, h) : 0
    return shade.set(colour(cut.dye, a, h)).multiplyScalar((seam ? .74 : 1) * (nap + light) * dark)
  }
  // Put the UV join down the centre back, away from the front opening.
  cloth.patch(columns, Math.ceil(37 * (1 - hem)), (u, t) => {
    const a = (u - .5) * tau, h = mix(hem, 1, t)
    return [body(a, h), paint(a, h)]
  })
  cloth.patch(columns, 4, (u, t) => {
    const a = (u - .5) * tau, pin = body(a, 1, 2.3 * sin(PI * t))
    pin.p.lerp(v(.021 * sin(a), neck.y + .033, neck.z + .021 + .02 * cos(a)), t ** 1.86)
    return [pin, paint(a, 1, 1 - .46 * t)]
  })
  // Double-returned hem. The bottom edge turns in, then up the lining.
  cloth.patch(columns, 4, (u, t) => {
    const a = (u - .5) * tau, pin = body(a, hem, -12 * (1 - t))
    pin.p.y += .016 * (1 - t) ** 3 - .003 * sin(PI * t)
    return [pin, paint(a, hem, .57 + .5 * t)]
  })
  return { body, hem }
}

function sleeves(f: Fit, cut: Top, cloth: Piece): Limb[] {
  return sides.map(side => {
    const s = side > 0 ? 'L' : 'R'
    const shoulder = f.p['arm' + s], elbow = f.p['elbow' + s], hand = f.p['hand' + s]
    const wrist = hand.clone().lerp(f.p['f31' + s], .106)
    const root = shoulder.clone().lerp(f.p['collar' + s], .48)
    const upper = elbow.clone().sub(shoulder).normalize(), lower = hand.clone().sub(elbow).normalize()
    const [cap, bicep, crook, forearm, end] = cut.arm
    const bind = (t: number): Bind => t < .1 ? ['chest', 'collar' + s, t * 10] :
      t < .35 ? ['collar' + s, 'arm' + s, ease(.1, .32, t)] :
        t < .703 ? ['arm' + s, 'elbow' + s, ease(.453, .7, t)] :
          t < .87 ? ['elbow' + s, 'twist' + s, ease(.705, .87, t)] :
            ['twist' + s, 'hand' + s, ease(.89, .997, t)]
    const shade = new Color()
    const crease = (a: number, t: number) => (cut.crumple ?? 1) * (
      2.96 * sin(79 * t + 2.61 * sin(3 * a)) * (bell(t, .583, .114) + .76 * bell(t, .883, .064)) +
      1.38 * sin(7 * a + 4 * t) + 1.76 * cos(47 * t - 2 * sin(2 * a)) * bell(t, .313, .167))
    const at: Field = (a, t, lift = 0) => {
      // Round an inserted cap into the armhole, flatten the crook and
      // flare (or gather) at the wrist. The radial frame follows pronation.
      const axis = upper.clone().lerp(lower, ease(.405, .73, t)).normalize()
      const across = v(-axis.y, axis.x, 0).normalize()
      const front = axis.clone().cross(across)
      const p = t < .15 ? root.clone().lerp(shoulder, t / .15) :
        t < .572 ? shoulder.clone().lerp(elbow, (t - .15) / .422) : elbow.clone().lerp(wrist, (t - .572) / .428)
      const radius = t < .169 ? mix(36, cap, sin(t * PI / .338)) :
        t < .34 ? mix(cap, bicep, ease(.169, .34, t)) :
          t < .572 ? mix(bicep, crook, ease(.34, .572, t)) :
            t < .72 ? mix(crook, forearm, ease(.572, .72, t)) : mix(forearm, end, ease(.72, .967, t))
      const roll = crease(a, t) + lift + (cut.armRelief?.(a, t, side) ?? 0)
      p.addScaledVector(across, -mm * (radius + roll) * sin(a))
      p.addScaledVector(front, mm * (radius * (1.034 - .093 * bell(t, .57, .09)) + roll) * cos(a))
      return { p, bind: bind(t) }
    }
    const pigment = (a: number, t: number) => colour(cut.sleeve ?? cut.dye, a, t, side)
    cloth.patch(32, 40, (u, t) => {
      const a = (u - .5) * tau
      const light = .918 + .034 * crease(a, t) + .06 * sin(4 * a + t)
      return [at(a, t), shade.set(pigment(a, t)).multiplyScalar(light)]
    })
    cloth.patch(32, 5, (u, t) => {
      const a = (u - .5) * tau
      const pin = at(a, 1, 2.6 * sin(PI * t))
      pin.p.lerp(wrist, .902 * t ** 1.67).addScaledVector(lower, -.005 * t)
      return [pin, fade(pigment(a, 1), 1 - .63 * t)]
    })
    return { side, at }
  })
}

function breeches(f: Fit, cut: Top, legs: Legs, cloth: Piece): Limb[] {
  const [ankle, calf, knee, thigh] = legs.width
  const [hip, waist] = cut.frame
  const topWidth = min(hip[0], waist[0]) - 12, topFront = min(hip[1], waist[1]) - 9
  const topBack = min(hip[2], waist[2]) - 10
  const shade = new Color()
  return sides.map(side => {
    const s = side > 0 ? 'L' : 'R'
    const foot = f.p['foot' + s], joint = f.p['calf' + s], seat = f.p['thigh' + s]
    const base = foot.y - .007, rise = seat.y + .139 - base
    // End stockings inside the skirt, never build a second concealed suit.
    const limit = cut.fall ? min(1, (cut.fall[0] * mm + .19 - base) / rise) : 1
    const bind = (p: Vector3, fork: number): Bind => {
      if (p.y < joint.y - .126) return ['foot' + s, 'calf' + s, ease(foot.y - .021, foot.y + .111, p.y)]
      if (p.y < joint.y + .126) return ['calf' + s, 'thigh' + s, ease(joint.y - .126, joint.y + .126, p.y)]
      return ['thigh' + s, 'hips', max(ease(seat.y - .086, seat.y + .077, p.y), fork * ease(.071, 0, abs(p.x)))]
    }
    const wrinkle = (a: number, t: number) => (legs.ripple ?? 1) * (
      sin(t * 131 + 1.44 * sin(3 * a)) * (3.27 * bell(t, .055, .057) + 2.7 * bell(t, .413, .076)) +
      1.41 * cos(5 * a + 2 * t) + 1.52 * sin(t * 85 - 3 * cos(2 * a)) * bell(t, .657, .168))
    // -π/2 inside, zero at the shin, +π/2 outside. The closed loops
    // become two half-ellipses at the fork. Both edges of the fly share
    // one position and one weight even with a very wide seated stance.
    const at: Field = (a, t, lift = 0) => {
      const y = base + t * rise, low = clamp((y - foot.y) / (joint.y - foot.y))
      const high = clamp((y - joint.y) / (seat.y - joint.y))
      const axis = foot.clone().lerp(joint, low).lerp(seat, high)
      const fork = ease(seat.y - .128, seat.y + .015, y)
      const merge = ease(seat.y - .241, seat.y - .128, y)
      const fly = (a + PI / 2) * .5
      const center = abs(axis.x) * (1 - .152 * high)
      const across = low < .63 ? mix(ankle, calf, ease(0, .63, low)) : low < 1 ?
        mix(calf, knee, ease(.63, 1, low)) : mix(knee, thigh, ease(0, .689, high))
      const press = (legs.crease ?? 2.42) * cos(a) ** 28
      const boot = legs.boot ? ease(legs.boot[0] + .026, legs.boot[0] - .009, t) : 0
      const relief = lift + (legs.relief?.(a, t, side) ?? 0) + wrinkle(a, t) * (1 - .78 * boot)
      const r = mm * (across + relief + (1 - boot) * press + 3.6 * boot)
      // The inner seam must meet the fork; the outer welt stays clear.
      const rx = sin(a) < 0 ? mix(min(r, center), center, merge) : r
      const x = center + rx * sin(a)
      // A thick trouser leg is broadest across the knee, not directly
      // over the shin. Hollow out the slope below the kneecap.
      const shin = mm * max(knee - 69, 0) * .74 * bell(t, .391, .056) * max(0, cos(a))
      const z = axis.z + (r * (1.09 + .104 * high) + .004 * cos(a) - shin) * cos(a)
      const full = ease(seat.y, seat.y + .139, y)
      const width = mix(hip[0] - 8, topWidth, full)
      const front = mix(hip[1] - 9, topFront, full), back = mix(hip[2] - 9, topBack, full)
      const p = v(side * mix(x, mm * (width + lift) * sin(fly), fork), y,
        mix(z, mm * ((front - back) * .5 + ((front + back) * .5 + lift) * cos(fly)), fork))
      return { p, bind: bind(p, merge) }
    }
    const angle = (u: number) => (side > 0 ? u : 1 - u) * tau - PI / 2
    const pigment = (a: number, t: number) => legs.boot && t < legs.boot[0]
      ? legs.boot[1] : colour(legs.dye, a, t, side)
    cloth.patch(36, Math.ceil(limit * 56), (u, v) => {
      const a = angle(u), t = v * limit
      const seam = abs(a - PI / 2) < .008
      const light = .897 + .029 * wrinkle(a, t) + .071 * sin(5 * a + 6 * t) - (seam ? .23 : 0)
      return [at(a, t), shade.set(pigment(a, t)).multiplyScalar(light)]
    })
    cloth.patch(36, 3, (u, t) => {
      const a = angle(u), pin = at(a, 0, -23 * (1 - t))
      pin.p.y += (1 - t) ** 2 * .013
      return [pin, fade(pigment(a, 0), .48 + .5 * t)]
    })
    cloth.cord(fade(pigment(PI / 2, limit * .53), .81), 1.32,
      t => at(PI / 2, t * limit, 1), Math.ceil(47 * limit), 5)
    if (legs.boot) {
      const [top, , trim] = legs.boot
      cloth.patch(36, 6, (u, t) =>
        [at(angle(u), top - .047 + t * .06, 2 + 4 * sin(PI * t)), fade(trim, .89 + .29 * cos(3 * tau * t))])
    }
    return { side, at }
  })
}

export function tailor(f: Fit, top: Top, leg: Legs, last: Shoes): Suit {
  const coat = new Piece(), trousers = new Piece(), shoes = new Piece(), metal = new Piece(), hide = new Piece()
  const { body, hem } = torso(f, top, coat)
  const arms = sleeves(f, top, coat), legs = breeches(f, top, leg, trousers)
  shoemaker(f, shoes, metal, last)
  return { f, top, last, body, hem, arms, legs, coat, trousers, shoes, metal, hide }
}

function uncovered(f: Fit) {
  // Preserve every facial target and vertex ID. Only remove triangles:
  // some donors have an entire décolletage, forearms and visible legs.
  const { p, face } = f, { position, skinIndex } = face.geometry.attributes
  const head = f.ids.head, lips = f.ids.lips
  const wristAxis = p.handL.clone().sub(p.elbowL).normalize()
  const q = v()
  const keep = new Uint8Array(position.count)
  for (let i = 0; i < position.count; i++) {
    q.fromBufferAttribute(position, i)
    q.x = abs(q.x)
    const id = skinIndex.getX(i)
    if (id === head || id === lips || q.y > p.neck.y - .016 && q.x < .091 ||
      q.x > p.handL.x - .095 && q.sub(p.handL).dot(wristAxis) > -.027) keep[i] = 1
  }
  const index = face.geometry.index!.array, visible: number[] = []
  for (let i = 0; i < index.length; i += 3) {
    const a = index[i], b = index[i + 1], c = index[i + 2]
    if (keep[a] || keep[b] || keep[c]) visible.push(a, b, c)
  }
  face.geometry.setIndex(visible)
}

export function finish(suit: Suit) {
  const { f, coat, trousers, shoes, top, last, metal, hide } = suit
  uncovered(f)
  // Re-use all three worker slots, not their former cuts or atlases.
  // Keep long tails, cuffs and applied cloth on the animated Fabric mesh.
  const { fabric, trim, jewels, ids } = f
  const [roughness, sheen, grain] = top.finish ?? [.79, .185, .53]
  const { normalMap, roughnessMap } = fabric.material
  const cloth = { vertexColors: true, side: DoubleSide, normalMap, roughnessMap, sheenColor: 0xffead6 }
  fabric.geometry = coat.geometry(ids)
  folds(fabric.geometry, f.p.hips.y, f.p.calfL.y)
  fabric.updateMorphTargets()
  fabric.material = new MeshPhysicalMaterial({
    ...cloth, name: top.name, roughness, sheen, normalScale: new Vector2(grain, grain),
    sheenRoughness: roughness * .89, sheenColor: 0xffecd3,
  })
  trim.geometry = trousers.geometry(ids)
  trim.material = new MeshPhysicalMaterial({
    ...cloth, name: top.name + ' · leg cut', roughness: .78, sheen: .132, normalScale: new Vector2(.45, .45),
  })
  jewels.geometry = shoes.geometry(ids)
  const pile = last.last === 'carpet'
  jewels.material = new MeshPhysicalMaterial({
    ...cloth, name: top.name + ' · ' + last.last, roughness: pile ? .9 : last.mud ? .72 : .522,
    sheen: pile ? .39 : .06, normalScale: pile ? new Vector2(.64, .64) : new Vector2(.21, .21),
    clearcoat: pile || last.mud ? 0 : .12, clearcoatRoughness: .47,
  })
  if (metal.count) f.stitch(top.name + ' · hardware', metal, { metalness: .72, roughness: .34 })
  if (hide.count) f.stitch(top.name + ' · leatherwork', hide, {
    normalMap, roughnessMap, normalScale: new Vector2(.23, .23), roughness: .56, clearcoat: .141,
  })
}
