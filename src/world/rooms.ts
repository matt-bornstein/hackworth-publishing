import * as F from '../furniture/index'
import type { Stage } from './stage'
import { actor, exchange, ivory, linen, navy, pink } from './acting'
import { dancers } from './gatsby/dance'
import { bar, bottle, candle, dining, fan, furnish, recital, tableLamp, teaService, tumbler, writingDesk } from './dressing'
import { flowers } from './garden'
import { chamber } from './interiors/bedchambers'
import { apartments, liftCab, myrtle } from './interiors/citylife'
import { cushions } from './interiors/curios'
import { pantry } from './interiors/kitchens'
import { room } from './interiors/salons'
import { gothicLibrary, office } from './interiors/study'
import { clubRoom, drawingDetails, greenhouse, plazaService, restaurantTable, stateRooms } from './interiors/tableaux'
import { landing } from './wings/landing'
import { rear } from './wings/plan'
import { half, PI, put } from './workshop'

function chairs(s: Stage) {
  for (const k of [-1, 1]) {
    const chair = furnish(s, F.armchair('#8e503b'), 1.05, .98, k * 3.54, .69, -k * 1.33)
    if (s.id==='apartment' && k>0) chair.name='Myrtle’s chair'
  }
  const t = furnish(s, F.table('tea'), 1.49, .77, 0, .19)
  bottle(t, -.49, .481, -.116, false)
  if(s.id==='apartment') {
    tumbler(t,-.547,.481,.083)
    myrtle(s,t)
  } else {
    for (const k of [-1, 1]) tumbler(t, k * .36, .481, .16)
    flowers(t, 0, .481, -.047, 0xffffdd).scale.setScalar(.73)
    drawingDetails(s,t)
  }
}

export function drawingRoom(s: Stage) {
  room(s, 'rose')
  if (s.id === 'lunch') {
    dining(s, true)
    drawingDetails(s)
    furnish(s, F.bookcase(), 1.45, .43, -5.39, -1.95, half)
    tableLamp(s, 4.26, -1.37)
    return
  }
  cushions(furnish(s, F.sofa(), 3, 1, 0, -1.35),0xd9a78b,-1)
  chairs(s)
  tableLamp(s, -2.31, -1.46)
  tableLamp(s, 2.31, -1.46, true)
  const bureau = furnish(s, F.table('side'), .72, .65, 4.19, 2.76)
  put(bureau, F.gramophone(), 0, .72, 0)
  if (s.id === 'crimson') {
    actor(s, 'jordan', -.68, -1.27, .38, 'sit', { mark: 650, color: ivory })
    actor(s, 'tom', .73, -1.27, -.54, 'sit')
    actor(s, 'daisy', -1.83, -.096, [.73, -1.27], 'talk', { mark: 685, color: ivory })
    actor(s, 'nick', 1.87, .72, [-.68, -1.27], 'listen')
    s.point(721, 'The front door', 0, rear-.39)
  } else {
    const july = s.id === 'salon'
    actor(s, 'daisy', .615, -1.296, .31, 'sit', { mark: july ? 3970 : 303, color: ivory })
    actor(s, 'jordan', -.679, -1.29, -.18, 'sit', { mark: july ? 3953 : 285, color: ivory })
    actor(s, 'nick', -2.13, .79, [-.6, -1.29], 'listen', { color: linen })
    actor(s, 'tom', 2.63, 1.44, [-1.4,-1.2], 'idle', { mark: july ? 4001 : 355, color: '#b38d61' })
    if (july) {
      actor(s, 'gatsby', 1.22, -.27, [.62, -1.32], 'listen', { mark: 3984, color: pink })
      furnish(s,F.table('side'),.652,.652,1.844,-2.326)
      fan(s, 1.844, .722, -2.326)
    } else {
      s.point(276, 'The French windows', -3.9, -3.7, 2.25)
      s.point(376, 'Jordan Baker', -.72, -1.28, 1.58)
      s.point(410, 'Daisy Buchanan', .61, -1.3)
    }
  }
  s.view(.49, 3.5, -.1, -.7, 1.14)
}

export function nickHome(s: Stage) {
  room(s, 'cottage')
  const preparing = s.id === 'preparations'
  const sofa = furnish(s, F.sofa('#a3a08a'), 3, 1, -2.16, -1.58, .37)
  sofa.name = 'Nick’s sofa'
  cushions(sofa,0x647c67,1)
  const tea = furnish(s, F.table('tea'), 1.49, .75, -1.17, -.354, .34)
  teaService(tea, .48)
  furnish(s, F.armchair('#654531'), 1.03, 1, 1.48, .44, -1.93)
  furnish(s, F.bookcase(), 1.45, .41, 5.47, -.78, -half)
  tableLamp(s, -4.282, -.32)
  greenhouse(s)
  put(s.live, F.clock(), 0, 1.29, -4.119)
  if (s.id === 'tea') {
    actor(s, 'gatsby', -.29, -3.19, [0, -4.3], 'idle', { color: ivory, mark: 2956 })
    actor(s, 'daisy', -1.55, -1.75, .97, 'sit', { color: ivory, mark: 2945 })
    s.point(2970, 'The mantel clock', 0, -4.119, 1.81)
    s.point(3004, 'Tea and cakes', -1.17, -.35, .83)
  } else if (preparing) {
    actor(s, 'gatsby', .68, -2.57, [-1, 1], 'idle', { mark: 2872, color: ivory })
    s.point(2865, 'The flowers', 3.31, -2.85)
  } else {
    exchange(s, 'gatsby', 'daisy', -.074, -2.387, { mark: 3067, color: ivory }, { mark: 3098, color: ivory })
    s.point(3123, 'The way outside', 0, rear-.5)
  }
  actor(s, 'nick', -2.43, .93, [0, -2.17], preparing ? 'talk' : 'listen', { color: linen })
  s.view(.44, 2.76, -.57, -2.24, 1.288)
}

export function kitchen(s: Stage) {
  room(s, 'kitchen')
  // A narrow work table lets both sitters reach a point just past the
  // middle. Keep the food, crockery and their hands at their actual scale.
  const narrow = s.id==='eastKitchen'
  const worktop = F.table('dining')
  if (narrow) worktop.scale.z = .78
  const table = furnish(s,worktop,3.1,1.2*worktop.scale.z,0,-.1)
  pantry(s, table)
  if (s.id === 'kitchen') {
    for (const k of [-1,1]) furnish(s,F.chair(),.49,.48,k*1.896,-.1,-k*half)
    teaService(table, .77)
    exchange(s, 'gatsby', 'nick', 0, -1.62, { color: ivory, mark: 3017 }, { mark: 3037 })
  } else {
    for (const k of [-1,1]) {
      const z = -.1+k*.69, yaw = k>0 ? PI : 0
      furnish(s,F.chair(),.49,.48,-.224,z,yaw)
      actor(s,k>0 ? 'daisy':'tom',-.224,z,yaw,'conspire',
        k>0 ? {mark:5183,color:ivory} : {mark:5189})
    }
  }
  s.view(s.id === 'eastKitchen' ? 3.73 : .724, 3.44, 0, -.31, 1.04)
}

export function apartment(s: Stage) {
  room(s, s.id === 'upstairs' ? 'worn' : s.id === 'jordan' ? 'moderne' : 'flat')
  cushions(furnish(s,F.sofa(s.id==='jordan' ? '#658179' : '#846654'),3,1,0,-1.77),0xb26247,-1)
  tableLamp(s, -1.87, -1.8)
  tableLamp(s, 1.93, -1.76, true)
  if(s.id!=='apartment') apartments(s)
  if (s.id === 'upstairs') {
    actor(s, 'myrtle', -3.42, -.46, [0,3], 'idle', { mark: 4833, color: '#70281f' })
    actor(s, 'george', -1.1, 2.9, [0, -.5], 'weep')
    s.point(4846, 'The locked door', .03, rear-.49)
    s.view(2.8, 3.2, -.665, 1.671, 1.078)
  } else if (s.id === 'jordan') {
    furnish(s,F.armchair('#688677'),1.021,.976,.871,.119,-1.277)
    furnish(s,F.chair(),.493,.496,-.974,.217,1.446)
    actor(s, 'jordan', .871,.119,-1.277,'sit', { mark: 6287 })
    actor(s, 'nick', -.974,.217,1.446,'sit')
    s.point(6324, 'The doorway', 0, rear-.49)
  } else {
    chairs(s)
    const t = furnish(s, F.table('side'), .66, .66, -4.18, -2.29)
    put(t, F.gramophone(), 0, .72, 0)
    actor(s, 'nick', .595, -1.69, -.84, 'sit', { mark: 1002 })
    actor(s, 'lady', -.55, -1.69, .81, 'sit', { mark: 1106, name: 'Catherine', color: '#ce8c57' })
    actor(s, 'guest', -3.44, .79, half, 'sit', { mark: 1028, name: 'Mr. McKee' })
    actor(s, 'lady', -3.57, -.68, [1, .5], 'drink', { name: 'Mrs. McKee', color: '#594c88' })
    actor(s, 'tom', 2.53, 1.12, [-1, -.29], 'listen', { mark: 1277 })
    actor(s, 'myrtle', 1.91, .342, [2.53, 1.12], 'listen', { name: 'Myrtle in muslin', mark: 985, color: '#845337' })
    const myrtle = actor(s, 'myrtle', 1.91, .342, [2.53, 1.12], 'listen', { mark: 1012, color: '#e2b897' })
    s.follow(1038, 'Myrtle Wilson', myrtle)
    s.follow(1196, 'Myrtle Wilson', myrtle)
    s.follow(1288, 'Myrtle Wilson', myrtle)
    s.view(-.93, 3.681, .36, -.325, 1.251)
    s.music = true
  }
}

export function greatHall(s: Stage) {
  room(s, 'grand')
  const g = s.fixed
  const keys = s.id === 'piano'
  const party = s.id === 'singing'
  if (keys || party) recital(s, -2.97, -.89, 1.2, party ? 'lady' : 'guest', party ? 1758 : 3287, party ? 'At the piano' : 'Klipspringer')
  else {
    bar(g, -3.67, -1.48, half)
    s.block(-3.67, -1.48, .82, 3.83)
  }
  cushions(furnish(s, F.sofa('#964544'), 3, 1, 2.02, -1.89, -.27),0xd8a771,1)
  const t = furnish(s, F.table('side'), .68, .68, 3.62, -.471)
  stateRooms(s,t)
  tableLamp(s, keys ? -3.686 : .087, -2.56)
  s.view(.84, 3.99, -.35, -.451)
  if (party) {
    actor(s, 'lady', -.8, -.64, .59, 'idle', { mark: 1752, name: 'The singer', color: '#eaa83f' })
    dancers(s, 2.56, .65, '#894043')
    exchange(s, 'nick', 'jordan', -2.5, 2.27, { mark: 1784 }, { mark: 1804 })
    actor(s, 'gatsby', 3.32, 2.28, [-2.62, 2.1], 'talk', { mark: 1824 })
  } else if (keys) {
    actor(s, 'gatsby', 1.77, -1.85, -.49, 'sit', { color: ivory, mark: 3311 })
    actor(s, 'daisy', 2.42, -1.67, -.68, 'sit', { color: ivory, mark: 3322 })
    actor(s, 'nick', -2.48, 1.52, [2, -1.7], 'listen')
  } else if (s.id === 'riders') {
    exchange(s, 'tom', 'gatsby', -.33, -.71, { mark: 3473 }, { mark: 3499 })
    actor(s, 'guest', 1.68, -1.884, -.24, 'sit', { name: 'Mr. Sloane', mark: 3523 })
    actor(s, 'lady', 2.42, -1.638, -.34, 'sit', { name: 'Mrs. Sloane', color: '#5f3930' })
    actor(s, 'nick', -1.91, .43, [2, -1], 'listen')
  } else if (s.id === 'gallery') {
    for (const [i, role] of (['daisy','gatsby','nick'] as const).entries()) {
      const z = -1.39 + i * 1.37
      actor(s, role, -1.7, z, 0, 'walk',
        { mark: [3144,3151,3161][i], color: i < 2 ? ivory : linen })
    }
  } else {
    const alone = s.id === 'father'
    actor(s, 'nick', -.69, -.86, [.85, -.44], 'listen', { mark: s.setting.line })
    actor(s, alone ? 'henry' : 'gatsby', .85, -.449, [-.69, -.86], alone?'weep':'idle',
      { mark: alone ? 5903 : 5229 })
    if (alone) s.point(5929, 'The drawing room', .92, -2.44)
    else s.point(5250, 'Daybreak', -1.5, -3.16, 1.93)
  }
}

export function study(s: Stage) {
  const mansion = ['library', 'calls', 'schedule'].includes(s.id)
  room(s, mansion ? 'gothic' : 'office')
  if (mansion) gothicLibrary(s)
  else office(s)
  if (s.id === 'library' || s.id === 'schedule') {
    const journal = s.id === 'schedule'
    if (journal) furnish(s, F.armchair('#5a3221'), 1.032, 1, .18, -1.01, -.155)
    else {
      furnish(s,F.armchair('#5a3221'),1.032,1,3.441,.756,-1.074)
      furnish(s,F.table('cafe'),.918,.918,.18,-1.248)
    }
    actor(s, journal ? 'henry' : 'wolfshiem', .18, -.907, -.155, 'sit',
      { mark: s.setting.line, name: journal ? 'Henry Gatz' : 'Owl Eyes' })
    actor(s, 'nick', -1.59, -.429, [.18, -.907], 'listen', { color: linen })
    if (!journal) {
      actor(s, 'jordan', 1.72, -.227, [.18,-.91], 'listen', { mark: 1575 })
      s.point(1547, 'The uncut books', -4.99, -1.25)
    } else s.point(6148, 'The schedule', .121, -.49, 1.02)
    tableLamp(s, 1.36, -1.45)
    s.view(-.598, 2.582, .18, -.8, 1.026)
    return
  }
  writingDesk(s, .08, -1.03, PI)
  fan(s, .169, .782, -.866)
  furnish(s, F.chair(), .5, .5, .09, -1.835)
  const wolf = s.id === 'office'
  actor(s, wolf ? 'wolfshiem' : 'nick', .092, -1.8, 0, 'sit', { mark: s.setting.line, color: navy })
  if (wolf) {
    actor(s, 'nick', -1.39, -.33, [.09, -1.8], 'listen', { mark: 6055 })
    actor(s, 'lady', 2.28, 1.33, [-1.39, -.33], 'listen', { name: 'Stella', color: '#886951', mark: 6035 })
  } else if (s.id === 'bonds') {
    for (const a of [-1, 1]) {
      writingDesk(s, 3.145 * a, 1.65, PI)
      furnish(s, F.chair(), .5, .5, 3.145 * a, .873)
      actor(s, 'guest', 3.145 * a, .873, 0, 'sit')
    }
  } else {
    s.point(s.id === 'phone' ? 5491 : 5800, 'The telephone', -.411, -.93, 1.36)
    if (s.id === 'calls') {
      s.point(5847, 'Wolfshiem’s letter', .3, -1.18, 1.13)
    }
  }
  s.view(-1.72, 2.29, 0, -1.156)
  tableLamp(s, 2.82, -2.51)
}

export function bedroom(s: Stage) {
  const suite = s.id === 'shirts'
  room(s, suite ? 'boudoir' : s.id === 'mckee' ? 'flat' : 'bridal')
  furnish(s, F.bed(), 2.042, 2.23, -2.26, -2.29)
  tableLamp(s, -3.76, -2.58)
  tableLamp(s, -.757, -2.664, true)
  chamber(s)
  if (suite) {
    actor(s, 'gatsby', 1.44, -.882, [-1, -.66], 'listen', { mark: 3168, color: ivory })
    actor(s, 'daisy', -.21, .19, [1.44, -.88], 'weep', { mark: 3190, color: ivory })
    actor(s, 'nick', -2.793, .61, [1.44, -.88], 'idle')
    s.point(3205, 'The bay beyond the windows', .07, -3.44)
  } else if (s.id === 'bridal') {
    actor(s, 'daisy', -.94, -.69, -half, 'weep', { color: ivory, mark: 2615 })
    actor(s, 'jordan', .391, -.83, -half, 'listen', { mark: 2632 })
  } else if (s.id === 'mckee') {
    actor(s, 'guest', -2.198, -1.481, -.1, 'sit', { y: .144, name: 'Mr. McKee', mark: 1316 })
    actor(s, 'nick', -.561, -1.533, -half, 'listen')
  } else {
    actor(s, 'gatsby', -.22, -.725, .83, 'embrace', { mark: 5319, color: '#716748' })
    actor(s, 'daisy', .083, -.411, .83 - PI, 'embrace', { color: ivory })
  }
  s.view(1.15, 3.43, -.214, -.861)
}

export function plaza(s: Stage) {
  room(s, 'hotel')
  cushions(furnish(s, F.sofa('#87774f'), 3, 1, -.85, -2.21),0xc99d5e,1)
  plazaService(s)
  tableLamp(s, -3.11, -2.1)
  furnish(s, F.table('side'), .65, .65, 2.08, -1.73)
  fan(s, 2.08, .721, -1.73)
  furnish(s, F.armchair('#ad754b'), 1, .98, 3.71, -.42, -half)
  tableLamp(s, 3.72, .52, true)
  actor(s, 'daisy', -.557, -2.14, .17, 'sit', { mark: 4410, color: ivory })
  actor(s, 'jordan', 3.65, -.424, -half, 'sit')
  actor(s, 'nick', -3.396, -.084, [1, 0], 'listen')
  const tom = actor(s, 'tom', -2.61, .504, [1.54,-.425], 'idle', { mark: 4462 })
  const jay = actor(s, 'gatsby', 1.54, -.425, [-.6, 0], 'listen', { mark: 4517, color: pink })
  s.follow(4564, 'Tom Buchanan', tom)
  s.follow(4604, 'Jay Gatsby', jay)
  s.point(4652, 'Daisy Buchanan', -.55, -2.14, 1.5)
  s.follow(4696, 'Jay Gatsby', jay)
  s.point(4795, 'The hall', 0, rear-.43)
  s.view(-.688, 3.886, -.58, -.76, 1.295)
}

export function cafe(s: Stage) {
  const tea = s.id === 'plazaTea'
  room(s, tea ? 'palms' : s.id === 'cellar' ? 'cellar' : 'club')
  clubRoom(s)
  bar(s.fixed, -4.16, -.28, half)
  s.block(-4.16, -.28, .98, 3.89)
  for (const [x, z] of [[3.74, -2.51],[3.27, 2.37],[-2.35, -2.87],[0, 0]]) {
    const g = furnish(s, F.table('cafe'), .94, .94, x, z)
    if (tea) teaService(g, .76)
    else {
      restaurantTable(g,s.id==='cellar')
      candle(g, -.014, .76, .283)
    }
    for (const k of [-1, 1]) furnish(s, F.chair(), .5, .5, x + k * .823, z, -k * half)
    if (x !== 0) actor(s, x > 3.7 ? 'guest' : 'lady', x - .823, z, half, 'sit', { color: z < 0 ? '#856948' : '#e8af94' })
  }
  actor(s, 'nick', -.822, 0, half, 'sit', { mark: s.setting.line })
  if (s.id === 'cellar') {
    furnish(s, F.chair(), .5, .5, 0, -.848)
    actor(s, 'wolfshiem', 0, -.844, -.26, 'sit', { mark: 2349 })
    actor(s, 'gatsby', .823, 0, -half, 'sit', { mark: 2423, color: linen })
    s.point(2471, 'Wolfshiem’s cuff buttons', -.23, -.55, .85)
    actor(s, 'tom', 2.369, 1.599, -half, 'sit', { mark: 2531 })
  } else if (tea) actor(s, 'jordan', .823, 0, -half, 'sit', { mark: 2557 })
  s.view(-.44, 2.896, 0, -.347, 1.02)
}

export function elevator(s: Stage) {
  s.inside = true
  s.view(1.12, 1.341, -.19, -.6)
  liftCab(s)
  exchange(s, 'guest', 'nick', -.21, -.65, { name: 'Mr. McKee', mark: 1302 })
  landing(s)
}
