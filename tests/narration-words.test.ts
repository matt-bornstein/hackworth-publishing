import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { localDatabase } from '../server/database'
import { narration } from '../server/narration'
import { recordingCache } from '../server/narration-cache'
import { planTakes, SpeechClips } from '../src/elevenlabs'
import { score } from '../src/story/score'
import { voices, type SpokenTitle } from '../src/story/voices'
import { fixtureTake, uncached } from './narration-fixture'
import { includedReading } from './reading-fixture'

const url = 'https://reader.example/api/narration'
function clock(t: TestContext) {
  Object.assign(globalThis, { window: { setTimeout, clearTimeout } })
  t.after(() => { Reflect.deleteProperty(globalThis, 'window') })
}

test('every voice preserves exact word starts across source whitespace and a cold cache read', async t => {
  const db = await localDatabase()
  t.after(() => db.close())
  clock(t) // Let PGlite detect Node before installing the clip loader's window.
  const [track] = score([[[1,'🎵  X-Y'],[2,'P\tQ!']]], [[{ line: 1, title: 'A' }]])
  const [take] = planTakes(track)
  const titles = Object.keys(voices) as SpokenTitle[]
  for (const book of titles) await fixtureTake(t, book, take.text, take.offsets)
  let cache = recordingCache(async () => db)
  let calls = 0
  const headers: (string | null)[] = []
  t.mock.method(globalThis, 'fetch', async (address: string, init: RequestInit) => {
    if (address === '/api/narration') {
      const response = await narration(new Request(url, init), 'test-only', cache)
      headers.push(response.headers.get('X-Word-Starts'))
      return response
    }
    calls++
    return Response.json({ audio_base64: 'SUQz', alignment: {
      characters: [' ', '🎵', 'X', '-', 'Y', '\r\n', 'P', ' ', 'Q', '!'],
      character_start_times_seconds: [0,.125,.4375,.5,.625,.75,1.1875,1.25,1.6875,1.75],
    } })
  })
  for (let i = 0; i < 2; i++) {
    for (const book of titles) {
      const clips = new SpeechClips(book)
      const clip = await clips.get(track, 1)
      assert.equal(await clips.get(track, 0), clip)
      assert.deepEqual(clip.starts, [0,1.1875], book)
      assert.deepEqual(clip.words, [[.125,.4375],[1.1875,1.6875]], book)
      assert.deepEqual([...new Uint8Array(clip.mp3)], [73,68,51])
    }
    cache = recordingCache(async () => db)
  }
  assert.equal(calls, titles.length)
  assert.deepEqual(headers, Array(2 * titles.length).fill('[0.125,0.4375,1.1875,1.6875]'))
})

test('Fortunato’s three identical replies have distinct word starts in one approved recording', async t => {
  clock(t)
  const [track] = includedReading('amontillado')
  const replies = track.cues.filter(([,,words]) => words === '"Amontillado!"')
  assert.deepEqual(replies.map(([line]) => line), [10008,10010,10012])
  const clips = new SpeechClips('amontillado')
  const starts: number[] = []
  const fetch = t.mock.method(globalThis, 'fetch', async (address: string, init: RequestInit) => {
    if (address === '/api/narration') return uncached(new Request(url, init), 'test-only')
    const { text }: { text: string } = JSON.parse(String(init.body))
    starts.push(...[...text.matchAll(/"Amontillado!"/g)].map(match => match.index / 16))
    return Response.json({ audio_base64: 'SUQz', alignment: {
      characters: [...text], character_start_times_seconds: [...text].map((_, i) => i / 16),
    } })
  })
  const clip = await clips.get(track, replies[2][1])
  assert.equal(starts.length, 3)
  for (const [i, [, at]] of replies.entries()) {
    assert.equal(await clips.get(track, at), clip)
    assert.equal(clip.starts[at - clip.first], starts[i])
    assert.deepEqual(clip.words?.[at - clip.first], [starts[i]])
  }
  assert.equal(fetch.mock.callCount(), 2, 'one local request and one simulated provider call')
})

test('single captions use matching alternate alignment; word timing stays optional', async t => {
  const single = await fixtureTake(t, 'gatsby', 'A B')
  const multiple = await fixtureTake(t, 'leagues', 'A B\nC', [0,4])
  const other = await fixtureTake(t, 'time-machine', 'A B\nC', [0,4])
  const results = [
    { normalized_alignment: { characters: ['A','B'], character_start_times_seconds: [.1,.4] } },
    { alignment: null },
    { alignment: { characters: ['A','B','C'], character_start_times_seconds: [0,'bad',1] } },
    { alignment: { characters: ['A','B','C'], character_start_times_seconds: [0,1,1] } },
    { alignment: { characters: ['A','B','C'], character_start_times_seconds: [0,.4,1] } },
  ]
  t.mock.method(globalThis, 'fetch', async () => Response.json({ audio_base64: 'SUQz', ...results.shift() }))
  for (const [take, expected] of [[single,'[0.1,0.4]'], [single,null], [multiple,null], [other,null], [other,'[0,0.4,1]']] as const) {
    const response = await uncached(new Request(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(take),
    }), 'test-only')
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('X-Passage-Starts'), take === single ? '[0]' : '[0,1]')
    assert.equal(response.headers.get('X-Word-Starts'), expected)
  }
})

test('a word table over the header limit still returns the timed recording', async t => {
  const text = Array(280).fill('A').join(' ')
  const offsets = [0, 140, 280, 420]
  const take = await fixtureTake(t, 'leagues', text, offsets)
  const times = [...text].map((_, i) => i / 107)
  assert.ok(JSON.stringify(times.filter((_, i) => i % 2 === 0)).length > 4096)
  const upstream = t.mock.method(globalThis, 'fetch', async () => Response.json({
    audio_base64: 'SUQz', alignment: { characters: [...text], character_start_times_seconds: times },
  }))
  const response = await uncached(new Request(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(take),
  }), 'test-only')
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('X-Passage-Starts'), JSON.stringify(offsets.map(i => times[i])))
  assert.equal(response.headers.get('X-Word-Starts'), null)
  assert.equal(upstream.mock.callCount(), 1)
})

test('missing or malformed word headers never displace valid caption starts', async t => {
  clock(t)
  const [track] = score([[[1,'X'],[2,'A B'],[2,'C']]],
    [[{ line: 1, title: 'A' }, { line: 2, title: 'B' }]])
  let timing = '[0,0.5,1]'
  t.mock.method(globalThis, 'fetch', async () => {
    const headers = new Headers({ 'Content-Type': 'audio/mpeg', 'X-Passage-Starts': '[0,1]' })
    if (timing) headers.set('X-Word-Starts', timing)
    return new Response('ID3', { headers })
  })
  const load = () => new SpeechClips('leagues').get(track, 2)
  const clip = await load()
  assert.deepEqual([clip.first,clip.end], [1,3])
  assert.deepEqual(clip.words, [[0,.5],[1]])
  for (timing of ['', '{', '{}', '[0,1]', '[0,0.5,1,2]', '[-1,0,1]', '[0,"0.5",1]',
    '[0,1e999,1]', '[0.5,0,1]', '[0,1.5,1]', '[0,0.5,2]']) {
    const fallback = await load()
    assert.equal(fallback.words, undefined)
    assert.deepEqual(fallback.starts, [0,1])
  }
})
