import { Color, Vector3 } from 'three'
import { sequence } from '../../../furniture/workshop'
import { Growth, plant } from '../../../world/botany/growth'
import type { Point, Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { ease, u } from '../play'
import type { Visit } from '../story'
import { wash } from './ink'

const { abs, min, max, sin, cos } = Math
export type Trail = (x: number, z: number) => number

/** Ribbons of unequal width link the destinations. Return a signed distance
 * from the edge; the very same field feathers the paint and thins the sward. */
function paths(v: Visit) {
  const runs: number[][] = []
  function link(...ends: [x: number, z: number, width: number][]) {
    for (let j = 1; j < ends.length; j++) {
      const [x, z, w] = ends[j - 1], [a, b, c] = ends[j]
      const dx = a - x, dz = b - z
      runs.push([x, z, w, dx, dz, c - w, 1 / (dx * dx + dz * dz)])
    }
  }
  if (v.beat === 'baker') {
    link([-21, -3, 1.1], [-7.8, -2, .9], [-4.8, -.5, 1.2], [-1.65, .33, 1.66],
      [2.2, -.11, 2], [5.7, -.62, 2.15], [10.5, 1.5, 1.7], [16, .3, 1], [24, 2, .83])
    link([4.4, -.8, 1.2], [4.2, -7.8, 1.2])
    link([1.1, .42, 1.7], [-2, 3.85, 1.51], [-6.2, 5.2, 1.89], [-10.5, 8.45, 2.18])
  } else if (v.beat === 'berries') {
    link([-25, 3, 1.1], [-13, .2, 1], [-7.1, 1.5, 1.25], [-2.3, 1.3, 1.18],
      [1.35, 1.56, 1.45], [5.8, 1.32, 1.15], [11, 2.6, .98], [22, .57, 1.37])
    link([-4.64, 1.3, .73], [-5, -5, .8], [-9.6, -8.4, .84])
    link([6.56, 1.5, .58], [7.7, -3.3, 1.1], [11.38, -4.77, 1.1])
  } else {
    link([0, -5.2, 1.6], [0, -.35, 1.69], [0, 1.57, 2.05], [.53, 2.85, 1.56],
      [1.7, 5.71, 1.13], [3.76, 7.37, 1.04])
    link([-1, 1.45, 1.1], [-4.6, 4.1, 1], [-7.7, 4.6, .71])
    link([1.36, 2, .88], [4, 3.44, .86], [7.8, 2.32, .95])
  }
  link([0, 1.5, 1.17], [1.8, 5.57, 1.08], [3.78, 7.32, 1.06], [5.69, 9.6, .95],
    [6.8, 12.2, .88], [6.32, 15.8, 1.2], [8.4, 21, .87], [7.8, 32, .56])
  link([-.7, 1.37, .95], [-4.5, 4.35, .97], [-7.5, 5.0, .83], [-10, 8, .97],
    [-9.5, 12.3, .84], [-10.53, 16, .91], [-15.5, 21, .86])
  link([-10.71, 8.16, 1.06], [-5.1, 9.7, .63], [-1.7, 8.8, .67], [3.78, 7.32, .7])
  link([-12.3, 8.27, .93], [-9.28, 4.41, .85], [-9.9, -.58, 1.5], [-12.1, -4.7, 1.19],
    [-8.2, -8.9, .96], [-1, -9.88, .9], [6.3, -9.18, .85], [10, -7.7, 1.21],
    [11.73, -4.16, 1], [9.24, 1.2, 1.2], [9.5, 9.45, 1.09], [5.8, 10, .75])
  return (x: number, z: number) => {
    let edge = 10
    for (const [ax, az, w, dx, dz, change, inverse] of runs) {
      const a = x - ax, b = z - az
      const pos = min(1, max(0, (a * dx + b * dz) * inverse))
      edge = min(edge, Math.sqrt((a - pos * dx) ** 2 + (b - pos * dz) ** 2) - w - change * pos)
    }
    return edge + .125 * sin(3 * x - 2 * z) + .064 * cos(8 * z + x) + .04 * sin(17 * x + 4 * z)
  }
}

// The shop, bank and woodland workbenches sit on level ground. A low roll
// at the boundary opens into the larger folded fields beyond the gate.
function hills(x: number, z: number) {
  const r = max(abs(x), abs(z))
  const lip = ease(r, 13, 19) * (.26 * sin(.31 * x - .27 * z) + .22 * cos(.36 * x + .11 * z) + .25)
  return lip + ease(r, 18, 38) * (1.9 + sin(.22 * x + .15 * z) + 1.3 * sin(.15 * z - .12 * x))
}

const hides: Record<string, [number, number, number]> = {
  family: [-12.55, -5.35, .35],
  warning: [10.35, 9, -1],
  home: [5.3, 14.7, .6],
  baker: [-11.8, 8.5, 1.16],
  berries: [12.5, -4.9, -.9],
}

export function ground(s: Stage, v: Visit): Trail {
  s.bounds = [-17, 17, -16, 18]
  s.heightAt = hills
  s.hideaway(...hides[v.beat])
  const trail = paths(v)
  const rng = random(432)
  const g = new Growth()
  const sand = new Color(0xe0a35e), gold = new Color(0xffdd97), chalk = new Color(0xffebbe)
  const grass = new Color(0x98a853), shade = new Color(0x758965), meadow = new Color(0xcad58a)
  const haze = new Color(0xa8b392), pigment = new Color(), lawn = new Color(), q = new Vector3()
  // Coarsen on the other side of the boundary, without T-junctions.
  const steps = sequence(329, i => {
    const k = abs(i - 164)
    return Math.sign(i - 164) * (k * .15625 + max(0, k - 122) ** 2 * .022)
  })
  for (const z of steps) {
    for (const x of steps) {
      const edge = trail(x, -z)
      const field = ease(edge, -.32, .54)
      const fleck = .42 * cos(x * 2.4 - z * 1.52) + .32 * sin(4 * x + .75 * z) + .35 * (rng() - .5)
      const out = max(abs(x), abs(z))
      lawn.copy(grass).lerp(shade, ease(.54 * sin(x) + fleck, -.3, .8))
        .lerp(meadow, .78 * ease(fleck + .46 * cos(.96 * z), -.72, .9))
      pigment.copy(gold).lerp(sand, ease(edge * .42 + fleck, -.4, .76))
        .lerp(chalk, .66 * ease(fleck, -.24, .83)).lerp(lawn, field)
        .lerp(haze, ease(out, 16, 43) * .75)
      const furrow = .027 * sin(8.1 * edge) * u(-edge, .05, .32)
      const relief = .035 * (rng() - .5) * field + .18 * furrow
      q.set(x, hills(x, -z) + relief, -z)
      g.point(q, pigment, 1 + .147 * fleck + furrow, x * .44, z * .44)
    }
    if (z !== steps[0]) g.row(steps.length)
  }
  plant(s.fixed, g.finish('The sandy paths and rolling hayfields'), wash('sand'))
  return trail
}

/** Clearance for the actual miniature and its front row, including greenery. */
export function nearStand(s: Stage, [x, z]: Point) {
  const { x: a, z: b, yaw } = s.secret!
  return (x - a - .7 * sin(yaw)) ** 2 + (z - b - .7 * cos(yaw)) ** 2 < 2.6
}
