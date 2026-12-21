import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Sound } from '../src/sound'
import { spokenScore } from '../src/story/score'
import { scriptPosition } from '../src/story/script-position'
import { lineAt } from '../src/volumes/contract'
import { sheets, soundtrack } from '../src/volumes/peter-pan/audio'
import { pitch } from '../src/volumes/peter-pan/audio/ear'
import { homeBar, homeNotes } from '../src/volumes/peter-pan/audio/home'
import { effect, effects, measure, render } from '../src/volumes/peter-pan/audio/render'
import { settings, type Beat } from '../src/volumes/peter-pan/story'
import { at, phase } from '../src/volumes/peter-pan/time'
import text from '../src/volumes/peter-pan/text.json' with { type: 'json' }

// A manually advanced audio device. The stereo prints and impulse
// responses are real; no sound hardware, browser, MP3s or network.
class Port {
  buffer: AudioBuffer | null = null
  outputs = new Set<Port>()
  gain = { value: 1, setTargetAtTime(value: number) { this.value = value } }
  connect(node: Port) { this.outputs.add(node); return node }
  disconnect() { this.outputs.clear() }
}

class Voice extends Port {
  onended: (() => void) | null = null
  startTime = Infinity
  endTime = Infinity
  offset = 0
  loop = false

  start(time: number, offset: number) {
    assert.ok(!this.loop && this.buffer && offset >= 0 && offset < this.buffer.duration)
    this.offset = offset
    this.startTime = time
    this.endTime = time + this.buffer.duration - offset
  }
  stop(time: number) {
    assert.ok(Number.isFinite(this.startTime), 'never stop a source that failed to start')
    this.endTime = Math.min(this.endTime,time)
  }
}

class Studio {
  state = 'running'
  currentTime = 1
  sampleRate = 22050
  destination = new Port()
  nodes: Port[] = []
  rooms: Port[] = []
  voices: Voice[] = []

  get context() { return this as unknown as AudioContext }
  createBuffer(channels: number, length: number, sampleRate: number) {
    const data = Array.from({ length:channels }, () => new Float32Array(length))
    return { length, numberOfChannels:channels, sampleRate, duration:length/sampleRate,
      getChannelData: (i: number) => data[i] }
  }
  createBufferSource() {
    const source = new Voice()
    this.voices.push(source)
    return source
  }
  createGain() {
    const port = new Port()
    this.nodes.push(port)
    return port
  }
  createConvolver() {
    const filter = this.createGain()
    this.rooms.push(filter)
    return filter
  }
  enter(beat: Beat) {
    return soundtrack(this.context,this.context.createGain(),scene(beat).line)
  }
  advance(seconds: number) {
    if (this.state !== 'running') return
    this.currentTime += seconds
    for (const voice of this.voices) {
      if (voice.endTime <= this.currentTime) voice.onended?.()
    }
  }
  released(withMaster = false) {
    for (const node of [...this.nodes.slice(Number(withMaster)), ...this.voices]) {
      assert.equal(node.outputs.size,0)
      assert.equal(node.buffer,null)
    }
    assert.ok(this.voices.every(v => !v.onended))
  }
}

const scenes = settings.flat()
const scene = (beat: Beat) => scenes.find(s => s.beat === beat)!
const word = (chapter: number, p: number, anchor: string) => lineAt(chapter,at(chapter,p,anchor))

function levels(buffer: AudioBuffer) {
  assert.equal(buffer.numberOfChannels,2)
  const l = buffer.getChannelData(0), r = buffer.getChannelData(1)
  let peak = 0, left = 0, right = 0, side = 0, treble = 0
  for (let i = 0; i < l.length; i++) {
    peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i]))
    left += l[i] ** 2
    right += r[i] ** 2
    side += (l[i] - r[i]) ** 2
    if (i) treble += (l[i] - l[i-1]) ** 2 + (r[i] - r[i-1]) ** 2
  }
  assert.ok(Number.isFinite(peak) && left > 0 && right > 0)
  return { peak, left, right, side, brightness:treble/(left+right), rms:Math.sqrt((left+right)/(2*l.length)) }
}

test('all seventeen scores follow actual split captions across all visits, including audio-only entrances', () => {
  assert.equal(sheets.length,17)
  assert.equal(scenes.length,193)
  const readings = spokenScore(settings,lineAt,text)
  const spaces = new Map<string,number>()
  const fired = new Set<string>(), heard = new Set<number>()
  for (const [k,sheet] of sheets.entries()) {
    const reading = readings[k]
    assert.equal(sheet.chapter,k+1)
    assert.ok(sheet.cues.every((cue,i,list) => !i || list[i-1].line < cue.line))
    assert.ok(sheet.music.every((m,i,list) => m.line < m.end.line && (!i || list[i-1].end.line <= m.line)))
    let next = 0
    for (const [j,visit] of settings[k].entries()) {
      const studio = new Studio(), player = studio.enter(visit.beat)
      for (let i = reading.changes[j]; i < (reading.changes[j+1] ?? reading.end); i++) {
        const frames = Math.ceil(10 * Math.max(2.4,reading.cues[i][2].split(/\s+/).length * .36))
        for (let f = 0; f < frames; f++) {
          studio.advance(.1)
          const { line } = scriptPosition(reading,i,f/frames)
          const count = studio.voices.length
          player.follow(line,true)
          player.follow(line,true)
          const cue = sheet.cues[next]
          let first = count
          if (cue && line >= cue.line) {
            const hit = studio.voices[first++]
            assert.ok(hit?.buffer,`missed ${cue.sound} on ${cue.line}`)
            assert.equal(hit.startTime,studio.currentTime)
            assert.equal(hit.offset,0)
            const { peak, rms } = levels(hit.buffer)
            assert.ok(Math.abs(peak*1000 - cue.peak) < .001 && peak <= .075)
            assert.ok(rms < .012,`foley pushing into narration: ${cue.sound}`)
            fired.add(cue.sound)
            next++
          }
          for (; first < studio.voices.length; first++) {
            const phrase = sheet.music.find(m => m.line <= line && m.end.line > line)
            assert.ok(phrase,`unscripted sound at ${line}`)
            heard.add(phrase.line)
            const voice = studio.voices[first]
            assert.ok(voice.startTime - studio.currentTime <= .861)
            const { peak, rms } = levels(voice.buffer!)
            assert.ok(peak <= .034 && rms < .011,phrase.part)
          }
        }
      }
      assert.equal(studio.rooms.length,1,visit.id)
      const ir = studio.rooms[0].buffer!
      assert.equal(ir.sampleRate,studio.sampleRate)
      assert.ok(levels(ir).side > 0)
      spaces.set(visit.venue,ir.duration)
      player.follow(lineAt(visit.chapter,visit.end),true)
      studio.advance(.03)
      studio.released()
      player.stop()
    }
    assert.equal(next,sheet.cues.length)
    assert.ok(sheet.music.every(m => heard.has(m.line)))
  }
  assert.deepEqual(fired,new Set(Object.keys(effects)))
  assert.ok(spaces.get('burrow')! < spaces.get('nursery')!)
  assert.ok(spaces.get('nursery')! < spaces.get('ship')!)
  assert.ok(spaces.get('glade')! < spaces.get('lagoon')! && spaces.get('lagoon')! < spaces.get('island')!)
})

test('Long Tom: two interruptions to the hush, one report on the flash, no seek or jitter echoes', () => {
  const studio = new Studio(), player = studio.enter('longTom')
  const fire = word(4,120,'tremendous crash')
  const shots = sheets.flatMap(s => s.cues.filter(m => m.sound === 'cannon'))
  assert.deepEqual(shots.map(s => s.line),[fire])
  assert.deepEqual(sheets[3].cues.filter(m => m.p >= 118 && m.p < 120).map(m => m.sound),['lap','scrape'])
  player.follow(fire,true)
  player.follow(fire+.01,true)
  assert.equal(studio.voices.length,0)
  player.follow(fire-.01,false)
  player.follow(fire-.01,true)
  studio.advance(.1)
  player.follow(fire,true)
  const wave = studio.voices[0].buffer!.getChannelData(0)
  player.follow(fire-.000001,true)
  player.follow(fire,true)
  player.follow(40123,true)
  studio.advance(.03)
  assert.equal(studio.voices.length,1)
  studio.released()
  player.follow(fire-.01,true)
  player.follow(fire,true)
  assert.deepEqual(studio.voices[1].buffer!.getChannelData(0),wave)
  studio.state = 'suspended'
  player.follow(fire+.001,true)
  studio.released()
  player.stop()
  studio.state = 'running'
  player.follow(fire-.01,true)
  player.follow(fire,true)
  assert.equal(studio.voices.length,2)
})

test('the five liquid contacts match the moving phial, but a late frame plays only the current drop', async () => {
  const { drops } = await import('../src/volumes/peter-pan/rescue/drops')
  const strikes = sheets[12].cues.filter(c => c.p >= 18 && c.p < 19 && c.sound === 'drop')
  assert.equal(strikes.length,5)
  for (const [i,cue] of strikes.entries()) {
    assert.ok(Math.abs(cue.time-phase(13,18)-drops[i].hit) < .001)
  }
  const studio = new Studio(), score = studio.enter('poison')
  score.follow(130018,true)
  studio.advance(1.34)
  score.follow(strikes[2].line,true)
  assert.equal(studio.voices.length,1)
  assert.equal(Math.round(levels(studio.voices[0].buffer!).peak * 1000),strikes[2].peak)
  score.follow(strikes[4].line,false)
  studio.advance(.03)
  score.follow(strikes[4].line,true)
  assert.equal(studio.voices.length,1)
  score.stop()
  studio.released()
})

test('only the sleeping world claps in XIII; the sound stops on the word, not at the next cut', () => {
  const entrance = word(13,60,'clapped'), stop = word(13,63,'stopped')
  const applause = sheets.flatMap(s => s.music.filter(m => m.part === 'applause'))
  assert.deepEqual(applause.map(m => [m.line,m.end.line]),[[entrance,stop]])
  const studio = new Studio(), track = studio.enter('belief')
  track.follow(word(13,59,'clap your hands'),true)
  track.follow(entrance-.01,true)
  assert.equal(studio.voices.length,0)
  track.follow(entrance,true)
  studio.advance(1.75)
  track.follow(130061.7,true)
  const [live,queued] = studio.voices
  assert.ok(live.buffer && queued.startTime > studio.currentTime)
  track.follow(130061.7,false)
  assert.equal(queued.buffer,null)
  studio.advance(.03)
  studio.released()
  studio.advance(9)
  track.follow(130061.7,true)
  assert.ok(Math.abs(studio.voices[2].offset - 1.75) < .06)
  studio.advance(1.5)
  track.follow(stop-.001,true)
  const last = studio.voices.at(-1)!
  assert.ok(last.buffer)
  track.follow(stop,true)
  studio.advance(.03)
  assert.equal(last.buffer,null)
  track.stop()
  studio.released()
})

function attacks(buffer: AudioBuffer) {
  const frames = buffer.getChannelData(1), result: number[] = []
  const threshold = Math.max(...Array.from({ length:Math.min(frames.length,3200) },(_,i)=>Math.abs(frames[i]))) * .28
  for (let i = 0; i < frames.length; i++) {
    if (Math.abs(frames[i]) > threshold) {
      result.push(i/buffer.sampleRate)
      i += Math.floor(.16 * buffer.sampleRate)
    }
  }
  return result
}

test('the swallowed clock, the ticking boy and the pocket watch are different instruments', () => {
  const c = new Studio().context
  const tick = sheets[4].music.find(m => m.part === 'clock')!
  const man = sheets[13].music.find(m => m.part === 'ticking')!
  const watch = sheets[14].cues.find(m => m.sound === 'watch')!
  assert.equal(man.line,word(14,70,'tick-tick'))
  assert.equal(watch.line,word(15,100,'his watch'))
  assert.ok(!sheets.slice(10).some(s => s.music.some(m => m.part === 'clock')))
  const actual = render(c,tick,0), mimic = render(c,man,0)
  assert.deepEqual(attacks(actual).map(n => Math.round(n*100)),[0,50,100,150])
  assert.equal(attacks(mimic).length,4)
  assert.notDeepEqual(attacks(mimic),attacks(actual))
  assert.equal(attacks(effect(c,watch)).length,13)
  assert.ok(levels(mimic).brightness > levels(actual).brightness)
  const scene = new Studio(), song = scene.enter('clock')
  song.follow(word(15,1,'clock had run down'),true)
  assert.equal(scene.voices.length,0)
  song.follow(word(15,2,'decided to tick'),true)
  assert.equal(scene.voices.length,1)
  song.stop()
  scene.advance(.03)
  scene.released()
})

test('a cold instrument keeps its attack and cancellation discards a still-queued first beat', t => {
  const studio = new Studio(), device = studio.createBuffer.bind(studio)
  t.mock.method(studio,'createBuffer',(...args: Parameters<Studio['createBuffer']>) => {
    studio.advance(.1) // audio clock continues during impulse construction and synthesis
    return device(...args)
  })
  const score = studio.enter('tick')
  const begin = word(14,70,'tick-tick')
  score.follow(begin,true)
  const first = studio.voices[0]
  assert.ok(first.startTime > studio.currentTime && first.offset === 0)
  score.follow(begin,false)
  studio.released()
  score.stop()
})

test('audible wind, muffled oars and the same fairy heard from either side of the drawer', () => {
  const c = new Studio().context
  const shots = sheets.flatMap(s => s.cues)
  const sound = (name: keyof typeof effects) => levels(effect(c,shots.find(m => m.sound === name)!))
  const language = sound('fairy'), inside = sound('trapped'), dying = sound('whisper')
  assert.ok(language.brightness > inside.brightness && language.rms > inside.rms)
  assert.ok(dying.rms < .6 * sound('retort').rms)
  const row = sound('oars')
  assert.ok(row.brightness < sound('surf').brightness / 3 && row.left > row.right)
  const air = sheets[3].music.find(m => m.line === word(4,31,'strong wind'))!
  const gust = render(c,air,0), next = render(c,air,1)
  assert.ok(levels(gust).rms > .002 && levels(gust).side > 0)
  assert.notDeepEqual(gust.getChannelData(0),next.getChannelData(0))
  const puffs = sheets[2].cues.filter(m => Math.floor(m.p) === 165)
  assert.deepEqual(puffs.map(m => Number(m.p.toFixed(3))),[165.766,165.815,165.877])
  const [release,impact] = sheets[4].cues.filter(m => m.sound === 'bow' || m.sound === 'acorn')
  assert.ok(Math.abs(impact.time-release.time-.613) < .001)
  const bells = sheets[8].cues.filter(m => m.sound === 'coral')
  assert.deepEqual(bells.map(m => Number(m.p.toFixed(3))),[1.31,1.537,1.764])
  assert.deepEqual(bells.map(m => Math.sign(m.pan)),[-1,0,1])
})

function energyAt(buffer: AudioBuffer, key: number, from: number) {
  const data = buffer.getChannelData(1), rate = buffer.sampleRate
  let x = 0, y = 0
  const step = Math.PI*2*pitch(key)/rate
  for (let i = Math.floor(from*rate); i < (from+.21)*rate; i++) {
    x += data[i]*Math.cos(i*step)
    y += data[i]*Math.sin(i*step)
  }
  return x*x+y*y
}

test('the day nursery upright: audible melody, east of the listener, a complete stop, then the reprise', () => {
  const studio = new Studio(), c = studio.context
  studio.sampleRate = 48000
  const [first,last] = sheets[15].music.filter(s => s.part === 'home' || s.part === 'return')
  assert.deepEqual([first.line,first.end.line,last.line,last.end.line],
    [word(16,35,'played'),160043,word(16,64,'playing again'),160072])
  const music = render(c,first,0)
  const { right, left } = levels(music)
  assert.ok(right > left*2)
  const notes = homeNotes(0,false).right
  const opening = [...notes,...homeNotes(1,false).right].map(n => n.key).slice(0,8)
  assert.deepEqual(opening,[67,72,74,76,77,74,76,72])
  for (let i = 0; i < 32; i++) {
    for (const replay of [false,true]) {
      const { left,right } = homeNotes(i,replay)
      for (const key of [...left,...right]) {
        assert.ok([0,2,4,5,7,9,11].includes(key.key%12),'only depressible natural keys')
        assert.ok(key.at >= 0 && key.at < homeBar)
      }
    }
  }
  for (const {key,at} of notes) {
    const start = at + .04
    assert.ok(energyAt(music,key,start) > 8*energyAt(music,key+1,start),`lost pitch ${key}`)
  }
  const song = studio.enter('unbar')
  const p = at(16,42,'Home, Sweet Home')
  song.follow(lineAt(16,p),true)
  const elapsed = phase(16,p)-first.time
  const voice = studio.voices[0]
  assert.ok(Math.abs(voice.offset - elapsed % measure(first.part)) < .03)
  const expected = render(c,first,Math.floor(elapsed/homeBar))
  assert.deepEqual(voice.buffer!.getChannelData(0),expected.getChannelData(0))
  song.follow(160043,true)
  studio.advance(.04)
  assert.equal(voice.buffer,null)
  song.stop()
  studio.released()
})

test('the optional load discards stale requests and mute or a failed source releases the whole room', async t => {
  const timers: (() => void)[] = []
  Object.assign(globalThis, { AudioContext:Studio, window:{
    AudioContext:Studio, setTimeout: (finish: () => void) => timers.push(finish),
  } })
  t.after(() => {
    Reflect.deleteProperty(globalThis,'window')
    Reflect.deleteProperty(globalThis,'AudioContext')
  })
  const sound = new Sound()
  sound.unlock()
  const studio = sound.context as unknown as Studio
  const visit = { ...scene('belief'), load() { throw new Error('unexpected stage load') } }
  const start = word(13,60,'clapped')
  for (let i = 0; i < 2; i++) {
    sound.ambient(visit,false,false)
    sound.follow(start,true)
  }
  await t.waitFor(() => assert.equal(studio.voices.length,1),{ interval:1 })
  sound.toggle()
  studio.advance(.04)
  sound.follow(start,true)
  sound.ambient(visit,false,false)
  assert.equal(studio.voices.length,1)
  sound.toggle()
  sound.ambient(visit,false,false)
  sound.follow(start,true)
  await t.waitFor(() => assert.equal(studio.voices.length,2),{ interval:1 })
  t.mock.method(Voice.prototype,'start',() => { throw new Error('lost device') },{ times:1 })
  studio.advance(1.75)
  sound.follow(130061.5,true)
  assert.equal(studio.voices.length,3)
  studio.advance(.04)
  sound.silence()
  for (const finish of timers) finish()
  studio.released(true)
  assert.ok(studio.nodes[0].outputs.has(studio.destination))
})
