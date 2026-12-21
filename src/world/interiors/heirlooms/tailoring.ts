import { brass, bronze, ebony, gilt, ivory, mahogany, rosewood, satinwood, silver, tone, walnut } from '../../../furniture/finishes'
import { leaf } from '../../../furniture/ornament'
import { oval, pi, radial, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { half } from '../../workshop'
import { brocade, darkWood, enamel, fabric, iron, velvet } from '../studio'
import { basket, cord, dial, exhibit, jade, oxblood, shoes } from './bench'
import { screen } from './eastEgg'

const { sin, cos }=Math

/** A gentleman's valet, cutaway front open around the cravat. */
export function valet(m:Workshop) {
  const serge=fabric(0x27323c)
  m.block(rosewood,[0,.077,0],[.564,.074,.438],.011,.071)
  m.outline(brass,[0,.095,0],oval(.565,.441,.071),.005)
  for (const k of signs) {
    for(const j of signs) m.turn(mahogany,[.213*j,0,.171*k],[[0,.029],[.022,.037],[.058,.029]],14)
    m.rod(walnut,[.197*k,.114,-.041],[.197*k,1.333,-.041],.024,.018,12)
  }
  m.rod(mahogany,[0,.11,-.077],[0,1.731,-.077],.032,.026,18)
  m.tube(walnut,[[-.283,1.529,0],[-.133,1.623,0],[0,1.647,0],[.163,1.608,0],[.263,1.53,0]],.039,12,19)
  m.turn(brass,[0,1.684,-.074],[[0,.028],[.044,.041],[.081,.019],[.127,.059],[.162,.033],[.176,0]],18)
  m.turn(fabric(0xfff1d4),[0,1.134,0],[[0,.156],[.224,.174],[.411,.171],[.481,.089],[.543,.073]],36,.632)
  const levels=[[.654,.257,.134],[.821,.24,.131],[1.073,.218,.123],[1.312,.226,.14],
    [1.453,.261,.139],[1.537,.291,.127],[1.581,.23,.098],[1.638,.093,.078]]
  const coat=(u:number,j:number):P=>{
    const [y,w,d]=levels[j]
    const gap=.207+.064*cos(j),a=gap+(tau-2*gap)*u
    return [w*sin(a),y-.058*cos(a)*sin(pi*j/7),d*cos(a)+.009*sin(11*a+j*.472)]
  }
  for(const k of signs) {
    m.patch(serge,64,7,(u,v,_i,j)=>[...coat(u,j),.87+.09*v,1.88*u,v],false,k<0)
    m.tube(serge,[[k*.241,1.536,.013],[k*.281,1.431,.011],[k*.29,1.26,.011],
      [k*.279,1.04,.04],[k*.259,.773,.097]], [.077,.079,.073,.059,.048],18,24)
    m.tube(ivory,[[k*.26,.782,.096],[k*.26,.743,.102]],.044,16)
    for(let j=0;j<4;j++) m.bead(brass,[k*.254,.818+.029*j,.142-j*.005],.008)
    m.tube(velvet(0x171a23),[[k*.081,1.627,.029],[k*.164,1.496,.101],[k*.129,1.408,.144],
      [k*.05,1.207,.149]],[.023,.056,.034,.014],10,15)
    m.tube(oxblood,[[0,1.568,.093],[k*.046,1.568,.108],[k*.066,1.568,.104]],[.011,.021,.029],12)
  }
  for(let i=0;i<3;i++) m.bead(gilt,[.066,1.149-i*.111,.129],[.014,.014,.008],12)
  m.bead(oxblood,[0,1.569,.124],[.014,.021,.012])
  m.block(ivory,[.194,1.391,.138],[.069,.028,.009],.002)
  m.block(serge,[.194,1.374,.139],[.081,.016,.011],.003)
  shoes(m,[0,.114,.024],false,ebony)
}

export function openTrunk(m:Workshop) {
  const hide=enamel(0x713c28)
  m.block(hide,[0,.147,0],[1.174,.294,.677],.026,.043)
  m.block(brocade,[0,.296,0],[1.097,.011,.594],.004)
  for(const y of [.037,.268]) m.outline(brass,[0,y,0],oval(1.178,.68,.047),.011)
  m.at([0,.317,-.311],[-.242,0,0],()=>{
    m.block(hide,[0,.297,0],[1.17,.596,.104],.018,.057)
    m.block(velvet(0x924734),[0,.297,.052],[1.093,.523,.019],.006)
    for(let i=-3;i<=3;i++) {
      const x=i*.146
      m.rod(bronze,[x,.097,.103],[x,.493,.103],.005)
      m.bead(brass,[x,.102,.118],.014,10)
      m.bead(brass,[x,.497,.118],.014,10)
      const p=fabric([0xd4a462,0x255159,0x924033,0xa98e9e,0xe9cca4,0x477288,0x414052][i+3])
      m.patch(p,10,18,(u,v)=>{
        const a=(u-.5)*(.042+.041*(1-v))
        return [x+a,.091+v*.397+.037*Math.abs(2*u-1)*(1-v)**6,.131+.013*sin(pi*u)+.006*sin(tau*v),
          .86+.16*cos(v*42+u*5),u,v]
      })
      m.at([x,.476,.135],[0,0,.765],()=>m.block(p,[0,0,0],[.053,.053,.017],.006))
    }
    m.rod(brass,[-.529,.252,.164],[.529,.252,.164],.005)
    for(const k of signs) m.block(bronze,[k*.391,.592,.037],[.054,.093,.025],.004)
  })
  for(const k of signs) {
    m.block(darkWood,[k*.398,.151,.342],[.041,.283,.014],.004)
    m.block(brass,[k*.398,.197,.353],[.071,.104,.024],.006)
    m.block(ebony,[k*.398,.204,.369],[.034,.041,.011])
    m.block(gilt,[k*.398,.213,.373],[.013,.069,.011])
    m.tube(brass,[[k*.572,.229,.026],[k*.58,.311,-.107],[k*.573,.569,-.31]],.011,6)
  }
  m.tube(hide,[[-.121,.17,.347],[-.079,.14,.415],[.083,.136,.41],[.122,.17,.347]],.021,9,15)
  for(let i=0;i<5;i++) {
    m.at([-.273,.323+i*.048,-.022],[0,.081*sin(i*4),0],()=>{
      const p=velvet([0x884242,0xcf9652,0x2e545d,0xa39eba,0xe1cfa6][i])
      m.block(p,[0,0,0],[.449,.048,.428],.014,.027)
      m.outline(tone(p,.77),[0,.009,0],oval(.449,.428,.029),.004)
    })
  }
  // Detachable starched collars and a pair of rolled silk socks.
  for(let j=0;j<4;j++) {
    const y=.331+.027*j
    m.turn(ivory,[.153,y,-.037],[[0,.118],[.081,.094],[.082,.089],[0,.111]],32,.752,false)
    m.bead(gilt,[.164,y+.032,.042],.007)
  }
  for (const k of signs) {
    m.at([.369,.382,.117*k],[0,0,half],()=>{
      m.disc(velvet(k>0 ? 0x65588b : 0xac5141),[0,0,0],.084,.171,23)
      for (const r of [.041,.063,.077]) m.hoop(ivory,[0,-.087,0],r,.003,24)
    })
  }
}

function treadle(m:Workshop) {
  for(const k of signs) {
    const x=.407*k
    for(const j of signs) {
      m.tube(iron,[[x,.021,.237*j],[x,.247,.164*j],[x,.557,.136*j],[x,.711,.207*j]],.024,8)
      m.bead(ebony,[x,.029,.237*j],[.031,.027,.047])
      m.rod(iron,[x,.067,.172*j],[x,.672,-.16*j],.013)
    }
    m.at([x,.393,0],[0,0,half],()=>m.hoop(bronze,[0,0,0],.159,.012,30))
  }
  m.rod(iron,[-.421,.211,0],[.421,.211,0],.022)
  m.at([0,.136,.04],[.172,0,0],()=>{
    for(let i=-9;i<=9;i++) m.block(iron,[.022*i,0,0],[.011,.014,.277])
    m.outline(iron,[0,0,0],oval(.442,.283,.026),.014)
  })
  m.block(walnut,[0,.739,0],[1.189,.059,.596],.012,.057)
  m.outline(brass,[0,.752,0],oval(1.19,.592,.057),.005)
  m.block(ebony,[0,.79,0],[.623,.047,.331],.011,.042)
  m.outline(gilt,[0,.814,0],oval(.563,.291,.041),.004)
  m.turn(ebony,[.173,.813,0],[[0,.089],[.019,.091],[.056,.071],[.198,.049],[.222,.057]],24)
  m.tube(ebony,[[.174,.993,0],[.122,1.054,0],[-.049,1.067,0],[-.18,1.039,0],[-.222,.991,0]],
    [.056,.064,.038,.042,.037],16,28)
  m.tube(gilt,[[.178,.845,.074],[.168,.993,.059],[.094,1.05,.053],[-.126,1.043,.041],
    [-.177,1.02,.047]],.0034,6,16)
  m.rod(silver,[-.219,1.11,0],[-.219,.817,0],.005)
  m.block(silver,[-.213,.828,0],[.027,.012,.061],.003)
  m.turn(brass,[.122,1.11,0],[[0,.024],[.011,.025],[.015,.019],[.069,.019],[.076,.024]],14)
  m.disc(oxblood,[.122,1.149,0],.024,.049)
  m.tube(oxblood,[[.134,1.152,.017],[-.192,1.118,.023],[-.226,.921,.029],[-.225,.827,0]],.0014,5)
  for(const y of [.354,1.023]) {
    const r=y<.6 ? .197:.117
    m.at([.362,y,0],[0,0,half],()=>{
      m.hoop(bronze,[0,0,0],r,.017,36)
      radial(12,a=>m.rod(iron,[0,0,0],[r*sin(a),0,r*cos(a)],.006))
      m.disc(brass,[0,0,0],.023,.079)
    })
  }
  for(const k of signs) m.rod(cord,[.362,.354,k*.197],[.362,1.023,k*.117],.005)
  m.patch(brocade,24,19,(u,v)=>{
    const t=Math.max(0,(v-.648)/.352)
    return [-.223+.338*(u-.5),.821+.009*cos(24*u-v*4)-.396*t*t,-.113+.673*v-.213*t,1,u,v]
  },false,true)
  for(let j=0;j<4;j++) {
    const z=j*.099-.147
    m.disc([jade,oxblood,ivory,mahogany][j],[.506,.81,z],.033,.082)
    for(const h of [.773,.851]) m.disc(satinwood,[.506,h,z],.041,.009,14)
  }
}

function cufflinks(m:Workshop) {
  m.block(rosewood,[0,.041,0],[.286,.081,.191],.006,.019)
  m.block(velvet(0x352d48),[0,.081,0],[.267,.011,.176],.004)
  m.at([0,.143,-.111],[-.176,0,0],()=>{
    m.block(rosewood,[0,0,0],[.281,.164,.023],.008)
    m.block(ivory,[0,0,.013],[.247,.132,.009])
    leaf(m,gilt,[0,-.039,.019],.087,.031)
  })
  m.at([-.058,.097,0],[-half,0,0],()=>dial(m,[0,0,0],.051,1,42))
  for(const k of signs) {
    m.disc(gilt,[.067,.096,k*.039],.017,.016,17)
    m.bead(jade,[.067,.104,k*.039],[.011,.006,.011])
  }
  for(let i=0;i<18;i++) m.hoop(gilt,[-.054+.076*sin(i*.316),.091,.026-.003*i],.008,.0014,10)
}

/** Striped milliner's boxes and a plaited, ribbon-bound boater. */
function hatboxes(m: Workshop) {
  for (let i=0; i<3; i++) {
    const r=.309-.034*i
    m.at([i*.019,.297*i,0],[0,-.239*i,0],()=>{
      m.disc(ivory,[0,.139,0],r,.277,36)
      radial(24,a=>m.patch(i===1 ? jade : oxblood,4,1,(u,v)=>{
        const t=a+.11*u
        return [(r+.002)*sin(t),v*.257,(r+.002)*cos(t)]
      }))
      m.disc(i===1 ? jade : oxblood,[0,.272,0],r+.011,.047,36)
      m.hoop(gilt,[0,.252,0],r+.011,.003,36)
      m.tube(darkWood,[[-.063,.238,r],[0,.136,r+.016],[.063,.238,r]],.005,6,16)
      m.block(satinwood,[0,.081,r+.004],[.106,.039,.012],.006)
    })
  }
  m.at([.038,.891,0],[0,.183,0],()=>{
    m.turn(satinwood,[0,0,0],[[0,.19],[.011,.19],[.015,.119],[.116,.119],[.122,.11]],36,.898)
    for(let j=0;j<7;j++) m.turn(ivory,[0,0,0],[[.04+j*.011,.12],[.043+j*.011,.12]],36,.9,false)
    m.turn(velvet(0x252e54),[0,0,0],[[.021,.123],[.067,.123]],36,.899,false)
    m.block(oxblood,[.09,.042,.078],[.058,.028,.019],.006)
  })
}

export function wardrobe(s:Stage) {
  exhibit(s,'Evening dress on the valet',[2.714,-1.68,-.49],.783,.563,valet)
  exhibit(s,'The milliner’s delivery',[.777,-3.362,0],.649,.649,hatboxes)
  exhibit(s,'Open tie trunk and starched collars',[2.401,.357,-.492],1.197,.844,openTrunk)
  exhibit(s,'A treadle machine and alterations',[-4.856,-1.829,half],1.213,.728,treadle)
  exhibit(s,'Lacquer dressing screen',[-3.878,2.894,2.11],1.514,.591,screen)
  exhibit(s,'Basket of returned linen',[-1.426,-.591,.189],.741,.591,m=>{
    basket(m,[0,0,0],.317,.465,false)
    for(let j=0;j<4;j++) m.block(fabric(0xfff3d8),[0,.41+.049*j,.021],[.415,.053,.309],.014,.041)
    m.at([.017,.589,.041],[0,-.126,0],()=>cufflinks(m))
  })
}
