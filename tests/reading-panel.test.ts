import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { parseHTML } from 'linkedom'
import { collection } from '../src/collection'
import { gatsby, type Book } from '../src/story/books'
import { spokenScore } from '../src/story/score'
import { division, lineAt } from '../src/volumes/contract'
import { printed } from '../src/volumes/scores'
import { SceneCursor } from '../src/world/scene-cursor'

const markup = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
Object.assign(globalThis, { window: { matchMedia: () => ({ matches: true }) } })
const { ReadingPanel } = await import('../src/reading-panel')
const { addIcons } = await import('../src/ui')

function setup(onSeek?: (passage: number) => void) {
  const { document, Event, HTMLElement } = parseHTML(markup)
  Object.assign(globalThis, { window: new EventTarget(), document, HTMLElement })
  const get = (id: string) => document.getElementById(id)!
  const trigger = get('read-along'), text = get('reading-text'), panel = get('reading-panel')
  get('theatre').hidden = false
  addIcons(get('theatre'))
  for (const node of [trigger, text]) node.onfocus = () => { Object.assign(document, { activeElement: node }) }
  const canvas = get('world') as HTMLCanvasElement
  const lock = (on: boolean) => {
    Object.assign(document, { pointerLockElement: on ? canvas : null })
    document.dispatchEvent(new Event('pointerlockchange'))
  }
  Object.assign(document, { exitPointerLock: () => lock(false) })
  Object.assign(canvas, { requestPointerLock: () => lock(true) })
  const cursor = new SceneCursor(canvas, () => {})
  const reader = new ReadingPanel(() => cursor.unlock(), onSeek)
  const sync = (book: Book, chapter = 0, at = book.readings[chapter].start) =>
    reader.sync(book, chapter, book.readings[chapter].passage(at))
  const fire = (target: EventTarget, type: string, init = {}) =>
    target.dispatchEvent(Object.assign(new Event(type, { bubbles: true, cancelable: true }), init))
  return { reader, cursor, trigger, text, panel, sync, get, Event, document, fire }
}

function checkChapter(text: HTMLElement, book: Book, chapter: number) {
  const track = book.readings[chapter]
  const headings = text.querySelectorAll('h3')
  const spans = text.querySelectorAll('p span')
  const paragraphs = [...text.querySelectorAll('p')]
  assert.equal(spans.length, track.cues.length)
  if (book.id === 'amontillado') assert.equal(paragraphs.length, 89)
  if (book.id === 'peter-rabbit') assert.equal(paragraphs.length, 36)
  assert.ok(paragraphs.map(p => p.textContent).join(' ') === track.cues.map(cue => cue[2]).join(' '))
  for (const [i, cue] of track.cues.entries()) {
    assert.ok(spans[i].textContent === cue[2])
    assert.equal(spans[i].getAttribute('data-passage'), String(i))
    if (i) assert.equal(spans[i].parentNode === spans[i - 1].parentNode, cue[0] === track.cues[i - 1][0])
  }
  assert.equal(headings.length, book.settings[chapter].length)
  assert.ok(text.firstElementChild === headings[0])
  for (const [i, scene] of book.settings[chapter].entries()) {
    const start = track.passage(track.changes[i])
    assert.equal(headings[i].textContent, `Scene ${i + 1} ${scene.title}`)
    assert.ok(headings[i].nextElementSibling?.firstElementChild === spans[track.cues.indexOf(start)], scene.id)
  }
}

test('all books print every paragraph and seek to every scene cut, including returns and the first visit', async t => {
  const jumps: number[] = []
  const { sync, text, panel, trigger, get } = setup(index => jumps.push(index))
  // Use the real lazy loading path, serving only the bundled transcriptions.
  t.mock.method(globalThis, 'fetch', async (url: URL) => {
    assert.ok(Object.values(printed).includes(url))
    return new Response(readFileSync(url))
  })
  let chapters = 0, scenes = 0
  for (const { book } of collection(() => {}, () => {})) {
    await book.prepare?.()
    for (const [i, track] of book.readings.entries()) {
      sync(book, i)
      if (panel.hidden) trigger.click()
      assert.equal(get('reading-kind').textContent, 'Chapter text')
      const entry = book.chapters[i]
      const title = entry.number === '·' ? entry.title : `${division(entry)} · ${entry.title}`
      assert.equal(get('reading-title').textContent, title)
      assert.equal(get('reading-title').title, title)
      checkChapter(text, book, i)
      for (const start of text.querySelectorAll<HTMLElement>('h3 + p > :first-child')) start.click()
      assert.deepEqual(jumps.splice(0), track.changes)
      sync(book, i, track.end)
      assert.ok(text.lastElementChild!.lastElementChild!.hasAttribute('aria-current'))
      chapters++
      scenes += track.changes.length
    }
  }
  assert.equal(chapters, 91)
  assert.equal(scenes, 681)
})

test('switching books at the same chapter redraws long paragraphs as text, not markup', () => {
  const jumps: number[] = []
  const { sync, text, panel, trigger, reader } = setup(index => jumps.push(index))
  sync(gatsby)
  trigger.click()
  const initial = text.textContent
  const { book } = collection(() => {}, () => {})[1]
  const paragraph = '<em>1:1</em> & ' + 'word '.repeat(3000).trim()
  const settings = [[book.settings[0][0]]]
  const fixture = { ...book, settings, readings: spokenScore(settings, lineAt, [[paragraph]]) }
  sync(fixture, 0, 50)
  checkChapter(text, fixture, 0)
  assert.equal(text.querySelector('p')!.textContent, paragraph)
  assert.ok(!text.querySelector('em'))
  assert.ok(text.querySelector('p')!.children[50].hasAttribute('aria-current'))
  text.querySelector<HTMLElement>('[aria-current]')!.click()
  assert.equal(jumps.pop(), 50)
  sync(gatsby)
  assert.equal(text.textContent, initial)
  reader.leave()
  assert.ok(panel.hidden && !text.childElementCount)
  assert.equal(trigger.getAttribute('aria-expanded'), 'false')
})

test('clicks and keyboard activation synchronously seek by caption, not paragraph, without closing the panel', () => {
  const jumps: number[] = []
  const { sync, text, trigger, panel, document, fire, reader } = setup(index => {
    jumps.push(index)
    sync(gatsby, 0, index)
  })
  sync(gatsby)
  trigger.click()
  const spans = text.querySelectorAll<HTMLElement>('p span')
  const cut = gatsby.readings[0].changes[1]
  assert.equal(spans[1].parentElement, spans[2].parentElement)
  assert.equal(spans[2].getAttribute('role'), 'button')
  assert.equal(text.querySelectorAll('[tabindex="0"]').length, 1)
  assert.equal(spans[0].getAttribute('tabindex'), '0')
  text.querySelector<HTMLElement>('h3 span')!.click()
  text.querySelector('p')!.click()
  spans[cut].click()
  spans[2].click()
  assert.deepEqual(jumps, [cut, 2])
  assert.ok(text.querySelector('[aria-current]') === spans[2])
  assert.equal(spans[2].getAttribute('tabindex'), '0')
  const keys: string[] = []
  document.addEventListener('keydown', event => keys.push(event.key))
  const key = (i: number, key: string, repeat = false) => fire(spans[i], 'keydown', { key, repeat })
  key(2, 'ArrowLeft')
  assert.equal(spans[1].getAttribute('tabindex'), '0')
  assert.equal(spans[2].getAttribute('tabindex'), '-1')
  assert.equal(key(1, 'Enter'), false)
  key(1, 'ArrowRight')
  assert.equal(key(2, ' '), false)
  key(2, ' ', true)
  assert.deepEqual(keys, [])
  assert.deepEqual(jumps, [cut, 2, 1, 2])
  assert.ok(!panel.hidden && reader.focused === text)
  trigger.click()
  spans[0].click()
  sync(gatsby, 1)
  trigger.click()
  spans[0].click()
  assert.equal(jumps.length, 4, 'hidden or replaced passages cannot seek')
})

test('selecting prose, dragging back to the start and panning on touch never seek', () => {
  const jumps: number[] = []
  const { sync, trigger, text, document, fire } = setup(index => jumps.push(index))
  sync(gatsby)
  trigger.click()
  const passage = text.querySelector<HTMLElement>('p span')!
  const pointer = (type: string, clientX = 10) => fire(passage, type, { pointerId: 1, clientX, clientY: 20 })
  pointer('pointerdown')
  pointer('pointermove', 80)
  pointer('pointerup')
  passage.click()
  pointer('pointerdown')
  pointer('pointercancel')
  passage.click()
  for (const type of ['touchstart', 'touchmove', 'touchend']) fire(passage, type)
  passage.click()
  pointer('pointerdown')
  text.scrollTop = 45
  fire(text, 'scroll')
  pointer('pointerup')
  passage.click()
  const selection = { anchorNode: passage.firstChild, isCollapsed: false }
  Object.assign(document, { getSelection: () => selection })
  pointer('pointerdown')
  pointer('pointerup')
  passage.click()
  assert.deepEqual(jumps, [])
  selection.isCollapsed = true
  pointer('pointerdown')
  pointer('pointerup', 12)
  passage.click()
  assert.deepEqual(jumps, [0])
})

test('opening frees the cursor; keyboard scrolling and closing leave the player and captions alone', () => {
  const { sync, trigger, panel, text, cursor, reader, document, Event, get } = setup()
  sync(gatsby)
  assert.ok(panel.hidden && !text.childElementCount)
  assert.equal(trigger.getAttribute('aria-controls'), panel.id)
  assert.ok(trigger.querySelector('svg') && trigger.title && trigger.getAttribute('aria-label'))
  get('subtitles').hidden = true
  cursor.lock('chapter')
  assert.equal(cursor.mode, 'locked')
  trigger.click()
  assert.equal(cursor.mode, 'free')
  assert.equal(trigger.getAttribute('aria-expanded'), 'true')
  assert.ok(!panel.hidden && reader.focused === text && get('subtitles').hidden)
  assert.ok(!get('info').hasAttribute('open') && !get('theatre').inert)
  const keys: string[] = []
  document.addEventListener('keydown', event => keys.push(event.key))
  for (const key of ['ArrowDown', 'ArrowUp', ' ', 'Escape']) {
    text.dispatchEvent(Object.assign(new Event('keydown', { bubbles: true }), { key }))
  }
  assert.deepEqual(keys, [' '], 'the narration shortcut still reaches the player')
  assert.ok(panel.hidden && document.activeElement === trigger)
  get('no-graphics').hidden = false
  trigger.click()
  assert.ok(!panel.hidden && !get('no-graphics').hidden)
  get('reading-close').click()
  assert.ok(panel.hidden)
})

// Linkedom has no layout engine. Supply measured positions of a few
// wrapped passages and let the actual scroll and input handlers run.
function measured(onSeek?: (passage: number) => void) {
  const fixture = setup(onSeek)
  const { sync, text, trigger, get } = fixture
  const track = gatsby.readings[0], cut = track.changes[1]
  sync(gatsby)
  trigger.click()
  const spans = text.querySelectorAll<HTMLElement>('p span')
  const at = (time: number) => spans[track.passage(time)[1]]
  const play = (time: number) => sync(gatsby, 0, time)
  const resize = (clientHeight: number) => {
    Object.assign(text, { clientHeight })
    window.dispatchEvent(new Event('resize'))
  }
  Object.assign(text, { clientHeight: 300, scrollHeight: 9100 })
  Object.assign(at(0), { offsetTop: 20, offsetHeight: 60 })
  Object.assign(at(1), { offsetTop: 210, offsetHeight: 90 })
  Object.assign(at(2), { offsetTop: 235, offsetHeight: 90 })
  Object.assign(at(cut - 1), { offsetTop: 520, offsetHeight: 65 })
  Object.assign(at(cut), { offsetTop: 620, offsetHeight: 80 })
  Object.assign(at(track.end), { offsetTop: 9000, offsetHeight: 90 })
  return { ...fixture, follow: get('reading-follow'), at, play, cut, end: track.end, resize }
}

test('only the clipped part scrolls into view, including at cuts, backward seeks and reopening', () => {
  const { text, play, at, cut, end, fire, trigger } = measured()
  play(1)
  assert.equal(text.scrollTop, 0)
  play(2)
  assert.equal(text.scrollTop, 25)
  fire(text, 'scroll') // Event for our own scroll, not a manual interruption.
  play(cut - .01)
  assert.equal(text.scrollTop, 285)
  assert.ok(at(cut - .01).hasAttribute('aria-current'))
  play(cut)
  assert.ok(at(cut).hasAttribute('aria-current') && !at(cut - .01).hasAttribute('aria-current'))
  assert.equal(text.scrollTop, 400)
  play(end)
  assert.equal(text.scrollTop, 8790)
  trigger.click()
  text.scrollTop = 0
  play(cut)
  assert.equal(text.scrollTop, 0)
  trigger.click()
  assert.equal(text.scrollTop, 620)
  assert.ok(text.querySelector('[aria-current]') === at(cut), 'same page, current highlight')
  play(cut - .01)
  assert.equal(text.scrollTop, 520)
})

test('resize remeasures wrapped text, honors scroll clamping and keeps an oversized cue stable', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const { text, play, at, cut, end, resize, fire } = measured()
  play(cut)
  resize(260)
  assert.equal(text.scrollTop, 440)
  resize(360)
  assert.equal(text.scrollTop, 440, 'no adjustment when the passage already fits')
  play(end)
  Object.assign(text, { clientHeight: 510, scrollTop: 8590 })
  fire(text, 'scroll')
  play(cut)
  assert.equal(text.scrollTop, 620, 'a viewport clamp is not manual scrolling')
  play(0)
  Object.assign(at(cut), { offsetHeight: 500 })
  resize(90)
  play(cut)
  assert.equal(text.scrollTop, 620, 'do not skip the beginning')
  resize(80)
  assert.equal(text.scrollTop, 620)
  text.scrollTop = 800
  fire(text, 'scroll')
  t.mock.timers.tick(2000)
  assert.equal(text.scrollTop, 800, 'already inside the highlighted passage')
  play(end)
  play(cut)
  assert.equal(text.scrollTop, 620)
})

test('wheel input takes priority before the first scroll and through inertia; idle catches the latest cue', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const { text, fire, play, at, cut, end, follow, resize } = measured()
  fire(text, 'wheel')
  play(cut)
  assert.equal(text.scrollTop, 0)
  for (const y of [50, 90, 100]) {
    t.mock.timers.tick(500)
    text.scrollTop = y
    fire(text, 'scroll')
  }
  play(end)
  assert.ok(at(end).hasAttribute('aria-current'))
  resize(200)
  t.mock.timers.tick(500)
  assert.equal(text.scrollTop, 100)
  assert.equal(follow.getAttribute('aria-pressed'), 'true')
  t.mock.timers.tick(500)
  assert.equal(text.scrollTop, 8890)
  fire(text, 'scroll')
  play(cut)
  assert.equal(text.scrollTop, 620)
  text.scrollTop = 320
  fire(text, 'scroll') // Scrollbar or assistive input without a wheel event.
  play(cut - 1)
  assert.equal(text.scrollTop, 320)
  t.mock.timers.tick(1000)
  assert.equal(text.scrollTop, 385)
})

test('held keys, pointer drags, touch panning and text selection override following for their entire duration', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const { text, fire, play, at, cut, end, document } = measured()
  const rest = () => t.mock.timers.tick(2000)
  fire(text, 'keydown', { key: 'PageDown' })
  play(cut)
  rest()
  assert.equal(text.scrollTop, 0)
  fire(document, 'keyup', { key: 'PageDown' })
  rest()
  assert.equal(text.scrollTop, 400)

  fire(text, 'pointerdown', { pointerId: 1 })
  text.scrollTop = 310
  fire(text, 'scroll')
  play(end)
  rest()
  assert.equal(text.scrollTop, 310)
  fire(document, 'pointerup', { pointerId: 1 })
  rest()
  assert.equal(text.scrollTop, 8790)

  fire(text, 'pointerdown', { pointerId: 2 })
  fire(text, 'touchstart')
  fire(text, 'pointercancel', { pointerId: 2 })
  fire(text, 'touchmove')
  play(0)
  rest()
  assert.equal(text.scrollTop, 8790, 'pointercancel does not mean the finger lifted')
  fire(text, 'touchend')
  t.mock.timers.tick(500)
  text.scrollTop = 8650
  fire(text, 'scroll')
  t.mock.timers.tick(500)
  assert.equal(text.scrollTop, 8650)
  rest()
  assert.equal(text.scrollTop, 20)

  const selection = { anchorNode: at(0).firstChild, isCollapsed: false }
  Object.assign(document, { getSelection: () => selection })
  fire(document, 'selectionchange')
  play(cut)
  rest()
  assert.equal(text.scrollTop, 20)
  selection.isCollapsed = true
  fire(document, 'selectionchange')
  rest()
  assert.equal(text.scrollTop, 400)
})

test('jump follows the requested cue, skips the old one and yields to any subsequent user scroll', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const jumps: number[] = []
  const { text, fire, play, at, cut, end } = measured(index => jumps.push(index))
  text.scrollTop = 355
  fire(text, 'scroll')
  at(cut).click()
  assert.equal(text.scrollTop, 355, 'waiting for the scene change must not reveal the old cue')
  play(cut)
  assert.equal(text.scrollTop, 400)
  text.scrollTop = 360
  fire(text, 'scroll')
  at(cut).click()
  assert.equal(text.scrollTop, 400, 'restarting the current cue also follows')
  at(end).click()
  fire(text, 'wheel')
  play(end)
  assert.equal(text.scrollTop, 400)
  t.mock.timers.tick(1000)
  assert.equal(text.scrollTop, 8790)
  assert.deepEqual(jumps, [cut, cut, end - 1])
})

test('only the explicit Follow switch stays off through a jump, reopening and a chapter change', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const { sync, text, at, cut, trigger, fire, follow, get, resize } = measured(index => sync(gatsby, 0, index))
  follow.click()
  text.scrollTop = 270
  fire(text, 'scroll')
  at(cut).click()
  assert.ok(at(cut).hasAttribute('aria-current'))
  resize(240)
  t.mock.timers.tick(2000)
  assert.equal(text.scrollTop, 270)
  trigger.click()
  text.scrollTop = 0
  trigger.click()
  assert.equal(text.scrollTop, 270)
  assert.equal(follow.getAttribute('aria-pressed'), 'false')
  follow.click()
  assert.equal(text.scrollTop, 460)
  follow.click()
  sync(gatsby, 1)
  assert.equal(follow.getAttribute('aria-pressed'), 'false')
  assert.equal(text.scrollTop, 0)
  assert.ok(!text.contains(at(0)))
  assert.match(get('reading-title').textContent!, /Chapter II/)
})
