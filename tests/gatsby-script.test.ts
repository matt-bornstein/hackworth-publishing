import assert from 'node:assert/strict'
import { test } from 'node:test'
import { Group, SkinnedMesh, Vector3 } from 'three'
import { settings } from '../src/story/settings'
import { readings } from '../src/story/timeline'
import { actorAt } from '../src/world/acting'
import { buildStage } from '../src/world/production'
import { checkEntrance, localStage } from './stage-environment'

const selection=process.env.GATSBY_VISITS?.split(',')

test('Gatsby: rehearse every direction and intervening phrase, hold and rewind the real rigs',async t=>{
  localStage(t)
  const directions=new Set<string>(), issues:string[]=[]
  let sets=0, samples=0
  for(const [chapter,visits] of settings.entries()) {
    const words=readings[chapter].cues
    // Same character measure as scriptPosition, including the single
    // spaces restored between captions of one paragraph.
    const lines=new Map<number,number>()
    for(const [line,,text] of words)lines.set(line,(lines.get(line)??-1)+text.length+1)
    let total=0
    const offsets=[...lines].map(([line,n])=>({line,n,at:(total+=n)-n}))
    const offset=(p:number)=>{
      const row=offsets.find(({line})=>line===Math.floor(p))!
      return row.at+(p-row.line)*row.n
    }
    const lineAt=(n:number)=>{
      const row=offsets.findLast(({at})=>at<=n)!
      return row.line+(n-row.at)/row.n
    }
    for(const [i,visit] of visits.entries()) {
      if(selection&&!selection.includes(visit.id)&&!selection.includes(String(chapter+1)))continue
      const s=await buildStage(visit)
      try {
        sets++
        assert.ok(s.script&&s.script.cues.length>=3,visit.id)
        const {cues}=s.script
        assert.equal(cues[0][0],visit.line)
        const cut=visits[i+1]?.line
        const times:number[]=[]
        for(const [j,[line,direction]] of cues.entries()){
          assert.ok(lines.has(Math.floor(line))&&(!cut||line<cut),`${visit.id}: ${line}`)
          assert.ok(!j||line>cues[j-1][0])
          assert.ok(!directions.has(direction),direction)
          directions.add(direction)
          const next=cues[j+1]?.[0]??cut
          times.push(line,lineAt((offset(line)+(next?offset(next):total))/2))
        }
        const cast:Group[]=[]
        s.live.traverse(o=>{if(o instanceof Group&&actorAt(o))cast.push(o)})
        s.scene.updateMatrixWorld()
        const original:Vector3[]=[]
        s.live.traverseVisible(o=>{
          if(o instanceof SkinnedMesh&&o.name==='Face')
            original.push(o.skeleton.getBoneByName('eyeL')!.getWorldPosition(new Vector3()))
        })
        checkEntrance(s,original,issues)
        const hands=cast.map(g=>actorAt(g)!.rightHand)
        const pose=()=>cast.flatMap((g,j)=>[Number(g.visible),...g.matrixWorld.elements,...hands[j].matrixWorld.elements])
        const positions:number[][]=[]
        const hidden=new Set<string>()
        for(const p of times){
          s.tick(0,p,offset(p))
          s.scene.updateMatrixWorld()
          // Match the observer, including a hidden car/boat carrying an
          // otherwise visible passenger. Don't lead the reader backstage.
          const mark=s.directions.findLast(d=>d.line<=p)??s.directions[0]
          let visible=mark.anchor.visible
          mark.anchor.traverseAncestors(parent=>{visible&&=parent.visible})
          if(!visible&&!hidden.has(mark.label)) {
            hidden.add(mark.label)
            issues.push(`${visit.id}: hidden guide ${mark.label} at ${p}`)
          }
          const snapshot=pose()
          assert.ok(snapshot.every(Number.isFinite),`${visit.id}: ${p}`)
          positions.push(snapshot)
          samples++
        }
        assert.ok(positions.some(state=>state.some((v,k)=>Math.abs(v-positions[0][k])>.05)),`${visit.id}: no movement`)
        const j=Math.floor(times.length/2), p=times[j]
        for(const dt of [0,4.376]){
          s.tick(dt,p,offset(p))
          s.scene.updateMatrixWorld()
          const actual=pose()
          const drift=actual.findIndex((x,n)=>Math.abs(x-positions[j][n])>1e-6)
          if(drift>=0)issues.push(`${visit.id} drift ${cast[Math.floor(drift/33)].name} at ${p} (${dt})`)
        }
        s.tick(0,times[0]);s.scene.updateMatrixWorld()
        const opening=pose()
        s.tick(2.12,times.at(-1)!)
        s.tick(.763,times[0]);s.scene.updateMatrixWorld()
        const drift=pose().findIndex((x,n)=>Math.abs(x-opening[n])>1e-6)
        if(drift>=0)issues.push(`${visit.id} rewind ${cast[Math.floor(drift/33)].name}`)
      } finally {s.dispose()}
    }
  }
  if(!selection)assert.equal(sets,91)
  t.diagnostic(`${sets} visits; ${directions.size} directions; ${samples} geometry samples plus holds and rewinds`)
  assert.deepEqual(issues,[])
})
