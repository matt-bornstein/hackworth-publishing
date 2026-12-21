// node art/peter-pan/materials.mjs /tmp/barrie-scans [output-directory] [--download]
// A press tool, never part of the build. Keep the original plates off the shelf.
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const scene = fileURLToPath(new URL('../../public/scene/peter-pan/', import.meta.url))
const { sources } = JSON.parse(await readFile(join(scene, 'scans.json'), 'utf8'))
const download = process.argv.includes('--download')
const [cache, output = scene] = process.argv.slice(2).filter(a => a !== '--download')
if (!cache) throw Error('Supply the directory of original Poly Haven files, e.g. /tmp/barrie-scans')
if (download) await mkdir(cache, { recursive: true })
await mkdir(output, { recursive: true })
sharp.cache(false)

const size = 2048
const pixels = size * size
const at = (x, y) => 3 * ((x & (size - 1)) + (y & (size - 1)) * size)
const byte = n => Math.max(0, Math.min(255, Math.round(n)))
const mix = (a, b, f) => a + (b - a) * f
function fade(a, b, n) {
  const f = Math.min(1, Math.max(0, (n - a) / (b - a)))
  return f * f * (3 - 2 * f)
}

async function read({ url, sha256 }, turn, mono = false) {
  const path = join(cache, basename(url))
  let data, fetched = false
  try {
    data = await readFile(path)
  } catch (err) {
    if (!download || err.code !== 'ENOENT') throw err
    const response = await fetch(url, { headers: { 'User-Agent': 'Hackworth Publishing - Peter Pan art study' } })
    if (!response.ok) throw Error(`${response.status} downloading ${url}`)
    data = Buffer.from(await response.arrayBuffer())
    fetched = true
  }
  if (createHash('sha256').update(data).digest('hex') !== sha256) throw Error(`Changed scan: ${url}`)
  if (fetched) await writeFile(path, data)
  // The linen roll is four pixels taller than wide. Resample, don't crop its
  // repeat. Remove spare alpha planes and ignore profiles on vector data.
  const image = sharp(data, { ignoreIcc: true }).removeAlpha().rotate(turn).resize(size, size, { fit: 'fill' })
  return (mono ? image.extractChannel(0) : image).raw().toBuffer()
}

// The set has individual deck boards. Replace each photographed joint with
// uninterrupted fibres taken from the middle of the neighbouring board.
function splice(plates, joints, radius) {
  for (const y of joints) for (let v = -radius; v <= radius; v++) {
    const w = 1 - fade(.48 * radius, radius, Math.abs(v))
    for (let x = 0; x < size; x++) {
      const a = at(x, y + v), b = at(x + 673, y + v + 3 * radius)
      for (const plate of plates) for (let c = 0; c < 3; c++) {
        plate[a+c] = Math.round(mix(plate[a+c], plate[b+c], w))
      }
    }
  }
}

// Lift intact colonies from wooden boards and unbroken slate faces from a
// tiled roof. Reject patches crossing a seam in the occlusion survey, then
// overlap the surviving patches on a torus. Never move a channel separately.
function quilt(plates, rx, ry, threshold) {
  let seed = 1911
  const random = () => ((seed = Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const [, , arm] = plates, samples = [], jobs = []
  for (let y = ry; y < size-ry; y += 8) {
    candidate: for (let x = rx; x < size-rx; x += 11) {
      for (let v = -ry; v <= ry; v += 3) for (let u = -rx; u <= rx; u += 3) {
        if (arm[at(x+u, y+v)] < threshold) continue candidate
      }
      samples.push(at(x,y))
    }
  }
  if (samples.length < 100) throw Error('Too few clear faces')
  const across = Math.ceil(size / rx), down = Math.ceil(size / ry)
  for (let y = 0; y < down; y++) for (let x = 0; x < across; x++) {
    jobs.push([Math.round((x + .24 * random()) * size / across), Math.round((y + .24 * random()) * size / down), random()])
  }
  const out = plates.map(() => Buffer.alloc(pixels * 3))
  for (const [x,y] of jobs.sort((a,b) => a[2]-b[2])) {
    const center = samples[Math.floor(random() * samples.length)]
    for (let v = -ry; v <= ry; v++) for (let u = -rx; u <= rx; u++) {
      const d = (u / rx) ** 2 + (v / ry) ** 2
      if (d >= 1) continue
      const src = center + 3 * (v * size + u), dst = at(x+u, y+v)
      const w = out[1][dst+2] ? 1 - fade(.26, 1, d) : 1
      for (let p = 0; p < 3; p++) for (let c = 0; c < 3; c++) {
        out[p][dst+c] = Math.round(mix(out[p][dst+c], plates[p][src+c], w))
      }
    }
  }
  return out
}

async function scan(id) {
  const source = sources[id], turn = id === 'brown_planks_03' ? 90 : 0
  let color = await read(source.color, turn)
  let normal = await read(source.normal, turn)
  let arm = await read(source.arm, turn)
  const height = await read(source.height, turn, true)
  // All eight stocks are dielectrics. Borrow blue for measured height while
  // cutting the faces and put metallic fraction (zero) back before encoding.
  for (let p = 0; p < pixels; p++) arm[3*p+2] = height[p]
  const plates = [color, normal, arm]
  if (id === 'brown_planks_03') splice(plates, [1,251,496,716,940,1149,1357,1588,1809], 33)
  if (id === 'oak_wood_planks') splice(plates, [168,320,475,631,792,953,1127,1291,1429,1571,1726,1910,2044], 18)
  if (id === 'moss_wood') [color, normal, arm] = quilt(plates, 74, 61, 170)
  if (id === 'roof_slates_03') [color, normal, arm] = quilt(plates, 32, 15, 175)
  // Remove the mean tilt of each scan and turn the tangent vectors clockwise
  // with the plank (OpenGL's positive V axis points up in the image).
  let x = 0, y = 0
  for (let i = 0; i < normal.length; i += 3) {
    if (turn) {
      const u = normal[i]
      normal[i] = normal[i+1]
      normal[i+1] = 255 - u
    }
    x += normal[i]
    y += normal[i+1]
  }
  return { color, normal, arm, cx: x / pixels, cy: y / pixels }
}

// Grade pigment as sRGB. Combine measured relief as *slopes*, not colours:
// warm, reflective crests and absorbent recesses belong to the same surface.
async function finish(kind, id, companion) {
  const first = await scan(id)
  const second = companion ? await scan(companion) : first
  const { color, normal, arm } = first
  for (let i = 0; i < color.length; i += 3) {
    let r = color[i], g = color[i+1], b = color[i+2]
    let ao = arm[i], rough = arm[i+1], relief = 1, extra = 0
    const h = arm[i+2], sr = second.color[i], sg = second.color[i+1], sb = second.color[i+2]
    const sa = second.arm[i], secondRough = second.arm[i+1], sh = second.arm[i+2]
    switch (kind) {
      case 'bark': {
        // Lichen on the raised plates, resin-dark furrows between them.
        const lichen = fade(-2, 22, g-r + .13 * (h-67))
        const crease = 1 - fade(38, 124, ao)
        r += 19 - 16 * crease; g += 11 + 13 * lichen - 10 * crease; b += 9 + 5 * lichen
        ao = 220 + .58 * (ao-150) + .19 * (h-67)
        rough = 192 + 1.19 * (rough-230) + 25 * crease - .29 * (h-67)
        relief = .69 + .24 * crease
        break
      }
      case 'earth': {
        // Only the highest fallen leaf fragments break the trampled path.
        const litter = .32 + .68 * fade(61, 116, sr + .46 * (sh-147))
        r = mix(r+9, 1.07*sr+41, litter)
        g = mix(g+7, 1.14*sg+30, litter)
        b = mix(b+9, 1.19*sb+26, litter)
        ao = 223 + mix(.78*(ao-195), 1.14*(sa-213), litter) + .27*(h-87)
        rough = 203 + .8*(rough-238) + 1.6*(secondRough-234) - .61*(sh-147) - 16*litter
        relief = .64 - .41*litter
        extra = .17 + .52*litter
        break
      }
      case 'moss': {
        // Ochre stems poke through the soft new green tips.
        const stem = fade(26, 72, r-g) * fade(89, 147, h)
        const cushion = 1 - .78 * stem
        r = mix(.83*r, .66*sr + .26*g, cushion)
        g = mix(.83*g, .74*sg + .34*g, cushion)
        b = mix(.81*b, .62*sb + .26*b + 16, cushion)
        ao = 218 + .44*(ao-153) + .81*(sa-218) + .23*(sh-210)
        rough = 211 + .78*(rough-238) + 1.47*(secondRough-131) - .3*(h-108)
        relief = .31 + .22*stem
        extra = 1.29*cushion
        break
      }
      case 'sand': {
        // Bleached shell grit in a finer, compacted tidal bed.
        const shell = fade(113, 158, r + .3*(h-97))
        r = 202 + .68*(r-94) + .43*(sr-92)
        g = 178 + .73*(g-84) + .47*(sg-85)
        b = 140 + .86*(b-64) + .51*(sb-69)
        ao = 234 + .55*(ao-190) + .74*(sa-239) + .3*(sh-129)
        rough = 193 + 1.6*(rough-205) + .84*(secondRough-233) - .36*(h-97) - 26*shell
        relief = .52 + .33*shell
        extra = 1.3
        break
      }
      case 'reef': {
        // Cream and rose coral on a darker sea rock; deep borings weather
        // more slowly than the exposed ridges scoured by the water.
        const pore = 1 - fade(82, 162, sa + .31*(sh-129))
        r = 173 + .67*(r-150) + .33*(sr-113) - 41*pore
        g = 146 + .72*(g-120) + .35*(sg-96) - 26*pore
        b = 124 + .83*(b-88) + .36*(sb-78) - 11*pore
        ao = 227 + .68*(ao-90) + .4*(sa-172) - 49*pore
        rough = 173 + .57*(rough-195) + .54*(secondRough-134) - .43*(h-116) + 26*pore
        relief = .61
        extra = .43 + .48*pore
        break
      }
      case 'plank': {
        // Expose grey checked wood through the honey-coloured oak.
        const check = 1 - fade(191, 233, sh + .38*(sa-224))
        r = 161 + .82*(r-162) + .64*(sr-111) - 24*check
        g = 129 + .93*(g-118) + .63*(sg-103) - 15*check
        b = 99 + (b-84) + .61*(sb-93) - 8*check
        ao = 235 + .87*(ao-241) + .91*(sa-224) + .49*(h-121) - 29*check
        rough = 156 + .81*(rough-113) + .92*(secondRough-132) + 31*check
        relief = 3.3
        extra = 1.38 + .32*check
        break
      }
      case 'linen': {
        // Wash out the blue dye. Preserve slubs and individual crossings,
        // with soft highlights on the raised warp of the nursery sheets.
        const fibre = .23*(r-145) + .37*(g-171) + .22*(b-205) + .22*(h-111)
        r = 224 + fibre
        g = 219 + fibre
        b = 207 + fibre
        ao = 223 + .64*(ao-197) + .17*(h-111)
        rough = 202 + .7*(rough-168) - .33*(h-111)
        relief = 1.57
        break
      }
      case 'slate': {
        // Cool London roofing slate split along the rock's bedding plane.
        const split = 1 - fade(103, 216, ao)
        r = 84 + 1.12*(r-58) + .39*(sr-113) - 15*split
        g = 95 + 1.27*(g-52) + .42*(sg-111) - 16*split
        b = 110 + 1.43*(b-44) + .45*(sb-104) - 17*split
        ao = 231 + .74*(ao-231) + .73*(sa-222) + .17*(h-153)
        rough = 134 + 1.56*(rough-210) + .58*(secondRough-128) + 47*split - .4*(sh-95)
        relief = .54 + .3*split
        extra = .97
        break
      }
    }
    color[i] = byte(r)
    color[i+1] = byte(g)
    color[i+2] = byte(b)
    arm[i] = byte(ao)
    arm[i+1] = byte(rough)
    arm[i+2] = 0
    const a = relief / Math.max(37, normal[i+2] - 127.5)
    const c = extra / Math.max(37, second.normal[i+2] - 127.5)
    const x = a*(normal[i]-first.cx) + c*(second.normal[i]-second.cx)
    const y = a*(normal[i+1]-first.cy) + c*(second.normal[i+1]-second.cy)
    const scale = 127.5 / Math.sqrt(1 + x*x + y*y)
    normal[i] = byte(127.5 + scale*x)
    normal[i+1] = byte(127.5 + scale*y)
    normal[i+2] = byte(127.5 + scale)
  }
  return [color, normal, arm]
}

// WebP subsamples chroma in 2×2 blocks without wrapping across tile edges.
function edges(data, side) {
  function match(a, b, w) {
    for (let c = 0; c < 3; c++) {
      const u = data[a+c], v = data[b+c]
      data[a+c] = Math.round(mix(u, v, w))
      data[b+c] = Math.round(mix(v, u, w))
    }
  }
  for (let i = 0; i < side; i++) for (let j = 0; j < 3; j++) {
    const w = [.5, .32, .12][j]
    match(3*(i*side+j), 3*(i*side+side-1-j), w)
    match(3*(i+side*j), 3*(i+side*(side-1-j)), w)
  }
}

// Give the finest relief to the trunk, reef face and deck. Spend less
// bandwidth on the broader roughness and occlusion fields.
const recipes = {
  bark: ['bark_brown_02', null, 1280, 768],
  earth: ['forest_ground_06', 'mud_forest', 1024, 640],
  moss: ['forest_leaves_02', 'moss_wood', 1024, 640],
  sand: ['coast_sand_04', 'damp_beach_sand_02', 1024, 640],
  reef: ['coral_ground_02', 'rock_3', 1280, 768],
  plank: ['oak_wood_planks', 'brown_planks_03', 1280, 768],
  linen: ['rough_linen', null, 1152, 768],
  slate: ['dark_rock_02', 'roof_slates_03', 1024, 640],
}
const encoded = new Map()
let total = 0
for (const [kind, [id, companion, side, packed]] of Object.entries(recipes)) {
  const plates = await finish(kind, id, companion)
  for (const [i, suffix] of ['', '-n', '-arm'].entries()) {
    const name = `${kind}${suffix}.webp`, width = i === 2 ? packed : side
    // A shorter filter limits ringing round steep normal gradients.
    const data = await sharp(plates[i], { raw: { channels: 3, width: size, height: size } })
      .resize({ width, kernel: i === 1 ? 'lanczos2' : 'lanczos3' }).raw().toBuffer()
    edges(data, width)
    if (i === 1) {
      // Filtering shortens the vectors. Limit steep compound slopes before
      // normalization and chroma subsampling. Loose sand settles at ~34°.
      const steepest = Math.tan((kind === 'sand' ? 34 : 60) * Math.PI / 180)
      for (let j = 0; j < data.length; j += 3) {
        const x = data[j]-127.5, y = data[j+1]-127.5, slope = x*x + y*y
        const z = Math.max(Math.sqrt(slope) / steepest, data[j+2]-127.5)
        const norm = 127.5 / Math.sqrt(slope + z*z)
        data[j] = byte(127.5 + norm*x)
        data[j+1] = byte(127.5 + norm*y)
        data[j+2] = byte(127.5 + norm*z)
      }
    }
    const image = await sharp(data, { raw: { width, height: width, channels: 3 } })
      .webp({ quality: [78, 80, 75][i], effort: 6, smartSubsample: true }).toBuffer()
    console.log(`${name}: ${width}² · ${image.length}`)
    encoded.set(name, image)
    total += image.length
  }
}
console.log(`WebPs: ${total} bytes`)
if (total >= 5_950_000) throw Error('Over the Peter Pan media allowance')
for (const [name, image] of encoded) await writeFile(join(output, name), image)
