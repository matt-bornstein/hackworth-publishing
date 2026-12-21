import * as T from 'three'
import { brass, bronze, ebony, gilt, ivory, lit, mahogany, rosewood, silver, tone, walnut } from '../../furniture/finishes'
import { garland, screw, shell } from '../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { extension } from '../wings/plan'
import { box, canvasMap, group, half, material, plane, random, sign, surface } from '../workshop'
import { book, commode, hat, paper, place, suitcase, umbrella } from './curios'
import { stoneFloor } from './floors'
import { panel } from './joinery'
import { castings, dressed, run, type Mount } from './relief'
import { ashtray, bottleGlass, cup, plate, tumblerGlass } from './service'
import { craft, darkWood, enamel, fabric, flat, frame, iron, mirror, moulding, porcelain, print } from './studio'
import { leaded } from './windows'

const { sin, cos, abs } = Math

function radiator(m:Workshop) {
  const tin=flat(0x928878)
  for(let i=-7;i<=7;i++) {
    const x=i*.097
    m.at([x,.371,0],[0,0,half],()=>{
      m.outline(tin,[0,0,0],oval(.493,.174,.076),.035,8)
      m.rod(tin,[-.241,0,0],[.241,0,0],.031)
    })
    for (const k of signs) {
      m.rod(tin,[x-.049,.371+k*.194,0],[x+.049,.371+k*.194,0],.052,.052,10)
      if (abs(i)===6) m.rod(tin,[x,.126,.064*k],[x,0,.077*k],.033,.04,10)
    }
  }
  m.tube(bronze,[[-.79,.151,0],[-.879,.151,0],[-.891,.109,0],[-.891,0,0]],.023,8,9)
  m.turn(brass,[-.881,.106,0],[[0,.029],[.063,.044],[.09,.036],[.118,.016]],12)
  m.hoop(iron,[-.881,.229,0],.047,.009,16)
}

function trophy(m:Workshop,x:number,h:number,gold:boolean) {
  const metal=gold ? gilt : silver
  m.at([x,.876,0],[0,0,0],()=>{
    m.turn(ebony,[0,0,0],[[0,.127],[.019,.129],[.024,.107],[.098,.097],[.11,.106]],22)
    m.block(brass,[0,.066,.102],[.097,.052,.005],.002)
    m.turn(metal,[0,0,0],[[.109,.081],[.127,.075],[.14,.029],[h-.247,.019],[h-.223,.042],[h-.214,.073],
      [h-.169,.109],[h-.039,.117],[h-.017,.127],[h,.126],[h,.118],[h-.18,.097],[h-.194,.049]],24)
    for(const k of signs) m.tube(metal,[[k*.099,h-.172,0],[k*.15,h-.126,0],[k*.183,h-.027,0],
      [k*.159,h+.009,0],[k*.123,h-.009,0]],.009,7,17)
    m.hoop(metal,[0,h-.024,0],.125,.006,24)
  })
}

function golf(m:Workshop) {
  const hide=flat(0x744533)
  m.turn(hide,[0,0,0],[[0,.129],[.04,.138],[.112,.126],[.793,.148],[.865,.161],[.881,.153],[.842,.144]],23)
  for(const [y,r] of [[.018,.134],[.106,.124],[.74,.153],[.844,.155]]) m.hoop(brass,[0,y,0],r,.009,20)
  m.tube(hide,[[0,.73,.14],[0,.612,.276],[0,.239,.162],[0,.186,.124]],.017,9,16)
  radial(9,(a,j)=>{
    const x=.165*sin(a),z=.165*cos(a),h=1.127+.091*sin(j*3.8)
    m.rod(silver,[x*.34,.682,z*.34],[x,h,z],.009)
    m.at([x,h,z],[.112,a,.146],()=>{
      m.block(j%3 ? silver : darkWood,[.034,.022,0],[.108,.044,.041],.008)
      m.block(brass,[.039,.03,.022],[.072,.009,.008])
    })
  })
  for(let i=0;i<4;i++) m.bead(porcelain,[i*.061-.097,.028,.226],.026,12,6)
}

/** The overlarge bonnet and the saucer of milk matter more in this room
 * than another piece of grand furniture. A small wire-haired puppy sits
 * among Myrtle's magazines; its coat is broken up with tapered locks. */
function puppy(m:Workshop,p:P) {
  const fur=flat(0xa57042),cream=flat(0xe5c792)
  const rng=random(299)
  m.at(p,[0,-.566,0],()=>{
    m.bead(fur,[0,.104,-.031],[.086,.126,.09],16,10)
    m.bead(cream,[0,.149,.011],[.073,.107,.069],16,10)
    m.tube(fur,[[0,.075,-.089],[.053,.04,-.181],[.118,.049,-.151],[.128,.073,-.128]],
      [.024,.018,.014,.006],8,18)
    for (const k of signs) {
      m.bead(fur,[k*.062,.055,-.054],[.048,.054,.063],12,6)
      m.bead(cream,[k*.086,.021,.005],[.021,.019,.044],10,6)
      m.rod(cream,[k*.048,.146,.033],[k*.046,.023,.067],.023,.019,12)
      m.bead(cream,[k*.043,.016,.09],[.023,.016,.036],10,6)
    }
    m.turn(enamel(0xa02e20),[0,.208,.016],[[0,.069],[.021,.068]],22)
    m.bead(gilt,[0,.201,.085],.013)
    m.at([0,.289,.038],[.063,.326,-.174],()=>{
      m.bead(fur,[0,0,0],[.078,.084,.076],20,12)
      m.bead(cream,[0,-.027,.071],[.051,.048,.056],14,7)
      m.bead(ebony,[0,-.014,.121],[.021,.014,.01],12,6)
      for(const k of signs) {
        m.bead(ebony,[k*.032,.011,.066],[.012,.013,.011],10,7)
        m.bead(ivory,[k*.029,.014,.074],.0036,6)
        m.at([k*.073,.03,0],[.072,0,.249*k],()=>{
          m.bead(tone(fur,.52),[0,-.023,0],[.027,.057,.041],12,6)
        })
      }
      for(let j=0;j<96;j++) {
        const a=tau*rng(),e=rng()*1.69
        const x=.076*sin(a)*sin(e),y=.08*cos(e),z=.074*sin(e)*cos(a)
        m.tube(j%3 ? fur : cream,[[x,y,z],[x*1.12,y+.006,z*1.11],[x*1.29,y-.014*rng(),z*1.25]],
          [.008,.006,.0001],4)
      }
    })
  })
}

function straw(m:Workshop) {
  const rng=random(261)
  const reed=flat(0xc99955)
  m.block(walnut,[0,.051,0],[.572,.086,.478],.006)
  for(const k of signs) {
    m.block(walnut,[k*.281,.115,0],[.019,.221,.493],.005)
    m.block(walnut,[0,.115,k*.239],[.561,.221,.021],.005)
  }
  for (let i=0;i<184;i++) {
    const x=.379*(rng()-.5),z=.364*(rng()-.5),h=.137+.094*rng()
    m.tube(tone(reed,.81+.29*rng()),[[x-.073,h-.03,z],[x,h,z+.031],[x+.033,h-.015,z-.022]],.0038,4)
  }
  plate(m,[.431,.001,.134],.106,false)
  m.disc(porcelain,[.431,.017,.134],.073,.003,18)
  m.block(flat(0xa46738),[.471,.023,.142],[.054,.012,.026],.004)
  m.disc(iron,[.388,.097,-.141],.081,.19,18)
  m.hoop(brass,[.388,.191,-.141],.081,.005)
}

export function myrtle(s:Stage,table:T.Object3D) {
  craft(s.fixed,'The enlargement of Mrs Wilson’s mother',m=>{
    frame(m,[0,1.781,-4.588],1.427,1.651,print.mother,true)
    for(const k of signs) m.at([k*3.49,0,-4.324],[0,0,0],()=>radiator(m))
  })
  craft(table,'Town Tattle and Simon Called Peter',m=>{
    for(let i=0;i<3;i++) paper(m,[-.163+.031*i,.482+.008*i,.015],print.tattle,-.26+i*.217,.237,.331)
    book(m,[.133,.483,.087],print.peter,-.17)
    ashtray(m,[-.416,.483,.213])
  })
  craft(s.live,'The puppy sitting on the table',m=>puppy(m,[0,0,0])).position.set(.448,.483,.122)
  craft(place(s,3.774,-1.874,1.857,.739,-.358),'Locked bureau',m=>{
    commode(m,1.817,false)
    bottleGlass(m,[-.341,.875,-.061],print.rye)
    tumblerGlass(m,[-.367,.875,.157])
    hat(m,[.461,.875,-.013],true)
    paper(m,[.088,.877,.076],print.post,-.19)
  })
  craft(place(s,-2.759,-1.804,1.037,.613,.138),'Biscuits, straw and milk',straw)
}

function washstand(m:Workshop) {
  const ironware=enamel(0xcab898)
  commode(m,1.63,false)
  m.turn(ironware,[0,.875,0],[[0,.133],[.026,.16],[.147,.238],[.15,.229],[.037,.145]],28)
  m.hoop(iron,[0,1.022,0],.238,.005)
  m.turn(ironware,[.491,.876,0],[[0,.103],[.021,.108],[.039,.086],[.114,.139],[.187,.127],
    [.294,.068],[.327,.074],[.353,.109],[.351,.094],[.308,.068]],20)
  m.tube(ironware,[[.549,1.172,0],[.683,1.142,0],[.67,1.012,0],[.598,.988,0]],.013,8,18)
  m.hoop(iron,[.491,1.226,0],.107,.006)
  mirror(m,[0,1.697,-.271],.794,.93,false)
  cup(m,[-.511,.875,0])
}

function dryingLine(m:Workshop) {
  const sway=(x:number)=>2.57-.39*cos(x*.429)
  m.tube(darkWood,sequence(29,i=>[(i-14)*.33,sway((i-14)*.33),0]),.006,6)
  for(let j=-4;j<=4;j++) {
    if(j===0||j===1) continue
    const x=.913*j,h=.517+.284*cos(j*1.66)
    const cloth=fabric([0xe5dbc4,0xaf8065,0xa8abad][abs(j)%3])
    for(const k of signs) {
      m.patch(cloth,22,8,(u,v)=>{
        const a=x+(u-.5)*.72
        return [a,sway(a)-h*(1-v),.048*sin(16*u+v*.39)+.006*k,.846+.09*sin(u*17),u,v]
      },false,k<0)
      const a=x+.306*k
      m.block(walnut,[a,sway(a),0],[.024,.101,.049])
    }
  }
}

export function apartments(s:Stage) {
  if(s.id==='jordan') {
    craft(place(s,2.837,-3.144,2.299,.713,-.238),'Jordan’s sporting trophies',m=>{
      commode(m,2.235)
      for(let j=-2;j<=2;j++) trophy(m,.432*j,.507-.041*abs(j),j%2===0)
    })
    craft(place(s,3.98,-1.852,.522,.573,-.367),'Leather golf bag and irons',golf)
    craft(place(s,-2.73,-2.848,1.106,.631,.15),'Cabin trunks',m=>{
      suitcase(m,[0,0,0],.13)
      suitcase(m,[.052,.268,.034],-.11,true)
      hat(m,[.063,.529,.028],true)
    })
    return
  }
  craft(place(s,-3.217,-3.313,1.851,.79,.138),'Basin, jug and washstand',washstand)
  craft(place(s,2.787,-3.469,1.011,.677,-.17),'Myrtle’s travelling case',m=>{
    suitcase(m,[0,0,0],.081)
    hat(m,[.016,.259,.009],true)
    umbrella(m,[-.48,0,-.17],.15)
  })
  craft(s.fixed,'Laundry, cracked plaster and pipes',m=>{
    m.at([0,0,-3.869],[0,0,0],()=>dryingLine(m))
    m.at([0,0,-4.327],[0,0,0],()=>radiator(m))
    for(const k of signs) {
      m.block(walnut,[0,.061,k*4.61+(k>0 ? extension : 0)],[11.61,.12,.143])
      for(let j=0;j<2;j++) {
        const x=k*(4.699+j*.29)
        m.rod(iron,[x,0,-4.412],[x,2.833,-4.412],.047,.047,10)
        for(let i=0;i<5;i++) m.disc(bronze,[x,.209+i*.568,-4.412],.062,.073,10)
      }
      const rng=random(421*k)
      for(let j=0;j<12;j++) {
        const x=k*(1.5+rng()*3.46),y=rng()*2.25+.57
        const pts:P[]=sequence(12,i=>[x+.141*rng(),y-i*.041,-4.702])
        m.tube(flat(0x544031),pts,[.003,.007,.001],4)
      }
    }
  })
}

function brassGate(m:Workshop,wall:T.Group) {
  const joints:Mount[]=[]
  for(const k of signs) {
    const x=k*1.42
    m.block(mahogany,[x,1.536,0],[.821,3.083,.124],.016)
    panel(m,darkWood,brass,[x,1.518,.064],.594,2.72,.059,gilt)
    m.block(bronze,[k*.999,1.386,0],[.101,2.852,.228])
    m.rod(gilt,[k*.999,.064,.114],[k*.999,2.803,.114],.013,.013,18)
    // Fold each half of the scissor gate against its own jamb. Keep the
    // pairs in separate planes, linked by vertical rows of knuckle pins.
    const pitch=.057, rise=.541
    for(let i=0;i<4;i++) for(let j=0;j<5;j++) {
      const u=k*(.738+i*pitch), y=.329+j*rise
      for (const side of signs) m.at([u,y,side*.022],[0,0,side*Math.atan2(2*pitch,rise)],()=>{
        m.block(brass,[0,0,0],[.029,Math.hypot(2*pitch,rise),.019],.003)
        m.block(bronze,[0,0,.012],[.013,.507,.004],.001)
        m.rod(gilt,[0,-.255,.014],[0,.255,.014],.003,.003,6)
      })
      joints.push({at:[u,y,.044]},{at:[u,y+rise*.5,.044]})
    }
    m.block(rosewood,[k*.686,1.398,0],[.057,2.744,.118],.008)
    m.rod(brass,[k*.686,.087,.062],[k*.686,2.744,.062],.012)
  }
  castings(wall,'Scissor gate rivets',joints,m=>{
    m.at([0,0,0],front,()=>{
      m.turn(bronze,[0,0,0],[[-.016,.026],[-.001,.028],[.004,.025],[.007,.021]],20)
      m.hoop(gilt,[0,.004,0],.022,.002,18)
      m.bead(brass,[0,.008,0],[.015,.009,.015],16,7)
    })
  })
  for(const y of [.002,2.79]) m.block(brass,[0,y,.017],[2.047,y>1?.061:.012,.123])
  m.block(mahogany,[0,2.556,-.016],[1.956,.478,.121],.008)
  m.block(brass,[0,2.341,.058],[1.927,.031,.046])
  m.block(darkWood,[0,2.97,.027],[2.201,.36,.119],.008)
  moulding(m,brass,[0,2.969,.092],1.022,.297,.024,true)
  for(let i=0;i<7;i++) m.rod(i%2 ? bronze : brass,[-.968,.002,.108+i*.014],
    [.968,.002,.108+i*.014],.004,.004,7)
}

function liftWall(m:Workshop,w:number) {
  for(const y of [.192,.844,2.817,3.049]) {
    m.block(mahogany,[0,y,.064],[w,.08,.104],.008)
    m.block(brass,[0,y,.108],[w,.029,.036])
    run(m,rosewood,[0,y,.106],w,[[-.064,-.033,.49],[-.049,.016,.86],
      [-.037,.021,.98],[-.021,.016,1],[-.013,.002,.53],[.012,.002,.51],
      [.027,.018,.91],[.039,.021,1],[.049,.011,.89],[.057,-.021,.57]])
  }
  for(let j=-1;j<=1;j++) {
    const x=j*w/3
    panel(m,rosewood,brass,[x,.524,.017],w/3-.153,.389,.046)
    panel(m,walnut,darkWood,[x,1.819,.021],w/3-.153,1.704,.061,gilt)
    garland(m,[x,2.529,.087],.711,gilt)
    shell(m,[x,2.509,.084],.116)
  }
  m.rod(brass,[-w/2+.054,.944,.176],[w/2-.054,.944,.176],.026,.026,28)
  for(const x of [-.378,0,.378]) {
    m.at([x*w,.944,.016],front,()=>{
      m.turn(bronze,[0,0,0],[[0,.051],[.031,.056],[.051,.057],[.064,.039],
        [.068,.029],[.109,.019],[.133,.021],[.159,.036]],24)
      radial(4,a=>screw(m,[.041*sin(a),.057,.041*cos(a)],.0055))
    })
    m.at([x*w,.944,.176],[0,0,half],()=>{
      m.disc(bronze,[0,0,0],.034,.062,28)
      for(const k of signs) m.hoop(gilt,[0,.03*k,0],.033,.004,24)
    })
  }
}

function numeral(m:Workshop,n:number) {
  const digits=['I','II','III','IV','V','VI','VII','VIII','IX','X'][n]
  let x=-Array.from(digits).reduce((sum,c)=>sum+(c==='I' ? .006:.014),0)/2
  for(const c of digits) {
    const d=c==='I' ? .006 : .014
    const line=(a:number,b:number)=>m.rod(ivory,[x+a,.069,-.008],[x+b,.069,.008],.0012)
    if(c==='I') line(.003,.003)
    else {
      line(.001,c==='V' ? .007 : .013)
      line(.013,c==='V' ? .007 : .001)
    }
    x+=d
  }
}

function buttons(m:Workshop) {
  m.block(bronze,[0,0,0],[.36,1.264,.032],.012,.017)
  moulding(m,gilt,[0,0,.018],.295,1.169,.031)
  for(const k of signs) for(const j of signs) {
    m.at([k*.126,j*.549,.019],front,()=>screw(m,[0,0,0],.008))
  }
  for(let i=0;i<10;i++) {
    const x=i%2? .061:-.061,y=.401-Math.floor(i/2)*.135
    m.at([x,y,.036],front,()=>{
      m.turn(brass,[0,0,0],[[-.019,.043],[-.009,.049],[.007,.048],[.018,.034],[.025,.036]],24)
      m.turn(i===5 ? lit : ebony,[0,0,0],[[.021,.031],[.049,.032],[.063,.029],[.067,.023]],24)
      m.hoop(gilt,[0,.029,0],.036,.004,24)
      numeral(m,8-2*Math.floor(i/2)+i%2)
    })
  }
  m.at([0,-.386,.054],front,()=>{
    m.disc(brass,[0,0,0],.111,.061)
  })
}

/** The car is stopped at the landing. Enlarge the return behind the actors
 * without moving the lever, the threshold or the cab's principal light. */
export function liftCab(s:Stage) {
  const g=s.fixed
  const extra=.62
  stoneFloor(group(g,0,0,extra/2),true,extra)
  for(let i=0;i<4;i++) {
    const w=i%2?3.34+extra:3.78, d=i%2?1.854:1.624,a=i*half
    const wall=group(g,-d*sin(a),0,-d*cos(a)+extra*(1-cos(a))/2,a)
    if (i) {
      box(wall,surface('panel'),w+.19,3.33,.172,0,1.665,-.086)
      craft(wall,'Cab panelling',m=>liftWall(m,w))
    } else {
      for(const k of signs) box(wall,surface('panel'),1.036,3.33,.124,k*1.467,1.665,-.111)
      box(wall,surface('panel'),1.901,1.019,.097,0,2.821,-.124)
      craft(wall,'Lattice lift gate',m=>brassGate(m,wall))
      const face=material('floor indicator',()=>{
        const map=canvasMap(768,248,c=>{
          c.fillStyle='#f4d49d'
          c.fillRect(0,0,768,248)
          c.font='bold 53px Georgia, serif'
          c.fillStyle='#342620'
          c.textAlign='center'
          for(let j=0;j<10;j++) c.fillText(String(j+1),72+j*69,193-112*sin(pi*j/9))
        })
        return new T.MeshBasicMaterial({map})
      })
      plane(wall,face,1.023,.298,0,2.969,.091)
      const hand=group(s.live,0,2.861,-1.475)
      craft(hand,'Enamel lift pointer',m=>{
        m.tube(ebony,[[0,0,0],[0,.15,0],[0,.21,0]],[.009,.014,.001],6)
        m.bead(gilt,[0,0,0],.021,10)
      })
      hand.name='Descending floor indicator'
      craft(group(wall,1.417,1.438,.13),'Brass call station',buttons)
      const lever=group(s.live,1.417,1.052,-1.411)
      lever.name='Lift control'
      craft(lever,'Brass lever with ebony knob',m=>{
        m.rod(gilt,[0,0,0],[.106,.154,.101],.023)
        m.bead(ebony,[.106,.161,.109],.047,16,9)
      })
      sign(wall,'METROPOLITAN',.464,.089,1.417,2.231,.132,'#4c251d')
    }
  }
  box(g,leaded(),3.777,.091,3.375+extra,0,3.237,extra/2)
  craft(g,'Pierced ceiling and marquetry',m=>{
    for(let i=-2;i<=2;i++) {
      m.block(brass,[0,3.167,.69*i],[3.708,.049,.059])
      m.block(brass,[.766*i,3.167,extra/2],[.059,.052,3.27+extra])
    }
    m.block(brass,[0,3.167,2.071],[3.708,.049,.059])
    for(const k of signs) for(const j of signs) {
      const x=k*1.326, z=j*1.119
      m.turn(lit,[x,3.169,z],[[-.116,.066],[-.086,.136],[0,.169]],18)
      m.hoop(brass,[x,3.169,z],.166,.016,22)
      if (k === -1 && j === 1) s.practical('Lift corner lamp', {
        at: [x,3.087,z], aim: [0,.58,-.42], color: 0xffd197, intensity: 22, range: 6.8,
      })
      else s.lightAt(x,3.087,z,0xffca89,1.62,3.9)
    }
    m.outline(rosewood,[0,.007,extra/2],oval(3.33,2.879+extra,.223),.014)
    m.outline(gilt,[0,.007,extra/2],oval(3.26,2.813+extra,.223),.007)
    radial(24,(a,i)=>{
      m.at([0,0,0],[0,a,0],()=>{
        dressed(m,i%2 ? darkWood : brass,[[-.041,.331],[0,1],[.041,.331],[0,.214]],.004,.007,.002)
      })
    })
    m.hoop(bronze,[0,.004,0],1.036,.006,60)
    m.disc(iron,[0,.006,0],.218,.006,24)
    m.hoop(gilt,[0,.011,0],.214,.007,24)
  })
}
