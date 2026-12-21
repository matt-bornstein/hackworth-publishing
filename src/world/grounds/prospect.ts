import * as T from 'three'
import { brass as braid, ivory as silk, paint as cloth } from '../../furniture/finishes'
import { sequence, type P } from '../../furniture/workshop'
import { brass, brick, buff, chalk, iron, ivory, paint, slate, verdigris, wood } from '../estates/finishes'
import { Mason, both } from '../estates/mason'
import { orangery, summerHouse } from '../estates/outbuildings'
import { gable, hip } from '../estates/roof'
import { footprint, oak, site } from '../coast/plan'
import { tree } from '../garden'
import type { Stage } from '../stage'
import { group, half, material, mesh, PI, random, spark, texture } from '../workshop'
import { cast, lantern, mount } from './forge'
import { circle, farShore } from './landscape'
import { vine } from './vines'

const { sin,cos } = Math
const honey = paint('lamp',0xffac53,1,2.56)
const laurel = paint('fabric',0x38532d)
const claret = paint('fabric',0x7c1d21)

function lamp(m: Mason) {
  m.turn(iron,0,0,0,[[.19,0],[.18,.24],[.108,.37],[.083,.65],[.059,2.54],[.183,2.65]],10)
  m.turn(m.bright ? honey : buff,0,2.65,0,[[.153,0],[.23,.391]],6)
  m.turn(iron,0,3.01,0,[[.282,0],[.034,.243]],6)
  m.bead(brass,0,3.309,0,.049,.131,.049)
}

function enclosure(m: Mason, length: number, height: number, gap: number, stone = true) {
  const n = Math.ceil(length/gap)
  const pitch = length/n
  const joints = paint('cut',0x796e61)
  if (stone) {
    m.block(joints,0,height*.272,0,length,height*.625,.376)
    // Alternate the bond within each bay, burying the cut ends inside
    // the piers. Even the wall at the far end of the graveyard is walkable.
    const rand = random(n*212)
    const courses = Math.ceil(height*.59/.267)
    const stones = [0xc7bb9e,0xbcb29a,0xb0a798,0xc5bcac].map(c=>paint('cut',c))
    for (let i=0; i<n; i++) {
      const wall = m.at(pitch*(i-n/2))
      const span = pitch-.41, h = .59*height/courses
      const count = Math.ceil(span/.719)
      for(let j=0;j<courses;j++) {
        let edge=0
        for(let k=0;k<count+(j%2);k++) {
          const end = Math.min(span,(k+1-.5*(j%2))*span/count)
          const block = stones[Math.floor(rand()*stones.length)]
          wall.block(block,.205+(edge+end)/2,(j+.5)*h,0,end-edge-.009,h-.009,.412+.032*rand(),.016)
          edge=end
        }
      }
      for(let j=0;j<count;j++) wall.block(chalk,pitch*(j+.5)/count,height*.61,0,pitch/count-.006,.108,.565,.012)
    }
  }
  const r = stone ? .25 : .077
  const mat = stone ? iron : chalk
  for (let i=0;i<=n;i++) {
    const x = (i/n-.5)*length
    m.block(stone ? brick : chalk,x,height*.5,0,2*r,height*1.143,2*r,.011)
    if (stone) {
      const post=m.at(x,height*1.051)
      post.block(buff,0,-.139,0,.559,.107,.559,.012)
      post.block(ivory,0,0,0,.646,.177,.646,.021)
      post.turn(buff,0,.087,0,[[.177,0],[.174,.052],[.106,.079],[.093,.132],[.111,.161]],20)
      post.bead(buff,0,.289,0,.166,.173,.166,22)
    } else {
      const post=m.at(x,height*1.067)
      post.block(ivory,0,0,0,.195,.062,.195,.008)
      post.at(0,0,0,PI/4).turn(chalk,0,.026,0,[[.139,0],[.128,.023],[.018,.102],[0,.104]],4)
      for(let j=0;j<3;j++) for(const side of both) {
        const y = height*(-.096-j*.302)
        post.at(0,y,side*.077,0,0,side*half).turn(iron,0,0,0,[[.014,0],[.015,.01],[0,.016]],8)
      }
    }
  }
  for (let i=0; i<(stone?2:3); i++) {
    m.block(mat,0,height*.971-i*height*(stone ? .256 : .302),0,length,.083,.102,.008)
  }
  if (stone) {
    const studs = Math.ceil((pitch-.5)/.228)
    for(let bay=0;bay<n;bay++) for(let i=0;i<studs;i++) {
      const x=pitch*(bay-n/2)+.25+(i+.5)*(pitch-.5)/studs
      m.block(iron,x,height*.832,0,.037,.417*height,.037,.003)
      m.turn(iron,x,1.023*height,0,[[.039,0],[.04,.031],[.022,.051],[.039,.081],[.034,.104],[0,.171]],8)
    }
  }
}

function roseWalk(m: Mason, bays: number) {
  const w=bays*2.6
  for(const k of both) {
    m.block(ivory,0,3.272,k*1.341,w+.73,.281,.227)
    m.block(buff,0,3.075,k*1.341,w+.81,.112,.293)
    for(let i=0;i<=bays;i++) {
      const x=2.6*i-w/2
      m.turn(chalk,x,-.46,1.341*k,[[.327,0],[.32,.621],[.22,.744],[.164,3.226],
        [.227,3.311],[.224,3.419],[.314,3.54]],14)
    }
  }
  for(let j=-bays*3;j<=bays*3;j++) m.block(chalk,j*2.6/6,3.546,0,.126,.214,3.859)
  const rng=random(8241)
  for(let i=0; i<bays*14; i++) {
    const x=(rng()-.5)*w
    const z=i%2 ? -1.25 : 1.43
    const h=3.602+.39*sin(1.67*x)+rng()*.198
    m.bead(laurel,x,h,z,.513,.31,.48,9)
    m.bead(i%3 ? claret : ivory,x,h+.111,z+.362,.124,.147,.139)
  }
}

/** The old middle-distance buildings are now destinations. Lay out their
 * footings with the structures, leaving real openings in the cross walls. */
export function parkland(s: Stage, edge: number) {
  const m = new Mason(s.late && !['silent','empty','beach'].includes(s.id))
  const at = (x:number,z:number,yaw:number) => m.at(x,-.032,z,yaw)
  function wall(x:number,z:number,yaw:number,w:number,h:number,stone=true) {
    enclosure(at(x,z,yaw),w,h,stone ? 3.12 : 2.07,stone)
    const d=stone ? .607 : .192
    footprint(s,x,z,w+d,d,yaw)
  }
  function greenhouse(x:number,z:number,yaw:number) {
    orangery(at(x,z,yaw))
    footprint(s,x,z,13.85,4.86,yaw)
  }
  function lodge(x:number,z:number,yaw:number,variant:1|2|3) {
    summerHouse(at(x,z,yaw),variant)
    const {solid,landing}=site(s,x,z,yaw)
    const w=[0,16.8,7.9,9.16][variant], d=variant===3 ? 6.46 : 4.742
    solid(0,-d/2,w+.36,d+.47)
    if (variant!==1) {
      const span = w*.916
      for (const k of both) solid(k*span*.29,1.44,span*.38+.31,.316)
      landing((u,v) => Math.abs(u)<span/2 && v>0 && v<1.606 ? .127 : 0)
    }
  }
  function arbor(x:number,z:number,yaw:number,bays:number) {
    const {solid,landing} = site(s,x,z,yaw)
    const row = at(x,z,yaw)
    roseWalk(row,bays)
    const length = 2.6*bays
    if (s.id!=='pool') landing((u,v)=>Math.abs(u)<length/2 && Math.abs(v)<.779 ? .026 : 0)
    for (const k of both) {
      const trellis = group(s.fixed,x,0,z,yaw+(k<0 ? PI : 0))
      vine(trellis,-length/2,3.36,1.44,length,bays+93*k)
      for (let j=0;j<=bays;j++) {
        const u=j*2.6-length/2
        solid(u,1.341*k,.63,.63)
        row.at(u,0,1.341*k).stamp('Trellis · bronze ties and collars',[1,1,1],p=>{
          for (const [y,r] of [[.24,.242],[2.731,.171],[2.954,.237]]) {
            p.turn(verdigris,0,y,0,[[r,0],[r+.022,.006],[r+.019,.031],[r,.044]],30)
          }
          for (const end of both) p.tube(iron,[[0,2.446,0],[.16*end,2.606,0],[.39*end,2.889,0],
            [.643*end,3.053,0]],.031,.025,8,15)
        })
      }
    }
  }
  if (s.id === 'cemetery') {
    s.bounds=[-38.5,38.5,-31.5,29.5]
    for(const k of both) {
      wall(k*13.25,-28,0,22.5,2.148)
      for (const [b,f] of [[-27.94,-19],[-15.26,-4.35],[-1,9.93]]) {
        wall(k*17,(b+f)/2,half,f-b,1.914)
      }
    }
    lodge(-16,-30,0,3)
    for(let j=-5;j<=5;j++) {
      if (j===0) continue
      const z=-23.47+1.62*cos(j)
      oak(s,j*3.28,z,9.32+2.28*sin(j*2.466),true)
    }
  } else if (s.id === 'cody') {
    s.bounds=[-29,29,edge,27.75]
    for(const [x,z,yaw] of [[-23.4,10.1,half],[-14.7,20,PI]]) {
      timberCamp(at(x,z,yaw))
      footprint(s,x,z,6.26,4.13,yaw)
    }
    wall(-2.6,16,0,17.4,1.31,false)
  } else if (edge > -25) {
    if (s.id === 'coast') {
      s.bounds=[-29,29,edge,27.75]
      lodge(-7.9,19,2.65,2)
      arbor(13,18,-2.626,4)
    } else if (s.shelter) {
      s.bounds=[-26,26,edge,22.5]
      greenhouse(22,-3,-half)
      lodge(-24,6.75,half,1)
      arbor(-.37,18.54,PI,6)
      for (const k of both) {
        wall(k*16.29,-10.65,half,3.5,1.043,false)
        wall(k*16.29,-3.85,half,3.69,1.043,false)
      }
    } else if (s.id==='beach') {
      s.bounds=[-31,31,edge,30.5]
      greenhouse(-26,12,half)
      lodge(24.7,27.8,PI,1)
      arbor(17.8,17,half,6)
      wall(-17.32,17.5,half,11.7,1.284)
    } else {
      s.bounds=[-30,28,edge,31]
      greenhouse(-26.4,2.61,half)
      lodge(19.16,26.5,PI,1)
      arbor(-6.5,20.9,PI,6)
      wall(-9.14,16.98,0,8.18,1.284)
      wall(2.2,16.98,0,7.91,1.284)
    }
  } else if (['party','meeting','guests','dance','past'].includes(s.id)) {
    s.bounds=[-24.8,24.8,-10.56,28]
    arbor(-1.3,18.325,PI,8)
    greenhouse(22.6,0,-half)
    lodge(-22.45,10.9,half,2)
    wall(-20,1.1,half,10.64,1.166)
    wall(-20,-8.9,half,3.26,1.166)
  } else {
    const pool = s.id==='pool'
    s.bounds=pool ? [-14.65,14.65,-9.525,10.6] : [-24.75,24.75,-5.43,29.75]
    greenhouse(-22.33,0,half)
    lodge(23.25,3,-half,1)
    lodge(-9.54,24.56,PI,2)
    arbor(7.825,25.58,PI,4)
    for (const k of both) {
      wall(k*15.77,13.874,PI,11.163,1.456,false)
      for(let i=0;i<4;i++) {
        const x=k*4.11+3.638*i, z=13.51+2.132*i-k*2.661
        lamp(at(x,z,0))
        s.block(x,z,.399,.399)
        if (m.bright) spark(s.fixed,x,s.heightAt(x,z)+2.814,z,0xffc37a,.89,.51)
      }
    }
  }
  m.assemble(s.fixed)
}

function timberCamp(m: Mason) {
  m.block(wood,0,1.431,0,6.19,3.41,3.41)
  hip(m.at(0,3.064,0),[[6.81,3.96,0],[6.45,.187,1.852]])
  for(let j=0;j<14;j++) m.block(wood,0,j*.214,1.736,6.24,.198,.176)
  for(const k of both) {
    m.block(chalk,1.894*k,1.812,1.872,1.39,1.425,.19)
    m.block(iron,1.894*k,1.812,1.991,1.151,1.189,.118)
  }
  m.block(iron,0,1.03,1.849,1.23,2.205,.121)
  m.block(brick,2.139,3.953,-.341,.691,3.72,.676)
}

/** Glasshouse and colonnades visible through the French doors. */
export function gardenView(s: Stage, parent: T.Group, water: boolean) {
  const m = new Mason(s.late || s.light === 'dusk')
  if (water) {
    roseWalk(m.at(-14.971,0,-13.138,1.682),4)
    enclosure(m.at(10.22,0,-16.31,.192),9.866,1.113,2.3)
    summerHouse(m.at(19.343,0,-15.044,-.858),2)
    for (const k of both) lamp(m.at(5.074*k,0,-13.656))
    if (s.id==='parlor' || s.id==='crimson' || s.id==='salon' || s.id==='lunch') {
      orangery(m.at(-4.188,0,23.472,2.925))
      enclosure(m.at(0,0,17.411,PI),23.77,1.256,2)
    }
  } else {
    summerHouse(m.at(-10.31,0,-27.37,.341),2)
    orangery(m.at(7.017,0,-22.11,-.347))
    enclosure(m.at(0,0,-17.864,.043),31.672,1.37,2.46,false)
    for (const k of both) lamp(m.at(k*3.512,0,-12.052))
  }
  m.assemble(parent)
}

function boatHouse(m: Mason, k: number) {
  const paintwork = k%2 === 0 ? chalk : buff
  const size = k%3 === 0 ? 8.15 : 5.592
  m.block(wood,0,.048,0,size+.781,.352,6.69)
  m.block(paintwork,0,1.695,0,size,3.206,5.12)
  const roof = m.at(0,3.24,3.094)
  roof.panel(paintwork,[[-size*.5,0],[size*.5,0],[0,2.38]],-5.692,-.316)
  gable(roof,size+.766,6.192,2.481,ivory,k%2 === 0 ? slate : verdigris)
  m.block(iron,0,3.954,2.831,1.248,.854,.126)
  m.block(m.bright ? honey : blueGlass,0,3.963,2.912,1.067,.732,.066)
  m.block(chalk,0,3.943,2.963,.066,.819,.061)
  for(let i=0;i<2;i++) {
    const x=size*(i-.5)*.444
    m.block(iron,x,1.459,2.65,size*.374,2.472,.19)
    for (const k of both) m.block(ivory,x+k*size*.187,1.462,2.764,.116,2.485,.202)
  }
}

const blueGlass = paint('cut',0x2b4751)
function jetty(m: Mason, length: number, lit: boolean) {
  m.block(wood,0,.051,length*.5,1.96,.15,length)
  for (const k of both) {
    for(let i=0;i<=length;i+=2) {
      m.turn(wood,.861*k,-.822,i,[[.107,0],[.123,1.536]],7)
      m.turn(ivory,.861*k,.614,i,[[.137,0],[.02,.18]],7)
    }
    if (lit) m.bead(honey,k*.821,.842,length,.105)
  }
}

/** Model the opposite shore where it breaks the waterline. Real piers,
 * boathouses and copper roofs sit in front of two offset painted layers. */
export function headland(s: Stage, parent: T.Group, edge: number, level: number, east: boolean) {
  const g=group(parent,0,level,edge)
  const rng=random(773)
  const bank = new T.PlaneGeometry(1,1,224,16)
  const p=bank.attributes.position, uv=bank.attributes.uv
  const lip = (x: number) => -71.6 - 3.4*sin(x*.107) - .93*cos(x*.39)
  for(let i=0;i<p.count;i++) {
    const x=235*(uv.getX(i)-.5), t=uv.getY(i)
    const z=lip(x)+1.61-34.46*t
    const rise=.522+1.33*sin(x*.216)+.811*cos(x*.56)+.962*cos(1.71*z)
    const y = -.688 + 1.327*T.MathUtils.smoothstep(t,0,.146)
      + T.MathUtils.smoothstep(t,.227,.716)*(1.576+rise) + rng()*.18
    p.setXYZ(i,x,y,z)
    uv.setXY(i,x/4.17,z/4.17)
  }
  bank.computeVertexNormals()
  const green=material('bluff',() => new T.MeshStandardMaterial({map:texture('lawn'),color:0xb7ce8b}))
  mesh(g,bank,green,0,0,0).castShadow=false
  farShore(g)
  const opposite = new Mason(s.late || s.light==='dusk')
  const m=opposite.at(0,.441,0)
  const mainX = east ? 6.8 : -3.67
  summerHouse(m.at(mainX,0,lip(mainX)-5.01,.126),east ? 3 : 0)
  for (const [x,model] of [[-62,2],[-43,3],[31,2],[56,0]]) summerHouse(m.at(x,0,lip(x)-6.24,.17-rng()*.34),model)
  for (const [i,x] of [-71,-34,-18,14,45,66].entries()) {
    const dock = opposite.at(x,.086,lip(x)-1.14,.14-rng()*.271)
    boatHouse(dock,i)
    const dockLength=i%2 ? 12 : 8
    jetty(dock,dockLength,s.late)
    if (s.late) spark(g,x,.947,lip(x)-.97+dockLength,0xffb564,1.797,.487)
  }
  for (const x of [-68,-51,-29,-23,-13,9,21,26,39,52]) {
    const z=lip(x)-3.23
    const oak=tree(g,x,z,5+rng()*4.75)
    oak.position.y=.424
  }
  opposite.assemble(g)
}

export function floatingStage(s: Stage, x: number, z: number) {
  const raft = group(s.live,x,-.34,z,-.35)
  const m = new Mason(false)
  m.block(wood,0,.066,0,4.536,.239,3.382)
  for(let i=-8;i<=8;i++) m.block(chalk,i*.267,.198,0,.251,.061,3.394)
  for (const k of both) {
    m.block(blueGlass,0,.026,k*1.541,4.668,.39,.419)
    for(const i of both) m.block(ivory,i*.914,1.434,k*.712,.111,2.461,.111)
    for(const i of both) m.beam(chalk,[i*.913,.473],[-i*.913,2.346],k*.71,.093,.092)
    m.block(iron,k*.36,1.463,.716,.052,2.4,.054)
    m.block(ivory,k*.912,2.98,-.703,.052,.87,.056)
  }
  for(let j=0;j<8;j++) m.block(iron,0,.329+.298*j,.719,.745,.064,.063)
  m.block(wood,0,2.646,0,2.033,.16,1.694)
  m.block(chalk,0,2.793,-1.763,.72,.084,3.241)
  m.turn(iron,-.89,2.654,.682,[[.038,0],[.029,2.62]],8)
  const pennant=m.at(-.886,5.139,.676)
  pennant.face(claret,[[0,-.464],[1.341,-.313],[0,0]],.016)
  pennant.face(claret,[[0,-.464],[1.341,-.313],[0,0]],-.016,[],undefined,true)
  m.assemble(raft)
  s.ticks.push(t => {
    raft.position.y=-.34+.054*sin(t*1.44)
    raft.rotation.z=.024*cos(t*1.61)
    raft.rotation.x=.012*sin(t)
  })
}

/** Walk under the radial gores. The outer hems hang between the stakes,
 * and the lower fabric returns carry the pinstripes through to the inside. */
export function fairground(s: Stage) {
  const g = group(s.fixed,0,0,0)
  const m = new Mason(s.late && s.id !== 'past')
  for (const [x,z,r,color] of [[-16,2.295,3.24,0xc47731],[16.19,-2.9,2.48,0x477775],
    [11.364,11.98,3.15,0x825581],[-10.876,12.39,3.19,0xa33439]]) {
    const tent=m.at(x,-.186,z)
    const places=sequence(16,i=>mount(x,-.186,z,i*circle/16))
    cast(g,'Pleated canvas and gilt rope',places,p=>{
      const point=(u:number,v:number,side:number):P=>{
        const a=u*circle/16, t=Math.min(1,v), hang=Math.max(0,v-1)*5, pleat=sin(PI*u)
        const radius=.018+(r-.018)*t*(1-.031*pleat)+hang*(.017*cos(6*PI*u)-.017)+.002*side
        const height=3.987+.979*(1-t)+.79*(1-t)**3-.047*pleat*t
        return [radius*sin(a),height-hang*(.274+.129*pleat)+side*.003,radius*cos(a)]
      }
      for(const k of both) for(const [l,w,ink] of [[0,.17,color],[.17,.66,0xffefcb],[.83,.17,color]]) {
        p.patch(cloth('batiste',ink),9,24,(u,v)=>{
          const t=l+w*u
          return [...point(t,1.2*v,k),.873+.105*k-.063*cos(t*6*PI),t,v*3]
        },false,k>0)
      }
      p.tube(braid,sequence(22,i=>point(i/21,1.2,0)),.009,8)
      p.tube(silk,sequence(26,i=>point(0,i*1.2/25,0)),.013,8)
      for(const h of [.281,2.458,3.428]) p.hoop(braid,[0,h,r],.049,.009,21)
      p.turn(braid,[0,0,r],[[.168,.118],[.266,.111],[.276,.083],[.359,.058],[.389,.042]],22)
    })
    for(let j=0;j<16;j++) {
      const a=j*circle/16
      const post=tent.at(r*sin(a),0,r*cos(a),a)
      s.block(x+r*sin(a),z+r*cos(a),.222,.222)
      post.turn(brass,0,0,0,[[.046,0],[.033,3.969]],14)
      post.bead(m.bright ? honey : claret,0,3.533,.033,.091,.149,.091)
      post.tube(brass,[[0,3.996,.03],[0,4.592,-r*.566],[0,5.739,-r]],.017)
      if (m.bright && j%4===0) spark(g,x+r*sin(a),3.383,z+r*cos(a),0xffc578,1.113,.469)
    }
    tent.turn(iron,0,3.572,0,[[.018,0],[.021,2.09]],12)
    lantern(g,x,3.002,z,m.bright)
    if(m.bright) s.lightAt(x,3.002,z,0xffc780,17.36,7.2)
    tent.turn(iron,0,5.367,0,[[.043,0],[.03,1.229]],8)
    tent.beam(claret,[0,6.386],[1.682,6.23],0,.312,.023)
  }
  for (const k of both) {
    for(let j=0;j<=34;j++) {
      const u=j/34
      const h=5.57-1.73*sin(u*PI)
      m.bead(m.bright ? honey : brick,k*(16-5*u),h,-3+15*u,.071)
    }
    m.tube(iron,[[16*k,5.57,-3],[13.5*k,3.84,4.5],[11*k,5.57,12]],.019,.019,6,28)
  }
  m.assemble(g)
}
