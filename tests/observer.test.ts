import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { settings } from '../src/story/settings'
import { SceneCursor } from '../src/world/scene-cursor'
import { Stage } from '../src/world/stage'

Object.assign(globalThis, {
  innerWidth: 1200, innerHeight: 800,
  window: Object.assign(new EventTarget(), { matchMedia: () => ({ matches: true }) }),
})
const { Observer } = await import('../src/world/observer')

function scene(t: TestContext) {
  Object.assign(globalThis, { window: new EventTarget() })
  const stage = new Stage(settings[0][0])
  stage.view(0, 0, 0, -4, 1.588)
  t.after(() => stage.dispose())
  const capture = t.mock.fn()
  const canvas = new EventTarget() as HTMLCanvasElement
  const stick = new EventTarget() as HTMLElement
  const doc = Object.assign(new EventTarget(), { pointerLockElement: null as HTMLCanvasElement | null })
  const changeLock = (locked: boolean) => {
    doc.pointerLockElement = locked ? canvas : null
    doc.dispatchEvent(new Event('pointerlockchange'))
  }
  const request = t.mock.fn(() => changeLock(true))
  Object.assign(doc, { exitPointerLock: () => changeLock(false) })
  Object.assign(canvas, { ownerDocument: doc, focus() {}, setPointerCapture: capture, requestPointerLock: request })
  Object.assign(stick, { classList: { remove() {} }, style: { removeProperty() {} } })
  const cursor = new SceneCursor(canvas, mode => {
    if (mode === 'free') observer.release()
  })
  const label = { textContent: '' }
  const marker = Object.assign(new EventTarget(), {
    style: { setProperty() {} }, classList: { toggle() {} },
    querySelector: () => label, setAttribute() {},
  })
  const observer = new Observer(canvas, marker as unknown as HTMLElement, stick, cursor)
  observer.guided = false
  observer.load(stage)
  observer.active = true
  const send = (type: string, x: number, y: number, options: Partial<PointerEvent> = {}) => {
    canvas.dispatchEvent(Object.assign(new Event(type), {
      pointerType: 'mouse', pointerId: 1, button: 0, buttons: 0, clientX: x, clientY: y,
      movementX: 0, movementY: 0, ...options,
    }))
    observer.update(.05)
  }
  const mouse = (movementX: number, movementY: number) => {
    // Captured client coordinates stay at the point of lock, not the reticle.
    doc.dispatchEvent(Object.assign(new Event('mousemove'), { clientX: 43, clientY: 28, movementX, movementY }))
    observer.update(.05)
  }
  return { observer, camera: observer.camera, send, mouse, cursor, doc, changeLock, request, capture, stage, label }
}

test('the first frame and camera reset show the guide for the sampled action, including on a reverse seek', t => {
  const { stage, observer, label } = scene(t)
  const first = stage.setting.line
  stage.point(first, 'Doorway', -1, -3)
  stage.point(first + 3.25, 'Window', 1, -3)
  stage.tick(0, first + 3.25, 125)
  observer.guided = true
  observer.load(stage)
  assert.equal(label.textContent, 'Window')
  observer.reset()
  assert.equal(label.textContent, 'Window')
  stage.tick(0, first + 3.21, 121)
  observer.update(0)
  assert.equal(label.textContent, 'Doorway')
})

test('an eclipse dims and brightens on the reading cursor in both render paths', async t => {
  const { Engine } = await import('../src/world/engine')
  const { stage, observer } = scene(t)
  const start = stage.setting.line
  stage.script = {
    cues: [[start, 'Daylight'], [start + .5, 'Eclipse']], details: [],
    sample(line) { stage.exposure = line >= start + .5 ? .12 : 1.04 },
  }
  // Exercise draw() with a recording sink instead of creating a WebGL context.
  const engine: InstanceType<typeof Engine> = Object.create(Engine.prototype)
  const samples: number[] = []
  const renderer = { toneMappingExposure: 0, render() { samples.push(this.toneMappingExposure) } }
  const lens = { render(input: typeof renderer) { samples.push(input.toneMappingExposure) } }
  Object.assign(engine, { stage, observer, renderer, discovery: { hidden: true } })
  for (const path of [undefined, lens]) {
    Object.assign(engine, { lens: path })
    engine.draw(0, start)
    engine.draw(0, start + .5)
    engine.draw(3, start + .5)
    engine.draw(0, start)
    assert.deepEqual(samples.splice(0), [1.04, .12, .12, 1.04])
  }
})

test('locked motion turns past the screen edges, with no duplicate turn from pointer events', t => {
  const { camera, cursor, mouse, send, capture } = scene(t)
  cursor.lock('chapter')
  assert.equal(cursor.mode, 'locked')
  const start = camera.position.clone()
  for (let i=0; i<24; i++) mouse(100, -1)
  assert.ok(camera.rotation.y < -2*Math.PI && camera.rotation.x > 0)
  assert.deepEqual(camera.position, start)
  assert.equal(capture.mock.callCount(), 0)
  const facing = camera.rotation.clone()
  send('pointermove', 43, 28, {movementX: 100})
  assert.ok(camera.rotation.equals(facing))
})

test('native Escape frees the cursor; the next scene click only relocks it', t => {
  const { camera, cursor, changeLock, request, send, mouse } = scene(t)
  cursor.lock('chapter')
  mouse(30, 80)
  const facing = camera.rotation.clone(), start = camera.position.clone()
  changeLock(false)
  assert.equal(cursor.mode, 'free')
  mouse(450, 10)
  send('pointermove', 610, 430)
  send('pointerdown', 600, 600, { buttons: 1 })
  send('pointerup', 600, 600)
  assert.equal(request.mock.callCount(), 2)
  assert.equal(cursor.mode, 'locked')
  assert.ok(camera.rotation.equals(facing))
  assert.deepEqual(camera.position, start)
  mouse(50, 0)
  assert.ok(camera.rotation.y < facing.y)
})

test('Escape and focus loss release the mouse without ending the scene or relocking on focus', t => {
  const { observer, cursor, doc, request, send } = scene(t)
  cursor.lock('chapter')
  doc.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' }))
  assert.equal(doc.pointerLockElement, null)
  assert.equal(cursor.mode, 'free')
  assert.ok(observer.active)
  send('pointerdown', 130, 70)
  assert.equal(cursor.mode, 'locked')
  window.dispatchEvent(new Event('blur'))
  window.dispatchEvent(new Event('focus'))
  assert.equal(doc.pointerLockElement, null)
  assert.equal(cursor.mode, 'free')
  assert.equal(request.mock.callCount(), 2)
})

test('a locked click walks toward the center dot, not the old cursor position', t => {
  const { camera, cursor, send, mouse } = scene(t)
  cursor.lock('chapter')
  mouse(0, 130)
  send('pointerdown', 43, 28, { buttons: 1 })
  send('pointerup', 43, 28)
  const z = camera.position.z
  assert.ok(z < 0)
  assert.equal(camera.position.x, 0)
  mouse(90, 0)
  assert.ok(camera.rotation.y < 0 && camera.position.z < z)
})

test('leaving before a pending grant cannot trap the cursor on another screen', t => {
  const { cursor, request, doc, changeLock } = scene(t)
  request.mock.mockImplementation(() => {})
  cursor.lock('chapter')
  cursor.unlock()
  changeLock(true)
  assert.equal(doc.pointerLockElement, null)
  assert.equal(cursor.mode, 'free')
})

test('denied pointer lock allows a click to retry, then falls back to ordinary mouse look', async t => {
  const { camera, cursor, doc, request, send } = scene(t)
  request.mock.mockImplementation(() => Promise.reject(new Error('Pointer lock unavailable')))
  cursor.lock('chapter')
  await Promise.resolve()
  assert.equal(cursor.mode, 'free')
  send('pointerdown', 602, 510)
  await Promise.resolve()
  assert.equal(cursor.mode, 'fallback')
  send('pointerenter', 600, 400)
  send('pointermove', 702, 350)
  assert.ok(camera.rotation.y < 0 && camera.rotation.x > 0)
  const facing = camera.rotation.clone()
  doc.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' }))
  send('pointermove', 100, 350)
  assert.ok(camera.rotation.equals(facing))
})

test('touch still requires a swipe and a swipe does not start a walk', t => {
  const { camera, request, send } = scene(t)
  const touch = { pointerType: 'touch', pointerId: 2 }
  const start = camera.rotation.clone()
  send('pointermove', 300, 200, { ...touch, movementX: 90 })
  assert.ok(camera.rotation.equals(start))
  send('pointerdown', 600, 400, touch)
  send('pointermove', 510, 540, touch)
  send('pointerup', 510, 540, touch)
  assert.ok(camera.rotation.y > 0 && camera.rotation.x < 0)
  assert.equal(camera.position.z, 0)
  assert.equal(request.mock.callCount(), 0)
})
