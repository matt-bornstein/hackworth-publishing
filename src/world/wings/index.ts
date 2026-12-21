import type { Stage } from '../stage'
import { business } from './business'
import { cafes } from './cafes'
import { eastEgg, westEgg, wilsons } from './houses'
import { library, stateRooms } from './mansion'
import type { Wing } from './plan'
import { city, louisville, plaza, shirts } from './suites'

export function dressWings(s: Stage, { left, right }: { left: Wing; right: Wing }) {
  switch (left.north.q.style) {
    case 'cellar':
    case 'club':
    case 'palms': return cafes(s,left,right)
    case 'office': return business(s,left,right)
    case 'grand': return stateRooms(s,left,right)
    case 'gothic': return library(s,left,right)
    case 'rose': return eastEgg(s,left,right)
    case 'cottage':
    case 'kitchen': return westEgg(s,left,right)
    case 'worn': return wilsons(s,left,right)
    case 'flat':
    case 'moderne': return city(s,left,right)
    case 'bridal': return louisville(s,left,right)
    case 'boudoir': return shirts(s,left,right)
    case 'hotel': return plaza(s,left,right)
  }
}
