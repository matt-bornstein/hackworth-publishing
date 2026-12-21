import type { BufferGeometry, Color, Group, Material, Matrix4 } from 'three'
import { plant } from '../../../world/botany/growth'

/** Keep repeated features in independently cullable stretches of shore.
 * The distant headland, for example, needn't submit all the trees behind
 * the observer. `plant` preserves the shared colour/depth wind treatment. */
export function patches(parent: Group, shape: BufferGeometry, skin: Material,
  frames: Matrix4[], span: number, colors?: Color[]) {
  const cells = new Map<string,number[]>()
  frames.forEach(({elements:m},i) => {
    const cell = `${Math.floor(m[12]/span)},${Math.floor(m[14]/span)}`
    if (!cells.has(cell)) cells.set(cell,[])
    cells.get(cell)!.push(i)
  })
  for (const indices of cells.values()) {
    const bank = plant(parent,shape,skin,indices.length)
    indices.forEach((index,i) => {
      bank.setMatrixAt(i,frames[index])
      if (colors) bank.setColorAt(i,colors[index])
    })
  }
}
