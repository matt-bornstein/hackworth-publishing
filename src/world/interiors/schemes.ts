import { brass, gilt, paint, tone } from '../../furniture/finishes'
import type { Stage } from '../stage'
import { surface } from '../workshop'
import { darkWood, flat, iron, velvet } from './studio'

/** Eaves, wall tint, millwork, panels, hanging silks. The dimensions on
 * the floor stay common so casts can keep their marks between visits. */
const fabrics = {
  rose:     [4.37, 0xffc7ba, 0xfff4dc, 0xefddc8, 0xcf836f],
  grand:    [5.48, 0xf4dbaf, 0xffe6b8, 0xe6c490, 0x346465],
  gothic:   [5.14, 0xe7cbb6, 0x643825, 0x492517, 0x712b2a],
  cottage:  [3.15, 0xdadcb9, 0x587262, 0x82937c, 0xf0ebd4],
  hotel:    [4.38, 0xefd49e, 0xffefcb, 0x6a867d, 0x3a6364],
  flat:     [3.14, 0xefd0b7, 0x824537, 0x784634, 0x843348],
  moderne:  [3.47, 0xe4dcbe, 0x353431, 0xede0ba, 0x596e68],
  worn:     [2.87, 0xa99472, 0x73583e, 0x716b4d, 0xac8c71],
  office:   [3.94, 0xc9c9b1, 0x734732, 0x573324, 0x3e543d],
  kitchen:  [3.31, 0xcee0cd, 0x597b6e, 0x85a298, 0xeee2bd],
  club:     [4.42, 0xf0d5aa, 0x704633, 0x553223, 0x243f59],
  cellar:   [3.36, 0xb99482, 0x59321d, 0x50261d, 0x712620],
  palms:    [4.86, 0xdbddb4, 0xffebca, 0x548075, 0x628570],
  bridal:   [3.97, 0xf2c0b8, 0xffecd6, 0xead1c9, 0xba7680],
  boudoir:  [3.96, 0xdcd8db, 0xe4dccc, 0xc6c2bf, 0x87769a],
}
export type Style = keyof typeof fabrics

export function scheme(s: Stage, style: Style) {
  const [height, tint, trim, panel, silk] = fabrics[style]
  const city = ['office','flat','hotel','moderne','cellar','club','palms','worn'].includes(style)
  const gilded = ['rose','grand','hotel','bridal','palms'].includes(style)
  const wood = ['office','flat','gothic','club','cellar','worn','moderne'].includes(style)
  const plain = ['kitchen','worn','cottage'].includes(style)
  const dark = style === 'gothic' || style === 'club'
  const patterned = style === 'rose' || style === 'hotel' || style === 'boudoir' || style === 'bridal'
  const wall = surface(dark ? 'panel' : style === 'worn' ? 'wallpaper' : style === 'cellar' ? 'brick'
    : patterned ? 'damask' : 'plaster', s.id === 'crimson' ? 0xb85653 : tint)
  const accent = s.id === 'singing' ? 0x8c2732 : s.id === 'piano' ? 0x384870 : s.id === 'lunch' ? 0x577575 : silk
  const moulding = wood ? paint('veneer', trim) : flat(trim)
  return {
    style, height, city, gilded, wood, plain, dark, wall, trim: moulding, panel: paint(wood ? 'veneer' : 'satin', panel),
    silk: velvet(accent), metal: style === 'worn' ? iron : gilded ? gilt : brass,
    shadow: wood ? tone(darkWood, .5) : tone(moulding, .51),
    lit: s.id !== 'piano' && s.id !== 'sleepless',
  }
}

export type Scheme = ReturnType<typeof scheme>
