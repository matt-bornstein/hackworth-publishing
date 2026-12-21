import * as T from 'three'
import { Vector3 as V } from 'three'
import { material, mesh, metal, random, texture, turned } from '../workshop'
import { Growth, leaves, levels, plant, radial, spiral, turn } from './growth'
import { leaf, pleated } from './lamina'

// Radius, elevation, depth of carving. The flutes run continuously around
// the swell of the vessel, dying away at the fillets and the rolled lip.
function carved(g: Growth, profile: number[][], lobes: number, steps: number, plinth = false) {
  profile.forEach(([r, y, depth = 0], i) => {
    for (let j = 0; j <= steps; j++) {
      const a = j * turn / steps
      const square = plinth && y < .12 ? (Math.sin(a) ** 16 + Math.cos(a) ** 16) ** (-1 / 16) : 1
      const phase = a * lobes + y * (plinth ? 4 : 9)
      const scallop = ((1 + Math.cos(phase)) * .5) ** .41
      const radius = r * square + depth * (scallop - .5)
      const gain = (depth ? .72 + .36 * scallop : 1) * (i >= profile.length - 2 ? .51 : 1)
      g.point(radial(a, radius, y), 0xffffff, gain, 3 * j / steps, y * 1.32)
    }
    if (i) g.row(steps + 1, true)
  })
}

function krater(detail: boolean) {
  const vessel = new Growth()
  carved(vessel, [
    [.35, 0], [.369, .019], [.369, .081], [.347, .102], [.327, .108], [.326, .116],
    [.309, .121], [.311, .133], [.309, .159], [.288, .168], [.276, .168], [.277, .185],
    [.248, .203, .012], [.204, .236, .024], [.169, .301, .013], [.163, .327],
    [.169, .338], [.207, .34], [.228, .354], [.229, .373], [.219, .388], [.193, .393],
    [.19, .411], [.202, .421], [.217, .436], [.228, .469], [.274, .505, .012],
    [.349, .547, .028], [.403, .601, .042], [.433, .661, .046], [.444, .726, .046],
    [.447, .771, .038], [.454, .788, .018], [.455, .797], [.464, .799], [.466, .81],
    [.456, .82], [.455, .844], [.482, .849], [.494, .86], [.497, .88], [.489, .899],
    [.466, .91], [.429, .91], [.42, .896], [.411, .825], [.366, .78],
  ], 20, detail ? 120 : 40, true)
  // Opposing scroll handles run from the calyx into the lip.
  for (const side of [-1, 1]) {
    const path = [[.373,.607],[.413,.632],[.469,.65],[.526,.688],[.556,.749],[.555,.817],
      [.536,.858],[.508,.872],[.478,.87],[.458,.845]].map(([r, y]) => new V(side * r, y, 0))
    vessel.sweep(path, [.053,.052,.04,.034,.029,.032,.037,.041,.043,.033], detail ? 12 : 6, 0xfff6e8, .036)
  }
  return vessel.finish('Limestone krater • scrolls, gadroons and mouldings')
}

function trailing(detail: boolean) {
  const rand = random(757)
  const g = new Growth(p => Math.abs(.91 - p.y) * .046)
  for (let i = 0; i < 45; i++) {
    const a = i * spiral
    const base = radial(a, .147 + .121 * rand(), .864)
    const delta = radial(a, .281 + .169 * rand(), .073 + .19 * rand())
    const width = .036 + .051 * rand(), arch = .113 + .125 * rand()
    const color = [0x6c9333, 0xabbb66, 0x416d3f][i % 3], tile = i % 2 ? 2 : 3
    if (detail) pleated(g, base, delta, width, arch, color, tile, .95 * Math.sin(a))
    else g.blade(base, delta, width, arch, color, 2, tile, .95 * Math.sin(a))
  }
  for (let i = 0; i < 12; i++) {
    const a = i * spiral, n = 5 + i % 6
    const path = [radial(a, .304, .858), radial(a, .444, .983), radial(a, .521, .939)]
    for (let j = 0; j < n; j++) {
      const b = a + .17 * Math.sin(.71 * j)
      const p = radial(b, .532 + .047 * Math.sin(i + j * .75), .89 - .061 * j)
      path.push(p)
      for (const s of [-1, 1]) {
        const tip = radial(b + 1.07 * s, .073 + .037 * Math.sin(a), -.079 + .045 * Math.sin(j))
        const green = (j + i) % 3 ? 0x39713c : 0x779849
        if (detail) {
          const node = p.clone().add(radial(b + 1.07 * s, .022, .006))
          g.sweep([p, node], [.003, .0014], 4, 0x8d903d)
          leaf(g, 'vine', node, tip, .044, green, a + j * s)
        } else g.blade(p, tip, .038, .021, green, 1, 0, -.72 * s)
      }
    }
    g.sweep(path, path.map((_, j) => .006 - .004 * j / path.length), detail ? 5 : 3, 0x5c6c2d)
  }
  return g.finish('Trailing vines and variegated hostas')
}

function kentia(detail: boolean) {
  const g = new Growth(p => .02 * Math.max(p.y - .5, 0) ** 1.35)
  const rand = random(9311)
  for (let i = 0; i < 19; i++) {
    const age = i / 18, a = i * spiral + .21 * rand()
    const height = 1.76 - 1.44 * age ** 1.41 + .15 * rand()
    const reach = .132 + .496 * age + .081 * rand()
    const spine = Array.from({ length: 29 }, (_, j) => {
      const t = j / 28
      const p = radial(a + .096 * Math.sin(5 * t), .045 + reach * t ** 1.67,
        .465 + height * t + (.137 + .411 * age) * Math.sin(Math.PI * t))
      p.z += .262 * t // mature fronds lean into the open room
      return p
    })
    const base = 0x90913f
    g.sweep(spine, spine.map((_, j) => .019 - .017 * j / 28), detail ? 6 : 3, base)
    g.sweep(spine.slice(0, 5), [.032, .029, .028, .021, .012], 6, i % 2 ? 0x917046 : 0x6d5d2f)
    // Pinnae are attached to the rachis in ranks; the long lower leaflets
    // hang forward, the upper ones follow the narrowing tip of the frond.
    for (let j = 10; j <= 28; j++) {
      const t = (j - 10) / 18, arc = Math.sin(Math.PI * t)
      const tangent = spine[j].clone().sub(spine[j - 1]).normalize()
      for (const s of [-1, 1]) {
        const span = (.142 + .127 * arc + .051 * rand()) * (1 - .81 * t ** 3)
        const tip = radial(a + s * 1.47, span, -.058 - age * span * .73 - .044 * rand())
        tip.addScaledVector(tangent, .093 + .089 * t)
        if (!detail && j % 2) continue
        const color = new T.Color([0x608b3f, 0x679947, 0x488442, 0x739536][(i + j) % 4]).multiplyScalar(1.16 - .43 * age)
        if (detail) pleated(g, spine[j], tip, .014 + .006 * arc, .038 + .028 * arc, color, 2, .78 * s)
        else g.blade(spine[j], tip, .023 + .006 * arc, .038 + .028 * arc, color, 2, 2, .78 * s)
      }
    }
  }
  return g.finish('Kentia palm • arching pinnate fronds')
}

const porcelain = new Growth()
carved(porcelain, [
  [.089,0], [.094,.006], [.094,.018], [.083,.027], [.057,.033], [.052,.052], [.071,.078,.004],
  [.102,.114,.009], [.109,.147,.009], [.105,.181,.009], [.09,.219,.008], [.065,.256,.004],
  [.058,.279], [.062,.299], [.075,.31], [.076,.318], [.071,.323], [.062,.323], [.05,.296], [.049,.26],
], 16, 80)
const vaseShape = porcelain.finish('Celadon vase')

const pot = new Growth()
carved(pot, [
  [.207,0], [.228,.014], [.23,.037], [.216,.052], [.209,.067], [.235,.093,.009], [.28,.157,.018],
  [.309,.262,.021], [.316,.346,.018], [.307,.412,.012], [.307,.428], [.326,.441], [.333,.46],
  [.332,.484], [.323,.502], [.291,.503], [.283,.487], [.279,.431], [.249,.384],
], 24, 120)
const cachepot = pot.finish('Glazed jardinière')

function gold(g: T.Group, r: number, y: number, d: number) {
  turned(g, metal(0xcb9a4b, .29), [[r - d, y - d], [r, y - d], [r + .37 * d, y],
    [r, y + d], [r - d, y + d]], 0, 0, 0, 56)
}

function fill(g: T.Group, r: number, y: number) {
  const earth = material('pot:soil', () => new T.MeshStandardMaterial({ map: texture('bark'), color: 0x785b49 }))
  turned(g, earth, [[r, y], [.86 * r, y + .023], [.002, y + .032]], 0, 0, 0, 56)
}

export function vase(g: T.Group) {
  const glaze = material('pot:celadon', () => new T.MeshStandardMaterial({
    color: 0x93bbb5, roughness: .24, vertexColors: true, metalness: .084,
  }))
  mesh(g, vaseShape, glaze, 0, 0, 0)
  gold(g, .094, .011, .003)
  gold(g, .059, .277, .002)
  gold(g, .076, .316, .003)
}

const gardenUrns = [krater(true), krater(false)]
const spillers = [trailing(true), trailing(false)]
export function planter(g: T.Group) {
  const stone = material('pot:limestone', () => new T.MeshStandardMaterial({
    vertexColors: true, map: texture('stone'), normalMap: texture('stone-n', true),
    normalScale: new T.Vector2(.46, .46), roughness: .81,
  }))
  fill(g, .427, .855)
  levels(g, 0, 0, 8.4).forEach((part, lod) => {
    plant(part, gardenUrns[lod], stone)
    plant(part, spillers[lod], leaves())
  })
}

const palms = [kentia(true), kentia(false)]
export function parlorPalm(g: T.Group) {
  const glaze = material('pot:jade', () => new T.MeshStandardMaterial({
    vertexColors: true, roughness: .33, metalness: .14, color: 0x375951,
  }))
  mesh(g, cachepot, glaze, 0, 0, 0)
  gold(g, .232, .028, .009)
  gold(g, .312, .422, .006)
  gold(g, .33, .494, .01)
  fill(g, .29, .461)
  levels(g, 0, 0, 7.6).forEach((part, lod) => plant(part, palms[lod], leaves()))
}
