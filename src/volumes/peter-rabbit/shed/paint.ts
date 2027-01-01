import {
  Color, DataTexture, DoubleSide, Euler, InstancedMesh, LinearFilter, LinearMipmapLinearFilter, Matrix4,
  MeshStandardMaterial, RepeatWrapping, SRGBColorSpace, Vector3, type Group, type Object3D,
} from 'three'
import { paint, type Paint } from '../../../furniture/finishes'
import { Workshop, tau, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, material, random } from '../../../world/workshop'

export const zero: P = [0, 0, 0]
export const floor = .016
export const timber = (color: number) => paint('veneer', color)
export const clay = (color: number) => paint('alabaster', color)
export const dye = (color: number) => paint('satin', color)
export const leaf = (color: number) => paint('enamel', color)
export const zinc = (color: number) => paint('lacquer', color)
export const oak = timber(0xae8861), ash = timber(0xe7b97d), endgrain = timber(0x896749)
export const sage = timber(0xb5bcb0), blue = timber(0x809ba3), milk = timber(0xffefd2)
export const ink = dye(0x624835), straw = dye(0xd7aa54), paper = dye(0xffefd0), loam = clay(0x78523c)
export const linen = paint('batiste', 0xe4c995), twine = paint('batiste', 0xb99157)
export const iron = paint('metal', 0x675d4d), brass = paint('metal', 0xd6a159)
export const terracotta = clay(0xda8257), biscuit = clay(0xf6b48b)

// Scumbled dry brush in the board's long direction, blooms of ochre on
// earthenware, and pale, cloudy oxidation on the zinc. Put the transparent
// watercolour washes *under* the library's close-range engraved relief.
type Wash = 'timber' | 'clay' | 'zinc'
const tiles = new Map<Wash, Uint8Array>()
const n = 256
function stain(kind: Wash) {
  const rand = random(1902)
  const dots = new Uint8ClampedArray(n * n * 4)
  const field = Float32Array.from({ length: n * n }, () => rand() - .5)
  function brush(x: number, y: number, w: number, h = w) {
    x *= w
    y *= h
    const i = Math.floor(x), j = Math.floor(y)
    const at = (u: number, v: number) => field[(u & (w - 1)) + n * (v & (h - 1))]
    const row = (v: number) => at(i, v) * (i + 1 - x) + at(i + 1, v) * (x - i)
    return row(j) * (j + 1 - y) + row(j + 1) * (y - j)
  }
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const u = x / n, v = y / n, index = 4 * (y * n + x)
    const puddle = brush(u, v, 4) + .5 * brush(u, v, 16) + .15 * brush(u, v, 64)
    const grain = v + .04 * brush(u, v, 4, 8) + .012 * Math.sin(tau * u)
    const streak = brush(u, grain, 8, 128) - .5 * Math.sin(grain * tau * 24) ** 12
    const edge = Math.exp(-930 * (puddle - .24) ** 2)
    const dry = kind === 'timber' ? 36 * streak : kind === 'zinc' ? 10 * streak : 19 * brush(u, v, 64)
    const tone = 237 + dry + 34 * puddle - 12 * edge + 13 * field[y * n + x]
    dots[index] = tone + (kind === 'zinc' ? -9 : 6) * puddle
    dots[index + 1] = tone
    dots[index + 2] = tone - 24 * puddle
    dots[index + 3] = 255
  }
  return new Uint8Array(dots.buffer)
}

function wash(kind: Wash) {
  // Keep the dry print, not a texture owned by a previous production.
  if (!tiles.has(kind)) tiles.set(kind, stain(kind))
  const map = new DataTexture(tiles.get(kind)!, n, n)
  map.name = `Potting shed · ${kind} washes`
  map.colorSpace = SRGBColorSpace
  map.wrapS = map.wrapT = RepeatWrapping
  map.minFilter = LinearMipmapLinearFilter
  map.magFilter = LinearFilter
  map.anisotropy = 8
  map.generateMipmaps = map.needsUpdate = true
  return map
}

function finish(id: Paint['finish']) {
  return material(`Potting shed · ${id}`, () => {
    const m = new MeshStandardMaterial({ vertexColors: true, roughness: .78, name: `Potting shed · ${id}` })
    if (id === 'veneer') m.map = wash('timber')
    if (id === 'alabaster') m.map = wash('clay')
    if (id === 'metal') Object.assign(m, { metalness: .55, roughness: .48 })
    if (id === 'lacquer') Object.assign(m, { metalness: .24, roughness: .41, map: wash('zinc') })
    if (id === 'enamel') Object.assign(m, { name: 'plant-veins', side: DoubleSide })
    if (id === 'satin' || id === 'batiste') m.side = DoubleSide
    if (id === 'glass') Object.assign(m, {
      transparent: true, opacity: .19, depthWrite: false, metalness: .36, roughness: .12, side: DoubleSide,
    })
    if (m.map) {
      m.bumpMap = m.map
      m.bumpScale = id === 'veneer' ? .006 : .002
    }
    return m
  }) as MeshStandardMaterial
}

export function frame(position: P, yaw = 0, scale: number | P = 1, pitch = 0, roll = 0) {
  const size = typeof scale === 'number' ? new Vector3().setScalar(scale) : new Vector3(...scale)
  return new Matrix4().makeRotationFromEuler(new Euler(pitch, yaw, roll, 'YXZ')).scale(size).setPosition(...position)
}

/** One indexed drawing per finish. Repeated courses, runners, blooms
 * and straw keep the same buffers but take a slightly different stain. */
export function draw(parent: Object3D, name: string, build: (m: Workshop) => void, copies?: Matrix4[]) {
  const m = new Workshop()
  build(m)
  for (const [id, data] of m.batches) {
    const master = data.mesh('satin')
    master.material = finish(id)
    const mesh = copies ? new InstancedMesh(master.geometry, master.material, copies.length) : master
    if (copies && mesh instanceof InstancedMesh) {
      const rand = random(14838)
      copies.forEach((matrix, i) => {
        mesh.setMatrixAt(i, matrix)
        const tint = .84 + rand() * .31
        mesh.setColorAt(i, new Color(tint, .08 + .92 * tint, .23 + .77 * tint))
      })
    }
    mesh.name = mesh.geometry.name = name
    mesh.castShadow = mesh.receiveShadow = !master.material.transparent
    parent.add(mesh)
  }
}

export function arrangement(s: Stage, name: string, x: number, z: number, w: number, d: number, yaw = 0) {
  const u = Math.abs(Math.sin(yaw)), v = Math.abs(Math.cos(yaw))
  if (w && d) s.block(x, z, v * w + u * d, u * w + v * d)
  const place = group(s.fixed, x, floor, z, yaw), drawing = group(place)
  place.name = drawing.name = name
  return drawing
}

export function joint(parent: Group, name: string) {
  const g = group(parent)
  g.name = name
  return g
}
