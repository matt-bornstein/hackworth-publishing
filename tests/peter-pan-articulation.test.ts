import assert from 'node:assert/strict'
import { test } from 'node:test'
import { spokenScore } from '../src/story/score'
import { scriptPosition, spokenFraction, wordMap } from '../src/story/script-position'
import { lineAt } from '../src/volumes/contract'
import { settings } from '../src/volumes/peter-pan/story'
import text from '../src/volumes/peter-pan/text.json' with { type: 'json' }
import { articulation, speaking } from '../src/volumes/peter-pan/voice'
import { dialogue } from '../src/volumes/peter-pan/voice/dialogue'
import { inflection } from '../src/volumes/peter-pan/voice/parts'
import { shapeLine, type Mouth } from '../src/volumes/peter-pan/voice/sounds'

function word(c: number, n: number, actor: string, token: string) {
  const row = text[c-1][n-1], offset = row.indexOf(token)
  assert.ok(offset >= 0, `${c}:${n} ${token}`)
  return (u: number) => articulation(c, n + (offset + token.length*u) / row.length, actor)
}

const difference = (a: Mouth, b: Mouth) => Math.max(...a.map((x,i) => Math.abs(x-b[i])))

test('Barrie · lip seals have duration, even on a smile, a shout or the middle of a word', () => {
  const peter = word(3,14,'peter','Peter'), pan = word(3,14,'peter','Pan')
  assert.ok(peter(.1)[0] === 0 && peter(.45)[2] > .29)
  assert.ok(pan(.09)[0] === 0 && pan(.17)[0] === 0 && pan(.5)[0] > .63)
  const peep = word(11,46,'wendy','peep')
  assert.ok(peep(.1)[0] === 0 && peep(.18)[0] === 0)
  assert.ok(peep(.51)[0] > .16 && peep(.51)[2] > .22)
  assert.ok(peep(.9)[0] === 0 && peep(.95)[0] === 0)
  const mumps = word(1,11,'george','Mumps')
  assert.ok(mumps(.09)[0] === 0 && mumps(.34)[0] > .61)
  assert.ok(mumps(.59)[0] === 0 && mumps(.82)[0] === 0, 'no vowel inserted between m and p')
  const captain = word(5,31,'starkey','Captain')
  assert.ok(captain(.24)[0] > .65 && captain(.46)[0] === 0)
  assert.ok(captain(.61)[0] < .18 && captain(.75)[0] > .25, 'release /p/ to the tongue tap then /ɪ/')
  const clever = word(3,42,'peter','clever')
  assert.ok(clever(.71)[0] > .04 && clever(.71)[0] < .08, '/v/ is not a lip seal')
  // A reaction must not override a shut mouth *during* a stop.
  const p = 14 + 1.4/text[2][13].length
  assert.equal(speaking(3,p,'peter'),true)
  assert.equal(speaking(3,p,'wendy'),false)
  assert.equal(articulation(3,p,'peter')[0],0)
})

test('Barrie · anticipatory rounding, vowel glides, different readings of the same print', () => {
  const boy = word(3,10,'wendy','Boy')
  assert.ok(boy(.15)[0] === 0 && boy(.15)[1] > .11, 'prepare for /ɔ/ behind the seal')
  assert.ok(boy(.45)[0] > .4 && boy(.45)[1] > .58 && boy(.45)[2] < 0)
  assert.ok(boy(.81)[0] < .25 && boy(.81)[1] < .07 && boy(.81)[2] > .2)
  const doom = word(15,76,'hook','doom')
  assert.ok(doom(.06)[1] > .33 && doom(.4)[1] > .8 && doom(.85)[0] === 0)
  const oo = word(3,127,'wendy','Oo')
  assert.ok(oo(.45)[1] > .87 && oo(.45)[2] < -.12)
  assert.ok(oo(.2)[1]/oo(.45)[1] > oo(.2)[0]/oo(.45)[0], 'lips lead the jaw')
  assert.deepEqual(oo(1.25), [0,0,0])
  assert.ok(word(3,189,'star','Cave')(.83)[0] > .23) // warning ends /vi/
  assert.ok(word(4,40,'john','cave')(.87)[0] < .07) // noun ends /v/
  assert.ok(word(6,40,'peter','lives')(.27)[0] < .3)
  assert.ok(word(15,54,'hook','lives')(.27)[0] > .46)
})

test('Barrie · a sustained note, a broken rhythm, a whisper, and an angry retort', () => {
  const green = word(6,100,'wendy','green')
  assert.ok(green(.55)[2] > .24)
  assert.deepEqual(green(.46),green(.66))
  const b = word(9,6,'never','want')
  assert.deepEqual(b(-.1),[0,0,0]) // break “I—want—you”
  assert.ok(b(.39)[0] > .4 && b(.39)[1] === 0 && b(.39)[2] === 0)
  assert.deepEqual(b(1.16),[0,0,0])
  const furious = word(10,94,'tink','ass'), failing = word(13,51,'tink','ass')
  assert.ok(furious(.26)[0] > 2*failing(.26)[0])
  assert.ok(furious(.26)[2] < failing(.26)[2])
  const left = word(6,128,'twin1','children'), right = word(6,128,'twin2','children')
  assert.notDeepEqual(left(.48),right(.48), 'the twins share a turn, not a face')
  // Carry motion across a space but release before a new clause.
  assert.ok(word(3,10,'wendy','why')((3+.5)/3)[0] > .1)
  assert.deepEqual(word(3,10,'wendy','Boy')((3+.5)/3),[0,0,0])
})

test('Barrie · every performed word engages the right mouths, every contact is continuous', () => {
  const company = Object.keys(inflection)
  let count = 0
  for (const [c, chapter] of dialogue.entries()) for (const [i, row] of chapter.entries()) {
    const position = (offset: number) => i+1 + offset / row.length
    for (const line of row.lines) {
      let prev = -1
      for (const {at} of shapeLine(line)) {
        assert.ok(at > prev && at >= line.start && at <= line.end)
        prev = at
        const a = articulation(c+1, position(at - .00001), line.who[0])
        const b = articulation(c+1, position(at + .00001), line.who[0])
        assert.ok(difference(a,b) < .0001, `snap at ${c+1}:${i+1} + ${at}`)
      }
      for (const {start,end} of line.words) {
        const middle = position((start+end)/2)
        const active = company.filter(actor => speaking(c+1, middle, actor))
        assert.deepEqual(new Set(active), new Set(line.who))
        for (const actor of active) {
          count++
          let peak = 0
          for (let k = 0; k < 24; k++) {
            const p = position(start + (end-start)*(k+.5)/24)
            const [jaw, round, spread] = articulation(c+1, p, actor)
            assert.ok(jaw >= 0 && jaw <= 1 && round >= 0 && round <= 1 && spread > -.5 && spread < .5)
            peak = Math.max(peak, jaw)
          }
          assert.ok(peak > .1, `inert word at ${c+1}:${i+1} + ${start} (${actor})`)
        }
      }
    }
  }
  assert.equal(count, 11451)
})

test('Barrie · uneven word starts, split captions, direct entry, hold and rewind use one cursor', t => {
  t.mock.method(globalThis, 'fetch', () => assert.fail('The mouth score is entirely local'))
  const readings = spokenScore(settings, lineAt, text)
  const samples: [number, number, string, Mouth][] = []
  let splits = 0
  for (const [c, reading] of readings.entries()) {
    let offset = 0
    const chapter = c+1, prefix = lineAt(chapter, 0)
    for (const [line, cue, caption] of reading.cues) {
      const n = line - prefix, row = dialogue[c][n-1]
      const continues = reading.cues[cue+1]?.[0] === line
      const tokens = [...caption.matchAll(/\S+/g)]
      const starts = tokens.map((_,i) => .21*i + .009*i*i)
      const map = wordMap(caption, starts, continues)
      const length = caption.length + Number(continues)
      const finish = starts.at(-1)! + .8
      for (const [i, token] of tokens.entries()) {
        const width = (tokens[i+1]?.index ?? length) - token.index
        const at = offset + token.index + width*.37
        const turn = row.lines.find(q => q.start <= at && q.end > at)
        if (!turn) continue
        const now = starts[i] + .37 * ((starts[i+1] ?? finish) - starts[i])
        const cursor = scriptPosition(reading, cue, spokenFraction(now,0,finish,map)).line - prefix
        const local = n + at/row.length
        const actor = turn.who[0], pose = articulation(chapter, cursor, actor)
        assert.ok(speaking(chapter, cursor, actor))
        assert.ok(difference(pose, articulation(chapter, local, actor)) < 1e-6)
        samples.push([chapter, cursor, actor, pose])
        if (offset > 0) splits++
      }
      offset = continues ? offset + length : 0
    }
    for (const stop of [...reading.changes.slice(1), reading.end]) {
      const p = scriptPosition(reading, stop-1, 1).line - prefix
      for (const actor of Object.keys(inflection)) {
        assert.equal(speaking(chapter,p,actor),false)
        assert.deepEqual(articulation(chapter,p,actor),[0,0,0])
      }
    }
  }
  assert.ok(samples.length > 9000 && splits > 1000)
  for (const [c, p, actor, pose] of samples.reverse()) {
    assert.deepEqual(articulation(c,p,actor),pose)
  }
})
