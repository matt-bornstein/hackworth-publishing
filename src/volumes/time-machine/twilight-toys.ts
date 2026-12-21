import {
  O, abs, beat, bezel, blaze, book, bow, brass, bronze, butterflyToy, canopy, cherry, china,
  cos, cushion, digits, ebony, eye, flower, front, gear, gilt, glass, glove, half, hat, hinge,
  ink, ivory, jade, lagoon, letter, lift, marigold, mask, part, pi, pot,
  radial, rail, rosewood, saucer, sequence, shoe, signs, silver, sin, sofa, star, sun,
  tau, timepiece, toy, tubeTree, valise, watch, wave, wheel, wine, type Workshop,
} from './toys'

function crab(m:Workshop) {
  m.bead(cherry,[0,10,0],[17,9,13],27,16)
  for(const k of signs) {
    for(let i=-2;i<3;i++) {
      m.tube(cherry,[[k*9,8,i*3],[k*(17-i*i),12,i*5],[k*(21-i*i),10,i*6],
        [k*23,1,i*8]],[1.931,1.344,.421],9,15)
      m.bead(gilt,[k*(21-i*i),10,i*6],1.516)
    }
    m.rod(rosewood,[6*k,12,7],[8*k,23,10],1.171)
    eye(m,[8*k,25,10],4.621,ink)
    m.tube(cherry,[[11*k,7,4],[21*k,9,13],[23*k,16,15],[21*k,20,16]],2.211,8,12)
    for (const j of signs)m.tube(marigold,[[21*k,19,16],[k*22+j*4.184,22,16],[23*k+j,27,16]],
      [3.412,2.383,.319],10,11)
  }
  for(let i=0;i<19;i++)m.bead(bronze,[12*cos(i*7.399),13,8*sin(i*7.399)],1.631)
}

function forest(m:Workshop) {
  m.disc(jade,[0,2.36,0],26.53,4.72,38)
  m.hoop(gilt,[0,4.071,0],26.57,.379,38)
  radial(6,(a,i)=>tubeTree(m,[20.134*sin(a),4.718,20.134*cos(a)],23+i*1.73,i%2?lagoon:jade))
}

export const twilightToys={
  brush:toy('Light luggage','The wood has got into the luggage. Now the luggage will not go into the wood.',6.247,g=>{
    part(g,'Walking trunk',O,m=>{
      valise(m,[0,.612,0],48,ink)
      for(const k of signs)wheel(m,[k*17.818,7,10],7,jade,true)
    })
    const boughs=sequence(5,i=>part(g,'Unpacked twigs',[(i-2)*8,27,0],m=>{
      tubeTree(m,O,21+i*3.44,i%2?jade:marigold)
    }))
    return a=>boughs.forEach((b,i)=>{b.rotation.z=.227*sin(2*a+i);b.scale.y=.16+.891*lift(a+i*.67)})
  }),
  kindling:toy('The first firefly','The moth finds the light fascinating. The feeling is mutual.',5.63,g=>{
    part(g,'The bright stranger',O,m=>{
      m.disc(bronze,[0,1.571,0],18.53,3.142,35)
      radial(13,a=>m.rod(rosewood,[16*sin(a),4,16*cos(a)],[6*cos(a),10,6*sin(a)],1.481))
      m.at([0,4.62,0],O,()=>gear(m,12,21))
    })
    const flame=part(g,'An unfamiliar glow',[0,5,0],m=>blaze(m,O,26))
    const moth=hinge(g,[0,41,0],0,.733)
    const flutter=butterflyToy(moth,ivory)
    return a=>{
      flame.rotation.z=.342*sin(a);flame.scale.y=.719+.314*lift(a*4)
      moth.position.set(-20*sin(a),33+16*lift(a*2),7*cos(a));flutter(a*2)
    }
  }),
  pursuit:toy('A sound lead','The echo is gaining on the footsteps.',4.42,g=>{
    part(g,'The track',O,m=>{
      rail(m,O,64)
      for(const k of signs)tubeTree(m,[k*23,3,-13],28,ink)
    })
    const feet=signs.map(k=>part(g,'Footfall',[0,4,7*k],m=>{
      shoe(m,[-9,1,0],10,k>0?rosewood:ebony)
      m.at([0,9,0],front,()=>gear(m,6.611,19))
    },half))
    return a=>feet.forEach((p,i)=>{
      p.position.x=11*sin(a-i*.67)
      p.position.y=8+7.23*abs(sin(a*3+i*.67))
      p.rotation.z=.124*sin(6*a)
    })
  }),
  lost:toy('Magnetic north','The compass knows four ways out. It recommends all four.',5.17,g=>{
    part(g,'A forest of bearings',O,m=>{
      tubeTree(m,[-22,0,-10],29)
      tubeTree(m,[21,0,-13],39)
      m.block(rosewood,[0,11,0],[24,22,14],2)
      bezel(m,[0,22,3],20)
      for(const k of signs)m.at([20*k,8,0],front,()=>gear(m,6.811,19))
      for(const k of signs)star(m,cherry,[14*k,22,5],2.514)
    })
    const compass=part(g,'Contradictory advice',[0,22,8],m=>{
      for(const k of signs) {
        m.rod(k>0?cherry:ink,O,[0,17.98*k,0],2.413,.061,9)
        m.bead(gilt,[0,10*k,1.6],.876)
      }
      m.bead(brass,O,3.177)
    })
    return a=>{compass.rotation.z=a*3+1.7*sin(a*6)}
  }),
  embers:toy('The last watch','Someone ought to have set the alarm for yesterday.',6.147,g=>{
    part(g,'Bed of embers',O,m=>{
      cushion(m,O,44,wine)
      for(let i=-2;i<3;i++)blaze(m,[7.423*i,5.623,-11],13+.871*sin(i))
    })
    const face=part(g,'Drowsy alarm',[0,22,1],m=>{
      watch(m,O,14,2,51)
      hat(m,[0,11,-1],14.26,true)
    })
    return a=>{face.rotation.z=.334*sin(a)*lift(a);face.rotation.x=.091+.413*lift(a)}
  }),
  flight:toy('The wood goes by','If only the trees would stand still long enough to count.',5.736,g=>{
    const round=part(g,'Running trees',[0,.582,0],forest)
    const dazed=part(g,'One fixed point',[0,26,0],m=>{
      m.rod(brass,[0,-22,0],[0,5,0],1.847)
      m.at([0,8,0],front,()=>gear(m,10,18))
      for(const k of signs)eye(m,[k*3.431,8,2.347],2.917)
    })
    return a=>{round.rotation.y=a;dazed.rotation.y=-.196*sin(6*a)}
  }),
  hawthorn:toy('An island of stars','For a moment even the Milky Way has lost its bearings.',9.271,g=>{
    part(g,'Hawthorn',O,m=>{
      pot(m,rosewood)
      m.tube(ebony,[[0,13,0],[1,28,0],[-2,40,0],[2,51,0]],2.117,9,19)
      for(const k of signs)for(let j=0;j<4;j++){
        const x=k*(21-4*j),y=j*6+25
        m.tube(rosewood,[[0,y,0],[x*.54,y+2,0],[x,y+7,0]],[1.817,.392],8,13)
        flower(m,[x,y+7,0],4.37,ivory)
      }
    })
    const sky=part(g,'The star path',[0,52,0],m=>{
      m.hoop(gilt,O,25.156,.419,51)
      radial(10,(a,i)=>m.at([25*sin(a),0,25*cos(a)],[0,a,0],()=>star(m,i%2?marigold:china,O,3.61)))
    })
    return a=>{sky.rotation.set(.197,a,.225*cos(a))}
  }),
  ashes:toy('Still in his pocket','Two late arrivals, and neither is the friend he was looking for.',9.244,g=>{
    part(g,'A travelling coat',O,m=>{
      m.block(ink,[0,15,0],[42,30,19],1.731)
      for(let i=-9;i<=9;i++)m.block(gilt,[i*2.071,27,9.43],[1.125,.47,.461])
      book(m,[0,0,11],27,5,rosewood)
      flower(m,[0,14.644,10.427],8.72,ivory)
    })
    const souvenirs=signs.map(k=>part(g,'A reminder',[k*6,17,0],m=>{
      m.disc(ivory,[0,14,0],1.621,27)
      m.bead(cherry,[0,28,0],[2.281,4.18,2.41],19,12)
      m.at([0,28,1],O,()=>flower(m,O,5.279,china))
    }))
    return a=>souvenirs.forEach((b,i)=>{b.position.y=9+22*lift(a);b.rotation.z=-.154*signs[i]*lift(a)})
  }),
  reprise:toy('A stationary revolution','The seat has not moved an inch. The view has turned entirely round.',9.08,g=>{
    const seat=part(g,'Two views',[0,0,0],m=>{
      sofa(m,O,49,marigold)
      for(const k of signs)flower(m,[k*12,20,0],5.931,ivory)
      m.at([0,17,-11],[0,pi,0],()=>{
        m.at(O,front,()=>gear(m,11,27))
        for(const k of signs)eye(m,[k*7,2,2],5,ink)
      })
    })
    return a=>{seat.rotation.y=a-.41*sin(2*a)}
  }),
  sleep:toy('A sundial’s day off','The shadow has been asked to wake him at sunset.',8.7,g=>{
    part(g,'Metal pillow',O,m=>{
      cushion(m,O,53,marigold)
      m.rod(brass,[0,4,-12],[0,28,-12],1.251)
      watch(m,[0,26,-11],15,5,31)
    })
    const star=part(g,'Evening sun',[0,22,0],m=>sun(m,O,8.68))
    const shade=part(g,'Moving shade',[0,13,10],m=>hat(m,O,14,false))
    return a=>{
      star.position.set(-19*cos(a),21+25*lift(2*a),0)
      shade.rotation.z=.183*cos(a);shade.position.x=9*cos(a)
    }
  }),
  invitation:toy('RSVP to the Sphinx','A very polite trap. It has even sent a card.',6.963,g=>{
    part(g,'The grinning lintel',[0,45,-1],m=>mask(m),0,16)
    part(g,'The invitation',O,m=>{
      m.block(bronze,[0,4,0],[56,8,19],1.133)
      m.block(ink,[0,20,0],[44,25,5],.81)
      m.at([0,20,4],front,()=>letter(m,O,30))
    })
    const doors=signs.map(k=>part(g,'Open sesame',[22*k,21,8],m=>{
      m.block(jade,[-11*k,0,0],[22,28,4],.714)
      m.at([-11*k,0,2.237],front,()=>gear(m,8,22))
    }))
    return a=>doors.forEach((p,i)=>{p.rotation.y=signs[i]*1.389*lift(a)})
  }),
  shut:toy('The inside key','A lock with excellent security. The key is on the wrong side.',6.716,g=>{
    part(g,'The box',O,m=>{
      valise(m,[0,.79,0],46,jade)
      m.at([0,20,13],front,()=>gear(m,9.612,31))
      for(const k of signs)m.at([14*k,9,10],front,()=>gear(m,6.781,19))
      m.block(brass,[0,33,0],[51,6,21],1.062)
    })
    const key=part(g,'Key suspended inside',[0,44,0],m=>{
      m.at([0,9,0],front,()=>m.hoop(gilt,O,8.09,1.671,32,9))
      m.rod(brass,O,[0,-22,0],1.871)
      for(let i=0;i<3;i++)m.block(gilt,[2.988,-12-i*4,0],[8,2.311,3.27],.325)
    })
    return a=>{key.position.y=24+21*lift(a);key.rotation.y=a*2}
  }),
  studs:toy('All thumbs','Even with eternity at hand, the last stud is a little difficult.',4.61,g=>{
    part(g,'Studs',O,m=>{
      book(m,O,52,7,rosewood)
      for(const k of signs)m.at([k*12,8,0],O,()=>{
        gear(m,10,27)
        m.disc(gilt,[0,4,0],3.861,9,6)
      })
    })
    const handles=signs.map(k=>part(g,'Crystal grip',[k*12,16,0],m=>{
      m.turn(ivory,O,[[0,4.717],[6,2.932],[20,2.071],[26,3.472]],17)
      m.bead(lagoon,[0,26,0],5.17,16,8)
      m.at([0,27,4],[0,0,.741*k],()=>glove(m,O,4.278,k))
    }))
    return a=>handles.forEach((p,i)=>{
      p.position.y=14+14*lift(a+i*pi);p.rotation.x=.441*beat(a+i*pi)
    })
  }),
  wrongWay:toy('A majority vote','Three dials say forward. The fourth would like to go home.',6,g=>{
    const hands=sequence(4,i=>timepiece(g,[12*(i%2?1:-1),13+23*Math.floor(i/2),0],11,12,i*13))
    part(g,'The ballot',O,m=>{
      m.block(ink,[0,24,-4.2],[48,48,7],2.44)
      bow(m,[0,24,7],12.116)
    })
    return a=>hands.forEach((hand,i)=>{hand.rotation.z=a*(i===3?2:-(i+1))})
  }),
  redSea:toy('The last resort','An excellent beach, but the sun refuses to go down.',7.67,g=>{
    part(g,'No closing time',O,m=>{
      wave(m,5.084)
      m.rod(brass,[0,3,0],[0,42,0],1.274)
      sun(m,[11,42,-13],15.413)
      shoe(m,[-11,4,1],6.076,rosewood)
      shoe(m,[1,4,1],6.12,rosewood)
    })
    const shade=part(g,'Stationary sunshade',[0,41,0],m=>canopy(m,25.18,ivory,cherry))
    return a=>{shade.rotation.y=-a;shade.rotation.z=.117*cos(a*2)}
  }),
  antennae:toy('The local barber','A light trim? He appears to be measuring the hat.',5.266,g=>{
    const visitor=part(g,'Tactile crustacean',O,crab)
    const cap=part(g,'Tipped hat',[0,33,0],m=>{
      hat(m,O,16,true)
      m.at([0,10,9.71],front,()=>gear(m,5.137,21))
    })
    const feelers=signs.map(k=>part(visitor,'Feeling around',[k*9,18,10],m=>{
      m.tube(bronze,[O,[11*k,13,7],[9*k,23,9],[k*.72,27,11]],[1.013,.21],10,16)
      m.bead(gilt,[k*.72,27,11],1.24)
    }))
    return a=>{
      cap.rotation.z=.279*sin(a*3);cap.position.y=32+7.728*lift(a)
      feelers.forEach((f,i)=>{f.rotation.z=signs[i]*.471*sin(a*3)})
    }
  }),
  hundred:toy('Long residence','One hundred years later, the same tenant answers the bell.',8,g=>{
    part(g,'A century later',O,m=>{
      m.block(rosewood,[0,11,0],[49,22,19],.919)
      for(const [j,n] of [1,0,0].entries())digits(m,n,[j*13-13,11,10],1.438)
      m.at([0,23,0],O,()=>gear(m,16,37))
    })
    const guest=part(g,'Permanent resident',[0,25,0],crab,0,.762)
    return a=>{guest.rotation.y=.691*sin(a);guest.position.x=9.27*sin(a*2)}
  }),
  snow:toy('Season to taste','The sea ordered a pinch of salt. The heavens sent a winter.',5.31,g=>{
    part(g,'The last sea',O,m=>{wave(m,4.927);saucer(m,[0,9,0],21,china,lagoon)})
    const shaker=part(g,'The weather',[0,47,0],m=>{
      m.turn(glass,O,[[-14,8],[-7,9],[9,11],[13,10],[14,7]],24)
      m.turn(silver,O,[[-17,4],[-16,8],[-13,8],[-11,7]],24)
      m.turn(ivory,O,[[-11,7.5],[-3,8],[-2,7]],24)
      for(const h of [-16,-13,10,13])m.hoop(brass,[0,h,0],h>0?10:8,.344)
      flower(m,[0,4,9],6.071,marigold)
    })
    const flakes=sequence(15,i=>part(g,'A pinch',O,m=>star(m,china,O,1.416+i%3*.533)))
    return a=>{
      shaker.rotation.z=.273*sin(a*6)
      flakes.forEach((p,i)=>{
        const u=(i/15+2*a/tau)%1
        p.position.set(13*u*sin(i*6.622),31-17*u,10*u*cos(i*3.141));p.rotation.y=a*2+i
      })
    }
  }),
  eclipse:toy('Small change','A penny has been held too close to the end of the world.',8.627,g=>{
    part(g,'The sun',O,m=>{
      m.rod(rosewood,O,[0,32,0],2.363)
      m.disc(jade,[0,2,0],18,4)
      sun(m,[0,31,-3],16.118)
      m.at([0,4.58,0],O,()=>gear(m,12,26))
    })
    const penny=part(g,'The transit',[0,31,8],m=>{
      m.at(O,front,()=>{
        m.disc(bronze,O,16,3,44)
        m.hoop(gilt,[0,1.36,0],15.42,.671,44)
        radial(34,b=>m.bead(gilt,[13.47*sin(b),1.63,13.47*cos(b)],.379))
      })
      digits(m,1,[0,0,1.977],1.668)
      m.at([0,-14,.967],[0,0,pi],()=>glove(m,O,4.146))
    })
    return a=>{penny.position.x=22.614*cos(a);penny.rotation.z=-.43*cos(a)}
  }),
  last:toy('One more hop','The curtain has come down. A very small actor has missed the cue.',5.672,g=>{
    part(g,'The shoal',O,m=>{
      wave(m,5.39,17)
      m.bead(ivory,[0,9,0],[23.847,5.428,10.814],34,13)
      for(const k of signs)flower(m,[k*22,7,7],5.483,lagoon)
    })
    const animal=part(g,'The last actor',[0,29,0],m=>{
      m.bead(ink,O,[9.413,8.408,9.446],28,16)
      radial(11,b=>m.at(O,[0,b,0],()=>m.tube(ebony,[[0,-6,2],[0,-9,8],[2,-13,9],[3,-11,14]],
        [1.51,.34],9,14)))
      for(const k of signs)eye(m,[k*3.673,1.01,8.774],3.171,lagoon)
    })
    return a=>{animal.position.set(10*sin(a),29+13*abs(sin(3*a)),0);animal.rotation.z=.233*sin(a*3)}
  }),
}
