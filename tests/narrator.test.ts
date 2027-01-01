import assert from 'node:assert/strict'
import { test } from 'node:test'
import { localDatabase } from '../server/database'
import { narration } from '../server/narration'
import { recordingCache } from '../server/narration-cache'
import { planTakes, SpeechClips } from '../src/elevenlabs'
import { playerFor } from '../src/sound'
import { gatsby } from '../src/story/books'
import { scriptPosition } from '../src/story/script-position'
import { voices } from '../src/story/voices'
import { volumes } from '../src/volumes/library'
import { includedReading } from './reading-fixture'

const books = [gatsby, ...volumes.map(({ id, book }) => ({ ...book, readings: includedReading(id) }))]

test('each title uses approved opening and closing takes, Flash and cached word timing', async t => {
  const db = await localDatabase()
  t.after(() => db.close())
  Object.assign(globalThis, { window: { setTimeout, clearTimeout } })
  t.after(() => { Reflect.deleteProperty(globalThis, 'window') })
  const cache = () => recordingCache(async () => db)
  let store = cache()
  for (const { id, readings } of books) {
    await t.test(id, async t => {
      const last = readings.at(-1)!
      const takes = [planTakes(readings[0])[0], planTakes(last).at(-1)!]
      let generations = 0
      // Use the real endpoint and chapter allowlist with an isolated in-memory
      // cache. Only the provider response is simulated.
      t.mock.method(globalThis, 'fetch', async (url: string, init: RequestInit) => {
        const body = JSON.parse(String(init.body))
        if (url === '/api/narration') {
          assert.equal(body.book, id)
          return narration(new Request('https://reader.example/api/narration', init), 'test-only', store)
        }
        assert.equal(url, `https://api.elevenlabs.io/v1/text-to-speech/${voices[id].id}/with-timestamps?output_format=mp3_44100_128`)
        const { text } = takes[generations++]
        assert.deepEqual(body, { text, model_id: 'eleven_flash_v2_5', voice_settings: voices[id].settings })
        return Response.json({ audio_base64: 'SUQz', alignment: {
          characters: [...text], character_start_times_seconds: [...text].map((_, i) => .11 + i / 16),
        } })
      })
      const clips = new SpeechClips(id)
      const first = await clips.get(readings[0], 0)
      const final = await clips.get(last, last.end - 1)
      assert.equal(first.first, 0)
      assert.ok(first.end <= readings[0].changes[1])
      assert.equal(final.end, last.end)
      for (const [i, clip] of [first, final].entries()) {
        const { text, offsets } = takes[i]
        assert.deepEqual(clip.starts, offsets.map(at => at ? .11 + at / 16 : 0))
        assert.deepEqual(clip.words?.flat(), [...text.matchAll(/\S+/gu)].map(word => .11 + word.index / 16))
        // Potter's supper is just one caption. The first caption can have
        // leading silence; every later one starts exactly at its first word.
        assert.equal(clip.words?.length, offsets.length)
        assert.deepEqual(clip.words?.slice(1).map(words => words[0]), clip.starts.slice(1))
      }
      store = cache()
      const replay = new SpeechClips(id)
      assert.deepEqual(await replay.get(last, final.first), final)
      assert.deepEqual(await replay.get(readings[0], first.end - 1), first)
      assert.equal(generations, 2, 'a new listener should reuse both takes even in a single division')
    })
  }
})

test('every setting can be cued directly or rewound without fetching speech', t => {
  t.mock.method(globalThis, 'fetch', () => assert.fail('a seek is not a request for speech'))
  Object.assign(globalThis, { window: { clearTimeout } })
  t.after(() => { Reflect.deleteProperty(globalThis, 'window') })
  let visits = 0
  for (const book of books) {
    const reader = playerFor(book)
    assert.equal(reader.voice, voices[book.id].name)
    for (const [chapter, track] of book.readings.entries()) {
      for (const [i, cut] of [...track.changes.entries()].reverse()) {
        reader.cue(chapter, cut)
        assert.equal(reader.time, cut)
        assert.equal(reader.fraction, 0)
        assert.equal(scriptPosition(track, reader.time, reader.fraction).line, book.settings[chapter][i].line)
        visits++
      }
    }
  }
  assert.equal(visits, 681)
})
