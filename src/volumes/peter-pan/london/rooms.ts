import * as T from 'three'
import { armchair, chair, chandelier, clock, table } from '../../../furniture'
import { brass, ebony, gilt, mahogany, paint, silver, tone } from '../../../furniture/finishes'
import { garland, leaf, rosette } from '../../../furniture/ornament'
import { pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { flowers } from '../../../world/garden'
import { bentwoodRack, consoleTable, floor, mounted } from '../../../world/interiors/collections/shop'
import { foldingFan } from '../../../world/interiors/collections/wardrobe'
import { commode, envelope, hat, place } from '../../../world/interiors/curios'
import { shoes } from '../../../world/interiors/heirlooms/bench'
import { cloche, dresser, urn } from '../../../world/interiors/heirlooms/pantry'
import { citrus, setting, teaThings } from '../../../world/interiors/service'
import { field, mirror } from '../../../world/interiors/studio'
import type { Rect, Stage } from '../../../world/stage'
import { box, group, half, put, random, spark, surface } from '../../../world/workshop'
import type { Visit } from '../story'
import { ash, bronze, build, enamel, frame, gas, iron, linen, marble, oak, origin,
  putty, station, stone, stucco } from './atelier'

const { abs, cos, sin } = Math

/** Boards terminate in alternating bays, with the worn line of brads set
 * twice through each end. The subfloor supports the observer at the joints. */
export function boards(g:T.Group,[l,r,b,f]:Rect,y=0) {
  const rng=random((l*1091+r*8831+b*1743)|0)
  const rows=Math.ceil((f-b)/.197), dz=(f-b)/rows
  build(g,'Tallow and beeswax · tongue and groove',m=>{
    m.block(tone(oak,.49),[(l+r)/2,y-.07,(f+b)/2],[r-l,.117,f-b])
    for (let j=0;j<rows;j++) {
      let x=l
      while (x<r-.01) {
        const end=Math.min(r,x+(x===l ? 1+j%3 : 2.35)+rng()*.69)
        const z=b+dz*(.5+j)
        m.block(tone(ash,.69+.37*rng()),[(x+end)/2,y-.013,z],[end-x-.002,.026,dz-.002],.0019)
        if (end-x>.12) for (const k of signs) {
          m.disc(iron,[x+.031,y,z+.058*k],.0032,.0014,6)
          m.disc(iron,[end-.029,y,z+.058*k],.0032,.0014,6)
        }
        x=end
      }
    }
  })
}

/** Facing into the room. The recesses are shadowed individually, with a
 * second bolection round each field and a polished edge at chair height. */
export function dado(m:Workshop, width:number, color=0x787349) {
  const n=Math.max(1,Math.round(width/.653)), w=width/n, p=enamel(color)
  m.block(p,[0,.494,0],[width,.986,.051])
  m.block(tone(p,.72),[0,.08,.034],[width,.158,.069],.009)
  m.block(tone(p,1.18),[0,.976,.037],[width,.071,.089],.009)
  for (const y of [.14,.923,1.004]) m.rod(ash,[-width/2,y,.07],[width/2,y,.07],.014)
  for (let i=0;i<n;i++) {
    const x=w*(i+.5)-width/2
    field(m,tone(p,.82),p,[x,.534,.031],w-.116,.586,.038)
  }
}

/** A suspended milk-glass shade. The point is in the glass, below the
 * reflector; all small-room lamps share this same offset. */
export function pendant(s:Stage,x:number,z:number,ceiling:number,y:number,watt:number) {
  const g=group(s.fixed,x,y,z)
  build(g,'Opaline schoolhouse shade and twisted flex',m=>{
    m.tube(oak,sequence(39,i=>[0,.121+(ceiling-y-.121)*i/38,0]),.008,9,0,false,.097)
    m.turn(brass,[0,ceiling-y,0],[[-.076,.019],[-.06,.047],[-.017,.059],[0,.098]],21)
    m.turn(bronze,origin,[[.069,.127],[.113,.081],[.122,.051],[.176,.042],[.184,.019]],24)
    m.turn(gas,origin,[[-.162,0],[-.157,.083],[-.128,.132],[-.059,.152],[.011,.154],
      [.062,.125],[.083,.092]],24)
    m.hoop(brass,[0,.052,0],.137,.009,28)
    radial(8,a=>m.tube(brass,[[.086*sin(a),.111,.086*cos(a)],[.157*sin(a),-.023,.157*cos(a)],
      [.148*sin(a),-.088,.148*cos(a)],[.088*sin(a),-.149,.088*cos(a)]],.004,6,9))
  })
  s.lightAt(x,y,z,0xffcf91,watt,6).name = 'Milk-glass pendant'
  spark(g,0,-.089,0,0xffce7d,.697,.153)
}

function staircase(s:Stage) {
  const shaft=station(s.fixed,'The stair up to the nursery',1.837,-8.443)
  s.block(1.837,-10.403,1.346,4.179)
  build(shaft,'Twenty treads, hemmed runner and brass rods',m=>{
    for (let j=0;j<20;j++) {
      const y=(j+1)*.165, z=-j*.202
      m.block(oak,[0,y-.013,z],[1.173,.025,.248],.005)
      m.block(putty,[0,y-.097,z+.088],[1.126,.174,.024],.003)
      m.block(ash,[0,y-.084,z-.056],[1.128,.107,.174],.005)
      const red=paint('damask',0x8e3e34)
      m.block(red,[0,y+.004,z],[.743,.009,.239],.003)
      m.block(red,[0,y-.079,z+.111],[.743,.166,.012])
      m.rod(brass,[-.417,y+.014,z-.077],[.417,y+.014,z-.077],.008)
      for (const k of signs) {
        m.block(tone(red,1.65),[.32*k,y+.01,z],[.012,.004,.224])
        m.bead(gilt,[k*.416,y+.014,z-.077],.017)
      }
    }
    m.rod(oak,[-.556,.198,-.026],[-.556,3.296,-3.821],.076)
    m.rod(mahogany,[-.556,1.202,-.026],[-.556,4.304,-3.821],.054,.054,18)
    m.block(putty,[0,3.262,-4.064],[1.16,.078,.326])
    m.block(stucco,[0,1.09,-3.764],[1.126,2.183,.283])
  })
  build(shaft,'Turned newels of the stair',m=>{
    m.turn(oak,origin,[[0,.031],[.09,.031],[.113,.02],[.172,.032],[.215,.032],
      [.263,.019],[.691,.016],[.748,.03],[.807,.035],[.839,.021],[.867,.034],[.99,.034]],14)
  },sequence(20,i=>frame(-.552,.189+.165*i,-.041-.202*i)))
}

function hob(s:Stage,x:number,z:number,yaw:number) {
  const g=station(s.fixed,'Tiled hob · coal, bellows and brass fender',x,z,yaw)
  s.block(x+.227*sin(yaw),z, .647,1.682)
  build(g,'Bottle-green tiles and faïence corbels',m=>{
    m.block(marble,[0,.042,.228],[1.58,.084,.555],.009)
    m.block(iron,[0,.532,.095],[1.244,.927,.137])
    m.block(stone,[0,1.114,.151],[1.417,.291,.313],.017)
    m.block(marble,[0,1.259,.174],[1.551,.068,.364],.008)
    garland(m,[0,1.097,.314],.82,brass)
    for (const k of signs) {
      m.block(marble,[k*.671,.538,.117],[.133,.972,.26],.012)
      rosette(m,[k*.581,1.129,.307],.079,bronze)
      for (let j=0;j<7;j++) {
        const y=.154+j*.125
        m.block(enamel(0x244e47),[k*.514,y,.178],[.163,.121,.08],.008)
        m.at([k*.514,y,.213],[0,0,pi/2*(j%2)],()=>leaf(m,gilt,[0,-.04,0],.082,.029))
      }
      m.turn(brass,[.396*k,0,.348],[[.091,.037],[.113,.043],[.164,.019],[.297,.017],
        [.316,.028],[.329,.02],[.373,.024],[.411,0]],16)
    }
    for (let i=-6;i<=6;i++) m.rod(iron,[i*.056,.119,.219],[i*.056,.095,.36],.013)
    for (const y of [.152,.214,.279]) m.rod(iron,[-.392,y,.349],[.392,y,.349],.012)
    for (let i=0;i<24;i++) {
      const u=.603*((i*.477)%1-.5)
      m.at([u,.112+.137*(1-Math.abs(3*u))*(.61+.39*cos(i*2)),.277+.044*sin(i)],
        [i,.352*i,.57*i],()=>m.block(ebony,origin,[.091,.087,.106],.017))
    }
  })
  put(g,clock(),0,1.297,.151).scale.setScalar(.68)
}

/** The cook has stopped stirring to take Nana upstairs. The thin tide
 * mark runs around the bowl *above* the batter; one raisin has escaped. */
function pudding(m:Workshop) {
  consoleTable(m,1.076,.592,.821)
  const cream=enamel(0xe2d6ae)
  m.turn(cream,[0,.821,0],[[0,.074],[.017,.083],[.06,.128],[.151,.192],[.182,.196],
    [.188,.21],[.211,.205],[.214,.185],[.167,.177],[.067,.097]],42)
  for (let j=0;j<3;j++) m.hoop(enamel(0x326679),[0,1.019-.012*j,0],.205-.007*j,.0027,38)
  m.disc(ash,[0,.934,0],.148,.014,33)
  const rng=random(157)
  for (let j=0;j<68;j++) {
    const a=j*2.4, r=.139*Math.sqrt(rng())
    m.bead(enamel(j%5?0x572f26:0xdf8a36),[r*sin(a),.94+rng()*.008,r*cos(a)],
      [.009,.007,.011],8)
  }
  m.tube(ash,[[.052,.929,.036],[.13,1.04,.074],[.249,1.181,.126]],.013,11,9)
  m.turn(cream,[-.349,.823,.021],[[0,.046],[.053,.087],[.067,.089],[.071,.08],[.044,.055]],25)
  m.disc(enamel(0x241511),[-.349,.881,.021],.073,.023)
  m.bead(enamel(0x532516),[-.217,.832,.183],[.009,.007,.011],12)
  m.block(paint('batiste',0xe9e4ce),[.363,.836,-.009],[.189,.029,.379],.009)
}

function fourteen(s:Stage,v:Visit) {
  const hall=station(s.fixed,'No. 14 · the passage and the little drawing room')
  boards(hall,[-6,2.8,-12.7,-7])
  staircase(s)
  build(hall,'Panelled passage · blue-green distemper',m=>{
    for (const [z,d] of [[-8.4,2.536],[-11.977,1.281]]) {
      m.block(stucco,[-1.329,1.591,z],[.127,3.182,d])
      for (const k of signs) m.at([-1.329+k*.078,0,z],[0,k*half,0],()=>dado(m,d,0x54706a))
      s.block(-1.329,z,.366,d)
    }
    m.block(stucco,[-1.329,2.799,-10.497],[.136,.762,1.726])
    for (const z of [-9.662,-11.338]) m.block(putty,[-1.329,1.194,z],[.184,2.423,.111],.006)
    m.block(putty,[-1.329,2.431,-10.497],[.241,.122,1.86],.007)
    m.at([-5.808,0,-9.878],[0,half,0],()=>dado(m,5.218,0x566362))
  })
  box(hall,surface('rug',0xcdb29b),3.104,.009,3.293,-3.627,.0046,-9.772)
  hob(s,-5.771,-9.79,half)
  floor(s,'A scarf left on the bentwood rack',2.113,-7.649,.719,.705,pi,bentwoodRack)
  floor(s,'Small laced shoes in the passage',-.891,-8.816,.401,.383,.268,m=>shoes(m,origin,false))
  if (s.late) floor(s,'Christmas puddings by the kitchen door',-2.031,-11.658,1.098,.643,half,pudding)
  const tableTop=place(s,-3.418,-9.72,1.493,.875,.06)
  put(tableTop,table('tea'),0,.01,0)
  mounted(s,'Tea in blue willow and a seal gone cold',[-3.418,.491,-9.72],.06,m=>{
    teaThings(m,true)
    envelope(m,[-.491,.001,.013],-.427)
    if (v.beat==='cab') foldingFan(m,[.406,.012,.136])
  })
  const easy=place(s,-3.463,-11.474,1.24,1.083,.114)
  put(easy,armchair(),0,0,0)
  const cabinet=floor(s,'Six drawers and the morning post',-3.364,-7.767,1.651,.737,pi,m=>{
    commode(m,1.57,false)
    for (let i=0;i<3;i++) envelope(m,[.467-.039*i,.877+.006*i,.006],.149*i)
    hat(m,[-.378,.876,-.012],true)
  })
  flowers(cabinet,.092,.877,-.091,v.beat==='flower'?0xf8a6aa:0xe7d5b6)
  mounted(s,'A narrow pier glass in the hall',[-1.25,1.686,-8.537],half,m=>mirror(m,origin,.62,.883))
  pendant(s,-.087,-9.865,3.159,2.726,s.late?18:7)
}

function drapedTable(m:Workshop) {
  // A hem cut on the bias: longer over the corners, short along the
  // seated edges. A shallow ripple becomes a real pleat below the rim.
  const hem=(u:number,v:number):P=>{
    const a=tau*u, r=(abs(sin(a))**8+abs(cos(a))**8)**(-1/8)
    const fold=(.021*cos(41*a)+.014*sin(34*a+v))*v
    return [(.701+fold)*sin(a)*r,.775-v*(.173+.192*sin(2*a)**4), (1.4+fold)*cos(a)*r]
  }
  const shape=sequence(216,i=>hem(i/216,0))
  m.face(linen,[0,.775,0],shape.map(([x,,z])=>[x,z]))
  m.patch(linen,216,12,(u,v)=>[...hem(u,v),1-.18*v,7.62*u,.26*v],true,true)
  for (const v of [.891,.956,1]) m.tube(v===1?linen:brass,sequence(216,i=>hem(i/216,v)),.002,4,0,true)
}

function goblet(m:Workshop,p:P) {
  m.turn(paint('glass',0xe5efec),p,[[0,.041],[.006,.041],[.012,.016],[.03,.005],[.085,.004],
    [.091,.014],[.106,.036],[.135,.047],[.178,.04],[.179,.039],[.146,.044],[.111,.034],[.099,.011]],24)
  m.turn(enamel(0x6a1729),p,[[.103,.017],[.114,.035],[.137,.044]],22)
  m.hoop(gilt,[p[0],p[1]+.178,p[2]],.041,.0009,24)
  radial(14,a=>m.rod(silver,[p[0]+.014*sin(a),p[1]+.092,p[2]+.014*cos(a)],
    [p[0]+.046*sin(a),p[1]+.137,p[2]+.046*cos(a)],.0009))
}

function dinner(s:Stage) {
  const g=place(s,-3.35,10.8,1.431,2.821,0)
  put(g,table('dining'),0,0,0,half).scale.set(2.8/3.1,1,1.4/1.2)
  build(g,'Dinner at 27 · draped linen and gold selvedge',drapedTable)
  const seats:P[]=[[-3.35,12.6,pi]]
  for (const k of signs) for (const z of [9.95,10.8,11.65]) seats.push([-3.35+1.1*k,z,-k*half])
  for (const [i,[x,z,yaw]] of seats.entries()) {
    const spot=place(s,x,z,.536,.561,yaw)
    put(spot,chair(),0,.01,0)
    if (!s.late) continue
    const d=.612
    mounted(s,`Dinner at 27 · place ${i+1}`,[x+d*sin(yaw),.775,z+d*cos(yaw)],yaw+pi,m=>{
      setting(m,i%4===0?'greens':'supper')
      goblet(m,[.157,0,-.211])
    })
  }
  if (s.late) {
    flowers(g,0,.775,0,0xb62e43)
    mounted(s,'The silver domes before dessert',[-3.35,.775,10.8],0,m=>{
      cloche(m,[.01,0,-.716])
      citrus(m,[.01,0,.646])
    })
  } else {
    mounted(s,'Breakfast before school',[-3.35,.775,10.8],half,m=>teaThings(m,false))
    flowers(g,0,.775,.969,0xffba9b)
  }
}

/** The paired branches in the uncurtained window are visible from the
 * nursery too. Keep the middle clear for a view in to the hostess. */
function sideLights(s:Stage) {
  const x=-3.297, z=7.951
  floor(s,'The west-window serving table',x,z,3.114,.596,pi,m=>consoleTable(m,3.073,.569,.771))
  build(s.fixed,'Silver branches · dinner at 27',m=>{
    m.turn(silver,origin,[[0,.096],[.037,.109],[.071,.057],[.123,.033],
      [.287,.021],[.344,.057],[.4,.032]],24)
    for (let j=-1;j<=1;j++) {
      m.tube(silver,[[0,.302,0],[.079*j,.323,.011*j],[.184*j,.377,0],
        [.196*j,.444,0]],.012,9,16)
      m.turn(silver,[.196*j,.419,0],[[0,.024],[.007,.063],[.016,.064],[.029,.026],
        [.068,.026]],18)
      m.disc(linen,[.196*j,.575,0],.019,.226,16)
      m.rod(ebony,[.196*j,.687,0],[.196*j,.704,0],.002)
      if (s.late) m.turn(gas,[.196*j,.69,0],[[0,.008],[.017,.019],[.054,.006],[.073,0]],12)
    }
  },signs.map(k=>frame(x+.747*k,.771,z)))
  if (s.late) for (const k of signs) {
    s.lightAt(x+.747*k,1.491,z,0xffb462,2.31,3.91).name='The candles visible from No. 14'
    spark(s.fixed,x+.747*k,1.491,z,0xffba78,.461,.27)
  }
}

function twentySeven(s:Stage) {
  const g=station(s.fixed,'No. 27 · dining-room and service door')
  boards(g,[-6,2.8,7,14.86])
  build(g,'Rose-coloured saloon · frieze and French polish',m=>{
    m.at([2.519,0,10.949],[0,-half,0],()=>dado(m,7.314,0x6c4433))
    m.at([-3.283,0,14.545],[0,pi,0],()=>dado(m,4.768,0x6c4433))
    for (const k of signs) {
      m.at([-1.6,0,10.926+3.612*k],[0,k>0?pi:0,0],()=>m.block(oak,[0,3.064,0],[8.31,.126,.16],.017))
      m.at([-1.6+4.083*k,0,10.927],[0,-k*half,0],()=>{
        m.block(mahogany,[0,3.069,0],[7.23,.139,.166],.017)
        m.block(gilt,[0,2.987,0],[7.191,.031,.151],.006)
        m.block(enamel(0x723330),[0,2.83,0],[7.195,.314,.012])
        for (let i=-4;i<=4;i++) garland(m,[i*.77,2.802,.014],.684,gilt)
      })
    }
  })
  box(g,surface('rug',0xd2bfaf),3.96,.009,4.74,-3.35,.0046,10.8)
  dinner(s)
  sideLights(s)
  floor(s,'The hostess’s china · blue transfer and gilt',-3.673,14.162,1.81,.614,pi,dresser)
  floor(s,'Silver on the sideboard · covered dishes',2.027,11.758,2.076,.728,-half,m=>{
    commode(m,1.977)
    m.at([-.541,.876,0],origin,()=>urn(m,0))
    citrus(m,[0,.876,0])
    cloche(m,[.541,.876,0])
  })
  mounted(s,'Carved mirror over the silver',[2.491,1.991,11.688],-half,m=>mirror(m,origin,1.131,.826,true))
  floor(s,'Guest book and folded ivory fan',2.079,9.169,1.021,.593,-half,m=>{
    consoleTable(m,.982,.531,.819)
    foldingFan(m,[0,.83,.153])
    envelope(m,[-.315,.823,-.074],.19)
  })
  floor(s,'The guests’ mufflers and cane',1.925,13.908,.766,.776,-half,bentwoodRack)
  const scale=.87
  put(g,chandelier(),-3.35,3.154,10.8).scale.setScalar(scale)
  s.lightAt(-3.35+.638*scale,3.154-.46*scale,10.8,0xffc885,s.late?25:10,6.83).name='The dinner chandelier'
}

export function houses(s:Stage,v:Visit) {
  fourteen(s,v)
  twentySeven(s)
}
