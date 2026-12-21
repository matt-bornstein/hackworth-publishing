import * as T from 'three'
import { brass, bronze, gilt, silver, tone } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, mix, pi, radial, sequence, signs, tau, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, half, spark } from '../../../world/workshop'
import type { Air } from './air'
import { chartDesk } from './instruments'
import { copper, dye, flint, frame, glass, glow, iron, lime, make, oak, origin,
  piercing, plank, rectangle, rim, station, stone } from './studio'

const { cos,sin } = Math
const base = 2.349
const vermilion = dye(lime,0xcd4936)

/** Each bay has a punched opening and a proper bronze deadlight. An
 * observer inside the chart room can see past the flanges to open sea. */
function port(m: Workshop) {
  const hole = sequence<XY>(44,i=>[.361*cos(tau*i/44),1.589+.361*sin(tau*i/44)])
  const w = base*2*Math.tan(pi/10)
  piercing(m,stone,rectangle(0,1.446,w,2.898),2.048,base,[hole])
  rim(m,flint,hole,[[-.016,2.022,.6],[-.016,2.338],[.008,2.394],[.078,2.401],[.164,2.405],[.194,2.331]])
  for (let j=0;j<11;j++) {
    const y = (j+.5)*.261, cut = Math.sqrt(Math.max(0,.513**2-(Math.max(0,Math.abs(y-1.59)-.13))**2))
    for (const k of signs) {
      const p = j>3 && j<8?cut:0, x = (w/2+p)/2
      m.block(tone(flint,.82+.127*cos(j*31.6+k)),[k*x,y,2.337],[w/2-p-.008,.251,.105],.014)
    }
  }
  m.at([0,1.589,2.223],front,()=>{
    m.disc(glass,origin,.356,.012,44)
    for (const h of [-.199,.202]) {
      m.hoop(iron,[0,h,0],.39,.044,44,11)
      m.hoop(brass,[0,h,0],.336,.015,48,8)
      radial(16,a=>{
        const x = .398*sin(a), z = .398*cos(a)
        m.disc(bronze,[x,h,z],.026,.089,8)
        m.disc(gilt,[x,h,z],.014,.097,12)
      })
    }
  })
  m.block(iron,[-.419,1.578,1.997],[.05,.392,.053],.016)
  for (const h of [1.432,1.677]) {
    m.block(iron,[-.426,h,1.96],[.137,.07,.073],.009)
    m.rod(iron,[-.437,h,1.907],[-.506,h-.033,1.932],.013)
  }
  m.block(oak,[0,.147,2.032],[w,.291,.085],.014)
  m.block(flint,[0,.1,2.404],[w+.044,.206,.18],.01)
  m.block(stone,[0,.256,2.412],[w+.036,.096,.139],.009)
}

function well(m: Workshop) {
  m.turn(tone(oak,.62),origin,[[2.771,2.241],[2.829,2.327],[2.912,2.432]],40)
  for (let j=-3;j<=3;j++) {
    m.block(plank,[0,2.714,j*.47],[2*Math.sqrt(4.193-(.47*j)**2),.123,.103],.011)
  }
  m.block(flint,[0,2.612,-2.174],[1.53,.432,.477],.016)
  for (const k of signs) {
    m.block(flint,[k*.725,1.204,-2.209],[.175,2.449,.394],.012)
    for (let j=0;j<10;j++) {
      m.block(stone,[.749*k,.125+j*.25,-2.423],[.243,.242,.183],.011)
    }
    m.block(oak,[k*.617,1.169,-2.18],[.084,2.341,.121],.012)
  }
  m.block(stone,[0,2.408,-2.293],[1.792,.152,.486],.016)
  m.block(brass,[0,2.558,-2.43],[.802,.076,.038],.006)
  m.block(brass,[0,.014,-2.224],[1.185,.031,.12],.007)
  for (let i=-5;i<=5;i++) screw(m,[.094*i,.029,-2.224],.008)
  // Iron rungs go up into a closed hatch. Keep the ladder clear of
  // both the entrance and the space in front of the keeper's chart.
  m.block(oak,[-1.456,2.641,0],[.912,.075,.869],.012)
  for (const k of signs) {
    m.rod(iron,[-1.511,0,.284*k],[-1.821,2.611,.284*k],.034)
    m.block(bronze,[-1.618,2.583,k*.287],[.316,.039,.041],.007)
  }
  for (let i=0;i<8;i++) {
    const h = .209+.309*i
    m.rod(brass,[-1.514-h*.119,h,-.298],[-1.514-h*.119,h,.298],.023,.023,16)
    for (const k of signs) m.bead(iron,[-1.514-h*.119,h,.297*k],.033,12)
  }
  m.at([1.706,0,0],[0,-half,0],()=>{
    m.block(oak,[0,.541,0],[1.266,1.082,.474],.023)
    m.block(plank,[0,1.101,0],[1.354,.074,.558],.012)
    for (let j=-1;j<=1;j++) {
      for (let p=0;p<4;p++) {
        const y = .188+p*.234
        m.block(plank,[j*.398,y,.254],[.373,.222,.079],.009)
        m.block(brass,[j*.398,y,.297],[.154,.068,.018],.005)
        m.bead(bronze,[j*.398,y,.322],.026,12)
      }
    }
    for (let i=-1;i<=1;i++) {
      const x = i*.351
      m.turn(i?bronze:copper,[x,1.138,0],[[0,.103],[.013,.112],[.259,.112],[.268,.097],
        [.281,.114],[.301,.109],[.341,.031],[.38,.026]],24)
      m.at([x,1.412,.116],front,()=>m.hoop(brass,origin,.056,.009))
    }
  })
}

function whiteTower(m: Workshop) {
  const r = (y: number) => 1.309+1.123*Math.max(0,(12.3-y)/9.426)**1.29
  m.turn(stone,origin,[[2.786,2.382],[2.828,2.558],[2.94,2.56],[3.055,2.456]],10)
  for (let i=0;i<32;i++) {
    const lo = mix(2.962,12.3,i/32), hi = mix(2.962,12.3,(i+1)/32)
    const p = i>=8 && i<17?vermilion:lime
    m.turn(p,origin,[[lo,r(lo)-.007],[lo+.009,r(lo)+.006],[hi-.011,r(hi)+.007],[hi,r(hi)-.007]],48,1,false)
  }
  for (const y of [3.211,5.231,7.913,11.617]) m.hoop(stone,[0,y,0],r(y),.068,48,8)
  for (const [y,a] of [[3.982,pi],[5.899,half],[7.557,0],[9.209,-half],[10.877,pi]]) {
    m.at([0,y,0],[0,a,0],()=>{
      m.block(stone,[0,0,r(y)-.09],[.763,1.214,.423],.042)
      m.block(iron,[0,0,r(y)+.104],[.524,.91,.056],.009)
      for (let i=-1;i<=1;i++) m.block(tone(glow,.25),[0,.267*i,r(y)+.134],[.419,.223,.012])
      m.block(brass,[0,0,r(y)+.153],[.043,.883,.036])
      m.block(flint,[0,-.618,r(y)+.082],[.866,.096,.324],.011)
    })
  }
  m.turn(flint,origin,[[11.91,1.311],[11.969,1.46],[12.09,1.49],[12.236,1.71],[12.414,2.127],
    [12.577,2.129],[12.623,2.073]],48)
  radial(32,a=>m.at(origin,[0,a,0],()=>{
    m.rod(iron,[0,12.567,2.021],[0,13.674,2.021],.023)
    m.bead(brass,[0,13.702,2.021],.041)
    m.rod(iron,[0,11.813,1.323],[0,12.477,2.021],.047)
  }))
  for (const h of [12.927,13.314,13.651]) m.hoop(iron,[0,h,0],2.027,.026,64,8)
  m.turn(vermilion,origin,[[12.622,1.269],[12.678,1.315],[13.297,1.271],[13.323,1.352],[13.431,1.377]],32)
  radial(16,a=>m.at(origin,[0,a,0],()=>{
    m.rod(iron,[0,13.409,1.237],[0,15.406,1.237],.036)
    for (const [y,h] of [[13.428,14.398],[14.398,15.408]]) {
      m.rod(iron,[0,y,1.229],[.471,h,1.139],.018)
    }
  }))
  m.turn(glass,origin,[[13.416,1.229],[15.421,1.229]],16,1,false)
  m.turn(copper,origin,[[15.41,1.378],[15.503,1.397],[15.574,1.289],[15.917,.96],
    [16.149,.573],[16.278,.241],[16.489,.233],[16.63,.111],[16.739,.021]],48)
  radial(16,a=>m.at(origin,[0,a,0],()=>{
    m.tube(brass,[[0,15.555,1.316],[0,15.939,.96],[0,16.158,.591],[0,16.282,.236]],.017,7,9)
  }))
  m.rod(copper,[0,16.49,0],[0,17.491,0],.034,.015)
}

function lens(m: Workshop) {
  // Concentric prismatic rings, stepped at the back, around a bull's-eye.
  m.at(origin,front,()=>{
    for (let i=1;i<=19;i++) {
      const r = .083+.038*i
      m.turn(glass,origin,[[-.061,r],[-.024,r+.037],[.014,r+.034],[.052,r],
        [.042,r-.007],[-.053,r-.008]],52,1,false)
    }
    m.hoop(brass,origin,.838,.026,52,9)
    m.bead(glass,origin,[.132,.071,.132],28,14)
    for (const h of signs) m.rod(bronze,[-.837,0,h*.053],[.837,0,h*.053],.008)
  })
  m.bead(tone(glow,4.78),[0,0,-.074],[.611,.611,.039],32,12)
  radial(8,a=>m.bead(silver,[.84*cos(a),.84*sin(a),.036],.024))
}

export function tower(s: Stage, air: Air) {
  const x = 3.9, z = 9.1
  const g = station(s.fixed,'Sea tower · the keeper’s study',x,z)
  const places = []
  for (let i=0;i<10;i++) {
    if (i===5) continue
    const a = i*tau/10
    places.push(frame(0,0,0,a))
    for (let j=-2;j<=2;j++) {
      s.block(x+2.184*sin(a)+j*.306*cos(a),z+2.184*cos(a)-j*.306*sin(a),.771,.771)
    }
  }
  make(g,'Bronze deadlights and granite piers',port,places)
  make(g,'The lighthouse well · ladder and oil stores',well)
  make(g,'Tower · vermilion daymark and gallery',whiteTower)
  s.block(x-1.69,z,.522,.684)
  s.block(x+1.741,z,.744,1.421)
  chartDesk(s,x,z+1.536,pi,false)
  const carriage = group(s.live,x,14.413,z)
  carriage.name = 'Revolving Fresnel optic'
  make(carriage,'Fresnel rings',lens,sequence(4,i=>frame(.826*sin(i*half),0,.826*cos(i*half),i*half)))
  const light = new T.SpotLight(0xffdb8d,218,52,.142,.64)
  light.target.position.set(0,-14.2,32)
  light.name = 'The keeper’s sweeping beam'
  carriage.add(light,light.target)
  const glint = spark(carriage,0,0,.986,0xffda8b,5.29,.81)
  s.script!.details.push(t=>{
    carriage.rotation.y = .72*t
    light.intensity = 18+238*(1-air.day.value)
    glint.scale.setScalar(1.89+4.31*(1-air.day.value))
  })
}
