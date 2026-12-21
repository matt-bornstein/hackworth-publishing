import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, tone, walnut } from '../../../furniture/finishes'
import { cabriole, leaf, rosette, screw } from '../../../furniture/ornament'
import { oval, pi, radial, sequence, signs, tau, type Workshop, type XY } from '../../../furniture/workshop'
import { Detail, stain } from '../../../world/boroughs/detail'
import { random } from '../../../world/workshop'
import { at, peak } from '../phrasing'
import { legend } from '../vaults/inscriptions'
import { crockery, glass, lemon, pitcher, silkPanel } from './effects'
import { taper } from './fixtures'
import { bureau, chair, gate, table, veduta } from './joinery'
import { musicRoom } from './music'
import { carve, claret, ground, iron, origin, petrol, scan, vellum, verdigris, type Palace } from './shop'
import { landing } from './stair'

const { sin,cos }=Math
const trim=tone(gilt,.714), hide=paint('satin',0x502a19)

function shoe(m:Workshop) {
  const contour=sequence<[number,number]>(37,i=>{
    const a=i*tau/37
    return [.05*sin(a)*(1+.24*cos(a)+.19*cos(3*a)),.147*cos(a)]
  })
  m.mould(ebony,origin,[[.008,contour],[.024,contour]])
  m.block(rosewood,[0,.016,-.096],[.067,.032,.079],.004,.018)
  m.patch(hide,37,13,(u,v,i)=>{
    const [x,z]=contour[i%37], a=v*pi/2
    return [x*cos(a)*1.052+.027*sin(a)*sin(tau*u),.024+(.097-.041*cos(tau*u))*sin(a),
      z*cos(a)+(.046*cos(tau*u)-.061)*sin(a),.725+.22*v,u*.39,v*.111]
  },true)
  m.outline(hide,[0,.024,0],contour,.004)
  for(let i=0;i<33;i++) {
    const [x,z]=contour[i]
    m.bead(tone(vellum,.453),[x,.028,z],[.0025,.0017,.001])
  }
  m.at([0,.083,.048],[.64,0,0],()=>{
    m.block(hide,origin,[.081,.014,.034],.004)
    m.outline(brass,[0,.009,0],oval(.042,.033,.005),.0024)
    m.rod(brass,[0,.009,-.016],[0,.009,.016],.002)
  })
}

function hallBench(m:Workshop) {
  m.block(walnut,[0,.406,0],[1.959,.072,.498],.009,.036)
  m.block(claret,[0,.468,0],[1.92,.062,.474],.02,.042)
  for(const y of [.398,.48]) m.outline(trim,[0,y,0],oval(1.925,.483,.036),.0045)
  for(const k of signs) {
    for (const j of signs) cabriole(m,rosewood,[k*.859,.377,.154*j],k*(j>0?.684:2.469),.087,.042)
    m.tube(rosewood,[[k*.879,.387,-.125],[k*.954,.594,-.122],[k*.996,.655,.094],
      [k*.917,.574,.169],[k*.9,.396,.145]],[.028,.039,.031,.024],11,19)
    for (let j=0;j<38;j++) m.bead(brass,[(j-18.5)*.05,.457,k*.233],.0055)
  }
}

function livery(m:Workshop) {
  m.block(rosewood,[0,1.831,-.149],[1.769,.21,.062],.013)
  for(let i=-2;i<=2;i++) {
    const x=i*.361
    rosette(m,[x,1.826,-.109],.066)
    m.tube(bronze,[[x,1.823,-.09],[x,1.787,-.021],[x,1.909,.052],[x,1.97,.042]],.015,9,16)
    m.bead(gilt,[x,1.971,.042],.021)
  }
  // A scarf left looped through the central hook; the four coat hooks
  // on either side are bare.
  for(const k of signs) {
    const corner=(u:number,v:number):[number,number,number]=>[
      k*(.033+.073*v)+(.127+.123*v)*(u-.5),
      1.893-v*(.986+k*.134)+.017*cos(u*12)*v,
      -.023+.013*sin(27*u+3*v)+.027*sin(8*v+k),
    ]
    m.patch(petrol,24,24,(u,v)=>[...corner(u,v),.8+.19*sin(28*u),u*.36,v],false,true)
    m.tube(vellum,sequence(27,i=>corner(1,i/26)),.005,7)
    for(let j=0;j<21;j++) {
      const [x,y,z]=corner(j/20,1)
      m.tube(gilt,[[x,y,z],[x+.005,y-.019,z+.007],[x+.01,y-.047,z]],.0015,5,7,false,.007)
    }
  }
}

function notes(m:Workshop) {
  for(let j=0;j<6;j++) {
    m.at([.013*cos(j*5),.008*j+.003,.008*sin(j*8)],[0,.086*j,0],()=>{
      m.block(vellum,origin,[.234,.004,.152],.001)
      m.face(tone(vellum,.92),[0,.0024,0],[[-.112,-.074],[0,.021],[.112,-.074]])
      m.disc(claret,[0,.004,.021],.017,.004,17)
      m.at([0,.007,.021],[-pi/2,0,0],()=>rosette(m,origin,.014,claret))
    })
  }
  m.tube(claret,[[0,0,-.114],[0,.041,-.091],[0,.057,-.021],[0,.057,.071],
    [0,.026,.118],[.009,.007,.147],[.039,.003,.186]],.005,8,21)
}

function abandoned(p:Palace) {
  gate(p,.11,5.056)
  const bench=p.place('The servants’ empty bench',[-3.141,0,4.628],pi,2.107,.576)
  carve(bench,hallBench)
  carve(p.place('The hooks are bare',[-3.14,0,4.982],pi,1.79,.442),livery)
  const shoes=p.place('A pair of buckled shoes · one unpolished',[-2.596,0,4.135],pi+.14,.447,.451)
  stain(shoes,[0,.001,0],.781,.543,'dust',.43,.187)
  for(const k of signs) p.stamp(shoes,'Cordovan shoe',[k*.087,0,k*.027],[0,k*.261,0],shoe,undefined,k>0?.76:1.103)
  const credenza=bureau(p,3.116,-.352,0,false)
  carve(credenza,m=>{
    m.at([.465,.952,-.011],origin,()=>pitcher(m))
    m.at([-.335,.953,-.023],origin,()=>notes(m))
    m.at([.038,.953,-.061],origin,()=>{
      m.turn(silver,origin,[[0,.067],[.003,.089],[.017,.102],[.019,.094],[.012,.076],[.011,0]],21)
    })
  })
  veduta(p,[3.116,2.378,-.688],0,2.16,true)
  silkPanel(p,-4.172,-.679,0,1.156,2.496,true)
  silkPanel(p,3.25,5.105,pi,1.982,2.421)
  glass(p,3.25,2.257,5.009,pi)
  lemon(p,-4.396,.463,1.117)
  chair(p,2.621,4.344,-2.961)
  chair(p,4.101,4.136,-2.27)
  chair(p,-3.923,3.86,1.692,false)
}

function laundry(m: Workshop) {
  const linen = paint('batiste',0xd6c9a9)
  for(let i=0;i<6;i++) m.at([.009*cos(9*i),.008+i*.017,0],[0,.064*sin(7*i),0],()=>{
    m.block(i%2?linen:vellum,origin,[.364,.017,.246],.006,.011)
    m.outline(linen,origin,oval(.364,.246,.014),.004)
    for(const k of signs) m.block(petrol,[k*.156,.008,0],[.003,.0016,.244])
  })
  // The hole in the handle and the dark mouth beneath the lid remain
  // visible when one stoops over the charcoal iron.
  m.at([.418,0,.022],[0,1.87,0],()=>{
    const outline:XY[]=[[-.057,-.093],[-.052,.041],[0,.142],[.052,.041],[.057,-.093]]
    m.mould(iron,origin,[[0,outline],[.014,outline],[.121,outline]])
    m.outline(bronze,[0,.125,0],outline,.006)
    for(const k of signs) {
      for(let i=0;i<4;i++) m.disc(ebony,[k*.053,.08,-.057+i*.019],.006,.002)
      m.rod(iron,[0,.126,.065*k],[0,.186,.05*k],.008)
    }
    m.rod(walnut,[0,.184,-.067],[0,.184,.063],.016)
  })
}

function bucket(m:Workshop) {
  m.turn(verdigris,origin,[[0,.138],[.013,.139],[.312,.188],[.317,.183],[.309,.177],[.013,.129]],28)
  for(const h of [.037,.276,.314]) m.hoop(bronze,[0,h,0],.138+.16*h,.008,28)
  m.disc(paint('lacquer',0x304649),[0,.179,0],.157,.003,41)
  m.tube(iron,sequence(33,i=>[.183*cos(i*pi/32),.287+.054*sin(i*pi/32),.173*sin(i*pi/32)]),.005)
  m.rod(rosewood,[-.072,.333,.167],[.073,.333,.167],.012)
  for(const k of signs) m.at([.19*k,.278,0],[0,0,-k*pi/2],()=>screw(m,origin,.018))
}

function cleaning(p:Palace) {
  const linens=table(p,'Stireria · linen press',-6.741,.056,0,1.669,.736,.873)
  carve(linens,m=>{
    m.at([-.174,.873,0],origin,()=>laundry(m))
    m.at([-.634,.873,.033],origin,()=>taper(m,origin,.129,false))
  })
  const sink=bureau(p,-7.668,4.811,pi,false)
  carve(sink,m=>{
    m.at([-.393,.952,.048],origin,()=>crockery(m))
    m.at([.379,.952,.012],origin,()=>pitcher(m))
    m.at([0,.952,0],origin,()=>crockery(m))
  })
  const tub=p.place('A half-filled pail and an abandoned broom',[-6.533,0,4.388],pi/2,.941,.875)
  carve(tub,m=>{
    bucket(m)
    m.at([.282,0,.187],[.229,0,-.12],()=>{
      m.rod(walnut,[0,.111,0],[0,1.485,0],.014,.017)
      const rng=random(291)
      radial(85,a=>{
        const x=.101*sin(a),z=.068*cos(a)
        m.tube(tone(satinwood,.622+rng()*.362),[[0,.284,0],[x*.341,.149,z*.371],[x,.026+rng()*.019,z]],
          [.004,.005,.002],5,6)
      })
      for(const y of [.176,.208]) m.outline(vellum,[0,y,0],oval(.083,.054,.021),.006)
    })
  })
  chair(p,-6.464,.979,pi-.1,false)
  const hooks=p.place('A second row of empty livery pegs',[-7.441,0,4.978],pi,1.81,.29)
  carve(hooks,m=>{
    m.block(walnut,[0,1.793,-.101],[1.926,.21,.138],.024)
    for(let j=-3;j<4;j++) {
      const x=j*.263
      m.tube(bronze,[[x,1.812,-.062],[x,1.759,.028],[x,1.886,.121]],.013,8,11)
      rosette(m,[x,1.816,-.027],.037,trim)
    }
  })
}

function coin(m: Workshop) {
  m.disc(brass,[0,.0012,0],.013,.0024,29)
  m.hoop(gilt,[0,.0024,0],.011,.00069,26)
  m.at([0,.0025,0],[-pi/2,0,0],()=>rosette(m,origin,.008))
}

function cards(m:Workshop) {
  const hands=[
    [-.341,.19,-.21,6],[-.287,.196,.11,4],[-.238,.18,.427,1],[.27,-.134,2.819,2],
    [.035,.139,.433,3],[-.079,-.116,.529,5],[.107,-.163,2.09,1],[.038,.005,.147,2],
  ]
  for(const [j,[x,z,yaw,n]] of hands.entries()) {
    m.at([x,.0014+j*.00053,z],[0,yaw,0],()=>{
      m.block(ivory,origin,[.067,.0009,.101],.00033,.003)
      m.outline(rosewood,[0,.00073,0],oval(.062,.093,.004),.00057)
      const suit=n%2?brass:claret
      for(let i=0;i<n;i++) {
        const u=(n%2&&i===n-1)?0:i%2?.014:-.014
        const v=(n%2&&i===n-1)?0:n<3?0:n===6?.028*(Math.floor(i/2)-1):i<2?.027:-.027
        m.disc(suit,[u,.00073,v],.008,.00071,9)
        m.hoop(bronze,[u,.0011,v],.007,.00057,13)
        m.bead(rosewood,[u,.0012,v],[.002,.0006,.002])
      }
    })
  }
  for(let j=0;j<22;j++) {
    m.block(j%2?vellum:ivory,[-.365,.001*j+.001,-.142],[.067,.001,.101],.00023,.002)
  }
  m.block(claret,[-.365,.023,-.142],[.06,.001,.094])
  m.at([-.365,.024,-.142],[-pi/2,0,0],()=>rosette(m,origin,.023))
}

function gaming(p:Palace) {
  const g=table(p,'Sala del gioco · cards on the baize',-3.119,-6.741,0,1.694,1.008,.765)
  carve(g,m=>{
    m.block(petrol,[0,.768,0],[1.446,.006,.782],.002,.033)
    m.outline(trim,[0,.772,0],oval(1.393,.742,.021),.003)
    m.at([0,.771,0],origin,()=>cards(m))
    m.at([-.599,.773,-.181],origin,()=>taper(m,origin,.155,false))
    m.at([.603,.775,-.174],origin,()=>{
      m.block(rosewood,[0,.022,0],[.158,.044,.144],.007)
      m.block(ebony,[0,.044,0],[.129,.004,.129],.001)
      for(const k of signs) {
        m.turn(k>0?ivory:ebony,[k*.026,.046,0],[[0,.013],[.026,.014],[.029,.011]],4)
      }
    })
  })
  for(let i=0;i<26;i++) p.stamp(g,'Counters · struck rosettes',
    [.316+.046*(i%4),.771+.0036*Math.floor(i/4),.167+.047*sin(i%4)],[0,i*.832,0],coin)
  chair(p,-3.284,-5.684,pi-.164)
  chair(p,-2.813,-7.749,-.178,false)
  chair(p,-4.575,-6.662,pi/2+.325)
  silkPanel(p,-3.231,-8.524,0,2.288,2.133,true)
  glass(p,-3.232,2.137,-8.433,0)
  silkPanel(p,1.885,-6.762,-pi/2,2.113,2.182)
}

function wetStone(p: Palace) {
  const g=p.place('First tide mark · ground of the catacombs',[4.119,landing,-6.317])
  const still=paint('lacquer',0x4b4a3e)
  carve(g,m=>{
    const rng=random(997)
    m.face(still,[0,.0011,0],sequence(79,i=>{
      const a=tau*i/79,r=.379+.075*sin(7*a)+.076*cos(5*a)+rng()*.029
      return [r*cos(a),.57*r*sin(a)]
    }))
    for(let j=0;j<49;j++) {
      const a=j*1.57,r=.394+rng()*.17
      m.bead(still,[r*cos(a),.001,.663*r*sin(a)],[.008+rng()*.026,.0007,.009+rng()*.011])
    }
  })
  // Drain, projecting grate by grate. The dark throat is beneath, not a
  // striped texture applied over the iron.
  const drain=p.place('Grating under the funerary lamp',[5.729,landing,-7.107],0,.49,.94)
  carve(drain,m=>{
    m.block(ebony,[0,.001,0],[.425,.006,.771])
    for(let j=-8;j<=8;j++) m.block(iron,[0,.031,j*.043],[.433,.051,.015],.003)
    for(const k of signs) {
      m.block(ground(),[k*.231,.033,0],[.047,.067,.89],.007)
      m.block(ground(),[0,.032,k*.402],[.426,.064,.051],.006)
    }
  },scan('granite',0xaaa195,.74,.96))
  const wall=p.place('Damp pilaster · burial tablet',[6.083,landing,-6.801],-pi/2,2.243,.473)
  carve(wall,m=>{
    for(const k of signs) {
      m.turn(ground(),[k*.916,0,.027],[[0,.2],[.171,.206],[.187,.173],[.249,.138],
        [.283,.11],[2.201,.106],[2.26,.121],[2.298,.163],[2.364,.159],[2.48,.198]],22)
      m.block(ground(),[k*.916,2.561,.022],[.411,.18,.344],.012)
      for(let j=0;j<9;j++) m.at([k*.916,2.298,.039],[0,.653*j,0],()=>{
        leaf(m,verdigris,[0,0,.147],.166,.036)
      })
    }
    m.block(ground(),[0,1.346,.046],[1.204,1.819,.177],.042)
    m.block(ground(0xa79983),[0,1.331,.133],[.999,1.634,.081],.023)
    m.block(bronze,[0,1.742,.194],[.058,.489,.061],.006)
    m.block(bronze,[0,1.817,.194],[.324,.054,.059],.007)
    for(const k of signs) rosette(m,[k*.388,.694,.192],.053,verdigris)
    m.at([0,.821,.178],[0,0,pi],()=>leaf(m,verdigris,origin,.141,.044))
    for(const k of signs) m.tube(verdigris,[[0,.847,.179],[.047*k,.93,.189],
      [.141*k,.938,.19],[.238*k,.831,.181],[.281*k,.856,.178]],.006,6,22)
  },scan('limestone',0xe7dbcd,.92,.84))
  // The same flared capitals recur in the galleries below.
  const inscription=new Detail()
  legend(inscription,'D·O·M',[0,1.377,.174],.387,.078)
  legend(inscription,'MONTRESOR',[0,1.183,.174],.829,.096)
  inscription.mount(wall,'Montresor · the burial tablet')
  stain(wall,[-.221,1.796,.175],.467,.762,'drip',.4)
}

export function apartments(p:Palace) {
  abandoned(p)
  cleaning(p)
  musicRoom(p)
  gaming(p)
  wetStone(p)
  // An empty bell-pull sways in the draught when the men leave the hall.
  const cord=p.live('The unanswered pull',[-1.55,2.926,-.639])
  carve(cord,m=>{
    m.rod(brass,[0,0,-.108],origin,.009)
    m.tube(claret,[[0,0,0],[.006,-.478,.012],[0,-1.481,0]],.008,11,25,false,.034)
    m.turn(brass,[0,-1.485,0],[[-.127,.034],[-.094,.023],[-.081,.027],[-.062,.021],[-.009,.013],[0,.011]],17)
    radial(18,a=>m.rod(vellum,[.026*sin(a),-1.596,.026*cos(a)],[.046*sin(a+.54),-1.71,.046*cos(a+.54)],.003))
  })
  const absence=at(24,'no attendants'),departure=at(24,'absconded'),orders=at(24,'explicit orders')
  const open=at(25,'bowed'), draught=at(25,'several'), still=at(25,'archway')
  p.s.script!.details.push((_t,line)=>{
    const p=line-10000
    cord.rotation.z=.043*sin(38*p)*peak(p,absence,departure,orders)
    cord.rotation.x=-.064*peak(p,open,draught,still)
  })
}
