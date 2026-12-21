import { paint, tone } from '../../furniture/finishes'
import { signs, tau, type P } from '../../furniture/workshop'
import { actor, alternate, exchange, linen, navy, pace } from '../acting'
import { gladstone, parcel } from '../boroughs/belongings'
import { black, brass, Detail, glass, iron, lamp, matte, nickel, plates, stain, trim } from '../boroughs/detail'
import { Masonry } from '../boroughs/masonry'
import { archivolt, panel, rivet, scroll, surround } from '../boroughs/relief'
import { valise } from '../boroughs/terminal'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, random, sign, surface } from '../workshop'
import { hat } from './millinery'
import { automobile } from './traffic'

const { sin,cos }=Math
const patina=iron(0x305048),blackIron=iron(0x2e3433),bronze=paint('metal',0x9d7036)
const oak=paint('veneer',0x9e6033),rose=paint('batiste',0x8d202a)

function curb(s:Stage) {
  const m=new Detail(),rand=random(147)
  for(const k of signs) {
    // Each row ends in a shop with two real exits. Stop the closed part of
    // the block at its party wall and continue on the far side of the bay.
    s.block(-4.229*k,-22.291*k,66.422,28.408)
    s.block(33.161*k,-26.827*k,8.558,19.33)
    for(const d of signs) {
      s.block(50.792*d,-22.291*k,7.901,28.408)
      for(let n=0;n<27;n++) {
        const z=k*(4.882+n*1.236)
        for (const u of signs) {
          const x=d*(42.491+3.05*u)
          m.block(tone(trim,.61+.36*rand()),[x,.016,z],[.217,.116,1.227],.011)
          m.block(matte(0x87755f),[x+d*u*.981,.037,z+.618],[2.171,.003,.017])
          if(n%6===0) {
            const v=x-.281*u*d
            m.block(black,[v,.013,z],[.273,.017,.704])
            for(let i=-5;i<=5;i++) m.block(blackIron,[v,.026,z+.058*i],[.279,.013,.032])
          }
          if(s.id==='october') for(let i=0;i<7;i++) {
            const leaf=matte([0xab6b2e,0xca812c,0x7b3923][i%3])
            m.at([x-d*u*rand()*.938,.014,z-.563+rand()],[0,tau*rand(),0],()=>{
              m.patch(leaf,4,6,(a,b)=>[(a-.5)*.137*sin(b*PI),.023*(2*a-1)**2+.012*sin(b*PI),b*.172],false,true)
            })
          }
        }
        if(n%6===1) stain(s.fixed,[42.462*d,.008,z],6.734,4.648,'ruts',.219,half)
      }
    }
  }
  m.mount(s.fixed,'granite curbs and gutter leaves')
}

function highEntrance(s:Stage,k:number,d:number) {
  const hotel=k*d>0
  const x=k*47.132,z=d*27.183
  const g=group(s.fixed,x,0,z,-k*half),m=new Detail(),finish=hotel ? iron(0x703033) : patina
  const stone=surface('stone',0xe0cfb0)
  const wall=new Masonry('stone',stone)
  for(const q of signs) {
    const u=q*3.117
    box(g,stone,1.381,4.649,.339,u,2.303,.049)
    wall.wall([u,.042,.221],1.381,4.637)
    m.block(blackIron,[u,.146,1.336],[.477,.241,.483],.031)
    m.turn(finish,[u,.237,1.336],[[0,.224],[.123,.202],[.227,.154],[.361,.101],
      [2.669,.112],[2.81,.158],[2.907,.241],[3.054,.219]],16)
    m.flutes(finish,[u,0,1.336],14,[[.543,.117,0],[.724,.127,.016],[2.72,.112,.019],[2.917,.132,0]])
    for(const y of [.49,2.939]) m.disc(blackIron,[u,y,1.336],.161,.043,22)
    for (const side of signs) scroll(m,bronze,[u+.163*side,2.901,1.367],.158,half,side)
    s.block(x-k*1.336,z+u*k,.507,.526)
    m.block(blackIron,[q*1.223,1.462,.136],[2.371,2.789,.217])
    for(let i=-1;i<=1;i++) {
      const a=q*1.223+.749*i
      m.block(finish,[a,1.479,.291],[.731,2.842,.081],.016)
      m.block(matte(0x68513a),[a,1.772,.343],[.614,1.886,.021])
      m.panel(glass,[a,1.768,.359],.617,1.901)
      surround(m,brass,[a,1.761,.369],.564,1.827,.039)
      panel(m,finish,bronze,[a,.473,.343],.644,.529,.043)
      m.tube(brass,[[a+.23,1.411,.374],[a+.23,1.311,.432],[a+.23,1.061,.432],[a+.23,.978,.374]],.017,8,10)
    }
  }
  wall.mount(g)
  s.block(x-k*.191,z,.488,5.013)
  m.block(finish,[0,3.366,.651],[7.579,.241,2.15],.034,.161)
  m.block(blackIron,[0,3.742,1.65],[7.692,.541,.173])
  sign(g,hotel ? 'HOTEL   CARLTON' : 'METROPOLITAN   BANK',7.421,.432,0,3.738,1.738,hotel ? '#712324' : '#1a3f37')
  surround(m,brass,[0,3.738,1.745],7.407,.424,.058)
  archivolt(m,bronze,[0,4.007,.284],4.972,1.263,.094)
  for(let j=-13;j<=13;j++) {
    m.bead(s.late ? lamp : trim,[.267*j,3.234,1.528],.057,12,6)
    m.block(finish,[.267*j,3.257,.771],[.118,.04,1.374],.007)
  }
  if(hotel) {
    // Leather trunks between the open arches and the motor stand.
    valise(m,[-2.429,.042,.951],.171)
    valise(m,[-2.411,.327,1.121],-.083,0x6e3824)
    m.at([-2.407,.618,1.031],[0,.219,0],()=>gladstone(m))
    s.block(x-k*1.023,z-k*2.429,.828,.879)
    if(s.late)s.lightAt(x-k*1.528,3.163,z,0xffc97c,11,7.3)
  }
  m.mount(g,'hotel porte-cochère and bank arcade')
}

function posterCourt(s:Stage,k:number) {
  // A blank flank of the last block is now close enough to read from
  // the pavement. Bind the handbills to individual enamel display cases.
  const g=group(s.fixed,k*37.085,0,k*13.118,k*half),m=new Detail()
  const brick=surface('brick',0xb18e76)
  const masonry=new Masonry('brick',brick)
  box(g,brick,8.671,5.57,.137,0,2.747,-.061)
  masonry.wall([0,.041,.01],8.673,5.437)
  masonry.mount(g)
  for(let i=-2;i<=2;i++) {
    const x=i*1.517
    m.block(patina,[x,1.759,.094],[1.422,2.314,.14],.024)
    const lithographs=[plates.show,plates.rose,plates.hour,plates.follies,plates.advert]
    m.print(lithographs[i+2],[x,1.744,.179],1.276,2.098)
    m.panel(glass,[x,1.744,.211],1.311,2.122)
    surround(m,brass,[x,1.745,.197],1.265,2.083,.074)
    for(const d of signs) {
      m.tube(blackIron,[[x+d*.419,3.391,.076],[x+d*.419,3.534,.197],[x+d*.419,3.429,.503]],.023,7,10)
      m.turn(patina,[x+d*.419,3.291,.504],[[0,.153],[.081,.079],[.168,.037]],16)
      m.bead(lamp,[x+d*.419,3.276,.504],.066)
    }
  }
  m.mount(g,'theatrical posters and footlights')
}

function handcart(s:Stage,news:boolean) {
  const x=news ? 38.456 : -38.456,z=news ? 24.111 : -22.167,k=news ? 1 : -1
  const g=group(s.fixed,x,.036,z,half*k),m=new Detail()
  m.block(oak,[0,.734,0],[2.363,.136,.799],.022)
  m.block(patina,[0,.596,0],[2.291,.274,.67])
  for(const d of signs) {
    m.block(blackIron,[d*1.03,1.387,-.302],[.071,2.334,.079],.007)
    m.beam(blackIron,[d*1.033,2.026,-.303],[d*1.033,2.427,.479],.039)
    m.at([-.624,.369,.409*d],[half,0,0],()=>{
      m.hoop(black,[0,0,0],.331,.036,32)
      m.hoop(oak,[0,0,0],.287,.021,28)
      m.disc(blackIron,[0,0,0],.048,.166,16)
      for(let j=0;j<16;j++) m.rod(oak,[0,0,0],[.286*sin(j*PI/8),0,.286*cos(j*PI/8)],.012)
    })
    m.beam(patina,[.891,.082,.306*d],[.718,.582,.254*d],.077)
    m.tube(oak,[[1.044,.66,.304*d],[1.422,.662,.304*d],[1.487,.791,.284*d],[1.687,.831,.284*d]],.026,9,12)
  }
  for(let i=-6;i<=6;i++) {
    const u=i*.232,p=i%2 ? trim : news ? patina : rose
    m.patch(p,7,8,(a,b)=>[u+(a-.5)*.232,2.531+.109*sin(b*PI)+.027*sin(a*PI),.852-b*1.467,.761+.241*sin(a*PI),a,b])
    m.patch(p,11,3,(a,b)=>[u+(a-.5)*.232,2.534-(1-b)*(.156+.118*sin(a*PI)),.846+.023*sin(a*PI)])
  }
  if(news) {
    m.block(blackIron,[0,1.373,-.336],[2.067,1.279,.102])
    for(let j=0;j<6;j++) {
      const u=.327*(j-2.5)
      for(let i=0;i<2;i++) m.at([u,1.203+.456*i,-.266],[0,0,0],()=>{
        m.print([plates.paper,plates.tattle,plates.advert][(j+i)%3],[0,0,0],.309,.424)
        m.block(brass,[0,-.129,.026],[.326,.016,.039])
      })
      m.at([u,.842,.069],[0,.037*j,0],()=>{
        m.block(trim,[0,0,0],[.298,.077,.411])
        m.at([0,.043,0],[-half,0,0],()=>m.print(plates.paper,[0,0,0],.291,.409))
      })
    }
  } else {
    const rand=random(314)
    for(let j=-2;j<=2;j++) {
      const u=j*.427
      m.turn(blackIron,[u,.794,0],[[0,.131],[.336,.189],[.37,.173],[.372,.149],[.169,.131]],20)
      for(let i=0;i<17;i++) {
        const a=i*2.391,r=.238*rand()
        const x=u+r*sin(a),z=r*cos(a),y=1.237+rand()*.373
        m.rod(patina,[u,1,0],[x,y,z],.006)
        const petal=matte([0xc43242,0xffefcf,0xf29689,0xeece70,0x9b3050][j+2])
        for(let n=0;n<6;n++) {
          const t=n*PI/3
          m.bead(petal,[x+.039*sin(t),y+.023*sin(n),z+.039*cos(t)],[.038,.049,.039],8,4)
        }
        m.bead(trim,[x,y+.023,z],.032)
      }
    }
  }
  m.mount(g,news ? 'a newspaper barrow' : 'flower seller’s barrow')
  contact(g,0,.011,0,3.36,1.342)
  s.block(x,z-.25*k,1.076,2.96)
}

function crossroads(s:Stage) {
  const m=new Detail(),placements:P[]=[]
  const dark=s.late||s.id==='october'
  m.turn(patina,[0,0,0],[[.017,.21],[.162,.184],[.549,.103],[2.832,.072],[2.944,.116],[3.672,.053]],19)
  m.flutes(blackIron,[0,0,0],16,[[.381,.154,0],[.481,.156,.026],[.712,.123,.016],[.846,.109,0]])
  m.bead(brass,[0,3.714,0],.071)
  m.block(patina,[0,2.432,0],[1.516,.381,.126],.014)
  for(const k of signs) m.at([0,0,0],[0,k>0 ? 0 : PI,0],()=>{
    m.print(plates.cross,[0,2.432,.069],1.484,.342)
    m.tube(blackIron,[[0,3.067,0],[0,3.495,.226],[0,3.481,.731],[0,3.261,.884]],.033,7,14)
    m.turn(patina,[0,3.168,.883],[[0,.184],[.121,.131],[.173,.059]],16)
    m.bead(dark ? lamp : trim,[0,3.077,.882],[.158,.191,.149],18,8)
  })
  for(const k of signs) for(const d of signs) {
    for (const n of [8.126,19.572,34.124]) {
      const x=(n===19.572 ? 39.146 : 45.879)*k,z=n*d
      placements.push([x,0,z])
      s.block(x,z,.43,.43)
      if(dark&&n===19.572) s.lightAt(x,3.077,z+.882,0xffcb78,12,7)
    }
    highEntrance(s,k,d)
  }
  m.mount(s.fixed,'light standards at the next streets',{},placements)
  for(const k of signs) posterCourt(s,k)
  handcart(s,false)
  handcart(s,true)
  for(const d of signs) m.at([d*23.392,.044,5.212],[0,d*.113,0],()=>{
    m.block(oak,[0,.274,0],[1.471,.55,.732],.062)
    for(const a of signs) {
      m.block(blackIron,[.409*a,.279,0],[.084,.577,.766],.009)
      for(const h of [.087,.479]) rivet(m,nickel,[.409*a,h,.384],.019)
    }
    m.at([-.321,.576,.004],[0,.083,0],()=>parcel(m,.524,.251,.401))
    m.at([.269,.58,.079],[0,.087,0],()=>gladstone(m))
    s.block(d*23.392,5.212,1.609,.973)
  })
  m.mount(s.fixed,'department store deliveries')
}

function strollers(s:Stage) {
  actor(s,'lady',0,0,0,pace([-17,-6.81],[17,-6.81],[0,0],'listen',4,0),
    {name:'A lady window-shopping',color:'#868ea6',y:.046,fit:hat(s,'cloche',0x694067)})
  actor(s,'guest',0,0,0,pace([14,5.64],[-14,5.64],[0,0]),{name:'A city clerk',color:'#473538',y:.046})
  actor(s,'guest',-10.467,-5.984,[-10.23,-4.618],alternate(1.4,'reach','talk'),
    {name:'The magazine vendor',color:'#765544',y:.047,fit:hat(s,'cloth',0x57372b)})
  actor(s,'lady',-9.193,-4.079,[-10.47,-5.98],alternate(7.1),
    {name:'A woman buying the Tattle',color:'#a76b51',prop:'letter',fit:hat(s,'cloche',0xb66746)})
  actor(s,'guest',-15.126,-7.634,PI,'idle',{name:'A bonds clerk outside the bookshop',color:'#5b606a',y:.046})
  actor(s,'guest',6.843,7.576,0,'listen',{name:'A solitary man at the window',color:'#405947',y:.046,fit:hat(s,'straw',0x5c3724)})
  actor(s,'lady',0,0,0,pace([19.483,6.493],[34.962,6.493],[33.52,8.121],'idle',3.75,8.291),
    {name:'A shopper on the long pavement',color:'#855562',y:.045})
  actor(s,'guest',25.659,-5.947,[26.124,-5.02],alternate(.73,'reach','listen'),
    {name:'A delivery man',color:'#59403a',y:.047,fit:hat(s,'cloth',0x625042)})
  actor(s,'lady',-37.678,-22.246,[-39.431,-22.348],alternate(2.341,'talk','reach'),
    {name:'The flower seller',color:'#637661',y:.037,fit:hat(s,'cloche',0xab6657)})
  actor(s,'guest',-39.773,-22.526,[-37.862,-22.25],alternate(8.041),{name:'A man choosing roses',color:navy})
  actor(s,'guest',37.678,24.361,[39,23.479],'reach',
    {name:'The evening news dealer',color:'#644130',y:.037,fit:hat(s,'cloth',0x554339)})
  actor(s,'guest',0,0,0,pace([-44.933,10.643],[-44.933,21.793],[-47,15.567],'listen',3.767,1.93),
    {name:'A guest walking to the Carlton',color:'#7d6750',prop:'suitcase'})
  actor(s,'guest',45.108,27.309,[42.231,25.063],alternate(1.466,'reach','idle'),
    {name:'The hotel doorman',color:'#7e3932',fit:hat(s,'uniform',0x862a25)})
  actor(s,'lady',0,0,0,pace([38.329,-18.821],[38.329,-29.132],[42.124,-25.37],'listen',3.28,7.73),
    {name:'A woman on her way to the bank',color:'#824f47',y:.037,prop:'letter'})
  if(s.id==='avenue') {
    exchange(s,'guest','lady',15.786,-5.076,
      {name:'A matinée idol',color:'#312737',y:.046},{name:'His companion',color:'#8a4554',y:.046})
    actor(s,'lady',8.41,-7.434,[8.24,-8.6],'reach',{name:'A woman collecting theatre tickets',color:'#b18a66',y:.046})
    actor(s,'guest',9.738,-5.733,[8.444,-7.423],alternate(2.317,'listen','idle'),{name:'A man waiting under the marquee',color:navy,y:.046})
  }
}

export function forties(s:Stage) {
  curb(s)
  crossroads(s)
  if(s.id==='avenue') {
    automobile(s,'taxi',-17.263,-2.777,-half,[['A theatre cabman',navy],['A passenger in evening dress','#564764',true]])
    automobile(s,'taxi',-10.837,-2.489,-half,[['A driver in the taxi queue','#69513b']])
  }
  automobile(s,'taxi',43.313,-24.238,PI,[['A cabman by the bank','#47383f']])
  automobile(s,'ford',-41.116,14.689,0,[['A Carlton chauffeur',navy],['A hotel guest',linen,true]])
  s.company.push(()=>strollers(s))
  if(s.id==='taxi') s.hideaway(-44.312,-31.644,half)
  else if(s.id==='avenue') s.hideaway(38.68,-31.533,half)
  else s.hideaway(-43.831,28.719,half)
}
