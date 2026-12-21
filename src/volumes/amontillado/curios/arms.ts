import { CatmullRomCurve3, Vector3 } from 'three'
import {
  O, bezel, bright, bronze, casework, column, cos, disc, gold, ink, ivory, jade, jewel, lapis, mix,
  oval, part, pi, plate, ring, ruby, sequence, signs, sin, steel, tau, tone, wire,
  type Group, type P, type Workshop, type XY,
} from './bench'
import { crank, mate, pinion, yoke } from './gears'

function foot(m:Workshop) {
  // A chased foot d'or. The heel and ball have flat bearing surfaces either
  // side of the arch. The two fangs meet the heel at z = ±9.
  const shape=[[-133,31,31,0],[-132,17,48,17],[-127,6,58,26],[-116,1,91,32],
    [-108,0,139,33],[-93,0,149,36],[-74,0,151,37],[-58,3,149,35],
    [-40,11,141,31],[-34,13,104,30],[-24,16,80,30],[1,17,66,32],
    [24,13,54,35],[50,4,44,41],[71,0,38,43],[95,0,33,44],[110,0,27,39],
    [121,5,22,31],[127,12,12,0]]
  m.patch(gold,44,shape.length-1,(u,_,_i,j)=>{
    const [x,lo,hi,r]=shape[j],a=tau*u
    return [x,mix(lo,hi,Math.max(0,(.906-cos(a))/1.906)),r*sin(a),
      .89-.11*cos(a),x,243*u]
  },true,true)
  for(const k of signs)m.bead(gold,[-78,73,k*31],[18,20,10],19,10)
  for(let i=0;i<5;i++) {
    const z=31-16.5*i, r=11-.94*i, x=132-2*i-i*i
    m.bead(gold,[x,2+r,z],[24-i,r+1,r*.95],24,12)
    m.at([x+11,2+1.88*r,z],[0,0,-.24],()=>{
      m.bead(bronze,O,[9,2.5,r*.68],16,7)
      m.bead(bright,[0,1.46,0],[8.53,2,r*.62],16,7)
    })
  }
  m.turn(bronze,[-74,132,0],[[0,36],[5,42],[15,41],[20,35]],38,.79)
  for(const y of [137,146])m.outline(bright,[-74,y,0],ring(42,42,33),2.4,7)
  for(let i=-2;i<=2;i++)m.bead(lapis,[-74+37*sin(i*.44),142,33*cos(i*.44)],[5,4,3],12,6)
  disc(m,steel,[-60,62,-69],8,105)
  yoke(m,[-60,62,-145],40,true)
}

function serpent(m:Workshop) {
  const curve=new CatmullRomCurve3([
    [-122,13,0],[-143,-5,1],[-116,-33,8],[-64,-57,14],[-8,-89,-2],[42,-65,-19],
    [17,-8,-11],[-8,2,0],[-56,-22,17],[-22,-55,41],[57,-19,28],[82,11,7],
    [103,38,0],[133,12,5],[148,-8,0],[137,-24,0],[119,-19,0],[128,-11,0],
  ].map(([x,y,z])=>new Vector3(x,y,z)))
  const rows=sequence(161,j=>{
    const t=j/160, p=curve.getPointAt(t), d=curve.getTangentAt(t)
    const u=new Vector3(-d.y,d.x,0).normalize(), v=d.cross(u)
    return {p,u,v,r:17-6*t-35*Math.max(0,t-.71)}
  })
  const spot=(j:number,a:number,relief:number):P=>{
    const {p,u,v,r}=rows[j], ca=cos(a)*(r+relief), sa=sin(a)*(r+relief)
    return [p.x+u.x*ca+v.x*sa,p.y+u.y*ca+v.y*sa,p.z+v.z*sa]
  }
  m.patch(jade,20,160,(u,v,_,j)=>[...spot(j,u*tau,0),.8,u*82,v*760],true)
  // Staggered, convex overlapping scales on both sides of the coil.
  for(let j=0;j<38;j++)radialScales(j)
  function radialScales(j:number) {
    for(let i=0;i<9;i++) {
      const tint=i===0?bright:(j+i)%5?jade:lapis
      m.patch(tone(tint,.83+.19*cos(i+8*j)),4,5,(u,v,_,k)=>{
        const offset=.536*(2*u-1)*sin(pi*v)**.52
        const a=(i+offset+.5*(j%2))*tau/9
        return [...spot(j*4+k,a,1.93*sin(pi*u)*sin(pi*v)-.25),.68+.42*sin(pi*v)]
      })
    }
  }
  // This raised coil is also the roller that lifts the rocker.
  disc(m,bronze,[103,42,0],18,22,48)
  for(const k of signs)m.at([103,42,11*k],[0,k<0?pi:0,0],()=>{
    bezel(m,bright,O,15,1.7)
    jewel(m,[0,0,1],11,jade)
  })
  m.bead(jade,[-111,19,0],[33,20,23],30,15)
  m.bead(ink,[-95,29,0],[19,10,20],25,11)
  m.bead(jade,[-100,8,0],[31,9,19],23,10)
  for(const k of signs) {
    m.at([-121,26,21*k],[0,k<0?pi:0,0],()=>jewel(m,O,7,ruby))
    m.tube(ivory,[[-99,32,9*k],[-93,40,9*k],[-90,51,9*k],[-92,60,9*k]],
      [6.2,4.5,2.9,.1],11,14)
    m.tube(ruby,[[-85,20,0],[-69,25,0],[-60,31,7*k]],1.32,6,14)
  }
  disc(m,bronze,[0,0,5],15,40)
  jewel(m,[0,0,26],14)
}

export function arms(root:Group) {
  part(root,'Field azure',O,m=>{
    casework(m,518,304,lapis,75)
    for(const k of signs) {
      column(m,[114*k,212,-28],18)
      m.rod(bronze,[114*k,218,-28],[114*k,218,0],18)
    }
    const side:XY[]=[[33,107],[85,131],[138,172],[184,231],[205,312],[209,511],
      [164,492],[105,501],[44,528]]
    const outline:XY[]=[[0,84],...side,[0,555],...side.toReversed().map(([x,y]):XY=>[-x,y])]
    const slot:XY[]=oval(19,104,9,6).map(([x,y])=>[x-60,y+380])
    plate(m,lapis,0,20,outline,[slot])
    for(const k of signs) {
      wire(m,gold,10*k,outline,8)
      wire(m,bright,11*k,outline.map(([x,y])=>[.92*x,321+(y-321)*.92]),2)
      for(let i=0;i<10;i++)jewel(m,[k*201,280+i*20,14],4.3,i%2?jade:ruby)
      column(m,[k<0?-60:39,380,-133],14)
      disc(m,steel,[k<0?-60:39,380,-110],9,62)
    }
    disc(m,gold,[0,218,39],11,78)
    jewel(m,[0,537,14],16)
  })
  const pedal=part(root,'Foot of gold',[0,0,89],foot)
  const snake=part(root,'Serpent rampant',[0,218,89],serpent)
  const drive=part(root,'Heel crank',[-60,380,-82],m=>crank(m,66,24,40))
  const input=pinion(root,'Heel pinion',[39,380,-82],33,12)
  return (t:number)=>{
    const a=t+pi/2, y=318+40*sin(a)
    drive.rotation.z=a
    input.rotation.z=mate(a,24,12,0)
    pedal.position.y=y
    // After contact the toe carries the coil down, bringing the two
    // opposite fangs up to the heel. No independently timed bite.
    const stop=218+18+103*sin(.27)+42*cos(.27)
    snake.rotation.z=y>=stop?.27:Math.asin((y-218-18)/Math.hypot(103,42))-Math.atan2(42,103)
  }
}
