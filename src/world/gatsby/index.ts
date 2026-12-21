import { installPortraits } from '../../cast/gatsby/production'
import { settings, type GatsbySetting } from '../../story/settings'
import type { Stage } from '../stage'
import { Play, type Direction, type Scene } from './score'

const chapters = [
  () => import('./eggs'), () => import('./ashes'), () => import('./party'),
  () => import('./city'), () => import('./reunion'), () => import('./memory'),
  () => import('./summer'), () => import('./last'), () => import('./west'),
]

export async function production(v:GatsbySetting,set:Promise<(stage:Stage)=>void>) {
  const chapter=settings.findIndex(list=>list.some(item=>item.id===v.id))
  const [build,{book}]=await Promise.all([set,chapters[chapter]()])
  const direct=(book as Partial<Record<Scene,Direction>>)[v.id]
  if(!direct) throw new Error(`No script for ${v.id}`)
  return (s:Stage)=>{
    const r=new Play(s)
    s.script=r
    // Set builders place the first performers; resolve the appearance for
    // this particular visit before those calls, including any flashbacks.
    installPortraits(s)
    build(s)
    // The late company includes the musician's hands, drivers, witnesses
    // and staff in the wings. Give them their marks before blocking starts.
    s.company.push(()=>{
      direct(r)
      if(!r.cues.length) throw new Error(`No directions for ${v.id}`)
    })
  }
}
