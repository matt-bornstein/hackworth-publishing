import {
  O, bezel, bright, bronze, casework, chalk, column, cos, disc, gold, ink, ivory, jewel, lapis,
  oval, part, pi, plate, radial, ring, rise, screw, sequence, signs, silver, sin, steel, tau, tone,
  wine, wire, type Group, type P, type Workshop, type XY,
} from './bench'
import { mate, pinion, wheel } from './gears'
import { bell } from './handshake'

// Applied numerals, with split feet and serifs. The twelfth is on the
// stone, and is physically absent from the dial when the bell answers.
function numeral(m:Workshop,roman:string) {
  const pitch=roman.length>3?13:17
  for(let i=0;i<roman.length;i++) {
    const x=(i-(roman.length-1)/2)*pitch
    const letter=roman[i]
    for(const k of signs) {
      m.rod(bronze,[x-6,k*14,0],[x+6,k*14,0],1.37)
      if(letter!=='I')m.rod(ink,[x+(letter==='X'?-5*k:0),-14,0],[x+k*5,14,0],k>0?1.4:2.13)
    }
    if(letter==='I')m.rod(ink,[x,-14,0],[x,14,0],2.15)
  }
}

function dial(m:Workshop) {
  const window:XY[]=oval(78,74,7,6).map(([x,y])=>[x,y+160])
  plate(m,lapis,0,16,ring(211,112),[window])
  for(const k of signs) {
    bezel(m,bronze,[0,0,8*k],211,9,96)
    bezel(m,bright,[0,0,13*k],204,3.4,96)
    wire(m,bright,8*k,window,1.75)
  }
  const hours=['I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']
  hours.forEach((hour,i)=>m.at(O,[0,0,-(i+1)*tau/12],()=>{
    const arc=(r:number)=>sequence<XY>(11,j=>{
      const a=(j-5)*.049
      return [r*sin(a),r*cos(a)]
    })
    const edge=[...arc(128),...arc(192).reverse()]
    plate(m,i%2?ivory:tone(ivory,.93),14,11,edge)
    wire(m,gold,19.5,edge,1.92)
    m.at([0,160,22],O,()=>numeral(m,hour))
    screw(m,[0,183,20],2.8)
  }))
  radial(60,(a,i)=>m.at(O,[0,0,a],()=>{
    m.rod(i%5?gold:ivory,[0,i%5?110:103,10],[0,117,10],i%5?.95:2.1)
  }))
  bezel(m,bright,[0,0,10],99,1.87,72)
  // Fifty pearls in the inner chapter ring; the outer track has sixty
  // divisions and the reduction train behind it is a real twelve to one.
  radial(50,(a,i)=>m.bead(i%10?ivory:gold,[91*sin(a),91*cos(a),10],i%10?2.72:4.3,10,6))
  for(const k of signs)m.tube(k===1?bright:gold,sequence<P>(270,i=>{
    const a=i*tau/270,r=65+k*12*cos(9*a)
    return [r*sin(a),r*cos(a),10+k*1.8*sin(9*a)]
  }),1.6,6,0,true)
  disc(m,ink,[0,0,10],45,5,48)
  bezel(m,bright,[0,0,14],43,2.2,42)
  radial(12,a=>m.at(O,[0,0,a],()=>m.bead(gold,[0,34,14],[2.6,6,1.7])))
  disc(m,steel,[0,0,-6],10,161)
  disc(m,bronze,[-108,0,-48],7,97)
}

function hand(m:Workshop,r:number,width:number) {
  const edge:XY[]=[[0,-35],[-7,-26],[-4,-21],[-width,.68*r],[-1.76*width,.757*r],
    [0,r],[1.76*width,.757*r],[width,.68*r],[4,-21],[7,-26]]
  const hole=ring(width*.76,20).map<XY>(([x,y])=>[x,y+.752*r])
  plate(m,bright,0,4,edge,[hole])
  wire(m,bronze,2,edge,.77)
  disc(m,bronze,O,12,7)
  m.rod(ink,[0,12,2],[0,r*.68,2],1.42)
}

function crown(m:Workshop) {
  m.block(wine,[0,255,67],[129,111,17],5,18)
  m.at([0,255,76],[pi/2,0,0],()=>m.outline(bright,O,oval(117,99,11),2.51))
  for(const k of signs) {
    m.tube(bronze,[[k*48,290,69],[k*75,271,43],[k*113,221,-15],[k*140,142,-12]],
      [8,7,11,15],9,24)
    m.tube(gold,[[0,222,76],[k*31,240,80],[k*42,259,80],[k*24,290,77]],1.97,7,19)
    for(let i=0;i<7;i++)m.at([k*(14+27*sin(pi*i/8)),232+i*8,80],[0,0,k*i/7],()=>{
      m.bead(bright,O,[6,3,2],10,5)
    })
  }
  jewel(m,[0,255,79],20,lapis)
  disc(m,bronze,[91,205,7],10,47)
  m.rod(steel,[-48,132,35],[-48,305,35],4)
  disc(m,gold,[-48,133,24],6,31)
  m.rod(gold,[-48,299,35],[-48,299,59],9)
}

function block(m:Workshop) {
  m.block(chalk,O,[83,77,17],3.2,5)
  m.at([0,0,11],O,()=>numeral(m,'XII'))
  wire(m,bright,9,oval(74,68,4),1.9)
  m.disc(gold,[-48,0,0],8,41)
  const rack:XY[]=[]
  for(let i=-8;i<2;i++) {
    const y=45+(i+.5)*4*pi
    rack.push([14,y-4.5],[23,y-1.53],[23,y+1.53],[14,y+4.5])
  }
  rack.push([4,69],[4,-55])
  m.at([35,0,0],O,()=>plate(m,gold,0,10,rack))
}

export function midnight(root:Group) {
  part(root,'Eleven hours',O,m=>{
    casework(m,511,342,ink,74)
    for(const k of signs) {
      column(m,[k*134,144,-27],23)
      disc(m,bronze,[k*134,144,-18],21,53)
    }
    m.at([0,288,0],O,()=>{
      dial(m)
      crown(m)
      disc(m,silver,[0,189,-27],4,32)
      m.rod(gold,[0,188,-39],[0,215,-9],4)
    })
  })
  const minutes=part(root,'Minutes',[0,288,72],m=>{
    hand(m,120,5.6)
    jewel(m,[0,0,4],12)
  })
  const hours=part(root,'Hours',[0,288,60],m=>hand(m,84,7.7))
  const input=pinion(root,'Minute pinion',[0,288,-79],27,14)
  const compound=part(root,'Compound wheel',[-108,288,-79],m=>{
    wheel(m,81,42)
    m.at([0,0,39],O,()=>wheel(m,21.6,12,steel))
    m.at([0,0,-11],[0,pi,0],()=>jewel(m,O,16))
  })
  const output=pinion(root,'Hour wheel',[0,288,-40],86.4,48)
  const {cup,strike}=bell(root,'Last reply',[0,477,-17],22)
  const stone=part(root,'Twelfth hour',[0,0,35],block)
  const drive=pinion(root,'Stone pinion',[91,493,35],36,18)
  return (t:number)=>{
    const u=t/tau, remaining=1-rise(u,.015,.3)+rise(u,.82,1)
    minutes.rotation.z=input.rotation.z=tau*remaining
    compound.rotation.z=mate(input.rotation.z,14,42,pi)
    output.rotation.z=mate(compound.rotation.z,12,48,0)
    hours.rotation.z=minutes.rotation.z/12
    const swing=rise(u,.299,.477)
    cup.rotation.z=.241*sin(tau*swing)*(1-swing)
    strike(sin(tau*swing)*(1-.76*rise(swing,.25,1)))
    const lift=90*(1-rise(u,.48,.61)+rise(u,.784,.877))
    stone.position.y=448+lift
    drive.rotation.z=-lift/36
  }
}
