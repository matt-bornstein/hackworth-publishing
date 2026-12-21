// Decoded cast GLB layout. Nothing from Three needs to be loaded in the worker.
// KHR_mesh_quantization pads the signed-byte normal triples to four bytes.
type Shape = { position: Float32Array; normal: Int8Array }
export type Surface = Shape & {
  name: string
  indices: Uint16Array
  uv?: Uint16Array
  color: Uint8Array
  skinIndex: Uint8Array
  skinWeight: Uint8Array
  morphs: Shape[]
}

// Smallest useful edge and maximum midpoint relief, in metres. Spend more
// vertices on eyelids and the cornea than on the underside of a shoe.
const profile: Record<string, [number, number]> = {
  Face: [.0018, .0012], Eyes: [.0007, .00012], Hair: [.003, .0016],
  Fabric: [.004, .0024], Trim: [.004, .0014], Jewels: [.002, .0008],
}

function allocate(source: Surface, count: number, triangles: number): Surface {
  function shape(s: Shape) {
    const position = new Float32Array(3 * count), normal = new Int8Array(4 * count)
    position.set(s.position)
    normal.set(s.normal)
    return { position, normal }
  }
  function bytes(src: Uint8Array) {
    const data = new Uint8Array(4 * count)
    data.set(src)
    return data
  }
  if (count >= 65535) throw new Error('Cast detail exceeds the 16-bit vertex budget')
  const uv = source.uv && new Uint16Array(count * 2)
  if (uv) uv.set(source.uv!)
  return {
    ...shape(source), name: source.name, indices: new Uint16Array(triangles * 3), uv,
    color: bytes(source.color), skinIndex: bytes(source.skinIndex), skinWeight: bytes(source.skinWeight),
    morphs: source.morphs.map(shape),
  }
}

const next = (i: number) => i % 3 === 2 ? i - 2 : i + 1
const previous = (i: number) => i % 3 === 0 ? i + 2 : i - 1

// Match only *indexed*, oppositely wound half-edges. An open edge of a UV
// chart, a material border or a detached card stays exactly as authored, even
// after skinning. No tolerance-based welding of eyelids, lips or overlapping silk.
function twins(indices: Uint16Array) {
  const seen = new Map<number, number>()
  const partner = new Int32Array(indices.length).fill(-1)
  for (let i = 0; i < indices.length; i++) {
    const a = indices[i], b = indices[next(i)]
    const key = Math.min(a, b) * 65536 + Math.max(a, b)
    const j = seen.get(key)
    if (j === undefined) seen.set(key, i)
    else if (j >= 0 && partner[j] === -1 && indices[j] !== a) {
      partner[j] = i
      partner[i] = j
    } else if (j >= 0) {
      // Non-manifold: pin every copy.
      if (partner[j] >= 0) partner[partner[j]] = -1
      partner[j] = -1
      seen.set(key, -1)
    }
  }
  return partner
}

function altitude(p: Float32Array, a: number, c: number, x: number, y: number, z: number) {
  const u = p[3 * c] - p[3 * a], v = p[3 * c + 1] - p[3 * a + 1], w = p[3 * c + 2] - p[3 * a + 2]
  return Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u)
}

// Cubic Hermite midpoint using the endpoint tangent planes. Project the
// correction onto the normal bisector so it cannot slide along the surface.
// Evaluate the curve again on each displaced target, then store relative deltas.
function curve(out: Surface, a: number, b: number, m: number, limit: number, delta?: Shape) {
  const p = out.position, n = out.normal
  const q = delta?.position, d = delta?.normal
  const i = a * 3, j = b * 3, k = m * 3
  a *= 4; b *= 4; m *= 4
  if (q && d && !(q[i] || q[i + 1] || q[i + 2] || q[j] || q[j + 1] || q[j + 2] ||
    d[a] || d[a + 1] || d[a + 2] || d[b] || d[b + 1] || d[b + 2])) return

  const ax = p[i] + (q?.[i] ?? 0), ay = p[i + 1] + (q?.[i + 1] ?? 0), az = p[i + 2] + (q?.[i + 2] ?? 0)
  const bx = p[j] + (q?.[j] ?? 0), by = p[j + 1] + (q?.[j + 1] ?? 0), bz = p[j + 2] + (q?.[j + 2] ?? 0)
  const u = n[a] + (d?.[a] ?? 0), v = n[a + 1] + (d?.[a + 1] ?? 0), w = n[a + 2] + (d?.[a + 2] ?? 0)
  const r = n[b] + (d?.[b] ?? 0), s = n[b + 1] + (d?.[b + 1] ?? 0), t = n[b + 2] + (d?.[b + 2] ?? 0)
  const length = Math.hypot(u + r, v + s, w + t)
  const x = length ? (u + r) / length : 0, y = length ? (v + s) / length : 1, z = length ? (w + t) / length : 0
  const bend = ((bx - ax) * (r - u) + (by - ay) * (s - v) + (bz - az) * (t - w)) / (8 * 127)
  // Don't round a folded-back collar or intersecting hair cards into a bulge.
  const lift = Math.min(limit, Math.max(-limit, bend)) * Math.max(0, Math.min(1, (length - 153) / 57))
  const target = q ?? p, normals = d ?? n
  target[k] = (ax + bx) * .5 + x * lift - (q ? p[k] : 0)
  target[k + 1] = (ay + by) * .5 + y * lift - (q ? p[k + 1] : 0)
  target[k + 2] = (az + bz) * .5 + z * lift - (q ? p[k + 2] : 0)
  normals[m] = pack(x * 127 - (d ? n[m] : 0))
  normals[m + 1] = pack(y * 127 - (d ? n[m + 1] : 0))
  normals[m + 2] = pack(z * 127 - (d ? n[m + 2] : 0))
}

const pack = (v: number) => Math.max(-127, Math.min(127, Math.round(v)))
const sums = new Uint16Array(256), joints = new Uint8Array(8)

function attributes(out: Surface, a: number, b: number, m: number) {
  const { uv, color, skinIndex, skinWeight } = out
  if (uv) {
    uv[2 * m] = (uv[2 * a] + uv[2 * b] + 1) >> 1
    uv[2 * m + 1] = (uv[2 * a + 1] + uv[2 * b + 1] + 1) >> 1
  }
  a *= 4; b *= 4; m *= 4
  let count = 0
  // A bone can occupy different slots at adjacent vertices. Merge by joint
  // identity before taking the four strongest, never average the indices.
  for (let k = 0; k < 8; k++) {
    const index = k < 4 ? a + k : b + k - 4
    if (k < 4) color[m + k] = (color[a + k] + color[b + k] + 1) >> 1
    const bone = skinIndex[index], weight = skinWeight[index]
    if (!weight) continue
    if (!sums[bone]) joints[count++] = bone
    sums[bone] += weight
  }
  let total = 0
  for (let i = 0; i < Math.min(4, count); i++) {
    let best = i
    for (let j = i + 1; j < count; j++) if (sums[joints[j]] > sums[joints[best]]) best = j
    const bone = joints[best]
    joints[best] = joints[i]
    joints[i] = bone
    skinIndex[m + i] = bone
    total += sums[bone]
  }
  let remainder = 255
  for (let i = 1; i < Math.min(4, count); i++) {
    const weight = Math.round(sums[joints[i]] * 255 / total)
    skinWeight[m + i] = weight
    remainder -= weight
  }
  skinWeight[m] = remainder
  for (let i = 0; i < count; i++) sums[joints[i]] = 0
}

// Conforming red/green refinement. A triangle with just one or two refined
// neighbours still has exactly the same edge vertices as those neighbours.
function connect(source: Uint16Array, mid: Uint16Array, result: Uint16Array) {
  let offset = 0
  function triangle(a: number, b: number, c: number) {
    result[offset++] = a; result[offset++] = b; result[offset++] = c
  }
  for (let i = 0; i < source.length; i += 3) {
    let j = i
    if (mid[i] && mid[i + 1] && mid[i + 2]) {
      for (; j < i + 3; j++) triangle(source[j], mid[j], mid[previous(j)])
      triangle(mid[i], mid[i + 1], mid[i + 2])
    } else if (mid[i] || mid[i + 1] || mid[i + 2]) {
      while (!mid[j] || mid[previous(j)]) j++
      const a = source[j], b = source[next(j)], c = source[previous(j)]
      const p = mid[j], q = mid[next(j)]
      triangle(a, p, c)
      if (q) {
        triangle(p, b, q)
        triangle(p, q, c)
      } else triangle(p, b, c)
    } else triangle(source[i], source[i + 1], source[i + 2])
  }
  return offset
}

// The cards run predominantly along atlas U. Lift fine, tapered locks off
// selected strokes of the existing coiffure, using its own pigment and alpha.
// Each is a tiny arch, anchored at both ends and rigidly bound to the head.
function lock(out: Surface, a: number, b: number, start: number, offset: number) {
  const { position: p, normal: n, color, uv, indices, skinIndex, skinWeight } = out
  const tx = p[3 * b] - p[3 * a], ty = p[3 * b + 1] - p[3 * a + 1], tz = p[3 * b + 2] - p[3 * a + 2]
  const x = n[4 * a] + n[4 * b], y = n[4 * a + 1] + n[4 * b + 1], z = n[4 * a + 2] + n[4 * b + 2]
  const dx = y * tz - z * ty, dy = z * tx - x * tz, dz = x * ty - y * tx
  const normal = Math.hypot(x, y, z), across = Math.hypot(dx, dy, dz)
  const seed = ((a * 3571 + b * 2011) % 509) / 509
  const lift = (.00073 + .0018 * seed) / normal
  const width = (.00015 + .00016 * (1 - seed)) / across
  for (let i = 0; i < 6; i++) {
    const j = start + i, t = i === 0 ? 0 : i === 5 ? 1 : i < 3 ? .27 : .68
    const side = t === 0 || t === 1 ? 0 : (i % 2 ? -1 : 1) * (1.2 - t)
    const k = 4 * t * (1 - t) * lift
    p[3 * j] = p[3 * a] + t * tx + k * x + side * width * dx
    p[3 * j + 1] = p[3 * a + 1] + t * ty + k * y + side * width * dy
    p[3 * j + 2] = p[3 * a + 2] + t * tz + k * z + side * width * dz
    n[4 * j] = pack(127 * x / normal)
    n[4 * j + 1] = pack(127 * y / normal)
    n[4 * j + 2] = pack(127 * z / normal)
    for (let c = 0; c < 4; c++) color[4 * j + c] = (1 - t) * color[4 * a + c] + t * color[4 * b + c]
    uv![2 * j] = (1 - t) * uv![2 * a] + t * uv![2 * b]
    uv![2 * j + 1] = (1 - t) * uv![2 * a + 1] + t * uv![2 * b + 1] + side * 11
    skinIndex[4 * j] = skinIndex[4 * a]
    skinWeight[4 * j] = 255
  }
  for (const k of [0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4]) indices[offset++] = start + k
}

export function refine(source: Surface): Surface {
  const { indices, position, name, uv, normal } = source
  const partner = twins(indices)
  const mid = new Uint16Array(indices.length)
  const limits = new Float32Array(indices.length)
  const locks: number[] = []
  const [minimum, relief] = profile[name]
  // A dense tiered dress already resolves the smallest pleats.
  const threshold = name === 'Fabric' && indices.length > 48000 ? .016 : minimum
  let count = position.length / 3
  const original = count
  for (let i = 0; i < indices.length; i++) {
    const j = partner[i]
    if (j < i) continue
    const a = indices[i], b = indices[next(i)]
    const x = position[3 * b] - position[3 * a]
    const y = position[3 * b + 1] - position[3 * a + 1]
    const z = position[3 * b + 2] - position[3 * a + 2]
    const length = Math.sqrt(x * x + y * y + z * z)
    if (length < threshold) continue
    if (name === 'Face' && position[3 * a + 1] < 1.27 && length < .0027) continue
    const height = Math.min(
      altitude(position, a, indices[previous(i)], x, y, z),
      altitude(position, a, indices[previous(j)], x, y, z),
    ) / length
    if (height < .00008) continue
    limits[i] = Math.min(relief, height * .14, length * .112)
    mid[i] = mid[j] = count++
    if (name === 'Hair' && uv && length > .007 && length < .046 &&
      Math.abs(uv[2 * a] - uv[2 * b]) > 1.65 * Math.abs(uv[2 * a + 1] - uv[2 * b + 1])) {
      const nx = normal[4 * a] + normal[4 * b], ny = normal[4 * a + 1] + normal[4 * b + 1]
      const nz = normal[4 * a + 2] + normal[4 * b + 2]
      if (Math.hypot(nx, ny, nz) > 221 && Math.abs(nx * x + ny * y + nz * z) < length * 95) locks.push(i)
    }
  }
  const strands = Math.min(540, locks.length)
  const out = allocate(source, count + 6 * strands, indices.length / 3 + 2 * (count - original) + 4 * strands)
  for (let i = 0; i < mid.length; i++) {
    if (!limits[i]) continue
    const a = indices[i], b = indices[next(i)], m = mid[i]
    curve(out, a, b, m, limits[i])
    for (const morph of out.morphs) curve(out, a, b, m, limits[i], morph)
    attributes(out, a, b, m)
  }
  const offset = connect(indices, mid, out.indices)
  for (let i = 0; i < strands; i++) {
    const at = locks[Math.floor(i * locks.length / strands)]
    lock(out, indices[at], indices[next(at)], count + 6 * i, offset + 12 * i)
  }
  return out
}
