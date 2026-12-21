import {
  O, bezel, bright, bronze, casework, chalk, column, cos, disc, gold, ink, jewel, lapis,
  oval, part, pi, plate, radial, ring, rise, screw, sequence, signs, silver, sin, steel,
  tau, wine, wire, type Group, type P, type Workshop, type XY,
} from './bench'

function chain(m:Workshop) {
  // The last link lies flat around the short leg of the open shackle.
  // Only the shackle need move to imprison it.
  for(let i=0;i<5;i++)m.at([-62-52*i,358-21*sin(i*pi/4),-42],[0,0,.316*cos(i*pi/4)],()=>{
    const loop=oval(63,52,24,10)
    if(i%2)wire(m,steel,0,loop,5.2)
    else m.outline(i?steel:gold,O,loop,5.2,10)
  })
  column(m,[-272,292,-42],32,chalk)
  m.turn(steel,[-272,292,-42],[[0,31],[7,32],[14,15],[94,12],[99,25],[112,24],[124,9]])
  m.hoop(bright,[-272,397,-42],25,2.8)
}

function wards(m:Workshop) {
  const outside:XY[]=[[-133,103],[-142,86],[-142,-51],[-114,-80],[-61,-93],
    [0,-111],[61,-93],[114,-80],[142,-51],[142,86],[133,103]]
  const inside:XY[]=outside.map(([x,y])=>[x*.91,y*.88])
  const hole:XY[]=[...sequence<XY>(36,i=>{
    const a=-1.05+(pi+2.1)*i/35
    return [17*cos(a),17*sin(a)]
  }),[-10,-55],[10,-55]]
  const window:XY[]=oval(121,29,10).map(([x,y])=>[x,y+64])
  plate(m,lapis,16,14,outside,[hole,window])
  plate(m,bronze,-42,102,[...outside,...inside.toReversed()])
  plate(m,gold,-98,10,outside,[inside])
  for(const z of [-104,23])wire(m,bright,z,outside,3.9)
  wire(m,bright,23,window,1.5)
  const rim:XY[]=[[-45,12],[-24,40],[0,46],[24,40],[45,12],[35,-17],
    [24,-32],[28,-64],[0,-79],[-28,-64],[-24,-32],[-35,-17]]
  plate(m,gold,25,5,rim,[hole])
  wire(m,bronze,28,hole,2)
  for(const k of signs) {
    for(const y of [-43,11])screw(m,[k*124,y,24],7)
    jewel(m,[k*90,-16,25],19,wine)
    for(const j of signs)m.tube(bright,[[k*28,-56,25],[k*70,-66,25],[k*111,-45,25],
      [k*102,-18+j*16,25],[k*83,-15+j*30,25]],[2.3,4,2,1.7,.5],7,25)
    m.turn(steel,[k*85,0,-42],[[92,16],[92,25],[106,25],[107,16],[92,16]],24,1,false)
    m.hoop(bright,[k*85,107,-42],23,2.6)
  }
  // Through bores, with a sprung bolt left visible from behind.
  const bores=signs.map(k=>ring(24,24).map<XY>(([x,z])=>[x+85*k,z]))
  for(const y of [92,101])m.face(bronze,[0,y,-42],oval(268,104,10),y===92,undefined,bores)
  for(const x of [-45,-26]) {
    for(const z of [-91,6])m.block(steel,[x,67,z],[9,60,9],1.4)
    m.rod(steel,[x,73,-94],[x,73,11],5)
    m.rod(steel,[x,51,-94],[x,51,11],5)
  }
  m.rod(bronze,[132,34,-74],[86,34,-74],6)
  m.at([87,34,-74],[0,0,pi/2],()=>m.disc(gold,O,10,3))
}

function hasp(m:Workshop) {
  m.tube(steel,sequence<P>(41,i=>[85*cos(i*pi/40),406+85*sin(i*pi/40),0]),15,20)
  m.turn(steel,[-85,0,0],[[250,0],[250,8],[257,15],[263,15],[264,7],[281,7],[282,15],[406,15]],24,1,false)
  m.turn(steel,[85,0,0],[[151,0],[151,23],[159,23],[162,15],[406,15]],24,1,false)
  for(const k of signs)for(let i=0;i<3;i++)m.hoop(gold,[k*85,383+i*9,0],15,1.8,23)
  for(const z of [-10,10])m.tube(silver,
    sequence<P>(41,i=>[96*cos(i*pi/40),406+96*sin(i*pi/40),z]),1.9)
}

function key(m:Workshop) {
  disc(m,steel,[0,0,21],11,152)
  for(const z of [-55,-24,28,88])bezel(m,bright,[0,0,z],12,2)
  // The lower left corner of this bit bears on the tail of the bolt.
  m.block(gold,[0,-29,-41],[12,42,21])
  for(const z of [-55,-28])m.block(bronze,[0,-34,z],[12,31,9],1)
  m.block(steel,[0,-24,-55],[14,8,11])
  disc(m,gold,[0,0,99],23,14)
  jewel(m,[0,0,108],14)
  for(const k of signs)m.at([k*44,0,107],[0,0,k*.24],()=>{
    const loop=oval(65,50,24,9)
    wire(m,gold,0,loop,6.4)
    wire(m,bright,5.3,loop,1.45)
    for(const j of signs)m.tube(bronze,[[-29,0,0],[-21,j*11,0],[3,j*18,0],[16,0,0]],3,7,17)
    jewel(m,[16,0,0],8)
  })
  radial(8,a=>screw(m,[18*cos(a),18*sin(a),107],2.5))
}

export function lock(root:Group) {
  part(root,'Two staples and five links',O,m=>{
    casework(m,688,532,ink)
    chain(m)
    m.at([32,210,0],O,()=>wards(m))
    for(const k of signs) {
      m.block(steel,[32+96*k,100,-41],[46,76,65],7)
      disc(m,bronze,[32+57*k,78,133],9,198)
      for(const z of [38,226])m.block(gold,[32+57*k,74,z],[25,24,13],3)
    }
    column(m,[251,292,-42],32,chalk)
    m.tube(steel,[[151,268,-42],[204,268,-42],[244,299,-42],[251,363,-42],
      [265,389,-42],[273,349,-42],[247,341,-42]],11,12,32)
    m.hoop(gold,[251,300,-42],23,6)
  })
  const shackle=part(root,'Short leg',[32,0,-42],hasp)
  const bolt=part(root,'Sliding bolt',[32,210,-42],m=>{
    m.block(gold,[-19,62,0],[114,12,13],1.6)
    m.block(bronze,[11,49,0],[10,24,12])
    m.rod(steel,[13,45,0],[33,60,0],3)
    m.tube(bronze,[[31,62,0],[31,62,-32],[36,34,-32]],5,8,12)
    m.at([38,34,-32],[0,0,pi/2],()=>m.disc(gold,O,10,4))
  })
  const spring=part(root,'Bolt return',[0,244,-74],m=>{
    m.tube(silver,sequence<P>(97,i=>[46*i/96,6*sin(i*tau/16),6*cos(i*tau/16)]),1.21,7)
  })
  const slide=part(root,'Key carriage',[32,0,0],m=>{
    for(const k of signs) {
      disc(m,gold,[57*k,78,59],14,23)
      m.tube(bronze,[[57*k,78,59],[43*k,142,59],[15*k,170,59],[0,210,59]],6,9,20)
    }
    bezel(m,bright,[0,210,59],18,6)
  })
  const bit=part(slide,'The returning key',[0,210,0],key)
  return (t:number)=>{
    // Withdraw and hold. The short reverse stroke resets the demonstration.
    const u=Math.min(t/(.66*tau),(tau-t)/(.34*tau))
    const insert=rise(u,.02,.188)-rise(u,.745,.915)
    const turn=(pi+.56)*(rise(u,.2,.397)-rise(u,.54,.72))
    slide.position.z=105*(1-insert)
    bit.rotation.z=-turn
    shackle.position.y=130*(1-rise(u,.42,.51))
    const a=Math.max(0,turn-pi)
    bolt.position.x=32+50*sin(a)+6*cos(a)-6
    spring.position.x=bolt.position.x+40
    spring.scale.x=(118-spring.position.x)/46
  }
}
