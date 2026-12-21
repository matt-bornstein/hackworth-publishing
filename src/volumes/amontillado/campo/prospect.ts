import * as T from 'three'
import { bronze, gilt, tone } from '../../../furniture/finishes'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, half, random } from '../../../world/workshop'
import { stream } from './paving'
import { tide } from './riva'
import { candlelight, carve, chestnut, copper, cornice, cotto, dye, face, frame, hemp, iron, istria,
  linen, oak, panel, piercing, plaster, porphyry, rectangle, rim, rosso, stone, station, vault, velvet, zero } from './stonework'

const { sin,cos } = Math

/** The middle distance extends past the second bridge in both directions.
 * Keep projections real; these elevations are also seen broken in the water
 * and cut obliquely across one another on the climb over the first span. */
function houses(m: Workshop,cut:number) {
  const colors = [0xcc7957,0xe6bd87,0xbb8f76,0xd6d1b8]
  const wall = dye(plaster,colors[cut])
  const randomise = random(cut*713)
  m.block(wall,[0,5.28,-2.76],[6.728,10.92,5.52])
  m.block(tone(porphyry,.87),[0,.344,.008],[6.769,.75,.199])
  for (let row=0;row<3;row++) {
    const y = 1.061+row*3.232
    m.block(stone,[0,y-.267,.045],[6.789,.123,.351])
    for (let j=-1;j<=1;j++) {
      const x = j*1.971
      const shape = cut%2===0?vault(x,y,y+1.417,.516,.515,10):rectangle(x,y+.947,1.021,1.894)
      const lamplight = randomise()>.51?tone(candlelight,.179+.185*randomise()):dye(iron,0x434b56)
      face(m,lamplight,.043,shape)
      rim(m,stone,shape,[[0,.011],[0,.152],[.083,.15],[.095,0]])
      for (const k of signs) {
        m.block(iron,[x,y+.962,.064],[.042,1.916,.037])
        m.block(iron,[x,y+.959+k*.375,.081],[1.009,.042,.031])
        m.at([x+.583*k,y+.741,.14],[0,-k*(.11+randomise()*.85),0],()=>{
          m.block(dye(oak,0x557066),[.25*k,0,0],[.466,1.483,.089])
          for (let n=-3;n<=3;n++) m.block(chestnut,[.25*k,n*.183,.05],[.452,.051,.039])
        })
      }
      if (row===1 && j===0) {
        m.block(istria,[x,y-.082,.219],[2.089,.167,.707])
        for (let i=-5;i<=5;i++) m.rod(iron,[.19*i,y,.517],[.19*i,y+.946,.517],.026)
        m.rod(iron,[-1.013,y+.941,.517],[1.013,y+.941,.517],.045)
      }
    }
  }
  // Roof hips return in depth; alternate the chimney line along the canal.
  const gable = [[-3.43,10.617],[3.43,10.617],[2.184,11.951],[-2.184,11.951]] satisfies XY[]
  panel(m,cotto,gable,-5.821,.247)
  m.block(stone,[0,10.443,.146],[6.778,.201,.376])
  for (let i=0;i<25;i++) m.block(chestnut,[(i-12)*.264,10.272,.113],[.089,.204,.257])
  for (const k of signs) {
    const x = k*1.459, z = -1.56-2.761*randomise()
    m.block(cotto,[x,12.686,z],[.659,1.55,.726])
    m.turn(istria,[x,13.421,z],[[0,.386],[.246,.461],[.29,.461],[.356,.394]],8)
  }
}

function campanile(m: Workshop) {
  const warm = dye(plaster,0xcd825b)
  m.block(cotto,[0,10.49,0],[5.107,21,5.107])
  radial(4,a=>m.at(zero,[0,a,0],()=>{
    for (const k of [-1,0,1]) {
      const x = k*1.437
      m.block(warm,[x,11,2.551],[1.188,19.188,.099],.023)
      for (let j=0;j<4;j++) face(m,tone(porphyry,.26),2.624,vault(x,6+j*3.69,7.105+j*3.69,.211))
    }
    cornice(m,istria,5.525,21.673,2.499,.831)
    m.at([0,0,2.491],zero,()=>{
      const holes = [-1,0,1].map(x=>vault(x*1.49,21.867,24.593,.595))
      piercing(m,istria,rectangle(0,23.668,5.087,4.14),-.388,.063,holes)
      for (const opening of holes) rim(m,stone,opening,[[0,.067],[.041,.144],[.11,.137],[.124,.018]])
    })
    cornice(m,stone,5.616,26.185,2.451,.788)
    m.at([0,27.776,2.087],front,()=>m.disc(gilt,zero,.938,.061,36))
  }))
  m.turn(bronze,[0,22.242,0],[[0,.989],[.091,1.039],[.213,.936],[.398,.898],
    [.866,.627],[1.551,.522],[1.716,.466],[1.932,.086]],28)
  m.bead(iron,[0,22.136,0],.196,12)
  m.block(istria,[0,27.539,0],[4.137,2.809,4.137])
  m.turn(copper,zero,[[28.836,3.57],[29.479,3.164],[35.992,.139],[36.367,.021]],4)
  m.bead(gilt,[0,36.413,0],.312,16)
  m.rod(gilt,[0,36,0],[0,37.901,0],.043)
  m.rod(gilt,[-.511,37.26,0],[.511,37.26,0],.046)
}

function cupola(m: Workshop) {
  m.block(istria,[0,5.88,0],[17.5,12.19,19.2])
  m.turn(stone,zero,[[11.821,7.414],[12.49,7.313],[12.689,6.827],[17.261,6.827],
    [17.46,7.047],[17.746,7.128],[17.917,6.92]],16)
  radial(16,a=>m.at(zero,[0,a,0],()=>{
    m.turn(istria,[0,12.651,6.819],[[0,.334],[.438,.303],[.454,.243],[4.19,.222],[4.397,.349],
      [4.661,.35]],14)
    m.at(zero,[0,tau/32,0],()=>{
      const window = vault(0,13.344,15.423,.686)
      face(m,tone(candlelight,.153),6.821,window)
      rim(m,istria,window,[[0,6.783],[0,6.961],[.15,6.964],[.194,6.68]])
    })
  }))
  const dome = sequence<XY>(22,i=>[17.88+8.613*sin(i*half/21),6.819*cos(i*half/21)+.95*sin(i*half/21)])
  m.turn(copper,zero,dome,64)
  radial(16,a=>m.tube(istria,dome.map(([y,r])=>[(r+.046)*sin(a),y,(r+.046)*cos(a)]),.113,9))
  m.turn(stone,zero,[[26.33,1.626],[26.72,1.636],[26.93,1.1],[28.349,1.1],
    [28.438,1.291],[28.712,1.3],[29.483,.073]],16)
  m.bead(gilt,[0,29.616,0],.231,14)
  m.rod(gilt,[0,29.641,0],[0,31.16,0],.033)
  m.rod(gilt,[-.463,30.702,0],[.463,30.702,0],.037)
}

function crossing(m: Workshop) {
  const arc = sequence<XY>(25,j=>[-3.509*cos(pi*j/24),-.69+2.79*sin(pi*j/24)])
  panel(m,stone,[[-7.5,-1.41],[-3.509,-1.41],...arc,[3.509,-1.41],[7.5,-1.41],
    [7.5,1.182],[2.23,3.059],[-2.23,3.059],[-7.5,1.182]],-1.649,1.649)
  for (const k of signs) {
    m.at(zero,[0,k<0?pi:0,0],()=>{
      rim(m,rosso,arc.slice().reverse(),[[0,1.638],[0,1.749],[.276,1.75],[.313,1.611]],false)
      const rail = (x:number):P=>[x,4.037-Math.max(0,Math.abs(x)-2.23)*.358,1.543]
      for (let i=-16;i<=16;i++) {
        const [x,y,z] = rail(i*.456)
        m.turn(istria,[x,y-1,z],[[0,.121],[.188,.116],[.429,.081],[.609,.112],[.969,.093]],8)
      }
      m.tube(istria,[-7.5,-2.23,2.23,7.5].map(rail),.127,8)
    })
  }
}

function lateen(m: Workshop) {
  m.patch(chestnut,17,42,(u,v)=>{
    const k = (u-.5)*pi
    return [1.024*sin(k)*sin(pi*v)**.71,.832-.96*cos(k)+.24*cos(tau*v),8.56*(v-.5),.66+.33*sin(9*u*pi)]
  })
  m.patch(oak,1,42,(u,v)=>[(u*2-1)*sin(pi*v)**.71,.829+.24*cos(tau*v),8.56*(v-.5)],false,true)
  for (const k of signs) {
    m.tube(copper,sequence(33,i=>[k*sin(pi*i/32)**.71,.837+.24*cos(tau*i/32),8.56*(i/32-.5)]),.077,8)
    m.rod(hemp,[0,6.883,0],[0,1.107,4.14*k],.019)
  }
  m.rod(oak,[0,.42,0],[0,7.479,0],.113,.052)
  m.rod(oak,[0,2.014,-2.818],[0,8.977,2.344],.069,.041)
  const sail = (u:number,v:number):P=>{
    const y = 1.716+7.192*v, z = -2.709+5.053*v+u*(1-v)*6.239
    return [.143+.97*sin(u*pi)*(1-v),y+.13*sin(pi*u),z]
  }
  for (let j=0;j<5;j++) {
    m.patch(j===1 || j===2?dye(linen,0xd47136):linen,16,6,(u,v)=>[...sail(u,(j+v)/5),1,u*4,v])
  }
  m.patch(velvet,8,2,(u,v)=>[.21*sin(u*tau),7.34+(.483-.312*u)*v,u*2.269])
}

export function prospect(s: Stage) {
  const reach = station(s.fixed,'Middle distance · arsenals, domes and roofs')
  const streets: T.Matrix4[][] = [[],[],[],[]], rng = random(1790)
  for (const k of signs) {
    // Nearer roofs flank each bend of the navigable channel.
    for (const z of [-55.49,-48.83,-42.17,-35.51,-28.85,19.23,25.89,32.55,39.21,45.87,52.53]) {
      const x = stream+k*(5.67+rng()*.76)
      streets[Math.floor(rng()*4)].push(frame(x,0,z,-k*half).scale(new T.Vector3(1,.69+.53*rng(),1)))
    }
    for (let j=-6;j<=6;j++) {
      for (const tr of [frame(j*6.698,0,k*56,k>0?pi:0),frame(k*39,0,j*6.698,-k*half)]) {
        streets[Math.floor(rng()*4)].push(tr.scale(new T.Vector3(1,.71+1.156*rng(),1)))
      }
    }
  }
  streets.forEach((places,j)=>carve(reach,'Beyond the bend · canal-side houses',m=>houses(m,j),places))
  carve(reach,'Humped crossing at the next basin',crossing,[frame(stream,0,26.77),frame(stream,0,-35.519)])
  carve(reach,'Basilica · copper ribs and drum',cupola,[frame(26.02,0,37.49),frame(-16.92,0,-33.51)])
  carve(reach,'Campanili · bell chambers and finials',campanile,
    [frame(-3.23,0,-31.518,pi/4),frame(3.038,0,28.42,pi/4).scale(new T.Vector3(.73,.795,.73))])
  const post = group(s.live,10.91,tide,-20.14,.033)
  post.name = 'Lateen · the packet at the arsenal'
  carve(post,'Lateen · sail, yard and stays',lateen)
  const barge = post.clone()
  barge.position.set(14.31,tide,20.02)
  barge.rotation.y = pi-.093
  s.live.add(barge)
  s.ticks.push(t=>{
    post.rotation.z = .029*sin(t*1.7)
    barge.rotation.z = .024*cos(t*1.641)
    post.position.y = tide+.03*cos(t*1.42)
    barge.position.y = tide+.021*sin(t*1.517)
  })
}
