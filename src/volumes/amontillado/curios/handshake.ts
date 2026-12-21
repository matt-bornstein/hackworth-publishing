import {
  O, amber, atan2, bezel, bright, bronze, casework, column, cos, disc, gold, ink, ivory, jewel,
  lapis, part, pi, radial, ruby, screw, sequence, signs, sin, sqrt, steel, tau, tone, wine,
  type Group, type P, type Paint, type Workshop,
} from './bench'
import { crank, mate, pinion } from './gears'

// The last bell in the book is cast from the very same pattern as the
// carnival bells. Pivot at the suspension eye; striker free inside the lip.
export function bell(parent:Group,name:string,at:P,r:number) {
  const cup=part(parent,name,at,m=>{
    bezel(m,gold,O,.245*r,.089*r,18)
    m.turn(gold,O,[[-2.29*r,r],[-2.16*r,r],[-2.08*r,.92*r],[-1.93*r,.85*r],
      [-1.46*r,.682*r],[-.86*r,.621*r],[-.61*r,.559*r],[-.38*r,.36*r],[-.34*r,0],
    ],36,1,false)
    m.turn(bronze,O,[[-.54*r,0],[-.56*r,.323*r],[-.91*r,.53*r],[-1.61*r,.61*r],
      [-2.29*r,.89*r],[-2.29*r,r]],36,1,false)
    for(const [y,w] of [[-2.17,1],[-1.83,.815],[-.87,.621]])
      m.hoop(bright,[0,y*r,0],r*w,.043*r,36,6)
    radial(12,a=>m.at(O,[0,a,0],()=>{
      m.bead(wine,[0,-1.28*r,.662*r],[.075*r,.175*r,.04*r])
    }))
    m.rod(steel,[0,-.56*r,0],[0,-.15*r,0],.084*r)
  })
  const striker=part(cup,`${name} · tongue`,[0,-.56*r,0],m=>{
    m.rod(steel,O,[0,-1.72*r,0],.067*r)
    m.bead(gold,[0,-1.72*r,0],r*.192,20,10)
  })
  // At the stop, the distance from the ball centre to the sloping
  // inside of the skirt is exactly the ball radius.
  const slope=.28/.68, offset=.61-(1.61-.56)*slope
  const limit=Math.atan(slope)+Math.asin((offset/Math.hypot(1,slope)-.192)/1.72)
  return {cup,strike:(swing:number)=>{ striker.rotation.z=limit*swing }}
}

/** Two right hands, rotated about the vertical, not reflected. Index,
 * middle, ring and little finger fold successively beneath the other palm.
 * The thumbnail rides over the web of the other hand. */
function hand(m:Workshop,colour:Paint) {
  // X, low/high Y, centre Z, palm thickness.
  const sections=[[-94,-20,25,30,17],[-76,-22,24,30,18],[-57,-30,25,25,19],
    [-41,-34,30,21,20],[-18,-34,31,18,19],[2,-27,31,17,17],
    [18,-17,30,17,16],[30,0,24,18,13],[35,13,17,19,3],[36,15,15,19,0]]
  m.patch(colour,32,sections.length-1,(u,_,_i,j)=>{
    const [x,lo,hi,z,r]=sections[j], a=tau*u
    return [x,(hi+lo+(hi-lo)*sin(a))/2,z+r*cos(a),.87+.13*cos(a),x,u*132]
  },true,true)
  m.tube(colour,[[-57,6,20],[-45,22,12],[-32,35,1],[-16,41,-13],
    [-1,39,-24],[13,33,-31],[21,29,-30]],[17,16,12,10,10,7,1.2],17,29)
  m.at([13,39,-35],[.36,0,-.42],()=>m.bead(ivory,O,[8,2.8,5],16,7))
  for(let i=0;i<4;i++) {
    const x=24-12*i, y=18-14*i, end=-30+i*2
    const r=[9.25,9.5,8.8,7.2][i]
    const path:P[]=[[x-20,y+1,25],[x,y,27],[x+16,y-10,24],[x+24,y-26,7],
      [x+22,y-37,-14],[x+13,y-39,end],[x+4,y-32,end-7],[x+3,y-27,end-6]]
    m.tube(colour,path,[r*1.12,r,r*.89,r*.99,r*.85,r*.88,r*.79,1.55],14,35)
    m.bead(colour,[x,y,28],[11,r,8.6],14,8)
    m.at([x+6,y-33,end-13],[0,0,.42],()=>{
      m.bead(tone(ivory,.85),O,[r*.64,7,2],14,8)
      m.bead(ivory,[0,.8,-.68],[r*.55,5.6,1.88],14,7)
    })
    m.tube(tone(colour,.82),[[-67,y*.6,44],[-40,y*.85,39],[x-9,y,34]],
      [1.4,2,.55],7,13)
  }
  disc(m,bronze,[-81,0,30],14,43)
  jewel(m,[-81,0,52],12)
}

function sleeve(m:Workshop,motley:boolean) {
  m.at(O,[0,0,-pi/2],()=>{
    const rows=[[0,41],[12,48],[36,55],[57,51],[80,53],[108,48],[134,44],[147,44]]
    radial(14,(a,i)=>{
      const cloth=motley?(i%2?amber:wine):ink
      const point=(u:number,v:number,j:number):P=>{
        const [x,r]=rows[j], b=a+u*tau/14+.18*v
        const radius=r+4*sin(pi*u)+1.6*sin(3*v*pi+a*6)
        return [radius*sin(b),x,radius*cos(b)]
      }
      m.patch(cloth,6,rows.length-1,(u,v,_,j)=>[...point(u,v,j),.69+.31*sin(pi*u),22*u,147*v])
      m.tube(motley?bright:gold,rows.map((_,j)=>point(0,j/(rows.length-1),j)),1.1)
    })
    for(const x of [6,138]) {
      m.turn(bronze,[0,x,0],[[-7,44],[-5,51],[4,51],[8,46]])
      m.hoop(bright,[0,x,0],51,2,34)
    }
  })
  for(const k of signs)m.at([0,0,48*k],[0,k<0?pi:0,0],()=>{
    disc(m,bronze,O,29,10)
    bezel(m,bright,[0,0,6],24,2.4)
    jewel(m,[0,0,6],18,motley?ruby:lapis)
    radial(8,a=>screw(m,[21*cos(a),21*sin(a),5],2))
  })
}

function cuff(m:Workshop,p:Paint) {
  m.at(O,[0,0,-pi/2],()=>{
    m.turn(bronze,O,[[-23,16],[-13,17],[0,15],[9,6]])
    m.turn(p,O,[[-118,36],[-66,38],[-56,36],[-44,29],[-28,28],[-19,25]],32)
    m.flutes(gold,O,22,[[-114,39,1],[-79,41,3],[-62,40,2]],.21)
    for(const x of [-69,-58,-32,-24])m.hoop(bright,[0,x,0],x< -40?40:29,2,36,7)
    const fold=(u:number,v:number):P=>{
      const r=28+25*v, a=tau*u, x=-45+10*v*sin(17*a)
      return [r*sin(a),x,r*cos(a)]
    }
    for(const k of signs)m.patch(ivory,136,5,(u,v)=>{
      const [x,y,z]=fold(u,v)
      return [x,y+k,z,.86+.14*cos(tau*u*17),238*u,25*v]
    },true,k>0)
    m.tube(bright,sequence(136,i=>fold(i/136,1)),1.54,6,0,true)
    if(p===wine)for(const k of signs) {
      const a=atan2(45,27*k)
      m.rod(gold,fold(a/tau,1),[56,-45,k*27],2.3)
      m.rod(steel,[56,-45,k*27-4],[56,-45,k*27+4],1.9)
    }
  })
}

export function handshake(root:Group) {
  const pivot=374, reach=218, rod=184, radius=68
  part(root,'Two fixed elbows',O,m=>{
    casework(m,713,390,lapis)
    for(const k of signs) {
      const x=299*k,z=-30*k
      column(m,[x,pivot,z-84],23,k>0?wine:ink)
      disc(m,steel,[x,pivot,z-45],19,113)
      m.at([x,pivot,z-102],[0,pi,0],()=>jewel(m,O,22))
    }
    for(const x of [-153,0]) {
      column(m,[x,x?190:463,-156],15)
      disc(m,bronze,[x,190,-143],11,54)
    }
  })
  const drive=part(root,'Greeting crank',[0,190,-120],m=>crank(m,102,28,radius))
  const input=pinion(root,'Greeting pinion',[-153,190,-120],51,14)
  const piston=part(root,'Handshake link',O,m=>{
    m.rod(bronze,[10,0,0],[rod-10,0,0],6,5,12)
    m.rod(bright,[10,0,6],[rod-10,0,5],1.6)
    for(const x of [0,rod])m.at([x,0,0],[pi/2,0,0],()=>{
      const bore=x?8.2:6.2
      m.turn(gold,O,[[-5,bore],[-5,14],[-3,15],[3,15],[5,14],[5,bore],[-5,bore]],28,1,false)
      m.hoop(bright,[0,5,0],11,1.3)
    })
  })
  const clasp=part(root,'Two right hands',O,m=>{
    for(const k of signs)m.at(O,[0,k<0?0:pi,0],()=>hand(m,k<0?ivory:tone(ivory,.85)))
    disc(m,bronze,[0,0,-94],8,149)
    m.turn(gold,[0,0,-156],[[-18,18],[-14,21],[8,19],[15,21],[19,18]])
  })
  const arms=signs.map(k=>{
    const arm=part(root,k<0?'Silk':'Motley',[k*299,pivot,-k*30],m=>sleeve(m,k>0))
    arm.rotation.y=k<0?0:pi
    const lace=part(arm,`Sliding lace ${k}`,O,m=>cuff(m,k<0?ink:wine))
    return {arm,lace}
  })
  const bells=signs.map(k=>bell(arms[1].lace,`Carnival bell ${k}`,[-45,-56,k*27],14))
  return (t:number)=>{
    drive.rotation.z=t
    input.rotation.z=mate(t,28,14,pi)
    const x=radius*cos(t), dy=sqrt(rod*rod-x*x), y=190+radius*sin(t)
    piston.position.set(x,y,-94)
    piston.rotation.z=atan2(dy,-x)
    clasp.position.y=y+dy
    const lift=clasp.position.y-pivot, angle=atan2(lift,reach)
    for(const {arm,lace} of arms) {
      arm.rotation.z=angle
      lace.position.x=Math.hypot(lift,reach)
    }
    bells.forEach(({cup,strike},i)=>{
      cup.rotation.z=-angle+.49*sin(t-.8+i*.31)
      strike(sin(2*t+i))
    })
  }
}
