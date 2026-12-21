import * as T from 'three'
import { bookcase } from '../../furniture'
import { brass, bronze, gilt, ivory, mahogany, marble, paint, rosewood, walnut } from '../../furniture/finishes'
import { shell } from '../../furniture/ornament'
import { quilt } from '../../furniture/upholstery'
import { front, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { flowers, palm } from '../garden'
import type { Stage } from '../stage'
import { extension } from '../wings/plan'
import { group, half, put, random, sign } from '../workshop'
import { book, commode, envelope, hat, paper, place, spray, suitcase, trolley, umbrella } from './curios'
import { ashtray, bottleGlass, bucket, citrus, cup, lemon, plate, setting, tumblerGlass } from './service'
import { craft, darkWood, fabric, field, flat, porcelain, print, velvet } from './studio'

const { sin, cos }=Math

function stand(m:Workshop,h:number) {
  m.turn(mahogany,[0,0,0],[[0,.244],[.021,.253],[.047,.222],[.071,.216],[.145,.126],[.198,.142],
    [.247,.116],[.277,.108],[h-.128,.073],[h-.066,.137],[h-.052,.233],[h,.247]],24)
  m.hoop(brass,[0,h-.039,0],.24,.006)
  for(let j=0;j<14;j++) {
    const a=j*tau/14
    m.rod(brass,[.108*sin(a),.275,.108*cos(a)],[.073*sin(a),h-.126,.073*cos(a)],.004)
  }
}

function drinks(m:Workshop,hotel:boolean) {
  trolley(m)
  const y=.724
  bucket(m,[.27,y,-.01])
  bottleGlass(m,[-.33,y,-.092],hotel ? print.rye : print.champagne)
  for(const k of signs) {
    tumblerGlass(m,[-.071+k*.086,y,.111])
    bottleGlass(m,[k*.19,.29,-.06],print.ale,true)
    lemon(m,[.078*k,.334,.081],k<0)
  }
  m.at([-.134,y,-.071],[0,.12,0],()=>{
    m.block(fabric(0xffebd4),[0,.021,0],[.21,.043,.207],.012)
    m.block(fabric(0x7b3431),[0,.041,-.071],[.216,.005,.009])
  })
  m.block(walnut,[-.207,.297,.041],[.388,.014,.274],.005,.037)
}

function feathers(m:Workshop,p:P) {
  m.at(p,[0,-.32,0],()=>{
    for(let j=-7;j<=7;j++) {
      m.at([0,j*.0004,0],[0,j*.091,0],()=>{
        m.rod(ivory,[0,0,0],[0,0,-.203],.002,.004,6)
        m.patch(velvet(j%2 ? 0xf7cdad : 0xe49985),3,6,(u,v)=>[
          .129*(u-.5)*(.084+v*.151),.004*sin(u*pi),-.084-v*.141+.009*sin(u*pi),1,u,v])
        m.bead(gilt,[0,.005,-.203],.0046,6,3)
      })
    }
    m.disc(brass,[0,.002,0],.009,.012,12)
  })
}

export function drawingDetails(s:Stage,coffee?:T.Object3D) {
  const july=s.id==='salon'||s.id==='lunch'
  if(coffee) craft(coffee,'Fans, calling cards and magazines',m=>{
    paper(m,[.418,.482,-.091],s.id==='crimson' ? print.post : print.tattle,-.219,.217,.26)
    feathers(m,[-.194,.493,.304])
    envelope(m,[.04,.482,.193],.241)
    if(july) ashtray(m,[.607,.482,.167])
  })
  const cart=place(s,-3.637,-2.517,1.168,.626,.293)
  craft(cart,'Afternoon drinks',m=>drinks(m,false))
  const credenza=place(s,5.237,.199,2.07,.69,-half)
  craft(credenza,'East Egg sideboard',m=>{
    commode(m,2.014)
    spray(m,[-.673,.877,-.003],0xffd9cc,181)
    citrus(m,[.193,.878,-.046])
    for(let i=0;i<3;i++) plate(m,[.674,.878+i*.016,.036],.14,i===2)
    if(july) {
      bottleGlass(m,[-.212,.877,.061],print.ale)
      tumblerGlass(m,[-.058,.877,.121],true)
    } else hat(m,[.621,.953,.019],true)
  })
  const jardin=place(s,3.815,-2.451,.537,.537)
  craft(jardin,'Orchid stand',m=>{
    stand(m,.813)
    spray(m,[0,.814,0],s.id==='crimson' ? 0xe47571 : 0xfff2dc,53)
  })
}

export function greenhouse(s:Stage) {
  const buffet=place(s,3.447,-3.001,2.413,.73,-.136)
  craft(buffet,'A greenhouse from Gatsby’s',m=>{
    commode(m,2.35,false)
    spray(m,[-.86,.876,-.027],0xf0b7be,191)
    spray(m,[.851,.876,.021],0xb6afd9,21)
    book(m,[.352,.877,.078],print.economics,.099)
  })
  flowers(buffet,0,.876,-.063,0xfff2df).scale.setScalar(1.44)
  for (const [x,z,h,color] of [[2.914,2.463,.684,0xe7b1bf],[3.831,2.633,1.034,0xecd7df],
    [-4.136,-3.256,.683,0xf5e2ad],[-3.161,-3.539,.921,0xc1a5d9]]) {
    const end=place(s,x,z,.534,.534)
    craft(end,'Flower pedestal',m=>stand(m,h))
    const bunch=flowers(end,0,h,0,color)
    bunch.rotation.y=x
    bunch.scale.setScalar(1.24+.21*sin(x))
  }
  const weather=place(s,1.276,4.047+extension,.542,.549,-.231)
  craft(weather,'Wet umbrellas by the door',m=>{
    m.turn(bronze,[0,0,0],[[0,.194],[.041,.189],[.121,.138],[.148,.159],[.339,.156],[.357,.185],
      [.379,.173],[.37,.155],[.146,.14]],20)
    m.hoop(gilt,[0,.348,0],.174,.009)
    umbrella(m,[.027,.033,0],-.23)
    umbrella(m,[-.026,.028,.028],.183)
  })
  if(s.light==='rain') craft(s.fixed,'The puddle in the doorway',m=>{
    const wet=paint('metal',0x4b5552)
    for(let j=0;j<9;j++) {
      const r=j>2 ? .107 : .246
      const p:P=[.371+.186*cos(j*2.897),.011+.0004*j,3.968+extension-.159*j]
      m.face(wet,p,ring(r,24,r*.638).map(([x,z],k)=>[x*(1+.249*sin(1.37*k)),z*(1+.327*cos(4.2*k))]))
    }
  })
}

function statue(m:Workshop) {
  m.block(marble,[0,.138,0],[.749,.276,.719],.026)
  m.turn(marble,[0,0,0],[[.263,.37],[.297,.37],[.333,.338],[.384,.297],[.419,.307],
    [1.184,.281],[1.214,.32],[1.299,.338]],24)
  for (let i=0;i<18;i++) {
    const a=i*tau/18
    m.rod(marble,[.296*sin(a),.379,.296*cos(a)],[.275*sin(a),1.269,.275*cos(a)],.019,.019,8)
  }
  m.block(marble,[0,1.339,0],[.803,.089,.721],.012)
  m.block(brass,[0,1.317,0],[.816,.014,.738],.007)
  m.turn(marble,[0,1.383,0],[[0,.216],[.026,.226],[.051,.181],[.149,.12],[.211,.216]],22)
  m.bead(marble,[0,1.644,0],[.372,.196,.206],22,11)
  m.bead(marble,[0,1.854,0],[.129,.214,.107],18,10)
  for(let i=0;i<9;i++) {
    const t=i/9
    m.tube(marble,[[-.379,1.672,.047],[-.177,1.669+.089*t,.178],[.017,1.562+.186*t,.178],
      [.212,1.631+.125*t,.154],[.293,1.746,.117]],.019,7,17)
  }
  m.at([0,2.021,0],[.069,-.221,-.12],()=>{
    m.bead(marble,[0,.027,0],[.169,.227,.172],24,16)
    m.bead(marble,[0,-.062,.041],[.133,.139,.134],20,12)
    m.bead(marble,[0,-.026,.172],[.029,.059,.031],13,8)
    for(const k of signs) {
      m.bead(marble,[.146*k,.031,.01],[.034,.061,.041],12,6)
      m.bead(marble,[.068*k,.028,.151],[.037,.017,.014],14,6)
      m.tube(marble,[[.019*k,.058,.181],[.068*k,.067,.17],[.111*k,.062,.142]],.011,7,7)
      m.bead(marble,[.014*k,-.08,.179],[.024,.007,.009],10,5)
    }
    radial(16,a=>{
      m.tube(marble,[[0,.231,0],[.118*sin(a),.208,.117*cos(a)],
        [.165*sin(a),.142,.156*cos(a)],[.155*sin(a),.096,.149*cos(a)]],.029,7,11)
    })
    m.bead(marble,[0,.112,-.159],[.105,.112,.109],16,9)
  })
}

function celebration(m:Workshop) {
  const rng=random(170)
  for(const k of signs) {
    for(let i=-2;i<2;i++) {
      const dots=sequence<P>(27,j=>[k*4.967,3.76-.443*sin(j*pi/26),2.16*(i+j/26)])
      m.tube(brass,dots,.014,6)
      for(let j=1;j<26;j+=2) {
        const [x,y,z]=dots[j]
        m.bead(paint('filament',j%3 ? 0xffb961 : 0xff8e79),[x,y-.057,z],.052,8)
      }
    }
  }
  for(let i=0;i<169;i++) m.at([rng()*8.4-4.2,.019,rng()*6.437-3.2],[0,rng()*pi,0],
    ()=>m.block(i%3 ? gilt : flat(0xcb3b38),[0,0,0],[.061,.001,.019]))
}

export function stateRooms(s:Stage,side:T.Object3D) {
  const party=s.id==='singing', quiet=s.id==='sleepless'||s.id==='dawn'
  const sculpture=place(s,4.214,-3.164,.854,.829,-.46)
  craft(sculpture,'Marble herm',statue)
  if (s.id==='gallery') {
    const companion=place(s,-2.179,-3.391,.848,.839,.424)
    craft(companion,'Marble herm',statue)
  }
  if(party) craft(s.fixed,'Lanterns and confetti',celebration)
  const reception=place(s,3.24,4.005+extension,2.367,.704,pi)
  craft(reception,'Receiving table',m=>{
    commode(m,2.208)
    if(!quiet) {
      spray(m,[-.763,.876,0],0xdda298,63)
      hat(m,[.724,.879,.004],party)
      envelope(m,[.051,.876,.003],-.178)
    } else {
      // Two stale cigarettes in the humidor.
      m.block(rosewood,[0,.908,0],[.317,.066,.216],.008)
      m.block(darkWood,[0,.941,0],[.267,.006,.176])
      m.at([0,1.028,-.137],[-.234,0,0],()=>m.block(mahogany,[0,0,0],[.307,.19,.022],.004))
      for(const k of signs) m.rod(ivory,[k*.043,.954,.013],[k*.052,.954,-.059],.0045)
      ashtray(m,[.42,.876,.169])
    }
  })
  if(s.id==='father') {
    const bag=place(s,2.306,-.377,1.172,.649,-.213)
    craft(bag,'Henry’s travelling case',m=>{
      suitcase(m,[0,0,0])
      umbrella(m,[-.519,.023,0],-.529)
    })
    craft(side,'The untouched milk',m=>{
      plate(m,[0,.723,0],.134)
      m.at([.069,.797,0],[0,.426,half],()=>tumblerGlass(m,[0,0,0]))
      m.face(porcelain,[.128,.724,-.141],ring(.096,21,.046))
    })
  } else if (quiet || s.id==='piano') {
    craft(side,'Ash and matches',m=>{
      ashtray(m,[.081,.724,.041])
      tumblerGlass(m,[-.139,.722,-.056])
    })
  } else if (s.id==='riders') {
    craft(side,'The riders’ effects',m=>hat(m,[0,.722,0],true))
  } else flowers(side,0,.723,0)
}

export function plazaService(s:Stage) {
  const server=place(s,2.943,-2.321,1.122,.604,-.258)
  craft(server,'Plaza · iced drinks and towel',m=>drinks(m,true))
  craft(place(s,-4.074,-2.973,1.129,.663,.29),'Hotel luggage',m=>{
    suitcase(m,[0,0,0])
    suitcase(m,[.039,.261,0],.076,true)
    hat(m,[0,.529,0],true)
  })
  const buffet=place(s,-5.169,.896,1.916,.718,half)
  craft(buffet,'Plaza · correspondence',m=>{
    commode(m,1.838)
    spray(m,[-.51,.876,-.026],0xf4dfa9,37)
    envelope(m,[-.126,.876,.152],.417)
    paper(m,[.312,.877,.019],print.tribune,-.249,.296,.397)
  })
  // Daisy's match and cigarette land on the carpet during the argument.
}

function backBar(m:Workshop) {
  const rng=random(18)
  m.block(darkWood,[0,1.343,0],[3.587,2.692,.224],.014)
  for(let i=-1;i<=1;i++) {
    const x=1.145*i
    field(m,mahogany,brass,[x,.466,.128],1.002,.707,.063)
    field(m,paint('metal',0x8c8174),rosewood,[x,1.766,.128],1.006,1.456,.046)
    for(let j=0;j<3;j++) {
      const h=.91+.463*j
      m.block(walnut,[x,h,.19],[1.122,.046,.312],.006)
      for(let k=-3;k<=3;k++) {
        m.at([x+k*.133,h+.023,.237],[0,rng()-.5,0],
          ()=>bottleGlass(m,[0,0,0],print.rye+Math.floor(4*rng()),true))
      }
    }
    shell(m,[x,2.496,.18],.171)
  }
}

export function clubRoom(s:Stage) {
  const tea=s.id==='plazaTea'
  if(s.id==='club') {
    for(const x of [-3.788,3.788]) place(s,x,4.197+extension,1.483,.467,pi).add(bookcase())
    craft(s.fixed,'Yale pennants',m=>{
      for(const k of signs) {
        m.at([k*1.908,3.42,-4.411],front,()=>{
          m.face(velvet(0x1e3455),[0,0,0],[[-.382,0],[.382,0],[.382,1.217],[0,1.621],[-.382,1.217]])
          m.rod(brass,[-.497,0,0],[.497,0,0],.021)
        })
        sign(group(s.fixed),'YALE',.616,.289,k*1.908,2.772,-4.402,'#1e3455','#e4d7b5')
      }
    })
  }
  if(tea) {
    for(const k of signs) for(const z of [-1.341,1.564,3.585]) {
      const x=k*5.214
      palm(s.fixed,x,z)
      s.block(x,z,.653,.653)
    }
    const cart=place(s,2.052,-3.494,1.171,.682,-.236)
    craft(cart,'Palm Court trolley',m=>{
      trolley(m)
      cup(m,[.27,.724,.07])
      citrus(m,[-.217,.723,0])
    })
  } else {
    const bar=place(s,-5.486,-.285,3.679,.577,half)
    craft(bar,'The back bar',backBar)
    for(const x of [-1.145,0,1.145]) put(bar,new T.PointLight(0xffb461,.43,1.75),x,2.342,.368)
    const banquette=place(s,5.269,.121,2.932,.719,-half)
    craft(banquette,'Curved leather banquette',m=>{
      m.block(rosewood,[0,.218,0],[2.921,.331,.67],.024)
      const cloth=velvet(s.id==='club'?0x364a37:0x7a3627)
      m.block(cloth,[0,.437,0],[2.906,.131,.68],.034)
      m.block(cloth,[0,.741,-.237],[2.962,.866,.199],.034)
      quilt(m,cloth,11,4,.049,(u,v,r)=>[(u-.5)*2.899,.472+.664*v,-.141+r])
      m.rod(gilt,[-1.416,1.171,-.218],[1.416,1.171,-.218],.016)
    })
  }
}

export function restaurantTable(g:T.Object3D,hash:boolean) {
  craft(g,hash ? 'Corned-beef hash and highballs' : 'Supper at the club',m=>{
    for(const k of signs) {
      m.at([k*.241,.762,0],[0,k*half,0],()=>setting(m,hash ? 'hash' : k>0 ? 'supper' : 'greens'))
      tumblerGlass(m,[k*.248,.76,-k*.252])
    }
    bottleGlass(m,[0,.762,-.321],print.sauterne)
    if(hash) cup(m,[.006,.762,-.142],true)
  })
}
