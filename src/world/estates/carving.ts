import { half, PI } from '../workshop'
import { paint } from './finishes'
import { both, Mason, oval, seq, tau, type XY } from './mason'

// These are small, repeatable castings. A frieze unit is two heights wide;
// the existing fine engraving is left visible in the recesses of the carving.
const slip=paint('cut')

function leaf(m: Mason, length: number, radius: number, depth: number, curl = 0) {
  m.grid(slip,2,4,(u,v)=>{
    const t=2*u-1, s=Math.sin(PI*v)
    const x=radius*t*(.062+.925*Math.sqrt(s))+curl*v*v
    const z=-.009+depth*(1-t*t)*s*(.58+.5*v)
    return [x,v*length,z,.73+.295*s,x,v]
  })
}

function anthemion(m: Mason) {
  for (let i=-4;i<=4;i++) {
    const g=m.at(i*.023,-.196,0,0,-i*.323)
    leaf(g,.571-.019*Math.abs(i),.077,.161,.007*i)
  }
  for (const s of both) {
    const scroll=seq<XY>(19,i=>{
      const a=-.538+tau*i/12, r=.317-.014*i
      return [s*(.665+Math.sin(a)*r),-.074+Math.cos(a)*r]
    })
    m.rim(slip,scroll,[[-.039,-.018],[-.029,.063],[.006,.093],[.029,.06],[.039,-.018]],false)
  }
  m.bead(slip,0,-.221,.032,.111,.09,.079,8)
}

function quatrefoils(m: Mason) {
  for (const s of both) {
    const g=m.at(s*.5)
    const petals=seq<XY>(32,i=>{
      const a=tau*i/32, r=.23+.054*Math.cos(4*a)
      return [r*Math.cos(a),r*Math.sin(a)]
    })
    g.rim(slip,petals,[[-.029,-.016],[-.013,.076],[.014,.077],[.031,-.012]])
    g.rim(slip,oval(.369,.369,20),[[-.021,-.008],[0,.061],[.021,-.008]])
  }
  for (let i=0;i<4;i++) leaf(m.at(0,0,0,0,i*half),.156,.031,.094)
}

function eggs(m: Mason) {
  for (const x of [-.75,-.25,.25,.75]) {
    // Half ovoids with a deep undercut and a taper towards the dart.
    m.grid(slip,6,6,(u,v)=>{
      const a=(u-.5)*PI, r=.029+.113*Math.sin(PI*v)**.59+.024*v
      return [x+r*Math.sin(a),v*.641-.281,r*Math.cos(a)-.012,.73+.255*v,u,v]
    })
    const p=x+.216
    m.quad(slip,[p,-.327,0],[p+.028,-.389,.063],[p+.029,.379,.082],[p,.349,0])
    m.quad(slip,[p+.028,-.389,.063],[p+.059,-.326,0],[p+.059,.341,0],[p+.029,.379,.082])
  }
}

function laurel(m: Mason) {
  for (let i=0;i<10;i++) leaf(m.at(0,0,0,0,i*tau/10),.258,.051,.125)
  for (const s of both) for (let i=0;i<7;i++) {
    const a=i*half/7, x=.165+.105*i, y=.14-.371*Math.sin(a)
    for (const sign of both) {
      const angle=half+.407*Math.cos(a)+sign*.612
      leaf(m.at(s*x,y,0,0,-s*angle),.201,.044,.093)
    }
  }
  m.bead(slip,0,0,.033,.092,.092,.069,8)
}

export const carving = [anthemion,quatrefoils,eggs,laurel]

/** Eaves brackets are seen against the sky from below. Curl the return of
 * the console back under its shelf, carving both cheeks and the soffit. */
export function modillion(m: Mason) {
  const side=m.at(-.187,0,0,-half)
  side.panel(slip,[[.263,-1.123],[.327,-1.062],[.371,-.912],[.424,-.84],[.564,-.824],
    [.688,-.781],[.741,-.706],[.721,-.596],[.274,-.601]],-.374,0,.018)
  for (const s of both) {
    const g=m.at(.187*s,0,0,s*half)
    g.rim(slip,seq<XY>(16,i=>{
      const t=i*PI/6, r=.107-i*.005
      return [-s*(.623+r*Math.sin(t)),-.706+r*Math.cos(t)]
    }),[[-.018,-.021],[-.013,.027],[.011,.03],[.018,-.021]],false)
  }
  for (let i=-1;i<=1;i++) {
    const face=m.at(.086*i,-.997,.344,0,0,.926)
    leaf(face,.399,.05,.054)
  }
}
