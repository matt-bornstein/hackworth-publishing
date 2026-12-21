import type { Book } from './story/books'
import type { Cue, Timeline } from './story/score'
import { get } from './ui'
import { division } from './volumes/contract'

// The player owns the clock. Keep one typeset chapter, indexed by the very
// same cues that passage() returns for captions, including scrub previews.
export class ReadingPanel {
  private trigger = get('read-along')
  private panel = get('reading-panel')
  private text = get('reading-text')
  private follow = get('reading-follow')
  private track?: Timeline[number]
  private scenes: Book['settings'][number] = []
  private passages: HTMLElement[] = []
  private onSeek?: (passage: number) => void
  private tabStop?: HTMLElement
  private pointer?: { id: number; x: number; y: number }
  private dragged = false
  private touching = false
  private selecting = false
  private scrollKeys = new Set<string>()
  private idle?: ReturnType<typeof setTimeout>
  private cue?: Cue
  private active?: HTMLElement
  private offset = 0

  constructor(unlock: () => void, onSeek?: (passage: number) => void) {
    this.onSeek = onSeek
    if (onSeek) this.bindPassages()
    this.bindScrolling()
    this.setFollow(this.following)
    this.trigger.onclick = () => {
      if (!this.panel.hidden) return this.close()
      if (!this.track) return
      unlock()
      this.panel.hidden = false
      this.trigger.setAttribute('aria-expanded', 'true')
      this.scrollTo(this.offset)
      this.highlight()
      this.text.focus({ preventScroll: true })
    }
    get('reading-close').onclick = () => this.close()
    this.follow.onclick = () => this.setFollow(!this.following)
    this.panel.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        this.close()
        event.stopPropagation()
      } else if (event.key.startsWith('Arrow')) {
        // Native keyboard scrolling must not also walk or turn the observer.
        event.stopPropagation()
      }
    })
  }

  private bindPassages() {
    // A chapter can have hundreds of cues. Give them one tab stop and let
    // the reader browse without playing anything until explicit activation.
    this.text.setAttribute('aria-description',
      'Tab to the current passage. Use left and right arrows to choose a passage, then Enter or Space to play from there.')
    this.text.addEventListener('focusout', () => this.tabTo(this.active))
    this.text.addEventListener('keydown', event => {
      const passage = (event.target as HTMLElement).dataset.passage
      if (passage === undefined || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        if (this.selected) return
        event.preventDefault()
        const next = this.passages[Number(passage) + (event.key === 'ArrowRight' ? 1 : -1)]
        if (!next) return
        next.focus({ preventScroll: true })
        this.tabTo(next)
        this.show(next)
      } else if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        event.stopPropagation() // Space here must not also toggle the player.
        if (!event.repeat) this.jump(Number(passage))
      }
    })
    this.text.addEventListener('click', event => {
      const passage = (event.target as HTMLElement).dataset.passage
      if (passage === undefined || event.button || event.shiftKey || event.detail > 1) return
      // Assistive-technology clicks have no pointer sequence.
      if (this.dragged && event.detail !== 0) return
      this.jump(Number(passage))
    })
  }

  private bindScrolling() {
    // Do not capture the pointer: keep native text selection and panning.
    // A release can still synthesize a click on the same wrapped passage.
    this.text.addEventListener('pointerdown', event => {
      this.pointer = { id: event.pointerId, x: event.clientX, y: event.clientY }
      this.dragged = false
    })
    const move = (event: PointerEvent) => {
      const p = this.pointer
      if (!p || p.id !== event.pointerId) return
      if (event.type === 'pointercancel' || Math.hypot(event.clientX - p.x, event.clientY - p.y) >= 5) this.dragged = true
      if (event.type !== 'pointermove' || event.buttons === 0) {
        this.pointer = undefined
        this.deferFollow()
      }
    }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerup', move, true)
    document.addEventListener('pointercancel', move, true)

    // Browsers cancel pointer events when they take over a native pan,
    // even if the finger is still down and the page is momentarily still.
    this.text.addEventListener('touchstart', event => {
      this.touching = true
      this.dragged = event.touches?.length > 1
    }, { passive: true })
    this.text.addEventListener('touchmove', () => {
      if (!this.pointer) this.dragged = true
    }, { passive: true })
    const release = (event: TouchEvent) => {
      this.touching = !!event.targetTouches?.length
      if (event.type === 'touchcancel') this.dragged = true
      this.deferFollow()
    }
    this.text.addEventListener('touchend', release)
    this.text.addEventListener('touchcancel', release)
    this.text.addEventListener('wheel', () => this.deferFollow(), { passive: true })
    this.text.addEventListener('keydown', ({ key }) => {
      if (key.startsWith('Arrow') || ['PageUp', 'PageDown', 'Home', 'End'].includes(key)) this.scrollKeys.add(key)
    })
    document.addEventListener('keyup', ({ key }) => {
      if (this.scrollKeys.delete(key)) this.deferFollow()
    }, true)
    document.addEventListener('selectionchange', () => {
      if (this.panel.hidden) return
      const selected = !!this.selected
      if (selected && (this.pointer || this.touching)) this.dragged = true
      if (this.selecting && !selected) this.deferFollow()
      this.selecting = selected
    })
    window.addEventListener('blur', () => {
      this.resetInteraction()
      this.deferFollow()
    })

    this.text.addEventListener('scroll', () => {
      const { scrollTop } = this.text
      if (this.panel.hidden || scrollTop === this.offset) return
      // Reflow can clamp a former position before resize observers run.
      const max = this.text.scrollHeight - this.text.clientHeight
      const clamped = this.offset > max && Math.abs(scrollTop - max) < 1
      this.offset = scrollTop
      if (clamped) return this.reveal()
      // Includes scrollbar drags, assistive scrolling and inertia.
      if (this.pointer || this.touching) this.dragged = true
      this.deferFollow()
    })
    const reflow = () => {
      if (this.panel.hidden) return
      this.offset = this.text.scrollTop
      this.reveal()
    }
    window.addEventListener('resize', reflow)
    document.fonts?.addEventListener('loadingdone', reflow)
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(reflow).observe(this.text)
  }

  private tabTo(passage?: HTMLElement) {
    if (!passage || this.tabStop === passage) return
    if (this.tabStop) this.tabStop.tabIndex = -1
    this.tabStop = passage
    passage.tabIndex = 0
  }

  private get selected() {
    const selection = document.getSelection?.()
    return selection && !selection.isCollapsed &&
      (this.text.contains(selection.anchorNode) || this.text.contains(selection.focusNode))
  }

  private jump(passage: number) {
    if (this.panel.hidden || this.selected) return
    this.text.focus({ preventScroll: true })
    // A deliberate jump ends browsing, not the explicit Follow preference.
    // Let sync() reveal the new cue; never scroll to the previous one first.
    this.clearDelay()
    this.offset = this.text.scrollTop
    this.selecting = false
    if (passage === this.cue?.[1]) this.reveal()
    this.onSeek?.(passage)
  }

  get focused() {
    const element = document.activeElement
    return element instanceof HTMLElement && this.panel.contains(element) ? element : undefined
  }

  private close() {
    this.offset = this.text.scrollTop
    this.resetInteraction()
    this.panel.hidden = true
    this.trigger.setAttribute('aria-expanded', 'false')
    this.trigger.focus({ preventScroll: true })
  }

  private clear() {
    this.resetInteraction()
    this.text.replaceChildren()
    this.passages = []
    this.tabStop = this.active = this.cue = this.track = undefined
    this.scenes = []
    this.offset = 0
  }

  leave() {
    this.panel.hidden = true
    this.trigger.setAttribute('aria-expanded', 'false')
    this.clear()
  }

  sync(book: Book, chapter: number, cue: Cue) {
    const track = book.readings[chapter]
    if (track !== this.track) {
      this.clear()
      this.track = track
      this.scenes = book.settings[chapter]
      const entry = book.chapters[chapter]
      const label = division(entry)
      const title = get('reading-title')
      title.title = title.textContent = label === entry.title ? label : `${label} · ${entry.title}`
    }
    if (this.cue === cue) return
    this.cue = cue
    if (!this.panel.hidden) this.highlight()
  }

  private print({ cues, changes }: Timeline[number]) {
    const page = document.createDocumentFragment()
    let scene = 0, line: number | undefined, paragraph: HTMLElement | undefined
    for (const cue of cues) {
      const [id, start, words] = cue
      if (start === changes[scene]) {
        const heading = document.createElement('h3')
        const number = document.createElement('span')
        number.textContent = `Scene ${scene + 1}`
        heading.append(number, ` ${this.scenes[scene].title}`)
        page.append(heading)
        scene++
        paragraph = undefined
      }
      if (!paragraph || line !== id) {
        line = id
        paragraph = document.createElement('p')
        page.append(paragraph)
      } else paragraph.append(' ')
      const passage = document.createElement('span')
      passage.textContent = words
      if (this.onSeek) {
        passage.dataset.passage = String(start)
        passage.setAttribute('role', 'button')
        passage.tabIndex = -1
        passage.title = 'Play from here'
      }
      paragraph.append(passage)
      this.passages[start] = passage
    }
    this.text.replaceChildren(page)
    this.scrollTo(0)
  }

  private highlight() {
    if (!this.track || !this.cue) return
    if (!this.passages.length) this.print(this.track)
    this.active?.removeAttribute('aria-current')
    this.active = this.passages[this.cue[1]]
    this.active?.setAttribute('aria-current', 'true')
    if (this.onSeek && (!this.tabStop || this.focused !== this.tabStop)) this.tabTo(this.active)
    this.reveal()
  }

  private get following() {
    return this.follow.getAttribute('aria-pressed') === 'true'
  }

  private setFollow(enabled: boolean) {
    this.clearDelay()
    this.follow.setAttribute('aria-pressed', String(enabled))
    this.follow.title = enabled ? 'Stop following the reading' : 'Return to the current passage and follow'
    if (enabled) this.reveal()
  }

  private clearDelay() {
    clearTimeout(this.idle)
    this.idle = undefined
  }

  private resetInteraction() {
    this.clearDelay()
    this.pointer = undefined
    this.touching = this.dragged = this.selecting = false
    this.scrollKeys.clear()
  }

  private deferFollow() {
    if (this.panel.hidden || !this.following) return
    clearTimeout(this.idle)
    this.idle = setTimeout(() => {
      this.idle = undefined
      this.reveal()
    }, 750)
  }

  private reveal() {
    if (!this.active || this.panel.hidden || !this.following) return
    if (this.idle || this.pointer || this.touching || this.scrollKeys.size || this.selected) return
    this.show(this.active)
  }

  private show(passage: HTMLElement) {
    // The inline span's height covers all wrapped lines. Move only this
    // scrollport and only by the amount clipping the nearest edge.
    const { offsetTop: top, offsetHeight: height } = passage
    const { scrollTop, clientHeight } = this.text
    if (!clientHeight || !height) return
    const bottom = top + height
    if (height > clientHeight) {
      // Start overlong cues at the first line. Leave a reader who is
      // already partway through one there, without oscillating on resize.
      if (top > scrollTop || bottom <= scrollTop) this.scrollTo(top)
      else if (bottom < scrollTop + clientHeight) this.scrollTo(bottom - clientHeight)
    } else if (top < scrollTop) this.scrollTo(top)
    else if (bottom > scrollTop + clientHeight) this.scrollTo(bottom - clientHeight)
  }

  private scrollTo(position: number) {
    this.text.scrollTop = Math.max(0, position)
    // The actual (possibly clamped) destination identifies our scroll event.
    this.offset = this.text.scrollTop
  }
}
