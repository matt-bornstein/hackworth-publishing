import { Group, MathUtils, Scene } from 'three'
import { CSS3DObject } from 'three/addons/renderers/CSS3DRenderer.js'
import { sceneCount, showScenes } from './dialog'
import type { Book } from './story/books'
import { icon } from './ui'
import { division } from './volumes/contract'

export interface Edition {
  title: string
  author: string
  imprint: string
  artwork: string
  cloth: string
  height: number
  breadth: number
  book: Book
  read: (chapter: number, pointerType: string, scene?: number) => void
  about: () => void
}

// The two signatures hinge around the sewing line, at x=0. The type on the
// inside sheets stays real, selectable-by-keyboard HTML in the 3D scene.
export const W = 1000, H = 1450, thickness = 192, spineRound = 28, board = 17
const paper = thickness / 2 - board
const turn = Math.PI

// Only the unfolding spread is projected as HTML. Its outer faces are also
// the attachment points for the opaque, textured meshes used while shut.
function face(parent: Group, kind: string, w: number, h: number, x: number, y: number, z: number,
  rx = 0, ry = 0) {
  const el = document.createElement('div')
  el.className = `book-piece ${kind}`
  el.style.width = `${w}px`
  el.style.height = `${h}px`
  const part = new CSS3DObject(el)
  part.position.set(x, y, z)
  part.rotation.set(rx, ry, 0)
  parent.add(part)
  return part
}

function signature(parent: Group, side: 1 | -1) {
  const front = side === 1
  const outside = front ? 0 : turn
  const inside = front ? turn : 0
  const z = side * (paper + board / 2)
  const shadow = face(parent, 'contact', W, H - 4, W / 2, 0, side * (thickness / 2 + 5), 0, inside)
  shadow.element.style.pointerEvents = 'none'
  const liner = face(parent, 'endpaper', W, H, W / 2, 0, side * paper, 0, inside)
  face(parent, 'board', board + 2, H - 2, W - .5, 0, z, 0, turn / 2)
  face(parent, 'board', board + 2, H - 2, .5, 0, z, 0, -turn / 2)
  face(parent, 'pages fore-edge', paper + 1, H - 28, W - 18, 0, side * paper / 2, 0, turn / 2)
  for (const s of [-1, 1]) {
    face(parent, 'board', W, board + 1, W / 2, s * (H / 2 - .5), z, -s * turn / 2)
    face(parent, `pages ${front ? 'upper' : 'lower'}`, W - 17, paper + 1,
      (W - 17) / 2, s * (H / 2 - 14), side * paper / 2, -s * turn / 2)
  }
  const cover = face(parent, `leather ${front ? 'cover' : 'back'}`, W, H, W / 2, 0, side * thickness / 2, 0, outside)
  cover.element.setAttribute('aria-hidden', 'true')
  const leaf = face(parent, `sheet ${front ? 'left' : 'right'}`, W - 17, H - 28,
    (W - 17) / 2, 0, -side * .3, 0, inside)
  return { cover, leaf, shadow, liner }
}

// Both renderers wrap the same print over the same two curved shoulders.
const shoulder = Array.from({ length: 7 }, (_, i) => {
  const a = i * turn / 12
  return [-spineRound * Math.sin(a), -thickness / 2 + 20 * (1 - Math.cos(a))]
})
export const profile = [...shoulder, ...shoulder.map(([x,z]) => [x,-z]).reverse()]

function bindingCloth(root: Scene) {
  const spine = new Group()
  root.add(spine)
  let offset = 0
  const strips = profile.slice(1).map(([u,v], i) => {
    const [x,z] = profile[i]
    const length = Math.hypot(u - x, v - z)
    const part = face(spine, 'spine', length + 2, H, (x + u) / 2, 0, (z + v) / 2,
      0, -Math.atan2(v - z, u - x))
    part.element.style.backgroundPosition = `${-offset}px center`
    part.element.style.setProperty('--shade', String(.54 * (1 - (v - z) / length)))
    offset += length
    return part
  })
  strips.forEach(strip => { strip.element.style.backgroundSize = `${offset}px 100%` })
  for (const s of [-1, 1]) {
    face(spine, 'headband', 2 * spineRound, thickness, 0, s * (H / 2 - 2), 0, -s * turn / 2)
  }
  return spine
}

function printPages(left: HTMLElement, right: HTMLElement, edition: Edition) {
  left.innerHTML = `
    <div class="title-page">
      <div class="printer-mark">✦</div>
      <div class="title-type"></div>
      <div class="byline"></div>
      <img alt="">
      <div class="colophon"></div>
    </div>`
  left.querySelector('.title-type')!.textContent = edition.title
  if (edition.title.split(' ').some(word => word.length > 10)) left.classList.add('long-title')
  if (edition.title.length>22) left.classList.add('multi-line')
  left.querySelector('.byline')!.textContent = edition.author
  left.querySelector('img')!.src = `${edition.artwork}/frontispiece.webp`
  left.querySelector('.colophon')!.textContent = edition.imprint
  right.innerHTML = `
    <nav aria-label="Table of contents" class="index-page">
      <h2>Contents</h2><div class="rule">✦</div>
      <ol></ol>
      <div class="rule">◆</div>
    </nav>`
  const list = right.querySelector('ol')!
  const chapters = edition.book.chapters
  const pageSize = chapters.length > 9 ? 8 : 9
  const pages = Math.ceil(chapters.length / pageSize)
  let current = 0
  const rows = chapters.map((chapter, i) => {
    const { number,title } = chapter
    const row = document.createElement('li')
    const button = document.createElement('button')
    const label = division(chapter)
    const name = label === title ? title : `${label}: ${title}`
    button.className = 'chapter-link'
    button.setAttribute('aria-label', name)
    const numeral = document.createElement('span')
    numeral.textContent = number
    if (number.length>3) numeral.className = 'wide-numeral'
    if (title.length>23) button.classList.add('wide-caption')
    button.append(numeral, title)
    button.onclick = e => edition.read(i, e.pointerType)

    const scenes = document.createElement('button')
    const count = sceneCount(edition.book.settings[i].length)
    scenes.className = 'scene-count'
    scenes.setAttribute('aria-label', `${count} in ${name}`)
    scenes.setAttribute('aria-haspopup', 'dialog')
    scenes.setAttribute('aria-controls', 'info')
    scenes.append(count, icon('ChevronRight'))
    scenes.onclick = () => {
      scenes.focus({ preventScroll: true })
      showScenes(edition.book, i, (scene, pointerType) => edition.read(i, pointerType, scene))
    }
    row.append(button, scenes)
    list.append(row)
    return row
  })
  const tabs: HTMLButtonElement[] = []
  const wide = pages>3
  let previous: HTMLButtonElement, next: HTMLButtonElement
  const show = (page: number) => {
    current = MathUtils.clamp(page, 0, pages - 1)
    rows.forEach((row, i) => { row.hidden = Math.floor(i / pageSize) !== current })
    // Keep the active range and its neighbours on the page at a readable
    // size. The arrows step a single leaf, including at a part boundary.
    if (wide) {
      previous.disabled = current===0
      next.disabled = current===pages-1
    }
    const first = Math.max(0, Math.min(current-1,pages-3))
    tabs.forEach((tab, i) => {
      tab.hidden = i<first || i>=first+3
      if (i === current) tab.setAttribute('aria-current', 'page')
      else tab.removeAttribute('aria-current')
    })
    const parts = new Set(chapters.slice(current*pageSize,(current+1)*pageSize).map(c=>c.part))
    const part = parts.size===1 && chapters[current*pageSize].part
    right.querySelector('.rule')!.textContent = part || '✦'
  }
  if (pages > 1) {
    const pager = document.createElement('div')
    pager.className = 'contents-pages'
    pager.setAttribute('aria-label', 'Contents ranges')
    for (let i = 0; i < pages; i++) {
      const tab = document.createElement('button')
      const range = `${i * pageSize + 1}–${Math.min((i + 1) * pageSize, rows.length)}`
      tab.textContent = range
      tab.setAttribute('aria-label', `Show entries ${range}`)
      tab.onclick = () => show(i)
      pager.append(tab)
      tabs.push(tab)
    }
    if (wide) {
      const arrow = (delta: -1 | 1) => {
        const button = document.createElement('button')
        button.className = 'turn-page'
        button.setAttribute('aria-label',`${delta===1?'Next':'Previous'} contents page`)
        button.append(icon(delta===1?'ChevronRight':'ChevronLeft'))
        button.onclick = () => {
          show(current+delta)
          if (button.disabled) tabs[current].focus({preventScroll:true})
        }
        return button
      }
      previous = arrow(-1)
      next = arrow(1)
      pager.prepend(previous)
      pager.append(next)
    }
    list.nextElementSibling!.replaceWith(pager)
    show(0)
  }
  return {
    reveal(index: number) {
      show(Math.floor(index / pageSize))
      return index % pageSize
    },
    step(delta: number) {
      if (pages > 1) {
        show(current + delta)
        tabs[current].focus({ preventScroll: true })
      }
    },
  }
}

export class Binding {
  readonly edition: Edition
  readonly volume = new Scene()
  readonly trigger = document.createElement('button')
  private front = new Group()
  private back = new Group()
  readonly spine = bindingCloth(this.volume)
  private left = signature(this.front, 1)
  private right = signature(this.back, -1)
  private silk = face(this.back, 'bookmark', 54, 146, 781, -746, -38)
  readonly contentsPages: ReturnType<typeof printPages>

  constructor(edition: Edition, index: number) {
    this.edition = edition
    this.volume.name = edition.title
    this.volume.add(this.front, this.back)
    this.trigger.type = 'button'
    this.trigger.className = 'book-trigger'
    this.trigger.dataset.book = String(index)
    this.trigger.setAttribute('aria-label', `Show cover of ${edition.title} by ${edition.author}`)
    this.silk.rotation.z = .051
    this.volume.traverse(part => {
      if (!(part instanceof CSS3DObject)) return
      part.element.dataset.book = String(index)
      part.element.style.setProperty('--cloth', edition.cloth)
      for (const image of ['cover', 'back', 'spine']) {
        if (part.element.classList.contains(image)) {
          part.element.style.setProperty('--artwork', `url("${edition.artwork}/${image}.webp")`)
        }
      }
    })
    this.contentsPages = printPages(this.left.leaf.element, this.right.leaf.element, edition)
    this.right.leaf.element.inert = true
    this.left.leaf.element.setAttribute('aria-hidden', 'true')
  }

  get contents() { return this.right.leaf.element }
  get cover() { return this.left.cover }
  get backCover() { return this.right.cover }
  get spread() { return this.right.leaf.visible }

  // The same boards, spine and sheets travel from the shelf into the spread.
  unfold(p: number, single: boolean, pull: number) {
    const hinge = MathUtils.lerp(-W / 2, single ? -W / 2 : 0, p)
    this.front.position.x = this.back.position.x = this.spine.position.x = hinge
    this.front.rotation.y = -(turn - .041) * p
    this.back.rotation.y = -.041 * p
    this.spine.position.z = -p * 93
    this.spine.scale.z = 1 - p * .945
    this.spine.scale.x = 1 - p * .48
    this.left.leaf.visible = this.right.leaf.visible = this.left.liner.visible = this.right.liner.visible = p > 0
    this.silk.visible = p > 0
    this.front.visible = !(single && p === 1)
    if (!p) return
    this.silk.position.y = -640 - 106 * p
    // The back board casts a wider shadow as it turns across the row.
    const { x, y } = this.volume.rotation
    this.left.shadow.visible = p > .76
    this.right.shadow.visible = pull > 0
    this.right.shadow.element.style.opacity = String(Math.cos(y) ** 2)
    this.right.leaf.element.style.setProperty('--turn-shadow', String(.49 * (1 - p)))
    this.left.cover.element.style.setProperty('--glint', `${38 + 45 * Math.sin(y) - 43 * x}%`)
  }
}
