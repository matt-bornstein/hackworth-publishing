import type { Portrait } from '../../portrait'

export type Fairy = 'tink' | 'mab' | 'cobweb'
export type Swimmer = 'mermaid' | 'mermaid2' | 'mermaid3'
export type Person = Fairy | Swimmer
export const swimmer = (who: Person): who is Swimmer =>
  who === 'mermaid' || who === 'mermaid2' || who === 'mermaid3'

export type WingedState = {
  phase: number
  damp: number
  flight: number
  smile: number
  grief: number
  flush: number
  pupil: number
  swing: number
  wind: number
  tears: number
  glow: number
}

type Sitting = Pick<Portrait, 'name' | 'donor' | 'study' | 'motion'> & {
  scale: number
  look: string
  seed: number
  hair: [root: number, sun: number]
  // Main silk, binding, raised work and transmitted colour. The last is
  // also the colour of the luminous venation on the three flying actors.
  dye: [ground: number, facing: number, stitch: number, film: number]
}

// All six are adult studies. Each sculpture is in millimetres about the
// original eye frame; the hand-length scale is applied *outside* the rig.
export const studies: Record<Person, Sitting> = {
  tink: {
    name: 'Tinker Bell', donor: 'myrtle', scale: .1, look: 'beech', seed: 3371,
    hair: [0x35171a, 0xb25932], dye: [0xac452c, 0x54303a, 0xe9af58, 0xffedb8],
    motion: [-.042, 1.38, .091, .162, .683],
    study: {
      skull: [4.9, -2.7, 4.1, 3.6, 3.1],
      planes: [5.5, 3.2, -4.1, .8, 1.4, -3.2],
      orbit: [1.4, 1.2, 1.12, 4.3, -1.21, 2.7],
      nose: [7.5, 1.3, 3.7, -1.7, .9],
      mouth: [6.9, 8.1, 1.08, .8, -1.71],
      pigment: [0xd99468, 0x946035, 33],
    },
  },
  mab: {
    name: 'Mab', donor: 'lady', scale: .105, look: 'hawthorn', seed: 16067,
    hair: [0x372b34, 0xc1b9b1], dye: [0xe2dfd2, 0x52787c, 0xcfc7a6, 0xbef9ff],
    motion: [.035, .86, .112, .068, .723],
    study: {
      skull: [-2.4, 6.8, -2.1, -1.7, 2.2],
      planes: [1.1, 5.4, 3.9, -3.7, 2.4, 5.8],
      orbit: [2.2, -1.4, -.74, -1.2, 2.6, 1.94],
      nose: [12.3, 4.3, -1.46, 2.76, -1.2],
      mouth: [9.6, 2.1, .74, -.46, .88],
      pigment: [0x864c39, 0x4a2923, 57],
    },
  },
  cobweb: {
    name: 'Cobweb', donor: 'guest', scale: .09, look: 'shuttle', seed: 15881,
    hair: [0x19151e, 0x695773], dye: [0x835585, 0x3b3552, 0xc6abc3, 0xebc9ff],
    motion: [.067, 1.14, .124, .21, .717],
    study: {
      skull: [-5.7, -2.2, 5.6, 1.5, 4.8],
      planes: [3.8, 2.2, 4.8, -6.3, 4.4, 3.2],
      orbit: [-1.31, 1.53, 1.33, 1.5, -.52, 3.14],
      nose: [-8.1, 6.2, -2.43, 4.11, 1.37],
      mouth: [-4.2, -7.7, -.74, 1.1, 2.15],
      pigment: [0xb17155, 0x59858b, 38],
    },
  },
  mermaid: {
    name: 'The jade mermaid', donor: 'lady', scale: 1, look: 'wrasse', seed: 49391,
    hair: [0x120f18, 0x4c3234], dye: [0x1c6159, 0x103741, 0xf2c471, 0x99eed5],
    motion: [-.063, .97, .063, .184, .729],
    study: {
      skull: [3.7, -.98, 5.3, 2.86, -.74],
      planes: [-2.7, 1.83, -1.4, 5.72, -1.22, -1.84],
      orbit: [-1.01, .8, 1.27, 4.8, .63, -1.25],
      nose: [-4.5, 1.92, 2.03, -1.4, .51],
      mouth: [4.7, 13.3, 2.7, -.79, -1.37],
      pigment: [0x995637, 0x709867, 31],
    },
  },
  mermaid2: {
    name: 'The coral mermaid', donor: 'jordan', scale: 1, look: 'lionfish', seed: 13613,
    hair: [0x261415, 0x86452e], dye: [0x983636, 0x47233a, 0xed9857, 0xf9c6a8],
    motion: [.033, 1.19, .072, .1, .76],
    study: {
      skull: [1.51, 7.2, 4.61, -2.62, 1.12],
      planes: [4.2, 5.18, 2.27, -2.71, 3.91, .53],
      orbit: [2.95, -2.1, -.43, 2.67, 1.8, 2.42],
      nose: [4.4, 5.91, -3.7, 2.23, -.82],
      mouth: [-6.57, 7.2, 2.27, -1.02, 1.44],
      pigment: [0xc08561, 0x9c643e, 42],
    },
  },
  mermaid3: {
    name: 'The silver mermaid', donor: 'daisy', scale: 1, look: 'moonfish', seed: 5987,
    hair: [0x534e64, 0xe0deda], dye: [0x304b82, 0x262c4b, 0xd1dced, 0xabcaff],
    motion: [-.013, .81, .057, .019, .692],
    study: {
      skull: [-5.22, 3.37, -3.12, 1.82, 2.14],
      planes: [-2.4, 2.27, 2.3, -6.3, .64, 4.1],
      orbit: [2.61, 1.72, 1.05, 5, .73, -1.09],
      nose: [-11.8, -.66, -1.2, 3.18, -1.6],
      mouth: [8.12, .7, 1.9, -.36, -.79],
      pigment: [0xe4b9a2, 0x5873a0, 49],
    },
  },
}
