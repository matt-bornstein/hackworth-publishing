import type { MeshStandardMaterial, Texture } from 'three'
import { material, texture } from '../../world/workshop'
import { stock as venetian, type Stock as VenetianStock } from '../amontillado/materials'
import { IslandStock } from './surfaces/island'

// Name selects the workshop's final micro-engraving. The four coefficients
// are patch density per metre, absorption, surface film and dried sea salt.
// Don't break up linen: its warp must stay in register across the whole sail.
const finishes = {
  bark:  ['bark',            1.12, .39, .56, 0],
  earth: ['earth_aggregate', .81, .55, .86, 0],
  moss:  ['moss_turf',       1.23, .36, .29, 0],
  sand:  ['sand',            .93, .57, 1,   .14],
  reef:  ['reef_stone',      1.04, .44, .91, .78],
  plank: ['weathered_plank', .79, .42, .94, .38],
  linen: ['woven_linen',     0,   .32, .12, 0],
  slate: ['slate',           1.34, .28, 1,   0],
} as const
export type Stock = VenetianStock | keyof typeof finishes

// Different UV transforms share a single decode and GPU source. Key by the
// workshop texture, not the path: an abandoned visit can still be loading.
const views = new WeakMap<Texture, Map<number, Texture>>()
function plate(name: string, metres: number, linear = false) {
  const image = texture(`peter-pan/${name}`, linear)
  let scales = views.get(image)
  if (!scales) views.set(image, scales = new Map())
  let sheet = scales.get(metres)
  if (!sheet) {
    sheet = metres === 1 ? image : image.clone()
    sheet.anisotropy = 8
    sheet.repeat.setScalar(1 / metres)
    sheet.updateMatrix()
    scales.set(metres, sheet)
  }
  return sheet
}

function island(kind: Stock): kind is keyof typeof finishes {
  return Object.hasOwn(finishes, kind)
}

/**
 * Call during stage construction; clone before setting flags or vertex colours.
 * White preserves the scan. Repeat is metres per tile on metre UVs (including
 * workshop box/plane), inverse tile count on unit UVs. Plank and timber run
 * along U, bark up V. Wet = 0 for the dry stock, 1 for a full soaking.
 */
export function stock(kind: Stock, tint = 0xffffff, repeat = 1, wet = 0): MeshStandardMaterial {
  if (!island(kind)) return venetian(kind, tint, repeat, wet)
  if (!Number.isFinite(repeat) || repeat <= 0) throw new RangeError('Expected a positive stock repeat')
  if (!Number.isFinite(wet)) throw new RangeError('Expected finite stock wetness')
  wet = Math.max(0, Math.min(1, wet))
  return material(`peter-pan:${kind}:${tint}:${repeat}:${wet}`, () => {
    const [name, ...finish] = finishes[kind]
    const arm = plate(`${kind}-arm`, repeat, true)
    const m = new IslandStock({
      name, color: tint, map: plate(kind, repeat), normalMap: plate(`${kind}-n`, repeat, true),
      roughness: 1 - .13 * wet, roughnessMap: arm, aoMap: arm, aoMapIntensity: .9,
    })
    // Preserve metre UVs for the finer, independent hand finish.
    m.userData = { repeat: 1, wet, finish }
    return m
  }) as MeshStandardMaterial
}
