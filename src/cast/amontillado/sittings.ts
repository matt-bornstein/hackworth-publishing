import type { Portrait, PortraitFit } from '../portrait'

export type Principal = 'Montresor' | 'Fortunato'
export type DressState = {
  mask: number
  cloak: number
  swing: number
  damp: number
  breath: number
  shock: number
  phase: number
}

// The eye frames (and not the old GLB hair) are the datum. These measurements
// continue across the recollection and carnival, including the crooked ridge
// of Montresor's nose, over which the silk has to be cut.
export const sittings: Record<Principal, Pick<Portrait, 'donor' | 'study' | 'stubble' | 'motion'>> = {
  Montresor: {
    donor: 'nick', stubble: .39, motion: [-.024, .887, .116, .102, .722],
    study: {
      skull: [-4.6, 4, 3.1, -2.7, -1.2],
      planes: [2.4, 3.3, 5.7, -5.4, 3.8, 4.5],
      orbit: [.72, -1.33, .87, -1.4, -1.65, 2.42],
      nose: [-6.7, 5.4, -4.8, 5.3, -1.5],
      mouth: [-3.7, -7.1, -.57, -.83, 1.65],
      pigment: [0xc59777, 0x3f281f, 43],
    },
  },
  Fortunato: {
    donor: 'tom', stubble: .22, motion: [.048, 1.113, .154, .138, .749],
    study: {
      skull: [3.7, -3.2, 5.4, 2.6, 1.55],
      planes: [4.9, 4.3, -6, 4.2, -2.65, -3.7],
      orbit: [1.7, 1.43, -.92, 2.5, 2.11, -.68],
      nose: [14.3, 2.6, 2.8, -.8, 1.35],
      mouth: [6.3, 8.2, 1.6, 1.13, -.86],
      pigment: [0xd6997d, 0x7b7247, 55],
    },
  },
}

// Keep the broad shoulders, heavy wrists, reach and large hands of this
// frame but shorten the shins, femurs and spine independently. The visible
// skin in this donor consists of head/neck and hands only: translate them
// together with the whole upper assembly, without stretching a single lid,
// finger, normal or relative blend shape. Tailoring follows in the new bind.
export function stature(f: PortraitFit) {
  const { p, face, hair, eyes } = f
  const { bones, boneInverses } = face.skeleton
  const upper = .134
  for (const m of [face, hair, eyes]) m.geometry.translate(0, -upper, 0)
  for (const [name, point] of Object.entries(p)) {
    point.y -= name.startsWith('foot') ? .025 : name.startsWith('calf') ? .064 :
      name === 'hips' || name.startsWith('thigh') ? .094 :
        name === 'waist' ? .098 : name === 'chest' ? .107 : upper
  }
  bones.forEach((b, i) => {
    const at = p[b.name]
    b.position.copy(at)
    if (b.parent && p[b.parent.name]) b.position.sub(p[b.parent.name])
    boneInverses[i].makeTranslation(-at.x, -at.y, -at.z)
  })
}
