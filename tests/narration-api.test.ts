import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { collection } from '../src/collection'
import { fixtureTake, uncached as narration } from './narration-fixture'
import { checkElevenLabs, planTakes, SpeechClips } from '../src/elevenlabs'
import { chapterProofs } from '../src/story/narration-proof'
import { maxTakeChars, voices } from '../src/story/voices'
import { includedReading } from './reading-fixture'

const url = 'http://localhost/api/narration'
const sample = { book: 'leagues' as const, text: '🎵 One.\nTwo.', offsets: [0,8] }
const sampleTake = (t: TestContext) => fixtureTake(t, sample.book, sample.text, sample.offsets)

function post(input: unknown = sample, headers: Record<string,string> = {}) {
  return new Request(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(input),
  })
}

test('voice availability does not consume credits or return a credential', async t => {
  const upstream = t.mock.method(globalThis, 'fetch', () => assert.fail('unexpected synthesis'))
  const unavailable = await narration(new Request(url), undefined)
  assert.deepEqual(await unavailable.json(), { available: false })
  const blank = await narration(new Request(url), '   ')
  assert.deepEqual(await blank.json(), { available: false })
  const ready = await narration(new Request(url), 'test-only')
  assert.deepEqual(await ready.json(), { available: true })
  assert.match(ready.headers.get('cache-control')!, /no-store/)
  assert.equal((await narration(post(), undefined)).status, 503)
  assert.equal(upstream.mock.callCount(), 0)
})

function publicSite(t: TestContext) {
  const before = process.env.CURSOR_APP_ID
  process.env.CURSOR_APP_ID = 'hosted-reader-test'
  t.after(() => {
    if (before === undefined) delete process.env.CURSOR_APP_ID
    else process.env.CURSOR_APP_ID = before
  })
  return (request: Request) => narration(request, 'test-only')
}

const chapter = includedReading('time-machine')[0]
async function shortTake() {
  const plan = planTakes(chapter)
  const index = plan.findIndex(take => take.text.length < 270)
  const { text, offsets } = plan[index]
  const tree = await chapterProofs('time-machine', plan)
  return { book: 'time-machine', text, offsets, proof: tree.proof(index) }
}

test('a public reader can play and seek in every book without a login or access to the key', async t => {
  const serve = publicSite(t)
  Object.assign(globalThis, { window: { setTimeout, clearTimeout } })
  t.after(() => { Reflect.deleteProperty(globalThis, 'window') })
  const missing = await narration(new Request(url), undefined)
  assert.deepEqual(await missing.json(), { available: false })
  assert.equal(missing.headers.get('set-cookie'), null)
  let cookie = '', calls = 0, posts = 0
  t.mock.method(globalThis, 'fetch', async (address: string, init: RequestInit) => {
    if (address === '/api/narration') {
      assert.equal(init.credentials, 'same-origin')
      assert.doesNotMatch(JSON.stringify(init), /test-only|xi-api-key/)
      const headers = new Headers(init.headers)
      headers.set('Sec-Fetch-Site', 'same-origin')
      if (cookie) headers.set('Cookie', cookie)
      if (init.method === 'POST') posts++
      else assert.equal(init.body, undefined)
      const response = await serve(new Request(url, { ...init, headers }))
      assert.doesNotMatch(JSON.stringify([...response.headers]), /test-only|xi-api-key/)
      const permit = response.headers.get('set-cookie')
      if (permit) {
        assert.match(permit, /HttpOnly; Secure; SameSite=Strict/)
        cookie = permit.split(';')[0]
      }
      return response
    }
    calls++
    assert.match(address, /^https:\/\/api\.elevenlabs\.io\/v1\/text-to-speech\//)
    assert.equal(new Headers(init.headers).get('xi-api-key'), 'test-only')
    assert.equal(new Headers(init.headers).has('Cookie'), false)
    const body = JSON.parse(String(init.body))
    assert.deepEqual(Object.keys(body).sort(), ['model_id', 'text', 'voice_settings'])
    return Response.json({ audio_base64: 'SUQz', alignment: {
      characters: [...body.text], character_start_times_seconds: [...body.text].map((_, i) => i / 12),
    } })
  })
  assert.equal(await checkElevenLabs(), 'ready')
  assert.ok(cookie)
  assert.equal(calls, 0)
  for (const [i, { book }] of collection(() => {}, () => {}).entries()) {
    const [track] = book.id === 'gatsby' ? book.readings : includedReading(book.id)
    const clips = new SpeechClips(book.id)
    const first = await clips.get(track, 0)
    assert.deepEqual([...new Uint8Array(first.mp3)], [73,68,51])
    assert.ok(first.words?.every((row, i) => row[0] === first.starts[i]))
    assert.equal(await clips.get(track, first.end - 1), first)
    const last = await clips.get(track, track.end - 1)
    assert.equal(last.end, track.end)
    assert.equal(posts, 2 * (i + 1))
    assert.equal(calls, posts)
  }
})

test('guest playback requires a valid session, no broken identity and an exact approved passage', async t => {
  const serve = publicSite(t)
  const upstream = t.mock.method(globalThis, 'fetch', () => assert.fail('unexpected synthesis'))
  const ready = await serve(new Request(url))
  assert.deepEqual(await ready.json(), { available: true, guest: true })
  assert.match(ready.headers.get('cache-control')!, /no-store/)
  const cookie = ready.headers.get('set-cookie')!.split(';')[0]
  const headers = { Cookie: cookie, 'Sec-Fetch-Site': 'same-origin' }
  const take = await shortTake()
  for (const name of ['X-Cursor-Identity', 'X-Cursor-Identity-V2']) {
    const bad = { ...headers, [name]: 'invalid' }
    for (const request of [new Request(url, { headers: bad }), post(take, bad)]) {
      const response = await serve(request)
      assert.equal(response.status, 401)
      assert.equal(response.headers.get('X-Narration-Error'), 'session')
      assert.equal(response.headers.get('set-cookie'), null)
    }
  }
  assert.equal((await serve(post(take))).status, 401)
  assert.equal((await serve(post(take, { ...headers, Cookie: cookie + 'x' }))).status, 401)
  assert.equal((await narration(post(take, headers), 'rotated-test-key')).status, 401)
  assert.equal((await serve(post(take, { ...headers, 'Sec-Fetch-Site': 'cross-site' }))).status, 403)
  assert.equal((await serve(post(take, { Cookie: cookie, Origin: 'null' }))).status, 403)
  for (const input of [
    { ...take, text: take.text + 'x' }, { ...take, book: 'leagues' }, { ...take, offsets: [0,1] },
    { ...take, proof: undefined }, { ...take, proof: [] }, { ...take, proof: [null] },
    { ...take, proof: Array(11).fill(take.proof[0]) }, { ...sample, proof: [] },
  ]) {
    const response = await serve(post(input, headers))
    assert.equal(response.status, 422)
    assert.equal(response.headers.get('X-Narration-Error'), 'edition')
    assert.equal(await response.text(), '')
  }
  const later = Date.now() + 9 * 3_600_000
  t.mock.method(Date, 'now', () => later)
  assert.equal((await serve(post(take, headers))).status, 401)
  assert.equal(upstream.mock.callCount(), 0)
})

test('paid voice endpoint accepts only bounded, verified passages from the shelf', async t => {
  const upstream = t.mock.method(globalThis, 'fetch', () => assert.fail('unexpected synthesis'))
  const call = (request: Request) => narration(request, 'test-only')
  assert.equal((await call(post(sample, { 'Sec-Fetch-Site': 'cross-site' }))).status, 403)
  assert.equal((await call(post(sample, { 'Sec-Fetch-Site': 'same-site' }))).status, 403)
  assert.equal((await call(post(sample, { 'Content-Type': 'text/plain' }))).status, 415)
  assert.equal((await call(new Request(url, { method: 'PUT' }))).status, 405)
  for (const input of [
    null, {}, { ...sample, book: 'unknown' }, { ...sample, book: 'toString' },
    { ...sample, text: ' ' }, { ...sample, text: 'A'.repeat(maxTakeChars+1) },
    { ...sample, text: 'A'.repeat(7000) }, { ...sample, offsets: [1] },
    { ...sample, offsets: [0,0] }, { ...sample, offsets: [0,4,3] }, { ...sample, offsets: [0,18] },
  ]) assert.equal((await call(post(input))).status, 400)
  for (const book of Object.keys(voices)) {
    assert.equal((await call(post({ ...sample, book }))).status, 422, `${book} requires a chapter proof`)
  }
  assert.equal(upstream.mock.callCount(), 0)
})

test('the server selects Bill for Leagues and maps original character alignment to caption starts', async t => {
  const take = await sampleTake(t)
  const bytes = Buffer.from([73,68,51,1,2,3])
  const upstream = t.mock.method(globalThis, 'fetch', async () => Response.json({
    audio_base64: bytes.toString('base64'),
    alignment: {
      characters: [...sample.text],
      character_start_times_seconds: [...sample.text].map((_,i) => i/4),
    },
    normalized_alignment: null,
  }))
  // A caller cannot select an arbitrary model or voice, even when fields are added.
  const response = await narration(post({
    ...take, voice: 'another', model_id: 'another', voice_settings: { speed: 2 },
  }), '  test-only\n')
  assert.equal(upstream.mock.callCount(),1)
  const [address, init] = upstream.mock.calls[0].arguments as unknown as [string, RequestInit]
  assert.equal(address,'https://api.elevenlabs.io/v1/text-to-speech/pqHfZKP75CvOlQylNhV4/with-timestamps?output_format=mp3_44100_128')
  assert.equal(new Headers(init.headers).get('xi-api-key'), 'test-only')
  assert.equal(init.method, 'POST')
  const body = JSON.parse(String(init.body))
  assert.equal(body.text, sample.text)
  assert.equal(body.model_id, 'eleven_flash_v2_5')
  assert.equal(body.voice, undefined)
  assert.deepEqual(body.voice_settings, voices.leagues.settings)
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('content-type'), 'audio/mpeg')
  assert.equal(response.headers.get('x-passage-starts'), '[0,1.75]')
  assert.equal(response.headers.get('x-word-starts'), '[0,0.5,1.75]')
  assert.equal(response.headers.get('xi-api-key'), null)
  assert.match(response.headers.get('cache-control')!, /no-store/)
  assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes)
})

test('provider whitespace and matching alternate alignment preserve real caption times', async t => {
  const take = await sampleTake(t)
  const aligned = (value: string) => ({
    characters: [...value],
    character_start_times_seconds: [...value].map((_,i) => i / 8),
  })
  const cases = [
    { alignment: aligned('🎵 One.\r\nTwo. ') },
    { alignment: aligned('🎵 One.Two.') },
    { alignment: null, normalized_alignment: aligned(' 🎵 One. Two.') },
    { alignment: null, normalized_alignment: aligned('🎵 Six. Two.') },
  ]
  const upstream = t.mock.method(globalThis, 'fetch', async () => Response.json({
    audio_base64: 'SUQz', ...cases.shift(),
  }))
  for (const starts of ['[0,1]', '[0,0.75]', '[0,1]']) {
    const result = await narration(post(take), 'test-only')
    assert.equal(result.status, 200)
    assert.equal(result.headers.get('X-Passage-Starts'), starts)
  }
  const mismatch = await narration(post(take), 'test-only')
  assert.equal(mismatch.status, 502)
  assert.equal(mismatch.headers.get('X-Narration-Error'), 'timing')
  assert.equal(upstream.mock.callCount(), 4, 'never regenerate paid audio to correct timing')
})

test('new and legacy provider responses yield only safe, actionable failure codes', async t => {
  const take = await sampleTake(t)
  const cases = [
    [401, { status: 'quota_exceeded' }, 'credits'],
    [401, { code: 'missing_permissions' }, 'permission'],
    [401, { status: 'invalid_api_key' }, 'key'],
    [404, { code: 'voice_not_found' }, 'voice'],
    [403, { code: 'voice_access_denied' }, 'voice'],
    [429, {}, 'busy'],
    [500, { code: 'not-for-the-reader' }, 'service'],
  ] as const
  let index = 0
  t.mock.method(globalThis, 'fetch', async () => {
    const [status, detail] = cases[index++]
    return Response.json({ detail: { ...detail, message: 'provider-message' } }, { status })
  })
  for (const [,, issue] of cases) {
    const response = await narration(post(take), 'test-only')
    assert.equal(response.headers.get('X-Narration-Error'), issue)
    assert.doesNotMatch(JSON.stringify([...response.headers]), /provider-message|not-for-the-reader|test-only/)
    assert.equal(await response.text(), '')
  }
})

test('bad alignment, network and provider errors do not forward user text or provider details', async t => {
  const take = await sampleTake(t)
  const outcomes = [
    Response.json({ audio_base64: 'QUJD', alignment: null }),
    new Response('provider detail', { status: 401 }),
    new Response('provider detail', { status: 429 }),
  ]
  t.mock.method(globalThis, 'fetch', async () => {
    const next = outcomes.shift()
    if (!next) throw new Error('provider detail')
    return next
  })
  for (const status of [502,502,429,502]) {
    const response = await narration(post(take, { 'Sec-Fetch-Site': 'same-origin' }), 'test-only')
    assert.equal(response.status, status)
    assert.equal(await response.text(), '')
  }
})

test('rapid requests are bounded even when the API fails', async t => {
  // Start a fresh per-reader window, independent of the preceding tests.
  const now = Date.now()
  t.mock.method(Date, 'now', () => now + 61_000)
  const upstream = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }))
  const input = await fixtureTake(t, sample.book, 'A'.repeat(maxTakeChars))
  for (let i=0; i<8; i++) await narration(post(input), 'test-only')
  assert.ok(upstream.mock.callCount() <= 6)
  assert.equal((await narration(post(input), 'test-only')).status, 429)
})

test('rechecking, discarding cookies and failed generation cannot reset guest usage limits', async t => {
  const serve = publicSite(t)
  const start = Date.now() + 3_601_000
  let now = start
  t.mock.method(Date, 'now', () => now)
  const upstream = t.mock.method(globalThis, 'fetch', async () => new Response(null, { status: 503 }))
  const take = await shortTake()
  async function guest(cookie = '') {
    const ready = await serve(new Request(url, { headers: { Cookie: cookie } }))
    return ready.headers.get('set-cookie')!.split(';')[0]
  }
  // Older clients can omit fetch metadata; the public origin differs from the proxy host.
  const play = (cookie: string) => serve(post(take, { Cookie: cookie, Origin: 'https://reader.example' }))
  for (let reader = 0; reader < 2; reader++) {
    const cookie = await guest()
    for (let i = 0; i < 18; i++) assert.equal((await play(cookie)).status, 502)
    assert.equal((await play(await guest(cookie))).status, 429)
  }
  const next = await guest()
  assert.equal((await play(next)).status, 429)
  assert.equal(upstream.mock.callCount(), 36)
  const allowed = Math.floor(100_000 / take.text.length)
  for (let i = 36; i < allowed; i++) {
    if (i % 18 === 0) now += 61_000
    assert.equal((await play(next)).status, 502)
  }
  now += 61_000
  assert.equal((await play(await guest())).status, 429)
  assert.equal(upstream.mock.callCount(), allowed)
  now = start + 3_601_000
  assert.equal((await play(next)).status, 502)
})
