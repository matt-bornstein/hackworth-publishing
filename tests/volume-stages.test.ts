import assert from 'node:assert/strict'
import { statSync } from 'node:fs'
import { test } from 'node:test'
import { volumes } from '../src/volumes/library'
import { rewindPerformance } from './peter-pan-continuity'
import { rehearsalFor } from './rehearsal'
import { localStage } from './stage-environment'
import { tour } from './tour'

const subset = process.env.VOLUME_SCENES?.split(',')
const selected = volumes.map(({id,book})=>({
  id, book,
  visits:book.settings.flat().filter(v=>!subset || subset.includes(id) || subset.includes(v.id)),
})).filter(group=>group.visits.length)
assert.ok(selected.length,'No matching books or scene IDs')

for (const {id,book,visits} of selected) {
  test(`${id}: rehearse every visit, follow its guide and find its working miniature`,async t=>{
    const {files}=localStage(t)
    const scripts = rehearsalFor(book)
    const issues: string[]=[]
    const areas: number[]=[], triangles: number[]=[]
    const titles=new Set<string>(), jokes=new Set<string>()
    let actors=0, spots=0
    for (const visit of visits) {
      try {
        assert.ok('volume' in visit && visit.volume===id)
        const report=await tour(visit,issues,s=>{
          scripts.run(s)
          if (id==='peter-pan' || id==='peter-rabbit') rewindPerformance(s)
        })
        areas.push(report.area)
        triangles.push(report.triangles)
        actors+=report.actors
        if (report.spot) spots++
        titles.add(report.title)
        jokes.add(report.joke)
        if (process.env.SCENE_BUDGET?.split(',').includes(visit.id)) {
          t.diagnostic(`${visit.id}: ${report.area} m², ${JSON.stringify(report.cost)}`)
        }
      } catch (e) {
        issues.push(`${visit.id}: ${e instanceof Error ? e.message : e}`)
      }
    }
    for (const file of files) assert.ok(statSync(file).size>0,file)
    const range=(values: number[])=>`${Math.min(...values)}–${Math.max(...values)}`
    const total=(values: number[])=>values.reduce((sum,n)=>sum+n,0)
    t.diagnostic(`${visits.length} visits, ${spots} spotlight paths, ${actors} rigged actor appearances`)
    t.diagnostic(`${range(areas)} m² connected, ${range(triangles)} triangles at desktop entrances`)
    t.diagnostic(`Across all selected entrances: ${total(areas).toFixed(2)} m², ${total(triangles)} triangles`)
    t.diagnostic(`${scripts.count} scripts, ${scripts.cues} action cues`)
    assert.deepEqual(issues,[])
    assert.equal(titles.size,visits.length)
    assert.equal(jokes.size,visits.length)
    assert.equal(scripts.count,visits.length)
  })
}
