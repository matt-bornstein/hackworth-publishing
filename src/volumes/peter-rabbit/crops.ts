import { Color, Vector3, type BufferGeometry, type Group, type InstancedMesh, type Object3D } from 'three'
import { leaves, levels, plant, pose, turn } from '../../world/botany/growth'
import type { Stage } from '../../world/stage'
import { group, random } from '../../world/workshop'
import { blackberries, bush } from './crops/berries'
import { Sprout } from './crops/brush'
import { cabbage, lettuce, lettuceLeaf, onion, parsley, radish } from './crops/salad'
import { bean, cucumber, pod, potato } from './crops/vines'

export type Crop = 'lettuce' | 'bean' | 'radish' | 'parsley' | 'cucumber' | 'cabbage' | 'potato' | 'onion'
  | 'gooseberry' | 'currant' | 'bramble'
type PickedCrop = 'lettuce' | 'bean' | 'radish' | 'parsley' | 'bramble'
type Sow = (kind: Crop, x: number, z: number, scale?: number, yaw?: number) => void

const drawings: Record<Crop, (g: Sprout) => void> = {
  lettuce, bean, radish, parsley, cucumber, cabbage, potato, onion,
  gooseberry: g => bush(g,'gooseberry'),
  currant: g => bush(g,'currant'),
  bramble: g => bush(g,'bramble'),
}
const cuttings: Record<PickedCrop, (g: Sprout) => void> = {
  lettuce: lettuceLeaf, bean: pod, radish: g => radish(g,true), parsley: g => parsley(g,true), bramble: blackberries,
}

// Only the immutable indexed templates persist between visits: three
// habits per species, with the same branching plan at all three distances.
const nursery = new Map<string, BufferGeometry[]>()
const harvest = new Map<PickedCrop, BufferGeometry>()
const libraries = new WeakMap<Stage, Sow>()
const cell = 2.8, capacity = 24

function cultivar(kind: Crop, seed: number) {
  const key = `${kind}:${seed}`
  let stock = nursery.get(key)
  if (!stock) {
    stock = [0,1,2].map(lod => {
      const g = new Sprout(lod,seed,p => kind==='bean'
        ? .091*Math.max(0,Math.hypot(p.x,p.z)-.078) // the hazel pole stays still
        : .022*Math.max(0,p.y-.086)**1.21)
      drawings[kind](g)
      return g.finish(`Kitchen garden · ${kind}`)
    })
    nursery.set(key,stock)
  }
  return stock
}

/** Rooted at y=0; the caller owns the ground, paths, net and collisions.
 * Approximate spread × height in metres at unit scale:
 * lettuce .80 × .45, bean .76 × 2.06, radish .39 × .41, parsley .60 × .46,
 * cucumber .74 × .37, cabbage 1.08 × .77, potato .64 × .62, onion .39 × .60.
 * The berry fans spread along local X. Width × depth × height:
 * gooseberry 1.49 × 1.11 × 1.4, currant 1.51 × 1.40 × 1.44,
 * bramble 1.62 × 1.08 × 1.47. Leave the gooseberry net outside that fan. */
export function crops(s: Stage): Sow {
  const cached = libraries.get(s)
  if (cached) return cached
  const plots = new Map<string, InstancedMesh[]>()
  const finish = leaves()
  const sow: Sow = (kind,x,z,scale=1,yaw) => {
    const rand = random(Math.imul(Math.round(1981*x),8741) ^ Math.imul(Math.round(2749*z),10337))
    const seed = Math.floor(3*rand())
    const cx = Math.round(x/cell)*cell, cz = Math.round(z/cell)*cell
    const key = `${kind}:${seed}:${cx}:${cz}`
    let block = plots.get(key)
    const fan = kind==='gooseberry' || kind==='currant' || kind==='bramble'
    if (!block || block[0].count===capacity) {
      const shapes = cultivar(kind,seed)
      // Instancing keeps the tiers out of workshop.batch. Small spatial
      // batches let a path or a single row come into focus on its own.
      block = levels(s.fixed,cx,cz,fan ? 4.6 : 3.65,18).map((part,lod) => {
        const mesh = plant(part,shapes[lod],finish,capacity)
        mesh.count = 0
        return mesh
      })
      plots.set(key,block)
    }
    const matrix = pose(new Vector3(x-cx,0,z-cz),yaw ?? (fan ? 0 : turn*rand()),0,scale)
    const tint = new Color(0xe8f7ff).lerp(new Color(0xfff4d0),rand()).multiplyScalar(.96+.16*rand())
    for (const mesh of block) {
      mesh.setMatrixAt(mesh.count,matrix)
      mesh.setColorAt(mesh.count++,tint)
      mesh.boundingBox = mesh.boundingSphere = null
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor!.needsUpdate = true
    }
  }
  libraries.set(s,sow)
  return sow
}

/** Rigid in the paw. +Y points from the grip to the bite, broad face +Z.
 * Approximate Y intervals and full X × Z spreads in metres:
 * lettuce  −.024…+.261  .196 × .066     bean    −.020…+.229  .055 × .028
 * radish   −.279…+.240  .223 × .199     parsley −.022…+.210  .171 × .100
 * bramble  −.016…+.127  .126 × .068. The radish greens hang below the paw. */
export function cutting(parent: Object3D, kind: PickedCrop): Group {
  let drawing = harvest.get(kind)
  if (!drawing) {
    const g = new Sprout(0,1)
    cuttings[kind](g)
    drawing = g.finish(`Picked ${kind}`)
    harvest.set(kind,drawing)
  }
  const hand = group(parent)
  hand.name = drawing.name
  plant(hand,drawing,leaves())
  return hand
}
