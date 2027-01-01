import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { planTakes } from '../src/elevenlabs'
import { spokenScore } from '../src/story/score'
import { maxTakeChars, maxTakeCues } from '../src/story/voices'
import { catalog } from '../src/volumes/catalog'
import { division, lineAt, type VolumeId, type VolumeVisit } from '../src/volumes/contract'
import { volumes } from '../src/volumes/library'
import { printed, scores } from '../src/volumes/scores'
import { paragraphs } from './reading-fixture'

const expected: Record<VolumeId,[number,number,number]> = {
  // Reading divisions, paragraphs and visits.
  leagues: [46,2294,263],
  'time-machine': [17,306,105],
  amontillado: [1,89,9],
  'peter-pan': [17,1653,193],
  'peter-rabbit': [1,36,20],
}

function checkReading(settings: VolumeVisit[][], copy: string[][]) {
  const tracks = spokenScore(settings,lineAt,copy)
  for (const [c,track] of tracks.entries()) {
    const scenes = settings[c]
    assert.equal(track.changes.length,scenes.length)
    assert.equal(track.start,0)
    assert.equal(track.end,track.cues.length)
    for (const [i,scene] of scenes.entries()) {
      const cut = track.changes[i]
      assert.equal(track.setting(cut),i,scene.id)
      if (i) assert.equal(track.setting(cut-1),i-1,scene.id)
      assert.equal(track.passage(cut)[0],scene.line,scene.id)
      if (scene.turn!==undefined) {
        const turn = track.cues.findIndex(cue=>cue[0]===scene.turn)
        assert.ok(turn>cut && track.setting(turn)===i,scene.id)
      }
    }
    for (const [i,[,at,s]] of track.cues.entries()) {
      assert.equal(at,i)
      assert.ok(s.length<=144 && s.trim())
    }
    // Compare without including any text in assertions or test logs.
    const joined = track.cues.map(cue=>cue[2]).join(' ')
    assert.ok(joined===copy[c].join(' ').replace(/\s+/g,' '),`lost words in ${scenes[0].id}`)
    let end=0
    for (const take of planTakes(track)) {
      assert.equal(take.first,end)
      assert.equal(track.setting(take.first),track.setting(take.end-1))
      assert.ok(take.text.length<=maxTakeChars && take.offsets.length<=maxTakeCues)
      for (const [i,at] of take.offsets.entries()) {
        assert.ok(take.text.startsWith(track.cues[take.first+i][2],at))
      }
      end=take.end
    }
    assert.equal(end,track.end)
  }
}

test('the printed volumes align every chapter, cut and change of focus to the full reading', t=>{
  t.mock.method(globalThis,'fetch',()=>assert.fail('No external narration during tests'))
  const ids=new Set<string>()
  assert.deepEqual(Object.keys(catalog), Object.keys(expected))
  assert.deepEqual(Object.keys(scores),Object.keys(catalog))
  assert.deepEqual(Object.keys(printed), Object.keys(catalog))
  for (const id of Object.keys(catalog) as VolumeId[]) {
    const { chapters,paragraphCounts,settings } = scores[id]
    const [count,paragraphTotal,visits] = expected[id]
    assert.equal(chapters.length,count)
    assert.equal(settings.length,count)
    assert.equal(paragraphCounts.reduce((sum,n)=>sum+n,0),paragraphTotal)
    assert.equal(settings.flat().length,visits)
    for (const [c,scenes] of settings.entries()) {
      assert.ok(chapters[c].title && !division(chapters[c]).includes('Chapter 0'))
      assert.equal(scenes[0].line,lineAt(c+1,1))
      for (const scene of scenes) {
        assert.ok(scene.title.trim() && scene.volume===id)
        assert.equal(scene.id,`${id}-${c+1}-${scene.line-scenes[0].line+1}`)
        assert.ok(!('opening' in scene) && !('response' in scene),scene.id)
        assert.ok(!ids.has(scene.id),scene.id)
        ids.add(scene.id)
      }
    }
    const copy = paragraphs(id)
    assert.ok(!copy.flat().some(p=>/Project Gutenberg|^\*\*\* (START|END) OF/.test(p)))
    assert.deepEqual(copy.map(lines=>lines.length),paragraphCounts)
    checkReading(settings,copy)
    t.diagnostic(`${id}: ${count} division${count===1?'':'s'}, ${paragraphTotal} paragraphs, ${visits} visits`)
  }
})

test('Poe’s complete unnumbered tale keeps its nine cuts and changes of focus', () => {
  const { chapters, settings: [visits] } = scores.amontillado
  assert.deepEqual(chapters, [{ number: '·', title: 'The Cask of Amontillado' }])
  assert.equal(division(chapters[0]), catalog.amontillado.title)
  assert.equal(catalog.amontillado.source, 'https://www.gutenberg.org/cache/epub/1063/pg1063-images.html')
  // The normalized edition fingerprint from the local Gutenberg extraction.
  const copy = paragraphs('amontillado')
  assert.equal(createHash('sha256').update(JSON.stringify(copy)).digest('hex'),
    '5943356e3c502847c26b2975562b866c5a8edf3b2f6116e5fa949d3ca9a58f1d')
  assert.deepEqual(visits.map(v => v.beat),
    ['vow', 'carnival', 'descent', 'nitre', 'arms', 'sign', 'trap', 'wall', 'midnight'])
  assert.deepEqual(visits.map(v => v.line), [1,4,24,26,44,52,68,75,78].map(p => lineAt(1,p)))
  assert.deepEqual(visits.map(v => v.turn), [2,23,25,37,47,65,71,77,85].map(p => lineAt(1,p)))
  const [track] = spokenScore([visits], lineAt, copy)
  assert.deepEqual(track.changes, [0,12,42,48,72,82,104,125,142])
  assert.equal(track.end, 168)
  assert.equal(track.passage(track.end - 1)[0], lineAt(1,89))
})

test('Barrie’s original text keeps its songs, close cuts and last generation in the correct chapters', () => {
  const { chapters, settings, paragraphCounts } = scores['peter-pan']
  const copy = paragraphs('peter-pan')
  assert.equal(catalog['peter-pan'].source, 'https://www.gutenberg.org/cache/epub/16/pg16-images.html')
  assert.equal(createHash('sha256').update(JSON.stringify(copy)).digest('hex'),
    '280512fcd895d723212a4bb799d8c85c02b6f956f8bfdb6255314ce0504605d1')
  assert.equal(chapters[14].title,'“Hook or Me This Time”')
  assert.match(copy[0][0],/^All children, except one, grow up\./)
  assert.match(copy[5][99],/^“I wish I had a pretty house, .* roof of mossy green\.”$/)
  assert.match(copy.at(-1)!.at(-1)!,/gay and innocent and heartless\.$/)
  const visits = settings.flat()
  assert.equal(new Set(visits.map(v=>v.beat)).size,193)
  for (const [i,chapter] of settings.entries()) {
    for (const [j,v] of chapter.entries()) {
      assert.equal(v.chapter,i+1)
      assert.equal(v.line,lineAt(v.chapter,v.start))
      assert.equal(v.end,chapter[j+1]?.start ?? paragraphCounts[i]+1)
    }
  }
  assert.equal(settings[16].at(-1)?.line, lineAt(17,168))
  const tracks = spokenScore(settings,lineAt,copy)
  assert.equal(tracks.flatMap(t=>t.cues).length,3058)
  assert.equal(tracks.flatMap(t=>planTakes(t)).length,616)
})

test('Potter’s single tale keeps the stepped names, all twenty visits and the last line of supper', () => {
  const { chapters, settings: [visits] } = scores['peter-rabbit']
  const copy = paragraphs('peter-rabbit')
  assert.equal(catalog['peter-rabbit'].source, 'https://www.gutenberg.org/cache/epub/14838/pg14838-images.html')
  assert.deepEqual(chapters, [{ number: '·', title: 'The Tale of Peter Rabbit' }])
  assert.equal(createHash('sha256').update(JSON.stringify(copy)).digest('hex'),
    '6b70266687f2932c97d50e2bc674974021f281450f3ff15663232ef8ee734b7d')
  assert.equal(copy[0][1], 'Flopsy, Mopsy, Cotton-tail, and Peter.')
  assert.match(copy[0][35], /bread and milk and blackberries for supper\.$/)
  assert.equal(new Set(visits.map(v => v.beat)).size, 20)
  assert.deepEqual(visits.map(v => v.start), [1,4,6,7,8,9,11,13,15,18,22,24,26,27,28,30,31,32,33,36])
  for (const [i, v] of visits.entries()) {
    assert.equal(v.line, lineAt(1, v.start))
    assert.equal(v.end, visits[i+1]?.start ?? 37)
  }
  const [track] = spokenScore([visits], lineAt, copy)
  assert.deepEqual(track.changes, [0,3,7,9,10,11,13,17,19,26,33,36,40,44,47,51,52,53,56,59])
  assert.equal(track.end, 60)
  assert.equal(planTakes(track).length, 27)
})

test('opening and cueing share one text load per book, and failed loads can be retried', async t => {
  for (const { id, book } of volumes) {
    const text = paragraphs(id)
    const responses = [
      new Response(null, { status: 503 }),
      Response.json(text.slice(1)),
      Response.json([text[0].slice(1), ...text.slice(1)]),
      Response.json(text),
    ]
    const fetch = t.mock.method(globalThis, 'fetch', async (url: URL) => {
      assert.equal(url, printed[id])
      return responses.shift()!
    })
    const prepare = book.prepare!
    for (const error of [/Could not load/, /does not match/, /does not match/]) {
      await assert.rejects(prepare(), error)
      assert.equal(book.readings.length, 0)
    }
    const opening = prepare()
    assert.equal(prepare(), opening)
    await opening
    assert.equal(prepare(), opening)
    assert.equal(fetch.mock.callCount(), 4)
    assert.equal(book.readings.length, book.chapters.length)
    assert.equal(book.readings[0].cues[0][2], spokenScore(book.settings, lineAt, text)[0].cues[0][2])
    fetch.mock.restore()
  }
})
