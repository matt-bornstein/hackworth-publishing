import { Group, Object3D } from 'three'
import { finish, rigid } from '../../amontillado/loom'
import { bell, blend, disk, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import type { Look } from './studies'

const { cos, sin, PI } = Math
const pin = (x: number, y: number, z: number): Pin => ({ p: v(x * mm, y * mm, z * mm), bind: 'head' })
function fitting(f: PortraitFit, parent: string, name: string, at: string) {
  const g = new Group()
  g.name = name
  g.position.subVectors(f.p[at], f.p[parent])
  f.face.skeleton.bones[f.ids[parent]].add(g)
  return g
}

// Smee's lenses are low and a touch crooked. Everything that comes off
// the head to be polished moves as one object, even the tiny temple keys.
function spectacles(f: PortraitFit) {
  const g = fitting(f, 'head', 'Smee spectacles', 'eyeL')
  g.position.x = 0
  g.position.y -= .002
  g.position.z += .031
  g.rotation.z = -.019
  const brass = new Piece(), glass = new Piece()
  const wire = 0xb38a57, oxide = 0x564738
  const c = f.p.eyeL.x * 1000
  for (const side of sides) {
    const lens = (a: number, r: number, h: number) => pin(
      side * (c + 25.66 * r * cos(a)), 20.2 * r * sin(a), h - 3.11 * r * cos(a))
    for (const d of [1, -1]) {
      glass.patch(32, 32, (u, t) => {
        const { a, r } = disk(u, t)
        return [lens(a, r, d * (.61 + 1.62 * (1 - r * r))), blend(0xdde4da, 0x748475, r ** 16)]
      })
      brass.cord(d > 0 ? wire : oxide, .82, u => lens(u * tau, 1, d * .64), 84, 8)
    }
    const hinge = c + 30
    brass.cord(wire, 1.31, t => pin(side * (hinge + 1.95 * sin(tau * t)), 6, -3.7 + 1.83 * cos(tau * t)), 23, 7)
    for (const y of [4, 7.8]) {
      brass.cord(wire, 1.21, t => pin(side * mix(c + 24, hinge, t), y, -3), 6)
      brass.stud(pin(side * hinge, y, -3.3), v(0, 1), 2.39, wire, 2)
    }
    brass.cord(oxide, 1.42, t => {
      const turn = sin(PI * t)
      return pin(side * (hinge + 24 * turn ** .69 + 12 * t), 6 + 8.1 * turn - 18 * t ** 6, -4 - 136 * t)
    }, 51, 9)
    brass.cord(wire, 1.23, t => pin(side * (c - 24.2 + 7 * t), 5.81 + 1.38 * t, 3 - 11.1 * t), 12)
    brass.stud(pin(side * (c - 17), 6, -8), v(-side, 0, 0), 3.67, wire, 1.91)
  }
  brass.cord(wire, 1.32, t => pin((c - 23.1) * (2 * t - 1),
    7.37 + 5.7 * sin(PI * t), 2.81 + 5.74 * sin(PI * t)), 42, 9)
  rigid(g, 'Oval rims, keys and bridge', brass, finish(f, 'filigree'))
  const lens = rigid(g, 'Ground reading lenses', glass, {
    transparent: true, opacity: .16, depthWrite: false, roughness: .14, clearcoat: .91, clearcoatRoughness: .082,
  })
  lens.castShadow = false
}

function bow(f: PortraitFit, key: Look) {
  const g = fitting(f, 'chest', 'George tie', 'neck')
  g.position.y -= .037
  g.position.z += .126
  const silk = new Piece(), cord = new Piece()
  const dye = key === 'georgeEvening' ? 0xe4dcc9 : key === 'georgeWaiting' ? 0x38313c : 0x6e3930
  // Crumpled, asymmetric wings turn back on themselves with air
  // between the leaves. The knot pinches across the central pleats.
  for (const side of sides) {
    const wing = (t: number, u: number, h = 0) => {
      const k = 2 * u - 1, span = sin(PI * t)
      const x = side * (8 + (side < 0 ? 47 : 51) * span)
      const y = k * (7 + 19 * span) + 2.7 * sin(tau * t) + side * span * 4.2
      const z = 8.3 * sin(tau * t) + 3.1 * cos(3 * PI * u + t) * (.54 + .46 * span) - 7 * span + h
      return pin(x, y, z)
    }
    silk.patch(44, 18, (t, u) => [wing(t, u), fade(dye, .86 + .107 * sin(9 * u + 6 * t) - .12 * cos(tau * t))])
    for (const u of [0, 1]) cord.cord(fade(dye, .77), .72, t => wing(t, u), 44)
    for (let j = 0; j < 27; j++) cord.cord(fade(dye, 1.4), .29, t =>
      wing((j + .73 * t) / 27, .953, .37), 3, 4)
  }
  silk.patch(36, 12, (u, t) => {
    const a = tau * u, r = 12.8 + .76 * cos(24 * t + 3 * a) + 1.67 * sin(PI * t)
    return [pin((t - .5) * 24, sin(a) * r, 3 + cos(a) * r), fade(dye, .78 + .12 * cos(17 * t))]
  })
  rigid(g, 'Hand-tied silk', silk, finish(f, 'satin'))
  rigid(g, 'Turned edges and silk stitches', cord, finish(f, 'satin'))
}

function holder(f: PortraitFit) {
  const g = fitting(f, 'lips', 'Hook holder', 'lips')
  g.rotation.set(.13, -.18, -.07)
  g.visible = false
  const stem = new Piece(), bands = new Piece(), wrappers = new Piece(), ash = new Piece()
  stem.patch(28, 26, (u, t) => {
    const a = tau * u, r = 5.2 - 2.1 * sin(PI * t) + 1.21 * sin(5.2 * PI * t)
    return [pin(r * sin(a), r * cos(a) * (.49 + .41 * t), -7 + t * 49), 0x3e2920]
  })
  for (const k of sides) {
    const branch = (a: number, t: number, lift = 0) => {
      const r = 4.1 + 6.32 * t * t + lift
      return pin(25 * k * sin(PI * .5 * t) + r * sin(a), r * cos(a), 35 + 46 * t)
    }
    bands.patch(28, 18, (u, t) => [branch(tau * u, t), fade(0xaa8350, .9 + .16 * cos(16 * t))])
    for (const h of [.55, .84, .97]) bands.cord(0xd8b66e, 1.13, t => branch(tau * t, h, .43), 32, 8)
    const end = 220 // both smoke volumes start on the glowing ends
    const roll = (a: number, t: number, layer = 0) => {
      const r = 8.71 + .29 * sin(a * 5 + 12 * t) + .52 * cos(a * 3 - t * 7) + layer
      return pin(k * 25 + r * sin(a), r * cos(a), mix(78, end, t))
    }
    wrappers.patch(32, 31, (u, t) => [roll(tau * u, t),
      fade(t < .91 ? 0x63361e : 0x5e534a, .93 + .11 * sin(t * 32 + u * tau))])
    for (let j = 0; j < 4; j++) wrappers.cord(0x7d482b, .38, t =>
      roll(t * tau, .033 + .212 * (j + t), .25), 30, 5)
    bands.patch(32, 4, (u, t) => [roll(tau * u, .19 + t * .11, .41), t && t < 1 ? 0x8d4a35 : 0xd2a75c])
    ash.patch(19, 19, (u, t) => {
      const { a, r } = disk(u, t)
      return [pin(25 * k + r * 8.96 * sin(a), 8.96 * r * cos(a),
        end + r * (1.61 * sin(a * 5) + .71 * sin(a * 9))), fade(0xff8c47, .59 + .34 * cos(17 * a) * r)]
    })
    const tip = new Object3D()
    tip.name = k < 0 ? 'Right ember' : 'Left ember'
    tip.position.set(k * .025, 0, end * mm)
    g.add(tip)
  }
  rigid(g, 'Horn mouthpiece', stem, finish(f, 'calf'))
  rigid(g, 'Bifurcated brass stem', bands, finish(f, 'filigree'))
  rigid(g, 'Laid tobacco leaf', wrappers, finish(f, 'calf'))
  rigid(g, 'Cinders', ash, { roughness: .87, emissive: 0xe04613, emissiveIntensity: .84 })
}

// A low, angled Restoration brim, one corner caught up with a silk
// rosette. The inner sweatband sits over the *fitted* scalp fringe.
function hat(f: PortraitFit) {
  const g = fitting(f, 'head', 'Hook hat', 'eyeL')
  g.position.set(.004, g.position.y + .044, -.007)
  g.rotation.set(.057, -.081, -.125)
  const felt = new Piece(), tape = new Piece(), braid = new Piece(), cockade = new Piece()
  const black = 0x22202b, plume = 0x77414b
  const brim = (a: number, t: number, lift = 0) => {
    const turn = bell(cos(a), .2, .81) * (.62 + .39 * sin(a))
    const wave = 19 * sin(2 * a + .3) - 21 * cos(a)
    const r = 90 + t * (112 - 39 * turn)
    return pin(r * sin(a), wave * t + turn * t ** 2 * 116 + lift,
      (r + 17 + t * 8) * cos(a))
  }
  for (const height of [0, -4]) felt.patch(112, 13, (u, t) =>
    [brim(tau * u, t, height), fade(black, .77 + .14 * sin(7 * tau * u + 3 * t))])
  for (const j of [0, 1]) tape.cord(0x584349, 3.64, u => brim(tau * u, j, -2), 112, 8)
  for (const h of [.967, .892]) braid.cord(0xc39255, 1.53, u => brim(tau * u, h, 1.16), 134, 7)
  for (const k of sides) braid.cord(k > 0 ? 0x91653f : 0xcfa571, 1.04, u =>
    brim(tau * u, .928 + k * .023 * sin(39 * tau * u), 1.33 + k * .81 * cos(39 * tau * u)), 312, 5)
  const cap = (a: number, t: number, r: number, turn = 0) => {
    const dent = sin(PI * t) * cos(7 * a + t * 4)
    const w = mix(93, 77, t) + dent * 3.2 + turn
    return pin(r * w * sin(a), t * 108 - 3.74 * t * t * (1 - r * r), r * (w + 13) * cos(a))
  }
  felt.patch(84, 23, (u, t) => [cap(tau * u, t, 1), fade(black, 1 + .07 * sin(6 * tau * u + 3 * t))])
  felt.patch(21, 21, (u, t) => {
    const { a, r } = disk(u, t)
    return [cap(a, 1, r), black]
  })
  tape.patch(84, 14, (u, t) => [cap(tau * u, .036 + .236 * t, 1, 2.5 + sin(16 * t + tau * u)), plume])
  for (let j = 0; j < 29; j++) cockade.patch(6, 13, (u, t) => {
    const a = tau * (j + 1.58 * u) / 29
    const r = 5.6 + 26 * t + 4.7 * sin(u * PI)
    return [pin(79 + 4.8 * sin(t * PI) + 3.8 * cos(tau * u), 38 + r * sin(a), 58 + r * cos(a)),
      fade(j % 3 ? plume : 0xc89661, .81 + .23 * sin(PI * u))]
  })
  braid.stud(pin(84, 38, 58), v(1, 0, .24), 8.7, 0xe9b877, 6)
  rigid(g, 'Superfine black beaver', felt, finish(f, 'cloth'))
  rigid(g, 'Wine grosgrain', tape, finish(f, 'satin'))
  rigid(g, 'Braid and cockade pin', braid, finish(f, 'filigree'))
  rigid(g, 'Pleated cockade', cockade, finish(f, 'satin'))
}

export function notions(f: PortraitFit, person: string, look: Look) {
  if (person === 'george') bow(f, look)
  if (person === 'smee') spectacles(f)
  if (person === 'hook') {
    holder(f)
    if (look === 'hook') hat(f)
  }
}
