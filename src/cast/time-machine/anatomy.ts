import { Color, DataTexture, type Vector3 } from 'three'
import { bell, blend, ease, mm, v } from '../fitting/pattern'
import type { PortraitFit } from '../portrait'
import { isEloi, isMorlock, studies, type Morlock, type Sitter } from './studies'

const { abs, atan2, cos, hypot, sin } = Math

// Percent extensions of upper arm, forearm, fingers. Longest reach on
// the shaft climber, long tactile fingers in the match-box party (9:11).
const limbs: Record<Morlock, [number, number, number]> = {
  fugitive: [16, 32, 27], scout: [13, 18, 23], runner: [21, 30, 24], carrier: [12, 27, 18],
  fingers: [14, 32, 39], climber: [24, 38, 26], sentinel: [13, 21, 22], groper: [20, 26, 32],
}

/** Move the entire distal chain before cutting a sleeve. Inverse binds,
 * the hand skin and each finger joint must travel with it. Leave the palm
 * frame alone: the grip is computed from it, not from a finger tip. */
function proportions(f: PortraitFit, id: Sitter) {
  const { face, p } = f, child = id === 'small', below = isMorlock(id)
  if (!child && !below && id !== 'traveller') return
  const [arm, fore, finger] = below ? limbs[id] : child ? [-12, -12, -12] : [0, 0, 0]
  const { bones, boneInverses } = face.skeleton
  const shift = child ? -.134 : 0
  const changes: Record<string, Vector3> = {}
  const { position, normal } = face.geometry.attributes
  const point = v(), n = v()
  for (const side of ['L', 'R']) {
    const hand = p['hand' + side], elbow = p['elbow' + side]
    const axis = p['f31' + side].clone().sub(hand).normalize()
    const up = elbow.clone().sub(p['arm' + side]).multiplyScalar(arm * .01)
    const offset = hand.clone().sub(elbow).multiplyScalar(fore * .01).add(up)
    const sign = side === 'L' ? 1 : -1
    const displace = (at: Vector3) => {
      const reach = axis.dot(at) - axis.dot(hand)
      return at.addScaledVector(axis, .01 * finger * Math.max(0, reach - .112)).add(offset)
    }
    if (below || child) {
      changes['elbow' + side] = up
      changes['twist' + side] = p['twist' + side].clone().sub(elbow).multiplyScalar(fore * .01).add(up)
      changes['hand' + side] = offset
      for (let digit = 1; digit <= 5; digit++) for (let j = 1; j <= 3; j++) {
        const name = `f${digit}${j}${side}`
        changes[name] = displace(p[name].clone()).sub(p[name])
      }
    }
    for (let i = 0; i < position.count; i++) {
      if (sign * position.getX(i) < abs(hand.x) - .075) continue
      point.fromBufferAttribute(position, i)
      const reach = axis.dot(point) - axis.dot(hand)
      if (reach < -.056) continue
      n.fromBufferAttribute(normal, i)
      const joint = bones[face.geometry.attributes.skinIndex.getX(i)].name
      const lean = below ? .91 : child ? 1.04 : joint.startsWith('f2') ? .83 : 0
      displace(point).addScaledVector(n, -mm * lean * ease(.063, .123, reach))
      position.setXYZ(i, point.x, point.y, point.z)
      if (reach > .112 && finger) {
        n.addScaledVector(axis, n.dot(axis) * (-finger / (100 + finger))).normalize()
        normal.setXYZ(i, n.x, n.y, n.z)
      }
    }
  }
  // 6:6. A miniature of the same race, not a parent made smaller at
  // the pivot. Shorten both legs and the trunk but keep the cranial vault.
  if (child) {
    for (const mesh of [face, f.eyes, f.hair]) mesh.geometry.translate(0, shift, 0)
    for (const name of Object.keys(p)) {
      const y = name.startsWith('foot') ? 0 : name.startsWith('calf') ? -.045 :
        name.startsWith('thigh') || name === 'hips' ? -.089 :
        name === 'waist' ? -.099 : name === 'chest' ? -.106 : shift
      const change = changes[name] ??= v()
      change.y += y
    }
  }
  for (const [name, delta] of Object.entries(changes)) p[name].add(delta)
  for (const [i, b] of bones.entries()) {
    const parent = b.parent && p[b.parent.name]
    const at = p[b.name]
    b.position.copy(at)
    if (parent) b.position.sub(parent)
    boneInverses[i].makeTranslation(-at.x, -at.y, -at.z)
  }
  face.geometry.computeBoundingBox()
  face.geometry.computeBoundingSphere()
}

// A reflective fundus, broad pupil and thin net of radial capillaries;
// paint the existing corneas rather than attaching a second pair of eyes
// outside the lids. The same blink clears the centre of the optical axis.
function nightSight(f: PortraitFit, id: Morlock) {
  const { material } = f.eyes, map = material.map
  if (!(map instanceof DataTexture) || !map.image.data) throw new Error(`No iris for ${f.role}`)
  const { width, height, data } = map.image
  const pigment = new Color(studies[id].study.pigment[1])
  const ink = new Color(), white = new Color(0xfff5e0), veinLight = new Color(0xe4c9c8)
  for (let i = 0; i < width * height; i++) {
    const x = (i % width + .5) / width - .5, y = (Math.floor(i / width) + .5) / height - .5
    const r = hypot(x, y), a = atan2(y, x)
    const vein = cos(a * 29 + 1.7 * sin(a * 9) + r * 13) ** 12
    const rim = bell(r, .215, .012)
    const flash = bell(x, -.048, .027) * bell(y, -.049, .018)
    const tapetum = .46 * bell(r, .104, .021) + .12 * cos(a * 7) * bell(r, .089, .043)
    if (r < .118) ink.copy(blend(0x170f20, 0x99c8bc, tapetum))
    else ink.copy(pigment).lerp(veinLight, ease(.19, .325, r))
      .multiplyScalar(1 - .48 * rim - .19 * vein + .1 * sin(85 * a + r * 7))
    const rgb = ink.lerp(white, flash).getHex()
    data[4 * i] = rgb >> 16
    data[4 * i + 1] = rgb >> 8 & 255
    data[4 * i + 2] = rgb & 255
  }
  map.needsUpdate = true
  material.clearcoat = .91
  material.clearcoatRoughness = .054
  material.roughness = .18
  material.specularIntensity = 1
  material.name = 'Reflected eyes'
}

export function anatomy(f: PortraitFit, id: Sitter) {
  proportions(f, id)
  const { p, face } = f
  const above = isEloi(id), below = isMorlock(id)
  if (below) nightSight(f, id)
  if (!above && !below && id !== 'filby' && id !== 'traveller') return
  const { color, position } = face.geometry.attributes
  const dye = new Color()
  for (let i = 0; i < color.count; i++) {
    const chart = color.getW(i)
    if (chart > .95 || chart < .55) continue
    const x = position.getX(i), y = position.getY(i) - p.eyeL.y, z = position.getZ(i) - p.eyeL.z
    const cheek = bell(abs(x), .046, .023) * bell(y, -.027, .017) * ease(-.02, .007, z)
    const blush = id === 'purple' ? .37 : id === 'filby' ? .25 : .115
    dye.fromBufferAttribute(color, i)
    if (below) {
      const bone = .057 * sin(x * 174 + 7 * sin(z * 75)) * cos(y * 217 + z * 92)
      dye.multiplyScalar(.945 + bone)
      dye.r *= .91
      dye.g *= .96
    } else {
      dye.g *= 1 - blush * cheek
      dye.b *= 1 - (blush + .09) * cheek
      if (above) {
        const red = .86 * ease(.024, .01, abs(x)) * ease(.007, .002, abs(position.getY(i) - p.lips.y))
          * ease(.007, .021, z)
        const hands = ease(.26, .37, abs(x))
        dye.g *= 1 - red - .16 * hands
        dye.b *= 1 - .82 * red - .097 * hands
      }
    }
    color.setXYZ(i, dye.r, dye.g, dye.b)
  }
}
