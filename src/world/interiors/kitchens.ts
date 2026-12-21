import type * as T from 'three'
import { brass, bronze, ebony, gilt, ivory, marble, silver, tone, walnut, type Paint } from '../../furniture/finishes'
import { front, oval, signs, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { half, random } from '../workshop'
import { place } from './curios'
import { buttHinge, cabinetPull, panel } from './joinery'
import { run } from './relief'
import { bottleGlass, chicken, citrus, lemon, plate, tumblerGlass } from './service'
import { copper, craft, enamel, fabric, field, flat, iron, print } from './studio'

const { cos, sin }=Math
const white=enamel(0xf1ecda)
const black=enamel(0x192825)

function towel(m:Workshop,p:P) {
  m.at(p,[0,0,0],()=>{
    const surface=(u:number,v:number):P=>[(u-.5)*.289,
      v<.3 ? 0 : -.422*(v-.3)+.009*sin(u*32+v*7)*v,
      v<.3 ? v-.29 : .014+.014*sin(u*22.9+1.7*v)+.009*v]
    m.patch(fabric(0xf4eddd),21,20,(u,v)=>[...surface(u,v),1-.18*v,u*.87,v],false,true)
    for (const t of [.835,.879,.939]) m.tube(fabric(0xb75c42),
      Array.from({length:22},(_,i)=>surface(i/21,t)),t===.879 ? .006 : .0027,5)
  })
}

function saucepan(m:Workshop,p:P,r:number) {
  const h=.77*r
  m.at(p,[0,0,0],()=>{
    m.turn(copper,[0,0,0],[[0,r-.026],[.004,r-.012],[.012,r],[h-.006,r],[h,r+.005],[h+.003,r],[h-.005,r-.005]],22)
    m.turn(silver,[0,0,0],[[h-.005,r-.004],[.017,r-.006],[.007,r-.024]],20)
    m.hoop(brass,[0,h,0],r,.004,24)
    m.rod(iron,[0,h*.7,r-.012],[0,h*1.154,r+.128],.014,.012)
    m.rod(ebony,[0,h*1.154,r+.101],[0,h*1.43,r+.263],.023,.019)
    m.hoop(iron,[0,h*1.45,r+.274],.018,.005,12)
    for(const k of signs) m.bead(gilt,[.027*k,h*.624,r-.003],.006,6)
  })
}

function kettle(m:Workshop) {
  m.turn(copper,[0,0,0],[[0,.111],[.022,.131],[.062,.142],[.118,.132],[.17,.105],[.187,.076]],32)
  m.turn(bronze,[0,0,0],[[.179,.078],[.19,.089],[.202,.073],[.222,.021]],24)
  m.turn(ebony,[0,0,0],[[.212,.023],[.23,.016],[.239,.024],[.255,.018],[.257,0]],16)
  m.tube(copper,[[-.123,.075,0],[-.169,.106,0],[-.184,.192,0],[-.239,.228,0]],
    [.048,.032,.018,.029],16,17)
  m.rod(ebony,[-.239,.228,0],[-.24,.229,0],.024,.024,16)
  m.tube(black,[[0,.128,-.125],[0,.267,-.112],[0,.346,-.041],[0,.337,.094],[0,.136,.126]],.013,8,24)
  for(const h of [.025,.173,.188]) m.hoop(brass,[0,h,0],h<.1 ? .13 : h<.18 ? .101 : .09,.0037)
}

/** Nick mentions an electric stove, so the cast cooking surface carries
 * exposed spiral hobs and porcelain switches, not a modern gas range. */
export function range(m:Workshop) {
  for (const k of signs) for(const d of signs) {
    m.turn(black,[k*.506,0,d*.257],[[0,.037],[.036,.041],[.056,.026],[.207,.051]],14)
  }
  m.block(black,[0,.515,0],[1.136,.661,.662],.022)
  m.block(white,[0,.514,.331],[1.082,.562,.058],.014)
  m.block(iron,[0,.509,.373],[.82,.396,.038],.012)
  field(m,black,brass,[0,.508,.397],.691,.261,.047)
  m.block(iron,[0,.851,0],[1.211,.059,.748],.019)
  m.block(white,[0,.979,-.302],[1.15,.234,.084],.018)
  m.rod(silver,[-.581,.978,-.264],[.581,.978,-.264],.008)
  for(const k of signs) {
    for(const d of signs) {
      const x=.299*k,z=d*.166
      m.disc(ebony,[x,.887,z],.142,.01,24)
      for(let j=1;j<=5;j++) m.hoop(iron,[x,.893,z],j*.023,.006,17,5)
      m.at([k*.47,.517+d*.114,.381],front,()=>{
        m.disc(iron,[0,0,0],.043,.022,14)
        m.bead(white,[0,.041,0],[.023,.032,.042],9)
      })
    }
    m.rod(brass,[k*.29,.704,.364],[k*.29,.704,.467],.023)
  }
  m.rod(silver,[-.324,.704,.464],[.324,.704,.464],.019,.019,12)
  m.at([-.311,.902,.157],[0,-.47,0],()=>kettle(m))
  saucepan(m,[.289,.901,.098],.144)
  m.block(copper,[0,1.932,-.047],[1.308,.079,.717],.011)
  m.mould(copper,[0,1.968,-.047],[[0,oval(1.263,.692,.026)], [.393,oval(.414,.346,.026)]])
  m.block(bronze,[0,2.773,-.047],[.419,.829,.35],.017)
  m.block(brass,[0,1.906,.309],[1.274,.012,.009])
}

export function sink(m:Workshop) {
  const paint=enamel(0x739188)
  m.block(paint,[0,.44,0],[1.774,.816,.538],.019)
  for(const k of signs) {
    panel(m,paint,white,[.437*k,.41,.273],.728,.543,.052)
    cabinetPull(m,[.156*k,.58,.294],bronze)
    m.block(white,[k*.69,.923,0],[.568,.091,.711],.014)
    for(let j=0;j<8;j++) m.block(white,[k*.667,.965,.069*j-.24],[.484,.024,.026],.004)
  }
  // Curved earthenware apron and actual well, complete with drain.
  m.mould(white,[0,.772,0],[
    [0,oval(.795,.619,.094)],[.053,oval(.839,.688,.097)],[.184,oval(.88,.721,.102)],
    [.205,oval(.87,.711,.102)],[.205,oval(.732,.571,.083)],[.079,oval(.687,.535,.074)],
  ],false)
  m.block(white,[0,.846,0],[.717,.021,.562],.009,.071)
  m.disc(iron,[0,.859,.033],.041,.008,16)
  m.hoop(silver,[0,.863,.033],.04,.004,16)
  m.rod(brass,[-.226,1.042,-.33],[.226,1.042,-.33],.024)
  m.tube(silver,[[0,1.02,-.327],[0,1.27,-.302],[0,1.331,-.209],[0,1.289,-.11],[0,1.219,-.111]],.021,10,24)
  for(const k of signs) {
    const x=.219*k
    m.turn(brass,[x,.96,-.32],[[0,.045],[.019,.048],[.046,.025],[.112,.026],[.123,.015],[.164,.016]],16)
    for(const j of signs) {
      m.rod(white,[x+.066*j,1.12,-.32],[x,1.12,-.32+.066*j],.011)
      m.rod(white,[x+.066*j,1.12,-.32],[x,1.12,-.32-.066*j],.011)
    }
    m.disc(black,[x,1.129,-.32],.026,.013,12)
  }
  towel(m,[-.698,.984,.36])
  for(let j=-3;j<=3;j++) {
    const x=.72+.059*j
    m.at([x,1.121,0],[0,0,-1.46],()=>plate(m,[0,0,0],.128,false))
    m.rod(walnut,[x-.024,.976,.133],[x-.024,1.139,.149],.008)
  }
  for (const k of signs) m.rod(walnut,[.451,.984,k*.148],[.981,.984,k*.148],.014)
}

export function icebox(m:Workshop) {
  m.block(white,[0,1,0],[1.093,1.924,.803],.047,.071)
  m.block(iron,[0,.047,0],[.944,.094,.714],.011)
  for (const [x,y,w,h] of [[-.241,.622,.471,.979],[.241,.622,.471,.979],[0,1.531,.953,.764]]) {
    m.block(iron,[x,y,.419],[w,h,.053],.017)
    m.block(white,[x,y,.451],[w-.02,h-.016,.049],.02)
    const dir=x>0 ? 1 : -1
    for (const k of signs) {
      m.block(brass,[x+dir*(w/2-.032),y+k*.307*h,.478],[.113,.052,.027],.005)
      m.rod(silver,[x+dir*w/2,y+k*.307*h-.043,.484],[x+dir*w/2,y+k*.307*h+.043,.484],.011)
    }
    m.block(bronze,[x-dir*(w/2-.083),y,.483],[.087,.121,.019],.009)
    m.tube(brass,[[x-dir*(w/2-.069),y,.486],[x-dir*(w/2-.076),y,.536],
      [x-dir*(w/2-.189),y+.023,.566]],.019,8,9)
  }
  for(let j=-1;j<=1;j++) canister(m,[j*.282,1.972,0],j+1)
}

function canister(m:Workshop,p:P,size:number) {
  const h=.197+size*.031
  m.at(p,[0,0,0],()=>{
    m.turn(white,[0,0,0],[[0,.073],[.017,.083],[h-.04,.083],[h-.023,.074],[h,.066]],16)
    m.turn(black,[0,0,0],[[h-.01,.078],[h+.013,.079],[h+.024,.031],[h+.046,.018]],16)
    m.bead(white,[0,h+.048,0],.019,8)
    m.block(brass,[0,h*.524,.081],[.091,.067,.009],.004)
    m.block(ivory,[0,h*.524,.086],[.076,.056,.004])
    for(let j=0;j<3;j++) m.block(iron,[0,h*.501+.008*j,.089],[.037+.008*j,.003,.001])
  })
}

function counter(m:Workshop,paint:Paint,side:number) {
  const rng=random(1234+side)
  m.block(black,[0,.06,0],[5.156,.118,.626])
  m.block(paint,[0,.487,0],[5.284,.839,.702],.013)
  m.block(marble,[0,.936,0],[5.39,.082,.81],.014)
  run(m,marble,[0,.936,.395],5.353,[[-.043,-.024,.52],[-.039,.006,.72],
    [-.026,.022,.9],[-.017,.019,.58],[-.013,.012,.74],[.002,.024,.98],
    [.016,.03,.96],[.031,.019,.94],[.041,-.009,.98]])
  m.block(white,[0,1.047,-.334],[5.346,.226,.057],.011)
  for(let j=-3;j<=3;j++) {
    const x=j*.741
    m.block(paint,[x,.413,.364],[.714,.609,.037],.007)
    panel(m,tone(paint,.883),paint,[x,.402,.384],.513,.448,.047)
    cabinetPull(m,[x+.322,.612,.382])
    for(const h of [.228,.614]) buttHinge(m,bronze,[x-.338,h,.384],1,.073)
    m.block(paint,[x,.807,.361],[.712,.142,.041],.009)
    m.tube(brass,[[x-.091,.807,.383],[x-.082,.807,.428],[x+.082,.807,.428],[x+.091,.807,.383]],.009,6,12)
  }
  // Staggered glazed subway tile joints with subtle firing variation.
  for(let row=0;row<11;row++) for(let i=-9;i<=9;i++) {
    m.block(tone(white,.765+.214*rng()),[i*.284+(row%2)*.142,1.132+row*.13,-.389],[.278,.126,.059],.004)
  }
  for (let i=-1;i<=1;i++) {
    const x=i*1.793
    if ((i===0&&side<0)||(i===1&&side>0)) {
      for (let k=-2;k<=2;k++) {
        const u=x+k*.314
        const r=.113+.026*cos(k*2)
        m.at([u,1.77-r,-.049],[-half,0,0],()=>saucepan(m,[0,0,0],r))
        m.tube(black,[[u,2.165,-.244],[u,2.212,-.174],[u,2.158,-.108],[u,2.029,-.066-r],[u,2.052,-.18-r]],.007,6,10)
      }
      m.rod(brass,[x-.827,2.171,-.19],[x+.826,2.171,-.19],.022)
      for(const k of signs) m.rod(bronze,[x+k*.767,2.171,-.19],[x+k*.767,2.171,-.392],.022)
    } else if(i===-1) {
      m.block(black,[x,2.133,-.216],[1.712,1.183,.317])
      for(const k of signs) {
        const u=x+k*.418
        m.block(paint,[u,2.134,-.058],[.812,1.106,.058],.008)
        panel(m,paint,white,[u,2.136,-.026],.565,.878,.052)
        cabinetPull(m,[x+k*.048,1.729,-.029])
        for(const h of [1.747,2.521]) buttHinge(m,bronze,[u+.389*k,h,-.026],-k,.094)
      }
      m.block(paint,[x,2.749,-.172],[1.822,.081,.466],.01)
    } else {
      for(let j=0;j<3;j++) {
        const y=1.56+.39*j
        m.block(paint,[x,y,-.212],[1.75,.046,.309],.005)
        for(let a=-3;a<=3;a++) {
          const u=x+a*.219
          if(j===0&&a%2===0) bottleGlass(m,[u,y+.024,-.198],print.champagne,true)
          else canister(m,[u,y+.024,-.202],Math.floor(rng()*3))
        }
      }
    }
  }
  for(let j=0;j<3;j++) canister(m,[-2.277+j*.198,.978,-.084],j)
  m.at([.118,.978,.036],[0,.163,0],()=>{
    m.block(walnut,[0,.014,0],[.651,.028,.418],.006,.033)
    for(let j=0;j<4;j++) lemon(m,[.106*j-.204,.069,-.017+.084*sin(j*2.41)],!!(j%2))
    for(let j=0;j<8;j++) m.bead(flat(0x4a783b),[.06+.077*sin(j),.041,.131+.028*cos(j)],[.049,.009,.024],7,3)
  })
  for(let j=0;j<6;j++) plate(m,[1.472,.979+j*.018,.031],.144,false)
  saucepan(m,[1.961,.979,-.071],.156)
  towel(m,[-.732,.984,.414])
}

export function pantry(s:Stage,table:T.Object3D) {
  const east=s.id==='eastKitchen'
  for(const k of signs) {
    const run=place(s,k*5.294,-.187,5.418,.906,-k*half)
    craft(run,'Fitted dresser, copper pots and groceries',m=>counter(m,enamel(east ? 0x405f59 : 0x879988),k))
  }
  craft(place(s,-1.918,-4.029,1.278,.831),'Enamel electric range',range)
  craft(place(s,0,-4.064,1.997,.832),'Apron sink and china drainer',sink)
  craft(place(s,1.915,-4.004,1.142,.973),'Ice chest · brass latches',icebox)
  craft(table,east ? 'Cold fried chicken for two' : 'Lemons and pantry crockery',m=>{
    m.at([0,.773,0],[0,0,0],()=>{
      if(east) {
        chicken(m)
        for(const k of signs) {
          bottleGlass(m,[.719*k,0,-.16],print.ale)
          tumblerGlass(m,[.814*k,0,.119],true)
          plate(m,[k*1.219,0,.009],.159)
          m.rod(silver,[k*1.322,.009,-.209],[k*1.11,.009,-.209],.006)
          m.block(fabric(0xf1e1b9),[1.141*k,.009,.247],[.217,.015,.091],.004)
        }
      } else {
        citrus(m,[1.087,0,.127])
        m.at([-1.051,0,-.081],[0,-.091,0],()=>kettle(m))
        towel(m,[-.924,.006,.61])
      }
    })
  })
}
