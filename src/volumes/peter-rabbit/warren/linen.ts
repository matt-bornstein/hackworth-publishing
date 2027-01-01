import { tone, type Paint } from '../../../furniture/finishes'
import { seat } from '../../../furniture/seamwork'
import { front, oval, pi, radial, ring, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { bow } from '../../../world/interiors/collections/shop'
import { dial } from '../../../world/interiors/heirlooms/bench'
import { random } from '../../../world/workshop'
import { bed, truckles } from './bed'
import { birch, cane, carve, copper, cornflower, cream, daisy, furnish, gold, half, ink, iron, knot,
  madder, milk, oak, olive, origin, poppy, pull, rose, sage, teal, working, type Home } from './bench'
import { creel, herbs } from './harvest'
import { hearth, lowSeat, rug, table, woodpile } from './joinery'
import { basin, cup, jar, pitcher } from './service'

const { cos,sin } = Math

function cloak(m: Workshop) {
  const spot=(u:number,t:number):P=>{
    const a=u*tau, folds=1+.104*cos(9*a+4*t)+.049*cos(16*a-t*2)
    const r=(.044+.131*t+.025*sin(pi*t))*folds
    return [r*sin(a),-.432*t+.018*t*cos(11*a),r*.69*cos(a)+.017*sin(7*t)]
  }
  m.patch(poppy,106,46,(u,v)=>[...spot(u,1-v),.82+.15*cos(9*tau*u-4*v),u*.83,v*.51],true)
  for(const t of [.027,.107,.134,.942,.978,1]) m.tube(t===1?poppy:cream,sequence(109,i=>spot(i/109,t)),
    t===1?.005:.003,6,0,true)
  for(const k of signs) m.tube(tone(poppy,.71),sequence(27,i=>spot(.027*k,i/26)),.004,6)
  m.tube(oak,[[-.031,-.019,0],[-.019,.049,0],[0,.061,0],[.028,.051,0],[.037,-.021,0]],.004,6,16)
  bow(m,[0,-.071,.058],.057,cream)
  for(const j of [.225,.43,.63]) m.bead(gold,spot(0,j),.011)
}

/** The red capes and the green umbrella the family left at the door. */
function umbrella(m: Workshop) {
  m.turn(knot,origin,[[0,.006],[.045,.011],[.091,.014],[.923,.014],[1.035,.016]],18)
  m.tube(oak,[[0,.917,0],[0,1.036,0],[.047,1.082,0],[.097,1.056,0],[.103,1.001,0]],
    [.016,.019,.022,.017],12,29)
  m.bead(gold,[.103,1.004,0],.018,14,8)
  for(const y of [.06,.918,.937]) m.hoop(copper,[0,y,0],.014,.003)
  const spot=(u:number,v:number):P=>{
    const a=u*tau+.43*v
    const r=.017+(.055+.023*cos(9*u*tau)+.011*cos(18*u*tau))*(.63+.27*v+.22*v**5)*v**.54
    return [r*sin(a),.093+v*(.733+.046*cos(9*tau*u)*v**5),r*cos(a)]
  }
  m.patch(olive,99,37,(u,v)=>[...spot(u,v),.87+.16*cos(9*tau*u),u*.43,v*.76],true)
  radial(9,(_,i)=>{
    m.tube(tone(olive,.54),sequence(36,j=>spot(i/9,j/35)),.0023)
    m.bead(gold,spot(i/9,1),.006)
  })
  m.tube(cream,sequence(128,i=>spot(i/128,.961)),.0027,6,0,true)
  m.disc(knot,[0,.624,0],.071,.041,37)
  m.bead(gold,[0,.623,.071],.009)
}

function lobby(h: Home) {
  const g=furnish(h,'Three little red cloaks · the fourth peg bare',-2.846,-10.941,1.313,2.446,.651,m=>{
    for(const k of signs) {
      m.turn(knot,[k*1.121,0,-.208],[[0,.062],[.079,.059],[.16,.053],[1.676,.038],
        [1.722,.054],[1.773,.026]],21)
      m.bead(oak,[k*1.121,1.779,-.208],.041,16)
    }
    m.block(oak,[0,1.492,-.186],[2.391,.136,.036],.012)
    m.block(sage,[0,.218,-.013],[2.41,.052,.473],.011)
    for(let i=0;i<4;++i) {
      const x=(i-1.5)*.497
      m.rod(knot,[x,1.494,-.18],[x,1.55,.09],.016,.022)
      m.bead(gold,[x,1.545,.09],.024)
      daisy(m,[x+.113,1.497,-.163],.034)
    }
  })
  for(let j=0;j<3;++j)
    h.stamp(g,'Madras · cloaks from the lane',[(j-1.5)*.497,1.488,.029],[0,.217*cos(j*3),0],
      cloak,[.968,1+.177*cos(4*j),1],.79+.13*j)
  h.stamp(g,'A square gathering basket',[.34,.245,.027],[0,.118,0],creel)
  const rain=furnish(h,'Mother’s umbrella and market wrap',1.919,-12.645,-.69,1.02,.671,m=>{
    m.turn(teal,[-.114,0,0],[[0,.177],[.014,.198],[.046,.173],[.072,.144],[.326,.116],
      [.381,.124],[.404,.11],[.403,.096],[.047,.126]],31)
    m.hoop(copper,[-.114,.38,0],.125,.009,31)
    m.at([.007,.044,0],[0,.74,.29],()=>umbrella(m))
    m.rod(oak,[.276,0,-.11],[.276,1.473,-.11],.036,.054,18)
    m.rod(knot,[.276,1.294,-.1],[.276,1.371,.122],.018)
  })
  h.stamp(rain,'Madras · cloaks from the lane',[.276,1.287,.092],[0,-.39,0],cloak,[1.19,1.32,1.08])
  rug(h,'Pinwheel rushes · the doorstep',.079,-12.382,.96,.012,cornflower)
  furnish(h,'Bristles, bootjack and an old fir broom',2.391,-9.528,-1.969,1.187,.628,m=>{
    m.at([.251,.139,0],[0,.23,-.186],()=>{
      m.turn(oak,origin,[[.048,.022],[1.129,.017],[1.16,.026],[1.19,.022]],18)
      const rng=random(721)
      radial(86,(a,i)=>{
        const r=.107+.034*rng()
        m.tube(i%4 ? cane : oak,[[r*sin(a),-.143+.022*rng(),r*.61*cos(a)],
          [.058*sin(a),.069,.051*cos(a)],[.029*sin(a),.214,.027*cos(a)]],
        [.003,.007,.005],5,8)
      })
      for(let i=0;i<5;++i) m.hoop(knot,[0,.144+.011*i,0],.044-.002*i,.007)
    })
    m.at([-.239,0,.096],[0,-.191,0],()=>{
      m.block(oak,[0,.103,0],[.334,.051,.151],.011,.045)
      for(let j=0;j<10;++j) for(let i=0;i<27;++i)
        m.rod((i+j)%3 ? birch : knot,[(i-13)*.011,.084,(j-4.5)*.013],
          [(i-13)*.012,.014+.003*cos(13*i+j),(j-4.5)*.014],.005,.004,5)
      m.tube(oak,[[-.128,.131,0],[-.077,.192,0],[.091,.192,0],[.125,.131,0]],.016,9,15)
    })
    for(const k of signs) m.block(knot,[-.29+.064*k,.047,-.088],[.035,.083,.166],.009)
    m.block(iron,[-.29,.108,-.092],[.182,.038,.04],.004)
  })
  // Sand clings to the bottom of both boot brushes.
  const grit=h.place('A little crescent of tracked-in sand',[.014,0,-13.17])
  carve(grit,m=>{
    const rand=random(742)
    for(let j=0;j<53;++j) {
      const a=(rand()-.5)*pi, r=.337+.434*rand()
      m.bead(j%3 ? oak : cane,[r*sin(a),.0025,-r*cos(a)],[.008,.004,.014],8)
    }
  })
}

function spool(m: Workshop, thread:Paint) {
  m.turn(birch,origin,[[0,.047],[.007,.053],[.014,.051],[.02,.023],[.117,.021],
    [.124,.051],[.132,.052],[.139,.047]],27)
  m.disc(knot,[0,.139,0],.012,.001,16)
  for(let j=0;j<2;++j) {
    m.tube(j?thread:tone(thread,.84), sequence(261,i=>{
      const a=tau*i/16, r=.042+.003*sin(1.29*a+4*j)
      return [r*sin(a),.021+.092*i/260+.003*j,r*cos(a)]
    }),.0036,5)
  }
}

function wheel(m:Workshop) {
  for(const k of signs) {
    m.rod(oak,[k*.377,.011,.231],[k*.321,.43,0],.024,.031,13)
    m.rod(oak,[k*.377,.011,-.231],[k*.321,.43,0],.024,.031,13)
    m.block(birch,[.142,.441,0],[1.17,.063,.205],.021)
    m.rod(knot,[0,.439,k*.059],[0,.956,k*.059],.021,.033,15)
    m.bead(cane,[0,.956,k*.059],.041)
  }
  m.block(oak,[-.078,.074,.14],[.193,.026,.336],.009,.041)
  m.tube(iron,[[-.086,.094,.238],[-.114,.427,.187],[-.077,.811,.132],[.021,.864,.132]],.007,8,12)
  m.at([0,.883,0],front,()=>{
    m.turn(knot,origin,[[-.082,.039],[-.059,.061],[.058,.06],[.08,.037]],23)
    for(const [r,p] of [[.365,birch],[.392,oak],[.413,knot]] as const) m.hoop(p,origin,r,.014,88,10)
    radial(15,a=>m.at(origin,[0,a,0],()=>{
      m.at([0,0,.039],front,()=>m.turn(oak,origin,[[0,.019],[.046,.014],[.101,.019],[.128,.011],
        [.247,.009],[.256,.015],[.289,.014],[.334,.021]],12))
      m.bead(gold,[0,.01,.389],.005)
    }))
  })
  for(const k of signs) {
    m.turn(oak,[.581,0,.077*k],[[.466,.036],[.499,.024],[.552,.029],[.666,.023],
      [.753,.03],[.793,.024]],16)
  }
  m.at([.579,.723,-.072],front,()=>spool(m,cream))
  m.tube(cream,[[.061,1.294,.014],[.378,1.095,.014],[.612,.742,.014],[.57,.686,.014],
    [.157,.505,.014]],.003,6,18)
}

function mending(h: Home) {
  truckles(h)
  furnish(h,'The little flax wheel · cord and treadle',20.916,1.764,2.388,1.318,.594,wheel)
  const sewing=furnish(h,'Scissors, pins and the button tin',22.943,2.521,pi,1.988,.787,m=>{
    table(m,1.969,.776,.664,teal)
    m.block(cream,[.052,.669,.029],[.718,.011,.573],.004)
    m.hoop(cane,[.105,.679,.091],.175,.011,62,9)
    m.hoop(oak,[.105,.681,.091],.192,.009,62)
    m.at([.105,.682,.091],[-half,0,0],()=>{
      daisy(m,origin,.069,poppy)
      m.tube(olive,[[0,-.033,0],[.011,-.109,0],[-.021,-.161,0]],.0025,6,17)
      for(const k of signs) m.bead(olive,[k*.029,-.091,.003],[.026,.011,.004],18,7)
    })
    m.at([-.51,.681,.171],[0,-.78,0],()=>{
      for(const k of signs) {
        m.outline(gold,[k*.042,.003,.07],ring(.031,26,.046),.006,7)
        m.rod(iron,[k*.018,.004,.031],[-k*.036,0,-.152],.009,.001,8)
      }
      m.disc(gold,[0,.009,-.033],.009,.012)
    })
    seat(m,poppy,[-.618,.701,-.119],[.236,.072,.18])
    const rng=random(613)
    for(let i=0;i<31;++i){
      const x=-.697+.153*rng(), z=-.178+.119*rng(), y=.761+.033*rng()
      const tip:P=[x+.021*cos(i),y,z]
      m.rod(iron,[x,.718,z],tip,.0012)
      m.bead([gold,milk,madder][i%3],tip,.0058)
    }
    m.at([.647,.664,.154],origin,()=>{
      m.turn(copper,origin,[[0,.144],[.083,.142],[.087,.131],[.021,.131],[.016,0]],42)
      for(let i=0;i<38;++i){
        const a=i*2.4, r=.103*rng()
        m.at([r*sin(a),.021+.053*rng(),r*cos(a)],[0,r,0],()=>{
          m.disc(i%3?milk:gold,origin,.021,.008,19)
          for(const k of signs) m.disc(ink,[.006*k,.004,0],.002,.002,8)
        })
      }
    })
  })
  for(let i=0;i<8;++i) {
    const p=[rose,cornflower,cream,poppy][i%4]
    h.stamp(sewing,'Cotton bobbins · '+p.color.getHexString(),[.017+i*.121,.665,-.286],
      [0,0,0],m=>spool(m,p))
  }
  furnish(h,'The low treadle stool',22.732,1.77,0,.456,.456,lowSeat)
  rug(h,'Braided ribbon · the sisters’ landing',22.689,-.176,1.156,.106,poppy)
}

function rocker(m:Workshop) {
  seat(m,rose,[0,.376,0],[.549,.127,.597])
  for(const k of signs) {
    m.tube(knot,[[.311*k,.115,-.577],[.312*k,.021,-.24],[.31*k,.013,.122],[.31*k,.101,.452]],
      [.016,.029,.024,.009],11,38)
    m.tube(oak,[[.31*k,.145,-.407],[.311*k,.77,-.28],[.314*k,1.141,-.384]],.023,12,28)
    m.tube(oak,[[.313*k,.649,-.38],[.324*k,.65,.127],[.326*k,.61,.264],[.311*k,.404,.237]],
      [.023,.039,.047,.017],13,22)
    m.bead(gold,[.313*k,.613,.251],.021)
    for(const j of signs) {
      m.rod(oak,[.305*j,.039,.217*k],[.31*j,.451,.217*k],.021,.028,13)
      m.bead(cane,[.308*j,.341,.217*k],.035)
    }
    m.rod(oak,[-.31,.31,k*.211],[.31,.31,k*.211],.031)
    m.rod(oak,[.313*k,.31,-.311],[.313*k,.31,.266],.028)
  }
  m.at([0,.781,-.363],[.212,0,0],()=>{
    m.block(knot,[-.001,.338,0],[.682,.153,.084],.021)
    for (let i=0;i<9;++i) {
      m.turn(oak,[-.241+.06*i,-.474,0],[[0,.019],[.099,.015],[.112,.026],[.168,.021],
        [.211,.013],[.478,.021],[.627,.013],[.667,.026],[.711,.022],[.776,.019]],15)
    }
    daisy(m,[0,.341,.046],.056)
    seat(m,cream,[0,-.024,.117],[.54,.128,.162])
  })
}

export const stoveX=10.478, stoveZ=-2.352
export const hanging: P=[stoveX,.674,stoveZ+.373]
export const saucer: P=[11.447,.669,-1.904]

function sleeping(h:Home) {
  hearth(h,stoveX,stoveZ,0,false)
  woodpile(h,9.481,-1.656,.497)
  const g=furnish(h,'Sickroom tray · an open tin of camomile',11.509,-2.149,0,.598,.749,m=>{
    table(m,.573,.722,.639,sage)
    m.turn(birch,[-.062,.639,.244],[[0,.117],[.013,.137],[.026,.141],[.031,.134],[.028,.116]],36)
    m.hoop(rose,[-.062,.672,.244],.115,.003)
    m.turn(iron,[.057,.639,-.156],[[0,.096],[.167,.096],[.172,.099],[.172,.086],[.021,.086]],35)
    daisy(m,[.057,.728,-.059],.047)
    m.hoop(gold,[.057,.771,-.156],.098,.004)
    m.disc(copper,[-.141,.647,-.171],.091,.016,38)
  })
  herbs(h,g,.057,.729,-.156,true)
  const drying=h.place('Golden camomile · bunches over the hob',[10.933,2.283,-3.251])
  carve(drying,m=>{
    m.rod(knot,[-.483,.023,0],[1.132,0,0],.031)
    for (const k of signs) m.rod(oak,[.324+k*.777,0,0],[.324+k*.777,.401,-.306],.017)
  })
  for (let j=0;j<3;++j) herbs(h,drying,.297+j*.407,0,0)
  furnish(h,'The chair beside the sickbed',14.492,-1.368,-1.083,.751,1.131,rocker)
  const wash=furnish(h,'Ewer and basin · folded towels',14.612,2.178,-2.364,1.688,.687,m=>{
    table(m,1.672,.667,.711)
    pitcher(m,[-.493,.711,.031],-.467)
    basin(m,[-.083,.711,0],.228,.167)
    for(let j=0;j<4;++j) {
      m.block(j%2?cream:rose,[.511,.744+.061*j,.015],[.441,.065,.479],.014,.046)
      m.outline(j%2?rose:cream,[.511,.744+.061*j,.015],oval(.441,.478,.047),.0037,6)
    }
  })
  h.stamp(wash,'A square gathering basket',[.114,0,0],[0,-.024,0],creel)
  const clock=furnish(h,'Bed-time · the swinging pendulum',10.398,2.939,2.893,1.181,.513,m=>{
    table(m,1.152,.48,.624)
    m.block(knot,[0,.713,0],[.581,.184,.241],.017)
    for(const k of signs) m.turn(birch,[k*.23,.791,0],[[0,.038],[.054,.048],[.083,.029],
      [.403,.031],[.476,.041],[.496,.03]],18)
    m.block(oak,[0,1.216,0],[.557,.076,.219],.017)
    m.at([0,1.39,-.043],front,()=>m.disc(knot,origin,.241,.106,57))
    dial(m,[0,1.39,.036],.214,7,13)
    pull(m,[0,.721,.128],birch)
    m.at([.407,.625,0],origin,()=>jar(m))
    m.at([-.427,.625,0],origin,()=>cup(m))
  })
  const arm=working(h,'Clock · the brass bob',m=>{
    m.rod(iron,origin,[0,-.279,0],.004)
    m.at([0,-.279,0],front,()=>m.turn(gold,origin,[[0,.067],[.009,.078],[.017,.074],[.03,.042],[.033,0]],39))
  },[clock.parent!.position.x,1.196,clock.parent!.position.z])
  h.s.script!.details.push(t=>arm.rotation.set(0,2.893,.286*sin(4.44*t),'YXZ'))
  rug(h,'Sage and rose · the hearth mat',13.232,.744,.836,.231,rose)
}

export function linen(h: Home) {
  lobby(h)
  mending(h)
  sleeping(h)
  return bed(h)
}
