import {
  Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, RGFormat, SRGBColorSpace,
  Vector2, type MeshPhysicalMaterialParameters, type Vector3,
} from 'three'
import { blend, ease, fade, mm, Piece, tau, v } from '../fitting/pattern'
import type { PortraitFit } from '../portrait'
import { stitch } from './loom'
import type { Principal } from './sittings'

const { abs, min, sin, cos, PI, floor } = Math
export function seed(n: number) {
  return () => ((n = Math.imul(n, 1664525) + 1013904223) >>> 0) / 4294967296
}

// Sixty-four by twenty millimetres of combed hair. Lay the shafts down
// individually: each has its own pigment, diameter, waviness and glints.
// The cuticle shading is independent of the (much coarser) guide mesh.
const w = 512, h = 1024
let plate: { colour: Uint8Array<ArrayBuffer>, normal: Uint8Array<ArrayBuffer> } | undefined
function strands() {
  if (plate) return plate
  const colour = new Uint8Array(4 * w * h), normal = new Uint8Array(2 * w * h)
  const depth = new Float32Array(w * h)
  const random = seed(4157)
  const at = (x: number, y: number) => (x & (w - 1)) + w * (y & (h - 1))
  for (let i = 0; i < w * h; i++) {
    const base = 116 + 29 * random()
    colour.set([base, base - 3, base - 7, 255], i * 4)
  }
  for (let j = 0; j < 358; j++) {
    const start = j * h / 358, phase = tau * random(), width = 1.43 + 2.06 * random()
    const value = 147 + 77 * random() + 19 * sin(start * .076) + 15 * cos(.173 * start)
    for (let x = 0; x < w; x++) {
      const a = tau * x / w
      const y = start + 4.3 * sin(2 * a + phase) + 1.41 * sin(4 * a + phase) + .52 * sin(11 * a + j)
      const gleam = 18 * cos(3 * a + phase) + 8 * sin(8 * a - .54 * j)
      for (let k = floor(y - width); k <= y + width; k++) {
        const u = (k - y) / width
        if (abs(u) >= 1) continue
        const i = at(x, k), rise = 1 - u * u
        const light = min(255, value + gleam + 38 * rise + random() * 6)
        for (let channel = 0; channel < 3; channel++) {
          const n = 4 * i + channel
          colour[n] += (light - colour[n] - channel * 2) * ease(0, .69, rise)
        }
        depth[i] = .52 * rise + .21 * depth[i] + .043 * random()
      }
    }
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = at(x, y)
    normal[2 * i] = 128 + 43 * (depth[at(x - 1, y)] - depth[at(x + 1, y)])
    normal[2 * i + 1] = 128 + 136 * (depth[at(x, y - 1)] - depth[at(x, y + 1)])
  }
  return plate = { colour, normal }
}

// A Comb chart is 480 × 264 mm; Piece uses 1200 × 1200 mm. Both keep
// U along the shaft. Never put a single slanted stripe across the scalp.
export function fibre(f: PortraitFit, head = false): MeshPhysicalMaterialParameters {
  const { colour, normal } = strands()
  const map = new DataTexture(colour, w, h), normalMap = new DataTexture(normal, w, h, RGFormat)
  map.colorSpace = SRGBColorSpace
  for (const texture of [map, normalMap]) {
    texture.name = `${f.role} · ${texture === map ? 'melanin' : 'cuticle'}`
    texture.wrapS = texture.wrapT = RepeatWrapping
    texture.repeat.set((head ? 480 : 1200) / 64, (head ? 264 : 1200) / 20)
    texture.magFilter = LinearFilter
    texture.minFilter = LinearMipmapLinearFilter
    texture.anisotropy = 8
    texture.generateMipmaps = texture.needsUpdate = true
  }
  // The cast releases all base-colour maps; this relief belongs only
  // to this hair template and can be disposed on its last release.
  f.hair.material.addEventListener('dispose', () => normalMap.dispose())
  return { map, normalMap, roughnessMap: f.hair.material.roughnessMap, normalScale: new Vector2(.54, .54),
    specularIntensity: .39, roughness: .74, anisotropy: .59, anisotropyRotation: PI / 2,
    sheen: .14, sheenColor: 0x735849, sheenRoughness: .56 }
}

// Lift strays from the *finished* indexed guide strokes. Follow each
// row to the end of its UV chart, interpolating between neighbouring
// rows of a wide lock. The shaft tapers to 20–35 μm at the free tip.
export function flyaways(f: PortraitFit, who: Principal, finish: MeshPhysicalMaterialParameters,
  skin: (direction: Vector3) => number) {
  const full = who === 'Fortunato', errant = new Piece(), random = seed(full ? 27171 : 3418)
  const { attributes: { uv, position, color }, userData } = f.hair.geometry
  const centre = f.p.head.clone().setY(f.p.eyeL.y), along = v(), tangent = v(), pigment = new Color()
  for (const start of userData.roots as number[]) {
    let n = 0
    while (start + n + 1 < uv.count && uv.getX(start + n + 1) > uv.getX(start + n)) n++
    if (!n) continue
    const stride = n + 1
    const broad = start >= stride && uv.getX(start - stride) === uv.getX(start) &&
      uv.getY(start - stride) < uv.getY(start)
    const middle = start + Math.round(n / 2)
    pigment.fromBufferAttribute(color, middle)
    for (let j = 0; j < (broad ? 8 : 2); j++) {
      const side = broad && j % 2 ? -1 : 1
      const place = random() * (broad ? 1.34 : .89), phase = random() * tau
      const lift = .49 + random() * (j === 0 ? 3.1 : 1.45)
      const gap = .066 + .114 * random()
      const tint = random() < (full ? .114 : .034) ? blend(pigment, 0xbfac8f, .42) :
        fade(pigment, .36 + 1.46 * random())
      errant.patch(n, 1, (t, u) => {
        const i = start + Math.round(t * n)
        const p = v().fromBufferAttribute(position, i)
        tangent.fromBufferAttribute(position, i + side * stride).sub(p)
        p.addScaledVector(tangent, (place + .093 * sin(t * 7 + phase)) * ease(0, .19, t))
        along.copy(p).sub(centre).normalize()
        const wave = .37 * sin(13 * t + phase) + .17 * cos(26 * t + phase)
        p.addScaledVector(along, mm * ease(0, .19, t) * (lift * sin(PI * .85 * t) + wave))
          .addScaledVector(tangent.normalize(), mm * (2 * u - 1) * gap * (1 - .86 * t * t))
        return [{ p, bind: 'head' }, tint]
      })
    }
  }
  // Feather the boundary of the short foundation. Individual roots can
  // stray a few mm beyond its cut line, particularly at the temples and
  // nape. Brush them into the old hair, not straight out from the head.
  const edge = userData.hairline as number[]
  for (let j = 0; j < edge.length; j++) {
    const start = v().fromBufferAttribute(position, edge[j]).sub(centre)
    const end = v().fromBufferAttribute(position, edge[(j + 1) % edge.length]).sub(centre)
    const density = start.z > .032 ? 7 : 4
    for (let k = 0; k < density; k++) {
      const d = start.clone().lerp(end, (k + random()) / density).normalize()
      const across = v(d.z, 0, -d.x).normalize()
      const up = d.clone().cross(across)
      const phase = random() * tau, width = .054 + .071 * random()
      const drift = (random() - .5) * 9 + 6.4 * d.x, reach = 5.7 + 8.84 * random()
      const fall = random() * (d.z > 0 ? 3.6 : 5.6), rise = 1.2 + 2.4 * random()
      const tint = blend(full ? 0x473022 : 0x261917, full ? 0x987455 : 0x705745, random() ** 1.7)
      errant.patch(6, 1, (t, u) => {
        const side = t * drift + width * (2 * u - 1) * (1 - .85 * t) + .71 * sin(6 * t + phase)
        const along = t * reach - fall + .43 * sin(8 * t + phase)
        const ray = d.clone().addScaledVector(across, side / 100).addScaledVector(up, along / 100).normalize()
        const lift = -.18 + rise * sin(PI * t * .74)
        return [{ p: ray.multiplyScalar(skin(ray) + mm * lift).add(centre), bind: 'head' }, tint]
      })
    }
  }
  stitch(f, 'Unbound crown fibres', errant, finish)
}
