import type { Vector3 } from 'three'
import { blend, fade, mm, sides, tau, v, type Dye, type Piece, type Pin } from '../../fitting/pattern'
import { bead } from '../company/atelier'

const { sin, cos, PI } = Math

// A local plane tangent to the attachment. Bind a pin, flower or badge
// once at its centre: its rim shouldn't stretch independently of its hub.
function frame(anchor: Pin, normal: Vector3) {
  const out = normal.clone().normalize()
  const across = v(0, 1, 0).cross(out).normalize(), up = out.clone().cross(across)
  return (x: number, y: number, h: number): Pin => ({
    bind: anchor.bind,
    p: anchor.p.clone().addScaledVector(across, x * mm).addScaledVector(up, y * mm).addScaledVector(out, h * mm),
  })
}

/** Curved, crimped petals in three overlapping rows. Leave space between
 * them, turn the lip and give the sprig two leaves with raised midribs. */
export function bloom(piece: Piece, anchor: Pin, normal: Vector3, radius: number, dye: Dye, angle: number) {
  const at = frame(anchor, normal), green = 0x61794c
  for (const side of sides) {
    const a = angle + .57 * side
    const leaf = (t: number, u: number) => {
      const r = radius * (.16 + 1.74 * t), w = radius * (.014 + .38 * sin(PI * t)) * u
      return at(r * sin(a) + w * cos(a), r * cos(a) - w * sin(a),
        1 + radius * (.2 * sin(t * PI) + .14 * u * u + .04 * cos(21 * t)))
    }
    piece.patch(12, 7, (t, u) => [leaf(t, 2 * u - 1), fade(green, .78 + .23 * sin(t * PI) + .13 * cos(12 * u))])
    piece.cord(0xb4b584, .57, t => leaf(t, 0), 12, 4)
  }
  for (let row = 0; row < 3; row++) {
    const count = 9 - 2 * row, reach = radius * (1 - .306 * row)
    for (let j = 0; j < count; j++) {
      const start = angle + j * tau / count + row * .6
      const petal = (u: number, t: number) => {
        const w = 2 * u - 1, curl = sin(t * PI), tip = sin(u * PI)
        const r = reach * (.12 + t * (.74 + .17 * tip + .037 * cos(14 * u + j)))
        const a = start + (.07 + .49 * t) * w + .41 * curl
        const depth = radius * (.14 + .19 * row + .36 * t + .13 * curl + .12 * w + .046 * sin(17 * u + j) * t)
        return at(sin(a) * r, cos(a) * r, depth)
      }
      piece.patch(9, 9, (u, t) => [petal(u, t), fade(dye, .41 + t * (.6 + .13 * sin(16 * u + 3 * t)))])
      piece.cord(blend(dye, 0xffead3, .17), .31, u => petal(u, 1), 12, 4)
    }
  }
  bead(piece, at(0, 0, radius * .78), v(4, 4, 4), fade(dye, .66))
}

/** An invented wheel-and-wing device for the station. Spokes pass
 * through an open rim, with a fluted casting either side of it. */
export function wheel(piece: Piece, anchor: Pin, normal: Vector3, bronze: number) {
  const at = frame(anchor, normal)
  piece.cord(bronze, 1.79, t => at(10 * sin(tau * t), 10 * cos(tau * t), 4), 36)
  for (let i = 0; i < 8; i++) {
    const a = i * tau / 8
    piece.cord(bronze, .94, t => at(10 * sin(a) * t, 10 * cos(a) * t, 5 - t), 3, 6)
  }
  piece.stud(at(0, 0, 2), normal, 4.4, 0xffdf9b, 4.73)
  for (const k of sides) for (let j = 0; j < 3; j++) {
    const line = (t: number, u: number) => at(k * (9.14 + t * (18 - 3 * j)), 6 - 4 * j +
      (u - .5) * (4.61 - 3.76 * t) + t * t * 5, 3 + 1.1 * sin(PI * u) - 1.68 * t)
    piece.patch(12, 5, (t, u) => [line(t, u), fade(bronze, .73 + .27 * sin(PI * u))])
    piece.cord(0xe3b762, .44, t => line(t, .5), 8, 4)
  }
}
