import {
  O, bezel, bright, bronze, casework, chalk, column, cos, disc, gold, ink, ivory, jade, jewel,
  mix, oval, part, pi, plate, radial, screw, sequence, signs, sin, steel, tau, wine, wire,
  type Group, type P, type Workshop, type XY,
} from './bench'
import { mate, pinion, wheel } from './gears'

const R=156, axis=245, pitch=tau/8

// Eight steps on offset cranks. A shoe contacts one for exactly a pitch;
// it then returns on the upper branch of the closed roller guide. The
// reversal in x at each end keeps its speed matched to the tread at pickup.
function stride(a:number):XY {
  const b=((a+pitch/2)%(2*pitch))-pitch/2
  if(b<=pitch/2)return [-R*sin(b),axis+5+R*cos(b)]
  const t=(b-pitch/2)/pitch
  return [-R*(sin(pitch/2)*cos(pi*t)+pitch/tau*cos(pitch/2)*sin(tau*t)),
    axis+5+R*cos(pitch/2)+87*sin(pi*t)]
}

function livery(m:Workshop,k:number) {
  // A pair of empty latchets. The vamp rolls down *inside* the open throat
  // to the insole; the heel, welt and folded buckle tongue are separate.
  const leather=k<0?wine:jade
  const sole=(a:number,b:number):XY=>[a*51,b*(18+3*a+2*cos(5*a))]
  const path=sequence<XY>(48,i=>sole(sin(i*tau/48),cos(i*tau/48)))
  m.mould(bronze,O,[[0,path,.6],[3,path],[5,path,.8]])
  m.outline(gold,[0,4,0],path,1)
  const rim=(a:number,b:number):P=>[-20+27*a,30+6*a+5*cos(2*a),b*12.6]
  const vamp=(u:number,v:number):P=>{
    const a=sin(tau*u),b=cos(tau*u), [x,z]=sole(a,b), [rx,ry,rz]=rim(a,b)
    const t=v**2.5
    return [mix(x,rx,t),mix(5,ry,v)+5*a*sin(pi*v),mix(z,rz,t)]
  }
  m.patch(leather,48,13,(u,v)=>[...vamp(u,v),.88+.12*sin(pi*v),193*u,37*v],true)
  m.patch(ink,48,5,(u,v)=>{
    const [x,y,z]=rim(sin(tau*u),cos(tau*u))
    return [x,mix(y,6,v),z,1-.7*v]
  },true)
  m.tube(bright,sequence(48,i=>rim(sin(tau*i/48),cos(tau*i/48))),1.28,7,0,true)
  m.tube(gold,sequence(48,i=>vamp(i/48,.43)),1,6,0,true)
  for(let i=0;i<36;i++)m.bead(bright,vamp(i/36,.54),.89)
  m.at([7,32,0],[0,0,-.39],()=>{
    m.block(leather,O,[17,6,29],2)
    m.outline(bright,[0,3,0],oval(14,23,3),1.66,8)
    m.rod(gold,[-8,4,0],[7,4,0],1.41)
  })
  m.rod(steel,[0,34,0],[0,34,-173-k*46],3.8)
  disc(m,gold,[0,34,-173-k*46],5,20)
  m.at([0,34,-185-k*46],[0,pi,0],()=>jewel(m,O,8))
}

function doorway(m:Workshop) {
  casework(m,637,430,jade)
  for(const k of signs) {
    column(m,[260*k,346,-53],29,chalk)
    m.block(bronze,[260*k,340,-53],[78,21,96],4,10)
    column(m,[18*k,axis,k*166],17)
    disc(m,bronze,[18*k,axis,157*k],15,53)
  }
  m.rod(gold,[-18,axis,-135],[18,axis,135],12)
  // The voussoirs spring from the fluted jambs, open on both sides.
  for(let i=0;i<17;i++) {
    const arc=(r:number)=>sequence<XY>(7,j=>{
      const a=pi*(i+.018+.964*j/6)/17
      return [r*cos(a),350+r*.919*sin(a)]
    })
    const edge=[...arc(228),...arc(i===8?305:286).reverse()]
    plate(m,i===8?gold:i%2?ivory:chalk,-53,72,edge)
    for(const k of signs)wire(m,bronze,-53+36*k,edge,1.54)
  }
  jewel(m,[0,591,-16],19)
  const track=sequence<XY>(96,i=>stride(2*pitch*i/96))
  for(const side of signs) {
    const rail=track.map<P>(([x,y],i)=>{
      const [xa,ya]=track[(i+95)%96], [xb,yb]=track[(i+1)%96]
      const t=side*7.5/Math.hypot(xb-xa,yb-ya)
      return [x-t*(yb-ya),y+34+t*(xb-xa),-173]
    })
    m.tube(bright,rail,2.19,8,0,true)
    m.tube(gold,[[0,523,-173],[52*side,556,-173],[82*side,570,-127],[90*side,568,-67]],4,8,20)
  }
  m.rod(bronze,[0,433,-173],[-18,axis,-166],4)
  disc(m,steel,[-223,axis,-110],10,91)
  m.rod(gold,[-255,118,-54],[-223,axis,-98],9)
}

export function stairs(root:Group) {
  part(root,'The empty doorway',O,doorway)
  const back=part(root,'Step wheel',[-18,axis,-136],m=>{
    wheel(m,164,64)
    radial(8,a=>m.at(O,[0,0,a],()=>m.rod(steel,[0,10,0],[0,R,0],5)))
  })
  const drive=pinion(root,'Stair pinion',[-223,axis,-136],41,16)
  const front=part(root,'Parallel crank',[18,axis,136],m=>{
    bezel(m,bronze,O,R,6,80)
    radial(8,a=>m.at(O,[0,0,a],()=>{
      m.rod(gold,O,[0,R,0],7,4)
      m.tube(bright,[[0,14,2],[17,66,1],[12,114,1],[0,R,0]],2.1,6,18)
      disc(m,bronze,[0,R,0],11,13)
      screw(m,[0,R,7],6)
    }))
    disc(m,bronze,O,26,19)
    jewel(m,[0,0,11],19)
  })
  const tread=part(root,'Tread 1',O,m=>{
    m.block(ivory,O,[111,10,220],2.2,7)
    m.outline(gold,[0,-3,0],oval(111,220,7),1.8,7)
    for(const k of signs)disc(m,steel,[18*k,0,k*119],4.1,39)
  })
  const steps=sequence(8,i=>{
    if(!i)return tread
    const t=tread.clone()
    t.name=`Tread ${i+1}`
    root.add(t)
    return t
  })
  const shoes=signs.map(k=>part(root,`Empty buckle ${k}`,O,m=>livery(m,k)))
  return (t:number)=>{
    front.rotation.z=back.rotation.z=t
    drive.rotation.z=mate(t,64,16,pi)
    steps.forEach((step,i)=>{
      const a=t+pitch*i
      step.position.set(-R*sin(a),axis+R*cos(a),0)
    })
    shoes.forEach((shoe,i)=>{
      const [x,y]=stride(t+i*pitch)
      shoe.position.set(x,y,46*signs[i])
    })
  }
}
