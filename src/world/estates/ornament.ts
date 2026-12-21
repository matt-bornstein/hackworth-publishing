import { half, PI } from '../workshop'
import { carving, modillion } from './carving'
import { brass, buff, iron, ivory, limestone, marble, paint, verdigris, type Paint } from './finishes'
import { both, Mason, oval, rect, seq, tau, type Section } from './mason'

// Four registers: anthemion, quatrefoil, egg-and-dart, and laurel festoon.
export function frieze(m: Mason, x: number, y: number, z: number, w: number, h: number,
  register: number, color = 0xf2dfbc) {
  const p = paint('relief',color), n = Math.max(1,Math.round(w/(2*h)))
  const l=x-w/2, r=x+w/2, a=(3-register+.024)/4, b=a+.238
  m.quad(p,[l,y-h/2,z,.8,0,a],[r,y-h/2,z,.8,n,a],[r,y+h/2,z,1,n,b],[l,y+h/2,z,1,0,b])
  if (m.carved) for (let j=0;j<n;j++) {
    m.at(l+w*(j+.5)/n,y,z).stamp(`carved register ${register}`,[w/(2*n),h,h],carving[register],p.color)
  }
}

/** A projecting section with its two mitred ends closed. Y is the top. */
export function course(m: Mason, p: Paint, w: number, y: number, z: number, profile: Section) {
  const g = m.at(0,y,z)
  g.rim(p,[[w/2,0],[-w/2,0]],profile,false)
  for (const s of both) {
    g.at(s*w/2,0,0,s*half).face(p,profile.map(([dy,dz]) => [-s*dz,dy]))
  }
}

export function cyma(m: Mason, p: Paint, w: number, y: number, projection: number, z = 0) {
  const a = projection
  const section: Section = [
    [-.76,-.08,.5],[-.74,.46,.74],[-.64,.52],[-.56,.51],[-.56,.38,.6],
    [-.48,.4,.76],[-.41,.59],[-.35,.68],[-.27,.7,.84],[-.25,.87,.7],
    [-.19,.92],[-.18,1],[0,1],[0,-.08,.9],
  ]
  course(m,p,w,y,z,section.map(([b,c,f]) => [a*b,a*c,f]))
}

export function cornice(m: Mason, p: Paint, w: number, y: number, depth: number, ornament = 0) {
  const d = depth
  m.block(p,0,y-.95*d,.1*d,w,.86*d,.47*d,.014)
  if (m.fine) for (let i=0,n=Math.ceil(w/(.62*d));i<n;i++) {
    const x=(i+.5)*w/n-w/2
    if (m.carved && i%3===1) m.at(x,y).stamp('carved modillions',[d,d,d],modillion,p.color)
    else m.block(p,x,y-.8*d,.454*d,d*.29,d*.34,d*.42,m.carved ? .011 : 0)
  }
  cyma(m,p,w+.02,y,d)
  cyma(m,p,w+.012,y-1.31*d,.44*d)
  frieze(m,0,y-1.15*d,.34*d,w-.05,.306*d,ornament)
}

/** Deep petals are not tangent-space embossing. They break the outline of
 * bosses, arch keys and roundels, catching oblique sunlight and lanterns. */
export function flower(m: Mason, p: Paint, x: number, y: number, z: number, r: number, n = 8) {
  const g = m.at(x,y,z)
  for (let j = 0; j < n; j++) {
    const petal = g.at(0,0,0,0,tau*j/n)
    petal.grid(p,m.fine ? 4 : 2,m.fine ? 5 : 3,(u,v) => {
      const t = 2*u-1, b = Math.sin(PI*v)
      return [t*r*(.06+1.9*Math.sqrt(b)*v)/n, r*(.075+v*.91), r*(.18+b*(.32-.184*t*t)),
        .69+.22*b+.09*t, u*r,v*r]
    })
  }
  g.bead(brass,0,0,r*.32,r*.22,r*.22,r*.17)
}

export function spiral(m: Mason, p: Paint, x: number, y: number, z: number, r: number, side = 1) {
  const count = m.fine ? 26 : 14
  m.tube(p,seq(count+1,i => {
    const t = i/count, a = t*PI*3, b = r*(1-.91*t)
    return [x+side*b*Math.sin(a), y+b*Math.cos(a), z+.1*r*t]
  }),r*.129,r*.085,6)
  m.bead(p,x,y,z+r*.1,.19*r,.19*r,.166*r)
}

/** The stock end-ornament of a slate ridge, with crimp, pear and needle. */
export function pinnacle(m: Mason, x: number, y: number, z: number, h: number, p = verdigris) {
  const profile: Section = [
    [.165,0,.62],[.165,.059],[.096,.084],[.095,.169,.73],[.063,.177],
    [.066,.26],[.103,.293],[.127,.34],[.144,.395],[.128,.467],
    [.059,.571],[.042,.636],[.058,.645],[.053,.681],[.037,.697],[0,1],
  ]
  m.turn(p,x,y,z,profile.map(([r,v,t]) => [h*r,h*v,t]),14)
  m.turn(brass,x,y,z,[[.146*h,.379*h],[.15*h,.402*h],[.139*h,.421*h]],14)
}

export function quoins(m: Mason, p: Paint, w: number, h: number, block = .36, base = .45) {
  const count = Math.round((h-base)/block), step = (h-base)/count
  for (const s of both) for (let i=0;i<count;i++) {
    const b = block*(i%2 ? .73 : 1.34)
    m.block(p,s*(w/2-b/2+.084),base+step*(i+.5),.029,b,step-.013,.123,.02)
  }
}

/** Cast-bronze scrolled mounting, six lantern panes, onion hood and vent. */
export function sconce(m: Mason, x: number, y: number, z: number, size = 1, hanging = false) {
  const g = m.at(x,y,z)
  const s = size
  if (!hanging) {
    const plate = g.at(0,0,-.297*s)
    plate.panel(iron,oval(.112*s,.296*s),-.106*s,.012*s,.011*s)
    plate.rim(brass,oval(.09*s,.247*s),[[-.005,.019],[.004,.021],[.012,.017]])
    plate.rim(iron,oval(.072*s,.158*s),[[-.005,.014],[0,.036],[.006,.022]])
    for (const side of both) plate.bead(brass,0,side*.226*s,.02,.01)
    g.tube(iron,[[0,0,-.3*s],[0,-.23*s,-.22*s],[0,-.37*s,-.06*s],[0,-.33*s,0]],
      .034*s,.022*s,8,12)
    spiral(g.at(0,-.25*s,-.159*s,half),brass,0,0,0,.1*s)
  }
  const flame = m.bright ? paint('lamp',0xffc474,1,4.2) : paint('cut',0xe1caa3)
  g.turn(flame,0,0,0,[[.113*s,-.204*s,.42],[.147*s,.03*s],[.167*s,.195*s,.64]],6)
  for (let i=0;i<6;i++) {
    const frame = g.at(0,0,0,tau*i/6)
    frame.tube(iron,[[0,-.229*s,.12*s],[0,.209*s,.176*s]],.012*s)
    frame.bead(brass,0,.224*s,.18*s,.018*s)
    frame.tube(brass,[[0,.216*s,.186*s],[0,.278*s,.128*s],[0,.364*s,.071*s]],.006*s)
    const pane=g.at(0,0,0,tau*(i+.5)/6)
    pane.tube(iron,[[-.077*s,.091*s,.14*s],[0,.046*s,.135*s],[.077*s,.091*s,.14*s]],.005*s)
    pane.bead(brass,0,.048*s,.135*s,.011*s,.022*s,.009*s)
    pane.block(brass,0,.211*s,.176*s,.107*s,.013*s,.009*s,.002)
    for (const side of both) {
      pane.beam(iron,[side*.064*s,-.155*s],[0,-.097*s],.115*s,.009*s,.015*s)
    }
  }
  const top: Section = [[.126,.178],[.199,.198],[.2,.231],[.165,.24],[.118,.281],[.081,.324],[.072,.371],[.089,.378],[.088,.394],[0,.41]]
  const base: Section = [[0,-.355],[.055,-.344],[.057,-.306],[.09,-.26],[.141,-.235],[.142,-.201],[.113,-.19]]
  for (const section of [top,base]) g.turn(iron,0,0,0,section.map(([r,h]) => [r*s,h*s]),6)
  g.turn(brass,0,0,0,[[.071*s,.328*s],[.079*s,.337*s],[.08*s,.356*s],
    [.067*s,.367*s]],15)
  g.turn(brass,0,0,0,[[0,-.403*s],[.021*s,-.376*s],[.028*s,-.349*s],
    [.051*s,-.334*s],[.045*s,-.306*s]],14)
  g.bead(brass,0,.43*s,0,.049*s,.063*s,.049*s)
}

export function pendant(m: Mason, ceiling: number, drop: number, size = 1) {
  m.turn(iron,0,ceiling,0,[[.032,-.084],[.049,-.071],[.077,-.07],[.126,-.042],
    [.132,-.027],[.169,-.02],[.167,0]],18)
  const length=drop-.43*size-.064, n=Math.max(3,Math.round(length/.057))
  const step=length/n
  for (let j=0;j<n;j++) {
    const link=m.at(0,ceiling-.064-step*(j+.5),0,j*half)
    link.tube(brass,seq(17,i=>[.02*Math.sin(i*PI/8),step*.719*Math.cos(i*PI/8),0]),.0055)
  }
  sconce(m,0,ceiling-drop,0,size,true)
}

export function steps(m: Mason, width = 6.16, reach = 1.95) {
  for (let i=0;i<3;i++) {
    const w=width-i*.48, d=reach-i*.375, y=(i+1)*.12
    // Individually bedded marble treads and a stopped bullnose. Offset
    // vertical joints by half a slab on the middle riser.
    const n=Math.round(w/.838)
    m.block(buff,0,y-.077,d/2-.137,w-.041,.107,d+.103)
    for (let j=0;j<n+i%2;j++) {
      const l=Math.max(0,j-.5*(i%2))*w/n, r=Math.min(n,j+1-.5*(i%2))*w/n
      const slab=m.at((l+r-w)*.5,y), span=r-l-.005
      slab.block(marble,0,-.084,d-.071,span,.084,.083,.006)
      slab.at(0,0,(d-.19)*.5,0,0,-half).panel(marble,rect(span,d-.103),-.038,0,.005)
      course(slab,ivory,span,.0006,d-.055,[[-.058,-.092,.54],[-.052,.041,.71],
        [-.046,.059],[-.037,.069],[-.028,.074],[-.019,.073],[-.008,.069],[0,.058],[0,-.041]])
      slab.block(limestone,0,-.087,d-.022,span-.01,.019,.041,.006)
    }
    // Recessed band with hand-set lozenges between two brass fillets.
    const edge=m.at(0,y-.002,d-.121,0,0,-half)
    edge.block(lichen,0,0,-.014,w-.004,.054,.027,.002)
    for (const s of both) edge.block(brass,0,s*.024,0,w-.01,.004,.004)
    for (let j=0,count=Math.round(w/.093);j<count;j++) {
      const x=w*((j+.5)/count-.5)
      edge.panel(j%2 ? buff : ivory,[[x-.037,0],[x,-.019],[x+.037,0],[x,.019]],-.005,.002,.001)
    }
  }
}
const lichen = paint('cut',0x506b66)
