import {
  O, bezel, bright, bronze, casework, chalk, column, cos, disc, gold, ink, ivory, jade, jewel,
  part, pi, plate, radial, ring, rise, screw, sequence, signs, silver, sin, steel, tau,
  wine, type Group, type P, type Workshop, type XY,
} from './bench'
import { crank, mate, pinion, yoke } from './gears'

const pitch=tau/15

function neck(m:Workshop) {
  m.at([-133,340,28],[0,0,-pi/2],()=>{
    m.turn(jade,O,[[0,75],[11,79],[27,79],[46,72],[64,53],[81,28],[97,24],
      [137,22],[146,24],[149,21],[149,17],[97,18,.39],[32,18,.26]],46,1,false)
    m.disc(ink,[0,37,0],19,2)
    for(const [x,r] of [[6,77],[21,80],[37,76],[93,25],[142,23]])m.hoop(bright,[0,x,0],r,2.16,40)
    radial(20,a=>m.at(O,[0,a,0],()=>{
      m.tube(gold,[[0,20,79],[1,44,74],[5,61,58],[4,82,29],[0,98,24]],1,6,20)
    }))
  })
  // An applied vintner's seal on the shoulder.
  m.at([-99,340,105],[0,.29,0],()=>{
    disc(m,wine,O,25,9)
    bezel(m,bright,[0,0,5],22,2)
    for(let j=0;j<3;j++)for(let i=0;i<3-j;i++)
      m.bead(ink,[10*(i-1+j/2),6-8*j,6],5,14,7)
    m.tube(bright,[[-7,10,6],[2,12,6],[5,19,6]],1.65,6,8)
  })
}

function frost(m:Workshop,at:P) {
  m.at(at,O,()=>radial(19,(a,i)=>{
    const h=20+35*sin(57*i)**2,r=2+i%5
    m.at([14*sin(a),0,11*cos(a)],[.55*cos(a),a,-.61*sin(a)],()=>{
      m.turn(i%3?silver:ivory,O,[[0,r,.53],[h*.7,r],[h,.15]],6)
      m.rod(chalk,[0,h*.32,0],[0,h*.53,r*3],1,.23)
    })
  }))
}

function fan(m:Workshop) {
  disc(m,bronze,O,27,55)
  for(const k of signs)bezel(m,gold,[0,0,25*k],58,3.7,50)
  radial(15,(a,i)=>m.at(O,[0,0,a],()=>{
    const point=(u:number,v:number):P=>[v*(19-41*v)+6*cos(pi*u),54+76*v,50*u-25]
    for(const k of signs)m.patch(i%3?silver:gold,6,12,(u,v)=>{
      const [x,y,z]=point(u,v)
      return [x+1.6*k,y,z,.68+.32*v,u*50,v*76]
    },false,k>0)
    for(const u of [0,1]) {
      m.rod(steel,[0,10,36*(u-.5)],point(u,0),4)
      m.tube(bright,sequence(13,j=>point(u,j/12)),2,6)
    }
    m.tube(gold,sequence(7,j=>point(j/6,1)),1.8)
    jewel(m,[0,58,28],5,i%3?jade:wine)
  }))
}

function ratchet(m:Workshop) {
  const teeth:XY[]=[]
  radial(15,a=>{
    teeth.push([57*cos(a),57*sin(a)],[69*cos(a+.84*pitch),69*sin(a+.84*pitch)])
  })
  plate(m,gold,0,13,teeth,[ring(43,40)])
  bezel(m,bright,[0,0,7],46,1.6,48)
  radial(5,a=>m.at(O,[0,0,a],()=>{
    m.rod(bronze,O,[0,48,0],7,5)
    screw(m,[0,52,6.5],3.8)
  }))
  disc(m,ink,O,22,20)
  jewel(m,[0,0,11],17)
}

// Intersect the vertical line of the click with the actual straight
// flank of the tooth. A linear interpolation of radii cuts the corner.
function clickHeight(u:number) {
  const [a,b,r,s]=u<.84?[0,.84,57,69]:[.84,1,69,57]
  return r*s*sin((b-a)*pitch)/(r*sin((u-a)*pitch)+s*sin((b-u)*pitch))
}

export function draught(root:Group) {
  part(root,'Médoc and salt flowers',O,m=>{
    casework(m,694,370,ink)
    neck(m)
    for(const [x,y] of [[-233,340],[-233,244],[176,235]]) {
      if(y!==244)column(m,[x,y,-147],21)
      disc(m,bronze,[x,y,-133],11,57)
    }
    column(m,[-115,264,28],29,jade)
    m.tube(gold,sequence<P>(25,i=>[-115,340-81*cos((i-12)/9),28+81*sin((i-12)/9)]),6,9)
    disc(m,steel,[176,235,-1],12,229)
    column(m,[304,400,120],16,steel)
    m.tube(bronze,[[304,400,120],[285,427,120],[219,428,120],[176,409,120]],9,10,24)
    m.rod(gold,[304,347,120],[176,347,120],6)
    for(const y of [347,408])m.turn(gold,[176,y,120],[[-12,14],[-9,17],[4,15],[9,18],[12,13]])
    for(const x of [-227,-128,-76,36,222])frost(m,[x,62,137])
  })
  const drive=part(root,'Cough crank',[-233,340,-112],m=>crank(m,60,30,36))
  const input=pinion(root,'Cough pinion',[-233,244,-112],36,18)
  const pump=part(root,'Piston',[0,340,28],m=>{
    m.at(O,[0,0,pi/2],()=>{
      m.turn(bronze,O,[[0,78],[8,83],[18,82],[23,75],[28,60],[26,50]],42)
      m.hoop(bright,[0,20,0],79,3,44)
      m.hoop(jade,[0,28,0],54,5,41)
      m.rod(gold,[0,7,-70],[0,0,-91],6)
    })
    m.at([0,0,-114],[0,0,pi/2],()=>yoke(m,O,36,true))
  })
  const folds=part(root,'Fifteen coughs',[-133,340,28],m=>m.at(O,[0,0,pi/2],()=>{
    for(let i=0;i<7;i++) {
      m.turn(wine,[0,i*16,0],[[0,62,.42],[7,78],[9,78],[16,62,.42]],42,1,false)
      m.hoop(gold,[0,8+i*16,0],78,1.2,40)
    }
  }))
  const vanes=part(root,'Draft wheel',[176,235,28],fan)
  const teeth=part(root,'Fifteen stops',[176,235,120],ratchet)
  const click=part(root,'Spring click',[176,0,120],m=>{
    plate(m,steel,0,9,[[0,0],[7,25],[7,64],[-7,64],[-7,25]])
    m.disc(bronze,[0,64,0],12,5)
  })
  const spring=part(root,'Click return spring',[176,0,120],m=>
    m.tube(steel,sequence(113,i=>[10*sin(i*tau/16),i*30/112,10*cos(i*tau/16)]),1.31,7))
  return (t:number)=>{
    // Paragraph 32 prints five bursts of three, with a rest between bursts.
    const phrase=t*5/tau, count=3*Math.floor(phrase)+Math.min(3,4*(phrase%1))
    const a=pi+tau*count, turn=Math.floor(count)+rise(count%1,.07,.61)
    drive.rotation.z=a
    input.rotation.z=mate(a,30,18,-pi/2)
    pump.position.x=-233+36*cos(a)
    folds.scale.x=(-133-pump.position.x)/112
    vanes.rotation.z=teeth.rotation.z=pi/2-turn*pitch
    click.position.y=235+clickHeight(turn%1)
    spring.position.y=click.position.y+66
    spring.scale.y=(396-spring.position.y)/30
  }
}
