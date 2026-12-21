import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { planTakes } from '../src/elevenlabs'
import { scriptPosition } from '../src/story/script-position'
import { chapters } from '../src/story/chapters'
import { settings } from '../src/story/settings'
import { readings } from '../src/story/timeline'
import { move, walkable } from '../src/world/movement'
import type { Rect } from '../src/world/stage'

test('Gatsby keeps every original caption, source ID and scene cut on the shared passage clock', () => {
  assert.equal(chapters.length, 9)
  assert.equal(readings.length, chapters.length)
  assert.equal(settings.flat().length, 91)
  assert.equal(new Set(settings.flat().map(s => s.id)).size, 91)
  // Hash of [line, text] pairs before the switch away from chapter audio.
  const source = readings.map(r=>r.cues.map(([line,,text])=>[line,text]))
  assert.equal(createHash('sha256').update(JSON.stringify(source)).digest('hex'),
    'ed900da691a701b44c5fb920a22b9544418e753bf3b8dcf7d81bd80996c20af9')
  for (const [index, r] of readings.entries()) {
    const takes = planTakes(r)
    assert.equal(r.start,0)
    assert.equal(r.end,r.cues.length)
    assert.equal(r.changes.length,settings[index].length)
    assert.equal(r.changes[0],0)
    assert.ok(takes.every(t=>r.setting(t.first)===r.setting(t.end-1)))
    assert.equal(takes.map(t=>t.text).join(' ').replaceAll('\n',' '),r.cues.map(c=>c[2]).join(' '))
    for (const [i, [line, passage, text]] of r.cues.entries()) {
      assert.ok(text.trim() && text.length<=144)
      assert.equal(passage,i)
      if (i) assert.ok(line >= r.cues[i-1][0])
      assert.equal(r.passage(passage)[2], text)
      assert.equal(Math.floor(scriptPosition(r,i,.5).line),line)
    }
    for (const [i, start] of r.changes.entries()) {
      assert.equal(r.setting(start), i)
      assert.ok(takes.some(t=>t.first===start))
      assert.equal(scriptPosition(r,start).line,settings[index][i].line)
      assert.equal(r.passage(start)[0], settings[index][i].line)
      if (i) assert.equal(r.setting(start-1), i-1)
    }
    assert.equal(r.setting(r.end), settings[index].length - 1)
  }
  assert.match(readings[0].cues[0][2], /^In my younger/)
  assert.match(readings.at(-1)!.cues.at(-1)![2], /borne back ceaselessly into the past\.$/)
})

test('the observer slides along scenery without passing through thin walls', () => {
  const bounds: Rect = [-5, 5, -4, 4], walls: Rect[] = [[1, 1.02, -3, 3]]
  const [x, z] = move([0, 0], 4, -2, bounds, walls)
  assert.ok(x > .6 && x < 1)
  assert.ok(Math.abs(z + 2) < .001)
  assert.ok(!walkable(1, 0, bounds, walls))
  const edge = move([0,0], 0, -7, bounds, walls)
  assert.ok(edge[1] >= -4 && edge[1] < -3.8)
})
