// node art/amontillado/materials.mjs /tmp/poe-scans [output-directory] [--download]
// Default is offline. Keep the originals outside the public tree. See
// public/scene/amontillado/CREDITS.md for the scan ledger and scale notes.
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const scene = fileURLToPath(new URL('../../public/scene/amontillado/', import.meta.url))
const { sources } = JSON.parse(await readFile(join(scene, 'scans.json'), 'utf8'))
const download = process.argv.includes('--download')
const [cache, output = scene] = process.argv.slice(2).filter(a => a !== '--download')
if (!cache) throw Error('Supply a directory of original Poly Haven files, e.g. /tmp/poe-scans')
if (download) await mkdir(cache, { recursive: true })
await mkdir(output, { recursive: true })
sharp.cache(false)

const size = 2048
const pixels = size * size
const index = (x, y) => (x & (size - 1)) + (y & (size - 1)) * size
const byte = x => Math.max(0, Math.min(255, Math.round(x)))
const mix = (a, b, w) => a + (b - a) * w
function fade(lo, hi, v) {
  const f = Math.max(0, Math.min(1, (v - lo) / (hi - lo)))
  return f * f * (3 - 2 * f)
}
function random(seed) {
  return () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}

async function read({ url, sha256 }, rotate) {
  const path = join(cache, basename(url))
  let data, fetched = false
  try {
    data = await readFile(path)
  } catch (err) {
    if (!download || err.code !== 'ENOENT') throw err
    const res = await fetch(url)
    if (!res.ok) throw Error(`${res.status} downloading ${url}`)
    data = Buffer.from(await res.arrayBuffer())
    fetched = true
  }
  if (createHash('sha256').update(data).digest('hex') !== sha256) throw Error(`Changed scan: ${url}`)
  if (fetched) await writeFile(path, data)
  // The PNGs carry tangent vectors, not colours. In particular, don't
  // apply an embedded colour profile to a 16-bit OpenGL normal.
  return sharp(data, { ignoreIcc: true }).rotate(rotate).raw().toBuffer()
}

// The masonry is geometry. Quilt only the fired faces from the 4K survey:
// sample the red pigment at a grid of points clear of mortar, then feather
// irregular patches across all three channels in the same order on a torus.
function clay(plates) {
  const [rgb] = plates, rng = random(1846), faces = []
  for (let y = 35; y < 4060; y += 12) for (let x = 90; x < 4000; x += 37) {
    let sum = 0, low = 255
    for (let v = -27; v <= 27; v += 9) for (let u = -80; u <= 80; u += 10) {
      const i = 3 * ((y + v) * 4096 + x + u)
      const red = rgb[i] - rgb[i + 1]
      low = Math.min(low, red)
      sum += red
    }
    if (low > 19 && sum > 36 * 119) faces.push(y * 4096 + x)
  }
  const out = plates.map(() => Buffer.alloc(3 * pixels))
  const patches = []
  for (let y = 0; y < 80; y++) for (let x = 0; x < 24; x++) {
    patches.push([Math.round((x + .24 * rng()) * size / 24), Math.round((y + .2 * rng()) * size / 80), rng()])
  }
  for (const [x, y] of patches.sort((a, b) => a[2] - b[2])) {
    const center = faces[Math.floor(rng() * faces.length)]
    for (let v = -27; v <= 27; v++) for (let u = -80; u <= 80; u++) {
      const src = 3 * (center + v * 4096 + u), dst = 3 * index(x + u, y + v)
      const d = (u / 80) ** 2 + (v / 27) ** 2 + .0025 * (rgb[src + 1] - 90)
      if (d > 1) continue
      const w = out[0][dst] ? 1 - fade(.45, 1, d) : 1
      for (let p = 0; p < 3; p++) for (let c = 0; c < 3; c++) {
        out[p][dst + c] = Math.round(mix(out[p][dst + c], plates[p][src + c], w))
      }
    }
  }
  return out
}

// These six granite slabs have narrow, straight seams. Replace the
// joints with adjacent uninterrupted grains, including at the tile edges.
function granite(plates) {
  const inset = (x, n) => 1 - fade(.009, .021, Math.abs(x / size - Math.round(n * x / size) / n))
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = inset(x, 3), v = inset(y, 2)
    if (!u && !v) continue
    const a = 3 * index(x, y), b = 3 * index(x + 259, y)
    const c = 3 * index(x, y + 397), d = 3 * index(x + 259, y + 397)
    for (const p of plates) for (let i = 0; i < 3; i++) {
      p[a+i] = Math.round(mix(mix(p[a+i], p[b+i], u), mix(p[c+i], p[d+i], u), v))
    }
  }
  return plates
}

async function scan(id) {
  const source = sources[id], wood = id === 'rough_wood' || id === 'white_oak_veneer'
  const raw = []
  for (const map of [source.color, source.normal, source.arm]) raw.push(await read(map, wood ? 90 : 0))
  const [color, normal, arm] = id === 'medieval_red_brick' ? clay(raw) : id === 'granite_tile_03' ? granite(raw) : raw
  // Remove any mean slope of the whole scan. A turn of the board also
  // turns the tangent vector, clockwise in OpenGL's +Y-up frame.
  let x = 0, y = 0
  for (let i = 0; i < normal.length; i += 3) {
    x += normal[i]
    y += normal[i+1]
  }
  const cx = x / pixels, cy = y / pixels
  for (let i = 0; i < normal.length; i += 3) {
    const nx = normal[i] - cx, ny = normal[i+1] - cy
    normal[i] = byte(127.5 + (wood ? ny : nx))
    normal[i+1] = byte(127.5 + (wood ? -nx : ny))
  }
  return { color, normal, arm }
}

// Individual borings follow the grain in families. Elsewhere the same
// rounded profile cuts small, unevenly distributed pits in the cast or stone.
function pitting(kind, count) {
  const depth = new Float32Array(pixels), rng = random(1778 + count)
  const wood = kind === 'timber'
  for (let j = 0; j < count; j++) {
    const x = rng() * size, y = rng() * size
    for (let p = 0; p < 5; p++) {
      const cx = x + rng() * (wood ? 96 : 41), cy = y + rng() * (wood ? 9 : 43)
      const r = (wood ? 1.5 : .85) + rng() ** 3 * 2.7, h = r * (.58 + .7 * rng())
      for (let v = Math.floor(cy-h); v <= cy+h; v++) for (let u = Math.floor(cx-r); u <= cx+r; u++) {
        const q = index(u, v), d = ((u-cx)/r) ** 2 + ((v-cy)/h) ** 2
        depth[q] = Math.max(depth[q], 1 - fade(.06, 1, d))
      }
    }
  }
  return depth
}

// A coloured, aged finish of each scan, not a lighting bake. Work in
// display bytes for the pigment study, linear data for slopes, cavity,
// roughness and exposed iron. The dry state is always the reference.
async function finish(kind, id, companion, pits) {
  const { color, normal, arm } = await scan(id)
  const second = companion && await scan(companion)
  const fractures = kind === 'granite' && await scan('marble_rock_02')
  const depth = pitting(kind, pits)
  for (let p = 0; p < pixels; p++) {
    const i = 3 * p, x = p % size, y = Math.floor(p / size)
    let r = color[i], g = color[i+1], b = color[i+2]
    let ao = arm[i], rough = arm[i+1], metal = 0
    let nx = normal[i] - 127.5, ny = normal[i+1] - 127.5
    const nz = Math.max(32, normal[i+2] - 127.5)
    let relief = 1, extra = 0
    switch (kind) {
      case 'limestone':
        // Chalky fractures and ochre fossils on the cut face.
        rough += 26 + .35 * (168 - r)
        r += 17; g += 17; b += 17
        ao = 246 + 1.45 * (ao - 237)
        break
      case 'granite': {
        // Brittle feldspar and darker mica under a much coarser hewn relief.
        const chips = second.color[i] - 142
        // Borrow only the fracture network, not the marble colour or polish.
        const j = 3 * index(x + 382, y + 746)
        const split = 1 - fade(78, 151, fractures.color[j+1])
        r = 143 + (r - 99) * 1.1 + .47 * chips - 63 * split
        g = 140 + (g - 90) * 1.2 + .48 * chips - 66 * split
        b = 136 + (b - 81) * 1.3 + .51 * chips - 67 * split
        rough = 174 + (rough - 229) * 2 + second.arm[i+1] - 132 + .63 * (140 - r)
        ao += .63 * (second.arm[i] - 195) - .6 * (255 - fractures.arm[j])
        const scale = (.18 + .62 * split) * nz / Math.max(32, fractures.normal[j+2] - 127.5)
        nx += scale * (fractures.normal[j] - 127.5)
        ny += scale * (fractures.normal[j+1] - 127.5)
        extra = .78
        break
      }
      case 'brick': {
        // Sandy inclusions speckling the oxide-rich clay.
        const grit = second.color[i] - 142
        rough += -34 + (138 - r) * .6 + .36 * (second.arm[i+1] - 132)
        r += 31 + .41 * grit; g += 23 + .53 * grit; b += 23 + .64 * grit
        ao = 233 + 1.24 * (ao - 225) + .36 * (second.arm[i] - 195)
        extra = .38
        break
      }
      case 'plaster': {
        // Flecks of gritty undercoat show through the thin limewash.
        const loss = .16 + .4 * (1 - fade(88, 125, g))
        const grit = loss * (second.color[i] - 142)
        ao = 242 + 2 * (ao - 255) + loss * (second.arm[i] - 195)
        rough += -21 + .84 * (125 - g) + grit
        r += 73 + grit; g += 72 + grit; b += 60 + grit
        relief = 1.8
        extra = loss
        break
      }
      case 'timber': {
        // White oak, checked down to the darker, more absorbent wood.
        const grain = second.color[i] - 144
        const split = 1 - fade(97, 193, ao)
        r = 165 + .76 * (r - 106) + grain - 30 * split
        g = 132 + .72 * (g - 98) + grain - 25 * split
        b = 96 + .68 * (b - 87) + grain - 18 * split
        rough += 12 + .74 * (second.arm[i+1] - 187) + 55 * split + .47 * (151 - r)
        ao += 29 + .45 * (second.arm[i] - 248)
        relief = .67 + .32 * split
        extra = .79
        break
      }
      case 'paving':
        // Worn, cooler stone with a satin polish on the high points.
        rough += 19 + .58 * (195 - ao) + .39 * (117 - r)
        r += 17; g += 23; b += 28
        ao += 36
        break
      case 'iron': {
        // Exposed, burnished edges are conductors. The ferric oxide
        // left inside the pits must have diffuse colour instead.
        const oxide = fade(93, 128, r + .86 * (239 - ao) + .33 * (rough - 198))
        metal = 245 * (1 - oxide)
        const bare = 173 + .93 * (r - 98) + .55 * (ao - 239)
        r = mix(bare, r, oxide)
        g = mix(bare - 1, g, oxide)
        b = mix(bare - 4, b, oxide)
        rough = mix(109, 208, oxide) + .67 * (rough - 198)
        ao = 240 + 1.43 * (ao - 239)
        relief = 1.4
        break
      }
      case 'marble': {
        const vein = 1 - fade(73, 179, g)
        r += 16; g += 25; b += 34
        rough = 67 + (rough - 241) * 2 + 115 * vein
        relief = .32 + .51 * vein
        break
      }
    }
    const hole = depth[p], shade = 1 - hole * (kind === 'timber' ? .83 : .48)
    color[i] = byte(r * shade)
    color[i+1] = byte(g * shade)
    color[i+2] = byte(b * shade)
    arm[i] = byte(ao * (1 - .71 * hole))
    arm[i+1] = byte(rough + 37 * hole)
    arm[i+2] = byte(metal * (1 - hole))
    nx *= relief / nz
    ny *= relief / nz
    if (extra) {
      const scale = extra / Math.max(32, second.normal[i+2] - 127.5)
      nx += (second.normal[i] - 127.5) * scale
      ny += (second.normal[i+1] - 127.5) * scale
    }
    // OpenGL V increases toward the top of the source image.
    nx += .95 * (depth[index(x+1,y)] - depth[index(x-1,y)])
    ny += .95 * (depth[index(x,y-1)] - depth[index(x,y+1)])
    const length = 127.5 / Math.sqrt(nx*nx + ny*ny + 1)
    normal[i] = byte(127.5 + nx * length)
    normal[i+1] = byte(127.5 + ny * length)
    normal[i+2] = byte(127.5 + length)
  }
  return [color, normal, arm]
}

// libwebp's 2x2 chroma filter can't see the opposite edge. Bring the
// two outer rows and columns together before it subsamples them.
function edges(data, side) {
  function meet(a, b, w) {
    for (let i = 0; i < 3; i++) {
      const x = data[a+i], y = data[b+i]
      data[a+i] = Math.round(mix(x, y, w))
      data[b+i] = Math.round(mix(y, x, w))
    }
  }
  for (let i = 0; i < side; i++) {
    for (let j = 0; j < 2; j++) {
      meet(3 * (i * side + j), 3 * (i * side + side - 1 - j), j ? .25 : .5)
      meet(3 * (i + side * j), 3 * (i + side * (side - 1 - j)), j ? .25 : .5)
    }
  }
}

// Budget detail by visibility at arm's length. ARM has much less spatial
// bandwidth; preserve the high-frequency grit in the vector and pigment.
const recipes = {
  limestone: ['rock_boulder_dry', null, 1237, 2048],
  brick: ['medieval_red_brick', 'rock_08', 1867, 2048],
  granite: ['granite_tile_03', 'rock_08', 879, 2048],
  timber: ['rough_wood', 'white_oak_veneer', 68, 2048],
  plaster: ['plastered_wall_03', 'rock_08', 337, 1536],
  paving: ['rock_01', null, 891, 1536],
  iron: ['rust_coarse_01', null, 265, 1536],
  marble: ['marble_rock_02', null, 81, 1536],
}
const encoded = new Map()
let total = 0
for (const [kind, [id, companion, pits, side]] of Object.entries(recipes)) {
  const buffers = await finish(kind, id, companion, pits)
  for (const [i, suffix] of ['', '-n', '-arm'].entries()) {
    const name = `${kind}${suffix}.webp`
    const width = i === 2 ? side - 512 : side
    const data = width === size ? buffers[i] : await sharp(buffers[i], { raw: { channels: 3, width: size, height: size } })
      .resize(width).raw().toBuffer()
    edges(data, width)
    const webp = await sharp(data, { raw: { channels: 3, width, height: width } })
      .webp({ quality: [81, 84, 79][i], effort: 6, smartSubsample: true })
      .toBuffer()
    console.log(`${name}: ${width}² · ${webp.length}`)
    total += webp.length
    encoded.set(name, webp)
  }
}
console.log(`WebPs: ${total} bytes`)
if (total >= 14_000_000) throw Error('Over the Amontillado media allowance')
for (const [name, webp] of encoded) await writeFile(join(output, name), webp)
