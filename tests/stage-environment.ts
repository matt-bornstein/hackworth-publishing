import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import type { TestContext } from 'node:test'
import { ImageLoader, Mesh, PerspectiveCamera, Raycaster, Vector3 } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { walkable } from '../src/world/movement'
import type { Stage } from '../src/world/stage'

/** Exercise real set geometry, GLB decoding, skeletons and directions in
 * Node. Only pixel operations and network requests are replaced. */
export function localStage(t: TestContext) {
  const noop = () => {}
  const gradient = () => ({ addColorStop: noop })
  const brushes = {
    createRadialGradient: gradient, createLinearGradient: gradient, drawImage: noop,
    fill: noop, fillRect: noop, fillText: noop, strokeRect: noop, save: noop, restore: noop,
    translate: noop, scale: noop, beginPath: noop, moveTo: noop, lineTo: noop, quadraticCurveTo: noop,
    rotate: noop, closePath: noop, stroke: noop, arc: noop, rect: noop, clearRect: noop,
    ellipse: noop, bezierCurveTo: noop, clip: noop, strokeText: noop,
    measureText: (text: string) => ({ width: text.length * 12 }),
  }
  Object.assign(globalThis, {
    self: globalThis, innerWidth: 1440,
    document: { createElement: () => ({ getContext: () => brushes }) },
  })
  const files = new Set<string>()
  const roles = new Set<string>()
  // Only the inventory is needed after a load. Node's mock call log retains
  // image callbacks and decoded scene graphs long after Stage.dispose().
  // Drop each batch once the synchronous loader calls have been recorded.
  let queued = false
  function releaseCalls() {
    if (queued) return
    queued = true
    queueMicrotask(()=>{
      images.mock.resetCalls()
      models.mock.resetCalls()
      queued = false
    })
  }
  const images = t.mock.method(ImageLoader.prototype, 'load', (url: string, loaded?: (img: object) => void) => {
    releaseCalls()
    if (!url.startsWith('blob:')) files.add(url.startsWith('file:') ? fileURLToPath(url) : `public${url}`)
    const image = { width: 256, height: 256 }
    loaded?.(image)
    return image
  })
  const models = t.mock.method(GLTFLoader.prototype, 'loadAsync', function(this: GLTFLoader, url: string) {
    releaseCalls()
    if (url.startsWith('/cast/')) roles.add(url)
    else files.add(`public${url}`)
    const bytes = readFileSync(`public${url}`)
    return this.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')
  })
  return { files, roles }
}

export function checkEntrance(stage: Stage, positions: Vector3[], issues: string[]) {
  const [x, z] = stage.start
  if (!walkable(x, z, stage.bounds, stage.walls)) issues.push(`${stage.id}: entrance inside scenery`)
  const eye = new Vector3(x, 1.588 + stage.heightAt(x,z), z)
  const vector = new Vector3(stage.look[0], stage.lookHeight, stage.look[1]).sub(eye).normalize()
  const scenery: Mesh[] = []
  stage.fixed.traverseVisible(obj => { if (obj instanceof Mesh) scenery.push(obj) })
  const hits = new Raycaster(eye, vector, .01, .51).intersectObjects(scenery, false)
  if (hits.some(h => h.object.visible)) issues.push(`${stage.id}: obstruction in front of entrance`)
  for (const [fov, aspect] of [[59, 1.6], [81, .46]]) {
    const camera = new PerspectiveCamera(fov, aspect, .04, 420)
    camera.position.copy(eye)
    camera.lookAt(eye.clone().add(vector))
    camera.updateMatrixWorld()
    const visible = positions.some(point => {
      const clip = point.clone().project(camera)
      if (clip.z < -1 || clip.z > 1 || Math.abs(clip.x) > .98 || Math.abs(clip.y) > .88) return false
      const ray = new Raycaster(eye, point.clone().sub(eye).normalize(), .04, point.distanceTo(eye))
      return !ray.intersectObjects(scenery, false).some(hit => {
        const m = (hit.object as Mesh).material
        return !Array.isArray(m) && !m.transparent && !m.alphaTest
      })
    })
    if (!visible) issues.push(`${stage.id}: no actor in opening sightline at aspect ${aspect}`)
  }
}
