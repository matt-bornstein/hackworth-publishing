import * as F from '../../furniture'
import { actor, alternate, ivory, linen, navy } from '../acting'
import { furnish } from '../dressing'
import { score } from '../gatsby/score'
import { bottleGlass, setting, tumblerGlass } from '../interiors/service'
import { craft, print } from '../interiors/studio'
import type { Stage } from '../stage'
import { half, PI } from '../workshop'

type Seat = [x: number, z: number, yaw: number]
function chair(s: Stage, x: number, z: number, yaw: number): Seat {
  furnish(s,F.chair(),.502,.505,x,z,yaw)
  return [x,z,yaw]
}

// Jordan's own party is across the garden, not a second name for
// Lucille's table. Leave two of the nine places free until line 1513.
function eastEggTable(s: Stage) {
  const x = 6.573, z = 4.514
  const dining = furnish(s,F.table('dining'),3.1,1.2,x,z,half)
  const rows = [-1.106,-.369,.369,1.106]
  craft(dining,'First supper · nine place settings',m=>{
    for (const k of [-1,1]) for (const row of rows) {
      m.at([-row,.775,k*.39],[0,k<0 ? PI : 0,0],()=>{
        setting(m,row*k>0?'greens':'supper')
        tumblerGlass(m,[.218,0,-.17])
      })
    }
    m.at([1.327,.775,0],[0,half,0],()=>setting(m,'supper'))
    bottleGlass(m,[-.49,.775,0],print.champagne)
  })
  const seats = [-1,1].flatMap(k=>rows.map(row=>chair(s,x+k*.963,z+row,-k*half)))
  const head = chair(s,x,z-1.904,0)
  const colours = ['#56555f','#945156','#3d404f','#448774','#302d32','#996a8e']
  s.company.push(()=>{
    const r=score(s)
    // The conversation passes down the table. When the newcomers arrive
    // at the empty seats, turn to them; make way for the aside at 1525.
    const turns = [[1406,1417,1424],[1438,1450,1487],[1487,1491,1507]]
    for (const [i,[u,v,yaw]] of seats.slice(2).entries()) {
      const spouse = i%2 ? -1 : 1
      const [first,reply,end]=turns[i>>1]
      const home=yaw-Math.sign(yaw)*spouse*.44
      const turn=Math.atan2(seats[1][0]-u,seats[1][1]-v)-home
      const towardVisitors=Math.atan2(Math.sin(turn),Math.cos(turn))
      actor(s,i%2?'lady':'guest',u,v,yaw,(_,line,p)=>{
        const aside=r.ease(line,1507.356,1513)-r.ease(line,1525,1528)
        p.rotation.y=home+towardVisitors*aside
        return line>=(i%2?reply:first)&&line<(i%2?end:reply)?'sitTalk':'sit'
      },{name:`East Egg couple ${1+(i>>1)} · ${i%2?'wife':'husband'}`,color:colours[i],delay:i*.74})
    }
    actor(s,'guest',...head,alternate(1.58,'sitTalk','sit'),{
      name:'Jordan’s undergraduate escort',color:'#645748',delay:3.41,
    })
  })
  return seats
}

function westSeat(s: Stage, north: boolean) {
  const x = -5.579, z = north ? 3.579 : 5.117
  return chair(s,x,z,Math.atan2(-6.41-x,4.33-z))
}

export function introductions(s: Stage) {
  eastEggTable(s)
  for (const [i,role] of (['jordan','nick'] as const).entries()) {
    const west = westSeat(s,!i)
    actor(s,role,...west,'listen',{ color:i?ivory:undefined, mark:i?1406:1424 })
  }
  s.point(1450,'Three Mr. Mumbles',-6.41,4.33,1.425)
  s.point(1466,'Lucille',-6.27,3.487,1.49)
  s.point(1513,'The East Egg table',6.573,4.514,1.43)
  s.point(1528,'Jordan Baker',.449,1.543)
}

export function firstMeeting(s: Stage) {
  furnish(s,F.table('cafe'),.92,.92,0,0)
  const seats = [-1.71,.22,1.91,3.28].map(a=>chair(s,.84*Math.sin(a),-.84*Math.cos(a),-a))
  const host = actor(s,'gatsby',...seats[1],'sit',{ color:ivory })
  actor(s,'nick',...seats[0],'sit',{ color:linen })
  const jordan = actor(s,'jordan',...seats[2],'sit')
  actor(s,'lady',...seats[3],'sit',{name:'The laughing guest',color:'#ce7851'})
  const butler = actor(s,'guest',1.31,-4.273,0,'idle',{name:'Gatsby’s butler',color:navy})
  s.point(1589,'The dance floor',-2.72,-1.92)
  s.follow(1613,host.name,host,1.49)
  s.follow(1665,butler.name,butler)
  s.follow(1673,jordan.name,jordan,1.46)
  s.point(1707,'The orchestra',-.3,-6.76)
  s.follow(1720,host.name,host)
  s.follow(1737,butler.name,butler)
  s.follow(1746,jordan.name,jordan)
}

export function secondParty(s: Stage) {
  const daisysSeat = westSeat(s,false), nicksSeat = westSeat(s,true)
  const hostsSeat = chair(s,-5.527,4.361,-half)
  for (const [i,x,z] of [[0,-7.074,3.649],[1,-7.24,5.026]]) {
    const seat = chair(s,x,z,Math.atan2(-6.41-x,4.33-z))
    actor(s,'lady',...seat,alternate(i*5.7,'sitTalk','sit'),{
      name:i ? 'A friend of Miss Baedeker' : 'The lady from the golf club',color:i?'#814756':'#576c5f',
    })
  }
  actor(s,'gatsby',...hostsSeat,'listen',{color:ivory})
  const daisy=actor(s,'daisy',...daisysSeat,'listen',{color:ivory})
  actor(s,'tom',-2.94,1.62,1.892,'idle',{mark:3617})
  actor(s,'nick',...nicksSeat,'listen',{color:ivory})
  s.follow(3588,'Daisy and Gatsby',daisy)
  s.point(3622,'The star and her director',16.12,18.71)
  s.follow(3631,'Daisy and Gatsby',daisy)
  s.point(3657,'The supper table',-6.41,4.33,1.437)
  s.point(3672,'Miss Baedeker',-6.27,3.487,1.424)
  s.point(3703,'Under the plum tree',16.12,18.71)
}
