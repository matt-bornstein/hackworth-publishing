import { paint, tone, type Paint } from '../../../furniture/finishes'
import { front, mix, oval, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { birch, cane, carve, chain, copper, cream, daisy, furnish, gold, ink, iron, knot, milk,
  oak, origin, poppy, pull, teal, type Home } from './bench'
import { embers } from './light'

const { sin, cos } = Math

/** Scrubbed plank tops, pegged stretchers and barley-turned legs, from
 * the small milking stool to the big work table. */
export function table(m: Workshop, w: number, d: number, y: number, p=oak) {
  const a=w/2-.067, b=d/2-.057
  const boards = Math.ceil(d/.18)
  for(let j=0;j<boards;++j) {
    const z=d*((j+.5)/boards-.5)
    m.block(tone(birch,.91+.11*sin(j*4)),[0,y-.026,z],[w,.052,d/boards-.001],.006,.013)
    for(const k of signs) {
      m.disc(knot,[a*k,y,z],.009,.0014,12)
      m.rod(ink,[a*k-.006,y+.001,z-.003],[a*k+.006,y+.001,z+.003],.0009)
    }
  }
  for(const i of signs) {
    m.block(p,[0,y-.094,b*i],[w-.127,.092,.039],.006)
    m.block(p,[a*i,y-.094,0],[.042,.092,d-.11],.006)
    m.rod(cane,[-a,y-.123,(b+.019)*i],[a,y-.123,(b+.019)*i],.0036)
    m.rod(p,[a*i,.111,-b],[a*i,.111,b],.021,.021,14)
    m.rod(p,[-a,.125,b*i],[a,.125,b*i],.019,.019,14)
    for(const k of signs) {
      const at: P=[a*i,0,b*k]
      m.turn(p,at,[[0,.037],[.016,.041],[.027,.038],[.041,.026],[.067,.023],[.092,.033],
        [.133,.034],[.14,.031],[.155,.026],[y-.169,.031],[y-.158,.044],[y-.141,.045],
        [y-.122,.035],[y-.045,.04]],18)
      m.flutes(p,at,10,[[.155,.026,0],[.172,.029,.003],[y-.192,.037,.004],[y-.169,.031,0]],.36)
      for (const height of [.024,.142,y-.145]) m.hoop(cane,[at[0],height,at[2]],height===.142?.03:.041,.0029)
      m.bead(knot,[at[0],.111,at[2]+k*.032],[.008,.008,.005])
    }
  }
}

export function lowSeat(m: Workshop) {
  m.turn(oak,origin,[[.291,.183],[.298,.209],[.309,.218],[.348,.218],[.357,.204]],39)
  m.hoop(birch,[0,.326,0],.218,.004,42)
  radial(3, a=>m.at(origin,[0,a,0],()=>{
    m.rod(knot,[0,.017,.183],[0,.32,.108],.022,.031,14)
    m.bead(oak,[0,.028,.181],[.031,.033,.031],15,6)
    m.disc(birch,[0,.357,.101],.017,.002,16)
    m.rod(knot,[0,.113,.154],[.134,.113,-.077],.012,.012,10)
  }))
}

/** Two different plate racks. Backs, shelves, drawers, pegs and the
 * applied moulding all keep their depth from the side and above. */
export function cupboard(m: Workshop, p: Paint, w: number) {
  const a=w/2
  for(let i=0;i<12;++i) {
    const x=w*((i+.5)/12-.5)
    m.block(tone(p,.77+.09*cos(7*i)),[x,1.27,-.199],[w/12-.002,1.376,.037],.003)
  }
  for(const i of signs) {
    const x=i*(a-.044)
    m.block(p,[x,1.298,-.041],[.061,1.33,.381],.008)
    m.block(p,[x,.374,0],[.067,.682,.51],.008)
    for(const k of signs) m.turn(knot,[x,0,k*.187],[[0,.043],[.036,.061],[.071,.058],[.106,.033]],19)
    m.tube(oak,[[x,.681,.204],[x,.852,.17],[x,1.636,.17],[x,1.85,.166],[x,1.936,.248]],
      [.029,.022,.024,.011,.041],10,48)
  }
  for(const [y,depth] of [[.102,.49],[.492,.514],[.686,.571],[1.118,.361],[1.541,.357],[1.94,.414]]) {
    const z=depth<.46?-.032:0
    m.block(y===.686?birch:p,[0,y-.022,z],[w,.044,depth],.006)
    m.rod(cane,[-a,y-.022,depth*.5+z],[a,y-.022,depth*.5+z],.005)
    if (depth<.4) {
      m.rod(p,[-a+.047,y+.05,.148],[a-.047,y+.05,.148],.012,.012,11)
      for(const x of [-.41,-.24,0,.24,.41]) m.rod(p,[x*w,y-.01,.147],[x*w,y+.059,.147],.007)
    }
  }
  for(const k of signs) {
    const x=k*(a-.069)*.5
    m.block(p,[x,.56,.209],[a-.08,.146,.094],.01)
    m.block(p,[x,.281,.212],[a-.079,.355,.054],.011)
    m.at([x,.274,.241],front,()=>{
      m.mould(tone(p,1.24),origin,[[0,oval(a-.104,.303,.018)],[.022,oval(a-.153,.25,.031)]])
      m.outline(birch,[0,.021,0],oval(a-.157,.246,.027),.004,7)
    })
    pull(m,[x,.56,.255])
    pull(m,[k*.081,.301,.259])
    for(const y of [.159,.397]) m.block(iron,[k*(a-.096),y,.244],[.072,.026,.012],.004)
  }
  // The upper board is cut in a shallow ogee, with a pierced heart.
  const top: XY[]=sequence(47,i=>{
    const x=(i/23-1)
    return [x*a,-.129-.071*cos(4.13*x)-.018*cos(11*x)]
  })
  const heart: XY[]=sequence(36,i=>{
    const t=i*tau/36
    return [.0043*16*sin(t)**3,-.108-.004*(13*cos(t)-5*cos(t*2)-2*cos(t*3)-cos(t*4))]
  })
  m.at([0,1.934,.073],front,()=>{
    const path: XY[]=[[-a,0],...top,[a,0]]
    for (const k of signs) m.face(p,[0,k*.016,0],path,k<0,undefined,[heart])
    for (const rim of [heart,path]) {
      m.mould(p,origin,[[-.016,rim],[.016,rim]],false)
      m.outline(birch,[0,.016,0],rim,.005)
    }
  })
  for(const k of signs) daisy(m,[k*w*.173,1.986,.091],.042,milk)
}

/** Open laying of a rag mat. The two continuous strands exchange places
 * over each warp; the braided selvedge is laced into the outer row. */
export function rug(h: Home, name: string, x: number, z: number, scale: number, yaw: number, trim=teal) {
  const g=h.place(name,[x,.002,z],yaw)
  h.stamp(g,'Braided rush mat · '+trim.color.getHexString(),origin,origin,m=>{
    const thread = paint('batiste',trim.color)
    for(let j=0;j<16;++j) {
      const r=.031+.054*j
      const n=12+j*4, p=[cream,cane,cream,thread,thread,cream,poppy,cream][j%8]
      m.tube(p,sequence<P>(5*n,i=>{
        const a=tau*i/(5*n), d=r+.004*cos(a*n)
        return [d*sin(a),.005+.004*sin(a*n),d*cos(a)*.721]
      }),.027,8,0,true,.106)
    }
    radial(64,a=>m.at(origin,[0,a,0],()=>{
      const f=.87/Math.hypot(sin(a),cos(a)/.721)
      m.tube(cream,[[0,.008,f-.038],[0,.027,f],[-.012,.013,f+.03],[-.003,.008,f+.071]],
        [.004,.005,.005,.001],6,11)
      m.bead(thread,[0,.018,f+.014],.009)
    }))
  },[scale,.48,scale])
}

const limestone=paint('satin',0xe4bf8d)

/** A fieldstone hood built around the grate rather than a flat arch on a
 * solid block. All the heights here are shared with the working kettle. */
export function hearth(h: Home, x: number, z: number, yaw: number, kitchen: boolean) {
  const rng=random(1902)
  const g=furnish(h,kitchen?'The kitchen range':'Night stove · red fire and chain',x,z,yaw,1.53,1.09,m=>{
    m.block(ink,[0,.79,-.418],[1.36,1.23,.097],.037)
    m.block(knot,[0,.149,0],[1.29,.29,.71],.012)
    m.block(limestone,[0,.304,.067],[1.52,.088,.948],.021,.056)
    for(let i=-3;i<=3;++i){
      m.block(tone(iron,.8+rng()*.45),[i*.184,.165,.339],[.18,.21,.144],.015,.021)
      m.bead(knot,[i*.184,.064,.42],[.03,.009,.025],11)
    }
    for(const k of signs) for(let i=0;i<6;++i) {
      const f=tone( i%3 ? limestone : cane, .66+.37*rng())
      m.block(f,[k*(.607+.013*rng()),.407+.126*i,-.042],[.213,.122,.736+.095*rng()],.017,.043)
    }
    // Separate voussoirs leave a continuous free opening under the hood.
    for(let j=0;j<15;++j) m.at([0,1.093,-.018],[0,0,pi*((j+.5)/15-.5)],()=>{
      const path = (inset:number): XY[] => [[-.054+inset,-.513-inset],[.054-inset,-.513-inset],
        [.074-inset,-.704+inset],[-.074+inset,-.704+inset]]
      m.at(origin,front,()=>m.mould(tone(limestone,.63+.48*rng()),origin,
        [[-.411,path(.012)],[-.394,path(0)],[.394,path(0)],[.411,path(.014)]]))
    })
    m.block(oak,[0,1.821,0],[1.541,.079,.906],.013,.032)
    m.block(knot,[0,1.864,0],[1.576,.024,.915],.007,.028)
    m.mould(iron,origin,[[1.866,oval(1.29,.66,.092)],[1.94,oval(1.171,.596,.092)],
      [2.293,oval(.45,.406,.092)],[2.333,oval(.401,.401,.092)]])
    m.turn(iron,[0,2.33,0],[[0,.164],[.048,.178],[.061,.161],[1.16,.16]],37)
    for (const y of [2.355,2.681,2.857]) m.hoop(copper,[0,y,0],.166,.012,38)
    for(let i=-6; i<=6; ++i) {
      const y=1.88, d=.113*i
      m.rod(iron,[d,y,.399],[d,y+.077,.424],.004)
      m.bead(copper,[d,y+.081,.426],.009)
    }
    m.rod(iron,[-.61,1.415,.373],[.61,1.415,.373],.022,.022,24)
    for (const k of signs) m.bead(gold,[k*.61,1.415,.373],.036,14,7)
  })
  chain(h,g,0,1.226,.373,.19)
  carve(g,m=>m.tube(iron,[[0,1.237,.373],[0,1.185,.373],[-.031,1.164,.373],
    [-.023,1.129,.373],[.011,1.124,.373],[.029,1.15,.373]],.007,9,23))
  embers(h,[x+.332*sin(yaw),.349,z+.332*cos(yaw)],yaw,kitchen?'Hearth · cooking fire':'The night fire')
}

/** A tumble of split wood seen end-on at one side of the hearth. */
export function woodpile(h: Home, x: number, z: number, yaw: number) {
  const g=furnish(h,'Split fir billets · next morning’s fire',x,z,yaw,.82,.49,m=>{
    for(const k of signs) {
      m.tube(iron,[[k*.387,.423,.188],[k*.364,.012,.188],[k*.364,.012,-.188],[k*.387,.423,-.188]],.014,10)
      m.rod(iron,[-.367,.034,k*.164],[.367,.034,k*.164],.014)
    }
  })
  const roll=random(86)
  for (let j=0;j<4;++j) for (let i=0;i<5-j;++i) {
    const at:P=[(i-2+j*.5)*.133,.11+.112*j,.05*(roll()-.5)]
    const w=.84+.19*roll()
    h.stamp(g,'Silver fir · growth rings',at,[.08*roll(),.17*roll(),roll()*tau],m=>{
      m.at(origin,front,()=>{
        m.turn(knot,origin,[[-.209,.065],[-.169,.071],[.12,.069],[.217,.067]],19)
        m.disc(cane,[0,.218,0],.061,.003,20)
        for(const d of [.019,.029,.041,.051]) m.hoop(oak,[.004,.22,-.003],d,.0015,21)
        m.rod(ink,[-.057,.22,.018],[.013,.22,-.013],.002,.0006)
        radial(13,(a,j)=>m.at(origin,[0,a,0],()=>{
          m.tube(j%2 ? oak : knot,[[0,-.208,.063],[.009,-.13,.069],[-.006,.092,.068],
            [.004,.202,.067]],[.002,.006,.004,.001],5,11)
        }))
      })
    },[1,1,w],mix(.78,1.04,roll()))
  }
}
