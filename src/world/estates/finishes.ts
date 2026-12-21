import * as T from 'three'
import { material, texture } from '../workshop'

// Colour, carved shadows and wear live on the vertices, so all the cut stone
// (including mouldings and statuary) can share one draw. Texture UVs are metres
// except on the four relief registers, leaf cutouts and window paintings.
type Skin = 'ashlar' | 'brick' | 'cut' | 'marble' | 'slate' | 'chalk' | 'timber' | 'bronze' |
  'gilt' | 'relief' | 'ivy' | 'fabric' | 'room' | 'night' | 'glass' | 'lamp'
export type Paint = { skin: Skin, color: T.Color, tile: number }
export const paint = (skin: Skin, hex = 0xffffff, tile = 1, gain = 1): Paint =>
  ({ skin, color: new T.Color(hex).multiplyScalar(gain), tile })

export const ashlar = paint('ashlar', 0xfffdfa, 3.05, 1.13)
export const brick = paint('brick', 0xffc5bb, 1.17, 1.86)
export const limestone = paint('cut', 0xe3d2b3, 1.64)
export const buff = paint('cut', 0xbaa689, 1.64)
export const ivory = paint('cut', 0xfff4de, 1.8)
export const marble = paint('marble', 0xfffbf9, 2.5)
export const slate = paint('slate', 0x70869e, 4.75)
export const chalk = paint('chalk', 0xfffcf2, 1.92)
export const wood = paint('timber', 0x975022, 1.65)
export const verdigris = paint('bronze', 0x50857d, .52)
export const iron = paint('bronze', 0x443b36, .45)
export const brass = paint('gilt', 0xdca758)
export const glass = paint('glass', 0xbed8f2)
export const ivy = paint('ivy')

export function finish(skin: Skin) {
  return material(`estate:${skin}`, () => {
    const shared = { name: `Estate · ${skin}`, vertexColors: true }
    if (skin === 'night' || skin === 'lamp') return new T.MeshBasicMaterial({
      ...shared, map: skin === 'night' ? texture('estate-panes') : null,
    })
    const pbr = (map?: string, relief = .55, normal = map) => new T.MeshStandardMaterial({
      ...shared, map: map ? texture(map) : null, roughness: .74,
      normalMap: normal && relief ? texture(`${normal}-n`, true) : null,
      normalScale: new T.Vector2(relief, relief),
    })
    switch (skin) {
      case 'ashlar': return pbr('stone', .81)
      case 'brick': return pbr('brick', .78)
      case 'slate': return Object.assign(pbr('slate', .86), { roughness: .53 })
      case 'cut': return Object.assign(pbr('plaster', .41), { color: new T.Color(2.14, 2.13, 2.18) })
      case 'marble': return Object.assign(pbr('marble', .38), { roughness: .38, color: new T.Color(1.94, 2.35, 3.5) })
      // Chalking and peeled paint over the credited weathered plank siding scan.
      case 'chalk': return Object.assign(pbr('estate-chalk', .51, 'weathered'), { color: new T.Color(1.32, 1.35, 1.53) })
      case 'timber': return Object.assign(pbr('weathered', .58), { color: new T.Color(10.4, 13.2, 16.6), roughness: .54 })
      case 'relief': return Object.assign(pbr('estate-frieze', .82), { color: new T.Color(1.35, 1.4, 1.48) })
      case 'bronze': return Object.assign(pbr('plaster', .32, 'metal'), { color: new T.Color(2, 2, 2), metalness: .54, roughness: .4 })
      case 'gilt': return Object.assign(pbr(undefined, .13, 'metal'), { metalness: .79, roughness: .27 })
      case 'ivy': return Object.assign(pbr('estate-ivy', 0), { side: T.DoubleSide, alphaTest: .42, emissive: new T.Color(0x041004) })
      case 'fabric': return Object.assign(pbr(), { side: T.DoubleSide, roughness: .91 })
      case 'room': return Object.assign(pbr('estate-panes', 0), { metalness: .25, roughness: .22 })
      case 'glass': return Object.assign(pbr(), {
        transparent: true, opacity: .18, depthWrite: false, side: T.DoubleSide,
        metalness: .78, roughness: .14, envMapIntensity: 1.32,
      })
    }
  })
}
