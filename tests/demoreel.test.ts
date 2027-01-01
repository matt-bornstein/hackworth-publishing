import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import sharp from 'sharp'
import { rabbitCues } from '../scripts/demoreel/audio.ts'
import { caption, captions, subtitles } from '../scripts/demoreel/captions.ts'
import { capturePage } from '../scripts/demoreel/record.ts'
import { bookend, cursor, fps, frame, lengths, readSheet, resolveSheet, timeShots, type Sheet } from '../scripts/demoreel/score.ts'
import { cutVideo, fitsReelFrame } from '../scripts/demoreel/video.ts'
import { scriptPosition } from '../src/story/script-position.ts'

const takesFor = ({ shots }: ReturnType<typeof readSheet>) => shots.map(({ quote, words }) => ({
  quote, duration: 2.5 + words.length * .16,
  starts: words.map((_, i) => .1 + i * .16),
}))
const peter = readSheet('scripts/demoreel/peter-pan.json')
const takes = takesFor(peter)

test('the shelf and both WebGL presets start at 16:9 before any encoding', () => {
  assert.deepEqual(frame, { width: 1920, height: 1080 })
  const shelf = capturePage(fps, 1.5)
  assert.ok(shelf.viewport.width >= 664 && shelf.viewport.height >= 570, 'desktop spread')
  for (const [page, expected] of [[shelf, frame], [capturePage(fps), frame],
    [capturePage(8), { width: 1280, height: 720 }]] as const) {
    assert.equal(page.viewport.width * page.deviceScaleFactor, expected.width)
    assert.equal(page.viewport.height * page.deviceScaleFactor, expected.height)
  }
})

test('the output must play in landscape even when a player applies rotation metadata', () => {
  const video = { ...frame, sample_aspect_ratio: '1:1', display_aspect_ratio: '16:9' }
  assert.ok(fitsReelFrame(video))
  assert.ok(!fitsReelFrame({ ...video, width: 1080, height: 1920 }))
  assert.ok(!fitsReelFrame({ ...video, sample_aspect_ratio: '3:4' }))
  assert.ok(!fitsReelFrame({ ...video, display_aspect_ratio: '9:16' }))
  assert.ok(!fitsReelFrame({ ...video, side_data_list: [{ rotation: 90 }] }))
  assert.ok(!fitsReelFrame({ ...video, tags: { rotate: '-90' } }))
})

test('a portrait or rotated frame stops the cut before scaling, even in a complete sequence', async t => {
  const work = mkdtempSync(join(tmpdir(), 'reel-'))
  t.after(() => rmSync(work, { recursive: true, force: true }))
  const edit = timeShots(peter, takes, 8)
  const shot = edit.shots[0]
  const dir = join(work, 'footage', shot.key)
  mkdirSync(dir, { recursive: true })
  const jpeg = (width: number, height: number) =>
    sharp({ create: { width, height, channels: 3, background: 'white' } }).jpeg().toBuffer()
  const wide = await jpeg(160, 90), portrait = await jpeg(90, 160)
  for (let i = 0; i < shot.rate * shot.seconds; i++) {
    writeFileSync(join(dir, `${String(i).padStart(4, '0')}.jpg`), i === 3 ? portrait : wide)
  }
  await assert.rejects(cutVideo(edit, work, [1]), /Expected 16:9.*0003\.jpg/)
  writeFileSync(join(dir, '0003.jpg'), await sharp(wide).withMetadata({ orientation: 6 }).toBuffer())
  await assert.rejects(cutVideo(edit, work, [1]), /orientation 6.*0003\.jpg/)
})

test('one- and two-line captions sit centered in the landscape lower third', async () => {
  const longest = peter.shots.flatMap(s => s.pages).sort((a, b) => b.length - a.length)[0]
  for (const text of [longest, 'All children, except one,\ngrow up.']) {
    const { data, info } = await caption('Chapter I', text).raw().toBuffer({ resolveWithObject: true })
    assert.equal(info.width, frame.width)
    assert.equal(info.channels, 4)
    let left = Infinity, right = 0, top = Infinity, bottom = 0
    for (let i = 0; i < data.length; i += info.channels) {
      if (data[i] < 230 || data[i+3] < 200) continue // gold heading and cream lettering
      const pixel = i / info.channels, x = pixel % info.width
      const y = frame.height - info.height + Math.floor(pixel / info.width)
      left = Math.min(left, x)
      right = Math.max(right, x)
      top = Math.min(top, y)
      bottom = Math.max(bottom, y)
    }
    assert.ok(right > left && Math.abs(left + right - frame.width) < 12)
    assert.ok(left > .09 * frame.width && right < .91 * frame.width)
    assert.ok(top > 2 * frame.height / 3 && bottom > top && bottom < .92 * frame.height)
  }
})

test('opening words resolve against the same shelf, including sparse and unnumbered editions', () => {
  for (const [book, visit, first, line] of [
    ['gatsby', 'west', 'In my younger and more\nvulnerable years', 65],
    ['leagues', 'leagues-1-1', 'The year 1866\nwas signalised', 10001],
    ['time-machine', 'time-machine-1-1', 'The Time Traveller\n(for so it will', 10001],
    ['amontillado', 'amontillado-1-1', 'The thousand injuries\nof Fortunato', 10001],
    ['peter-pan', 'peter-pan-1-1', 'All children, except one,\ngrow up.', 10001],
    ['peter-rabbit', 'peter-rabbit-1-1', 'Once upon a time there were four little Rabbits,', 10001],
  ] as const) {
    const { shots } = resolveSheet({ book, shots: [{ visit, pages: [first] }] })
    assert.equal(shots[0].track.cues[shots[0].words[0].passage][0], line)
    assert.doesNotThrow(() => caption(shots[0].heading, first))
  }
})

test('Potter’s three tool-shed excerpts play only the sounds crossed in each reading', () => {
  const rabbit = readSheet('scripts/demoreel/peter-rabbit.json')
  const edit = timeShots(rabbit, takesFor(rabbit), 12)
  const shed = edit.shots.filter(s => s.visit === 'peter-rabbit-1-18')
  assert.deepEqual(shed.map(s => rabbitCues(s).map(c => c.kind)), [
    ['splash', 'splash'], ['splash'], ['knock', 'clay', 'clay'],
  ])
  const plunge = shed[0]
  const words = plunge.words.filter(w => w.word === 'can.' || w.word === 'water')
  for (const [i, cue] of rabbitCues(plunge).entries()) {
    assert.ok(Math.abs(cue.at - plunge.start - words[i].at) < .001)
  }
  assert.equal(edit.shots.length, 18)
  assert.equal(new Set(edit.shots.map(s => s.visit)).size, 15)
  const srt = subtitles(edit)
  assert.match(srt, /Presently Peter sneezed—'Kertyschoo!'/)
  assert.match(srt, /--> 00:01:55,000\nhad bread and milk and blackberries for supper\.\n$/)
})

test('a misquote, wrong visit, ambiguous phrase or skipped opening stops the edit', () => {
  const opening = (pages: string[], visit = 'peter-pan-1-1') =>
    resolveSheet({ book: 'peter-pan', shots: [{ visit, pages }] })
  assert.throws(() => opening(['All children grow up.']), /one match/)
  assert.throws(() => opening(['All children, except one,'], 'peter-pan-3-30'), /one match/)
  assert.throws(() => opening(['the']), /one match/)
  assert.throws(() => opening(['except one, grow up.']), /opening words/)
  assert.throws(() => opening(['All children,', '']), /nonempty/)
})

test('a bad camera, grade or soundtrack fails before recording footage', () => {
  const sheet: Sheet = { book: 'gatsby', shots: [{
    visit: 'west', pages: ['In my younger and more\nvulnerable years'],
  }] }
  const withShot = (options: Partial<Sheet['shots'][number]>) =>
    resolveSheet({ ...sheet, shots: [{ ...sheet.shots[0], ...options }] })
  assert.throws(() => withShot({ camera: [[1, 2, 3, 4, 5, 6, 180]] }), /fov/)
  assert.throws(() => withShot({ gamma: 0 }), /gamma/)
  assert.throws(() => withShot({ music: [['wind', 2, -3]] }), /peak/)
  assert.throws(() => resolveSheet({ ...sheet, overture: JSON.parse('[["missing",3,80]]') }), /Unknown music/)
})

test('cuts fit two minutes on either capture grid, never truncating a spoken line', () => {
  assert.equal(new Set(peter.shots.map(s => s.visit)).size, 18)
  assert.equal(peter.shots.at(-1)!.chapter, 16)
  for (const rate of [8, 24]) {
    const { shots } = timeShots(peter, takes, rate)
    let at = bookend
    for (const cut of shots) {
      assert.ok(cut.seconds >= 5 && cut.seconds <= 10)
      assert.equal(cut.seconds * rate, Math.round(cut.seconds * rate))
      assert.equal(cut.rate, cut.native ? fps : rate)
      assert.ok(cut.lead > 0 && cut.lead + cut.duration < cut.seconds)
      assert.equal(cut.start, at)
      at += cut.seconds
    }
    assert.ok(Math.abs(at + bookend - 120) < 1e-9)
  }
  assert.throws(() => lengths([5, 7], 24), /more material/)
  assert.throws(() => lengths(Array(18).fill(7), 24), /too long/)
  assert.throws(() => lengths([10, ...Array(17).fill(5)], 24), /too long/)
  assert.throws(() => lengths([NaN], 24), /duration/)
  assert.throws(() => lengths([], 7), /divisor/)
})

test('switching a fast shot to native capture leaves every edit and subtitle in place', () => {
  const allAtEight = timeShots({
    ...peter, shots: peter.shots.map(s => ({ ...s, native: false })),
  }, takes, 8)
  const mixed = timeShots(peter, takes, 8)
  assert.ok(mixed.shots.some(cut => cut.rate === fps))
  assert.ok(mixed.shots.some(cut => cut.rate === 8))
  assert.equal(subtitles(mixed), subtitles(allAtEight))
  for (const [i, cut] of mixed.shots.entries()) {
    assert.equal(cut.start, allAtEight.shots[i].start)
    assert.deepEqual(cut.words, allAtEight.shots[i].words)
  }
})

test('word starts drive exact script and chapter positions across caption and paragraph breaks', () => {
  const { shots } = timeShots(peter, takes, 8)
  let crossings = 0
  for (const shot of shots) {
    let previous = -1
    for (const word of shot.words) {
      const point = cursor(shot, word.at)
      assert.deepEqual(point, scriptPosition(shot.track, word.passage, word.from))
      assert.ok(point.characters > previous)
      assert.equal(shot.track.setting(word.passage), shot.setting)
      if (word.passage !== shot.words[0].passage) crossings++
      previous = point.characters
    }
    const last = shot.words.at(-1)!
    assert.deepEqual(cursor(shot, shot.seconds), scriptPosition(shot.track, last.passage, last.to))
  }
  assert.ok(crossings > 0)
  for (const bad of [{ quote: 'Wrong take' }, { starts: [] }, { starts: [0, .3, .2, .4, .5, .6] }]) {
    assert.throws(() => timeShots(peter, [{ ...takes[0], ...bad }, ...takes.slice(1)], 8), /recording/)
  }
})

test('burned captions and SRT cover each take on the same 24 fps grid, leaving the shelf clear', () => {
  const edit = timeShots(peter, takes, 8)
  const srt = subtitles(edit)
  assert.match(srt, /^1\n00:00:05,000 -->/)
  assert.match(srt, /--> 00:01:55,000\nuntil they were as small as stars\.\n$/)
  let count = 0
  for (const cut of edit.shots) {
    let next = 0
    for (const { frame, text, end } of captions(cut)) {
      assert.equal(frame, next)
      assert.ok(frame < end && srt.includes(text))
      assert.doesNotThrow(() => caption(cut.heading, text))
      next = end
      count++
    }
    assert.equal(next, cut.seconds * 24)
  }
  assert.equal(srt.match(/ --> /g)?.length, count)
  assert.throws(() => caption('Chapter I', 'word '.repeat(30)), /Rebreak/)
})
