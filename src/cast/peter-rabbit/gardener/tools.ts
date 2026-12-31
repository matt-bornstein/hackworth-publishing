import { Group } from 'three'
import { rigid } from '../../amontillado/loom'
import { bell, blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'

const { abs, cos, sin, sqrt, PI } = Math
const ash = 0xdcb072, heart = 0xaa713d, iron = 0x685a50, polished = 0xcbb79d, rust = 0x9c5d3b
const timber = { roughness: .74, clearcoat: .047, clearcoatRoughness: .61 }
const steel = { metalness: .61, roughness: .49, clearcoat: .07 }
const pin = (x: number, y: number, z: number): Pin => ({ p: v(x * mm, y * mm, z * mm), bind: 'head' })

/** The tool's joint is at its working end, except for the rake which
 * waves about the hand. Shaft stations are measured up its +Y axis. */
function tool(parent: Group, name: string, right: Pin, left?: Pin) {
  const root = new Group()
  root.name = name
  parent.add(root)
  const station = (name: string, at: Pin) => {
    const pivot = new Group()
    pivot.name = name
    root.add(pivot)
    pivot.position.copy(at.p)
    return pivot
  }
  return Object.assign(root, {
    right: station(`${name} · right grip`, right),
    left: left && station(`${name} · left grip`, left),
  })
}

function shaft(wood: Piece, bottom: number, top: number, grip: number, radius: number) {
  const end = (z: number) => 1 + .13 * bell(z, top - 12, 31) - .061 * bell(z, grip, 94)
  wood.patch(38, 34, (u, t) => {
    const a = tau * t, z = mix(bottom, top, u)
    const ring = cos(13 * a + 1.4 * sin(z * .006)) + .64 * cos(26 * a + 2.63 * sin(z * .0065))
    const r = radius * end(z) + .26 * ring
    const burnish = bell(z, grip, 139)
    return [pin(r * sin(a), z, r * cos(a)),
      fade(blend(ash, heart, .39 * burnish + .24 * (1 - u)), .92 + .09 * ring)]
  })
  for (const y of [bottom, top]) wood.patch(12, 12, (u, t) => {
    const { r, a } = disk(u, t), s = r * (radius * end(y) + .34)
    return [pin(s * sin(a), y + (y === top ? 3 : -1) * (1 - r * r), s * cos(a)),
      fade(heart, .94 + .17 * sin(39 * r + 2 * sin(a * 3)))]
  })
}

// Turned sockets flare above a dark crease; the rivet heads stand proud
// of both walls. The two side cheeks of the strap are separately beaten.
function socket(metal: Piece, y: number, width: number, h: number, shade = iron) {
  metal.patch(44, 16, (u, t) => {
    const a = tau * u, ring = bell(t, .121, .046) + bell(t, .93, .049)
    const r = width + 2.8 * ring + .43 * cos(5 * a + 2.4 * t)
    return [pin(r * sin(a), y + t * h, r * cos(a)), blend(shade, polished, .47 * ring + .14 * cos(9 * a))]
  })
  for (const z of [y, y + h]) {
    metal.cord(shade, 2.19, t => pin((width - 1) * sin(tau * t), z, (width - 1) * cos(tau * t)), 44)
  }
  for (const k of sides) {
    metal.stud(pin(k * width, y + .58 * h, 0), v(k), 4.84, polished, 3)
    metal.cord(rust, .73, t => pin(k * (width + .36), y + h * (.35 + .42 * t), 4.1 + .7 * sin(7 * t)), 13)
  }
}

export function dibber(parent: Group) {
  const root = tool(parent, 'Cabbage dibber', pin(0, 226, 0))
  const wood = new Piece(), ferrule = new Piece()
  shaft(wood, 87, 317, 226, 20.4)
  socket(ferrule, 85, 22, 49, 0x97704a)
  ferrule.patch(40, 31, (u, t) => {
    const a = tau * u, r = .32 + 21.2 * t ** .91 + (sin(a * 5) + .38 * sin(a * 11)) * t
    return [pin(r * sin(a), t * 89, r * cos(a)),
      blend(0x483529, 0xb1937a, ease(.22, .84, t + .07 * sin(4 * a)))]
  })
  // A turned acorn end over a slightly waisted grip and a pair of beads.
  for (const h of [157, 284]) for (let i = 0; i < 2; i++) {
    wood.cord(i ? 0xb87537 : 0xecca8b, 2.24, t =>
      pin(21.2 * sin(tau * t), h + 4 * i, 21.2 * cos(tau * t)), 39, 8)
  }
  for (let i = 0; i < 16; i++) wood.cord(0xab773e, .63, t => {
    const a = tau * i / 16 + .24 * sin(PI * t)
    return pin(19.9 * sin(a), 169 + 111 * t, 19.9 * cos(a))
  }, 19, 5)
  rigid(root, 'Dibber · turned ash timber', wood, timber)
  rigid(root, 'Dibber · earth-stained iron tip', ferrule, steel)
  return root
}

export function tipDibber(tool: Group, depth: number) {
  tool.rotation.set(-.26 - .18 * (1 - depth), .11, .1 - .085 * depth)
}

function rake(parent: Group) {
  const root = tool(parent, 'Waving rake', pin(0, 0, 0))
  const wood = new Piece(), fork = new Piece(), comb = new Piece()
  shaft(wood, -497, 991, 0, 18.9)
  socket(fork, 865, 21.4, 112)
  for (const k of sides) {
    fork.cord(iron, 7.2, t => pin(k * 143 * t, 894 + 106 * t - 14 * sin(PI * t), 1.6 * sin(PI * t)), 29, 11)
    fork.stud(pin(k * 144, 1000, -11), v(0, 0, -1), 7.3, polished, 3.7)
  }
  // Oval-backed hardwood bar. Each bent tooth has its own driven shank
  // and a peened end visible from behind the gardener.
  wood.patch(42, 28, (t, u) => {
    const a = tau * u
    return [pin(437 * (t - .5), 1002 + 14.5 * sin(a), 14.1 * cos(a)), fade(heart, 1 + .16 * sin(7 * a + 4 * t))]
  })
  for (const k of sides) wood.patch(7, 7, (u, t) => {
    const { a, r } = disk(u, t)
    return [pin(k * 218.5, 1002 + 14.5 * r * sin(a), 14.1 * r * cos(a)), heart]
  })
  for (let n = 0; n < 10; n++) {
    const x = 43 * (n - 4.5), lean = 2.4 * sin(n * 13)
    comb.patch(12, 21, (u, t) => {
      const a = tau * u, r = mix(6.1, 4.23, t) * (1 - .71 * ease(.84, 1, t))
      const h = 1002 - t ** 2 * 39 + lean * t
      return [pin(x + r * sin(a), h + r * cos(a), 6 + 105 * t + r * t * .56 * cos(a)),
        blend(fade(iron, 1 + .21 * sin(a * 5 + .7 * t)), polished, .63 * ease(.66, .98, t))]
    })
    fork.stud(pin(x, 1002, -14), v(0, 0, -1), 7.53, iron, 4.37)
    fork.cord(rust, 1.83, t => pin(x + 6.3 * cos(t * tau), 1002 + 6.3 * sin(t * tau), 14), 22)
  }
  rigid(root, 'Rake · polished timber handle and bar', wood, timber)
  rigid(root, 'Rake · Y stays and peened sockets', fork, steel)
  rigid(root, 'Rake · ten curved tines', comb, steel)
  return root
}

function sieve(parent: Group) {
  const root = tool(parent, 'Inverted garden sieve', pin(-418, 91, 0), pin(418, 91, 0))
  root.right.rotation.x = root.left!.rotation.x = PI / 2
  const stave = new Piece(), band = new Piece(), mesh = new Piece()
  // Two lapped steam-bent ash hoops. The top hoop pinches the parted
  // ends of all forty-six strands into a rebate below its rolled edge.
  const hoop = (a: number, y: number, r: number) => pin(r * sin(a), y, r * cos(a))
  const section = [[349, 3], [352, 0], [368, 0], [372, 3], [372, 122], [370, 126],
    [352, 126], [349, 122], [349, 118], [357, 115], [357, 107], [349, 105], [349, 3]]
  for (let j = 0; j < section.length - 1; j++) {
    const [r0, y0] = section[j], [r1, y1] = section[j + 1]
    const outer = abs(y1 - y0) > 60
    stave.patch(144, outer ? 17 : 1, (u, t) => {
      const a = tau * u, y = mix(y0, y1, t), r = mix(r0, r1, t)
      const ring = sin(y * .24 + 3 * sin(a * 4)) + .29 * cos(14 * a + .76 * y)
      return [hoop(a, y, r), fade(r > 361 ? ash : heart, .93 + .088 * ring)]
    })
  }
  for (const h of [12, 118]) {
    band.cord(0x945a31, 2.53, t => hoop(t * tau, h, 372.16), 148, 6)
    for (let k = 0; k < 22; k++) {
      const a = tau * (k + .5) / 22
      band.stud(hoop(a, h, 373.1), v(sin(a), 0, cos(a)), 4.21, polished, 2.71)
    }
  }
  for (const k of sides) {
    const mid = k * .465
    stave.patch(11, 17, (u, t) => {
      const a = mid + .124 * (u - .5) + .073 * t
      return [hoop(a, 4 + t * 114, 372 + 2.8 * sin(PI * u)), heart]
    })
    for (let i = 0; i < 3; i++) {
      const a = mid + (.012 + .025 * i)
      band.stud(hoop(a, 27 + 34 * i, 375), v(sin(a), 0, cos(a)), 4.9, iron, 3.4)
    }
    // Leave a thumb's width between the hoop and a bent grip rail. The
    // hands curl around solid beech, never through the rim or lattice.
    stave.cord(ash, 17.8, t => pin(k * 418, 91, 175 * (t - .5)), 11, 26)
    for (const side of sides) {
      stave.cord(heart, 16.3, t => pin(k * (418 - 68 * (1 - cos(t * PI / 2))), 91 - 13 * t,
        side * (86 + 31 * sin(t * PI / 2))), 18, 18)
      band.stud(pin(331 * k, 78, side * 117), v(-k, 0, -.29 * side), 9.8, iron, 5.8)
      band.cord(polished, 1.6, t => pin(418 * k + 17.82 * cos(tau * t),
        91 + 17.82 * sin(tau * t), side * 71), 24)
    }
  }
  // Real over-and-under weave: the two wire axes part by a diameter at
  // each crossing. No transparent disk; sunlight passes through each hole.
  const pitch = 29, radius = 2.16
  for (const side of sides) for (let n = -11; n <= 11; n++) {
    const x = n * pitch, half = sqrt(354 ** 2 - x ** 2)
    mesh.cord(side > 0 ? 0x72584a : 0x886756, radius, t => {
      const z = half * (t * 2 - 1)
      const h = 111 + side * radius * cos(PI * (z / pitch + n))
      return side > 0 ? pin(x, h, z) : pin(z, h, x)
    }, Math.ceil(9.8 * half / pitch), 7)
  }
  rigid(root, 'Sieve · bent ash timber hoops', stave, { ...timber, clearcoat: .093 })
  rigid(root, 'Sieve · rivets and bands', band, steel)
  rigid(root, 'Sieve · interlaced wire', mesh, steel)
  return root
}

function hoe(parent: Group) {
  const root = tool(parent, 'Onion hoe · cutting edge', pin(0, 1280, 0), pin(0, 916, 0))
  const wood = new Piece(), shank = new Piece(), blade = new Piece()
  shaft(wood, 196, 1473, 1280, 19.3)
  socket(shank, 176, 22.43, 132)
  for (const k of sides) {
    shank.cord(iron, 9.3, t => pin(k * mix(28, 3.6, t), 64 + 127 * t, 15 + 27 * sin(t * PI) - 14 * t), 30, 14)
    shank.stud(pin(k * 27, 63, 9), v(0, 0, -1), 8.34, polished, 5.77)
  }
  const ironwork = (x: number, t: number, k: number) => {
    const h = t * (83 - 19 * x * x) + 4.7 * x ** 4
    const edge = .37 + 3.6 * ease(0, .21, t)
    return pin(x * (98 - 13 * t * t), h, t * (21 - 2 * x * x) + k * edge)
  }
  for (const k of sides) {
    blade.patch(46, 23, (u, t) => {
      const pitting = .081 * sin(14 * u + 71 * t) + .12 * cos(157 * u - 4 * t)
      const dye = blend(polished, iron, ease(.01, .19, t + .34 * pitting))
      return [ironwork(2 * u - 1, t, k), fade(dye, 1 + pitting)]
    })
    blade.patch(1, 23, (u, t) => [ironwork(k, t, 2 * u - 1), iron])
    blade.patch(46, 1, (u, t) => [ironwork(2 * u - 1, (k + 1) / 2, t * 2 - 1), k > 0 ? iron : polished])
  }
  for (let j = 0; j < 25; j++) {
    const x = .931 * sin(j * 69)
    blade.cord(j % 3 ? iron : rust, .63, u => ironwork(x + u * .017, .13 + u * (.24 + .19 * sin(j)), -1), 7, 4)
  }
  rigid(root, 'Hoe · long ash timber handle', wood, timber)
  rigid(root, 'Hoe · split tang and socket', shank, steel)
  rigid(root, 'Hoe · sharpened draw blade', blade, steel)
  return root
}

export function implementsFor(parent: Group) {
  const tools = { dibber: dibber(parent), rake: rake(parent), hoe: hoe(parent), sieve: sieve(parent) }
  for (const item of Object.values(tools)) item.visible = false
  return tools
}
export type Implements = ReturnType<typeof implementsFor>
