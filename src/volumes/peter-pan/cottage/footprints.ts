import type { Object3D } from 'three'
import type { Rect, Stage } from '../../../world/stage'

const { abs, ceil, min } = Math

/**
 * A wall can be lying flat in a pile, the top of a door can swing across
 * the route and even the floor can cease to be floor (XIII). Work in the
 * current joint's axes, including any roll the carriers give the house.
 * Split oblique timbers so a single diagonal doesn't close the doorway.
 */
export function footprints(s: Stage) {
  const boxes: Rect[] = []
  let count = 0

  function box(node: Object3D, x: number, y: number, z: number, w: number, h: number, d: number) {
    for (let p: Object3D | null = node; p; p = p.parent) if (!p.visible) return
    node.updateWorldMatrix(true, false)
    const e = node.matrixWorld.elements
    const strips = (i: number, size: number) => Math.max(1, ceil(min(abs(e[i]), abs(e[i + 2])) * size / .087))
    const nx = strips(0, w), ny = strips(4, h), nz = strips(8, d)
    const a = w / nx, b = h / ny, c = d / nz
    const radius = (i: number) => .5 * (a * abs(e[i]) + b * abs(e[i + 4]) + c * abs(e[i + 8]))
    const rx = radius(0), ry = radius(1), rz = radius(2)
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) {
      const u = x + a * (i + .5 - nx / 2), v = y + b * (j + .5 - ny / 2), t = z + c * (k + .5 - nz / 2)
      const cx = e[0] * u + e[4] * v + e[8] * t + e[12]
      const cz = e[2] * u + e[6] * v + e[10] * t + e[14]
      const cy = e[1] * u + e[5] * v + e[9] * t + e[13] - s.heightAt(cx, cz)
      if (cy - ry > 1.82 || cy + ry < .045) continue
      if (count === boxes.length) {
        const r: Rect = [0, 0, 0, 0]
        boxes.push(r)
        s.walls.push(r)
      }
      const r = boxes[count++]
      r[0] = cx - rx
      r[1] = cx + rx
      r[2] = cz - rz
      r[3] = cz + rz
    }
  }

  // Only our own entries can go. The forest and the actors have their own
  // moving obstacles, and the hideaway must retain its exact Rect reference.
  function finish() {
    while (boxes.length > count) {
      const i = s.walls.lastIndexOf(boxes.pop()!)
      if (i !== -1) s.walls.splice(i, 1)
    }
    count = 0
  }
  return { box, finish }
}

export type Block = ReturnType<typeof footprints>['box']
