import {
  DataTexture, LinearFilter, LinearMipmapLinearFilter, MeshPhysicalMaterial, RepeatWrapping, RGFormat,
  type MeshStandardMaterial, type SkinnedMesh,
} from 'three'

type Finish = 'Face' | 'Fabric' | 'Hair'
type Grain = { normalMap: DataTexture; roughnessMap: DataTexture }
const tiles = new Map<Finish, Grain>()
const size = 256

// Repeating detail maps, independent of the portrait and wardrobe colour
// atlases. Mips filter the relief away when a thread is smaller than a pixel.
function texture(pixels: Uint8Array, repeat: number) {
  const map = new DataTexture(pixels, size, size, RGFormat)
  map.wrapS = map.wrapT = RepeatWrapping
  map.repeat.setScalar(repeat)
  map.magFilter = LinearFilter
  map.minFilter = LinearMipmapLinearFilter
  map.generateMipmaps = true
  map.anisotropy = 8
  map.needsUpdate = true
  return map
}

function grain(finish: Finish) {
  const cached = tiles.get(finish)
  if (cached) return cached
  const height = new Float32Array(size * size)
  const normal = new Uint8Array(height.length * 2)
  const roughness = new Uint8Array(height.length * 2)
  const wrap = (x: number, y: number) => (x & (size - 1)) + (y & (size - 1)) * size
  let seed = 1925
  const random = () => ((seed = Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const { sin, cos, PI } = Math
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = wrap(x, y)
    const u = 2 * PI * x / size, v = 2 * PI * y / size
    const variation = (random() - .5) * .078
    if (finish === 'Face') {
      // Rounded pores with a raised edge, set in a softer field of creases.
      const r = random()
      const cell = cos(31*u+.91*sin(6*v)) * sin(27*v+.87*sin(3*u))
      const crease = sin(7*v+cos(5*u) + .23*cos(13*u))
      height[i] = variation - .18*r**12 - .154*cell**10 + .054*cell**4 + .043*crease
    } else if (finish === 'Fabric') {
      // Alternating over/under yarn, a diagonal twill rib and the three
      // individual twisted strands in the crowns of the visible threads.
      const a = 16*u+.13*sin(6*v), b = 16*v+.12*cos(5*u)
      const bias = .5 + .45 * sin((a + b)*.5)
      height[i] = variation + bias*(.23*cos(a)+.073*cos(3*a+b))
        + (1-bias)*(.23*cos(b)+.073*cos(3*b-a))
    } else {
      // The strand direction measured on the cards is predominantly atlas U.
      height[i] = variation * .38 + .17 * sin(17 * v + sin(u)) + .097 * sin(11 * v - .74 * cos(2 * u))
        + .094*sin(57*v+1.1*sin(2*u)) + .051*cos(83*v+sin(3*u))
    }
    roughness[i * 2 + 1] = Math.min(255, Math.round(221 + 74 * height[i] + 24 * (random() - .5)))
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = 2 * wrap(x, y)
    const dx = height[wrap(x - 1, y)] - height[wrap(x + 1, y)]
    const dy = height[wrap(x, y - 1)] - height[wrap(x, y + 1)]
    const scale = 127.5 / Math.sqrt(1 + dx * dx + dy * dy)
    normal[i] = Math.round(127.5 + dx * scale)
    normal[i + 1] = Math.round(127.5 + dy * scale)
  }
  const repeat = finish === 'Face' ? 33 : finish === 'Fabric' ? 114 : 56
  const maps = { normalMap: texture(normal, repeat), roughnessMap: texture(roughness, repeat) }
  tiles.set(finish, maps)
  return maps
}

// Set up once per GLB, not on every LOD change. The renderer can keep its
// shader program, base-colour atlas and material when a portrait arrives.
export function finishSurfaces(mesh: SkinnedMesh) {
  const base = mesh.material as MeshStandardMaterial
  if (base.map) base.map.anisotropy = 4
  const part = mesh.name
  if (part !== 'Face' && part !== 'Hair' && part !== 'Fabric' && part !== 'Eyes') return
  const m = new MeshPhysicalMaterial({
    name: base.name, map: base.map, color: base.color, vertexColors: base.vertexColors,
    side: base.side, alphaTest: base.alphaTest, alphaToCoverage: base.alphaTest > 0,
    metalness: base.metalness, roughness: base.roughness,
  })
  if (part === 'Eyes') {
    m.ior = 1.38
    m.clearcoat = .42
    m.clearcoatRoughness = .116
  } else {
    const maps = grain(part)
    m.normalMap = maps.normalMap
    m.roughnessMap = maps.roughnessMap
    if (part === 'Face') {
      m.normalScale.setScalar(.37)
      m.roughness = .63
      m.ior = 1.405
      m.sheen = .083
      m.sheenColor.set(0xffb899)
      m.sheenRoughness = .81
    } else if (part === 'Fabric') {
      const silk = mesh.morphTargetDictionary?.sit !== undefined
      m.normalScale.setScalar(silk ? .32 : .59)
      m.roughness = silk ? .586 : .824
      m.sheen = silk ? .285 : .163
      m.sheenColor.set(0xffeddc)
      m.sheenRoughness = silk ? .49 : .76
    } else {
      m.normalScale.setScalar(.38)
      m.anisotropy = .57
      m.anisotropyRotation = Math.PI * .5
      m.roughness = .56
      m.specularIntensity = .78
    }
  }
  mesh.material = m
}

export function releaseSurfaces() {
  // Like the GLB maps, the tiny CPU tiles stay with the decoded templates.
  for (const { normalMap, roughnessMap } of tiles.values()) {
    normalMap.dispose()
    roughnessMap.dispose()
  }
}
