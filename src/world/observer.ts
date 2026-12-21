import * as T from 'three'
import { reduceMotion } from '../ui'
import { clearSegment, move, walkable } from './movement'
import { route } from './routes'
import type { SceneCursor } from './scene-cursor'
import type { Point, Stage } from './stage'
import { group, half, mesh } from './workshop'

const { clamp, damp } = T.MathUtils
const floor = new T.Plane(new T.Vector3(0, 1, 0), 0)
const ray = new T.Raycaster()
const origin = new T.Vector3()
const clip = new T.Vector3()
const maxPitch = 1.29

function pathLights(stage: Stage) {
  const route = group(stage.live)
  const shape = new T.Shape()
  shape.moveTo(0, -.176)
  shape.lineTo(.239, .068)
  shape.lineTo(.239, .183)
  shape.lineTo(0, -.046)
  shape.lineTo(-.239, .183)
  shape.lineTo(-.239, .068)
  shape.closePath()
  const geo = new T.ShapeGeometry(shape)
  const lights = Array.from({ length: 4 }, () => {
    const mat = new T.MeshBasicMaterial({
      color: 0xffdf99, toneMapped: false, depthWrite: false, side: T.DoubleSide, transparent: true,
      polygonOffset: true, polygonOffsetUnits: -1,
    })
    const m = mesh(route, geo, mat, 0, 0, 0)
    return { m, mat }
  })
  return { route, lights }
}

export class Observer {
  readonly camera = new T.PerspectiveCamera(59, 1, .04, 420)
  private stage?: Stage
  private signs?: ReturnType<typeof pathLights>
  private keys = new Set<string>()
  private pointer?: { id: number; x: number; y: number; moved: boolean }
  private lastMouse?: T.Vector2
  private stick?: { id: number; x: number; y: number }
  private axis = new T.Vector2()
  private point = new T.Vector3()
  private path: Point[] = []
  private trail?: { start: Point; target: Point; waypoints: Point[] }
  private lookAt?: Point
  private distance = 0
  private yaw = 0
  private pitch = 0
  private canvas: HTMLCanvasElement
  private marker: HTMLElement
  private joystick: HTMLElement
  private position: Point = [0, 0]
  guided = true
  active = false

  constructor(canvas: HTMLCanvasElement, marker: HTMLElement, joystick: HTMLElement, cursor: SceneCursor) {
    this.canvas = canvas
    this.marker = marker
    this.joystick = joystick
    this.bind(cursor)
    this.camera.rotation.order = 'YXZ'
  }

  load(stage?: Stage) {
    this.stage = stage
    this.signs = stage && pathLights(stage)
    this.marker.hidden = true
    this.reset()
  }

  release() {
    this.keys.clear()
    this.axis.set(0, 0)
    this.lastMouse = undefined
    this.pointer = this.stick = this.lookAt = this.trail = undefined
    this.path = []
    this.joystick.classList.remove('held')
    this.joystick.style.removeProperty('--stick')
  }

  reset() {
    this.release()
    const stage = this.stage
    if (!stage) return
    this.distance = 0
    this.position = [...stage.start]
    const dx = stage.look[0] - this.position[0], dz = stage.look[1] - this.position[1]
    this.yaw = Math.atan2(-dx, -dz)
    this.pitch = Math.atan2(stage.lookHeight - stage.heightAt(...stage.start) - 1.588, Math.hypot(dx, dz))
    this.update(0)
  }

  private look(dx: number, dy: number, speed: number) {
    if (!dx && !dy) return
    this.lookAt = undefined
    this.yaw -= dx * speed
    this.pitch = clamp(this.pitch - dy * speed, -maxPitch, maxPitch)
  }

  private walkTo(x: number, y: number) {
    this.path = []
    this.lookAt = undefined
    if (!this.stage) return
    ray.setFromCamera(new T.Vector2(x, y), this.camera)
    floor.constant = -this.stage.heightAt(...this.position)
    const hit = ray.ray.intersectPlane(floor, origin)
    if (hit) this.path = route(this.stage,this.position,[hit.x,hit.z])
  }

  private bind(cursor: SceneCursor) {
    const { joystick, canvas } = this
    window.addEventListener('keydown', e => {
      if (!this.active || e.altKey || e.metaKey || e.ctrlKey || (e.target instanceof HTMLInputElement)) return
      if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(e.code)) {
        this.keys.add(e.code)
        e.preventDefault()
      }
    })
    window.addEventListener('keyup', e => this.keys.delete(e.code))
    window.addEventListener('blur', () => this.release())

    // Locked client coordinates never change. Only relative mouse motion
    // drives this mode, including after passing the physical screen edge.
    canvas.ownerDocument.addEventListener('mousemove', e => {
      if (this.active && cursor.mode === 'locked') this.look(e.movementX, e.movementY, .003)
    })
    canvas.addEventListener('pointerenter', e => {
      if (cursor.mode === 'fallback' && e.pointerType === 'mouse') this.lastMouse = new T.Vector2(e.clientX, e.clientY)
    })
    canvas.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse') this.lastMouse = undefined
    })
    canvas.addEventListener('pointerdown', e => {
      if (!this.active || this.pointer || e.button !== 0) return
      canvas.focus({ preventScroll: true })
      if (cursor.mode === 'locked') {
        this.walkTo(0, 0)
        return
      }
      if (e.pointerType === 'mouse' && cursor.mode === 'free') {
        // The click that returns from the HUD must not start a walk.
        cursor.lock('scene')
        return
      }
      canvas.setPointerCapture(e.pointerId)
      this.path = []
      this.lookAt = undefined
      this.pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false }
    })
    canvas.addEventListener('pointermove', e => {
      const p = this.pointer
      const mouse = e.pointerType === 'mouse'
      if (!this.active || (p && p.id !== e.pointerId)) return
      if (mouse && cursor.mode !== 'fallback') return
      if (!p && !mouse) return
      const last = p ?? this.lastMouse
      const dx = last ? e.clientX - last.x : e.movementX
      const dy = last ? e.clientY - last.y : e.movementY
      if (mouse) (this.lastMouse ??= new T.Vector2()).set(e.clientX, e.clientY)
      if (p) {
        // Allow a little movement during a floor click or tap.
        if (!p.moved && Math.hypot(dx, dy) < 4) return
        p.moved = true
        p.x = e.clientX
        p.y = e.clientY
      }
      if (!p && e.buttons) return
      this.look(dx, dy, mouse ? .003 : e.pointerType === 'touch' ? .0062 : .0042)
    })
    canvas.addEventListener('pointerup', e => {
      const p = this.pointer
      if (!p || e.pointerId !== p.id) return
      this.pointer = undefined
      if (e.pointerType === 'mouse') this.lastMouse?.set(e.clientX, e.clientY)
      if (!p.moved) this.walkTo(2 * e.clientX / innerWidth - 1, 1 - 2 * e.clientY / innerHeight)
    })
    canvas.addEventListener('lostpointercapture', e => {
      if (this.pointer?.id === e.pointerId) this.pointer = undefined
    })
    joystick.addEventListener('pointerdown', e => {
      if (!this.active || this.stick) return
      joystick.setPointerCapture(e.pointerId)
      const bounds = joystick.getBoundingClientRect()
      this.stick = { id: e.pointerId, x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 }
      joystick.classList.add('held')
      axis(e)
    })
    const axis = (e: PointerEvent) => {
      if (this.stick?.id !== e.pointerId) return
      this.axis.set(e.clientX - this.stick.x, e.clientY - this.stick.y).multiplyScalar(1 / 29).clampLength(0, 1)
      joystick.style.setProperty('--stick', `translate(${this.axis.x * 25}px, ${this.axis.y * 25}px)`)
    }
    joystick.addEventListener('pointermove', axis)
    joystick.addEventListener('lostpointercapture', () => {
      this.stick = undefined
      this.axis.set(0, 0)
      joystick.classList.remove('held')
      joystick.style.removeProperty('--stick')
    })
    this.marker.addEventListener('click', () => {
      if (!this.active || !this.stage) return
      this.lookAt = [this.point.x, this.point.z]
      this.path = route(this.stage,this.position,this.lookAt,2.6)
    })
  }

  private guide(stage: Stage) {
    const { route: arrows, lights } = this.signs!
    arrows.visible = this.guided
    this.marker.hidden = !this.guided
    if (!this.guided) return
    const target = stage.focus
    target.anchor.getWorldPosition(this.point)
    this.point.y += target.y
    const [x, z] = this.position, dx = this.point.x - x, dz = this.point.z - z
    const d = Math.hypot(dx, dz)
    // Reuse the trail while looking around. Moving speakers and the
    // observer can each invalidate it, but a camera turn alone cannot.
    const goal: Point = [this.point.x,this.point.z]
    const trail = this.trail
    if (!trail || Math.hypot(trail.start[0]-x,trail.start[1]-z) > .55 ||
        Math.hypot(trail.target[0]-goal[0],trail.target[1]-goal[1]) > .85 ||
        (trail.waypoints.length && !clearSegment(this.position,trail.waypoints[0],stage.walls))) {
      this.trail = { start:this.position, target:goal, waypoints:route(stage,this.position,goal) }
    }
    const path = this.trail!.waypoints
    let a = x, b = z, offset = 0, j = 0
    for (let i = 0; i < lights.length; i++) {
      const { m, mat } = lights[i]
      const dist = 2.58 + i * .8
      m.visible = false
      while (j < path.length) {
        const [c,e] = path[j]
        const length = Math.hypot(c-a,e-b)
        if (offset+length < dist || !length) {
          a = c
          b = e
          offset += length
          j++
          continue
        }
        const ratio = (dist-offset)/length
        const u = a+(c-a)*ratio, v = b+(e-b)*ratio
        m.visible = (j+1 < path.length || offset+length > dist+.87) && walkable(u,v,stage.bounds,stage.walls)
        m.position.set(u, stage.heightAt(u,v) + .073, v)
        m.rotation.set(-half, Math.atan2(c-a,e-b), 0, 'YXZ')
        mat.opacity = reduceMotion.matches ? .86 : .67 + .29 * Math.cos(4 * stage.elapsed - i * 1.6)
        break
      }
    }
    clip.copy(this.point).applyMatrix4(this.camera.matrixWorldInverse)
    const behind = clip.z >= -.03, sign = clip.x >= 0 ? 1 : -1
    clip.applyMatrix4(this.camera.projectionMatrix)
    const narrow = innerWidth < 680
    const left = narrow ? 34 : 84, top = narrow ? 143 : 134
    const right = innerWidth - left, bottom = Math.max(top + 15, innerHeight - (narrow ? 215 : 170))
    const px = behind ? sign === 1 ? right : left : (1 + clip.x) / 2 * innerWidth
    const py = behind ? innerHeight / 2 : (1 - clip.y) / 2 * innerHeight - 17
    const ox = clamp(px, left, right), oy = clamp(py, top, bottom)
    const edge = behind || ox !== px || oy !== py
    const r = behind ? -sign * 90 : edge ? Math.atan2(oy - py, ox - px) * 180 / Math.PI + 90 : 0
    this.marker.style.transform = `translate3d(${ox}px,${oy}px,0) translate(-50%,-100%)`
    this.marker.style.setProperty('--direction', `${r}deg`)
    this.marker.classList.toggle('edge', edge)
    this.marker.classList.toggle('near', !edge && d < 2.4)
    const text = this.marker.querySelector('span')!
    if (text.textContent !== target.label) {
      text.textContent = target.label
      this.marker.setAttribute('aria-label', `Follow: ${target.label}`)
    }
  }

  update(dt: number) {
    const stage = this.stage
    if (!stage) return
    const pressed = (...codes: string[]) => Number(codes.some(k => this.keys.has(k)))
    const along = pressed('KeyW','ArrowUp') - pressed('KeyS','ArrowDown') - this.axis.y
    const side = pressed('KeyD') - pressed('KeyA') + this.axis.x
    const turn = pressed('ArrowLeft') - pressed('ArrowRight')
    if (turn || along || side) {
      this.path = []
      this.lookAt = undefined
    }
    this.yaw += turn * 1.768 * dt
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw)
    const [x,z] = this.position
    const speed = dt * (pressed('ShiftLeft','ShiftRight') ? 4.61 : 2.15)
    let dx = side * c - along * s, dz = -side * s - along * c, step = speed / Math.max(1, Math.hypot(dx,dz))
    if (this.path.length && !clearSegment(this.position,this.path[0],stage.walls)) {
      this.path = route(stage,this.position,this.path.at(-1)!)
    }
    if (this.path.length) {
      dx = this.path[0][0] - x
      dz = this.path[0][1] - z
      const d = Math.hypot(dx, dz)
      step = Math.min(1, speed / Math.max(d, .001))
      if (d <= speed + .0001) this.path.shift()
    }
    if (this.lookAt) {
      const facing = this.path.length > 1 ? this.path[0] : this.lookAt
      const a = Math.atan2(x - facing[0], z - facing[1]) - this.yaw
      this.yaw += damp(0, Math.atan2(Math.sin(a), Math.cos(a)), 5.7, dt)
      this.pitch = damp(this.pitch, -.082, 5, dt)
      if (!this.path.length && Math.cos(a) > .99995) this.lookAt = undefined
    }
    this.position = move([x, z], dx * step, dz * step, stage.bounds, stage.walls)
    const moved = Math.hypot(this.position[0] - x, this.position[1] - z)
    if (dt && moved < .0001 && Math.hypot(dx,dz) > .01) this.path = []
    this.distance += moved
    const bob = reduceMotion.matches || moved < .0002 ? 0 : .014 * Math.sin(this.distance * 8.4)
    this.camera.position.set(this.position[0], stage.heightAt(...this.position) + 1.588 + bob, this.position[1])
    this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ')
    this.camera.updateMatrixWorld()
    this.guide(stage)
  }
}
