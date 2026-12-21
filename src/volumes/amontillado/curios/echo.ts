import {
  O, bezel, bright, bronze, casework, chalk, column, cos, disc, gold, ink, ivory, jade, jewel,
  part, pi, rise, ruby, sequence, signs, silver, sin, steel, tau, tone, wine,
  type Group, type P, type Paint, type Workshop,
} from './bench'
import { mate, pinion, wheel } from './gears'

// Cupped enamel flight feathers, the rachis and both webs in relief.
function feather(m:Workshop,p:Paint,at:P,length:number,width:number,angle:number) {
  m.at(at,[0,0,angle],()=>{
    const point=(u:number,v:number):P=>{
      const t=2*u-1, a=width*sin(pi*v)**.69
      return [t*a+3*v*v,-v*length,2*a/3*(1-t*t)]
    }
    m.patch(p,8,12,(u,v)=>[...point(u,v),.78+.23*sin(pi*u)],false,true)
    m.patch(bronze,1,12,(u,v)=>[...point(u,v),.69])
    m.tube(gold,sequence(13,i=>point(.5,i/12)),[.5,1,.28])
    for(const k of signs)m.tube(bright,sequence(13,i=>point(k>0?1:0,i/12)),.72,5)
  })
}

function woodpecker(m:Workshop,green:boolean) {
  const mantle=green?jade:ink, bib=green?gold:ivory
  for(const k of [-1,0,1])feather(m,k?mantle:ink,[-8,19,k*11],113,10,-.91-.06*k)
  m.at([-1,59,0],[0,0,-.47],()=>{
    m.turn(mantle,O,[[-83,4],[-73,14],[-46,29],[-22,37],[18,43],
      [46,34],[65,24],[75,19]],34,.88)
    m.bead(bib,[22,22,0],[25,53,25],26,14)
  })
  for(const k of signs)m.at([0,0,k*31],[0,k<0?pi:0,0],()=>{
    for(let i=0;i<7;i++) {
      feather(m,i%2?mantle:steel,[(i-4)*6*k,81-i*2,i],105-5*i,10,(-.59+i*.056)*k)
      if(i<5)feather(m,i%2?bib:mantle,[(i-3)*8*k,87,i+7],58,11,-.53*k)
    }
    m.bead(mantle,[-5*k,83,11],[24,16,8],20,8)
    for(let i=0;i<4;i++)m.bead(gold,[(i*9-18)*k,81,18],[3,4,1])
  })
  m.bead(mantle,[38,116,0],[28,41,28],24,12)
  m.bead(ink,[44,136,0],[40,33,31],30,15)
  m.bead(ruby,[37,156,0],[37,16,27],28,10)
  for(const k of signs) {
    m.tube(ivory,[[77,131,8*k],[57,126,26*k],[34,121,27*k],[18,124,21*k],[3,136,4*k]],
      [2,5,7,5,2],9,23)
    m.at([56,140,29*k],[0,k<0?pi:0,0],()=>{
      bezel(m,bright,O,7,1.54,24)
      jewel(m,[0,0,1],6,ink)
    })
    for(let i=0;i<4;i++)m.tube(i%2?wine:ruby,[[50,163,k*i*5],[18,169,k*i*5],
      [-4,161,k*i*4],[-24-i*3,150+i*4,k*i*3]],[2,5,5,.26],8,15)
  }
  m.at([71,133,0],[0,0,-pi/2],()=>{
    m.turn(green?silver:gold,O,[[0,11],[9,10],[38,5],[62,0]],12,.82)
    for(const k of signs)m.rod(bronze,[1,2,k*9],[1,60,k*.44],.99,.14)
  })
  disc(m,bronze,O,15,67)
  for(const k of signs)m.at([0,0,k*34],[0,k<0?pi:0,0],()=>jewel(m,O,13))
}

export function echo(root:Group) {
  part(root,'Seven courses',O,m=>{
    casework(m,694,360,steel)
    // Alternating bond; both birds actually meet the sides of course VII.
    for(let i=0;i<7;i++) {
      const ends=i%2?[-83,-40,40,83]:[-83,0,83]
      const y=81.5+39*i
      for(let j=1;j<ends.length;j++) {
        const a=ends[j-1]+(j>1?1:0),b=ends[j]-(j+1===ends.length?0:1)
        m.block(tone(chalk,.86+.13*cos(3*i+j)),[(a+b)/2,y,27],[b-a,37,103],2.6,5)
      }
      m.block(ivory,[0,y-19,27],[159,3,96],.65)
      for(const k of signs)jewel(m,[k*65,y,79],5.8)
    }
  })
  const pair=signs.map(k=>{
    const s=k<0?.89:1.04,x=k*(83+133*s),y=315-133*s
    part(root,`Perch ${k}`,O,m=>{
      column(m,[x,y,-133],15)
      column(m,[x+96*k,y,-133],11)
      disc(m,steel,[x+96*k,y,-113],8,64)
      disc(m,steel,[x,y,-52],9,166)
      column(m,[x,y-44,27],18)
      disc(m,bronze,[x,y-44,27],12,112)
      for(const side of signs) {
        m.rod(gold,[x,y,27+22*side],[x,y-32,27+22*side],5,3.8)
        for(let i=-1;i<=1;i++)m.tube(gold,sequence<P>(14,j=>[x+14*sin((j-6.5)*.31),
          y-44+14*cos((j-6.5)*.31),27+side*22+i*(2+.71*Math.abs(j-6.5))]),1.81)
      }
    })
    const name=k<0?'One knock':'Two in answer'
    const bird=part(root,name,[x,y,27],m=>woodpecker(m,k<0))
    bird.scale.setScalar(s)
    bird.rotation.y=k<0?0:pi
    const gear=part(root,`${name} · rocker`,[x,y,-89],m=>wheel(m,64,24))
    const motor=pinion(root,`${name} · driver`,[x+96*k,y,-89],32,12)
    return (angle:number)=>{
      bird.rotation.z=angle
      gear.rotation.z=-k*angle
      motor.rotation.z=mate(gear.rotation.z,24,12,k<0?pi:0)
    }
  })
  return (t:number)=>{
    const u=t/tau
    const tap=(at:number)=>rise(u,at-.093,at)-rise(u,at+.017,at+.148)
    pair[0](.298*(1-tap(.18)))
    pair[1](.411*(1-tap(.51)-tap(.77)))
  }
}
