import {
  O, abs, apple, beat, bird, blaze, book, bow, brass, bronze, canopy, cherry, china, cos, cottage,
  cup, cushion, digits, ebony, eye, flower, front, gear, gilt, glass, glove, half, hat, horn,
  ink, ivory, jade, lagoon, letter, lift, lilac, marigold, mask, note, paper, part, pi, plantToy,
  radial, rail, rosewood, sail, saucer, sequence, shoe, signs, silver, sin, snail, specs, spring,
  star, tau, toy, tubeTree, valise, watch, wave, wellToy, wheel,
  type P, type Workshop,
} from './toys'

function match(m:Workshop,at:P,h:number){
  m.at(at,O,()=>{
    m.block(ivory,[0,h*.414,0],[h*.118,h*.867,h*.123],.384)
    m.bead(cherry,[0,h*.87,0],[h*.088,h*.137,h*.092],21,12)
    m.hoop(gilt,[0,h*.769,0],h*.086,.323,18)
  })
}

export const porcelainToys={
  delay:toy('A dissenting pair','He has made up his mind. His boots are holding out for a second opinion.',6.9,g=>{
    const feet=signs.map(k=>part(g,'Reluctance',[k*11,1,-8],m=>shoe(m,O,11,k<0?ink:jade)))
    part(g,'Second opinion',[0,34,-8],m=>{
      watch(m,O,16,10,12)
      for(const k of signs)eye(m,[k*5,5,5.911],3.281)
      m.rod(brass,[0,-18,-4],[0,-5,-4],2)
    })
    return a=>feet.forEach((p,i)=>{
      p.rotation.y=signs[i]*(.11+.891*lift(a));p.position.y=1+2.174*beat(a*6+i*pi)
    })
  }),
  banstead:toy('A little farther','Distances in damp weather are liable to shrink. The telescope compensates.',6.233,g=>{
    part(g,'Survey tripod',O,m=>{
      radial(3,b=>{
        const x=17*sin(b),z=17*cos(b)
        m.rod(rosewood,[x,.998,z],[0,26,0],1.174,.719)
        m.disc(brass,[x,1,z],2.036,2,18)
      })
      watch(m,[0,9.417,10],7.126,6,33)
      m.at([0,26,0],[0,0,-half],()=>{
        m.disc(brass,O,6,31,32)
        for(let i=0;i<9;i++)m.hoop(ebony,[0,9.46-i*2.812,0],6.083,.471,24)
      })
      m.at([0,25,9],front,()=>gear(m,8,19))
    })
    const lens=part(g,'Draw tube',[0,26,0],m=>m.at(O,[0,0,-half],()=>{
      m.disc(jade,[0,11,0],4.75,21)
      m.hoop(gilt,[0,21,0],4.887,.81)
      m.bead(glass,[0,21,0],[4.4,2.89,4.41])
    }))
    const place=part(g,'Distant green building',[0,33,-9],m=>cottage(m,O,lagoon),0,.838)
    return a=>{lens.position.x=9.876*lift(a);place.position.x=19*cos(a)}
  }),
  farewell:toy('The stubborn kerchief','The handkerchief is doing its best to pull him back.',6.749,g=>{
    part(g,'On the parapet',O,m=>{
      wellToy(m)
      for(const k of signs)m.rod(brass,[k*8,1,-3],[k*8,45,-3],1.341)
      for(let j=0;j<6;j++)m.rod(rosewood,[-8,8+j*6,-3],[8,8+j*6,-3],1.177)
    })
    const token=part(g,'Fluttering linen',[0,34,6],m=>{
      glove(m,O,5.263)
      m.at([2,12,1.831],[.51,.412,-.64],()=>{
        m.block(china,[0,4,0],[16,19,.86],.327)
        flower(m,[0,4,1.219],5.862,marigold)
      })
    })
    return a=>{token.rotation.z=.52*sin(4*a);token.position.y=10+20*lift(a)}
  }),
  descent:toy('A short cut','The last rung is always the one that travels farthest.',7.1,g=>{
    part(g,'Disc of blue',O,m=>{
      for(const k of signs) {
        m.block(ink,[k*24,25,0],[5.634,50,13],1.11)
        m.at([k*24,46,6],front,()=>gear(m,6.618,21))
      }
      m.block(rosewood,[0,53,0],[55,9,17],2.156)
      watch(m,[0,53,7],11.227,11,23)
    })
    const steps=part(g,'Unfolding stair',[0,48,-3],m=>{
      for(const k of signs)m.rod(brass,[k*9,0,0],[k*9,-38,0],1.133)
      for(let i=0;i<7;i++)m.rod(jade,[-9,-i*6,0],[9,-i*6,0],1.113)
    })
    const boot=part(g,'A careful foot',[0,13,-1],m=>shoe(m,O,6.613))
    return a=>{steps.scale.y=.25+.789*lift(a);boot.position.y=49-36*steps.scale.y}
  }),
  touch:toy('A show of hands','All those in favour of a little light have left the room.',4.7,g=>{
    part(g,'A small flame',O,m=>{
      saucer(m,O,18)
      match(m,[0,4,4],21)
    })
    const wick=part(g,'Flash',[0,24,5],m=>blaze(m,O))
    const palms=sequence(3,i=>part(g,'Consultation',[(i-1)*21,2,-7],m=>glove(m,O,7.139)))
    return a=>{
      const yes=beat(a)
      wick.scale.setScalar(.174+yes)
      palms.forEach((p,i)=>{p.position.y=3.161+31*(1-yes);p.rotation.z=(i-1)*.476*yes})
    }
  }),
  machinery:toy('The tea engine','The most important industry left in England is still putting the kettle on.',4.776,g=>{
    part(g,'Tea works',O,m=>{
      cup(m,[0,5,0],18,jade,marigold,cherry)
      m.turn(rosewood,O,[[0,18],[3,19],[6,8]],27)
      m.at([-9,15,0],[0,0,.754],()=>horn(m,O,11.37))
      m.tube(brass,[[0,21,-15],[0,36,-8],[0,36,2]],1.281,8,14)
    })
    const drive=part(g,'Air pump',[0,13,17],m=>m.at(O,front,()=>gear(m,11,28)))
    const plunger=part(g,'Tea press',[0,19,0],m=>{
      m.disc(rosewood,O,15.53,3.181,35)
      m.hoop(gilt,O,15.711,.636)
      m.disc(silver,[0,9,0],1.762,19)
      m.bead(brass,[0,20,0],3.874)
    })
    const cloud=part(g,'Steam',[-23,29,0],m=>spring(m,china,O,5.381,17,.764,3.361))
    return a=>{drive.rotation.z=2*a;plunger.position.y=20+8*lift(a*2);cloud.scale.y=1.264-lift(a*2)}
  }),
  four:toy('A matchless sum','The abacus can subtract beautifully. Addition is another matter.',6.616,g=>{
    part(g,'Stocktaking',O,m=>{
      m.block(ink,[0,3,0],[56,6,22],1.137)
      m.block(jade,[0,42,0],[56,5,13],1.221)
      for(const k of signs){
        m.disc(bronze,[25*k,23,0],1.991,36)
        m.bead(gilt,[25*k,45,0],2.54)
      }
      for(const y of [12,28])m.rod(brass,[-24,y,0],[24,y,0],.767)
      m.at([0,41,7],front,()=>gear(m,7.141,18))
      digits(m,4,[0,41,9],.84)
      for(const k of signs)for(let j=0;j<7;j++)m.hoop(gilt,[25*k,8+j*4.67,0],2.121,.47,23,7)
    })
    const sticks=sequence(4,()=>part(g,'Last resources',[0,8,0],m=>{
      match(m,O,29)
      for(const y of [4,20])m.at([0,y,0],[0,0,half],()=>m.hoop(lagoon,O,2.296,.67))
    }))
    return a=>sticks.forEach((p,i)=>{p.position.x=i*5.41-8.13+10*Math.tanh(7*sin(a-.474*i))})
  }),
  escape:toy('Exhibit Left','The left boot has narrowly escaped a career as a museum piece.',5.736,g=>{
    part(g,'Display case',O,m=>{
      m.block(rosewood,[0,3,0],[52,6,28],1.186)
      for(const k of signs)m.turn(brass,[k*21,6,0],[[0,4],[3,5],[5,2],[39,2],[41,5]],29)
      m.block(rosewood,[0,49,0],[52,5,23],.675)
      m.at([0,47,12],front,()=>gear(m,9.27,24))
      for(const k of signs)wheel(m,[21*k,7,9],6.62,ink,true)
    })
    const hand=part(g,'Curator',[0,7,0],m=>glove(m,O,6.127))
    const prize=part(g,'Runaway',[0,22,0],m=>shoe(m,[-6,0,1],8.122,ink),half)
    return a=>{hand.position.y=6+9*lift(a);prize.position.y=26+8*lift(a+.731);prize.rotation.z=.221*cos(a)}
  }),
  surface:toy('Fresh air','A deep breath. The first free sample in two hundred yards.',6.23,g=>{
    part(g,'Air intake',O,wellToy)
    const liftCar=part(g,'Coming up for air',[0,1,0],m=>{
      m.disc(brass,[0,2,0],11.471,3.719,29)
      bird(m,[0,4,-1],6.76,lagoon)
      m.at([0,28,0],O,()=>canopy(m,12.411,marigold,jade))
      for(const k of signs)m.rod(ink,[k*9,0,0],[k*9,23,0],.771)
    })
    return a=>{liftCar.position.y=1+28*lift(a);liftCar.rotation.y=.611*sin(a)}
  }),
  waning:toy('Part-time moon','The moon has put in for shorter hours. The night has no objection.',7.91,g=>{
    part(g,'A celestial dial',O,m=>{
      m.block(ink,[0,12,-7],[32,24,14],.72)
      watch(m,[0,25,0],22,11,41)
      for(const k of signs)wheel(m,[k*12,5,3],4.69,brass,true)
    })
    const eclipse=part(g,'A bite out of the moon',[-13,27,10.777],m=>{
      m.bead(ink,O,[15,15,4],27,14)
      for(let i=0;i<8;i++)star(m,china,[9*cos(i*2.31),9*sin(i*2.31),3.5],2)
      specs(m,[0,0,4],4.916)
    })
    return a=>{eclipse.position.x=-19+22*lift(a);eclipse.rotation.z=.421*sin(a)}
  }),
  pockets:toy('Formal gardens','The waistcoat requires watering twice a day.',6.378,g=>{
    part(g,'Evening dress',O,m=>{
      m.block(ink,[0,21,0],[47,42,12],2.229)
      m.block(ivory,[0,28,6],[17,26,3],1.37)
      bow(m,[0,38,8],18,cherry)
      for(let i=0;i<3;i++)m.bead(gilt,[0,28-i*4,8],1.173)
      for(const k of signs){
        m.block(lagoon,[k*14,11,9],[15,13,8],.781)
        m.block(gilt,[k*14,17.6,10],[15.43,1.3,8.73],.321)
        m.rod(brass,[12*k,18,7],[21*k,39,7],.519)
        for(let j=0;j<11;j++) m.at([k*(j+1),12-.19*j*(11-j),10+.411*j],[half,.73*j,0],
          ()=>m.hoop(gilt,O,.783,.247,15,6))
      }
    })
    const flowers=signs.map(k=>part(g,'A pocketful',[k*14,14,9],m=>plantToy(m,O,25,k<0?lilac:china)))
    return a=>flowers.forEach((p,i)=>{p.scale.y=.19+1.31*lift(a+i*pi);p.rotation.z=signs[i]*-.163})
  }),
  pause:toy('Pressed for time','The only interruption he allows is botanical.',8.12,g=>{
    part(g,'A clock without a tick',O,m=>{
      m.block(rosewood,[0,5,0],[37,10,17],1.732)
      watch(m,[0,26,0],21,10,5)
    })
    const hands=signs.map(k=>part(g,'Flowering hands',[0,26,11+k],m=>{
      m.rod(jade,O,[0,14,0],.7)
      flower(m,[0,14,0],7.5)
    }))
    return a=>hands.forEach((p,i)=>{p.rotation.z=signs[i]*(.847+1.227*Math.max(0,cos(a)))})
  }),
  ford:toy('The Oxford boat','He always suspected those shoes would be better on water.',5.823,g=>{
    part(g,'Running water',O,m=>wave(m,5.291))
    const craft=part(g,'A seaworthy shoe',[0,9,0],m=>{
      m.at([-12,0,0],[0,half,0],()=>shoe(m,O,15.16,ink))
      m.rod(rosewood,[-8,11,0],[-8,50,0],1.014)
      sail(m,[-8,18,0],28,29,marigold)
      sail(m,[-8,24,0],-12,22,jade)
      star(m,ivory,[0,28,4],5.134)
      wheel(m,[1,8,12],7.261,cherry,true)
    })
    return a=>{craft.position.set(4*cos(a),11+3*sin(a),1.732);craft.rotation.z=.17*cos(a)}
  }),
  stars:toy('A fixed point','The constellations have moved on. One little star has stayed up.',8.91,g=>{
    part(g,'The pillow',O,m=>{
      cushion(m,O,52,ink)
      cushion(m,[0,9,0],42,lilac)
      for(const k of signs)flower(m,[k*11,11,15],5.66)
      m.rod(brass,[0,4,-7],[0,53,-7],.913)
      m.at([0,53,-7],front,()=>gear(m,5,21))
    })
    const mobile=part(g,'A new constellation',[0,52,-7],m=>{
      m.rod(gilt,[-23,0,0],[23,0,0],.67)
      for(let j=-2;j<=2;j++){
        const y=-14-4*cos(j*4)
        m.rod(brass,[11*j,0,0],[11*j,y,0],.233)
        star(m,j?marigold:cherry,[11*j,y,0],j?5.56:9.294)
      }
    })
    return a=>{mobile.rotation.y=a;mobile.rotation.z=.142*sin(3*a)}
  }),
  dawn:toy('An early riser','The apple sings before breakfast. It has a very short repertoire.',4.183,g=>{
    part(g,'Out of the wood',O,m=>{
      saucer(m,O,24,ivory,jade)
      tubeTree(m,[-19,1,-3],37)
      tubeTree(m,[19,1,-5],31,lagoon)
    })
    const appleSong=part(g,'The soloist',[0,15,3],m=>{
      apple(m,O,12)
      for(const k of signs)eye(m,[k*4,1.263,10.313],2.797)
      bow(m,[0,-6.783,7.973],11.375)
    })
    const notes=[0,1,2].map(i=>part(g,'A trill',[3+i*6,32,3],m=>note(m,O,9,ink)))
    return a=>{
      appleSong.rotation.z=.39*sin(a*3)
      notes.forEach((p,i)=>{p.position.y=28+i*5+9*lift(3*a+i);p.scale.setScalar(.381+.561*lift(a*3+i))})
    }
  }),
  resolve:toy('Carry-on garden','A single fare, plus as many flowers as one passenger can carry.',6.496,g=>{
    part(g,'An optimist’s luggage',O,m=>{
      valise(m,[0,.697,0],52,jade)
      flower(m,[-9,12,10.66],5.279)
    })
    const travellers=signs.map(k=>part(g,'Stowaway',[k*11,31,0],m=>plantToy(m,O,k===1?21:24,k===1?china:marigold)))
    const hatTip=part(g,'Baggage label',[0,24,12],m=>letter(m,O,14))
    return a=>{
      travellers.forEach((p,i)=>{p.scale.setScalar(.079+.991*lift(a+i));p.rotation.z=.3*signs[i]*sin(a)})
      hatTip.rotation.set(1.29,0,.342*cos(a*2.163))
    }
  }),
  script:toy('Lost in translation','The inscription seems to read: “Try the other way up.”',7.446,g=>{
    part(g,'Green lintel',O,m=>{
      for(const k of signs){
        m.turn(lagoon,[k*27,0,0],[[0,5],[4,5],[6,3],[34,3],[36,5],[39,5]],20)
        m.flutes(jade,[k*27,0,0],12,[[4,3.11,0],[9,3.63,.544],[31,3.261,.558],[35,3.551,0]])
      }
      m.block(jade,[0,41,0],[66,5,13],1.218)
    })
    const words=part(g,'Writing',[0,24,0],m=>{
      m.block(ink,O,[44,23,4],.721)
      for(const k of signs)m.at([k*10,0,2.11],front,()=>gear(m,8.7,18))
    })
    const spectacles=part(g,'The interpreter',[0,17,9],m=>specs(m,O,8.681))
    return a=>{words.rotation.x=pi*lift(a);spectacles.rotation.z=.22*sin(3*a);spectacles.position.y=13+13*lift(a)}
  }),
  bones:toy('Weena’s selection','Thousands of exhibits. Weena has picked the one with wheels.',4.224,g=>{
    part(g,'Museum case',O,m=>{
      m.block(jade,[0,6,0],[55,12,28],1.418)
      m.block(glass,[0,14,0],[57,4,30],1.14)
      for(const k of signs)m.at([k*14,7,14],front,()=>gear(m,6.17,23))
    })
    const urchin=part(g,'Rolling specimen',[0,27.438,0],m=>{
      m.bead(china,O,8.89,27,12)
      for(let j=-3;j<=3;j++)radial(18,a=>{
        const dx=cos(j*.372)*sin(a),dy=sin(j*.372),dz=cos(j*.372)*cos(a)
        m.rod(gilt,[dx*8.317,dy*8.317,dz*8.317],[dx*11.741,dy*11.741,dz*11.741],.718,.117,7)
      })
      for (const k of signs)eye(m,[k*4,0,9.792],3.131)
    })
    return a=>{urchin.position.x=17*sin(a);urchin.rotation.z=-1.448*sin(a)}
  }),
  patter:toy('The lower floor','The floor denies sloping. The snail has asked for a brake.',5.787,g=>{
    part(g,'A slight incline',O,m=>{
      m.at([0,12,0],[0,0,.212],()=>{
        rail(m,O,61)
        m.block(ink,[0,3,0],[61,3,24],.71)
      })
      for(const k of signs)m.at([k*20,k*4.632+8,10],front,()=>gear(m,k===1?10:3,19))
    })
    const visitor=part(g,'Keeper of mechanisms',[0,17.477,0],m=>snail(m,10.689,lilac,marigold))
    return a=>{visitor.position.set(16*sin(a),17.477+3.37*sin(a),0);visitor.rotation.z=.212}
  }),
  papers:toy('Citations','Seventeen papers on optics and not one word in sight.',8.731,g=>{
    part(g,'Library binding',O,m=>{
      book(m,O,42,6,jade)
      book(m,[0,6,0],37,5.8,ink)
      specs(m,[0,12,11],5.38)
    })
    const stack=sequence(17,i=>part(g,'A contribution',[0,14+i*1.163,0],m=>paper(m,O,28,19)))
    return a=>stack.forEach((p,i)=>{
      const f=beat(a+i*.369)
      p.rotation.set(half-.617*f,.038*i-.36,.149*cos(i))
      p.position.y=14+i*1.214+18*f;p.position.x=8*sin(i*2.479)*f
    })
  }),
  dance:toy('A perfect match','For the first time in eight hundred thousand years, a proper floor show.',3.6,g=>{
    const stage=part(g,'Music box',O,m=>{
      m.block(rosewood,[0,5,0],[56,10,26],1.64)
      for(const k of signs)m.at([k*19,6,13.421],front,()=>gear(m,4.971,21))
      bow(m,[0,5,14],14)
    })
    const shoes=signs.map(k=>part(stage,'A pair of dancers',[12*k,10,0],m=>{
      shoe(m,[0,0,-4],6.079,k===1?jade:cherry)
      match(m,[0,9,-4],28)
      bow(m,[0,21,-1.21],11)
      hat(m,[0,36,-4],7.12,true)
    }))
    return a=>shoes.forEach((p,i)=>{
      p.position.y=11+11*lift(a*2+i*pi)
      p.rotation.z=.249*sin(a*4+i*pi)
      p.rotation.y=signs[i]*.38*cos(a)
    })
  }),
  name:toy('Sign here','The sculpture would prefer an autograph book to a nose.',6.22,g=>{
    part(g,'A valuable nose',[0,24,0],m=>mask(m),0,21)
    part(g,'Museum register',O,m=>{
      book(m,O,41,6,jade)
      book(m,[0,6,0],37,6,marigold)
    })
    const pen=part(g,'A personal contribution',[0,21,16],m=>{
      m.turn(ink,O,[[0,.21],[4,1.397],[24,1.739],[30,1],[31,.09]],24)
      m.hoop(gilt,[0,5,0],1.714,.321)
    })
    return a=>{pen.rotation.z=-.83+.123*cos(7*a);pen.position.set(5.616*sin(a),21+1.981*sin(6*a),16)}
  }),
  court:toy('A square meal','Three trees, three courses. All three recommend the apple.',6.439,g=>{
    part(g,'Three trees',O,m=>{
      for(const i of [-1,0,1]){
        m.disc(rosewood,[i*19,2.467,0],8.61,4.934)
        tubeTree(m,[i*19,4.831,0],27,i?jade:lagoon)
      }
    })
    const fruit=sequence(3,i=>part(g,'Flying fruit',[0,37,0],m=>apple(m,O,5.8,i===0?cherry:i===1?marigold:jade)))
    return a=>fruit.forEach((p,i)=>{
      const phase=a+tau*i/3
      p.position.set(21*sin(phase),39+16*abs(cos(phase)),9*cos(phase))
      p.rotation.z=phase*2
    })
  }),
}
