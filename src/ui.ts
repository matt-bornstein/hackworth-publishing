import {
  ArrowLeft, ArrowRight, ArrowUp, BookOpen, Captions, Check, ChevronLeft, ChevronRight,
  Compass, Headphones, Info, Keyboard, List, LogOut, Maximize, Minimize, MousePointerClick, Pause, Play,
  Repeat1, RotateCcw, SkipForward, Undo2, Volume2, VolumeX, X, createElement, type IconNode,
} from 'lucide'

const Orbit: IconNode = [
  ['path', { d: 'M9 17.8C4.5 17.2 1.5 15.1 1.5 12S6.3 6 12 6s10.5 2.9 10.5 6c0 2.7-2.8 4.6-6.4 5.4' }],
  ['path', { d: 'M6.2 14.1 10 18l-4.3 2.7' }],
]

const icons = {
  ArrowLeft, ArrowRight, ArrowUp, BookOpen, Captions, Check, ChevronLeft, ChevronRight,
  Compass, Headphones, Info, Keyboard, List, LogOut, Maximize, Minimize, MousePointerClick, Orbit, Pause, Play,
  Repeat1, RotateCcw, SkipForward, Undo2, Volume2, VolumeX, X,
}

export function icon(name: keyof typeof icons) {
  return createElement(icons[name], { 'aria-hidden': 'true', 'stroke-width': '1.65' })
}

export function addIcons(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-icon]').forEach(node => {
    node.replaceChildren(icon(node.dataset.icon as keyof typeof icons))
  })
}

export function get<T extends HTMLElement = HTMLElement>(id: string) {
  return document.getElementById(id) as T
}

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

export function animate(duration: number, frame: (progress: number) => void) {
  if (reduceMotion.matches) {
    frame(1)
    return Promise.resolve()
  }
  return new Promise<void>(resolve => {
    const start = performance.now()
    const update = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - start) / duration))
      frame(p)
      if (p === 1) resolve()
      else requestAnimationFrame(update)
    }
    requestAnimationFrame(update)
  })
}
