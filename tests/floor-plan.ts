import type { Stage } from '../src/world/stage'
import { walkable } from '../src/world/movement'

// Sample the same ground the observer can walk on. Count only the connected
// component of the entrance; a courtyard sealed behind a wall doesn't count.
export function floorPlan(s: Stage, step = .2) {
  const [left,right,back,front] = s.bounds
  const [x,z] = s.start
  const column = Math.floor((x-left)/step), row = Math.floor((z-back)/step)
  const x0 = x-column*step, z0 = z-row*step
  const cols = Math.floor((right-x0)/step)+1, rows = Math.floor((front-z0)/step)+1
  const cells = new Uint8Array(cols*rows)
  const queue = new Uint32Array(cells.length)
  let count = 0
  function visit(j: number, k: number) {
    if (j<0 || j>=cols || k<0 || k>=rows) return
    const i = k*cols+j
    if (cells[i]) return
    cells[i] = 1
    if (!walkable(x0+j*step,z0+k*step,s.bounds,s.walls)) return
    cells[i] = 2
    queue[count++] = i
  }
  visit(column,row)
  for (let i=0; i<count; i++) {
    const j = queue[i]%cols, k = Math.floor(queue[i]/cols)
    visit(j-1,k)
    visit(j+1,k)
    visit(j,k-1)
    visit(j,k+1)
  }
  return {
    area: Math.round(count*step*step*100)/100,
    reaches(u: number, v: number, radius = .3) {
      const minJ = Math.max(0,Math.ceil((u-radius-x0)/step))
      const maxJ = Math.min(cols-1,Math.floor((u+radius-x0)/step))
      const minK = Math.max(0,Math.ceil((v-radius-z0)/step))
      const maxK = Math.min(rows-1,Math.floor((v+radius-z0)/step))
      for (let k=minK; k<=maxK; k++) for (let j=minJ; j<=maxJ; j++) {
        if (cells[k*cols+j] === 2 && Math.hypot(x0+j*step-u,z0+k*step-v) <= radius) return true
      }
      return false
    },
  }
}
