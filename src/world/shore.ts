import * as F from '../furniture/index'
import { boat } from '../vehicles/index'
import type { Stage } from './stage'
import { actor, exchange, ivory, linen, motor, navy, pink } from './acting'
import { dancers } from './gatsby/dance'
import { pillar, rail } from './architecture'
import { water } from './atmosphere'
import { poolGarden } from './coast/baths'
import { carriageWalks } from './coast/drive'
import { eastWalks, westWalks } from './coast/estates'
import { blueGardens } from './coast/fete'
import { landing } from './coast/landing'
import { clipped, estate, lamppost, oak, parked, planter } from './coast/plan'
import { procession } from './coast/procession'
import { strand } from './coast/strand'
import { firstMeeting, introductions, secondParty } from './coast/suppers'
import { bar, bottle, candle, dining, furnish, recital, tumbler } from './dressing'
import { flowerBed, flowers, grasses } from './garden'
import { mattress } from './grounds/canvaswork'
import { celebration } from './grounds/celebration'
import { churchyard } from './grounds/memorial'
import { inset, litter, path, terrain } from './grounds/landscape'
import { bay } from './grounds/marina'
import { pave } from './grounds/paving'
import { fairground, parkland } from './grounds/prospect'
import { bench, fountain, luggage, sundial } from './grounds/sculpture'
import { driveGardens, eastGardens, gates, pavilion, poolCourt, resort } from './grounds/terraces'
import { chandelierLight } from './interiors/practicals'
import { horse } from './boroughs/victoria'
import { ball, box, column, group, half, lit, metal, PI, plane, put, random, rod, spark, surface } from './workshop'

function lawn(s: Stage, edge: number, beach = false) {
  terrain(s, edge, beach)
  parkland(s, edge)
}

export function westEgg(s: Stage) {
  const g = s.fixed, shore = -10.5
  lawn(s, shore)
  bay(s, shore)
  landing(s, shore, -20.8, -.92)
  const cottage = estate(s, 'nick', -6.7, 1, half, s.late || s.light === 'dusk')
  estate(s, 'gatsby', 13.15, 3.4, -1.34, s.id !== 'silent' && s.id !== 'garden')
  oak(s, -6.86, -6.9, 9)
  oak(s, 6.97, -6.69, 8.1)
  oak(s, 8.9, 7.2, 9.7)
  clipped(s, 7.87, -2.62, 6.7, 1.18, half)
  clipped(s, 7.87, 7.36, 5.9, 1.22, half)
  grasses(g, -4.77, -6.35, 4.13, 6.69, .127)
  grasses(g, 4.87, -8.78, 6.33, 2.67, .19)
  path(s, [[-5.37,1.41],[-2.18,2.24],[2.58,2.31],[7.9,2.27],[11.5,3.34]], 2.82, 'drive', false)
  path(s, [[-1.01,-10.27],[-.91,-8.18],[-.14,-4.04],[-.82,-1.13],[-1.03,1.05]], 1.22, 'sand', false)
  flowerBed(g, -4.738, -1.24, 3.69, .89, half, 'blue')
  flowerBed(g, -3.88, -8.9, 3.64, 1.132, .19, 'wild')
  flowerBed(g, 3.82, -7.02, 5.2, 1.19, -.12, 'blue')
  flowerBed(g, 7.14, -2.365, 5.76, .73, half, 'rose')
  flowerBed(g, 4.73, -.612, 4.33, .894, .06, 'rose')
  flowerBed(g, -5.173, 5.53, 3.55, 1.136, half, 'rose')
  flowerBed(g, 3.724, 5.524, 5.98, .998, -.17, 'blue')
  if (s.id !== 'silent') {
    inset(g, 4.794, -3.824, 2.53, .961)
    fountain(s, 4.794, -3.824, .819, s.id !== 'light')
  }
  sundial(s, -3.81, -5.588)
  bench(s, -3.71, 7.31, 2.84)
  bench(s, 6.68, 7.712, -1.73)
  gates(s, 7.87,2.239,half,3.212,7.136)
  pavilion(s,2.12,9.051,1.967)
  litter(g, -3.1, .26, 3.71, 2.56, 79)
  litter(g, 3.722, .784, 5.173, 1.47, 87)
  if (s.late || s.light === 'dusk') {
    // In the green-light scene the actor is at the pier, not the house.
    if (s.id !== 'light') s.practical('Cottage porch lantern', {
      parent: cottage, at: [0,2.431,1.117], aim: [.39,.42,6.2],
      color: 0xffc17b, intensity: 38, range: 11,
    })
    else s.lightAt(-5.583,2.431,1,0xffba6f,8,7)
    s.lightAt(7.87,2.8,3.845,0xffae46,17,8)
    lamppost(s, 5.91, 1, true)
  }
  westWalks(s)
  s.view(-1.81, 3.688, .21, -.712, 1.352)
  switch (s.id) {
    case 'west': {
      // Nick remembers his father's advice while looking back on the Sound.
      actor(s, 'nick', -.63, -.59, [.95, -.31], 'listen', { mark: 65, color: linen })
      actor(s, 'henry', .96, -.32, [-.63, -.59], 'idle', { mark: 68, name: 'Nick’s father' })
      s.point(72, 'West Egg', -.9, -8.2, .84)
      s.point(91, 'Gatsby’s mansion', 10.9, -.41, 4.14)
      s.point(114, 'Nick’s cottage', -5.25, 1)
      luggage(s, -1.857, .066, .213)
      break
    }
    case 'cottage':
      s.view(1.448, 4.129, -1.68, .87)
      actor(s, 'nick', -3.94, 2.04, [.53, 2.39], 'walk', { mark: 137, color: linen })
      actor(s, 'guest', .47, 2.04, -half, 'listen', { name: 'The stranger', mark: 148 })
      s.point(161, 'Nick’s cottage', -5.71, .39)
      s.point(174, 'Long Island Sound', -.93, -10)
      s.point(188, 'Gatsby’s mansion', 10.14, 1.63, 3.66)
      s.point(204, 'East Egg', -3, -18)
      parked(s, 'ford', -1.32, 6.89, half)
      break
    case 'light':
      s.view(-2.29, -3.86, 1.05, -7.082, 1.23)
      actor(s, 'gatsby', .24, -8.36, [-3.5, -71], 'yearn', { mark: 754, color: navy })
      actor(s, 'nick', -3.85, .32, [.24, -8.36], 'idle')
      s.point(769, 'The green light', -3.5, -71, 2)
      s.lightAt(1.31, 3.4, -8, 0xb9d9ed, 4.1, 6)
      break
    case 'rolls':
      parked(s, 'gatsby', 1, 2.34, -half, ['gatsby'])
      actor(s, 'nick', .69, .54, [1, 2.2], 'listen', { mark: 2139 })
      s.view(-3.64, -2.9, .33, 1.9)
      s.point(2163, 'Gatsby’s car', -.7, 2.34, 1.54)
      break
    case 'invitation':
      exchange(s, 'nick', 'gatsby', -.32, -.45, { mark: 2764 }, { mark: 2792, color: ivory })
      s.point(2810, 'The line in the grass', 6.28, 1.38, .84)
      break
    case 'arrival':
      parked(s, 'roadster', 2.8, 2.44, -half, ['guest'])
      actor(s, 'nick', -3, .63, 1.62, 'listen', { mark: 2919 })
      actor(s, 'daisy', 1.64, .96, [-3,.63], 'sit', { color: ivory, mark: 2926 })
      s.view(-.47, -3.5, .5, 1)
      break
    case 'garden':
      actor(s, 'nick', -3.7, -3.77, [9, 2], 'idle', { mark: 3041 })
      s.view(-2.1, .04, -3.7, -3.7)
      s.point(3057, 'The mansion', 9.16, 1.3, 3.7)
      break
    case 'silent':
      s.view(2.7, 3.5, 11, .62, 2.12)
      actor(s, 'nick', 4.09, 2.24, [10.97,3.42], 'idle', { mark: 3874 })
      actor(s, 'guest', 10, 3.11, -half, 'listen', { mark: 3886, name: 'The new butler' })
      break
  }
}

export function veranda(s: Stage) {
  const g = s.fixed
  s.shelter = true
  lawn(s, -15)
  bay(s, -15)
  landing(s, -15, -12.25)
  estate(s, 'buchanan', 0, 6.68, PI, s.late)
  box(g, surface('marble'), 12.3, .39, 11.31, 0, -.185, 1.075)
  pave(group(g,0,0,1.075),'marble',12.3,11.31,.014)
  box(g, 0xe7ddcb, 12.8, .28, 11.54, 0, 4.4, 1.09)
  for (const d of [-1, 1]) {
    for (const i of [-4.1, -.29, 3.86]) pillar(g, d * 5.81, i, 4.39, .24)
    pillar(g, d * 2.22, -4.14, 4.39, .26)
    rail(g, d * 4.09, 0, -4.18, 3.35, 0, true)
    rail(g, d * 5.8, 0, -.21, 7.55, half, true)
    planter(s, d * 5.01, -3.53)
    clipped(s, d * 5.47, -8.2, 6.8, .68, half)
  }
  put(g, F.chandelier(), 0, 4.3, 0)
  eastGardens(s)
  eastWalks(s)
  chandelierLight(s,4.3,1)
  s.view(2.18, 3.37)
  if (s.id === 'supper') {
    dining(s, false)
    s.view(-.264, 3.417, .142, 1.477, 1.309)
  } else if (s.id === 'veranda') {
    furnish(s, F.sofa('#c6a780'), 3, 1, 0, -.83)
    actor(s, 'nick', -.69, -.78, .89, 'sit', { mark: 594 })
    actor(s, 'daisy', .49, -.78, -.8, 'sit', { color: ivory, mark: 601 })
    const t = furnish(s, F.table('side'), .65, .65, 2.16, -.56)
    candle(t, 0, .72, 0)
  } else {
    actor(s, 'tom', .83, -.31, [-1, -.93], 'idle', { mark: 230, color: linen })
    actor(s, s.id === 'sound' ? 'gatsby' : 'nick', -.85, -.9, [.83, -.31], 'listen', { color: s.id === 'sound' ? pink : navy })
    if (s.id === 'sound') actor(s, 'nick', -.73, .56, [.83, -.31], 'drink')
    s.point(s.id === 'east' ? 268 : 4082, 'The Sound', -.7, -12)
  }
}

function festival(s: Stage, full: boolean) {
  const g = s.fixed
  s.music = full
  plane(g, surface('oak', 0x926e4d, .45), 8.4, 6.35, 0, .021, -.63, true)
  const rng = random(539)
  for (const z of [-5.38, .43, 6.25]) {
    let last: [number, number, number] = [-8, 5.1, z]
    for (const x of [-8, 8]) {
      column(g, 0x392e26, .074, 5.4, x, 2.7, z)
      s.block(x,z,.148,.148)
    }
    for (let i = 1; i <= 32; i++) {
      const x = -8 + .5 * i, y = 3.83 + .02 * x * x
      rod(g, 0x292324, .009, last, [x, y, z])
      last = [x, y, z]
      const hue = i % 9 === 0 ? 0xf38b6e : 0xffd494
      ball(g, full ? lit(hue, 3.9) : 0xddd3c0, .061, .081, .061, x, y - .104, z)
      if (full && z === .43 && i === 11) s.practical('Dance floor festoon', {
        at: [x,y-.104,z], aim: [.34,.42,-.76], color: 0xffb96d, intensity: 48, range: 10,
      })
      if (full && i % 2 === 1) spark(g, x, y - .088, z + .059, hue, .7, .57)
    }
  }
  bar(g, -5.98, .17, half)
  s.block(-5.98, .17, 1.11, 4)
  for (const x of [-6.41, 6.4]) {
    if (x>0 && s.id==='party') continue // long supper table in introductions()
    const table = furnish(s, F.table('cafe'), .95, .95, x, 4.33)
    bottle(table, .142, .76, 0)
    tumbler(table, -.13, .76, .185)
    flowers(table, -.113, .76, -.112, 0xffbddd).scale.setScalar(.6)
  }
  if (full) {
    s.lightAt(3.5, 3.971, .43, 0xffdca0, 22, 8)
    s.lightAt(-1, 2.54, -5, 0x8cb7ff, 23, 7)
  }
  for (let i = 0; i < (full ? 108 : 48); i++) {
    const fleck = box(g, i % 2 ? metal() : 0xc56254, .068, .002, .02, rng() * 9 - 4.5, .027, rng() * 7 - 4)
    fleck.rotation.y = rng() * PI
  }
}

export function gardenParty(s: Stage) {
  lawn(s, -45)
  estate(s, 'gatsby', 0, -10, 0, s.late)
  for (const x of [-8, 8]) {
    oak(s, x, -6.85, 8.9)
    oak(s, x*1.06, 6.91, 10.6)
    planter(s, x * .56, -5.02)
    clipped(s, x * 1.56, -3.58, 4.4, 1.25, half)
    clipped(s, x * 1.56, 5.28, 6.1, 1.25, half)
  }
  const empty = s.id === 'past'
  festival(s, !empty && s.late)
  celebration(s, !empty && s.late)
  fairground(s)
  blueGardens(s,empty)
  if (empty) {
    s.practical('Light from the arcade', {
      at: [0,2.997,-9.261], aim: [0,.27,-3.52], color: 0xffba73, intensity: 52, range: 14, near: .36,
    })
    s.view(.28, 5.83)
    actor(s, 'gatsby', .18, -.394, [1.89,.04], 'listen', { mark: 3789 })
    actor(s, 'nick', 1.89, .04, -1.83, 'listen')
    s.point(3837, 'The deserted dance floor', -2, -.38)
    return
  }
  dancers(s, 2.71, -2.37, '#dfb474')
  dancers(s, -2.72, -1.92, '#ffdd73')
  dancers(s, 2.47, 1.66, '#8dd2ba')
  actor(s, 'guest', -5.08, .38, 1.61, 'drink')
  actor(s, 'lady', -4.26, .7, -1.98, 'talk', { color: '#b97883' })
  recital(s, -.3, -6.76, 1.92, 'guest', 1358, 'The orchestra')
  if (s.id === 'dance') {
    secondParty(s)
  } else if (s.id === 'meeting') {
    firstMeeting(s)
  } else {
    if (s.id === 'party') {
      introductions(s)
      s.point(1329, 'The blue gardens', .09, -.62)
      s.point(1349, 'The cocktail bar', -5.2, .17)
      s.point(1381, 'The dancers', -2.72, -1.92)
    } else {
      exchange(s, 'gatsby', 'lady', 0, -.16, { mark: 2059, color: ivory })
      s.point(2077, 'Gatsby’s guests', 2.71, -2.37)
    }
    if (s.id === 'party') dancers(s, -.54, -.11, '#e3d5ca')
  }
  s.view(.68, 4.17, 0, -.48, 1.38)
}

export function frontDrive(s: Stage) {
  const east = ['cars', 'vigil', 'watch'].includes(s.id)
  const silent = s.id === 'empty'
  lawn(s, -47)
  estate(s, east ? 'buchanan' : 'gatsby', 0, -4.73, 0, !silent && (s.late || s.id === 'departure'))
  driveGardens(s, silent)
  carriageWalks(s,east)
  for (const k of [-1, 1]) {
    oak(s, k * 8.2, -1.94, 10)
    oak(s, k * 9, 6.84, 9)
    clipped(s, k * 8.8, 4.22, 8, 1.42)
    planter(s, k * (east ? 2.72 : 3.24), -2.43)
  }
  if (s.late && !silent) {
    const side = east ? 1 : -1
    s.practical('Carriage drive lantern', {
      at: [side*3.833,2.429,3.9], aim: [east ? 2.68 : 0,.26,.43],
      color: 0xffc07d, intensity: east ? 12 : 33, range: 10, near: .32,
    })
    s.lightAt(-side*3.833,2.429,3.9,0xffb46b,7.3,6.4)
  } else if (silent || s.light === 'dusk') {
    s.practical('Gate lantern', {
      at: [-2.64,2.8,10.264], aim: [0,.2,6.18], color: 0xffba73, intensity: 19, range: 9, near: .37,
    })
  }
  s.view(1.96, 4.12, 0, -.29, 1.4)
  switch (s.id) {
    case 'ditch': {
      motor(s,'coupe',-.57,-.19,.98).name='The wrecked coupé'
      actor(s, 'wolfshiem', 1.92, .17, [1.71, 1.13], 'listen', { mark: 1847, name: 'Owl Eyes' })
      actor(s, 'guest', 0, 1.84, 1.8, 'idle', { mark: 1901, name: 'The driver' })
      parked(s, 'roadster', -6.2, 1.6, half)
      s.point(1909, 'The loose wheel', 1.71, 1.13, .63)
      break
    }
    case 'reporter':
      exchange(s, 'guest', 'gatsby', 0, -1.53, { name: 'The reporter', prop: 'letter', mark: 3337 }, { mark: 3344 })
      break
    case 'tour':
      actor(s, 'daisy', .18, 2.54, [1.42,-2], 'walk', { mark: 3135 })
      actor(s, 'gatsby', 1.42, -2, [-.21, -1], 'listen', { color: ivory })
      actor(s, 'nick', -1.11, .77, [1.42, -2], 'idle')
      break
    case 'cars':
    case 'departure':
      parked(s, 'coupe', 3.91, .09, -half)
      parked(s, 'gatsby', -4.46, -.11, half)
      exchange(s, 'tom', 'daisy', .15, .94, { mark: s.setting.line }, { mark: s.id === 'cars' ? 4192 : 3758 })
      actor(s, s.id === 'cars' ? 'gatsby' : 'nick', .83, -.95, [.73, .61], 'listen', { color: s.id === 'cars' ? pink : linen })
      break
    case 'watch':
      actor(s,'gatsby',3.65,3.15,-3.017,'idle',{mark:5194,color:pink})
      actor(s,'nick',2.13,2.55,[3.65,3.15],'listen',{color:linen})
      s.view(1.08, 5.88, 3.62, 2.59)
      s.lightAt(3.22, 3.6, 3.22, 0x9fbdff, 5.14, 6)
      break
    case 'vigil':
      actor(s, 'gatsby', 3.65, 3.15, [-1, -1], 'idle', { mark: 5092, color: pink })
      actor(s, 'nick', 1.9, 2.64, [3.65, 3.15], 'listen', { mark: 5052 })
      parked(s, 'taxi', -5, 2.31, -half)
      s.view(5.43, .51, 3.1, 2.74)
      break
    case 'goodbye':
      actor(s, 'gatsby', .02, -1.94, [.64, 2.5], 'idle', { color: pink, mark: 5420 })
      actor(s, 'nick', -.561, -3.424, .221, 'sit', { mark: 5454 })
      s.view(3.42, 2.23, .055, -3.38, 1.34)
      break
    case 'steps':
      for (let i = 0; i < 3; i++) {
        const x = -4.42 - i * 2.25
        horse(s.live,x,1.89,-.52,false,true).name=`Saddled hunter ${i+1}`
      }
      exchange(s, 'tom', 'nick', 0, 0, { mark: 3564 })
      actor(s, 'lady', -2, -.75, [-2,0], 'idle', { mark: 3577, color: '#834028' })
      actor(s, 'guest', -5.86, .162, [-3, 0], 'idle')
      break
    case 'reporters':
      exchange(s, 'nick', 'guest', 0, 0, { mark: 5766 }, { prop: 'letter', name: 'The press' })
      actor(s, 'guest', -3, 2, [0,0], 'idle', { prop: 'umbrella', color: navy, mark: 5777 })
      parked(s, 'ford', 5.2, .91, -half)
      break
    case 'empty':
      actor(s, 'nick', -2.2, -1.97, [0,-4.7], 'idle', { mark: 6382 })
      s.point(6398, 'The white steps', 0, -2.59, .75)
      break
  }
}

export function shoreline(s: Stage) {
  const g = s.fixed
  const lake = s.id === 'cody'
  const edge = -3.7
  lawn(s, edge, true)
  bay(s, edge, s.id !== 'beach')
  landing(s, edge, lake ? 18.8 : s.id==='coast' ? -19.5 : 20.7, 1.56)
  const yacht = put(s.live, boat('yacht'), -6.4, -.44, -22.3, -1.21)
  if(!lake) s.ticks.push(t => {
    yacht.position.y = -.44 + Math.sin(t * .72) * .16
    yacht.rotation.z = Math.sin(.48 * t) * .042
  })
  if (lake) {
    yacht.name='Tuolomee'
    grasses(g,-4.18,1.88,6,1.4,.44)
    grasses(g,6.33,.136,4.5,.76,.31)
    oak(s,-9.044,1.54,8.45)
    litter(g,-2.199,-.48,3.59,3.5,68,true)
    actor(s, 'gatsby', -.31, -2.31, [-5, -24], 'idle', { mark: 3360, name: 'James Gatz', color: '#496246' })
    actor(s, 'henry', -1.33, .49, -1.61, 'listen', { parent: yacht, y: 1.49, name: 'Dan Cody', mark: 3408 })
    s.point(3420, 'Dan Cody’s yacht', -5.6, -19, 3.7)
    s.view(2.2, 1.2, -2.7, -5, 2.25)
  } else if (s.id === 'coast') {
    resort(s)
    actor(s, 'tom', -.37, -1.09, 0, 'embrace', { mark: 2645, color: linen })
    actor(s, 'daisy', -.37, -.65, PI, 'embrace', { color: ivory })
    s.view(-2.9, 1.76, -.4, -.9)
  } else {
    path(s,[[-1,-1.5],[-1.43,3.41],[1.381,6.783],[4.37,12.26]],1.48,'sand',false)
    estate(s,'gatsby',.637,18,PI-.27)
    for(const k of [-1,1]) {
      grasses(g,k*5.5,1.539,5.33,2.276,.392)
      oak(s,k*6.317,5.88,9.224)
      bench(s,k*4.913,4.15,PI+k*.22)
    }
    actor(s, 'nick', -.623, -2.303, [-2, -22], 'idle', { mark: 6405, color: navy })
    s.lightAt(-2.44, 3, 0, 0x87aaff, 7, 7)
    s.view(1.47, .57, -.58, -3.85)
    s.point(6418, 'The green light', -3.5, edge - 61, 2)
    s.point(6431, 'The current', -.68, -12.4, .75)
  }
  strand(s)
}

export function pool(s: Stage) {
  const g = s.fixed
  box(g, surface('marble'), 17, .66, 3.38, 0, -.33, 4.7)
  box(g, surface('marble'), 17, .66, 3.38, 0, -.33, -4.7)
  for (const x of [-7.03, 7.03]) box(g, surface('marble'), 3.2, .66, 6.14, x, -.329, 0)
  for (const dir of [-1,1]) {
    pave(group(g,0,0,4.7*dir),'marble',17,3.38,.004)
    pave(group(g,7.03*dir,0,0),'marble',3.2,6.02,.004)
    // Continue the banks flush with the coping but leave the tiled well open.
    box(g, surface('turf'), 122, .65, 53.65, 0, -.336, dir*33.175)
    box(g, surface('turf'), 52.52, .65, 12.7, dir*34.74, -.336, 0)
  }
  box(g, surface('turf'), 122, 1, 120, 0, -1.16, 0)
  plane(g, surface('tile'), 11.62, 6.5, 0, -.64, 0, true)
  water(s, 0, -.139, 0, 11, 6.12, true)
  estate(s, 'gatsby', 1, -14, .17)
  s.block(0, 0, 10.94, 6.2)
  poolCourt(s)
  parkland(s,-31)
  for (const x of [-5.7, 5.7]) {
    planter(s, x, 4)
    planter(s, x, -4)
    clipped(s, x, -7, 10, 1.76)
  }
  poolGarden(s)
  const raft = put(s.live,mattress(),0,0,0)
  actor(s, 'gatsby', 0, .89, 0, 'idle', { parent:s.live, color: '#436773' })
  s.follow(5716, 'Gatsby’s air mattress', raft, .91)
  actor(s, 'guest', -3.2, -4.22, [0, 0], 'idle', { mark: 5742, name: 'The chauffeur' })
  actor(s,'nick',-.891,-5.57,0,'idle',{mark:5750})
  const wilson=actor(s,'george',9.617,-5.993,0,'idle',{parent:s.live,y:.174})
  s.follow(5759,'The far lawn',wilson,.37)
  s.view(1.72, 5.49, 0, 0, .4)
}

export function cemetery(s: Stage) {
  lawn(s, -43)
  const g = s.fixed
  churchyard(s)
  procession(s)
  box(g, surface('drive'), 1.19, .032, 2.36, 0, .015, .04)
  flowers(g, 0, .032, -.86, 0xe4deb4, false)
  s.block(0, 0, 1.3, 2.43)
  actor(s, 'henry', -.89, .39, [0, -.2], 'weep', { mark: 6198, color: navy })
  actor(s, 'guest', 0, -1.76, .109, 'talk', { name: 'The minister', color: '#171722' })
  actor(s, 'nick', 1, -.53, [-.5, 0], 'idle', { prop: 'umbrella', color: navy })
  actor(s, 'wolfshiem', 1, 6, [-.5,0], 'idle', { name: 'Owl Eyes', mark: 6209, color: navy })
  s.view(-2.404,11.646,3.782,14.544,1.393)
}
