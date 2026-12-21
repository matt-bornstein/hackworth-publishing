import {
  O, abs, basket, beat, blaze, book, bow, brass, bronze, butterflyToy, canopy, cherry, china, cos,
  cottage, cup, disc, ebony, eye, flower, front, gear, gilt, glass, glove, gramophone, half, hat, hinge,
  ink, ivory, jade, lagoon, letter, lift, lilac, marigold, paper, part, pi, pot, radial, rosewood,
  saucer, sequence, shoe, signs, silver, sin, sofa, specs, spring, sun, timepiece, tinyMachine, toy,
  traveller, tubeTree, watch, wax, wheel, wine, type P, type Workshop,
} from './toys'

function cube(m:Workshop,r:number) {
  for(const k of signs)for(const j of signs)for(const i of signs){
    const at:P=[k*r,j*r,i*r]
    m.bead(gilt,at,r*.112,14,7)
    if(k<0)m.rod(lagoon,at,[r,j*r,i*r],r*.049)
    if(j<0)m.rod(brass,at,[k*r,r,i*r],r*.049)
    if(i<0)m.rod(jade,at,[k*r,j*r,r],r*.049)
  }
}

export const richmondToys={
  cube:toy('Solid evidence','The cube has applied for an extension. Three were plainly insufficient.',8,g=>{
    const outer=part(g,'Three dimensions',[0,29,0],m=>cube(m,18))
    const inner=part(g,'Duration',[0,29,0],m=>{cube(m,10);watch(m,O,9,4,0)})
    part(g,'Plumb line',O,m=>{
      m.disc(ebony,[0,2,0],10,4)
      m.rod(brass,O,[0,28,0],1.176)
      m.hoop(gilt,[0,4,0],9,.797)
    })
    const torque=part(g,'Fourth-axis drive',[0,5,0],m=>gear(m,10,24))
    return a=>{
      torque.rotation.y=-a
      outer.rotation.set(.19*sin(a),a,.08*cos(a))
      inner.rotation.y=-a
      inner.scale.setScalar(.727+.52*lift(2*a))
    }
  }),
  portrait:toy('One sitter, four bills','Four generations, and the very same gentleman owes the photographer.',12,g=>{
    const stand=part(g,'Four ages',[0,20,0],m=>{
      m.disc(rosewood,O,15,26,4)
      radial(4,(a,i)=>m.at(O,[0,a+pi/4,0],()=>{
        m.at([0,0,10.9],front,()=>{
          m.disc(ink,O,9.413,.981)
          m.hoop(gilt,[0,.382,0],9.423,.623,36)
        })
        m.bead(ivory,[0,0,12.34],[4.717,5.691,3.215],20,11)
        for(const k of signs){
          eye(m,[k*1.737,1.012,15.27],1.111)
          if(i>1)m.bead(i===3?silver:bronze,[k*1.591,-1.176,15.454],[1.744,.768,.751])
        }
        if(i%2)specs(m,[0,1.17,16.55],1.583)
        bow(m,[0,-6.4,14.823],i*1.2+4)
      }))
    })
    part(g,'Studio stool',O,m=>{
      m.turn(rosewood,O,[[0,17],[2,18],[3,14],[5,7],[7,6]],32)
      hat(m,[0,33.6,0],12,true)
    })
    return a=>{stand.rotation.y=a-pi/4-.19*sin(a*4)}
  }),
  balloon:toy('Up to a point','Gravity has lodged an appeal. The basket is still rising.',6.4,g=>{
    const craft=part(g,'Aeronaut',[0,0,0],m=>{
      basket(m,O,9,8)
      for(const k of signs)for(const j of signs)m.rod(brass,[8*k,8,5*j],[13*k,32,8*j],.398)
      m.bead(cherry,[0,34,0],[16.34,17.83,16.34],32,17)
      radial(12,a=>m.tube(gilt,sequence(29,i=>[16.504*sin(i*pi/28)*sin(a),34-17.976*cos(i*pi/28),16.504*sin(i*pi/28)*cos(a)]),.324))
      watch(m,[0,5.43,6],5.142,4,22)
    })
    return a=>{craft.position.y=.581+16*lift(a);craft.rotation.z=.087*sin(a)}
  }),
  interest:toy('Growth stock','The deposit bears fruit. The bank has gone to seed.',5.7,g=>{
    part(g,'Savings pot',O,m=>{
      pot(m,jade)
      for(const k of signs)m.at([k*17,0,0],O,()=>{
        for(let i=0;i<5;i++) {
          m.disc(brass,[.76*sin(i),i*1.2+.6,0],6.1,1.15,32)
          m.hoop(gilt,[.76*sin(i),i*1.2+1,0],5.8,.27,30,6)
        }
      })
    })
    const growth=part(g,'Compound interest',[0,14,0],m=>{
      m.tube(jade,[O,[3,11,0],[0,23,0]],.962,8,13)
      for(const k of signs)m.rod(jade,[0,8,0],[13*k,16,0],.851)
      for(const x of [-13,0,13])m.at([x,x?17:28,0],front,()=>{
        m.disc(brass,O,x?7:9,1.691,36)
        m.hoop(gilt,[0,1,0],x?6:8,.379,36)
        radial(24,a=>m.bead(gilt,[5*sin(a),1,5*cos(a)],.338))
      })
      flower(m,[0,28,1.629],4)
    })
    return a=>{growth.scale.y=.08+1.297*lift(a);growth.rotation.y=.461*cos(a)}
  }),
  slippers:toy('In his absence','The slippers have gone on ahead to warm next Thursday.',3.8,g=>{
    const shoes=signs.map(k=>part(g,'Patent slipper',[11*k,0,-7],m=>{
      shoe(m,O,10,cherry)
      bow(m,[0,14.091,8.612],15,ink)
      watch(m,[0,17,-3],5.17,k===1?4:7,30)
    }))
    return a=>shoes.forEach((shoe,i)=>{
      const step=sin(a)*signs[i]
      shoe.position.set(11*signs[i],.6+9*abs(step),-8+8*cos(a)*signs[i])
      shoe.rotation.x=.192*step
    })
  }),
  demonstration:toy('A small advance','The patent office insists on seeing it full size. The lens obliges.',6,g=>{
    part(g,'Small machine',[0,1,-5],tinyMachine,.31)
    const lens=part(g,'Inspection lens',[0,23,19],m=>{
      m.at(O,front,()=>{
        m.hoop(brass,O,15.373,1.431,44,10)
        m.bead(glass,O,[15,3,15],34,14)
      })
      m.rod(rosewood,[0,-15,0],[0,-27,0],1.936)
      m.hoop(gilt,[0,-24,0],1.944,.481)
    })
    return a=>{lens.position.set(11*sin(a),29+1.421*cos(a),19);lens.rotation.z=.273*sin(a)}
  }),
  vanish:toy('One less witness','The candle was about to give evidence. Then it blew its chance.',4.3,g=>{
    part(g,'A doubtful witness',O,m=>{
      wax(m,[14,0,0])
      for(const k of signs)eye(m,[14+k*1.824,28.6,3.119],1.684)
      hat(m,[-11,1,-2],16,true)
    })
    const spirit=part(g,'Fugitive flame',[14,38,0],m=>blaze(m,O,14))
    const model=part(g,'Sleight of hand',[-11,20,-2],tinyMachine,0,.69)
    return a=>{
      const f=beat(a)
      spirit.rotation.z=.66*f;spirit.scale.setScalar(1-.93*f)
      model.rotation.y=a*2;model.scale.setScalar(.69*(1-f*.99))
    }
  }),
  absence:toy('A seat out of time','The gentleman has left the century. His things are keeping his place.',6.8,g=>{
    part(g,'Empty chair',O,m=>sofa(m,O,53,jade))
    const outfit=part(g,'Unoccupied clothes',[0,20,4],m=>{
      bow(m,O,17);specs(m,[0,13,7],4.929)
    })
    const silk=part(g,'Courteous absence',[0,41,4],m=>hat(m,O,14,true))
    return a=>{outfit.rotation.y=.673*sin(a);silk.position.y=41+10.21*beat(a);silk.rotation.z=-.39*beat(a)}
  }),
  quartz:toy('An inch short','Each time he measures the rod, the ruler has grown.',5.1,g=>{
    part(g,'V-blocks',O,m=>{
      for(const x of [-18,18]) {
        m.block(rosewood,[x,5,0],[9,10,22],1.417)
        wheel(m,[x,7,11],6,brass,true)
        m.at([x,7,-11],front,()=>gear(m,6.03,19))
      }
    })
    const spar=part(g,'A twist in the quartz',[0,17,0],m=>{
      m.at(O,[0,0,half],()=>{
        m.disc(glass,O,6,53,8)
        for(const k of signs)m.disc(brass,[0,26*k,0],6.271,3,9)
        radial(4,a=>m.tube(lagoon,sequence(38,i=>[6*sin(a+i*.16),-25+50*i/37,6*cos(a+i*.16)]),.593))
      })
    })
    const rule=part(g,'Expanding ruler',[0,9.211,17],m=>{
      m.block(marigold,O,[61,9,2],.443)
      for(let j=-28;j<=28;j++)m.block(ink,[j,3,1.124],[.237,j%5?2.7:5.172,.375])
    })
    return a=>{rule.scale.x=.89+.293*lift(a);spar.rotation.x=a}
  }),
  linnaean:toy('Flying colours','The specimen has declined to remain in alphabetical order.',5,g=>{
    part(g,'Natural history',O,m=>{
      book(m,O,48,7.12,ink)
      book(m,[0,7.12,0],44,6.81,jade)
      letter(m,[0,14,1],31)
    })
    const bug=hinge(g,[0,32,0])
    const flap=butterflyToy(bug)
    return a=>{flap(a);bug.position.set(9*sin(a),30+14*lift(a),5*cos(a));bug.rotation.z=.273*sin(a*2)}
  }),
  note:toy('A table for seven','The invitation is punctual. It has brought its own clock.',4.9,g=>{
    part(g,'A place laid',O,m=>{
      saucer(m,O,27)
      letter(m,[0,3,4],32)
      m.rod(brass,[0,3,-9],[0,27,-9],1.306)
    })
    const minute=timepiece(g,[0,25,-7],16,7,30)
    const bells=signs.map(k=>part(g,'Dinner bell',[k*11.814,40.431,-7],m=>{
      m.turn(gilt,O,[[0,6],[1,6.28],[3,4],[6,3],[7,1]],19)
      m.bead(ebony,[0,0,0],1.97)
    }))
    return a=>{minute.rotation.z=-a;bells.forEach((b,i)=>{b.rotation.z=signs[i]*.57*sin(a*9)*beat(a)})}
  }),
  door:toy('House wine','The glass has been waiting so long it meets the bottle halfway.',5.2,g=>{
    part(g,'Decanting saucer',O,m=>saucer(m,O,25))
    const jug=part(g,'Bottle',[12,38,1],m=>{
      m.turn(jade,O,[[-19,7.726],[-16,8],[4,8],[9,7.34],[13,3],[21,3],[22,3.52],[23,3.341]],30)
      m.disc(ivory,[0,-3,0],8.21,11)
      m.hoop(gilt,[0,18,0],3.167,.82)
      flower(m,[0,-3,8],4.939)
    })
    const glass=part(g,'Thirsty cup',[-12,3,3],m=>cup(m,O,10.189,china,marigold,wine))
    return a=>{
      jug.rotation.z=1.268*lift(a);glass.position.y=3+16.43*lift(a);glass.rotation.z=-.221*sin(a)
    }
  }),
  headlines:toy('Stop the press','The evening edition is already reporting tomorrow’s denial.',4.7,g=>{
    part(g,'Letterpress',O,m=>{
      book(m,O,51,8,jade)
      for(const k of signs)m.block(rosewood,[k*21,16,0],[4,32,14],.871)
      for(const y of [14,26])m.at([0,y,0],[0,0,half],()=>m.disc(ink,O,5.12,41,24))
      watch(m,[-21,24,7],8.114,11,59)
      m.at([21,24,-8],front,()=>gear(m,8.736,22))
    })
    const news=part(g,'Tomorrow',[0,34,0],m=>paper(m,O,35,29))
    const dog=part(g,'Drive',[21,24,8],m=>wheel(m,O,9,cherry,true))
    return a=>{news.position.y=21+25*lift(a);dog.rotation.z=4.02*sin(a)}
  }),
  mutton:toy('A little more','The second helping has asked for a helping of its own.',6.4,g=>{
    part(g,'Under the silver',O,m=>{
      saucer(m,O,25.981)
      radial(12,a=>m.bead(china,[9.11*sin(a),10,7*cos(a)],[6.711,7.449,6.432],14,8))
      m.bead(ink,[0,12,11],[7,7,6],22,11)
      for(const k of signs){
        eye(m,[k*2.923,13,16],2.221)
        m.bead(ebony,[7*k,14,11],[4.912,2.11,2.214],13,8)
      }
    })
    const lid=part(g,'Silver cover',[0,3.73,0],m=>{
      m.turn(silver,O,[[0,22],[1,22.56],[2,21.94],[11,19],[17,13],[21,4],[21,0]],48)
      m.hoop(gilt,[0,2,0],21.993,.596,48)
      radial(28,b=>m.at(O,[0,b,0],()=>m.tube(gilt,[[0,1,22.63],[0,11.18,19.09],[0,17.14,13.13],
        [0,21.1,4.11]],.192,6,13)))
      m.bead(brass,[0,23,0],3.5)
    })
    return a=>{lid.position.y=3.73+25*lift(a);lid.rotation.z=.08*sin(a)}
  }),
  silence:toy('His own master','The gramophone is playing a selection of the Editor’s silences.',5.8,g=>{
    part(g,'Recording horn',O,m=>gramophone(m,jade))
    const record=part(g,'A blank take',[0,17.35,0],m=>disc(m,cherry))
    const hand=part(g,'Shush',[9,24,17],m=>glove(m,O,6.943))
    return a=>{record.rotation.y=a*4;hand.position.x=4+9*sin(a);hand.rotation.z=.326*sin(a)}
  }),
  start:toy('Time for tea','Breakfast has only just left and here comes the milk again.',5,g=>{
    part(g,'Tea tray',O,m=>{
      saucer(m,O,22)
      cup(m,[0,2,4],13,jade,china,wine)
    })
    const clock=timepiece(g,[0,34,-10],19,3,29)
    const steam=part(g,'Five hours of steam',[0,13,5],m=>spring(m,ivory,O,4,21,.594,3.11))
    return a=>{clock.rotation.z=-5*a;steam.scale.y=.247+.967*lift(a);steam.rotation.y=3*a}
  }),
  sunbow:toy('Twice round the sun','This planet keeps exceptionally long office hours.',7.1,g=>{
    part(g,'An upright earth',O,m=>{
      m.turn(rosewood,O,[[0,19],[3,19],[5,7],[9,4],[32,3]],32)
      m.at([0,33,0],front,()=>m.hoop(brass,O,23,1,64,8))
      m.bead(lagoon,[0,33,0],9.224,31,16)
      for(const tilt of [-.96,.196,1.267])m.at([0,33,0],[tilt,0,.224],()=>m.hoop(gilt,O,9.211,.201,35))
      specs(m,[0,33,9.05],3.37)
    })
    const year=part(g,'Two sunsets',[0,33,0],m=>{
      for(const k of signs)sun(m,[k*23,0,0],5.917)
    })
    return a=>{year.rotation.z=a}
  }),
  centuries:toy('A short lease','Planning permission expires halfway up the chimney.',7.6,g=>{
    part(g,'An address',O,m=>{
      book(m,O,56,4,ink)
      tubeTree(m,[-21,4.1,0],22,jade);tubeTree(m,[21,4.1,-7],32,lagoon)
      watch(m,[19,11,8],6.4,6,1)
    })
    const houses=sequence(3,i=>part(g,'Building season',[0,4.331,0],m=>cottage(m,O,[jade,ink,cherry][i])))
    return a=>houses.forEach((b,i)=>{
      const f=.051+.76*lift(a)
      b.position.y=4.1+i*23.82*f;b.scale.y=f
    })
  }),
  hail:toy('A chilly welcome','The committee sends its regrets. They arrive rather hard.',4,g=>{
    part(g,'Umbrella',O,m=>{
      m.rod(brass,[0,3,0],[0,42,0],1.176)
      m.at([0,42,0],O,()=>canopy(m,26,jade,ivory))
      m.turn(ink,O,[[0,15],[2,15],[4,8],[7,3]],32)
      hat(m,[0,8,0],12,true)
    })
    const hail=sequence(9,i=>part(g,'Hailstone',[22*cos(i*2.39),54,15*sin(i*2.39)],m=>m.bead(china,O,2.67,14,8)))
    return a=>hail.forEach((b,i)=>{b.position.y=39.1+26*abs(sin(a*2+i*.556))})
  }),
  greeting:toy('The height of courtesy','A formal introduction is mostly a matter of hat altitude.',4.21,g=>{
    part(g,'Under the hat',O,m=>{
      m.turn(lilac,O,[[0,14],[4,14],[10,11],[14,6]],28)
      bow(m,[0,9,11],14)
      m.hoop(gilt,[0,3.74,0],14,.442,38,7)
      m.at([0,24,0],O,()=>traveller(m,marigold,false))
    })
    const hatTip=part(g,'Doffed',[0,35,0],m=>hat(m,O,16,true))
    return a=>{hatTip.position.y=34+15*lift(a);hatTip.rotation.z=.42*lift(a)}
  }),
}
