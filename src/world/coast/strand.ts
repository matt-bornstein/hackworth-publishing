import { brass, bronze, ebony, gilt, ivory as bone, mahogany, satinwood, walnut } from '../../furniture/finishes'
import { front, radial, signs } from '../../furniture/workshop'
import { boat } from '../../vehicles'
import { actor, alternate, ivory, linen, navy, pace } from '../acting'
import { brass as bronzeCap, chalk, glass, iron, paint, slate, verdigris, wood } from '../estates/finishes'
import { Mason, oval, seq, tau } from '../estates/mason'
import { gable } from '../estates/roof'
import { grasses } from '../garden'
import { deckchair, parasol } from '../grounds/canvaswork'
import { lantern } from '../grounds/forge'
import { litter, path } from '../grounds/landscape'
import { buoy } from '../grounds/pier-rope'
import { bench, luggage } from '../grounds/sculpture'
import { regatta } from '../interiors/collections/leisure'
import { parcel } from '../interiors/collections/shop'
import { paper } from '../interiors/curios'
import { basket, exhibit, shoes, stand } from '../interiors/heirlooms/bench'
import { bucket } from '../interiors/service'
import { craft, enamel, print } from '../interiors/studio'
import type { Stage } from '../stage'
import { box, group, half, PI, put, random, surface } from '../workshop'
import { bathhouse } from './baths'
import { awning, border, copse, croquet, games, tea } from './gardens'
import { clipped, lamppost, planter, site } from './plan'

const {cos,sin} = Math
const cream = paint('chalk',0xf1ddb7,1.677)
const rope = paint('cut',0xd6a36a,.264)
const tar = paint('timber',0x412c1e)
const paintFish = enamel(0x879c98)

/** A net cut on the bias: both families follow the same slack catenary.
 * Displace in opposite directions at crossings to show the over-under. */
function dryingRack(s: Stage, x:number, z:number, yaw:number) {
  const g=group(s.fixed,x,0,z,yaw)
  const m=new Mason(false)
  for (const k of signs) {
    const post=m.at(k*1.817)
    post.turn(wood,0,0,0,[[.086,-.166],[.069,1.521],[.062,2.347],[0,2.35]],22)
    post.turn(iron,0,2.184,0,[[.069,0],[.076,.014],[.076,.082],[.068,.087]],24)
    post.tube(rope,seq(93,i=>[.083*cos(i*.417),1.939+i*.0024,.081*sin(i*.417)]),.011)
  }
  function strand(u:number,v:number,side:number):[number,number,number] {
    const drape=sin(PI*u)
    return [3.634*(u-.5),2.053-1.374*v-(.232+.041*v)*drape-.052*v*sin(17*u),
      drape*(.166*sin(PI*v)+.078*v*sin(13*u))+side*.005*cos(u*PI*40)*cos(v*PI*16)]
  }
  for(let i=0;i<=40;i++) m.tube(rope,seq(33,j=>strand(i/40,j/32,1)),i%4 ? .0048 : .007)
  for(let j=0;j<=16;j++) m.tube(rope,seq(81,i=>strand(i/80,j/16,-1)),j%4 ? .0048 : .012)
  for(let i=0;i<=10;i++) {
    const [u,v,w]=strand(i/10,0,0)
    m.bead(i%2 ? cream : tar,u,v,w,.061,.052,.052,16)
    const p=strand(i/10,1,0)
    m.bead(iron,...p,.024,.041,.024,10)
  }
  m.assemble(g)
  site(s,x,z,yaw).solid(0,.087,3.798,.339)
}

function cordwood(s: Stage, x:number, z:number, yaw:number) {
  const m=new Mason(false), rng=random(7323)
  const cut=paint('cut',0xce9967,.618)
  for(let j=0;j<4;j++) for(let i=0;i<6-j;i++) {
    const u=.277*(i-(5-j)/2), h=.138+j*.239
    const trunk=m.at(u,h,.132*rng(),0,0,half)
    trunk.stamp('Landing logs · bark, growth rings and checks',[.973+.055*rng(),.84+.27*rng(),.973+.055*rng()],p=>{
      p.grid(tar,60,12,(u,v)=>{
        const a=u*tau
        const ridge=sin(21*a+v*2)+sin(9*a+v*.67)
        const r=.136+.004*ridge
        return [r*cos(a),1.903*(v-.5),-r*sin(a),.812+.169*ridge,u,v*2]
      })
      for(const k of signs) {
        p.turn(cut,0,k*.952,0,k===1 ? [[.134,0],[0,0]] : [[0,0],[.134,0]],48)
        for(let j=1;j<=9;j++) {
          p.tube(wood,seq(51,i=>{
            const a=tau*i/50,r=j*.0133+.002*cos(4*a)
            return [.012*cos(j*.11)+r*cos(a),k*.953,.003+r*sin(a)]
          }),.0016,.0016,4)
        }
      }
    },.812+.267*rng())
  }
  m.assemble(group(s.fixed,x,0,z,yaw))
  site(s,x,z,yaw).solid(0,.057,1.677,2.282)
}

/** A through-lit boat shed. Actual gaps between the studs and casements
 * reveal the shore; the gantry clears the boat and the full entrance. */
function boatshop(s: Stage, x:number, z:number, working:boolean) {
  const g=group(s.fixed,x,0,z,PI)
  const {solid,landing}=site(s,x,z,PI)
  const m=new Mason(working).closeUp()
  const finish=working ? wood : cream
  const fascia=working ? tar : paint('chalk',0x294d55,1.514)
  solid(0,-6.22,9.691,.342)
  box(g,surface('pier',0xa19479),9.69,.121,6.659,0,-.047,-3.11)
  landing((u,v)=>Math.abs(u)<4.845 && v<.219 && v> -6.439 ? .049 : 0)
  for(let j=-15;j<=15;j++) {
    const board=m.at(j*.311,0,-3.11)
    board.stamp('Shipwright · lapped floorboards',[1,1,1],p=>{
      p.block(wood,0,.023,0,.305,.052,6.665,.005)
      for(let i=-3;i<=3;i++) for(const k of signs) {
        p.turn(iron,k*.109,.048,i*1.03,[[.009,0],[.008,.002],[0,.003]],9)
      }
    },.836+.168*sin(j))
  }
  for(const k of signs) {
    solid(k*4.72,-3.103,.412,6.548)
    solid(k*4.127,0,1.398,.311)
    const side=m.at(k*4.72,0,-3.11,k*half)
    for(let i=0;i<18;i++) {
      const y=.082+.166*i
      if(i>=6 && i<=13) {
        for(const d of signs) side.block(finish,2.599*d,y,0,1.041,.162,.132,.009)
      } else side.block(finish,0,y,0,6.236,.162,.132,.009)
    }
    for(const h of [1.014,1.662,2.331]) side.block(fascia,0,h,0,4.328,.068,.215,.007)
    for(let j=-4;j<=4;j++) side.block(chalk,.515*j,1.654,0,.052,1.384,.081,.004)
    side.block(glass,0,1.654,0,4.101,1.322,.013)
    for(const j of [-1,0,1]) {
      const post=side.at(j*3.027)
      post.block(wood,0,1.48,0,.208,3.102,.297,.012)
      post.block(iron,0,.127,0,.228,.239,.319,.007)
      for(const h of [.113,2.43,2.712]) for(const d of signs) post.bead(bronzeCap,0,h,.157*d,.019,.018,.011)
    }
    for(const j of signs) {
      const brace=m.at(k*4.621,2.917,-3.03+j*2.921)
      brace.beam(fascia,[0,-.846],[-k*.948,0],0,.123,.119,.011)
    }
    const door=m.at(k*4.122,0,.038)
    for(let j=-3;j<=3;j++) door.block(fascia,j*.193,1.439,0,.19,2.842,.072,.008)
    for(const d of signs) door.beam(finish,[d*.602,.169],[-d*.602,2.684],.057,.115,.065,.009)
    for(const h of [.146,2.716]) door.block(finish,0,h,.057,1.352,.133,.073,.008)
    door.tube(iron,[[-k*.534,1.026,.061],[-k*.534,1.136,.153],[-k*.534,1.257,.132],[-k*.534,1.343,.061]],.022,.022,10,13)
  }
  for(let j=0;j<18;j++) m.block(finish,0,.082+.166*j,-6.22,9.539,.162,.162,.009)
  for(const v of [0,-3.11,-6.22]) {
    const beam=m.at(0,2.968,v)
    beam.block(fascia,0,-.011,0,9.696,.237,.234,.012)
    if(v !== -3.11) beam.panel(finish,[[-4.761,0],[4.761,0],[0,1.937]],-.081,.081)
    for(const k of signs) {
      beam.beam(fascia,[0,.045],[k*2.331,.94],.119,.098,.118,.009)
      beam.beam(fascia,[k*2.331,.959],[k*3.244,.052],.12,.099,.122,.009)
    }
  }
  const round=m.at(0,3.853,.128)
  round.panel(iron,oval(.407,.407,48),-.047,.111,.016)
  round.rim(bronzeCap,oval(.413,.413,51),[[-.031,.059],[-.02,.146],[.003,.153],[.038,.121],[.052,.043]])
  for(let j=-4;j<=4;j++) {
    const r=Math.sqrt(.365**2-(j*.077)**2)
    round.at(0,j*.077,.122,0,0,.713).block(chalk,0,0,0,r*2,.027,.095,.004)
  }
  gable(m.at(0,2.991,.422),10.069,7.064,2.006,fascia,working ? slate : verdigris)
  m.assemble(g)
  for(const k of signs) {
    lantern(g,k*2.558,2.537,-3.109,working)
    if(working) s.lightAt(x+k*2.558,2.537,z+3.109,0xffc67f,8.13,6.76)
  }
  const dinghy=group(g,1.257,.048,-2.883)
  put(dinghy,boat('rowboat'),0,.681,0)
  solid(1.257,-2.883,1.528,3.683)
  craft(dinghy,'Boat cradles and cork pads',p=>{
    for(const v of [-.825,.773]) {
      for(const k of signs) {
        p.rod(walnut,[k*.632,.013,v],[-k*.394,.599,v],.052,.041)
        p.rod(brass,[k*.481,.087,v],[k*.302,.459,v],.011)
      }
      p.block(mahogany,[0,.439,v],[1.172,.115,.221],.012)
      p.block(ebony,[0,.514,v],[.678,.051,.181],.01)
    }
  })
  exhibit(s,'Shipwright’s bench · oilskins, charts and oak blocks',[x+3.719,z+3.418,-half],2.638,.818,p=>{
    stand(p,2.612,.784,.914,walnut)
    paper(p,[.569,.916,.031],working ? print.cody : print.sound,-.127,.61,.473)
    bucket(p,[-.918,.916,-.104])
    for(let i=0;i<3;i++) {
      p.at([-.419+.16*i,.951,.082],[0,.284*i,0],()=>{
        p.block(satinwood,[0,0,0],[.118,.072,.236],.024,.037)
        p.hoop(brass,[0,.039,.03],.034,.004,22)
        p.disc(bronze,[0,.043,.03],.013,.011)
      })
    }
    basket(p,[-.301,.021,.026],.292,.203)
    shoes(p,[.469,.013,.038],true)
  }).position.y=.049
  craft(g,'Cork buoy and spar rack',p=>{
    p.at([-2.617,1.43,-5.991],[0,0,0],()=>buoy(p))
    for(const k of signs) {
      p.block(mahogany,[k*.941,1.449,-6.014],[.113,1.51,.227],.01)
      for(let j=0;j<3;j++) p.rod(brass,[k*.941,1.054+.419*j,-6.137],[k*.941,1.109+.419*j,-5.55],.028)
    }
    for(let j=0;j<3;j++) p.at([0,1.139+j*.417,-5.758],[0,0,half],()=>{
      p.turn(satinwood,[0,0,0],[[-1.666,.042],[-1.48,.027],[.596,.026],[.821,.072],[1.101,.12],[1.668,.132],[1.71,.041]],18,.287)
      p.disc(brass,[0,.121,0],.039,.216,18)
    })
  })
  solid(0,-5.811,3.464,.598)
  solid(-2.617,-5.976,.973,.253)
}

function superior(s: Stage) {
  boatshop(s,17.31,16.612,true)
  dryingRack(s,-5.639,-.613,-.24)
  dryingRack(s,10.373,1.374,.406)
  dryingRack(s,-18.321,6.481,half)
  cordwood(s,-17.863,11.412,half)
  cordwood(s,-21.91,19.572,-.281)
  cordwood(s,-18.841,22.491,.416)
  path(s,[[1.411,.277],[4.247,6.939],[9.479,11.864],[14.917,14.573],[17.248,16.583]],1.762,'drive',false)
  path(s,[[18.83,-3.117],[18.44,3.341],[15.417,10.412],[15.176,14.284]],1.448,'sand',false)
  path(s,[[5.291,8.381],[-.597,10.446],[-9.441,12.481],[-14.529,14.361],[-14.749,18.051]],2.286,'drive')
  path(s,[[-14.483,14.129],[-16.99,9.77],[-21.363,9.763]],1.492,'sand',false)
  path(s,[[-12.497,13.068],[-13.416,4.024],[-16.944,-1.913]],1.422,'sand',false)
  copse(s,[[-23.081,2.212,12.733],[-27.438,6.847,8.785],[-24.882,16.537,10.282],
    [-25.984,25.937,10.531],[-12.871,24.728,11.338],[-7.681,21.619,8.26],[-2.447,24.61,11.659],
    [5.237,19.613,12.66],[9.237,23.862,9.528],[25.615,23.693,10.74],[25.854,13.476,11.42],
    [25.981,3.163,8.227],[7.013,6.957,9.432],[-6.841,7.961,11.46],[-15.516,1.278,9.981]])
  for(const [x,z] of [[3.828,23.922],[-24.639,21.419],[10.337,19.71],[-5.574,3.736],[25.183,.263],[-10.969,-1.119]]) {
    grasses(s.fixed,x,z,7.13,3.144,.483)
  }
  exhibit(s,'Fish baskets and the weighing scale',[-4.49,3.573,-.22],2.553,.962,p=>{
    basket(p,[-.774,0,.033],.389,.351,false)
    basket(p,[.087,0,.031],.418,.394)
    for(let i=0;i<4;i++) p.at([-.772,.294+i*.024,(i-1.5)*.101],[0,.123*i,0],()=>{
      p.bead(paintFish,[0,0,0],[.181,.051,.067],23,13)
      p.bead(ebony,[.119,.037,.028],.011)
      p.block(paintFish,[-.184,.002,0],[.071,.011,.101],.009)
      for (let j=0;j<6;j++) p.bead(bone,[-.069+j*.022,.047,0],[.009,.005,.022])
    })
    p.turn(enamel(0x274635),[.879,0,0],[[0,.182],[.031,.19],[.057,.14],[.31,.125]],28)
    p.at([.879,.221,.127],front,()=>{
      p.disc(brass,[0,0,0],.118,.023,40)
      p.disc(bone,[0,.015,0],.105,.009,40)
      radial(30,a=>p.bead(ebony,[.086*cos(a),.022,.086*sin(a)],.005))
      p.rod(ebony,[0,.026,0],[.041,.026,.068],.005)
    })
    p.disc(gilt,[.879,.369,0],.028,.122)
    p.turn(brass,[.879,.428,0],[[0,.054],[.073,.201],[.084,.212],[.084,.198],[.031,.091]],32)
  })
  s.company.push(()=>{
    actor(s,'guest',-5.183,4.386,[-4.818,3.573],alternate(1.201,'kneel','talk'),{name:'A fisherman',color:'#735443'})
    actor(s,'guest',-3.277,4.476,[-4.58,3.68],alternate(6.901,'talk','listen'),{name:'A clam-digger',color:'#68684e'})
    actor(s,'lady',0,0,0,pace([-14.061,17.632],[-12.921,13.832],[-17.863,11.412],'idle',4.433),
      {name:'A woman from the camp',color:'#837557',delay:1.029})
    actor(s,'guest',0,0,0,pace([19.883,18.721],[19.883,20.983],[21.029,20.03],'reach',5.738),
      {name:'The shipwright',color:navy,y:.049,delay:3.873})
  })
  s.hideaway(14.319,21.344,PI)
}

function santaBarbara(s: Stage) {
  bathhouse(s,21.164,5.152,true)
  awning(s,-18.47,6.488,PI,0x933e2a,true)
  games(s,-17.224,6.776,.127,'bridge',true)
  croquet(s,-20.371,19.307)
  tea(s,4.778,18.523,.13)
  path(s,[[-19.51,-3.081],[-18.639,2.481],[-14.71,7.873],[-11.561,11.134],[-7.272,15.086]],1.528,'stone')
  path(s,[[-11.531,11.24],[-1.082,11.418],[6.341,12.549],[14.579,11.632],[20.926,8.776]],2.124,'drive')
  path(s,[[.826,1.292],[2.732,6.754],[1.711,11.287],[1.73,18.569],[2.643,25.272]],1.321,'sand',false)
  path(s,[[20.753,4.926],[17.131,2.114],[12.837,3.59],[9.152,4.513]],1.429,'stone')
  path(s,[[7.575,21.073],[13,18],[18.088,15.116]],1.529,'stone')
  copse(s,[[-25.692,5.664,10.471],[-25.317,12.745,11.463],[-24.262,25.732,8.198],[-14.924,22.61,10.03],
    [-6.734,25.273,10.94],[.241,21.763,8.921],[9.107,25.467,11.492],[18.682,20.448,9.432],
    [25.143,24.833,11.11],[26.217,14.381,8.51],[27.677,5.748,10.033],[-11.571,2.984,9.611]])
  for(const k of signs) {
    for(const [x,z] of [[9.976,7.11],[12.03,12.842],[14.666,2.121],[21.51,10.658]]) planter(s,k*x,z,true)
    border(s,k*4.932,13.99,5.527,0,'rose')
    lamppost(s,k*11.776,9.871,true)
  }
  parasol(s,21.04,18.83,0x296e69,1.704)
  for(const k of signs) deckchair(s,20.299,18.83+k*.929,-half)
  clipped(s,-14.143,16.219,5.09,.844,half)
  border(s,-13.325,16.264,5.027,half,'blue')
  luggage(s,-3.781,17.871,-.231)
  exhibit(s,'Beach bags and the hotel parcels',[11.233,5.167,.36],2.38,.989,m=>{
    basket(m,[-.696,0,.011],.361,.253)
    parcel(m,[.65,0,.021],.782,.346,.511)
    parcel(m,[.626,.346,.018],.483,.179,.326)
    shoes(m,[.026,0,.182],false)
  })
  s.company.push(()=>{
    actor(s,'guest',0,0,0,pace([-6.181,15.267],[-3.978,16.771],[-3.781,17.871],'kneel',4.937),
      {name:'A bellboy',color:'#774937',prop:'suitcase',delay:1.276})
    actor(s,'lady',0,0,0,pace([7.829,12.372],[18.912,9.349],[20.88,7.42],'idle',3.933),
      {name:'A chambermaid',color:'#64657b',delay:3.762})
    actor(s,'lady',3.944,18.631,half,alternate(2,'sitTalk','sit'),{name:'A hotel guest',color:'#ad7580'})
    actor(s,'guest',5.618,18.414,-half,alternate(7.7,'sitTalk','sit'),{name:'A hotel guest',color:linen})
    actor(s,'guest',-19.426,17.698,[-22.473,19.412],alternate(2.93,'reach','listen'),{name:'On the lawn',color:ivory})
    actor(s,'lady',-22.473,19.412,[-19.426,17.698],alternate(8.63),{name:'On the lawn',color:'#527d79'})
  })
  s.hideaway(-19.787,5.718)
}

function closedBeach(s: Stage) {
  boatshop(s,-16.537,3.306,false)
  path(s,[[-.827,1.331],[-7.546,2.93],[-11.628,.961],[-16.581,3.27]],1.22,'sand',false)
  path(s,[[1.47,6.812],[6.842,8.551],[12.436,9.294],[17.854,7.994],[20.66,-2.958]],1.539,'sand',false)
  path(s,[[17.8,8.591],[17.8,25.523]],1.733,'stone')
  path(s,[[-11.339,.867],[-9.965,8.443],[-13.227,14.128],[-15.442,22.389],[-21.286,25.076]],1.887,'drive')
  copse(s,[[-25.344,1.851,10.618],[-28.713,22.268,11.829],[-21.917,17.485,8.59],[-16.412,27.542,10.61],
    [-7.489,28.649,12.844],[9.416,28.534,10.992],[14.657,20.773,9.323],[13.274,5.034,11.12],
    [26.731,4.279,8.226],[26.617,15.687,10.392],[28.413,21.411,9.73],[-6.181,11.982,8.232]],true)
  for(const k of signs) {
    grasses(s.fixed,25.673*k,.073,7.42,3.113,.458)
    grasses(s.fixed,k*14.38,12.717,4.48,3.022,.386)
    litter(s.fixed,18.67*k,6.86,8.242,8.992,166,true)
    bench(s,k*9.186,11.183,-k*2.77)
  }
  deckchair(s,-21.616,13.126,half)
  deckchair(s,-21.887,14.393,half)
  exhibit(s,'Oars left against the glasshouse',[-22.886,11.489,half],1.482,.851,regatta)
  border(s,20.587,15.713,6.331,half,'wild')
  border(s,-19.703,20.457,4.175,half,'wild')
  dryingRack(s,23.021,9.513,-.413)
  cordwood(s,-22.067,21.183,.712)
  s.hideaway(-19.573,8.064,PI)
}

export function strand(s: Stage) {
  if(s.id==='cody') superior(s)
  else if(s.id==='coast') santaBarbara(s)
  else closedBeach(s)
}
