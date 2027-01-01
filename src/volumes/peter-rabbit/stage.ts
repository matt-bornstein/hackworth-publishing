import type { Stage } from '../../world/stage'
import { curio } from './curios'
import { rehearse } from './play'
import type { Visit } from './story'
import { watercolour } from './watercolour'

async function company(v: Visit) {
  switch (v.venue) {
    case 'fir': case 'village': case 'lane': return (await import('./wood')).wood
    case 'garden': case 'shed': return (await import('./garden')).garden
    case 'warren': return (await import('./warren')).warren
  }
}

export async function forVisit(v: Visit) {
  const set = await company(v)
  return {
    curio,
    build(s: Stage, visit: Visit) {
      rehearse(s, visit, set)
      watercolour(s)
    },
  }
}
