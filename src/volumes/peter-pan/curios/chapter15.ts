import {
  O, atan2, bezel, blueSteel, boxwood, brass, cherry, coral, cos, cycle, damson, disc, ease, ebony,
  gilt, ink, jade, jewel, leaf, lemon, lilac, milk, nickel, oval, paper, pi, pink, plate, plum, post,
  radial, ring, rose, screw, sea, sequence, signs, sin, sky, stroke, tau, teak, tone, umber, walnut,
  wave, wire, type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { blossom, bow, clock, petal, pointer, shoe, star, wavelet } from './notions'
import { bellows, bulwark, cavalier, crook, cuff, drop, glove, pin } from './brig-parts'

function crocodile(m:Workshop) {
  m.bead(jade,O,[109,63,53],32,16)
  m.bead(boxwood,[8,-26,0],[82,41,44],27,13)
  for(let i=-4;i<=4;i++)for(const j of [-1,0,1]) {
    const y=57-1.39*i*i-7*j*j
    m.at([i*19,y,j*24],[0,0,i*-.114],()=>{
      m.bead(leaf,O,[13,8,12],14,8)
      m.rod(jade,[3,4,0],[-7,22,0],9,.76,10)
    })
  }
  // The dial in the flank really has stopped. The minute hand at the
  // end of the fishing rod, on the other hand, is still getting away.
  clock(m,[0,0,53],49)
  for(const k of signs)m.at([0,0,72],[0,0,k*.88],()=>pointer(m,k<0?31:22,ink))
  m.tube(brass,[[-32,33,-38],[-13,148,-28],[63,203,0],[186,216,0],[275,182,0]],
    [7,6,4,3.5,3.1],9,35)
  bezel(m,rose,[275,182,0],10,3,18)
}

function snout(m:Workshop) {
  m.bead(jade,[18,22,0],[51,47,44],24,12)
  m.bead(leaf,[71,18,0],[77,21,32],32,13)
  m.bead(boxwood,[67,-8,0],[79,18,34],30,11)
  for(const k of signs) {
    m.at([34,50,31*k],[0,k<0?pi:0,0],()=>{
      m.bead(leaf,O,[23,26,15],19,10)
      jewel(m,[5*k,5,14],11,lemon)
      m.bead(ink,[8*k,5,21],[2,7,2],11,8)
    })
    for(let i=0;i<8;i++) {
      const x=43+13*i,y=i%2?-6:6,z=k*(33-.0019*(x-54)**2)
      m.rod(milk,[x,y,z],[x,-1.6*y,z],5,1,10)
    }
    m.bead(ink,[128,31,14*k],[9,7,6],14,7)
  }
  pin(m,[5,6,47],10)
}

function mouse(m:Workshop) {
  m.tube(rose,[[0,0,0],[-17,13,0],[-13,32,0],[11,38,0],[15,56,0],[0,78,0]],[1,3,4],9,21)
  pin(m,O,11)
  m.bead(teak,[0,89,0],[34,47,27],24,13)
  for(const k of signs) {
    m.bead(boxwood,[31*k,71,0],[12,23,9],14,7)
    m.tube(teak,[[11*k,105,0],[25*k,119,0],[29*k,143,0]],[14,7,5],9,10)
    m.bead(pink,[29*k,142,0],[5,10,6],12,7)
  }
  for(let i=-2;i<=2;i++)m.tube(walnut,[[i*3,56,18],[i*10,90,27-i*i*1.29],[i*7,117,22]],1.4,6,12)
}

function cat(m:Workshop) {
  m.bead(teak,O,[95,81,78],34,16)
  for(const k of signs) {
    m.at([60*k,57,0],[.28,0,-.3*k],()=>{
      petal(m,walnut,77,29,11)
      m.bead(pink,[0,31,9],[17,31,8],13,8)
    })
    m.at([36*k,16,68],[0,.32*k,0],()=>{
      m.bead(leaf,O,[19,23,9],21,10)
      m.bead(ink,O,[6,19,11],16,9)
      m.bead(milk,[6,9,10],3)
    })
    m.bead(paper,[25*k,-29,65],[32,23,23],23,11)
    for(let i=-1;i<=1;i++)m.tube(nickel,[[28*k,-30+i*6,88],[71*k,-29+i*11,91],
      [118*k,-41+18*i,85]],[1.83,1,.36],6,10)
    for(let i=0;i<3;i++)m.tube(ebony,[[k*(9+i*14),76-i*3,18],[k*(8+i*15),61-i*4,39],
      [k*(2+i*16),39-i*7,66]],[5,8,.41],8,12)
  }
  m.bead(coral,[0,-13,86],[14,10,9],16,9)
}

/** The cock is a weather vane, not a second cast member. Draw the
 * sickles as curled open strips so the moon shows between the feathers. */
function cock(m:Workshop) {
  m.rod(rose,[-188,0,0],[177,0,0],7)
  plate(m,gilt,0,9,[[163,-20],[212,0],[163,20]])
  for(let i=0;i<5;i++)for(const k of signs)m.rod(brass,[-175+10*i,0,0],[-198+10*i,19*k,0],4)
  for(const k of signs) {
    m.rod(rose,[k*23,8,0],[k*13,57,0],5)
    m.rod(brass,[k*23,7,0],[k*23+15,7,0],4)
  }
  m.bead(sea,[-4,96,0],[84,61,48],30,15)
  for(let j=0;j<7;j++) {
    const s=j/6
    const path:P[]=[[-53,94,0],[-79-24*s,176-45*s,10],[-136-15*s,211-79*s,16],
      [-179,176-108*s,11],[-153-22*s,137-93*s,0]]
    m.tube(j%2?jade:ink,path,[12,15,8,6,.64],9,25)
    m.tube(gilt,path.map(([x,y,z])=>[x,y,z+5]),[2.4,1.3,.2],6,18)
  }
  for(const k of signs)m.at([16,127,38*k],[0,k<0?pi:0,0],()=>{
    for(let i=0;i<7;i++)m.at([0,0,2*i],[0,0,k*(1.89+.155*i)],()=>petal(m,i%2?sky:jade,118-9*i,11,0))
    m.bead(coral,O,[23,31,21],21,10)
  })
  m.bead(lemon,[62,145,0],[46,84,42],23,13)
  pin(m,[75,163,43],14)
}

function lantern(m:Workshop) {
  bezel(m,brass,O,22,6)
  m.turn(ink,O,[[-123,102],[-109,106],[-96,83],[-54,53],[-50,35],[-24,27],[-17,11]],36)
  m.turn(ink,O,[[-336,72],[-321,81],[-308,62],[-290,90],[-280,91],[-274,81]],36)
  for(const [y,r] of [[-321,81],[-282,91],[-113,104],[-51,46],[-32,27]])m.hoop(gilt,[0,y,0],r,3,41)
  radial(8,a=>m.at(O,[0,a+pi/8,0],()=>{
    m.rod(rose,[0,-289,81],[0,-119,94],6,6,12)
    m.rod(gilt,[0,-285,87],[0,-117,100],1.3)
    m.tube(brass,[[0,-101,88],[0,-64,59],[0,-54,52]],2.2,8,12)
    m.bead(blueSteel,[0,-78,72],[12,16,4],12,7)
    m.rod(brass,[0,-274,81],[40,-233,74],2)
    m.rod(brass,[0,-274,81],[-40,-233,74],2)
  }))
  m.hoop(rose,[0,-233,0],86,2.4,32)
  m.turn(brass,O,[[-274,47],[-264,51],[-245,34],[-238,24],[-227,16],[-224,9]],32)
  m.disc(ebony,[0,-217,0],4,18)
}

function brig(m:Workshop) {
  m.block(teak,[0,-66,0],[366,19,187],8,26)
  m.disc(brass,[-55,-8,0],17,113)
  for(const j of signs) {
    m.tube(brass,[[j*178,-69,0],[j*229,-31,0],[j*264,47,0],[j*301,79,0]],10,10,18)
    m.bead(gilt,[j*301,79,0],12,14,7)
    m.at([0,0,92*j],[0,j<0?pi:0,0],()=>{
      const side:XY[]=[[-290,73],[-231,-39],[-173,-76],[175,-76],[237,-22],[284,73],[187,54],[-152,56]]
      plate(m,walnut,0,17,side)
      wire(m,brass,9,side,3)
      for(let i=0;i<4;i++) {
        const x=199+21*i,y=34*i-49
        m.tube(i===3?ink:teak,[[-x,y+17,11],[-112,y,11],[137,y,11],[x,y+17,11]],9,7,20)
      }
      for(let i=-2;i<=2;i++) {
        const x=91*i
        disc(m,blueSteel,[x,8,20],25,8)
        disc(m,sky,[x,8,26],16,6)
        bezel(m,gilt,[x,8,29],21,5,25)
        m.bead(milk,[x-6,12,29],4)
      }
    })
  }
}

function whale(m:Workshop) {
  m.bead(sea,O,[155,88,72],40,18)
  m.bead(milk,[-29,-35,0],[122,54,67],34,13)
  m.tube(sea,[[39,4,0],[133,8,0],[189,-16,0],[243,13,0]],[64,52,25,13],16,24)
  for(const k of signs)m.at(O,[0,k<0?pi:0,0],()=>{
    m.at([-90*k,13,58],O,()=>jewel(m,O,13,ink))
    m.bead(milk,[-93*k,16,66],3.8)
    m.tube(ink,[[-149*k,-12,9],[-118*k,-30,43],[-79*k,-29,63],[-56*k,-18,66]],3,8,16)
    for(let i=0;i<9;i++)m.tube(sky,[[(i*11-60)*k,-40,65],[(i*11-73)*k,-62,54],
      [(i*11-76)*k,-82,22]],1.7,6,9)
    m.at([22*k,0,61],[0,0,-k*2.2],()=>petal(m,jade,100,32,16))
  })
  m.hoop(gilt,[-32,86,0],12,3)
}

/** Each sword has a slotted lever on its back; no direct connection from
 * the ornament at the centre. All eight pins run on a common cam ring. */
function fender(m:Workshop,n:number) {
  const slot=oval(13,96,6,8).map<XY>(([x,y])=>[x,y+68])
  const lever=oval(27,137,13,7).map<XY>(([x,y])=>[x,y+57])
  plate(m,umber,0,8,lever,[slot])
  wire(m,rose,4,slot,1)
  disc(m,brass,[0,0,12],9,29)
  m.at([0,0,27],O,()=>{
    m.turn(n%2?ink:cherry,O,[[-59,10],[-53,13],[-47,8],[-10,9],[0,14],[19,10]],14)
    m.rod(gilt,[-24,15,0],[24,15,0],4)
    for(const j of signs)m.bead(brass,[j*24,15,0],6)
    const blade:XY[]=[[-11,17],[-8,105],[0,132],[8,105],[11,17]]
    plate(m,nickel,0,6,blade)
    m.rod(gilt,[0,19,3],[0,125,3],2,.6)
    pin(m,[0,0,11],9)
  })
}

/** The two flat inner faces run in contact at z=0. Engraving, wire
 * baskets and the rolled edge are on the outside of the crossing. */
function sword(m:Workshop,l:number,k:number,p:Paint) {
  const blade:XY[]=[[-13,40],[-10,l-63],[0,l],[10,l-63],[13,40]]
  plate(m,nickel,0,6,blade)
  wire(m,gilt,3*k,blade,1.26)
  for(const j of signs)m.rod(blueSteel,[5*j,43,3*k],[2*j,l-47,3*k],1.72,.46)
  for(let i=0;i<8;i++)m.at([0,60+13*i,3*k],[0,0,pi/4],()=>m.block(rose,O,[6,6,2],.6))
  m.turn(walnut,O,[[-92,7],[-86,17],[-73,19],[-68,14],[-57,11],[24,13],[37,24]],23)
  for(let i=0;i<8;i++)m.hoop(i%2?rose:gilt,[0,17-11*i,0],13,2)
  m.turn(p,O,[[27,14],[36,31],[44,37],[49,42],[51,39],[45,22],[45,0]],24,.81)
  m.tube(brass,[[-45,33,0],[-24,44,0],[0,48,0],[35,39,0],[51,52,0]],5,9,17)
  for(let i=-3;i<=3;i++)m.tube(i%2?gilt:rose,[[4,-69,0],[35,-46,i*4],[50,0,i*11],
    [40,39,i*6]], [4.6,3.3,2.1,4],9,25)
  jewel(m,[0,-78,k*13],10,p)
  pin(m,[0,0,13],11)
}

/** Both halves are cut on the same saw. The crack is part of the lathe
 * surface, with a burnished edge and a return to the porcelain lining. */
function egg(m:Workshop,k:number) {
  const point=(u:number,v:number,inside:number):P=>{
    const a=tau*u, r=(128-4*inside)*cos(v*pi/2)*(1-k*.117*v)
    const tooth=1-4*Math.abs(cycle(13*u)-.5)
    return [r*sin(a),k*(1.8+(148-4*inside)*sin(v*pi/2))+15*tooth*(1-v)**2,r*cos(a)]
  }
  for(const inside of [0,1])m.patch(inside?paper:milk,52,16,(u,v)=>
    [...point(u,v,inside),.92+.06*sin(13*tau*u),804*u,223*v],true,inside?k>0:k<0)
  m.patch(brass,52,1,(u,v)=>point(u,0,v),true,k>0)
  m.tube(gilt,sequence(52,i=>point(i/52,0,0)),1.81,7,0,true)
  for(let j=0;j<2;j++)radial(13,(a,i)=>{
    const u=(a+j*.237)/tau, v=.18+.26*j
    m.at(point(u,v,0),[-k*v*1.44,0,0],()=>m.bead(i%2?sky:jade,O,[6,7,5],12,7))
  })
}

function chick(m:Workshop) {
  m.bead(lemon,[0,7,0],[59,68,56],29,16)
  m.bead(paper,[0,-1,36],[37,45,24],23,11)
  m.bead(lemon,[0,56,8],[52,46,48],29,15)
  for(const k of signs) {
    m.at([k*22,49,50],[0,.31*k,0],()=>{
      jewel(m,O,10,ink)
      m.bead(milk,[-2,4,7],2.8)
    })
    m.bead(coral,[k*27,32,47],[9,5,3],14,6)
  }
  m.tube(coral,[[0,32,48],[0,33,71],[0,27,83]],[13,8,.69],13,16)
  m.at([0,4,66],O,()=>bow(m,33,plum))
}

/** Thirteen flutings, scalloped rim and a distinct pearl lining. The
 * space between the two valves is deep enough to turn the hourglass. */
function shell(m:Workshop,k:number) {
  const point=(u:number,v:number,inner:number):P=>{
    const a=(u-.5)*2.06, rib=cos(13*tau*u)
    const r=26+v*(272-9*rib)
    const bulge=(85-8*rib)*sin(pi*v)**.83*cos(a*.87)
    return [r*sin(a),r*cos(a),k*(2+bulge+3*(1-inner))]
  }
  for(const inner of [0,1])m.patch(inner?paper:k>0?coral:lilac,104,28,(u,v)=>
    [...point(u,v,inner),.9-.09*cos(13*tau*u),u*510,v*282],false,inner?k>0:k<0)
  for(let i=0;i<=13;i++)m.tube(gilt,sequence(27,j=>point(i/13,j/26,0)),[1.9,3.2,1.9],7)
  for(const v of [0,1])m.tube(brass,sequence(105,j=>point(j/104,v,.5)),2.4,7)
  for(let i=0;i<13;i++)m.bead(milk,point((i+.5)/13,.931,0),6.2,14,7)
  m.block(rose,[0,19,k*4],[57,37,10],3)
}

function glass(m:Workshop) {
  for(const k of signs) {
    m.disc(walnut,[0,78*k,0],49,14,27)
    m.hoop(gilt,[0,78*k,0],49,3)
    radial(12,a=>m.at(O,[0,a,0],()=>{
      m.tube(nickel,[[0,0,6],[0,33*k,24],[0,54*k,34],[0,71*k,29]],1,6,16)
    }))
  }
  radial(4,a=>m.at(O,[0,a+pi*.25,0],()=>{
    m.turn(brass,[0,0,43],[[-73,6],[-60,7],[-51,3],[51,3],[60,7],[73,6]],12)
  }))
  m.hoop(rose,O,6,2)
}

function bunk(m:Workshop,y:number) {
  for(let i=-6;i<=6;i++)m.block(i%2?walnut:teak,[39*i,y,0],[36,14,228],2)
  for(const k of signs) {
    m.block(ebony,[0,y,114*k],[537,32,21],4)
    m.rod(brass,[-245,y+9,125*k],[245,y+9,125*k],2)
    for(let j=-2;j<=2;j++)m.bead(gilt,[112*j,y-5,125*k],4)
  }
  m.block(paper,[0,y+21,0],[503,29,215],9,21)
  m.outline(rose,[0,y+21,0],oval(505,217,22,7),2,7)
  m.bead(milk,[-156,y+55,0],[86,21,99],32,16)
}

function quilt(m:Workshop,p:Paint) {
  m.block(p,[0,23,0],[320,46,216],11,20)
  for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++) {
    m.at([i*41,45,j*37],[0,pi/4,0],()=>{
      m.block((i+j)%2?paper:tone(p,1.37),O,[24,4,24],1.7)
      m.bead(gilt,[0,2,0],[4,3,4],10,6)
    })
  }
  for(let i=-6;i<=6;i++)m.bead(milk,[23*i,19,107],[6,8,3],10,7)
}

export const chapter15={
  clock:[2,'regaining what it had lost','The Stray Tick','The clock had run down. Its tick, however, was taking a very brisk walk.',6.6,b=>{
    b.base(jade,737,464,'boat')
    wavelet(b.m,[0,60,138],588,135,sea)
    wavelet(b.m,[0,60,-98],562,171,sky)
    const chase=b.rack('Pursuit of a sound',[-38,272,8],crocodile,'x',48,32,-171)
    const pendulum=b.part('A tick on a string',[275,182,0],m=>{
      m.rod(rose,O,[0,-97,0],2.7)
      m.at([0,-98,0],[0,0,pi],()=>pointer(m,45,cherry))
      for(const k of signs)m.at([0,-89,0],[0,0,-1.05*k],()=>petal(m,milk,42,12,7))
    },chase)
    const head=b.part('Listening very hard',[75,21,0],snout,chase)
    const tail=b.part('Tiller',[-82,0,0],m=>{
      m.tube(jade,[[0,0,0],[-49,-19,0],[-107,-22,-1],[-146,4,0],[-163,37,0]],
        [35,30,20,11,.57],17,25)
      for(let i=0;i<7;i++)m.bead(leaf,[-17-18*i,25-10*i+1.14*i*i,0],[10,12,12],12,6)
    },chase)
    const feet=sequence(4,i=>b.part(`Paddle ${i+1}`,[i%2?58:-58,-21,i<2?36:-36],m=>{
      m.tube(leaf,[[0,0,0],[-21,-30,0],[0,-69,0]],[18,16,11],13,17)
      for(let j=-2;j<=2;j++) {
        m.rod(j%2?jade:leaf,[0,-67,0],[34-3*j*j,-75,9*j],6,4)
        m.bead(gilt,[34-3*j*j,-75,9*j],4)
      }
      pin(m,[0,0,16],11)
    },chase))
    return u=>{
      const a=tau*u
      chase.position.x=-38-48*cos(a)
      pendulum.rotation.z=.294*sin(5*a)
      tail.rotation.y=.46*sin(3*a)
      tail.rotation.z=.14*cos(3*a)
      head.rotation.z=.14+.127*sin(5*a-.57)
      feet.forEach((g,i)=>g.rotation.z=.68*sin(5*a+(i===1 || i===2?pi:0)))
    }
  }],

  one:[4,'as noiseless as a mouse','A Mouse’s Second','Slightly got as far as one. The mouse had already taken a little off it.',5.6,b=>{
    b.base(plum,608,449,'cushion')
    const m=b.m
    for(const k of signs)post(m,[k*119,207,0],19,walnut)
    clock(m,[0,325,0],177)
    bezel(m,rose,[0,325,0],185,9,64)
    m.turn(brass,[0,505,0],[[0,19],[22,13],[27,25],[40,24],[43,19]],26)
    bezel(m,gilt,[0,571,0],37,6)
    m.at([0,325,51],[0,0,-pi/6],()=>{
      const numeral:XY[]=[[-39,174],[39,174],[39,192],[17,192],[17,266],[-9,266],[-42,239],
        [-32,224],[-13,236],[-13,192],[-39,192]]
      const holes=[[0,204,8],[4,234,6],[-9,249,5],[24,183,4]].map(([x,y,r])=>ring(r,16).map<XY>(([a,b])=>[x+a,y+b]))
      plate(m,lemon,0,19,numeral,holes)
      wire(m,gilt,10,numeral,1.32)
      for(const hole of holes)wire(m,rose,10,hole,1.2)
      m.rod(brass,[3,171,-43],[3,182,0],6)
    })
    const hand=b.rock('A very quiet second',[0,325,51],mouse,128,pi,-163)
    const nose=b.part('A borrowed crumb',[0,130,0],m=>{
      m.turn(walnut,O,[[-23,11],[-7,27],[9,23],[32,6]],23,.79)
      m.bead(pink,[0,32,0],5,14,7)
      for(const k of signs) {
        m.bead(pink,[k*23,-8,9],[14,14,5],18,9)
        bezel(m,rose,[k*23,-8,10],14,2.3,24)
        jewel(m,[k*11,9,15],5,ink)
        for(let i=-1;i<=1;i++)m.rod(nickel,[k*4,27,5],[k*34,19+i*8,12],.98,.37)
      }
    },hand)
    return u=>{
      const nibble=stroke(u,.607,.644,.879,.939)
      hand.rotation.z=-pi/6-tau*ease(u,.055,.598)
      nose.position.y=130+7*nibble*wave(15*u)
    }
  }],

  cat:[18,'Its tails are nine','The Missing Verse','Nine tails knew the tune. Each expected one of the other eight to know the words.',7.4,b=>{
    b.base(coral,717,458,'boat')
    const m=b.m
    m.turn(teak,[0,60,31],[[0,79],[9,89],[72,73],[124,46],[155,44]],32,.79)
    for(const k of signs) {
      m.bead(paper,[k*43,80,86],[36,19,36],20,10)
      for(let i=-1;i<=1;i++)m.bead(boxwood,[k*43+16*i,75,115],[8,11,9],12,6)
    }
    m.at([0,176,87],O,()=>bow(m,55,cherry))
    const head=b.rock('The unfinished song',[0,265,47],cat,74,-pi*.81,-165)
    const chin=b.part('Last syllable',[0,-48,37],m=>{
      m.bead(paper,[0,-7,16],[36,19,21],22,10)
      m.bead(cherry,[0,0,32],[24,12,12],17,8)
    },head)
    const tails=sequence(9,i=>{
      const n=i-4,h=269-4*Math.abs(n)
      const at:P=[n*18,216,-39]
      m.rod(brass,[0,153,-8],at,6)
      return b.part(`Part ${i+1} of nine`,at,m=>{
        const point=(t:number):P=>[11*sin(pi*2*t),h*t,8*sin(pi*t)]
        m.tube(i%2?teak:walnut,sequence(31,j=>point(j/30)),[8,14,11,8],13)
        for(let j=3;j<=9;j++)m.bead(j%2?boxwood:ebony,point(j/10),[14-j*.31,6,14-j*.31],14,7)
        m.bead(i%2?ink:plum,[0,h,0],[19,12,8],20,10)
        m.rod(gilt,[15,h,0],[15,h+46,0],3)
        m.tube(gilt,[[15,h+46,0],[26,h+37,0],[30,h+24,0],[22,h+16,0]], [4,3,.42],8,12)
      })
    })
    return u=>{
      const song=stroke(u,.034,.196,.661,.691)
      head.rotation.z=song*.258*sin(3*tau*u)-.216*stroke(u,.684,.719,.892,.986)
      chin.rotation.x=song*.46*wave(9*u)
      tails.forEach((g,i)=>{
        g.rotation.z=(4-i)*(.139+.086*song)+.114*song*sin(5*tau*u-.68*i)
      })
    }
  }],

  cecco:[28,'fetch me out that doodle-doo','The Indoor Weathercock','A very odd wind in the cabin. It blows from the east and crows from the west.',8.3,b=>{
    b.base(sky,657,478,'cushion')
    const m=b.m
    // Compass in the cabin skylight. The panes are open above the crank.
    for(const k of signs)for(const j of signs)post(m,[k*163,198,j*97],13)
    for(const k of signs) {
      m.block(teak,[k*164,201,0],[28,24,226],4)
      m.block(teak,[0,201,106*k],[309,24,22],3)
      for(let i=-4;i<=4;i++)m.at([i*33,228,k*64],[k*-.39,0,0],()=>{
        m.rod(brass,[0,0,-54],[0,0,54],4)
      })
      m.tube(rose,[[0,190,0],[k*83,143,0],[k*158,198,0]],4,9,18)
    }
    m.block(walnut,[0,251,0],[361,24,43],4)
    m.hoop(brass,[0,279,0],154,6,44)
    radial(8,(a,i)=>m.at(O,[0,a,0],()=>{
      m.rod(i%2?rose:gilt,[0,279,0],[0,279,154],3,7)
      m.bead(i%2?ink:cherry,[0,279,154],9)
    }))
    const vane=b.table('A change of wind',[0,312,0],cock,71,.73)
    const neck=b.part('A throat full of morning',[75,164,0],m=>{
      m.bead(coral,[6,32,0],[44,48,38],27,13)
      for(let i=-2;i<=2;i++)m.bead(cherry,[i*13,73-3*i*i,0],[11,22-2*i*i,8],14,8)
      for(const k of signs)m.at([24,41,31*k],[0,k<0?pi:0,0],()=>jewel(m,O,9,ink))
      m.tube(lemon,[[34,31,0],[64,29,0],[86,18,0]],[12,9,.67],14,15)
    },vane)
    const beak=b.part('Two calls',[32,22,0],m=>{
      m.rod(brass,O,[44,-3,0],9,1)
      m.bead(cherry,[0,-19,0],[14,26,9],18,9)
    },neck)
    return u=>{
      const crow=stroke(u,.093,.172,.211,.32)+stroke(u,.593,.672,.711,.82)
      vane.rotation.y=pi*(ease(u,.317,.558)+ease(u,.825,.986))
      neck.rotation.z=-.29+.69*crow
      beak.rotation.z=-.64*crow
    }
  }],

  mutiny:[41,'Shake hands, Starkey','The Retreating Handshake','The hook made a very civil advance. The glove made a much quicker bow.',6.8,b=>{
    b.base(ink,728,476)
    bulwark(b.m,144,633,211)
    const offer=b.rack('A polite advance',[-181,325,0],m=>{
      m.at(O,[0,0,-pi/2],()=>{
        cuff(m,53,damson)
        crook(m,47)
      })
    },'x',57,38,-133)
    const hand=b.rock('Starkey declines',[168,332,14],m=>{
      cuff(m,32,sea)
      glove(m,paper)
      pin(m,[0,0,28],16)
    },68,pi/2,-171)
    const spray=signs.map(k=>b.part(`A startled splash ${k}`,[k*87+159,114,178],m=>{
      for(let i=-2;i<=2;i++)m.at(O,[0,0,.24*i],()=>{
        m.tube(sky,[[i*14,0,0],[0,72,0],[0,125-10*i*i,0]],[14,8,1],9,12)
        drop(m,10,sky)
        m.bead(milk,[0,142-10*i*i,0],7,14,7)
      })
    }))
    return u=>{
      offer.position.x=-238+114*stroke(u,.028,.336,.581,.874)
      hand.rotation.z=pi/2-1.49*pi*stroke(u,.324,.576,.718,.99)
      spray.forEach((g,i)=>g.scale.y=.073+.927*stroke(u,.52+i*.037,.59+i*.038,.61+i*.038,.786))
    }
  }],

  lantern:[46,'Something blew out the light','The Extra Breath','The captain counted all the lungs aboard. He forgot the bellows.',7.6,b=>{
    b.base(ink,740,480)
    const m=b.m
    post(m,[106,291,35],20,teak)
    m.at([106,291,35],[0,0,-pi/2],()=>{
      m.turn(brass,O,[[-78,12],[-67,14],[-61,12],[-28,26],[-16,71],[0,74]],26)
      m.hoop(gilt,[0,-69,0],14,2)
      m.hoop(rose,[0,-9,0],73,3)
    })
    const lamp=b.rock('The missing lantern',[-117,507,35],lantern,72,pi,-164)
    const wick=b.part('Last flicker',[0,-215,0],m=>{
      m.turn(lemon,O,[[0,0],[5,13],[22,28],[40,22],[63,9],[88,0]],22)
      m.bead(coral,[0,23,16],[14,20,13],17,9)
    },lamp)
    const smoke=b.part('Something?',[0,-215,0],m=>{
      m.tube(milk,[[-35,52,0],[-28,75,0],[7,80,0],[26,56,0],[2,33,0],[0,22,0]], [1,7,9,7,4],9,25)
      m.bead(paper,[0,6,0],7,14,8)
    },lamp)
    const lungs=b.part('Hidden lungs',[106,291,35],m=>m.at(O,[0,0,-pi/2],()=>bellows(m,71,damson,8)))
    const pump=b.slide('A contrary wind',[229,291,35],m=>{
      m.at(O,[0,0,-pi/2],()=>{
        m.turn(teak,O,[[0,75],[6,79],[13,74],[17,68]],32)
        m.hoop(gilt,[0,6,0],78,3,36)
        m.turn(brass,O,[[17,25],[23,17],[36,11],[42,28],[55,33]],26)
      })
    },'x',58,pi/2)
    return u=>{
      const puff=stroke(u,.182,.386,.643,.982)
      const x=pump(pi*(ease(u,.182,.386)+ease(u,.643,.982)))
      lungs.scale.x=(x-106)/100
      lamp.rotation.z=-.26*stroke(u,.288,.471,.503,.707)+.057*sin(4*tau*u)
      wick.rotation.z=.87*puff+.139*sin(7*tau*u)
      wick.scale.setScalar(1-.989*stroke(u,.259,.372,.809,.987))
      smoke.scale.setScalar(.011+.989*stroke(u,.362,.501,.676,.809))
    }
  }],

  rescue:[57,'the key that would free the children','A Light Sentence','The key turned once. Even the links thought they could fly.',7.8,b=>{
    b.base(cherry,711,457,'cushion')
    const m=b.m
    m.block(teak,[0,93,0],[241,66,88],10,24)
    m.at([0,222,0],O,()=>{
      plate(m,jade,0,99,oval(299,211,52,9),[ring(39,36)])
      for(const k of signs) {
        wire(m,gilt,k*50,oval(286,197,48,9),3.5)
        bezel(m,brass,[0,0,k*50],46,6,36)
        for(const j of signs) {
          screw(m,[109*k,71*j,51],8)
          m.rod(gilt,[146*j,0,0],[169*j,0,0],8)
        }
        m.disc(blueSteel,[k*94,105,0],27,21)
        m.hoop(gilt,[k*94,115,0],24,3)
      }
    })
    const key=b.rock('One good turn',[0,222,131],m=>{
      disc(m,blueSteel,[0,0,-113],36,107)
      disc(m,nickel,[0,0,-45],11,95)
      for(const z of [-58,-34,-15])bezel(m,gilt,[0,0,z],14,3)
      for(const k of [-1,0,1]) {
        bezel(m,brass,[32*k,k?35:62,0],28,6,29)
        bezel(m,gilt,[32*k,k?35:62,4],28,2,29)
      }
      m.rod(brass,O,[0,34,0],8)
      jewel(m,O,16,sky)
    },81,.66)
    const shackle=b.part('The short end',[-94,324,0],m=>{
      m.tube(nickel,[[0,-164,0],[0,52,0],[9,111,0],[52,147,0],[94,155,0],[136,147,0],
        [179,111,0],[188,52,0],[188,-16,0]],16,17,43)
      m.disc(blueSteel,[188,-13,0],17,13)
      m.hoop(gilt,[188,-8,0],17,2)
    })
    const links=signs.map(k=>b.part(`Free link ${k}`,[156*k,222,0],m=>{
      for(const j of signs)m.at([0,18,0],[0,0,j*.39],()=>{
        const edge=oval(52,132,26,10).map<XY>(([x,y])=>[x,y+65])
        wire(m,nickel,0,edge,8)
        wire(m,gilt,6,edge,3)
        m.rod(rose,[0,7,0],[0,121,0],2)
        jewel(m,[0,77,0],15,sky)
      })
      pin(m,[0,0,7],15)
    }))
    return u=>{
      const open=stroke(u,.21,.329,.769,.881)
      key.rotation.z=-1.52*stroke(u,.012,.208,.876,.996)
      shackle.position.y=324+74*open
      shackle.rotation.y=-.818*stroke(u,.331,.432,.639,.761)
      links.forEach((g,i)=>g.rotation.z=-signs[i]*(.94+open*(.58+.409*sin(7*tau*u))))
    }
  }],

  jonah:[59,'There’s a Jonah aboard','Jonah in Reverse','No wonder the ship was listing. She had swallowed the whale.',8.2,b=>{
    b.base(sea,746,464,'boat')
    wavelet(b.m,[0,60,161],597,173,sky)
    const boat=b.rock('An uncomfortable list',[0,220,0],brig,88,pi/2,-169)
    const guest=b.part('The extra passenger',[-55,66,0],m=>{
      m.disc(blueSteel,[0,-91,0],11,95)
      whale(m)
    },boat)
    const tail=b.part('A broad hint',[241,11,0],m=>{
      for(const k of signs)m.at(O,[.37*k,0,-k*.84],()=>petal(m,sea,87,27,17))
      pin(m,[0,0,11],13)
    },guest)
    const spray=b.part('The answer',[-32,86,0],m=>{
      for(const k of signs)for(let i=-1;i<=1;i++) {
        m.tube(i?sky:milk,[[k*5,0,i*4],[k*8,66,i*6],[k*32,106+i*8,i*23],
          [k*(54+i*17),86+i*7,i*38]],[5,7,5,1],8,15)
        m.at([k*(56+i*17),55+i*6,i*39],O,()=>drop(m,7,sky))
      }
    },guest)
    return u=>{
      const rise=stroke(u,.111,.385,.729,.935)
      boat.rotation.z=.21*sin(2*tau*u)-.092*rise
      guest.position.y=59+103*rise
      spray.scale.setScalar(.068+.932*stroke(u,.291,.424,.525,.666))
      tail.rotation.z=.77*sin(4*tau*u)
    }
  }],

  battle:[70,'hewed a clear space','A Little Elbow Room','Each time the boys fitted him with a circle the captain let it out a size.',6.7,b=>{
    b.base(ink,627,452,'cushion')
    const m=b.m, r=144, radius=182
    for(const k of signs)post(m,[k*142,209,-16],17)
    m.at([0,340,-16],O,()=>{
      plate(m,walnut,0,24,ring(208,64),[ring(165,64)])
      for(const d of [170,203])bezel(m,gilt,[0,0,12],d,4,64)
      radial(8,a=>{
        disc(m,brass,[radius*cos(a),radius*sin(a),18],8,30)
        jewel(m,[188*cos(a+pi/8),188*sin(a+pi/8),13],13,lemon)
      })
    })
    const driver=b.rock('Eight pins',[0,340,-20],m=>{
      bezel(m,cherry,O,r,10,64)
      radial(8,a=>m.at(O,[0,0,a],()=>{
        m.rod(rose,O,[r,0,0],7,4)
        disc(m,nickel,[r,0,14],5,39)
        disc(m,gilt,[r,0,35],9,3)
      }))
      m.at([14,-26,34],O,()=>crook(m,21))
      m.rod(rose,[0,0,0],[14,-26,34],6)
      disc(m,brass,O,26,19)
    },98,.5,-166)
    const swords=sequence(8,i=>{
      const a=tau*i/8
      return b.part(`Closing in ${i+1}`,[radius*cos(a),340+radius*sin(a),8],m=>fender(m,i))
    })
    return u=>{
      const repel=stroke(u,.182,.239,.26,.428)+stroke(u,.457,.524,.536,.693)+stroke(u,.723,.813,.868,.998)
      const a=.071+.472*repel
      driver.rotation.z=a
      const deflection=atan2(r*sin(a),radius-r*cos(a))
      swords.forEach((g,i)=>g.rotation.z=i*tau/8+pi/2-deflection)
    }
  }],

  duel:[78,'shorter reach','An Inch to Spare','The short blade asked to borrow an inch. Its wrist had already stolen a yard.',6.5,b=>{
    b.base(jade,725,472)
    const long=b.rock('Barbecue’s thrust',[193,249,3],m=>sword(m,335,1,damson),89,-.77,-177)
    const slide=b.rack('The lunge',[-168,249,-3],m=>{
      disc(m,brass,[0,0,-19],27,16)
      m.block(blueSteel,[0,0,-44],[50,33,37],5)
    },'x',35,46,-153)
    const short=b.part('Quicker wrist',O,m=>sword(m,267,-1,leaf),slide)
    const spark=b.part('Point of contact',[0,253,13],m=>star(m,O,23,lemon,8),short)
    const m=b.m
    for(const x of [-262,-91])post(m,[x,249,-49],17)
    m.rod(nickel,[-262,249,-49],[-91,249,-49],9)
    return u=>{
      const parry=stroke(u,.026,.137,.187,.267)+stroke(u,.311,.397,.455,.539)
      const thrust=stroke(u,.553,.721,.792,.962)
      const l=.423+.62*parry+.967*thrust, r=.357+.75*parry+.826*thrust
      long.rotation.z=r
      short.rotation.z=-l
      slide.position.x=-203+23*parry+70*thrust
      // Solve for the two distances along the flats from this sample's
      // *moving* wrists; they don't flash if either blade falls short.
      const d=(193-slide.position.x)/sin(l+r)
      const a=d*cos(r),c=d*cos(l)
      spark.position.y=Math.min(267,a)
      spark.rotation.z=5*tau*u
      spark.scale.setScalar(.006+ease(Math.min(267-a,335-c),0,29)*(.45+.61*wave(17*u)))
    }
  }],

  mercy:[82,'a little bird that has broken out of the egg','After You','The first thing the little bird did on coming out was to raise its hat.',7.9,b=>{
    b.base(sky,606,478,'oval')
    const m=b.m
    m.turn(jade,[0,60,0],[[0,124],[8,136],[21,99],[38,63],[72,39],[91,48],[110,69]],36)
    for(const [y,r] of [[67,135],[83,97],[135,41],[169,69]])m.hoop(gilt,[0,y,0],r,3.5,36)
    m.at([0,310,0],O,()=>egg(m,-1))
    const lift=b.rack('A first appearance',[0,299,0],m=>{
      m.disc(rose,[0,-29,0],12,78)
      m.hoop(brass,[0,-45,0],15,3)
    },'y',69,45,-169)
    const bird=b.part('The courtesy',[0,14,0],chick,lift)
    const cap=b.part('Hatched hat',[0,66,0],m=>{
      egg(m,1)
      m.at([0,66,108],[-.32,0,0],()=>blossom(m,O,cherry,26))
    },bird)
    const wings=signs.map(k=>b.part(`Invitation ${k}`,[47*k,23,0],m=>{
      for(let i=-1;i<=1;i++)m.at(O,[0,0,k*i*.22],()=>petal(m,i?lemon:coral,74-9*i*i,13,13*i))
      pin(m,[0,0,15],9)
    },bird))
    return u=>{
      const here=stroke(u,.034,.288,.809,.997)
      const bow=stroke(u,.374,.51,.549,.688)
      lift.position.y=230+138*here
      bird.rotation.x=.34*bow
      cap.rotation.z=-.36*bow
      cap.position.y=66+23*bow
      wings.forEach((g,i)=>g.rotation.z=-signs[i]*(2.96-(1.67+i*.47)*stroke(u,.28,.438,.665,.8)))
    }
  }],

  shell:[90,'calmly flung it overboard','Two Minutes Overboard','The sea had plenty of sand. The shell was kind enough to give it the time.',9.1,b=>{
    b.base(coral,657,468,'boat')
    const m=b.m
    m.at([0,207,-35],O,()=>shell(m,-1))
    for(const k of signs) {
      post(m,[k*67,207,-35],23,walnut)
      m.rod(gilt,[k*71,207,-35],[k*89,207,-35],18)
    }
    m.rod(nickel,[-98,207,-35],[98,207,-35],10)
    wavelet(m,[0,60,121],491,110,sea)
    const valve=b.part('An open secret',[0,207,-35],m=>shell(m,1))
    const timer=b.rock('Two turns',[0,374,-35],glass,70,pi,-176)
    const sand=signs.map(k=>b.part(`Sand ${k}`,[0,71*k,0],m=>m.at(O,[0,0,k<0?0:pi],()=>{
      m.turn(lemon,O,[[0,28],[14,32],[29,27],[55,9],[66,2]],22)
    }),timer))
    const flow=b.part('The last grain',O,m=>m.disc(gilt,O,1.7,142),timer)
    return u=>{
      valve.rotation.x=1.373*stroke(u,.02,.19,.818,.994)
      timer.rotation.z=pi*(ease(u,.164,.311)+ease(u,.527,.65))
      const poured=stroke(u,.311,.514,.65,.811)
      sand[0].scale.y=.041+.959*(1-poured)
      sand[1].scale.y=.041+.959*poured
      flow.scale.y=.043+.957*(stroke(u,.299,.337,.486,.531)+stroke(u,.644,.668,.79,.828))
    }
  }],

  farewell:[94,'we purposely stopped the clock','The Last Courtesy','Even a clock can tell when a gentleman would rather not know the time.',8.7,b=>{
    b.base(ink,738,473)
    const m=b.m, angle=.389, length=226, sole=214
    const stop=93-length*sin(angle)-43-sole/2
    const tread=451-length*cos(angle)-sole*.027
    for(const x of [-294,-116])post(m,[x,tread-23,45],20,walnut)
    m.block(teak,[-196,tread-12,45],[302,24,117],5)
    clock(m,[93,451,0],105)
    bezel(m,brass,[93,451,0],112,7)
    m.at([93,451,22],[0,0,-.7],()=>pointer(m,49,ink))
    post(m,[-216,413,-42],21,teak)
    const foot=b.rack('A discreet brake',[stop-52,tread,45],m=>shoe(m,O,sole,damson),'x',52,35,-145)
    const pendulum=b.rock('The spared second',[93,451,45],m=>{
      m.rod(nickel,O,[0,-length,0],6)
      disc(m,brass,[0,-length,0],43,28,48)
      bezel(m,gilt,[0,-length,13],38,3.7,36)
      jewel(m,[0,-length,14],26,sky)
      pin(m,[0,0,8],14)
    },79,.29,-164)
    const minute=b.part('Respectful silence',[93,451,29],m=>pointer(m,78,cherry))
    const salute=b.part('One last bow',[-216,413,-42],m=>{
      disc(m,brass,[0,0,26],10,64)
      m.at([23,0,56],O,()=>cavalier(m,71,damson))
    })
    return u=>{
      const time=2*ease(u,0,.46)+2*ease(u,.735,1)
      pendulum.rotation.z=-angle*cos(tau*time)
      minute.rotation.z=-tau*time/4
      foot.position.x=stop-104+104*stroke(u,.288,.46,.735,.917)
      salute.rotation.z=-.549*stroke(u,.456,.551,.669,.789)
    }
  }],

  bunks:[100,'half-past one!','A Late Berth','At half past one the watch asked to be put to bed too.',8.3,b=>{
    b.base(sea,694,469)
    const m=b.m
    for(const k of signs)for(const j of signs) {
      const x=263*k,z=117*j
      m.turn(teak,[x,60,z],[[0,16],[16,21],[27,16],[312,14],[327,17],[337,12]],20)
      m.bead(brass,[x,402,z],15,18,9)
      for(const y of [94,119,266,291])m.hoop(gilt,[x,y,z],18,2,22)
    }
    bunk(m,107)
    bunk(m,277)
    for(const x of [146,215])m.rod(walnut,[x,60,193],[x,338,137],9)
    for(let i=0;i<5;i++)m.rod(brass,[141,86+55*i,188-11*i],[220,86+55*i,188-11*i],5)
    post(m,[-156,563,-82],15)
    disc(m,blueSteel,[-156,563,-39],5,111)
    pin(m,[-156,563,17],8)
    const peg=b.rack('After lights out',[-156,421,0],m=>disc(m,nickel,[0,0,0],6,59),'y',55,37,-169)
    const watch=b.part('The last to bed',O,m=>{
      clock(m,O,66)
      bezel(m,brass,O,69,4)
      m.disc(gilt,[0,69,0],8,19)
      bezel(m,brass,[0,87,0],14,3.6,24)
      m.at([0,0,21],[0,0,-pi/4],()=>pointer(m,29,ink))
      m.at([0,0,27],[0,0,pi],()=>pointer(m,45,cherry))
    },peg)
    const covers=[sea,damson].map((p,i)=>{
      const cover=b.part(`Tucked in ${i+1}`,[89,143+i*170,0],m=>quilt(m,p))
      const fold=b.part(`Turnover ${i+1}`,[-153,54,0],m=>{
        m.rod(milk,[0,0,-104],[0,0,104],9)
        m.block(milk,[40,0,0],[80,11,212],5,9)
        for(const y of signs)for(const x of [62,71])m.rod(rose,[x,y*5,-101],[x,y*5,101],1.48)
      },cover)
      return {cover,fold}
    })
    return u=>{
      watch.position.z=32*stroke(u,.025,.127,.867,.978)
      const sleep=stroke(u,.138,.398,.692,.86)
      peg.position.y=476-110*sleep
      watch.rotation.x=-pi/2*sleep
      covers.forEach(({cover,fold},i)=>{
        // Once the watch lies flat, turn the sheet over its rim. Lift it
        // clear of both raised hands before the watch goes back on its nail.
        const t=u-.3*i
        cover.scale.y=1+.64*stroke(t,.027,.118,.387,.488)+.026*sin(3*tau*u+i*pi)
        fold.rotation.z=3.018*stroke(t,.12,.239,.306,.381)
      })
    }
  }],
} satisfies Drawer
