import { CircleGeometry, MeshStandardMaterial, type Matrix4 } from 'three'
import { brass, bronze, ebony, gilt, paint, tone } from '../../../furniture/finishes'
import { cabriole, garland, rosette, screw, shell } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { canvasMap, mesh, random } from '../../../world/workshop'
import { coil } from './tackle'
import { bolt, bottle, carve, dye, frame, heart, hemp, iron, joint, linen, oak, oxblood,
  pinchbeck, shroud, station, tar, verdigris, zero } from './yard'

const { sin, cos, exp, atan2 } = Math
const ticking=dye(linen,0xd5b67c), blue=dye(linen,0x3f635e), claret=dye(linen,0x892e36)

/** A feather bolster, a sailmaker's bed cord and a blanket folded back at
 * the foot. Origin is the middle of the mattress surface, not the frame. */
function bunk(m: Workshop) {
  m.block(heart,[0,-.171,0],[.74,.089,2.02],.009)
  for (const k of signs) {
    m.block(oak,[k*.35,-.088,0],[.048,.198,2.022],.009)
    m.block(oak,[0,-.039,k*.99],[.731,.271,.053],.011)
    m.block(bottle,[0,.066,k*1.016],[.717,.044,.013],.004)
    for(const j of signs) m.at([.279*j,-.089,1.019*k],[k*pi/2,0,0],()=>bolt(m,zero,.01))
    for(let i=0;i<10;i++) {
      const z=-.862+i*.192
      m.at([k*.378,-.087,z],[0,0,-k*pi/2],()=>bolt(m,zero,.008,bronze))
    }
  }
  for(let i=0;i<18;i++){
    const z=-.923+i*.108
    m.tube(hemp,[[.353,-.151,z],[.259,-.22,z],[-.28,-.22,z+.051],[-.352,-.151,z+.055]],.009,7,14)
  }
  m.block(ticking,[0,-.076,0],[.665,.11,1.943],.032,.074)
  m.patch(linen,28,64,(u,v)=>{
    const x=2*u-1,z=2*v-1, sag=sin(pi*u)*sin(pi*v)
    const wrinkle=.0026*cos(z*49+x*8)*cos(21*x-3*z)
    return [.329*x,-.022+.029*(1-x**6)*(1-z**8)-.008*sag+wrinkle,.961*z,
      .94+.04*sin(9*x),x*.329,z*.961]
  }, false, true)
  // A double welt survives the changes in pressure on the filling.
  for(const h of [-.033,-.107]) m.outline(hemp,[0,h,0],oval(.652,1.909,.062,7),.004,6)
  m.at([.021,.031,-.756],[0,.054,.006],()=>{
    m.block(linen,zero,[.577,.084,.34],.038,.079)
    m.patch(linen,39,17,(u,v)=>{
      const x=2*u-1,z=2*v-1,b=sin(pi*u)*sin(pi*v)
      const crease=sin(33*x+8*z)*exp(-16*(z+.83)**2)
      return [.282*x,.028+.054*b-.009*crease,.169*z,.93-.07*crease,x*.28,z*.17]
    },false,true)
    m.outline(blue,zero,oval(.577,.342,.064,7),.0032,6)
  })
  const edge=(u:number,v:number)=>{
    const x=2*u-1, fold=.005*cos(22*x-v*6)
    return [.319*x,.012+sin(pi*v)*.047+fold-.011*x**6,.787+.152*v+.006*sin(x*5)] as const
  }
  for(const k of [0,1,2]) m.patch(k===1?ticking:blue,32,7,(u,v)=>[
    ...edge(u,[0,.312,.399][k]+v*[.312,.087,.601][k]),.77+.22*cos(u*31),
  ],false,true)
}

function berthLadder(m: Workshop) {
  for(const k of signs) {
    m.block(heart,[0,.753,k*.147],[.086,1.502,.063],.012)
    m.block(iron,[0,.047,k*.147],[.098,.094,.071],.007)
    for(let j=0;j<5;j++) {
      const y=.241+j*.261
      if(k>0) m.block(oak,[0,y,0],[.156,.046,.273],.009)
      m.at([0,y,k*.179],[k*pi/2,0,0],()=>bolt(m,zero,.009))
    }
  }
}

export function bunks(s: Stage) {
  const g=station(s,'Before the mast · eight sleeping berths')
  const beds: Matrix4[]=[]
  for (const k of signs) {
    const x=k*2.14
    s.block(x,-11.25,.846,4.568)
    s.block(k*1.721,-11.25,.194,.403)
    for (const y of [.46,1.48]) for(const z of [-10.05,-12.45]) {
      beds.push(frame(x,y,z))
    }
  }
  carve(g,'Sailcloth ticks, cord bottoms and bolster seams',bunk,beds)
  carve(g,'The upper tier · ladders',berthLadder,signs.map(k=>frame(k*1.721,0,-11.25)))
  carve(g,'Tiers · deck bolts and lockers below the lowest bunk',m=>{
    const rng=random(1599)
    for(const k of signs) {
      for(const z of [-13.507,-11.399,-11.101,-8.996]) {
        for(const x of [1.813,2.476]) {
          m.block(heart,[k*x,1.205,z],[.082,2.41,.089],.009)
          for(const h of [.06,1.223,2.231]) {
            m.block(iron,[k*x,h,z],[.089,.072,.101],.004)
            m.at([k*(x-.046),h,z],[0,0,k*pi/2],()=>bolt(m,zero,.008))
          }
        }
      }
      for(const z of [-10.05,-12.45]) {
        m.at([k*2.1,0,z],[0,-k*pi/2,0],()=>{
          for(let j=0;j<3;j++) {
            const x=(j-1)*.643
            m.block(tone(oak,.71+rng()*.32),[x,.105,0],[.636,.204,.59],.008)
            m.block(heart,[x,.106,.292],[.582,.153,.032],.008)
            m.at([x,.127,.314],front,()=>{
              m.disc(bronze,zero,.038,.012,15)
              m.hoop(brass,[0,.033,.023],.031,.0045,28,7)
            })
            for(const u of signs) m.at([x+.224*u,.113,.306],front,()=>screw(m,zero,.008))
          }
        })
      }
    }
  })
  const nets=station(s,'Fo’c’sle · knotted stowage nets')
  carve(nets,'Hammock hooks and bag nets',m=>{
    for(const k of signs) {
      m.at([k*2.123,2.326,-12.409],zero,()=>{
        const cord=(u:number,v:number):[number,number,number]=>[
          (u-.5)*.51,-.166*sin(pi*v)*sin(pi*u)-.089*sin(pi*v),(v-.5)*1.826,
        ]
        for(let j=0;j<=8;j++) m.tube(hemp,sequence(32,i=>cord(j/8,i/31)),.0053,6)
        for(let j=0;j<=22;j++) m.tube(hemp,sequence(14,i=>cord(i/13,j/22)),.0048,6)
        for(const a of signs) for(const b of signs) {
          m.rod(iron,[a*.256,.25,b*.909],[a*.256,0,b*.909],.009)
          m.at([a*.256,.006,b*.909],front,()=>m.hoop(iron,zero,.026,.005))
        }
        for(let j=0;j<5;j++) {
          const [x,y,z]=cord(.5,.22+.137*j)
          m.bead(j%2?blue:ticking,[x,y+.104,z],[.158,.116,.137],25,13)
          m.at([x,y+.103,z],front,()=>m.hoop(hemp,zero,.137,.005,24,7))
        }
      })
    }
  })
}

function chair(m: Workshop) {
  m.block(heart,[0,.364,0],[.56,.079,.558],.021,.062)
  m.block(claret,[0,.418,0],[.519,.066,.516],.031,.092)
  m.outline(pinchbeck,[0,.427,0],oval(.528,.521,.068,7),.004,8)
  for (const k of signs) {
    for (const j of signs) cabriole(m,oak,[k*.212,.336,j*.206],atan2(k,j),.051,.028)
    m.tube(oak,[[k*.239,.35,-.209],[k*.236,.701,-.246],[k*.22,.925,-.271],
      [k*.202,1.201,-.265]],[.029,.032,.024,.035],16,30)
    m.tube(heart,[[k*.241,.395,.191],[k*.262,.586,.209],[k*.27,.666,.232],
      [k*.271,.67,-.08],[k*.233,.674,-.231]],[.029,.025,.043,.03,.027],16,31)
    m.tube(claret,[[k*.271,.676,.164],[k*.263,.694,.016],[k*.258,.688,-.167]],.036,14,16)
    rosette(m,[k*.269,.648,.259],.042)
    m.bead(brass,[k*.203,1.212,-.264],[.039,.057,.039],19,11)
    for(let j=0;j<19;j++) m.bead(pinchbeck,[k*.264,.408,.021*j-.189],[.004,.006,.006])
  }
  m.at([0,.91,-.237],[.096,0,0],()=>{
    m.block(heart,[0,0,-.031],[.43,.53,.05],.013,.036)
    m.block(claret,zero,[.389,.481,.071],.025,.047)
    m.at([0,0,.04],front,()=>m.outline(brass,zero,oval(.395,.487,.052),.007,9))
    for(let j=0;j<3;j++) {
      for(const k of signs) m.bead(verdigris,[k*.083,(j-1)*.117,.036],[.009,.011,.007])
    }
    shell(m,[0,.233,.007],.116,pinchbeck)
  })
  garland(m,[0,.339,.281],.427,bronze)
}

function press(m: Workshop) {
  for(const k of signs) {
    m.block(oak,[k*.689,1.014,0],[.113,2.028,.478],.019)
    m.flutes(heart,[k*.684,.051,.265],11,[[0,.054,0],[.074,.064,.006],
      [.14,.043,.006],[1.783,.051,.006],[1.881,.07,0]])
    for(const y of [.124,1.93]) m.hoop(brass,[k*.684,y,.265],.066,.006)
  }
  m.block(heart,[0,1.01,-.212],[1.34,2.01,.068],.008)
  for(let j=0;j<=5;j++) {
    const y=.046+j*.385
    m.block(oak,[0,y,0],[1.358,.044,.473],.006)
    m.block(heart,[0,y+.017,.243],[1.354,.043,.022],.005)
  }
  m.block(heart,[0,2.029,0],[1.606,.097,.6],.018)
  for(const x of [-.3,.3]) {
    m.block(heart,[x,.441,0],[.593,.711,.426],.008)
    m.block(bottle,[x,.417,.215],[.533,.641,.034],.01)
    m.at([x,.42,.232],front,()=>m.outline(brass,zero,oval(.493,.607,.047),.006))
    m.bead(brass,[x<0?-.086:.086,.436,.246],.021,17,8)
  }
  garland(m,[0,2.018,.307],.891,pinchbeck)
  const rng=random(15300), hides=[bottle,oxblood,heart,tar]
  for(let row=0;row<3;row++) for(let i=0;i<18;i++) {
    const x=-.567+i*.066,y=.838+row*.385,h=.159+rng()*.146
    const hide=hides[Math.floor(rng()*hides.length)]
    m.at([x,y,.047+.026*rng()],zero,()=>{
      m.block(ticking,[0,h/2,0],[.044,h-.017,.239])
      for(const k of signs) m.block(hide,[k*.025,h/2,0],[.006,h,.254],.002)
      m.patch(hide,9,2,(u,v)=>[.054*(u-.5),h*v,.122+.012*sin(u*pi)])
      for (const q of [.11,.19,.74,.83]) m.tube(brass,sequence(9,j=>[
        .054*(j/8-.5),q*h,.124+.013*sin(j*pi/8),
      ]),.0018,5)
      m.block(ebony,[0,.559*h,.133],[.034,.059,.003],.001)
      for(let j=0;j<4;j++) m.block(gilt,[0,.559*h+.008*j-.012,.136],[.021,.0017,.001])
    })
  }
}

/** Room left clear between the eight beds and in front of the captain's
 * watch. The stateroom is conspicuously better appointed than the fo'c'sle. */
export function captain(s: Stage) {
  const seat=station(s,'Captain’s chair · a school colour in the dark',-2.4,12.85,.607,.656)
  seat.rotation.y=pi
  carve(seat,'Cabin chair · turned feet, carving and velvet',chair)
  const books=station(s,'Books of sailing directions',-3.07,8.987,.667,1.64)
  books.rotation.y=pi/2
  carve(books,'Seagoing press · brass lips and five shelves',press)
  const desk=station(s,'Cabin · oak writing slope',.867,13.15,.91,.666)
  desk.rotation.y=pi
  carve(desk,'Pigeonholes and the empty inkstand',m=>{
    for(const k of signs) for(const v of signs){
      m.turn(heart,[k*.36,0,v*.25],[[0,.046],[.091,.037],[.181,.049],[.62,.037],[.708,.057]],15)
      m.hoop(brass,[.36*k,.187,.25*v],.047,.005,19)
    }
    m.block(oak,[0,.728,0],[.896,.083,.614],.013)
    m.block(bottle,[0,.772,0],[.747,.009,.511],.004,.03)
    m.outline(brass,[0,.777,0],oval(.72,.49,.031),.002)
    m.block(heart,[0,.916,-.253],[.861,.328,.044],.008)
    for(let i=0;i<=4;i++) m.block(oak,[(i-2)*.207,.913,-.172],[.021,.296,.158],.005)
    m.block(heart,[0,1.066,-.181],[.889,.053,.205],.008)
    for(let i=0;i<13;i++){
      const x=(i%3-1)*.207+.013*sin(i*3)
      m.at([x,.803+.009*i,-.146],[0,.05*sin(i),0],()=>m.block(ticking,zero,[.146,.008,.211],.002))
    }
    m.turn(ebony,[.29,.778,.117],[[0,.061],[.009,.072],[.078,.06],[.088,.039],[.118,.042]],8)
    m.hoop(brass,[.29,.884,.117],.044,.005)
    m.hoop(brass,[.29,.895,.117],.041,.005)
  })
  const carpet=station(s,'Cabin · worn Turkey carpet')
  carve(carpet,'Knotted border and a faded star',m=>{
    m.block(claret,[-.837,.002,10.95],[3.681,.005,2.44],.001)
    for(let i=0;i<4;i++) m.outline(i%2?blue:ticking,[-.837,.004,10.95],
      oval(3.62-i*.077,2.37-i*.077,.027),.006,6)
    radial(18,a=>m.at([-.837,.0046,10.95],[0,a,0],()=>{
      m.face(blue,zero,[[0,.845],[.071,.52],[0,.11],[-.071,.52]])
      m.face(ticking,[0,.0003,0],[[0,.731],[.039,.529],[0,.247],[-.039,.529]])
    }))
    for(const k of signs) {
      for(let j=0;j<81;j++) {
        const x=-2.63+j*.0447
        m.rod(ticking,[x,.003,10.95+k*1.21],[x+.012*cos(j),.003,10.95+k*(1.278+.023*sin(j))],.0021)
      }
    }
  })
}

export function watchOnNail(s: Stage) {
  const watch=joint(s,'Half-past one · watch on a nail',-.9,1.45,13.55,pi)
  carve(watch,'Repeater · case, bow, pinions and two blued hands',m=>{
    m.at(zero,front,()=>{
      m.turn(gilt,zero,[[-.03,.059],[-.026,.068],[-.02,.073],[-.016,.075],
        [-.008,.075],[-.003,.071],[.004,.069],[.006,.066],[.004,.064],[-.007,.063]],72,1,false)
      m.hoop(brass,[0,-.012,0],.074,.0027,72,9)
      m.hoop(verdigris,[0,.004,0],.064,.0011,64,7)
      m.disc(heart,[0,-.039,0],.052,.025,56)
      m.turn(paint('glass'),zero,[[.004,.064],[.009,.052],[.012,.03],[.013,0]],64,1,false)
      radial(60,(a,i)=>m.at(zero,[0,a,0],()=>{
        m.block(i%5?tar:ebony,[0,.0004,-.0597],[i%5?.00053:.0011,.0003,i%5?.0021:.0041])
      }))
    })
    // Twelve o'clock points along local +Y; the shorter hand is halfway
    // between I and II, independent of the reader's own clock.
    for (const [a,length,width,z] of [[-pi/4,.039,.0024,.0023],[-pi,.055,.0016,.0045]]) {
      m.at([0,0,z],[0,0,a],()=>{
        m.tube(ebony,[[0,-.011,0],[0,.004,0],[0,length*.62,0],[0,length,0]],
          [width*.4,width,width*.72,width*.19],9)
        m.at([0,.68*length,0],front,()=>m.hoop(ebony,zero,width*1.6,width*.4,21))
      })
    }
    m.bead(pinchbeck,[0,0,.005],.0039,18,9)
    m.flutes(brass,[0,.07,-.013],19,[[0,.008,0],[.008,.011,.002],[.014,.011,.002],[.022,.009,0]])
    m.at([0,.103,-.013],front,()=>m.hoop(gilt,zero,.019,.003,42,8))
    m.at([0,.114,-.148],front,()=>{
      m.turn(iron,zero,[[0,.004],[.143,.005],[.146,.009],[.149,.008]],9)
    })
    for(let i=0;i<24;i++) {
      const t=i/23
      m.at([.013+.009*sin(3.35*t),.097-.216*t,-.021-.008*sin(pi*t)],
        [pi/2,i%2*.9,0],()=>m.hoop(brass,zero,.0054,.0013,13,5))
    }
  })
  const enamel=canvasMap(512,512,c=>{
    c.fillStyle='#f9e9c6'
    c.fillRect(0,0,512,512)
    c.fillStyle='#201b16'
    c.textAlign='center'
    c.font='bold 45px Georgia'
    c.translate(256,256)
    for(const numeral of ['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI']){
      c.fillText(numeral,0,-166)
      c.rotate(pi/6)
    }
    c.font='italic 24px Georgia'
    c.fillText('London',0,-87)
  })
  mesh(watch,new CircleGeometry(.064,72),new MeshStandardMaterial({map:enamel,roughness:.34}),0,0,0)
  return watch
}

export function magazine(s: Stage) {
  const g=station(s,'Magazine · copper-faced charge shelf',3,11.1,1.502,.65)
  carve(g,'Sand tray · a bare place for the shell',m=>{
    for(const k of signs) {
      m.block(heart,[k*.611,.372,0],[.158,.744,.479],.012)
      m.block(pinchbeck,[k*.611,.106,0],[.17,.048,.485],.005)
      m.block(heart,[k*.671,.866,0],[.092,.111,.593],.011)
    }
    m.block(oak,[0,.787,0],[1.478,.106,.617],.014)
    m.block(bronze,[0,.831,0],[1.479,.018,.621],.005)
    m.block(heart,[0,.873,.271],[1.428,.086,.066],.007)
    m.block(oak,[0,.171,0],[1.34,.064,.519],.007)
    for(const k of signs) coil(m,[k*.226,.204,0],5,.013,dye(hemp,0x79623f))
    for(let i=0;i<12;i++) bolt(m,[.122*(i-5.5),.84,-.261],.007,brass)
    for(const k of signs) m.at([k*.418,1.43,.244],[0,pi,0],()=>{
      m.block(heart,[0,0,-.162],[.266,.456,.046],.008)
      for(let i=0;i<8;i++) m.at([0,(i-3.5)*.048,-.123],[.476,0,0],()=>{
        m.block(verdigris,zero,[.233,.053,.018],.003)
      })
      for(const j of signs) m.block(oak,[.132*j,0,-.123],[.031,.468,.07],.004)
    })
  })
  const restraint=station(s,'Magazine · no iron fittings near the charge')
  carve(restraint,'Kegs lashed to their racks',m=>{
    for(const x of [1.953,3.934]) {
      const side=x<3?1:-1
      for(const h of [.175,.533]) {
        m.block(heart,[x+side*.302,h,9.442],[.054,.087,3.034],.006)
        for(const z of [8.35,9.43,10.51]) {
          m.at([x,h,z],[0,0,pi/2],()=>{
            m.tube(shroud,sequence(49,i=>{
              const a=(i/48-.5)*pi
              return [.219*sin(a),-side*.283*cos(a),.217*sin(a)]
            }),.012,9,0,false,.089)
          })
        }
      }
      for(const z of [7.957,8.885,9.996,10.916]) {
        m.block(oak,[x+side*.299,.397,z],[.067,.794,.078],.008)
        m.disc(brass,[x+side*.3,.8,z],.052,.023)
      }
    }
  })
}
