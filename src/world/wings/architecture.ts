import { pi, signs } from '../../furniture/workshop'
import type { Scheme } from '../interiors/schemes'
import { craft, frame, print } from '../interiors/studio'
import type { Stage } from '../stage'
import { group, half } from '../workshop'
import { paving, runner, soffit, stringing, type Paving } from './finishes'
import { bracket, partition } from './joinery'
import { windows } from './lightwells'
import { crossband, extension, floorPlan, partyWall, passage, rear, reveal, type Bay, type Wing } from './plan'

function finish(q: Scheme): Paving {
  if (['kitchen','cellar','palms','hotel'].includes(q.style)) return 'mosaic'
  if (q.plain || q.style === 'office' || q.style === 'flat') return 'boards'
  return 'basket'
}

export function hall(s: Stage, q: Scheme) {
  const plan = floorPlan(s,q)
  s.bounds = [plan.left.north.outer+.33,plan.right.north.outer-.33,-crossband+.42,rear-.43]
  // Keep the original clearance under the blowing voile and at the threshold.
  s.block(0,-crossband,11.64,1.64)
  if (q.style === 'rose') s.block(0,rear,11.64,1.12)

  const g = group(s.fixed,0,0,passage)
  g.name = 'Entrance bay'
  paving(g,q,11.62,extension,finish(q))
  stringing(g,q,11.62,extension)
  if (!q.plain && !['cellar','palms'].includes(q.style)) runner(g,q,0,0,9.91,1.237)
  soffit(s,q,g,11.62,extension,true)
  return plan
}

function chamber(b: Bay, south: boolean) {
  const { s,q,x,z,width,depth,side,outer } = b
  const g = group(s.fixed,x,0,z)
  const floor = south && (q.style === 'grand' || q.style === 'gothic') ? 'mosaic' : finish(q)
  paving(g,q,width,depth,floor)
  stringing(g,q,width,depth)
  soffit(s,q,g,width,depth)
  windows(b,south)
  const wall = partition(s,q,outer+side*reveal/2,z,-side*half,depth,[],'wing','bare')
  if (q.height > 3.36) {
    craft(wall,'Rail-hung prints',m => {
      const y = Math.min(q.height-.984,2.47)
      for (const k of signs) {
        const u = k*depth*.331
        const image = q.style === 'office' ? k < 0 ? print.certificate : print.bonds :
          q.city === (k > 0) ? print.bridge : print.sound
        frame(m,[u,y,.047],.793,.597,image)
        for (const j of signs) m.rod(q.metal,[u,q.height-.537,.053],[u+j*.341,y+.261,.032],.003)
      }
    })
  }
}

export function returnWall(wing: Wing) {
  const { side, north, south, door, division } = wing
  const { s, q, x, width } = north
  const angle = -side*half
  const entrance = q.plain ? 1.744 : q.gilded ? 2.312 : 2.071
  const main = partition(s,q,side*partyWall,0,angle,2*crossband,
    door ? [{center:door.center*side,width:door.width}] : [],'room')
  partition(s,q,side*partyWall,passage,angle,extension,[{center:0,width:entrance}])
  craft(main,'Entrance bay brackets',m => {
    for (const k of signs) bracket(m,q,side*(passage+k*1.429))
  })
  // A circulation axis leads from the threshold to the window in the
  // further room. Keep the open centre free of posts on both elevations.
  partition(s,q,x,division,pi,width,[{center:0,width:q.plain ? 1.593 : q.gilded ? 2.393 : 1.91}])
  chamber(north,false)
  chamber(south,true)
  return main
}
