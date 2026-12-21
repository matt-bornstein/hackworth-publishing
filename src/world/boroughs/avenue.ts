import * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { oval, sequence, signs, tau, type P } from '../../furniture/workshop'
import { cornerShop } from '../journeys/cornerShop'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, plane, random, spark, surface } from '../workshop'
import { cashRegister, deskBell, lampShade } from './counters'
import { crossStreets } from './crossStreets'
import { black, brass, Detail, glass, iron, lamp, matte, nickel, plates, sash, stain, trim } from './detail'
import { goods } from './displays'
import { fascia, shopfronts } from './shopfront'
import { cistern, skyline } from './skyline'
import { cover, hydrantHead, kioskTrim, pillarBox, shadeBrackets, standardBase, theatreMetal } from './streetMetal'

const { cos, sin, abs }=Math
const bronze=iron(0x423322), green=iron(0x203631), copper=iron(0x476361)
const marble=paint('alabaster',0xe2d0ae)
const width=8.24

function escape(m:Detail,stories:number) {
  for (let i=0;i<stories;i++) {
    const h=4.44+i*3.09
    for (const z of [.22,1.046]) m.block(green,[0,h,z],[5.63,.117,.105])
    for (const y of [.468,.99]) m.block(green,[0,h+y,1.046],[5.664,.057,.051])
    for (let j=-8;j<=8;j++) {
      m.block(green,[j*.344,h+.039,.632],[.062,.048,.846])
      m.block(green,[j*.344,h+.502,1.046],[.027,.984,.027])
    }
    for (const k of signs) {
      m.beam(green,[k*2.502,h-.697,.06],[k*2.502,h,1.067],.077)
      m.block(green,[k*2.774,h+.968,.624],[.056,.068,.864])
    }
    if (i===stories-1) break
    const d=i%2 ? -1 : 1
    for (const k of signs) {
      const z=.605+k*.336
      m.beam(green,[d*1.994,h,z],[-d*1.994,h+3.092,z],.097)
      m.beam(green,[d*1.994,h+.82,z],[-d*1.994,h+3.912,z],.047)
    }
    for (let j=0;j<13;j++) {
      const u=j/12, x=d*(1-2*u)*1.994
      m.block(green,[x,h+3.09*u,.611],[.236,.04,.711])
      if (!(j%2)) m.block(green,[x,h+3.09*u+.392,.966],[.031,.833,.032])
    }
  }
}

function limestone(m:Detail, p:Paint, x:number, y:number) {
  // Voussoirs, keystone, radiating iron fanlight and little apron consoles.
  for (let j=-6;j<=6;j++) m.at([x,y+.849,.135],[0,0,j*PI/13],()=>{
    m.block(p,[0,.813,0],[.203,j ? .184 : .314,j ? .204 : .31])
    if (j%2===0) m.block(bronze,[0,.358,.013],[.025,.716,.026])
  })
  for (const k of signs) {
    m.block(p,[x+k*.592,y-1.217,.134],[.173,.237,.219])
    m.block(p,[x+k*.592,y-1.333,.108],[.141,.123,.151])
  }
}

function story(g:T.Object3D,m:Detail,kind:number,n:number,late:boolean,near:boolean,corner:boolean) {
  const h=3.09*n+4.171
  const rand=random(kind*19838+n*107)
  const style=kind%4
  const stone=style===0 ? trim : matte([0xa99c8b,0xddc7aa,0xb79b7c,0xcbc6b6][style])
  const frame=kind%2 ? green : matte(0x493d34)
  const wall=[surface('stone'),surface('ivory',0xc0b8a7),surface('brick',0xd4c4b6),surface('gray')][style]
  box(g,wall,width-.03,h-4.064,9,0,(h+4.064)/2,-4.5)
  if (!corner) box(g,wall,width-.036,4.17,7.8,0,2.043,-5.1)
  for (const k of signs) {
    box(g,wall,.26,4.214,1.39,k*3.984,2.09,-.591)
    m.block(stone,[k*3.892,h*.5,.068],[.372,h,.292])
    for (const y of [3.999,h-.492]) m.block(stone,[k*3.89,y,.207],[.482,.373,.29])
    if (near && style!==2) {
      for (let y=4.354;y<h-.534;y+=.53) m.block(stone,[k*3.889,y,.182],[.491,.468,.156])
    } else {
      m.rod(copper,[k*3.732,.234,.192],[k*3.732,h,.192],.053)
    }
  }
  for (let i=0;i<n;i++) {
    const y=5.685+i*3.09
    if (style===0 || style===3) m.block(stone,[0,y-1.142,.136],[7.935,.117,.312])
    for (let j=-1;j<=1;j++) {
      const x=j*2.474
      const w=style===1 ? 1.591 : 1.439
      sash(g,[x,y,.049],w,1.981,late && rand()<.52,Math.floor(rand()*4))
      m.block(frame,[x,y,.069],[.057,2.018,.114])
      m.block(frame,[x,y+.327,.07],[w,.066,.1])
      for (const k of signs) {
        m.block(stone,[x+k*w/2,y,.113],[.107,2.124,.221])
        m.block(stone,[x,y+1.042*k,.108],[w+.346,.121,.232])
      }
      if (!near) continue
      m.block(frame,[x,y-.327,.066],[w,.039,.084])
      m.block(trim,[x,y-1.115,.171],[w+.369,.065,.311])
      if (i===n-1 && style===1) limestone(m,stone,x,y)
      else if (i>0 && (style===0 || style===2)) {
        m.block(stone,[x,y+1.145,.152],[w+.376,.063,.301])
        m.block(stone,[x,y+1.213,.171],[w+.479,.096,.399])
        m.block(stone,[x,y+1.042,.166],[.252,.274,.332])
      }
      if (style!==2 && i===0) {
        m.block(stone,[x,y-1.121,.352],[1.95,.182,.612])
        for (const k of signs) {
          m.block(bronze,[x+k*.886,y-.762,.345],[.058,.75,.052])
          m.block(bronze,[x+k*.886,y-.379,.323],[.074,.074,.617])
        }
        m.block(bronze,[x,y-.379,.623],[1.836,.071,.068])
        for (let r=-5;r<=5;r++) {
          const u=x+r*.173
          m.tube(bronze,[[u,y-1.052,.61],[u,y-.744,.69],[u,y-.373,.61]],.019,5)
        }
      }
      if (i<2) stain(g,[x,y-1.392,style<2 ? .043 : .026],w+.16,.633,'drip',.31)
    }
  }
  if (near && style===2) escape(m,n)
  for (const [dy,d] of [[-.58,.34],[-.43,.472],[-.146,.379],[.068,.612],[.257,.796]]) {
    m.block(stone,[0,h+dy,.155],[width-.008,.139,d])
  }
  for (let j=-10;j<=10;j++) m.block(stone,[j*.372,h-.079,.323],[.183,.282,.28])
  m.block(stone,[0,h+.631,.037],[width-.029,.788,.254])
  m.block(stone,[0,h+1.091,.04],[width-.014,.163,.374])
  if (kind%3===0) cistern(m,[1.95,h,-3.09],1.18)
  m.block(stone,[-2.071,h+.971,-4.83],[1.089,2.044,.859])
  m.block(bronze,[-2.071,h+2.014,-4.83],[1.279,.186,1.027])
}

function awning(m:Detail,p:Paint,kind:number) {
  const striped=kind!==0 && kind!==6
  for (let i=-10;i<=10;i++) {
    const color=striped && i%2 ? trim : p
    const x=.347*i
    // Bowed fabric, with a scalloped valance and a continuous gilt binding.
    for (const k of signs) {
      m.patch(color,7,9,(u,v)=>[x+(u-.5)*.347,2.866+v*.453+.028*sin(PI*u)+.094*sin(PI*v)+k*.007,
        1.393-1.252*v,.76+.24*sin(PI*u),u,v],false,k<0)
      m.patch(color,12,3,(u,v)=>[x+(u-.5)*.347,2.871+.028*sin(PI*u)-(1-v)*(.136+.144*sin(PI*u)),
        1.391+.015*sin(PI*u)+k*.006+.019*v*(1-v),.83+.17*v,u,v],false,k<0)
    }
    m.tube(brass,sequence(13,j=>[x+(j/12-.5)*.347,2.738-.116*sin(PI*j/12),1.399+.015*sin(PI*j/12)]),.009,6)
  }
  shadeBrackets(m)
  m.rod(bronze,[-3.649,2.829,1.364],[3.649,2.829,1.364],.023)
}

function display(g:T.Object3D,m:Detail,kind:number,p:Paint,late:boolean) {
  const jeweller=kind===0
  const rand=random(kind*222)
  const back=paint('batiste',[0x2d2427,0x323e3c,0x582936,0x5e3e2c,0x75351d,0x413326,0x354446,0x5a3922][kind])
  for (const k of signs) {
    const x=k*2.246
    m.block(p,[x,.282,-.422],[2.861,.493,1.273],.021)
    m.block(marble,[x,.566,-.454],[2.924,.104,1.341],.014)
    m.block(p,[x,2.639,-.423],[2.939,.119,1.239])
    m.block(tone(p,.71),[x,2.847,-.881],[2.846,.376,.327])
    m.block(p,[x,3.093,-.433],[2.923,.084,1.243])
    m.block(p,[k*3.661,1.611,-.412],[.13,3.209,1.42])
    m.block(p,[k*.845,1.611,-.447],[.117,3.217,1.28])
    for (const q of signs) {
      m.block(brass,[x+1.374*q,1.627,.225],[.063,2.112,.067])
      m.block(brass,[x,1.625+q*1.002,.22],[2.81,.036,.046])
      m.block(brass,[x+1.36*q,.286,.223],[.033,.286,.031])
      m.block(brass,[x,.286+q*.143,.223],[2.741,.03,.031])
    }
    m.panel(glass,[x,1.621,.19],2.736,2.012)
    if (kind===4 || kind===3) sash(g,[x,1.708,-1.035],2.942,2.342,late,k>0 ? 1 : 2)
    else m.patch(back,48,3,(u,v)=>{
      const pleat=cos(u*tau*12)
      return [x+(u-.5)*2.852,.586+2.31*v,-1.02+.083*pleat,.66+.29*pleat+.19*v,u,v]
    })
    for (let j=-2;j<=2;j++) {
      const u=x+j*.527
      m.panel(late ? lamp : trim,[u,2.882,.083],.492,.344)
      for (const d of signs) m.beam(bronze,[u-.252*d,2.684,.108],[u+.253*d,3.05,.108],.017)
    }
    if (jeweller) {
      for (let i=-3;i<=3;i++) {
        const u=x+.348*i, h=.227+.274*rand()
        m.rod(brass,[u,2.61,-.644],[u,2.61-h,-.644],.005)
        m.bead(lamp,[u,2.613-h,-.644],[.036,.072,.036])
      }
    }
    m.at([x,.619,-.362],[0,0,0],()=>goods(m,kind,k))
    contact(g,x,.621,-.378,2.74,1.074)
  }
}

function portal(g:T.Object3D,m:Detail,kind:number,p:Paint,late:boolean) {
  m.block(marble,[0,.078,-.438],[1.756,.094,1.276],.016)
  m.block(p,[0,1.609,-.636],[1.63,3.193,.267])
  for (const k of signs) {
    const x=k*.369
    sash(g,[x,1.591,-.48],.612,1.832,late,kind%3)
    m.block(brass,[x,1.571,-.463],[.024,1.834,.032])
    m.block(brass,[x,2.039,-.461],[.633,.031,.026])
    m.block(brass,[k*.052,1.316,-.452],[.038,2.492,.046])
    m.tube(brass,[[k*.153,1.426,-.434],[k*.18,1.323,-.364],[k*.18,1.062,-.367],[k*.153,1.014,-.433]],.018,8,8)
    m.block(tone(p,.71),[x,.427,-.481],[.556,.279,.059],.021)
    m.block(brass,[x,.218,-.445],[.697,.106,.019])
    m.turn(p,[k*.787,0,.172],[[.05,.122],[.223,.115],[.289,.077],[2.624,.077],[2.71,.12],[3.285,.124]],12)
    for (const y of [.096,.271,2.622,2.709,3.229]) m.disc(brass,[k*.787,y,.172],.119,.041,12)
  }
}

function theatre(s:Stage,g:T.Object3D,m:Detail) {
  const casing=iron(0x7b2023), gold=matte(0xd5a349)
  theatreMetal(g,m,casing)
  const bulbs=[new Detail(),new Detail(),new Detail()]
  const light=(at:P,i:number,r=.046)=>bulbs[Math.abs(i)%3].bead(lamp,at,r,12,7)
  for (const k of signs) {
    const x=k*2.873
    m.block(casing,[x,1.436,-.128],[1.574,2.789,.553],.061)
    m.block(brass,[x,1.428,.148],[1.415,2.224,.056],.017)
    m.print(k<0 ? plates.hour : plates.follies,[x,1.428,.186],1.316,2.102)
    m.panel(glass,[x,1.426,.206],1.347,2.131)
    for (let j=0;j<10;j++) for (const d of signs) light([x+d*.745,.384+j*.238,.211],j,.036)
    for (const i of signs) {
      const u=k*1.414+i*.389
      m.block(bronze,[u,1.387,-.639],[.78,2.786,.172])
      sash(g,[u,1.439,-.54],.636,1.943,true,0)
      m.block(brass,[u,1.213,-.48],[.725,.055,.063])
    }
  }
  s.block(width,-8.425,1.16,.806)
  // Curved brass ticket cage with a cut-out speaking grille.
  m.turn(casing,[0,0,-.151],[[0,.591],[.089,.611],[.13,.582],[1.006,.584],[1.041,.669]],24)
  for (const y of [.166,.874,1.036,2.197,2.348]) m.disc(brass,[0,y,-.151],.643,.035,26)
  m.turn(glass,[0,0,-.151],[[1.076,.584],[2.231,.584]],28,1,false)
  for (let i=-8;i<=8;i++) {
    const a=i*PI/16
    if (i) m.rod(brass,[.583*sin(a),1.067,.581*cos(a)-.148],[.583*sin(a),2.246,.581*cos(a)-.148],.009)
  }
  m.at([0,1.599,.452],[half,0,0],()=>m.hoop(brass,[0,0,0],.142,.019))
  m.at([-.212,1.052,-.183],[0,.111,0],()=>cashRegister(m))
  m.at([.282,1.048,-.163],[0,-.327,0],()=>lampShade(m))
  m.at([.186,1.054,.26],[0,0,0],()=>deskBell(m))
  for(let i=0;i<5;i++) m.at([-.201+.061*i,1.049+i*.002,.234],[-half,0,-.254+i*.143],()=>{
    m.print(plates.ticket,[0,0,0],.089,.172)
  })
  m.turn(casing,[0,0,-.151],[[2.193,.632],[2.291,.66],[2.521,.188],[2.68,.176]],22)
  for (const [y,h,p,r] of [[2.736,.19,gold,.22],[2.877,.141,casing,.26],[3.242,.647,bronze,.212],[3.631,.128,gold,.203]] as const) {
    m.block(p,[0,y,.724],[7.829,h,3.493],.016,r)
  }
  m.print(plates.show,[0,3.243,2.481],6.452,.565)
  for (const k of signs) m.at([k*3.921,3.233,.759],[0,half*k,0],()=>m.print(plates.show,[0,0,0],3.06,.49))
  for (let i=-21;i<=21;i++) {
    for (const y of [2.773,3.623]) light([i*.173,y,2.474],i+21)
    if (i%2===0) for (let j=0;j<5;j++) light([i*.173,2.629,2.333-.49*j],i+j+21,.063)
  }
  for (const k of signs) {
    m.block(gold,[k*3.54,3.216,2.486],[.093,.959,.074])
    m.beam(brass,[k*3.442,3.717,2.111],[k*3.442,5.883,.181],.04)
    m.at([k*3.579,6.077,.923],[0,-k*half,0],()=>{
      m.block(casing,[0,0,0],[1.071,5.516,.223],.038)
      for (const d of signs) m.at([0,0,.118*d],[0,d<0 ? PI : 0,0],()=>m.print(plates.theatre,[0,0,0],1.043,5.466))
    })
  }
  m.block(brass,[0,4.126,.352],[7.681,1.061,.379])
  m.print([8,1,8,1],[0,4.126,.552],7.51,.966)
  bulbs.forEach((b,i)=>{
    const mat=new T.MeshBasicMaterial({color:0xffca79})
    b.mount(g,'marquee chasers',{filament:mat})
    s.ticks.push(t=>{
      const a=s.late ? 2.08+1.29*cos(t*4.4+i*tau/3) : 1
      mat.color.setRGB(a*1.82,a*.961,a*.303)
    })
  })
  if (s.late) s.lightAt(width-.834,2.231,-6.641,0xffbe68,16,7.21)
}

function shop(s:Stage,g:T.Object3D,kind:number,near:boolean,corner=0) {
  const m=new Detail()
  const paintwork=[0x163b35,0x872321,0x553042,0x192f42,0x802620,0x343532,0x492b1b,0x27354b][kind]
  const p=paint('lacquer',paintwork)
  const stories=[5,4,3,5,3,4,5,4][kind]
  story(g,m,kind,stories,s.late,near,!!corner)
  if (kind===1 && near) theatre(s,g,m)
  else {
    m.block(p,[0,3.643,.066],[7.742,.852,.547])
    m.print([8,kind,8,1],[0,3.648,.349],7.398,.761)
    for (const y of [3.228,4.064]) m.block(brass,[0,y,.332],[7.578,.061,.052])
    if (corner) {
      fascia(m,p)
      awning(m,paint('batiste',paintwork),kind)
      cornerShop(s,g,corner,p)
    } else if (near) {
      fascia(m,p)
      display(g,m,kind,p,s.late)
      portal(g,m,kind,p,s.late)
      if (kind!==3 && kind!==5) awning(m,paint('batiste',paintwork),kind)
    } else {
      for (const k of [-1,0,1]) sash(g,[k*2.527,1.663,.091],2.353,2.772,s.late,abs(k))
      m.block(p,[0,1.535,-.152],[7.71,3.19,.393])
    }
  }
  m.mount(g,'frontage')
}

function lamps(s:Stage) {
  const m=new Detail(), places:P[]=[]
  standardBase(m)
  m.turn(green,[0,0,0],[
    [0,.244],[.078,.241],[.091,.216],[.176,.212],[.235,.178],[.542,.176],
    [.662,.139],[.749,.158],[.781,.129],[.933,.117],[1.12,.083],[3.684,.067],
    [3.704,.099],[3.784,.117],[3.852,.115],[3.916,.078],[4.216,.047],
  ],16)
  m.bead(brass,[0,4.231,0],[.069,.113,.069])
  for (let i=0;i<10;i++) {
    const a=tau*i/10
    m.rod(green,[.111*sin(a),.826,.111*cos(a)],[.073*sin(a),1.452,.073*cos(a)],.014,.008,5)
  }
  for (const k of signs) {
    m.tube(green,[[0,3.286,0],[k*.193,3.559,0],[k*.568,3.765,0],[k*.756,3.711,0],[k*.834,3.554,0]],.039,8,12)
    m.tube(green,[[0,3.616,0],[k*.229,3.758,0],[k*.419,3.6,0],[k*.387,3.461,0],[k*.248,3.45,0],[k*.242,3.515,0]],.021,6,14)
    m.turn(green,[k*.831,3.289,0],[[0,.238],[.036,.246],[.094,.164],[.15,.096],[.202,.067],[.289,.046]],14)
    m.turn(s.late ? lamp : matte(0xe0d9c8),[k*.831,2.83,0],[[0,.047],[.071,.084],[.124,.128],[.244,.186],[.358,.187],[.462,.123]],16)
  }
  for (const k of signs) for (let i=-3;i<=3;i++) {
    const x=11.82*i+(k<0 ? -4.095 : 2.713),z=k*4.648
    if (s.id==='october' && k<0 && i===1) {
      s.block(7.44,-5.013,.856,.878)
      continue
    }
    places.push([x,.041,z])
    s.block(x,z,.486,.486)
    contact(s.fixed,x,.048,z,.989,.918)
    if (s.late && abs(x)<7) {
      for (const d of signs) spark(s.fixed,x+d*.83,3.141,z,0xffac51,1.883,.27)
      if (k<0) s.practical('Fifth Avenue streetlight', {
        at: [x+.831,3.141,z], aim: [0,.37,-5.88], color: 0xffcb85, intensity: 37, range: 10, near: .34,
      })
      else s.lightAt(x-.831,3.141,z,0xffbc6c,12,6)
    }
  }
  m.mount(s.fixed,'Fifth Avenue standards',{},places)
}

function streetFurniture(s:Stage,m:Detail) {
  const red=iron(0x92271d)
  for (const [x,z] of [[-6.79,-4.679],[9.356,-4.59],[4.168,4.68],[-17.966,4.746]]) {
    m.at([x,.041,z],[0,.33,0],()=>{
      hydrantHead(m,red)
      m.turn(red,[0,0,0],[[0,.169],[.064,.17],[.121,.127],[.41,.12],[.518,.163],[.553,.161],
        [.672,.128],[.725,.156],[.748,.15],[.834,.081],[.851,.014]],14)
      m.disc(brass,[0,.858,0],.052,.066,6)
      for (const k of signs) {
        m.at([k*.151,.58,0],[0,0,half],()=>{
          m.disc(red,[0,0,0],.083,.109,12)
          m.disc(nickel,[0,-.052*k,0],.066,.019,10)
          m.disc(red,[0,-.083*k,0],.046,.069,6)
        })
      }
    })
    contact(s.fixed,x,.048,z,.846,.828)
    s.block(x,z,.32,.32)
  }
  // Enamel street blades and a bowed-roof kerbside letter box.
  m.block(green,[-4.091,2.59,-4.53],[1.326,.309,.074],.012)
  m.print(plates.fifth,[-4.091,2.59,-4.487],1.279,.271)
  m.at([-4.091,2.959,-4.653],[0,half,0],()=>{
    m.block(green,[0,0,0],[1.139,.321,.074],.014)
    for (const k of signs) m.at([0,0,.042*k],[0,k>0 ? 0 : PI,0],()=>m.print(plates.cross,[0,0,0],1.093,.287))
  })
  m.at([12.4,0,-4.892],[0,-.47,0],()=>{
    pillarBox(m)
    m.block(green,[0,.692,0],[.682,.862,.487],.033)
    m.at([0,1.098,0],[0,0,half],()=>m.disc(green,[0,0,0],.248,.676,16))
    m.block(black,[0,1.054,.248],[.47,.065,.026])
    m.block(brass,[0,.785,.248],[.244,.161,.031])
    for(const k of signs) m.block(green,[k*.264,.187,0],[.061,.289,.368])
  })
  s.block(12.4,-4.892,.716,.689)
}

function kiosk(s:Stage,m:Detail) {
  // Town Tattle, the Tribune and the picture magazines spill out onto a
  // vendor's tilted rack. Leave both pedestrian lanes clear.
  m.at([-10.267,.054,-5.102],[0,.269,0],()=>{
    kioskTrim(m)
    m.block(green,[0,.416,0],[2.199,.821,.768],.031)
    m.block(brass,[0,.81,0],[2.296,.062,.8])
    for (const k of signs) m.block(green,[k*1.056,1.201,-.312],[.091,2.402,.085])
    m.mould(green,[0,2.263,0],[[0,oval(2.694,1.262,.107,2)],[.182,oval(2.231,.894,.079,2)],[.364,oval(1.496,.472,.067,2)]])
    m.block(green,[0,2.188,.318],[2.261,.35,.163])
    m.print([8,5,8,1],[0,2.187,.403],2.184,.291)
    for (let i=0;i<6;i++) {
      const x=.337*(i-2.5)
      m.block(trim,[x,.895+.026*(i%3),.161],[.281,.146+.052*(i%3),.387])
      m.at([x,.976+.052*(i%3),.161],[-half,0,0],()=>m.print(i%2 ? plates.tattle : plates.paper,[0,0,0],.28,.37))
      for (let j=0;j<2;j++) {
        const cover=[plates.paper,plates.tattle,plates.follies,plates.hour,plates.advert][(i+2*j)%5]
        m.at([x,1.226+.435*j,-.174],[-.227,0,0],()=>{
          m.block(trim,[0,0,0],[.302,.428,.058])
          m.print(cover,[0,0,.033],.298,.427)
        })
      }
    }
  })
  s.block(-10.267,-5.102,2.341,1.252)
  contact(s.fixed,-10.267,.044,-5.102,3.763,1.767)
}

function street(s:Stage) {
  s.bounds=[-54.1,54.1,-36.15,36.15]
  const g=s.fixed, m=new Detail(), rand=random(820)
  plane(g,surface('pavement'),201,207,0,-.027,0,true)
  plane(g,surface('street',0xd4c8bb,s.late ? .41 : .64),165,8.65,0,0,0,true)
  for(const k of signs) {
    box(g,surface('pavement'),76.21,.144,4.19,0,-.026,6.38*k)
    plane(g,surface('pavers',0x837b75),76.21,.43,0,.008,4.088*k,true)
    for(let i=-25;i<=25;i++) {
      const x=i*1.439
      m.block(tone(trim,.48+.22*rand()),[x,.022,4.366*k],[1.43,.091,.216],.007)
      m.block(matte(0x68635d),[x-.724,.0475,6.451*k],[.014,.002,3.976])
      if (rand()<.16) stain(g,[x,.011,3.824*k],3.394,.736,'oil',.56)
    }
    for(let i=-3;i<=3;i++) {
      const x=i*8.26 + k*.238
      stain(g,[x,.004,1.943*k],8.268,3.183,'ruts',.129)
      m.block(black,[x,.013,4.119*k],[.666,.014,.284])
      for (let n=-5;n<=5;n++) m.block(iron(0x524a44),[x+.058*n,.023,4.119*k],[.035,.02,.271])
    }
    for (let i=0;i<12;i++) {
      const x=rand()*35-17.5,z=k*(4.47+rand()*3.367)
      m.at([x,.05,z],[-half,.012,rand()*PI],()=>m.print(i%2 ? plates.bill : plates.paper,[0,0,0],.111,.179))
    }
  }
  if (s.id==='october') {
    for (let i=0;i<562;i++) {
      const x=-6+rand()*22, z=-4.638+rand()**2*2.74-rand()*1.11
      const p=matte([0xcc741d,0xa85d26,0x753e21,0xc79343][i%4])
      m.at([x,z < -4.292 ? .072 : .02,z],[0,rand()*PI,0],()=>{
        m.patch(p,2,3,(u,v)=>[(u-.5)*.087*sin(PI*v),.029*(u-.5)**2,v*.103],false,true)
      })
    }
  }
  for(const x of [-15.881,-2.461,14.116]) {
    m.disc(iron(0x665e52),[x,.004,.22],.373,.014,32)
    m.hoop(iron(0x463e37),[x,.011,.22],.348,.011,28,5)
    cover(m,x)
  }
  lamps(s)
  streetFurniture(s,m)
  kiosk(s,m)
  m.mount(g,'the kerb')
}

export function fifthAvenue(s:Stage) {
  street(s)
  crossStreets(s)
  for(const k of signs) {
    const row=group(s.fixed,0,0,-8.541*k,k>0 ? 0 : PI)
    const shops=k>0 ? [6,4,5,3,0,1,2,6,7] : [7,2,5,6,4,7,3,2,4]
    shopfronts(row,shops,width)
    shops.forEach((kind,i)=>shop(s,group(row,(i-4)*width),kind,abs(i-4)<4,i===8 ? k : 0))
    skyline(group(s.fixed,0,0,0,half*k),-61,s.late,1.16)
  }
  if (s.late) s.lightAt(-1.893,2.29,-8.273,0xffd18c,7.3,4.31)
  else s.practical('Shop window', {
    at: [-1.893,2.29,-8.273], aim: [.1,.49,-5.7], color: 0xffd8a1, intensity: 17, range: 7,
  })
}
