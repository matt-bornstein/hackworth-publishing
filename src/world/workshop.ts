import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export const PI = Math.PI
export const half = PI / 2
export type Finish = T.Material | number
export type XYZ = [number, number, number]

export function random(seed: number) {
  return () => {
    seed = Math.imul(1664525, seed) + 1013904223 | 0
    return (seed >>> 0) / 4294967296
  }
}

const textures = new Map<string, T.Texture>()
const materials = new Map<string | number, T.Material>()
const loading = new Set<Promise<void>>()
let wet = false

// The workshop is reset between productions. Keep just the images needed
// for the current set in memory, even if the reader visits every setting.
export function resetWorkshop(raining = false) {
  wet = raining
  textures.clear()
  materials.clear()
  loading.clear()
}

export function surfacesReady() {
  return Promise.all(loading)
}

export function texture(name: string, linear = false) {
  const existing = textures.get(name)
  if (existing) return existing
  const tex = new T.Texture()
  tex.name = name
  tex.colorSpace = linear ? T.NoColorSpace : T.SRGBColorSpace
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.anisotropy = 4
  const load = new Promise<void>(resolve => {
    new T.ImageLoader().load(`/scene/${name}.webp`, img => {
      tex.image = img
      tex.needsUpdate = true
      resolve()
    }, undefined, () => {
      console.warn(`Could not load surface ${name}`)
      resolve()
    })
  })
  loading.add(load)
  textures.set(name, tex)
  return tex
}

export function material(key: string | number, make: () => T.Material) {
  let mat = materials.get(key)
  if (!mat) {
    mat = make()
    materials.set(key, mat)
  }
  return mat
}

export const paint = (m: Finish) => typeof m === 'number'
  ? material(m, () => new T.MeshStandardMaterial({ color: m, roughness: .72 })) : m

export const metal = (color = 0xc09655, roughness = .32) =>
  material(`metal:${color}:${roughness}`, () => new T.MeshStandardMaterial({ color, metalness: .77, roughness }))

export const lit = (color: number, strength = 1.6) =>
  material(`light:${color}:${strength}`, () => new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(strength) }))

export function glass(tint = 0xd0e2e4, opacity = .23) {
  return material(`glass:${tint}:${opacity}`, () => new T.MeshStandardMaterial({
    color: tint, opacity, transparent: true, depthWrite: false, roughness: .1,
    metalness: .46, envMapIntensity: 2, side: T.DoubleSide,
  }))
}

// Width of one material repeat in world metres. Other maps are illustrations.
const repeats = {
  oak: 3.1, panel: 3, cherry: 1.4, marble: 3.4, plaster: 2.5, stone: 3.6, brick: 2.5,
  slate: 2, cottage: 2.2, drive: 4.2, pavers: 2.6, street: 4.7, pavement: 3.9, ashes: 4,
  garage: 2.8, beach: 4.2, tile: 1, weathered: 2.1, wallpaper: 1.9, snow: 4,
  metal: .86, gray: 2.5, ivory: 3.5, pier: 2.2, turf: 5.4, lawn: 4, damask: .91,
}
type MapName = keyof typeof repeats | 'eyes' | 'stars' | 'harbor' | 'rug'

const ground = new Set<MapName>(['drive', 'street', 'ashes', 'pavement', 'pavers', 'pier', 'beach', 'turf', 'lawn'])

// Long surfaces need a second scale of detail. A world-space mask crosses
// individual slabs and texture repeat boundaries; rain collects in its lows.
function weather(m: T.MeshStandardMaterial, name: MapName) {
  const mask = texture('marbling', true)
  const grass = name === 'turf' || name === 'lawn'
  const rain = wet ? (grass ? .14 : .91) : 0
  m.addEventListener('dispose', () => mask.dispose())
  m.onBeforeCompile = shader => {
    shader.uniforms.grainMap = { value: mask }
    shader.uniforms.wetness = { value: rain }
    shader.uniforms.mown = { value: grass ? 1 : 0 }
    shader.vertexShader = `varying vec3 vGround;\n${shader.vertexShader}`.replace(
      '#include <project_vertex>',
      `#include <project_vertex>
       vec4 groundPoint = vec4(transformed, 1.);
       #ifdef USE_INSTANCING
         groundPoint = instanceMatrix * groundPoint;
       #endif
       vGround = (modelMatrix * groundPoint).xyz;`,
    )
    shader.fragmentShader = `
      uniform sampler2D grainMap;
      uniform float mown, wetness;
      varying vec3 vGround;
    ` + shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      vec2 floorUV = vGround.xz;
      vec3 flecks = texture2D(grainMap, floorUV * .046).rgb;
      vec3 closeGrain = texture2D(grainMap, floorUV * .272).rgb;
      float variation = dot(flecks - .5, vec3(.486, -.374, .166));
      vec3 fleckTint = mix(vec3(1.), vec3(1.34, .98, .672), mown * flecks.r);
      float mowStripe = 1. + .062 * mown * sin(2.23 * floorUV.x + .3 * floorUV.y + flecks.y * .6);
      diffuseColor.rgb *= fleckTint * mowStripe * (1. + variation + (closeGrain.b - .5) * .174);
      float damp = wetness * smoothstep(.34, .649, closeGrain.g * .36 + flecks.b * .64);
      diffuseColor.rgb *= 1. - damp * .46;
    `).replace('#include <roughnessmap_fragment>', `
      #include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, .092 + .039 * closeGrain.r, damp);
    `).replace('#include <normal_fragment_maps>', `
      #include <normal_fragment_maps>
      normal = normalize(mix(normal, nonPerturbedNormal, damp * .82));
    `)
  }
  m.customProgramCacheKey = () => 'broken-ground-1'
}

export function surface(name: MapName, color = 0xffffff, roughness = .76) {
  return material(`${name}:${color}:${roughness}`, () => {
    const tile = repeats[name as keyof typeof repeats]
    const packed = tile && name !== 'damask' && name !== 'metal' && name !== 'lawn'
      ? texture(`${name}-arm`, true) : null
    const m = new T.MeshStandardMaterial({
      name, map: texture(name), color, roughness: packed ? Math.min(1, roughness * 1.22) : roughness,
      aoMap: packed, aoMapIntensity: .96, roughnessMap: packed,
      normalMap: tile && name !== 'damask' ? texture(`${name}-n`, true) : null,
      normalScale: new T.Vector2(.89, .89),
    })
    if (ground.has(name)) weather(m, name)
    m.userData.repeat = tile
    return m
  })
}

export function put<TObject extends T.Object3D>(parent: T.Object3D, obj: TObject, x: number, y: number, z: number, yaw = 0) {
  obj.position.set(x, y, z)
  obj.rotation.y = yaw
  parent.add(obj)
  return obj
}
export const group = (parent: T.Object3D, x = 0, y = 0, z = 0, yaw = 0) => put(parent, new T.Group(), x, y, z, yaw)

const cube = new T.BoxGeometry()
const sphere = new T.SphereGeometry(1, 16, 10)
const globe = new T.SphereGeometry(1, 32, 20)
const tube = new T.CylinderGeometry(1, 1, 1, 16)
const barrel = new T.CylinderGeometry(1, 1, 1, 36)
const card = new T.PlaneGeometry()
const up = new T.Vector3(0, 1, 0)

export function mesh(parent: T.Object3D, geo: T.BufferGeometry, mat: Finish, x: number, y: number, z: number) {
  const m = put(parent, new T.Mesh(geo, paint(mat)), x, y, z)
  m.castShadow = m.receiveShadow = !m.material.transparent && !(m.material instanceof T.MeshBasicMaterial)
  return m
}

export function box(parent: T.Object3D, mat: Finish, w: number, h: number, d: number, x: number, y: number, z: number) {
  const repeat = paint(mat).userData.repeat
  if (!repeat) {
    const m = mesh(parent, cube, mat, x, y, z)
    m.scale.set(w, h, d)
    return m
  }
  const geo = cube.clone()
  const uv = geo.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) {
    const sx = i < 8 ? d : w, sy = i >= 8 && i < 16 ? d : h
    uv.setXY(i, uv.getX(i) * sx / repeat, uv.getY(i) * sy / repeat)
  }
  const m = mesh(parent, geo, mat, x, y, z)
  m.scale.set(w, h, d)
  return m
}

export function ball(parent: T.Object3D, mat: Finish, rx: number, ry: number, rz: number, x: number, y: number, z: number) {
  const m = mesh(parent, Math.max(rx, ry, rz) > .102 ? globe : sphere, mat, x, y, z)
  m.scale.set(rx, ry, rz)
  return m
}

export function column(parent: T.Object3D, mat: Finish, radius: number, h: number, x: number, y: number, z: number, top = radius) {
  const wide = Math.max(radius, top) > .077
  const geo = radius === top ? (wide ? barrel : tube) : new T.CylinderGeometry(top / radius, 1, 1, wide ? 36 : 16)
  const m = mesh(parent, geo, mat, x, y, z)
  m.scale.set(radius, h, radius)
  return m
}

export function rod(parent: T.Object3D, mat: Finish, r: number, start: XYZ, end: XYZ, top = r) {
  const dir = new T.Vector3(...end).sub(new T.Vector3(...start))
  const m = column(parent, mat, r, dir.length(), 0, 0, 0, top)
  m.position.set(...start).addScaledVector(dir, .5)
  m.quaternion.setFromUnitVectors(up, dir.normalize())
  return m
}

export function turned(parent: T.Object3D, mat: Finish, profile: number[][], x: number, y: number, z: number, count = 32) {
  return mesh(parent, new T.LatheGeometry(profile.map(([r, h]) => new T.Vector2(r, h)), count), mat, x, y, z)
}

export function plane(parent: T.Object3D, mat: Finish, w: number, h: number, x: number, y: number, z: number, flat = false) {
  const repeat = paint(mat).userData.repeat
  const geo = repeat ? card.clone() : card
  if (repeat) {
    const uv = geo.getAttribute('uv')
    for (let i = 0; i < 4; i++) uv.setXY(i, uv.getX(i) * w / repeat, uv.getY(i) * h / repeat)
  }
  const m = mesh(parent, geo, mat, x, y, z)
  m.scale.set(w, h, 1)
  m.castShadow = false
  if (flat) m.rotation.x = -half
  return m
}

export function canvasMap(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
  const el = document.createElement('canvas')
  el.width = width
  el.height = height
  draw(el.getContext('2d')!)
  const tex = new T.CanvasTexture(el)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

function gradient(glow: boolean) {
  return canvasMap(128, 128, ctx => {
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64)
    const stops = glow ? [1, .42, .125, .037, 0] : [1, .94, .68, .22, 0]
    stops.forEach((a, i) => g.addColorStop(i / 4, `rgba(255,255,255,${a})`))
    ctx.fillStyle = g
    ctx.fillRect(0, 0, 128, 128)
  })
}

export function contact(parent: T.Object3D, x: number, y: number, z: number, w: number, d: number) {
  const mat = material('contact', () => new T.MeshBasicMaterial({
    color: 0x170e05, map: gradient(false), transparent: true, opacity: .49, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  }))
  return plane(parent, mat, w, d, x, y + .007, z, true)
}

export function spark(parent: T.Object3D, x: number, y: number, z: number, color: number, size: number, opacity = .54) {
  const mat = material(`spark:${color}:${opacity}`, () => new T.SpriteMaterial({
    color, opacity, map: gradient(true), blending: T.AdditiveBlending,
    transparent: true, depthWrite: false, toneMapped: false,
  })) as T.SpriteMaterial
  const sp = put(parent, new T.Sprite(mat), x, y, z)
  sp.scale.set(size, size, 1)
  return sp
}

export function sign(parent: T.Object3D, label: string, w: number, h: number, x: number, y: number, z: number, paper = '#183131', ink = '#edcf8d') {
  const mat = material(`type:${label}:${paper}:${ink}`, () => {
    const map = canvasMap(1024, 256, ctx => {
      ctx.fillStyle = paper
      ctx.fillRect(0, 0, 1024, 256)
      ctx.fillStyle = ctx.strokeStyle = ink
      ctx.lineWidth = 5
      ctx.strokeRect(10, 10, 1004, 236)
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.font = 'bold 142px Georgia, serif'
      ctx.fillText(label, 512, 138, 929)
    })
    return new T.MeshStandardMaterial({ map, roughness: .77 })
  })
  return plane(parent, mat, w, h, x, y, z)
}

// Thousands of individual, hand-placed rails, panes and moldings needn't
// translate into thousands of draw calls. Bake only non-moving scenery.
export function batch(root: T.Group) {
  root.updateWorldMatrix(true, true)
  const inv = root.matrixWorld.clone().invert()
  const batches = new Map<string, T.Mesh<T.BufferGeometry, T.Material>[]>()
  root.traverseVisible(obj => {
    if (!(obj instanceof T.Mesh) || obj instanceof T.InstancedMesh || obj instanceof T.SkinnedMesh || Array.isArray(obj.material) || obj.children.length) return
    const geo: T.BufferGeometry = obj.geometry
    // Keep large authored meshes independently cullable. Repeated sections
    // of the same model can still share an instance buffer, even when other
    // models use the same finish (a library of bookcases, a row of chairs).
    const vertices = geo.index?.count ?? geo.attributes.position.count
    const heavy = vertices > 24000
    const signature = Object.entries(geo.attributes).map(([k,a]) => `${k}${a.itemSize}`).join('-')
    const key = [obj.material.id, obj.castShadow, obj.receiveShadow, !!geo.index, signature, heavy ? geo.id : 0].join()
    if (!batches.has(key)) batches.set(key, [])
    batches.get(key)!.push(obj)
  })
  for (const members of batches.values()) {
    if (members.length === 1) continue
    const first = members[0]
    const makeMatrix = (m: T.Mesh) => new T.Matrix4().multiplyMatrices(inv, m.matrixWorld)
    let object: T.Mesh
    if (members.every(m => m.geometry === first.geometry)) {
      const instances = new T.InstancedMesh(first.geometry, first.material, members.length)
      members.forEach((m, i) => instances.setMatrixAt(i, makeMatrix(m)))
      object = instances
    } else {
      const parts = members.map(m => m.geometry.clone().applyMatrix4(makeMatrix(m)))
      const geometry = mergeGeometries(parts)
      if (!geometry) continue
      object = new T.Mesh(geometry, first.material)
    }
    object.castShadow = first.castShadow
    object.receiveShadow = first.receiveShadow
    object.name = first.name
    members.forEach(m => m.removeFromParent())
    root.add(object)
  }
}

export function disposeScenery(root: T.Object3D) {
  const resources = new Set<T.Material | T.BufferGeometry | T.Texture>()
  root.traverse(obj => {
    if (obj instanceof T.InstancedMesh) obj.dispose()
    if (obj instanceof T.DirectionalLight || obj instanceof T.SpotLight || obj instanceof T.PointLight) obj.dispose()
    if (obj instanceof T.Mesh || obj instanceof T.Sprite || obj instanceof T.Points || obj instanceof T.Line) {
      if (!(obj instanceof T.Sprite)) resources.add(obj.geometry)
      for (const mat of [obj.material].flat()) {
        Object.values(mat).forEach(v => { if (v instanceof T.Texture) resources.add(v) })
        resources.add(mat)
      }
    }
  })
  for (const res of resources) res.dispose()
}
