import * as F from '../../furniture'
import { clipped, oak, planter } from '../coast/plan'
import { flowers, flowerBed, grasses } from '../garden'
import { furnish, tumbler } from '../dressing'
import { telescope } from '../interiors/collections/voyage'
import { regatta, tennis } from '../interiors/collections/leisure'
import { exhibit, stand } from '../interiors/heirlooms/bench'
import { bridge } from '../interiors/heirlooms/games'
import { cloche, urn as samovar } from '../interiors/heirlooms/pantry'
import type { Stage } from '../stage'
import { box, group, half, metal, put } from '../workshop'
import { deckchair, parasol } from './canvaswork'
import { porchCeiling } from './colonnade'
import { dressed, inset, litter, path, windbreak } from './landscape'
import { bench, fountain, sundial } from './sculpture'
import { poolLadders, standard } from './forge'
import { gates } from './gates'
import { pavilion } from './pavilion'
import { vine } from './vines'

export { gates, parasol, pavilion }

const peacock = 0x2a6b70
const gold = () => metal(0xc29452)

/** The Buchanans' brick walk, box parterres, gardens, dial and sitting areas. */
export function eastGardens(s: Stage) {
  const g = s.fixed
  porchCeiling(g)
  path(s, [[0,-4.28],[0,-8.71],[0,-14.84]], 2.31, 'stone')
  for (const k of [-1,1]) {
    s.block(k*4.05,-4.175,3.91,.313)
    s.block(k*5.813,-.12,.391,8.29)
    for(const z of [-4.1,-.29,3.86]) s.block(k*5.81,z,.726,.726)
    s.block(k*2.22,-4.14,.77,.77)
    flowerBed(g, k*4.2,-5.02,4.996,.796,0,'rose')
    flowerBed(g,k*1.971,-9.168,6.427,.901,half,'rose')
    clipped(s,k*3.52,-12.475,4.42,.48)
    flowerBed(g,k*3.52,-13.431,4.42,.913,0,'blue')
    flowerBed(g,k*6.947,-7.772,5.203,1.435,half,'wild')
    oak(s,k*11.203,-10.353,8.51)
    oak(s,k*9.769,-3.118,9.84)
    const eave = group(g,k*5.801,0,-.044,k*half)
    vine(eave,-4.041,3.91,.123,7.931,1922*k)
    planter(s,k*4.823,2.67,true)
    const border = group(g,k*5.186,0,.42)
    for (let i=0;i<2;i++) box(border,i ? gold():peacock,.041+.041*i,.011,8.39,i*.149,.019,0)
    bench(s,k*8.22,-6.566,-k*half)
  }
  sundial(s,-3.731,-8.264)
  fountain(s,3.654,-8.72,.553,true)
  pavilion(s,10.782,-6.33,1.8)
  const tea = furnish(s,F.table('side'),.671,.671,4.04,.362)
  flowers(tea,.04,.724,.019)
  furnish(s,F.armchair('#b7ac8e'),1.02,.969,4.012,-1.017,-.583)
  furnish(s,F.armchair('#b7ac8e'),1.02,.969,4.012,1.746,-2.532)
  if(s.id !== 'supper') {
    const tea = furnish(s,F.table('cafe'),.95,.95,-3.96,-.934)
    put(tea,F.gramophone(),0,.762,0,.771)
    furnish(s,F.sofa('#84928a'),2.98,1.017,-4.861,.761,half)
  }
  // The covered porch is itself a living room. Leave the central opening
  // between the balusters free to walk down into the garden.
  exhibit(s, 'Brass telescope facing the channel', [3.213,-2.929,1.79], 1.309,.866, telescope)
  if (s.id === 'supper') {
    exhibit(s, 'Waiting for the second course', [-3.588,-1.337,.62], 1.722,.79, m => {
      stand(m,1.7,.768,.815)
      cloche(m,[-.557,.817,0])
      cloche(m,[.557,.817,0])
      m.at([0,.817,0],[0,0,0],()=>samovar(m,0))
    })
  } else if (s.id === 'veranda') {
    exhibit(s, 'Bridge abandoned at twilight', [-3.42,1.059,.68],.944,.779,bridge)
  } else {
    exhibit(s, 'Boat-club colors and straw boater', [-3.31,-2.836,.201],.876,.634,regatta)
    exhibit(s, 'Tennis bag set down beside the settee', [-3.786,2.36,.464],.829,.693,tennis)
  }
}

export function driveGardens(s: Stage, dark: boolean) {
  const g = s.fixed
  path(s,[[-23,6.31],[-11,1.84],[-6,.63],[0,.55],[6,.63],[11,1.84],[23,6.31]],5.575,'drive')
  path(s,[[0,-3.51],[0,-2.22]],4.24,'stone')
  gates(s,0,10.264,0,5.28,14.15)
  path(s,[[0,3.51],[0,6.28],[0,10.45],[3.12,13.47],[13.68,18.29]],3.73,'drive')
  for (const k of [-1,1]) {
    flowerBed(g,k*5.93,-2.973,3.293,1.319,0,dark ? 'wild':'rose')
    flowerBed(g,k*9.85,5.373,5.28,1.1,0,dark?'wild':'blue')
    flowerBed(g,k*3.154,7.217,5.41,1.199,half,'rose')
    clipped(s,k*12.21,8.977,5.886,.91)
    bench(s,k*5.844,8.344,-k*2.881)
    if (!dark) {
      standard(g,k*4.32,3.9,s.late,true)
      s.block(k*4.32,3.9,.42,.42)
    }
    litter(g,k*5.17,3.187,4.332,2.27,dark ? 247 : 67,true)
  }
  if (dark) {
    grasses(g,0,4.92,13.36,1.713,.345)
    litter(g,0,-1.742,6.85,1.741,173,true)
  }
}

export function poolCourt(s: Stage) {
  const g = s.fixed
  windbreak(s,-31)
  poolLadders(g)
  for (const d of [-1,1]) {
    s.block(d*3.689,d*3.387,.792,.69)
    for (const [w,x,z,angle] of [[11.209,0,3.089*d,0],[6.012,5.527*d,0,half]]) {
      const edge = group(g,x,0,z,angle)
      const len = Math.ceil(w/.419)
      for(let i=0; i<len;i++) {
        const q=(i+.5-len/2)*w/len
        dressed(edge,0xe6dcbe,w/len-.007,.091,.309,q,-.022,0,.013)
      }
      box(edge,peacock,w,.009,.066,0,.006,d*.221)
      box(edge,0x496671,w,.009,.024,0,.006,d*.302)
    }
    parasol(s,d*7.186,.218,0x336c6e,1.631)
    for (const k of [-1,1]) deckchair(s,d*7.123,k*1.291,-d*half)
    const table=furnish(s,F.table('side'),.62,.62,6.401*d,0)
    tumbler(table,0,.723,0)
    flowerBed(g,d*6.79,-6.276,5.08,.813,0,'blue')
    flowerBed(g,d*9.213,.62,5.339,.976,half,'rose')
    oak(s,d*11.632,-5.049,10.441,true)
    oak(s,d*11.251,5.68,8.691,true)
  }
  pavilion(s,-11.27,-.08,2.146)
  litter(g,2.579,4.294,4.84,2.25,27,true)
}

export function resort(s: Stage) {
  inset(s.fixed, 6.511, 5.02, 2.63, 2.523)
  parasol(s, 6.66,5.131,0x993625,1.798)
  deckchair(s,6.52,4.24,-half)
  deckchair(s,6.52,5.942,-half)
  pavilion(s,-6.771,7.331,2.226)
  for (const k of [-1,1]) {
    grasses(s.fixed, k*5.47,.83,5.62,1.371,.376)
    flowerBed(s.fixed,k*6.493,9.504,5.98,1.008,0,'wild')
  }
}
