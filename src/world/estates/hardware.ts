import { half, PI } from '../workshop'
import { brass, iron, paint, type Paint } from './finishes'
import { both, Mason, oval, rect, seq, tau, type XY } from './mason'

/** Putty fillet, tiny quirk, then a rounded bead standing proud of the
 * glass. One horizontal and vertical section serves every sash of a kind. */
export function muntin(m: Mason, p: Paint, length: number, w: number, d: number, horizontal = false) {
  if (!m.carved) {
    m.block(p,0,0,0,horizontal ? length : w,horizontal ? w : length,d)
    return
  }
  const g=horizontal ? m.at(0,0,0,0,half) : m
  g.stamp(`glazing bead ${p.skin}`,[w,length,d],master=>{
    master.at(0,0,0,0,0,-half).panel(paint(p.skin),[
      [-.662,.58],[-.662,.27],[-.463,.135],[-.435,-.033],[-.31,-.077],
      [-.281,-.32],[-.143,-.507],[.143,-.507],[.281,-.32],[.31,-.077],
      [.435,-.033],[.463,.135],[.662,.27],[.662,.58],
    ],-.5,.5)
  },p.color)
}

function knuckle(m: Mason) {
  m.turn(iron,0,0,0,[[0,-.081],[.009,-.078],[.016,-.069],[.013,-.06],[.016,-.056],
    [.016,-.025],[.012,-.022],[.017,-.017],[.017,.018],[.012,.021],[.016,.025],
    [.016,.056],[.012,.06],[.015,.066],[0,.077]],9)
}

/** The espagnolette is fixed to one leaf, not across the open aperture. */
export function casement(m: Mason, w: number, h: number, side: number) {
  for (const y of [.132,h-.142]) m.at(side*(w/2-.011),y,.031).stamp('hinge barrel',[.73,.83,.73],knuckle)
  const g=m.at(-side*(w/2-.026),0,.043)
  if (side<0) {
    g.tube(brass,[[0,.062,0],[0,h-.054,0]],.008,.008,7)
    for (const y of [.159,.737,h-.213]) {
      g.turn(brass,0,y,0,[[.009,0],[.014,.004],[.014,.011],[.011,.017],[.011,.033],[.015,.037],[.016,.045],[.009,.049]],8)
    }
    g.at(0,.914).stamp('espagnolette',[1,1,1],master=>{
      master.panel(brass,oval(.024,.081,18),-.013,.018,.004)
      master.tube(brass,[[0,0,.012],[0,0,.044],[-.024,-.012,.061],[-.108,-.05,.066]],.01,.007,8,13)
      master.bead(brass,-.099,-.047,.064,.027,.012,.011)
    })
  } else g.block(brass,0,.94,0,.023,.102,.017,.005)
}

function blade(m: Mason) {
  // Profile in (-z,y), extruded along the width. The nose rolls down so
  // the stile's shadow passes between blades rather than onto a dummy back.
  m.at(0,0,0,half).panel(paint('chalk'),[[-.506,-.323],[-.443,-.422],[-.34,-.449],
    [.441,.266],[.489,.352],[.418,.429],[.293,.439],[-.461,-.205]],-.5,.5,.019)
}

function pintle(m: Mason) {
  knuckle(m)
  m.panel(iron,[[.012,-.027],[.069,-.02],[.119,-.01],[.167,-.024],[.199,0],
    [.167,.024],[.119,.01],[.069,.02],[.012,.027]],-.012,.003,.003)
  for (const x of [.042,.158]) m.bead(iron,x,0,.005,.009,.009,.005,7)
}

function holdback(m: Mason) {
  m.tube(iron,[[0,0,-.164],[0,0,.009]],.011)
  for (const s of both) {
    m.tube(iron,seq(14,i=>{
      const a=i*1.627*PI/13, r=.049-.0019*i
      return [s*r*Math.sin(a),s*(.049-r*Math.cos(a)),.016]
    }),.009,.006,5)
  }
  m.bead(brass,0,0,.019,.013)
}

export function louvres(m: Mason, p: Paint, w: number, h: number, side: number) {
  for (const s of both) {
    m.block(p,s*(w/2-.025),h/2,.073,.055,h,.088,.006)
    m.block(p,s*(w/2-.052),h/2,.113,.008,h-.009,.017,.002)
  }
  const rail=Math.min(.093,h*.163), centre=.481*h
  for (const y of [rail/2,centre,h-rail/2]) {
    m.block(p,0,y,.074,w-.073,rail,.095,.008)
  }
  for (const [lo,hi] of [[rail,centre-rail/2],[centre+rail/2,h-rail]]) {
    const count=Math.ceil((hi-lo)/.061), step=(hi-lo)/count
    for (let i=0;i<count;i++) {
      m.at(0,lo+step*(i+.5),.073).stamp('shutter louvre',[w-.092,step,.068],blade,p.color)
    }
  }
  if (w>.612) return
  for (const y of [rail*.72,h-rail*.72]) {
    m.at(-side*(w/2-.013),y,.133,0,side<0 ? PI : 0).stamp('strap hinge',[w/.39,1,1],pintle)
  }
  m.at(side*w*.29,-.036,.147).stamp('shutter dog',[1,1,1],holdback)
}

export function handleset(m: Mason, modest: boolean) {
  const plate: XY[]=[[-.038,-.111],[0,-.142],[.038,-.111],[.028,-.043],[.048,.016],
    [.043,.083],[0,.127],[-.043,.083],[-.048,.016],[-.028,-.043]]
  const hole: XY[]=[[-.012,-.081],[.012,-.081],[.006,-.05],...seq<XY>(13,i=>{
    const a=-.91+i*(PI+1.82)/12
    return [.013*Math.cos(a),-.04+.013*Math.sin(a)]
  }),[-.006,-.05]]
  m.face(iron,plate,.002)
  m.face(brass,plate,.017,[hole])
  m.rim(iron,hole,[[0,0,.32],[0,.017,.76]])
  m.rim(brass,plate,[[-.006,.017],[-.003,.022],[0,.023],[.004,.017],[.005,-.017]])
  for (const y of [-.11,.101]) {
    m.bead(brass,0,y,.017,.0065,.0065,.0027,9)
    m.beam(iron,[-.0043,y-.0021],[.0043,y+.0021],.02,.0014,.0013)
  }
  const g=m.at(0,.051,.017,0,0,half)
  g.turn(brass,0,0,0,[[.041,0],[.042,.006],[.039,.011],[.032,.012],
    [.032,.015],[.022,.02],[.017,.021],[.015,.032],[.023,.039],[.023,.046]],24)
  const grip=modest ? paint('cut',0x403632) : brass
  g.grid(grip,48,11,(u,v)=>{
    const a=tau*u, d=Math.sin(PI*v)
    const r=.019+.031*d-.0045*(.5+.5*Math.cos(a*12))*d
    return [r*Math.sin(a),.043+.071*v,r*Math.cos(a),.88+.105*v,u*.13,v*.084]
  })
  g.turn(brass,0,0,0,[[.019,.111],[.022,.114],[.022,.119],[.018,.121],[0,.127]],24)
}

export function saddle(m: Mason, width: number) {
  const g=m.at(0,.046,.116,0,0,-half)
  g.panel(brass,rect(width,.105),-.009,.004,.004)
  for (let j=-2;j<=2;j++) g.tube(brass,[[-width*.493,j*.016,.006],[width*.493,j*.016,.006]],.003)
  for (const s of both) for (const t of [-.443,0,.443]) {
    g.bead(iron,t*width,s*.04,.005,.006,.006,.004,9)
  }
}
