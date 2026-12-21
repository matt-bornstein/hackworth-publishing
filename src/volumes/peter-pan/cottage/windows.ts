import type { Group, MeshStandardMaterial } from 'three'
import { tone } from '../../../furniture/finishes'
import { mix, pi, ring, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { hurdle } from './branches'
import type { Block } from './footprints'
import { brass, carve, dye, ease, flax, heartwood, osier, pin, pins, skin, straw, tack, zero } from './joinery'

const { cos, max, sin } = Math

// A leaf is broad and cupped, with a crenellated edge, real branching ribs
// and an off-centre tip. The lighter flesh transmits the light of the lamp.
function leaf(m: Workshop, w: number, seed: number) {
  const yellow = dye([0xffc129, 0xffde42, 0xfeb530, 0xffd451][seed % 4])
  const point = (s: number, v: number): P => {
    const rim = .039 + .961 * sin(pi * v) ** .49
    const tooth = 1 + .034 * sin(97 * v + seed + 2 * s) + .029 * sin(28 * v + s)
    const x = .5 * w * s * rim * tooth + .022 * v * v * sin(3 * seed + v)
    const y = -.309 * v + .018 * s * s * rim * (1 - 2 * v) + .004 * sin(5 * s) * v
    const z = .012 * rim + .018 * s * s * rim + .005 * cos(27 * v + seed) * s - .018 * v ** 5
    return [x, y, z]
  }
  m.patch(yellow, 10, 37, (u, v) => {
    const s = 2 * u - 1
    return [...point(s, v), .77 + .17 * sin(pi * v) + .11 * sin(32 * v + 4 * s * s),
      .5 * u, .5 * v]
  }, false, true)
  const midrib = dye(0xcb7625)
  m.tube(midrib, sequence(25, i => point(0, i / 24)), [.0037, .0028, .00055], 7)
  for (const k of signs) for (let j = 0; j < 6; j++) {
    const root = .098 + .117 * j + .021 * k
    m.tube(tone(midrib, 1.16), sequence(9, i => point(k * i * .112, root + i * .015 + i * i * .0008)),
      [.00161, .00125, .00026], 5)
  }
}

function leafLight() {
  const m = skin('leaf').clone()
  const glow = { value: 0 }
  // Illuminate across the leaf, not the separate cord, air holes or wood.
  // This is the diffuse light transmitted by the lamina from its other face.
  m.onBeforeCompile = shader => {
    shader.uniforms.lamplight = glow
    shader.fragmentShader = 'uniform float lamplight;\n' + shader.fragmentShader.replace(
      '#include <opaque_fragment>', `
      outgoingLight += diffuseColor.rgb * diffuseColor.rgb * vec3(1., .68, .23) *
        lamplight * (gl_FrontFacing ? 1. : .14);
      #include <opaque_fragment>`)
  }
  m.customProgramCacheKey = () => 'Wendy · light through the yellow leaves'
  return { m, glow }
}

function blinds(parent: Group, half: number, index: number, yellow: MeshStandardMaterial) {
  const g = pin(parent, 'Yellow leaves · lift cords', 0, 1.59, .084)
  const rows = sequence(3, row => {
    const b = pin(g, `Leaf blind · fall ${row + 1}`)
    carve(b, 'Elm leaves · overlapping and veined', yellow, m => {
      for (let i = -1; i <= 1; i++) {
        const seed = index * 13 + row * 3 + i + 1, x = i * half * .67
        m.at([x, 0, .009 * cos(seed * 3)], [0, .085 * i, .055 * sin(seed * 22)], () => {
          leaf(m, half * .89, seed)
        })
      }
      m.rod(dye(0x977238), [-half, 0, 0], [half, 0, 0], .006)
      for (const k of signs) m.at([k * (half - .023), 0, 0], [0, 0, pi / 2], () => {
        m.hoop(dye(0x81502c), zero, .01, .0028, 16)
      })
    })
    return b
  })
  const lines = pin(g, 'Side lines')
  const pull = pin(g, 'Draw the blinds · nut')
  const side = index % 2 ? -1 : 1
  carve(lines, 'Flax runners', skin('plank'), m => {
    for (const k of signs) {
      const x = k * (half - .023)
      m.rod(flax, [x, 0, .008], [x, -1, .063], .0022)
    }
  })
  carve(pull, 'Acorn toggle', skin('plank'), m => {
    // Return the cord from the end of the runner to a child's reach.
    m.tube(straw, [[side * (half - .101), .27, -.018], [side * (half - .125), .204, -.013],
      [.038 * side, .055, 0], [0, 0, 0]], .0024, 7, 13)
    m.turn(heartwood, zero, [[-.031, 0], [-.028, .007], [-.017, .013], [0, .014], [.005, .012]])
    m.turn(osier, zero, [[-.004, .015], [-.001, .017], [.006, .014], [.013, .0032]])
    for (let j = 0; j < 3; j++) m.hoop(brass, [0, -.003 + j * .003, 0], .016 - j * .0005, .0011)
  })
  function sample(windows: number, amount: number) {
    const hang = ease(windows, .47, .97)
    g.visible = hang > 0
    g.position.y = 1.59 + .111 * (1 - hang)
    const reach = .057 + .435 * hang * amount
    rows.forEach((b, i) => {
      b.position.set(0, -i * reach / 2, .026 * i)
      b.rotation.x = -.12 * (1 - amount) - .18 * (1 - hang)
    })
    lines.scale.y = reach
    pull.position.set(side * .078, -reach - .27, .081)
  }
  return { pull, sample }
}

/** The two leaves of a hurdle break inward with the fist. The upper one
 * pivots about the header, carrying the lower (still plumb) on a second
 * pin. They end up folded under the eaves on the *inside* of the wall. */
function windowBay(wall: Group, lifts: Group[], half: number, i: number, yellow: MeshStandardMaterial, block: Block) {
  const upper = pin(lifts[3], 'Top wicket · header hinge', 0, .185, -.076)
  const lower = pin(lifts[2], 'Bottom wicket · floating hinge', 0, .185, .062)
  const hit = pin(wall, 'Strike the wattle', 0, 1.19, .08)
  const shade = blinds(wall, half, i, yellow)
  for (const [j, g] of [upper, lower].entries()) {
    const z = j ? -.062 : .076
    carve(g, 'Six willow rods · folding shutter', skin('bark'), m => {
      hurdle(m, -half + .006, half - .006, -.185, z, 7361 * (i + 1) + j * 611)
      for (const k of signs) {
        const x = k * (half - .014)
        m.rod(osier, [x, -.37, z], [x, 0, z], .012)
        m.tube(brass, [[x, -.063, z], [x, -.018, z], [x, 0, 0]], .0057, 8, 8)
        m.at([x, 0, 0], [0, 0, pi / 2], () => m.hoop(brass, zero, .012, .0041))
        if (!j) {
          m.rod(brass, [k * half - .036, 0, 0], [k * half + .036, 0, 0], .008)
          const eye = k * (half - .032)
          m.tube(brass, [[x, -.314, z], [eye, -.37, z], [eye, -.37, .138]], .006, 8, 9)
          m.at([eye, -.37, .138], [0, 0, pi / 2], () => m.hoop(brass, zero, .014, .0046))
        }
      }
      if (j) {
        m.rod(osier, [-half + .014, 0, 0], [half - .014, 0, 0], .012)
        m.bead(heartwood, [0, 0, .004], [.023, .029, .014])
      }
    })
  }

  const sill = pin(lifts[1], 'Window ledge', 0, .16, .019)
  carve(sill, 'Spokeshaved sill and brackets', skin('plank'), m => {
    m.block(heartwood, zero, [half * 2 + .143, .05, .224], .009)
    m.block(osier, [0, -.031, .082], [half * 2 + .153, .015, .049], .006)
    for (const k of signs) {
      const x = k * (half - .03)
      m.tube(osier, [[x, -.021, .088], [x, -.073, .068], [x, -.141, .049]], [.022, .013, .018], 10, 7)
      tack(m, [x, -.002, .112])
    }
  })
  for (let row = 2; row < 4; ++row) {
    carve(lifts[row], 'Split hazel · jambs', skin('plank'), m => {
      for (const k of signs) {
        const x = k * (half + .024)
        m.block(osier, [x, 0, .011], [.05, .37, .142], .006)
        m.rod(heartwood, [x, -.185, .082], [x, .185, .082], .009, .009, 12)
        tack(m, [x, .134, .09])
      }
    })
  }
  carve(lifts[4], 'Lintel and hinge pins', skin('plank'), m => {
    m.block(heartwood, [0, -.157, .012], [half * 2 + .142, .056, .166], .008)
    for (const k of signs) {
      const x = k * half
      m.at([x, -.172, -.076], [0, 0, pi / 2], () => {
        m.outline(brass, zero, ring(.026, 26, .016), .004, 7)
      })
    }
  })
  function sample(build: number, windows: number, amount: number) {
    const open = ease(build, .705, pins.walls) * windows
    const angle = pi * ease(open, .005 * i, .65 + .017 * i)
    const s = sin(angle), c = cos(angle)
    // The hinge slot lets the lower leaf just clear the 50 mm sill.
    const rise = max(0, .37 * (c - 1) + .138 * s)
    upper.rotation.x = angle
    upper.position.y = .185 + rise
    lower.position.set(0, .555 + rise - .37 * c - .138 * s, -.076 - .37 * s + .138 * c)
    shade.sample(open, amount)
    if (angle > 0) {
      block(upper, 0, -.185, .076, 2 * half, .37, .151)
      block(lower, 0, -.185, -.062, 2 * half, .37, .151)
    }
    block(sill, 0, 0, 0, half * 2 + .145, .052, .227)
  }
  return { hit, pull: shade.pull, sample }
}

export const bays = [
  { at: [-.99, 0, 1.19], yaw: 0, span: .815, half: .295 },
  { at: [.99, 0, 1.19], yaw: 0, span: .815, half: .295 },
  { at: [-1.44, 0, 0], yaw: -pi / 2, span: 2.38, half: .363 },
  { at: [1.44, 0, 0], yaw: pi / 2, span: 2.38, half: .363 },
  { at: [0, 0, -1.19], yaw: pi, span: 2.88, half: .395 },
] as const

export function walls(root: Group, block: Block) {
  const light = leafLight()
  const work = bays.map(({ at, yaw, span, half }, i) => {
    const wall = pin(root, `Scarlet hurdles · ${i + 1}`, ...at, yaw)
    const side = i === 2 || i === 3
    const lifts = sequence(5, j => {
      const g = pin(wall, `Lift ${j + 1} · from the stack`)
      const seed = (i * 433 + j * 727 + 141) * 59
      carve(g, 'Woven saplings · alternating bows', skin('bark'), m => {
        if (j === 2 || j === 3) {
          hurdle(m, -span / 2, -half - .026, 0, 0, seed)
          hurdle(m, half + .026, span / 2, 0, 0, seed + 10599)
        } else hurdle(m, -span / 2, span / 2, 0, 0, seed)
      })
      return g
    })
    const opening = windowBay(wall, lifts, half, i, light.m, block)
    function sample(build: number, windows: number, blinds: number, roses: number) {
      for (const [j, g] of lifts.entries()) {
        const layer = 4 - j, first = .204 + layer * .013 + .004 * i
        const down = ease(build, first, first + .027)
        g.visible = down > 0
        const start = pins.frame + .046 * j + .008 * (4 - i)
        const u = ease(build, start, start + .063)
        // Higher courses go down first, so each lift leaves an intact
        // stack beneath it. Clear that stack before swinging upright.
        const pile = .081 + layer * .166, bed = .265 + j * .37
        const up = ease(u, .015, .484), home = ease(u, .436, .919)
        const above = mix(pile, max(pile + .312, bed + .14), up)
        const y = mix(above, bed, ease(u, .692, 1))
        // Leave the two boys either side of each post room to kneel.
        // Slide the side loads forward, then pass over the mushroom.
        const along = side ? .974 * sin(yaw) * (1 - ease(u, .21, .43)) : 0
        g.position.set(along, y + .33 * (1 - down), (side ? 2.255 : .616) * (1 - home) + .116 * (1 - down))
        g.rotation.x = -pi / 2 * (1 - ease(u, .24, .694))
        if (build < pins.walls) block(g, 0, 0, 0, span, .369, .155)
      }
      if (build >= pins.walls) block(wall, 0, 1, 0, span, 1.855, .159)
      if (roses > 0 && build >= pins.walls) block(wall, 0, .87, .118, span, 1.64, .113)
      opening.sample(build, windows, blinds)
    }
    return { opening, sample, lifts }
  })
  return {
    punches: work.map(b => b.opening.hit), pulls: work.map(b => b.opening.pull),
    lifts: work.map(b => b.lifts),
    sample(build: number, windows: number, blinds: number, roses: number, brightness: number) {
      light.glow.value = brightness
      for (const b of work) b.sample(build, windows, blinds, roses)
    },
  }
}
