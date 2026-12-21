import { addIcons, animate, get, icon } from './ui'
import { Bookshelf } from './bookshelf'
import { collection } from './collection'
import { playerFor, Sound } from './sound'
import { gatsby, type Book } from './story/books'
import { scriptPosition } from './story/script-position'
import { voiceProblems, voices, type SpokenTitle } from './story/voices'
import { catalog, publisher } from './volumes/catalog'
import { division } from './volumes/contract'
import { ReadingPanel } from './reading-panel'
import type { Engine } from './world/engine'
import { SceneCursor } from './world/scene-cursor'

const library = get('library')
const theatre = get('theatre')
const curtain = get('curtain')
const canvas = get<HTMLCanvasElement>('world')
const info = get<HTMLDialogElement>('info')
const seek = get<HTMLInputElement>('seek')
let book: Book = gatsby
let narrator = playerFor(book)
const sound = new Sound()
const voiceLabel = get('voice-label')
const retryVoice = get<HTMLButtonElement>('retry-voice')
const repeatScene = get<HTMLButtonElement>('repeat-scene')
let engine: Engine | undefined
let sceneSound = { music: false, inside: false }
let loading: AbortController | undefined
let chapter = 0
let setting = 0
let transitioning = false
let seeking = false
let guided = true
let captions = true
let repeating = false
let finished = false
let frame = 0
let last = 0
let prevStatus = ''
let entryTip = 0

addIcons()
const cursor = new SceneCursor(canvas, mode => {
  get('reticle').hidden = mode !== 'locked'
  if (mode === 'free') engine?.observer.release()
  if (engine && !theatre.hidden) showMouseHint()
})
const readingPanel = new ReadingPanel(() => cursor.unlock(), at => seekPassage(at, true))
const editions = collection((selected, index, pointerType) => {
  if (!bookshelf.opened || transitioning || bookshelf.selected?.book !== selected) return
  if (pointerType === 'mouse' || (!pointerType && matchMedia('(pointer: fine)').matches)) {
    cursor.lock('chapter')
  }
  narrator.hold()
  book = selected
  narrator = playerFor(book)
  prevStatus = ''
  const binding = bookshelf.selected!
  document.title = `${binding.title} · ${publisher}`
  const fallback = get('no-graphics')
  fallback.querySelector('img')!.src = `${binding.artwork}/frontispiece.webp`
  theatre.dataset.book = book.id
  curtain.dataset.book = book.id
  const accent = book.id === 'gatsby' ? '' : catalog[book.id].accent
  for (const panel of [theatre,curtain]) {
    panel.style.setProperty('--book-ink',accent)
    panel.style.setProperty('--case',binding.cloth)
  }
  void go(index, 0)
}, about)
const bookshelf = new Bookshelf(editions, opening => {
  sound.flip()
  // Fetch the stage machinery while the reader browses the open spread.
  if (opening) {
    void import('./world/engine').catch(() => {})
    void opening.book.prepare?.().catch(() => { /* Retry under the loading curtain. */ })
  }
})

function label(id: string, title: string) {
  const button = get(id)
  button.setAttribute('aria-label', title)
  button.title = title
}

function setIcon(id: string, glyph: Parameters<typeof icon>[0], title: string) {
  get(id).replaceChildren(icon(glyph))
  label(id, title)
}

function setVoiceLabel() {
  const playing = narrator.enabled
  const status = finished ? 'Replay chapter' : playing ? 'Pause scene' : 'Play scene'
  let mode = finished ? 'Chapter complete' : 'Paused'
  let problem = ''
  if (playing && !finished) {
    if (!sound.enabled) mode = 'Sound off'
    else if (narrator.sceneEnd) mode = 'Scene complete'
    else if (narrator.usingElevenLabs) mode = `${narrator.voice} · ElevenLabs`
    else if (narrator.textOnly && narrator.failure) {
      const issue = voiceProblems[narrator.failure]
      mode = issue.label
      problem = issue.detail
    } else mode = `Preparing ${narrator.voice}…`
  }
  const prefix = problem && captions ? 'Captions · ' : ''
  const nextStatus = status + prefix + mode + problem
  if (prevStatus !== nextStatus) {
    prevStatus = nextStatus
    setIcon('play', finished ? 'RotateCcw' : playing ? 'Pause' : 'Play', status)
    get('caption-status').textContent = prefix
    get('voice-status').textContent = mode
    voiceLabel.title = retryVoice.title = problem
    retryVoice.hidden = !problem
  }
}

function progress(time: number) {
  const { end, passage } = book.readings[chapter]
  const cue = passage(time)
  readingPanel.sync(book, chapter, cue)
  const [, , text] = cue
  const spoken = get('spoken-line')
  if (spoken.textContent !== text) spoken.textContent = text
  get('subtitles').hidden = !captions
  const display = `${Math.min(end, time + 1)} / ${end}`
  if (display !== get('progress').textContent) {
    get('progress').textContent = display
    seek.setAttribute('aria-valuetext', `Passage ${display}`)
  }
  if (!seeking) seek.valueAsNumber = time
  seek.style.setProperty('--time', `${time / end * 100}%`)
  setVoiceLabel()
}

function sceneActive() {
  return !transitioning && !theatre.hidden && curtain.hidden && !info.open && !document.hidden
}

function paint(now: number) {
  if (!sceneActive()) return
  const reading = book.readings[chapter]
  const { end, setting: which, changes } = reading
  let time = narrator.time
  let fraction = narrator.fraction
  const cut = narrator.sceneEnd
  if (cut && (time < end || repeating)) {
    if (cut === 'holding') {
      // time points to the next take. Hold the *last* word and its pose.
      time--
      fraction = 1
    } else if (repeating) {
      // Rewind the reading and script without rebuilding the set or camera.
      time = changes[setting]
      fraction = 0
      narrator.cue(chapter, time)
      playNarration()
    }
  }
  if (!seeking && which(time) !== setting) {
    void go(chapter, which(time), time)
    return
  }
  if (!seeking && !finished && time >= end) {
    finished = true
    setRepeat(false)
    narrator.hold()
    narrator.enabled = false
  }
  progress(seeking ? seek.valueAsNumber : time)
  // Preview only cues that belong on the current stage.
  if (seeking && which(seek.valueAsNumber) === setting) {
    time = seek.valueAsNumber
    fraction = 0
  }
  const { line, characters } = scriptPosition(reading, time, fraction)
  sound.follow(line, narrator.enabled && !narrator.preparing && !seeking && !finished && !cut)
  engine?.draw(Math.min((now - last) / 1000, .08), line, characters)
  last = now
  frame = requestAnimationFrame(paint)
}

function suspend(changingSetting = false) {
  cancelAnimationFrame(frame)
  seeking = false
  info.querySelector('audio')?.pause()
  if (!changingSetting) cursor.unlock()
  if (engine) {
    engine.observer.active = false
    engine.observer.release()
  }
  sound.silence()
  narrator.hold()
}

function resume() {
  if (!sceneActive()) return
  cancelAnimationFrame(frame)
  last = performance.now()
  if (engine) engine.observer.active = true
  if (sound.enabled) sound.ambient(book.settings[chapter][setting], sceneSound.music, sceneSound.inside)
  playNarration()
  frame = requestAnimationFrame(paint)
}

function configureNavigation() {
  const { chapters, settings, readings } = book
  const scene = settings[chapter][setting]
  const lastChapter = chapter === chapters.length - 1
  get('scene-name').textContent = scene.title
  get('chapter-index').textContent = `${division(chapters[chapter])}  ·  ${setting + 1} of ${settings[chapter].length}`
  get<HTMLButtonElement>('previous-setting').disabled = setting === 0
  get<HTMLButtonElement>('next-setting').disabled = setting === settings[chapter].length - 1
  setRepeat(false)
  get('next-chapter').querySelector('span')!.textContent = lastChapter ? 'Finish book' : 'Next chapter'
  label('next-chapter', lastChapter ? 'Finish book' : 'Next chapter')
  const r = readings[chapter]
  seek.max = String(r.end)
  progress(Math.max(r.changes[setting], narrator.time))
  const fallback = !engine
  get('no-graphics').hidden = !fallback
  get('guide').hidden = get('joystick').hidden = get('instructions').hidden = fallback
  if (fallback) cursor.unlock()
  else showMouseHint()
}

function showMouseHint() {
  const tip = get('instructions')
  tip.textContent = cursor.mode === 'free' ? 'Click the scene to look around' :
    cursor.mode === 'locked' ? 'WASD to walk · Esc for cursor' : 'Move mouse to look · Esc for cursor'
  tip.style.opacity = '1'
  clearTimeout(entryTip)
  if (cursor.mode !== 'free') entryTip = window.setTimeout(() => { tip.style.opacity = '0' }, 6100)
}

const fade = (show: boolean, length: number, delay = 0) =>
  animate(length, t => {
    const fraction = Math.max(0, (t - delay) / (1 - delay))
    curtain.style.opacity = String(show ? fraction : 1 - fraction)
  })

async function go(index: number, place: number, startTime?: number) {
  const { chapters, settings } = book
  const scene = settings[index]?.[place]
  if (!scene || transitioning) return
  const fromBook = !library.hidden
  const restart = fromBook || finished
  const focus = readingPanel.focused ?? (get('reading-panel').hidden ? canvas : get('reading-text'))
  transitioning = true
  if (info.open) info.close()
  suspend(true)
  // Every performance starts with the reading. Mute changes its clock,
  // never whether it plays; a paused manual setting change stays paused.
  if (restart) narrator.enabled = true
  finished = false
  chapter = index
  setting = place
  sound.unlock()
  get('loading-chapter').textContent = division(chapters[index])
  get('loading-setting').textContent = scene.title
  get('loading-message').textContent = 'Setting the stage…'
  get('cancel-load').hidden = get('retry').hidden = true
  curtain.style.opacity = '0'
  curtain.hidden = false
  theatre.inert = true
  if (fromBook) {
    sound.flip()
    await Promise.all([bookshelf.enter(chapter), fade(true, 940, .56)])
  } else await fade(true, 320)
  library.hidden = true
  theatre.hidden = false
  loading = new AbortController()
  const { signal } = loading
  const wait = window.setTimeout(() => {
    if (!signal.aborted) get('cancel-load').hidden = false
  }, 2600)
  try {
    await book.prepare?.()
    if (signal.aborted) return
    const reading = book.readings[chapter]
    narrator.cue(chapter, startTime ?? reading.changes[setting], restart)
    if (!engine) {
      const context = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' })
      if (context) {
        const { Engine } = await import('./world/engine')
        if (signal.aborted) return
        engine = new Engine(context, cursor)
      }
    }
    if (engine) {
      engine.observer.guided = guided
      const { line, characters } = scriptPosition(reading, narrator.time)
      const stage = await engine.set(scene, signal, line, characters)
      if (!stage || signal.aborted) return
      sceneSound = { inside: stage.inside, music: stage.music }
    }
    loading = undefined
    window.clearTimeout(wait)
    get('cancel-load').hidden = true
    configureNavigation()
    await fade(false, fromBook ? 690 : 448)
    curtain.hidden = true
    transitioning = theatre.inert = false
    focus.focus({ preventScroll: true })
    resume()
  } catch (error) {
    if (signal.aborted) return
    cursor.unlock()
    console.error(error)
    loading = undefined
    transitioning = false
    get('loading-message').textContent = 'This setting couldn’t load. Check your connection and try again.'
    get('cancel-load').hidden = get('retry').hidden = false
    get('retry').onclick = () => go(index, place, startTime)
    get('retry').focus()
  } finally {
    window.clearTimeout(wait)
  }
}

async function leave(contents: boolean) {
  if ((transitioning && !loading) || theatre.hidden) return
  loading?.abort()
  loading = undefined
  transitioning = true
  suspend()
  theatre.inert = true
  get('loading').hidden = true
  if (curtain.hidden) {
    curtain.hidden = false
    await fade(true, 268)
  }
  engine?.clear()
  theatre.hidden = true
  readingPanel.leave()
  document.title = `${publisher} · Bookshelf`
  bookshelf.show(contents, chapter)
  await fade(false, 361)
  get('loading').hidden = false
  curtain.hidden = true
  transitioning = false
  bookshelf.focus()
}

function refreshSound() {
  get('sound').setAttribute('aria-pressed', String(sound.enabled))
  get('sound').querySelector('span:last-child')!.textContent = sound.enabled ? 'Sound on' : 'Sound off'
  setIcon('world-sound', sound.enabled ? 'Volume2' : 'VolumeX', sound.enabled ? 'Mute sound' : 'Enable sound')
}

function toggleSound() {
  sound.toggle()
  refreshSound()
  if (theatre.hidden) {
    if (sound.enabled) sound.flip()
    return
  }
  // Keep a playing passage moving on its local clock while muted. Switching
  // back to speech picks up at the same fraction of that passage.
  narrator.hold()
  if (!sound.enabled) sound.silence()
  resume()
  setVoiceLabel()
}

function toggleNarrator() {
  sound.unlock()
  if (finished) void go(chapter, 0)
  else if (narrator.enabled) {
    narrator.enabled = false
    narrator.hold()
  } else {
    narrator.enabled = true
    playNarration()
  }
  setVoiceLabel()
}

function toggleGuide() {
  guided = !guided
  get('guide').setAttribute('aria-pressed', String(guided))
  get('guide').querySelector('span')!.textContent = guided ? 'Arrows on' : 'Arrows off'
  if (engine) engine.observer.guided = guided
}

function toggleCaptions() {
  captions = !captions
  get('captions').setAttribute('aria-pressed', String(captions))
  get('subtitles').hidden = !captions
}

function setRepeat(on: boolean) {
  repeating = on
  repeatScene.setAttribute('aria-pressed', String(on))
  repeatScene.title = on ? 'Stop repeating scene (L)' : 'Repeat scene (L)'
  if (on && finished) seekPassage(book.readings[chapter].changes[setting], true)
}

function modal(kicker: string, title: string, content: string) {
  suspend()
  const article = info.querySelector('article')!
  article.innerHTML = `<div class="kicker">${kicker}</div><h2 id="info-title">${title}</h2>${content}`
  const sample = article.querySelector('audio')
  if (sample) sample.onerror = () => {
    sample.hidden = true
    article.querySelector<HTMLElement>('.sample-unavailable')!.hidden = false
  }
  info.showModal()
  info.scrollTop = 0
  return article
}

// An optional catalog recording, never a substitute for a passage. This
// player does not use the speech endpoint or advance the chapter clock.
function voiceSample(title: SpokenTitle) {
  const { name, id, sample } = voices[title]
  return `<figure class="voice-sample">
    <figcaption>${name} · ElevenLabs voice sample</figcaption>
    <audio controls preload="none" aria-label="Play ${name} voice sample" src="${sample}"></audio>
    <a class="sample-unavailable" href="https://elevenlabs.io/app/voice-library?voiceId=${id}"
      target="_blank" rel="noopener noreferrer" hidden>Listen in the ElevenLabs Voice Library</a>
  </figure>`
}

function playNarration() {
  if (seeking || !sceneActive()) return
  narrator.play(sound.context, !sound.enabled)
}

function about(title: Book) {
  if (title.id !== 'gatsby') {
    const info = catalog[title.id]
    const voice = voices[title.id]
    const note = title.id === 'peter-pan'
      ? '<p>First published as <i>Peter and Wendy</i> in 1911. This reading retains Barrie’s original language, including racial stereotypes.</p>'
      : ''
    modal(`${publisher} · ${info.imprint}`,info.title,`
      <p>Includes the complete reading from the <a href="${info.source}" target="_blank" rel="noopener noreferrer">Project Gutenberg edition</a>.</p>
      ${note}
      ${voiceSample(title.id)}
      <p class="small">${info.author}. ${title.chapters.length === 1 ? 'One complete story' : `${title.chapters.length} sections`} · ${title.settings.flat().length} scenes.
        ${voice.description} by ${voice.name} using ElevenLabs Flash v2.5.
        <a href="/NOTICES.txt" target="_blank" rel="noopener">Credits</a></p>`)
    return
  }
  modal(`${publisher} · 1925`, 'The Great Gatsby', `
    <p>Follow Nick Carraway through nine chapters and 91 scenes, or wander at your own pace. Includes the complete <a href="https://www.gutenberg.org/ebooks/64317" target="_blank" rel="noopener noreferrer">Project Gutenberg text</a>.</p>
    ${voiceSample(title.id)}
    <p class="small">F. Scott Fitzgerald, 1925. ${voices.gatsby.description} by ${voices.gatsby.name} using ElevenLabs Flash v2.5. <a href="/NOTICES.txt" target="_blank" rel="noopener">Full credits</a></p>`)
}

function controls() {
  const mobile = matchMedia('(pointer: coarse)').matches
  const shelf = theatre.hidden ? [
    ['Rotate shelf', mobile ? 'Drag the shelf' : 'Drag or Shift + arrows'],
    ['Reset shelf view', mobile ? 'Tap Reset view' : 'R or Esc'],
  ] : []
  const rows = mobile ? [
    ['Walk', 'Joystick or tap ground'], ['Look around', 'Swipe the scene'],
    ['Return to the action', 'Tap the arrow'], ['Choose a setting', 'Tap the title'],
    ['Read along', 'Tap Text'], ['Repeat scene', 'Tap the repeat icon'],
  ] : [
    ['Walk', 'W A S D or click ground'], ['Look around', 'Move the mouse or use ← →'],
    ['Free the cursor', 'Esc'], ['Resume mouse look', 'Click the scene'],
    ['Return to the action', 'Click the arrow'], ['Return to start', 'R'],
    ['Play or pause scene', 'Space'], ['Repeat scene', 'L'], ['Sound', 'M'],
    ['Navigation arrows', 'G'], ['Captions', 'C'],
    ['Read along', 'T'], ['Change setting', '[  /  ]'],
  ]
  const article = modal(publisher, 'How to explore', `
    <dl>${[...shelf,...rows].map(([action, keys]) => `<div><dt>${action}</dt><dd>${keys}</dd></div>`).join('')}</dl>
    <p class="small">Open Text and select a passage to play from there, even with sound off. Follow waits while you scroll. Turn it off to read ahead at your own pace.</p>
    <p>Pause to walk around a moment held in place. Repeat replays the action and reading without moving you. With sound off, the scene follows the captions.</p>
    <p>Each visit hides a different moving miniature off the main path. Walk up and look at it to read its story.</p>
    ${!theatre.hidden && engine ? '<button class="secondary" id="reset-view">Reset view</button>' : ''}`)
  article.querySelector('#reset-view')?.addEventListener('click', () => { engine?.observer.reset(); info.close() })
}

function chooseSetting() {
  const { chapters, settings, readings } = book
  const locations = settings[chapter]
  const times = readings[chapter]
  const article = modal(division(chapters[chapter]), 'Settings', `
    <div class="setting-menu">${locations.map((scene, i) =>
      `<button${i === setting ? ' aria-current="location"' : ''}><span>${String(i + 1).padStart(2, '0')}</span>${scene.title}<span>¶ ${times.changes[i] + 1}</span></button>`
    ).join('')}</div>`)
  article.querySelectorAll('button').forEach((item, i) => {
    item.onclick = () => { if (i === setting) info.close(); else void go(chapter, i) }
  })
  article.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' })
}

// A text activation means "play from here"; the scrubber preserves pause.
// Stay in the current world whenever possible, including during a scene break.
function seekPassage(at: number, play = false) {
  if (!sceneActive()) return
  const reading = book.readings[chapter]
  if (!Number.isInteger(at) || at < 0 || at > reading.end) return
  const target = reading.setting(at)
  seeking = false
  if (play || finished) narrator.enabled = true
  finished = false
  if (target !== setting) {
    void go(chapter, target, at)
  } else {
    if (narrator.enabled) sound.unlock()
    sound.follow(scriptPosition(reading, at).line, false)
    narrator.cue(chapter, at)
    playNarration()
  }
  progress(at)
}

seek.oninput = () => {
  if (!sceneActive()) return
  if (!seeking) narrator.hold()
  seeking = true
  progress(seek.valueAsNumber)
}
seek.onchange = () => seekPassage(seek.valueAsNumber)

async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    modal(publisher, 'Full screen unavailable', '<p>This browser doesn’t allow full screen here. You can still explore in the current view.</p>')
  }
}

for (const id of ['fullscreen', 'world-screen']) {
  get(id).hidden = !document.fullscreenEnabled
  get(id).onclick = fullscreen
  document.addEventListener('fullscreenchange', () => {
    const full = !!document.fullscreenElement
    setIcon(id, full ? 'Minimize' : 'Maximize', full ? 'Exit full screen' : 'Full screen')
  })
}
refreshSound()
get('about').onclick = () => {
  const edition = bookshelf.selected
  if (edition) return edition.about()
  const titles = new Intl.ListFormat('en').format(editions.map(e => `<em>${e.title}</em>`))
  modal('About the shelf', publisher, `
    <p>Drag to turn the shelf. Select a spine or an exposed cover to pull the book forward. Select the cover again to open it, or the shelf to put it back.</p>
    <p>${titles} include the full text. Pick a chapter to start reading or listening.</p>`)
}
get('controls').onclick = get('world-controls').onclick = controls
get('sound').onclick = get('world-sound').onclick = toggleSound
get('dismiss').onclick = () => info.close()
info.addEventListener('click', e => {
  if (e.target !== info) return
  const r = info.getBoundingClientRect()
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) info.close()
})
info.onclose = () => {
  info.querySelector('audio')?.pause()
  resume()
}
get('play').onclick = toggleNarrator
repeatScene.onclick = () => setRepeat(!repeating)
retryVoice.onclick = () => {
  if (retryVoice.hidden || !sound.enabled) return
  sound.unlock()
  narrator.retry(sound.context)
  setVoiceLabel()
}
get('guide').onclick = toggleGuide
get('captions').onclick = toggleCaptions
get('contents').onclick = get('cancel-load').onclick = () => leave(true)
get('exit').onclick = () => leave(false)
get('next-chapter').onclick = () => chapter + 1 === book.chapters.length ? leave(false) : go(chapter + 1, 0)
get('setting-list').onclick = chooseSetting
get('next-setting').onclick = () => go(chapter, setting + 1)
get('previous-setting').onclick = () => go(chapter, setting - 1)

document.addEventListener('visibilitychange', () => document.hidden ? suspend() : resume())
window.addEventListener('keydown', e => {
  if (transitioning || info.open || e.metaKey || e.altKey || e.ctrlKey || !curtain.hidden) return
  if (theatre.hidden && !bookshelf.selected && e.shiftKey && e.code.startsWith('Arrow')) {
    e.preventDefault()
    bookshelf.rotateShelf(Number(e.code === 'ArrowRight') - Number(e.code === 'ArrowLeft'),
      Number(e.code === 'ArrowDown') - Number(e.code === 'ArrowUp'))
    return
  }
  if (e.repeat) return
  if (e.code === 'KeyM') toggleSound()
  if (e.code === 'KeyF' && document.fullscreenEnabled) void fullscreen()
  if (theatre.hidden) {
    if (e.code === 'Escape') void bookshelf.putBack()
    if (e.code === 'KeyR') void bookshelf.resetShelf()
    if (e.code === 'ArrowLeft') bookshelf.step(-1)
    if (e.code === 'ArrowRight') bookshelf.step(1)
    return
  }
  if (e.code === 'Space' && !(e.target instanceof HTMLButtonElement)) {
    e.preventDefault()
    toggleNarrator()
  }
  if (e.code === 'KeyG') toggleGuide()
  if (e.code === 'KeyR') engine?.observer.reset()
  if (e.code === 'KeyC') toggleCaptions()
  if (e.code === 'KeyL') setRepeat(!repeating)
  if (e.code === 'KeyT') get('read-along').click()
  if (e.code === 'BracketLeft') void go(chapter, setting - 1)
  if (e.code === 'BracketRight') void go(chapter, setting + 1)
})
