import { Quaternion, type Group } from 'three'
import { finish as stock, stitch } from '../../amontillado/loom'
import { bell, blend, ease, fade, mix, Piece, sides, tau, type Pin } from '../../fitting/pattern'
import { band, button, cuffs, inset, knotted, piping, welt } from '../../fitting/seams'
import { finish, tailor, type Suit } from '../../fitting/wardrobe'
import { clamp, peak } from '../../interpolation'
import type { Actor } from '../../index'
import { vec } from '../../pose'
import { portrait } from '../../portrait'
import type { Stage } from '../../../world/stage'
import type { BakerPose } from '../gardener'
import { bolted, fitFigure, nails, thread } from './atelier'
import { cap } from './cap'
import { BodyWork, up } from './motion'
import { features } from './whiskers'

const { sin, cos, PI } = Math
const flax = 0xfff1d2, flour = 0xfffced, turkeyRed = 0xb74d39

/** A flour-dusted butcher's apron over a sage striped shirt. The free
 * panel goes only around the front. Two separate linen ties meet behind. */
function apron(s: Suit) {
  const { f, coat, body } = s
  const linen = new Piece(), stitchery = new Piece()
  cuffs(s, flax, 0x8baba1)
  knotted(s, .877, turkeyRed, 0xe48a67, .217, .181)
  piping(s, 0x5f725a, s.hem + .013)
  band(coat, body, .139, .227, flax, 9)
  inset(coat, body, flax, [[-.788, .16], [-.622, .542], [-.56, .746]],
    [[.788, .16], [.622, .542], [.56, .746]], 7, 20, 29, 4)
  for (const k of sides) {
    const tape = (w: number): [number, number][] => [
      [k * (.434 + w), .724], [k * (.437 + w), .844], [k * (1.51 + w), .972],
      [k * (2.64 + w), .854], [k * (3.014 + w), .157],
    ]
    inset(coat, body, flax, tape(-.071), tape(.071), 7, 6, 43, 1.8)
    welt(coat, body, 0xbda278, tape(.072), 1.2, 7.2, 46)
    button(s.metal, body, k * .456, .737, 0xd9bf76, 6.3, 13)
    thread(stitchery, 0xc1a87e, 27, (u, h) => body(k * (.542 - .107 * u), .238 + .47 * u, 12 + h))
    // Long sash ends beneath the knot.
    inset(coat, body, flax, [[k * 2.8, -.204], [k * 3.02, -.01], [k * 3.091, .192]],
      [[k * 2.98, -.213], [k * 3.15, 0], [k * 3.2, .193]], 14, 5, 14, 3)
    linen.cord(0xeacda6, 10, t => {
      const a = k * (PI - .54 * sin(PI * t))
      return body(a, .175 + .054 * sin(tau * t), 21 + 24 * sin(PI * t))
    }, 32, 12)
  }
  const fall = (u: number, t: number, d = 0): Pin => {
    const width = mix(1.29, 1.09, t), a = width * (2 * u - 1)
    const fold = 7 * sin(31 * u + t) + 4.4 * cos(54 * u + t * 3)
    const pin = body(a, -.859 + 1.04 * t, 8 + d + fold * (1 - t))
    pin.p.z += .056 * (1 - t) * cos(a)
    pin.p.x *= 1 + .167 * (1 - t)
    return pin
  }
  linen.patch(66, 47, (u, t) => {
    const dust = bell(u, .326 + .071 * cos(11 * t), .22) * bell(t, .648, .211)
    return [fall(u, t), fade(blend(0xe4cb9e, flour, .53 + dust), .94 + .072 * sin(31 * u + t))]
  })
  for (const x of [0, 1]) {
    linen.cord(0xe5ccac, 2.08, u => fall(x, u), 51)
    thread(stitchery, 0xc5a787, 58, (u, h) => fall(x ? .987 : .013, u, h))
  }
  for (const y of [.038, .055, .082]) {
    linen.cord(y === .055 ? turkeyRed : 0xdf9673, 1.72, u => fall(u, y, 1), 71)
  }
  thread(stitchery, 0xbfa786, 68, (u, h) => fall(u, .013, h))
  linen.cord(flax, 3.63, u => fall(u, 0), 71)
  // The old pocket is frayed on one side from the wooden baker's peel.
  linen.patch(29, 20, (u, t) => [fall(.177 + .334 * u, .482 + .324 * t,
    2.6 + 18 * sin(u * PI) * ease(0, .69, t)), fade(flax, .88 + .071 * cos(u * 17 + 2 * t))])
  for (const y of [.79, .804]) {
    linen.cord(0xc1ab89, 1.7, u => fall(.177 + .334 * u, y, 3.3 + 18 * sin(PI * u)), 35)
  }
  thread(stitchery, 0xccac7c, 24, (u, h) => fall(.177 + .334 * u, .498, 3 + h))
  const skirt = stitch(f, 'Bread flour on an open-sided apron', linen, stock(f, 'cloth'))
  skirt.userData.refineAs = 'Fabric'
  stitch(f, 'Apron, braces and pocket stitching', stitchery, stock(f, 'cloth'))
}

export const bread = portrait('peter-rabbit:baker', {
  name: 'The baker', donor: 'nick',
  study: {
    skull: [1.3, -6.3, 4.3, 1.9, -2.1], planes: [3.8, 5.1, -5.1, -3.1, 4.9, 3.3],
    orbit: [.96, .47, 1.24, 6.3, -.6, 1.7], nose: [8.7, -2.6, 4.4, -1.3, 1.6],
    mouth: [14.4, 6.8, 1.7, 3.1, 2.7], pigment: [0xd89b72, 0x596c45, 34],
  },
  motion: [.052, 1.161, .131, .237, .764],
  hair: null,
  wardrobe(f) {
    fitFigure(f, { eye: 1.603, head: 1.042, hip: .922, span: .105, shoulder: .201,
      upper: .303, lower: .296, hand: .681 })
    const stripes = (a: number, h: number) => fade(0xc2d3bd, .93 + .145 * cos(16 * a + .41 * sin(6 * h)))
    const suit = tailor(f, {
      name: 'Sage stripe and unbleached linen', dye: stripes, sleeve: stripes,
      frame: [[181, 141, 127], [172, 136, 115], [191, 154, 136], [201, 137, 119]],
      arm: [78, 71, 66, 72, 37], neck: [86, 79, 22], length: 54,
    }, {
      dye: (a, t) => fade(0x5f625d, 1 + .093 * cos(9 * a + t)), width: [59, 67, 63, 79],
    }, { last: 'derby', upper: 0x704433, sole: 0x453329, edge: 0x966c4b })
    apron(suit)
    finish(suit)
    bolted(f)
  },
  finish(f) {
    cap(f, 'bakery')
    features(f, false)
    nails(f, 0)
  },
})

export function handover(s: Stage, root: Group, a: Actor) {
  const work = new BodyWork(s, root, a)
  return (p: BakerPose) => {
    const t = clamp(p.stroke ?? 0), carry = ease(0, .781, t), give = ease(.73, .965, t)
    // The counter is low for a human. Follow the farther of the two
    // handles down and out with the shoulders, not just the forearms.
    const reach = clamp(p.reach ?? 1)
    const low = (side: 'right' | 'left') => {
      const target = p[side]
      if (!target) return 0
      const q = root.worldToLocal(target.clone())
      return clamp((Math.hypot(1.36 - q.y, q.z - .096) - .551) / .389)
    }
    const stoop = reach * Math.max(low('left'), low('right'))
    work.pose(p, {
      height: .906 - .086 * carry - .157 * stoop * (1 - .43 * carry),
      bend: .171 + .29 * carry + .51 * stoop * (1 - .54 * carry),
      forward: .036 * carry + .111 * stoop * (1 - .23 * carry),
      twist: -.048 + .091 * carry, pitch: .611 - .142 * give,
      left: [.137, .081, 0, 0, .106], right: [.139, -.046, 0, 0, -.19],
    })
    const across = p.left && p.right && p.left.clone().sub(p.right)
    const alongTray = new Quaternion().setFromAxisAngle(vec(1, 0, 0), PI / 2 + (p.trayTilt ?? 0))
    for (const side of ['left', 'right'] as const) {
      const k = side === 'left' ? 1 : -1
      const hands = vec(k * (.146 + .053 * give), .973 + .074 * sin(PI * t) - .051 * carry,
        .352 + .235 * carry)
      if (!across || reach < 1) work.handoff(p, side, hands, .426 - .29 * give, vec(-k, .74, -.006))
      if (across && reach) {
        const orientation = new Quaternion().setFromAxisAngle(up, Math.atan2(-across.z, across.x))
          .multiply(alongTray).multiply(new Quaternion().setFromAxisAngle(up, -.74 * k))
        work.grasp(side, p[side]!, orientation, reach)
      }
    }
    work.face(.137 + .231 * give, .16 + .097 * carry, peak(t, .317, .344, .374))
  }
}
