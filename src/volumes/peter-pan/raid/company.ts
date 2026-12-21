import { ease, mix, ramp, type Direction, type Performer, type Role } from '../direction'
import { prop } from '../props'
import type { Wood } from './marks'
import { half, outside, PI } from './marks'

// Two yards, not two metres. The first receiver starts at the tree;
// when Cecco joins the line his right heel closes that last interval.
export const interval = 1.8288
export const line = ['cecco','smee','starkey','bill','noodler','giant'] as const
export const station = (i: number) => [interval*(i-2.5),2.58] as const

/** Order of emergence after Curly is not specified. Let the twins take
 * opposite routes, and keep Slightly foremost for the next close-up. */
export const boys = ['curly','nibs','john','twin2','michael','tootles','twin1','slightly'] as const
export type Boy = typeof boys[number]
export const children = [...boys,'wendy'] as const
export type Child = typeof children[number]
export const travelling: Record<Child,Role> = {
  curly:'curly', tootles:'tootles', twin1:'twin1', twin2:'twin2', nibs:'nibs', slightly:'slightly',
  john:'johnIsland', michael:'michaelIsland', wendy:'wendyCloak',
}

// Hook takes Wendy's tree himself. Each of the other seven mouths has
// its own guard in addition to Cecco and the men in the line. The two
// unnamed pairs double as the off-watch sailors on board.
export const pickets = {
  tootles:'sailor', twin1:'sailor2', twin2:'mullins', nibs:'cookson',
  john:'sailor2', michael:'sailor', slightly:'teynte',
} as const
export type Picket = keyof typeof pickets

export function atTree(wood: Wood, id: Child) {
  const tree = wood.trees[id]
  const {x,z} = outside(tree, id==='slightly' ? 1.015 : .899)
  return [x,z,tree.yaw+PI] as const
}

export const shore: Record<Child,[x: number, z: number, yaw: number]> = {
  curly: [4.16,4.04,-1.96], nibs:[4.57,2.04,-1.05], john:[3.38,4.25,-1.89],
  twin2:[3.77,2.62,-.89], michael:[2.62,4.25,-2.21], tootles:[3.49,3.39,-1.66],
  twin1:[2.79,2.51,-.72], slightly:[1.78,3.16,-1.44], wendy:[1.87,4.13,-2.72],
}

export function waiting(d: Direction, wood: Wood) {
  const posts = {} as Record<Picket,Performer>
  for (const id of Object.keys(pickets) as Picket[]) {
    posts[id] = d.actor(pickets[id],...atTree(wood,id))
  }
  return posts
}

// XI:116. The children intended to walk to the ship. Each dropped
// travelling bundle stays by the appropriate shaft after the abduction.
export function bundle(d: Direction, set: Wood, boy: Boy) {
  const tree = set.trees[boy]
  const item = prop(d.s,'satchel')
  item.name = `Lost bindle · ${boy}`
  const cloth = item.getObjectByName('bundle')!
  const down = outside(tree,1.192,.46,.053)
  function drop(f: number) {
    item.position.copy(outside(tree,.563,-.151,1.004)).lerp(down,f)
    item.position.y += .454*f*(1-f)
    item.rotation.set((half-.188)*f,tree.yaw+.794*f,.28*f,'YXZ')
    cloth.rotation.x = -item.rotation.x+.52*f
  }
  drop(1)
  return (a: Performer,p: number,catchAt: number)=>{
    item.visible = a.visible
    if (!a.visible) return
    if (p>=catchAt) {
      drop(ramp(p,catchAt,catchAt+.019))
      a.hand('left',item.position,1-ease(p,catchAt,catchAt+.006),.17)
    }
    else {
      const f = ease(p,catchAt-.018,catchAt)
      const hand = a.at('waist',.16,.184,.116).lerp(outside(tree,.563,-.151,1.004),f)
      item.position.copy(a.hand('left',hand))
      item.rotation.set(mix(.096,0,f),tree.yaw,0,'YXZ')
      cloth.rotation.x = -item.rotation.x
      a.hand('right',a.at('head',-.21,.18,.113),1-f,.54)
    }
  }
}
