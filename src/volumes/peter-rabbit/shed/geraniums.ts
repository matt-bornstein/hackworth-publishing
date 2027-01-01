import { InstancedMesh, Object3D, Vector3, type Group } from 'three'
import { tone, type Paint } from '../../../furniture/finishes'
import { pi, radial, sequence, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { ease, mix, pulse, u } from '../play'
import { sill, windowZ } from './house'
import { landings, strikes } from './marks'
import { biscuit, draw, dye, frame, joint, leaf, loam, milk, paper, terracotta, zero } from './paint'

const { sin, cos } = Math

/** A real drain hole through the thick base. When these are inverted,
 * the foot ring, throw-lines and the dark throat are the parts we see. */
export function pot(m: Workshop, r: number, h: number, color = terracotta, facets = 36) {
  m.turn(color, zero, [
    [.049 * h, .073 * r, .46], [.014 * h, .08 * r, .52], [.014 * h, .54 * r, .86],
    [0, .563 * r, .88], [0, .607 * r], [.013 * h, .63 * r], [.062 * h, .65 * r],
    [.336 * h, .739 * r], [.781 * h, .88 * r], [.806 * h, .889 * r, .83], [.82 * h, .96 * r, .75],
    [.837 * h, .973 * r], [.962 * h, r], [.989 * h, .992 * r], [h, .973 * r, 1.24], [h, .892 * r, 1.26],
    [.979 * h, .868 * r], [.797 * h, .807 * r, .77], [.096 * h, .556 * r, .65],
    [.074 * h, .54 * r, .53], [.074 * h, .093 * r, .46], [.049 * h, .073 * r, .46],
  ], facets, 1, false)
  for (const [height, radius] of [[.048, .646], [.85, .977], [.961, 1]]) {
    m.hoop(tone(color, height > .9 ? 1.36 : .76), [0, height * h, 0], radius * r, .008 * r, facets)
  }
  const rnd = random(312 + Math.round(183 * r))
  for (let i = 0; i < 21; i++) {
    const a = tau * rnd(), v = .11 + .62 * rnd(), d = .008 + .055 * rnd()
    m.at(zero, [0, a, 0], () => {
      m.bead(tone(color, i % 4 === 0 ? 1.5 : .68), [0, v * h, (.631 + .318 * v) * r],
        [d * r, .29 * d * h, .008 * r], 6, 3)
    })
  }
}

/** Project both ends of a tilted, tapered pot onto the walk grid. The
 * same bounds work when lifted by hand and when rolling away on its rim. */
export function movingPot(s: Stage, g: Group, r: number, h: number) {
  s.block(0, 0, 0, 0)
  const rect = s.walls.at(-1)!, up = new Vector3()
  return () => {
    up.set(0, 1, 0).applyQuaternion(g.quaternion)
    for (const coord of ['x', 'z'] as const) {
      const x = g.position[coord], d = up[coord], end = x + h * d
      const w = r * Math.sqrt(Math.max(0, 1 - d * d)), i = coord === 'x' ? 0 : 2
      rect[i] = Math.min(x - w * .65, end - w)
      rect[i + 1] = Math.max(x + w * .65, end + w)
    }
  }
}

const sap = leaf(0x637937), yellow = leaf(0xbaba69)

// Plate 40: round, lobed leaves with a dark horseshoe zone. One plant
// has broad creamy margins. Raised veins follow the puckers to the edge.
function blade(m: Workshop, shade: Paint, variegated: boolean) {
  const point = (a: number, v: number): P => {
    const fold = cos(8 * a)
    const scallop = 1 + .086 * fold + .024 * sin(25 * a) - .42 * Math.max(0, -cos(a)) ** 16
    const r = .124 * v * scallop
    return [r * sin(a), v * (.043 - .012 * fold - .032 * v) + .007 * sin(14 * a) * v * v, r * cos(a)]
  }
  for (const [start, end, color, n] of [[.01, .56, shade, 6], [.56, .682, tone(shade, .62), 2],
    [.682, .846, tone(shade, 1.21), 3], [.846, .983, variegated ? leaf(0xfff9cd) : shade, 2],
    [.983, 1, leaf(0x725638), 1]] as const) {
    m.patch(color, 64, n, (u, v) => {
      const a = u * tau, r = mix(start, end, v)
      return [...point(a, r), .88 + .18 * r + .11 * cos(8 * a), .5 + .48 * sin(a) * r, .5 + .48 * cos(a) * r]
    }, true, true)
  }
  radial(8, a => {
    m.tube(yellow, sequence(8, i => point(a, .024 + .109 * i)), [.0021, .00044], 5)
    for (const k of [-1, 1]) m.tube(tone(yellow, .86),
      sequence(5, i => point(a + k * .045 * i, .354 + .075 * i)), [.0011, .00041], 4)
  })
}

function petal(m: Workshop, dye: Paint) {
  m.patch(dye, 7, 9, (u, v) => {
    const w = (2 * u - 1) * .022 * sin(pi * (.038 + v * .874)) ** .62
    return [w, .011 * sin(v * pi) + .006 * cos(10 * u) * v * v + .004 * u, .046 * v,
      .61 + .59 * v, u, v]
  }, false, true)
}

function geranium(g: Group, index: number, height: number) {
  const rnd = random(1776 + index * 18)
  const salmon = [0xe99491, 0xe76437, 0xf9b18e][index]
  const leaves: ReturnType<typeof frame>[] = [], flowers: ReturnType<typeof frame>[] = []
  draw(g, 'Fleshy stems, buds and a white wood label', m => {
    m.at([-.056, height, .11], [0, -.76, -.117], () => {
      m.block(milk, [0, .082, 0], [.066, .234, .014], .005)
      for (let i = 0; i < 4; i++) m.block(tone(loam, 1.1), [-.004, .179 - .011 * i, .007],
        [.038 - .004 * i, .003, .002], .0007)
    })
    const root: P = [0, height - .076, 0]
    for (let j = 0; j < 11; j++) {
      const a = j * 2.399 + index * .54, d = .13 + rnd() * .113 - j * .006
      const end: P = [d * sin(a), height + .124 + j * .031, d * cos(a)]
      m.tube(sap, [root, [end[0] * .28, mix(height, end[1], .56), end[2] * .28], end],
        [.012, .009, .006], 9, 8)
      leaves.push(frame(end, a, .87 + .37 * rnd(), .57 + .27 * rnd(), .23 * cos(j)))
    }
    for (let i = 0; i < 3; i++) {
      const a = tau / 3 * i + index * .73
      const centre: P = [.159 * sin(a), height + .53 - .088 * i + .045 * index, .152 * cos(a)]
      m.tube(sap, [root, [.047 * sin(a), height + .32, .069 * cos(a)], centre], [.018, .014, .008], 11, 14)
      for (let k = 0; k < 9; k++) {
        const b = k * 2.399, r = .026 * Math.sqrt(k)
        const p: P = [centre[0] + sin(b) * r, centre[1] + .077 - .0056 * k, centre[2] + cos(b) * r]
        m.rod(yellow, centre, p, .004, .003, 7)
        m.bead(sap, p, [.012, .01, .012], 9, 4)
        if (k < 7) flowers.push(frame(p, b, .82 + .28 * rnd(), .134 * k + .05, .15 * sin(a)))
        else m.bead(leaf(salmon), [p[0], p[1] + .021, p[2]], [.014, .025, .014], 11, 6)
      }
    }
  })
  draw(g, 'Geranium leaves · the scallops and their veins',
    m => blade(m, leaf([0x667438, 0xaaba63, 0x93a353][index]), index === 0), leaves)
  draw(g, 'Five-petalled flower heads', m => {
    radial(5, (a, i) => m.at(zero, [-.15 - .13 * cos(a), a, 0], () => petal(m, tone(leaf(salmon), 1 + .114 * i))))
    m.bead(dye(0xe8a64f), [0, .01, 0], .01, 9)
    radial(5, a => {
      const tip: P = [sin(a) * .008, .023, cos(a) * .008]
      m.rod(paper, [0, .011, 0], tip, .0014)
      m.bead(paper, tip, .0023, 6, 3)
    })
  }, flowers)
}

/** Detached petals flutter longer than the heavy little clods. Keep a
 * separate instance buffer for them so both remain on the garden soil. */
function scatter(s: Stage) {
  const loose = joint(s.live, 'Fallen petals and scattered earth')
  const rand = random(40), piece = new Object3D()
  const parts = [false, true].map(light => {
    const targets = sequence(light ? 22 : 39, i => ({
      x: -2.904 + 1.23 * rand(), z: windowZ + 2.538 * (rand() - .5), y: light ? .0043 : .009,
      spin: tau * rand(), size: .48 + .85 * rand(), launch: strikes[i % 3] + .038 + .04 * rand(),
    }))
    const drawings = joint(loose, light ? 'Petals' : 'Earth')
    draw(drawings, drawings.name, m => {
      if (light) petal(m, dye(0xffae9e))
      else m.bead(loam, zero, [.015, .012, .02], 8, 4)
    }, targets.map(() => frame(zero)))
    const mesh = drawings.children[0] as InstancedMesh
    mesh.frustumCulled = false
    return (p: number) => {
      mesh.count = 0
      targets.forEach(({ x, y, z, spin, size, launch }, i) => {
        const v = u(p, launch, launch + (light ? .172 : .079))
        if (!v) return
        const flick = light ? sin(v * 23 + spin) * sin(pi * v) : 0
        piece.scale.setScalar(size)
        piece.rotation.set(.57 * flick, spin + (1 - v) * 3, flick)
        piece.position.set(mix(-3, x, v) + .066 * flick,
          mix(light ? 1.568 : 1.102, y, v * v) + .15 * sin(pi * v),
          mix(windowZ + .447 * (i % 3 - 1), z, v) + .08 * flick)
        piece.updateMatrix()
        mesh.setMatrixAt(mesh.count++, piece.matrix)
      })
      mesh.instanceMatrix.needsUpdate = true
      mesh.visible = mesh.count > 0
    }
  })
  return (p: number) => parts.forEach(sample => sample(p))
}

export function windowGarden(s: Stage) {
  const spill = scatter(s)
  const plants = [
    // Radius, height, landing point and direction of the fallen plant.
    [.213, .377, -2.57, 11.47, .96],
    [.226, .401, -2.824, 11.931, -1.493],
    [.206, .359, -2.568, 13.058, .46],
  ].map(([r, h, endX, endZ, heading], i) => {
    const g = joint(s.live, `Window geranium ${i + 1}`)
    const footprint = movingPot(s, g, r, h)
    draw(g, 'Potted geranium · saucer lip and loam', m => {
      pot(m, r, h, i === 1 ? biscuit : tone(terracotta, i === 2 ? 1.38 : .98), 48)
      m.disc(loam, [0, h - .048, 0], .832 * r, .046, 42)
      radial(28, (a, j) => m.bead(tone(loam, .87 + .18 * sin(j)),
        [.137 * sin(a), h - .025, .137 * cos(a)], [.019, .009, .014], 8))
    })
    const crown = joint(g, 'Stems at the soil line')
    crown.position.y = h - .076
    geranium(crown, i, .076)
    return (p: number) => {
      const hit = strikes[i], start = hit + .018, landing = landings[i]
      const tip = ease(p, start, start + .032)
      const fall = u(p, start + .032, landing)
      const bounce = u(p, landing, landing + .042)
      const settle = .036 * sin(bounce * pi) * (1 - bounce)
      const r0 = .63 * r
      // Pivot on the edge of the foot while the pot still has purchase
      // on the sill. On its side both the ring and the larger lip touch.
      const angle = Math.atan(.948 * h / (.378 * r))
      const support = r0 * sin(angle) - .013 * h * cos(angle)
      const tilt = mix(.561 * tip, angle, fall) + 1.18 * settle
      const z = windowZ + (i - 1) * .49
      g.position.set(mix(-3.149 + r0 * (1 - cos(.561 * tip)), endX, fall),
        mix(sill + r0 * sin(.561 * tip), support, fall * fall) + settle, mix(z, endZ, fall))
      g.rotation.set(0, heading * ease(fall, 0, 1), -tilt, 'YXZ')
      // The succulent stems give under the impact. Keep the crushed lower
      // leaves on the ground instead of passing them through it.
      const give = ease(fall, .81, 1)
      crown.rotation.z = .19 * give + 3 * settle - .38 * pulse(p, hit, hit + .025, hit + .086)
      crown.scale.x = 1 - .328 * give
      footprint()
    }
  })
  return (p: number) => {
    plants.forEach(sample => sample(p))
    spill(p)
  }
}
