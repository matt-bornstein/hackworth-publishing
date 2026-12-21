import { ivory as bone, mahogany } from '../../furniture/finishes'
import { front, radial, signs } from '../../furniture/workshop'
import { actor, alternate, ivory, linen, navy, pace } from '../acting'
import { camera, gladstone } from '../boroughs/belongings'
import { black, brass, Detail, glass, iron, matte, nickel, plates } from '../boroughs/detail'
import { grasses } from '../garden'
import { inset, litter, path } from '../grounds/landscape'
import { cable } from '../grounds/marina'
import { bench, fountain, luggage } from '../grounds/sculpture'
import { postbox } from '../interiors/collections/voyage'
import { tripod, wheel } from '../interiors/collections/shop'
import { place } from '../interiors/curios'
import { exhibit, stand } from '../interiors/heirlooms/bench'
import type { Stage } from '../stage'
import { group, half, PI } from '../workshop'
import { stable } from './estates'
import { awning, border, copse, games, nursery, tea } from './gardens'
import { clipped, lamppost, parked } from './plan'

/** The estate garage has its own hand-cranked visible-measure pump.
 * The level floats inside a fluted glass cylinder, not on the enamel. */
function motorCourt(s: Stage, closed: boolean) {
  const m = new Detail()
  const oxblood=iron(0x89251e), hose=matte(0x22201e)
  m.turn(oxblood,[0,0,0],[[0,.347],[.049,.357],[.073,.346],[.082,.296],[.184,.279],
    [.252,.221],[.288,.216],[.313,.239],[.361,.232],[.392,.191],[1.093,.173],[1.112,.212],
    [1.246,.23],[1.265,.302],[1.361,.305]],48)
  m.flutes(oxblood,[0,0,0],32,[[.383,.194,0],[.444,.195,.009],[1.018,.184,.009],[1.111,.183,0]])
  for(const [h,r] of [[.088,.293],[.334,.234],[1.144,.215],[1.281,.302],[1.352,.301],[2.093,.291]]) {
    m.hoop(nickel,[0,h,0],r,.008,40)
  }
  m.disc(glass,[0,1.696,0],.249,.694,56)
  if(!closed) m.disc(matte(0xc09a41),[0,1.512,0],.228,.311,48)
  m.disc(brass,[0,1.704,0],.036,.769,28)
  radial(8,a=>m.at([0,0,0],[0,a,0],()=>{
    m.disc(nickel,[0,1.691,.268],.009,.744,12)
    for(const h of [1.371,2.031]) m.disc(brass,[0,h,.268],.024,.026,6)
    m.bead(brass,[0,.125,.291],.024,12,6)
  }))
  for(let i=0;i<31;i++) {
    const y=1.392+i*.0195
    m.block(bone,[.049,y,.249],[i%5 ? .047 : .091,.006,.006])
  }
  m.turn(oxblood,[0,2.021,0],[[0,.287],[.028,.31],[.059,.303],[.137,.194],[.162,.112],[.187,.084]],44)
  m.at([0,2.392,0],front,()=>{
    m.disc(bone,[0,0,0],.205,.163,48)
    for(const k of signs) m.hoop(nickel,[0,k*.078,0],.212,.019,48)
  })
  for(const k of signs) m.at([0,2.392,0],[0,k>0 ? 0 : PI,0],()=>m.dial(plates.gas,[0,0,.084],.192))
  m.block(black,[0,.781,.19],[.292,.382,.029],.011)
  m.print(plates.oil,[0,.781,.206],.277,.362)
  m.at([-.247,.984,0],[0,0,half],()=>{
    m.disc(nickel,[0,0,0],.092,.206,24)
    m.beam(brass,[0,.097,0],[-.265,.098,.172],.039,.026,.007)
    m.disc(mahogany,[-.265,.166,.172],.028,.153,14)
  })
  m.tube(hose,[[.213,1.349,0],[.429,1.308,0],[.552,.842,0],[.538,.264,0],
    [.386,.157,.036],[.319,.341,.079],[.314,.846,.074]],.028,12,39)
  m.rod(brass,[.314,.832,.074],[.311,1.122,.074],.034,.026,17)
  m.mount(place(s,20.841,-.169,.998,.824,-half),'Garage measure · hand crank and sight glass')
  const bench=place(s,20.732,8.36,2.652,.817,-half)
  stand(m,2.602,.742,.872)
  for (const k of signs) {
    wheel(m,[.79*k,.424,.163],.391,mahogany,14)
    m.at([.79*k,.424,.163],front,()=>{
      m.hoop(black,[0,0,0],.396,.041,56,14)
      for(let j=-2;j<=2;j++) m.hoop(hose,[0,j*.013,0],.432-.002*j*j,.006,56,6)
    })
  }
  for(let i=0;i<4;i++) {
    const u=.281*i-1.082
    m.block(i%2 ? nickel : oxblood,[u,1.078,-.133],[.234,.395,.269],.013)
    m.print(plates.oil,[u,1.061,.003],.203,.293)
    m.tube(brass,[[u-.073,1.281,-.172],[u-.073,1.348,-.172],[u+.074,1.348,-.172],[u+.074,1.281,-.172]],.012,8,14)
    m.disc(brass,[u+.071,1.289,-.026],.031,.039,12)
  }
  m.at([.573,.875,.073],[0,.317,0],()=>gladstone(m))
  m.mount(bench,'Spare wheels, Gladstone bag and enamelled oil cans')
}

/** Cordoned for the inquest. A gravel walk around the orangery and a
 * second service entrance on the east still lead out to the lane. */
function pressLine(s: Stage) {
  for (const k of signs) {
    const x=k*7.001, z=k<0 ? .621 : 6.798
    const g=place(s,x,z,.973,.974,-k*1.975)
    const m=new Detail()
    tripod(m,1.378,.401)
    m.at([0,1.379,0],[0,0,0],()=>camera(m))
    m.mount(g,'Press photographer · mahogany bellows and finder')
  }
  const rope=group(s.live,0,0,10.26)
  rope.name='The police cordon'
  cable(rope,0x765336,.022,[[-2.37,1.175,0],[-1.39,.881,0],[0,.762,0],[1.39,.881,0],[2.37,1.175,0]],40)
  s.company.push(()=>{
    actor(s,'guest',-7.684,1.05,[-7.001,.621],alternate(.531,'reach','listen'),{name:'A photographer',color:'#623431'})
    actor(s,'guest',7.771,7.16,[7.001,6.798],alternate(4.36,'reach','kneel'),{name:'A photographer',color:'#554636'})
    actor(s,'guest',-.521,9.528,[1.161,11.624],alternate(1.546,'talk','reach'),{name:'The policeman',color:'#1d2d46'})
    for(const [i,x,z] of [[0,-2.253,11.861],[1,-.863,12.631],[2,.718,11.752],[3,2.567,12.125],[4,.941,13.31],[5,4.899,12.807]]) {
      actor(s,i%2 ? 'lady' : 'guest',x,z,[0,9.511],alternate(i*1.715,'talk','listen'),{
        name:i<3 ? 'A curious neighbour' : 'A witness',prop:i%2 ? 'umbrella' : 'letter',
        color:['#485463','#392d3b','#7b5a48','#6f727e','#564c57','#423133'][i],delay:i*.437,
      })
    }
    actor(s,'guest',0,0,0,pace([1.06,7.806],[1.221,1.423],[-.81,.29],'talk',4,2.87),
      {name:'A detective',prop:'umbrella',color:'#63564c',delay:3.81})
  })
}

function observers(s: Stage) {
  const ditch=s.id==='ditch'
  if(ditch || s.id==='departure') {
    parked(s,'ford',-14.124,3.34,1.977)
    parked(s,'roadster',-8.62,16.528,2.021)
    parked(s,'coupe',20.886,22.587,-1.961)
    s.company.push(()=>{
      if(ditch) {
        for(const [i,x,z] of [[0,-2.719,1.627],[1,-3.611,-.727],[2,-.574,-2.244],[3,2.631,-1.127],[4,3.685,.877],[5,3.118,2.031]]) {
          actor(s,'guest',x,z,[1.71,1.13],alternate(i*2.127,i===5 ? 'kneel' : i%2 ? 'talk' : 'reach','listen'),{
            name:'A curious chauffeur',color:['#354762','#343438','#466373','#433f47','#675041','#272f42'][i],
            delay:i*1.3,scale:.966+.021*(i%4),
          })
        }
        actor(s,'lady',-6.48,3.197,[0,1.84],alternate(4.121,'argue'),{name:'A stranded guest',color:'#aa756e'})
      }
      actor(s,'lady',-9.013,14.268,[-7.468,14.172],alternate(0,'talk','drink'),
        {name:'A departing guest',color:'#bc838b',prop:'drink'})
      actor(s,'guest',-7.468,14.172,[-9.013,14.268],alternate(5.7),{name:'A departing guest',color:ivory})
      actor(s,'guest',0,0,0,pace([.048,6.128],[.254,12.046],[-7.468,14.172],'reach',4.136,2.283),
        {name:'A parking attendant',color:'#719aaa'})
    })
  }
  if(s.id==='cars' || s.id==='departure') {
    s.company.push(()=>{
      for(const k of signs) actor(s,'guest',k*4.047,1.582,[k*3.875,0],alternate(k+1.765,'reach','listen'),
        {name:'A chauffeur',color:k<0 ? '#638799' : '#292e3e',delay:k*2.741})
    })
  }
  if(s.id==='reporters') pressLine(s)
  if(s.id==='empty' || s.id==='watch') {
    parked(s,'taxi',12.798,18.619,-half)
    s.company.push(()=>{
      actor(s,'guest',0,0,0,pace([11.768,16.53],[8.831,15.036],[0,-4],'reach',7.316),
        {name:'The village taxi driver',color:'#313443'})
      if(s.id==='empty') actor(s,'guest',13.147,16.734,[0,0],alternate(6.37,'listen','idle'),
        {name:'A fare',color:'#564751',prop:'suitcase'})
    })
  }
  if(s.id==='vigil') s.company.push(()=>{
    actor(s,'guest',0,0,0,pace([-7.968,1.019],[-7.968,3.393],[1.965,3.313],'idle',7.29),
      {name:'The waiting driver',color:navy})
  })
  if(s.id==='goodbye') s.company.push(()=>{
    actor(s,'guest',-1.741,-1.783,[.02,-1.94],alternate(7.7,'talk','listen'),{name:'The gardener',color:'#6c6543',delay:2.371})
  })
  if(s.id==='steps') s.company.push(()=>{
    actor(s,'guest',-10.314,2.962,[-8.92,1.89],alternate(1.923,'reach','idle'),{name:'A groom',color:'#74472d'})
  })
}

export function carriageWalks(s: Stage, east: boolean) {
  const deserted=['watch','vigil','empty'].includes(s.id)
  const night = s.late || s.light==='dusk'
  const serving = !deserted && s.id!=='reporters'
  const on=night && !deserted
  // Outside the double gate, the two arms of the road wrap the lodge
  // and pass under the pergola. Two gaps bypass the central gates.
  path(s,[[1.619,12.674],[-3.657,13.479],[-10.147,17.354],[-16.317,21.673],[-24.738,24.094]],3.782,'drive',false)
  path(s,[[13.611,18.253],[20.917,22.211],[27.773,24.017]],3.742,'drive')
  path(s,[[-18.089,4.912],[-18.663,9.368],[-22.617,14.843],[-22.432,22.81]],1.982,'drive')
  path(s,[[17.763,4.553],[17.973,8.826],[22.684,13.334],[22.393,21.833]],1.952,'drive')
  path(s,[[-9.512,17.571],[-9.521,22.764]],1.809,'stone')
  path(s,[[.297,13.274],[.887,18.21],[2.087,22.897],[3.861,25.607]],1.561,'sand',false)
  path(s,[[1.771,25.583],[14.382,25.583]],1.79,'stone')
  path(s,[[14.281,25.591],[17.925,24.641],[19.074,21.183]],1.733,'drive',false)
  copse(s,[[-16.001,-3.877,9.51],[-21.641,10.61,10.16],[-12.883,11.779,10.269],[-14.612,22.467,11.138],
    [-3.841,17.789,12.052],[-.813,26.591,10.14],[-23.351,27.583,11.551],[16.63,-3.525,11.013],
    [19.89,11.323,9.72],[15.572,20.583,11.037],[20.993,27.142,11.49],[4.283,28.506,9.118]],s.id==='empty')
  inset(s.fixed,-17.84,17.832,2.743,1.871)
  fountain(s,-17.84,17.832,.674,serving)
  bench(s,-14.598,17.092,-1.168)
  border(s,-12.503,20.711,3.882,0,'blue')
  border(s,10.939,28.511,6.437,0,'rose')
  border(s,15.266,8.547,3.365,0,'wild')
  border(s,-10.164,12.056,4.026,0,'rose')
  border(s,-5.02,24.712,4.26,half,'blue')
  clipped(s,9.661,21.796,5.716,1.184)
  clipped(s,-4.277,25.546,6.315,.933,half)
  nursery(s,-18.596,-2.391,half)
  lamppost(s,-16.939,6.726,on)
  lamppost(s,18.252,15.396,night)
  lamppost(s,-11.579,22.294,night)
  if(east) stable(s,20.89,2.969,-1)
  else motorCourt(s,!serving)
  exhibit(s,'The lodge · post and telegrams',[-7.309,22.412,PI],.898,.561,postbox)
  awning(s,-18.674,26.278,0,0x623139,on)
  games(s,-17.614,26.614,-.127,'chess',s.id==='tour' || s.id==='reporter')
  if(serving) {
    tea(s,17.918,26.833,.323)
    luggage(s,8.329,8.602,-.36)
  } else {
    grasses(s.fixed,-17.317,27.663,7.481,2.491,.251)
    litter(s.fixed,12.941,20.748,11.2,6.657,129,true)
  }
  observers(s)
  if(!deserted) s.company.push(()=>{
    if (east) {
      actor(s,'guest',18.434,1.475,[20.89,1.339],alternate(.712,'reach','idle'),
        {name:'The stable hand',color:'#8a6444'})
    } else if(serving) {
      actor(s,'guest',0,0,0,pace([19.368,.089],[19.321,8.277],[20.731,8.361],'reach',5.442,s.setting.line%10),
        {name:'A garage man',color:'#4f6271',delay:2.134})
    }
    if(serving && s.id!=='goodbye') {
      actor(s,'guest',-17.511,-1.709,[-18.596,-2.391],alternate(2.131,'kneel','reach'),
        {name:'A groundskeeper',color:'#667350',scale:.972})
      actor(s,'lady',0,0,0,pace([-9.428,18.742],[-9.417,22.099],[-7.309,22.412],'idle',4.512,1.95),
        {name:'At the gate lodge',color:'#956568',prop:'letter',delay:4.732})
      if(s.id==='tour' || s.id==='reporter') {
        actor(s,'guest',0,0,0,pace([-5.692,1.043],[-2.391,.918],[.15,-1.447],'listen',5.232),
          {name:'A footman',color:linen,delay:2.73})
      }
    }
  })
  if(east || s.id==='reporters' || s.id==='departure') s.hideaway(-20.186,25.56)
  else s.hideaway(9.112,25.67,half)
}
