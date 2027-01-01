import type { Stage } from '../../../world/stage'
import { half, PI, type XYZ } from '../../../world/workshop'
import type { Play } from '../play'
import { shed } from '../shed'
import type { Beat, Visit } from '../story'
import { lantern } from '../wood/lantern'
import { abandoned, dropped, netting, plantings, rake, shoes } from './chase'
import { dash, hoe, scarecrow } from './escape'
import { cucumberFrame, spadeHandle, wheelbarrow } from './gear'
import { grounds } from './grounds'
import { damp, door, whiteCat } from './lost'
import { feast, gate } from './lunch'
import { gooseberries } from './net'
import { orchard } from './orchard'
import { pond } from './pond'
import { verge } from './verge'
import { walls } from './walls'

type Outside = Exclude<Beat, 'family'|'warning'|'baker'|'berries'|'home'|'sand'|'tea'|'supper'|'can'>
type Placement = [discovery: [x:number,z:number,yaw:number], glass: XYZ, aim: XYZ]
const placements: Record<Outside, Placement> = {
  gate:      [[-16.1,-17.6,.4],    [1.36,3.4,-16.32],   [-.5,.78,-17.45]],
  feast:     [[-17.9,-11.77,0],    [-4.68,3.21,-7.73],  [-6.34,.82,-10.34]],
  rake:      [[-18.35,10,half],    [-8.06,3.77,-8.99],  [-10.9,1,-5.54]],
  shoes:     [[-13.52,-17.15,0],   [-10.41,3.69,-6.89], [-8.16,.91,-4.6]],
  net:       [[-18.84,19.69,PI],   [-7.11,3.25,1.17],   [-10.33,.66,1.79]],
  rest:      [[.2,19.32,PI],       [-.79,3.19,14.1],    [-1.91,.64,12]],
  door:      [[16.98,18.45,PI],    [16.66,3.44,8.87],   [17.72,.79,9.94]],
  pond:      [[16.75,-10.33,-half],[7.64,3.19,2.75],    [11.61,.63,3.21]],
  hoe:       [[7.6,-17.59,0],      [3.86,3.49,5.42],    [1.75,1,3.5]],
  dash:      [[15.09,8.46,0],      [-1.5,3.68,4.95],    [0,1.4,3.3]],
  scarecrow: [[6.29,17.53,-half],  [-7.15,3.87,-6.06],  [-4.84,2.21,-6.21]],
}

/** A return is a new performance, not a different floor plan. From the
 * far side of the pond the reader can still get back to the shed window,
 * find the empty coat and see where each shoe came to rest. */
export function garden(s:Stage,v:Visit):Play {
  grounds(s)
  const key=walls(s)
  verge(s)
  orchard(s)
  const shoal=pond(s)
  s.script!.details.push(t=>shoal(t))
  const cart=wheelbarrow(s)
  cucumberFrame(s)
  spadeHandle(s)
  plantings(s,v)
  const net=gooseberries(s)
  if (v.start>14 && v.start<30) dropped(s)
  if (v.start>17 && v.start<30) abandoned(s,net)
  const inside=shed(s,v)
  if (inside) {
    s.hideaway(-15.99,18.81,PI)
    return inside
  }
  const beat=v.beat
  if (!Object.hasOwn(placements,beat)) throw new Error(`No garden plan at ${v.id}`)
  const [nook,bulb,aim]=placements[beat as Outside]
  s.hideaway(...nook)
  lantern(s,`Kitchen garden · ${v.title}`,bulb,aim)
  switch (beat) {
    case 'gate': return gate(s,v)
    case 'feast': return feast(s,v)
    case 'rake': return rake(s,v)
    case 'shoes': return shoes(s,v)
    case 'net': return netting(s,v,net)
    case 'rest': return damp(s,v)
    case 'door': return door(s,v,key)
    case 'pond': return whiteCat(s,v)
    case 'hoe': return hoe(s,v,cart)
    case 'dash': return dash(s,v,cart)
    case 'scarecrow': return scarecrow(s,v)
    default: throw new Error(`No garden performance at ${v.id}`)
  }
}
