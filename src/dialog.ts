import type { Book } from './story/books'
import { get, icon } from './ui'
import { division } from './volumes/contract'

export function showDialog(kicker: string, title: string, content: string | HTMLElement) {
  const info = get<HTMLDialogElement>('info')
  const article = info.querySelector('article')!
  article.innerHTML = '<div class="kicker"></div><h2 id="info-title"></h2>'
  article.querySelector('.kicker')!.textContent = kicker
  article.querySelector('h2')!.textContent = title
  if (typeof content === 'string') article.insertAdjacentHTML('beforeend', content)
  else article.append(content)
  info.showModal()
  info.scrollTop = 0
  return article
}

export const sceneCount = (count: number) => `${count} ${count === 1 ? 'scene' : 'scenes'}`

// Contents can open before the chapter text arrives. The ordered settings
// already carry every scene title; only the player needs passage numbers.
export function showScenes(book: Book, chapter: number, select: (scene: number, pointerType: string) => void,
  current?: number) {
  const entry = book.chapters[chapter]
  const label = division(entry)
  const scenes = book.settings[chapter]
  const menu = document.createElement('div')
  menu.className = 'setting-menu'
  const buttons = scenes.map((scene, i) => {
    const button = document.createElement('button')
    const number = document.createElement('span')
    number.textContent = String(i + 1).padStart(2, '0')
    button.append(number, scene.title)
    if (current === undefined) {
      button.setAttribute('aria-label', `Scene ${i + 1}: ${scene.title}`)
      button.append(icon('ChevronRight'))
    } else {
      const passage = document.createElement('span')
      passage.textContent = `¶ ${book.readings[chapter].changes[i] + 1}`
      button.append(passage)
      if (i === current) button.setAttribute('aria-current', 'location')
    }
    button.onclick = event => select(i, event.pointerType)
    menu.append(button)
    return button
  })

  // Let readers scan a long chapter without starting it. The buttons
  // retain native Tab, Enter and Space behavior, and the dialog owns Esc.
  menu.onkeydown = event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    const i = buttons.indexOf(event.target as HTMLButtonElement)
    if (i < 0) return
    let next: number
    switch (event.key) {
      case 'ArrowDown': next = i + 1; break
      case 'ArrowUp': next = i - 1; break
      case 'Home': next = 0; break
      case 'End': next = buttons.length - 1; break
      default: return
    }
    event.preventDefault()
    buttons[next]?.focus()
  }

  if (current === undefined) {
    const count = sceneCount(scenes.length)
    showDialog(label === entry.title ? count : `${label} · ${count}`, entry.title, menu)
  } else {
    showDialog(label, 'Settings', menu)
    buttons[current].scrollIntoView({ block: 'nearest' })
  }
  buttons[current ?? 0].focus({ preventScroll: true })
}
