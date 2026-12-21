import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { localDatabase } from '../server/database'
import { narration } from '../server/narration'
import { recordingCache } from '../server/narration-cache'
import { voices, type SpokenTitle } from '../src/story/voices'
import { fixtureTake } from './narration-fixture'

const url = 'https://reader.example/api/narration'
const text = 'One.\nTwo.'
const bytes = Buffer.from([73, 68, 51, 0, 255, 23, 74])
function audio() {
  return Response.json({
    audio_base64: bytes.toString('base64'),
    alignment: {
      characters: [...text],
      character_start_times_seconds: [...text].map((_,i) => i / 16),
    },
  })
}
function post(take: unknown, cookie = '') {
  return new Request(url, {
    method: 'POST', body: JSON.stringify(take),
    headers: { 'Content-Type': 'application/json', 'Sec-Fetch-Site': 'same-origin', Cookie: cookie },
  })
}

test('two anonymous readers share a single generation; audio and exact cue times survive a restart', async t => {
  const folder = await mkdtemp(join(tmpdir(), 'living-pages-test-'))
  let db = await localDatabase(folder)
  t.after(async () => {
    await db.close()
    await rm(folder, { recursive:true, force:true })
  })
  const before = process.env.CURSOR_APP_ID
  process.env.CURSOR_APP_ID = 'hosted-test'
  t.after(() => {
    if (before === undefined) delete process.env.CURSOR_APP_ID
    else process.env.CURSOR_APP_ID = before
  })
  const take = await fixtureTake(t, 'leagues', text, [0,5])
  const first = recordingCache(async () => db)
  const second = recordingCache(async () => db)
  const guest = async (key: string) => {
    const status = await narration(new Request(url),key)
    return status.headers.get('set-cookie')!.split(';')[0]
  }
  const a = await guest('test-only'), b = await guest('test-only')
  assert.notEqual(a,b)
  const upstream = t.mock.method(globalThis,'fetch',async () => audio())
  const responses = await Promise.all([
    narration(post(take,a), 'test-only', first),
    narration(post(take,b), 'test-only', first),
    narration(post(take,b), 'test-only', second),
  ])
  assert.equal(upstream.mock.callCount(),1)
  const check = async (response: Response) => {
    assert.equal(response.status,200)
    assert.equal(response.headers.get('content-type'),'audio/mpeg')
    assert.equal(response.headers.get('X-Passage-Starts'),'[0,0.3125]')
    assert.equal(response.headers.get('X-Word-Starts'),'[0,0.3125]')
    assert.match(response.headers.get('cache-control')!,/private, no-store/)
    assert.deepEqual(Buffer.from(await response.arrayBuffer()),bytes)
  }
  for (const response of responses) await check(response)
  await db.close()
  db = await localDatabase(folder)
  const reopened = t.mock.fn(recordingCache(async () => db))
  const rows = await db.query<{fingerprint:string}>('select * from narration_clips')
  assert.equal(rows.length,1)
  assert.match(rows[0].fingerprint,/^[0-9a-f]{64}$/)
  assert.deepEqual(Object.keys(rows[0]).sort(),['created_at','fingerprint','mp3','starts','word_starts'])

  // Hits work with a different session and a rotated key, even when the
  // provider is down. Replays do not eat the paid budget of 18 calls/minute.
  upstream.mock.mockImplementation(async () => new Response(null,{status:402}))
  const c = await guest('rotated-test-key')
  for (let i=0;i<20;i++) await check(await narration(post(take,c),'rotated-test-key',reopened))
  assert.equal(upstream.mock.callCount(),1)
  for (const invalid of [
    { ...take, proof: undefined }, { ...take, book: 'time-machine' },
    { ...take, text: 'Other.' }, { ...take, offsets: [0] },
  ]) {
    assert.equal((await narration(post(invalid,c),'rotated-test-key',reopened)).status,422)
  }
  assert.equal((await narration(post(take),'rotated-test-key',reopened)).status,401)
  assert.equal(reopened.mock.callCount(), 20, 'check the session and proof before any cache lookup')
  assert.equal(upstream.mock.callCount(),1)
})

test('the three pre-Poe caption-only recordings retain their keys and never retrigger synthesis', async t => {
  const db = await localDatabase()
  t.after(() => db.close())
  // Computed by the previous server from the synthetic two-caption fixture.
  const historical = {
    gatsby: '8d5855db8052977b59a4db56d37121f71a29c7c51aab6c94745a121085e0d4da',
    leagues: '4b415cea8177fa3b977ecb497951011563447383c71c1780e6ed08f810a40ca6',
    'time-machine': 'feb6ca728225fdd747222f1797a0ca6f7f7062540ffc6a44a557f60e0cfbdec8',
  } satisfies Record<Extract<SpokenTitle, 'gatsby' | 'leagues' | 'time-machine'>, string>
  const cache = recordingCache(async () => db)
  const upstream = t.mock.method(globalThis,'fetch',()=>assert.fail('unexpected synthesis'))
  for (const book of Object.keys(historical) as (keyof typeof historical)[]) {
    const take = await fixtureTake(t, book, text, [0,5])
    await db.query('insert into narration_clips (fingerprint, mp3, starts) values ($1, $2, $3)',
      [historical[book], bytes, [0,.3125]])
    const response = await narration(post(take), 'test-only', cache)
    assert.equal(response.status, 200, book)
    assert.equal(response.headers.get('X-Passage-Starts'), '[0,0.3125]')
    assert.equal(response.headers.get('X-Word-Starts'), null)
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), bytes)
  }
  assert.equal(upstream.mock.callCount(), 0)
})

test('only successful generations are stored, keyed by voice, settings, text and caption offsets', async t => {
  const db = await localDatabase()
  t.after(() => db.close())
  const cache = recordingCache(async () => db)
  const take = await fixtureTake(t,'gatsby',text,[0,5])
  const outputs = [
    new Response(null,{status:402}),
    Response.json({audio_base64:'SUQz',alignment:null}),
    Response.json({audio_base64:'invalid'}),
  ]
  const upstream = t.mock.method(globalThis,'fetch',async () => outputs.shift() ?? audio())
  const read = (request: typeof take) => narration(post(request),'test-only',cache)
  for (const error of ['credits','timing','audio']) {
    const response = await read(take)
    assert.equal(response.headers.get('X-Narration-Error'),error)
    assert.deepEqual(await db.query('select fingerprint from narration_clips'),[])
  }
  assert.equal((await read(take)).status,200)
  assert.equal((await read(take)).status,200)
  assert.equal(upstream.mock.callCount(),4)
  // The same phrase and caption offsets have a distinct recording per voice.
  const books = Object.keys(voices) as SpokenTitle[]
  for (const book of books) {
    const phrase = await fixtureTake(t, book, text)
    const before = upstream.mock.callCount()
    assert.equal((await read(phrase)).status, 200, book)
    assert.equal((await read(phrase)).status, 200, book)
    assert.equal(upstream.mock.callCount(), before + 1, book)
  }
  await read(await fixtureTake(t,'gatsby','Other text.'))
  const voice = voices.gatsby
  const original = voice.settings.speed
  t.after(() => { Object.assign(voice.settings,{speed:original}) })
  Object.assign(voice.settings,{speed:.95})
  await read(take)
  assert.equal(upstream.mock.callCount(),6+books.length)
  assert.equal((await db.query('select fingerprint from narration_clips')).length,3+books.length)
})

test('an unavailable database never turns a replay into another paid generation', async t => {
  const cache = recordingCache(async () => { throw new Error('connection information') })
  const upstream = t.mock.method(globalThis,'fetch',()=>assert.fail('unexpected paid request'))
  const take = await fixtureTake(t,'leagues',text,[0,5])
  const response = await narration(post(take),'test-only',cache)
  assert.equal(response.status,503)
  assert.equal(response.headers.get('X-Narration-Error'),'storage')
  assert.equal(await response.text(),'')
  assert.equal(upstream.mock.callCount(),0)
})
