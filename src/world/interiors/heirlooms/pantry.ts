import { brass, bronze, ebony, gilt, ivory, mahogany, marble, rosewood, satinwood, silver, tone, walnut } from '../../../furniture/finishes'
import { garland, shell } from '../../../furniture/ornament'
import { front, oval, pi, radial, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { half, random } from '../../workshop'
import { drawer } from '../curios'
import { cup, plate } from '../service'
import { copper, darkWood, enamel, fabric, field, flat, iron, porcelain } from '../studio'
import { accent, basket, dial, exhibit, jade, oxblood, stand } from './bench'

const { sin, cos }=Math

function notchedLoaf(m: Workshop, p: P, angle: number) {
  const wheat=flat(0xc88747)
  m.at(p,[0,angle,0],()=>{
    m.patch(wheat,32,56,(u,v)=>{
      const a=u*tau, t=(v-.5)*2, r=Math.max(0,1-t**4)**.42
      const cut=Math.max(0,-cos(v*10*pi+sin(a)*1.87))**9*Math.max(0,cos(a))
      return [.221*t,.071+(.086-.019*cut)*r*cos(a),.098*r*sin(a),.737+.19*cos(a)+.54*cut]
    },true)
    const rng=random(298)
    for(let i=0;i<54;i++) {
      const t=rng()*1.72-.86, a=(rng()-.5)*1.69
      const r=(1-t**4)**.42
      m.bead(ivory,[.221*t,.071+.087*r*cos(a),.097*r*sin(a)],[.006,.002,.002],6,3)
    }
  })
}

function fruit(m:Workshop, p:P, red:boolean) {
  const peel=enamel(red ? 0xae2921 : 0xa4aa52)
  m.turn(peel,p,[[-.05,.011],[-.046,.026],[-.027,.044],[.004,.052],[.023,.052],
    [.042,.041],[.048,.021],[.042,.011],[.033,.005]],16)
  m.rod(rosewood,[p[0],p[1]+.033,p[2]],[p[0]+.007,p[1]+.069,p[2]],.003)
  m.bead(flat(0x596d33),[p[0]+.025,p[1]+.057,p[2]],[.029,.004,.01],10,5)
}

function grinder(m:Workshop) {
  m.block(walnut,[0,.098,0],[.212,.195,.201],.011)
  m.block(mahogany,[0,.204,0],[.231,.028,.219],.005)
  field(m,rosewood,brass,[0,.081,.104],.129,.071,.016)
  m.bead(brass,[0,.081,.131],.017)
  m.turn(brass,[0,.216,0],[[0,.086],[.017,.092],[.023,.076],[.069,.059],
    [.142,.104],[.151,.107],[.149,.101],[.076,.047,.5]],28)
  m.hoop(gilt,[0,.367,0],.104,.006)
  m.rod(silver,[0,.274,0],[0,.431,0],.009)
  m.tube(iron,[[0,.392,0],[.057,.409,0],[.119,.42,0],[.152,.428,0]],.009)
  m.turn(ebony,[.149,.427,0],[[0,.017],[.036,.029],[.063,.022],[.068,0]],20)
  for(let i=0;i<8;i++) m.bead(flat(0x472e21),[.153+.042*sin(i*2.4),.005,.103+.037*cos(i*1.86)],[.009,.005,.006])
}

function scale(m:Workshop) {
  m.block(oxblood,[0,.029,0],[.436,.057,.334],.018,.074)
  m.turn(oxblood,[0,0,0],[[.053,.167],[.091,.17],[.136,.114],[.245,.098],[.277,.112]],30)
  m.at([0,.248,.033],front,()=>m.disc(oxblood,[0,0,0],.188,.216,36))
  dial(m,[0,.249,.167],.178,12,8)
  m.rod(brass,[0,.248,0],[0,.465,0],.036)
  m.turn(silver,[0,.451,0],[[0,.083],[.031,.161],[.079,.253],[.11,.267],[.12,.262],[.087,.247],[.034,.144]],32)
  m.hoop(brass,[0,.557,0],.266,.007,36)
  radial(7,(a,i)=>fruit(m,[.145*sin(a),.581,.145*cos(a)],i%3!==0))
  for(let i=0;i<4;i++) fruit(m,[.061*sin(i*1.66),.641,.063*cos(i*1.66)],i%2===0)
}

function baking(m:Workshop) {
  stand(m,1.717,.814,.847,walnut)
  m.block(satinwood,[0,.879,0],[1.72,.061,.82],.009,.048)
  m.at([-.413,.912,.032],[0,.465,0],()=>grinder(m))
  m.turn(copper,[.159,.912,-.055],[[0,.077],[.017,.105],[.062,.151],[.124,.181],
    [.177,.201],[.179,.195],[.14,.178],[.066,.139]],36)
  m.disc(ivory,[.159,1.003,-.055],.142,.007,24)
  m.tube(walnut,[[.179,1.009,-.06],[.245,1.172,-.117],[.289,1.27,-.143]],.013)
  for(let j=0;j<4;j++) {
    const x=-.544+j*.063
    m.bead(flat(j%2 ? 0xdfb493 : 0xfff7e2),[x,.952,.267],[.029,.042,.03],14,8)
  }
  notchedLoaf(m,[.57,.923,.137],.991)
  m.at([.087,.951,.269],[0,.081,half],()=>{
    m.disc(walnut,[0,0,0],.014,.587)
    m.disc(satinwood,[0,0,0],.041,.371)
    for(const k of signs) m.disc(brass,[0,k*.196,0],.024,.014)
  })
  for(const k of signs) {
    m.block(mahogany,[k*.411,.249,0],[.791,.041,.618],.007)
    basket(m,[k*.411,.27,.014],.271,.17,false)
  }
}

function produce(m: Workshop) {
  stand(m,1.773,.856,.842,walnut)
  m.at([-.396,.843,.019],[0,.097,0],()=>scale(m))
  basket(m,[.361,.843,0],.322,.184)
  radial(9,(a,i)=>fruit(m,[.366+.206*sin(a),1.049,.137*cos(a)],i%3===1))
  for(let j=0;j<4;j++) {
    const x=.35+.106*sin(j*1.57),z=.097*cos(j*1.57)
    fruit(m,[x,1.113,z],true)
  }
  for(let j=0;j<3;j++) {
    m.turn(brass,[-.291+.083*j,.844,.298],[[0,.033],[.043,.031],[.056,.021],[.067,.023],[.079,.009]],18)
  }
  m.block(mahogany,[0,.194,0],[1.577,.047,.667],.007)
  for(const k of signs) {
    m.turn(flat(k<0 ? 0xc7a586 : 0xe3dac8),[k*.334,.218,0],[[0,.173],[.061,.181],[.284,.211],[.318,.217],[.324,.205],[.242,.18]],22)
    for(let i=0;i<10;i++) m.bead(flat(i%2 ? 0x78883d : 0xb48441),[k*.333+.13*sin(i*2.4),.531+.042*cos(i*2.41),.116*cos(i*2.4)],.067,12,7)
  }
}

/** Rack over the work aisle: moulds, colanders, nested whisks, garlic and
 * drying herbs. The lowest hanging bundles clear the cast and the walker. */
function rack(m:Workshop, east:boolean) {
  const width=2.234
  for (const h of [2.61,2.687]) m.outline(bronze,[0,h,0],oval(width,.615,.296,12),.019,9)
  for(const k of signs) for(const j of signs) {
    m.rod(iron,[k*.828,2.61,j*.301],[k*.617,3.297,j*.231],.012)
    m.bead(gilt,[k*.828,2.632,j*.301],.033)
  }
  for(let j=-4;j<=4;j++) {
    const x=j*.21, z=j%2 ? .292:-.292
    m.tube(brass,[[x,2.697,z-.031],[x,2.699,z+.026],[x,2.579,z+.027],
      [x,2.557,z-.024],[x,2.593,z-.021]],.006,6,14)
    if(j===1||j===-3||j===3) {
      const tin=j===-3 ? silver:copper
      m.rod(brass,[x,2.572,z],[x,2.463,z],.009)
      m.at([x,2.372,z],[half,0,0],()=>{
        m.flutes(tin,[0,0,0],13,[[0,.152,0],[.023,.147,.013],[.119,.128,.021],[.147,.117,.011],[.159,.106,0]],.236)
        m.turn(tin,[0,0,0],[[.159,.107],[.166,.086],[.154,.043],[.147,.028]],27)
        m.hoop(gilt,[0,.009,0],.151,.009,32)
        m.disc(tone(tin,.46),[0,0,0],.145,.003,24)
      })
    } else if(j===0||j===-2) {
      m.rod(walnut,[x,2.561,z],[x,2.331,z],.016)
      radial(7,a=>m.at([x,2.349,z],[0,a,0],()=>{
        m.tube(silver,[[0,0,0],[.032,-.101,0],[.041,-.179,0],[0,-.228,0],[-.041,-.179,0],[-.027,-.081,0],[0,0,0]],.0024,5,17)
      }))
    } else {
      const herbs=east || j%3===0
      for(let n=0;n<17;n++) {
        const a=n*2.4, d=.089*Math.sqrt(n/17), y=2.19+.156*cos(n*1.78)
        const top:P=[x+d*sin(a),y,z+d*cos(a)]
        m.rod(flat(0x777344),[x,2.572,z],top,.0035,.002,5)
        if(herbs) m.at(top,[0,a,0],()=>{
          for(const k of signs) m.tube(flat(k<0 ? 0x60773a : 0x788950),[[0,.086,0],[k*.023,.056,0],
            [k*.042,.032,.01],[k*.069,-.016,.01]],[.002,.017,.02,.001],5)
        })
        else m.bead(flat(n%2 ? 0xe2cf9d : 0xe3dcc2),top,[.031,.039,.033],10,6)
      }
      m.disc(oxblood,[x,2.494,z],.034,.027,16)
    }
  }
}

function milk(m: Workshop) {
  m.turn(silver,[-.093,0,-.112],[[0,.189],[.042,.193],[.061,.179],[.447,.181],[.502,.139],
    [.533,.106],[.589,.106],[.603,.125],[.624,.127],[.636,.061]],30)
  for (const [y,r] of [[.047,.194],[.413,.18],[.601,.121]]) m.hoop(bronze,[-.093,y,-.112],r,.009,30)
  m.tube(brass,[[-.166,.633,-.11],[-.14,.677,-.11],[-.05,.677,-.11],[-.021,.633,-.11]],.011,8,14)
  for (const k of signs) m.at([-.09+k*.173,.421,-.112],[0,0,half],()=>m.hoop(iron,[0,0,0],.063,.01))
  m.at([.096,0,.223],[0,-.049,0],()=>{
    m.block(walnut,[0,.027,0],[.396,.053,.245],.007)
    for (const k of signs) {
      m.outline(iron,[0,.127+.045*k,0],oval(.388,.248,.021),.005)
      for(let j=-1;j<=1;j++) {
        const p:P=[j*.123,.054,k*.053]
        m.turn(porcelain,p,[[0,.048],[.141,.048],[.183,.025],[.218,.022],[.224,.029]],18)
        m.disc(k<0 ? jade:oxblood,[p[0],.281,p[2]],.03,.009,18)
      }
      m.tube(iron,[[.184*k,.03,.117],[.184*k,.321,.071],[.184*k,.348,0],
        [.184*k,.321,-.071],[.184*k,.03,-.117]],.007,7,12)
    }
    m.rod(walnut,[-.184,.348,0],[.184,.348,0],.014)
  })
}

function cruet(m: Workshop) {
  m.block(silver,[0,.005,0],[.244,.01,.126],.004,.029)
  for(const k of signs) {
    const sauce=enamel(k<0 ? 0x764126 : 0xa68839)
    m.turn(sauce,[k*.061,.009,0],[[0,.031],[.011,.039],[.072,.038],[.097,.026],
      [.127,.014],[.149,.014],[.154,.018]],21)
    m.turn(gilt,[k*.061,.162,0],[[0,.016],[.008,.019],[.014,.011],[.026,.015],[.031,0]],12)
    m.hoop(brass,[k*.061,.068,0],.05,.0034,22)
  }
  m.rod(brass,[0,.009,0],[0,.164,0],.0046)
  m.at([0,.191,0],front,()=>m.hoop(brass,[0,0,0],.026,.004,18))
}

export function kitchenThings(s:Stage) {
  const east=s.id==='eastKitchen'
  accent(s,'The overhead batterie de cuisine',[0,0,-2.379],0,m=>rack(m,east))
  exhibit(s,east ? 'Provision scale and apples' : 'Bread, eggs and a hand mill',
    [-3.306,-1.904,.208],1.819,.889,east ? produce : baking)
  exhibit(s,'Creamery churn and wire bottle carrier',[3.433,-2.081,-.307],.817,.865,milk)
  accent(s,'Salt, oil and vinegar',[east ? .518 : .836,.774,east ? .211 : -.383],-.194,cruet)
  accent(s,'The prep counter',[5.294,.98,-1.374],-half,m=>{
    if(east) grinder(m)
    else scale(m)
  })
  accent(s,'On the draining board',[-5.294,.979,-1.068],half,m=>{
    notchedLoaf(m,[0,.009,0],.33)
    cup(m,[.327,0,.049])
  })
  exhibit(s,'Scullery hamper and washboard',[3.573,3.923,pi],1.128,.712,m=>{
    basket(m,[-.116,0,0],.412,.501,false)
    m.at([.289,.637,-.041],[-.178,0,-.149],()=>{
      m.block(walnut,[0,0,0],[.379,.691,.034],.006)
      for(let j=0;j<25;j++) m.rod(silver,[-.149,j*.019-.241,.023],[.149,j*.019-.241,.023],.009)
      m.block(iron,[0,.28,.022],[.127,.017,.006])
    })
    for(let j=0;j<3;j++) m.block(fabric(j%2 ? 0x879e99 : 0xeeebd9),[-.198,.471+j*.046,.044],[.369,.052,.324],.018,.046)
  })
}

/** Silver service and covered dishes on the dining-room side. */
export function cloche(m: Workshop,p:P) {
  m.at(p,[0,0,0],()=>{
    m.turn(silver,[0,0,0],[[0,.168],[.013,.216],[.021,.238],[.031,.223],[.023,.204]],36)
    m.turn(silver,[0,0,0],[[.023,.197],[.037,.211],[.061,.197],[.124,.169],
      [.161,.108],[.176,.043],[.18,.031]],40)
    m.hoop(brass,[0,.03,0],.23,.005,36)
    m.hoop(gilt,[0,.045,0],.204,.005,36)
    m.at([0,.21,0],front,()=>m.hoop(brass,[0,0,0],.034,.008,22))
  })
}

export function urn(m:Workshop,x:number) {
  m.at([x,0,0],[0,0,0],()=>{
    m.turn(silver,[0,0,0],[[0,.137],[.023,.142],[.046,.11],[.082,.076],[.126,.058],[.181,.112],
      [.236,.158],[.381,.165],[.441,.113],[.462,.123],[.489,.141],[.526,.083],[.531,.031]],36)
    m.flutes(brass,[0,0,0],28,[[.184,.119,0],[.229,.157,.008],[.269,.172,.013],[.387,.166,0]],.057)
    for(const [y,r] of [[.239,.166],[.371,.166],[.479,.139]]) m.hoop(gilt,[0,y,0],r,.007,32)
    m.turn(ebony,[0,0,0],[[.526,.026],[.553,.021],[.577,.033],[.599,0]],16)
    for(const k of signs) m.tube(brass,[[k*.127,.38,0],[k*.197,.449,0],[k*.233,.407,0],[k*.212,.334,0],
      [k*.17,.309,0]],.014,8,18)
    m.tube(brass,[[0,.24,.146],[0,.232,.243],[0,.189,.262]],.016,9,12)
    m.rod(ebony,[0,.231,.236],[0,.303,.256],.009)
    m.rod(ebony,[-.034,.303,.256],[.034,.303,.256],.01)
  })
}

export function dresser(m:Workshop) {
  stand(m,1.651,.599,.837,rosewood)
  m.block(darkWood,[0,1.548,-.213],[1.637,1.437,.097],.009)
  for(const k of signs) {
    m.block(mahogany,[k*.78,1.517,-.013],[.063,1.414,.473],.008)
    drawer(m,[k*.371,.63,.231],.728,.224)
    m.block(mahogany,[k*.37,.641,0],[.727,.241,.456])
  }
  for (let i=0;i<3;i++) {
    const h=.849+i*.441
    m.block(mahogany,[0,h,-.026],[1.657,.051,.51],.007)
    for(let j=-2;j<=2;j++) {
      m.at([.289*j,h+.162,-.065],[1.301,0,0],()=>plate(m,[0,0,0],.138))
      if (i<2 && j%2===0) cup(m,[.281*j,h+.029,.107])
    }
    m.rod(gilt,[-.777,h+.111,.196],[.777,h+.111,.196],.007)
  }
  m.block(rosewood,[0,2.24,-.041],[1.756,.137,.541],.018)
  garland(m,[0,2.267,.246],1.166,brass)
  shell(m,[0,2.226,.264],.151)
}

export function luncheon(s:Stage) {
  exhibit(s,'Blue china on the Welsh dresser',[2.387,-3.142,-.143],1.793,.596,dresser)
  exhibit(s,'The silver luncheon service',[-1.622,-3.067,.176],1.929,.797,m=>{
    stand(m,1.912,.777,.822)
    m.block(marble,[0,.841,0],[1.899,.036,.764],.007,.044)
    m.at([0,.861,-.053],[0,0,0],()=>{
      urn(m,-.622)
      cloche(m,[.037,0,.051])
      cloche(m,[.599,0,.024])
    })
  })
  for(const k of signs) accent(s,'Cruet stand',[k*.918,.773,0],k*.237,cruet)
  exhibit(s,'Fresh baguettes and fruit',[1.682,1.644,-.173],.859,.681,m=>{
    stand(m,.813,.638,.756,mahogany)
    basket(m,[0,.757,0],.311,.161)
    for(const k of signs) notchedLoaf(m,[.111*k,.948,0],1.4)
    for(let j=-1;j<=1;j++) fruit(m,[.119*j,.969,.164],j===1)
  })
}
