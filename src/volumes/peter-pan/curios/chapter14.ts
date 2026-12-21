import {
  O, bezel, blueSteel, boxwood, brass, cherry, coral, cos, cycle, damson, disc, ease, ebony, gilt,
  ink, jade, jewel, leaf, lemon, milk, nickel, oval, paper, pi, pink, plate, plum, post, radial,
  ring, rose, screw, sea, sequence, signs, sin, sky, stroke, tau, teak, tone, umber, walnut, wire,
  type Drawer, type P, type Workshop, type XY,
} from './bench'
import { blossom, bobbin, bow, coil, hat, heart, petal, shoe, skeleton, spoked, star, wavelet } from './notions'
import { bellows, bulwark, cavalier, crook, cuff, pin } from './brig-parts'

// A continuous silk night, dipping over two feed rollers. Distance is
// measured along the hem; return the angle of its outward normal as well.
const roller=54, run=256, length=2*run+tau*roller
function hem(t:number) {
  const s=cycle(t)*length, bend=pi*roller
  if(s<run)return {y:191,z:s-112,a:0}
  if(s<run+bend) {
    const a=(s-run)/roller
    return {y:137+roller*cos(a),z:144+roller*sin(a),a}
  }
  if(s<run*2+bend)return {y:83,z:144-(s-run-bend),a:pi}
  const a=pi+(s-2*run-bend)/roller
  return {y:137+roller*cos(a),z:-112+roller*sin(a),a}
}

function sewingMachine(m:Workshop) {
  m.block(walnut,[142,104,24],[263,88,231],7,16)
  m.block(ink,[138,158,24],[281,20,245],7,24)
  m.outline(gilt,[138,167,24],oval(267,232,20,7),2.7)
  m.turn(ink,[137,161,0],[[0,74],[19,76],[47,51],[92,37],[189,34],[210,44],[228,40]],36)
  for(const [y,r] of [[179,77],[210,51],[225,46],[321,36]])m.hoop(gilt,[137,y,0],r,2.6)
  m.tube(ink,[[137,324,0],[133,367,0],[76,383,0],[-74,383,0],[-127,372,0],[-127,317,0]],
    [35,46,40,31,38,23],22,35)
  for(const k of signs) {
    m.tube(brass,[[132,207,46*k],[138,327,34*k],[100,379,41*k],[23,378,38*k],[-92,375,33*k],
      [-127,318,23*k]],2.3,7,25)
    m.at([137,262,37*k],[0,k<0?pi:0,0],()=>blossom(m,O,coral,23))
  }
  m.block(ink,[-127,359,35],[58,112,69],9,16)
  m.block(brass,[-127,303,63],[38,15,52],4)
  m.rod(nickel,[-143,303,53],[-143,198,53],5)
  m.block(nickel,[-143,198,63],[11,9,51],2)
  bobbin(m,[41,417,0],26,74,lemon)
  m.disc(gilt,[41,486,0],4,35)
  m.tube(lemon,[[33,474,17],[-55,461,32],[-136,447,51],[-141,342,62],[-131,311,75]],1.28,6,19)
  // One green running light on the thread guide.
  m.turn(blueSteel,[-127,410,0],[[0,6],[54,8],[60,27],[68,24],[72,18]])
  m.bead(jade,[-127,501,0],[26,27,26],26,12)
  m.turn(brass,[-127,524,0],[[0,29],[7,24],[17,7],[23,4]])
  m.bead(leaf,[-132,501,21],[14,8,7],16,8)
  for(const z of [-112,144]) {
    for(const x of [-294,-76])post(m,[x,137,z],13,teak)
    m.rod(nickel,[-298,137,z],[-69,137,z],6)
    m.rod(blueSteel,[-265,137,z],[-106,137,z],52,52,32)
  }
  m.patch(plum,112,7,(t,u)=>{
    const {y,z}=hem(t)
    return [-264+157*u,y,z,.84+.14*sin(pi*u),t*length,u*157]
  },true)
  for(const x of [-264,-107])m.tube(gilt,sequence<P>(112,i=>{
    const {y,z}=hem(i/112)
    return [x,y,z]
  }),2.2,7,0,true)
}

function cup(m:Workshop) {
  m.turn(brass,O,[[0,53],[9,59],[14,52],[24,21],[35,14],[61,11],[76,17],[84,52],
    [115,76],[158,69],[169,79],[175,77],[175,71],[157,63],[116,70],[91,49],[89,0]],44)
  m.flutes(gilt,O,21,[[84,52,0],[98,66,5],[112,75,5],[127,74,0]],.24)
  for(const [y,r] of [[11,56],[32,15],[61,11],[153,71],[173,79]])m.hoop(gilt,[0,y,0],r,2.4,36)
  for(const k of signs)m.tube(rose,[[k*61,103,0],[k*89,99,0],[k*112,132,0],[k*112,172,0],
    [k*89,190,0],[k*71,155,0]],7,12,26)
  m.at([0,134,75],O,()=>star(m,O,31,sea))
}

function spectacles(m:Workshop) {
  for(const k of signs)m.at([k*118,0,0],O,()=>{
    for(const [z,r] of [[0,99],[7,91],[-7,96]])bezel(m,z?gilt:umber,[0,0,z],r,z?3:10,54)
    radial(24,a=>m.bead(rose,[99*sin(a),99*cos(a),10],2.5))
    m.block(walnut,[116*k,0,0],[36,25,22],5)
    pin(m,[116*k,0,12],10)
    m.tube(brass,[[125*k,0,0],[144*k,0,-35],[144*k,0,-143],[151*k,-28,-185],
      [163*k,-84,-193]],5,9,27)
    m.bead(walnut,[163*k,-84,-193],[9,15,9],15,9)
  })
  m.tube(gilt,[[-23,-1,0],[-13,12,0],[0,15,0],[13,12,0],[23,-1,0]],8,12,15)
  jewel(m,[0,12,6],9,sky)
}

/** Two queens of hearts. The dear old rank in the corner is bent wire;
 * the die-stamped heads have different hair, dress and crown settings. */
function queen(m:Workshop,k:number) {
  const p=k<0?sea:jade,hair=k<0?teak:ebony
  const edge=oval(192,302,17,7)
  plate(m,paper,0,16,edge)
  wire(m,gilt,8,edge,2)
  wire(m,p,9,oval(176,284,11),2)
  for(const j of signs)m.at([-j*64,116*j,12],[0,0,j<0?pi:0],()=>{
    wire(m,cherry,0,ring(11,22,15),3)
    m.rod(cherry,[4,-6,0],[14,-19,0],3)
    heart(m,[0,-40,0],13)
  })
  m.bead(p,[0,-35,11],[69,45,13],25,10)
  m.bead(hair,[0,27,17],[48,52,10],22,11)
  m.bead(k<0?boxwood:teak,[0,23,26],[33+k*3,39,14],26,13)
  for(const j of signs) {
    for(let i=0;i<5;i++) {
      const x=j*(34+7*sin(.78*i)),y=46-i*(k<0?9:13)
      m.bead(hair,[x,y,31],[7+i,11,5],12,7)
      m.bead(gilt,[j*(20+9*i),-21-3*i,21],3)
    }
    m.bead(ink,[j*13,27,39],[3,5,2],12,7)
    m.bead(milk,[j*13,29,41],1.2)
    m.at([j*24,-17,24],[0,.1*j,-.27*j],()=>m.bead(milk,O,[22,12,6],16,7))
    m.rod(gilt,[j*41,66,30],[0,67,30],6)
  }
  m.tube(cherry,[[-8,11,39],[0,8,40],[8,11,39]],1.4,6,8)
  for(let i=-2;i<=2;i++) {
    const h=(k<0?91:104)-9*Math.abs(i)
    m.rod(brass,[16*i,63,31],[19*i,h,31],9,4)
    jewel(m,[19*i,h,33],6,i%2?p:cherry)
  }
  heart(m,[0,-52,26],24)
  // A different back to each: diapered silk with a fouled anchor.
  m.at([0,0,-10],[0,pi,0],()=>{
    plate(m,p,0,4,oval(184,294,13,6))
    for(let i=-3;i<=3;i++)for(let j=-5;j<=5;j++) {
      if(Math.abs(i)<3 && Math.abs(j)<4)continue
      m.at([25*i,25*j,3],[0,0,pi/4],()=>m.block((i+j)%2?sky:gilt,O,[11,11,3],1))
    }
    bezel(m,gilt,[0,62,6],14,4)
    m.rod(brass,[0,50,6],[0,-72,6],7)
    m.rod(gilt,[-41,25,6],[41,25,6],6)
    m.tube(gilt,[[-55,-36,6],[-21,-69,6],[0,-72,6],[21,-69,6],[55,-36,6]],6,9,20)
    m.tube(paper,[[-23,24,15],[8,12,14],[18,-6,14],[-16,-28,14],[0,-47,14],[29,-58,14]],3.5,9,24,false,15)
  })
}

function barrel(m:Workshop) {
  m.at([0,60,0],O,()=>{
    radial(20,(a,i)=>{
      const stave=(u:number,v:number):P=>{
        const t=a+.308*u,r=146+16*sin(v*pi)
        return [r*sin(t),216*v,r*cos(t)]
      }
      m.patch(tone(i%3?teak:walnut,.86+.17*cos(7*i)),4,10,(u,v)=>[...stave(u,v),.85+.16*sin(pi*u),45*u,v*216])
      m.tube(umber,sequence(11,j=>stave(0,j/10)),1.6)
      for(const h of [25,182])m.bead(gilt,stave(.46,h/216),5)
    })
    for(const y of [25,66,182]) {
      const r=146+16*sin(y*pi/216)
      m.turn(blueSteel,[0,y,0],[[-9,r-3],[-7,r+3],[6,r+3],[9,r-3]],40,1,false)
      m.hoop(gilt,[0,y+6,0],r+3,1.9,40)
    }
    m.at([0,216,0],[-pi/2,0,0],()=>{
      const opening=ring(81,44).map<XY>(([x,y])=>[x-55,y])
      plate(m,walnut,0,12,ring(147,52),[opening])
      wire(m,brass,6,opening,2.4)
    })
  })
}

function crown(m:Workshop) {
  m.turn(damson,O,[[0,57],[20,62],[45,68],[62,63],[78,43],[85,0]],36)
  m.turn(gilt,O,[[0,68],[4,71],[11,66],[25,71],[29,73]],36,1,false)
  for(const y of [5,27])m.hoop(brass,[0,y,0],71,3)
  radial(12,(a,i)=>m.at(O,[0,a,0],()=>{
    jewel(m,[0,15,68],8,i%2?cherry:sea)
    m.tube(gilt,[[-17,28,67],[0,56,73],[17,28,67]],4,8,14)
    m.bead(milk,[0,56,73],6)
    if(i%3===0)m.tube(brass,[[0,32,68],[0,75,65],[0,94,36],[0,94,0]],6,9,17)
  }))
  m.bead(gilt,[0,107,0],14,20,11)
  m.rod(gilt,[0,113,0],[0,145,0],4)
  m.rod(brass,[-13,133,0],[13,133,0],4)
}

function pig(m:Workshop) {
  m.bead(pink,O,[98,96,82],33,18)
  for(const k of signs) {
    m.at([82*k,58,0],[0,0,-k*.42],()=>{
      petal(m,coral,61,23,17)
      m.bead(pink,O,[27,24,27],18,10)
    })
    m.at([39*k,21,73],[0,k*.38,0],()=>{
      m.bead(milk,O,[13,19,7],18,9)
      jewel(m,[0,0,7],10,ink)
      m.bead(milk,[-3,4,14],2.8)
    })
    for(let i=0;i<3;i++)m.bead(coral,[k*(49+7*i),-21+5*cos(i*4),68-i*5],2.8)
  }
  m.tube(cherry,[[-44,-42,62],[0,-59,69],[44,-42,62]],3.5,8,15)
  m.at([-14,79,0],[.07,0,.11],()=>{
    m.turn(sea,O,[[0,54],[13,59],[23,79],[41,81],[47,53],[51,0]],32)
    for(const [y,r] of [[10,58],[39,81]])m.hoop(milk,[0,y,0],r,2)
    star(m,[0,29,79],14)
  })
}

// The deck hides the lift; the animal-shaped case opens like a long
// musical box. Leave gaps for the teeth of the opposite jaw.
function jaw(m:Workshop,above:boolean) {
  const y=above?81:-13, k=above?-1:1
  m.block(above?jade:leaf,[177,y,0],[423,54,122],15,44)
  m.outline(gilt,[177,y+21*k,0],oval(420,119,43,7),3.4,7)
  for(const j of signs)for(let i=0;i<10;i++) {
    const x=39+i*34+(above?17:0)
    m.rod(paper,[x,y+24*k,46*j],[x,y+61*k,46*j],8,1,12)
    m.bead(sky,[x,y-4*k,61*j],[10,7,3],13,6)
  }
  if(above) {
    for(const j of signs) {
      m.bead(leaf,[51,104,39*j],[36,37,27],20,10)
      m.at([57,119,61*j],[0,j<0?pi:0,0],()=>jewel(m,O,15,ink))
      m.bead(ink,[349,106,31*j],[15,6,10],13,7)
    }
    for(let i=0;i<7;i++)m.bead(jade,[115+31*i,107,0],[14,17-i,26],13,8)
    m.rod(brass,O,[0,76,0],20)
  }
  pin(m,[0,0,63],21)
}

export const chapter14={
  creek:[2,'the ship’s sewing machine','A Hem for the Night','Morning was coming through at the edges. Smee put in another row of stars.',7.3,b=>{
    b.base(ink,733,476)
    sewingMachine(b.m)
    const wheel=b.rock('Whir of the shuttle',[136,374,116],m=>{
      spoked(m,94,cherry,9)
      disc(m,nickel,[34,0,-30],6,65)
      pin(m,[34,0,7],10)
    },78,0,-153)
    const needle=b.part('Slotted take-up',[136,374,78],m=>{
      const slot=oval(82,13,6.3,8)
      const edge:XY[]=[[-275,-13],[-69,-9],[-51,-19],[51,-19],[51,19],[-51,19],[-69,9],[-275,13]]
      plate(m,blueSteel,0,12,edge,[slot])
      wire(m,gilt,6,slot,1.5)
      pin(m,[-263,0,8],11)
      m.rod(nickel,[-263,0,0],[-263,-130,0],4.4)
      m.rod(nickel,[-263,-130,0],[-263,-184,0],2.6,.42)
      bezel(m,gilt,[-263,-169,0],3,1,13)
    })
    const stars=sequence(9,i=>b.part(`Stitch ${i+1}`,[0,0,0],m=>{
      star(m,[-193,0,3],28,i%2?lemon:milk,6)
      m.rod(gilt,[-127,-13,2],[-127,13,2],1.89)
    }))
    return u=>{
      // Only feed while the needle is above the goods. Each stellate
      // stitch returns beneath the bed, still in its place on the belt.
      const t=u*stars.length
      wheel.rotation.z=tau*t
      needle.position.y=374+34*sin(tau*t)
      const feed=(Math.floor(t)+ease(cycle(t),.072,.421))/stars.length
      stars.forEach((g,i)=>{
        const {y,z,a}=hem(i/stars.length+feed)
        g.position.set(0,y,z)
        g.rotation.x=a-pi/2
      })
    }
  }],

  form:[9,'a stern tap-tap-tap','The Prize for Modesty','At the third tap the school cup succeeded in making itself quite undistinguished.',7.2,b=>{
    b.base(plum,710,463)
    const m=b.m
    m.block(teak,[0,158,117],[502,196,23],4)
    m.block(walnut,[0,158,-107],[502,196,23],4)
    for(const k of signs) {
      m.block(ebony,[k*244,158,0],[24,196,221],4)
      m.block(walnut,[k*117,155,133],[219,162,11],4)
      wire(m,gilt,141,oval(197,138,9).map(([x,y])=>[k*117+x,y+155]),2)
      pin(m,[117*k,156,142],18)
      post(m,[284*k,432,-86],26)
      m.rod(brass,[284*k,451,-86],[284*k,522,-86],17,1,14)
    }
    m.at([0,261,0],[-pi/2,0,0],()=>{
      const hole=oval(257,180,39,8).map<XY>(([x,y])=>[x-105,y])
      plate(m,teak,0,16,oval(537,304,18),[hole])
      wire(m,brass,8,hole,2)
    })
    m.disc(gilt,[83,272,0],52,6,28)
    const hammer=b.rock('The school question',[221,307,0],m=>{
      m.rod(teak,O,[-138,0,0],12,9,15)
      pin(m,[0,0,12],14)
      m.turn(walnut,[-138,0,0],[[-32,26],[-27,31],[-17,31],[-12,25],[12,25],[18,31],[29,31],[32,25]],27)
      for(const y of [-20,20])m.hoop(gilt,[-138,y,0],31,2)
    },71,pi/2,-149)
    const prize=b.part('The retreating honour',[-105,272,0],cup)
    const stalk=b.part('Three notches',[-105,60,0],m=>bellows(m,28,ink))
    return u=>{
      let tap=0, retreat=0
      for(let i=0;i<3;i++) {
        const t=u-.17*i
        tap+=stroke(t,.083,.141,.157,.21)
        retreat+=ease(t,.141,.217)
      }
      hammer.rotation.z=-.97*(1-tap)
      prize.position.y=272-69*retreat*(1-ease(u,.686,.96))
      stalk.scale.y=(prize.position.y-60)/100
    }
  }],

  envy:[21,'tried on his spectacles','A Defect of Vision','Smee could see a ship a mile off. He couldn’t see who loved him at six inches.',7.7,b=>{
    b.base(sky,681,464,'cushion')
    const glasses=b.rack('Borrowed spectacles',[0,384,101],spectacles,'y',72,37,-174)
    const eyes=signs.map(k=>{
      post(b.m,[k*118,211,-21],26)
      return b.part(`A second look ${k}`,[k*118,312,-21],m=>{
        m.disc(brass,[0,-92,0],9,41)
        disc(m,teak,O,89,26,44)
        for(const j of signs)bezel(m,gilt,[0,0,j*12],89,3,41)
        m.bead(milk,[0,0,11],[85,82,14],32,17)
        m.bead(sea,[12*k,0,19],[49,58,17],27,14)
        m.bead(ink,[16*k,1,31],[26,37,7],24,13)
        m.bead(milk,[25*k,19,38],7,14,7)
        m.at([0,0,-15],[0,pi,0],()=>{
          disc(m,milk,O,86,7,44)
          heart(m,[0,11,16],65)
        })
      })
    })
    return u=>{
      glasses.position.y=456-144*stroke(u,.018,.26,.688,.887)
      eyes.forEach((g,i)=>g.rotation.y=signs[i]*pi*stroke(u,.19+i*.11,.38+i*.11,.72+i*.067,.917+i*.067))
    }
  }],

  discipline:[28,'like a cut flower','A Musical Remedy','The cut flower needed neither water nor sunshine. Four bars of a forbidden jig revived it.',6.8,b=>{
    b.base(leaf,686,460,'boat')
    const m=b.m
    m.turn(jade,[0,60,-14],[[0,71],[8,77],[19,60],[75,81],[108,77],[152,34],[168,36],[174,46],[182,44]],32)
    for(const [y,r] of [[67,76],[136,81],[232,43]])m.hoop(gilt,[0,y,-14],r,3)
    m.disc(leaf,[0,270,-14],8,103)
    for(const k of signs)m.at([0,245,-14],[0,0,-k*1.09],()=>skeleton(m,157,38))
    const stem=b.rock('The captain’s stalk',[0,314,-14],m=>{
      m.rod(leaf,O,[0,163,0],11,7)
      pin(m,[0,0,12],15)
      radial(10,(a,i)=>m.at([0,163,0],[.22*sin(a),0,a],()=>{
        petal(m,i%2?cherry:coral,91,25,26)
      }))
      blossom(m,[0,163,19],lemon,44)
    },79,pi,-160)
    const shoes=signs.map(k=>{
      m.block(teak,[k*184,81,111],[196,42,88],6)
      m.block(gilt,[k*184,105,111],[194,6,85],2)
      return b.part(`Unauthorized hornpipe ${k}`,[k*184,108,111],m=>{
        m.at(O,[0,k<0?0:pi,0],()=>shoe(m,O,158,k<0?ink:damson))
      })
    })
    return u=>{
      stem.rotation.z=-1.319*stroke(u,.04,.206,.574,.689)+.16*stroke(u,.662,.71,.738,.804)
      const play=stroke(u,.199,.256,.61,.687)
      shoes.forEach((g,i)=>{
        const a=play*.46*sin(tau*8*u+i*pi*.55)
        g.rotation.z=a
        g.position.y=108+79*Math.abs(sin(a))
      })
    }
  }],

  cabinBoys:[33,'fingering a pack of cards','The Mother Card','Two vacancies. And by a curious piece of luck, two queens of hearts in the pack.',7.6,b=>{
    b.base(cherry,647,445,'cushion')
    const cards=signs.map(k=>b.table(`Mother’s answer ${k}`,[123*k,343,0],m=>{
      m.disc(blueSteel,[0,-162,0],12,29)
      m.hoop(gilt,[0,-168,0],13,2)
      queen(m,k)
    },66,k<0?pi:0))
    return u=>cards.forEach((g,i)=>{
      const turn=stroke(u,.019+i*.255,.258+i*.246,.705+i*.073,.908+i*.066)
      g.rotation.y=signs[i]*(pi*(1-turn)+.115*sin(tau*4*u)*turn)
    })
  }],

  refusal:[50,'banging the barrel','Up with the King','The order was “Down with the King.” John thumped the barrel. Up he went.',6.3,b=>{
    b.base(sea,685,463)
    barrel(b.m)
    const fist=b.rock('Red-handed Jack',[256,330,0],m=>{
      m.rod(ink,O,[-126,0,0],25,29,15)
      pin(m,[0,0,25],20)
      m.at([-104,0,0],[0,0,pi/2],()=>cuff(m,38,cherry))
      m.bead(cherry,[-162,0,0],[48,48,44],28,18)
      for(let i=0;i<4;i++) {
        const x=-192+i*21
        m.tube(cherry,[[x,-32,9],[x,-19,32],[x,5,39],[x,18,31]],[10,13,11,8],11,12)
        m.bead(damson,[x,-12,43],[5,11,2],13,7)
      }
      m.tube(cherry,[[-127,8,6],[-137,26,36],[-168,24,39],[-178,9,36]],[17,16,12,6],11,16)
    },79,pi/2,-159)
    const sovereign=b.part('The King rises',[-55,288,0],crown)
    const spring=b.part('Royal spring',[-55,170,0],m=>coil(m,O,28,226,12,4.7))
    return u=>{
      const tap=stroke(u,.095,.182,.2,.32)+stroke(u,.47,.564,.602,.736)
      const rise=stroke(u,.182,.32,.327,.465)+stroke(u,.564,.707,.779,.987)
      fist.rotation.z=-1.06*(1-tap)
      sovereign.position.y=288+166*rise
      sovereign.rotation.y=.64*rise
      spring.scale.y=(sovereign.position.y-170)/226
    }
  }],

  plank:[55,'Dirty pig','Able Seaman Pig','One good wipe and the porthole was spotless. The pig remained.',7.7,b=>{
    b.base(jade,659,471,'cushion')
    const m=b.m
    for(const k of signs)post(m,[k*188,302,0],22,walnut)
    m.at([0,328,0],O,()=>{
      plate(m,walnut,0,41,ring(223,64),[ring(166,64)])
      plate(m,brass,24,8,ring(219,64),[ring(169,64)])
      for(const r of [172,214])bezel(m,gilt,[0,0,28],r,5,64)
      radial(16,a=>screw(m,[192*sin(a),192*cos(a),29],9))
    })
    post(m,[0,328,-129],17)
    disc(m,nickel,[0,328,-48],13,169)
    const sailor=b.part('An immaculate sailor',[0,328,-56],pig)
    const nose=b.part('A sniff of sea air',[0,-17,82],m=>{
      m.bead(coral,O,[50,31,17],25,14)
      for(const k of signs)m.bead(damson,[k*17,0,15],[7,13,4],17,9)
    },sailor)
    const wiper=b.rock('The housekeeper',[0,132,130],m=>{
      m.rod(brass,O,[0,339,0],9,6)
      pin(m,[0,0,12],17)
      m.block(blueSteel,[0,221,0],[36,251,13],5)
      for(let i=0;i<18;i++)m.at([0,99+i*14,-14],[.26*sin(i),.14*cos(i),.14*sin(i*.6)],()=>{
        m.bead(i%2?paper:milk,O,[35,14,19],17,8)
        m.rod(sky,[-30,0,11],[30,0,11],2.1)
      })
    },54,pi,-181)
    return u=>{
      const peek=stroke(u,.31,.462,.615,.749)
      wiper.rotation.z=-1.11+2.22*stroke(u,.016,.303,.761,.98)
      sailor.position.z=-56+121*peek
      sailor.rotation.z=-.19*peek
      nose.position.z=82+13*peek*sin(10*tau*u)
    }
  }],

  lastWords:[62,'What my mother hopes','By Return of Hat','Not a mother in sight. Three little hats came off just the same.',8.2,b=>{
    b.base(damson,691,443)
    const m=b.m
    for(const k of signs)post(m,[254*k,547,-93],17,teak)
    m.rod(brass,[-279,547,-93],[279,547,-93],9)
    const locket=b.rock('The mothers’ message',[0,547,-30],m=>{
      for(let i=0;i<4;i++)m.at([0,-10*i,0],[0,i%2?pi/2:0,0],()=>bezel(m,gilt,O,8,2.6,15))
      disc(m,brass,[0,-121,0],91,22,48)
      disc(m,sky,[0,-121,11],84,4,44)
      bezel(m,gilt,[0,-121,12],87,4,44)
      heart(m,[0,-112,22],58)
      m.disc(nickel,[-91,-121,17],5,71)
    },64,pi,-165)
    const lid=b.part('A keepsake opens',[-91,-121,17],m=>{
      disc(m,rose,[91,0,19],90,12,48)
      m.disc(brass,O,7,63)
      for(const k of signs)m.at([91,0,19+k*6],[0,k<0?pi:0,0],()=>{
        bezel(m,gilt,O,85,3.4,48)
        radial(15,a=>m.at(O,[0,0,a],()=>{
          m.bead(leaf,[0,64,1],[7,14,2],12,6)
          m.rod(gilt,[0,53,2],[0,71,4],1.1)
        }))
        blossom(m,O,k>0?pink:milk,50,8)
      })
    },locket)
    const hats=[ink,sea,plum].map((p,i)=>{
      const x=179*(i-1)
      m.turn(walnut,[x,60,95],[[0,45],[9,46],[17,32],[23,16],[50,15],[54,20]])
      const rod=b.part(`Lift ${i+1}`,[x,106,95],m=>m.disc(brass,[0,50,0],6,100))
      const brim=b.part(`Answer ${i+1}`,[x,118,95],m=>hat(m,O,61,p,i===1?lemon:cherry))
      return {rod,brim}
    })
    return u=>{
      locket.rotation.z=.088*sin(2*tau*u)
      lid.rotation.y=-2.55*stroke(u,.038,.26,.79,.969)
      hats.forEach(({rod,brim},i)=>{
        const t=u-i*.158
        const tilt=stroke(t,.233,.329,.391,.493)
        brim.rotation.x=.63*tilt
        brim.position.y=124+87*stroke(t,.187,.272,.438,.546)
        rod.scale.y=(brim.position.y-106)/100
      })
    }
  }],

  tick:[72,'clipped at every joint','The Folding Uniform','A perfect fit at eight bells. At one tick, three sizes too tall.',6.9,b=>{
    b.base(plum,704,471,'cushion')
    const m=b.m
    for(const k of signs)m.at([-105+k*58,60,34],[0,-pi/2+.11*k,0],()=>shoe(m,O,159,ink))
    const measure=b.rock('One inexorable tick',[181,471,25],m=>{
      m.rod(rose,O,[0,-228,0],10,6)
      m.block(gilt,[0,-106,9],[25,49,9],3)
      disc(m,brass,[0,-228,0],49,28,37)
      bezel(m,gilt,[0,-228,13],45,4)
      jewel(m,[0,-228,14],30,jade)
      pin(m,[0,0,10],21)
    },86,pi,-168)
    m.rod(brass,[-204,133,0],[-6,133,0],8)
    const crossbars=sequence(3,i=>signs.map(k=>b.part(`Joint ${i+1} · ${k}`,[-105,0,10*k],m=>{
      m.block(k<0?teak:brass,O,[180,21,13],4)
      for(const x of [-76,0,76])pin(m,[x,0,8],9)
      m.rod(cherry,[-76,0,9],[76,0,9],2.4)
    })))
    const folds=sequence(4,i=>b.part(`Frock fold ${i+1}`,[-105,0,0],m=>{
      m.block(i%2?damson:plum,[0,0,-23],[161,23,28],5,12)
      m.rod(rose,[-81,0,0],[81,0,0],4)
      for(const k of signs) {
        m.block(cherry,[k*66,0,33],[49,22,32],5)
        jewel(m,[k*66,0,48],8,lemon)
      }
    }))
    const collar=b.part('A sudden loss of height',[-105,0,0],m=>{
      m.block(damson,[0,6,0],[218,29,67],8,23)
      radial(26,a=>m.at([0,25,0],[0,a,.23],()=>m.bead(milk,[0,0,55],[9,16,27],13,7)))
      m.at([0,25,81],O,()=>bow(m,45,sea))
      m.at([0,46,0],[0,0,-.06],()=>cavalier(m,68,plum))
      disc(m,brass,[-98,0,55],11,89)
    })
    const claw=b.part('Idle iron',[-98,0,91],m=>crook(m,43),collar)
    return u=>{
      const collapse=stroke(u,.226,.341,.76,.977)
      const h=101-71*collapse
      // Three scissor pairs; the end pins of one pair are the feet of
      // the next. The width follows the height, never a scale animation.
      crossbars.forEach((pair,i)=>pair.forEach((g,j)=>{
        g.position.y=133+(i+.5)*h
        g.rotation.z=signs[j]*Math.asin(h/152)
      }))
      folds.forEach((g,i)=>g.position.y=133+i*h)
      collar.position.y=133+3*h
      claw.rotation.z=2.11+collapse*(.92+.17*sin(3*tau*u))
      measure.rotation.z=.52*cos(5*tau*u)
    }
  }],

  boarding:[77,'no crocodile','A False Set of Teeth','Those dreadful jaws opened. Inside was a second set, all first teeth.',7.1,b=>{
    b.base(sea,691,478,'boat')
    bulwark(b.m,128,568,205)
    wavelet(b.m,[0,60,178],552,91,jade)
    const casework=b.rack('The expected visitor',[-176,283,0],m=>jaw(m,false),'y',73,36,-148)
    const lid=b.part('A very long lid',O,m=>jaw(m,true),casework)
    const smile=b.part('Twenty little pearls',[225,-12,-21],m=>{
      for(const k of signs) {
        m.tube(cherry,sequence<P>(33,i=>{
          const x=(i-16)/16
          return [105*x,19*x*x+k*19*(1-.8*x*x),8*cos(pi*x/2)]
        }),5,10)
        for(let i=0;i<10;i++) {
          const x=(i-4.5)/5.4
          m.bead(milk,[105*x,19*x*x+k*10*(1-.67*x*x),9*cos(pi*x/2)],
            [9.4,10*(1-.64*x*x),8],17,9)
        }
      }
    },casework)
    const tick=b.part('The borrowed beat',[227,-11,71],m=>{
      m.rod(gilt,O,[0,-71,0],4)
      disc(m,brass,[0,-71,0],22,14)
      jewel(m,[0,-71,8],16,sky)
      pin(m,O,11)
    },casework)
    return u=>{
      const open=stroke(u,.252,.471,.715,.815)
      casework.position.y=210+146*stroke(u,.036,.273,.824,.988)
      lid.rotation.z=.439*open
      smile.position.y=-12+75*stroke(u,.327,.506,.682,.785)
      tick.rotation.z=.66*cos(7*tau*u)
    }
  }],
} satisfies Drawer
