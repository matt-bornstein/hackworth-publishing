import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { parseHTML } from 'linkedom'
import { Box3, Group, Mesh, PerspectiveCamera, Vector3 } from 'three'
import { settings, type Setting } from '../src/story/settings'
import { volumes } from '../src/volumes/library'
import { curioFor } from '../src/world/curios'
import { stand, tableHeight } from '../src/world/curios/stands'
import { canSeeCurio, showCurio } from '../src/world/discovery'
import { walkable } from '../src/world/movement'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

test('a marginal note is only legible up close, on screen and with a clear sightline', () => {
  const { document } = parseHTML('<aside hidden><strong></strong><span></span></aside>')
  const panel = document.querySelector('aside')!
  const stage = new Stage(settings[0][0])
  stage.hideaway(-4,2,0)
  stage.discovery = { title:'Clockwork', joke:'A second hand.', model:new Group() }
  const camera = new PerspectiveCamera(59,1.6,.04,420)
  function face(z: number, targetZ: number) {
    camera.position.set(-4,1.588,z)
    camera.lookAt(-4,1.14,targetZ)
    camera.updateMatrixWorld()
    showCurio(panel,stage,camera)
  }
  face(8,2)
  assert.ok(panel.hidden && !panel.textContent)
  face(4,8)
  assert.ok(panel.hidden)
  face(4,2)
  assert.equal(panel.hidden,false)
  assert.equal(panel.querySelector('strong')!.textContent,stage.discovery.title)
  assert.equal(panel.querySelector('span')!.textContent,stage.discovery.joke)
  stage.block(-4,3,8,.07)
  assert.equal(canSeeCurio(stage,camera),false)
  face(4,2)
  assert.ok(panel.hidden && !panel.textContent)
  face(2.9,2)
  assert.equal(panel.hidden,false)
  showCurio(panel)
  assert.ok(panel.hidden && !panel.textContent)
  assert.throws(()=>stage.hideaway(1,1),/Duplicate/)
  stage.dispose()
})

test('each style of support is grounded, readable and contained by its collision footprint', async t => {
  localStage(t)
  const gatsby = settings.flat().filter(v=>['west','lift','coast','tea'].includes(v.id))
  const variants = new Map<string,Setting>()
  const styles = new Set<string>()
  for (const { book } of volumes) for (const v of book.settings.flat()) {
    assert.ok('volume' in v)
    styles.add(v.stand)
    variants.set(`${v.volume}:${v.stand}`,v)
  }
  assert.deepEqual([...styles].sort(),['crate','desk','ebony','lattice','stone','trunk'])
  for (const v of [...gatsby,...variants.values()]) {
    const s = new Stage(v)
    s.inside = v.id==='tea'
    s.hideaway(0,0)
    stand(s,s.secret!,'Test')
    await s.prepare()
    s.scene.updateMatrixWorld()
    const bounds = new Box3()
    let vertices = 0, plaque = false
    s.fixed.traverseVisible(object=>{
      if (!(object instanceof Mesh) || object.material.transparent) return
      bounds.expandByObject(object,true)
      vertices += object.geometry.attributes.position.count
      if (object.material.map?.name === 'Engraved title') plaque = true
    })
    const dimensions = bounds.getSize(new Vector3())
    assert.ok(plaque && vertices>4500)
    assert.ok(Math.abs(bounds.min.y) < .003 && bounds.max.y > tableHeight)
    assert.ok(dimensions.x<=.9 && dimensions.z<=.8 && dimensions.y<1.65)
    s.dispose()
  }
})

test('an angled stand keeps solid corners without hiding its own miniature', () => {
  const s = new Stage(settings[0][0])
  s.hideaway(0,0,Math.PI/4)
  s.discovery = { title:'The dial', joke:'Clockwise.', model:new Group() }
  const camera = new PerspectiveCamera(59,1.6,.04,420)
  camera.position.set(1,1.588,1)
  camera.lookAt(0,1.14,0)
  camera.updateMatrixWorld()
  assert.ok(!walkable(0,.61,s.bounds,s.walls))
  assert.ok(canSeeCurio(s,camera))
  s.block(.8,.8,.06,.17)
  assert.ok(!canSeeCurio(s,camera))
  s.dispose()
})

test('every return visit has its own articulated miniature and punch line', async t => {
  localStage(t)
  const titles = new Map<string,string>(), jokes = new Map<string,string>()
  const mechanisms = new Map<string,string>()
  const clockworks = new Set(['amontillado', 'peter-pan', 'peter-rabbit'])
  const issues: string[] = []
  const filter = process.env.VOLUME_SCENES?.split(',')
  const extra = volumes.flatMap(({id,book})=>book.settings.flat().filter(v=>
    !filter || filter.includes(id) || filter.includes(v.id)))
  for (const visit of [...settings.flat(),...extra]) {
    const s = new Stage(visit)
    try {
      s.hideaway(0,0)
      const build = await curioFor(visit)
      build(s)
      const { model, title, joke } = s.discovery!
      for (const [text,seen] of [[title,titles],[joke,jokes]] as const) {
        const key = text.trim().toLowerCase()
        if (!key || seen.has(key)) issues.push(`${s.id}: missing or repeated copy (${seen.get(key)}): ${text}`)
        seen.set(key,s.id)
      }
      assert.equal(model.position.y,tableHeight)
      const parts: Mesh[] = []
      model.updateMatrixWorld()
      model.traverse(obj=>{ if (obj instanceof Mesh) parts.push(obj) })
      const initial = parts.map(part=>part.matrixWorld.clone())
      let moved = false
      const bounds = new Box3()
      for (const time of [0,.73,1.91,3.45,5.27,8.41]) {
        s.tick(time-s.elapsed,visit.line)
        model.updateMatrixWorld()
        moved ||= parts.some((part,i)=>!part.matrixWorld.equals(initial[i]))
        bounds.expandByObject(model,true)
      }
      if (!moved) issues.push(`${s.id}: no motion`)
      const { x,y,z } = bounds.getSize(new Vector3())
      if (![x,y,z].every(n=>Number.isFinite(n) && n>.05 && n<1.05)) {
        issues.push(`${s.id}: invalid scale: ${x},${y},${z}`)
      }
      if ('volume' in visit && clockworks.has(visit.volume)) {
        // A new plaque or paint job on the same model is not a new surprise.
        const shape = createHash('sha256')
        for (const part of parts) shape.update(part.geometry.attributes.position.array)
        const signature = shape.digest('hex')
        if (mechanisms.has(signature)) issues.push(`${s.id}: model repeated from ${mechanisms.get(signature)}`)
        mechanisms.set(signature, s.id)
        const [left,right,back,front] = s.secret!.footprint
        if (bounds.min.x < left || bounds.max.x > right || bounds.min.z < back || bounds.max.z > front ||
            Math.abs(bounds.min.y - tableHeight) > .005) issues.push(`${s.id}: motion outside the stand`)
      }
    } finally {
      s.dispose()
    }
  }
  assert.deepEqual(issues,[])
  assert.equal(mechanisms.size,extra.filter(v=>'volume' in v && clockworks.has(v.volume)).length)
  if (!filter) {
    assert.equal(mechanisms.size, 9+193+20)
    assert.equal(titles.size, 681)
  }
  assert.equal(jokes.size, titles.size)
  t.diagnostic(`${titles.size} unique moving discoveries across the selected books`)
})
