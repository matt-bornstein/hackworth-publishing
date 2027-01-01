import type { Bunny } from '../rabbits'

/** All cuts use a little rabbit's metres. Size is applied *after* sculpting.
 * The ear pairs are [left, right], viewed from the animal, not the audience. */
export interface Study {
  size: number
  seed: number
  fur: number
  saddle: number
  cream: number
  iris: number
  crown: number
  cheek: number
  bridge: number
  chin: number
  eyeAngle: number
  eyeHeight: number
  eyeSize: number
  ear: number
  cup: number
  spread: [number, number]
  dip: [number, number]
  rump: number
  chest: number
  waist: number
  bib: number
  brush: number
  paw: [out: number, height: number, forward: number]
  stance: number
  stride: number
  bounce: number
  breath: number
}

// At supper the three silhouettes read from the back. Keep the differences
// in the pinnae, shoulder line, hips and scuts even without a stitch of red.
export const studies: Record<Bunny, Study> = {
  Peter: {
    size: 1, seed: 819, fur: 0xdba76b, saddle: 0x94603c, cream: 0xfff0d3, iris: 0x824625,
    crown: 1, cheek: 1, bridge: 1, chin: 1, eyeAngle: .743, eyeHeight: .024, eyeSize: 1,
    ear: .313, cup: .046, spread: [.157, .064], dip: [.071, .212],
    rump: 1, chest: 1, waist: 1, bib: .61, brush: 1, stance: .093,
    paw: [.143,.362,.166], stride: .88, bounce: 1, breath: 2.78,
  },
  Flopsy: {
    size: .964, seed: 1933, fur: 0xd59262, saddle: 0x905037, cream: 0xffe8ca, iris: 0x83472f,
    crown: .964, cheek: 1.076, bridge: .939, chin: .91, eyeAngle: .709, eyeHeight: .018, eyeSize: 1.047,
    ear: .325, cup: .05, spread: [.23, .73], dip: [.148, .48],
    rump: 1.083, chest: .932, waist: .904, bib: .534, brush: 1.034, stance: .097,
    paw: [.126,.415,.206], stride: .86, bounce: .84, breath: 2.17,
  },
  Mopsy: {
    size: .937, seed: 1373, fur: 0xc69b73, saddle: 0x795644, cream: 0xffefd9, iris: 0x674231,
    crown: 1.045, cheek: 1.112, bridge: .871, chin: 1.067, eyeAngle: .817, eyeHeight: .021, eyeSize: .987,
    ear: .284, cup: .055, spread: [.348, .092], dip: [.061, .251],
    rump: 1.127, chest: 1.008, waist: 1.132, bib: .567, brush: .942, stance: .105,
    paw: [.148,.39,.203], stride: .77, bounce: .71, breath: 2.43,
  },
  'Cotton-tail': {
    size: .899, seed: 2595, fur: 0xe0b77f, saddle: 0xa57651, cream: 0xfff7e5, iris: 0x754223,
    crown: 1.092, cheek: .94, bridge: .904, chin: .935, eyeAngle: .69, eyeHeight: .015, eyeSize: 1.083,
    ear: .302, cup: .04, spread: [.029, .101], dip: [.066, .083],
    rump: .957, chest: .907, waist: .955, bib: .491, brush: 1.236, stance: .082,
    paw: [.09,.437,.195], stride: .7, bounce: 1.134, breath: 3.21,
  },
  'Mrs. Rabbit': {
    size: 1.442, seed: 529, fur: 0xcc995d, saddle: 0x89573a, cream: 0xffeac9, iris: 0x603625,
    crown: .919, cheek: .961, bridge: 1.125, chin: 1.084, eyeAngle: .791, eyeHeight: .031, eyeSize: .894,
    ear: .331, cup: .048, spread: [.071, .104], dip: [.123, .182],
    rump: 1.061, chest: 1.132, waist: 1.002, bib: .684, brush: 1.052, stance: .106,
    paw: [.142,.458,.235], stride: .755, bounce: .43, breath: 1.89,
  },
}
