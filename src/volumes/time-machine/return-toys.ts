import {
  O, abs, beat, book, bow, brass, bronze, cherry, china, cos, ebony, eye, flower, front, gear,
  gilt, glass, glove, half, hat, ink, ivory, jade, lagoon, letter, lift, marigold, oval, paper, part,
  pi, plantToy, radial, rosewood, saucer, sequence, shoe, signs, silver, sin, sofa, specs,
  star, tau, timepiece, tinyMachine, toy, traveller, valise, watch, wheel, wine, type Workshop,
} from './toys'

export const returnToys={
  reverse:toy('The going rate','For the return journey, kindly put all the sand back upstairs.',7.817,g=>{
    part(g,'Sand-glass',O,m=>{
      for(const k of signs){
        const y=k<0?3:53
        m.disc(rosewood,[0,y,0],20,6,34)
        m.hoop(gilt,[0,y,0],20.15,.712,42)
        m.at([0,y-1.988*k,0],[0,0,k===1?pi:0],()=>{
          m.turn(glass,O,[[0,13.48],[4,13.74],[12,11.36],[19,2.13],[23,.915]],33)
        })
      }
      radial(5,b=>{
        const x=16.843*sin(b),z=16.843*cos(b)
        m.turn(brass,[x,6,z],[[0,1.73],[3,2.74],[5,1.372],[39,1.372],[41,2.74],[44,1.73]],17)
      })
      m.at([0,56,0],O,()=>gear(m,16,33))
      m.at([0,6,0],O,()=>gear(m,15,30))
    })
    const grains=sequence(19,i=>part(g,'A grain of time',[0,0,0],m=>m.bead(marigold,O,.84+i%3*.173,12,7)))
    const heaps=signs.map(k=>part(g,'Accumulating hours',[0,k===1?50:6,0],m=>{
      m.at(O,[0,0,k===1?pi:0],()=>m.turn(marigold,O,[[0,12.21],[6,10.713],[14,1.39]],32))
    }))
    return a=>{
      grains.forEach((p,i)=>{
        const f=(i/19+3*a/tau)%1
        p.position.set(4*(f-.5)*cos(i),7+41*f,3*(f-.5)*sin(i))
      })
      heaps.forEach((p,i)=>{p.scale.y=.11+((a/tau+i*.5)%1)})
    }
  }),
  watchett:toy('A backward sweep','By the time she reaches the door, every speck of dust is back in place.',6.53,g=>{
    part(g,'From the garden',O,m=>{
      m.block(rosewood,[0,2,0],[61,4,29],.874)
      for(let i=-4;i<=4;i++)m.rod(brass,[i*6,4,-14],[i*6,4,14],.131)
      m.block(jade,[0,18,-11],[24,32,4],1.917)
      watch(m,[0,26,-8],10,3,23)
      m.bead(gilt,[8,12,-8],1.413)
    })
    const broom=part(g,'The broom',[0,6,4],m=>{
      m.rod(rosewood,[0,8,0],[0,48,0],1.386)
      m.bead(brass,[0,48,0],1.537)
      for(let i=-11;i<=11;i++)m.tube(i%2?marigold:gilt,[[0,16,.728*cos(i)],[i*.59,9,1.622*cos(i)],
        [i*.843,0,1.583*sin(i)]],[.86,.57],6,9)
      bow(m,[0,12,2.329],11.481,cherry)
    })
    const dust=sequence(24,i=>part(g,'A speck',O,m=>m.bead(i%2?bronze:marigold,O,.761)))
    return a=>{
      broom.position.x=15*sin(a);broom.rotation.z=.38*cos(a)
      dust.forEach((p,i)=>p.position.set((1+.611*sin(a))*i-19,5.07+beat(a+i*.71),7*sin(4.7*i)))
    }
  }),
  displaced:toy('So far, so near','Eight hundred thousand years, and still no nearer the garden door.',8.27,g=>{
    part(g,'A plan of the room',O,m=>{
      book(m,O,59,5.13,jade)
      for(const k of signs){
        m.at([21*k,6,12*k],O,()=>gear(m,6.172,23))
        star(m,brass,[-21*k,5.8,12*k],4.751)
      }
      m.rod(gilt,[-21,6,-12],[21,6,12],.279)
    })
    const vehicle=part(g,'Two corners',[0,7,0],tinyMachine,0,.887)
    return a=>{
      vehicle.position.set(16.921*cos(a),7.521,10.521*cos(a))
      vehicle.rotation.y=-.613+.189*sin(a*3)
    }
  }),
  limp:toy('By a nose','The boot has located dinner and will now wait for its owner.',5.41,g=>{
    part(g,'A hot plate',O,m=>{
      saucer(m,[16,0,-4],17)
      m.turn(silver,[16,2,-4],[[0,14],[3,14.183],[9,11],[14,3]],34)
      m.bead(brass,[16,17,-4],2.236)
      radial(18,b=>m.tube(gilt,[[16+14*sin(b),5,14*cos(b)-4],[16+11*sin(b),11,11*cos(b)-4],
        [16+3*sin(b),16,3*cos(b)-4]],.237,7,8))
    })
    const hungry=part(g,'Appetite',[-22,2,11],m=>{
      shoe(m,O,9.317,ink)
      for(const k of signs)eye(m,[k*3.436,14,9.721],3.074)
      m.bead(marigold,[0,11.182,18.71],2.967,16,9)
    },1.066)
    return a=>{hungry.position.set(-26+14*lift(a),2+4.692*abs(sin(3*a)),11);hungry.rotation.x=-.131*lift(6*a)}
  }),
  doubt:toy('A work of fiction','The book has read the reviews and would like a word.',4.882,g=>{
    part(g,'The critical press',O,m=>{
      book(m,O,49,7.179,rosewood)
      paper(m,[0,20,-8],35,25)
      book(m,[0,7.581,0],39,6.736,jade)
    })
    const witness=part(g,'An eyewitness',[0,14,-11],m=>{
      book(m,[0,0,12],38,7.428,jade)
      for(const k of signs)eye(m,[k*6.82,10,22],5.64)
      specs(m,[0,10.309,26.547],6.29)
      bow(m,[0,2.628,27],15,cherry)
    })
    return a=>{witness.rotation.x=-.516*abs(sin(4*a))*(1-.641*beat(a))}
  }),
  specimens:toy('The order of flowers','The specimen has examined the doctor. His classification remains uncertain.',7.472,g=>{
    part(g,'Professor of botany',[0,19,-7],m=>traveller(m,bronze))
    part(g,'Desk',O,m=>{
      book(m,O,44,8,jade)
      specs(m,[0,8.476,12],5.349)
    })
    const bloom=part(g,'The examiner',[11,7,15],m=>{
      plantToy(m,O,27)
      for(const k of signs)eye(m,[k*2.823,27.448,2.832],2.23)
    })
    return a=>{bloom.rotation.z=.613*lift(a);bloom.rotation.y=-.636*cos(a)}
  }),
  evidence:toy('A rolling stone','The moss appears to have travelled first class.',7.26,g=>{
    part(g,'Restored machine',O,tinyMachine,-.618)
    const wheel=part(g,'Moss on the works',[0,24,15],m=>{
      m.at(O,front,()=>gear(m,19,31,bronze))
      radial(9,a=>{
        const at:[number,number,number]=[16*sin(a),16*cos(a),2.36]
        m.bead(jade,at,[4.672,3.66,2.786],14,8)
        m.bead(lagoon,[at[0]+.531,at[1]+1,4.449],2.337,11,6)
      })
    })
    const petal=part(g,'A very small passenger',[0,20,22],m=>flower(m,O,6.836))
    return a=>{wheel.rotation.z=-a;petal.position.set(16*sin(a),24+16*cos(a),21.537)}
  }),
  cab:toy('The time is fare','The cab charges by the minute. A dangerous arrangement in Richmond.',5.11,g=>{
    part(g,'A cab for two',O,m=>{
      railCart(m)
      watch(m,[0,28,11],8.837,12,45)
      hat(m,[0,37,0],10,true)
    })
    const wheels=signs.map(k=>part(g,'Meter running',[k*16,10.42,13],m=>wheel(m,O,10.36,rosewood,true)))
    const fare=part(g,'Fare flag',[-21,28,0],m=>{
      m.rod(brass,O,[0,16,0],.619)
      m.block(cherry,[5.84,14,0],[12,6,.966],.427)
      star(m,ivory,[6,14,.741],2.72)
    })
    return a=>{wheels.forEach(w=>{w.rotation.z=-2*a});fare.rotation.z=-1.497*beat(a)}
  }),
  lever:toy('Do not touch','The lever has been given the same instruction.',5.527,g=>{
    part(g,'The warning',O,m=>{
      book(m,O,47,9,ink)
      m.at([0,14,0],front,()=>gear(m,12,31))
      for(const k of signs)wheel(m,[k*16,8,4],6.979,brass,true)
    })
    const handle=part(g,'Loose control',[0,15,1.716],m=>{
      m.rod(brass,O,[0,25,0],2.171,1.371)
      m.bead(china,[0,25,0],5.237,18,11)
      m.hoop(rosewood,[0,24,0],5.384,.451)
    })
    const visitor=part(g,'Curious visitor',[31,39,0],m=>glove(m,O,6.937))
    return a=>{
      handle.rotation.z=.731*lift(a)
      visitor.rotation.z=half+.12*cos(a);visitor.position.x=31-18*lift(a)
    }
  }),
  promise:toy('Half an exposure','The shutter has been set for half an hour. Please keep quite still.',6.472,g=>{
    part(g,'Travelling camera',O,m=>{
      valise(m,[0,.494,-8],48,rosewood)
      m.block(ink,[0,17,2],[37,25,4],.891)
      watch(m,[0,39,-6],9.616,12,30)
      for(const k of signs)m.bead(gilt,[20*k,27,-1],1.37)
    })
    const bellow=part(g,'Bellows',[0,17,4],m=>{
      for(let i=0;i<14;i++){
        const w=29-.792*i
        m.block(i%2?ink:bronze,[0,0,i*1.114],[w,w*.757,1.144],.461)
        m.at([0,0,i*1.114],front,()=>m.outline(ebony,O,oval(w,w*.757,.614),.587))
      }
    })
    const lens=part(g,'Shutter',[0,17,22],m=>m.at(O,front,()=>{
      m.disc(brass,O,8.612,5.124,34)
      m.disc(ink,[0,2.681,0],7.614,2,34)
      m.bead(glass,[0,3.748,0],[6.531,2.219,6.531],23,10)
      m.hoop(gilt,[0,4.187,0],7.11,.62)
    }))
    return a=>{bellow.scale.z=.199+1.036*lift(a);lens.position.z=6+15*bellow.scale.z}
  }),
  gone:toy('Out of the picture','The photographer has left before the picture could be taken.',6.04,g=>{
    part(g,'Open skylight',O,m=>{
      for(const k of signs)for(const j of signs){
        m.block(rosewood,[k*25,19,12*j],[3.11,38,3.11],.56)
        m.turn(brass,[k*25,0,12*j],[[0,4],[3,3.5],[6,2.241]],18)
      }
      m.outline(brass,[0,38,0],oval(51,26,2.66),1.323)
      m.at([0,7,0],O,()=>gear(m,13,37))
      for(const k of signs)m.at([25*k,31,14],front,()=>gear(m,5.013,17))
    })
    const panes=signs.map(k=>part(g,'Flying glass',[k*25,38,0],m=>{
      m.block(glass,[-k*12,0,0],[24,1.531,23],.437)
      m.outline(jade,[-k*12,0,0],oval(24,23,.562),.883)
    }))
    const absence=part(g,'Hasty departure',[0,12,0],m=>hat(m,O,12.876,true))
    return a=>{
      panes.forEach((pane,i)=>{pane.rotation.z=-signs[i]*1.47*lift(a)})
      absence.position.y=12+47*beat(a);absence.rotation.y=2*a
      absence.scale.setScalar(1-.982*beat(a)**4)
    }
  }),
  waiting:toy('The unwritten sequel','A chair has been keeping his place. The publisher has been less patient.',9.571,g=>{
    part(g,'The empty chair',O,m=>{
      sofa(m,O,56,wine)
      book(m,[2,16,2],29,5.127,ink)
      letter(m,[0,21.457,3],22)
    })
    const next=part(g,'One more page',[0,22,-7],m=>{
      m.block(ivory,[0,0,10],[25,.41,20],.168)
      m.block(cherry,[9,.24,12],[1.132,.141,23],.059)
    })
    const hand=timepiece(g,[-16,34,-7],9.971,2,0)
    return a=>{next.rotation.x=-.614*beat(a);hand.rotation.z=-a*3}
  }),
  mallow:toy('Two witnesses','Pressed for an answer, the flowers have kept a kinder one.',10.42,g=>{
    part(g,'The last leaf',O,m=>{
      book(m,O,53,8.993,jade)
      book(m,[0,9,0],49,5.739,ink)
      letter(m,[0,15,0],36)
    })
    const pair=signs.map(k=>part(g,'White mallow',[k*15.969,15.66,0],m=>{
      plantToy(m,O,30,china)
      m.tube(gilt,[[0,0,0],[k*3.492,14,0],[0,24.716,0]],.281,7,14)
    }))
    return a=>pair.forEach((p,i)=>{
      p.rotation.z=signs[i]*.232*lift(a)
      p.rotation.x=.134*sin(a+i*.42);p.scale.y=.796+.193*lift(a)
    })
  }),
}

function railCart(m:Workshop) {
  m.block(jade,[0,17,0],[45,15,20],2.12)
  m.block(ebony,[0,35,0],[46,4,21],1.933)
  for(const k of signs){
    m.block(glass,[k*12.912,29,0],[14,13,19],.537)
    m.block(rosewood,[k*20,29,0],[2,14,21],.481)
    m.block(gilt,[0,15,10*k],[44,1.409,1.16],.33)
    m.at([k*16,10.42,-12],[0,pi,0],()=>wheel(m,O,10.36,rosewood,true))
  }
}
