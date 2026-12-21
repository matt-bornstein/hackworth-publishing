import {
  O, atan2, bezel, blueSteel, brass, cherry, coral, cos, damson, disc, ease, ebony,
  front, gilt, ink, jade, jewel, leaf, lemon, lilac, milk, nickel, oval, paper, pi, pink, plate,
  plum, post, radial, ring, rose, screw, sea, sequence, signs, sin, sky, stroke, tau, teak,
  umber, walnut, wave, wire, type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import {
  acorn, blossom, bobbin, bow, clock, hat, heart, petal, pointer, shoe, spoked, star, thimble,
} from './notions'
import { flyingLessons } from './flying-lessons'

function pitcher(m:Workshop) {
  // Throw both sides on the wheel. Pull the spout *after* turning: the
  // decoration follows the clay, and the lip has a rolled gilt edge.
  const profile:XY[]=[[0,113],[6,132],[19,134],[23,109],[31,94],[56,143],[77,157],[111,166],
    [137,166],[169,151],[189,131],[215,98],[234,92],[246,101],[260,115],[265,111],[259,104],
    [247,92],[236,82],[216,86],[191,112],[163,135],[127,154],[109,155],[80,147],[45,105],[31,68]]
  const wall=(u:number,j:number):P=>{
    const [h,r]=profile[j],a=u*tau
    const pull=Math.max(0,-sin(a))**15*ease(h,219,267)
    return [r*sin(a)-74*pull,h+29*pull,r*cos(a)]
  }
  m.at([0,60,10],O,()=>{
    m.patch(sky,70,profile.length-1,(u,_v,_i,j)=>[...wall(u,j),j>16?.68:1,1050*u,profile[j][0]],true)
    m.disc(jade,[0,30,0],68,4,36)
    for(const j of [2,5,10,13,15])
      m.tube(gilt,sequence(70,i=>wall(i/70,j)),j===15?4:2.5,8,0,true)
    m.tube(sea,[[94,225,0],[181,239,0],[234,221,0],[250,178,0],[214,126,0],[147,80,0]],
      [26,13,15,13,12,21],18,38)
    m.tube(brass,[[105,225,18],[181,239,13],[234,221,15],[250,178,13],[214,126,12],[147,80,16]],
      2.7,8,37)
    radial(16,(a,i)=>m.at(O,[0,a,0],()=>{
      m.tube(jade,[[0,57,142],[15,105,165],[0,142,164],[-13,174,145],[0,211,98]],3,7,21)
      m.at([0,113,165],O,()=>blossom(m,O,i%3?paper:pink,19,5))
    }))
  })
}

// Actual open mouth: the moving clapper can be seen from underneath.
function bell(m:Workshop,p:Paint,r:number) {
  m.turn(p,O,[[-r,r],[-.95*r,r*1.03],[-.87*r,r*.99],[-.69*r,r*.78],[-.45*r,r*.67],
    [.16*r,.62*r],[.45*r,.55*r],[.59*r,.41*r],[.7*r,.21*r],[.71*r,.16*r],
    [.5*r,.19*r],[.36*r,.38*r],[-.37*r,.52*r],[-.73*r,.69*r],[-r,.91*r]],38,1,false)
  for(const [y,q] of [[-.98,1.01],[-.85,.966],[-.43,.656],[.416,.563]])
    m.hoop(gilt,[0,y*r,0],q*r,r*.042,36,7)
  bezel(m,rose,[0,.84*r,0],.205*r,.069*r,21)
  radial(8,a=>m.at(O,[0,a,0],()=>jewel(m,[0,0,r*.628],r*.108,sea)))
}

function signpost(m:Workshop,p:Paint,n:number) {
  const panel:XY[]=[[-31,-29],[146,-29],[181,0],[146,29],[-31,29]]
  plate(m,p,0,15,panel)
  for(const k of signs) {
    wire(m,gilt,k*8,panel,2.4)
    for(let i=0;i<n;i++)m.at([87+31*(i-(n-1)/2),0,k*8],[0,k<0?pi:0,0],()=>star(m,O,18))
  }
  disc(m,brass,O,16,28)
  screw(m,[0,0,15],9)
}

function hoop(m:Workshop) {
  // Two pierced pieces of cloth; a real 16 mm aperture around the needle.
  const outside=ring(161,62,102),hole=ring(8,24)
  for(const y of [250,256])m.face(ink,[0,y,0],outside,y===250,undefined,[hole])
  m.mould(plum,O,[[250,hole.toReversed()],[256,hole.toReversed()]],false)
  m.mould(walnut,O,[[236,ring(181,63,122)],[242,ring(184,63,125)],[265,ring(182,63,123)],
    [269,ring(160,63,101)],[236,ring(159,63,101)]],false)
  for(const y of [241,265])m.outline(gilt,[0,y,0],ring(183,63,124),2.3,7)
  for(const k of signs) {
    post(m,[k*172,253,0],14)
    for(let i=1;i<=8;i++)m.tube(paper,[[15*i*k-2,255,-16],[15*i*k,259,-14],
      [15*i*k,259,14],[15*i*k+2,255,16]],2,6,9)
  }
  // A separate, dingy scrap hanging over the edge, not the heel itself.
  m.tube(plum,[[76,253,33],[105,271,101],[113,231,142],[107,171,145]],10,9,17)
  m.at([77,270,4],O,()=>shoe(m,O,111,leaf))
}

function cockerel(m:Workshop) {
  m.bead(cherry,[34,20,0],[71,73,66],32,15)
  m.bead(milk,[36,15,1],[74,57,62],34,16)
  for(let i=0;i<5;i++)m.at([i*21-12,71+11*sin(.77*i),0],[0,0,.27],()=>{
    m.bead(cherry,O,[17,32-i,13],19,9)
    m.rod(rose,[0,-19,12],[0,20,11],1.34,.47)
  })
  for(const k of signs)m.at([68,31,k*53],[0,k<0?pi:0,0],()=>{
    bezel(m,brass,O,15,3)
    jewel(m,O,14,ink)
    m.bead(paper,[0,3,12],3)
  })
  m.tube(lemon,[[84,12,0],[120,11,0],[152,1,0]],[19,13,.61],13,15)
}

function perambulator(m:Workshop) {
  // A folding oilcloth hood with a copper pipe around every gore.
  m.mould(sea,O,[[0,oval(184,104,44)],[12,oval(208,111,47)],
    [66,oval(263,141,59)],[69,oval(258,134,57)],[7,oval(177,91,41)]],false)
  m.outline(gilt,[0,66,0],oval(260,138,58,9),4,7)
  const path=(u:number,v:number):P=>{
    const a=pi*u,b=v*pi*.54
    return [-48-94*sin(a)*sin(b),61+118*sin(a)*cos(b),70*cos(a)]
  }
  for(const k of signs)m.patch(k>0?cherry:damson,23,18,(u,v)=>{
    const [x,y,z]=path(u,v)
    return [x-k,y+k,z,.92+.1*cos(6*tau*v),220*u,168*v]
  },false,k>0)
  for(let j=0;j<=6;j++)m.tube(brass,sequence(23,i=>path(i/22,j/6)),2.5,7)
  for(const k of signs) {
    m.tube(brass,[[-91,27,k*59],[-147,31,k*61],[-164,77,k*59],[-189,91,k*59]],5,8,19)
    jewel(m,[-49,61,k*71],9)
  }
  disc(m,ebony,[-189,91,0],8,136)
  m.bead(milk,[16,55,0],[84,22,55],26,12)
}

// The first ten exhibits run from the yawning lamps to the perambulators.
// There is no scene timer here: the same barrel position makes the same pose.
export const chapter3={
  jug:[4,'jug for the moment','Room and Bell','Excellent acoustics, hot and cold running water, and a handle on the outside.',6.8,b=>{
    b.base(sea,622,483,'cushion')
    pitcher(b.m)
    const lift=b.slide('The jug hoist',[0,460,10],m=>{
      m.disc(rose,[0,-45,0],4.4,94)
      m.flutes(brass,[0,-53,0],11,[[-31,10,0],[-21,11,2],[18,9,1.6],[26,6,0]],.27)
      screw(m,[0,0,7],8)
    },'y',89,pi,-179)
    const tenant=b.part('The first guest',O,m=>bell(m,brass,58))
    const tongue=b.part('Clapper',[0,22,0],m=>{
      m.rod(umber,O,[0,-87,0],3.3)
      m.bead(rose,[0,-87,0],15,18,9)
    },tenant)
    const wings=signs.map(k=>b.part(`Bell wing ${k}`,[k*33,8,0],m=>{
      petal(m,milk,83,19,8)
      m.at([0,4,4],[0,0,.49*k],()=>petal(m,sky,53,14,9))
      jewel(m,O,8,sky)
    },tenant))
    return u=>{
      const y=lift(tau*u-pi/2)
      const flutter=ease(y,439,526)
      tenant.position.set(0,y-141,10)
      wings.forEach((g,i)=>g.rotation.z=-signs[i]*flutter*(.98+.43*sin(9*tau*u)))
      tongue.rotation.z=.439*flutter*sin(5*tau*u)
    }
  }],

  soap:[8,'stick it on with soap','An Unfortunate Adhesive','Each application makes the patient a little cleaner and his shadow a little harder to catch.',5.85,b=>{
    b.base(sky,702,452)
    const m=b.m
    for(const k of signs) {
      m.block(ebony,[k*202,124,0],[190,128,103],7,18)
      m.block(rose,[k*202,183,0],[203,25,139],4,12)
      for(const j of signs)m.rod(nickel,[82*k,201,j*42],[317*k,201,j*42],6)
    }
    const block=b.rack('A slippery customer',[0,338,0],m=>{
      m.block(pink,O,[91,115,78],24,39)
      m.at([0,0,37],O,()=>blossom(m,O,paper,29))
      for(let j=0;j<7;j++) {
        const p:P=[34*sin(4*j),64+14*cos(j*4),19*cos(j)]
        m.bead(j%3?sky:milk,p,9+j,15,7)
        bezel(m,milk,p,9+j,1.1,14)
      }
    },'y',88)
    const shoes=signs.map(k=>b.part(k<0?'One boot':'Its shadow',[175*k,210,0],m=>{
      m.block(brass,[0,-4,0],[150,8,113],1.7)
      m.at(O,[0,k<0?pi:0,0],()=>shoe(m,O,184,k<0?leaf:ink))
    }))
    return u=>{
      const press=stroke(u,.06,.345,.515,.69)
      const squirt=stroke(u,.338,.421,.56,.783)
      block.position.y=250+176*squirt
      shoes.forEach((g,i)=>g.position.x=signs[i]*(210-72.5*press-37*squirt*press))
    }
  }],

  bows:[11,'bowed beautifully','An Excess of Courtesy','By the time four names have finished bowing, two have had time for another bow.',7.1,b=>{
    b.base(damson,718,457)
    const m=b.m
    const pair=signs.map(k=>{
      const x=185*k
      post(m,[x,258,34],18,teak)
      disc(m,brass,[x,259,64],18,58)
      const body=b.rock(k<0?'Two names':'Four names',[x,259,76],m=>{
        m.turn(k<0?jade:pink,O,[[-32,45],[-13,36],[0,33],[92,39],[117,51],[121,55]],24)
        m.hoop(gilt,[0,109,0],46,4)
        bow(m,48,k<0?cherry:plum)
        if(k<0)hat(m,[0,122,0],77,ink,coral)
        else {
          m.bead(milk,[0,152,0],[86,88,75],26,14)
          radial(18,a=>m.at([0,127,0],[0,a,0],()=>{
            m.bead(paper,[0,0,83],[18,22,15],16,6)
            m.bead(rose,[0,9,92],8)
          }))
          m.at([0,142,72],O,()=>bow(m,57,cherry))
        }
        disc(m,gilt,[0,0,44],11,16)
      },62,k<0?pi:0)
      const names=b.part(k<0?'P · P':'W · M · A · D',[0,0,53],m=>{
        for(let j=0;j<(k<0?2:4);j++) {
          bezel(m,brass,[0,-16-j*34,0],17,2.4,27)
          jewel(m,[0,-16-j*34,0],12,j%2?jade:cherry)
        }
      },body)
      return (a:number)=>{
        body.rotation.z=k*a
        names.rotation.z=-body.rotation.z+.117*sin(4*a)
      }
    })
    return u=>{
      pair[0](.659*(stroke(u,.07,.191,.247,.366)+stroke(u,.558,.683,.713,.845)))
      pair[1](.507*stroke(u,.281,.582,.699,.963))
    }
  }],

  address:[21,'Second to the right','The Morning Post','It found the second turning. Nobody had thought to put a letter box on the sunrise.',8.4,b=>{
    b.base(cherry,627,454)
    const m=b.m
    post(m,[0,498,-53],19)
    for(const k of signs) {
      m.at([k*199,84,0],O,()=>{
        m.turn(cherry,O,[[-24,68],[-9,71],[0,59],[99,54],[115,66],[132,63],[141,31],[148,0]],34)
        m.hoop(ebony,[0,111,0],63,6)
        m.block(ink,[0,78,54],[74,14,7],2)
        m.block(paper,[0,39,54],[42,36,4],1.5)
        for(let i=0;i<4;i++)m.rod(brass,[-14,30+5*i,57],[11,30+5*i,57],1)
      })
    }
    const first=b.rock('The first right',[0,366,-18],m=>signpost(m,jade,1),58,pi)
    const second=b.part('The second right',[0,456,-9],m=>{
      disc(m,umber,[0,0,-18],6,38)
      signpost(m,sea,2)
    })
    const letter=b.rack('Return to sender',[0,281,77],m=>{
      m.block(paper,O,[139,88,11],3)
      wire(m,rose,6,oval(131,81,5),1.6)
      for(const k of signs)m.rod(coral,[k*64,39,7],[0,-8,7],2.1)
      heart(m,[0,-4,9],19)
    },'x',117,39,-177)
    const wings=signs.map(k=>b.part(`Express ${k}`,[k*57,1,0],m=>{
      for(let i=0;i<4;i++)m.at([0,8-i*7,0],[0,0,-k*(.81+.31*i)],()=>petal(m,milk,73-7*i,9,9))
    },letter))
    return u=>{
      const right=stroke(u,.12,.257,.44,.53)
      first.rotation.z=pi*(1-right)
      second.rotation.z=.769*stroke(u,.546,.69,.79,.91)
      letter.position.x=117*(right-stroke(u,.031,.09,.093,.219)+stroke(u,.535,.706,.81,.98))
      wings.forEach((g,i)=>g.rotation.z=signs[i]*.4*sin(8*tau*u))
    }
  }],

  stitch:[39,'sewed the shadow','A Running Stitch','The little black thread gets no credit. It goes on running after him just the same.',5.9,b=>{
    b.base(leaf,644,431,'cushion')
    const m=b.m
    hoop(m)
    post(m,[-204,423,-50])
    disc(m,blueSteel,[-204,423,-5],10,117)
    const spool=b.part('Take-up spool',[-204,423,0],m=>{
      m.at([0,0,-40],front,()=>bobbin(m,O,54,80,plum))
      jewel(m,[0,0,43],15)
    })
    const lift=b.slide('A needle for a shadow',[0,447,0],m=>{
      m.rod(nickel,[0,-49,0],[0,-194,0],4,.19,14)
      const eye=oval(8,24,4,8)
      m.at([0,-31,0],O,()=>{
        plate(m,nickel,0,5,oval(17,41,9,8),[eye])
        wire(m,brass,3,eye,1)
      })
      m.disc(gilt,[0,-5,0],12,18)
    },'y',63,.63)
    // Through the eye, round the back of the needle, down into the stitch.
    const thread=b.part('Thread from spool',[-159,423,3],m=>m.rod(plum,O,[159,0,0],1.7))
    const tail=b.part('Thread from eye',[0,0,3],m=>{
      m.tube(plum,[[0,0,0],[0,-8,-9],[5,-16,-13],[5,-100,-4]],1.62,7,17)
    })
    return u=>{
      const eye=lift(3*tau*u+pi/2)-31
      const length=Math.hypot(159,eye-423)
      spool.rotation.z=(eye-416+length-159)/44.28
      thread.rotation.z=atan2(eye-423,159)
      thread.scale.x=length/159
      tail.position.y=eye
      tail.scale.y=(eye-253)/100
    }
  }],

  crow:[42,'How clever I am','A Self-Made Bird','He has just invented the sunrise. The sun has yet to be informed.',5.7,b=>{
    b.base(cherry,671,458,'cushion')
    const m=b.m
    post(m,[-77,161,32],35)
    for(const k of signs) {
      m.rod(brass,[-64,168,32+k*33],[-64,211,32+k*33],9)
      for(let i=-1;i<=1;i++)m.tube(gilt,[[-81,178,32+k*33],[-57,159,32+k*33],
        [3,139,32+k*33+14*i]],4,7,16)
    }
    m.bead(jade,[-78,253,32],[125,82,69],35,14)
    for(let i=0;i<7;i++)m.at([-161,266,29+5*i],[0,.11*i,.44+.171*i],()=>petal(m,i%2?sea:leaf,159-i*5,25,22))
    for(const k of signs)m.at([-67,253,32+64*k],[0,k<0?pi:0,0],()=>{
      for(let i=0;i<8;i++)m.at([30*k,31-8*i,0],[0,0,(1.28+i*.086)*k],()=>{
        m.bead(i%2?sea:sky,[0,64,0],[13,77,8],16,6)
        m.rod(rose,[0,15,8],[0,139,0],1.2)
      })
    })
    const neck=b.rock('Puffed up',[0,276,31],m=>{
      m.turn(coral,O,[[-18,38],[8,68],[71,63],[106,51],[125,47]],27)
      m.at([0,124,0],O,()=>cockerel(m))
      for(let i=0;i<4;i++)m.hoop(gilt,[0,18+18*i,0],65-i*.9,2.1)
    },82,-2.18)
    const beak=b.part('Cleverness',[91,124,0],m=>{
      m.tube(brass,[[-7,0,0],[23,-6,0],[58,0,0]],[12,10,.4],12,13)
      m.bead(cherry,[0,-28,0],[15,28,14],19,11)
    },neck)
    const sun=b.part('A second opinion',[218,132,-33],m=>{
      star(m,O,69,lemon,12)
      m.rod(blueSteel,[0,-61,0],[0,-90,0],4)
    })
    post(m,[218,365,-37],10)
    return u=>{
      const call=stroke(u,.087,.213,.288,.401)+stroke(u,.47,.583,.631,.735)
      neck.rotation.z=.435*call-.151
      beak.rotation.z=-.506*call
      sun.position.y=161+178*stroke(u,.53,.823,.862,.999)
      sun.rotation.z=.71*call
    }
  }],

  thimble:[54,'acorn button','The Royal Exchange','Today’s rate is one thimble to the acorn. Both parties leave convinced of a bargain.',8.6,b=>{
    b.base(cherry,644,505,'oval')
    const stand=b.table('The exchange counter',[0,207,0],m=>{
      m.turn(brass,O,[[-39,46],[-24,59],[-8,51],[0,72],[24,57],[57,42],[74,48]],32)
      for(const k of signs) {
        m.tube(rose,[[k*22,19,0],[k*99,34,0],[k*132,1,0],[k*167,18,0]],12,12,26)
        m.tube(gilt,[[k*31,-11,0],[k*82,-27,0],[k*118,2,0],[k*164,12,0]],6,9,23)
        m.turn(blueSteel,[k*161,8,0],[[0,19],[11,27],[18,12],[41,12],[52,21]],24)
      }
      m.rod(rose,[0,65,0],[0,221,0],7)
      heart(m,[0,221,0],47)
    },92)
    const cups=signs.map(k=>b.part(k<0?'The payment':'The change',[k*161,0,0],m=>{
      m.disc(rose,[0,-31,0],7,77)
      m.turn(plum,O,[[0,41],[7,76],[21,79],[24,76],[15,57],[14,0]],36,1,false)
      m.hoop(gilt,[0,21,0],79,3,38)
      if(k<0)m.at([0,14,0],O,()=>thimble(m,57))
      else m.at([0,97,0],O,()=>acorn(m,58))
    },stand))
    return u=>{
      stand.rotation.y=pi*stroke(u,.193,.455,.691,.985)
      cups[0].position.y=60+59*stroke(u,.012,.121,.488,.559)
      cups[1].position.y=60+59*stroke(u,.493,.59,.691,.812)
    }
  }],

  laugh:[60,'broke into a thousand pieces','The Laugh Splitter','Warranted to make a thousand fairies. The maker has counted as far as eight.',6.2,b=>{
    b.base(jade,592,445,'cushion')
    const wheel=b.rock('A rattle in the works',[0,333,0],m=>{
      for(const k of signs) {
        bezel(m,gilt,[0,0,22*k],65,6,43)
        bezel(m,rose,[0,0,26*k],49,3,38)
      }
      m.bead(lemon,O,[45,45,39],28,14)
      for(const k of signs)jewel(m,[k*16,8,35],7,ink)
      m.tube(cherry,[[-25,-6,32],[0,-25,32],[25,-6,32]],4,8,19)
      radial(8,a=>m.at(O,[0,0,a],()=>{
        m.flutes(nickel,[0,41,0],8,[[0,9,1],[42,10,2],[54,12,1],[61,12,0]],.43)
        m.hoop(gilt,[0,96,0],13,2)
      }))
    },88,pi,-117)
    const laughs=sequence(8,i=>{
      const extension=b.part(`Sleeve ${i+1}`,O,m=>{
        m.disc(rose,[0,-30,0],6.5,72)
        m.hoop(gilt,O,6.5,1.7)
      },wheel)
      const slide=b.part(`Laugh ${i+1}`,O,m=>m.disc(blueSteel,[0,-32,0],4,70),wheel)
      slide.rotation.z=extension.rotation.z=tau*i/8
      const bud=b.part(`Skip ${i+1}`,O,m=>{
        bell(m,[cherry,sky,lilac,pink][i%4],21)
        for(const k of signs)m.at([k*9,9,0],[0,0,-k*.71],()=>m.bead(paper,[0,15,0],[7,20,6],12,6))
        m.bead(rose,[0,-19,0],7)
      },slide)
      return (u:number)=>{
        const skip=stroke(u,.133+.017*i,.397+.015*i,.68,.976)
        const a=tau*i/8
        const r=113+skip*(90+18*cos(4*tau*u+a))
        const middle=111+.49*(r-113)
        extension.position.set(-middle*sin(a),middle*cos(a),0)
        slide.position.set(-r*sin(a),r*cos(a),0)
        bud.rotation.z=-a-wheel.rotation.z+.34*skip*sin(tau*5*u+a)
      }
    })
    return u=>{
      wheel.rotation.z=tau*ease(u,.13,.89)+.167*sin(3*tau*u)
      laughs.forEach(move=>move(u))
    }
  }],

  released:[74,'cuckoo clock','The Kettle Cuckoo','It used to strike the hour. Since the drawer incident it boils over at a quarter past.',7,b=>{
    b.base(jade,599,462)
    const m=b.m
    m.block(walnut,[0,184,0],[326,248,191],10,24)
    clock(m,[0,190,97],99)
    for(const k of signs) {
      m.block(teak,[k*154,389,0],[21,187,192],4)
      m.at([k*93,514,0],[0,0,-.47*k],()=>{
        m.block(leaf,O,[232,21,248],6)
        for(let i=-4;i<=4;i++)m.rod(gilt,[i*24,9,-120],[i*24,9,120],4)
      })
      for(let j=0;j<3;j++)blossom(m,[k*129,139+j*47,101],j%2?cherry:lemon,21)
    }
    const pointerBar=b.rock('Quarter past',[0,190,126],m=>pointer(m,84,ink),78,0,-152)
    const doors=signs.map(k=>b.part(`Cuckoo door ${k}`,[k*141,386,98],m=>{
      m.block(jade,[-k*70,0,0],[139,156,19],4)
      wire(m,gilt,10,oval(115,135,11).map(([x,y])=>[x-k*70,y]),1.8)
      star(m,[-k*69,0,12],39,lemon)
      for(const j of signs)m.disc(rose,[0,j*50,0],7,32)
    }))
    const pot=b.part('A furious kettle',[0,353,0],m=>{
      m.block(walnut,[0,-37,-52],[193,16,212],3)
      m.turn(rose,O,[[-28,45],[-9,61],[14,59],[29,42],[35,30],[32,24],[-8,29]],29)
      m.hoop(gilt,[0,-16,0],57,3)
      m.tube(rose,[[42,0,0],[71,9,0],[82,43,0],[108,53,0]],[19,13,10,14],12,18)
      m.tube(brass,[[-31,7,0],[-88,30,0],[-84,-9,0],[-35,-14,0]],6,9,27)
      m.tube(ebony,[[-29,9,52],[0,-2,61],[29,9,52]],3.9,7,14)
      for(const k of signs)jewel(m,[k*22,0,55],8,ink)
    })
    const lid=b.part('A short temper',[0,35,0],m=>{
      m.turn(brass,O,[[0,39],[9,31],[11,9],[22,7]],25)
      m.bead(cherry,[0,23,0],11)
    },pot)
    return u=>{
      const open=stroke(u,.247,.383,.814,.968),out=stroke(u,.354,.493,.684,.824)
      pointerBar.rotation.z=-pi/2*stroke(u,.04,.247,.724,.936)
      doors.forEach((g,i)=>g.rotation.y=signs[i]*1.644*open)
      pot.position.z=187*out
      lid.position.y=35+out*(12+34*wave(u*8))
      lid.rotation.z=out*.32*sin(tau*u*8)
    }
  }],

  chair:[87,'seven days','Unclaimed Luggage','The pram is still in excellent condition. It has lost only the passenger.',9.6,b=>{
    b.base(sea,756,456)
    const m=b.m
    m.block(teak,[-38,88,52],[531,48,178],7)
    m.block(rose,[299,63,53],[124,6,150],2,17)
    m.rod(rose,[-221,461,-80],[102,461,-80],6)
    for(const k of signs)post(m,[-60+159*k,462,-80],17)
    const week=sequence(7,i=>b.part(`Day ${i+1}`,[-189+43*i,461,-80],m=>{
      m.bead(i===6?cherry:sky,O,[18,29,29],18,9)
      m.at(O,[0,0,pi/2],()=>m.hoop(gilt,O,28,2.3))
      m.at([0,0,-28],[0,pi,0],()=>star(m,O,14))
    }))
    const carriage=b.rock('The tipping point',[-86,231,53],perambulator,68,-.83,-171)
    for(const k of signs)for(const j of signs)m.at([-86+k*93,167,53+j*82],[0,j<0?pi:0,0],()=>{
      spoked(m,55,jade,9)
      disc(m,nickel,[0,0,-41],6,85)
    })
    for(const k of signs)m.rod(brass,[-86,231,53],[-86+k*93,167,53],10)
    const bundle=b.part('The absent passenger',O,m=>{
      m.bead(pink,O,[53,50,46],24,12)
      m.at(O,[0,0,pi/2],()=>m.hoop(paper,O,45,5))
      m.at([0,16,41],O,()=>bow(m,22))
    })
    return u=>{
      week.forEach((g,i)=>g.rotation.x=pi*stroke(u,.075*i,.075*i+.061,.81,.998))
      const tip=stroke(u,.467,.572,.762,.916),fall=stroke(u,.534,.725,.794,.955)
      carriage.rotation.z=-.655*tip
      bundle.position.set(-55+282*fall+72*tip,328+71*sin(pi*fall)-212*fall,53)
      bundle.rotation.z=-tau*fall
    }
  }],
  ...flyingLessons,
} satisfies Drawer
