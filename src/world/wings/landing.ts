import * as F from '../../furniture'
import { brass, bronze, ebony, gilt, ivory, walnut } from '../../furniture/finishes'
import { front, oval, pi, signs } from '../../furniture/workshop'
import { furnish } from '../dressing'
import { rack } from '../interiors/collections/leisure'
import { floor, mounted, plaque } from '../interiors/collections/shop'
import { envelope } from '../interiors/curios'
import { dial } from '../interiors/heirlooms/bench'
import { entrance } from '../interiors/joinery'
import { scheme } from '../interiors/schemes'
import { craft, darkWood, enamel, frame, mirror, moulding, print } from '../interiors/studio'
import type { Stage } from '../stage'
import { box, group, half, put, surface } from '../workshop'
import { supporting } from './company'
import { paving, runner, soffit, stringing } from './finishes'
import { post } from './fixtures'
import { lining, partition } from './joinery'

/** At the top-floor stop, the car opens onto a lift lobby. Behind its
 * grille is a second little room for the night porter and the post. */
export function landing(s: Stage) {
  const west = -4.28, east = 4.4, split = 1.528
  const end = -6.24, gate = -1.796, mid = (end+gate)/2, depth = gate-end
  const q = scheme(s,'flat')
  const g = group(s.fixed,(west+east)/2,0,mid)
  g.name = 'Metropolitan · lift lobby'
  s.bounds = [west+.327,east-.327,end+.389,1.904]
  paving(g,q,east-west,depth,'mosaic')
  stringing(g,q,east-west,depth)
  for (const [l,r] of [[west,split-.09],[split+.09,east]]) {
    const bay = group(s.fixed,(l+r)/2,0,mid)
    soffit(s,q,bay,r-l,depth)
    if (r < east) runner(bay,q,-.121,-.117,3.678,1.626)
  }
  partition(s,q,split,mid,-half,depth,[{center:0,width:1.839}])
  const wall = (x: number, z: number, yaw: number, w: number) => {
    const face = group(s.fixed,x,0,z,yaw)
    box(face,q.wall,w,q.height,.18,0,q.height/2,-.09)
    lining(face,q,w)
    return face
  }
  const wallA = wall(west,mid,half,depth+.32)
  wall(east,mid,-half,depth+.32)
  wall((west+east)/2,end,0,east-west)
  const door = mounted(s,'Lacquer doors across the landing',[-.621,0,end+.031],0,m=>entrance(m,q))
  plaque(door,'No.  10',.339,[0,1.644,.222])
  // Only the returns to either side of the gate are infilled. The car
  // sill overlaps the landing tile right across the thickness of the wall.
  const span = .669
  for (const k of signs) {
    const edge = k<0 ? -west : east
    const w = edge-span
    wall(k*(span+w/2),gate,pi,w)
    s.block(k*(span+w/2),-1.712,w,.527)
    // The lobby is wider than the car. Stop at the cab sides instead of
    // treating the two voids behind the landing wall as additional floor.
    const returnWidth = edge-1.683
    s.block(k*(edge-returnWidth/2),.236,returnWidth,4.02)
  }
  box(s.fixed,surface('panel'),span*2,.841,.16,0,2.719,gate+.08)
  box(s.fixed,surface('marble'),span*2,.037,.272,0,-.017,gate+.062)
  const casing = mounted(s,'Floor landing · service bell and doors',[0,0,gate],pi,m=>{
    for (const k of signs) {
      m.block(bronze,[k*.768,1.159,.051],[.146,2.315,.109],.008)
      m.block(brass,[k*.768,.097,.053],[.226,.193,.134],.011)
      for (let i = -2; i <= 2; i++) m.rod(brass,[k*.768+i*.024,.159,.117],[k*.768+i*.024,2.303,.117],.009)
      m.block(gilt,[k*.768,2.247,.112],[.193,.119,.077],.009)
    }
    m.block(walnut,[0,2.427,.097],[1.836,.259,.191],.019)
    moulding(m,brass,[0,2.421,.194],1.566,.178,.039,true)
    for (let i = 0; i < 7; i++)
      m.rod(i%2 ? bronze : brass,[-.661,.006,.059+i*.022],[.661,.006,.059+i*.022],.005)
    m.at([1.154,1.312,.047],front,() => {
      m.mould(bronze,[0,0,0],[[0,oval(.153,.383,.057)],[.028,oval(.153,.383,.057)]])
      for (const k of signs) {
        m.disc(brass,[0,.036,k*.079],.053,.022,19)
        m.disc(k===-1 ? ivory : ebony,[0,.05,k*.079],.039,.03,21)
      }
    })
  })
  plaque(casing,'METROPOLITAN',.792,[0,2.427,.197])
  craft(wallA,'Mirror in the waiting room',m=>mirror(m,[0,1.846,.028],1.137,1.219,false))
  furnish(s,F.armchair('#844935'),1.081,1.047,-3.323,-5.126,.598)
  const phone = furnish(s,F.table('side'),.712,.689,-2.142,-5.565)
  put(phone,F.telephone(),0,.724,0)
  floor(s,'Sunday post and magazines',-3.524,-3.786,.804,.561,.923,m=>rack(m,[print.tribune,print.post,print.tattle]))
  floor(s,'Night porter’s stamp and wire trays',2.994,-5.543,1.946,.79,0,post)
  mounted(s,'Porter’s station · mail slots',[2.994,0,end+.046],0,m=>{
    m.block(darkWood,[0,1.748,.053],[1.977,.941,.112],.011)
    for (let j = -1; j <= 1; j++) for (let i = -2; i <= 2; i++) {
      const x = i*.375, y = 1.521+j*.232
      m.block(enamel(0x435d55),[x,y+.216,.121],[.362,.221,.017],.008)
      moulding(m,brass,[x,y+.216,.128],.304,.181,.017,true)
      m.block(ebony,[x,y+.236,.139],[.249,.033,.014])
      m.bead(brass,[x+.111,y+.169,.144],.015)
      if ((i+j)%3===0) m.at([x,y+.244,.155],[.436,0,0],()=>envelope(m,[0,0,.045],0))
    }
    dial(m,[0,2.542,.044],.222,11,57)
  })
  mounted(s,'Night clerk’s handbill',[east-.036,0,-3.914],-half,m=>frame(m,[0,1.655,.027],.776,.923,print.certificate))
  s.hideaway(3.32,-2.687,pi)
  // The lift script owns his turn, objection and return to the control.
  supporting(s,'guest','The elevator boy','#743740',[1.341,-.419],pi,'idle',{hat:'page'})
}
