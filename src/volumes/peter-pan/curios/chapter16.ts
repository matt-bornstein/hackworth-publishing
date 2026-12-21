import {
  O, atan2, bezel, blueSteel, boxwood, brass, cherry, coral, cos, cycle, damson, disc, ease, ebony,
  front, gilt, ink, jade, jewel, lemon, lilac, milk, nickel, oval, paper, pi, pink, plate,
  plum, post, radial, ring, rose, sea, sequence, signs, sin, sky, stroke, tau, teak,
  walnut, wave, wire, type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { blossom, bow, clock, heart, nurse, pointer, scroll, star, wavelet } from './notions'
import { cushion, drop, hinge, pivot, quill } from './spring-parts'

function hand(m:Workshop,k:number,p:Paint) {
  m.turn(p,O,[[-14,19],[-11,22],[6,21],[13,24],[16,23]],23,.64)
  for(const y of [-8,8,12])m.outline(gilt,[0,y,0],ring(y<0?22:23,24,y<0?14:15),1.17)
  pivot(m,[0,0,14],7)
  m.bead(boxwood,[0,31,0],[20,21,11],21,10)
  m.tube(boxwood,[[11*k,30,0],[25*k,33,2],[34*k,46,9]],[10,7,5],11,13)
  m.bead(boxwood,[34*k,46,9],5,12,6)
  for(let i=0;i<4;i++) {
    const x=k*(13.5-i*9),y=[69,75,72,63][i]
    m.tube(boxwood,[[x,39,0],[1.24*x,54,0],[1.68*x,y,7]],[5,4.7,4.33],10,11)
    m.bead(boxwood,[1.68*x,y,7],4.4,12,6)
    m.bead(rose,[1.24*x,54,4],[2.34,1,1.21])
  }
  m.tube(teak,[[-14,33,6],[0,29,10.8],[11,37,8]],.79,6,12)
}

function jacket(m:Workshop) {
  // Fold back both facings. A small strip of old lining shows inside each cuff.
  const half:XY[]=[[0,481],[38,506],[87,501],[152,478],[227,312],[166,284],
    [116,389],[97,339],[128,266],[0,266]]
  const edge=half.concat(half.slice(1,-1).reverse().map<XY>(([x,y])=>[-x,y]))
  plate(m,damson,0,18,edge)
  wire(m,rose,-9,edge,2.5)
  wire(m,gilt,10,edge,2.8)
  plate(m,paper,11,6,[[-39,496],[39,496],[0,393]])
  m.tube(brass,[[0,495,0],[0,541,0],[22,569,0],[0,594,0],[-24,570,0]],6,10,24)
  for(const k of signs) {
    const lapel:XY[]=[[0,365],[38*k,505],[97*k,489],[68*k,454],[83*k,449]]
    plate(m,cherry,13,8,lapel)
    wire(m,gilt,17,lapel,2.3)
    m.at([119*k,483,4],[0,0,-.28*k],()=>{
      m.bead(brass,O,[45,15,19],23,9)
      for(let j=-5;j<=5;j++)
        m.tube(gilt,[[j*7,0,14],[j*7, -16,21],[j*8,-34+2*cos(j*3),22]],[3.6,2.9,2.2],7,9)
    })
    m.at([189*k,318,0],[0,0,.42*k],()=>{
      m.block(sea,O,[78,46,29],4)
      for(const y of [-19,-12,16])m.rod(gilt,[-38,y,15],[38,y,15],2)
      for(let i=-1;i<=1;i++)pivot(m,[19*i,2,15],6)
    })
    for(let i=0;i<5;i++) {
      const y=292+i*27,x=k*(56+i*4)
      m.tube(brass,[[x,y+5,12],[k*21,y,12],[x*.92,y-5,12],[x,y,12]],1.81,8,16)
      m.bead(gilt,[x,y,14],[7,7,5],15,7)
    }
    for(let i=0;i<21;i++)m.rod(paper,[k*(5+i*5.8),274,10],[k*(8+i*5.8),274,10],.85)
  }
  m.at([0,473,22],O,()=>bow(m,38,ink))
}

function blade(m:Workshop,k:number) {
  const edge:XY[]=[[-8,0],[111,0],[94,7*k],[-6,16*k]]
  plate(m,nickel,0,5,edge)
  m.rod(gilt,[1,13*k,3],[102,2*k,3],1.31,.5)
  m.tube(brass,[[-3,8*k,0],[-22,-8*k,0],[-40,-23*k,0],[-53,-25*k,0]],6,10,18)
  const grip=oval(70,39,20,11).map<XY>(([x,y])=>[x-73,y-26*k])
  for(const [z,r] of [[0,5],[4,1.8]])wire(m,z?gilt:brass,z,grip,r)
}

function almanac(m:Workshop) {
  for(let i=0;i<10;i++) {
    const z=3*i-14
    m.block(i%2?milk:paper,[0,2*i-10,z],[125,124,2.8],1)
    m.block(i%2?cherry:coral,[64,2*i-56+10*i,z],[16,10,3],1)
  }
  m.block(cherry,[0,56,15],[126,27,6],1.48)
  for(let i=-2;i<=2;i++)m.at([22*i,69,0],[0,pi/2,0],()=>bezel(m,brass,O,20,2.2,22))
  wire(m,ink,17,oval(42,68,21,10).map(([x,y])=>[x+21,y-4]),5.81)
  m.tube(ink,[[-49,18,17],[-29,31,17],[-29,-38,17]],5,9)
  m.rod(ink,[-46,-38,17],[-13,-38,17],5)
}

function kennel(m:Workshop) {
  m.block(walnut,[0,90,-9],[491,60,278],9,22)
  m.outline(gilt,[0,106,-9],oval(490,277,21,7),2.9)
  const door:XY[]=[[-214,119],[-214,425],[0,562],[214,425],[214,119],[132,119],
    ...sequence<XY>(43,i=>[132*cos(i*pi/42),328+132*sin(i*pi/42)]),[-132,119]]
  plate(m,teak,0,27,door)
  wire(m,boxwood,14,door,6)
  for(const k of signs) {
    for(let j=0;j<4;j++) {
      m.block(walnut,[k*202,269,-20-j*35],[19,309,33],3)
      m.bead(brass,[k*213,382,-20-j*35],4)
    }
    for(const y of [153,254,355]) {
      m.block(cherry,[k*174,y,15],[59,57,8],2)
      pivot(m,[174*k,y,20],15)
    }
    m.at([0,566,-52],[0,0,-k*.57],()=>{
      m.block(ebony,[k*147,0,0],[302,17,234],3)
      for(let i=0;i<7;i++) {
        m.block(i%2?cherry:damson,[k*(18+43*i),11,0],[42,18,241],4)
        m.rod(rose,[k*(38+43*i),17,-119],[k*(38+43*i),17,120],3)
      }
    })
  }
  // The name plate is a bone, even after the change of tenant.
  m.rod(paper,[-47,505,20],[47,505,20],12,12,16)
  for(const k of signs)for(const j of signs)m.bead(milk,[k*46,505+9*j,20],13,16,8)
}

function album(m:Workshop) {
  m.block(jade,[0,5,-148],[548,12,303],5,14)
  m.outline(gilt,[0,10,-148],oval(538,296,17),2.31)
  for(const k of signs) {
    m.block(paper,[131*k,21,-148],[254,20,277],4,8)
    for(let j=0;j<5;j++)m.outline(j%2?milk:boxwood,[131*k,17+2*j,-148],oval(254,276,8),.81)
    m.outline(rose,[131*k,31,-148],oval(227,243,11,8),1.71)
  }
  for(let j=0;j<5;j++)m.at([0,26,-253+j*51],[0,0,pi/2],()=>m.hoop(brass,O,17,2,19))
  for(let i=0;i<7;i++)m.tube(ink,sequence(49,j=>{
    const a=j*tau/8
    return [-214+2.7*j+8*cos(a),32,-226+i*27+sin(a)*(3.7+5*cos(i+j))]
  }),1.4,6)
  m.at([-230,40,-53],[-pi/2,0,-.513],()=>quill(m,214,plum))
  // A crimped pool of vermilion sealing wax.
  const edge=sequence<XY>(84,i=>{
    const a=i*tau/84,r=88+5*sin(7*a)+3*cos(15*a)
    return [r*sin(a),r*cos(a)]
  })
  m.mould(cherry,[122,31,-148],[[0,edge],[6,edge],[10,ring(80,84)]])
  m.hoop(rose,[122,41,-148],73,3,42)
}

function fireside(m:Workshop) {
  for(const k of signs) {
    for(const z of [-63,119])m.turn(walnut,[134+k*111,60,z],[[0,16],[7,19],[22,13],[36,12],[68,22],[96,18]])
    m.turn(teak,[134+k*125,163,18],[[0,13],[22,19],[38,11],[98,14],[103,19]])
    m.tube(walnut,[[134+k*125,257,55],[134+k*125,275,24],[134+k*125,281,-36],
      [134+k*106,317,-74]],14,13,18)
    pivot(m,[134+k*125,257,66],13)
  }
  m.block(ebony,[134,155,20],[288,36,239],7,18)
  m.at([134,332,-85],O,()=>{
    const arch=oval(278,381,117,13)
    plate(m,walnut,0,39,arch)
    wire(m,gilt,20,arch,4)
    m.at([0,0,36],front,()=>cushion(m,O,249,50,336,plum))
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++) {
      m.bead(rose,[61*i,69*j,61],[5,5,3],11,6)
      for(const k of signs)m.rod(damson,[61*i,69*j,61],[61*i+30*k,69*j+34,61],1)
    }
    blossom(m,[0,195,13],pink,33,8)
  })
  cushion(m,[134,190,26],278,47,245,damson)
  cushion(m,[134,239,80],216,54,148,lilac)
  m.at([177,267,75],[-pi/2,0,.26],()=>heart(m,O,31))
}

// Indexes across the ivory keyboard. The pins really travel under the
// key tails, so the barrel plays the same tune backwards when unwound.
const tune=[0,2,4,7,5,4,2,1,0,3,5,6,4,3,2,0]
const keyX=(i:number)=>52*(i-3.5)
function barrel(m:Workshop) {
  m.at(O,[0,0,-pi/2],()=>{
    m.disc(walnut,O,73,434,48)
    m.disc(blueSteel,O,12,603,18)
    for(let j=0;j<=8;j++)m.hoop(brass,[0,(j-4)*52,0],73,2,38)
    for(const k of signs) {
      m.disc(rose,[0,218*k,0],81,9,48)
      m.hoop(gilt,[0,221*k,0],79,3,42)
    }
  })
  tune.forEach((note,i)=>m.at([keyX(note),0,0],[-tau*i/tune.length,0,0],()=>{
    m.turn(brass,O,[[71,9],[76,7],[79,4],[97,4]],11)
    m.bead(gilt,[0,97,0],6,14,8)
  }))
  m.rod(brass,[292,0,0],[292,78,0],11,8,13)
  m.rod(rose,[292,78,0],[330,78,0],6)
  m.bead(jade,[329,78,0],[21,13,13],22,9)
}

function casement(m:Workshop,width:number) {
  const rim=oval(width,379,5),inside=oval(width-41,336,7)
  plate(m,milk,0,18,rim,[inside])
  wire(m,teak,-9,rim,3)
  wire(m,gilt,10,inside,2.41)
  m.block(boxwood,O,[10,340,12],2)
  for(const y of [-43,90,145]) {
    m.block(y===145?walnut:boxwood,[0,y,0],[width-37,y===145?34:10,13],1.6)
    m.rod(gilt,[-width*.47,y,6],[width*.47,y,6],1.72)
  }
}

// A real tunnel through each keeper, with the bolt centre 48 mm forward.
function keeper(m:Workshop,x:number) {
  m.at([x,447,48],[0,pi/2,0],()=>{
    const outer=oval(35,37,9)
    plate(m,rose,0,17,outer,[ring(9,24)])
    for(const k of signs)wire(m,gilt,k*8,outer,1.4)
    m.block(brass,[27,0,0],[34,33,18],3)
    pivot(m,[-11,11,9],4)
  })
}

function bed(m:Workshop) {
  m.block(teak,[0,7,0],[335,30,190],6,14)
  m.outline(brass,[0,14,0],oval(335,190,16),3)
  for(const k of signs) {
    const h=k<0?206:116
    for(const j of signs) {
      m.turn(brass,[155*k,4,83*j],[[0,11],[21,13],[37,7],[h-23,8],[h-14,12],[h,8]],18)
      m.bead(gilt,[155*k,h+8,83*j],14,16,8)
    }
    for(const y of [38,h-17])m.rod(rose,[155*k,y,-82],[155*k,y,82],6)
    for(let j=-2;j<=2;j++) {
      m.rod(brass,[155*k,37,j*28],[155*k,h-17,j*28],3)
      m.bead(j%2?sea:jade,[155*k,h-38,j*28],7,12,7)
    }
  }
  cushion(m,[0,47,0],304,56,171,milk)
  m.at([-91,98,0],[0,0,-.23],()=>cushion(m,O,103,65,156,paper))
  cushion(m,[48,85,0],196,42,169,sky)
  m.block(sea,[48,45,91],[198,76,12],4)
  for(let j=-2;j<=2;j++)m.at([48+j*36,47,99],O,()=>{
    m.block(j%2?jade:sky,O,[34,42,4],1)
    m.bead(j%2?milk:lemon,[0,0,3],[8,8,3],14,8)
    for(const k of signs)m.rod(boxwood,[-17,k*25,1],[17,k*25,1],1)
  })
}

function slipper(m:Workshop,p:Paint) {
  const sole=sequence<XY>(40,i=>{
    const a=tau*i/40
    return [(27+5*cos(a))*sin(a),68*cos(a)]
  })
  m.mould(walnut,O,[[0,sole],[8,sole]])
  m.outline(rose,[0,5,0],sole,1.9,7)
  m.bead(paper,[0,11,-18],[22,6,45],19,9)
  m.bead(p,[0,19,27],[30,19,41],25,11)
  m.tube(p,sequence(31,i=>{
    const a=pi*.456+pi*1.088*i/30
    return [24*sin(a),15+3*cos(a),59*cos(a)]
  }),5,8)
  m.tube(gilt,[[-26,19,8],[-17,30,4],[0,33,3],[17,30,4],[26,19,8]],1.52,6,17)
  m.bead(milk,[0,38,32],11,12,8)
  for(let j=0;j<9;j++)m.bead(paper,[10*sin(tau*j/9),40,32+10*cos(tau*j/9)],4)
}

function cover(k:number) {
  return sequence<XY>(49,i=>{
    const a=pi*i/48
    return [k*222*(.95*sin(a)**3+.05*sin(a)),13*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))]
  })
}

export const chapter16={
  captain:[2,'piped all hands','A Handy Crew','The wheel sent eight hands up on deck. There is now nobody to steer.',5.6,b=>{
    b.base(sea,728,482,'boat')
    const wheel=b.rock('The nautical roll',[0,346,7],m=>{
      for(const r of [141,152,161])bezel(m,r===152?teak:brass,O,r,r===152?11:3,72)
      disc(m,walnut,O,49,42,42)
      bezel(m,gilt,[0,0,21],44,3)
      star(m,[0,0,24],35,sky,8)
      radial(8,a=>m.at(O,[0,0,a],()=>{
        m.turn(walnut,O,[[42,14],[51,17],[60,13],[71,11],[88,15],[115,9],
          [132,11],[143,17],[151,12],[183,11]],15)
        for(const y of [60,127,137,167])m.hoop(gilt,[0,y,0],y===137?15:12,2.1,16)
        disc(m,blueSteel,[0,179,12],6,41)
        pivot(m,[0,153,10],7)
      }))
    },89,pi)
    const crew=sequence(8,i=>{
      const a=tau*i/8
      return b.part(`Able hand ${i+1}`,[-179*sin(a),179*cos(a),30],
        m=>hand(m,i%2?1:-1,i%2?cherry:jade),wheel)
    })
    for(let i=0;i<2;i++)wavelet(b.m,[0,60,73+i*54],526-i*97,101-28*i,i?sea:sky)
    return u=>{
      wheel.rotation.z=.326*sin(tau*u)
      crew.forEach((g,i)=>{
        const a=tau*i/8
        g.rotation.z=a+.49*sin(2*tau*u-a)*stroke(cycle(u-i/16),0,.18,.47,.65)
      })
    }
  }],

  suit:[4,'Hook’s wickedest garments','An Altered Character','Wendy took a little off the coat. There was no way of taking the wickedness out of the lining.',7.7,b=>{
    b.base(damson,746,444)
    const m=b.m
    for(const k of signs) {
      post(m,[k*264,568,-12],17,teak)
      for(let i=0;i<21;i++)m.rod(gilt,[264*k,181+i*15,3],[k*(i%5?255:249),181+i*15,3],1.1)
      m.rod(blueSteel,[94*k,143,-18],[94*k,371,-18],5)
      m.rod(rose,[94*k,355,-18],[94*k,355,0],6)
    }
    m.rod(brass,[-265,568,-12],[265,568,-12],8)
    jacket(m)
    const hem=b.part('The telltale lining',[0,255,0],m=>{
      const edge:XY[]=[[-128,0],[-145,-68],[-14,-56],[0,-23],[14,-56],[145,-68],[128,0]]
      plate(m,cherry,0,19,edge)
      wire(m,gilt,10,edge,2.6)
      for(const k of signs) {
        m.block(brass,[k*94,-33,-14],[19,45,12],4)
        m.at([74*k,-27,13],O,()=>{
          m.tube(nickel,[[-18,17,0],[-19,-7,0],[-6,-17,0],[11,-13,0],[16,4,0]],[5,5,4,3,.52],9,21)
          pivot(m,[-18,17,0],7)
        })
      }
    })
    // Each closure takes one basting stitch, 71 mm along the blades.
    // Only the sixth snip releases the hem.
    const start=-220,pitch=43,snips=6,travel=pitch*snips/2
    const threads=sequence(snips,i=>b.part(`Basting ${i+1}`,[start+pitch*(i+1)+71,270,10],m=>{
      m.tube(paper,[[0,0,0],[0,-4,15],[0,-10,17],[0,-16,15],[0,-20,0]],1.54,8,16)
    }))
    const carriage=b.rack('The tailor’s rule',[start+travel,139,46],m=>{
      m.turn(brass,O,[[0,9],[14,14],[28,7],[91,6],[105,12],[120,9]])
      disc(m,blueSteel,[0,121,-12],6,48)
      pivot(m,[0,121,13],12)
    },'x',travel,36)
    const blades=signs.map(k=>b.part(`Shears ${k}`,[0,121,-19+3*k],m=>blade(m,k),carriage))
    return u=>{
      const cut=stroke(u,.043,.602,.719,.975)
      carriage.position.x=start+2*travel*cut
      blades.forEach((g,i)=>g.rotation.z=signs[i]*.24*wave(snips*cut)*(1-stroke(u,.602,.704,.98,1)))
      threads.forEach((g,i)=>{
        const loose=u<.602?ease(snips*cut,i+.914,i+1):1-ease(u,.967,1)
        g.scale.y=g.scale.z=1-.91*loose
      })
      hem.position.y=255-37*stroke(u,.602,.684,.88,.964)
    }
  }],

  waiting:[9,'ten minutes of delight','Mrs Darling’s Weights','Ten days of her own in one pan. Ten minutes of theirs in the other. Mind your toes.',8.4,b=>{
    b.base(plum,715,472,'cushion')
    const beam=b.rock('A very unfair balance',[0,403,-20],m=>{
      for(const k of signs) {
        m.tube(brass,[[0,0,0],[68*k,26,0],[129*k,32,0],[186*k,0,0]],[13,9,6,10],11,23)
        m.rod(rose,O,[186*k,0,0],7,5)
        m.tube(gilt,[[0,0,0],[18*k,62,0],[0,121,0]],3,8,18)
        scroll(m,[55*k,0,0],[101*k,22,0])
        disc(m,blueSteel,[186*k,0,18],8,44)
      }
      pivot(m,[0,0,11],22)
      heart(m,[0,125,0],27,cherry)
    },81,.42)
    const pans=signs.map(k=>b.part(k<0?'Ten days':'Ten minutes',[186*k,0,35],m=>{
      pivot(m,O,12)
      for(const j of signs)for(const z of signs)
        m.tube(brass,[[0,0,0],[j*91,-72,z*26],[j*96,-176,z*31],[j*86,-211,z*32]],3,8,21)
      m.turn(k<0?sea:cherry,[0,-220,0],[[-17,28],[-13,82],[-1,113],[10,119],[12,113],[2,93]],38,.51)
      m.outline(gilt,[0,-210,0],ring(117,39,60),3.9)
      if(k<0)m.at([0,-143,0],O,()=>almanac(m))
      else clock(m,[0,-142,0],78)
    },beam))
    const hand=b.part('Just a minute',[0,-142,21],m=>pointer(m,64,cherry),pans[1])
    return u=>{
      let minutes=0
      for(let i=0;i<10;i++)minutes+=stroke(u,.042+i*.051,.07+i*.051,.765,.983)
      hand.rotation.z=-tau*minutes/60
      beam.rotation.z=.227-.0454*minutes
      for(const g of pans)g.rotation.z=-beam.rotation.z
    }
  }],

  kennel:[13,'take his baldness off','A Spare Parting','Lift off the baldness very carefully. There is a small boy underneath.',6.8,b=>{
    b.base(jade,636,482)
    const m=b.m
    kennel(m)
    m.at([0,231,117],O,()=>{
      m.bead(boxwood,O,[87,94,75],38,23)
      m.bead(teak,[0,-6,76],[17,23,19],21,13)
      for(const k of signs) {
        m.bead(teak,[k*86,2,0],[14,22,12],18,9)
        m.bead(milk,[k*34,14,66],[18,14,8],23,12)
        jewel(m,[k*34,19,72],8,ink)
        m.tube(ebony,[[4*k,-26,71],[26*k,-23,70],[52*k,-29,58],[65*k,-20,51]],[6,12,5,1],9,20)
      }
      m.tube(cherry,[[-19,-44,62],[0,-49,63],[16,-43,63]],2,7,12)
      m.at([0,-89,48],O,()=>bow(m,46,cherry))
    })
    const glasses=b.part('Two round spectacles',[0,245,195],m=>{
      for(const k of signs) {
        bezel(m,brass,[34*k,0,0],25,3)
        m.rod(gilt,[58*k,0,0],[86*k,0,-74],2.3)
      }
      m.tube(brass,[[-11,4,0],[0,10,9],[11,4,0]],2.6,8,9)
    })
    const hair=b.part('A schoolboy’s curls',[0,289,117],m=>{
      m.bead(walnut,[0,14,0],[74,26,62],30,12)
      for(let i=-3;i<=3;i++)m.at([i*19,7,23*cos(.46*i)],[0,0,-.05*i],()=>{
        const h=76-3*i*i
        m.tube(i%2?teak:walnut,[[0,0,-30],[0,h*.68,-22],[0,h,3],[2,h-7,24],[0,h*.51,18]],
          [16,15,13,10,2],10,28)
        m.tube(boxwood,[[0,5,-45],[0,h+7,-18],[1,h+10,16],[0,h-7,33]],1.32,6,19)
      })
    })
    const pate=b.rack('Removable dignity',[11,347,117],m=>m.at([-11,-9,0],O,()=>{
      m.turn(boxwood,O,[[0,99],[22,95],[43,83],[61,65],[78,38],[83,0]],42,.9,false)
      m.turn(rose,O,[[79,0],[73,36],[57,62],[40,80],[19,92],[0,95]],42,.9,false)
      m.outline(gilt,O,ring(98,44,88),3.7)
      for(const k of signs)for(let i=0;i<8;i++)
        m.tube(walnut,[[96*k,8,i*6-25],[93*k,22,i*6-25],[82*k,41,i*6-18]],2.32,7,10)
    }),'y',67,41,-175)
    return u=>{
      const lift=stroke(u,.093,.357,.728,.917)
      pate.position.y=280+134*lift
      hair.scale.y=.32+.68*stroke(u,.263,.42,.697,.807)
      glasses.rotation.z=.154*lift*sin(4*tau*u)
    }
  }],

  cheers:[18,'get his autograph','His Own Fair Paw','They asked for a specimen of his hand. George felt obliged to give them a paw.',6.9,b=>{
    b.base(cherry,684,492)
    for(const k of signs) {
      b.m.block(walnut,[k*225,77,-8],[41,34,337],5)
      b.m.at([k*225,94,158],[0,0,pi/2],()=>hinge(b.m,O,64,9))
    }
    const book=b.part('The autograph album',[0,94,158],album)
    const seal=b.part('The signature',[122,29,-148],m=>{
      m.bead(gilt,[0,0,11],[34,6,25],24,9)
      for(const k of signs)for(const i of [0,1])
        m.bead(gilt,[k*(16+28*i),0,-35+18*i],[12,6,17],18,8)
    },book)
    const press=b.slide('The public seal',[122,377,10],m=>{
      m.turn(rose,O,[[-147,70],[-137,70],[-133,68],[-128,47],[-120,39],[-116,28],[-98,26]],42)
      m.turn(ebony,O,[[-103,25],[-94,34],[-83,38],[-66,26],[-27,21],[4,27],[43,50],[76,62],
        [93,56],[112,37],[118,8]],41)
      m.flutes(blueSteel,O,19,[[5,29,0],[43,55,7],[76,66,6],[94,57,0]],.37)
      for(const [y,r] of [[-137,70],[-128,48],[-84,38],[2,28],[93,57],[117,17]])
        m.hoop(gilt,[0,y,0],r,2.8,33)
      m.bead(cherry,[0,121,0],[16,9,16],18,10)
    },'y',95,pi,-161)
    return u=>{
      press(pi/2+pi*stroke(u,.035,.293,.372,.603))
      seal.position.y=29+12*stroke(u,.428,.477,.972,1)
      book.rotation.x=.56*stroke(u,.594,.729,.844,.98)
    }
  }],

  dream:[22,'put her paw gently','The Best Answer','Nana had no words at all. She put the right one on Mrs Darling’s knee.',8.8,b=>{
    b.base(damson,709,469,'cushion')
    const m=b.m
    fireside(m)
    m.turn(ebony,[-181,60,7],[[0,77],[38,92],[111,74],[192,89],[263,53],[314,47]],34,.96)
    for(let i=-5;i<=5;i++)m.tube(i%2?walnut:ebony,[[-181+i*10,314,47],
      [-181+i*14,254,77],[-181+i*12,197,74],[-181+i*13,134,91]],[10,13,11,1],9,19)
    m.hoop(cherry,[-181,319,7],57,9,34)
    const face=b.part('The listening ear',[-189,409,5],m=>nurse(m,93))
    const paw=b.rock('A paw on her knee',[-159,290,111],m=>{
      m.tube(ebony,[[0,0,-56],[0,0,0],[41,3,10],[113,0,8],[196,0,0],[237,0,0]],
        [39,37,36,31,21,18],18,32)
      pivot(m,[0,0,36],13)
      m.bead(ebony,[236,0,0],[46,24,36],32,16)
      for(let i=-1;i<=1;i++) {
        m.bead(walnut,[264-7*i*i,-4,20*i],[23,16,13],18,9)
        m.tube(ebony,[[193,17,i*11],[236,22-i*i*6,i*18],[270-8*i*i,11,i*19]],5,7,14)
      }
    },75,pi,-162)
    return u=>{
      const touch=stroke(u,.236,.524,.803,.982)
      paw.rotation.z=.413*(1-touch)+.072*stroke(u,.108,.22,.24,.376)
      face.rotation.set(.21+.213*touch,.747,-.23*stroke(u,.012,.163,.702,.94))
    }
  }],

  punishment:[33,'nursery piano','A Little Air','George asked for an air and got two. The one from the window was in quite a different key.',8.2,b=>{
    b.base(ink,727,498)
    const m=b.m
    for(const k of signs) {
      post(m,[k*253,193,0],22,walnut)
      m.block(teak,[k*251,348,-4],[39,308,64],6)
      m.tube(walnut,[[k*249,235,-3],[k*249,249,91],[k*249,296,133],
        [k*249,293,178],[k*249,257,177]],15,13,24)
      m.at([k*249,289,174],[0,k*pi/2,0],()=>pivot(m,O,16))
    }
    m.block(teak,[0,356,-28],[513,32,39],4)
    m.block(walnut,[0,439,-31],[508,141,37],8)
    m.block(ebony,[0,516,-31],[583,25,104],6,15)
    m.outline(gilt,[0,517,-31],oval(584,105,14),3)
    // A draught in chased wire behind the music desk.
    for(const k of signs)for(let i=0;i<3;i++)m.at([k*66,399+30*i,-7],[0,k<0?pi:0,0],()=>{
      m.tube(i%2?rose:gilt,[[0,0,0],[47,17,0],[97,0,0],[141,8,0],[141,27,0],[125,21,0]],3,7,23)
    })
    m.at([0,439,-9],O,()=>blossom(m,O,sky,54,9))
    m.rod(brass,[-254,294,104],[254,294,104],6)
    for(const i of [0,1,3,4,5]) {
      m.block(ebony,[keyX(i)+26,345,44],[23,26,148],3)
      m.rod(gilt,[keyX(i)+20,345,118],[keyX(i)+32,345,118],1.4)
    }
    const roll=b.part('A barrel of breezes',[0,193,0],barrel)
    const keys=sequence(8,i=>b.part(`Ivory ${i+1}`,[keyX(i),294,104],m=>{
      m.block(boxwood,[0,0,-25],[49,16,277],2)
      m.block(milk,[0,10,-28],[50,6,279],2)
      m.rod(gilt,[-24,3,113],[24,3,113],1.42)
    }))
    return u=>{
      roll.rotation.x=tau*u
      for(const g of keys)g.rotation.x=0
      // Tangent from the pivot to a round pin, allowing for the 8 mm
      // half-thickness of the key. A longer pin would give a deeper note.
      tune.forEach((note,i)=>{
        const a=tau*(u-i/tune.length),y=97*cos(a)-101,z=97*sin(a)-104
        if(y>=-14)keys[note].rotation.x=Math.max(keys[note].rotation.x,atan2(y,-z)+Math.asin(14/Math.hypot(y,z)))
      })
    }
  }],

  unbar:[49,'unbarred the window','Two Small Locksmiths','The bolt was proof against burglars. Nobody had tried it against two tears.',8.7,b=>{
    b.base(sea,742,469)
    const m=b.m
    for(const x of [-238,176]) {
      m.block(walnut,[x,291,0],[43,458,60],6)
      m.rod(brass,[x,135,30],[x,476,30],4)
    }
    for(const y of [84,521])m.block(teak,[-31,y,0],[487,48,123],6,12)
    m.at([79,302,0],O,()=>casement(m,148))
    for(const y of [166,425])hinge(m,[-213,y,14],80)
    for(const x of [34,104])keeper(m,x)
    const pane=b.part('The unfastened casement',[-213,302,14],m=>m.at([0,-302,-14],O,()=>{
      m.at([108,302,0],O,()=>casement(m,210))
      keeper(m,189)
    }))
    const bolt=b.part('The bar',[0,447,48],m=>{
      m.rod(blueSteel,[-51,0,0],[121,0,0],8,8,16)
      m.bead(brass,[124,0,0],11,16,9)
      m.bead(brass,[-51,0,0],8,13,8)
    })
    // Both straight runs and the quadrant on the drum form one length of
    // cord. The two drops gain exactly what the bolt takes up.
    const drum=b.rock('Quarter turn',[239,390,48],m=>{
      disc(m,walnut,O,55,21,42)
      for(const z of [-11,11])bezel(m,gilt,[0,0,z],56,3)
      radial(6,a=>m.at(O,[0,0,a],()=>m.bead(jade,[0,34,12],[8,15,3],13,8)))
      pivot(m,[0,0,15],14)
    },61,.97)
    m.tube(paper,sequence(24,i=>[239+57*sin(i*pi/46),390+57*cos(i*pi/46),48]),2,7)
    const pull=b.part('Bolt cord',[239,447,48],m=>m.rod(paper,O,[-115,0,0],2))
    const fall=b.part('Sash cord',[296,390,48],m=>m.rod(paper,O,[0,-69,0],2))
    const tears=b.part('The unexpected weight',[296,321,48],m=>{
      m.tube(brass,[[-32,-24,0],[-19,-12,0],[0,0,0],[19,-12,0],[32,-24,0]],4,9,17)
      pivot(m,O,10)
      for(const k of signs)drop(m,[k*32,-24,0],109,27,sky)
    })
    return u=>{
      const d=77*stroke(u,.103,.367,.84,.978)
      bolt.position.x=d
      tears.position.y=321-d
      drum.rotation.z=-d/57
      pull.scale.x=(115-d)/115
      fall.scale.y=(69+d)/69
      pane.rotation.y=-1.32*stroke(u,.38,.561,.655,.824)
    }
  }],

  familiar:[52,'your old bed','An Old Acquaintance','Michael was not sure he knew his bed. His bed knew him a mile off.',6.3,b=>{
    b.base(sky,693,458,'cushion')
    const frame=b.rack('The approaching bed',[0,205,0],bed,'x',80,39)
    const legs=signs.flatMap(k=>signs.map(j=>{
      const at:P=[155*k,0,83*j]
      const shin=b.part(`Bedpost ${k},${j}`,at,m=>{
        m.turn(brass,O,[[-123,7],[-111,11],[-90,7],[-35,11],[-20,9],[0,14]],18)
        for(const y of [-108,-38,-19])m.hoop(gilt,[0,y,0],11,2,18)
      },frame)
      const boot=b.part(`Brass toe ${k},${j}`,O,m=>{
        m.block(ebony,[12,-18,0],[72,8,38],3,14)
        m.bead(jade,[12,-7,0],[35,12,18],19,9)
        m.bead(brass,[32,-7,0],[15,12,17],18,8)
        pivot(m,[0,0,16],9)
      },frame)
      return {at,shin,boot,pair:k*j}
    }))
    return u=>{
      // Each diagonal pair remains planted throughout the other pair’s
      // step. The frame advances by exactly half a stride at each exchange.
      const t=8*u,i=Math.floor(t),a=i+wave(cycle(t)/2)
      frame.position.x=-80+40*(t<4?a:8-a)
      for(const {at,shin,boot,pair} of legs) {
        const x=pair*20*cos(pi*t)
        const up=pair===(t<4?-1:1)*(i%2?-1:1)
        const h=123-(up?31*sin(pi*t)**2:0)
        shin.rotation.z=atan2(x,h)
        shin.scale.y=Math.hypot(x,h)/123
        boot.position.set(at[0]+x,-h,at[2])
      }
    }
  }],

  surprisePlan:[71,'slip into our beds','Six Small Witnesses','Three beds can keep a secret. Six slippers have to be bribed not to squeak.',8.1,b=>{
    b.base(jade,745,495)
    const m=b.m
    m.block(walnut,[0,70,26],[654,20,312],5)
    m.block(plum,[0,75,143],[612,10,288],3)
    for(const k of signs) {
      post(m,[326*k,395,84],16,teak)
      m.bead(gilt,[326*k,430,84],22,24,12)
      m.rod(brass,[k*326,115,112],[k*326,344,112],6)
    }
    m.block(teak,[0,314,10],[658,28,209],5)
    for(const x of [-202,0,202]) {
      cushion(m,[x,356,21],196,57,200,milk)
      cushion(m,[x,401,-29],162,43,88,paper)
    }
    const pairs=[cherry,sea,lemon].flatMap((p,i)=>signs.map(k=>
      b.part(`Slipper ${i+1},${k}`,[202*(i-1)+k*38,80,213],m=>slipper(m,p))))
    const hem=b.slide('The dust ruffle',[0,169,113],m=>{
      m.rod(brass,[-328,0,0],[328,0,0],5)
      for(let i=-6;i<=6;i++)m.bead(gilt,[i*48,0,0],7)
    },'y',56,pi,-166)
    const cloth=b.part('Three scallops',[0,305,113],m=>{
      const edge=(u:number,t:number,z:number):P=>[(u-.5)*618,-(182+12*sin(3*pi*u)**2)*t,z+8*sin(42*pi*u)]
      for(const k of signs)m.patch(k>0?sea:sky,168,7,(u,v)=>[...edge(u,v,k*1.1),.91+.09*cos(u*42*pi),u*618,v*186],false,k>0)
      for(const t of [.19,.87,1])m.tube(t===1?brass:paper,sequence(169,i=>edge(i/168,t,1)),2.7,6)
      for(const x of [-206,0,206])blossom(m,[x,-95,9],pink,45)
    })
    return u=>{
      const open=stroke(u,.03,.169,.528,.612)+stroke(u,.662,.747,.941,.995)
      const y=hem(pi*(open-.5))
      cloth.scale.y=(305-y)/185
      pairs.forEach((g,i)=>{
        const step=stroke(u,.174+i*.044,.29+i*.044,.752+i*.015,.86+i*.015)
        g.position.z=213-199*step
        g.rotation.y=(i%2?1:-1)*.11*sin(tau*step)
      })
    }
  }],

  embrace:[80,'went round Wendy and John and Michael','Room for Three','It was sold as a locket for one. The jeweller had measured it with the arms shut.',10.2,b=>{
    b.base(cherry,652,490,'oval')
    const m=b.m
    const rim=cover(1).concat(cover(-1).reverse().slice(1,-1))
    m.at([0,336,-12],O,()=>{
      plate(m,plum,0,27,rim)
      wire(m,gilt,14,rim,5)
      wire(m,rose,-14,rim,4)
      for(const k of signs)m.rod(brass,[0,65,-9],[k*62,112,-9],9)
      bezel(m,brass,[0,186,-9],96,9,55)
      bezel(m,gilt,[0,186,0],96,3,55)
    })
    const lids=signs.map(k=>{
      post(m,[220*k,388,-23],14,walnut)
      disc(m,brass,[220*k,388,18],11,91)
      hinge(m,[220*k,388,58],85,10)
      return b.part(`An arm ${k}`,[220*k,388,58],m=>m.at([-216*k,-52,0],O,()=>{
        const edge=cover(k)
        plate(m,cherry,0,16,edge)
        for(const z of [-8,8])wire(m,gilt,z,edge,4)
        for(const [j,[x,y]] of edge.entries())if(j%2===1) {
          for(const z of [-9,9])m.bead(j%4===1?gilt:rose,[x*.933,y*.933,z],4.41,11,6)
        }
        for(let i=0;i<4;i++) {
          const x=(141-i*29)*k,y=74-i*48
          m.tube(gilt,[[k*10,-117,10],[x*.43,y-35,10],[x,y,10]],[3,2,1.3],7,17)
          blossom(m,[x,y,11],i%2?pink:paper,32-i*3,6)
        }
      }))
    })
    const calls=[pink,sky,lemon].map((p,i)=>b.part(`Mother! ${i+1}`,[[-107,107,0][i],0,24],m=>{
      disc(m,brass,[0,0,-13],9,27)
      heart(m,O,64,p)
    }))
    const clasp=b.rock('The little catch',[0,108,82],m=>{
      m.turn(rose,O,[[0,12],[19,9],[29,7],[49,13]],16)
      pivot(m,[0,0,12],14)
      jewel(m,[0,54,0],23,cherry)
    },39,pi,-121)
    return u=>{
      calls.forEach((g,i)=>g.position.y=(i===2?221:319)+61*stroke(u,.049+.133*i,.153+.133*i,.782,.905))
      const close=stroke(u,.465,.654,.837,.99)
      lids.forEach((g,i)=>g.rotation.y=signs[i]*1.258*(1-close))
      clasp.rotation.z=-1.17*(1-stroke(u,.66,.716,.768,.829))
    }
  }],
} satisfies Drawer
