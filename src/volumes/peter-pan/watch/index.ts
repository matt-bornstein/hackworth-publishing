import type { Direction } from '../direction'
import type { ship } from '../ship'
import { captain } from './captain'
import { machine } from './machine'
import { night } from './night'
import { suit } from './suit'

/** The joinery stays the same. The ship is under very different
 * management on the return to it in the morning. */
export function play(d:Direction,set:ReturnType<typeof ship>) {
  const drive=machine(d.s)
  d.block(()=>{
    set.door(1)
    set.plank(d.chapter===14 && d.start>=59 ? 1:0)
    set.cabin(d.chapter===16 ? 1:0)
    set.wheel(0)
  })
  if(d.chapter===14) return night(d,set,drive)
  if(d.v.beat==='captain') return captain(d,set)
  if(d.v.beat==='suit') return suit(d,set,drive)
  throw new Error(`No watch for ${d.v.id}`)
}
