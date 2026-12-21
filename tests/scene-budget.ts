import { Frustum, InstancedMesh, LOD, Matrix4, Mesh, PerspectiveCamera, Sprite, Vector3 } from 'three'
import type { Stage } from '../src/world/stage'

// Count submitted triangles at an entrance, rather than counting all three
// copies of every tree (or just the geometry for one instance). This is a
// CPU-side geometry budget; it does not measure frame rate or render pixels.
export function budget(stage: Stage, mobile: boolean) {
  const camera = new PerspectiveCamera(mobile ? 81 : 59, mobile ? .46 : 1.6, .04, 420)
  const [x,z] = stage.start
  camera.position.set(x, 1.588, z)
  camera.lookAt(new Vector3(stage.look[0], stage.lookHeight, stage.look[1]))
  camera.updateMatrixWorld()
  const frustum = new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
  const surfaces = new Map<string, number>()
  let total = 0, inView = 0, draws = 0, shadow = 0, sets = 0
  stage.scene.traverse(obj => { if (obj instanceof LOD) obj.update(camera) })
  for (const root of [stage.fixed, stage.live]) {
    root.traverseVisible(obj => {
      if (obj instanceof Sprite && frustum.intersectsSprite(obj)) draws++
      if (!(obj instanceof Mesh)) return
      const geometry = obj.geometry
      const count = (geometry.index?.count ?? geometry.attributes.position.count) / 3
      const triangles = (obj instanceof InstancedMesh ? obj.count : 1) * count
      total += triangles
      if (obj.castShadow) shadow += triangles
      if (root === stage.fixed) sets += triangles
      if (obj.frustumCulled && !frustum.intersectsObject(obj)) return
      inView += triangles
      draws++
      const name = obj.name || geometry.name || obj.material.name || 'Other'
      surfaces.set(name, (surfaces.get(name) ?? 0) + triangles)
    })
  }
  const top = [...surfaces.entries()].sort((a,b) => b[1]-a[1]).slice(0,4)
  return { total, sets, inView, draws, shadow, top }
}
