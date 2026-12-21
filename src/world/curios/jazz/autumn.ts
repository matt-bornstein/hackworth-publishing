import {
  O, beat, blush, brass, bronze, cherry, china, cloth, cocoa, cos, ebony, front, garland,
  gilt, ginger, hinge, ink, ivory, jade, lagoon, leafGreen, lift, lilac, marigold, oval, part, pi,
  radial, ring, rosewood, rosette, sequence, signs, silver, sin, tau, tone, toy, wine,
  type Chapter,
} from './clockwork'
import { cup, receiver, saucer, telephone, wheel } from './contraptions'
import { bird } from './menagerie'
import { bow, cap, eye, flower, frond, letter, shoe } from './notions'
import { horn } from './transport'

export const autumn = {
  sleepless: toy('The Sound Sleeper', 'The foghorn couldn’t get a wink of sleep either. It brought earmuffs.', 5.6, g=>{
    part(g,'Embroidered pillows',O,m=>{
      for(const [y,a] of [[6,.184],[17,-.176]])m.at([0,y,0],[0,a,0],()=>{
        m.block(cloth(0x58869a),O,[53,12,31],4.791,7)
        m.outline(ivory,O,oval(53.1,31.1,7.09,7),.693,7)
        for(const k of signs)m.outline(lagoon,[0,2.117*k,0],oval(51.1,29.1,7.174,7),.387,7)
        for(const k of signs)rosette(m,[k*15,1,15.31],3.61)
      })
    })
    const hornBed=part(g,'Wide-awake foghorn',[0,26,0],m=>{
      m.tube(brass,[[-13,1,-4],[-20,10,-8],[-15,20,-8],[-3,21,-6]],3.118,15,24)
      m.at([-3,21,-6],[.763,0,-.752],()=>horn(m,O,14))
      m.bead(jade,[-10,5,-2],[14,10,9],23,10)
      for(const k of signs) {
        eye(m,[-10+5*k,7,5],3.991,jade,.129)
        m.bead(wine,[-10+13*k,7,0],[4.379,7.421,7.699],23,10)
        m.bead(gilt,[-10+17*k,7,0],[.772,1.536,1.669],14,7)
        m.at([-10+15*k,7,0],[0,0,pi/2],()=>m.hoop(gilt,O,5.721,.649,32))
      }
      m.tube(wine,[[-23,7,0],[-20,17,0],[-10,22,1],[0,17,0],[3,7,0]],1.319,11,21)
    })
    return t=>{hornBed.rotation.z=.127*beat(t*2);hornBed.position.y=26+2.32*beat(t*2)}
  }),

  fay: toy('A Touch of Hay Fever', 'Even the daisy in Gatsby’s golden grail has caught that charming cold.', 5.9, g=>{
    part(g,'A grail for Louisville',O,m=>{
      m.turn(gilt,O,[[0,14],[1,15],[3,12],[5,6],[8,3],[17,3],[20,8],[24,14],[33,17],
        [36,18],[36,16.9],[33,16],[25,13],[21,6]],44)
      m.flutes(brass,O,24,[[20,8,0],[24,14.342,1],[31,16.821,.839],[34,17.367,0]],.224)
      for(const [y,r] of [[1,15],[7,4.441],[17,4],[34,17.438],[36,17.593]])m.hoop(gilt,[0,y,0],r,.674,32,7)
      for(const k of signs)m.tube(brass,[[k*17,33,0],[k*24,34,0],[k*24,27,0],[k*17,24,0],[k*12,22,0]],1.471,11,16)
      rosette(m,[0,28,16],4.316,cherry)
      radial(13,a=>m.bead(cherry,[3.34*sin(a),11,3.34*cos(a)],.73,10,6))
    })
    const sniffle=part(g,'A small sneeze',[0,30,0],m=>{
      m.rod(jade,O,[0,24,0],1.418)
      flower(m,[0,25,0],17.47)
      for(const k of signs) {
        eye(m,[k*2.37,26,4.71],1.786,jade)
        m.at([0,4,0],[0,0,-k*1.33],()=>frond(m,O,14,4.743,leafGreen))
      }
      m.bead(cherry,[0,23,5.481],1.834,15,8)
      bow(m,[0,11,4],18,wine)
    })
    const cloths=part(g,'Handkerchief',[0,41,10],m=>{
      m.at(O,[.239,.21,-.23],()=>{
        m.block(china,O,[14,11,.621],.297)
        m.at(O,front,()=>m.outline(lilac,[0,.314,0],oval(12,9,.514),.203))
      })
    })
    return t=>{
      const sneeze=beat(2*t)*beat(t+.5*pi)
      sniffle.rotation.z=.192*sin(t)
      sniffle.rotation.x=.216*sneeze
      cloths.position.set(1+5*sin(t),32+17.4*sneeze,13+2*sneeze)
    }
  }),

  parting: toy('A Different Sort of Blues', 'The saxophone has been playing all night. It has started breathing out rose petals.', 6.2, g=>{
    part(g,'Petal saxophone',O,m=>{
      m.tube(brass,[[10,22,0],[8,9,0],[-3,5.66,0],[-12,11,0],[-11,34,0],[-18,50,-2],[-25,51,2]],
        [6.348,5.87,4.971,4.01,3.309,2.166,1.45],23,48)
      m.tube(ebony,[[-24,51,2],[-28,50,5],[-30,49,8]],[2.07,1.91,1.17],14,12)
      m.at([10,20,0],[.357,0,-.286],()=>horn(m,O,11.34))
      m.rod(gilt,[-17,13,1],[-16,40,1],.579)
      for(let i=0;i<8;i++){
        const y=14+3.227*i
        m.rod(silver,[-16.74,y,1],[-10,y,5],.464)
        m.at([-10,y,4.4],front,()=>{
          m.disc(gilt,O,1.55,.711,18)
          m.bead(ivory,[0,.422,0],[1.114,.427,1.114],15,7)
        })
      }
      for(const k of signs) {
        m.bead(jade,[7*k,2,-1],[5,2,8],16,7)
        m.rod(bronze,[7*k,2,-1],[9*k,10,0],1.147)
      }
      flower(m,[-12,4.5,6],4.71,cherry)
    },.124)
    const petals=sequence(7,i=>part(g,'A note of rose',O,m=>frond(m,O,8,3.64,i%2?blush:cherry,2)))
    return t=>petals.forEach((petal,i)=>{
      const u=(t/tau+i/7)%1
      petal.position.set(15-34*u+9*sin(6*u),37+22*sin(pi*u),5+6*u)
      petal.rotation.set(u*4,i,.57+5*u)
      petal.scale.setScalar(.111+.91*sin(pi*u))
    })
  }),

  dawn: toy('First Light, First Chorus', 'The bluebird has turned the window latch into a music box.', 6, g=>{
    const window=hinge(g,O,.116)
    part(window,'Window in miniature',O,m=>{
      m.block(rosewood,[0,2,0],[53,4,19],.73)
      for(const k of signs) {
        m.block(ink,[21*k,28,-6],[5,53,6],.452)
        for(const j of signs)m.block(gilt,[21*k+j,28,-2.77],[.372,51,.46])
        for(let i=0;i<5;i++)m.at([19*k,8+i*8,-9],[0,0,k*.838],()=>frond(m,O,11,3.2,lagoon))
      }
      m.block(rosewood,[0,54,-6],[51,5,9],.819)
      garland(m,[0,53,-.81],44,gilt)
      m.at([0,11,4],front,()=>m.hoop(brass,O,7,.872,24))
      m.rod(bronze,[0,5,5],[0,22,5],1.031)
      m.rod(gilt,[-9,22,5],[9,22,5],1.377)
    })
    const birdie=part(window,'Dawn soloist',[0,23,5],m=>bird(m,O,7.63,lagoon,ink))
    const shutters=signs.map(k=>part(window,'Louvered shutter',[k*19,28,-3],m=>{
      for(const j of signs) {
        m.block(jade,[-k*(9.3+8*j),0,0],[2.4,46,3],.413)
        m.block(jade,[-k*9.2,21*j,0],[17,4,3],.552)
      }
      for(let i=0;i<12;i++)m.at([-k*9.2,3.18*i-17.5,0],[.619,0,0],()=>m.block(ivory,O,[14.56,4,1.294],.341))
    }))
    return t=>{
      birdie.rotation.y=.717*sin(3*t)
      birdie.position.y=23+1.99*beat(4*t)
      shutters.forEach((s,i)=>s.rotation.y=-signs[i]*1.463*lift(t))
    }
  }),

  louisville: toy('A Souvenir of Louisville', 'A yellow trolley lends Gatsby a net for catching one last bit of the city’s air.', 5, g=>{
    const car=part(g,'Yellow trolley',O,m=>{
      m.block(marigold,[0,12,0],[42,14,17],.921,2.22)
      for(const k of signs) {
        for(const j of signs)wheel(m,[12*k,5,9*j],5,ink,true)
        for(let i=-3;i<=3;i++)m.block(rosewood,[i*6,24,7.48*k],[1.283,15,1.089],.254)
        m.rod(gilt,[-20,17,k*8.71],[20,17,k*8.71],.714)
        m.rod(ink,[k*17,31,0],[k*11,41,0],.64)
      }
      m.rod(ink,[-17,41,0],[17,41,0],.764)
      m.block(jade,[0,31,0],[47,3,21],.669,2)
      rosette(m,[0,12,8.81],3.994)
    },-.32)
    const net=part(car,'A netful of air',[-5,22,11.441],m=>{
      m.rod(rosewood,O,[0,20,0],.61)
      m.at([0,31,0],front,()=>m.hoop(brass,O,11,.669,33))
      radial(12,a=>m.tube(ivory,[[11*cos(a),31+11*sin(a),0],[8*cos(a),31+8*sin(a),7],
        [0,31,14]],.204,6,12))
      for(let i=1;i<=5;i++)m.at([0,31,2.49*i],front,()=>m.hoop(ivory,O,11-8*(i/5)**2,.187,24))
    })
    return t=>{ car.position.x=4*sin(t);net.rotation.z=.472*sin(t+.511) }
  }),

  goodbye: toy('An Early Swimmer', 'The first autumn leaf has been practicing its dive. The gardener can wait.', 5.9, g=>{
    part(g,'Porcelain lido',O,m=>{
      m.block(china,[0,6,0],[55,12,36],3.131,7)
      m.outline(gilt,[0,10,0],oval(55,36,7),.472)
      m.block(lagoon,[0,12,0],[48,1,30],.45,7)
      for(let j=0;j<3;j++)m.outline(ivory,[8,12.57,0],ring(6+j*3,39,4+j*2),.289,6)
      for(const k of signs) {
        m.at([10,7,18*k],front,()=>{
          m.hoop(cherry,O,5.11,1.289,39,10)
          radial(4,a=>m.at(O,[0,a,0],()=>m.block(ivory,[0,0,5.121],[2.144,2.667,2.632],.696)))
          m.hoop(brass,O,6.467,.163,39,6)
        })
        m.outline(jade,[0,5+2*k,0],oval(55,36,7),.311)
        for(let j=0;j<6;j++)m.bead(brass,[-18+3*j,31,5.048*k],.411,11,6)
      }
      for(const k of signs) {
        m.tube(brass,[[-21,12,k*5],[-21,28,k*5],[-17,32,k*5],[-14,28,k*5],[-14,12,k*5]],.764,9,28)
      }
      for(let j=0;j<5;j++)m.rod(gilt,[-21,14+j*3,-5],[-21,14+j*3,5],.561)
      m.block(china,[-10,31,0],[29,2,10],.617)
    },-.132)
    const diver=part(g,'Maple-leaf diver',[1,32,0],m=>{
      m.rod(ginger,O,[0,16,0],.629)
      for(let i=-2;i<=2;i++)m.at([0,7,0],[0,0,i*.637],()=>{
        frond(m,O,18-2*i*i,4.24,i%2?ginger:marigold,-1.4)
      })
      for(const k of signs)eye(m,[2.9*k,14,1.11],2.156,ink,.39)
      bow(m,[0,9,1.553],8.31,ink)
      m.tube(cherry,[[-6,14,2],[0,14,2],[6,14,2]],.367,7)
      m.outline(cherry,[0,14,0],ring(7.19,42,2.766),.486,8)
      for(const k of signs)m.at([k*2.9,14,2.947],front,()=>m.hoop(cherry,O,2.693,.481))
    })
    return t=>{
      diver.rotation.z=-.497*beat(t)-.094*sin(6*t)
      diver.position.y=32+6*beat(2*t)
      diver.rotation.y=.266+.223*sin(t)
    }
  }),

  phone: toy('Long-Distance Driver', 'Central regrets the delay. Miss Baker’s call has left a divot in the receiver.', 5.1, g=>{
    part(g,'Office telephone',[6,0,-8],m=>{
      telephone(m,O,39,ink)
      receiver(m,[-21.84,29.64,0],39)
      m.bead(leafGreen,[2,4.8,21],[14,4.8,9],23,10)
      m.disc(ink,[5,9.61,21],3.511,.323,26)
      m.rod(china,[6,9,21],[6,30,21],.259)
      m.block(cherry,[9.63,28,21],[7,4,.347],.174)
    })
    const divot=part(g,'Airmail turf',O,m=>{
      m.bead(cocoa,O,[5.12,2.74,4.57],20,10)
      for(let i=0;i<13;i++) {
        m.at([3.8*cos(2.41*i),1,3.3*sin(2.41*i)],[.062*i,i,.157],()=>frond(m,O,5.236,1.26,leafGreen))
      }
    })
    return t=>{
      const v=lift(t)
      divot.position.set(6-11*v,42+13*sin(v*pi)-30*v,7+13*v)
      divot.rotation.x=-tau*v
    }
  }),

  wilson: toy('Keeping Company', 'Michaelis put the coffee on. The little pot keeps both cups warm under its wings.', 6.8, g=>{
    part(g,'Coffee for two',[0,0,-6],m=>{
      m.turn(jade,O,[[0,11],[2,13],[18,15],[29,11],[34,8],[38,8],[40,10],[41,8]],37)
      for(const y of [2,36,40])m.hoop(gilt,[0,y,0],y===2?13:9,.54,30)
      m.tube(jade,[[0,17,8],[0,23,16],[0,32,20],[0,35,24]],[5.77,4.396,2.39,3.37],18,17)
      m.tube(brass,[[0,32,-5],[0,33,-17],[0,21,-22],[0,10,-19],[0,8,-10]],1.739,11,29)
      m.bead(marigold,[0,42,0],[5,2.42,5],17,9)
      for(const k of signs) {
        eye(m,[k*5,28,10],2.993,ink,-.19*k)
        m.at([20*k,0,14],[0,k<0?pi:0,0],()=>{
          saucer(m,O,11)
          cup(m,[0,.99,0],8,china,jade,cocoa)
        })
      }
    })
    const wings=signs.map(k=>part(g,'A sheltering wing',[11*k,23,-3],m=>{
      for(let i=0;i<5;i++)m.at([k*i*1.427,0,i*2.117],[.553,0,k*(1.699+.148*i)],()=>{
        frond(m,O,17-i,4,tone(leafGreen,1-.098*i),3.66)
      })
    }))
    return t=>wings.forEach((q,i)=>q.rotation.z=signs[i]*(.12+.261*lift(t)))
  }),

  walk: toy('Lunch to Go', 'The sandwich at Gad’s Hill was ready to walk the rest of the way.', 5.3, g=>{
    const lunch=part(g,'Sandwich for the road',[0,14,0],m=>{
      for(const k of signs) {
        m.block(ginger,[0,6+5*k,0],[36,5,31],1.831,6)
        m.block(ivory,[0,6+6.97*k,0],[33,1.631,28],.664,4)
        m.block(cherry,[0,6+k*2,0],[35,1.66,30],.662,5)
      }
      for(let i=0;i<11;i++)m.bead(leafGreen,[14*sin(i*tau/11),6,12*cos(i*tau/11)],[6,2.31,6],14,8)
      for(const k of signs)m.at([6*k,0,0],[0,0,pi/2],()=>m.outline(wine,[6,0,0],oval(16.19,31.62,3.518),.779))
      m.at([0,14,0],[-pi/2,.09,0],()=>bow(m,O,17,wine))
      for(const k of signs)eye(m,[6*k,11,15.39],2.67,jade,.148)
      cap(m,[0,14,0],11,ink)
    },.239)
    const feet=signs.map(k=>part(g,'Walking lunch',[k*8,0,0],m=>{
      shoe(m,O,5.16,cocoa)
      m.rod(jade,[0,7,0],[0,15,0],2.554)
    },k*.211+.21))
    return t=>{
      feet.forEach((q,i)=>{
        q.position.z=3+5*sin(2*t+i*pi)
        q.position.y=3*beat(2*t+i*pi)
      })
      lunch.rotation.z=.073*sin(2*t)
    }
  }),

  pool: toy('A Letter Afloat', 'No message came by telephone. A little swan has volunteered to carry one.', 8.1, g=>{
    part(g,'Enamel ripples',O,m=>{
      m.turn(lagoon,O,[[0,28],[1,30],[3,29],[4,22]],42,.777)
      for(let i=0;i<5;i++)m.outline(ivory,[0,4.02,0],ring(6+i*4,51,5+i*2.94),.214)
      for(const k of signs)m.at([k*20,4,0],[-pi/2,k*.517,.39],()=>frond(m,O,11,3.911,ginger,-1))
    })
    const swan=part(g,'Swan post',[0,10,0],m=>{
      m.bead(china,O,[14,7,10],29,14)
      m.tube(china,[[8,2,0],[14,10,0],[11,21,0],[14,30,0],[19,30,0]],[5.136,3.81,2.471,2.911,3.317],18,36)
      m.bead(ivory,[19,30,0],[4.681,4.019,4],23,11)
      for(const k of signs) {
        m.bead(ebony,[20,31,3.55*k],.721,12,6)
        for(let i=0;i<7;i++)m.at([8-i*.559,2,k*(6.87+i*.362)],[0,0,1.372-.057*i],()=>{
          frond(m,O,24-i*.522,3.03,i%2?ivory:china,k*.75)
        })
      }
      m.tube(marigold,[[22,29,0],[24,28,0],[28,27,0]],[1.976,1.741,.097],13,8)
      m.at([25,23,0],[pi/2,.144,pi/2],()=>letter(m,O,11))
      m.tube(gilt,[[24,23,-.533],[26,27,0],[26,23,.533]],.221,9,15)
    })
    return t=>{swan.rotation.y=-.536+.261*cos(t);swan.position.y=10.863+.663*sin(3*t)}
  }),
} satisfies Chapter
