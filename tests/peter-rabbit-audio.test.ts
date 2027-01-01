import assert from 'node:assert/strict'
import { test } from 'node:test'
import { score, sound, soundtrack } from '../src/volumes/peter-rabbit/audio'
import { phase, scrapes } from '../src/volumes/peter-rabbit/play'
import { settings } from '../src/volumes/peter-rabbit/story'

function rehearsal() {
  const played: { loop: boolean; stopped: boolean }[]=[]
  const clock={
    currentTime:0, sampleRate:44100, state:'running',
    createBuffer(_channels:number,n:number) {
      const data=new Float32Array(n)
      return {getChannelData:()=>data}
    },
    createBufferSource() {
      return {
        stopped:false,loop:false,
        connect(){},
        start(){played.push(this)},
        stop(){this.stopped=true},
      }
    },
  }
  const c=clock as unknown as AudioContext
  return {c,clock,played}
}

test('Potter · every page has a phrase-led sound; the four strokes fall on their printed syllables',()=>{
  const {c}=rehearsal()
  let previous=0
  const timbres = new Set<string>()
  for (const [at,kind,hz] of score) {
    assert.ok(at>previous && at<37 && phase(at)>phase(previous))
    previous=at
    if (timbres.has(kind)) continue
    const data=sound(c,kind,hz).getChannelData(0)
    assert.ok(data.every(n=>Number.isFinite(n) && Math.abs(n)<.17))
    assert.ok(data.some(n=>Math.abs(n)>.005))
    timbres.add(kind)
  }
  assert.equal(timbres.size,8)
  for (const {start,end} of settings[0]) assert.ok(score.some(([p])=>p>=start && p<end))
  assert.deepEqual(score.filter(([p,kind])=>p>=27 && kind==='hoe').map(([p])=>p),scrapes)
})

test('Potter · seek, hold, repeat and stop never play a backlog of hoe strikes',()=>{
  const {clock,c,played}=rehearsal()
  const track=soundtrack(c,{} as GainNode,10027)
  const seek=(p:number,playing=true)=>{
    clock.currentTime+=.05
    track.follow(10000+p,playing)
  }
  const hits=()=>played.filter(src=>!src.loop).length
  seek(27.8)
  assert.equal(hits(),0)
  seek(scrapes[0]-.001)
  for (const [i,at] of scrapes.entries()) {
    clock.currentTime+=.29
    seek(at+.001)
    seek(at+.001)
    assert.equal(hits(),i+1)
  }
  seek(27.965,false)
  assert.ok(played.every(src=>src.stopped))
  seek(27.965)
  assert.equal(hits(),4)
  seek(27)
  seek(scrapes[0]-.001)
  seek(scrapes[0]+.001)
  assert.equal(hits(),5)
  track.stop()
  seek(27)
  assert.ok(played.every(src=>src.stopped))
})
