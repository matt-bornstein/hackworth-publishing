import * as T from 'three'
import { PI, random, type XYZ } from '../workshop'
import { brass, iron, ivy, paint, type Paint } from './finishes'
import { both, Mason, seq, tau, type XY } from './mason'

const stem = paint('cut',0x565328)
const tendril = paint('cut',0x73833b)
const soil = paint('cut',0x332421)

/** Double curvature, a folded midrib and a different plane at each node.
 * Stem attachment point is at v=.13 in the four hand-painted cutouts. */
function leaf(m: Mason, size: number, index: number, gain: number) {
  const row=1-(index>>1)
  m.grid(ivy,m.fine ? 2 : 1,m.fine ? 2 : 1,(u,v) => [
    (u-.5)*size,(v-.13)*size,(.25*Math.abs(u-.5)-.31*v*v)*size,
    gain*(.66+.38*v),((index%2)+.013+u*.974)/2,(row+.018+v*.964)/2,
  ])
}

/** Draw long, fairly bare leaders with dense groups of side shoots, rather
 * than putting a regularly tiled hedge texture on the house. */
export function climber(m: Mason, route: XY[], size = .21, z = .16) {
  const rnd = random(route[0][0]*2727+route[1][1]*1493+89)
  const spine = new T.CatmullRomCurve3(route.map(([x,y]) => new T.Vector3(x,y,z+.073*rnd())))
  const nodes = Math.ceil(spine.getLength()/(size*(m.fine ? .5 : .71)))
  const stemPath: XYZ[] = []
  for (let i=0;i<=nodes;i++) {
    const v=i/nodes, a=spine.getPointAt(v), t=spine.getTangentAt(v)
    const depth=(rnd()-.5)*.04
    const b: XYZ=[a.x+(rnd()-.5)*.037,a.y+(rnd()-.5)*.038,a.z+depth]
    stemPath.push(b)
    const angle = Math.atan2(-t.x,t.y)+(i%2===0 ? -1 : 1)*(.45+1.09*rnd())
    const branch=m.at(...b,rnd()*.46-.23,angle,rnd()*.24)
    const reach=size*(.63+rnd()*1.35)*(1-.76*v**3)
    branch.tube(tendril,[[0,0,0],[0,reach,.021]],.006,.0025,4)
    const count = i%3===0 ? 5 : 3
    for (let j=0;j<count;j++) {
      const length = size*(.61+.59*rnd())*(1-.35*v**4)
      const light = .52+.57*rnd()+j*.086
      const t= j/(count-1)
      const sprout = branch.at(0,reach*t,.037*t,rnd()*.84-.42,(1-t)*(j%2 ? 1.56 : -1.56),rnd()*.54-.14)
      leaf(sprout,length,rnd()<.094 ? 2 : i%2,light)
    }
  }
  m.tube(stem,stemPath,.019,.003,5)
}

function bloom(m: Mason, p: Paint, size: number) {
  // Cupped petals, ochre centre. Offset inner and outer whorls.
  const n = m.fine ? 10 : 5
  for (let i=0;i<n;i++) {
    const s = i>4 ? size*.72 : size
    const g=m.at(0,0,i>4 ? .021 : 0,0,tau*i/5+(i>4 ? .57 : 0),i>4 ? .47 : .11)
    g.grid(p,2,m.fine ? 3 : 2,(u,v) => [
      (u-.5)*s*(.15+.94*Math.sin(PI*v*.928)),v*s,.472*s*(v*v+(u-.5)**2),.45+.65*v,u,v,
    ])
  }
  m.bead(brass,0,0,.041,size*.223,size*.223,size*.269,6)
}

function spill(m: Mason, w: number, color: number, seed: number) {
  const rnd=random(seed)
  const petals=paint('fabric',color), count=Math.ceil(16*w)
  for (let i=0;i<count;i++) {
    const x=w*((i+.5)/count-.5), z=.136*rnd()-.064, h=.113+rnd()*.175
    const a = m.at(x,0,z,rnd()*.7-.35,rnd()*.75-.37,rnd()*.88-.158)
    a.tube(stem,[[0,0,0],[0,h,0]],.004)
    for (let j=0;j<4;j++) {
      leaf(a.at(0,h*.56*j/4,.025,rnd()*1.9-.98,2.6*j,rnd()*.83),.16+rnd()*.114,3,.7+.84*rnd())
    }
    if (i%4!==3) {
      bloom(a.at(0,h,0,.58*rnd()-.29,2.4*i,-.55*rnd()),petals,.042+.031*rnd())
    } else {
      const d=.216+rnd()*.286
      const droop = a.at(0,.056,.059,0,.21-rnd()*.41,PI-.62)
      droop.tube(stem,[[0,0,0],[0,d,0]],.006,.002)
      for (let k=0;k<9;k++) leaf(droop.at(0,k*d/9,0,0,(k%2 ? 1 : -1)*1.14),.132-.007*k,1,1.31)
    }
  }
}

export function windowBox(m: Mason, width: number, p: Paint, hue: number, seed: number) {
  const q=m.at(0,-.17,.233)
  q.block(p,0,0,0,width,.22,.291,.012)
  q.block(p,0,.09,0,width+.04,.064,.324,.009)
  q.block(soil,0,.126,0,width-.025,.021,.272)
  for (const s of both) {
    const x = s*width*.31
    q.block(iron,x,.007,.158,.037,.25,.032)
    q.tube(iron,[[x,-.083,.177],[x,-.13,.136],[x,-.14,-.083],[x,-.355,-.205]],.016,.016,7,8)
    q.bead(brass,x,.033,.186,.014)
  }
  spill(q.at(0,.131),width,hue,seed)
}

export function basket(m: Mason, drop: number, hue: number, seed: number) {
  m.turn(iron,0,-drop,0,[[0,-.208],[.092,-.197],[.164,-.109],[.221,-.046],[.22,0],[0,.009]],15)
  for (let i=0;i<3;i++) {
    m.tube(iron,[[0,0,0],[Math.sin(i*tau/3)*.211,-drop,Math.cos(i*tau/3)*.211]],.008)
  }
  for (let i=0;i<4;i++) {
    const r=.202-i*.029
    m.tube(brass,seq(17,j => [r*Math.sin(j*PI/8),-drop-.06-.037*i,r*Math.cos(j*PI/8)]),.007)
  }
  for (const j of both) spill(m.at(0,-drop,j*.074,j<0 ? PI : 0),.432,hue,seed+j)
}
