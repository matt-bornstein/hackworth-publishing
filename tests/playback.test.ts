import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { setImmediate } from 'node:timers/promises'
import { parseHTML } from 'linkedom'
import { collection } from '../src/collection'
import { planTakes } from '../src/elevenlabs'
import { playerFor, Sound } from '../src/sound'
import { voices } from '../src/story/voices'
import { printed } from '../src/volumes/scores'

// Run the real chapter gestures and player in an in-memory DOM. No browser,
// external requests or media devices are involved.
test('chapter playback, text jumps, scene breaks and inline retry without a voice dialog', async t => {
  const { document, Event, HTMLElement, HTMLButtonElement } = parseHTML(
    readFileSync(new URL('../index.html',import.meta.url),'utf8'))
  const shelfTitle = document.title
  assert.equal(shelfTitle, 'Hackworth Publishing · Bookshelf')
  const get = (id: string) => document.getElementById(id)!
  const info = get('info') as HTMLDialogElement
  const seek = get('seek') as HTMLInputElement
  const text = get('reading-text')
  const passage = (at: number) => text.querySelector<HTMLElement>(`p span[data-passage="${at}"]`)!
  let dialogs = 0, controls = 0
  Object.assign(info, {
    open: false,
    showModal() { dialogs++; info.open = true },
    close() { info.open = false; info.dispatchEvent(new Event('close')) },
  })
  Object.assign(get('library'), { clientWidth: 390, clientHeight: 844 })
  const lock = t.mock.fn()
  Object.assign(get('world'), { getContext: () => null, requestPointerLock: lock })
  for (const node of [text, get('world'), get('retry')]) {
    node.onfocus = () => { Object.assign(document, { activeElement: node }) }
  }
  let now = 0, timer = 0
  const timers = new Map<number, { at: number; run: () => void }>()
  t.mock.method(performance, 'now', () => now)
  let frame: FrameRequestCallback | undefined
  const matchMedia = (query: string) => ({ matches: query.includes('reduced-motion') })
  Object.assign(globalThis, {
    document, HTMLElement, HTMLButtonElement, matchMedia,
    window: Object.assign(new EventTarget(), {
      matchMedia,
      setTimeout(run: () => void, delay: number) { timers.set(++timer, { at: now + delay, run }); return timer },
      clearTimeout(id: number) { timers.delete(id) },
    }),
    requestAnimationFrame(fn: FrameRequestCallback) { frame = fn; return 1 },
    cancelAnimationFrame() { frame = undefined },
  })
  let started = 0, offset = 0
  let playToEnd: () => void
  const context = {
    state: 'running', currentTime: 0,
    async decodeAudioData() { return { duration: 60 } },
    createBufferSource() {
      const source = { context, onended: null as (()=>void) | null,
        start(_when: number, at: number) { started++; offset = at; playToEnd = source.onended! },
        stop() {}, connect() {}, disconnect() {} }
      return source
    },
  }
  t.mock.getter(Sound.prototype, 'context', () => context)
  const unlock = t.mock.method(Sound.prototype, 'unlock')

  const posts: string[] = []
  let checks = 0, available = true, noCredits = false
  t.mock.method(globalThis,'fetch',async (url: string | URL, init: RequestInit) => {
    if (url instanceof URL && Object.values(printed).includes(url)) return new Response(readFileSync(url))
    assert.equal(url,'/api/narration')
    if (!init.method) {
      checks++
      assert.equal(init.body,undefined)
      return Response.json({ available })
    }
    assert.equal(init.method,'POST')
    const take = JSON.parse(String(init.body))
    posts.push(take.book)
    if (noCredits) return new Response(null,{status:502,headers:{'X-Narration-Error':'credits'}})
    return new Response('mp3', { headers: {
      'Content-Type':'audio/mpeg',
      'X-Passage-Starts': JSON.stringify(take.offsets.map((_: number,i: number) => i)),
    } })
  })
  const editions = collection(() => {},() => {})
  t.after(() => { for (const { book } of editions) playerFor(book).hold() })
  await import('../src/main')
  const tick = async (ms = 0) => {
    now += ms
    for (const [id, { at, run }] of timers) {
      if (at > now) continue
      timers.delete(id)
      run()
    }
    await setImmediate()
    frame?.(now)
  }
  const click = async (id: string) => { get(id).click(); await tick() }
  const key = async (code: string) => {
    window.dispatchEvent(Object.assign(new globalThis.Event('keydown'), { code }))
    await tick()
  }
  const scrub = async (at: number) => {
    seek.valueAsNumber = at
    seek.dispatchEvent(new Event('input'))
    seek.dispatchEvent(new Event('change'))
    await tick()
  }
  const label = (text: string) => t.waitFor(async () => {
    await tick()
    // Two consecutive settings have the same voice label. The old label
    // can still be underneath the curtain while the next setting loads.
    assert.ok(get('curtain').hidden)
    assert.equal(get('voice-label').textContent,text)
    assert.ok(!info.open)
  }, { interval: 2 })
  assert.ok(!get('voice-label').hasAttribute('aria-haspopup'))
  for (const [i, { book, title, artwork }] of editions.entries()) {
    const before = checks, played = started, sent = posts.length
    document.querySelector<HTMLElement>(`.book-trigger[data-book="${i}"]`)!.click()
    await tick()
    assert.equal(get('library').dataset.view, 'cover')
    assert.ok(!info.open)
    await click('open')
    assert.equal(get('library').dataset.view,'contents')
    assert.equal(checks,before,'opening a book must not contact the narration service')
    if (book.id === 'leagues') await click('sound')
    const chapter = book.id === 'time-machine' ? 2 : 0
    if (chapter) {
      document.querySelector<HTMLElement>(`.sheet.right[data-book="${i}"] li:nth-child(3) button`)!.click()
      await tick()
      assert.equal(get('scene-name').textContent,book.settings[chapter][0].title)
    } else await click('next')
    assert.equal(get('theatre').dataset.book,book.id)
    assert.equal(document.title, `${title} · Hackworth Publishing`)
    assert.equal(get('no-graphics').querySelector('img')!.src, `${artwork}/frontispiece.webp`)
    assert.ok(!get('repeat-scene').hidden)
    assert.equal(get('repeat-scene').getAttribute('aria-pressed'), 'false')
    assert.equal(get('play').title, 'Pause scene')
    const voice = `${voices[book.id].name} · ElevenLabs`
    const track = book.readings[chapter], takes = planTakes(track)
    const [, cut, third] = track.changes
    const captionMs = (at: number) => Math.max(2400, track.passage(at)[2].split(/\s+/).length * 360)
    const atPassage = (at: number) => {
      assert.ok(!get('reading-panel').hidden)
      assert.equal(get('scene-name').textContent, book.settings[chapter][track.setting(at)].title)
      assert.equal(seek.valueAsNumber, at)
      assert.equal(get('spoken-line').textContent, track.passage(at)[2])
      assert.ok(text.querySelector('[aria-current]') === passage(at))
    }
    const jump = async (at: number, mode = voice) => {
      const same = track.setting(seek.valueAsNumber) === track.setting(at)
      const attempts = unlock.mock.callCount(), locks = lock.mock.callCount(), plays = started
      passage(at).click()
      assert.equal(get('curtain').hidden, same, 'only a different setting should reload')
      assert.equal(seek.valueAsNumber, at)
      assert.ok(passage(at).hasAttribute('aria-current'), 'highlight during the click')
      if (mode === voice) assert.ok(unlock.mock.callCount() > attempts, 'unlock in the gesture')
      await label(mode)
      atPassage(at)
      assert.ok(document.activeElement === text)
      assert.equal(lock.mock.callCount(), locks)
      assert.equal(started, plays + Number(mode === voice))
      if (mode === voice) {
        const take = takes.find(take => take.first <= at && at < take.end)!
        assert.equal(offset, at - take.first, 'start at the requested cue inside its MP3')
      }
    }
    if (book.id === 'leagues') {
      await click('read-along')
      assert.equal(checks,before)
      assert.equal(posts.length,sent)
      await label('Sound off')
      await tick(captionMs(0))
      atPassage(1)
      await jump(1, 'Sound off')
      await tick(captionMs(1))
      atPassage(2)
      await click('play')
      await tick(9000)
      atPassage(2)
      await click('play')
      await label('Sound off')
      await jump(cut - 1, 'Sound off')
      await tick(captionMs(cut - 1))
      await tick(2999)
      atPassage(cut - 1)
      await tick(1)
      await label('Sound off')
      atPassage(cut)
      await jump(1, 'Sound off')
      assert.equal(get('world-sound').title, 'Enable sound')
      assert.equal(checks, before)
      assert.equal(posts.length, sent)
      available = false
      await click('world-sound')
      await label('Captions · No key')
      assert.ok(!get('retry-voice').hidden && !get('subtitles').hidden)
      assert.equal(posts.length,sent)
      available = noCredits = true
      await click('retry-voice')
      await label('Captions · No credits')
      const [stale] = timers.values()
      await jump(cut - 1, 'Captions · No credits')
      stale.run()
      await tick(captionMs(cut - 1) - 1)
      atPassage(cut - 1)
      await tick(1)
      await label('Scene complete')
      await tick(3000)
      await label('Captions · No credits')
      atPassage(cut)
      await jump(1, 'Captions · No credits')
      assert.equal(posts.length,sent+1)
      noCredits = false
      await click('retry-voice')
      assert.ok(!get('reading-panel').hidden)
      assert.equal(get('reading-text').querySelector('[aria-current]')!.textContent,get('spoken-line').textContent)
    }
    await label(voice)
    assert.equal(started,played+1)
    assert.equal(posts.at(-1),book.id)
    assert.ok(get('retry-voice').hidden)
    const afterStart = posts.length
    if (book.id === 'leagues' || book.id === 'gatsby') {
      await click('play')
      await label('Paused')
      await click('play')
      await label(voice)
      assert.equal(started,played+2)
      assert.equal(posts.length,afterStart,'resuming reuses the current take')
      await scrub(Number(seek.max))
      await label('Chapter complete')
      assert.equal(get('play').title,'Replay chapter')
      await click('play')
      await label(voice)
      assert.equal(started,played+3)
      assert.equal(posts.length,afterStart,'replay reuses the opening take')
      assert.equal(seek.valueAsNumber,0)
      if (book.id === 'gatsby') {
        assert.equal(voice,'Eric · ElevenLabs')
        await click('next-setting')
        await label(voice)
        assert.equal(seek.valueAsNumber,book.readings[0].changes[1])
        assert.equal(get('scene-name').textContent,book.settings[0][1].title)
        assert.equal(posts.length,afterStart+1)
      }
    }
    await t.test(`${book.id}: jump from pause, skip a setting, rewind, repeat and advance`, async () => {
      if (get('reading-panel').hidden) await click('read-along')
      const cached = posts.length, stale = playToEnd!
      const loaded = track.setting(seek.valueAsNumber)
      const current = track.changes[loaded] + 1
      await click('play')
      await jump(current)
      stale()
      await tick()
      atPassage(current)
      assert.equal(posts.length, cached, 'same-take jump must reuse the MP3')
      if (i % 2) await click('play')
      await jump(third + 1)
      assert.equal(posts.length, cached + 1, 'load only the selected take')
      for (const repeat of [true, false]) {
        await jump(cut - 1)
        const beforeCut = posts.length, plays = started
        if (repeat) await key('KeyL')
        else await click('repeat-scene')
        assert.equal(get('repeat-scene').getAttribute('aria-pressed'), String(repeat))
        playToEnd!()
        await tick(1000)
        await label('Scene complete')
        if (repeat) {
          await click('play')
          await click('world-sound')
          await click('world-sound')
          await tick(15_000)
          await label('Paused')
          assert.equal(get('play').title, 'Play scene')
          await click('play')
        } else if (book.id === 'gatsby') {
          await click('world-controls')
          controls++
          assert.equal(info.querySelector('.kicker')?.textContent, 'Hackworth Publishing')
          assert.match(info.textContent!, /Repeat scene/)
          assert.match(info.textContent!, /Pause to walk around/)
          await tick(9000)
          await click('dismiss')
          for (const hidden of [true, false]) {
            Object.assign(document, { hidden })
            document.dispatchEvent(new Event('visibilitychange'))
            await tick(hidden ? 6000 : 0)
          }
        }
        await tick(1999)
        atPassage(cut - 1)
        assert.equal(started, plays)
        assert.equal(posts.length, beforeCut, 'no next-scene words until the set is ready')
        await tick(1)
        if (repeat) assert.ok(get('curtain').hidden, 'repeat must not rebuild the stage')
        await label(voice)
        atPassage(repeat ? 0 : cut)
        assert.equal(started, plays + 1)
        assert.equal(offset, 0)
        assert.equal(posts.length, beforeCut + Number(!repeat && loaded !== 1), 'reuse loaded takes')
      }
      const sent = posts.length
      await click('world-sound')
      await label('Sound off')
      await click('play')
      await label('Paused')
      await click('play')
      await label('Sound off')
      assert.equal(posts.length, sent, 'silent resume must not request audio')
      await click('world-sound')
      await label(voice)
      assert.equal(posts.length, sent)
    })

    await t.test(`${book.id}: loop the final scene, retain repeat in place and clear it on a jump`, async () => {
      const last = track.changes.at(-1)!
      await jump(track.end - 1)
      playToEnd!()
      await label('Chapter complete')
      await key('KeyL')
      await label(voice)
      atPassage(last)
      await jump(track.end - 1)
      playToEnd!()
      await tick(2999)
      atPassage(track.end - 1)
      await tick(1)
      await label(voice)
      atPassage(last)
      await jump(last + 1)
      assert.equal(get('repeat-scene').getAttribute('aria-pressed'), 'true')
      await jump(cut)
      assert.equal(get('repeat-scene').getAttribute('aria-pressed'), 'false')
    })

    if (book.id === 'gatsby') {
      // A manual jump, even to a split caption in this same room, supersedes
      // the break. A paused scrub, on the other hand, must stay paused.
      await jump(cut - 1)
      playToEnd!()
      await tick(500)
      await jump(2)
      await tick(3000)
      atPassage(2)
      await click('play')
      const paused = started
      await scrub(third)
      await label('Paused')
      atPassage(third)
      assert.equal(started, paused)
      await jump(track.end - 1)
      playToEnd!()
      await label('Chapter complete')
      await tick(30_000)
      assert.equal(seek.valueAsNumber, track.end, 'no automatic next chapter')
      await jump(track.end - 1)
      playToEnd!()
      await label('Chapter complete')
      await jump(1)
      context.currentTime += 1
      await tick()
      atPassage(2)
      await click('next-chapter')
      await label(voice)
      assert.equal(get('scene-name').textContent, book.settings[1][0].title)
      assert.equal(seek.valueAsNumber, 0)
    }
    if (book.id === 'leagues') {
      const cached = posts.length
      context.currentTime += .5
      await click('world-sound')
      await tick(captionMs(cut) / 2 - 1)
      atPassage(cut)
      await tick(1)
      atPassage(cut + 1)
      await click('world-sound')
      await label(voice)
      assert.equal(offset, 1)
      assert.equal(posts.length, cached)
    }
    if (book.prepare) {
      const target = track.changes[3] + 1, stale = playToEnd!
      const beforeLoad = posts.length, plays = started
      let release!: () => void
      const loading = new Promise<void>(resolve => { release = resolve })
      t.mock.method(book, 'prepare', () => loading, { times: 1 })
      passage(target).click()
      await tick()
      stale()
      await tick(4000)
      assert.ok(!get('curtain').hidden && !get('cancel-load').hidden)
      assert.equal(started, plays)
      assert.equal(posts.length, beforeLoad)
      if (book.id === 'time-machine') {
        await click('cancel-load')
        release()
        await tick(5000)
        assert.ok(get('theatre').hidden && get('reading-panel').hidden)
        assert.equal(get('library').dataset.view, 'contents')
        assert.equal(started, plays)
        assert.equal(posts.length, beforeLoad)
        await click('next')
        await label(voice)
        assert.equal(seek.valueAsNumber, 0)
      } else {
        release()
        await label(voice)
        atPassage(target)
        const failure = new Error('setting unavailable')
        const report = t.mock.method(console, 'error', () => {}, { times: 1 })
        t.mock.method(book, 'prepare', async () => { throw failure }, { times: 1 })
        passage(third + 1).click()
        await tick()
        assert.ok(!get('retry').hidden)
        assert.equal(report.mock.calls[0].arguments[0], failure)
        await click('retry')
        await label(voice)
        atPassage(third + 1)
        assert.equal(offset, 1)
        assert.ok(document.activeElement === text)
      }
    }
    if (book.id === 'leagues') {
      await jump(cut - 1)
      playToEnd!()
      await label('Scene complete')
    }
    const plays = started
    await click('exit')
    await tick(5000)
    assert.equal(started, plays)
    assert.equal(timers.size, 0)
    await t.test(`${book.id}: muted chapter entry, pause and scene repeat stay local`, async () => {
      const network = [checks, posts.length, started]
      await click('sound')
      document.querySelector<HTMLElement>(`.book-trigger[data-book="${i}"]`)!.click()
      await tick()
      await click('open')
      await click('next')
      await label('Sound off')
      await click('read-along')
      const reader = playerFor(book)
      const [opening] = timers.values()
      const half = (opening.at - now) / 2
      await tick(half)
      assert.equal(reader.time, 0)
      assert.equal(reader.fraction, .5, 'silent clock starts on entry')
      await click('play')
      await key('KeyM')
      await tick(8000)
      await label('Paused')
      assert.equal(reader.fraction, .5, 'unmuting a paused scene cannot restart it')
      await key('KeyM')
      await click('play')
      await tick(half)
      assert.ok(passage(1).hasAttribute('aria-current'))
      await click('repeat-scene')
      const last = book.readings[0].changes[1] - 1
      await scrub(last)
      const [ending] = timers.values()
      await tick(ending.at - now)
      await tick(2999)
      assert.ok(passage(last).hasAttribute('aria-current'))
      await tick(1)
      assert.ok(passage(0).hasAttribute('aria-current'))
      assert.equal(reader.fraction, 0)
      await click('exit')
      await tick(5000)
      assert.deepEqual([checks, posts.length, started], network)
      assert.equal(timers.size, 0)
      await click('sound')
    })
    assert.equal(dialogs,controls,'no prompts during selection, playback or jumps')
    assert.equal(get('library').dataset.view,'shelf')
    assert.equal(document.title, shelfTitle)
  }
  assert.deepEqual([...new Set(posts)],Object.keys(voices))

  await t.test('shelf and edition credits match the bindings and preview voices without requesting narration', async () => {
    const network = [checks, posts.length, started]
    await click('about')
    assert.deepEqual([...info.querySelectorAll('em')].map(em => em.textContent), editions.map(e => e.title))
    await click('dismiss')
    for (const [i, { book, title, author }] of editions.entries()) {
      document.querySelector<HTMLElement>(`.book-trigger[data-book="${i}"]`)!.click()
      await tick()
      await click('about')
      assert.equal(get('info-title').textContent, title)
      assert.ok(info.textContent!.includes(author))
      assert.ok(info.querySelector('a[href^="https://www.gutenberg.org/"]'))
      assert.ok(info.querySelector('a[href="/NOTICES.txt"]'))
      const audio = info.querySelector('audio')!
      assert.equal(audio.getAttribute('src'), voices[book.id].sample)
      assert.equal(audio.getAttribute('preload'), 'none')
      Object.assign(audio, { pause() {} })
      await click('dismiss')
      await click('put-back')
    }
    assert.deepEqual([checks, posts.length, started], network)
  })
})
