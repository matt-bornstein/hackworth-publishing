import { refine, type Surface } from './refine.ts'

// Source arrays are structured clones, so an actor can keep using the GLB
// while we work. Transfer the much larger refined buffers back without copying.
globalThis.onmessage = ({ data }: MessageEvent<Surface[]>) => {
  const parts = data.map(refine)
  const transfer: Transferable[] = []
  for (const { indices, position, normal, skinIndex, skinWeight, uv, color, morphs } of parts) {
    transfer.push(indices.buffer, position.buffer, normal.buffer, skinIndex.buffer, skinWeight.buffer, color.buffer)
    if (uv) transfer.push(uv.buffer)
    for (const shape of morphs) transfer.push(shape.position.buffer, shape.normal.buffer)
  }
  globalThis.postMessage(parts, { transfer })
}
