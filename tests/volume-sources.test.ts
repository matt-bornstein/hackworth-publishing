import assert from 'node:assert/strict'
import { test } from 'node:test'
import { collection } from '../src/collection'
import { voices } from '../src/story/voices'
import { fixtureTake, uncached } from './narration-fixture'

test('each binding and its catalog sample use the assigned server voice and Flash settings', async t => {
  const expected = {
    gatsby: { name: 'Eric', voice: 'cjVigY5qzO86Huf0OWal', stability: .65, speed: .96 },
    leagues: { name: 'Bill', voice: 'pqHfZKP75CvOlQylNhV4', stability: .64, speed: .98 },
    'time-machine': { name: 'George', voice: 'JBFqnCBsd6RMkjVDRZzb', stability: .57, speed: .965 },
  }
  const ids = collection(() => {}, () => {}).map(({ book }) => book.id)
  assert.deepEqual(ids, Object.keys(expected))
  assert.deepEqual(Object.keys(voices), ids)
  const upstream = t.mock.method(globalThis, 'fetch', async () => Response.json({ audio_base64: 'SUQz' }))
  for (const id of ids) {
    const { name, voice, stability, speed } = expected[id]
    assert.equal(voices[id].name, name)
    assert.equal(voices[id].id, voice)
    assert.ok(voices[id].sample.includes(`/voices/${voice}/`) && voices[id].sample.endsWith('.mp3'))
    const take = await fixtureTake(t, id, 'One sentence.')
    const request = new Request('http://localhost/api/narration', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Sec-Fetch-Site': 'same-origin' },
      body: JSON.stringify(take),
    })
    const response = await uncached(request, 'test-only')
    assert.equal(response.status, 200)
    const [target, init] = upstream.mock.calls.at(-1)!.arguments as unknown as [string, RequestInit]
    assert.equal(target, `https://api.elevenlabs.io/v1/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_128`)
    assert.deepEqual(JSON.parse(String(init.body)), {
      text: take.text, model_id: 'eleven_flash_v2_5',
      voice_settings: { stability, similarity_boost: .8, style: 0, speed, use_speaker_boost: true },
    })
  }
  assert.equal(upstream.mock.callCount(), ids.length)
})
