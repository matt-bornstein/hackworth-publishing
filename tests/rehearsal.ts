import assert from 'node:assert/strict'
import { Bone, Mesh, SkinnedMesh, type Object3D } from 'three'
import type { Book } from '../src/story/books'
import type { Timeline } from '../src/story/score'
import { scriptPosition } from '../src/story/script-position'
import type { Stage } from '../src/world/stage'
import { includedReading } from './reading-fixture'

type Position = ReturnType<typeof scriptPosition>

/** Locate a direction *inside* the spoken passage. Chapter prefix, paragraph
 * ID and character offset are different units. In particular, a numerical
 * midpoint between two Gatsby line IDs may fall on a nonexistent paragraph. */
function coordinates(track: Timeline[number]) {
  const paragraphs = new Map<number, { start: number; size: number }>()
  for (const [line, i, text] of track.cues) {
    const row = paragraphs.get(line)
    if (row) row.size += 1 + text.length
    else paragraphs.set(line, { start: scriptPosition(track, i).characters, size: text.length })
  }
  function position(line: number): Position {
    const id = Math.floor(line)
    const row = paragraphs.get(id)
    assert.ok(row, `no source paragraph at ${line}`)
    return { line, characters: row.start + (line - id) * row.size }
  }
  function midpoint(a: Position, b: Position) {
    const characters = (a.characters + b.characters) / 2
    let lo = 0, hi = track.end
    while (lo + 1 < hi) {
      const i = (lo + hi) >>> 1
      if (scriptPosition(track, i).characters > characters) hi = i
      else lo = i
    }
    const start = scriptPosition(track, lo).characters
    const width = scriptPosition(track, hi).characters - start
    return scriptPosition(track, lo, (characters - start) / width)
  }
  return { position, midpoint }
}

function castPose(s: Stage) {
  const pose = new Map<Object3D, number[]>()
  s.live.traverseVisible(node => {
    if (!(node instanceof SkinnedMesh) || node.name !== 'Face') return
    const root = node.parent!
    // Also catch a stationary passenger who's still sliding away on a
    // vehicle driven by elapsed time instead of the passage.
    pose.set(root, [...root.matrixWorld.elements, ...(node.morphTargetInfluences ?? [])])
    for (const bone of node.skeleton.bones) pose.set(bone, bone.matrix.toArray())
  })
  return pose
}

function checkPose(s: Stage, pose: ReturnType<typeof castPose>, message: string) {
  const current = castPose(s)
  assert.equal(current.size, pose.size, `${s.id} ${message}: changed the visible cast`)
  for (const [node, values] of pose) {
    const at = current.get(node)
    assert.ok(at && values.every((value, i) => Math.abs(value - at[i]) < 1e-5),
      `${s.id} ${message}: ${node.parent?.name} / ${node.name} did not return to its mark`)
  }
}

function sample(s: Stage, points: Position[]) {
  const opening = new Map<Object3D, number[]>()
  let action = false
  function seek(at: Position, dt = 0) {
    s.tick(dt, at.line, at.characters)
    s.scene.updateMatrixWorld()
    s.live.traverseVisible(node => {
      if (!node.matrixWorld.elements.every(Number.isFinite)) assert.fail(`${node.name} at ${at.line}`)
      if (node instanceof Mesh && node.morphTargetInfluences && !node.morphTargetInfluences.every(Number.isFinite)) {
        assert.fail(`invalid expression on ${node.name} at ${at.line}`)
      }
      // Test physical movement with no elapsed time. A change of lighting,
      // blinking or a moving clockwork discovery alone does not qualify.
      if (action || node instanceof SkinnedMesh || node instanceof Bone && node.name.startsWith('eye')) return
      const before = opening.get(node)
      if (at === points[0]) opening.set(node, node.matrix.toArray())
      else if (!before || node.matrix.elements.some((x, i) => Math.abs(x - before[i]) > .05)) action = true
    })
    assert.ok(s.walls.every(rect => rect.every(Number.isFinite)), `invalid footprint at ${at.line}`)
    assert.ok(s.focus.label && s.focus.anchor.matrixWorld.elements.every(Number.isFinite), `lost guide at ${at.line}`)
  }
  seek(points[0])
  const rewind = castPose(s)
  for (const at of points.slice(1)) seek(at)
  assert.ok(action, 'no physical action on the text cursor')
  const held = castPose(s)
  seek(points.at(-1)!, 3)
  checkPose(s, held, 'scene hold')
  seek(points[0])
  checkPose(s, rewind, 'repeat')
}

/** Rehearse every visit in the existing geometry tour. Keep neither a stage
 * nor its skeletons alive after the call. */
export function rehearsalFor(book: Book) {
  const tracks = book.id === 'gatsby' ? book.readings : includedReading(book.id)
  const chapters = tracks.map(coordinates)
  const scripts = new Map<string, string>()
  let actions = 0
  function run(s: Stage) {
    const chapter = book.settings.findIndex(visits => visits.some(v => v.id === s.id))
    const visit = book.settings[chapter].findIndex(v => v.id === s.id)
    const track = tracks[chapter]
    const start = track.changes[visit]
    const end = track.changes[visit + 1] ?? track.end
    const base = 'volume' in s.setting ? (chapter + 1) * 10000 : 0
    const { position, midpoint } = chapters[chapter]
    const cues = s.script?.cues
    assert.ok(cues && cues.length >= 3, `${s.id}: missing action sequence`)
    assert.equal(cues[0][0] + base, track.cues[start][0], `${s.id}: wrong opening paragraph`)
    const signature = JSON.stringify(cues.map(([, text]) => text.trim()))
    assert.ok(!scripts.has(signature), `${s.id}: repeats ${scripts.get(signature)}`)
    const lines = cues.map(([p, text]) => {
      assert.ok(text.trim(), `${s.id}: blank direction at ${p}`)
      return position(base + p)
    })
    lines.push(scriptPosition(track, end - 1, 1))
    const points: Position[] = []
    for (let i = 0; i < cues.length; i++) {
      const at = lines[i], next = lines[i + 1]
      assert.ok(at.line < next.line, `${s.id}: out of order or past the cut at ${at.line}`)
      points.push(at, midpoint(at, next))
    }
    points.push(lines.at(-1)!)
    sample(s, points)
    scripts.set(signature, s.id)
    actions += cues.length
  }
  return { run, get count() { return scripts.size }, get cues() { return actions } }
}
