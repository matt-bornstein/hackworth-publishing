import type { Stage } from '../../../world/stage'
import { horse } from './horse'
import type { Animal } from './index'
import { shark, turtle } from './shore'

export function transport(s: Stage, kind: 'horse' | 'shark' | 'turtle'): Animal {
  switch (kind) {
    case 'horse': return horse(s)
    case 'shark': return shark(s)
    case 'turtle': return turtle(s)
  }
}
