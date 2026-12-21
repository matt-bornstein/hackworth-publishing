export type CursorMode = 'free' | 'locked' | 'fallback'

// Created before the WebGL engine: the chapter click carries the user
// activation needed for pointer lock, which can expire while a set loads.
export class SceneCursor {
  private canvas: HTMLCanvasElement
  private changed: (mode: CursorMode) => void
  private pending?: 'chapter' | 'scene'
  private current: CursorMode = 'free'

  constructor(canvas: HTMLCanvasElement, changed: (mode: CursorMode) => void) {
    this.canvas = canvas
    this.changed = changed
    const doc = canvas.ownerDocument
    doc.addEventListener('pointerlockchange', () => {
      if (doc.pointerLockElement === canvas) {
        // A grant can arrive after the user has left or dismissed a request.
        if (!this.pending && this.current === 'free') doc.exitPointerLock()
        else this.set('locked')
      } else if (this.current === 'locked') {
        // Browsers normally consume Escape without sending a key event.
        this.set('free')
      }
    })
    doc.addEventListener('pointerlockerror', () => this.failed())
    doc.addEventListener('keydown', e => {
      if (e.key === 'Escape' || e.code === 'Escape') this.unlock()
    })
    window.addEventListener('blur', () => this.unlock())
  }

  get mode() { return this.current }

  private set(mode: CursorMode) {
    this.pending = undefined
    if (mode === this.current) return
    this.current = mode
    this.changed(mode)
  }

  private failed() {
    // Some browsers require a click on the visible canvas itself. If that
    // also fails (e.g. an embedded view), keep ordinary mouse look available.
    if (this.pending) this.set(this.pending === 'chapter' ? 'free' : 'fallback')
  }

  lock(source: 'chapter' | 'scene') {
    if (this.current !== 'free' || this.pending) return
    if (!this.canvas.requestPointerLock) return this.set('fallback')
    this.pending = source
    try {
      // Older browsers report the result by events only.
      this.canvas.requestPointerLock()?.catch(() => this.failed())
    } catch {
      this.failed()
    }
  }

  unlock() {
    this.set('free')
    const doc = this.canvas.ownerDocument
    if (doc.pointerLockElement === this.canvas) doc.exitPointerLock()
  }
}
