import { brass, ebony, gilt, ivory, mahogany, paint, rosewood, satinwood, silver, tone, walnut } from '../../../furniture/finishes'
import { leaf } from '../../../furniture/ornament'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { half, random } from '../../workshop'
import { envelope, paper } from '../curios'
import { cup, plate } from '../service'
import { darkWood, enamel, fabric, flat, iron, print, velvet } from '../studio'
import { exhibit, oxblood, shoes, stand } from './bench'
import { armillary, cabinets, longcase, pieces } from './collections'
import { musicRoom } from './music'
import { cloche, urn } from './pantry'

const { sin, cos, abs } = Math

function serviceTable(m: Workshop) {
  m.turn(rosewood,[0,0,0],[[0,.359],[.046,.396],[.084,.286],[.143,.167],[.297,.089],
    [.568,.061],[.628,.159],[.688,.291],[.723,.492],[.759,.512]],40)
  m.hoop(brass,[0,.744,0],.513,.014,44)
}

function coupe(m: Workshop, p: P, full: boolean) {
  m.turn(paint('prism',0xd2ece5),p,[[0,.036],[.004,.036],[.009,.007],[.016,.003],[.089,.003],
    [.104,.026],[.113,.051],[.138,.062],[.157,.064],[.153,.061],[.125,.056],[.109,.011]],18)
  if (full) m.turn(enamel(0xe6aa42),p,[[.113,.024],[.124,.054],[.143,.058]],18)
  m.hoop(gilt,[p[0],p[1]+.154,p[2]],.063,.0018,16,4)
}

function champagne(m: Workshop) {
  serviceTable(m)
  for(let layer=0;layer<5;layer++) {
    const n=5-layer,y=.761+layer*.157
    for(let i=0;i<n;i++) for(let j=0;j<n;j++) {
      const x=.132*(i-(n-1)/2), z=.132*(j-(n-1)/2)
      coupe(m,[x,y,z],true)
    }
  }
}

/** Return to the same place after the guests have gone. The tower is
 * gone; a forgotten opera mask trails its two silk ties over the edge. */
function afterParty(m:Workshop) {
  serviceTable(m)
  for(const k of signs) {
    coupe(m,[-.257+.071*k,.761,-.112],false)
    coupe(m,[.214,.761,k*.179],k===1)
    m.rod(satinwood,[-.21,.778,.019*k],[-.177,.778,.027*k],.016,.014)
  }
  m.at([-.14,.829,.148],[.121,0,half-.168],()=>coupe(m,[0,0,0],false))
  m.at([0,.803,.304],[-1.063,.081,.08],()=>{
    for(const k of signs) {
      m.at([.051*k,0,0],[0,0,-k*.241],()=>{
        m.patch(velvet(0x50314d),28,6,(u,v)=>{
          const r=.037+v*.033
          return [r*sin(tau*u),.72*r*cos(tau*u),.01*sin(v*pi),1,u,v]
        },true)
        m.tube(gilt,sequence(28,j=>[.062*sin(tau*j/28),.043*cos(tau*j/28),.008]),.003,5,0,true)
        radial(12,a=>m.bead(ivory,[.051*cos(a),.036*sin(a),.011],.004))
      })
    }
    for(let i=0;i<4;i++) m.at([.083,.029,0],[0,0,.186-.248*i],
      ()=>leaf(m,i%2 ? gilt : oxblood,[0,0,0],.182+.03*i,.024,.02))
  })
  for(const k of signs) m.tube(velvet(0x523957),[[k*.112,.797,.314],[k*.119,.77,.428],
    [k*.151,.754,.518],[k*.133,.561,.549]],.008,7,19)
  for(let i=0;i<21;i++) m.bead(oxblood,[.138*cos(i*2.4),.762,.159*sin(i*1.29)],[.011,.002,.018])
}

/** The saddle pad is one folded fabric patch. Shaped leather panels hang
 * below the raised pommel/cantle; let the stirrup leathers fall free. */
function tack(m:Workshop) {
  const leather=enamel(0x7f4023)
  for(const d of signs) {
    for(const k of signs) {
      m.rod(walnut,[d*.294,.016,k*.267],[d*.294,.886,-k*.034],.03,.037)
      m.bead(brass,[d*.294,.907,-k*.039],.039)
    }
    m.rod(walnut,[d*.294,.328,-.161],[d*.294,.328,.161],.019)
  }
  m.rod(mahogany,[-.432,.841,0],[.428,.841,0],.068)
  m.rod(mahogany,[-.31,.268,0],[.31,.268,0],.017)
  const form=(u:number,v:number):P=>{
    const t=2*v-1
    return [(u-.5)*.752,.926-.338*t*t+.012*cos(u*28)*t*t,.214*sin(t*half)]
  }
  m.patch(velvet(0x235c4f),32,36,form,false,true)
  for(const v of [.042,.948]) m.tube(satinwood,sequence(28,i=>form(i/27,v)),.008)
  m.patch(leather,30,24,(u,v)=>{
    const a=2*u-1,b=2*v-1
    return [.341*a,.997+.138*a*a-.047*b*b+.023*sin(5*a),b*(.124-.041*a),.86+.13*cos(4*a)]
  },false,true)
  for(const k of signs) {
    const panel=(u:number,v:number):P=>[(u-.5)*(.496-.144*(1-v)**2)+.04-.081*(1-v),
      .501+.499*v+.077*(u-.5)**2+.051*cos(pi*(u+.5)),k*(.231-.089*v**5+.013*sin(u*pi))]
    m.patch(leather,22,21,panel,false,k<0)
    m.tube(darkWood,sequence(24,i=>panel(i/23,.016)),.008)
    const z=k*.271
    m.tube(darkWood,[[.06,.951,k*.134],[.047,.879,z],[.019,.552,z],[-.017,.382,z]],.012,8,18)
    m.tube(silver,[[-.092,.251,z],[-.061,.347,z],[-.017,.379,z],[.031,.364,z],[.072,.261,z],
      [-.092,.251,z]],.009,8,25)
    m.block(iron,[-.016,.255,z],[.146,.016,.071],.005)
    m.tube(leather,[[k*.193,1.027,-.139],[k*.308,1.123,0],[k*.244,1.024,.151]],.061,10,14)
  }
  shoes(m,[.582,0,.066],true)
}

function ribbons(m:Workshop) {
  stand(m,1.112,.492,.798)
  for(let i=-1;i<=1;i++) {
    const x=.323*i, h=i===0?1.414:1.279
    const ribbon=velvet([0x325288,0xa82f33,0x246f61][i+1])
    m.turn(darkWood,[x,.798,0],[[0,.102],[.016,.116],[.03,.101],[.061,.089],[.076,.096]],16)
    m.turn(silver,[x,.867,0],[[0,.071],[.034,.068],[.068,.019],[h-1.083,.023],
      [h-1.049,.091],[h-.957,.109],[h-.869,.137],[h-.861,.126],[h-.941,.102]],24)
    for(const k of signs) {
      m.tube(gilt,[[x+k*.106,h-.13,0],[x+k*.152,h-.104,0],[x+k*.172,h-.024,0],[x+k*.131,h-.044,0]],
        .007,7,11)
      m.patch(ribbon,5,14,(u,v)=>[x+k*(.014+.043*(1-v))+(u-.5)*.032,
        h-.408+v*.29,.126+.013*sin(7*v),1,u,v])
    }
    m.at([x,h-.113,.133],front,()=>{
      m.patch(ribbon,60,4,(u,v)=>{
        const r=.022+.043*(1-v)
        return [r*sin(tau*u),.009*sin(tau*20*u),r*cos(tau*u)]
      },true)
      m.disc(gilt,[0,.009,0],.024,.017,18)
    })
  }
}

/** A dust sheet stretched over a high-backed chair, with extra folds where
 * the linen collects at the feet. No duplicate hidden furniture beneath. */
export function forgotten(m:Workshop) {
  const linen=fabric(0xdfd6c2)
  const path=(u:number,v:number):P=>{
    const a=tau*u, x=sin(a), z=cos(a), r=(abs(x)**8+abs(z)**8)**(-1/8)
    const b=Math.max(0,-z*r)**5
    const ripple=.019*sin(21*a+4*v)+.009*sin(33*a-6*v)
    const fullness=(1-v**4)*(.373+.026*(1-v))+.049*(1-v)**13
    const lobe=(1-v**3)*ripple
    const y=.013+v*.514+.613*b*sin(pi*v)**1.17+.164*sin(pi*v)+.008*cos(a*6)*(1-v)
    return [(fullness*r+lobe)*x,y,(fullness*r+lobe)*z-.061*v]
  }
  m.patch(linen,112,34,(u,v)=>{
    const [x,y,z]=path(u,v)
    return [x,y,z,.73+.19*v+.085*sin(u*21*tau+v*4),u*3,v]
  },true)
  m.tube(tone(linen,.72),sequence(112,i=>path(i/112,.027)),.005,6,0,true)
  for(const k of signs) {
    m.tube(tone(linen,.811),sequence(27,i=>path(k<0 ? .131:.869,i/27)),.005)
  }
}

function breakfast(m:Workshop) {
  stand(m,1.233,.714,.739,mahogany)
  m.block(fabric(0xe8dbc1),[0,.744,0],[1.204,.009,.681],.003,.043)
  m.at([.312,.75,-.055],[0,.146,0],()=>urn(m,0))
  cloche(m,[-.309,.75,-.029])
  cup(m,[.077,.751,.196],true)
  plate(m,[-.084,.749,-.191],.098,false)
  for(const k of signs) {
    m.turn(ivory,[-.066*k-.074,.768,-.191],[[0,.03],[.011,.024],[.047,.012],[.064,.031],[.088,.037]],16)
    m.bead(flat(0xdfbd98),[-.066*k-.074,.867,-.191],[.032,.041,.032],12,7)
  }
  paper(m,[-.284,.751,.207],print.tribune,-.067,.231,.142)
}

function condolences(m:Workshop) {
  m.turn(darkWood,[0,0,0],[[0,.252],[.034,.271],[.08,.187],[.111,.073],[.213,.057],
    [.296,.076],[.846,.041],[.911,.133],[.968,.174]],26)
  m.at([0,.979,0],[.258,0,0],()=>{
    m.block(rosewood,[0,0,0],[.861,.064,.476],.009,.034)
    m.block(gilt,[0,.061,.207],[.792,.029,.022],.006)
    m.block(ebony,[0,.047,0],[.567,.019,.361],.004)
    for(const k of signs) {
      m.at([k*.129,.063,0],[0,0,-.046*k],()=>{
        m.block(ivory,[0,0,0],[.251,.029,.329],.006)
        for(let j=0;j<12;j++) m.block(tone(silver,.61),[0,.015,.023*j-.116],[.196,.0005,.0012])
      })
    }
    m.rod(ebony,[.113,.091,.071],[.253,.09,.129],.005)
    m.rod(brass,[.082,.09,.058],[.116,.091,.071],.001,.005)
    m.turn(enamel(0x143c46),[.348,.036,-.112],[[0,.044],[.068,.044],[.074,.031],[.086,.031]],12)
    m.disc(gilt,[.348,.126,-.112],.036,.015,14)
    for(let i=0;i<4;i++) envelope(m,[-.309,.056+.007*i,.027],.123*i+half)
  })
}

export function wreath(m: Workshop) {
  for (const k of signs) m.rod(walnut,[.391*k,.014,.124],[0,1.647,-.056],.022)
  m.rod(rosewood,[0,.017,-.326],[0,1.656,-.061],.021)
  m.at([0,1.344,.058],front,()=>m.hoop(flat(0x243620),[0,0,0],.45,.084,60,12))
  const rng=random(247)
  radial(44,(a,i)=>{
    const r=.45+.044*sin(i*2.4), top:P=[r*sin(a),1.344+r*cos(a),.137]
    m.at(top,[0,0,-a],()=>{
      for(const k of signs) m.at([0,0,0],[0,0,1.067*k],()=>{
        leaf(m,flat(k>0 ? 0x43512a : 0x2a4e32),[0,0,0],.147+.049*rng(),.046,.012)
      })
      if(i%2) return
      radial(10,angle=>m.at([0,0,.014],[.238,0,angle],()=>{
        leaf(m,flat(i%3 ? 0xfff3db : 0xeed8bd),[0,0,.017],.061,.023,.003)
      }))
      m.bead(flat(0xb18943),[0,0,.048],.021)
    })
  })
  for(const k of signs) {
    m.patch(velvet(0x241f2d),7,21,(u,v)=>[.063*k+(u-.5)*.113+.093*k*(1-v),
      .313+.637*v+.037*cos(u*tau)*(1-v),.214+.017*sin(12*v)+.025*sin(u*pi),1,u,v])
    m.tube(velvet(0x241e2c),[[0,.943,.267],[k*.146,1.017,.29],[k*.216,.934,.214],
      [k*.183,.867,.242],[0,.932,.283]],.039,8,20)
  }
}

function metronome(m: Workshop) {
  stand(m,.681,.493,.729)
  for(let j=0;j<3;j++) paper(m,[.131,.731+j*.007,.001],print.music,j*.06,.198,.269)
  m.mould(mahogany,[-.149,.733,0],[[0,oval(.166,.133,.009)],[.032,oval(.161,.129,.009)],
    [.291,oval(.059,.038,.009)]])
  m.at([-.149,.774,.066],[-.169,0,0],()=>{
    m.block(ebony,[0,.113,0],[.041,.221,.005])
    for(let i=0;i<19;i++) m.rod(ivory,[-.02,i*.011,.004],[.011,i*.011,.004],.001)
    m.rod(gilt,[0,.005,.009],[.057,.231,.019],.004)
    m.block(brass,[.028,.109,.014],[.021,.038,.024],.003)
  })
  m.bead(brass,[-.149,1.027,0],.019)
}

export function stateHall(s:Stage) {
  const quiet=s.id==='sleepless'||s.id==='dawn'
  longcase(s)
  cabinets(s)
  if(s.id==='singing'||s.id==='piano') {
    musicRoom(s)
    if(s.id==='singing') exhibit(s,'Tower of champagne coupes',[-1.432,.873,0],1.033,1.033,champagne)
    else exhibit(s,'Metronome and manuscripts',[-1.473,1.123,.351],.689,.524,metronome)
  } else if(s.id==='gallery') {
    exhibit(s,'Brass armillary and celestial circles',[-.969,-3.283,.26],.818,.843,armillary)
    exhibit(s,'Velvet gallery barrier',[-2.434,-1.667,.073],.417,1.937,m=>{
      for(const k of signs) m.turn(brass,[0,0,k*.79],[[0,.162],[.019,.17],[.071,.081],[.129,.03],
        [.923,.018],[.944,.047],[.976,.031],[1.041,.063],[1.109,0]],20)
      m.tube(velvet(0x8a292d),[[0,.96,-.776],[0,.59,0],[0,.96,.776]],.031,12,41,false,.037)
    })
    exhibit(s,'Prized silver and rosettes',[-2.112,3.774,pi],1.162,.511,ribbons)
  } else if(s.id==='riders') {
    exhibit(s,'Visiting saddle, irons and riding boots',[-2.103,-2.502,.291],1.503,.759,tack)
    exhibit(s,'The winning colors',[-1.742,1.829,.168],1.14,.516,ribbons)
    exhibit(s,'Armillary and meridian',[-3.928,3.136,.624],.896,.902,armillary)
  } else if(quiet) {
    exhibit(s,'High-backed chair under linen',[-2.128,-2.389,.142],.934,.931,forgotten)
    exhibit(s,'Rolled carpets and boxed canvases',[-3.711,2.641,.556],1.233,.989,pieces)
    if(s.id==='dawn') exhibit(s,'Coffee laid out at daybreak',[-1.476,1.737,.191],1.269,.724,breakfast)
    else exhibit(s,'Opera mask and empty coupes',[-1.432,.873,0],1.033,1.033,afterParty)
  } else {
    exhibit(s,'Laurel and black silk',[-1.91,-2.348,.287],1.32,.728,wreath)
    exhibit(s,'A book of callers',[-1.297,1.652,.222],.889,.579,condolences)
    exhibit(s,'Canvases waiting for collection',[-3.621,2.516,.477],1.241,.971,pieces)
  }
}
