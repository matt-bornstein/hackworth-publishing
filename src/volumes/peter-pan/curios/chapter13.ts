import {
  O, bezel, blueSteel, boxwood, brass, cherry, coral, cos, cycle, damson, disc, ease, ebony, gilt,
  ink, jade, jewel, leaf, lemon, lilac, milk, nickel, oval, paper, pi, pink, plate, plum, post,
  radial, ring, rose, sea, sequence, signs, sin, sky, stroke, tau, teak, umber, walnut,
  wave, wire, type Drawer, type P, type Workshop, type XY,
} from './bench'
import { blossom, bow, coil, hat, heart, petal, scroll, skeleton, star } from './notions'
import { bellows, chime, cuff, drop, glove, pin } from './brig-parts'

function parcel(m:Workshop) {
  m.block(boxwood,[0,2,0],[128,105,98],6,11)
  for(const k of signs) {
    m.at([0,0,49*k],[0,k<0?pi:0,0],()=>{
      for(const j of signs)plate(m,paper,0,2,[[-59,49*j],[0,2*j],[59,49*j]])
    })
    m.block(sea,[k*36,0,0],[17,112,105],2)
  }
  m.block(jade,O,[134,19,109],2,6)
  m.at([25,12,58],[0,0,.29],()=>{
    m.block(milk,[0,-14,0],[39,43,4],1)
    bezel(m,brass,O,4,1.7,14)
    for(const y of [-13,-20,-27])m.rod(blueSteel,[-13,y,2],[y===-27?3:13,y,2],.93)
  })
  m.at([-26,54,17],[.34,.2,-.11],()=>bow(m,43,cherry))
}

function cottage(m:Workshop) {
  m.block(teak,O,[318,16,203],4,11)
  for(const k of signs) {
    m.rod(walnut,[-294,-16,k*74],[294,-16,k*74],12,12,14)
    for(const j of signs) {
      m.bead(gilt,[j*294,-16,k*74],13,14,8)
      m.block(brass,[j*116,-6,k*74],[22,34,32],4)
    }
    m.at([0,0,k*85],[0,k<0?pi:0,0],()=>{
      for(let i=0;i<8;i++)m.at([0,16+17*i,0],[-.12,0,0],()=>{
        m.block(i%2?cherry:damson,O,[259,19,9],1)
      })
      plate(m,teak,0,10,[[-132,142],[0,222],[132,142]])
      jewel(m,[0,177,6],19,sky)
      for(const j of signs) {
        m.block(ink,[83*j,84,6],[57,65,8],2)
        for(const x of signs)for(const y of signs)m.block(y<0?lemon:paper,
          [83*j+12*x,84+14*y,11],[20,24,4],1)
        m.block(milk,[83*j,49,9],[69,9,22],2)
      }
      m.block(jade,[0,55,5],[56,97,16],3)
      wire(m,gilt,14,oval(47,88,8).map(([x,y])=>[x,y+55]),1.5)
      m.bead(brass,[16,53,14],4)
    })
    m.block(coral,[126*k,76,0],[12,137,171],3)
    // Eaves to ridge: four separate courses, the butt of each over the one below.
    m.at([k*80,177,0],[0,0,-k*.526],()=>{
      m.block(umber,O,[189,11,215],2)
      for(let j=0;j<4;j++)for(let i=0;i<7;i++) {
        m.at([k*(68-j*46),7,31*(i-3)],[0,0,-k*.11],()=>{
          m.block((i+j)%2?leaf:jade,O,[53,7,30],1,8)
          m.rod(gilt,[k*22,4,-8],[k*22,4,8],1.15)
        })
      }
    })
  }
  m.rod(brass,[0,229,-112],[0,229,112],7)
  for(let i=0;i<5;i++)m.block(i%2?walnut:teak,[60,193+14*i,-17],[42,13,46],1.5)
  m.block(ink,[60,261,-17],[52,11,56],2)
}

/** An open shaft, including the end grain. Leave a channel at the back
 * for the vertical rack; even at bottom dead centre the taper clears it. */
function tree(m:Workshop) {
  const a0=-pi+.22, sweep=-2*a0
  const point=(a:number,y:number,r:number):P=>[r*sin(a),y,r*cos(a)]
  for(let i=0;i<20;i++) {
    const a=a0+sweep*i/20
    const bark=(u:number,v:number):P=>point(a+u*sweep/20,60+206*v,
      106+30*(1-v)**3+8*sin(pi*u)+4*sin(i+3*v))
    m.patch(i%3?walnut:teak,7,10,(u,v)=>[...bark(u,v),.67+.3*sin(pi*u),u*29,v*206])
    m.tube(rose,sequence(12,j=>bark(.13,j/11)),[1,2,.5],6)
    m.patch(boxwood,7,2,(u,v)=>{
      const [x,,z]=bark(u,1)
      return point(a+u*sweep/20,266,83+v*(Math.hypot(x,z)-83))
    },false,true)
    if(i%2)m.tube(walnut,[bark(.58,.41),bark(.5,.1),point(a+.16,67,177),point(a+.32,63,204)],
      [9,21,11,1.6],10,15)
  }
  m.patch(ebony,80,2,(u,v)=>[...point(a0+u*sweep,60+206*v,83),.8],false,true)
  for(const r of [83,89,96])m.tube(r===83?brass:teak,sequence(61,j=>point(a0+sweep*j/60,266,r)),1.4,6)
  for(const k of signs)m.at([k*94,110,91],[0,k*.7,-k*.77],()=>skeleton(m,133,32))
}

// Little pipes have valves large enough for one letter apiece.
function letter(m:Workshop,c:string) {
  const p=c==='Z'?sky:lemon
  const pen=(x:number,y:number,u:number,v:number)=>{
    m.rod(p,[x,y,0],[u,v,0],8,8,12)
    m.rod(gilt,[x,y,8],[u,v,8],1.56)
    m.bead(p,[x,y,0],8,12,6)
    m.bead(p,[u,v,0],8,12,6)
  }
  if(c==='Z') {
    pen(-23,0,23,0)
    pen(-23,0,23,65)
    pen(-23,65,23,65)
  } else {
    for(const k of signs)pen(k*25,0,c==='A'?0:k*25,65)
    const x=c==='A'?15:25
    pen(-x,26,x,26)
  }
}

function taper(m:Workshop) {
  m.turn(paper,O,[[-131,56],[-124,60],[98,59],[114,56],[120,43],[106,22],[105,8]],40)
  for(let i=0;i<21;i++)m.at(O,[0,tau*i/21,0],()=>{
    const h=10+13*(i%4)+(i>3&&i<18?21:0)
    m.tube(milk,[[0,114,48],[0,109,58],[0,105-h/2,60],[0,105-h,60]],
      [9,10,4,7],10,13)
    m.bead(milk,[0,105-h,60],7,12,7)
  })
  m.rod(ebony,[0,102,0],[1,138,0],4)
  for(const k of signs) {
    m.bead(ink,[k*22,29,56],[12,17,5],18,10)
    jewel(m,[k*21,32,60],10,sea)
    m.bead(milk,[k*18,39,65],2.9)
    m.tube(walnut,[[32*k,50,50],[22*k,57,56],[11*k,63,61]],[1,4,2],7,10)
  }
  m.tube(walnut,[[-11,3,59],[0,8,60],[11,3,59]],2,7,8)
}

// A single extended finger makes a sloping aqueduct for three tears.
function hand(m:Workshop) {
  m.at([207,284,60],[0,0,pi/2+.22],()=>{
    cuff(m,46,plum)
    m.bead(milk,[-22,49,0],[34,75,27],28,14)
    for(let j=0;j<3;j++) {
      m.tube(paper,[[-24,83,j*17-17],[-42,115-j*8,j*16-17],[-61,126-j*9,j*14-16],
        [-63,94-j*8,j*14-16]],[13,11,10,8],10,15)
    }
    m.tube(milk,[[-13,7,14],[-23,24,35],[-39,66,38],[-48,89,25]],
      [16,15,13,7],13,17)
    m.bead(milk,[-48,89,25],7,12,7)
  })
  m.rod(milk,[181,277.82,60],[-92,217.76,60],16,16,20)
  m.bead(milk,[-92,217.76,60],16,20,11)
  m.tube(gilt,[[-99,219,74],[-42,229,76],[92,258,76],[165,273,84],[199,278,88]],1.34,7,21)
}

export const chapter13={
  relay:[1,'like bales of goods','Express Parcel','No stamp, no address, and already it has been through five pairs of hands.',5.8,b=>{
    b.base(sea,704,445,'cushion')
    const m=b.m
    const radius=204
    const thrower=b.rock('From hand to hand',[0,260,-71],m=>{
      const outline=oval(252,51,25).map<XY>(([x,y])=>[x+102,y])
      const slots=[57,147].map(x=>oval(72,25,12).map<XY>(([u,v])=>[x+u,v]))
      plate(m,cherry,0,16,outline,slots)
      wire(m,gilt,9,outline,2)
      for(const hole of slots)wire(m,rose,9,hole,2)
      pin(m,[0,0,9],22)
      disc(m,nickel,[radius,0,72],8,154)
    },101,pi/2)
    const bale=b.part('Curly in brown paper',[radius,0,144],parcel,thrower)
    const catchers=signs.map(k=>{
      const x=radius*k
      m.turn(rose,[x,60,73],[[0,59],[6,66],[14,61],[19,40],[31,38]],28)
      m.disc(blueSteel,[x,122,73],9,102)
      const spring=b.part(`Catch spring ${k}`,[x,91,73],m=>bellows(m,46,plum))
      const basket=b.part(`Catching palm ${k}`,[x,204,73],m=>{
        m.turn(brass,O,[[-22,33],[-18,64],[-10,84],[0,76]],36)
        m.hoop(gilt,[0,-8,0],83,3,36)
        // The turned fingers curl up outside the rectangular packet.
        for(const j of signs)for(let i=-2;i<=2;i++) {
          const z=i*23
          m.tube(boxwood,[[j*51,-13,z],[j*76,-7,z],[j*92,9,z],[j*92,36,z]],
            [8,11,10,7],11,14)
          m.bead(boxwood,[j*92,36,z],7,12,6)
          m.bead(gilt,[j*92,9,z+8],3)
        }
      })
      return {basket,spring}
    })
    return u=>{
      const a=pi*wave(u)-.12*cos(tau*u)
      thrower.rotation.z=a
      bale.rotation.z=-a+.28*sin(2*tau*u)*Math.max(0,sin(a))
      catchers.forEach(({basket,spring},i)=>{
        const dip=signs[i]*cos(a)>0?Math.min(0,radius*sin(a)):0
        basket.position.y=204+dip
        spring.scale.y=(91+dip)/100
      })
    }
  }],

  secret:[6,'a brave though tiny jet of smoke','The Last Protest','They thought of gagging the children. Nobody remembered the chimney.',6.4,b=>{
    b.base(jade,716,476)
    const house=b.rock('The sedan house',[0,202,4],cottage,89,pi,-165)
    const shoulders=signs.map(k=>{
      for(const j of signs) {
        b.m.turn(blueSteel,[244*k,60,4+j*74],[[0,38],[9,41],[19,32],[26,27]])
        b.m.hoop(gilt,[244*k,69,4+j*74],41,2)
      }
      return b.part(`Carriers ${k}`,[244*k,86,4],m=>{
        for(const j of signs)m.at([0,0,j*74],O,()=>{
          bellows(m,26,damson)
          m.disc(nickel,[0,96,0],24,8)
        })
      })
    })
    const puff=b.part('Chimney’s answer',[60,264,-17],m=>{
      m.rod(nickel,[0,-52,0],[0,31,0],3)
      m.tube(paper,[[0,0,0],[0,18,0],[11,25,0],[8,47,0],[-8,53,0]], [6,9,13,11,12],10,17)
      for(let i=0;i<7;i++)m.bead(i%2?milk:paper,[-15-16*i,57+11*sin(i*1.7),7*cos(i)],
        [22+i,14+2*i,18+i],18,9)
      scroll(m,[-122,54,13],[-81,56,24],sky,3)
    },house)
    return u=>{
      const a=.106*sin(4*tau*u), steam=stroke(u,.21,.296,.64,.84)
      house.rotation.z=a
      shoulders.forEach((g,i)=>{
        const x=244*signs[i],dx=x*(cos(a)-1)+16*sin(a)
        const h=202+x*sin(a)-16*cos(a)-12-86
        g.rotation.z=-Math.atan2(dx,h)
        g.scale.y=Math.hypot(dx,h)/100
      })
      puff.position.y=265+42*steam
      puff.rotation.y=.44*sin(3*tau*u)
      puff.scale.setScalar(.09+.91*steam)
    }
  }],

  shaft:[9,'dripping like a candle','The Dipped Candle','Quite brave about going down in the dark. Just a handkerchief first, please.',8.4,b=>{
    b.base(leaf,611,472,'oval')
    tree(b.m)
    const candle=b.rack('A very long drop',[0,289,0],taper,'y',95,35,-184)
    const fire=b.part('Guttering wick',[0,127,0],m=>{
      m.turn(lemon,O,[[-5,0],[0,13],[20,24],[39,20],[77,5],[89,0]],24,.8)
      m.bead(coral,[0,20,13],[13,21,8],20,10)
      drop(m,8,paper)
    },candle)
    const drip=b.part('A nervous trickle',[3,67,64],m=>drop(m,8,sky),candle)
    post(b.m,[-163,377,103],17)
    const cloth=b.part('A moment to mop',[-163,377,103],m=>{
      m.rod(brass,O,[170,0,0],8,5)
      pin(m,[0,0,17],18)
      const fold=(u:number,v:number):P=>[170+(2*u-1)*(54-43*v),18-v*99+8*sin(tau*u),9*cos(3*tau*u+2*v)]
      for(const k of signs)m.patch(milk,30,14,(u,v)=>{
        const [x,y,z]=fold(u,v)
        return [x,y,z+1.45*k,.9+.11*cos(3*tau*u+2*v)]
      },false,k>0)
      for(const u of [0,1])m.tube(cherry,sequence(17,i=>fold(u,i/16)),2)
      for(const v of [0,1])m.tube(sea,sequence(31,i=>fold(i/30,v)),2)
      jewel(m,[170,0,5],9,jade)
    })
    return u=>{
      const dab=stroke(u,.03,.18,.29,.42)
      candle.position.y=384-190*stroke(u,.44,.64,.77,.989)
      fire.rotation.z=.25*sin(7*tau*u)+.23*sin(11*tau*u)
      drip.position.y=66-64*stroke(u,0,.2,.21,.28)
      drip.scale.setScalar(1-.96*stroke(u,.18,.235,.78,.97))
      cloth.rotation.z=1.57-1.19*dab-.26*stroke(u,.17,.219,.233,.28)
    }
  }],

  sleeper:[12,'unfinished part of his laugh','One Sleepy Pipe','The first five managed HA HA H. The sixth could only manage Z.',7.6,b=>{
    b.base(plum,685,445)
    const m=b.m
    m.block(walnut,[0,80,-36],[584,40,105],5,20)
    const pipes=[...'HAHAHZ'].map((c,i)=>{
      const x=(i-2.5)*91,h=337-18*i
      m.turn(i%2?jade:sea,[x,0,-36],[[98,37],[115,38],[120,31],[h-13,30],[h-4,35],[h,31],[h,18],[h-120,18]],24,1,false)
      for(const [y,r] of [[117,35],[h-54,30],[h-7,34]])m.hoop(gilt,[x,y,-36],r,2.7)
      m.block(ebony,[x,h-36,-6],[25,14,4],1)
      m.tube(brass,[[x,150,-30],[x,150,28],[x*.65,120,72],[0,127,90]],6,8,19)
      return b.part(`Pipe ${i+1} · ${c}`,[x,h,-36],m=>{
        m.disc(brass,[0,-59,0],13,124)
        m.hoop(gilt,[0,0,0],16,4)
        letter(m,c)
        if(c==='Z') {
          m.tube(pink,[[-4,67,0],[2,84,0],[23,91,0],[36,83,0]],[31,23,13,2],17,17)
          m.bead(milk,[35,79,0],12,16,8)
          m.bead(milk,[0,67,0],[36,7,22],22,9)
        }
      })
    })
    const pump=b.rock('Breath of a laugh',[0,164,97],m=>{
      m.block(walnut,O,[418,27,55],7)
      m.rod(brass,[-195,0,28],[195,0,28],4)
      for(const k of signs)pin(m,[k*145,0,29],10)
      jewel(m,[0,0,30],21,cherry)
    },68,pi,-145)
    const lungs=signs.map(k=>b.part(`Organ wind ${k}`,[145*k,60,97],m=>bellows(m,41,cherry,5)))
    return u=>{
      const drowse=stroke(u,.47,.61,.83,.986)
      const a=.23*sin(3*tau*u)*(1-.8*drowse)
      pump.rotation.z=a
      lungs.forEach((g,i)=>g.scale.y=(91+145*signs[i]*Math.tan(a))/100)
      pipes.forEach((g,i)=>{
        const breath=stroke(u,.07*i,.07*i+.106,.41+.02*i,.54+.02*i)
        g.position.y=351-i*18+(i===5?90*drowse:77*breath)
      })
    }
  }],

  poison:[13,'performer on the harpsichord','Five Yellow Notes','The harpsichord had a much better use for those five drops.',7.8,b=>{
    b.base(damson,684,468,'cushion')
    const m=b.m
    for(const k of signs) {
      post(m,[k*278,472,10],18,walnut)
      for(const j of signs)m.turn(teak,[k*215,60,71+j*67],[[0,22],[13,24],[29,15],[72,11],[94,18]])
      m.block(walnut,[k*266,178,64],[22,62,230],4)
    }
    m.block(ebony,[0,158,64],[556,20,236],4)
    m.block(walnut,[0,469,64],[594,30,167],4,16)
    for(let i=-15;i<=15;i++) {
      const x=i*16
      m.rod(i%3?gilt:rose,[x,183,-14],[x,455,-14],i%3?.84:1.4)
      m.bead(brass,[x,456,-14],3)
    }
    const roseWheel=b.rock('Harpsichord rose',[0,330,-66],m=>{
      disc(m,ink,O,111,14,44)
      bezel(m,brass,[0,0,7],108,4,44)
      radial(9,a=>m.at(O,[0,0,a],()=>scroll(m,[0,27,10],[0,82,13],gilt,3)))
      blossom(m,[0,0,11],coral,58,9)
    },92,.27,-156)
    for(let i=-4;i<=4;i++) {
      if(i%2)m.block(paper,[i*56,190,75],[54,18,174],2.6)
      if(i!==-1 && i!==-4 && i!==4)m.block(ebony,[i*56+28,209,36],[26,19,96],3)
    }
    const notes=sequence(5,i=>{
      const x=(i-2)*112
      m.turn(jade,[x,464,118],[[0,21],[24,23],[36,14],[75,10],[87,19],[92,21],[98,13]],22)
      for(const y of [493,551])m.hoop(gilt,[x,y,118],19,2)
      const key=b.part(`Jack ${i+1}`,[x,190,-10],m=>{
        m.block(milk,[0,0,85],[54,18,174],2.6)
        m.rod(rose,[-19,0,172],[19,0,172],1.7)
      })
      const stone=b.part(`Yellow note ${i+1}`,[x,336,118],m=>{
        drop(m,19,lemon)
        m.disc(brass,[0,159,0],3,220)
        m.bead(gilt,[0,269,0],7,12,6)
      })
      return {key,stone}
    })
    return u=>{
      roseWheel.rotation.z=-tau*u
      notes.forEach(({key,stone},i)=>{
        const t=u-i*.146, a=.089*stroke(t,.132,.176,.192,.26)
        const strike=stroke(t,.028,.132,.193,.381)
        key.rotation.x=a
        // The pressure point follows the top face of the key about its balance pin.
        stone.position.y=336+(190+9*cos(a)-128*sin(a)-336)*strike
        stone.position.z=-10+128*cos(a)+9*sin(a)
      })
    }
  }],

  knocking:[27,'a lovely bell-like voice','A Ring at the Door','The visitor knocked twice. It was the door that rang.',7.1,b=>{
    b.base(jade,586,449)
    const m=b.m
    const arch:XY[]=[[-182,63],[182,63],...sequence<XY>(41,i=>[182*cos(pi*i/40),382+182*sin(pi*i/40)])]
    const hole=ring(91,48).map<XY>(([x,y])=>[x,y+380])
    plate(m,walnut,17,39,arch,[hole])
    wire(m,gilt,38,arch,3)
    wire(m,brass,38,hole,5)
    for(const k of signs) {
      post(m,[k*193,392,16],24,teak)
      m.rod(brass,[-190,380+k*111,59],[190,380+k*111,59],5)
      for(const x of [123,159])m.rod(ebony,[k*x,71,36],[k*x,449,36],2)
    }
    disc(m,brass,[0,222,62],18,54)
    disc(m,rose,[0,109,60],29,47)
    const loop=b.part('Two cautious knocks',[0,222,105],m=>{
      disc(m,blueSteel,[0,0,-10],9,50)
      bezel(m,brass,[0,-55,0],55,8,40)
      bezel(m,gilt,[0,-55,6],52,2.2,40)
      m.bead(umber,[0,-113,0],21.5,24,12)
      jewel(m,[0,-113,20],14,jade)
      pin(m,[0,0,14],14)
    })
    const shutter=(k:number)=>(m:Workshop)=>{
      m.block(jade,O,[99,199,13],2)
      for(let j=-3;j<=3;j++)m.block(j%2?sea:jade,[0,26*j,9],[91,23,10],2)
      m.rod(brass,[k*41,-111,0],[k*41,111,0],5)
      for(const j of signs)pin(m,[k*41,111*j,5],7)
      m.bead(gilt,[-32*k,0,14],7)
    }
    const left=b.rack('The wicket',[-101,380,72],shutter(-1),'x',51,36,-166)
    const right=b.part('Returning shutter',[50,380,72],shutter(1))
    m.tube(brass,[[0,493,0],[0,493,-57],[0,453,-57],[0,453,-30]],5,9,14)
    const bell=b.part('A voice outside',[0,453,-37],m=>chime(m,46,sky))
    const tongue=b.part('Small reply',[0,-27,0],m=>{
      m.rod(nickel,O,[0,-66,0],3)
      m.bead(brass,[0,-66,0],9,16,8)
    },bell)
    return u=>{
      const lift=stroke(u,.012,.099,.108,.148)+stroke(u,.226,.309,.33,.365)
      const reply=stroke(u,.45,.563,.837,.97)
      loop.rotation.x=-.83*lift
      left.position.x=-50-102*reply
      right.position.x=-left.position.x
      bell.rotation.z=.32*sin(8*tau*u)*reply
      tongue.rotation.z=.394*sin(8*tau*u+.98)*reply
    }
  }],

  warning:[31,'as long as the ribbons','Without a Comma','Six yards of news on one breath. Peter’s heart supplied the punctuation.',6.9,b=>{
    b.base(cherry,671,463,'boat')
    const m=b.m
    m.disc(teak,[-98,72,39],100,24,36)
    m.at([-98,245,39],[pi,0,0],()=>hat(m,O,110,ink,damson))
    const end=b.rack('Very long sentence',[-98,346,39],m=>{
      m.rod(brass,O,[68,0,0],4)
      m.at(O,[0,0,-.13],()=>{
        m.turn(lemon,O,[[18,4],[86,16],[94,15],[101,7]],16)
        m.bead(lemon,O,10,16,8)
        m.at([0,98,0],O,()=>bow(m,44,cherry))
      })
    },'y',100,32,-165)
    const ribbon=b.part('A conjurer’s silk',[-98,220,39],m=>{
      for(const [j,p] of [cherry,coral,lemon,jade,sea,lilac].entries()) {
        const point=(u:number,v:number,k:number):P=>{
          const a=tau*v,w=67+19*cos(a)*sin(2*a)+2*k
          return [w*cos(a),38*(v+j)+27*(u-.5),w*sin(a)]
        }
        for(const k of signs)m.patch(k>0?p:paper,3,36,(u,v)=>[...point(u,v,k),.81+.19*sin(pi*u)],false,k<0)
        for(const u of [0,1])m.tube(gilt,sequence(37,i=>point(u,i/36,0)),1.91,7)
      }
    })
    m.turn(brass,[150,60,65],[[0,66],[8,77],[18,53],[38,27]])
    const spring=b.part('Elastic pulse',[150,98,65],m=>coil(m,O,27,200,11,4))
    const beat=b.part('An anxious full stop',[150,298,65],m=>{
      heart(m,[0,74,0],79,cherry)
      m.at([0,74,-20],[0,pi,0],()=>heart(m,O,74,damson))
      m.hoop(brass,O,27,4)
    })
    return u=>{
      const news=stroke(u,.025,.57,.726,.976)
      end.position.y=246+200*news
      ribbon.scale.y=(end.position.y-220)/228
      const h=113+news*(92+117*wave(6*u))
      beat.position.y=98+h
      beat.rotation.z=news*.146*sin(6*tau*u)
      spring.scale.y=h/200
    }
  }],

  draught:[43,'between his lips and the draught','A Measure of Courage','The cup was much too big for her. The moment was exactly her size.',7.9,b=>{
    b.base(sky,675,478,'oval')
    const m=b.m
    m.at([0,60,48],O,()=>{
      m.turn(milk,O,[[0,100],[8,108],[13,94],[24,71],[43,48],[70,51],[90,91],
        [120,108],[189,144],[199,147],[199,137],[91,85],[80,0]],48)
      for(const [h,r] of [[8,107],[65,51],[102,98],[177,138],[199,142]])m.hoop(gilt,[0,h,0],r,3,48,7)
      radial(14,a=>m.at(O,[0,a,0],()=>{
        m.at([0,140,117],[.47,0,0],()=>blossom(m,O,sea,19,5))
      }))
      for(const k of signs)m.tube(jade,[[106*k,119,0],[151*k,105,0],[190*k,130,0],
        [196*k,185,0],[164*k,188,0],[141*k,169,0]],11,13,28)
    })
    const drink=b.part('To the dregs',[0,250,48],m=>{
      m.disc(lemon,O,100,4,48)
      for(const r of [62,85])m.hoop(gilt,[0,2,0],r,1.5,42)
    })
    const flight=b.rock('The instant between',[104,405,-112],m=>{
      m.rod(rose,O,[127,0,0],12,6,12)
      pin(m,[0,0,10],19)
      disc(m,nickel,[127,0,80],5,165)
    },84,pi,-172)
    const bell=b.part('The smallest guest',[127,0,160],m=>chime(m,32,sky),flight)
    const wings=signs.map(k=>b.part(`Lightning wing ${k}`,[k*13,-20,0],m=>{
      for(let i=0;i<3;i++)m.at(O,[0,0,-k*(.19+.35*i)],()=>petal(m,i%2?paper:sky,82-i*16,13,6-i*6))
      pin(m,[0,0,2],6)
    },bell))
    const straw=b.part('Silver tongue',[0,-14,0],m=>{
      m.disc(nickel,[0,-33,0],2.5,66)
      m.hoop(gilt,[0,-66,0],4,1.64)
    },bell)
    return u=>{
      const sip=stroke(u,.41,.638,.788,.935), approach=stroke(u,.195,.389,.69,.938)
      const a=.26+(pi+Math.acos(104/127)-.26)*approach
      flight.rotation.z=a
      bell.rotation.z=-a+.17*sin(2*tau*u)*(1-approach)
      wings.forEach((g,i)=>g.rotation.x=signs[i]*.811*sin(16*tau*u)*(1-.86*sip))
      drink.position.y=250-94*sip
      drink.scale.x=drink.scale.z=(85+52*(drink.position.y-151)/108)/100
      straw.scale.y=(405-Math.sqrt(127**2-104**2)-14-250+94*sip*approach)/66
    }
  }],

  fading:[52,'let them run over it','A Very Small Bridge','She put out one finger, so his tears needn’t fall quite so far.',8.6,b=>{
    b.base(lilac,699,459,'cushion')
    const m=b.m
    post(m,[263,297,60],28,plum)
    hand(m)
    m.turn(jade,[-168,60,60],[[0,62],[13,65],[33,24],[76,19],[92,38],[117,72],
      [142,84],[143,78],[119,64],[104,0]],28)
    m.hoop(gilt,[-168,202,60],82,3,36)
    m.disc(sky,[-168,190,60],69,4)
    const eye=b.rock('A wide eye',[78,491,41],m=>{
      m.bead(milk,O,[146,71,42],40,18)
      m.at([44,0,41],O,()=>{
        disc(m,sea,O,42,10)
        jewel(m,[0,0,7],30,ink)
        m.bead(milk,[-7,14,29],7,12,8)
      })
      for(const k of signs)m.tube(k>0?ink:rose,sequence<P>(31,i=>{
        const t=(i-15)/15
        return [156*t,k*72*(1-t*t),8+9*cos(pi*t)]
      }),[1,8,2],10)
      for(let i=-4;i<=4;i++)m.tube(ink,[[i*28,71-2.3*i*i,14],[i*32,97-2.54*i*i,23],
        [i*39,110-2.54*i*i,53]],[4,3,.4],6,9)
    },77,pi,-149)
    const tears=sequence(3,i=>b.part(`Tear ${i+1}`,[122,418,60],m=>drop(m,13,sky)))
    const petals=sequence(8,i=>{
      const a=tau*i/8
      const g=b.part(`Lily ${i+1}`,[-168+48*sin(a),171,60+48*cos(a)],m=>petal(m,i%2?pink:lilac,75,19,8))
      g.rotation.order='YXZ'
      g.rotation.y=a
      return g
    })
    return u=>{
      eye.rotation.z=-.18*stroke(u,.06,.36,.75,1)
      tears.forEach((g,i)=>{
        const t=cycle(u-i*.197)
        const fall=ease(t,.036,.157), roll=ease(t,.157,.492)
        const x=122-290*roll
        g.position.set(x,254.4+.22*x+134*(1-fall)-28*ease(t,.405,.505),60)
        g.scale.setScalar(.011+.989*stroke(t,.008,.061,.474,.526))
      })
      petals.forEach((g,i)=>g.rotation.x=1.745-.52*wave(u+i*.014))
    }
  }],

  belief:[59,'clap your hands','The World’s Smallest Audience','All those hands, and only one little bell to take the curtain call.',7.4,b=>{
    b.base(lemon,683,472)
    const m=b.m
    for(const k of signs)post(m,[246*k,158,76],17)
    m.rod(nickel,[-250,158,76],[250,158,76],6)
    const palm=(k:number)=>(m:Workshop)=>{
      m.at(O,[0,k*pi/2,0],()=>{
        cuff(m,14,cherry)
        glove(m,milk)
      })
      pin(m,[0,0,18],11)
    }
    const left=b.part('Left glove',[-188,158,76],palm(-1))
    const right=b.rack('Right glove',[104,158,76],palm(1),'x',84,36)
    // The folded thumbs pass in front of the bell even on its lowest swing.
    m.turn(rose,[0,60,-119],[[0,76],[5,78],[14,52],[23,21],[37,18]])
    const spring=b.part('The recovery',[0,97,-119],m=>coil(m,O,11.5,286,19,2))
    const shine=b.part('Return of the light',[0,335,-119],m=>{
      disc(m,brass,[0,0,25],5,56)
      radial(12,(a,i)=>m.at(O,[0,0,a],()=>{
        m.rod(gilt,O,[0,i%2?72:96,0],6,.83)
        star(m,[0,i%2?72:96,0],i%2?9:15,i%2?coral:lemon)
      }))
    })
    const bell=b.part('A very brisk answer',[0,335,-68],m=>chime(m,65,cherry))
    const tongue=b.part('The impudent note',[0,-38,0],m=>{
      m.rod(nickel,O,[0,-100,0],5)
      m.bead(gilt,[0,-100,0],14,24,12)
    },bell)
    return u=>{
      const rise=stroke(u,.23,.568,.825,.986)
      const clap=stroke(u,0,.08,.63,.696)*stroke(cycle(7*u),.08,.44,.51,.98)
      right.position.x=188-168*clap
      left.position.x=-right.position.x
      const y=315+202*rise
      spring.scale.y=(y-97)/286
      shine.position.y=bell.position.y=y
      shine.rotation.z=tau*u
      bell.rotation.z=.57*rise*sin(6*tau*u)
      tongue.rotation.z=.41*rise*sin(6*tau*u+1.4)
    }
  }],

  snow:[67,'obliterated all footmarks','The White Eraser','Left, right, left, right. The snow was just one step behind.',8.1,b=>{
    b.base(sea,738,462)
    const m=b.m
    for(const k of signs) {
      post(m,[k*311,489,-41],16)
      m.bead(milk,[k*311,510,-41],[29,19,27],22,9)
    }
    m.block(teak,[0,488,-41],[660,23,45],5)
    for(let i=-14;i<=14;i++) {
      const x=i*22
      m.bead(milk,[x,505,-41],[26,10+6*cos(5*i),24],13,7)
      if(i%3===1)m.rod(sky,[x,501,-16],[x+4,436+17*sin(i),-18],8,1,11)
    }
    // The r and l soles are mirror cuts. A half-turn presents their snowy backs.
    const tracks=sequence(6,i=>{
      const x=103*i-257.5,y=i%2?268:345,k=i%2?1:-1
      m.disc(brass,[x,275,-41],4,417)
      const pad=(m:Workshop)=>{
        const print=sequence<XY>(48,j=>{
          const a=tau*j/48,s=sin(a),t=cos(a)
          return [s*(33+5*t-8*cos(2.3*t))+k*5*t,78*t]
        })
        plate(m,milk,0,18,print)
        wire(m,gilt,9,print,2.42)
        plate(m,walnut,11,5,print.map(([x,y])=>[x*.91,y*.94]))
        for(let j=-3;j<=3;j++)m.rod(umber,[-16,j*16,14],[16,j*16,14],3)
        m.at([0,0,-13],[0,pi,0],()=>radial(6,a=>m.at(O,[0,0,a],()=>{
          m.rod(sky,O,[0,32,0],2)
          for(const l of signs)m.rod(sky,[0,18,0],[8*l,26,0],1.7)
        })))
        for(const l of signs)m.hoop(gilt,[0,79*l,0],6,1.6)
      }
      return i===2?b.table('First flurry',[x,y,-41],pad,49,-pi/2):b.part(`Footmark ${i+1}`,[x,y,-41],pad)
    })
    return u=>tracks.forEach((g,i)=>g.rotation.y=pi*(ease(u,.071*i,.14+.071*i)+ease(u,.63+.041*i,.77+.041*i)))
  }],
} satisfies Drawer
