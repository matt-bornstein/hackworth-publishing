import type { Object3D } from 'three'
import { brass, ebony, gilt, paint } from '../../furniture/finishes'
import { oval, pi, radial, signs } from '../../furniture/workshop'
import { actor, alternate, type Cue } from '../acting'
import { craft, fabric, velvet } from '../interiors/studio'
import type { Point, Stage } from '../stage'
import { disposeScenery } from '../workshop'

type Hat = 'page' | 'linen' | 'visor' | 'cloche' | 'boater'
type Wardrobe = {
  prop?: 'drink' | 'book' | 'letter' | 'suitcase'
  hat?: Hat
  delay?: number
}

/** Hats follow the performer's head joint, not an upright proxy, even as
 * the actor sits down or turns. No changes to the shared actor template. */
function millinery(head: Object3D, kind: Hat) {
  const linen = fabric(0xfff3db)
  const felt = velvet(kind === 'page' ? 0x482333 : 0x64464a)
  return craft(head, 'Millinery · ' + kind, m => {
    if (kind === 'linen') {
      m.turn(linen,[0,.133,-.016],[[0,.093],[.029,.109],[.056,.093],[.067,.066],[.073,0]],28,1.09)
      m.patch(linen,72,5,(u,v)=>{
        const a = 2*pi*u
        const r = .108 + .018*v + .009*Math.cos(a*18)*v
        return [r*Math.sin(a),.148+.069*v+.008*Math.cos(18*a),1.11*r*Math.cos(a)-.019,.921+.076*Math.cos(18*a)]
      },true)
      for (const k of signs) m.bead(linen,[k*.036,.144,-.132],[.043,.022,.021],11,6)
      return
    }
    const radius = kind === 'cloche' ? .111 : .09
    const band = kind === 'page' ? brass : kind === 'visor' ? velvet(0x2b4438) : felt
    const crown = kind === 'boater' ? fabric(0xeebd70) : felt
    const r = radius+.007
    const z = kind === 'cloche' ? -.012 : 0
    m.at([0,.094,z],[.052,0,0],()=>{
      if (kind !== 'visor') {
        m.turn(crown,[0,0,0],[[0,r],[.018,r],[.094,r+.003],[.102,r],[.105,r-.012],[.103,.024],[.103,0]],32,1.201)
      }
      m.turn(band,[0,0,0],[[.004,r+.002],[.026,r+.003]],32,1.206,false)
      if (kind === 'boater' || kind === 'cloche') {
        m.turn(crown,[0,0,0],[[-.006,r],[0,r+.061],[.007,r+.062],[.012,r]],36,1.122)
        m.at([-.098,.041,.069],[0,-.63,0],() => {
          if (kind === 'boater') m.block(band,[0,0,0],[.064,.017,.01],.004)
          else radial(7,a=>m.bead(fabric(0xe9bea6),[.016*Math.sin(a),.016*Math.cos(a),.014],[.011,.013,.009]))
        })
      } else {
        const brim = kind === 'visor' ? paint('prism',0x387563) : ebony
        m.at([0,-.003,.113],[.165,0,0],()=>{
          m.mould(brim,[0,0,0],[[0,oval(.161,.116,.048)],[.006,oval(.158,.114,.046)]])
        })
        for (const k of signs) m.bead(gilt,[k*r,.019,.026],.008)
        if (kind === 'page') {
          m.turn(brass,[0,0,0],[[.081,r+.004],[.09,r+.004]],32,1.207,false)
          m.bead(gilt,[0,.054,.12],[.018,.023,.007],12,7)
        }
      }
    })
  })
}

export type Extra = 'guest' | 'lady' | 'daisy'
export function supporting(
  s: Stage, role: Extra, name: string, color: string, at: Point, toward: Point | number,
  cue: Cue, options: Wardrobe = {},
) {
  s.company.push(() => {
    const { hat, prop, delay = Math.abs(2.317*at[0] + .63*at[1]) % 11 } = options
    actor(s,role,...at,toward,cue,{
      color,name,prop,delay,
      fit: hat ? person => {
        const cap = millinery(person.root.getObjectByName('head')!,hat)
        s.cleanup.push(() => disposeScenery(cap))
      } : undefined,
    })
  })
}

export function seated(offset = 0): Cue {
  return alternate(offset, 'sitTalk', 'sit')
}
