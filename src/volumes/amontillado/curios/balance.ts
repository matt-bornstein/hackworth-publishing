import {
  O, atan2, bezel, bright, bronze, casework, column, cos, disc, gold, ink, ivory, jewel,
  lapis, oval, part, pi, plate, sequence, signs, sin, steel, tone, wine, wire,
  type Group, type P, type Workshop, type XY,
} from './bench'
import { crank, mate, pinion, yoke } from './gears'

const arm=166, drop=193, centre=381

function pan(m:Workshop,thousand:boolean) {
  disc(m,bronze,O,9,25)
  jewel(m,[0,0,13],7)
  m.turn(gold,O,[[-215,8],[-212,17],[-207,38],[-198,63],[-191,69],
    [-185,68],[-187,62],[-drop,46]],50)
  m.hoop(bright,[0,-185,0],67.4,2,52,6)
  m.hoop(bronze,[0,-201,0],55,2.1,48,6)
  for(const k of signs)for(const j of signs) {
    const top:P=[26*k,-19,11*j]
    m.rod(gold,[0,0,8*j],top,3.15,2.22)
    m.bead(bronze,top,4)
    const pitch=Math.hypot(26,168,30)/12
    m.at(top,[0,atan2(k*26,j*30),0],()=>m.at(O,[atan2(Math.hypot(26,30),-168),0,0],()=>{
      for(let i=0;i<12;i++)m.at([0,(i+.5)*pitch,0],[0,i%2?0:pi/2,0],
        ()=>wire(m,i%2?bright:gold,0,oval(8,pitch+3.2,3.9,3),1.26))
    }))
    m.bead(bronze,[52*k,-187,41*j],4)
  }
  if(!thousand)return
  // A solid assay weight in the shape of the Roman thousand.
  m.at([0,-drop,0],O,()=>{
    m.turn(bronze,O,[[0,44],[5,46],[8,44],[12,41]],40)
    m.hoop(bright,[0,6,0],45,1.1,40)
    const letter:XY[]=[[-42,12],[-42,18],[-35,20],[-35,74],[-42,77],[-42,83],
      [-17,83],[2,39],[19,83],[41,83],[41,77],[35,74],[35,20],[42,18],[42,12],
      [12,12],[12,18],[19,20],[19,57],[1,13],[-6,13],[-26,59],[-26,20],[-18,18],[-18,12]]
    plate(m,gold,0,30,letter)
    for(const k of signs) {
      wire(m,bright,15*k,letter,.96)
      m.at([26.8,0,15*k],[0,k<0?pi:0,0],()=>jewel(m,[0,32,0],5,lapis))
    }
  })
}

function quill(m:Workshop) {
  const shaft=(u:number):P=>[113*u+9*sin(pi*u),144*u,0]
  // Cut each vane along a different bias. The silvery nib is the lowest
  // point and bears directly on the flat in the right-hand pan.
  for(const k of signs)for(let i=0;i<23;i++) {
    const a=.12+i*.039, span=(15+k*4)*sin(pi*(i+.35)/23)**.54
    const point=(u:number,v:number):P=>{
      const [x,y]=shaft(a+.04*u+v*(.103+.009*sin(53*i)))
      return [x+k*span*v,y-.72*k*span*v,1.3*sin(v*pi)+1.2*k*v]
    }
    for(const side of signs)m.patch(side>0?ivory:tone(ivory,.73),2,4,(u,v)=>{
      const [x,y,z]=point(u,v)
      return [x,y,z+side*.72*(1-v),.76+.24*u]
    },false,side===k)
    m.tube(i%5?bronze:gold,sequence(5,v=>point(0,v/4)),.46,5)
  }
  m.tube(gold,sequence(39,i=>shaft(.008+i/38*1.072)),[.7,4,3.4,1.4],10)
  m.bead(steel,[0,1.7,0],[2.3,1.7,2.3],14,8)
  m.rod(bronze,[113,144,0],[119,144,-122],5)
  m.rod(gold,[117,144,-122],[142,144,-122],5)
  jewel(m,[113,144,1],9)
  m.turn(gold,[142,144,-122],[[-19,14],[-15,16],[-10,13],[10,13],[15,16],[19,14]])
  yoke(m,[38,144,-122],64)
}

export function balance(root:Group) {
  part(root,'Knife edge and graduated arc',O,m=>{
    casework(m,690,350,wine)
    column(m,[0,centre,-33],29,lapis)
    disc(m,bronze,[0,centre,1],22,144)
    m.at([0,centre,-72],[0,pi,0],()=>jewel(m,O,18))
    const arc=(r:number)=>sequence<P>(39,i=>[r*sin((i-19)/41),centre+r*cos((i-19)/41),-33])
    m.tube(lapis,arc(149),12,10)
    for(const k of signs) {
      m.tube(bright,arc(149+11*k),1.91)
      m.tube(gold,[[0,centre,-33],[k*51,centre+56,-33],arc(149)[k<0?0:38]],4,9,24)
    }
    for(let i=0;i<39;i++)m.at([0,centre,-33],[0,0,(i-19)/41],()=>{
      m.rod(bright,[0,(i-19)%4?147:140,12],[0,157,12],(i-19)%4?.79:1.4)
    })
    for(const [x,y] of [[204,330],[204,204]]) {
      if(y===330)column(m,[x,y,-133],14)
      disc(m,steel,[x,y,-114],9,68)
    }
    m.turn(bronze,[308,0,-64],[[62,22],[74,23],[89,10],[447,10],[450,15],[457,12],[465,4]])
    m.bead(lapis,[308,466,-64],9,18,8)
  })
  const beam=part(root,'Balance beam',[0,centre,58],m=>{
    for(const k of signs) {
      m.tube(gold,[[0,0,0],[57*k,-7,0],[123*k,5,0],[arm*k,0,0]],[15,10,6,8],12,32)
      m.tube(bright,[[0,0,0],[31*k,-30,0],[118*k,-19,0],[arm*k,0,0]],3.5,7,24)
      bezel(m,bronze,[arm*k,0,0],11,3)
    }
    m.rod(ink,[0,0,-63],[0,0,0],13)
    m.rod(gold,[0,0,-65],[0,152,-65],6,.76)
    bezel(m,bright,[0,117,-65],11,2)
    jewel(m,[0,0,14],18)
  })
  const pans=signs.map(k=>part(beam,k<0?'M · injuries':'Insult pan',[k*arm,0,0],m=>pan(m,k<0)))
  const drive=part(root,'Quill eccentric',[204,330,-90],m=>crank(m,84,30,64))
  const input=pinion(root,'Quill pinion',[204,204,-90],42,15)
  const pen=part(root,'A light remark',[arm,0,58],quill)
  return (t:number)=>{
    const a=t+pi/2, y=186+64*sin(a)
    drive.rotation.z=a
    input.rotation.z=mate(a,30,15,-pi/2)
    pen.position.y=y
    // The loaded pan wins only until the feather reaches the other one.
    beam.rotation.z=Math.min(.265,Math.asin((y+drop-centre)/arm))
    for(const pan of pans)pan.rotation.z=-beam.rotation.z
  }
}
