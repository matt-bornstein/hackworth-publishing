import assert from 'node:assert/strict'
import { DirectionalLight, Mesh, PointLight, Raycaster, SkinnedMesh, SpotLight, Vector3 } from 'three'
import { Water } from 'three/addons/objects/Water.js'
import type { Stage } from '../src/world/stage'

// These spaces are roofed over. A shadow map on the sky light alone
// cannot project the actors' silhouettes onto the walls or floor inside.
export function checkCastPath(stage: Stage, lamp: SpotLight) {
  const bulb = lamp.getWorldPosition(new Vector3())
  const faces: SkinnedMesh[] = [], scenery: Mesh[] = []
  stage.live.traverseVisible(o => {
    if (o instanceof SkinnedMesh && o.name === 'Face' && o.castShadow) faces.push(o)
  })
  stage.fixed.traverseVisible(o => {
    if (o instanceof Mesh && (o.castShadow || o.receiveShadow)) scenery.push(o)
  })
  const clear = faces.some(face => {
    const eye = face.skeleton.getBoneByName('eyeL')!.getWorldPosition(new Vector3())
    if (!lamp.shadow.getFrustum().containsPoint(eye)) return false
    const beam = new Raycaster(bulb, eye.sub(bulb).normalize(), lamp.shadow.camera.near, lamp.distance)
    const actor = beam.intersectObject(face, false)[0]
    const surface = beam.intersectObjects(scenery, false)[0]
    return actor && surface && actor.distance < surface.distance && surface.object.receiveShadow
  })
  assert.ok(clear, `${stage.id}: no clear fixture → actor → shadow receiver path`)
}

export function checkLighting(stage: Stage) {
  const sky = stage.scene.children.find(o => o instanceof DirectionalLight && o.castShadow)
  assert.ok(sky instanceof DirectionalLight && sky.intensity > 0, stage.id)
  assert.ok(sky.position.clone().normalize().distanceTo(stage.sun) < 1e-6, stage.id)
  if (stage.secret) {
    const { x,y,z } = stage.secret
    const point = new Vector3(x,y+1,z)
    stage.focusShadows!(point)
    sky.updateMatrixWorld()
    sky.target.updateMatrixWorld()
    sky.shadow.updateMatrices(sky)
    assert.ok(sky.shadow.getFrustum().containsPoint(point), `${stage.id}: discovery outside the shadow map`)
    assert.ok(sky.position.clone().sub(sky.target.position).normalize().distanceTo(stage.sun) < 1e-6)
    stage.focusShadows!(new Vector3())
    sky.updateMatrixWorld()
    sky.target.updateMatrixWorld()
  }
  const lamps: (PointLight | SpotLight)[] = []
  stage.scene.traverseVisible(o => {
    if ((o instanceof PointLight || o instanceof SpotLight) && o.castShadow) lamps.push(o)
    if (o instanceof Water) {
      assert.ok(o.receiveShadow && o.material.lights, stage.id)
      assert.ok(stage.reflections.has(o.material.uniforms.mirrorSampler.value), stage.id)
    }
  })
  for (const texture of stage.reflections) assert.ok(texture.renderTarget, stage.id)
  if (stage.inside || stage.shelter || stage.late) {
    assert.equal(lamps.length, 1, `${stage.id}: missing or duplicate local shadow light`)
  }
  for (const light of lamps) {
    const { camera } = light.shadow
    assert.ok(light.intensity > 0 && light.distance > camera.near && light.shadow.autoUpdate, stage.id)
    if (light instanceof SpotLight) {
      light.shadow.updateMatrices(light)
      const aim = light.target.getWorldPosition(new Vector3())
      assert.ok(light.target.parent === light.parent && light.shadow.getFrustum().containsPoint(aim), stage.id)
      if (['lift','train','garage'].includes(stage.id)) checkCastPath(stage, light)
    }
  }
  return lamps[0]
}
