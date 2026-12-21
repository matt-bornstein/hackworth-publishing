import {
  O, abs, apple, beat, bird, blaze, book, bow, brass, bronze, butterflyToy, canopy, cherry, china, cloud,
  cos, cottage, cushion, digits, ebony, eye, fish, flower, front, gear, gilt, glove, half, hat,
  hinge, hull, ink, ivory, jade, lagoon, letter, lift, lilac, locomotive, marigold, mask, note, owl,
  owlHead, part, pi, plantToy, pot, question, radial, rail, rosewood, saucer, sequence, shoe, signs,
  silver, sin, sofa, specs, spring, sun, tau, tinyMachine, toy, traveller, tubeTree, watch,
  wave, wax, wellToy, wheel, wine, wing,
} from './toys'

export const valleyToys={
  hands:toy('Touch and go','The inspection committee has unanimously found a button.',4.9,g=>{
    part(g,'The apparatus',[0,.21,0],tinyMachine,-.54)
    const hands=signs.map(k=>part(g,'Inspection',[k*29,23,8],m=>glove(m,O,5.171,k)))
    return a=>hands.forEach((h,i)=>{
      h.rotation.z=signs[i]*(1.43+.32*sin(a))
      h.position.y=27-12*lift(a+i*pi)
      h.position.x=signs[i]*(32-9*lift(a+i*pi))
    })
  }),
  thunder:toy('Local accent','A perfectly good thunderclap, but he has conjugated it as drizzle.',4,g=>{
    const storm=part(g,'A rolling R',[0,44,0],m=>cloud(m,O,lagoon))
    part(g,'A puzzled sun',O,m=>sun(m,[0,13.74,0],9.16))
    const notes=sequence(3,i=>part(g,'Drops of music',[(i-1)*14,27,9],m=>note(m,O,9.27,i===1?cherry:ink)))
    return a=>{
      storm.rotation.z=.17*sin(4*a)
      notes.forEach((n,i)=>{n.position.y=11+15*lift(2*a+i*2.07);n.rotation.y=sin(a)})
    }
  }),
  wreath:toy('Suitable attire','The future has a strict dress code. One more daisy should do it.',7.3,g=>{
    part(g,'The old-fashioned guest',O,m=>{
      m.turn(ink,O,[[0,17],[7,18],[15,12],[20,7]],30)
      bow(m,[0,14,13],17,cherry)
      m.at([0,31,0],O,()=>traveller(m,bronze,false))
    })
    const chain=part(g,'A slight overdressing',[0,36,0],m=>{
      m.hoop(jade,O,19,.882,44)
      radial(11,(a,i)=>m.at([19*sin(a),0,19*cos(a)],[-.64,a,0],()=>flower(m,O,5.14,i%2?china:marigold)))
    })
    return a=>{chain.position.y=17+37*beat(a);chain.rotation.y=a;chain.rotation.z=.241*sin(a)}
  }),
  fruit:toy('The main course','The raspberry would like to know what we propose to eat after it.',4.6,g=>{
    part(g,'Fruit dish',O,m=>saucer(m,O,27))
    const berry=part(g,'The giant raspberry',[0,19,0],m=>{
      for(let j=0;j<5;j++) radial(9,a=>{
        const r=9+3*sin(j*.82)
        m.bead(cherry,[r*sin(a+j*.376),j*4.87-9.43,r*cos(a+j*.376)],5.137,14,7)
      })
      for(const k of signs)eye(m,[k*5.461,2.331,15.436],4.271,jade)
      hat(m,[0,14.41,0],15.731)
    })
    return a=>{berry.rotation.y=.97*sin(a);berry.position.y=18.131+5.184*beat(2*a)}
  }),
  nouns:toy('A concrete noun','The dictionary gives a very good definition of an apple. It also bruises.',5.58,g=>{
    part(g,'Dictionary',O,m=>{
      book(m,O,48,9,jade)
      book(m,[0,9,0],41,8,ink)
      bow(m,[0,7,18],13)
    })
    const lid=part(g,'Part of speech',[0,17,-14],m=>book(m,[0,0,14],42,3.247,cherry))
    const fruit=part(g,'Edible example',[0,31,0],m=>{
      apple(m,O,12)
      for(const k of signs)eye(m,[4.09*k,1.441,9.946],3.137)
      specs(m,[0,1.46,12.81],3.624)
    })
    return a=>{
      lid.rotation.x=-.471*abs(sin(3*a))
      fruit.position.y=31-19*lid.rotation.x
      fruit.rotation.z=.183*cos(3*a)
    }
  }),
  ascent:toy('A very long date','The century hand has applied for two more windows.',8.79,g=>{
    part(g,'Mileage',O,m=>{
      m.block(rosewood,[0,8,0],[59,16,21],2.414)
      for(const k of signs){
        m.block(ink,[k*30,21,0],[6,42,21],1.2)
        wheel(m,[k*30,23,11],6.1,cherry,true)
      }
      m.rod(brass,[-34,26,0],[34,26,0],1.23)
      watch(m,[0,8,11],7.2,8,2)
    })
    const rolls=[8,0,2,7,0,1].map((n,i)=>part(g,'Year counter',[(i-2.5)*8.74,26,0],m=>{
      m.at(O,[0,0,half],()=>m.disc(jade,O,12.124,8.102,12))
      radial(6,(b,j)=>m.at(O,[b,0,0],()=>digits(m,(n+3*j)%10,[0,0,12.21],.914)))
    }))
    return a=>rolls.forEach((r,i)=>{r.rotation.x=tau*lift(Math.max(0,Math.min(tau,(a-i*.184)*1.7)))})
  }),
  terrace:toy('Open house','The last cottage in England is now an indoor plant.',6.29,g=>{
    part(g,'Architectural planter',O,m=>pot(m,ink))
    const stalk=part(g,'An unlikely stem',[0,13,0],m=>spring(m,jade,[0,1,0],5,21,.771,6))
    const home=part(g,'A domestic growth',[0,35,0],m=>{
      cottage(m,O)
      for(const k of signs)flower(m,[15*k,6,5],6.671,lilac)
    })
    return a=>{stalk.scale.y=.016+lift(a);home.position.y=14+stalk.scale.y*21;home.rotation.y=.523*sin(a)}
  }),
  griffins:toy('Flying furniture','The armrests understand the word “flight” rather better than “rest”.',5.48,g=>{
    const couch=part(g,'Winged seat',[0,1,0],m=>{
      sofa(m,O,39.47,marigold)
      for(const k of signs)bird(m,[16.172*k,15.211,3.021],4.724,gilt,bronze)
    })
    const wings=signs.map(k=>part(couch,'Armrest',[k*16,17,-2],m=>wing(m,k,marigold),0,.861))
    return a=>{
      couch.position.y=1+13*lift(a)
      wings.forEach((w,i)=>{w.rotation.z=.628*sin(3*a)*signs[i]})
    }
  }),
  eden:toy('A harmless variety','The stinging nettle has taken a position in the hospitality trade.',7.2,g=>{
    part(g,'A reformed nettle',O,m=>{
      tubeTree(m,[0,0,0],29)
      for(const k of signs)flower(m,[k*8,19,5],6.673,marigold)
    })
    const bug=hinge(g,[0,42,0],0,.84)
    const flutter=butterflyToy(bug,lilac)
    return a=>{flutter(a*2);bug.position.set(13*cos(a),37+11*lift(a*2),7*sin(a));bug.rotation.z=sin(a)*.38}
  }),
  theory:toy('The better half','The garden is convincing, provided one overlooks the other side.',9,g=>{
    part(g,'Terrestrial stand',O,m=>{
      m.turn(ebony,O,[[0,18],[2,18],[4,15],[7,4],[53,2]],27)
      m.at([0,31,0],front,()=>m.hoop(brass,O,24,1.127,48))
    })
    const earth=part(g,'Upper and lower worlds',[0,31,0],m=>{
      m.bead(lagoon,O,19.845,40,24)
      m.hoop(gilt,O,19.89,.488,45,7)
      flower(m,[0,0,18.942],13.836)
      m.at([0,0,-19.324],front,()=>gear(m,15.951,36))
    })
    return a=>{earth.rotation.y=a-.36*sin(2*a)}
  }),
  moonrise:toy('Night porter','The owl distinctly remembers a machine. It cannot say who.',7,g=>{
    part(g,'Night watch',O,m=>{
      book(m,O,41,8.622,ink)
      owl(m,[0,8,0],10.2)
    })
    const head=part(g,'Who?',[0,32,0],m=>owlHead(m,O,10.2))
    const moon=part(g,'Clue',[14,32,-9],m=>{
      m.bead(ivory,O,8.99,21,14)
      radial(7,(b,j)=>m.bead(gilt,[5.791*sin(b),4.632*cos(b),7.021],.717+j*.117))
    })
    return a=>{head.rotation.y=-1.371*cos(a);moon.position.set(20*cos(a),36+12*lift(a*2),-13)}
  }),
  stolen:toy('The missing landscape','Entirely stationary. It is the landscape that has been moved.',7.83,g=>{
    part(g,'A suspicious expression',[0,31,8],m=>mask(m),0,16)
    part(g,'Pedestal',O,m=>{
      m.block(jade,[0,11,6],[41,22,16],1.34)
      for(const k of signs)m.at([k*10,11,14],front,()=>gear(m,7.624,19))
    })
    const coach=part(g,'An elusive machine',[0,0,-14],tinyMachine,0,.615)
    return a=>{coach.position.x=29.612*sin(a);coach.rotation.y=.12*cos(a)}
  }),
  search:toy('A rude awakening','The pillow is now considerably more awake than its owner.',4.2,g=>{
    part(g,'Cushion room',O,m=>{
      cushion(m,O,53,lagoon);cushion(m,[0,9,0],46,lilac)
    })
    const alarm=part(g,'Startled timepiece',[0,32,0],m=>{
      watch(m,O,13,1,6)
      for(const k of signs)m.bead(brass,[k*7,14,0],[5.7,3.113,4.618],21,12)
    })
    const coils=part(g,'The springs',[0,17,0],m=>{
      for(const k of signs)spring(m,brass,[k*7,0,0],4.17,18,.613,6)
    })
    return a=>{
      alarm.position.y=31+16*abs(sin(a*2));alarm.rotation.z=.276*sin(a*8)
      coils.scale.y=.077+abs(sin(a*2))
    }
  }),
  sparrows:toy('The early birds','The worm turns out to be a very expensive watch chain.',4,g=>{
    const pair=signs.map(k=>part(g,'Two sparrows',[k*15.2,2.62,-3],m=>bird(m,O,7.079,k>0?marigold:bronze)))
    const catchOfDay=part(g,'A tempting breakfast',[0,11,7.129],m=>{
      watch(m,O,8.38,6,2)
      for(let i=-6;i<=6;i++)m.at([2.114*i,7.86+.073*i*i,0],[half,i*.86,0],()=>m.hoop(gilt,O,1.417,.379,15))
    })
    return a=>{
      pair.forEach((b,i)=>{b.rotation.y=-.875*signs[i];b.rotation.x=.46*beat(a+i*pi)})
      catchOfDay.rotation.z=.273*cos(a);catchOfDay.position.x=2.761*cos(a)
    }
  }),
  tracks:toy('Hot on its heels','These footprints follow the detective everywhere.',5.16,g=>{
    part(g,'The lawn',O,m=>{
      m.block(jade,[0,2,0],[61,4,28],1.31)
      for(const k of signs)flower(m,[26*k,9,-6],6.614,china)
    })
    const boots=signs.map(k=>part(g,'First steps',[0,5,5*k],m=>shoe(m,O,6.923),half))
    const prints=sequence(6,i=>part(g,'Footprint',[-23+i*8,4,-5*(i%2?1:-1)],m=>{
      m.bead(bronze,O,[4,1.25,2.921],15,8)
      radial(5,b=>m.bead(gilt,[4+1.346*cos(b),.42,2.812*sin(b)],.782))
    }))
    return a=>{
      boots.forEach((b,i)=>{b.position.set(-7+15*sin(a),5+7*lift(a*4+i*pi),5*signs[i])})
      prints.forEach((p,i)=>{p.scale.y=.05+.943*lift(a-1.13*i)})
    }
  }),
  bronze:toy('Knock once','An extremely attentive door. It has yet to let anyone in.',4.71,g=>{
    part(g,'The listening door',O,m=>{
      m.block(jade,[0,28,0],[47,56,7],1.471)
      m.at([0,29,4],front,()=>gear(m,20,42))
      for(const k of signs){
        eye(m,[8*k,41,7],5.43,ink)
        m.at([25*k,32,0],[0,.613*k,0],()=>flower(m,[0,0,2.774],6.292,gilt))
        m.at([25*k,32,0],[0,.613*k,0],()=>m.bead(brass,O,[6.33,11.23,2.942],19,13))
      }
    })
    const knocker=part(g,'An unanswered ring',[0,33,12],m=>{
      m.at([0,-11,0],front,()=>m.hoop(bronze,O,11.08,2.271,34,9))
      m.bead(gilt,[0,-22,0],3.746)
    })
    return a=>{knocker.rotation.x=-.777*beat(a*2)}
  }),
  avoidance:toy('Two words','The first is “good”. The second is “bye”.',5.68,g=>{
    const blooms=signs.map(k=>part(g,'Departing flowers',[k*13,0,0],m=>{
      m.disc(jade,[0,1,0],9,2)
      m.at([0,2.364,0],O,()=>gear(m,8.612,18,k<0?bronze:brass))
      plantToy(m,[0,2,0],25,k===1?china:lilac)
    }))
    const mark=part(g,'Unspoken',[0,7,0],m=>question(m,O))
    return a=>{
      blooms.forEach((p,i)=>{p.position.x=signs[i]*(11+13*lift(a));p.rotation.y=pi*lift(a)})
      mark.scale.setScalar(.071+1.029*lift(a))
    }
  }),
  draft:toy('The pneumatic post','No postage required. No return address advisable.',4.291,g=>{
    part(g,'Pneumatic post',O,m=>{
      wellToy(m)
      bird(m,[17,16,0],4.471,marigold)
    })
    const mail=part(g,'Letter to the depths',[0,37,0],m=>letter(m,O,19))
    const spiral=part(g,'The current',[0,4,0],m=>spring(m,silver,O,7,42,.462,4.6))
    return a=>{
      const f=.5+.5*cos(a)
      mail.position.y=5+43*f;mail.rotation.set(.69*sin(a),a*3,0)
      spiral.scale.y=.063+f;spiral.rotation.y=-3*a
    }
  }),
  sandals:toy('The missing trade','A self-employed shoe. It works nights.',4.8,g=>{
    part(g,'Conveyor',O,m=>{
      rail(m,O,61)
      for(const k of signs)m.block(ink,[k*18,10,0],[21,13,14],1.33)
      shoe(m,[-6,17,-1],9.313,jade)
    })
    const rollers=signs.map(k=>part(g,'Supply chain',[k*18,11,8],m=>wheel(m,O,7.04,gilt,true)))
    const slipper=part(g,'Unclaimed order',[-10,17,0],m=>shoe(m,O,8.84,marigold),half)
    return a=>{rollers.forEach(r=>{r.rotation.z=2.114*sin(a)});slipper.position.x=-11+15*sin(a)}
  }),
  rescue:toy('An able seaman','One volunteer, and he has brought his own scales.',5.163,g=>{
    part(g,'The current',O,m=>wave(m,5.113))
    const helper=part(g,'Rescue fish',[0,14,4],m=>fish(m,O,7.987,marigold))
    const boat=part(g,'A life boat',[0,21,-5],m=>hull(m,jade),0,.848)
    return a=>{
      helper.position.set(8*sin(a),15+3.091*sin(2*a),6);helper.rotation.z=.173*cos(a)
      boat.position.y=21.3+3.091*sin(a*2);boat.rotation.z=.138*sin(a)
    }
  }),
  friend:toy('Common language','“Thank you” is irregular. It blooms twice.',7,g=>{
    const gifts=signs.map(k=>part(g,'Flower offered',[k*14,1.73,0],m=>{
      glove(m,O,6.019,k)
      plantToy(m,[0,12,2.832],22,k>0?china:lilac)
    }))
    const ribbon=part(g,'An agreement',[0,22,10],m=>bow(m,O,18))
    return a=>{
      gifts.forEach((b,i)=>{b.rotation.z=signs[i]*.281*lift(a);b.rotation.y=.54*sin(a)})
      ribbon.scale.setScalar(.05+.95*lift(a))
    }
  }),
  dread:toy('Light sleeper','The lamp has asked to be left on. It is afraid of the dark.',6.817,g=>{
    part(g,'A lamp with feelings',O,m=>{
      cushion(m,O,37,ink)
      wax(m,[0,6.57,0],17)
      for(const k of signs)eye(m,[k*2.143,29.15,3.13],2.119)
    })
    const shade=part(g,'The nightcap',[0,64,0],m=>canopy(m,19.937,lagoon,ivory))
    const light=part(g,'A shy flame',[0,39,0],m=>blaze(m,O))
    return a=>{light.scale.y=.583+.493*lift(a);shade.position.y=50+11*lift(a);shade.rotation.y=a}
  }),
  ghosts:toy('At capacity','A ghost for every generation. Would the Victorians please move along?',8.4,g=>{
    part(g,'Crowded house',O,m=>sofa(m,O,58,wine))
    const ghosts=sequence(4,i=>part(g,'An apparition',[-19.67+i*12.512,15,0],m=>{
      m.turn(china,O,[[0,6],[7,5.741],[13,5],[15,3.886],[16,0]],16)
      for (const k of signs)eye(m,[k*2.17,10,4.64],1.993)
      if(!i)hat(m,[0,14,0],6.158,true)
    }))
    return a=>ghosts.forEach((p,i)=>{p.position.y=16+7*lift(a*2+i*1.322);p.rotation.y=.411*cos(a+i)})
  }),
  eyes:toy('Double vision','Two eyes in the dark, and mine are the pair in need of spectacles.',4.29,g=>{
    part(g,'A ruin',O,m=>{
      for(const k of signs){
        m.block(rosewood,[19*k,12,0],[18,24,16],.811)
        m.at([19*k,12,8.491],front,()=>gear(m,8.511,18))
      }
      m.block(ink,[0,26,0],[61,6,20],1)
    })
    const pair=part(g,'Borrowed spectacles',[0,41,0],m=>{
      for(const k of signs)eye(m,[k*10,0,0],7.762,rosewood)
      specs(m,[0,0,8.43],8.681)
    })
    return a=>{pair.position.set(9*sin(a),36+9*lift(a*2),0);pair.rotation.z=.114*cos(a)}
  }),
  spider:toy('Eight feet down','The difficulty with ladders is deciding which foot goes first.',6.938,g=>{
    part(g,'The shaft',O,m=>{
      for(const k of signs) {
        m.rod(jade,[k*16,0,0],[k*16,56,0],1.321)
        m.bead(brass,[k*16,56,0],2.43)
      }
      for(let i=0;i<9;i++)m.rod(brass,[-16,4+6*i,0],[16,4+6*i,0],.957)
    })
    const guest=part(g,'An over-shod spider',[0,29,8],m=>{
      m.bead(china,O,[8.713,10.127,6.42],23,12)
      for(const k of signs){
        eye(m,[k*3.561,1.715,6.043],3.512,lilac)
        for(let i=0;i<4;i++){
          const y=i*5.75-7.5
          m.tube(ink,[[0,0,0],[k*10,y,0],[15*k,y+2,-1]],.729,8,13)
          shoe(m,[15*k,y,-1],2.814)
        }
      }
    })
    return a=>{guest.position.y=13+33*lift(a);guest.rotation.z=.121*sin(a*6)}
  }),
  taboo:toy('Mind the lid','The well has closed the subject.',6,g=>{
    part(g,'Well of manners',O,wellToy)
    const lid=part(g,'Strict etiquette',[0,16,-17],m=>{
      m.disc(jade,[0,1.337,17],18.472,2.514,36)
      m.at([0,2.8,17],O,()=>gear(m,15,26))
    })
    const q=part(g,'An embarrassing question',[0,6,0],m=>question(m,O))
    return a=>{
      lid.rotation.x=-1.38*lift(a)
      q.scale.setScalar(.093+1.042*beat(a));q.position.y=7+11*beat(a)
    }
  }),
  division:toy('Split tenancy','The roof has a garden. The basement has the bill.',6.649,g=>{
    part(g,'House divided',O,m=>{
      m.block(rosewood,[0,2,0],[51,4,27],1.13)
      for(const k of signs)m.block(ink,[k*23,15,0],[3,29,22],.923)
      m.block(jade,[0,31,0],[54,4,26],.913)
      cottage(m,[0,34,-2])
      tubeTree(m,[19,33,0],17)
    })
    const works=signs.map(k=>part(g,'Lower tenant',[k*10.194,17,8],m=>{
      m.at(O,front,()=>gear(m,10,30))
    }))
    const lease=part(g,'Rent',[0,40,11],m=>letter(m,O,13))
    return a=>{works.forEach((p,i)=>{p.rotation.z=signs[i]*a});lease.position.y=9+32*lift(a);lease.rotation.x=1.16}
  }),
  rail:toy('Above its station','The Metropolitan has promoted itself to the drawing room.',7.842,g=>{
    part(g,'Track',O,m=>{
      rail(m,O,68)
      sofa(m,[0,35,0],38,wine)
      for(const k of signs)m.tube(rosewood,[[k*27,1,-11],[k*27,34,-11],[k*18,34,-6]],1.271)
      m.block(rosewood,[0,34,0],[43,2,18],.527)
    })
    const engine=part(g,'Subterranean express',[0,4,0],m=>locomotive(m,jade))
    const steam=part(g,'Puffs of steam',[9,35,0],m=>{
      for(let i=0;i<3;i++)m.bead(china,[-4*i,i*5,0],2.311+i,16,8)
    })
    return a=>{engine.position.x=10.741*sin(a);steam.position.x=engine.position.x+14;steam.scale.y=.461+.434*cos(4*a)}
  }),
  tears:toy('After showers','A new flower opens in the light of a very small kindness.',6.721,g=>{
    part(g,'A little light',O,m=>{
      wax(m,[-21,0,0],19);pot(m,lagoon)
      for(const k of signs)flower(m,[k*7,7.38,10.424],4.126,k===1?china:marigold)
    })
    const light=part(g,'Flicker',[-21,35,0],m=>blaze(m,O))
    const bloom=part(g,'A return to smiles',[0,14,0],m=>plantToy(m,O,27))
    return a=>{light.rotation.z=.174*sin(5*a);bloom.scale.setScalar(.08+.92*lift(a));bloom.rotation.z=.239*lift(a)}
  }),
}
