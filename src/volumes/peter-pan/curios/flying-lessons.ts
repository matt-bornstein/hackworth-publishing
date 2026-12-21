import {
  O, bezel, blueSteel, boxwood, brass, cherry, coral, cos, cycle, damson, disc, ebony, front,
  gilt, ink, jade, jewel, leaf, lemon, milk, nickel, oval, paper, pi, pink, plate, plum,
  post, radial, ring, rose, sea, sequence, signs, sin, sky, stroke, tau, teak, tone, umber,
  walnut, wire, type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { blossom, bow, coil, heart, petal, shoe, skeleton, star, thimble } from './notions'

function swallow(m:Workshop,l:number,p:Paint) {
  // A forked rudder, long navy primaries and a brick-red cheek; the birds
  // under the eaves and the tiny flock in the last cage use the same die.
  for(const k of signs)m.at([-.18*l,0,0],[k*.23,0,1.69],()=>{
    m.bead(p,[0,l*.34,k*.05*l],[l*.043,l*.342,l*.043],15,6)
    m.rod(gilt,[0,.15*l,k*.094*l],[0,.61*l,k*.043*l],l*.007,.2)
  })
  m.bead(p,O,[.384*l,.183*l,.151*l],28,12)
  m.bead(paper,[.041*l,-.078*l,0],[.312*l,.139*l,.143*l],21,9)
  m.bead(p,[.286*l,.113*l,0],[.166*l,.147*l,.145*l],24,12)
  m.bead(coral,[.336*l,.048*l,0],[.11*l,.091*l,.148*l],16,9)
  m.rod(rose,[.416*l,.108*l,0],[.559*l,.073*l,0],.044*l,.52)
  for(const k of signs)m.at([0,0,.141*l*k],[0,k>0?0:pi,0],()=>{
    jewel(m,[.356*k*l,.153*l,0],.032*l,ink)
    for(let j=0;j<6;j++)m.at([0,(.068-j*.023)*l,0],[0,0,k*(1.31+.11*j)],()=>{
      m.bead(j%2?p:blueSteel,[0,.14*l,.012*l],[.03*l,.28*l-j*.017*l,.026*l],16,5)
      m.rod(nickel,O,[0,.29*l,.034*l],l*.006,.3)
    })
  })
}

function fin(m:Workshop,p:Paint,k:number) {
  m.at(O,[0,0,-k*.43],()=>{
    // The halves fan independently at the narrow joint above the scales.
    const edge=sequence<XY>(30,i=>{
      const t=i*tau/30,h=(1+cos(t))/2
      return [k*(24*h+16*sin(2*pi*h)+37*sin(t)*(.21+h)),144*h]
    })
    plate(m,p,0,9,edge)
    wire(m,gilt,5,edge,1.9)
    for(const j of signs)m.tube(milk,[[0,0,6],[k*(17+4*j),54,6],[k*(-2+13*j),99,6],
      [k*(17+7*j),133,6]],[1,2.2,.55],7,16)
    for(let i=0;i<6;i++)m.bead(gilt,[k*(12*sin(i)+12),16+16*i,6],2.6)
  })
}

function panel(m:Workshop,p:Paint) {
  const pt=(u:number,v:number,k:number):P=>{
    const t=tau*5*u
    return [(u-.5)*(138+19*v),-(362-6*cos(t))*v,-k*1.75-(12+6*v)*sin(t)]
  }
  for(const k of signs)m.patch(k>0?p:damson,90,12,(u,v)=>{
    const [x,y,z]=pt(u,v,-k)
    return [x,y,z,.86+.15*cos(u*5*tau),u*302,v*362]
  },false,k>0)
  for(const v of [.022,.072,.88,.962,1])m.tube(v===.88?rose:gilt,
    sequence<P>(91,i=>pt(i/90,v,-1)),1.7,7)
  for(const u of [0,1])m.tube(gilt,sequence<P>(14,i=>pt(u,i/13,0)),2.1)
  for(let j=0;j<5;j++) {
    m.at([(j-2)*28,-320,2],O,()=>star(m,O,9,lemon))
    m.tube(rose,[[(j-2)*28,-350,0],[(j-2)*28,-368,0]],2.3)
    m.turn(gilt,[(j-2)*28,-368,0],[[-19,7],[-5,3],[0,4]],12)
  }
}

function paw(m:Workshop,k:number) {
  m.tube(ebony,[[0,0,0],[k*15,72,0],[0,138,0]],[24,34,29],18,18)
  for(let i=0;i<11;i++)m.tube(i%2?ink:ebony,[[(i-5)*4,0,13],[k*14+(i-5)*5,68,25],[(i-5)*5,121,14]],
    [1,8,2],7,11)
  m.bead(walnut,[0,157,0],[45,41,32],23,10)
  m.bead(ink,[0,154,28],[27,23,10],18,8)
  for(let i=0;i<4;i++) {
    const x=(i-1.5)*21,y=183+15*cos(i-1.5)
    m.bead(ebony,[x,y,3],[15,20,20],16,7)
    m.bead(ink,[x,y,21],[11,14,8],13,6)
  }
  jewel(m,[0,0,25],15)
}

function atomiser(m:Workshop) {
  m.turn(jade,O,[[0,69],[7,86],[17,81],[25,57],[38,57],[66,103],[101,119],[136,116],[157,101],
    [181,68],[199,38],[212,39]],42)
  for(const [y,r] of [[6,83],[34,57],[63,102],[157,102],[197,39]])m.hoop(gilt,[0,y,0],r,3,34)
  radial(18,(a,i)=>m.at(O,[0,a,0],()=>{
    m.tube(i%2?sky:rose,[[0,39,57],[8,78,111],[5,115,120],[-8,171,86],[0,197,39]],2.7,7,19)
    m.bead(gilt,[0,116,121],5)
  }))
  m.turn(brass,O,[[207,36],[213,42],[223,40],[230,24],[290,23],[298,32]],26)
  m.at([0,267,0],[0,0,-pi/2],()=>{
    m.turn(brass,O,[[0,18],[32,17],[46,11],[67,13],[89,21],[94,18],[89,10],[67,6]],24)
    for(const y of [31,42,75])m.hoop(rose,[0,y,0],16,2.3)
  })
}

function pennant(m:Workshop) {
  m.rod(brass,[0,-85,0],[0,140,0],6,4)
  m.bead(gilt,[0,137,0],11)
  // A swallow-tail with the emblem built up in milk glass, on both faces.
  const edge:XY[]=[[0,0],[209,0],[153,61],[209,119],[0,119]]
  plate(m,ink,0,7,edge)
  for(const k of signs)m.at([78,71,4*k],[0,k<0?pi:0,0],()=>{
    wire(m,gilt,0,edge.map(([x,y])=>[(x-78)*k,y-71]),1.4)
    const holes=signs.map(j=>ring(8,18,10).map<XY>(([x,y])=>[x+12*j,y+5]))
    holes.push([[0,-3],[5,-11],[-5,-11]])
    plate(m,paper,4,7,ring(32,29),holes)
    for(let i=-2;i<=2;i++)m.block(milk,[i*6,-27,8],[5,11,4],1)
    for(const j of signs) {
      m.rod(paper,[-52,-43-j*13,7],[52,-43+j*13,7],3.5)
      for(const q of signs)for(const l of signs)m.bead(milk,[q*52,-43+q*j*13+4*l,7],5.1)
    }
  })
}

function silhouette(m:Workshop,n:number) {
  const p=n===3?plum:ink
  const coat:XY[]=n===0?[[-13,25],[13,25],[16,6],[34,-32],[-35,-32]]:
    [[-15,25],[16,25],[13,-4],[22,-28],[-4,-23],[-21,-27],[-16,-2]]
  plate(m,p,0,9,coat)
  wire(m,blueSteel,4.6,coat,.96)
  for(const k of signs) {
    m.tube(p,[[k*11,16,0],[k*31,19+k*6,0],[k*53,16-k*9,0]],[7,5,3.5],9,9)
    m.bead(p,[k*52,16-k*9,0],[7,5,4],14,6)
    m.tube(p,[[k*11,-24,0],[k*18,-38,0],[10+k*23,-53,0]],[8,5,4],8,8)
    m.bead(p,[15+k*23,-54,0],[11,5,5],12,7)
  }
  disc(m,p,[0,38,0],18,11,26)
  for(let i=-2;i<=2;i++)m.bead(p,[7*i,49+4*cos(i),1],7)
  if(n===1) {
    m.block(p,[0,63,0],[34,25,10],2)
    m.block(p,[0,52,0],[54,6,15],2)
  }
  if(n===3)for(const k of signs)m.at([k*9,4,6],[0,0,-k*.67],()=>skeleton(m,26,6,blueSteel))
}

export const flyingLessons={
  pinch:[101,'pulling my hair','A Split End','Two ends of one plait. One has been thimbled. The other has been told about it.',5.8,b=>{
    b.base(damson,592,447)
    const m=b.m
    for(const k of signs)post(m,[k*169,503,-7],17)
    m.block(walnut,[0,511,-5],[418,42,80],8)
    m.at([0,511,35],O,()=>bow(m,88,pink))
    const braid=b.part('The disputed lock',[0,497,23],m=>{
      for(let i=0;i<3;i++) {
        const strand=(j:number,r:number):P=>{
          const a=tau*(i/3+j/32)
          return [13*sin(a),-2*j,r*cos(2*a)]
        }
        m.tube([teak,boxwood,walnut][i],sequence(112,j=>strand(j,8)),7,10)
        m.tube(gilt,sequence(112,j=>strand(j,14)),1.18,5)
      }
    })
    const clip=b.part('A fraying ribbon',[0,0,46],m=>{
      m.at(O,[0,0,pi/2],()=>bow(m,46,coral))
      disc(m,brass,[0,0,-12],5.5,25)
      m.bead(rose,O,10,16,8)
      for(const k of signs)m.tube(cherry,[[k*5,-6,0],[k*19,-22,0],[k*15,-51,0]],4,7,13)
    })
    const bar=b.rack('The sudden tug',[0,244,37],m=>{
      m.block(brass,[0,-46,-7],[211,24,18],3)
      m.rod(rose,O,[0,-46,-7],8)
      for(const k of signs)disc(m,blueSteel,[91*k,-46,0],15,38)
    },'y',59,44)
    const claws=signs.map(k=>b.part(`Pincers ${k}`,[91*k,-46,9],m=>{
      m.rod(brass,O,[0,130,0],9,4)
      m.rod(rose,O,[0,-50,0],5,8)
      m.bead(gilt,[0,130,0],14,17,9)
      jewel(m,[0,0,12],13)
      bezel(m,rose,[0,-53,0],20,5)
    },bar))
    m.at([-231,60,57],O,()=>thimble(m,41))
    const shut=Math.asin((91-24)/130)
    return u=>{
      const squeeze=stroke(u,.11,.286,.752,.876)
      const tug=stroke(u,.29,.354,.398,.502)+stroke(u,.51,.573,.624,.75)
      bar.position.y=222+58*tug
      claws.forEach((g,i)=>g.rotation.z=signs[i]*shut*squeeze)
      clip.position.y=bar.position.y-46+130*cos(shut)
      braid.scale.y=(497-clip.position.y)/222
    }
  }],

  slipper:[110,'swallows build in the eaves','The Upper Gallery','The swallows have heard the ending. They’re staying for the bit with the shoe.',7.1,b=>{
    b.base(jade,661,456,'cushion')
    const m=b.m
    for(const k of signs) {
      post(m,[k*258,409,-23],16)
      m.at([k*149,481,-23],[0,0,-.48*k],()=>{
        m.block(walnut,O,[343,27,177],4)
        for(let j=0;j<6;j++)m.at([j*53-127,17,0],[0,0,-.084*k],()=>{
          m.block(j%2?cherry:damson,O,[57,13,186],3)
          m.rod(gilt,[-27,0,96],[28,0,96],2)
        })
      })
      m.at([163*k,99,0],[0,0,.066*k],()=>{
        m.block(coral,O,[316,21,268],5,16)
        m.block(paper,[0,34,0],[307,49,251],6,12)
        for(let i=0;i<6;i++)m.outline(boxwood,[0,14+7*i,0],oval(306,252,12),1)
        for(let i=0;i<9;i++)m.rod(blueSteel,[-103,59,-65+16*i],[94+15*sin(i),59,-65+16*i],1.6)
      })
    }
    const listeners=signs.map(k=>b.rock(`A good seat ${k}`,[k*201,347,22],m=>
      m.at(O,[0,k>0?pi:0,0],()=>swallow(m,108,ink)),42,k>0?0:pi))
    const pop=b.part('The happy ending',[0,167,0],m=>{
      shoe(m,O,211,sky)
      m.at([-6,69,0],O,()=>blossom(m,O,milk,26))
    })
    const pleats=signs.map(k=>b.part(`Paper gusset ${k}`,[0,156,0],m=>{
      m.rod(paper,O,[k*87,0,0],9)
      m.rod(rose,[0,0,9],[k*87,0,9],2)
      disc(m,gilt,[k*87,0,0],11,20)
    }))
    return u=>{
      const reveal=stroke(u,.16,.508,.728,.96)
      const a=.14+.84*reveal
      pop.position.y=156+87*sin(a)
      pleats.forEach((g,i)=>g.rotation.z=signs[i]*a)
      listeners.forEach((g,i)=>g.rotation.z=signs[i]*(.45-.45*reveal+.102*sin((i+3)*tau*u)))
    }
  }],

  temptation:[141,'pockets','Catch of the Day','A pocket is very easy to sew. Getting a mermaid out again takes both hands.',6.5,b=>{
    b.base(leaf,536,458)
    const m=b.m
    const edge:XY[]=[[-175,350],[175,350],[171,133],[117,78],[0,62],[-124,78],[-171,133]]
    plate(m,sea,72,13,edge)
    plate(m,ink,-72,13,[edge[0],[-20,350],[-20,183],[-2,183],[-2,350],...edge.slice(1)])
    for(let i=1;i<edge.length;i++) {
      const [x,y]=edge[i], [a,h]=edge[(i+1)%edge.length]
      m.tube(sky,[[x,y,70],[x,y,-70]],7)
      m.patch(jade,7,1,(u,v)=>[x+(a-x)*v+4*sin(tau*u),y+(h-y)*v,140*u-70])
      const n=Math.round(Math.hypot(x-a,y-h)/14)
      for(let j=0;j<n;j++) {
        const stitch=(t:number):P=>[.94*(x+(a-x)*t),19+.94*(y+(h-y)*t),80]
        m.rod(milk,stitch(j/n),stitch((j+.65)/n),1.75)
      }
    }
    m.block(tone(sea,1.33),[0,328,81],[360,47,12],3)
    for(const k of signs)jewel(m,[k*159,328,89],8)
    m.at([0,215,81],O,()=>heart(m,O,64))
    const tail=b.rack('The long tail',[0,282,0],m=>{
      m.turn(jade,O,[[-95,49],[-69,58],[-30,39],[9,28],[29,35]],26,.73)
      for(let j=0;j<6;j++)radial(13,a=>m.at([0,14-15*j,0],[0,a+.23*j,0],()=>{
        m.bead(j%2?sea:sky,[0,0,30+j*5],[10,12,4],12,5)
      }))
      m.hoop(gilt,[0,21,0],32,3)
    },'y',84,31)
    const fins=signs.map(k=>b.part(`Fluke ${k}`,[k*17,18,0],m=>fin(m,k<0?jade:sky,k),tail))
    return u=>{
      const leap=stroke(u,.071,.311,.679,.97)
      tail.position.y=198+168*leap
      fins.forEach((g,i)=>g.rotation.z=-signs[i]*(.41+.245*sin(7*tau*u))*leap)
    }
  }],

  curtains:[149,'breathed so loudly','The Third Snore','Two curtains breathe like angels. The third is on its way to a career in opera.',7.2,b=>{
    b.base(cherry,650,497)
    const m=b.m
    for(const k of signs) {
      post(m,[k*254,516,52],16)
      m.bead(brass,[k*278,516,52],19,18,10)
    }
    m.rod(walnut,[-282,516,52],[282,516,52],9)
    const curtains=[damson,cherry,coral].map((p,i)=>{
      const x=154*(i-1)
      for(let j=-2;j<=2;j++)m.at([x+j*27,516,52],[0,pi/2,0],()=>bezel(m,gilt,O,15,3))
      return b.part(`Sleeper ${i+1}`,[x,503,52],m=>panel(m,p))
    })
    const cam=b.slide('The supply of air',[35,247,-51],m=>{
      m.turn(rose,O,[[-11,61],[-5,72],[6,72],[11,57]],34)
      m.tube(brass,[[19,9,0],[71,22,0],[116,67,0],[116,77,0]],7,9,22)
      m.turn(gilt,[116,55,0],[[0,8],[16,14],[33,36],[38,39],[37,31],[24,12]],29,1,false)
    },'y',52,pi,-185)
    const folds=b.part('Bellows under the bed',[35,60,-51],m=>{
      for(let j=0;j<7;j++) {
        m.turn(cherry,[0,26*j,0],[[0,57],[11,78],[15,78],[26,57]],32,1,false)
        m.hoop(gilt,[0,13+26*j,0],78,2.4,36)
      }
    })
    return u=>{
      const breath=3*tau*u-pi/2,loud=stroke(u,.49,.675,.887,.983)
      folds.scale.y=(cam(breath)-65)/182
      curtains.forEach((g,i)=>g.rotation.x=-(.105+.10*sin(breath-.31*i))*(i===2?1+1.81*loud:1))
    }
  }],

  alarm:[151,'flung up her paws','An Urgent Toast','All at number 27 in favour of going home at once, kindly raise both paws.',4.9,b=>{
    b.base(teak,660,446)
    const m=b.m
    for(const k of signs)post(m,[k*217,472,-19],16)
    m.block(ebony,[0,489,-19],[489,29,36],5)
    for(const k of signs) {
      m.tube(rose,[[92*k,502,-36],[95*k,512,-14],[92*k,491,0],[81*k,415,11]],4,8,16)
      m.rod(gilt,[k*119,162,-34],[k*199,92,-53],9)
    }
    const gong=b.part('Dinner gong',[0,416,11],m=>{
      m.at([0,-34,0],front,()=>m.turn(brass,O,[[-23,107],[-21,116],[-16,128],[-5,133],[6,121],
        [9,85],[12,69],[33,45],[39,23],[41,0]],53))
      bezel(m,umber,[0,-34,8],125,4.1,55)
      bezel(m,rose,[0,-34,11],77,2.8,43)
      for(const k of signs)jewel(m,[k*83,0,13],9,ink)
    })
    // Each 169 mm mallet arrests at the rim of the gong. Only then is the
    // gong free to swing away on its suspensions.
    const d=Math.hypot(174,217)
    const strike=Math.atan2(174,217)-Math.acos((d*d+169**2-146**2)/(338*d))
    const pair=signs.map(k=>b.rock(`Paw ${k}`,[k*174,165,92],m=>{
      paw(m,k)
      disc(m,rose,[0,169,-46],5,76)
      m.bead(gilt,[0,169,-86],13,22,11)
    },61,k<0?pi:0))
    // An oval link has actually opened. The two loose ends fall separately.
    for(const k of signs)m.at([85*k,119,118],[0,0,.452*k],()=>{
      disc(m,rose,O,14,18)
      for(let i=1;i<=4;i++)m.at([k*22*i,0,0],[i%2?pi/2:0,0,0],()=>{
        wire(m,blueSteel,0,oval(36,23,11),4)
      })
    })
    const chain=signs.map(k=>b.part(`Half link ${k}`,[k*85,119,118],m=>{
      for(let i=0;i<3;i++)m.at([-k*23*i,0,0],[i%2?pi/2:0,0,0],()=>{
        wire(m,blueSteel,0,oval(35,24,12,7),4)
      })
      m.tube(nickel,sequence<P>(26,j=>[-k*(69-15*cos((j-12.5)*.139)),12*sin((j-12.5)*.139),0]),5,8)
    }))
    return u=>{
      const call=stroke(u,.132,.32,.329,.627)
      pair.forEach((g,i)=>g.rotation.z=signs[i]*(-.702+(.702+strike)*call))
      chain.forEach((g,i)=>g.rotation.z=signs[i]*.49*stroke(u,.191,.254,.74,.9))
      gong.rotation.x=.192*sin(5*tau*(u-.32))*stroke(u,.32,.352,.392,.858)
    }
  }],

  lesson:[159,'went down instead of up','The Gravity Lesson','The bed has mastered flying. The slippers are still doing the exercises.',5.4,b=>{
    b.base(damson,667,465,'cushion')
    const m=b.m
    for(const k of signs)for(const j of signs) {
      m.turn(walnut,[k*211,60,85*j],[[0,18],[17,24],[31,14],[133,11],[146,19],[164,11]],17)
      m.bead(gilt,[k*211,231,85*j],18)
    }
    m.block(teak,[0,135,0],[431,35,180],6)
    m.outline(rose,[0,139,0],oval(434,192,16),3)
    const bed=b.slide('A flying mattress',[0,275,0],m=>{
      m.block(milk,O,[366,53,149],15,26)
      m.outline(coral,[0,7,0],oval(369,154,23),3,7)
      m.outline(blueSteel,[0,-19,0],oval(364,147,23),2.6)
      for(let i=-7;i<=7;i++)m.bead(pink,[22*i,-4,74],6)
    },'y',61,0,-176)
    const coils=signs.map(k=>b.part(`Divan spring ${k}`,[113*k,152,0],m=>coil(m,O,34,120,6,3.3)))
    const shoes=signs.map(k=>b.part(`Beginner ${k}`,[k*76,0,0],m=>shoe(m,O,133,k<0?sea:jade)))
    return u=>{
      const y=bed(2*tau*u-pi/2)
      coils.forEach(g=>g.scale.y=(y-178.5)/120)
      shoes.forEach((g,i)=>{
        const t=cycle(u*2-.479-i*.059)
        const jump=t<.41?sin(pi*t/.41):0
        g.position.y=y+26.5+(37-i*13)*jump
        g.rotation.z=signs[i]*.19*jump
      })
    }
  }],

  dust:[168,'I flewed','A Breath of Grammar','The instant Michael flewed, three perfectly good rules of grammar fell to the floor.',5.9,b=>{
    b.base(jade,701,477)
    const m=b.m
    m.at([-164,60,0],O,()=>atomiser(m))
    m.block(boxwood,[127,89,0],[257,56,159],7,22)
    m.outline(gilt,[127,114,0],oval(251,156,22),3)
    const pump=b.slide('The helpful puff',[-164,433,0],m=>{
      m.turn(rose,O,[[-12,29],[-3,51],[9,61],[14,57],[21,14]],32)
      m.bead(ink,[0,23,0],[18,11,19],18,8)
      jewel(m,[0,1,59],7)
    },'y',34,pi,-175)
    const bulb=b.part('Squeezebox',[-164,356,0],m=>{
      for(let i=0;i<4;i++) {
        m.turn(sea,[0,16*i,0],[[0,33],[7,52],[9,52],[16,33]],28,1,false)
        m.hoop(rose,[0,8+16*i,0],52,1.5)
      }
    })
    const boot=b.rack('Michael lets go',[137,302,0],m=>{
      shoe(m,[0,-83,0],169,cherry)
      for(const k of signs)m.at([-47,0,36*k],[.21*k,0,1.11],()=>petal(m,milk,71,20,16))
    },'y',102,41,-138)
    // Steel whiskers carry the motes; they fan out in a gust, then settle.
    const dust=sequence(8,i=>b.part(`Grain ${i+1}`,[-76,327,0],m=>{
      const length=57+9*i
      m.tube(nickel,[[0,0,0],[length*.5,-9,i],[length,0,i*4]],1,5,9)
      star(m,[length,0,i*4],9+i*.7,i%2?lemon:pink)
    }))
    return u=>{
      const puff=stroke(u,.134,.288,.451,.792)
      bulb.scale.y=(pump(pi/2-pi*puff)-365)/64
      boot.position.y=200+204*stroke(u,.301,.476,.656,.971)
      dust.forEach((g,i)=>g.rotation.z=(i-3.5)*(.069+.315*stroke(u,.274,.41,.56,.714)))
    }
  }],

  topper:[183,'Sunday hat','A Change of Profession','It was only Friday. By Sunday the hat would know quite a number of pirate songs.',6.9,b=>{
    b.base(ink,617,480,'boat')
    const m=b.m
    // A proper open hat, with a slot through the crown for a retracting flag.
    m.turn(ink,[-22,60,0],[[0,164],[12,178],[24,211],[33,222],[43,207],[49,145],[75,129],
      [139,127],[227,144],[241,152],[247,145],[249,135],[227,126],[151,119],[32,109]],48,.75,false)
    for(const [y,r] of [[97,218],[120,143],[155,129],[298,149]])
      m.outline(gilt,[-22,y,0],ring(r,52,r*.75),3.1,8)
    m.at([-22,153,96],O,()=>bow(m,83,damson))
    const mast=b.rack('A new profession',[-118,284,0],m=>m.at([0,-45,0],O,()=>pennant(m)),'y',90,38,-181)
    const brim=b.rock('Sunday best',[0,161,122],m=>{
      m.at([22,0,0],O,()=>bow(m,52,coral))
      jewel(m,O,18)
    },58,pi,-127)
    const plume=b.part('A port-side feather',[-136,143,64],m=>skeleton(m,172,35,sky))
    return u=>{
      const hoist=stroke(u,.161,.519,.771,.967)
      mast.position.y=194+180*hoist
      brim.rotation.z=tau*hoist
      plume.rotation.z=.179+1.168*hoist+.075*sin(tau*u*7)
    }
  }],

  shadows:[185,'Not three figures, four','One for Luck','The fourth shadow knows exactly where to stand when grown-ups are counting.',8.3,b=>{
    b.base(sky,676,420)
    const m=b.m
    m.block(paper,[0,332,-69],[503,491,21],4)
    for(let i=0;i<24;i++)m.rod(milk,[-231+i*20,99,-56],[-231+i*20,553,-56],3.5)
    for(const k of signs) {
      m.block(teak,[k*266,329,-27],[42,537,111],6)
      m.block(walnut,[0,327+k*245,-7],[582,38,99],6)
      m.rod(gilt,[249*k,111,26],[249*k,556,26],4)
      m.at([k*267,333,42],O,()=>blossom(m,O,jade,19))
    }
    const arms=b.rock('The nursery roundabout',[0,330,-19],m=>{
      radial(3,a=>m.at(O,[0,0,a],()=>m.rod(blueSteel,O,[0,134,0],2.9)))
      disc(m,brass,O,21,28)
      heart(m,[0,0,16],22)
    },91,pi,-162)
    const extra=b.part('A late reckoning',[0,330,29],m=>{
      m.rod(rose,O,[0,134,0],2.5)
      jewel(m,O,13)
    })
    const company=sequence(4,i=>b.part(`Shadow ${i+1}`,O,m=>{
      silhouette(m,i)
      disc(m,blueSteel,[0,0,-13],6,28)
    },i===3?extra:arms))
    return u=>{
      arms.rotation.z=tau*u
      const reveal=stroke(u,.171,.539,.734,.968)
      extra.rotation.z=arms.rotation.z+1.11*reveal
      company.forEach((g,i)=>{
        const t=i*tau/3
        g.position.set(-134*sin(t),134*cos(t),24)
        g.rotation.z=-(i===3?extra:arms).rotation.z+.134*sin(tau*4*u+t)
      })
    }
  }],

  away:[191,'birds were flown','An Empty Cage','The stars left the door open for less than a second. It was quite a long second.',7.4,b=>{
    b.base(sea,670,471,'oval')
    const m=b.m
    // A birdcage cut into two leaves. Each half includes its own top and
    // bottom band, so there is a clear lane through the front when opened.
    m.turn(jade,[0,60,0],[[0,164],[18,192],[23,193],[31,165],[52,175]],42)
    for(const y of [76,110])m.hoop(gilt,[0,y,0],y===76?191:175,4,51)
    const halves=signs.map(k=>b.part(`Birdcage ${k}`,[k*164,115,0],m=>{
      for(let j=0;j<=12;j++) {
        const a=j*pi/12,yaw=sin(a)
        m.tube(j%3?brass:rose,[[0,-4,0],[0,282,0],[-k*43,353,0],[-k*150,384,0]].map<P>(([x,y])=>
          [k*((164+k*x)*yaw-164),y,(164+k*x)*cos(a)]),j%3?3:6,9,21)
      }
      for(const y of [5,37,256,280])m.tube(gilt,sequence(39,i=>[
        k*164*(sin(i*pi/38)-1),y,164*cos(i*pi/38)]),4,8)
      m.bead(cherry,[-142*k,388,0],20,18,11)
    }))
    const wheel=b.rock('The lookout',[0,474,-86],m=>{
      star(m,O,52,lemon)
      disc(m,rose,[0,0,14],19,5)
      m.bead(ink,[0,9,19],[11,5,4])
      m.tube(ink,[[-7,-6,19],[0,-12,19],[7,-6,19]],1.8,6,8)
    },68,0,-181)
    const birds=[ink,jade,sky].map((p,i)=>b.part(`A fugitive ${i}`,O,m=>{
      swallow(m,84,p)
      m.rod(blueSteel,[0,-3,0],[0,-27,0],3)
    }))
    const lift=b.part('The escaping perch',[0,123,0],m=>{
      m.rod(brass,[-124,0,0],[124,0,0],7)
      for(const k of signs)m.bead(gilt,[124*k,0,0],12)
    })
    return u=>{
      const fly=stroke(u,.247,.409,.668,.806),open=stroke(u,.157,.302,.811,.959)
      halves.forEach((g,i)=>g.rotation.z=-signs[i]*.42*open)
      wheel.rotation.z=-.89*stroke(u,.07,.18,.322,.778)
      lift.position.set(78*fly,149+299*fly,24+111*fly)
      birds.forEach((g,i)=>{
        g.position.copy(lift.position)
        g.position.x+=85*(i-1)
        g.position.y+=27
        g.rotation.z=.15*fly*sin(3*tau*u+i)
      })
    }
  }],
} satisfies Drawer
