import { brass, bronze, gilt, ivory, mahogany, paint, rosewood, satinwood, tone, walnut } from '../../../furniture/finishes'
import { leaf as foliage } from '../../../furniture/ornament'
import { front, mix, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../stage'
import { random } from '../../workshop'
import { copper, darkWood, enamel, fabric, flat, frame, iron, print, velvet } from '../studio'
import { accent, basket, cord, dial, exhibit, jade, oxblood, shoes, stand } from './bench'

const { sin, cos, sqrt } = Math

/** A half-built pond yacht. The bow is finer and higher than the counter;
 * line, reef points, blocks and turnbuckles are real geometry. */
function pondYacht(m: Workshop) {
  stand(m,1.32,.522,.766,walnut)
  m.block(rosewood,[0,.809,0],[.693,.075,.227],.013,.035)
  for(const k of signs) {
    m.turn(brass,[k*.227,.826,0],[[0,.048],[.031,.039],[.061,.019],[.124,.014],[.145,.063]],18)
    m.block(gilt,[0,.807,k*.117],[.261,.041,.006])
  }
  const section = (u:number, v:number): P => {
    const x = (u-.5)*1.141
    const fullness = Math.max(0,sin(pi*(u+.062*sin(pi*u))))**.625
    return [x,.931+.124*(1-fullness*cos(v*pi/2))+.046*u**5,.142*fullness*sin(v*pi/2)]
  }
  m.patch(oxblood,42,10,(u,v)=>section(u,-1+2*v))
  m.patch(satinwood,42,1,(u,v)=>{
    const [x,y,z] = section(u,1-2*v)
    return [x,y+.043,z]
  })
  for(const k of signs) {
    m.patch(jade,42,1,(u,v)=>{
      const [x,y,z] = section(u,k)
      return [x,y+.057*v,z]
    },false,k<0)
    m.tube(ivory,sequence(43,i=>{
      const [x,y,z] = section(i/42,k)
      return [x,y+.056,z]
    }),.007)
  }
  m.block(mahogany,[-.123,1.121,0],[.246,.071,.133],.008)
  m.block(ivory,[-.123,1.161,0],[.263,.024,.142],.005)
  m.rod(walnut,[.083,1.09,0],[.083,2.039,0],.017,.009,12)
  m.rod(walnut,[-.473,1.198,0],[.09,1.168,0],.012)
  m.rod(mahogany,[.406,1.1,0],[.64,1.16,0],.01)
  for(const end of [-.548,.638]) m.rod(cord,[end,1.144,0],[.083,2.009,0],.002)
  for(const k of signs) {
    const fore=k>0
    const sail=(u:number,v:number):P=>{
      const x=fore ? .124+.447*u : .062-.51*u
      return [mix(x,.083,v),1.201+v*(fore ? .678 : .793)-.029*sin(u*pi)*(1-v),
        .124*sin(pi*u)*(1-v)*sin(.45+v*pi*.75)]
    }
    for(const outer of signs) m.patch(fabric(fore?0xffefc9:0xe5d2ab),18,16,(u,v)=>{
      const [x,y,z] = sail(u,v)
      return [x,y,z+outer*.0005,.764+.19*sin(u*pi),u,v]
    },false,outer!==k)
    for(const v of [.016,.19,.38,.56,.74]) m.tube(fabric(0xbda483),sequence(19,i=>sail(i/18,v)),.0018,4)
    m.rod(cord,[.092,1.977,0],[-.223,1.106,.121*k],.002)
    m.bead(brass,[-.222,1.116,.121*k],.01,8)
  }
  m.patch(oxblood,12,2,(u,v)=>[.084-u*.19,2.037-.092*(1-u)*(1-v)-.033*u,.021*sin(u*tau)],false,true)
  m.turn(walnut,[.501,.767,.114],[[0,.047],[.007,.047],[.01,.031],[.068,.031],[.071,.047],[.08,.047]])
  for(let j=0;j<7;j++) m.hoop(cord,[.501,.783+j*.007,.114],.034,.004,17)
  m.tube(cord,[[.533,.793,.117],[.548,.771,.16],[.347,.771,.207],[.268,.771,.169]],.003,6,24)
}

function barometer(m: Workshop) {
  m.mould(rosewood,[0,0,0],[[0,oval(.273,.151,.031)],[.039,oval(.265,.142,.024)]])
  m.block(walnut,[0,.173,-.027],[.144,.283,.056],.016)
  m.at([0,.203,0],front,()=>m.disc(rosewood,[0,0,0],.16,.079,36))
  dial(m,[0,.203,.061],.14,10,24)
  m.at([0,.381,0],front,()=>m.hoop(brass,[0,0,0],.046,.008,24))
  m.block(brass,[0,.039,.046],[.197,.008,.043])
}

function firewood(m: Workshop) {
  const rng=random(667)
  m.block(iron,[0,.078,0],[.595,.039,.392],.007)
  for(const k of signs) {
    m.tube(iron,[[k*.244,.011,-.208],[k*.339,.354,-.208],[k*.312,.523,0],
      [k*.339,.354,.208],[k*.244,.011,.208]],.015,8,24)
    m.rod(copper,[-.322,.237,.211*k],[.322,.237,.211*k],.009)
    m.bead(brass,[k*.313,.518,0],.032)
  }
  for(let j=0;j<13;j++) {
    const x=((j%4)-1.5)*.13, y=.164+.121*Math.floor(j/4)
    m.at([j===12 ? .016 : x,y,.067*rng()],[.092*rng(),.107*(rng()-.5),0],()=>{
      m.at([0,0,0],front,()=>{
        const r=.052+.016*rng()
        m.flutes(darkWood,[0,0,0],14,[[-.211,r,.009],[0,r+.006,.011],[.203,r,.006]],.048)
        for(const k of signs) m.disc(satinwood,[0,k*.204,0],r-.003,.004,17)
        for(const t of [.3,.567,.846]) m.hoop(walnut,[.003,.207,0],r*t,.0016,16,4)
      })
    })
  }
}

function market(m: Workshop) {
  basket(m,[-.29,0,.063],.267,.211)
  m.turn(paint('metal',0x829a92),[.225,0,-.085],[[0,.153],[.031,.158],[.489,.206],[.506,.212],
    [.52,.21],[.521,.203],[.43,.188]],28)
  m.hoop(brass,[.225,.5,-.085],.211,.008,28)
  const rng=random(131)
  for(let i=0;i<16;i++) {
    const a=i*2.399,h=.89+.36*rng(),x=.209+sin(a)*.267,z=-.089+.22*cos(a)
    const stalk=flat(0x4f6734)
    m.rod(stalk,[.225,.14,-.085],[x,h,z],.004)
    for(const k of signs) {
      m.at([mix(.225,x,.637),mix(.14,h,.637),mix(-.085,z,.637)],[0,a,.763*k],
        ()=>foliage(m,stalk,[0,0,0],.223,.043))
    }
    const petals=flat(i%3===0 ? 0xbc8cd1 : 0xffefe1)
    m.at([x,h,z],[.371,a,.062*i],()=>{
      radial(6,angle=>m.at([0,0,0],[0,angle,0],()=>{
        const petal=(u:number,v:number):P=>[(u-.5)*.067*sqrt(sin(pi*v)),.089*v-.026*v**4,.097*v**1.5]
        for(const k of signs) m.patch(petals,4,7,(u,v)=>{
          const [a,b,c]=petal(u,v)
          return [a,b+.0004*k,c,.68+.32*v]
        },false,k>0)
        m.rod(ivory,[0,.004,0],[0,.067,.02],.001)
        m.bead(oxblood,[0,.068,.02],[.003,.007,.003])
      }))
    })
  }
  // Paper cones and spools of binding ribbon left in the trug.
  for(let j=0;j<3;j++) m.at([-.376+j*.077,.184,.067],[.436*j,-.09,-.336+.225*j],()=>{
    m.turn(flat(0xc19d69),[0,0,0],[[0,.022],[.147,.067],[.214,.099],[.238,.103],
      [.22,.094],[.039,.023,.58]],17)
    m.hoop(oxblood,[0,.118,0],.057,.007)
  })
  for(let j=0;j<4;j++) m.disc(j%2 ? ivory : oxblood,[-.299,.014+.022*j,.337],.053,.022)
}

function easel(m: Workshop) {
  for (const k of signs) {
    m.rod(walnut,[.38*k,.012,.152],[.091*k,1.761,-.085],.027,.021)
    m.rod(bronze,[.329*k,.309,.126],[0,1.238,-.277],.008)
  }
  m.rod(mahogany,[0,0,-.401],[0,1.644,-.109],.023)
  m.block(walnut,[0,.673,0],[.664,.063,.06],.006)
  m.block(satinwood,[0,.879,.097],[.978,.077,.197],.009)
  m.at([0,1.264,.092],[-.147,0,0],()=>{
    frame(m,[0,0,0],.875,.611,print.sound)
    m.block(brass,[0,.36,.001],[.197,.052,.124],.006)
    m.rod(brass,[0,.384,0],[0,.556,0],.009)
    m.bead(darkWood,[0,.554,0],.029)
  })
  m.at([-.24,.932,.118],[.096,0,0],()=>{
    for(let j=-2;j<=2;j++) m.rod(fabric(0xb77c4f),[-.098,.013+j*.013,0],[.137,.013+j*.013,0],.006)
  })
  // Kidney-shaped palette with thumb hole, wet daubs and hog-bristle brushes.
  m.at([.211,.932,.101],[1.094,.235,0],()=>{
    const path=sequence<[number,number]>(48,i=>{
      const t=i*tau/48
      return [.211*sin(t)+.042*cos(2*t),.168*cos(t)-.037*sin(3*t)]
    })
    const hole=ring(.024,16).map<[number,number]>(([x,z])=>[x+.091,z+.061])
    m.face(satinwood,[0,0,0],path,false,undefined,[hole])
    m.face(satinwood,[0,-.003,0],path,true,undefined,[hole])
    const colors=[0x284369,0xab4726,0xe8a23a,0xd7be9b,0x295535,0xf8ece2]
    colors.forEach((color,i)=>m.bead(enamel(color),[-.15+.052*i,.005,-.077-.026*sin(i*.7)],[.024,.009,.017],11))
  })
  m.turn(iron,[-.392,.921,.119],[[0,.054],[.114,.047],[.117,.049],[.107,.042],[.062,.042]])
  for(let j=-3;j<=3;j++) {
    m.rod(walnut,[-.392,.989,.117],[-.384+.034*j,1.238,.147],.005)
    m.bead(flat(0xb88c60),[-.384+.034*j,1.246,.147],[.007,.022,.007])
  }
}

/** A damp belted mac and Daisy’s lilac cloche hung on a bentwood tree. */
function coatTree(m: Workshop, arrived=true) {
  radial(4,a=>m.at([0,0,0],[0,a,0],()=>{
    m.tube(walnut,[[0,.011,.32],[0,.107,.258],[0,.077,.109],[0,.296,0]], [.022,.029,.018,.026],9,18)
  }))
  m.turn(walnut,[0,0,0],[[.037,.04],[.154,.051],[.24,.047],[.327,.031],[1.416,.023],
    [1.521,.038],[1.617,.032],[1.937,.033],[2.023,0]],20)
  radial(6,a=>m.at([0,0,0],[0,a,0],()=>{
    m.tube(walnut,[[0,1.842,0],[0,1.797,.148],[0,1.873,.271],[0,1.981,.26],
      [0,2.016,.223],[0,1.947,.203]],.014,8,26)
    m.bead(brass,[0,1.957,.206],.018)
  }))
  const wool=fabric(0x926f48)
  m.at([0,1.811,.224],[.043,0,.064],()=>{
    const hem=[[.26,-1.321],[.243,-.846],[.207,-.533],[.218,-.199],[.234,-.106],[.061,-.037]]
    m.patch(wool,72,hem.length-1,(u,_v,_i,j)=>{
      const a=u*tau, [r,h]=hem[j], fold=.017*sin(12*a+h*2)+.012*sin(9*a+1.7)
      return [(r+fold)*sin(a),h+.016*fold,(.437*r+fold)*cos(a),.86+fold*4,u*2,h]
    },true)
    for(const k of signs) {
      m.tube(wool,[[.089*k,-.116,0],[.249*k,-.154,0],[.262*k,-.348,0],[.219*k,-.816,.076]],
        [.074,.077,.061,.043],16,18)
      m.tube(tone(wool,1.218),[[0,0,.047],[k*.148,-.092,.097],[k*.053,-.316,.121]],
        [.033,.049,.008],8,15)
      for(let j=0;j<5;j++) m.bead(darkWood,[k*.061,-.32-j*.148,.117],[.012,.012,.007])
    }
    m.outline(tone(wool,.773),[0,-.564,0],ring(.243,36,.119),.022)
  })
  if(arrived) m.at([-.229,1.972,-.131],[.21,-.179,.439],()=>{
    const hat=velvet(0xb095bf)
    m.turn(hat,[0,0,0],[[0,.163],[.01,.172],[.033,.132],[.061,.109],[.131,.105],
      [.179,.072],[.188,.029],[.189,0]],32)
    m.hoop(velvet(0x725887),[0,.056,0],.109,.021,33,9)
    m.bead(gilt,[.048,.056,.118],.017)
  })
  shoes(m,[.067,0,-.143],false)
}

export function cottage(s: Stage) {
  exhibit(s, 'Nick’s half-built pond yacht', [-2.021,-3.239,.066], 1.327,.541, pondYacht)
  exhibit(s, 'Split birch and copper fender', [1.673,-3.378,-.064], .717,.591, firewood)
  accent(s, 'Aneroid on the mantel', [-.511,1.286,-4.201], .171, barometer)
  if (s.id==='preparations') {
    exhibit(s,'Florist’s delivery', [1.791,-1.392,-.229],1.213,.943,market)
    exhibit(s,'Rainthings awaiting the guests', [-4.486,3.214,.49],.841,.911,m=>coatTree(m,false))
  } else if (s.id==='tea') {
    exhibit(s,'Macintosh and lavender cloche', [1.847,-1.37,-.316],.826,.942,coatTree)
    exhibit(s,'Unpacked florist’s crate', [4.452,.719,-.943],1.174,.889,market)
  } else {
    exhibit(s,'Watercolour of the Sound', [1.901,-1.45,-.296],1.09,.835,easel)
    exhibit(s,'The borrowed macintosh', [-4.486,3.214,.49],.847,.92,coatTree)
  }
}
