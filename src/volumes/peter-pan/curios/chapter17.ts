import {
  O, atan2, bezel, blueSteel, boxwood, brass, cherry, coral, cos, cycle, damson, disc, ease,
  ebony, front, gilt, ink, jade, jewel, leaf, lemon, lilac, milk, nickel, oval, paper, pi,
  pink, plate, plum, post, radial, ring, rose, screw, sea, sequence, signs, sin, sky, sqrt,
  stroke, tau, teak, umber, walnut, wave, wire, type Drawer, type P, type Paint,
  type Workshop, type XY,
} from './bench'
import { blossom, bow, clock, coil, hat, heart, petal, pointer, shoe, spoked, star } from './notions'
import { cushion, drop, hinge, pivot, quill } from './spring-parts'

function figures(m:Workshop,father:boolean) {
  if(father) {
    const rim=oval(135,161,68,16),hole=oval(84,119,43,14)
    plate(m,sea,0,22,rim,[hole])
    for(const z of [-11,11])for(const edge of [rim,hole])wire(m,gilt,z,edge,2.41)
    hat(m,[0,71,0],43,ink,cherry)
    m.at([0,-75,19],O,()=>bow(m,35,cherry))
  } else {
    const curl:P[]=[[39,67,0],[7,76,0],[-35,49,0],[-52,-7,0],[-37,-58,0],
      [-4,-72,0],[41,-58,0],[48,-18,0],[22,8,0],[-19,7,0],[-50,-22,0]]
    m.tube(cherry,curl,[17,15,17,19,15,14],22,82)
    for(const k of signs)m.tube(gilt,curl.map(([x,y])=>[x,y,k*15]),2.3,7,77)
    // The last two studs match.
    const studs=[jade,lemon,plum,sky,leaf,leaf]
    studs.forEach((p,i)=>{
      const [x,y]=curl[[0,2,3,5,6,8][i]]
      jewel(m,[x,y,16],10,p)
    })
    m.bead(brass,curl[0],17,18,9)
  }
  m.rod(rose,[-54,0,-8],[54,0,-8],5)
  pivot(m,[0,0,1],11)
  for(const k of signs)m.rod(brass,[23*k,-66,0],[23*k,-84,0],6)
}

function school(m:Workshop) {
  for(const k of signs) {
    post(m,[219*k,417,0],16,teak)
    m.rod(brass,[219*k,417,0],[165*k,417,40],10)
  }
  m.at([0,410,35],O,()=>{
    const rim=oval(378,238,32,8),centre=oval(332,196,14,6)
    plate(m,walnut,0,38,rim,[centre])
    plate(m,ink,0,18,centre)
    wire(m,gilt,19,rim,2.9)
    wire(m,boxwood,18,centre,3.21)
    for(const k of signs)for(const j of signs)pivot(m,[k*165,j*99,19],8)
    // A very solemn sum.
    for(const x of [-107,18]) {
      m.tube(milk,[[x-11,56,12],[x,69,12],[x,24,12]],4,10)
      m.rod(milk,[x-14,23,12],[x+14,23,12],3.82)
    }
    m.rod(milk,[-45,26,12],[-45,63,12],4)
    m.rod(milk,[-64,44,12],[-26,44,12],4)
    for(const y of [36,55])m.rod(milk,[66,y,12],[112,y,12],4)
    for(const k of signs) {
      m.tube(rose,[[k*55,-17,9],[k*80,-4,15],[k*114,-10,11]],[3,7,1],8,14)
      m.bead(paper,[79*k,-48,10],[32,24,11],26,12)
      jewel(m,[70*k,-56,20],12,ink)
    }
  })
  m.turn(ink,[0,521,34],[[0,94],[20,90],[33,109]],32,.56)
  m.at([0,560,34],[.034,.59,0],()=>{
    m.block(ink,O,[223,15,223],4)
    m.outline(brass,O,oval(222,222,7),2.61)
    m.bead(gilt,[0,12,0],10)
    m.tube(cherry,[[0,12,0],[65,15,45],[116,10,91],[124,-49,96]],4,9,24,false,14)
    m.flutes(cherry,[124,-50,96],12,[[-52,19,6],[-25,13,4],[-7,7,2],[5,5,0]],.43)
    m.hoop(gilt,[124,-51,96],9,2)
  })
}

function washtub(m:Workshop) {
  m.turn(walnut,[0,60,0],[[0,133],[14,147],[142,173],[164,182],[164,165],[123,157]],50,.83)
  for(const [y,r] of [[81,151],[113,157],[196,174],[221,181]])
    m.outline(y===221?gilt:rose,[0,y,0],ring(r,54,r*.83),5,8)
  radial(24,(a,i)=>{
    const x=sin(a),z=.83*cos(a)
    m.rod(i%2?teak:boxwood,[146*x,76,146*z],[181*x,222,181*z],3,4)
    for(const [r,h] of [[159,113],[175,196]])m.bead(gilt,[r*x,h,r*z],6,10,6)
    for(let j=0;j<2;j++) {
      const r=127+24*j,q=a+.12*j
      m.bead((i+j)%2?milk:sky,[r*sin(q),218+7*sin(5*q),.81*r*cos(q)],13+7*cos(7*q)**2,14,9)
    }
  })
  for(const k of signs)m.at([k*178,185,0],[0,pi/2,0],()=>bezel(m,brass,O,35,6,31))
  m.turn(sky,O,[[198,163],[214,164]],48,.83)
}

function boater(m:Workshop) {
  m.turn(boxwood,O,[[0,129],[7,132],[14,125],[15,84],[81,78],[91,73],[95,62]],52,.827)
  for(let j=0;j<11;j++)m.outline(j%2?gilt:teak,[0,15,0],ring(87+3.6*j,58,72+2.96*j),1.41)
  m.turn(ink,O,[[17,85],[47,83]],48,.839,false)
  for(const y of [19,26,42])m.outline(cherry,[0,y,0],ring(84,49,71),2)
  for(let j=0;j<9;j++)m.outline(brass,[0,52+4*j,0],ring(81-j*.34,46,67-j*.26),1.12)
  m.at([0,31,72],O,()=>bow(m,51,cherry))
}

function question(m:Workshop) {
  // Read one way, a ground steel point and the socket of a hook.
  // Read the other, the stem and curve of an interrogation mark.
  const steel:P[]=[[0,-99,0],[0,-49,0],[11,-24,0],[64,4,0],[102,59,0],[83,118,0],
    [23,146,0],[-48,137,0],[-91,92,0],[-108,39,0]]
  m.tube(nickel,steel,[23,22,26,23,21,15,9,.67],27,79)
  for(const k of signs)m.tube(blueSteel,steel.map(([x,y],j)=>
    [x,y,k*(j<5?22:[19,16,12,6,.54][j-5])]),[2.8,2.8,2.4,1.2,.44],7,54)
  m.turn(rose,O,[[-109,26],[-105,34],[-84,29],[-75,35],[-69,26]],24)
  for(const y of [-102,-77])m.hoop(gilt,[0,y,0],33,3)
  for(let i=-2;i<=2;i++)m.at([0,-91,0],[0,i*.64,0],()=>pivot(m,[0,0,31],5))
  m.rod(brass,[0,0,-23],[0,-60,-23],6)
  disc(m,brass,[0,0,-11],9,28)
}

function nest(m:Workshop) {
  m.turn(walnut,O,[[-48,64],[-37,72],[-8,45],[41,37],[66,62],[82,93]],29)
  m.flutes(teak,O,14,[[-38,73,6],[-9,51,12],[37,45,13],[75,84,5]],.38)
  for(const k of signs) {
    m.tube(walnut,[[0,-16,0],[88*k,12,0],[139*k,39,0],[208*k,43,8],[258*k,99,-9]],
      [31,23,19,12,4],12,31)
    for(let i=0;i<4;i++)m.at([k*(149+29*i),36+i*i*5,6],
      [.75*sin(3*i),0,k*(i%2?.28:-1.12)],()=>petal(m,i%2?jade:leaf,74+i*7,18,13))
  }
  // Over and under the willow stakes on alternate courses.
  radial(20,a=>m.rod(teak,[69*sin(a),62,69*cos(a)],[161*sin(a),137,161*cos(a)],6,3))
  for(let j=0;j<9;j++)m.tube(j%3?boxwood:rose,sequence(120,i=>{
    const a=i*tau/120,r=82+9.7*j+5.81*cos(a*10+j*pi)
    return [r*sin(a),70+7.4*j+2*sin(a*3+j),r*cos(a)]
  }),4.7,7,0,true)
}

function cottage(m:Workshop) {
  m.block(walnut,[0,99,0],[216,21,175],5,12)
  for(const x of [-93,93]) {
    m.block(cherry,[x,177,0],[15,144,143],2)
    for(const z of [-60,-30,0,30,60])m.rod(rose,[x*1.08,110,z],[x*1.08,245,z],2)
  }
  for(const k of signs)m.at([0,178,74*k],[0,k<0?pi:0,0],()=>{
    const wall:XY[]=[[-100,-74],[100,-74],[100,69],[0,135],[-100,69]]
    const lights=signs.map(j=>oval(46,61,7).map<XY>(([x,y])=>[x+61*j,y+14]))
    plate(m,cherry,0,12,wall,lights)
    wire(m,boxwood,7,wall,5)
    for(const j of signs) {
      wire(m,milk,7,lights[(j+1)/2],4)
      m.rod(boxwood,[61*j,-16,0],[61*j,43,0],2)
      m.rod(boxwood,[39*j,12,0],[84*j,12,0],2)
      m.block(teak,[61*j,-20,10],[63,6,23],1.6)
      if(k>0)blossom(m,[72*j,-8,22],pink,14,5)
    }
    m.block(sea,[0,-20,9],[45,101,9],3)
    for(let j=-2;j<=2;j++)m.rod(sky,[8*j,-68,14],[8*j,28,14],1)
    pivot(m,[14,-21,14],5)
    bezel(m,brass,[0,78,7],15,4)
  })
}

function eaves(m:Workshop,k:number) {
  m.block(teak,[k*77,0,0],[157,12,212],3)
  for(let i=0;i<4;i++)for(let j=-3;j<=3;j++) {
    const x=k*(24+37*i),z=29*j
    m.block((i+j)%2?leaf:jade,[x,16-i*2,z],[44,9,28],3,8)
    m.rod(gilt,[x+k*16,21-i*2,z-9],[x+k*16,21-i*2,z+9],1.14)
  }
  for(const j of signs)m.rod(boxwood,[2*k,0,104*j],[155*k,0,104*j],5)
  if(k>0)m.at([83,6,0],[0,0,.59],()=>{
    m.turn(cherry,O,[[0,17],[47,14],[50,20],[59,20],[59,12],[44,12]],19,1,false)
    m.hoop(gilt,[0,53,0],20,2.41)
    m.disc(ink,[0,47,0],12,1)
  })
}

function chime(m:Workshop,p:Paint) {
  m.turn(p,O,[[-98,64],[-93,68],[-82,59],[-67,48],[-39,42],[-25,38],[-14,24],[-9,12]],36)
  for(const [y,r] of [[-94,67],[-82,60],[-29,41]])m.hoop(gilt,[0,y,0],r,3,36)
  m.disc(rose,[0,-9,0],17,17)
  m.disc(gilt,[0,-2,0],24,4)
  radial(9,a=>m.at(O,[0,a,0],()=>{
    m.tube(brass,[[0,-24,39],[0,-44,43],[0,-68,50],[0,-81,60]],1.89,6,10)
    m.bead(milk,[0,-67,49],[8,11,4],12,7)
  }))
}

function engine(m:Workshop) {
  for(const k of signs) {
    m.block(blueSteel,[0,86,k*107],[685,10,16],2)
    for(let i=-5;i<=5;i++) {
      m.block(teak,[i*58,71,k*77],[33,22,153],4)
      m.bead(brass,[i*58,82,k*123],5)
    }
    m.block(cherry,[0,225,k*72],[574,28,17],2.7)
    m.rod(gilt,[-281,234,k*82],[281,234,k*82],2)
    m.at([-176,338,k*75],O,()=>{
      const rim=oval(169,198,14),window=oval(106,96,28,7).map<XY>(([x,y])=>[x,y+26])
      plate(m,jade,0,11,rim,[window])
      wire(m,gilt,k*6,window,4)
      wire(m,rose,k*6,rim,2.4)
      m.rod(brass,[0,-19,0],[0,71,0],3)
      for(let i=-3;i<=3;i++)m.bead(gilt,[i*21,-61,k*6],4.5)
    })
  }
  m.block(ink,[-175,440,0],[201,21,194],7,16)
  m.outline(gilt,[-175,445,0],oval(202,195,16),3)
  m.at([69,310,0],[0,0,-pi/2],()=>{
    m.turn(sea,O,[[-173,64],[-159,78],[107,78],[137,69],[188,68],[206,59]],40)
    for(const y of [-149,-88,-31,32,97,141,174,187])m.hoop(y>120?rose:brass,[0,y,0],y>120?68:78,4,36)
    m.disc(ebony,[0,207,0],62,11,36)
    m.hoop(nickel,[0,214,0],57,4,32)
    m.bead(lemon,[0,219,0],[23,12,23],21,11)
  })
  m.turn(rose,[-3,383,0],[[0,44],[10,42],[19,32],[44,32],[58,26],[66,0]],32)
  m.turn(ebony,[197,368,0],[[0,44],[11,36],[31,23],[73,25],[115,53],[130,54],[130,43],[108,40]],36,1,false)
  for(const [h,r] of [[379,38],[405,24],[475,50],[498,53]])m.hoop(gilt,[197,h,0],r,3,27)
  m.at([244,183,154],[0,0,-pi/2],()=>{
    m.disc(cherry,O,26,85,24)
    for(const y of [-40,-30,34])m.hoop(brass,[0,y,0],26,3)
  })
  for(const x of [222,263])m.tube(rose,[[x,224,70],[x,232,113],[x,215,149],[x,204,154]],6,9,16)
}

function inkstand(m:Workshop) {
  m.turn(ink,[0,60,0],[[0,129],[8,142],[18,142],[29,127],[54,143],[93,151],
    [119,134],[123,112],[142,110],[147,121],[162,121],[162,103],[122,100]],48,1,false)
  m.flutes(plum,[0,60,0],22,[[28,129,0],[56,154,19],[84,160,18],[117,142,9],[124,116,0]],.38)
  for(const [y,r] of [[78,144],[88,130],[180,137],[207,121],[220,122]])m.hoop(gilt,[0,y,0],r,4,41)
  m.disc(brass,[0,220,0],107,4,48)
  for(const k of signs)m.at([k*152,128,0],O,()=>{
    bezel(m,rose,[k*15,0,0],43,8)
    for(let i=0;i<8;i++)m.bead(gilt,[15*k+43*cos(tau*i/8),43*sin(tau*i/8),6],4)
  })
  jewel(m,[0,142,157],24,pink)
}

// Two lobes, two sockets. Use this same profile for the fretsaw cut
// through all the pages and the brass-edged piece on the end of the arm.
function jigsaw(clearance=0) {
  const edge:XY[]=[]
  radial(4,(a,i)=>{
    const corner=(x:number,y:number)=>edge.push([x*cos(a)+y*sin(a),y*cos(a)-x*sin(a)])
    // Clearance makes the concave arcs *larger*, not smaller.
    const k=i%2?-1:1,r=19-k*clearance,cut=Math.asin((12+k*clearance)/r)
    corner(clearance-60,60-clearance)
    for(let j=0;j<=32;j++) {
      const t=pi+cut-(pi+2*cut)*j/32
      corner(r*cos(t),60+k*(12+r*sin(t)))
    }
  })
  return edge
}

function storybook(m:Workshop) {
  for(const k of signs)m.at([108*k,309,0],O,()=>{
    const board=oval(245,412,21).map<XY>(([x,y])=>[x+24*k,y])
    const pages=oval(232,386,12).map<XY>(([x,y])=>[x+24*k,y])
    const hole=k>0?[jigsaw()]:[]
    plate(m,damson,-18,12,board,hole)
    plate(m,paper,0,25,pages,hole)
    wire(m,gilt,-12,board,2)
    wire(m,rose,13,pages,2.61)
    if(k>0)wire(m,brass,13,hole[0],1.29)
    for(const j of signs)for(let i=0;i<4;i++) {
      const y=j*(105+18*i)
      m.tube(ink,sequence(55,n=>[-67+3.17*n+24*(k-1),y+4*sin(i+.6*n)+2*cos(n),14]),1.51,6)
    }
    if(k<0)m.at([-24,0,15],[0,0,-.46],()=>{
      const eye=oval(8,32,4).map<XY>(([x,y])=>[x,y+64])
      plate(m,nickel,0,5,[[0,-104],[-12,73],[-8,87],[8,87],[12,73]],[eye])
      wire(m,gilt,3,eye,1)
      m.tube(cherry,[[50,-40,0],[62,38,8],[30,65,13],[0,65,1],[-30,65,0],
        [-34,8,17],[10,-18,12],[73,-49,2]],2.86,10,40,false,13)
    })
  })
  m.turn(walnut,[0,102,-8],[[0,19],[14,23],[28,18],[391,18],[405,22],[414,17]],20)
  for(let j=0;j<5;j++)m.hoop(gilt,[0,137+j*86,-8],19,3)
  for(const x of [-156,156])m.turn(rose,[x,60,-9],[[0,37],[9,38],[28,18],[44,34],[49,32]],22)
}

/** Both voices have a separate bill hinge. The larger bird's comb
 * is carved; the small one still wears the broken top of its egg. */
function singer(m:Workshop,r:number,k:number,p:Paint) {
  m.bead(p,O,[r,1.04*r,.94*r],29,16)
  m.tube(coral,[[k*r*.51,0,0],[k*r,0,0],[k*r*1.51,-.23*r,0]],[.37*r,.26*r,.02*r],13,14)
  if(k>0) {
    for(let i=-1;i<=1;i++)m.bead(cherry,[i*.39*r,.94*r,0],[r*.27,r*(.46-.1*i*i),r*.22],18,9)
    m.bead(cherry,[r*.72,-r*.67,0],[.2*r,.45*r,.19*r],17,11)
  } else {
    m.turn(milk,O,[[r*.57,r*.84],[r*.88,r*.62],[r*1.06,r*.42],[r*1.18,0]],24)
    m.hoop(gilt,[0,r*.57,0],r*.86,r*.04)
  }
  for(const j of signs)m.at([k*r*.36,r*.27,j*r*.826],[0,j<0?pi:0,0],()=>{
    m.bead(milk,O,[.19*r,.22*r,.051*r],18,9)
    jewel(m,[0,0,.053*r],.159*r,ink)
    m.bead(paper,[.038*r,.044*r,.19*r],.04*r)
  })
}

function egg(m:Workshop) {
  m.turn(teak,[149,60,0],[[0,96],[7,103],[17,87],[29,51],[46,38],[62,74],[70,81]],30)
  m.hoop(gilt,[149,121,0],77,4,32)
  m.at([149,108,0],O,()=>{
    const edge=(a:number,t:number,k:number):P=>{
      const r=36+61*sin(t*pi*.56)+k*3
      return [r*sin(a),t*(148+14*cos(11*a)),r*cos(a)]
    }
    for(const k of signs)m.patch(k<0?boxwood:milk,66,15,(u,v)=>[...edge(u*tau,v,k),1,623*u,161*v],true,k<0)
    m.tube(brass,sequence(66,i=>edge(i*tau/66,1,0)),4,7,0,true)
    radial(11,(a,i)=>m.at(O,[0,a,0],()=>{
      m.bead(i%2?sky:pink,[0,99,96],[11,15,5],13,8)
      m.bead(rose,[0,73,86],6,9,5)
    }))
  })
}

// A pin wheel and a lantern pinion. The pitch diameters are in the
// same 2:1 ratio as the teeth. The pinion cheeks straddle the crowns.
function milkWheel(m:Workshop) {
  plate(m,damson,0,17,ring(139,80),[ring(112,80)])
  for(const z of [-8,8])for(const r of [114,136])bezel(m,gilt,[0,0,z],r,3.27,70)
  radial(20,(a,i)=>m.at(O,[0,0,a],()=>{
    m.rod(rose,[136,0,0],[151,0,0],7)
    disc(m,milk,[156,0,0],13.3,24,23)
    for(const z of [-12,12]) {
      m.bead(milk,[156,0,z],[13,13,6],20,9)
      for(const k of signs)m.bead(paper,[155,k*5,z*1.27],[9,7,3],13,8)
    }
    if(i%4===0) {
      m.rod(brass,O,[124,0,0],9,5)
      jewel(m,[124,0,9],10,sky)
    } else screw(m,[124,0,9],5)
  }))
}

function lanternPinion(m:Workshop) {
  for(const k of signs) {
    plate(m,brass,k*26,7,ring(90,42),[ring(62,42)])
    bezel(m,gilt,[0,0,30*k],87,2.5,42)
    radial(5,a=>m.at([0,0,k*26],[0,0,a],()=>m.rod(rose,O,[0,67,0],9,6)))
  }
  radial(10,a=>m.at(O,[0,0,a],()=>{
    disc(m,blueSteel,[78,0,0],10.96,50,22)
    screw(m,[78,0,30],7)
  }))
  disc(m,jade,O,30,65,32)
  pivot(m,[0,0,33],18)
}

function reservoir(m:Workshop) {
  m.turn(blueSteel,[0,60,0],[[0,106],[8,116],[19,113],[28,74],[40,73],[51,94],[73,116],
    [93,123],[116,113],[127,76],[142,36],[162,41],[173,81],[180,84]],46)
  m.flutes(jade,[0,60,0],28,[[39,75,0],[49,106,13],[84,134,16],[112,125,12],[132,72,0]],.34)
  for(const [y,r] of [[70,116],[86,79],[103,89],[189,80],[207,38],[238,83]])m.hoop(gilt,[0,y,0],r,4,41)
  for(const k of signs) {
    m.tube(brass,[[86*k,116,0],[134*k,104,0],[175*k,141,0],[170*k,201,0],[121*k,242,0]],
      [11,9,7,9,11],11,23)
    hinge(m,[121*k,352,0],227,9)
  }
  m.disc(ebony,[0,240,0],45,25,32)
  m.hoop(gilt,[0,251,0],45,3)
}

// Enamel quadrants, curved in the glazing oven. Openings are left
// between the louvers, with a continuous brass stile on each edge.
function shade(m:Workshop,k:number) {
  const at=(u:number,y:number,r=121):P=>[k*(r*cos(u*pi/2)-121),y,r*sin(u*pi/2)]
  for(let j=0;j<5;j++) {
    const y=j*44
    for(const side of signs)m.patch(side<0?brass:j%2?plum:damson,22,4,(u,v)=>
      [...at(u,y+38*v,121+side*2+3*sin(pi*v)),.78+.28*v,u*190,y+38*v],false,k===side)
    for(const h of [y,y+38])m.tube(gilt,sequence(25,i=>at(i/24,h)),2.2,7)
    for(let i=1;i<=5;i++)m.at(at(i/6,y+19,126),[0,k*(pi/2-pi*i/12),0],()=>{
      if(i===3)jewel(m,O,11,j%2?sky:lemon)
      else m.bead(rose,O,[5,11,3],12,8)
    })
  }
  for(const u of [0,1])m.rod(brass,at(u,0),at(u,215),5)
}

function cradle(m:Workshop) {
  for(const k of signs)for(const j of signs) {
    const end:P=[k*82,-169,j*42]
    m.tube(brass,[[0,0,j*19],[54*k,-58,j*43],[86*k,-128,j*53],end],3.1,10,21,false,12)
    m.bead(gilt,end,7)
  }
  m.turn(boxwood,[0,-228,0],[[0,62],[6,76],[48,108],[62,112]],33,.58)
  for(let i=0;i<7;i++)m.outline(i%2?rose:teak,[0,-220+i*8,0],ring(78+6*i,39,44+3.7*i),4,7)
  radial(26,a=>m.rod(brass,[71*sin(a),-224,41*cos(a)],[111*sin(a),-166,66*cos(a)],2))
  cushion(m,[0,-160,0],193,35,109,paper)
  m.bead(pink,[-18,-145,0],[65,35,41],28,16)
  for(let i=-2;i<=1;i++)m.at([-14+21*i,-145,0],[0,0,pi/2],()=>{
    m.outline(gilt,O,ring(35,26,40),1.51)
  })
  m.bead(milk,[53,-137,0],39,27,13)
  m.at([47,-133,22],[-.38,-.33,0],()=>{
    m.bead(boxwood,O,[29,30,20],27,13)
    radial(16,a=>m.bead(milk,[31*sin(a),31*cos(a),4],7,12,7))
    for(const k of signs)m.tube(walnut,[[5*k,4,19],[10*k,2,19],[15*k,5,17]],1.3,7,8)
    m.bead(coral,[0,-10,19],[5,2,2],12,7)
  })
  m.at([0,-193,63],O,()=>bow(m,44,pink))
}

function longbow(m:Workshop) {
  for(const k of signs) {
    const limb:P[]=[[0,28*k,0],[-8,76*k,0],[-24,131*k,0],[-76,175*k,0],[-106,207*k,0]]
    m.tube(walnut,limb,[15,13,12,9,5],16,35)
    m.tube(boxwood,limb.map(([x,y])=>[x-6,y,7]),2.52,7,30)
    m.bead(gilt,limb[4],9,15,8)
    m.rod(brass,[0,k*21,0],[-106,207*k,0],2)
    m.rod(paper,limb[4],[-106,0,0],2.2)
    m.at([-71,171*k,8],[0,0,k>0?.74:pi-.74],()=>petal(m,leaf,53,9,3))
  }
  m.turn(teak,O,[[-47,17],[-38,21],[-24,16],[19,16],[34,21],[44,16]],23)
  for(let i=-4;i<=4;i++)m.hoop(i%2?jade:gilt,[0,i*8,0],i%4?17:20,4,19)
  pivot(m,[0,0,19],14)
}

function ribbon(m:Workshop,k:number) {
  const edge=(u:number,v:number,s:number):P=>[k*(u*43+v*45),-127*v+21*v**7*(1-Math.abs(2*u-1)),
    19*sin(v*tau)+6*sin(pi*u)+s]
  for(const s of signs)m.patch(s>0?pink:cherry,8,21,(u,v)=>
    [...edge(u,v,s),.81+.18*sin(pi*u),u*43,v*127],false,k===s)
  for(const u of [0,1,.5])m.tube(u===.5?rose:gilt,sequence(25,j=>edge(u,j/24,1)),1.81,6)
  for(const v of [0,1])m.tube(gilt,sequence(9,j=>edge(j/8,v,0)),1.6,6)
}

function telescope(m:Workshop) {
  m.at(O,[0,0,-pi/2],()=>{
    m.turn(ebony,O,[[-113,24],[-91,19],[-87,25],[-54,26],[-47,37],[67,41],[97,49],[124,48]],36)
    for(const [h,r] of [[-111,24],[-88,25],[-49,37],[-34,38],[74,44],[111,49],[121,49]])
      m.hoop(brass,[0,h,0],r,3.52,36)
    radial(22,a=>m.at(O,[0,a,0],()=>m.rod(rose,[0,-34,38],[0,73,41],1.46)))
  })
  pivot(m,[0,0,41],26)
}

// The book on the lectern has one moving leaf. It conceals the initial
// of the next storyteller until the new volume has turned to the front.
function initial(m:Workshop,i:number) {
  const letters:XY[][]=[
    [[-33,38],[-17,-38],[0,14],[17,-38],[33,38]],
    [[-26,-17],[-19,-34],[0,-37],[14,-24],[14,38]],
    [[-33,-38],[-31,38],[0,-9],[31,38],[33,-38]],
  ]
  const p=[jade,cherry,sea][i],path:P[]=letters[i].map(([x,y])=>[x,y,0])
  m.tube(p,path,6,11,i===1?16:0)
  for(const point of path)m.bead(p,point,6,12,7)
  if(i===1)m.rod(cherry,[-13,37,0],[33,37,0],6)
  for(const k of signs)m.rod(brass,[-31,60*k,0],[31,60*k,0],1.71)
}

function volume(m:Workshop,i:number) {
  const p=[jade,damson,sea][i]
  m.block(p,O,[239,203,18],6,14)
  for(const k of signs) {
    m.block(paper,[k*58,0,16],[109,185,14],3)
    m.at([58*k,0,23],O,()=>{
      wire(m,gilt,0,oval(93,166,6),1.76)
      if(k<0)m.at([0,0,5],O,()=>initial(m,i))
      else for(let j=-4;j<=4;j++)m.rod(rose,[-31,14*j,1],[31,14*j,1],1.5)
    })
  }
  hinge(m,[0,0,53],181,7)
  for(const j of [-77,0,77])m.rod(rose,[0,j,7],[0,j,53],5)
}

export const chapter17={
  adopt:[9,'a cypher in his own house','A Leading Nought','Behind six, George makes sixty. In front of six he makes a very good leader.',7.4,b=>{
    b.base(sea,653,462,'cushion')
    const dance=b.rock('Follow the leader',[0,338,-42],m=>{
      for(const k of signs) {
        m.tube(brass,[[0,0,0],[k*59,k*31,0],[k*92,k*31,0],[k*150,0,0]],8,11,22)
        m.rod(rose,O,[150*k,0,0],6)
        disc(m,blueSteel,[k*150,0,42],9,97)
      }
      star(m,O,31,lemon)
    },79,-1.07)
    const digits=signs.map(k=>{
      const body=b.part(k>0?'A cypher':'All six',[k*150,0,84],m=>figures(m,k>0),dance)
      const feet=signs.map(j=>b.part(`Dancing shoe ${k},${j}`,[j*23,-81,0],m=>{
        m.rod(brass,O,[0,-21,0],6)
        m.bead(ebony,[j*9,-25,0],[23,12,17],18,8)
        m.bead(brass,[j*11,-25,16],[9,5,2],11,6)
      },body))
      return {body,feet}
    })
    return u=>{
      dance.rotation.z=pi*(ease(u,.071,.415)+ease(u,.599,.957))
      digits.forEach(({body,feet},i)=>{
        body.rotation.z=-dance.rotation.z+.09*sin(4*tau*u+i*pi)
        feet.forEach((g,j)=>g.rotation.z=.48*sin(6*tau*u+(i+j)*pi))
      })
    }
  }],

  offer:[32,'feel there was a beard','A Solemn Subject','The slate agreed to try school for one night. By breakfast it needed shaving.',6.2,b=>{
    b.base(ink,639,442)
    school(b.m)
    const beard=b.slide('Overnight growth',[0,395,-26],m=>{
      m.rod(rose,[-117,0,0],[117,0,0],9)
      for(let i=-7;i<=7;i++) {
        const h=179-1.89*i*i
        m.at([i*15,0,0],[0,0,-.064*i],()=>{
          m.tube(i%3?walnut:teak,[[0,0,0],[0,-45,9],[13,-h*.68,13],[5,-h,18],[-17,-h+6,15]],
            [14,15,13,9,2],12,27)
          m.tube(boxwood,[[0,-5,14],[0,-h*.38,26],[19,-h*.76,25],[2,-h+3,25]],1.47,6,16)
        })
      }
    },'y',95,pi,-161)
    const whiskers=signs.map(k=>b.part(`Schoolmaster’s whisker ${k}`,[k*7,320,64],m=>{
      m.tube(ebony,[[0,0,0],[k*29,0,0],[k*73,-6,0],[k*117,6,0],[k*123,30,0],[k*103,31,0]],
        [9,17,12,8,6,2],14,30)
      pivot(m,[0,0,11],7)
    }))
    return u=>{
      const down=stroke(u,.15,.41,.72,.95)
      beard(pi*(.5-down))
      whiskers.forEach((g,i)=>g.rotation.z=signs[i]*(.14-.32*down+.082*sin(tau*5*u)))
    }
  }],

  promiseSpring:[52,'a week every year','Monday’s Wash','Wring out a whole spring and it comes back just a week long.',6.7,b=>{
    b.base(jade,640,498,'oval')
    const m=b.m
    washtub(m)
    const plunger=b.slide('The wringer',[0,436,0],m=>{
      m.turn(rose,O,[[-17,110],[-4,112],[6,85],[19,33],[36,26],[42,41]],36)
      for(const y of [-13,-7])m.hoop(gilt,[0,y,0],111,3,42)
      m.bead(sea,[0,43,0],[46,24,46],24,11)
    },'y',89,-1.06,-173)
    const spring=b.part('Seven turns',[0,193,0],m=>coil(m,O,87,250,7,8))
    for(const x of [-191,191]) {
      post(m,[x,274,137],13,teak)
      m.rod(rose,[x,274,137],[x,274,127],7)
    }
    m.rod(brass,[-193,274,132],[193,274,132],7)
    const scrub=b.part('A week’s elbow grease',[0,274,134],m=>{
      m.block(cherry,O,[154,52,27],8)
      for(const k of signs)pivot(m,[k*57,0,14],10)
      m.tube(walnut,[[-50,0,14],[-39,0,41],[0,0,48],[39,0,41],[50,0,14]],9,10,22)
      for(let j=-2;j<=2;j++)for(let i=-10;i<=10;i++)
        m.rod((i+j)%2?paper:boxwood,[6*i,9*j,-12],[6.6*i,10*j,-42],3.6,1.89)
    })
    return u=>{
      const y=plunger(2*tau*u+pi/2)
      spring.scale.y=(y-17-193)/250
      scrub.position.x=94*sin(4*tau*u)
    }
  }],

  practice:[55,'fly after their hats','Top of the Class','The boy gave up flying. His hat went on practising every afternoon.',6.3,b=>{
    b.base(sky,671,482,'cushion')
    const m=b.m
    for(let i=-3;i<=3;i++)m.block(i%2?walnut:teak,[i*82,78,78],[80,36,233],5)
    const air=b.rock('A gust in the street',[0,283,-89],m=>{
      m.turn(brass,O,[[0,14],[37,7],[177,5],[199,14]])
      pivot(m,[0,0,14],14)
      disc(m,nickel,[0,196,53],8,121)
    },82,pi,-161)
    const straw=b.part('The runaway boater',[0,196,107],boater,air)
    const boots=signs.map(k=>{
      const foot=b.part(`A reluctant shoe ${k}`,[87*k,96,88],m=>{
        m.at(O,[0,-pi/2+.084*k,0],()=>shoe(m,O,164,ink))
        m.turn(paper,[0,35,-36],[[0,18],[34,19],[42,23],[67,26]],22)
        for(const y of [86,93])m.hoop(sea,[0,y,-36],25,2)
      })
      const piston=b.part(`Last bounce ${k}`,[87*k,87,53],m=>{
        m.disc(blueSteel,[0,89,0],8,178)
        coil(m,O,13,178,9,2.6)
      })
      return {foot,piston}
    })
    return u=>{
      air.rotation.z=.857*sin(tau*u)
      straw.rotation.z=-air.rotation.z+.19*sin(5*tau*u)
      straw.rotation.x=.183*sin(3*tau*u)
      boots.forEach(({foot,piston},i)=>{
        const jump=[168,78,14][Math.min(2,Math.floor(3*u))]*sin(3*pi*u)**2
        foot.position.y=96+jump*(1+.07*sin(tau*3*u+pi*i))
        piston.scale.y=(foot.position.y-87)/178
      })
    }
  }],

  forgotten:[58,'Who is Captain Hook?','A Short Memory','The hook bent itself into a question. The bell volunteered to be the dot.',7.5,b=>{
    b.base(sea,653,451)
    const hook=b.rock('An interrogation',[0,383,7],question,95,.43,-166)
    const slide=b.rack('The full stop',[99,146,18],m=>{
      m.rod(rose,[0,0,-13],[0,65,-13],6)
      disc(m,brass,[0,65,0],8,37)
    },'x',99,37,-112)
    const bell=b.part('Who am I?',[0,65,13],m=>{
      m.turn(brass,O,[[-102,52],[-96,55],[-86,44],[-59,35],[-35,31],[-25,22],
        [-14,11],[-14,6],[-33,15],[-36,25],[-92,38],[-102,49]],37,1,false)
      for(const [y,r] of [[-96,53],[-84,43],[-42,33]])m.hoop(gilt,[0,y,0],r,3,36)
      bezel(m,brass,[0,-6,0],12,5)
      jewel(m,[0,-53,34],13,jade)
    },slide)
    const clapper=b.part('One last word',[0,-31,0],m=>{
      m.rod(rose,O,[0,-80,0],4)
      m.bead(cherry,[0,-80,0],13,21,9)
    },bell)
    return u=>{
      const answer=stroke(u,.28,.469,.703,.884)
      hook.rotation.z=pi*(1-stroke(u,.034,.361,.737,.989))
      slide.position.x=198*(1-answer)
      bell.rotation.z=.342*sin(5*tau*u)
      clapper.rotation.z=-.233*sin(5*tau*u-.76)
    }
  }],

  treetops:[65,'the little house on the tree tops','A Fledgling House','It was brought up in a nest. Naturally it tried its roof before it tried its feet.',6.8,b=>{
    b.base(leaf,707,486,'boat')
    const tree=b.table('Among the nests',[0,204,0],m=>{
      nest(m)
      cottage(m)
      disc(m,brass,[0,320,0],10,220)
      pivot(m,[0,320,111],14)
    },69,1.284)
    const wings=signs.map(k=>b.part(`The green eaves ${k}`,[k*6,320,0],m=>eaves(m,k),tree))
    return u=>{
      tree.rotation.y=.339*sin(tau*u)
      const fly=stroke(u,.07,.29,.743,.961)
      wings.forEach((g,i)=>g.rotation.z=signs[i]*(-.57+fly*(.79-.33*cos(5*tau*u))))
    }
  }],

  missed:[70,'missed a year','A Leap Year','First spring, third spring. Only the bell in the middle knows how to count.',8.6,b=>{
    b.base(lilac,692,451)
    const m=b.m
    const bells=[jade,lilac,sea].map((p,i)=>{
      const x=(i-1)*152
      m.turn(walnut,[x,60,0],[[0,70],[12,68],[19,54],[27,57]],31)
      m.hoop(brass,[x,74,0],67,3,28)
      const spring=b.part(`Coil ${i+1}`,[x,87,0],m=>coil(m,O,31,120,6,4))
      const flower=b.part(`Spring ${i+1}`,[x,305,0],m=>chime(m,p))
      return {spring,flower}
    })
    for(const k of signs)post(m,[254*k,479,0],16,teak)
    m.rod(nickel,[-256,479,0],[256,479,0],7)
    const shuttle=b.rack('The flying visit',[0,479,0],m=>{
      m.block(rose,O,[61,39,29],5)
      for(const k of signs)pivot(m,[18*k,0,15],9)
      m.turn(blueSteel,O,[[-48,13],[-41,16],[-22,13],[0,18]])
    },'x',152,38)
    const striker=b.part('The hammer',O,m=>{
      m.turn(brass,O,[[0,8],[32,9],[37,7],[143,7]])
      m.bead(cherry,O,25,26,14)
      m.hoop(gilt,O,25,2)
    },shuttle)
    return u=>{
      shuttle.position.x=-152+304*stroke(u,.228,.547,.748,.998)
      const tap=[stroke(u,.014,.1,.134,.22),0,stroke(u,.55,.634,.671,.743)]
      const d=tap[0]+tap[2]
      striker.position.y=-68-103*d
      bells.forEach(({spring,flower},i)=>{
        const give=Math.max(0,103*tap[i]-81)
        flower.position.y=305-give
        spring.scale.y=(120-give)/120
      })
    }
  }],

  grown:[72,'Michael is an engine-driver','The Permanent Way','Michael still flies. He has to keep between the rails now, and publish the times.',6.2,b=>{
    b.base(ink,737,467)
    engine(b.m)
    const axles=[-159,38,216].map((x,i)=>{
      const r=i===2?69:92
      const wheels=(m:Workshop)=>{
        disc(m,blueSteel,O,9,234)
        for(const k of signs)m.at([0,0,k*107],[0,k<0?pi:0,0],()=>{
          plate(m,blueSteel,0,7,ring(r,96),[ring(r-3,96)])
          spoked(m,r,cherry,10)
          if(i<2) {
            const long=i===1 && k>0
            disc(m,brass,[41,0,long?24:16],8,long?57:37)
          }
        })
      }
      return i===0?b.rock('Driving axle',[x,183,0],wheels,56,pi,-161)
        :b.part(i===1?'Coupled axle':'Leading axle',[x,91+r,0],wheels)
    })
    const rod=b.part('Coupling rod',[0,0,128],m=>{
      for(const k of signs)m.at([0,0,(k-1)*128],[k<0?pi:0,0,0],()=>{
        m.rod(nickel,O,[197,0,0],8)
        for(const x of [0,197])pivot(m,[x,0,8],13)
      })
    })
    const link=b.part('Connecting rod',[0,0,154],m=>{
      m.rod(brass,O,[118,0,0],8,7)
      for(const x of [0,118])pivot(m,[x,0,7],12)
    })
    const piston=b.part('Cylinder slide',[0,183,154],m=>m.rod(nickel,O,[125,0,0],5))
    const wings=signs.map(k=>b.part(`Express wing ${k}`,[-195,448,48*k],m=>{
      m.rod(brass,[0,0,-18],[0,0,18],7)
      for(let i=0;i<5;i++)m.at([0,0,5*i*k],[0,0,.144*i],()=>petal(m,i%2?sky:milk,151-14*i,19,7))
    }))
    return u=>{
      const a=-tau*3*u,x=41*cos(a),y=41*sin(a),length=sqrt(118**2-y*y)
      axles[0].rotation.z=axles[1].rotation.z=a
      axles[2].rotation.z=a*92/69
      rod.position.set(-159+x,183+y,128)
      link.position.set(38+x,183+y,154)
      link.rotation.z=atan2(-y,length)
      piston.position.x=38+x+length
      piston.scale.x=(245-piston.position.x)/125
      wings.forEach(g=>g.rotation.z=.164+.608*wave(3*u))
    }
  }],

  jane:[74,'a golden splash','A Capital Arrival','The pen had scarcely made a J when the inkpot stood up and cheered.',7.3,b=>{
    b.base(plum,702,477,'cushion')
    inkstand(b.m)
    const pen=b.slide('The first downstroke',[-97,347,0],m=>{
      m.at([31,-25,0],[0,0,.703],()=>quill(m,223,pink))
      pivot(m,[0,8,8],10)
    },'y',100,2.29,-171)
    const spray=sequence(8,i=>{
      const a=tau*(i+.5)/8
      const g=b.part(`Gold splash ${i+1}`,[61*sin(a),0,61*cos(a)],m=>{
        m.tube(i%2?brass:gilt,[[0,0,0],[0,39,0],[0,68,7],[0,84,28],[0,78,39]],[12,8,4,3,2],12,23)
        m.bead(gilt,[0,77,39],9,19,11)
        m.tube(rose,[[0,29,0],[8,37,16],[16,57,24]],3,7,13)
        m.bead(brass,[16,59,25],6,14,8)
      })
      g.rotation.order='YXZ'
      g.rotation.y=a
      return g
    })
    const letter=b.part('J for Jane',[26,141,0],m=>{
      const pen:P[]=[[-55,-17,0],[-37,-49,0],[-7,-56,0],[23,-36,0],[27,56,0]]
      m.tube(brass,pen,15,16,39)
      m.tube(gilt,pen.map(([x,y])=>[x,y,15]),2.9,8,31)
      m.bead(gilt,pen[0],20,21,13)
      m.rod(brass,[-13,56,0],[65,56,0],13,13,18)
      for(const k of signs)m.bead(gilt,[26+39*k,56,0],13,16,8)
      jewel(m,[26,56,14],10,cherry)
    })
    const stem=b.part('Rising stroke',[49,84,-11],m=>m.disc(rose,[0,150,0],5,300))
    return u=>{
      pen(pi*(.5-stroke(u,.037,.268,.322,.574)))
      spray.forEach((g,i)=>{
        const a=stroke(u,.27+i*.021,.396+i*.024,.678+i*.019,.857+i*.015)
        g.position.y=112+106*a
        g.rotation.x=.32*a
      })
      letter.position.y=141+276*stroke(u,.334,.588,.783,.979)
      stem.scale.y=(letter.position.y-110)/300
    }
  }],

  tellAgain:[96,'You have missed a bit','The Missing Piece','Leave a bit out of a bedtime story and a child will keep the very piece that fits.',8.1,b=>{
    b.base(damson,714,478)
    storybook(b.m)
    const arm=b.rock('A small correction',[291,346,145],m=>{
      m.rod(brass,O,[-137,0,0],10,7,12)
      m.tube(rose,[[0,0,0],[-43,26,0],[-107,19,0],[-137,0,0]],4,7,18)
      for(const x of [0,-137])pivot(m,[x,0,8],14)
    },57,pi/2)
    const stem=b.part('The compositor’s plunger',[-137,0,0],m=>disc(m,blueSteel,[0,0,-65],6,130),arm)
    const bit=b.part('Why are you crying?',[-137,0,0],m=>m.at([-46,-37,0],O,()=>{
      const edge=jigsaw(3.1)
      plate(m,paper,0,25,edge)
      wire(m,rose,12.5,edge,1.52)
      drop(m,[0,42,24],79,22)
      for(const k of signs)m.tube(ink,[[29*k,0,14],[36*k,-9,14],[47*k,7,14]],1.6,6,11)
    }),arm)
    return u=>{
      const fit=stroke(u,.411,.582,.73,.851)
      arm.rotation.z=-1.526*(1-stroke(u,.038,.398,.859,.992))
      bit.rotation.z=-arm.rotation.z
      bit.position.z=-58-87*fit
      stem.scale.z=(-bit.position.z-10)/130
    }
  }],

  call:[108,'better than her mother','The Singing Lesson','The hen took a very deep breath. The egg next door did it better.',6.9,b=>{
    b.base(lemon,697,486,'oval')
    const m=b.m
    egg(m)
    for(const k of signs) {
      m.rod(brass,[-182+k*37,61,0],[-182+k*37,161,0],9)
      for(let j=-1;j<=1;j++)m.rod(rose,[-182+k*37,68,0],[-154+k*37+j*22,65,39-j*18],6,2)
    }
    m.bead(coral,[-184,217,0],[108,95,83],29,15)
    for(let i=0;i<6;i++)m.at([-242,219,-18+i*7],[0,0,.374+i*.152],()=>petal(m,i%2?jade:sea,144-i*7,18,-11))
    for(const k of signs)m.at([-176,219,k*75],[0,k<0?pi:0,0],()=>{
      for(let i=0;i<6;i++)m.at([27*k,27-i*10,i*3],[0,0,k*(1.42+.112*i)],()=>{
        m.bead(i%2?cherry:damson,[0,52,0],[13,64-i*4,7],21,8)
        m.rod(gilt,[0,9,7],[0,95-i*4,4],2,.52)
      })
      m.bead(coral,[23*k,11,19],[43,39,11],23,12)
    })
    const hen=b.rock('The first voice',[-153,243,0],m=>{
      m.tube(coral,[[0,0,0],[27,55,0],[48,111,0]],[66,56,44],23,17)
      m.at([48,111,0],O,()=>singer(m,64,1,coral))
    },67,-1.06)
    const spring=b.part('Hatching spring',[149,130,0],m=>coil(m,O,16,130,6,3))
    const chick=b.part('The second voice',[149,248,0],m=>{
      m.bead(lemon,[0,-53,0],[52,58,54],29,14)
      singer(m,58,-1,lemon)
      for(const k of signs)m.at([44*k,-35,0],[0,0,k*2.92],()=>petal(m,lemon,56,15,11))
    })
    const bills=[hen,chick].map((parent,i)=>{
      const k=i?-1:1
      return b.part(`Underbill ${i+1}`,i?[-39,-12,0]:[90,97,0],m=>{
        m.tube(lemon,[[0,0,0],[k*26,-4,0],[k*46,0,0]],[14,10,2],14,12)
        m.rod(cherry,O,[k*34,6,0],7,2)
        pivot(m,[0,0,13],6)
      },parent)
    })
    return u=>{
      const first=stroke(u,.04,.153,.237,.35),better=stroke(u,.413,.55,.747,.86)
      hen.rotation.z=.239*first-.092*better
      bills[0].rotation.z=-first*(.49+.08*sin(7*tau*u))
      chick.position.y=248+123*stroke(u,.34,.49,.82,.965)
      chick.rotation.z=-.195*better
      spring.scale.y=(chick.position.y-226)/130
      bills[1].rotation.z=better*(.862+.131*cos(9*tau*u))
    }
  }],

  spring:[114,'all his first teeth','The Milk Wheel','The clock has worn out two sets of wheels. The smile is still on its first set of teeth.',12.2,b=>{
    b.base(cherry,668,452,'cushion')
    const m=b.m
    m.block(walnut,[-4,90,-34],[532,60,219],11,22)
    m.outline(gilt,[-4,110,-34],oval(531,218,24),3)
    for(const x of [-93,141]) {
      m.turn(teak,[x,120,-73],[[0,55],[11,63],[28,36],[122,23],[173,33],[207,27]],30)
      m.flutes(brass,[x,120,-73],12,[[18,47,4],[28,39,12],[119,27,6],[171,36,4]],.31)
      disc(m,umber,[x,327,-42],18,75)
    }
    disc(m,blueSteel,[-93,327,24],6,70)
    const wheel=b.rock('Twenty milk teeth',[-93,327,0],milkWheel,69,2.31)
    const mate=b.part('Ten staves',[141,327,0],lanternPinion)
    clock(m,[-93,327,29],106)
    m.tube(cherry,[[-129,305,47],[-117,292,47],[-90,288,47],[-57,306,47]],4,9,17)
    for(const k of signs)m.bead(ink,[-93+k*31,353,47],[5,9,2],14,9)
    const big=b.part('The flying minute',[-93,327,60],m=>pointer(m,89,sea))
    const small=b.part('The passing hour',[-93,327,51],m=>pointer(m,53,brass))
    return u=>{
      const a=-tau*u
      wheel.rotation.z=small.rotation.z=a
      mate.rotation.z=pi/10-2*a
      big.rotation.z=12*a
    }
  }],

  lamp:[138,'turned up the light','An Honest Lamp','Turning up the wick made Wendy tall. Turning it down again merely made the room dark.',8.4,b=>{
    b.base(damson,669,486,'oval')
    const m=b.m
    reservoir(m)
    m.block(boxwood,[183,326,-88],[46,532,27],4)
    for(let i=0;i<=30;i++) {
      const y=261+10*i
      m.rod(i%5?ebony:cherry,[162,y,-74],[i%5?177:194,y,-74],i%5?1.21:2.07)
    }
    const dial=b.rock('Turn up the wick',[0,148,149],m=>{
      spoked(m,59,damson,8)
      m.rod(brass,O,[0,56,13],5)
      jewel(m,[0,56,15],9,lemon)
    },56,pi,-164)
    const wings=signs.map(k=>b.part(`Dark glass ${k}`,[121*k,245,0],m=>shade(m,k)))
    const flame=b.part('The long light',[0,249,0],m=>{
      m.patch(lemon,34,30,(u,v)=>{
        const r=72*sin(pi*v)**.82*(1.41-1.25*v)
        return [r*sin(tau*u)+31*sin(tau*v)*v,308*v,r*cos(tau*u)*.71,.8+.4*v,u*376,308*v]
      },true)
      m.tube(coral,[[0,4,0],[-9,69,35],[16,121,31],[5,212,28]],[4,28,21,.83],17,33)
      for(const k of signs)m.tube(gilt,[[0,3,0],[58*k,103,1],[43*k,178,0],[0,306,0]],[3,2,2,.5],7,26)
    })
    const mark=b.part('The new height',[183,0,-59],m=>{
      m.block(rose,O,[52,7,29],2)
      m.rod(brass,[0,0,0],[-110,0,0],4,1)
      m.at([12,0,19],O,()=>bow(m,34,pink))
    })
    return u=>{
      const light=stroke(u,.177,.592,.783,.966)
      dial.rotation.z=-3.473*light
      wings.forEach((g,i)=>g.rotation.y=signs[i]*(.047+1.864*stroke(u,.065,.361,.811,.99)))
      flame.scale.y=.232+.768*light
      mark.position.y=249+308*flame.scale.y
    }
  }],

  truth:[143,'a married woman','A Little Gold Circle','Such a small ring for a whole family. Luckily it only had to go round one finger.',8.5,b=>{
    b.base(pink,621,477,'oval')
    const ringlet=b.rock('The wedding band',[0,522,0],m=>{
      m.at([0,-198,0],front,()=>{
        m.turn(brass,O,[[-21,174],[-21,196],[-14,202],[14,202],[21,196],[21,174],
          [17,169],[-17,169],[-21,174]],96,1,false)
        for(const r of [174,184,196])for(const y of [-21,21])m.hoop(gilt,[0,y,0],r,2.26,77)
        radial(38,(a,i)=>m.at(O,[0,a,0],()=>{
          m.tube(i%2?rose:gilt,[[-12,-16,201],[0,0,203],[12,16,201]],2.44,7)
          m.bead(i%2?rose:milk,[0,22,184],[6,3,6],13,8)
        }))
      })
      disc(m,rose,[0,-29,0],9,56)
      jewel(m,[0,0,23],34,sky)
      for(const k of signs)m.at([k*37,0,24],O,()=>jewel(m,O,13,pink))
    },62,pi)
    const cot=b.part('The family circle',[0,-29,0],cradle,ringlet)
    const toy=b.part('A very small mobile',[0,0,27],m=>{
      m.rod(rose,O,[0,-39,0],2)
      heart(m,[0,-57,0],24)
    },cot)
    return u=>{
      ringlet.rotation.z=.216*sin(tau*u)
      cot.rotation.z=-.166*sin(tau*u-.727)
      toy.rotation.z=.428*sin(4*tau*u)
    }
  }],

  newBows:[150,'she bowed to him from the bed','Formal Bows','The longbow was a little stiff at first. The ribbon showed him where to bend.',6.6,b=>{
    b.base(jade,736,461)
    const m=b.m
    const wood=b.rock('An old-fashioned bow',[-143,322,0],longbow,69,2.34)
    m.block(walnut,[161,96,8],[286,72,217],9,17)
    m.outline(brass,[161,118,8],oval(287,218,17),3)
    cushion(m,[157,148,0],274,46,212,milk)
    cushion(m,[97,191,6],124,58,183,paper)
    m.turn(teak,[197,124,0],[[0,43],[47,29],[61,37],[83,21],[137,18],[163,24]],29)
    for(const y of [181,206,263,278])m.hoop(gilt,[197,y,0],y<200?34:22,3.43)
    const silk=b.part('A bedside bow',[197,284,0],m=>{
      m.turn(jade,O,[[0,19],[21,24],[32,19],[88,13],[115,23],[131,22],[149,15]],25)
      m.bead(gilt,[0,152,0],25,22,11)
      m.at([0,147,30],O,()=>bow(m,125,pink))
      pivot(m,[0,0,25],21)
    })
    const ends=signs.map(k=>b.part(`Ribbon end ${k}`,[0,145,19],m=>ribbon(m,k),silk))
    return u=>{
      const first=stroke(u,.055,.226,.331,.502),reply=stroke(u,.342,.526,.668,.881)
      wood.rotation.z=-.579*first-.085*reply
      silk.rotation.z=.693*reply
      ends.forEach((g,i)=>g.rotation.z=-silk.rotation.z+.11*sin(3*tau*u+i*pi))
    }
  }],

  receding:[167,'as small as stars','The Small End','Wendy keeps the small end to her eye. It puts off the moment of losing them.',9.3,b=>{
    b.base(ink,736,471,'cushion')
    const m=b.m
    for(const [x,z] of [[-301,112],[-93,121],[-183,-123]]) {
      m.turn(brass,[x,60,z],[[0,23],[10,24],[15,16],[24,12]],18)
      m.rod(teak,[x,80,z],[-183,210,0],13,9,14)
    }
    m.turn(blueSteel,[-183,196,0],[[0,38],[14,46],[26,18],[46,17]],26)
    const lens=b.part('Watching at the window',[-183,236,0],telescope)
    const draw=b.part('The long draw',O,m=>m.at(O,[0,0,-pi/2],()=>{
      m.turn(brass,O,[[0,36],[111,38],[125,43],[137,52],[146,50],[153,45]],34)
      for(const y of [25,76,98,119,140])m.hoop(rose,[0,y,0],y<120?38:51,2.3)
      m.disc(sky,[0,154,0],43,4,37)
      m.hoop(gilt,[0,156,0],44,3,42)
    }),lens)
    const skyward=b.rack('The diminishing distance',[185,376,-25],m=>{
      disc(m,blueSteel,[0,0,13],7,35)
      pivot(m,[0,0,28],9)
    },'y',100,35)
    const pair=signs.map(k=>{
      const beam=b.part(`A line of flight ${k}`,[0,0,25],m=>m.rod(blueSteel,O,[83*k,18*k,0],3),skyward)
      const light=b.part(k>0?'Jane':'Her companion',[0,0,25],m=>star(m,O,k>0?64:75,k>0?pink:lemon,7),skyward)
      return {beam,light,k}
    })
    return u=>{
      const far=stroke(u,.058,.635,.799,.983)
      skyward.position.y=276+200*far
      lens.rotation.z=atan2(skyward.position.y-236,368)
      draw.position.x=25+91*far
      for(const {beam,light,k} of pair) {
        const a=1-.768*far
        beam.scale.set(a,a,1)
        light.position.set(83*k*a,18*k*a,25)
        light.scale.setScalar(1-.849*far)
        light.rotation.z=k*tau*far
      }
    }
  }],

  again:[168,'When Margaret grows up','Overleaf','Turn over the last page. Somebody’s daughter has begun the first.',12.6,b=>{
    b.base(cherry,578,499,'oval')
    const stand=b.table('The generations',[0,211,0],m=>{
      m.turn(walnut,O,[[-34,64],[-27,139],[-17,161],[-9,166],[7,159],[14,131]],53)
      for(const [r,h] of [[157,-18],[165,-7],[157,8]])m.hoop(gilt,[0,h,0],r,3,52)
      m.turn(teak,O,[[0,44],[38,35],[216,28],[232,40],[282,28],[312,13],[349,8]],33)
      radial(3,(a,i)=>m.at([90*sin(a),112,90*cos(a)],[0,a,0],()=>{
        m.rod(rose,[0,0,-84],[0,0,0],13)
        volume(m,i)
      }))
      m.turn(damson,O,[[212,95],[218,144],[224,155],[231,153],[238,114],[259,73],[284,30]],46)
      for(const [r,h] of [[155,225],[112,239],[75,260]])m.hoop(brass,[0,h,0],r,3,45)
      radial(9,a=>m.at([0,242,0],[0,a,0],()=>{
        m.tube(gilt,[[0,-12,152],[0,10,95],[0,44,20]],2.64,7,17)
        m.at([0,5,95],[-.65,0,0],()=>petal(m,leaf,76,17,-15))
      }))
      for(const k of signs)m.at([0,340,0],[0,k<0?pi:0,0],()=>blossom(m,[0,0,8],pink,53,9))
    },78,.25)
    const pages=['Wendy','Jane','Margaret'].map((name,i)=>{
      const a=i*tau/3
      return b.part(name,[143*sin(a),112,143*cos(a)],m=>m.at([55,0,0],O,()=>{
        const rim=oval(101,173,6)
        plate(m,milk,0,4,rim)
        for(const z of [-2,2])wire(m,gilt,z,rim,1.5)
        for(const k of signs)for(const y of [-60,60])m.bead(rose,[35*k,y,2],3.7)
        if(i===0)heart(m,[0,0,7],34)
        if(i===1)star(m,[0,0,6],37,lemon)
        if(i===2)blossom(m,[0,0,4],pink,36)
      }),stand)
    })
    return u=>{
      const step=u*3
      stand.rotation.y=-tau*(Math.floor(step)+ease(cycle(step),.647,1))/3
      pages.forEach((g,i)=>{
        const turn=stroke(3*cycle(u-i/3),.071,.318,.558,.788)
        g.rotation.y=i*tau/3-pi*(1-turn)
      })
    }
  }],
} satisfies Drawer
