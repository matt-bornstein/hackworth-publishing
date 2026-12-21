import type * as T from 'three'
import { ashlar, brass, buff, glass, iron, limestone, paint, wood } from '../estates/finishes'
import { Wall } from '../estates/joinery'
import { both, Mason, oval, rect, seq, tau, type Section, type XY } from '../estates/mason'
import { cyma, flower, frieze, quoins, steps } from '../estates/ornament'
import { drain, gable } from '../estates/roof'
import { eaves } from '../estates/slater'
import { half, PI } from '../workshop'

const { sin, cos } = Math
const lead = paint('bronze',0x343334)
const oak = paint('timber',0x573222,1.72)
const jewels = [0xe5a143,0xbd4f35,0x46747b,0xffce74,0x50638b].map(c=>paint('lamp',c,1,1.21))

// Two tangent arcs, rather than a deformed semicircle. The same contour
// is used for the masonry opening, the reveal and the glass at the back.
function lancet(r: number, spring: number, rise: number): XY[] {
  const radius = (r*r + rise*rise)/(2*r)
  const span = Math.acos(1-r/radius)
  const curve = seq<XY>(17,i=>[r-radius*(1-cos(span*i/16)), spring+radius*sin(span*i/16)])
  return [[-r,0],[r,0],...curve,...curve.slice(0,16).reverse().map(([x,y]):XY=>[-x,y])]
}

const reveal: Section = [
  [0,-.193,.38],[0,.039,.71],[.016,.059],[.034,.059],[.046,.037,.52],[.054,.039,.62],
  [.067,.08],[.086,.117],[.103,.121],[.119,.098],[.128,.074,.62],[.143,.102],[.153,.11],
  [.177,.11],[.194,.095],[.194,-.014,.57],
]

function stainedGlass(m: Mason) {
  const path = lancet(.458,1.989,.697)
  m.face(jewels[0],path,-.178)
  m.rim(limestone,path,reveal)
  m.rim(lead,path,[[-.02,-.145],[.009,-.131],[.013,-.177]])
  m.face(glass,path,-.089)
  // Each quarry has its own rounded edge and a soldered joint in the
  // diagonal lead lattice, behind the stone mullion.
  for(let row=0;row<13;row++) for(let i=0;i<4-row%2;i++) {
    const x=.216*(i-1.5+(row%2)*.5), y=.141+row*.156
    const pane: XY[] = [[x-.109,y],[x,y-.139],[x+.109,y],[x,y+.139]]
    m.panel(jewels[(i+row*2)%5],pane,-.18,-.158,.009)
    m.rim(lead,pane,[[-.005,-.161],[0,-.145],[.008,-.151],[.011,-.178]])
    m.bead(iron,x,y+.139,-.141,.011)
  }
  const tracery=m.at(0,2.24,-.036)
  tracery.rim(buff,oval(.204),[[-.019,-.095],[0,.028],[.038,.024],[.051,-.033],[.051,-.129]])
  flower(tracery,brass,0,0,0,.193,6)
  for(const k of both) {
    const branch=seq<XY>(20,i=>{
      const a=i*PI/19
      return [k*.225+.224*cos(a),1.876+.26*sin(a)]
    })
    m.rim(buff,branch,[[-.021,-.094],[-.019,.038],[0,.063],[.023,.037],[.024,-.094]],false)
  }
  m.block(buff,0,.961,-.013,.072,1.938,.183,.009)
  m.block(limestone,0,-.124,.047,1.432,.143,.372,.013)
  cyma(m,buff,1.474,-.169,.147,.086)
}

function rose(m: Mason) {
  m.face(jewels[0],oval(.709),-.149)
  m.rim(limestone,oval(.696,.696,72),reveal)
  m.rim(iron,oval(.661,.661,72),[[-.014,-.16],[0,-.057],[.029,-.087],[.034,-.16]])
  m.panel(jewels[1],oval(.212),-.155,-.069,.009)
  flower(m,brass,0,0,-.046,.193,12)
  m.rim(buff,oval(.216),[[-.021,-.048],[0,.072],[.018,.084],[.052,.028],[.052,-.12]])
  for(let i=0;i<12;i++) {
    const petal=m.at(0,0,0,0,i*tau/12).at(0,.456)
    const outline=oval(.093,.208,26)
    petal.panel(jewels[(i+1)%5],outline,-.157,-.102,.009)
    petal.rim(iron,outline,[[-.006,-.101],[.004,-.074],[.013,-.079],[.018,-.13]])
    petal.rim(buff,outline,[[.012,-.113],[.022,-.053],[.031,-.039],[.043,-.079],[.044,-.127]])
    petal.beam(lead,[0,-.201],[0,.201],-.084,.009,.022)
    petal.rim(lead,oval(.077),[[-.007,-.098],[0,-.074],[.007,-.099]])
    petal.bead(jewels[3],0,0,-.069,.042,.042,.019,12)
  }
}

function portal(m: Mason) {
  const path=lancet(1.225,2.618,1.482)
  m.rim(limestone,path,reveal)
  m.rim(buff,path,[[.184,-.043],[.183,.19],[.211,.204],[.248,.204],[.29,.164],[.29,-.017]])
  m.rim(limestone,path,[[.28,.057],[.296,.176],[.318,.204],[.344,.203],[.39,.132],[.402,.007]])
  m.panel(oak,path,-.21,-.126)
  for(let i=-7;i<7;i++) {
    const board=m.at((i+.5)*.173)
    board.block(i%2 ? wood : oak,0,1.3,-.102,.169,2.627,.096,.008)
    for(const k of both) board.block(wood,.069*k,1.298,-.05,.007,2.604,.013,.002)
  }
  m.block(iron,0,2.591,-.042,2.463,.093,.086,.011)
  // A carved sunburst sits in the pointed tympanum.
  for(let i=-6;i<=6;i++) {
    const x=i*.176, rise=1.431*(1-(x/1.225)**2)**.67
    m.beam(wood,[0,2.627],[x,2.636+rise],-.104,.052,.144,.009)
  }
  flower(m,brass,0,2.99,.013,.271,10)
  for(const k of both) {
    const door=m.at(.633*k)
    for (const y of [.389,2.174]) {
      door.block(iron,0,y,-.011,1.043,.112,.083,.012)
      for (let j=-2;j<=2;j++) {
        door.bead(brass,j*.211,y,.035,.017,.017,.011,12)
      }
      for (const side of both) {
        const curl = seq<XY>(17,i=>{
          const a=i*PI*.091
          return [k*(.206+.16*sin(a)-.028*a),y+side*(.158-.155*cos(a))]
        })
        door.rim(iron,curl,[[-.024,-.068],[-.022,.011],[.021,.012],[.026,-.061]],false)
        door.beam(iron,[-k*.46,y],[-k*.264,y+.117*side],-.018,.037,.061,.005)
      }
    }
    const latch=m.at(k*.164,1.254,0)
    latch.panel(iron,oval(.083,.145),-.072,.026,.009)
    latch.bead(brass,0,.019,.049,.041,.041,.05,18)
    latch.tube(brass,seq(41,i=>[.083*cos(tau*i/40),-.061+.081*sin(tau*i/40),.074]),.013,.013,12)
    const jamb = m.at(1.52*k,0,.172)
    jamb.turn(limestone,0,0,0,[[.158,0],[.171,.102],[.144,.143],[.089,.198],
      [.079,.241],[.079,2.386],[.104,2.416],[.111,2.444],[.156,2.539],[.158,2.632]],28)
    flower(jamb,buff,0,2.514,.129,.088)
  }
}

/** The chapel's plans and frontage are unchanged. Cut out the openings
 * before laying the masonry, including on the two returns and the rear. */
export function chapelMasonry(parent: T.Group) {
  const m = new Mason(true).closeUp()
  const gableEnd: XY[] = [[-2.76,-.12],[2.76,-.12],[2.76,4.57],[0,7.77],[-2.76,4.57]]
  const front=new Wall(m,5.52,7.77)
  portal(front.open(0,.347,lancet(1.225,2.618,1.482)))
  rose(front.open(0,5.785,oval(.696,.696,72)))
  front.close(ashlar,gableEnd,.923)
  const rear=new Wall(m.at(0,0,-6.52,PI),5.52,7.77)
  for(const x of [-.779,.779]) {
    rear.open(x,1.048,lancet(.458,1.989,.697)).stamp('Leaded lancets',[1,1,1],stainedGlass)
  }
  rear.close(ashlar,gableEnd)
  quoins(m,limestone,5.512,4.64)
  quoins(rear.frame,limestone,5.512,4.64)
  gable(m.at(0,4.344,.498),6.04,7.374,3.564,limestone)
  steps(m,4.86,1.527)
  for (const k of both) {
    const side = new Wall(m.at(2.76*k,0,-3.26,k*half),6.52,4.597)
    for(let i=-1;i<=1;i++) {
      side.open(1.862*i,1.048,lancet(.458,1.989,.697)).stamp('Leaded lancets',[1,1,1],stainedGlass)
    }
    side.close(ashlar)
    side.frame.block(buff,0,.177,.053,6.57,.396,.193,.014)
    cyma(side.frame,limestone,6.621,.417,.163)
    frieze(side.frame,0,4.169,.053,6.52,.174,1)
    eaves(side.frame.at(0,4.317,.248),7.398)
    drain(side.frame,-2.765,4.344,.169)
    const hood = m.at(0,0,.53)
    hood.beam(buff,[3.027*k,4.313],[0,7.912],0,.204,.196,.014)
    for(let j=0;j<9;j++) {
      const u=(j+.5)/9
      const detail=hood.at(k*3.024*(1-u),4.316+3.583*u,.106)
      flower(detail,limestone,0,0,0,.082,6)
    }
    side.frame.panel(buff,rect(.282,3.56,-3.127,1.78),.026,.142,.016)
  }
  m.assemble(parent)
}
