import { Vector3 } from 'three'
import { brass, bronze, gilt, tone } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { Growth, leaves, plant } from '../../../world/botany/growth'
import { pleated } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { group, half, random } from '../../../world/workshop'
import { bluff } from './shores'
import { bark, canvas, copper, dye, flint, frame, hemp, iron, make, oak, origin, plank, station, stone } from './studio'

const { sin,cos } = Math

function basket(m: Workshop) {
  radial(30,a=>{
    m.rod(oak,[.167*sin(a),.012,.167*cos(a)],[.217*sin(a),.312,.217*cos(a)],.008,.006,7)
  })
  for (let i=0;i<=18;i++) {
    m.tube(i%4===2?dye(hemp,0x884428):hemp,sequence(120,j=>{
      const a = j*tau/120, r = .166+.0028*i+.01*cos(a*15+pi*i)
      return [r*sin(a),.011+i*.016,r*cos(a)]
    }),.009,6,0,true)
  }
  m.disc(plank,[0,.012,0],.17,.023)
  m.hoop(oak,[0,.309,0],.221,.014,48,9)
  for (const k of signs) m.tube(oak,[[.208*k,.284,.058],[.236*k,.369,.081],[.261*k,.381,0],
    [.236*k,.369,-.081],[.208*k,.284,-.058]],.013,8,24)
  for (let i=0;i<17;i++) {
    const a = i*2.4, r = .169*Math.sqrt(i/17)
    m.bead(dye(canvas,i%3?0xff9135:0xb52f2f),[r*sin(a),.389-.551*r,r*cos(a)],[.064,.076,.057],13,8)
  }
}

/** A sapling frame with half-lapped rush mats, an open smoke hole and
 * enough width under the pierced door head to enter and turn around. */
function shelter(s: Stage, dream: boolean) {
  const x = 8, z = 6.9
  const g = station(s.fixed,dream?'Michael’s shelter':'The reed shelter above the bay',x,z,pi)
  const radius = (h: number)=>1.815-.111*h-.083*h**2.457-1.048*Math.max(0,h-2.273)**2
  const point = (a: number,h: number,dr: number): P=>{
    const r = radius(h)+dr
    return [r*sin(a),h,r*cos(a)]
  }
  const step = tau/24
  const red = dye(canvas,dream?0xde5633:0x9c663c)
  make(g,'Bound poles · the crown open to the stars',m=>{
    for (let i=0;i<24;i++) {
      const a = i*step, door = i<2 || i>21
      const low = door?2.163:0
      if (i!==0 && i!==1 && i!==23) {
        m.tube(bark,sequence(30,j=>point(a,2.718*j/29,0)),[.069,.046,.032],12)
      }
      for (let n=door?7:0;n<9;n++) {
        if (!dream && i>5 && i<10 && n===4) continue
        const shade = n===2 || n===7 ? red : dye(canvas,dream?0xffdcad:0xe4b573)
        m.patch(tone(shade,.821+.128*sin(i*9+n)),8,7,(u,v)=>{
          const h = Math.max(low,Math.min(2.718,(n+v)*.309))
          const d = .046+.016*(1-v)-.061*sin(pi*u)+.008*sin(5*tau*u)
          return [...point(a+u*step,h,d),.76+.22*sin(pi*v),u*.481,h]
        })
      }
      m.tube(hemp,sequence(64,j=>point(a+(door?.5:.043),low+(2.718-low)*j/63,.058)),.009,8)
      if (!door) {
        m.tube(hemp,sequence(53,j=>point(a+step*j/52,2.13+.031*sin(tau*j/13),.039+.032*cos(tau*j/13))),.009,8)
      }
    }
    for (const h of [.081,.973,1.181,2.177,2.59,2.711]) {
      const arc = h<2.16?tau-4*step:tau
      m.tube(oak,sequence(93,j=>point((tau-arc)/2+j*arc/92,h,-.043)),.023,8)
    }
  })
  for (let j=0;j<=54;j++) {
    const a = 2*step+(tau-4*step)*j/54
    s.block(x-1.532*sin(a),z-1.532*cos(a),.724,.724)
  }
  make(g,'The roll on a bed of rushes',m=>{
    m.block(dye(canvas,0x96673e),[0,.044,-.824],[1.382,.088,.537],.018)
    for (let i=-18;i<=18;i++) {
      m.rod(i%5===0?red:hemp,[i*.036,.092,-1.087],[i*.036,.092,-.566],.018)
    }
    m.rod(tone(canvas,.61),[-.64,.198,-.928],[.629,.198,-.928],.119,.119,22)
    for (const k of signs) {
      m.at([k*.628,.198,-.928],[0,0,-k*half],()=>{
        m.disc(hemp,origin,.119,.031)
        m.tube(red,sequence(124,j=>[.00087*j*cos(j*.22),.018,.00087*j*sin(j*.22)]),.006,6)
      })
    }
  })
  s.block(x,z+.825,1.471,.639)
  make(g,'An open basket of fruit',basket,[frame(.827,0,-.11)])
  s.block(x-.827,z+.11,.581,.518)
}

function poles(m: Workshop) {
  for (const k of signs) {
    for (const j of signs) {
      const x = 1.61*k, z = 1.41*j
      m.rod(bark,[x,-.123,z],[x,2.388,z],.103,.078,15)
      m.tube(hemp,sequence(169,i=>{
        const a = i*tau/25
        return [x+.092*sin(a),2.018+i*.000711,z+.09*cos(a)]
      }),.01,9,0,false,.081)
      m.rod(oak,[x,2.164,z],[0,3.271,z],.079)
      m.rod(oak,[x,1.726,z],[x-.539*k,2.209,z],.047)
    }
    m.rod(bark,[k*1.609,2.163,-1.649],[k*1.609,2.163,1.649],.082)
    m.rod(oak,[k*1.556,2.184,1.41],[k*1.556,2.184,-1.41],.046)
    m.rod(bark,[-1.658,2.186,k*1.414],[1.658,2.186,k*1.414],.064)
    m.rod(oak,[.671*k,.006,1.413],[.671*k,2.202,1.413],.063)
  }
  m.rod(bark,[0,3.284,-1.868],[0,3.284,1.817],.093)
  for (let i=-4;i<=4;i++) for (const k of signs) {
    m.rod(oak,[0,3.258,.374*i],[1.913*k,2.051,.374*i],.029)
  }
}

/** Big overlapping leaves hanging down the pitches; a vein on either
 * side of the seam, and actual broad running stitches through both. */
function sewnRoof(s: Stage, dream: boolean) {
  const x = -8.2, z = 10.72
  const g = station(s.fixed,dream?'Wendy’s house of leaves':'The hut fast going to decay',x,z,pi)
  make(g,'Crossed uprights and pitched rafters',poles)
  const foliage = new Growth(p=>.018*Math.sin(p.z)**2)
  const rng = random(183)
  make(g,'A roof stitched with tendrils',m=>{
    for (const k of signs) for (let j=0;j<5;j++) {
      const x = k*j*.354, y = 3.373-j*.246
      for (let i=-6;i<=6;i++) {
        if (!dream && i<0 && j%2 && rng()>.42) continue
        const z = .257*i
        const p = new Vector3(x,y,z)
        const d = new Vector3(k*.562,-.414,.086*rng()-.043)
        const hue = dream ? (i%3?0x9fc13b:0x4fa856) : (rng()<.5?0x7a963c:0x958142)
        pleated(foliage,p,d,.196,.079,hue,3,k*.16)
      }
      if (dream) {
        m.tube(hemp,sequence(213,i=>{
          const t = i/212
          return [x+k*(.082+.021*cos(t*91)),y+.043*sin(26*pi*t),t*3.091-1.546]
        }),.009,8,0,false,.083)
      }
    }
    for (const k of signs) {
      m.at([k*1.597,0,0],[0,k*half,0],()=>{
        for (const j of signs) {
          for (let i=0;i<13;i++) {
            if (!dream && j<0 && i%4===0) continue
            const w = i>5 && i<11?.639:1.391
            m.block(plank,[j*(1.4-w/2),.099+i*.169,0],[w,.166,.057],.007)
          }
        }
        for (let i=-3;i<=3;i++) m.rod(oak,[.181*i,.978,0],[.181*i,1.912,0],.012)
      })
      for (let i=0;i<12;i++) {
        const seed = rng()
        if (dream || seed<.79) m.block(oak,[k*1.139,.089+i*.179,1.412],[.901,.178,.056],.008)
        m.rod(bark,[k*1.621,.097+i*.171,-1.423],[0,.097+i*.171,-1.423],.086,.076,9)
      }
    }
    for (let j=0;j<5;j++) m.rod(oak,[.936,.101+j*.061,-1.26],[.751,.126+j*.061,-.862],.025)
    m.block(plank,[.761,.415,-1.009],[1.052,.082,.612],.014)
    for (const k of signs) for (const j of signs) {
      const p = .76+k*.422, q = -1.011+j*.232
      m.rod(bark,[p,0,q],[p,.38,q],.049)
    }
    m.block(canvas,[.673,.513,-1.011],[.813,.111,.521],.034)
    for (let j=0;j<6;j++) {
      const y = .089+j*.297
      for (const x of [-1.579,-.638,.638,1.579]) m.bead(bronze,[x,y,1.523],.018,11)
    }
  })
  plant(g,foliage.finish('Bowed and pleated roof leaves'),leaves())
  make(g,'The work basket',basket,[frame(-.749,0,-.808)])
  for (const k of signs) {
    s.block(x+k*1.599,z,.277,3.036)
    s.block(x+k*1.128,z-1.399,1.104,.267)
  }
  s.block(x,z+1.411,3.331,.234)
  s.block(x-.761,z+1.018,1.139,.725)
  s.block(x+.749,z+.808,.581,.544)
}

/** The high point has a stripped windlass and a compass rose. The
 * traverse behind the brow and the path out to its lip are both open. */
function lookout(s: Stage) {
  const x = -8.176, z = .517, y = bluff(x,z)
  const g = station(s.fixed,'The lookout above Kidd’s Creek',x,z)
  g.position.y = y
  make(g,'Compass rose in a stolen capstan',m=>{
    m.turn(flint,origin,[[-.31,.38],[.076,.373],[.096,.351],[.113,.311],[.211,.258]],16)
    m.flutes(bark,origin,13,[[.221,.264,0],[.339,.253,.021],[.763,.228,.027],[.86,.239,0]],.232)
    m.turn(oak,origin,[[.79,.246],[.818,.323],[.874,.369],[.892,.377],[.926,.362]],48)
    m.tube(hemp,sequence(361,i=>{
      const a = tau*i/72
      return [.26*sin(a),.231+.031*a/tau,.26*cos(a)]
    }),.016,12,0,false,.103)
    m.disc(brass,[0,.931,0],.316,.029,64)
    m.disc(stone,[0,.944,0],.281,.017,64)
    radial(16,(a,i)=>m.at([0,.958,0],[0,a,0],()=>{
      const r = i%4===0?.258:i%2?.147:.203
      for (const k of signs) {
        m.face(k>0?copper:iron,[0,0,0],[[0,0],[.027*k,.101],[0,r]])
      }
      screw(m,[0,.019,.314],.008)
    }))
    m.hoop(bronze,[0,.971,0],.292,.017,68,7)
    m.bead(brass,[0,.963,0],[.038,.024,.038],16,7)
  })
  s.block(x,z,.863,.849)
  const needle = group(s.live,x,y+.981,z)
  needle.name = 'Wavering needle over the creek'
  make(needle,'Blue steel and the red point',m=>{
    m.rod(iron,[0,0,-.239],origin,.001,.013,12)
    m.rod(dye(oak,0xef5437),origin,[0,0,.244],.014,.001,12)
    m.at(origin,front,()=>m.disc(gilt,origin,.019,.026))
  })
  s.script!.details.push(t=>{ needle.rotation.y = -.291+.053*sin(t*2.12) })
  const posts = []
  const first = -10.57, span = 1.261
  for (let j=0;j<4;j++) {
    const p = first+j*span, q = -.57
    posts.push(frame(p,bluff(p,q),q))
    s.block(p,q,.221,.306)
  }
  make(s.fixed,'Lookout · split posts',m=>{
    m.tube(bark,[[0,-.198,0],[.02,.641,.031],[.015,1.167,0]],[.085,.061,.048],14,14)
    m.tube(hemp,sequence(158,i=>{
      const a = 4*tau*i/157
      return [.015+.068*cos(a),.852+.027*a/tau,.017+.068*sin(a)]
    }),.013,9,0,false,.077)
  },posts)
  make(s.fixed,'The lookout rail',m=>{
    for (let i=0;i<3;i++) {
      m.tube(hemp,sequence(128,j=>{
        const t = j/127, p = first+(i+t)*span
        return [p,bluff(p,-.57)+.926-.123*sin(t*pi),-.57]
      }),.021,12,0,false,.124)
    }
  })
  s.block(first+1.5*span,-.57,3*span,.187)
}

export function headland(s: Stage,dream: boolean) {
  shelter(s,dream)
  sewnRoof(s,dream)
  lookout(s)
}
