import type { PortraitFit } from '../portrait'
import { disk, fade, mm, Piece, tau, type Pin } from '../fitting/pattern'
import { finish, gilt, latten, stitch } from './loom'
import type { Principal } from './sittings'

const { sin, cos } = Math

/** A seal on the narrator's left hand; Fortunato, the supposed expert
 * in gemmary, wears a very showy red stone on his right. The fourth
 * finger's joint axis is dorsal to the actual centre of its section. */
export function signet(f: PortraitFit, who: Principal) {
  const full = who === 'Fortunato', k = full ? -1 : 1, suffix = full ? 'R' : 'L'
  const band = new Piece(), gem = new Piece()
  const bind = `f41${suffix}`, { p } = f
  const axis = p[`f42${suffix}`].clone().sub(p[bind]).normalize()
  const dorsal = p[`f31${suffix}`].clone().sub(p[`hand${suffix}`])
    .cross(p[`f21${suffix}`].clone().sub(p[`f51${suffix}`])).multiplyScalar(-k)
  dorsal.addScaledVector(axis, -dorsal.dot(axis)).normalize()
  const across = dorsal.clone().cross(axis)
  const centre = p[bind].clone().lerp(p[`f42${suffix}`], .49).addScaledVector(dorsal, -.0082)
  const at = (x: number, y: number, z: number): Pin => ({
    p: centre.clone().addScaledVector(across, x * mm).addScaledVector(axis, y * mm).addScaledVector(dorsal, z * mm),
    bind,
  })
  const inside = full ? 11.15 : 10.54
  const section = [[.07, -1], [1.1, -1], [1.55, -.75], [1.6, .72], [1.09, 1], [.07, 1], [.07, -1]]
  band.patch(40, 6, (u, t) => {
    const a = tau * u, [dr, w] = section[Math.round(6 * t)]
    const flare = (.5 + .5 * cos(a)) ** 4, r = inside + dr * (1 + flare)
    return [at(r * sin(a), w * (2.42 + 3.62 * flare), r * cos(a)), t < .72 ? gilt : latten]
  })
  const bezel = (a: number, r: number, z: number) => at(7.15 * r * sin(a), 8.65 * r * cos(a), z)
  band.patch(32, 6, (u, t) => {
    const a = tau * u, j = Math.round(t * 6)
    const r = [.68, .97, 1, .964, .985, .874, .777][j]
    return [bezel(a, r, inside + 5.12 * t), j === 3 ? latten : gilt]
  })
  for (const edge of [2.6, 4.1]) band.cord(gilt, .42, u => bezel(tau * u, .977, inside + edge), 32, 5)
  const ink = full ? 0x9f1e30 : 0x1c4058
  gem.patch(8, 8, (u, t) => {
    const { a, r } = disk(u, t)
    const rise = full ? 3.84 * (1 - r ** 1.84) : .57 * (1 - r * r)
    return [bezel(a, .78 * r, inside + 5.037 + rise), fade(ink, .46 + .67 * (1 - r * r))]
  })
  if (full) {
    for (let j = 0; j < 8; j++) {
      const a = j * tau / 8
      band.stud(bezel(a, .831, inside + 5), dorsal, .85, gilt, 1.1)
    }
  } else {
    // A gold snake worked into a blue matrix, a hint of the family arms.
    band.cord(gilt, .54, u => at(2.13 * sin(7.26 * u), 9 * (u - .5), inside + 5.69), 22)
    band.stud(at(1.77, 4.3, inside + 5.56), dorsal, .96, gilt, .67)
  }
  stitch(f, full ? 'Garnet setting' : 'Serpent signet', band, finish(f, 'filigree'))
  stitch(f, full ? 'Garnet cabochon' : 'Intaglio in blue enamel', gem,
    { clearcoat: .82, clearcoatRoughness: .12, roughness: .195, ior: full ? 1.76 : 1.5 })
}
