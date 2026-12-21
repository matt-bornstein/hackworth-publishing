import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Sound } from '../src/sound'
import { spokenScore } from '../src/story/score'
import { scriptPosition } from '../src/story/script-position'
import { lineAt } from '../src/volumes/contract'
import { cues, soundtrack } from '../src/volumes/amontillado/audio'
import { settings } from '../src/volumes/amontillado/story'
import text from '../src/volumes/amontillado/text.json' with { type: 'json' }

// No timers, device, oscillators or narration service. Keep real PCM; only
// the Web Audio connections, convolution node and playback clock are fake.
class Port {
  gain = { value: 1, setTargetAtTime(value: number) { this.value = value } }
  outputs = new Set<Port>()
  buffer: AudioBuffer | null = null
  connect(to: Port) { this.outputs.add(to); return to }
  disconnect() { this.outputs.clear() }
}

class Voice extends Port {
  onended: (() => void) | null = null
  startTime = Infinity
  endTime = Infinity
  offset = 0
  loop = false
  start(at: number, offset: number) {
    assert.ok(this.buffer && !this.loop && offset >= 0 && offset < this.buffer.duration)
    this.startTime = at
    this.offset = offset
    this.endTime = at + this.buffer.duration - offset
  }
  stop(at: number) {
    assert.ok(Number.isFinite(this.startTime))
    this.endTime = Math.min(at, this.endTime)
  }
}

class Studio {
  state = 'running'
  sampleRate = 22050
  currentTime = 1
  destination = new Port()
  nodes: Port[] = []
  rooms: Port[] = []
  sources: Voice[] = []
  createBuffer(channels: number, length: number, rate: number) {
    const data = Array.from({ length: channels }, () => new Float32Array(length))
    return { length, numberOfChannels: channels, duration: length / rate, getChannelData: (i: number) => data[i] }
  }
  createBufferSource() {
    const node = new Voice()
    this.sources.push(node)
    return node
  }
  createGain() {
    const node = new Port()
    this.nodes.push(node)
    return node
  }
  createConvolver() {
    const node = this.createGain()
    this.rooms.push(node)
    return node
  }
  enter(opening: number) {
    const c = this as unknown as AudioContext
    return soundtrack(c, c.createGain(), 10000 + opening)
  }
  tick(seconds: number) {
    if (this.state !== 'running') return
    this.currentTime += seconds
    for (const voice of this.sources) {
      if (voice.endTime <= this.currentTime) voice.onended?.()
    }
  }
  released() {
    for (const wire of [...this.nodes, ...this.sources]) {
      assert.equal(wire.buffer, null)
      assert.equal(wire.outputs.size, 0)
    }
    assert.ok(this.sources.every(s => !s.onended))
  }
}

function levels(buffer: AudioBuffer) {
  assert.equal(buffer.numberOfChannels, 2)
  const l = buffer.getChannelData(0), r = buffer.getChannelData(1)
  let peak = 0, left = 0, right = 0, side = 0
  for (let i = 0; i < l.length; i++) {
    peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i]))
    left += l[i] ** 2
    right += r[i] ** 2
    side += (l[i] - r[i]) ** 2
  }
  assert.ok(Number.isFinite(peak) && left > 0 && right > 0)
  return { peak, left, right, side }
}

test('all nine visits follow the actual split captions, with space for silence and a narrowing echo', () => {
  const [reading] = spokenScore(settings, lineAt, text)
  const tails = new Map<string, number>()
  for (const [i, scene] of settings[0].entries()) {
    const studio = new Studio(), score = studio.enter(scene.line - 10000)
    const marks = cues[scene.beat]
    let fired = 0, measures = 0
    for (let j = reading.changes[i]; j < (reading.changes[i + 1] ?? reading.end); j++) {
      const frames = Math.ceil(Math.max(2.4, reading.cues[j][2].split(/\s+/).length * .36) * 10)
      for (let f = 0; f < frames; f++) {
        studio.tick(.1)
        const { line } = scriptPosition(reading, j, f / frames)
        const start = studio.sources.length
        score.follow(line, true)
        score.follow(line, true)
        const launched = studio.sources.slice(start)
        const mark = marks[fired]
        if (mark && line >= 10000 + mark[0]) {
          if (!fired) {
            const ir = studio.rooms[0].buffer!
            assert.ok(levels(ir).side > 0)
            tails.set(scene.beat, ir.duration)
          }
          const hit = launched.shift()
          assert.ok(hit?.buffer, `missed ${mark[1]} at ${mark[0]}`)
          assert.equal(hit.startTime, studio.currentTime)
          const { peak, left, right } = levels(hit.buffer)
          assert.ok(Math.abs(peak * 1000 - mark[3]) < .001 && peak < .08)
          if (mark[1] === 'neck') assert.ok(left > right)
          if (mark[1] === 'lap') assert.ok(left < right)
          fired++
        }
        for (const voice of launched) {
          assert.equal(scene.beat, 'carnival')
          assert.ok(line < 10008 || line >= 10013)
          assert.ok(voice.startTime - studio.currentTime <= 1.2)
          const { peak, side, right, left } = levels(voice.buffer!)
          assert.ok(peak < .057 && side > 0 && right > left)
          measures++
        }
      }
    }
    assert.equal(fired, marks.length)
    assert.equal(measures, scene.beat === 'carnival' ? 48 : 0)
    assert.equal(studio.rooms.length, 1)
    if (scene.beat === 'midnight') studio.released() // quiet for the Latin ending, before exit
    score.stop()
    studio.tick(.04)
    studio.released()
  }
  assert.ok(tails.get('arms')! > tails.get('trap')! && tails.get('trap')! > tails.get('midnight')!)
  const last = text[0][88]
  const reply = cues.midnight.find(([, sound]) => sound === 'reply')!
  assert.equal(reply[0], 89 + last.indexOf('jingling') / last.length)
  assert.ok(cues.midnight.every(([p]) => p < 78.61 || (p > 89 && p < 89.83)))
})

test('a fracture plays once on contact, never on a seek, then re-arms on repeat', () => {
  const studio = new Studio(), score = studio.enter(26)
  const frame = (line: number, playing = true) => {
    studio.tick(.025)
    score.follow(10000 + line, playing)
  }
  frame(38.139)
  assert.equal(studio.sources.length, 0)
  frame(38.14)
  const hit = studio.sources[0].buffer!.getChannelData(0)
  frame(38.139999)
  frame(38.14)
  frame(38.15, false)
  frame(40.9, false)
  frame(40.9)
  frame(43.95)
  assert.equal(studio.sources.length, 1)
  studio.released()
  frame(44, false)
  frame(26)
  frame(38.139)
  frame(38.14)
  assert.equal(studio.sources.length, 2)
  assert.deepEqual(studio.sources[1].buffer!.getChannelData(0), hit)
  studio.state = 'suspended'
  frame(38.15)
  studio.released()
  studio.state = 'running'
  frame(40.99)
  score.stop()
  frame(43.111)
  frame(43.114)
  assert.equal(studio.sources.length, 2)
})

test('a late frame takes only the current impact; a scrub produces none', () => {
  const studio = new Studio(), score = studio.enter(52)
  score.follow(10054.019, true)
  studio.tick(2)
  score.follow(10054.085, true)
  assert.equal(studio.sources.length, 1)
  assert.equal(Math.round(levels(studio.sources[0].buffer!).peak * 1000), 29, 'the neck skips, not a second fracture')
  score.follow(10054.019, false)
  score.follow(10054.085, false)
  score.follow(10054.086, true)
  studio.tick(.04)
  assert.equal(studio.sources.length, 1)
  studio.released()
})

test('the courante cuts its queued measure on pause and resumes within the sounding bar', () => {
  const studio = new Studio(), score = studio.enter(4)
  score.follow(10004, true)
  studio.tick(.91)
  score.follow(10004.02, true)
  assert.equal(studio.sources.length, 2)
  assert.ok(studio.sources[1].startTime > studio.currentTime)
  score.follow(10004.02, false)
  assert.equal(studio.sources[1].buffer, null)
  studio.tick(.04)
  studio.released()
  studio.tick(15)
  score.follow(10004.02, true)
  assert.ok(studio.sources[2].offset > .8)
  score.follow(10008, true)
  studio.tick(.04)
  studio.released()
  assert.equal(studio.sources.length, 3)
})

test('Sound ignores an abandoned load and closes on mute or a device failure in audio-only mode', async t => {
  const callbacks: (() => void)[] = []
  Object.assign(globalThis, { AudioContext: Studio, window: {
    AudioContext: Studio, setTimeout: (callback: () => void) => callbacks.push(callback),
  } })
  t.after(() => {
    Reflect.deleteProperty(globalThis, 'window')
    Reflect.deleteProperty(globalThis, 'AudioContext')
  })
  const sound = new Sound()
  sound.follow(10004, true)
  sound.unlock()
  const studio = sound.context as unknown as Studio
  const scene = { ...settings[0][1], load() { throw Error('unexpected stage load') } }
  for (let i = 0; i < 2; i++) {
    sound.ambient(scene, false, false)
    sound.follow(10004, true)
  }
  await t.waitFor(() => assert.equal(studio.sources.length, 1), { interval: 1 })
  sound.toggle()
  studio.tick(.05)
  sound.follow(10004.04, true)
  assert.equal(studio.sources.length, 1)
  sound.toggle()
  sound.ambient(scene, false, false)
  sound.follow(10004, true)
  await t.waitFor(() => assert.equal(studio.sources.length, 2), { interval: 1 })
  t.mock.method(Voice.prototype, 'start', () => { throw Error('audio device lost') }, { times: 1 })
  studio.tick(.32)
  sound.follow(10004.04, true)
  studio.tick(.05)
  assert.equal(studio.sources.length, 3)
  assert.ok(studio.sources.every(voice => !voice.buffer && !voice.outputs.size))
  sound.silence()
  for (const finish of callbacks) finish()
  assert.equal(studio.nodes.filter(n => n.outputs.size).length, 1)
  assert.ok(studio.nodes[0].outputs.has(studio.destination), 'only the shared master remains')
  assert.ok(studio.rooms.every(room => !room.buffer))
})
