import type { Group } from 'three'
import { paint, tone, type Paint } from '../../../furniture/finishes'
import { front, mix, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import type { Visit } from '../story'
import { birch, cane, carve, copper, cornflower, cream, daisy, furnish, gold, half, iron, knot,
  madder, milk, oak, origin, poppy, rose, sage, teal, type Home } from './bench'
import { berryBasket, braid, brownLoaf, bun, creel, herbs, turnip } from './harvest'
import { cupboard, hearth, lowSeat, rug, table, woodpile } from './joinery'
import { basin, cup, flowerPlate, jar, longPan, pan, pitcher, spoon } from './service'

const { cos, sin } = Math

function dresser(h: Home, label: string, x: number, z: number, yaw: number, finish: Paint, stores=false) {
  const g=furnish(h,label,x,z,yaw,1.88,.63,m=>cupboard(m,finish,1.87))
  for (let i=-2;i<=2;++i) {
    const x=i*.341
    if (stores || i%2) {
      const color=i%2 ? madder : tone(teal,.68)
      const r=.78+.21*cos(7*i)
      h.stamp(g,i%2 ? 'Medlar jelly · red' : 'Seed jars · green',[x,1.118,-.012],
        [0,i*.072,0],m=>jar(m,color),[1,r,1])
    } else h.stamp(g,'Eggshell china · rolled lips',[x,1.118,-.025],origin,cup)
    h.stamp(g,'The matching saucers',[x,1.716,-.039],[front[0]-.37,0,i*.2],
      m=>flowerPlate(m,origin,.173))
  }
  for(const k of signs) {
    const x=k*.609
    for(let j=0;j<4;++j) h.stamp(g,'The matching saucers',[x,.686+.018*j,0], [0,k*.21*j,0],
      m=>flowerPlate(m,origin,.173))
    if(stores) braid(h,g,k*.85,1.861,.211)
  }
  carve(g,m=>{
    basin(m,[0,.686,0],.189,.153)
    for (let j=0;j<5;++j) m.at([-.374+j*.029,.71,.012],[.024,pi*.014*j,-.091],()=>spoon(m))
  })
}

function bunch(h: Home, g: Group, x: number, y: number, z: number) {
  for(let i=0;i<4;++i) {
    const d=i===3?.69:.88
    h.stamp(g,'Washed turnips · ivory roots and pink stalks',[x+i*.121,y+(i%2?.091:.033),z+.091*i],
      [.57*sin(i),i*.39,-1.34-.114*i],turnip,[d,d,d],.84+.16*cos(i*3))
  }
}

function rack(h: Home, x: number, z: number, yaw: number) {
  const g=h.place('The large pans · iron hooks against the fir',[x,0,z],yaw,1.98,.52)
  carve(g,m=>{
    m.block(oak,[0,1.973,-.04],[1.98,.124,.093],.013)
    for (const k of signs) {
      m.rod(knot,[k*.945,0,-.08],[k*.945,2.196,-.08],.042,.05,16)
      m.rod(cane,[k*.982,.114,-.056],[k*.98,2.049,-.056],.007)
      m.bead(copper,[k*.945,2.208,-.08],.048,14,7)
      for(let j=0;j<3;++j) m.hoop(iron,[k*.945,1.854+j*.026,-.08],.047,.007)
    }
    for(let j=0;j<4;++j) {
      const x=(j-1.5)*.451
      m.tube(iron,[[x,1.98,-.04],[x,1.937,.131],[x,1.864,.21],[x,1.856,.245],
        [x,1.901,.267]],.011,9,19)
      m.bead(gold,[x,1.9,.267],.014)
    }
  })
  for (let j=0;j<4;++j) {
    const w=.793+.092*cos(j*4)
    h.stamp(g,'Tinned and copper pans',[(j-1.5)*.451,1.863-w*.52,.221-.143*w],
      [0,.111*sin(j),.036*cos(j)],longPan,[w,w,w],.71+.32*sin(j*5))
  }
}

/** A cut-through water barrel: a dark shaded interior, separate chamfered
 * staves, clenched iron bands, and the water stopping inside the rim. */
function tub(m: Workshop, dry=false) {
  radial(22,(a,i)=>m.at(origin,[0,a,0],()=>{
    m.at([0,.27,.26],[.06,0,0],()=>{
      m.block(tone(oak,.79+.29*cos(i*3)),origin,[.071,.54,.028],.003)
      m.rod(knot,[.031,-.245,.014],[.032,.255,.012],.002)
      for(const k of signs) m.bead(iron,[.011,.188*k,.017],.007)
    })
  }))
  for(const y of [.083,.452]) m.turn(iron,origin,[[y-.019,.265+.06*y],[y+.019,.268+.06*y]],48,1,false)
  m.disc(knot,[0,.032,0],.241,.041,42)
  if (!dry) {
    m.disc(paint('lacquer',0x799c9a),[0,.459,0],.261,.009,46)
    for(let i=0;i<4;++i) m.hoop(milk,[-.07,.464,-.032],.047+i*.024,.001,28)
    m.at([.034,.489,.065],[.03,0,-.17],()=>{
      basin(m,origin,.104,.092)
      m.rod(knot,[.083,.071,0],[.312,.15,0],.011,.021)
    })
  }
}

function washTable(h: Home,x:number,z:number,yaw:number) {
  const g=furnish(h,'Rose-edged towels · the washstand',x,z,yaw,1.46,.704,m=>{
    table(m,1.44,.659,.723,teal)
    basin(m,[-.191,.724,.01],.262,.178)
    pitcher(m,[.344,.724,-.061],.24)
    m.block(cream,[-.524,.752,.11],[.124,.055,.087],.021)
    for(const k of signs) m.rod(oak,[k*.646,.597,.36],[k*.646,.701,.248],.021)
    m.rod(birch,[-.651,.601,.352],[.651,.601,.352],.012)
    for(let j=0;j<2;j++) {
      const trim=j?cornflower:rose
      const towel=(u:number,v:number):P=>{
        const x=(j-.5)*.53+.397*(u-.5), q=sin(18*u+3*v)+.41*cos(29*u-6*v)
        return [x,.606-.41*Math.abs(2*v-1)+.02*q*Math.abs(2*v-1),
          .366+.052*Math.tanh(14*(v-.5))+.017*q]
      }
      m.patch(cream,29,31,(u,v)=>[...towel(u,v),.87+.11*sin(18*u),u,v])
      for(const t of [.03,.081,.909,.959]) m.tube(trim,sequence(32,n=>towel(n/31,t)),.005)
      for(let k=0;k<20;k++){
        const [x,y,z]=towel((k+.5)/20,1)
        m.rod(cream,[x,y,z],[x+.006,y-.05,z+.006],.002,.004)
      }
    }
  })
  carve(g,m=>{
    for(const k of signs) m.rod(knot,[k*.61,.719,-.253],[k*.61,1.612,-.237],.026)
    m.block(birch,[0,1.471,-.212],[1.303,.04,.167],.008)
    m.bead(gold,[-.611,1.613,-.236],.033)
    m.bead(gold,[.611,1.613,-.236],.033)
    for(let i=-2;i<=2;++i) m.at([i*.214,1.494,-.203],[0,.22*i,0],()=>{
      m.turn(i%2 ? madder : milk,origin,[[0,.043],[.018,.053],[.108,.051],[.132,.026],
        [.149,.023],[.161,.026]],21)
      m.disc(knot,[0,.166,0],.021,.027)
      m.hoop(copper,[0,.129,0],.03,.003)
    })
  })
}

function hall(h: Home, v: Visit) {
  hearth(h,2.62,-2.957,-.73,true)
  rack(h,4.066,-1.962,-1.061)
  woodpile(h,3.791,-1.849,-1.061)
  washTable(h,-3.22,2.349,2.31)
  dresser(h,'Creamware and a pink plate rail',2.911,2.809,-2.33,sage)
  const block=furnish(h,'Carving block · a split leek and fresh peel',-2.824,-2.711,.69,1.94,.866,m=>{
    table(m,1.917,.833,.746)
    m.block(cane,[-.071,.767,.046],[.673,.039,.511],.011,.048)
    for(let j=0;j<2;++j) m.at([.118,.814,-.16+j*.072],[0,.047,half-.018],()=>{
      m.turn(milk,origin,[[-.139,.016],[-.122,.031],[.16,.024],[.33,.016]],15)
      for(let i=0;i<3;++i)
        m.tube(i%2?teal:sage,[[0,.15,0],[.008,.241,.013],[.025*i,.386,.014*i]],[.007,.013,.002],5)
    })
    for(let j=0;j<5;++j) m.disc(cream,[.167+.034*j,.795,.116+.056*sin(j*7)],.028,.013)
    m.at([-.062,.799,.217],[0,.24,0],()=>{
      m.block(iron,[.059,0,0],[.213,.009,.043],.003)
      m.block(knot,[-.113,0,0],[.143,.026,.031],.008)
      for(const k of signs) m.bead(gold,[-.113+k*.043,.014,0],.004)
    })
    basin(m,[.566,.746,.061],.212,.142)
    if (v.beat!=='sand') {
      m.at([-.663,.747,.033],origin,()=>pan(m))
      m.at([-.715,.948,.021],[1.21,.61,0],()=>spoon(m,birch))
    }
  })
  h.stamp(block,'A square gathering basket',[.027,0,.053],[0,.19,0],creel)
  const vegetables=h.place('Turnip pile and the rosy stalks',[1.529,0,-.916],.542,.887,.597)
  bunch(h,vegetables,-.367,.092,-.203)
  const pegs=h.place('A jacket peg and the empty shoe stand',[-3.959,0,-1.609],1.16,1.231,.403)
  carve(pegs,m=>{
    m.block(teal,[0,1.312,0],[1.227,.168,.051],.017)
    m.block(birch,[0,.071,.117],[1.211,.093,.376],.014)
    for(const k of signs) {
      m.rod(knot,[k*.553,.018,0],[k*.553,1.412,0],.031)
      m.at([k*.214,.136,.128],[0,0,0],()=>{
        m.outline(oak,origin,oval(.172,.271,.071),.008)
        m.rod(knot,[0,0,-.074],[0,.134,-.063],.01)
      })
    }
    for (let i=-1;i<=1;++i) {
      m.rod(knot,[.334*i,1.321,0],[.334*i,1.369,.121],.014,.018)
      m.bead(gold,[.334*i,1.369,.132],.024)
    }
  })
}

function stores(h: Home, v: Visit) {
  dresser(h,'Winter preserves · damsons and dried seeds',-11.78,-3.093,-.079,teal,true)
  const food=furnish(h,'Five currant buns · the baker’s board',-14.014,-2.189,.777,1.579,.768,m=>{
    table(m,1.534,.739,.627)
    m.block(cream,[.064,.632,-.013],[1.216,.012,.627],.006)
    for(const k of signs) m.rod(poppy,[-.534,.64,.284*k],[.667,.64,.284*k],.004)
    if(v.beat==='sand') m.at([-.359,.64,.079],[0,.122,0],()=>brownLoaf(m))
    else {
      m.at([-.384,.64,-.059],[0,.051,0],()=>brownLoaf(m))
      for(let i=0;i<4;++i) {
        m.block(tone(cane,.76+i*.073),[-.302,.662+.026*i,.184],[.262,.026,.16],.011,.046)
      }
    }
  })
  for(let i=0;i<5;++i) h.stamp(food,'The currant buns',[.153+.213*(i%2)+(i===4?.374:0),.639,
    i===4?-.132:i>1?.124:-.12],[0,i*1.256,0],bun)
  const greens=furnish(h,'Lifted roots in slatted trays',-14.447,1.617,2.153,1.207,.715,m=>{
    for(const k of signs) {
      for (let j=0;j<4;++j) {
        m.block(cane,[0,.057+.072*j,.283*k],[1.137,.065,.019],.004)
        m.block(oak,[.551*k,.057+.072*j,0],[.026,.065,.54],.004)
      }
      for(const s of signs) {
        m.block(knot,[.535*s,.167,.262*k],[.043,.323,.033],.004)
        for(let i=0;i<4;++i) m.bead(iron,[.537*s,.057+i*.072,.291*k],.005)
      }
    }
    for(let i=0;i<6;++i) m.block(oak,[-.454+.181*i,.024,0],[.179,.048,.54],.003)
  })
  bunch(h,greens,-.421,.204,-.089)
  bunch(h,greens,-.118,.209,-.19)
  const dairy=furnish(h,'The dairy · butter paddles and skimmer',-12.108,2.973,pi,1.94,.753,m=>{
    table(m,1.91,.727,.777,sage)
    pitcher(m,[.491,.777,.122],-.41)
    basin(m,[-.399,.777,-.023],.278,.211)
    for(const k of signs) m.at([.089,.809,.081*k],[.133,1.224*k,.07],()=>{
      m.rod(knot,[0,0,-.132],[0,0,.171],.011,.018)
      m.block(cane,[0,0,.174],[.106,.021,.139],.007,.034)
      for(let j=-3;j<=3;++j) m.rod(oak,[.012*j,.011,.143],[.012*j,.011,.213],.002)
    })
    m.at([-.578,0,0],origin,()=>tub(m,true))
  })
  h.stamp(dairy,'A square gathering basket',[.554,0,.054],[0,.012,0],creel)
  furnish(h,'Well water and dipper',-10.646,2.537,-2.53,.726,.667,m=>tub(m))
  const rail=h.place('Drying gallery · camomile for the winter',[-9.437,0,-1.934],-.84,1.51,.392)
  carve(rail,m=>{
    for(const k of signs) m.rod(knot,[k*.644,0,0],[k*.644,2.131,0],.041,.026)
    for(let i=0;i<2;++i) m.rod(oak,[-.731,1.964-i*.71,0],[.731,1.964-i*.71,0],.023)
    m.block(cane,[0,.441,0],[1.366,.059,.39],.007)
  })
  for(let i=-1;i<=1;++i) {
    herbs(h,rail,i*.403,1.981,0)
    if (i) braid(h,rail,i*.279,1.21,0)
  }
}

function supperRoom(h: Home, v: Visit) {
  dresser(h,'Rose china · sisters’ dresser',-3.161,11.151,half+.1,sage)
  const high=furnish(h,'Breadboard · an extra place for Peter',2.74,10.818,-1.418,1.761,.831,m=>{
    table(m,1.751,.816,.575)
    flowerPlate(m,[.228,.575,.118],.173)
    cupOnMat(m,[.476,.575,-.121])
    m.at([.003,.588,.171],[.02,.037,0],()=>spoon(m))
    m.at([-.511,.576,0],[0,.336,0],()=>{
      m.block(cane,origin,[.419,.039,.363],.01,.051)
      if (v.beat!=='tea') for(let i=0; i<3; ++i)
        m.block(tone(birch,.78),[.012*i,.043+.031*i,.012*i],[.22,.032,.126],.007,.031)
    })
  })
  if(v.beat==='tea') {
    const picked=h.place('After the lane · the sisters’ pickings',[2.64,.596,10.291])
    berryBasket(h,picked)
  }
  herbs(h,high,.697,.778,-.184,true)
  carve(high,m=>{
    m.turn(milk,[.697,.576,-.184],[[0,.046],[.034,.081],[.114,.078],[.168,.053],[.204,.054]],23)
    m.hoop(madder,[.697,.772,-.184],.056,.005)
  })
  for(let i=0;i<2;++i) furnish(h,i ? 'An empty stool' : 'A footstool for the youngest',
    1.942+.12*i,10.221+i*1.074,0,.44,.44,lowSeat)
  rug(h,'Ribbon mat below the dresser',-1.898,11.275,.997,half,rose)
  furnish(h,'The rush settle under the root',-1.786,13.494,2.615,1.69,.582,m=>{
    table(m,1.656,.564,.436,sage)
    for(const k of signs) m.rod(knot,[k*.724,.412,-.221],[k*.724,.973,-.206],.03,.036)
    m.block(sage,[0,.929,-.221],[1.611,.128,.061],.014)
    for(let j=0;j<12;++j) m.turn(birch,[-.638+j*.116,.427,-.225],[[0,.017],[.05,.024],
      [.071,.017],[.255,.014],[.334,.022],[.377,.018],[.437,.016]],13)
    for(const k of signs) daisy(m,[.71*k,.925,-.185],.041)
    m.block(cream,[-.236,.476,.037],[.817,.084,.382],.038,.079)
    m.outline(cornflower,[-.236,.476,.037],oval(.812,.38,.076),.004)
  })
}

function cupOnMat(m: Workshop,pos: P) {
  m.at(pos,origin,()=>{
    m.block(cream,origin,[.293,.011,.257],.005)
    for (let j=-1;j<=1;j++) m.rod(rose,[-.143,.007,j*.107],[.143,.007,j*.107],.002)
    m.at([0,.008,0],origin,()=>cup(m))
  })
}

/** Chamomile and celery leaves from under the chopping board. A few
 * strays follow the same dark paths on every return. */
function scraps(h: Home) {
  const rng=random(791)
  const g=h.place('Peels, flour dust and spilled oats',origin)
  for(const [x,z] of [[-2.48,-2.08],[1.33,-.58],[-13.551,-1.71],[2.136,11.879]]) {
    for(let i=0;i<61;++i) {
      const a=tau*rng(), d=mix(.038,.624,rng())
      h.stamp(g,'Oats and little curls of peel',[x+d*sin(a),.004,z+d*cos(a)],[0,a,0],m=>{
        m.bead(birch,origin,[.007,.005,.014],8,4)
        m.tube(knot,[[0,.002,-.014],[0,.005,0],[0,.003,.014]],.0008,5)
      })
    }
  }
}

export function kitchen(h: Home, v: Visit) {
  hall(h,v)
  stores(h,v)
  supperRoom(h,v)
  scraps(h)
}
