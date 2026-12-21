import { Color, type MeshStandardMaterial } from 'three'
import { paint } from '../../../furniture/finishes'
import { stock, type Stock } from '../materials'
import { mix } from '../phrasing'

// Keep the workshop's metre UVs and vertex shading. The actual finish on
// each casting is the same scanned material as the surrounding catacomb.
export const dye = (color = 0xffffff) => paint('satin', color)
export const plain = dye()

export function finishes() {
  const changes: ((years: number) => void)[] = []
  function weather(kind: Stock, span: number, start: number, end: number, patina: number) {
    const face = stock(kind, 0xffffff, span, start).clone()
    face.vertexColors = true
    const compile = face.onBeforeCompile.bind(face)
    const wet = { value: start }, old = new Color(patina)
    // Keep one uniform per finish, including if entering directly after the
    // ellipsis, before Three has compiled any of the materials.
    face.onBeforeCompile = (shader, renderer) => {
      compile(shader, renderer)
      shader.uniforms.stockWet = wet
    }
    changes.push(years => {
      face.color.setRGB(1, 1, 1).lerp(old, years)
      wet.value = face.userData.wet = mix(start, end, years)
      face.roughness = 1 - .14 * wet.value
    })
    return face
  }

  const bones = new Map<MeshStandardMaterial, MeshStandardMaterial>()
  function cortex(source: MeshStandardMaterial) {
    let local = bones.get(source)
    if (local) return local
    const m = source.clone(), fresh = m.color.clone(), aged = fresh.clone().multiply(new Color(0xaea488))
    const rough = m.roughness
    changes.push(years => {
      m.color.lerpColors(fresh, aged, years)
      m.roughness = rough - years * .16
    })
    bones.set(source, m)
    return m
  }

  return {
    iron: weather('iron', .34, .14, .73, 0xb0744a),
    stone: weather('limestone', .91, .18, .95, 0x96947a),
    mortar: weather('plaster', .52, .52, .84, 0x9e9b7e),
    wood: weather('timber', .73, .21, .78, 0x8f8266),
    cortex,
    age(years: number) { for (const apply of changes) apply(years) },
  }
}

export type Finishes = ReturnType<typeof finishes>
