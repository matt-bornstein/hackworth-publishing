import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { collection } from '../src/collection'
import { checkElevenLabs, planTakes } from '../src/elevenlabs'
import { PassageReader } from '../src/speech'
import { gatsby, type Book } from '../src/story/books'
import { score, type Caption } from '../src/story/score'
import { scriptPosition } from '../src/story/script-position'
import { maxTakeChars, maxTakeCues } from '../src/story/voices'
import { includedReading } from './reading-fixture'

// Computing a chapter proof can span multiple Web Crypto callbacks.
const prepared = (t: TestContext, reader: PassageReader) =>
  t.waitFor(() => assert.equal(reader.preparing, false), { interval: 1 })

function production(passages: string[], change?: number): Book {
  const captions: Caption[] = passages.map((text, i) => [i+1, text])
  const scenes = [{ line: 1, title: 'Opening' }]
  if (change) scenes.push({ line: change+1, title: 'Return' })
  return { ...gatsby, readings: score([captions], [scenes]) }
}

type RequestBody = { book: string; text: string; offsets: number[] }
function recording(take: RequestBody) {
  return new Response(new Uint8Array([73,68,51]), {
    headers: {
      'Content-Type': 'audio/mpeg',
      'X-Passage-Starts': JSON.stringify(take.offsets.map((_,i) => i * 2.75)),
    },
  })
}

// A controllable audio clock, separate from timers and caption lengths.
function studio(t: TestContext, generate = async (take: RequestBody) => recording(take),
  connect = async () => Response.json({ available: true })) {
  const checks = t.mock.fn(connect)
  const requests: RequestBody[] = []
  const timers = new Map<number, { fn: () => void; delay: number }>()
  let id = 0
  const window = {
    setTimeout(fn: () => void, delay: number) { timers.set(++id, { fn, delay }); return id },
    clearTimeout(key: number) { timers.delete(key) },
  }
  Object.assign(globalThis, { window })
  t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    assert.equal(url, '/api/narration')
    assert.equal(init.cache, 'no-store')
    assert.equal(new Headers(init.headers).has('xi-api-key'), false)
    if (!init.method) {
      assert.equal(init.body, undefined)
      return checks()
    }
    assert.equal(init.method, 'POST')
    const body = JSON.parse(String(init.body)) as RequestBody
    requests.push(body)
    return generate(body)
  })
  class Source {
    context = clock
    offset = -1
    stopped = false
    onended: (() => void) | null = null
    start(_when: number, offset: number) { this.offset = offset }
    connect() {}
    disconnect() {}
    stop() { this.stopped = true }
  }
  const sources: Source[] = []
  const clock = {
    state: 'running',
    async resume() { this.state = 'running' },
    currentTime: 100,
    createBufferSource() {
      const source = new Source()
      sources.push(source)
      return source
    },
    async decodeAudioData(data: ArrayBuffer) {
      assert.deepEqual([...new Uint8Array(data)], [73,68,51])
      // Decoding detaches its input, just as Web Audio does.
      structuredClone(data, { transfer: [data] })
      return { duration: 30 }
    },
  }
  return { checks, requests, sources, clock, context: clock as unknown as AudioContext, timers }
}

test('text-free discovery distinguishes configuration, session and outage and can recover on recheck', async t => {
  const answers = [
    Response.json({ available: false }), new Response(null, { status: 401 }),
    new Response('<html>'), Response.json({ available: true }),
  ]
  const calls = t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
    assert.equal(url, '/api/narration')
    assert.equal(init.body, undefined)
    if (!answers.length) throw new Error('offline')
    return answers.shift()!
  })
  for (const status of ['unconfigured','session','offline','ready','offline']) {
    assert.equal(await checkElevenLabs(),status)
  }
  assert.equal(calls.mock.callCount(),5)
})

test('a mute during an inline retry invalidates the pending check and the old caption timer', async t => {
  let answer!: (response: Response) => void
  const pending = new Promise<Response>(resolve => { answer = resolve })
  let first = true
  const { checks, context, timers, requests, sources } = studio(t, undefined, async () => {
    if (!first) return pending
    first = false
    return Response.json({ available: false })
  })
  const reader = new PassageReader(production(['Start.', 'Next.']))
  reader.cue(0,0)
  reader.enabled = false
  reader.play(context)
  assert.equal(checks.mock.callCount(),0)
  reader.enabled = true
  reader.play(context)
  await prepared(t,reader)
  assert.equal(reader.failure,'unconfigured')
  const [caption] = timers.values()
  reader.retry(context)
  reader.retry(context)
  assert.equal(checks.mock.callCount(),2)
  assert.equal(timers.size,0)
  reader.enabled = false
  reader.hold()
  caption.fn()
  answer(Response.json({ available: true }))
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(reader.time,0)
  assert.equal(requests.length,0)
  assert.equal(sources.length,0)
  reader.enabled = true
  reader.play(context)
  await prepared(t,reader)
  assert.equal(requests.length,1)
  assert.equal(sources.length,1)
  reader.hold()
})

test('a mute or seek while preparing chapter proofs prevents stale passage uploads', async t => {
  const { context, requests, sources } = studio(t)
  let release!: () => void
  const pending = new Promise<ArrayBuffer>(resolve => { release = () => resolve(new ArrayBuffer(32)) })
  const digest = t.mock.method(crypto.subtle, 'digest', () => pending)
  const muted = new PassageReader(production(['Keep local.']))
  const jumping = new PassageReader(production(['Skip this.', 'Read this.'], 1))
  muted.play(context)
  jumping.play(context)
  await t.waitFor(() => assert.equal(digest.mock.callCount(), 3))
  muted.hold()
  muted.play(context, true)
  jumping.cue(0, 1)
  jumping.play(context)
  release()
  await prepared(t, jumping)
  assert.deepEqual(requests.map(r => r.text), ['Read this.'])
  assert.equal(sources.length, 1)
  assert.equal(muted.failure, undefined)
  muted.hold()
  jumping.hold()
})

test('seeking inside an already requested take shares it and starts only the latest offset', async t => {
  let finish!: (response: Response) => void
  const pending = new Promise<Response>(resolve => { finish = resolve })
  const { context, requests, sources } = studio(t, () => pending)
  const reader = new PassageReader(production(['First.', 'Second.']))
  reader.play(context)
  await t.waitFor(() => assert.equal(requests.length, 1))
  reader.cue(0, 1)
  reader.play(context)
  await new Promise(resolve => setImmediate(resolve))
  finish(recording(requests[0]))
  await prepared(t, reader)
  assert.equal(requests.length, 1)
  assert.deepEqual(sources.map(s => s.offset), [2.75])
  reader.hold()
})

test('an expired session never starts the system voice and ElevenLabs can resume on the same passage', async t => {
  let connected = false
  const { checks, context, requests, sources } = studio(t, async take => connected ? recording(take)
    : new Response(null,{status:401, headers:{'X-Narration-Error':'session'}}))
  const speak = t.mock.fn()
  Object.assign(window, { speechSynthesis:{
    getVoices:()=>[{default:true, localService:true, lang:'en'}], speak, cancel() {},
  } })
  Object.assign(globalThis,{SpeechSynthesisUtterance:class {}})
  t.after(()=>{Reflect.deleteProperty(globalThis,'SpeechSynthesisUtterance')})
  const reader = new PassageReader(production(['Start.', 'Resume here.']))
  reader.cue(0,1)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(reader.failure,'session')
  assert.ok(reader.textOnly)
  assert.equal(speak.mock.callCount(),0)
  connected = true
  reader.retry(context)
  await prepared(t,reader)
  assert.equal(checks.mock.callCount(),2)
  assert.equal(requests.length,2)
  assert.ok(reader.usingElevenLabs)
  assert.equal(sources[0].offset,2.75)
  assert.equal(speak.mock.callCount(),0)
  reader.hold()
})

test('full chapter takes stay inside a single visit and preserve every text offset', () => {
  const tracks = collection(() => {}, () => {}).flatMap(({ book }) =>
    book.id === 'gatsby' ? book.readings : includedReading(book.id))
  assert.equal(tracks.length, 90)
  for (const track of tracks) {
    const takes = planTakes(track)
    assert.ok(track.changes.every(cut => takes.some(take => take.first === cut)))
    let next = 0
    for (const take of takes) {
      assert.equal(take.first, next)
      assert.equal(track.setting(take.first),track.setting(take.end-1))
      next = take.end
      assert.ok(take.text.length <= maxTakeChars)
      assert.equal(take.offsets.length, take.end - take.first)
      assert.ok(take.offsets.length <= maxTakeCues)
      // Repeated lines can have identical words, but never the same offset.
      let cursor = 0
      for (const [j, at] of take.offsets.entries()) {
        const [line,,words] = track.cues[take.first+j]
        if (j) assert.equal(take.text[cursor++], track.cues[take.first+j-1][0] === line ? ' ' : '\n')
        assert.equal(at, cursor)
        assert.ok(take.text.startsWith(words, at))
        cursor += words.length
      }
      assert.equal(cursor, take.text.length)
    }
    assert.equal(next,track.end)
  }
})

test('timestamps drive captions, pause resumes mid-word, and a seek reuses the MP3', async t => {
  const { requests, sources, clock, context } = studio(t)
  const book = production(['First.', 'The much longer second passage.', 'Third.', 'Next scene.'],3)
  const reader = new PassageReader(book)
  reader.cue(0,0)
  reader.enabled = false
  reader.play(context)
  assert.equal(requests.length,0)
  reader.enabled = true
  reader.play(context)
  assert.equal(reader.preparing,true)
  await prepared(t,reader)
  assert.equal(reader.voice, 'Eric')
  assert.ok(reader.usingElevenLabs && !reader.preparing && !reader.textOnly)
  assert.equal(requests.length, 1)
  assert.equal(requests[0].book, 'gatsby')
  assert.equal(requests[0].text, 'First.\nThe much longer second passage.\nThird.')
  assert.equal(sources[0].offset,0)
  clock.currentTime += 2.749
  assert.equal(reader.time,0)
  clock.currentTime = 102.75
  assert.equal(reader.time,1)
  clock.currentTime = 104.25
  const progress = reader.fraction
  assert.ok(Math.abs(progress-1.5/2.75)<1e-7)
  const late = sources[0].onended!
  reader.hold()
  assert.equal(sources[0].stopped,true)
  clock.currentTime += 20
  late()
  assert.equal(reader.time,1)
  assert.equal(reader.fraction,progress)
  reader.play(context)
  assert.equal(sources[1].offset,4.25)
  clock.currentTime += 1.25
  assert.equal(reader.time,2)
  reader.cue(0,1)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(sources[2].offset,2.75)
  assert.equal(requests.length,1)
  sources[2].onended!()
  assert.equal(reader.time,3)
  assert.equal(requests.length,1, 'wait for the new stage before generating its audio')
  reader.cue(0,3)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(requests[1].text,'Next scene.')
  sources[3].onended!()
  assert.equal(reader.time,4)
  reader.play(context)
  assert.equal(requests.length,2)
})

test('a scene break counts only active time and never starts the next take on resume', async t => {
  const { context, requests, timers, sources } = studio(t)
  let now = 100
  t.mock.method(performance, 'now', () => now)
  const reader = new PassageReader(production(['First.', 'Last.', 'Next scene.'], 2))
  reader.play(context)
  await prepared(t, reader)
  const ended = sources[0].onended!
  ended()
  assert.equal(reader.sceneEnd, 'holding')
  now += 1100
  ended() // A duplicate completion must neither advance nor restart the break.
  reader.hold()
  now += 8000
  reader.hold()
  assert.equal(reader.sceneEnd, 'holding')
  reader.play(context)
  now += 1899
  assert.equal(reader.sceneEnd, 'holding')
  now++
  assert.equal(reader.sceneEnd, 'ready')
  reader.hold()
  reader.play(context)
  assert.equal(reader.sceneEnd, 'ready')
  assert.equal(reader.preparing, false)
  assert.equal(requests.length, 1)
  assert.equal(timers.size, 0)
  reader.cue(0, 1)
  reader.play(context)
  await prepared(t, reader)
  ended()
  assert.equal(reader.sceneEnd, undefined)
  assert.equal(reader.time, 1)
  assert.equal(sources[1].offset, 2.75)
  assert.equal(requests.length, 1)
  reader.hold()
})

test('silent and fallback captions stop at the same boundary; a manual cut bypasses the break', t => {
  const { context, checks, timers } = studio(t)
  let now = 0
  t.mock.method(performance, 'now', () => now)
  for (const muted of [true, false]) {
    const reader = new PassageReader(production(['Last.', 'Next scene.'], 1))
    reader.play(muted ? context : undefined, muted)
    const [caption] = timers.values()
    timers.clear()
    now += caption.delay
    caption.fn()
    assert.equal(reader.sceneEnd, 'holding')
    now += 2999
    reader.play(context)
    reader.retry(context)
    assert.equal(reader.sceneEnd, 'holding')
    assert.equal(timers.size, 0)
    reader.cue(0, 1)
    reader.play(muted ? context : undefined, muted)
    now++
    caption.fn()
    assert.equal(reader.sceneEnd, undefined)
    assert.equal(reader.time, 1)
    assert.equal(timers.size, 1)
    reader.hold()
  }
  assert.equal(checks.mock.callCount(), 0)
})

test('muted action follows local captions, holds still and joins audio at the matching point', async t => {
  const {checks, requests, context, timers, sources, clock} = studio(t)
  let now = 2000
  t.mock.method(performance,'now',()=>now)
  const reader = new PassageReader(production(['First passage.', 'We reach the next.']))
  reader.cue(0,0)
  reader.play(context,true)
  now+=600
  assert.equal(reader.fraction,.25)
  reader.hold()
  now+=30000
  assert.equal(reader.fraction,.25)
  reader.play(context,true)
  assert.equal([...timers.values()][0].delay,1800)
  now+=600
  reader.hold()
  assert.equal(reader.fraction,.5)
  assert.equal(checks.mock.callCount(),0)
  assert.equal(requests.length,0)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(sources[0].offset,1.375)
  assert.equal(reader.fraction,.5)
  clock.currentTime+=.6875
  reader.hold()
  reader.play(context,true)
  assert.equal(reader.fraction,.75)
  assert.equal(requests.length,1)
  reader.hold()
})

test('each title reaches the same words after pause, rewind and a seek inside one recording', async t => {
  const {context, clock, sources, requests} = studio(t,async take=>{
    const audio = recording(take)
    audio.headers.set('X-Word-Starts','[0.12,2.1,2.75,9.25]')
    return audio
  })
  for (const { book } of collection(() => {}, () => {})) {
    const entry = book.settings[0][0], { line } = entry
    // A split paragraph with the title's actual source-line numbering.
    const readings = score([[[line, 'First jump'], [line, 'Then land']]], [[entry]])
    const reader = new PassageReader({ ...book, readings })
    const cursor = () => scriptPosition(readings[0], reader.time, reader.fraction)
    const before = requests.length
    clock.currentTime = 100
    reader.cue(0, 0)
    reader.play(context)
    await prepared(t, reader)
    clock.currentTime = 100.09
    assert.equal(reader.fraction, 0, 'do not move through the silent lead-in')
    clock.currentTime = 102.1
    assert.equal(reader.time, 0)
    assert.ok(Math.abs(cursor().characters - 6) < 1e-6)
    clock.currentTime = 109.25
    assert.deepEqual(cursor(), { line: line + 16/20, characters: 16 })
    assert.equal(reader.time, 1)
    assert.equal(reader.fraction, 5/9)
    reader.hold()
    clock.currentTime += 15
    assert.equal(reader.fraction, 5/9)
    reader.play(context)
    assert.equal(sources.at(-1)!.offset, 9.25)
    for (const at of [0, 1, 0]) {
      reader.cue(0, at)
      reader.play(context)
      await prepared(t, reader)
      assert.equal(reader.fraction, 0)
      assert.equal(sources.at(-1)!.offset, at * 2.75)
      assert.deepEqual(cursor(), { line: line + 11*at/20, characters: 11*at })
    }
    assert.equal(requests.length, before + 1)
    assert.equal(requests.at(-1)!.book, book.id)
    reader.hold()
  }
})

test('look ahead by one bounded take only during playback', async t => {
  const { requests, sources, timers, context } = studio(t)
  const book = production(Array.from({ length: 22 }, (_, i) => `Paragraph ${i}. ${'word '.repeat(19)}End.`))
  const reader = new PassageReader(book)
  const takes = planTakes(book.readings[0])
  assert.ok(takes.length > 2 && takes.every(take => take.text.length <= maxTakeChars))
  reader.cue(0,0)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(requests.length,1)
  const [timer] = timers.values()
  assert.equal(timer.delay,18_000)
  timer.fn()
  await t.waitFor(() => assert.equal(requests.length,2))
  assert.deepEqual(requests.map(r => r.text),takes.slice(0,2).map(take => take.text))
  sources[0].onended!()
  await prepared(t,reader)
  assert.equal(reader.time,takes[1].first)
  assert.equal(requests.length,2, 'no repeated generation at the join')
  const [next] = timers.values()
  reader.hold()
  next.fn()
  assert.equal(timers.size,0)
  assert.equal(requests.length,2)
})

test('a delayed clip cannot play over a newer selection or replace another chapter’s opening', async t => {
  let complete!: (response: Response) => void
  const pending = new Promise<Response>(resolve => { complete = resolve })
  const { requests, sources, context } = studio(t, async take => take.text === 'Delayed.' ? pending : recording(take))
  const book = production(['Delayed.', 'Current.'],1)
  book.readings.push(production(['Next chapter.']).readings[0])
  const reader = new PassageReader(book)
  reader.cue(0,0)
  reader.play(context)
  reader.hold()
  reader.play(context)
  await t.waitFor(() => assert.equal(requests.length,1))
  assert.equal(requests.length,1)
  reader.cue(0,1)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(sources.length,1)
  complete(recording(requests[0]))
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(sources.length,1)
  assert.equal(reader.time,1)
  reader.cue(1,0)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(sources[0].stopped,true)
  assert.equal(requests.at(-1)?.text,'Next chapter.')
  reader.hold()
})

test('quota failure falls back at the chosen passage without a retry loop', async t => {
  const { requests, sources, timers, context } = studio(t, async () => new Response(null, {
    status: 502, headers: { 'X-Narration-Error': 'credits' },
  }))
  const reader = new PassageReader(production(['First.', 'Second.', 'Third.']))
  reader.cue(0,1)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(reader.failure,'credits')
  assert.ok(reader.textOnly && !reader.preparing)
  assert.equal(reader.time,1)
  assert.equal(sources.length,0)
  const [timer] = timers.values()
  timer.fn()
  assert.equal(reader.time,2)
  reader.hold()
  reader.play(context)
  assert.equal(requests.length,1)
  reader.hold()
})

test('a truncated clip is discarded so a manual retry can recover', async t => {
  const { requests, clock, context, sources } = studio(t)
  const reader = new PassageReader(production(['First.', 'Second.']))
  t.mock.method(clock, 'decodeAudioData', async () => ({ duration: 1 }), { times: 1 })
  reader.cue(0,1)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(reader.failure,'audio')
  assert.ok(reader.textOnly)
  assert.equal(sources.length,0)
  reader.retry(context)
  await prepared(t,reader)
  assert.equal(requests.length,2)
  assert.equal(sources[0].offset,2.75)
  assert.ok(reader.usingElevenLabs)
  reader.hold()
})

test('a suspended audio clock resumes before sending any text', async t => {
  const { requests, clock, context, sources } = studio(t)
  const reader = new PassageReader(production(['A test.']))
  clock.state = 'suspended'
  reader.cue(0,0)
  reader.play(context)
  assert.equal(requests.length,0)
  await prepared(t,reader)
  assert.equal(clock.state,'running')
  assert.equal(sources.length,1)
  assert.ok(reader.usingElevenLabs)
  reader.hold()
})

test('a blocked audio clock cannot start an inaudible paid request', async t => {
  const { requests, clock, context } = studio(t)
  const reader = new PassageReader(production(['A test.']))
  clock.state = 'suspended'
  clock.resume = async () => {}
  reader.cue(0,0)
  reader.play(context)
  await prepared(t,reader)
  assert.equal(requests.length,0)
  assert.ok(reader.textOnly && !reader.usingElevenLabs)
  assert.equal(reader.failure,'audio')
  reader.hold()
})

test('a failed look-ahead never cuts off the current voice after a pause', async t => {
  const { requests, context, sources, timers } = studio(t, async take => take.text.startsWith('A')
    ? recording(take) : new Response(null, { status: 429 }))
  const reader = new PassageReader(production(['A'.repeat(211), 'Last phrase.']))
  reader.cue(0,0)
  reader.play(context)
  await prepared(t,reader)
  const [timer] = timers.values()
  timer.fn()
  await t.waitFor(() => assert.equal(reader.failure,'busy'))
  assert.equal(requests.length,2)
  reader.retry(context)
  assert.equal(sources[0].stopped,false)
  reader.hold()
  reader.play(context)
  assert.ok(reader.usingElevenLabs)
  sources[1].onended!()
  assert.ok(reader.textOnly && !reader.usingElevenLabs)
  assert.equal(reader.failure,'busy')
  assert.equal(requests.length,2)
  reader.hold()
})
