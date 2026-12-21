import { brass, bronze, ebony, gilt, paint, rosewood, satinwood, tone, walnut, type Paint } from '../../../furniture/finishes'
import { cabriole, garland, leaf, rosette, screw, shell } from '../../../furniture/ornament'
import { front, oval, pi, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { canvas } from './painting'
import { carve, claret, ground, iron, origin, petrol, scan, verdigris, type Palace } from './shop'

const { atan2, cos, sin, exp } = Math
const parcelGold=tone(gilt,.7)

// Scrolled cypress knee with toe, sabot and a forked bronze leaf climbing
// its outside. Reed the shaft along the curve, not round a vertical post.
function tableLeg(m:Workshop) {
  const centre=(v:number)=>.077-.057*sin(pi*v)+.043*sin(pi*v*2)**2-.078*v**11
  const width=(v:number)=>.021+.032*exp(-51*(v-.817)**2)+.017*exp(-313*(v-.065)**2)
  m.patch(rosewood,36,46,(u,v)=>{
    const a=tau*u, hollow=sin(a*5+.4*v)**2, r=width(v)*(1-.117*hollow)
    return [r*sin(a),.031+.679*v,centre(v)+r*cos(a),1-.24*hollow,v*.68,u*.18]
  },true)
  m.turn(bronze,[0,0,.079],[[0,.026],[.007,.039],[.023,.041],[.028,.033],[.048,.034]],22,1.32)
  for (const k of signs) {
    m.tube(parcelGold,sequence(27,i=>{
      const v=i/26, r=width(v)
      return [k*r*.62,.031+.679*v,centre(v)+r*.75]
    }),[.003,.0018,.0035,.003],6)
    for (let j=0;j<4;j++) {
      const v=.684+j*.06
      m.at([k*width(v)*.48,.031+.679*v,centre(v)+width(v)*.887],[.03,0,-k*.322],()=>{
        leaf(m,brass,origin,.081,.013,.016*k)
      })
    }
  }
  m.at([0,.497,.127],[-.03,0,0],()=>shell(m,origin,.067))
  m.bead(brass,[0,.029,.11],[.02,.022,.031],15,8)
}

function rail(m:Workshop, w:number, h:number) {
  const point=(u:number,v:number):P=>[
    w*(u-.5),
    h-.077-(1-v)*(.109+.04*cos(u*tau*2)+.031*cos(u*tau*4)),
    .029+.032*cos((u-.5)*tau*2)-.007*sin(v*pi),
  ]
  m.patch(rosewood,62,9,(u,v)=>[...point(u,v),.71+.28*v])
  for(const v of [0,.112,.936]) m.tube(v===.112?gilt:walnut,sequence(63,i=>point(i/62,v)),
    v===.112?.003:.009,8)
  for(const k of signs) m.at([k*w*.32,h-.14,-.004],[0,0,0],()=>{
    garland(m,origin,w*.263,parcelGold)
  })
  shell(m,[0,h-.207,.062],.106)
  garland(m,[0,h-.166,.064],.384,brass)
}

function dessus(m: Workshop,w:number,d:number,h:number,fine:boolean) {
  // Inlay and field share a plane. Cutting out the hole first keeps a
  // single .820 m datum even at the two narrow bands of light sapwood.
  const path=(t:number)=>oval(w-t*2,d-t*2,.081-t*.45,8)
  m.mould(rosewood,[0,h,0],[[-.092,path(.057),.65],[-.081,path(.043),.8],
    [-.064,path(.052)],[-.054,path(.044)],[-.043,path(.023)],
    [-.034,path(.027)],[-.026,path(.013)],[-.018,path(0)],[-.006,path(.002)],[0,path(.011)]],false)
  m.face(rosewood,[0,h-.092,0],path(.057),true)
  for(const [a,b,mat] of [[.011,.038,rosewood],[.038,.043,satinwood],[.043,.049,ebony],
    [.049,.08,walnut],[.08,.084,parcelGold],[.084,.095,rosewood]] as const) {
    m.face(mat,[0,h,0],path(a),false,undefined,[path(b)])
  }
  m.face(ground(),[0,h,0],path(.095))
  m.outline(brass,[0,h-.024,0],path(.01),.0035,8)
  m.outline(satinwood,[0,h-.061,0],path(.047),.006)
  if(!fine) return
  for(const k of signs) {
    for(let j=0;j<31;j++) {
      const x=(j-15)*.086
      m.face(j%2?satinwood:ebony,[x,h+.00056,k*(d/2-.064)],[[0,.013],[.032,0],[0,-.013],[-.032,0]])
    }
    for(const side of signs) m.at([side*1.261,h+.0006,k*.304],[-pi/2,0,0],()=>{
      // Fine brass-wire stringing turns back on itself at each corner.
      m.tube(brass,sequence(36,i=>{
        const t=i/35,r=.047*(1-.83*t),a=pi*4*t
        return [r*sin(a),r*cos(a),0]
      }),.001,6)
    })
  }
}

export function table(p:Palace,name:string,x:number,z:number,yaw:number,w:number,d:number,h:number,fine=false) {
  const g=p.place(name,[x,0,z],yaw,w,d)
  const u=w/2-.148,v=d/2-.141
  carve(g,m=>{
    dessus(m,w,d,h,fine)
    for(const k of signs) {
      m.block(rosewood,[0,h-.133,k*v],[2*u+.031,.103,.066],.007)
      m.block(rosewood,[k*u,h-.133,0],[.07,.103,2*v+.036],.007)
      m.at([0,0,k*(v+.032)],[0,k>0?0:pi,0],()=>rail(m,2*u,h))
      m.at([k*(u+.032),0,0],[0,k*pi/2,0],()=>rail(m,2*v,h))
      if(fine) {
        // Arched stretchers leave a full shoe's height at the centre.
        m.tube(walnut,[[k*u,.144,v+.029],[k*.561,.118,.236],[0,.244,0],
          [-k*.561,.118,-.236],[-k*u,.144,-v-.029]],[.036,.026,.044,.026,.036],14,43)
      }
    }
    if(fine) {
      m.turn(brass,origin,[[.174,.027],[.19,.067],[.224,.083],[.263,.071],[.287,.091],
        [.311,.073],[.367,.032],[.387,.043],[.461,0]],32)
      m.flutes(parcelGold,origin,18,[[.279,.087,0],[.322,.083,.01],[.366,.036,0]],.28)
    }
  },scan('timber',0xf5ae76,1.018,.054))
  for(const i of signs) for(const k of signs) {
    p.stamp(g,'Carved cypress · reeded knee',[u*i,0,v*k],[0,atan2(i,k),0],tableLeg,[1,(h-.079)/.71,1])
  }
  return g
}

function cushion(m:Workshop, fabric:Paint) {
  const seam=(u:number,v:number)=>{
    let a=0
    for(const x of [.29,.71]) for(const z of [.34,.66])
      a+=exp(-640*((u-x)**2+(v-z)**2))
    return a
  }
  m.block(fabric,[0,.437,0],[.511,.064,.458],.021,.081)
  m.patch(fabric,36,33,(u,v)=>{
    const x=2*u-1,z=2*v-1,s=seam(u,v)
    return [.253*x*(1-.103*z**8),.462+.037*(1-x**4)*(1-z**4)-.016*s,
      .226*z*(1-.121*x**8),.955-.33*s,u*.61,v*.56]
  },false,true)
  for(const z of signs) for(const x of signs) m.bead(fabric,[x*.106,.482,z*.072],[.009,.005,.009])
  for(const h of [.422,.465]) m.outline(tone(fabric,.62),[0,h,0],oval(.502,.45,.074,8),.0055,7)
  for (let i=-9;i<=9;i++) for(const k of signs) {
    m.bead(brass,[.019*i,.414,k*.225],[.0046,.0045,.0041])
    m.bead(brass,[k*.25,.414,.016*i],[.0041,.0045,.0046])
  }
}

function fauteuil(m:Workshop, fabric: Paint) {
  cushion(m,fabric)
  m.block(walnut,[0,.374,0],[.508,.081,.448],.011,.087)
  m.outline(brass,[0,.352,0],oval(.508,.448,.085,6),.004,7)
  garland(m,[0,.369,.226],.338,gilt)
  for(const side of signs) {
    for (const k of signs) cabriole(m,rosewood,[side*.18,.361,k*.156],atan2(side,k),.066,.027)
    const edge=side*.219
    m.tube(rosewood,[[edge,.353,-.171],[edge,.563,-.2],[side*.246,.88,-.259],[side*.208,1.082,-.271]],
      [.027,.021,.036,.024],13,28)
    m.tube(walnut,[[edge,.439,.127],[edge,.56,.201],[edge,.641,.144],[edge,.669,-.193]],
      [.018,.023,.034,.027],13,27)
    m.tube(fabric,[[edge,.665,.132],[edge,.692,.072],[edge,.689,-.157]],[.021,.034,.027],14,18)
    rosette(m,[edge,.604,.201],.027,parcelGold)
    m.bead(brass,[side*.212,1.085,-.27],[.032,.053,.036],12,7)
  }
  const path:XY[]=sequence(84,i=>{
    const a=tau*i/84
    return [.219*sin(a)*(1-.101*cos(3*a)),.243*cos(a)*(1+.038*sin(7*a))]
  })
  m.at([0,.859,-.235],[pi/2-.109,0,0],()=>{
    for (const [h,r,mat] of [[0,.038,walnut],[.029,.009,gilt],[.041,.006,brass]] as const) {
      m.outline(mat,[0,h,0],path,r,9)
    }
    m.patch(fabric,84,13,(u,v,i)=>{
      const [x,z]=path[i%84]
      return [x*v,.021+.048*sin(pi*v)*(.91+.09*cos(8*u*tau)),z*v,.72+.28*sin(pi*v),x,z]
    },true)
    m.face(fabric,origin,path,true)
    m.bead(tone(fabric,.82),[0,.025,0],[.019,.011,.019])
  })
  shell(m,[0,1.073,-.238],.128)
  garland(m,[0,1.067,-.228],.42,gilt)
}

export function chair(p: Palace,x:number,z:number,yaw:number,red=true) {
  const name=red?'Carved walnut · amaranth silk':'Carved walnut · teal silk'
  const g=p.place(name,[x,0,z],yaw,.582,.621)
  p.stamp(g,name,origin,origin,m=>fauteuil(m,red?claret:petrol))
}

/** The gesso on the mitres has lost most of its leaf. Worn bole shows
 * through behind the projecting bead course and the carved corner fans. */
function frame(m:Workshop, w:number, h:number) {
  m.block(rosewood,[0,0,-.026],[w+.177,h+.177,.049],.008)
  m.at(origin,front,()=>{
    for(const [d,z,r,mat] of [[.016,.006,.015,parcelGold],[.057,.001,.019,bronze],
      [.087,.011,.021,brass],[.128,.035,.019,parcelGold],[.176,.028,.013,brass]] as const) {
      m.outline(mat,[0,z,0],oval(w+d,h+d,.014),r,8)
    }
  })
  for (const k of signs) {
    for(const sign of signs) rosette(m,[k*(w/2+.061),sign*(h/2+.064),.051],.073)
    m.at([0,k*(h/2+.062),.051],[0,0,k>0?0:pi],()=>{
      garland(m,origin,w*.664,parcelGold)
      shell(m,[0,-.029,0],.106)
    })
    for(let i=0;i<19;i++) {
      m.at([k*(w/2+.033),(.24+i)*h/19-h/2,.026],[0,0,k*.452],()=>{
        leaf(m,parcelGold,origin,.044,.009,.007)
      })
    }
  }
}

export function veduta(p:Palace, at:P, yaw:number, w:number, dusk:boolean) {
  const g=p.place('Gilt gesso · veduta of the lagoon',at,yaw)
  carve(g,m=>frame(m,w,.65*w))
  canvas(g,w,.65*w,[0,0,.004],dusk)
}

export function easel(p:Palace, at:P, yaw:number, w:number, y:number, dusk:boolean) {
  const g=p.place('On approval · a canvas on the rest',at,yaw,w+.212,.934)
  const h=w*.65, lip=y-h/2-.094
  carve(g,m=>{
    for (const k of signs) {
      m.rod(walnut,[k*.566,.028,.263],[k*.101,y+h/2+.176,-.061],.046,.029,8)
      m.bead(bronze,[k*.566,.017,.263],[.066,.019,.082],12,6)
      m.rod(brass,[0,.349,-.449],[k*.417,.489,.202],.007)
    }
    m.rod(rosewood,[0,.014,-.45],[0,y+.166,-.104],.041,.037,8)
    m.block(walnut,[0,y*.68,.01],[.083,y*1.27,.066],.007)
    for(let j=1;j<18;j++) m.at([0,lip-.079-.049*j,.046],front,()=>{
      m.disc(ebony,origin,.008,.004,10)
    })
    m.block(rosewood,[0,lip-.022,.105],[w*.8,.045,.296],.009)
    m.block(brass,[0,lip+.014,.249],[w*.79,.048,.014],.005)
    m.at([0,y,.109],[-.109,0,0],()=>frame(m,w,h))
    m.rod(brass,[-.207,y+.177,-.113],[.207,y+.177,-.113],.02)
  })
  canvas(g,w,h,[0,y,.113],dusk).rotation.x=-.109
}

function pull(m:Workshop) {
  m.at(origin,front,()=>{
    m.turn(bronze,origin,[[0,.023],[.006,.031],[.011,.028],[.017,.014]],16)
    m.hoop(brass,[0,.011,0],.025,.004)
  })
  for (const k of signs) m.at([k*.021,0,.009],[0,0,-k*1.16],()=>leaf(m,brass,origin,.047,.014))
  m.at([0,-.018,.029],front,()=>m.hoop(gilt,origin,.022,.004,22,7))
}

function drawer(m:Workshop) {
  m.block(rosewood,origin,[.478,.179,.051],.008,.014)
  m.block(walnut,[0,0,.024],[.442,.142,.017],.006)
  m.at([0,0,.034],front,()=>m.outline(satinwood,origin,oval(.421,.125,.024),.003))
  m.at([0,.012,.035],origin,()=>pull(m))
}

function library(m:Workshop) {
  const rng=random(5526), dyes=[0x864433,0x594239,0x46482b,0x64402c,0x8c5535,0x344746]
  for(let i=0;i<12;i++) {
    const skin=paint('lacquer',dyes[Math.floor(rng()*dyes.length)]), h=.222+rng()*.09
    const w=.035+rng()*.014
    m.at([-.29+i*.053,0,.023*rng()],[0,0,.008*sin(i)],()=>{
      m.block(paint('batiste',0xc9a56f),[0,h*.5,0],[w-.004,h-.012,.173])
      for (const k of signs) m.block(skin,[k*w/2,h/2,0],[.004,h,.193],.001)
      m.patch(skin,10,1,(u,v)=>[w*(u-.5),h*v,.096+.009*sin(pi*u)])
      for (const f of [.072,.142,.707,.846,.932]) {
        m.tube(f===.142?brass:skin,sequence(11,j=>[w*(j/10-.5),f*h,.096+.009*sin(pi*j/10)]),.0025)
      }
      m.block(gilt,[0,.756*h,.106],[w*.6,.003,.001])
      m.block(gilt,[0,.794*h,.106],[w*.51,.003,.001])
    })
  }
}

export function bureau(p:Palace,x:number,z:number,yaw:number,books:boolean) {
  const g=p.place(books?'Folio case · brass bands and calf':'Veneered cabinet · specimen drawers',[x,0,z],yaw,1.735,.624)
  carve(g,m=>{
    for(const k of signs) for(const j of signs) m.turn(walnut,[.718*k,0,j*.191],
      [[0,.059],[.025,.064],[.056,.071],[.086,.042],[.112,.058]],14)
    m.block(rosewood,[0,.515,0],[1.554,.814,.471],.017,.033)
    for (const h of [.112,.918]) m.block(walnut,[0,h,0],[1.675,.067,.538],.014,.036)
    m.outline(brass,[0,.925,0],oval(1.68,.54,.041),.007)
    if(books) {
      m.block(rosewood,[0,1.686,-.198],[1.58,1.52,.074],.006)
      for (const k of signs) {
        m.block(walnut,[k*.739,1.677,.016],[.125,1.486,.364],.012)
        m.flutes(walnut,[k*.739,.975,.206],9,[[0,.053,.003],[.112,.062,.014],
          [1.271,.049,.009],[1.4,.053,0]])
        for(const h of [1.082,2.312]) m.hoop(brass,[k*.739,h,.206],.06,.006)
      }
      for (let j=0;j<5;j++) m.block(walnut,[0,.955+.362*j,.005],[1.48,.029,.361],.004)
      m.block(walnut,[0,2.452,0],[1.707,.099,.525],.013,.043)
      garland(m,[0,2.438,.268],1.164,gilt)
      shell(m,[0,2.412,.281],.175)
    }
  })
  for(let col=-1;col<=1;col++) for(let row=0;row<4;row++) {
    p.stamp(g,'Matched drawer · drop handle',[col*.495,.235+.185*row,.24],origin,drawer)
  }
  if(books) for(let j=0;j<4;j++) for(const k of signs)
    p.stamp(g,'Tooling on the folios',[k*.334,.97+j*.362,.027],origin,library,[1,1-.03*((j+k)%3),1],.84+.14*cos(j+k))
  return g
}

export function gate(p:Palace, x:number,z:number) {
  const g=p.place('Portone · closed to carnival',[x,0,z],pi,2.75,.57)
  carve(g,m=>{
    m.block(ground(0x49382f),[0,1.686,-.057],[2.531,3.359,.102],.011)
    m.block(ground(0xc19d6a),[0,3.387,0],[2.732,.144,.269],.023)
    garland(m,[0,3.37,.147],1.887,gilt)
    shell(m,[0,3.298,.164],.22)
    for(const k of signs) {
      m.block(ground(0xbf8a51),[k*1.18,1.671,.024],[.186,3.34,.173],.014)
      m.at([k*.544,0,0],origin,()=>{
        m.block(ground(0x976142),[0,1.648,.022],[1.072,3.284,.066],.022)
        for(const [y,h] of [[.613,.947],[1.392,.349],[2.416,1.393]]) {
          m.block(ground(0xb67954),[0,y,.068],[.847,h,.071],.027)
          m.at([0,y,.104],front,()=>{
            for(const [f,r] of [[.04,.014],[.109,.007]]) m.outline(f>.1?bronze:brass,origin,oval(.847-f,h-f,.051),r,9)
          })
          for(const s of signs) for(const j of signs)
            m.at([s*.371,y+j*(h/2-.056),.121],front,()=>screw(m,origin,.012))
        }
        for(const h of [.221,1.167,1.63,3.183]) {
          m.block(iron,[k*.251,h,.092],[.49,.052,.021],.006)
          for(let j=0;j<4;j++) m.bead(verdigris,[k*(.101+.113*j),h,.106],.016)
        }
        rosette(m,[-k*.236,1.41,.124],.097)
        m.at([-k*.236,1.311,.186],front,()=>m.hoop(brass,origin,.096,.014,47,10))
        m.rod(bronze,[-k*.236,1.413,.141],[-k*.236,1.413,.201],.022)
        for(const y of [.639,2.324]) {
          rosette(m,[0,y,.114],.157,parcelGold)
          for (const side of signs) m.at([0,y,.116],[0,0,side>0?0:pi],()=>garland(m,[0,.19,0],.521,bronze))
        }
      })
    }
  },scan('timber',0xe6b98e,1.55,.12))
}
