import { Euler, MathUtils, PerspectiveCamera, Quaternion, Vector2 } from 'three'
import { Binding, H, spineRound, thickness, W, type Edition } from './binding'
import { Shelf, shelfLayout } from './shelf'
import { publisher } from './volumes/catalog'
import { animate, get, reduceMotion } from './ui'

const { clamp, lerp, smootherstep } = MathUtils
const { abs, cos, sin, PI, max, min } = Math
const distance = 6400
const restingTilt = .058
const homeTurn = -PI / 6
const spineOut = new Quaternion().setFromEuler(new Euler(0, PI/2, 0))

export class Bookshelf {
  private view = get('binding')
  private camera = new PerspectiveCamera(30, 1, 1, 15000)
  private shelf: Shelf
  private books: Binding[]
  private index: number
  private pan = 0
  private limit = 0
  private pull = 0
  private opening = 0
  private zoom = 0
  private chapterRow = 0
  // The display has its own remembered orientation. A pulled book can
  // still turn independently, and the open spread always faces the reader.
  private orbit = new Vector2(homeTurn, 0)
  // Browsing zooms in on the spines. Passing through straight ahead on
  // a drag must not zoom in or hide the outer books.
  private overview = 1
  private yaw = 0
  private pitch = 0
  private eye = new Vector2()
  private width = 380
  private moving = false
  private pulling?: { followUp?: 'shelf' | 'contents' }
  private dragging = false
  private resetTime = 0
  private motionId = 0
  private onTurn: (opening?: Edition) => void

  constructor(editions: readonly [Edition, ...Edition[]], onTurn: (opening?: Edition) => void) {
    this.onTurn = onTurn
    this.books = editions.map((edition, i) => new Binding(edition, i))
    this.index = Math.floor(this.books.length / 2)
    this.shelf = new Shelf(this.view, this.books)
    this.books.forEach((book, i) => {
      // Keyboard and assistive activation. Pointers hit the rendered mesh.
      book.trigger.onclick = e => { if (!e.detail) this.activate(i) }
      book.trigger.onfocus = () => {
        if (this.moving || this.pull || this.index===i) return
        if (this.limit && this.canBrowse) this.browse(i)
        else this.index = i
      }
    })
    this.bindParallax()
    this.bindDrag()
    this.resize()
    this.setPage()
    window.addEventListener('resize', () => this.resize())
    get('open').onclick = () => this.activate(this.index)
    get('put-back').onclick = get('close-book').onclick = () => this.putBack()
    get('next').onclick = e => {
      if (this.opened) this.current.edition.read(0, e.pointerType)
    }
    get('previous-book').onclick = () => this.step(-1)
    get('next-book').onclick = () => this.step(1)
    get('reset-shelf').onclick = () => this.resetShelf()
  }

  private get current() { return this.books[this.index] }
  private get atHome() { return this.overview === 1 && abs(this.orbit.x - homeTurn) + abs(this.orbit.y) < 1e-6 }
  private get canBrowse() { return this.atHome || !this.overview }
  get opened() { return this.opening === 1 && !this.moving }
  get selected() { return this.pull ? this.current.edition : undefined }

  private resize() {
    const viewport = get('library')
    if (viewport.hidden || !viewport.clientWidth || !viewport.clientHeight) return
    const w = viewport.clientWidth, h = viewport.clientHeight
    this.shelf.setSize(w, h)
    const layout = shelfLayout(w, h, this.shelf.row.span)
    this.limit = layout.pan
    this.pan = clamp(this.pan, -this.limit, this.limit)
    get('previous-book').hidden = get('next-book').hidden = !this.limit
    get('shelf-actions').toggleAttribute('data-browsable', this.limit > 0)
    this.draw()
  }

  private draw() {
    const { width: w, height: h } = this.shelf.getSize()
    const { span, centers, pullDistance, depth: rowDepth } = this.shelf.row
    const layout = shelfLayout(w, h, span)
    const compact = h < 570, single = w < 664 && h > w
    const openMargin = compact ? 135 : clamp(h * .28, single ? 211 : 158, 240)
    const openScale = max(.08, min((w - (single ? 38 : 88)) / (single ? W : 2 * W),
      (h - openMargin) / (H + 25)))
    const slide = smootherstep(this.pull, 0, .56)
    const clear = smootherstep(this.pull, .2, .56)
    const approach = smootherstep(this.pull, 0, .82)
    const present = smootherstep(this.pull, .44, 1)
    const lift = smootherstep(this.opening, 0, .7)
    const exit = smootherstep(this.opening, 0, .55)
    const fold = smootherstep(this.opening, .21, 1)
    const scale = lerp(layout.scale, openScale, fold)
    const center = lerp(layout.center, (h - (compact ? 47 : 81)) / 2, exit)
    this.width = W * scale
    // Keep the exact framing the reader chose, including a panned close-up.
    // The only camera motion on selection is a dolly back from that distance.
    const turn = this.orbit.x, tilt = restingTilt + this.orbit.y
    const { rack } = this.shelf
    rack.rotation.set(tilt, turn, 0, 'XYZ')
    const pan = this.pan * (1 - this.overview)
    const overviewZ = max(distance * 1.14, this.shelf.fit(rack.quaternion, distance, layout))
    const shelfZ = lerp(distance, overviewZ, this.overview)
    // Make room as the book slides out, before its corners start to turn.
    const dolly = shelfZ * .15 * slide
    const retreat = (shelfZ - distance + dolly) * (1 - lift)
    get('orbit-hint').hidden = !this.atHome
    get('reset-shelf').hidden = this.atHome
    const buttonGap = compact ? 24 : 47
    const openControls = center + 740 * openScale + buttonGap
    const coverControls = lerp(layout.controls,layout.coverControls,present)
    get('book-actions').style.top = `${lerp(coverControls, openControls, lift)}px`
    this.camera.fov = MathUtils.radToDeg(2 * Math.atan(h / (2 * distance * scale)))
    // Off-axis projection: looking across the shelf reveals its depth
    // without making the book move away from the pointer.
    const eyeX = this.eye.x * (1 - exit), eyeY = this.eye.y * (1 - exit)
    const cameraZ = distance * (1 - this.zoom * .94) + retreat
    // A near plane at 1 wasted nearly all of the depth buffer between the
    // eye and the row. Resolve even the narrow gaps between neighboring boards.
    this.camera.near = min(cameraZ, distance) * .25
    this.camera.far = max(15000, cameraZ + span + 2*H)
    this.camera.position.set(eyeX + this.zoom * (single ? 0 : W * .47),
      eyeY + this.zoom * (365 - this.chapterRow * 109), cameraZ)
    this.camera.setViewOffset(w, h, -eyeX * scale, h / 2 - center + eyeY * scale, w, h)

    this.shelf.place(pan, exit * h / scale, exit, turn, tilt)
    const shelved = rack.quaternion.clone().multiply(spineOut)
    // Project the pull toward the viewer onto the slot's axes. From a side
    // view, don't send the book a full case depth sideways across the screen.
    const out = cos(turn) * cos(tilt), up = max(0, sin(tilt))
    const travel = slide * (out * out + up * up)
    const advance = pullDistance * travel * out
    const rise = max(H * travel * up, clear * 48)
    this.books.forEach((book, i) => {
      const { volume, edition } = book
      const selected = i === this.index && this.pull > 0
      const x = centers[i] - pan
      this.shelf.shade(i, selected ? advance : 0, selected ? clear : 0)
      // Keep offscreen slots in sync while browsing. The renderer clips
      // triangles; a zoom or pan never has to remount a disappearing book.
      volume.visible = selected || exit < 1
      if (!volume.visible) return
      const size = edition.height / H
      const z = rowDepth/2 - (W/2 + spineRound) * size, y = (edition.height - H) / 2
      volume.quaternion.copy(shelved)
      volume.position.set(x, y + (selected ? rise : 0), z + (selected ? advance : 0))
        .applyQuaternion(rack.quaternion).add(rack.position)
      if (!selected) {
        volume.scale.set(size, size, edition.breadth / thickness)
        book.unfold(0, single, 0)
        return
      }
      // From here on, aim at the viewer, not the shelf's local front.
      const yaw = (.24 + this.yaw) * (1 - lift)
      const pitch = lerp(this.pitch - .062, -.082, lift)
      volume.quaternion.slerp(new Quaternion().setFromEuler(new Euler(pitch, yaw, 0)), present)
      const depth = (W/2 + spineRound) * abs(sin(yaw)) + edition.breadth/2 * abs(cos(yaw))
      const fit = min(1, H/2 / (H/2 * cos(this.pitch) + depth * abs(sin(this.pitch))))
      const closeUp = lerp(1,layout.presentation,present*(1-lift))
      volume.scale.set(lerp(size,1,lift), lerp(size,1,lift), lerp(edition.breadth / thickness,1,lift)).multiplyScalar(fit*closeUp)
      // Compensate for the off-axis projection and the whole dolly. The
      // cover stays the same size at any shelf angle or overview distance.
      const margin = w<h && layout.presentation>1 ? -100 : compact ? -68 : -31
      const reach = pullDistance * (1 - lift)
      // Bring the book toward screen center before drawing it close. This
      // keeps the outer titles in frame on a zoomed-out portrait shelf.
      volume.position.set(lerp(volume.position.x, eyeX * reach / distance, approach),
        lerp(volume.position.y, eyeY * reach / distance, approach) + margin * (1 - lift) * present,
        lerp(volume.position.z, reach, approach) + retreat * present)
      book.unfold(fold, single, slide)
    })
    this.shelf.render(this.camera, this.pull ? this.current : undefined)
  }

  step(direction: -1 | 1) {
    if (this.opened) return this.current.contentsPages.step(direction)
    if (this.pull || this.moving || this.dragging || this.books.length === 1) return
    this.browse(clamp(this.index + direction, 0, this.books.length - 1))
  }

  private browse(index: number) {
    this.index = index
    const id = ++this.motionId, from = this.pan
    const to = clamp(this.shelf.row.centers[index], -this.limit, this.limit)
    this.navigation()
    if (to === from && !this.overview) return this.focus()
    const angle = this.orbit.clone(), overview = this.overview
    void animate(310, t => {
      if (id !== this.motionId) return
      const u = smootherstep(t, 0, 1)
      this.pan = lerp(from, to, u)
      this.overview = overview * (1-u)
      this.orbit.copy(angle).multiplyScalar(1-u)
      this.draw()
      if (t === 1) this.focus()
    })
  }

  private navigation() {
    get<HTMLButtonElement>('previous-book').disabled = this.index === 0
    get<HTMLButtonElement>('next-book').disabled = this.index === this.books.length - 1
  }

  private orient(turn: number, tilt: number) {
    this.eye.set(0, 0)
    // Free horizontal turns, with a bounded vertical arc to avoid inverting
    // the controls. Keep the shortest path home even after multiple spins.
    this.orbit.set(Math.atan2(sin(turn), cos(turn)), clamp(tilt, -PI/2-restingTilt, PI/2-restingTilt))
    if (this.orbit.lengthSq() < 1e-8) this.orbit.set(0, 0)
    this.overview = max(this.overview, smootherstep(this.orbit.length(), 0, abs(homeTurn)))
    this.draw()
  }

  rotateShelf(horizontal: number, vertical: number) {
    if (this.pull || this.moving || this.dragging) return
    this.motionId++
    this.orient(this.orbit.x + horizontal * PI/12, this.orbit.y + vertical * PI/12)
  }

  resetShelf() {
    if (this.atHome || this.pull || this.moving || this.dragging) return
    const id = ++this.motionId, angle = this.orbit.clone()
    const from = homeTurn + Math.atan2(sin(angle.x - homeTurn), cos(angle.x - homeTurn))
    const overview = this.overview, pan = this.pan
    this.eye.set(0, 0)
    return animate(460, t => {
      if (id !== this.motionId) return
      const u = smootherstep(t, 0, 1)
      this.pan = pan * (1-u)
      this.overview = lerp(overview, 1, u)
      this.orbit.set(lerp(from, homeTurn, u), angle.y * (1-u))
      this.draw()
    })
  }

  private bindParallax() {
    const view = this.view
    const goal = new Vector2()
    let frame = 0
    const approach = () => {
      frame = 0
      if (this.moving || this.pull || this.dragging || !this.canBrowse) return
      this.eye.lerp(goal, .16)
      this.draw()
      if (this.eye.distanceTo(goal) > 1) frame = requestAnimationFrame(approach)
    }
    const look = (x: number, y: number) => {
      if (reduceMotion.matches || this.moving || this.pull || this.dragging || !this.canBrowse) return
      goal.set(x * 490, y * 205)
      if (!frame) frame = requestAnimationFrame(approach)
    }
    view.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return
      if (!this.dragging && !this.moving && !this.pull) {
        view.classList.toggle('over-book', this.shelf.pick(e.clientX, e.clientY)?.book !== undefined)
      }
      const { width, height } = this.shelf.getSize()
      look(e.clientX / width - .5, .5 - e.clientY / height)
    })
    view.addEventListener('pointerleave', () => look(0, 0))
  }

  private bindDrag() {
    const view = this.view
    let down: {
      x: number; y: number; id: number; yaw: number; pitch: number; pan: number; overview: number
      book?: number; mode: 'cover' | 'pan' | 'orbit'
    } | undefined
    view.addEventListener('pointerdown', e => {
      if (this.opening || (this.moving && !this.pulling) || e.button || down) return
      const trigger = (e.target as Element).closest<HTMLElement>('.book-trigger')
      const hit = trigger ? { book: Number(trigger.dataset.book) } : this.shelf.pick(e.clientX, e.clientY)
      // A swipe on blank space brings an overflowing row forward to browse.
      // Grabbing the wood, either end, or any binding always turns the unit.
      const browse = this.limit && this.canBrowse && !hit
      const mode = this.pull || this.pulling ? 'cover' : browse ? 'pan' : 'orbit'
      e.preventDefault()
      this.motionId++
      window.clearTimeout(this.resetTime)
      this.dragging = true
      down = { x: e.clientX, y: e.clientY, id: e.pointerId, mode,
        pitch: mode === 'cover' ? this.pitch : this.orbit.y, yaw: mode === 'cover' ? this.yaw : this.orbit.x,
        overview: this.overview,
        pan: this.pan, book: hit?.book }
      view.setPointerCapture(e.pointerId)
    })
    view.addEventListener('pointermove', e => {
      if (!down || down.id !== e.pointerId || this.moving) return
      const dx = e.clientX - down.x, dy = e.clientY - down.y
      if (!view.classList.contains('dragging') && Math.hypot(dx, dy) < 5) return
      view.classList.add('dragging')
      if (down.mode === 'orbit') {
        const unit = max(this.width, 200)
        return this.orient(down.yaw + dx * 2.8/unit, down.pitch + dy * 1.9/unit)
      }
      if (down.mode === 'cover' && down.book === this.index) {
        this.yaw = down.yaw + dx / this.width * 3.5
        this.pitch = clamp(down.pitch + dy / this.width * 1.8, -.84, 1.32)
      } else if (down.mode === 'pan') {
        const remaining = 1 - smootherstep(abs(dx), 0, this.width / 2)
        this.overview = down.overview * remaining
        this.orbit.set(down.yaw * remaining, down.pitch * remaining)
        this.pan = clamp(down.pan - dx * W / this.width, -this.limit, this.limit)
      }
      this.draw()
    })
    const finish = (e: PointerEvent) => {
      if (down?.id !== e.pointerId) return
      const start = down
      down = undefined
      this.dragging = false
      const tap = !view.classList.contains('dragging') && e.type === 'pointerup' &&
        Math.hypot(e.clientX - start.x, e.clientY - start.y) < 5
      view.classList.remove('dragging')
      if (tap) {
        if (start.book !== undefined) this.activate(start.book)
        else if (start.mode === 'cover') void this.putBack()
      } else if (start.mode === 'pan') {
        const xs = this.shelf.row.centers
        // A short overflow may not reach either middle spine's centre.
        // Compare reachable stops or a release can snap to the opposite end.
        const distance = (x: number) => abs(clamp(x, -this.limit, this.limit) - this.pan)
        this.browse(xs.reduce((near, x, i) => {
          const delta = distance(x) - distance(xs[near])
          return delta < 0 || (delta === 0 && abs(x - this.pan) < abs(xs[near] - this.pan)) ? i : near
        }, 0))
      } else if (start.mode === 'cover' && this.pull && !reduceMotion.matches) {
        this.resetTime = window.setTimeout(() => this.settle(), 2600)
      }
    }
    view.addEventListener('pointerup', finish)
    view.addEventListener('pointercancel', finish)
    view.addEventListener('lostpointercapture', finish)
  }

  private async settle() {
    const current = ++this.motionId, pitch = this.pitch
    const yaw = Math.atan2(sin(this.yaw), cos(this.yaw))
    if (abs(pitch) + abs(yaw) < .001) {
      this.yaw = this.pitch = 0
      return
    }
    await animate(this.moving ? 385 : 800, t => {
      if (current !== this.motionId) return
      this.yaw = (1 - smootherstep(t, 0, 1)) * yaw
      this.pitch = (1 - smootherstep(t, 0, 1)) * pitch
      this.draw()
    })
  }

  private setPage() {
    const book = this.selected
    const view = this.opening ? 'contents' : book ? 'cover' : 'shelf'
    get('library').dataset.view = view
    get('book-actions').inert = false
    get('shelf-actions').hidden = view !== 'shelf'
    get('cover-actions').hidden = view !== 'cover'
    get('contents-actions').hidden = view !== 'contents'
    get('book-title').textContent = book ? `${book.title} by ${book.author}` : `${publisher} bookshelf`
    get('about-label').textContent = book ? 'About this edition' : `About ${publisher}`
    this.books.forEach((binding, i) => {
      binding.trigger.tabIndex = book ? -1 : 0
      binding.contents.inert = view !== 'contents' || this.index !== i
    })
    this.navigation()
  }

  focus(chapter = 0) {
    const target = this.opening ? this.current.contents.querySelectorAll<HTMLButtonElement>('.chapter-link')[chapter] ?? get('close-book')
      : this.pull ? get('open') : this.current.trigger
    target.focus({ preventScroll: true })
  }

  private activate(index: number) {
    if (this.opening) return
    if (this.pulling && index === this.index) {
      this.pulling.followUp = 'contents'
      return
    }
    if (this.moving || this.dragging) return
    const open = this.pull === 1 && this.index === index
    void this.moveTo(open ? 'contents' : 'cover', index)
  }

  putBack() {
    if (this.pulling) {
      this.pulling.followUp = 'shelf'
      return
    }
    if (this.pull) return this.moveTo('shelf', this.index)
    return this.resetShelf()
  }

  private async moveTo(target: 'shelf' | 'cover' | 'contents', index: number): Promise<void> {
    if (this.moving || this.dragging) return
    this.moving = true
    window.clearTimeout(this.resetTime)
    get('library').dataset.view = 'turning'
    get('book-actions').inert = true
    this.current.contents.inert = true
    await this.settle()
    // A change of title reverses the previous pull before starting the next.
    if (this.opening || target === 'contents') {
      if (target === 'contents') this.current.contentsPages.reveal(0)
      this.onTurn(target === 'contents' ? this.current.edition : undefined)
      await animate(920, t => {
        this.opening = target === 'contents' ? t : 1 - t
        this.draw()
      })
    }
    if (this.pull && (index !== this.index || target === 'shelf')) {
      await animate(440, t => {
        this.pull = 1 - t
        this.draw()
      })
    }
    this.index = index
    if (target === 'cover') {
      // A quick second click can arrive before the cover finishes turning.
      this.pulling = {}
      await animate(540, t => {
        this.pull = t
        this.draw()
      })
    }
    this.moving = false
    const next = this.pulling?.followUp
    this.pulling = undefined
    if (next) return this.moveTo(next, index)
    this.setPage()
    this.focus()
  }

  async enter(chapter: number) {
    this.moving = true
    this.chapterRow = this.current.contentsPages.reveal(chapter)
    get('library').inert = true
    get('library').dataset.view = 'entering'
    await animate(980, t => {
      this.zoom = t * t
      this.draw()
    })
  }

  show(open: boolean, chapter = 0) {
    this.zoom = this.yaw = this.pitch = 0
    this.moving = false
    this.pull = this.opening = open ? 1 : 0
    if (open) this.current.contentsPages.reveal(chapter)
    get('library').hidden = get('library').inert = false
    this.setPage()
    this.resize()
  }
}
