import type { Stage } from '../../world/stage'
import type { Visit } from './story'
import { apartments } from './palazzo/deserted'
import { chandelier, flambeauSockets, hearth, sconce } from './palazzo/fixtures'
import { tastingRooms } from './palazzo/salon'
import { Palace } from './palazzo/shop'
import { landing, staircase } from './palazzo/stair'
import { ceiling, compass, pavement, wall } from './palazzo/stone'
import { canal, casement } from './palazzo/windows'

export { stairPath } from './palazzo/stair'

const { PI } = Math

// The paintings, gems, accounts and wine belong to four different trades.
// Each wing is a second route through the rooms, not a painted backdrop.
function salon(p: Palace) {
  const { s } = p
  s.bounds = [-10.54,10.54,-4.5,5.88]
  pavement(p,-5.35,5.35,-4.5,5.88,'ivory')
  compass(p,0,2.32,1.553)
  const top = ceiling(p,-5.2,5.2,-4.35,5.73,4.57,.86,'fresco')
  const windows = [
    {at:-7.94,r:.86,sill:.79,spring:2.53,rise:.82},
    {at:-2.69,r:.646,sill:.701,spring:2.71,rise:.68},
    {at:0,r:1.19,sill:.604,spring:2.81,rise:1.19},
    {at:2.69,r:.646,sill:.701,spring:2.71,rise:.68},
    {at:7.94,r:.86,sill:.79,spring:2.53,rise:.82},
  ]
  wall(p,[-10.54,-4.5],[10.54,-4.5],4.72,windows)
  wall(p,[10.54,5.88],[-10.54,5.88],4.72)
  for (const light of windows) casement(p,light.at,-4.5,0,light,light.at===0,light.at===0)
  canal(p,[0,0,-4.5],0)
  for(const k of [-1,1]) {
    const a = k<0?-10.54:5.35, b=k<0?-5.35:10.54
    pavement(p,a,b,-4.5,.69,k<0?'sea':'timber')
    pavement(p,a,b,.69,5.88,k<0?'timber':'red')
    wall(p,[k*5.35,-4.5],[k*5.35,5.88],4.72,[{at:-2.37,r:.942},{at:3.14,r:1.014}],'paired')
    wall(p,[k*10.54,k<0?5.88:-4.5],[k*10.54,k<0?-4.5:5.88],4.16)
    wall(p,[a,.69],[b,.69],4.16,[{at:k*7.88,r:.936}],'paired')
    for(const z of [-4.5,.69]) ceiling(p,a+.15,b-.15,z+.15,z+5.04,3.887,.457,'coffers')
    sconce(p,[k*10.369,1.953,-1.48],-k*PI/2,6.2)
  }
  chandelier(p,[-1.18,3.146,1.42],top)
  hearth(p,4.77,.484,-PI/2)
  sconce(p,[-8.05,1.976,5.708],PI,6.72)
  tastingRooms(p)
  s.hideaway(9.718,4.135,-PI/2)
}

// The lower vestibule fits in the missing corner of the plan. Its far
// grille looks *under* the music room; there is no walkable overlap.
function descent(p: Palace) {
  const { s } = p
  s.bounds=[-9.52,6.3,-14.35,5.32]
  s.walls.push([-9.52,-5.4,-8.9,-.895],[5.4,6.3,-4.75,5.32])
  staircase(p)
  pavement(p,-5.4,5.4,-.895,5.32,'red')
  pavement(p,-9.52,-5.4,-.895,5.32,'timber')
  pavement(p,-5.4,5.4,-4.75,-.895,'sea')
  pavement(p,-5.4,2.1,-8.9,-4.75,'timber')
  pavement(p,2.1,6.3,-8.9,-4.75,'flags',landing)
  compass(p,-.86,2.369,1.218)
  const top = ceiling(p,-5.25,5.25,-.745,5.17,4.226,.713,'fresco')
  ceiling(p,-9.37,-5.55,-.745,5.17,3.842,.457,'coffers')
  ceiling(p,-5.25,5.25,-4.6,-1.045,3.872,.474,'coffers')
  ceiling(p,-5.25,1.95,-8.59,-4.9,3.82,.49,'coffers')
  ceiling(p,2.25,6.15,-8.59,-4.9,landing+3.455,.467,'crypt')
  const windows = [-2.8,.746,3.742].map(at=>({at,r:.841,sill:.784,spring:2.589,rise:.823}))
  wall(p,[5.4,-4.75],[5.4,5.32],4.41,windows)
  for(const light of windows) casement(p,5.4,light.at,-PI/2,light,false,light.at>0)
  // The burial chamber projects under the paving of the quay. Keep the
  // water beyond its east wall, not at eye level inside the catacombs.
  canal(p,[6.45,0,0],-PI/2)
  wall(p,[5.4,5.32],[-9.52,5.32],4.41)
  wall(p,[-9.52,5.32],[-9.52,-.895],4.11)
  wall(p,[-5.4,5.32],[-5.4,-.895],4.41,[{at:2.47,r:.947}],'paired')
  wall(p,[-5.4,-.895],[-5.4,-8.74],4.11)
  wall(p,[-9.52,-.895],[5.4,-.895],4.41,[{at:.16,r:.84,spring:2.593}],'torch')
  wall(p,[-5.4,-4.75],[5.4,-4.75],4.11,[{at:0,r:1.082,spring:2.315}],'paired')
  wall(p,[2.1,-8.74],[2.1,-4.75],4.11)
  wall(p,[-5.4,-8.74],[2.1,-8.74],4.11,[{at:0,r:1.032,spring:2.34,rise:.851}])
  wall(p,[2.1,-4.75],[2.1,-8.74],3.61,[],'stone',landing)
  wall(p,[6.3,-8.74],[6.3,-4.75],3.61,[],'stone',landing)
  wall(p,[2.1,-8.74],[6.3,-8.74],3.61,[{at:4.2,r:1.032,spring:2.34,rise:.851}],'stone',landing)
  wall(p,[6.3,-4.75],[2.1,-4.75],3.61,[{at:4.2,r:1.05,spring:1.67}],'plain',landing)
  flambeauSockets(p)
  chandelier(p,[-1.18,3.015,1.522],top)
  sconce(p,[-9.35,1.887,3.78],PI/2,5.89)
  sconce(p,[-3.242,2.126,-4.58],0,4.3)
  apartments(p)
  s.hideaway(-8.662,.004)
}

export function palazzo(s: Stage, v: Visit) {
  s.inside = true
  const p = new Palace(s)
  if (v.beat==='vow') salon(p)
  else if (v.beat==='descent') descent(p)
  else throw new Error(`Not a palazzo visit: ${v.id}`)
  p.cast()
}
