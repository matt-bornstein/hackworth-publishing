import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import { actor, alternate, linen, navy, pace } from '../acting'
import { gladstone, parcel, rug, teacup } from '../boroughs/belongings'
import { cashRegister, coffeeUrn, deskBell, lampShade, paperbacks, seltzer } from '../boroughs/counters'
import { black, brass, Detail, glass, iron, lamp, matte, nickel, plates, sash, trim } from '../boroughs/detail'
import { Masonry } from '../boroughs/masonry'
import { archivolt, bolt, panel, rivet, rosette, scroll, surround, voussoirs } from '../boroughs/relief'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, plane, random, sign, surface } from '../workshop'
import { hat } from './millinery'

const { sin,cos,abs }=Math
const verdigris=iron(0x347264), green=iron(0x254435), bronze=paint('metal',0x996639)
const ash=paint('veneer',0x945021), walnut=paint('veneer',0x552e1b)
const ivory=paint('alabaster',0xffefd3)
const bay=6.24

export function opening(x:number) {
  return x===0 || abs(x)===2*bay
}

/** Replace three platform lights with open passages. Keep their original
 * curved fanlights and the other full-height windows either side. */
function passages(s:Stage,winter:boolean) {
  const m=new Detail(), stone=surface(winter ? 'brick' : 'stone')
  const back=new Masonry(winter ? 'brick' : 'stone',stone)
  const wood=surface('cherry')
  for(let i=-4;i<=4;i++) {
    const x=i*bay
    if(!opening(x)) {
      back.wall([x,0,9.979],bay,5.63)
      s.block(x,9.398,bay,2.107)
      for(const d of signs) {
        const u=x+.998*d
        m.block(walnut,[u,1.908,10.061],[1.515,2.16,.145],.022)
        const ads=[plates.paper,plates.rose,plates.board,plates.advert,plates.menu,plates.yale]
        m.print(ads[(i+5+d+6)%6],[u,1.908,10.141],1.296,1.948)
        surround(m,brass,[u,1.908,10.141],1.288,1.942,.078)
      }
      continue
    }
    const groupIn=group(s.fixed,x,0,8.779,PI)
    const groupOut=group(s.fixed,x,0,10.11)
    sign(groupIn,winter ? 'UNION STATION' : 'WAITING ROOM',3.241,.413,0,3.461,.019)
    sign(groupOut,i===0 ? 'TRAINS' : i<0 ? 'WESTBOUND' : 'TRACKS  4  –  7',3.241,.413,0,3.461,.019)
    back.wall([x,0,9.979],bay,5.63,0,[[0,0,3.582,3.91]])
    for(const d of signs) {
      s.block(x+2.352*d,9.398,1.539,2.107)
      box(s.fixed,wood,.177,3.925,1.397,x+1.728*d,1.943,9.414)
      for(const u of [-1,0,1]) m.at([x+1.631*d,1.591,9.41+u*.403],[0,-d*half,0],()=>{
        panel(m,ash,walnut,[0,0,0],.361,2.806,.061)
        rosette(m,brass,[0,.827,.046],.088)
      })
      for(const k of signs) {
        const z=9.448+.651*k
        m.at([x,0,z],[0,k>0 ? 0 : PI,0],()=>{
          m.turn(green,[1.743*d,0,0],[[0,.172],[.311,.171],[.46,.124],[3.047,.128],[3.242,.182],[3.269,.211]],18)
          m.flutes(verdigris,[1.743*d,0,0],16,[[.476,.139,0],[.57,.136,.021],[2.91,.138,.023],[3.053,.146,0]])
          for(const y of [.336,3.079]) m.hoop(brass,[1.743*d,y,0],.147,.012)
          if(d>0) {
            m.block(green,[0,3.46,-.099],[3.71,.584,.186],.016)
            surround(m,brass,[0,3.46,.019],3.236,.406,.063)
            archivolt(m,green,[0,3.827,0],3.424,1.544,.115)
            voussoirs(m,trim,[0,3.821,.014],3.658,1.669,.172,21)
            m.panel(glass,[0,4.586,.05],3.236,1.307)
            for(let n=-5;n<=5;n++) {
              const a=n*PI/12
              m.rod(verdigris,[0,3.782,.041],[1.704*sin(a),3.782+1.518*cos(a),.041],.022)
            }
          }
        })
      }
    }
    for (let j=-3;j<=3;j++) m.block(bronze,[x,.019,9.41+j*.174],[3.378,.012,.051],.005)
  }
  back.mount(s.fixed)
  m.mount(s.fixed,'passages from the platforms')
}

function gallery(s:Stage,winter:boolean) {
  const g=s.fixed, m=new Detail()
  const stone=surface(winter ? 'brick' : 'ivory',winter ? 0x947971 : 0xf8e8c8)
  const panels=new Masonry(winter ? 'brick' : 'ivory',stone)
  box(g,surface('tile',0xcdb68f),55.82,.232,16.57,0,-.113,17.102)
  box(g,stone,55.863,10.349,.69,0,5.067,25.599)
  box(g,surface('marble'),54.982,.276,.241,0,1.107,25.052)
  for(const d of signs) {
    box(g,stone,.727,10.37,16.097,27.896*d,5.065,17.369)
    panels.wall([d*27.528,.008,17.397],15.793,4.361,-d*half)
    box(g,surface('marble'),.307,1.328,15.301,27.404*d,.655,17.673)
    for(let i=-1;i<=1;i++) {
      m.at([d*27.464,0,17.382+i*4.439],[0,-d*half,0],()=>{
        m.block(walnut,[0,2.853,0],[2.271,2.83,.111],.034)
        surround(m,bronze,[0,2.855,.058],1.904,2.536,.142)
        m.print(i===0 ? plates.board : i===d ? plates.advert : plates.rose,[0,2.847,.058],1.887,2.527)
        rosette(m,brass,[0,4.282,.061],.19)
      })
    }
    // A pair of floor borders; small diamond tiles meet over a marble field.
    const z=17.182+d*5.296
    plane(g,surface('marble',0x655942),54.996,.697,0,.009,z,true)
    for(const k of signs) m.block(brass,[0,.012,z+k*.312],[54.987,.012,.024])
    for(let n=-48;n<=48;n++) {
      const x=n*.56
      m.at([x,.009,z],[0,PI/4,0],()=>m.block(n%2 ? ivory : bronze,[0,0,0],[.342,.014,.342],.006))
    }
  }
  m.mount(g,'marble inlays and end panels')
  // Occluded stations on the two approaches were dark; the larger city
  // shed has an amber clerestory. The fan ribs are separate from the glass.
  const windows=sequence<P>(9,i=>[(i-4)*bay,0,25.223])
  for(const [x] of windows) {
    const row=group(g,x,0,25.218,PI)
    sash(row,[0,4.941,.052],3.356,4.708,abs(x)>12||!winter,Math.round(abs(x)/bay)%4)
    panels.wall([x,.021,25.249],bay,7.87,PI,[[0,2.553,3.458,4.722]])
  }
  panels.mount(g)
  m.at([0,0,0],[0,PI,0],()=>{
    surround(m,trim,[0,4.92,.016],3.424,4.736,.217)
    surround(m,bronze,[0,4.92,.09],3.272,4.571,.112)
    for(let i=-2;i<=2;i++) {
      m.block(green,[i*.574,4.928,.122],[.071,4.63,.079])
      m.block(green,[0,4.928+.766*i,.137],[3.297,.074,.115])
    }
    archivolt(m,trim,[0,7.306,.013],3.463,1.267,.222)
    for(const k of signs) {
      m.flutes(trim,[2.598*k,0,.019],24,[[0,.251,0],[.452,.279,.027],[7.387,.247,.03],[7.533,.259,0]])
      for(const y of [.384,7.558]) m.disc(bronze,[2.598*k,y,.019],.323,.106,18)
    }
    m.block(verdigris,[0,8.987,.097],[bay,.377,.374])
    for(let i=-5;i<=5;i++) rosette(m,brass,[i*.541,8.986,.299],.118,7)
  })
  m.mount(g,'fluted window bays',{},windows)
  box(g,surface('plaster',0xe2cdb2),55.516,.376,16.066,0,9.904,17.268)
  // The ceiling rests on iron trusses spanning the two colonnades.
  const ribs=sequence<P>(8,i=>[(i-3.5)*bay,0,16.954])
  for(const [x,,z] of ribs) for (const k of signs) s.block(x,z+k*4.621,.834,.834)
  for(const k of signs) {
    const z=k*4.621
    m.turn(green,[0,0,z],[[0,.403],[.164,.411],[.216,.362],[.272,.336],[.772,.282],
      [.917,.255],[.983,.206],[5.828,.193],[5.97,.284],[6.204,.291],[6.574,.512]],24)
    m.flutes(verdigris,[0,0,z],20,[[1,.224,0],[1.192,.225,.019],[5.643,.204,.019],[5.8,.206,0]])
    for(const y of [.267,.836,5.957]) m.hoop(brass,[0,y,z],y<.5 ? .339 : .282,.018,32)
    m.block(verdigris,[0,7.747,z],[bay,.233,.182])
    for(const d of signs) {
      m.beam(green,[0,5.943,z],[0,7.802,z+2.147*d],.142)
      m.at([d*.231,6.257,z],[0,d*half,0],()=>scroll(m,brass,[.219,.124,0],.317,half,k))
    }
  }
  for(const d of signs) {
    m.tube(green,sequence(43,i=>[d*.109,6.622+2.897*sin(i*PI/42),4.621*cos(i*PI/42)]),.079,8)
    for(let j=-8;j<=8;j++) {
      const a=j*PI/18
      m.beam(verdigris,[d*.109,6.615+2.918*cos(a),4.621*sin(a)],[d*.109,9.691,4.621*sin(a)],.059)
      if (d>0) m.block(bronze,[0,9.631,j*.587],[bay,.109,.073])
    }
  }
  m.mount(g,'iron and bronze concourse ribs',{},ribs)
  const pendant=sequence<P>(5,i=>[(i-2)*11.883,4.341,16.927])
  m.rod(bronze,[0,.873,0],[0,5.41,0],.038)
  m.turn(verdigris,[0,0,0],[[.281,.614],[.371,.667],[.429,.635],[.862,.084],[1.123,.051]],32)
  m.turn(lamp,[0,0,0],[[-.47,.103],[-.401,.26],[-.22,.422],[.069,.482],[.273,.458],[.304,.42]],32)
  for(let j=0;j<12;j++) m.at([0,0,0],[0,j*tau/12,0],()=>{
    m.tube(bronze,[[.022,-.529,0],[.316,-.417,0],[.489,-.11,0],[.51,.273,0],[.637,.357,0]],.023,9,17)
    rivet(m,brass,[0,.412,.65],.036)
  })
  m.mount(g,'railway chandeliers',{},pendant)
  for(const [x,y,z] of pendant) s.lightAt(x,y-.074,z,0xffd59c,winter ? 34 : 41,10.7)
}

function telegraph(m:Detail) {
  m.block(walnut,[0,.026,0],[.481,.052,.297],.013)
  m.block(brass,[0,.059,0],[.431,.017,.246],.004)
  for(const k of signs) {
    const u=.073*k-.046
    m.turn(black,[u,.061,-.051],[[0,.057],[.022,.062],[.037,.052],[.137,.052],[.141,.057],[.162,.054]],18)
    for(let j=0;j<12;j++) m.hoop(bronze,[u,.112+j*.006,-.051],.053,.003,17)
    m.disc(nickel,[u,.241,-.051],.017,.071)
    m.disc(brass,[.179,.099,.067*k],.014,.09)
  }
  m.beam(black,[-.179,.288,-.063],[.133,.286,-.052],.027,.041,.004)
  m.rod(nickel,[.119,.069,-.076],[.119,.334,-.076],.016)
  m.rod(nickel,[-.192,.106,.063],[.06,.157,.063],.011)
  m.disc(black,[-.189,.141,.064],.037,.04)
  m.tube(black,[[.174,.135,.04],[.271,.039,.092],[.319,.013,.051],[.392,.029,-.251]],.007,6,19)
}

function counter(s:Stage,cafe:boolean,winter:boolean) {
  const x=cafe ? 10.298 : -10.298,z=22.483
  const g=group(s.fixed,x,0,z,PI),m=new Detail(),p=cafe ? iron(0x8f3f29) : green
  s.block(x,z,7.122,1.029)
  s.block(x,24.571,7.311,.979)
  m.block(walnut,[0,.503,0],[6.968,1.017,.841],.033)
  m.block(ivory,[0,1.043,0],[7.112,.096,.997],.019,.084)
  m.block(walnut,[0,1.638,-2.229],[7.185,3.273,.537])
  for(let i=-3;i<=3;i++) {
    panel(m,ash,walnut,[i*.964,.484,.414],.869,.819,.068)
    rosette(m,brass,[i*.964,.548,.441],.119)
    m.block(p,[i*.958,2.068,-1.941],[.892,1.743,.026])
    for(let j=-2;j<=2;j++) {
      const y=2.063+j*.329
      m.block(ash,[i*.958,y-.145,-1.81],[.935,.037,.314])
      for(let a=-1;a<=1;a++) {
        const u=i*.958+a*.281
        if(cafe) {
          m.disc(j===a ? trim : ivory,[u,y-.064,-1.802],.119,.126,14)
          m.hoop(brass,[u,y-.01,-1.802],.121,.006,14)
        } else {
          m.block(tone(ash,.74+.27*cos(i+j*a)),[u,y,-1.798],[.261,.264,.239],.007)
          m.block(brass,[u,y+.039,-1.667],[.164,.068,.024],.008)
          m.block(trim,[u,y+.037,-1.654],[.122,.046,.004])
          m.bead(bronze,[u,y-.063,-1.641],.029)
        }
      }
    }
  }
  for (const d of signs) {
    m.turn(p,[d*3.391,0,0],[[1.052,.118],[1.293,.104],[1.331,.057],[2.96,.064],[3.093,.136]],16)
    for(const y of [1.272,2.93]) m.disc(brass,[d*3.391,y,0],.097,.049)
    m.beam(walnut,[d*3.391,2.297,.013],[d*2.52,3.141,.013],.073)
    m.block(p,[d*3.391,3.086,-1.043],[.107,.186,2.278])
    for(const k of signs) bolt(m,brass,[d*3.391,3.384+k*.149,.092],.034)
  }
  m.block(p,[0,3.231,-.994],[7.328,.364,2.36],.038)
  m.block(walnut,[0,3.365,.103],[7.072,.668,.161],.023)
  surround(m,brass,[0,3.368,.179],6.712,.521,.063)
  sign(g,cafe ? winter ? 'COFFEE   •   HOT CHOCOLATE' : 'COFFEE   •   BREAKFAST' : 'POSTAL TELEGRAPH',6.709,.518,0,3.364,.187)
  m.at([.093,1.092,.284],[0,.1,0],()=>deskBell(m))
  if(cafe) {
    m.at([2.632,1.093,.071],[0,.21,0],()=>cashRegister(m))
    for(let i=0;i<3;i++) m.at([-2.762+i*.637,1.093,-.137],[0,.1,0],()=>coffeeUrn(m))
    for(let j=-4;j<=4;j++) {
      teacup(m,[.937+j*.213,1.092,-.17])
      if(j%2) m.at([1.246+j*.211,1.092,.151],[0,j*.247,0],()=>seltzer(m,0x416052))
    }
  } else {
    for(const d of signs) {
      m.at([d*1.53,1.093,-.006],[0,d*.23,0],()=>telegraph(m))
      m.at([d*2.59,1.093,.042],[0,d*.12,0],()=>lampShade(m))
      m.at([d*.67,1.091,-.122],[0,.18*d,0],()=>paperbacks(m,4))
      m.at([d*.722,1.095,.231],[-half,0,.12*d],()=>m.print(plates.ticket,[0,0,0],.349,.213))
    }
  }
  m.mount(g,cafe ? 'coffee counter' : 'Western telegrams')
  s.lightAt(x,2.83,22.816,0xffc479,11,5.7)
}

function baggage(s: Stage,winter:boolean) {
  const m=new Detail(),rand=random(349)
  for(const k of signs) {
    for(let i=0;i<4;i++) {
      const x=k*(20.5+.881*i),z=17.31+.226*sin(i)
      m.at([x,0,z],[0,i*.11*k,0],()=>{
        m.block(walnut,[0,.349,0],[.791,.664,.663],.024,.036)
        m.block(verdigris,[0,.679,0],[.793,.093,.672],.019)
        for(const d of signs) {
          m.block(ash,[d*.227,.379,0],[.061,.707,.689],.011)
          for(const y of [.072,.649]) m.block(brass,[d*.227,y,.351],[.076,.073,.018])
        }
        m.at([0,.729,0],[0,.13*i,0],()=>{
          if(!i) rug(m,winter ? 0x8c3541 : 0x44624a)
          else if(i===1) gladstone(m)
          else parcel(m,.617,.293,.423,winter)
        })
      })
    }
    s.block(21.81*k,17.451,3.746,1.213)
    contact(s.fixed,21.81*k,.009,17.449,5.022,1.521)
  }
  if(winter) {
    const x=-23.95,z=21.893
    const green=matte(0x344f30)
    m.turn(walnut,[x,0,z],[[0,.433],[.063,.472],[.637,.597],[.72,.609]],22)
    for(let j=0;j<12;j++) {
      const h=.637+j*.269,r=1.277-.092*j
      m.turn(tone(green,.79+.02*j),[x,h,z],[[0,r*.77],[.042,r],[.847,.03]],16)
      for(let i=0;i<22;i++) {
        const a=(i+j*.56)*tau/22
        const u=sin(a)*r,v=cos(a)*r
        m.at([x+u,h+.087*rand(),z+v],[.29*rand(),a,0],()=>{
          m.beam(green,[0,.416,-.387],[0,0,.053],.136,.143,.018)
          for(const d of signs) m.beam(green,[0,.277,-.162],[d*.211,-.06,.036],.073,.129)
          m.bead(i%4===0 ? lamp : i%3 ? brass : iron(0x9d362d),[0,0,.116],.063,10,5)
        })
      }
    }
    m.bead(brass,[x,4.48,z],.162,24,8)
    s.lightAt(x,2.06,z,0xffc883,9.6,5.8)
    s.block(x,z,3.047,3.067)
  }
  m.mount(s.fixed,'steamer trunks and holiday luggage')
}

function travellers(s:Stage,winter:boolean) {
  // The cold, nearly empty four o'clock platform and the Christmas
  // reunions at Union Station have different patterns of company.
  actor(s,'guest',3.113,6.017,[3.1,7.4],alternate(1.6,'reach'),{name:'A ticket buyer',color:'#5b514c',prop:'letter'})
  actor(s,'guest',-6.27,1.952,[-7.8,1.88],alternate(.73,'reach','idle'),
    {name:'A baggage porter',color:navy,fit:hat(s,'uniform',0x872c2a)})
  actor(s,'lady',-10.074,4.954,0,winter ? 'sitTalk' : 'read',
    {name:'The passenger on the end bench',color:'#803231',fit:hat(s,'cloche',0x693939)})
  actor(s,'guest',0,0,0,pace([14.006,.106],[23.667,.106],[23.121,-4.19],'listen',4.7,3.13),
    {name:'A platform inspector',color:'#342d32',fit:hat(s,'uniform',0x283239)})
  actor(s,'guest',11.798,23.489,[11.809,22.37],alternate(1.83,'reach','idle'),{name:'The coffee man',color:linen})
  actor(s,'lady',-11.767,23.481,PI,alternate(1.23,'reach','listen'),
    {name:'A telegraph clerk',color:'#777462'})
  actor(s,'guest',-11.741,21.538,[-11.76,23.49],'talk',{name:'A man wiring ahead',color:'#5e5a51',prop:'letter'})
  actor(s,'guest',0,0,0,pace([-16.999,16.224],[16.9,16.224],[10.54,22.48],'idle',3.51,19.4),
    {name:'A porter crossing the gallery',color:'#3c4451',fit:hat(s,'uniform',0x6a2831),prop:'suitcase'})
  actor(s,'lady',8.07,18.622,0,'read',{name:'A reader by the café',color:'#9d6e50'})
  actor(s,'guest',24.16,17.431,[-21.684,17.45],alternate(2.84,'reach','listen'),
    {name:'A porter checking trunk numbers',color:'#4b564e',fit:hat(s,'cloth',0x604531)})
  if(!winter) return
  actor(s,'lady',-10.508,6.229,[-10,4.91],alternate(5.7),
    {name:'A Chicago school friend',color:'#4b6355',fit:hat(s,'cloche',0x973e23),prop:'letter'})
  actor(s,'guest',-3.783,3.877,[-4.743,4.016],alternate(.421,'talk'),{name:'A student home from college',color:'#805e44',prop:'suitcase'})
  actor(s,'lady',-4.743,4.016,[-3.78,3.877],alternate(6.12,'reach'),
    {name:'His sister',color:'#a07669',fit:hat(s,'cloche',0x3b3136)})
  actor(s,'lady',6.003,2.169,[7,.56],alternate(4.942,'reach'),{name:'A girl buying postcards',color:'#5e4567'})
  actor(s,'guest',0,0,0,pace([11.628,5.49],[11.628,11.246],[-2,16.28],'talk',3.93,.37),
    {name:'A westbound traveller',color:'#493a31',prop:'suitcase'})
  actor(s,'guest',-17.912,21.372,[-20.796,22.416],'listen',{name:'An old acquaintance',color:'#695142'})
  actor(s,'lady',-18.506,22.82,[-17.9,21.4],alternate(4.29,'talk','reach'),{name:'A hostess waving goodbye',color:'#b68a6a'})
  actor(s,'guest',10.246,21.505,0,'drink',{name:'A student warming up',color:'#6b3538'})
}

export function arrivalHall(s:Stage,winter:boolean) {
  passages(s,winter)
  gallery(s,winter)
  for(const cafe of [false,true]) counter(s,cafe,winter)
  baggage(s,winter)
  s.company.push(()=>travellers(s,winter))
  if(winter) s.hideaway(24.306,22.961,PI)
  else s.hideaway(-24.314,11.063,0)
}
