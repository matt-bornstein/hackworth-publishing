import {
  O, bezel, blueSteel, boxwood, brass, cherry, coral, cos, disc, ebony, gilt, ink, jade,
  jewel, lemon, milk, mix, nickel, oval, paper, pi, plum, post, radial, ring, rose, sea, sequence,
  signs, sin, sky, stroke, tau, teak, tone, walnut, wave, type Drawer, type P, type Workshop,
} from './bench'
import { clock, pointer, shoe, star, wavelet } from './notions'
import { bill, birdBody, birdHead, egg, nest, pivot } from './tide-parts'

// Each triangle is an actual fold; the reverse of the letter is unruled.
function fold(m:Workshop,a:P,b:P,c:P,ruled=false) {
  const at=(u:number,v:number):P=>[
    mix(a[0],mix(b[0],c[0],u),v),mix(a[1],mix(b[1],c[1],u),v),mix(a[2],mix(b[2],c[2],u),v),
  ]
  for(const k of signs)m.patch(k>0?paper:milk,4,4,(u,v)=>[...at(u,v),.84+.15*v,138*u*v,182*v],false,k<0)
  m.rod(brass,a,b,1.5)
  m.rod(gilt,b,c,1.6)
  if(ruled)for(let j=2;j<10;j++)m.rod(j===8?coral:sky,at(.07,j/11),at(.93,j/11),1)
}

function letter(m:Workshop) {
  const throat:P=[69,34,0],crown:P=[109,171,0],bill:P=[165,122,0]
  for(const k of signs) {
    const keel:P=[-16,-78,0],prow:P=[146,24,0],stern:P=[-139,21,0],gunwale:P=[-14,-28,65*k]
    fold(m,keel,gunwale,prow)
    fold(m,keel,gunwale,stern)
    fold(m,gunwale,[-70,52,0],prow,true)
    fold(m,gunwale,[-70,52,0],stern)
    fold(m,[-117,17,0],[-164,128,0],[-56,49,12*k],true)
    fold(m,throat,crown,[41,21,19*k])
    fold(m,[96,111,13*k],crown,bill)
    m.at([105,139,8*k],[0,k<0?pi:0,0],()=>jewel(m,O,6,ink))
    m.rod(cherry,[-56,4,22*k],[0,18,29*k],2)
    m.at(gunwale,[0,k<0?pi:0,0],()=>{
      disc(m,cherry,O,21,7)
      star(m,[0,0,5],13)
    })
  }
  m.rod(rose,[-3,27,-21],[-3,27,21],8)
}

// Starkey's upturned tarpaulin. The interior really takes the eggs.
function tarpaulin(m:Workshop,r:number) {
  m.turn(ink,O,[[0,.47*r],[.026*r,.51*r],[.41*r,.57*r],[.48*r,.64*r],[.53*r,.81*r],
    [.5*r,.951*r],[.513*r,r],[.542*r,.99*r],[.568*r,.78*r],[.54*r,.606*r],
    [.498*r,.534*r],[.129*r,.481*r,.6],[.084*r,.41*r,.48]],52)
  for(const [h,a] of [[.064,.52],[.368,.571],[.444,.61],[.514,.993],[.543,.601]])
    m.hoop(h===.514?gilt:rose,[0,r*h,0],r*a,r*.014,47)
  m.turn(cherry,O,[[.307*r,.561*r],[.399*r,.586*r]],46,1,false)
  radial(49,a=>m.at(O,[0,a,0],()=>{
    m.rod(paper,[-.029*r,.545*r,.931*r],[.029*r,.545*r,.931*r],.005*r)
  }))
  jewel(m,[0,r*.35,r*.574],r*.066,jade)
}

function fan(m:Workshop,k:number) {
  pivot(m,O,13)
  for(let j=-3;j<=3;j++)m.at([k*j*4,0,j+3],[0,0,-k*.091*j],()=>{
    const l=147-j*j*5
    m.bead(j%2?sky:jade,[0,l*.5,0],[12,l*.54,7],16,10)
    m.bead(paper,[0,.73*l,1],[10,l*.292,7],16,9)
    m.tube(gilt,[O,[0,.35*l,6],[0,.73*l,8],[0,l,2]],1.53,6,13)
    for(let i=0;i<5;i++)m.rod(brass,[0,l*(.4+.094*i),7],[9*k,l*(.46+.094*i),5],.74)
  })
  m.bead(sea,[0,23,5],[37,42,13],21,10)
  for(let i=-2;i<=2;i++)m.bead(jade,[i*10,45-3*i*i,13],[7,20,4],13,6)
}

// Make a pair of wind-filled panels and carry the seams and buttons
// through the same curved surface. The sleeves tie to the yard.
function shirt(m:Workshop) {
  m.rod(teak,[0,-14,0],[0,256,0],7,4,13)
  m.rod(boxwood,[-92,227,0],[92,227,0],4)
  m.bead(gilt,[0,259,0],9,14,8)
  const cloth=(u:number,v:number,offset:number):P=>{
    const t=2*u-1
    return [t*(56-6*v),98+128*v+9*t*t-6*cos(3*pi*u)*(1-v),
      offset+14+21*(1-t*t)*sin(v*pi)+4*sin(5*pi*u)]
  }
  for(const k of signs) {
    m.patch(milk,23,18,(u,v)=>[...cloth(u,v,k),.86+.086*sin(5*pi*u),u*110,v*132],false,k<0)
    m.tube(gilt,sequence(18,i=>cloth(i/17,k>0?1:0,0)),1.6,6)
    m.at([k*48,213,13],[0,0,-k*1.65],()=>{
      m.turn(paper,O,[[-3,21],[14,22],[28,17],[38,13],[43,14]],20,.74)
      m.outline(brass,[0,38,0],ring(15,18,10),1.5)
    })
    m.tube(rose,[[90*k,216,9],[94*k,230,-2],[86*k,231,-4],[79*k,218,8]],2,6,13)
    m.at([12*k,218,16],[.36,0,.58*k],()=>m.block(paper,O,[21,32,6],3))
    m.rod(rose,[0,241,0],[82*k,43,0],1.3)
  }
  m.tube(brass,sequence(21,i=>cloth(.5,i/20,2)),1.6)
  for(let i=0;i<5;i++)m.bead(coral,cloth(.5,.13+.153*i,4),3.2)
}

export const chapter9={
  paper:[3,'gallant piece of paper','Foolscap, Able Seaman','The tide sends the letter back. The letter folds itself a pair of oars.',7.9,b=>{
    b.base(sky,706,504,'boat')
    const boat=b.rack('A gallant sheet',[0,263,20],letter,'x',133,39,-185)
    const wings=signs.map(k=>b.part(`Postage ${k}`,[-3,27,18*k],m=>{
      const tip:P=[-122,69,138*k],elbow:P=[31,12,75*k],back:P=[-67,-2,67*k]
      fold(m,O,elbow,back)
      fold(m,tip,elbow,back,true)
      fold(m,tip,back,[-129,42,107*k])
      m.rod(brass,elbow,O,4,6)
      m.rod(brass,elbow,tip,3,.5)
    },boat))
    wavelet(b.m,[0,60,160],365,135,jade)
    wavelet(b.m,[0,60,113],480,179,sea)
    return u=>{
      // Three small victories against the current before the ebb.
      let x=-133
      for(let i=0;i<3;i++) {
        x+=266/3*stroke(u,.212*i,.212*i+.151,.78,.987)
        if(i<2)x-=37*stroke(u-.212*i,.151,.21,.212,.311)
      }
      boat.position.x=x
      wings.forEach((g,i)=>g.rotation.x=signs[i]*(-.96+2.19*wave(u*5)))
    }
  }],

  quack:[15,'same remark','An Understanding','They try it slowly. They try it loudly. At last they both get the last word.',7.5,b=>{
    b.base(lemon,693,447,'cushion')
    const m=b.m
    const head=b.rock('Slow and distinct',[-169,307,25],m=>{
      birdHead(m,88,false)
      for(let j=0;j<4;j++)m.tube(j%2?sky:jade,[[-36,-56,0],[-68,-90,0],[-128+j*21,-121-j*9,0]],
        [22,21,2],10,16)
    },74,pi)
    const jaw=b.part('Quacking',[50,-15,0],m=>{
      m.at([-50,15,0],O,()=>bill(m,88))
      pivot(m,[0,0,9],10,26)
    },head)
    // The boy is his pipes. Each tube lifts separately, so that the
    // reply can stammer from the shortest to the longest.
    m.block(ebony,[171,110,22],[218,99,112],11,28)
    m.outline(brass,[171,148,22],oval(218,112,28),3)
    const pipes=sequence(5,i=>{
      const x=93+39*i,h=139+25*i
      m.disc(blueSteel,[x,175,22],13,129)
      return b.part(`Pipe ${i+1}`,[x,174,22],m=>{
        m.turn(i%2?teak:boxwood,O,[[0,19],[13,17],[h-28,16],[h-8,19],[h,19],[h,14],[h-35,13,.36]],24,1,false)
        for(const y of [5,21,h-29,h-6])m.hoop(brass,[0,y,0],18,2,22)
        m.block(i%2?plum:ink,[0,h-39,17],[15,8,4],1)
      })
    })
    const marks=[head,pipes[2]].map((parent,i)=>b.part(`The last word ${i+1}`,[0,i?177:85,0],m=>{
      m.disc(brass,[0,27,0],4,61)
      m.bead(cherry,[0,57,0],14,18,9)
      m.turn(cherry,[0,57,0],[[22,7],[73,17],[89,15],[95,8]],24)
      m.hoop(gilt,[0,138,0],17,2)
    },parent))
    return u=>{
      const retort=stroke(u,.754,.799,.872,.924)
      const peck=stroke(u,.015,.046,.117,.173)+stroke(u,.196,.245,.287,.329)+retort
      head.rotation.z=.17*peck-.115
      jaw.rotation.z=-.42*peck
      pipes.forEach((g,i)=>{
        const t=u-.019*i
        g.position.y=172+46*(stroke(t,.34,.384,.442,.492)+stroke(t,.501,.539,.584,.642)+retort)
      })
      marks.forEach(g=>g.scale.setScalar(.035+.965*retort))
    }
  }],

  eggs:[20,'peeping between the feathers','Venetian Blinds','Mother shuts both eyes. Fortunately there is a window between feathers three and four.',8.2,b=>{
    b.base(jade,592,493,'cushion')
    const m=b.m
    m.turn(walnut,[0,60,45],[[0,147],[8,155],[18,129],[29,97],[35,107]],39)
    m.hoop(rose,[0,73,45],142,3,41)
    m.at([0,95,45],O,()=>tarpaulin(m,190))
    disc(m,blueSteel,[0,471,-103],11,116)
    m.at([0,454,-51],[0,-pi/2,0],()=>birdHead(m,71))
    m.bead(paper,[0,392,-51],[90,74,72],27,14)
    for(const k of signs) {
      post(m,[95*k,409,-75],16)
      disc(m,brass,[95*k,409,12],9,190)
    }
    const lids=signs.map(k=>b.part(`Feather shutter ${k}`,[95*k,409,106],m=>fan(m,k)))
    const pair=b.rack('The first passengers',[0,249,45],m=>{
      m.rod(rose,[-47,0,-43],[47,0,-43],5)
      disc(m,brass,[0,0,-21],8,49)
      for(const k of signs) {
        egg(m,k*41,0,37)
        m.at([41*k,0,0],O,()=>{
          m.tube(gilt,[[0,0,-43],[0,-39,-28],[0,-53,0],[0,-43,22],[0,-20,37]],2.6,7,18)
          m.hoop(rose,[0,-36,0],29,2.2)
        })
      }
    },'y',74,37,-180)
    return u=>{
      const peek=stroke(u,.36,.434,.484,.52)+stroke(u,.534,.571,.614,.691)
      const close=stroke(u,.059,.266,.664,.849)
      pair.position.y=323-148*stroke(u,.274,.633,.815,.992)
      lids.forEach((g,i)=>g.rotation.z=signs[i]*(-1.041+1.962*close-.287*peek))
    }
  }],

  sail:[22,'shirt for a sail','His and Hers','The nest goes to sea in a shirt. The hat comes home with a family.',10.8,b=>{
    b.base(sea,621,493,'oval')
    const beam=b.table('Parting company',[0,208,0],m=>{
      m.rod(brass,[-134,0,0],[134,0,0],8)
      for(const k of signs) {
        m.disc(nickel,[k*134,13,0],7,38)
        m.hoop(gilt,[k*134,18,0],14,3)
        m.tube(rose,[O,[k*68,-23,0],[k*134,0,0]],4,8,13)
      }
      m.bead(sky,O,21,17,8)
    },78,pi)
    const barque=b.part('The shirt under sail',[-134,26,0],m=>{
      nest(m,97)
      shirt(m)
    },beam)
    const brim=b.part('Starkey’s successor',[134,26,0],m=>{
      tarpaulin(m,98)
      m.at([0,76,0],O,()=>birdBody(m,57))
      for(const k of signs)egg(m,k*17,46,16)
    },beam)
    const bird=b.part('A new address',[33,121,0],m=>birdHead(m,29),brim)
    wavelet(b.m,[0,60,194],306,141,jade)
    barque.rotation.order=brim.rotation.order='YXZ'
    return u=>{
      beam.rotation.y=tau*u-pi/2
      barque.rotation.y=brim.rotation.y=-beam.rotation.y
      barque.rotation.z=.061*sin(tau*4*u)
      brim.rotation.z=-.083*sin(tau*4*u)
      bird.rotation.z=-.74*wave(u*3)
    }
  }],

  bandages:[24,'demanding bandages','A Relapse at Seven','The minute hand requires a sling. The hour hand has begun to limp in sympathy.',5.9,b=>{
    b.base(cherry,585,475,'cushion')
    const m=b.m
    for(const k of signs) {
      m.block(teak,[87*k,72,53],[106,24,216],6,22)
      m.outline(gilt,[87*k,80,53],ring(47,35,99),2)
    }
    const casework=b.rock('Putting off bedtime',[0,338,20],m=>{
      disc(m,jade,O,151,99,57)
      for(const k of signs) {
        bezel(m,brass,[0,0,k*49],151,5,52)
        m.at([k*87,115,0],[0,0,-k*.56],()=>{
          m.disc(ebony,[0,25,0],8,69)
          m.turn(brass,O,[[40,53],[46,57],[49,55],[67,44],[77,21],[78,7]],30)
          m.hoop(gilt,[0,45,0],56,3,32)
          m.bead(cherry,[0,80,0],10,18,9)
        })
        m.disc(nickel,[84*k,-148,0],10,83)
        m.hoop(rose,[84*k,-161,0],12,3)
      }
      clock(m,[0,0,57],133)
      m.at([0,0,81],[0,0,2.618],()=>pointer(m,64,ink))
      // A real bandage passes behind the case and across its face.
      m.at(O,[0,0,-.28],()=>{
        for(let i=-1;i<=1;i++)m.tube(tone(milk,1-.07*i),
          [[-71,105,-57],[-146,90,-49],[-172,83,16],[-141,81,66],[-65,91,102],
            [55,85,99],[145,67,58],[165,72,-21],[120,108,-52],[-71,105,-57]].map<P>(([x,y,z])=>[x,y+i*10,z]),
          6,9,51)
      })
    },95,.26)
    const minute=b.part('The invalid',[0,0,96],m=>{
      pointer(m,109,cherry)
      for(let i=0;i<8;i++)m.at([0,21+i*6,0],[0,0,i*.14-.38],()=>m.disc(paper,O,11,8,20))
      m.tube(brass,[[-8,38,0],[-17,68,5],[0,93,8],[21,74,7],[10,53,0]],3,7,21)
    },casework)
    const boots=signs.map(k=>b.part(`Convalescent ${k}`,[k*84,84,20],m=>{
      m.at([0,0,32],[0,-pi/2,0],()=>shoe(m,O,143,k>0?ink:sea))
      m.turn(k>0?boxwood:paper,O,[[50,31],[63,32],[81,26],[104,24],[114,27]],24)
      for(let i=0;i<5;i++)m.hoop(k>0?gilt:milk,[0,68+i*9,0],30-1.4*i,3)
    }))
    return u=>{
      const sway=sin(3*tau*u)
      casework.rotation.z=.086*sway
      minute.rotation.z=1.12-.17*sway
      boots.forEach((g,i)=>g.position.y=84+(i?21:36)*Math.max(0,signs[i]*sway))
    }
  }],
} satisfies Drawer
