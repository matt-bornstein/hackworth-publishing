import { BufferGeometry, CatmullRomCurve3, FrontSide, Mesh, Raycaster, Triangle, type Material } from 'three'
import { Cut, sides, v } from '../../fitting/cut'
import { bell, blend, ease, mm } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { form } from '../forms'
import type { Principal } from '../sittings'

export const waterline = 'Lower tear menisci'

// The wet crescent is on the stationary lid, not the rotating cornea.
// Find its bearing surface by the upward turn of the tarsal margin after
// fitting both eyes. The atlas cards over this area are not skin.
function ridge({ face, p }: PortraitFit, side: number) {
  const { position, color, normal } = face.geometry.attributes
  const eye = side > 0 ? p.eyeL : p.eyeR, ids: number[] = []
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i) - eye.y
    if (y > -.002 || y < -.009 || Math.abs(position.getX(i) - eye.x) > .014 ||
      position.getZ(i) < eye.z + .004 || color.getW(i) > .95) continue
    if (normal.getY(i) > .89 && normal.getZ(i) > -.015 && normal.getZ(i) < .36) ids.push(i)
  }
  ids.sort((a, b) => position.getX(a) - position.getX(b))
  if (ids.length < 4) throw new Error(`Missing lower lid for ${face.parent!.name}`)
  return new CatmullRomCurve3(ids.map(i => v().fromBufferAttribute(position, i)))
}

// In some sockets the globe overhangs the ridge. Locate the exposed edge
// of the lid, then fit a concave section from *that triangle* to the eye.
function contact({ eyes, face, p }: PortraitFit) {
  const { index, attributes: { position, color }, morphAttributes } = face.geometry
  const ids = index!.array, skin: number[] = []
  for (let j = 0; j < ids.length; j += 3) {
    const a = ids[j]
    if (color.getW(a) < .95 && Math.abs(position.getY(a) - p.eyeL.y) < .017 && position.getZ(a) > p.eyeL.z) {
      skin.push(a, ids[j + 1], ids[j + 2])
    }
  }
  const lid = new Mesh(new BufferGeometry().setIndex(skin).setAttribute('position', position), face.material)
  const globe = new Mesh(eyes.geometry, eyes.material)
  const ray = new Raycaster(v(), v(0, 0, -1), 0, .05)
  const front = (m: Mesh, x: number, y: number) => {
    ray.ray.origin.set(x, y, p.eyeL.z + .05)
    return ray.intersectObject(m, false)[0]
  }
  return (x: number, y: number, height: number) => {
    let lo = y - .0026, hi = y + .00053
    for (let j = 0; j < 10; j++) {
      const mid = (lo + hi) / 2, foot = front(lid, x, mid), tip = front(globe, x, mid + height)
      if (foot && tip && foot.point.z > tip.point.z + .00047) lo = mid
      else hi = mid
    }
    const foot = front(lid, x, lo), tip = front(globe, x, lo + height)
    if (!foot?.face || !foot.barycoord || !tip || foot.point.z <= tip.point.z) {
      throw new Error(`No wet margin for ${face.parent!.name} at ${x}`)
    }
    const { a, b, c } = foot.face, weights = foot.barycoord
    const offsets = morphAttributes.position!.map(attr => Triangle.getInterpolatedAttribute(attr, a, b, c, weights, v()))
    return { q: foot.point, span: foot.point.z - tip.point.z + .00004, offsets }
  }
}

export function menisci(f: PortraitFit, who: Principal) {
  const cols = 64, rows = 8, wet = new Cut(), florid = who === 'Fortunato'
  const bearing = contact(f)
  const shapes = f.face.geometry.morphAttributes.position!.map(() => new Float32Array(6 * (cols + 1) * (rows + 1)))
  let vertex = 0
  for (const side of sides) {
    const rest = ridge(f, side)
    const stations = Array.from({ length: cols + 1 }, (_, i) => {
      const t = i / cols, s = side > 0 ? t : 1 - t
      const { x, y } = rest.getPoint(t)
      const pool = bell(s, .12, .135)
      const height = mm * ((florid ? .52 : .35) + .27 * pool) * (.32 + .68 * ease(1, .79, s))
      return { ...bearing(x, y, height), height, dye: blend(0xe2cdc1, 0xb37167, pool) }
    })
    wet.grid(cols, rows, (u, t) => {
      const { q, height, span, offsets, dye } = stations[Math.round(u * cols)]
      const arc = t * Math.PI / 2, point = q.clone()
      point.y += height * (1 - Math.cos(arc))
      point.z -= span * Math.sin(arc)
      offsets.forEach((d, k) => point.clone().add(d).toArray(shapes[k], 3 * vertex))
      vertex++
      return [point, dye, 'head']
    })
  }
  f.stitch(waterline, wet, {
    side: FrontSide, transparent: true, depthWrite: false, opacity: florid ? .23 : .15,
    roughness: .19, ior: 1.336, specularIntensity: .52, clearcoat: 1, clearcoatRoughness: .103,
  })
  const mesh = f.face.parent!.getObjectByName(waterline) as PortraitFit['face']
  mesh.castShadow = false // a translucent film mustn't cast an opaque strip across the globe
  const entries = Object.entries(f.face.morphTargetDictionary!).sort((a, b) => a[1] - b[1])
  for (const [name, index] of entries) form(mesh, name, shapes[index])
  mesh.userData.followsFace = true
  mesh.morphTargetInfluences = f.face.morphTargetInfluences
  return mesh
}

// 1:29. At full rheum add 0.32 mm to the height of the concave section.
// Keep the foot of the liquid on the shelf throughout a blink and rewind.
export function swell(shader: Parameters<Material['onBeforeCompile']>[0]) {
  shader.vertexShader = shader.vertexShader
    .replace('#include <morphnormal_vertex>', /* glsl */`
      #include <morphnormal_vertex>
      objectNormal.y *= 1. - .38 * poePulse.w;
    `)
    .replace('#include <morphtarget_vertex>', /* glsl */`
      #include <morphtarget_vertex>
      transformed.y += .00032 * poePulse.w * uv.y * uv.y;
    `)
  shader.fragmentShader = shader.fragmentShader.replace('#include <lights_physical_fragment>', /* glsl */`
    #include <lights_physical_fragment>
    material.clearcoatF0 = vec3(.0204);
    material.clearcoatRoughness = .113 + min(.19, .24 * geometryRoughness);
    diffuseColor.a += .32 * poePulse.w;
  `)
}
