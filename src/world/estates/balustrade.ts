import { half, PI } from '../workshop'
import { brass, buff, iron, ivory, limestone, paint, type Paint } from './finishes'
import { both, Mason, mix, rect, seq, tau, type XY } from './mason'
import { course } from './ornament'

/** A bulbous, fluted Georgian baluster and the slimmer, spiral-cut porch
 * spindle use different lathe templates but the same square housings. */
export function spindle(m: Mason, victorian: boolean) {
  const g=victorian ? 'barley twist' : 'fluted baluster'
  m.stamp(g,victorian ? [.664,.602,.664] : [1,.549,1],master=>{
    master.block(ivory,0,.044,0,.145,.109,.145,.013)
    master.turn(ivory,0,0,0,[
      [.072,.091],[.079,.117],[.078,.141],[.062,.159],[.054,.171],[.054,.205],
      [.065,.211],[.063,.248],[.044,.263],[.043,.325],
    ],20)
    const slices=victorian ? 24 : 16
    master.grid(ivory,40,slices,(u,v)=>{
      const swell=Math.sin(PI*v)
      const angle=u*tau
      const cut=victorian ? .5+.5*Math.sin(6*angle+v*tau*2.2) : Math.abs(Math.sin(10*angle))
      const r=.044+swell*((victorian ? .019 : .046)-.021*v-(victorian ? .017 : .009)*cut)
      return [r*Math.sin(angle),.298+.478*v,r*Math.cos(angle),1-cut*swell*.292,u*.38,v*.29]
    })
    master.turn(ivory,0,0,0,[
      [.044,.767],[.044,.781],[.058,.801],[.06,.824],[.049,.839],
      [.052,.851],[.073,.883],[.075,.915],[.067,.938],
    ],20)
    master.block(ivory,0,.962,0,.152,.123,.152,.014)
  })
}

/** Oak cap with an elliptical palm, a finger groove and a drip below. */
export function handrail(m: Mason, p: Paint, width: number, depth: number) {
  const section: XY[]=[
    [-.451,-.83],[-.431,.838],[-.349,.966],[-.263,1],[-.189,.97],
    [-.126,.848],[-.063,.793],[.042,.792],[.104,.881],[.154,1.01],[.262,1],
    [.347,.91],[.416,.746],[.482,.536],[.516,.271],[.53,0],
    [.516,-.271],[.482,-.536],[.416,-.746],[.347,-.91],[.262,-1],[.154,-1.01],
    [.104,-.881],[.042,-.792],[-.063,-.793],[-.126,-.848],[-.189,-.97],[-.263,-1],
    [-.349,-.966],[-.431,-.838],
  ]
  course(m,p,width,0,0,section.map(([y,z])=>[y*depth,z*depth,y<.1 ? .674 : 1]))
}

function ironScroll(m: Mason) {
  // Flattened S-scroll hammered out of square bar, coiled in both directions.
  for (const s of both) {
    const turn=seq<XY>(24,i=>{
      const a=tau*i/16, r=.105-.0035*i
      return [r*s*Math.sin(a),s*(.106-r*Math.cos(a))]
    })
    m.rim(iron,turn,[[-.008,-.016],[-.008,.009],[-.004,.014],[.008,.01],[.008,-.016]],false)
    const [x,y]=turn[turn.length-1]
    m.bead(iron,x,y,0,.014,.015,.018,8)
  }
  m.block(iron,0,0,0,.022,.403,.023,.003)
  m.turn(brass,0,-.021,0,[[.02,0],[.027,.007],[.023,.032],[.016,.041]],9)
}

/** A guard at a French casement, shallow enough to leave the opening
 * visible, with a projecting dripstone, shaped corbels and iron returns. */
export function balconette(m: Mason, w: number) {
  const rail=m.at(0,0,.312)
  const n=Math.round(w/.234)
  for (let j=0;j<n;j++) {
    const g=rail.at(w*((j+.5)/n-.5),.267)
    g.stamp('balcony scroll',[w/(n*.216),1,1],ironScroll)
  }
  m.block(limestone,0,-.117,.162,w+.227,.086,.467,.013)
  for (const s of both) {
    const g=m.at(s*(w/2-.036),0,0)
    g.at(0,-.169,.012,-half).panel(buff,[[0,-.32],[.059,-.311],[.091,-.237],
      [.121,-.17],[.198,-.105],[.272,-.06],[.296,.033],[0,.033]],-.063,.063,.01)
    g.turn(iron,0,-.073,.312,[[.037,0],[.039,.053],[.021,.082],[.021,.511],[.034,.527],[.026,.581]],9)
    g.bead(brass,0,.514,.312,.033,.047,.033)
  }
  for (const y of [.067,.458]) {
    m.block(iron,0,y,.313,w,.038,.051,.006)
    for (const s of both) m.block(iron,s*(w/2-.033),y,.165,.038,.038,.318,.004)
  }
}

/** Chamfered spindle with a stopped cove. Flat faces share no normals at
 * the eight corners so light travels down the carved facets, not across. */
export function picket(m: Mason, trim: Paint) {
  const stock=paint('chalk')
  const sections: XY[]=[[0,.002],[.043,.002],[.074,.009],[.106,.01],[.126,.004],
    [.147,.004],[.186,.009],[.227,.013],[.77,.013],[.826,.008],[.841,.003],
    [.87,.003],[.891,.011],[.934,.006],[.961,.002],[1,.002]]
  m.stamp('coved picket',[1,.491,1],master=>{
    for (let k=0;k<4;k++) {
      const g=master.at(0,0,0,k*half)
      for (const facet of [0,1]) {
        g.grid(stock,1,sections.length-1,(u,_v,_i,j)=>{
          const [y,c]=sections[j]
          const x=facet ? .024-c*(1-u) : mix(-.024+c,.024-c,u)
          return [x,y,.024-facet*c*u,.96-3*c,u*.04,y*.491]
        })
      }
    }
  },trim.color)
}

/** Saw-cut lozenge through the thickness, with green-painted inside edges. */
export function pierced(m: Mason, trim: Paint, green: Paint) {
  const profile: XY[]=[[-.05,-.228],[.05,-.228],[.031,-.189],[.022,-.099],[.025,-.049],
    [.061,.064],[.022,.176],[.028,.218],[.049,.261],[-.049,.261],[-.028,.218],
    [-.022,.176],[-.061,.064],[-.025,-.049],[-.022,-.099],[-.031,-.189]]
  const hole: XY[]=[[-.027,.065],[0,.004],[.027,.065],[0,.13]]
  m.face(trim,profile,.027,[hole])
  m.face(trim,profile,-.027,[hole],undefined,true)
  m.rim(trim,profile,[[0,.027],[.002,.023],[.002,-.022],[0,-.027]])
  m.rim(green,hole,[[0,-.027],[0,.027],[.003,.031],[.007,.032],[.009,.026]])
  m.rim(green,rect(.033,.094,0,-.118),[[0,.027],[.003,.029],[.005,.027]])
}
