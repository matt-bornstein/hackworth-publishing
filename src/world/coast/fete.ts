import * as F from '../../furniture'
import { brass, bronze, ebony, gilt, ivory as porcelain, mahogany, paint, satinwood, walnut } from '../../furniture/finishes'
import { front, radial, signs, type Workshop } from '../../furniture/workshop'
import { actor, alternate, ivory, linen, navy, pace } from '../acting'
import { dancers } from '../gatsby/dance'
import { bottle, furnish, tumbler } from '../dressing'
import { flowers, grasses } from '../garden'
import { inset, litter, path } from '../grounds/landscape'
import { pave } from '../grounds/paving'
import { pavilion } from '../grounds/pavilion'
import { bench, fountain } from '../grounds/sculpture'
import { harp, score } from '../interiors/collections/suites'
import { paper } from '../interiors/curios'
import { exhibit, stand } from '../interiors/heirlooms/bench'
import { bucket, citrus, shaker, tumblerGlass } from '../interiors/service'
import { craft, enamel, flat, print } from '../interiors/studio'
import type { Stage } from '../stage'
import { box, disposeScenery, group, half, PI, put, random, sign, surface } from '../workshop'
import { border, copse, games, tea } from './gardens'
import { clipped, lamppost, planter } from './plan'

const {sin,cos} = Math
const silver = paint('metal',0xd4d7da)
const glass = paint('glass',0xc6dae8)
const pulp = flat(0xf29822)

/** Friday's five crates, including the spent halves left after the guests
 * depart. The gaps between the slats let you see into the lower layers. */
function fruit(m: Workshop, lemon: boolean, spent: boolean) {
  const peel = flat(lemon ? 0xf3c84b : 0xdd6a14)
  for(const k of signs) {
    for(const j of signs) m.block(walnut,[k*.281,.164,j*.182],[.034,.32,.034],.004)
    for(let j=0;j<3;j++) {
      const y=.062+.104*j
      m.block(satinwood,[0,y,k*.205],[.631,.081,.021],.004)
      m.block(satinwood,[k*.309,y,0],[.019,.082,.406],.004)
      for(const i of signs) m.bead(bronze,[i*.286,y,k*.218],.006)
    }
  }
  m.block(walnut,[0,.024,0],[.61,.042,.422],.003)
  const rand=random(2756)
  for(let j=0;j<3;j++) for(let i=0;i<6;i++) for(let k=0;k<4;k++) {
    const x=(i-2.5)*.09+(rand()-.5)*.013,z=(k-1.5)*.087+(rand()-.5)*.013
    const y=.099+.09*j+.021*rand()
    m.at([x,y,z],[rand()*.7-.35,rand(),rand()-.5],()=>{
      if(spent && j===2) {
        m.turn(peel,[0,0,0],[[0,.011],[.012,.032],[.029,.042],[.051,.044],[.055,.038],[.039,.032],[.016,.009]],17)
        m.hoop(porcelain,[0,.054,0],.04,.003,17)
      } else {
        m.bead(peel,[0,0,0],[.045,lemon ? .053 : .046,.045],j===2 ? 16 : 10,j===2 ? 8 : 5)
        if(j===2) m.bead(flat(0x48632b),[0,lemon ? .051 : .046,0],.006)
      }
    })
  }
}

function refreshment(s: Stage, empty: boolean) {
  for(let i=0;i<5;i++) {
    const x=-18.16+.702*(i%3),z=-2.62-.511*Math.floor(i/3)
    const g=exhibit(s,'Citrus from the New York fruiterer',[x,z,.044*sin(i)],.636,.441,m=>fruit(m,i%2===1,empty))
    sign(g,i%2 ? 'LEMONS' : 'ORANGES',.421,.084,0,.162,.22,'#365341','#ffe2ab')
  }
  const x=-16,z=2.292
  exhibit(s,'Electric citrus press · fluted bowl and copper spout',[x,z,0],3.394,.921,m=>{
    stand(m,3.358,.892,.961)
    const body=enamel(0x22534c)
    m.turn(body,[0,.961,0],[[0,.224],[.029,.237],[.044,.226],[.079,.186],[.093,.176],[.254,.113],[.266,.131],[.324,.136]],36)
    m.disc(brass,[0,1.209,0],.122,.033,36)
    m.turn(silver,[0,1.272,0],[[0,.126],[.016,.196],[.063,.237],[.106,.234],[.104,.219],[.051,.198],[.023,.114]],42)
    m.hoop(gilt,[0,1.384,0],.233,.009,46)
    m.tube(brass,[[.151,1.301,.019],[.317,1.301,.019],[.361,1.27,.019],[.362,1.22,.019]],.021,12,17)
    m.turn(glass,[.364,.968,.019],[[0,.088],[.017,.103],[.193,.084],[.214,.078],[.208,.068],[.022,.09]],33)
    m.turn(pulp,[.364,.989,.019],[[0,.092],[.109,.078],[.115,.078]],29)
    m.tube(silver,[[.419,1.129,.019],[.529,1.122,.019],[.534,1.042,.019],[.455,1.02,.019]],.011,10,16)
    for(const k of signs) {
      m.disc(brass,[.624*k,.982,.033],.032,.031)
      for(let j=0;j<4;j++) tumblerGlass(m,[.771*k+.151*k*j,.964,.263])
      for(let j=0;j<6;j++) m.bead(pulp,[k*.8+.081*j,1.012,-.284],.049,15,8)
    }
    citrus(m,[-1.36,.961,-.089])
    bucket(m,[1.29,.961,-.128])
    shaker(m,[.977,.961,-.12])
  })
  const spinner=group(s.live,x,1.302,z)
  craft(spinner,'Fluted porcelain reamer',m=>{
    m.flutes(porcelain,[0,0,0],16,[[0,.114,0],[.022,.11,.004],[.049,.091,.011],[.124,.052,.009],[.153,.018,0],[.157,.002,0]])
  })
  spinner.name='Citrus press spindle'
}

function cornet(m: Workshop) {
  // The mouthpiece meets the same grip height as a coupe rim.
  m.tube(brass,[[0,.073,-.027],[0,.073,.311],[.008,.041,.342],[.014,-.016,.316],[.016,-.025,.065],
    [.026,-.09,.042],[.046,-.121,.066],[.047,-.123,.281]],.014,12,38)
  for(let i=0;i<3;i++) {
    const z=.088+i*.043
    m.disc(brass,[.012,-.021,z],.018,.169,18)
    m.disc(silver,[.012,.084,z],.008,.058,12)
    m.disc(porcelain,[.012,.118,z],.015,.009)
    m.tube(gilt,[[.012,-.012,z],[-.061,-.011,z],[-.069,.052,z],[-.001,.068,z]],.009,8,13)
  }
  m.at([.046,-.122,.269],front,()=>{
    m.turn(brass,[0,0,0],[[0,.018],[.086,.024],[.126,.039],[.151,.074],[.168,.092],[.162,.079],[.124,.032],[.061,.017]],32)
    m.hoop(gilt,[0,.168,0],.092,.004,38)
  })
  m.at([0,.073,-.018],front,()=>m.disc(silver,[0,0,0],.019,.014))
}

function band(s: Stage, empty: boolean) {
  // The musicians occupy the two wings of the existing radial proscenium.
  // Their hands play at the same height as the snare head and harp strings.
  exhibit(s,'Concert harp · thirty-six wires',[4.453,-6.47,-.36],1.078,.441,harp)
  exhibit(s,'The harpist’s part',[5.273,-6.4,-1.903],.671,.531,score)
  exhibit(s,'Snare and side drum',[-3.624,-6.34,0],.622,.569,m=>{
    const shell = enamel(0x883024)
    for(const k of signs) {
      m.rod(silver,[0,.611,0],[k*.193,.021,.161],.012,.017)
      m.hoop(gilt,[0,.716+k*.071,0],.237,.009,40)
    }
    m.rod(silver,[0,.611,0],[0,.021,-.223],.014,.017)
    m.disc(shell,[0,.716,0],.233,.154,48)
    m.disc(porcelain,[0,.796,0],.231,.007,48)
    radial(12,a=>{
      const x=.233*cos(a),z=.233*sin(a)
      m.rod(silver,[x,.638,z],[x,.791,z],.008)
      m.disc(bronze,[x,.724,z],.014,.038,8)
    })
  })
  furnish(s,F.chair(),.52,.51,-3.624,-7.012)
  furnish(s,F.chair(),.52,.51,4.743,-7.011,-.36)
  const table=furnish(s,F.table('side'),.668,.662,-6.473,-6.611)
  craft(table,'Parts for the brass · paper and tuning mute',m=>{
    paper(m,[-.121,.724,.019],print.music,.118,.252,.324)
    m.turn(bronze,[.102,.724,0],[[0,.081],[.031,.077],[.193,.019],[.207,.014]],24)
    m.disc(ebony,[.102,.871,0],.039,.022)
  })
  if(empty) return
  s.company.push(()=>{
    actor(s,'lady',4.743,-7.011,-.36,'piano',{name:'The harpist',color:'#725479',delay:1.622})
    actor(s,'guest',-3.624,-7.012,0,'piano',{name:'The drummer',color:ivory,delay:3.492,fit:person=>{
      for(const [i,hand] of [person.leftHand,person.rightHand].entries()) {
        const brush=craft(hand,'Wire drum brush',m=>{
          m.rod(mahogany,[0,0,-.047],[0,0,.122],.011,.009)
          for(let j=-9;j<=9;j++) m.rod(silver,[0,0,.113],[.006*j,-.009,.254-.003*Math.abs(j)],.0012,.0008,5)
        })
        s.cleanup.push(()=>disposeScenery(brush))
        s.script?.details.push(t=>{brush.rotation.x=.047+.136*sin(18.56*t+i*PI)})
      }
    }})
    actor(s,'guest',-5.31,-6.786,.419,()=> 'drink',{name:'The cornet soloist',color:linen,delay:1.815,fit:person=>{
      const horn=craft(person.rightHand,'Cornet · rolled bell and mother-of-pearl pistons',cornet)
      s.cleanup.push(()=>disposeScenery(horn))
    }})
    actor(s,'lady',2.592,-6.846,[-.28,-.37],alternate(.54,'talk','reach'),{name:'The vocalist',color:'#a74645',delay:2.468})
  })
}

function company(s: Stage) {
  const late = s.id==='dance', twins=s.id==='party' || s.id==='meeting'
  actor(s,'lady',-6.27,3.487,0,alternate(4.573,'sitTalk','sit'),{
    name:late ? 'Miss Baedeker' : twins ? 'Lucille' : 'A guest at supper',color:twins ? '#f7cf43' : '#c48873',delay:2.147,
  })
  actor(s,late ? 'guest' : 'lady',-6.27,5.126,PI,alternate(10.273,'sitTalk','sit'),{
    name:late ? 'Doctor Civet' : twins ? 'Lucille’s companion' : 'A guest at supper',color:twins ? '#f7cf43' : linen,delay:1.663,
  })
  actor(s,'guest',-15.86,1.474,[-16,2.29],alternate(.861,'reach','listen'),{name:'The juice attendant',color:'#ece1cc'})
  actor(s,'guest',-17.068,1.305,[-17.88,2.56],alternate(4.721,'talk','idle'),{name:'A caterer',color:'#2c352e',delay:4.171})
  actor(s,'lady',-17.19,3.177,[-17.068,1.305],'drink',{name:'A girl with a lemonade',color:'#d19055',delay:3.96})
  actor(s,'guest',-15.638,3.445,[-17.19,3.177],alternate(2.397),{name:'A broker',color:'#44436b'})
  actor(s,'lady',0,0,0,pace([-12.581,.269],[-10.624,.272],[-16,2.29],'talk',3.44,2.183),
    {name:'On the way to the bar',color:'#9a3e38',delay:5.424})
  actor(s,'guest',0,0,0,pace([4.911,1.582],[4.937,-2.367],[6.64,.012],'listen',3.14,1.81),
    {name:'A waiter',color:ivory,delay:1.937})
  actor(s,'lady',5.631,.235,[6.64,.214],alternate(1.387,'reach','listen'),{name:'At the buffet',color:'#6877af'})
  actor(s,'guest',0,0,0,pace([1.43,6.167],[1.58,14.478],[3.61,14.76],'talk',4.77,3.621),
    {name:'A guest from the train',color:'#2c3441',prop:'letter',delay:3.744})
  actor(s,'lady',3.61,14.76,[1.58,14.478],alternate(3.65),{name:'A woman from East Egg',color:'#bb634d',scale:.978})
  actor(s,'guest',0,0,0,pace([13.799,1.845],[13.78,8.43],[11.36,11.98],'idle',4.51,1.217),
    {name:'A wine steward',color:'#ece0c8',delay:2.736})
  dancers(s,11.364,11.98,s.id==='guests' ? '#d17f47' : '#fa9c92')
  dancers(s,4.145,10.981,'#b075a7')
  dancers(s,-4.13,11.27,'#fff1e2')
  for (const k of [-1,1]) {
    const name = k<0 ? late ? 'The star' : 'A guest from Broadway'
      : late ? 'The motion-picture director' : 'A theatre manager'
    actor(s,k<0?'lady':'guest',16.12+k*.687,18.71,-k*half,k<0?'listen':'talk',
      {name,color:k<0?'#efdbc5':navy,delay:k<0?3.672:1.278})
  }
  actor(s,'guest',0,0,0,pace([-10.883,18.325],[6.488,18.325],[8.86,13.57],'reach',4.719,11.426),
    {name:'An usher under the roses',color:'#8d8a71',delay:5.173})
  actor(s,'lady',-8.097,23.282,[-6.68,23.542],alternate(3.12,'talk','drink'),
    {name:'A guest from the city',color:'#4d687a',prop:'drink'})
  actor(s,'guest',-6.68,23.542,[-8.097,23.282],alternate(8.82),{name:'A visitor from the club',color:'#767276'})
}

export function blueGardens(s: Stage, empty: boolean) {
  const lit=s.late && !empty
  band(s,empty)
  refreshment(s,empty)
  if (s.id==='party') {
    // Each is introduced as Mr. Mumble. On the rumour, all three bend
    // forward; one of them speaks up as Lucille's story continues.
    for(const [i,x,z] of [[0,-5.527,4.361],[1,-7.074,3.649],[2,-7.24,5.026]]) {
      const yaw=Math.atan2(-6.41-x,4.33-z)
      furnish(s,F.chair(),.511,.52,x,z,yaw)
      s.company.push(()=>{
        actor(s,'guest',x,z,yaw,'sit',
          {name:'Mr. Mumble',color:['#292536','#716764','#344757'][i],delay:i*1.83,scale:.986+i*.014})
      })
    }
  }
  copse(s,[[-22.973,-6.842,10.43],[-16.221,-7.854,9.42],[-23.136,3.482,10.58],[-17.303,11.698,10.542],
    [-20.334,17.552,11.28],[-14.738,23.114,9.416],[-5.316,26.689,10.135],
    [3.877,26.241,10.615],[12.345,24.46,9.472],[16.972,17.26,10.625],[21.596,8.277,10.434],
    [17.249,-8.478,8.71],[22.668,16.517,11.231],[-23.587,26.282,9.961]])
  path(s,[[.126,3.41],[-.228,8.478],[-.047,13.264],[-.045,19.303],[-.917,21.058]],1.981,'sand',false)
  path(s,[[-12.79,18.325],[10.104,18.325]],1.96,'stone')
  path(s,[[-12.17,18.343],[-16.869,16.237],[-18.958,11.682],[-16.631,5.35]],1.574,'drive')
  path(s,[[10.142,18.339],[14.617,15.311],[16.281,10.376],[15.931,4.755],[15.704,-.521]],1.492,'drive')
  path(s,[[.42,10.785],[4.307,10.792],[8.391,11.365]],1.816,'sand',false)
  path(s,[[-.498,10.752],[-5.121,11.224],[-7.833,11.768]],1.796,'sand',false)
  for(const k of signs) {
    clipped(s,5.92*k,15.235,6.691,.933)
    clipped(s,k*19.047,6.945,2.537,.915)
    border(s,k*5.961,16.409,6.498,0,'blue')
    border(s,k*13.913,22.012,5.581,half,'rose')
    border(s,k*5.276,8.516,4.182,0,'blue')
    grasses(s.fixed,k*21.191,15.929,4.912,4.129,.31)
    lamppost(s,2.479*k,15.163,lit)
    bench(s,k*7.314,20.726,k*-.161)
  }
  planter(s,-20.716,8.47)
  planter(s,-20.716,13.354)
  border(s,-17.729,20.706,5.84,0,'wild')
  border(s,19.132,-2.443,5.842,half,'rose')
  border(s,-14.588,-6.063,6.69,0,'blue')
  inset(s.fixed,-.936,23.912,3.128,1.927)
  fountain(s,-.936,23.912,.812,!empty)
  pavilion(s,19.512,22.692,2.497)
  bench(s,-20.183,25.163,PI)
  const record=furnish(s,F.table('cafe'),.979,.979,13.298,11.774)
  put(record,F.gramophone(),0,.762,0,-1.534)
  const parquet=group(s.fixed,11.36,0,11.98)
  box(parquet,surface('oak'),3.881,.087,3.884,0,-.036,0)
  pave(parquet,'parquet',3.881,3.884,.012)
  games(s,16.19,-2.9,.327,'bridge',!empty)
  games(s,-10.876,12.39,-.411,'mahjong',!empty)
  tea(s,8.223,24.936,.218,!empty)
  const round=furnish(s,F.table('cafe'),.957,.957,-6.114,24.628)
  bottle(round,-.183,.762,-.062)
  tumbler(round,-.119,.762,.178)
  if(!empty) flowers(round,.138,.762,.048,0xd9e7fa).scale.setScalar(.62)
  for(const [x,z] of [[-15.21,3.791],[-5.13,3.08],[10.647,12.313],[2.22,14.057],[-8.393,12.28]]) {
    litter(s.fixed,x,z,4.117,3.994,empty ? 122 : 62,empty)
  }
  if(empty) s.company.push(()=>{
    actor(s,'guest',0,0,0,pace([-19.891,8.628],[-19.891,12.138],[-22.41,10.9],'idle',9.617),
      {name:'A porter locking up',color:'#30383b',delay:1.737})
  })
  else s.company.push(()=>company(s))
  if(s.id==='party' || s.id==='dance') s.hideaway(-21.814,22.884,half)
  else s.hideaway(19.512,22.692,PI/8)
}
