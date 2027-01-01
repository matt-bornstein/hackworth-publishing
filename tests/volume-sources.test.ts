import assert from 'node:assert/strict'
import { test } from 'node:test'
import { collection } from '../src/collection'
import { voices } from '../src/story/voices'
import { fixtureTake, uncached } from './narration-fixture'

test('each binding and its catalog sample use the assigned server voice and Flash settings', async t => {
  const expected = {
    gatsby: { name: 'Eric', voice: 'cjVigY5qzO86Huf0OWal', stability: .65, speed: .96,
      sample: 'd098fda0-6456-4030-b3d8-63aa048c9070' },
    leagues: { name: 'Bill', voice: 'pqHfZKP75CvOlQylNhV4', stability: .64, speed: .98,
      sample: 'd782b3ff-84ba-4029-848c-acf01285524d' },
    'time-machine': { name: 'George', voice: 'JBFqnCBsd6RMkjVDRZzb', stability: .57, speed: .965,
      sample: 'e6206d1a-0721-4787-aafb-06a6e705cac5' },
    amontillado: { name: 'Callum', voice: 'N2lVS1w4EtoT3dr4eOWO', stability: .71, speed: .95,
      sample: 'ac833bd8-ffda-4938-9ebc-b0f99ca25481' },
    'peter-pan': { name: 'Lily', voice: 'pFZP5JQG7iQjIQuC4Bku', stability: .61, speed: .97,
      sample: '89b68b35-b3dd-4348-a84a-a3c13a3c2b30' },
    'peter-rabbit': { name: 'Alice', voice: 'Xb7hH8MSUJpSbSDYk0k2', stability: .54, speed: .93,
      sample: 'd10f7534-11f6-41fe-a012-2de1e482d336' },
  }
  const ids = collection(() => {}, () => {}).map(({ book }) => book.id)
  assert.deepEqual(ids, Object.keys(expected))
  assert.deepEqual(Object.keys(voices), ids)
  const upstream = t.mock.method(globalThis, 'fetch', async () => Response.json({ audio_base64: 'SUQz' }))
  for (const id of ids) {
    const { name, voice, stability, speed, sample } = expected[id]
    assert.equal(voices[id].name, name)
    assert.equal(voices[id].id, voice)
    assert.equal(voices[id].sample, `https://storage.googleapis.com/eleven-public-prod/premade/voices/${voice}/${sample}.mp3`)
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
