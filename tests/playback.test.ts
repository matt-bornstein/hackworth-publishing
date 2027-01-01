import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { setImmediate } from 'node:timers/promises'
import { parseHTML } from 'linkedom'
import { collection } from '../src/collection'
import { planTakes } from '../src/elevenlabs'
import { playerFor, Sound } from '../src/sound'
import { scriptPosition } from '../src/story/script-position'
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
  let dialogs = 0, requestedDialogs = 0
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
  const follow = t.mock.method(Sound.prototype, 'follow')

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
    assert.equal(posts.length,sent,'opening a book must not send passages')
    if (book.id === 'leagues') await click('sound')
    const chapter = book.id === 'time-machine' ? 2 : 0
    if (chapter) {
      document.querySelector<HTMLElement>(`.sheet.right[data-book="${i}"] li:nth-child(3) button`)!.click()
      await tick()
      assert.equal(get('scene-name').textContent,book.settings[chapter][0].title)
    } else await click('next')
    assert.equal(get('theatre').dataset.book,book.id)
    assert.equal(document.title, `${title} · Hackworth Publishing`)
    const advance = chapter === book.chapters.length - 1 ? 'Finish book' : 'Next chapter'
    assert.equal(get('next-chapter').getAttribute('aria-label'), advance)
    assert.equal(get('next-chapter').querySelector('span')!.textContent, advance)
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
      const scene = track.setting(at)
      assert.equal(get('scene-name').textContent, book.settings[chapter][scene].title)
      assert.equal((get('previous-setting') as HTMLButtonElement).disabled, scene === 0)
      assert.equal((get('next-setting') as HTMLButtonElement).disabled, scene === track.changes.length - 1)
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
        assert.deepEqual(follow.mock.calls.at(-1)!.arguments, [scriptPosition(track, at).line, true])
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
    await t.test(`${book.id}: resume and replay use the cached opening take`, async () => {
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
    })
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
          requestedDialogs++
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
        assert.deepEqual(follow.mock.calls.at(-1)!.arguments, [scriptPosition(track, cut - 1, 1).line, false])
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
      // Potter closes on a single passage; select it again during repeat.
      await jump(Math.min(last + 1, track.end - 1))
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
    if (book.id === 'amontillado') await t.test('Poe: seek identical replies, return to the sole entry and finish', async t => {
      assert.equal(voice, 'Callum · ElevenLabs')
      assert.equal(get('reading-title').textContent, title)
      assert.equal(get('loading-chapter').textContent, title)
      const replies = track.cues.filter(([,,words]) => words === '"Amontillado!"')
      assert.equal(replies.length, 3)
      const before = posts.length
      await click('play')
      for (const index of [2,0,1]) await jump(replies[index][1])
      assert.equal(posts.length, before + 1, 'one recording, three distinct playback offsets')
      context.currentTime += .5
      await tick()
      assert.deepEqual(follow.mock.calls.at(-1)!.arguments, [10010.5, true])
      await click('play')
      assert.deepEqual(follow.mock.calls.at(-1)!.arguments, [10010.5, false])
      await click('play')
      await label(voice)

      // Linkedom has no layout. Check which setting would be scrolled into view.
      let scrolled: HTMLElement | undefined
      Object.assign(HTMLButtonElement.prototype, { scrollIntoView(this: HTMLElement) { scrolled = this } })
      t.after(() => { Reflect.deleteProperty(HTMLButtonElement.prototype, 'scrollIntoView') })
      await click('setting-list')
      requestedDialogs++
      assert.equal(info.querySelector('.kicker')!.textContent, title)
      const items = info.querySelectorAll<HTMLButtonElement>('.setting-menu button')
      assert.equal(items.length, 9)
      assert.ok(scrolled === items[1] && items[1].getAttribute('aria-current') === 'location')
      items.forEach((item, j) => {
        assert.ok(item.textContent!.includes(book.settings[0][j].title))
        assert.equal(item.lastElementChild!.textContent, `¶ ${track.changes[j] + 1}`)
      })
      items[8].click()
      await label(voice)
      atPassage(track.changes[8])
      assert.equal(get('chapter-index').textContent, `${title}  ·  9 of 9`)
      await click('previous-setting')
      await label(voice)
      atPassage(track.changes[7])
      await key('BracketRight')
      await label(voice)
      atPassage(track.changes[8])

      const stale = playToEnd!, played = started
      await click('contents')
      stale()
      await tick(5000)
      assert.equal(started, played)
      assert.ok(get('theatre').hidden && get('reading-panel').hidden && !text.childElementCount)
      assert.equal(get('library').dataset.view, 'contents')
      const leaf = document.querySelector<HTMLElement>(`.sheet.right[data-book="${i}"]`)!
      assert.ok(!leaf.inert && !leaf.querySelector('.contents-pages'))
      const entries = leaf.querySelectorAll<HTMLButtonElement>('li .chapter-link')
      assert.equal(entries.length, 1)
      assert.equal(entries[0].getAttribute('aria-label'), title)
      entries[0].click()
      await label(voice)
      await click('read-along')
      atPassage(0)
      await jump(track.end - 1)
      playToEnd!()
      await label('Chapter complete')
      await tick(30_000)
      assert.equal(seek.valueAsNumber, track.end)
      assert.ok(passage(track.end - 1).hasAttribute('aria-current'))
      assert.equal(get('play').title, 'Replay chapter')
      assert.equal(get('next-chapter').title, 'Finish book')
    })
    if (book.id === 'peter-pan') await t.test('Barrie: finish the last generation and return to the third contents leaf', async () => {
      assert.equal(voice, 'Lily · ElevenLabs')
      await click('contents')
      const leaf = document.querySelector<HTMLElement>(`.sheet.right[data-book="${i}"]`)!
      const lastRange = leaf.querySelectorAll<HTMLButtonElement>('.contents-pages button')[2]
      lastRange.click()
      const lastChapter = leaf.querySelector<HTMLButtonElement>('li:not([hidden]) .chapter-link')!
      assert.equal(lastChapter.getAttribute('aria-label'), 'Chapter XVII: When Wendy Grew Up')
      lastChapter.click()
      await label(voice)
      await click('read-along')
      const last = book.readings.at(-1)!
      const start = last.changes.at(-1)!
      passage(start).click()
      await label(voice)
      assert.equal(get('scene-name').textContent, 'The next spring cleaning')
      assert.equal(get('spoken-line').textContent,last.passage(start)[2])
      assert.deepEqual(follow.mock.calls.at(-1)!.arguments, [170168, true])
      passage(last.end-1).click()
      await label(voice)
      playToEnd!()
      await label('Chapter complete')
      assert.equal(get('next-chapter').title, 'Finish book')
      await click('contents')
      assert.equal(lastRange.getAttribute('aria-current'), 'page')
      lastChapter.click()
      await label(voice)
    })
    const plays = started
    await click(book.id === 'amontillado' ? 'next-chapter' : 'exit')
    await tick(5000)
    assert.equal(started, plays)
    assert.equal(timers.size, 0)
    assert.ok(get('theatre').hidden && get('reading-panel').hidden)
    assert.equal(get('library').dataset.view, 'shelf')
    assert.equal(document.title, shelfTitle)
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
    await t.test(`${book.id}: browse Contents, dismiss and play directly from a later scene`, async () => {
      const network = [checks, posts.length, started]
      const locks = lock.mock.callCount()
      const index = book.id === 'leagues' ? 23 : book.id === 'time-machine' ? 15 : book.chapters.length - 1
      const target = book.settings[index].length - 1
      const track = book.readings[index]
      const start = track.changes[target]
      assert.ok(start > 0)
      await click('sound')
      document.querySelector<HTMLElement>(`.book-trigger[data-book="${i}"]`)!.click()
      await tick()
      await click('open')
      const leaf = document.querySelector<HTMLElement>(`.sheet.right[data-book="${i}"]`)!
      const row = leaf.querySelectorAll('li')[index]
      if (row.hidden) {
        for (let page = 0; page < Math.floor(index / 8); page++) await key('ArrowRight')
      }
      assert.ok(!row.hidden)
      const titleButton = row.querySelector<HTMLButtonElement>('.chapter-link')!
      titleButton.onfocus = () => { Object.assign(document, { activeElement: titleButton }) }
      const trigger = row.querySelector<HTMLButtonElement>('.scene-count')!
      trigger.click()
      requestedDialogs++
      assert.ok(info.open && get('theatre').hidden)
      const items = info.querySelectorAll<HTMLButtonElement>('.setting-menu button')
      items.forEach(item => { item.onfocus = () => { Object.assign(document, { activeElement: item }) } })
      const browse = (from: number, key: string, to: number) => {
        items[from].dispatchEvent(Object.assign(new Event('keydown', { bubbles:true, cancelable:true }), { key }))
        assert.ok(document.activeElement === items[to] && info.open)
      }
      browse(0, 'End', target)
      browse(target, 'ArrowUp', target - 1)
      browse(target - 1, 'ArrowDown', target)
      browse(target, 'Home', 0)
      await key('ArrowLeft')
      await click('dismiss')
      assert.ok(!info.open && !row.hidden && !leaf.inert)
      trigger.click()
      requestedDialogs++
      assert.deepEqual([checks, posts.length, started], network)
      assert.equal(lock.mock.callCount(), locks)
      const choose = () => info.querySelectorAll<HTMLButtonElement>('.setting-menu button')[target]
      choose().dispatchEvent(Object.assign(new Event('click'), { pointerType:'touch' }))
      assert.ok(!info.open)
      await label('Sound off')
      assert.equal(lock.mock.callCount(), locks)
      assert.equal(get('theatre').dataset.book, book.id)
      assert.equal(get('scene-name').textContent, book.settings[index][target].title)
      assert.equal(seek.valueAsNumber, start)
      assert.equal(get('spoken-line').textContent, track.passage(start)[2])
      assert.ok((get('next-setting') as HTMLButtonElement).disabled)
      await click('read-along')
      assert.ok(passage(start).hasAttribute('aria-current'))
      await click('contents')
      assert.ok(!row.hidden && !leaf.inert)
      assert.ok(document.activeElement === titleButton, 'return to the chosen chapter')
      assert.deepEqual([checks, posts.length, started], network)

      await click('sound')
      trigger.click()
      requestedDialogs++
      choose().dispatchEvent(Object.assign(new Event('click'), { pointerType:'mouse' }))
      assert.equal(lock.mock.callCount(), locks + 1, 'request lock in the scene gesture')
      await label(voice)
      assert.equal(seek.valueAsNumber, start)
      assert.equal(offset, 0)
      assert.equal(started, network[2]+1)
      assert.deepEqual(follow.mock.calls.at(-1)!.arguments, [scriptPosition(track, start).line, true])
      await click('exit')
    })
    assert.equal(dialogs,requestedDialogs,'no prompts during selection, playback or jumps')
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
      if (book.id === 'amontillado') assert.match(info.textContent!, /One complete story · 9 scenes/)
      if (book.id === 'peter-pan') {
        assert.match(info.textContent!, /Peter and Wendy in 1911/)
        assert.match(info.textContent!, /17 sections · 193 scenes/)
      }
      if (book.id === 'peter-rabbit') {
        assert.match(info.textContent!, /One complete story · 20 scenes/)
        assert.match(info.textContent!, /pen lines and watercolours/)
      }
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
