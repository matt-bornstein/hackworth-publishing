import { binding } from './binding.ts'
import { record } from './record.ts'
import { edition, readEdit, readSheet } from './score.ts'

const [command, source, work, ...selection] = process.argv.slice(2)

function usage(): never {
  throw new Error(`Usage: npm run demoreel -- <command> ...
    list BOOK_ID [VISIT_ID]          list visits or print one visit's exact words
    check SHEET.json                 validate excerpts before recording narration
    plan SHEET.json WORK             show timings from WORK/voice.json
    shelf SHEET.json WORK            capture opening and closing the binding
    scout|record SHEET.json WORK [N ...]   capture all shots or just those numbered
    cut SHEET.json WORK [N ...]      grade, caption and encode the selected takes
    finish SHEET.json WORK           add the shelf, mix the sound and write MP4 + SRT`)
}

if (!source) usage()
if (command === 'list') {
  const { book, readings } = edition(source)
  const visit = work
  if (visit && !book.settings.flat().some(scene => scene.id === visit)) throw new Error(`Unknown visit: ${visit}`)
  book.settings.forEach((scenes, chapter) => {
    const { cues, changes } = readings[chapter]
    scenes.forEach((scene, i) => {
      if (!visit) console.log(`${scene.id}\t${book.chapters[chapter].title} · ${scene.title}`)
      else if (scene.id === visit) console.log(cues.slice(changes[i], changes[i + 1]).map(c => c[2]).join('\n'))
    })
  })
} else if (command === 'check') {
  const { title, shots } = readSheet(source)
  const { caption } = await import('./captions.ts')
  for (const shot of shots) for (const text of shot.pages) caption(shot.heading, text)
  console.log(`${title}: ${shots.length} excerpts in ${new Set(shots.map(s => s.visit)).size} visits`)
} else if (!work) {
  usage()
} else if (command === 'shelf') {
  await binding(readSheet(source), work)
} else if (command === 'plan') {
  const edit = readEdit(source, work)
  const { captions } = await import('./captions.ts')
  console.log(`${edit.title} · ${edit.author} · ${edit.rate} fps default`)
  for (const shot of edit.shots) {
    if (captions(shot).some(p => p.end - p.frame < 20)) {
      console.warn(`Check ${shot.key}: a caption is visible for less than 20 frames`)
    }
    console.log(`${shot.key}  ${shot.start.toFixed(2)}s +${shot.seconds.toFixed(2)}s  ${shot.rate} fps  ${shot.visit}  ${shot.quote}`)
  }
} else if (command === 'finish') {
  const { finish } = await import('./video.ts')
  await finish(readEdit(source, work), work)
} else if (command === 'scout' || command === 'record' || command === 'cut') {
  const edit = readEdit(source, work)
  const selected = selection.map(Number)
  if (selected.some(n => !Number.isInteger(n) || n < 1 || n > edit.shots.length)) {
    throw new Error(`Choose shot numbers between 1 and ${edit.shots.length}`)
  }
  if (command === 'cut') {
    const { cutVideo } = await import('./video.ts')
    await cutVideo(edit, work, selected)
  } else {
    await record(edit, work, selected, command === 'scout')
  }
} else {
  usage()
}
