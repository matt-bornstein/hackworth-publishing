import type { Group } from 'three'
import type { Stage } from '../../world/stage'
import { below } from './below'
import { Score } from './blocking'
import { forest } from './forest'
import { frameStory } from './frame'
import { halls } from './halls'
import { voyage } from './land'
import { london } from './london'
import { museum } from './museum'
import { porcelainToys } from './porcelain-toys'
import { returnToys } from './return-toys'
import { richmondToys } from './richmond-toys'
import { shore } from './shore'
import type { Beat, Visit } from './story'
import { phase, type toy } from './toys'
import { twilightToys } from './twilight-toys'
import { valley } from './valley'
import { valleyToys } from './valley-toys'

const sets = {
  smoking:frameStory, drawing:frameStory, passage:frameStory, dining:frameStory,
  laboratory:frameStory, gate:frameStory, study:frameStory, society:london, railway:london,
  flight:voyage, lawn:valley, ridge:valley, orchard:valley, ruins:valley, well:valley,
  river:valley, arbour:valley, down:valley, overlook:valley, wood:forest, heath:forest,
  portal:halls, hall:halls, cushions:halls, shaft:below, pumps:below, tunnel:below, vault:below,
  palace:museum, fossils:museum, machinery:museum, archive:museum, chemistry:museum,
  antiquities:museum, court:museum, strand:shore, shoal:shore,
} satisfies Record<Visit['venue'],(s:Stage,v:Visit)=>void>

const cabinet = {
  ...richmondToys, ...valleyToys, ...porcelainToys, ...twilightToys, ...returnToys,
} satisfies Record<Beat,ReturnType<typeof toy>>

export function build(s:Stage,v:Visit):void {
  s.music=false
  const script=new Score(s,v)
  sets[v.venue](s,v)
  if(!script.cues.length)throw new Error(`Missing action for ${v.id}`)
}

export function curio(s:Stage,root:Group,v:Visit):{title:string;joke:string} {
  const {title,joke,period,build}=cabinet[v.beat]
  root.name=title
  // A cabinet centimetre leaves clearance under the swan-necked lamp.
  root.scale.setScalar(.0094)
  root.position.y=.001
  const perform=build(root)
  perform(0)
  s.ticks.push(t=>perform(phase(t,period)))
  return {title,joke}
}
