import { Vector3 as V } from 'three'
import { atlas, type Dye, type Growth } from './growth'

// Half-widths along the midrib. Even stations carry the sinuses between
// lobes; the intervening points only need to exist at the leaf margin.
const outlines = {
  oak: [.21, .49, .27, .63, .77, .67, .31, .88, 1, .81, .44, .73, .4],
  ash: [.31, .56, .81, .93, 1, .946, .814, .604, .36],
  box: [.39, .72, .96, 1, .71],
  rose: [.27, .55, .45, .77, .65, .93, .81, 1, .86, .89, .68, .69, .47, .41, .22],
  vine: [.85, 1, .49, .91, .76, .48, .35, .26, .16],
}

/** The veins are painted, but the leaf boundary, fold and roll are geometry.
 * A sparse ridge supports both higher-resolution, asymmetric contours. */
export function leaf(g: Growth, kind: keyof typeof outlines, base: V, delta: V, width: number, color: Dye, phase: number) {
  const profile = outlines[kind]
  const axis = delta.clone().normalize()
  const side = new V(delta.z, 0, -delta.x)
  if (side.lengthSq() < 1e-12) side.set(1, 0, 0)
  side.normalize()
  let ridge = g.point(base, color, .59, ...atlas(0, .5, 0))
  let left = ridge, right = ridge
  for (let i = 0; i < profile.length; i++) {
    const fraction = (i + 1) / (profile.length + 1)
    const t = kind === 'box' ? .5 - .5 * Math.cos(Math.PI * fraction) : fraction
    const wave = Math.sin(t * Math.PI)
    const roll = .58 * Math.cos(phase) + .89 * Math.sin(phase) * (t - .46)
    const across = side.clone().applyAxisAngle(axis, roll)
    const normal = axis.clone().cross(across)
    const c = base.clone().addScaledVector(delta, t)
    c.addScaledVector(normal, width * wave * (.38 + .24 * Math.sin(3 * phase)))
    c.addScaledVector(across, width * wave * .19 * Math.cos(phase))
    const gain = .69 + .57 * t
    let nextRight = 0
    for (const s of [-1, 1]) {
      const ripple = Math.sin(phase + 2.9 * s + 1.94 * i)
      const r = profile[i] * (.969 + .064 * ripple)
      const margin = c.clone().addScaledVector(across, s * width * r)
      margin.addScaledVector(normal, width * r * (-.29 + .16 * ripple))
      margin.addScaledVector(delta, .011 * ripple - (kind === 'vine' && i < 2 ? .184 : 0))
      nextRight = g.point(margin, color, gain * (1 + .085 * ripple), ...atlas(0, .5 + .475 * s * r, t))
    }
    const nextLeft = nextRight - 1
    if (i) {
      g.face(left, ridge, nextLeft)
      g.face(ridge, right, nextRight)
    }
    if (!(i % 2)) {
      const next = g.point(c, color, gain * 1.23, ...atlas(0, .5, t))
      g.face(nextLeft, ridge, next)
      g.face(ridge, nextRight, next)
      ridge = next
    }
    left = nextLeft
    right = nextRight
  }
  const tip = g.point(base.clone().add(delta), color, 1.22, ...atlas(0, .5, 1))
  g.face(left, ridge, tip)
  g.face(ridge, right, tip)
}

/** Ribbed hostas and palm pinnae have a deep central keel and folds
 * parallel to it. Transport the pleats right over the arch to the tip. */
export function pleated(g: Growth, base: V, delta: V, width: number, arch: number, color: Dye, tile: number, twist: number) {
  const side = new V(delta.z, 0, -delta.x).normalize()
  const stations = [-1, -.67, -.38, -.11, 0, .11, .38, .67, 1]
  const folds = [-.16, -.19, -.045, -.079, .032, -.079, -.045, -.19, -.16]
  for (let i = 0; i < 8; i++) {
    const t = i / 8, bow = Math.sin(Math.PI * t)
    const center = base.clone().addScaledVector(delta, t)
    center.y += bow * arch
    const tangent = delta.clone()
    tangent.y += Math.PI * arch * Math.cos(Math.PI * t)
    tangent.normalize()
    const across = side.clone().applyAxisAngle(tangent, twist * (t - .34))
    const normal = tangent.cross(across)
    const r = width * (tile === 2 ? .33 + .72 * (1 - t ** 2) : .09 + .96 * bow ** .76)
    for (let j = 0; j < stations.length; j++) {
      const s = stations[j], ripple = .088 * s ** 3 * Math.sin(18 * t + s + twist)
      const p = center.clone().addScaledVector(across, s * r)
      p.addScaledVector(normal, r * (folds[j] + ripple))
      const gain = (.61 + .65 * t) * (s === 0 ? 1.19 : 1 + folds[j] * .32)
      g.point(p, color, gain, ...atlas(tile, .5 + .5 * s, t))
    }
    if (i) g.row(stations.length)
  }
  const tip = g.point(base.clone().add(delta), color, 1.24, ...atlas(tile, .5, 1))
  for (let i = tip - stations.length; i < tip - 1; i++) g.face(i, i + 1, tip)
}
