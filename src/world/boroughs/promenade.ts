import * as T from 'three'
import { paint } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import { water } from '../atmosphere'
import { grasses, hedge, tree } from '../garden'
import { opposingPorch } from '../journeys/louisville'
import { bridgeHeight, bridgeYaw, parkTerrain } from '../journeys/park'
import type { Stage } from '../stage'
import { box, contact, group, half, material, PI, plane, random, spark, surface, texture } from '../workshop'
import { black, brass, Detail, iron, lamp, matte, nickel, sash, stain, trim } from './detail'
import { outskirts } from './outskirts'
import { benchSide, gardenFence } from './railings'

const { sin,cos,abs }=Math
const green=iron(0x224237), copper=iron(0x547165), limestone=matte(0xcac0a4)
const cherry=paint('veneer',0x904226), gold=matte(0xceb068)
const oak=paint('veneer',0x81582f)

function streetlight(m:Detail,lit:boolean) {
  m.turn(green,[0,0,0],[
    [0,.222],[.052,.227],[.169,.188],[.592,.154],[.633,.173],[.728,.136],[.808,.107],
    [.967,.085],[2.638,.071],[2.741,.092],[2.79,.122],[2.832,.12],[2.898,.068],
  ],32)
  m.flutes(green,[0,0,0],14,[[.223,.199,0],[.253,.196,.014],[.533,.181,.018],[.594,.168,0]],.197)
  for(let i=0;i<12;i++) {
    const a=tau*i/12
    m.rod(green,[.113*cos(a),.762,.113*sin(a)],[.078*cos(a),1.249,.078*sin(a)],.012,.008,5)
  }
  for(const y of [.766,2.75]) m.disc(brass,[0,y,0],.129,.036,16)
  m.turn(green,[0,2.872,0],[[0,.084],[.177,.238],[.214,.243]],8)
  m.turn(lit ? lamp : trim,[0,3.062,0],[[0,.192],[.444,.232],[.472,.231]],8)
  for(let i=0;i<8;i++) {
    const a=tau*i/8
    m.rod(green,[.198*sin(a),3.068,.198*cos(a)],[.241*sin(a),3.541,.241*cos(a)],.012)
  }
  m.turn(green,[0,3.526,0],[[0,.276],[.041,.278],[.079,.191],[.186,.084],[.231,.065],[.282,.011]],8)
  m.bead(brass,[0,3.824,0],.039)
}

function bench(s:Stage,m:Detail,x:number,z:number,yaw:number) {
  m.at([x,.05,z],[0,yaw,0],()=>{
    for(let i=0;i<11;i++) {
      const a=PI*i/20
      m.at([0,.44+.551*(1-cos(a)),.286-.62*sin(a)],[a,0,0],()=>{
        m.block(cherry,[0,0,0],[2.323,.038,.079],.009)
      })
    }
    for(const k of signs) {
      const x=.958*k
      benchSide(m,x)
      m.tube(green,sequence(17,j=>[x,.404+.546*(1-cos(PI*j/32)),.296-.654*sin(PI*j/32)]),.033)
      m.tube(green,[[x,.019,.244],[x,.21,.111],[x,.406,.073],[x,.73,.221],[x,.807,-.098],[x,.816,-.347]],.031,7,20)
      m.beam(green,[x,.426,-.144],[x,.018,-.267],.061)
    }
  })
  contact(s.fixed,x,.047,z,3.062,1.123)
  s.block(x,z,2.26,.739)
}

function parkBridge(s:Stage) {
  const m=new Detail()
  water(s,-2,.012,-22,57,22)
  const g=group(s.fixed,-3,0,-19,bridgeYaw)
  const path=(u:number,y:number,z:number):P=>[24*(u-.5),bridgeHeight(u)+y,z]
  m.patch(copper,48,3,(u,v)=>path(u,0,1.259-2.518*v))
  for(let i=0;i<132;i++) {
    const u=(i+.5)/132, [x,y]=path(u,.009,0)
    const slope=Math.atan(PI*1.977*cos(PI*u)/24)
    m.at([x,y,0],[0,0,slope],()=>{
      m.block(i%4 ? oak : cherry,[0,0,0],[.176,.036,2.243],.006)
      for (const k of signs) m.disc(brass,[0,.019,k*.973],.014,.009,8)
    })
  }
  for(const k of signs) {
    const z=k*1.146
    for(const h of [-.438,-.33,-.029,.097,.789,.948]) {
      m.tube(h>.9 ? brass : copper,sequence(42,i=>path(i/41,h,z)),h<0 ? .107 : .042,7)
    }
    for(let i=0;i<41;i++) {
      const [x,y]=path(i/40,0,z)
      m.rod(copper,[x,y,z],[x,y+.951,z],.039)
      if(i<40) {
        const c=path((i+.5)/40,.444,z)
        m.at(c,[half,0,0],()=>{
          m.hoop(copper,[0,0,0],.274,.027,13,4)
          for (const d of signs) m.hoop(copper,[.12*d,0,0],.121,.019,9,4)
        })
      }
      if(!(i%8)) {
        m.turn(copper,[x,y,z],[[0,.119],[.148,.127],[.176,.079],[1.014,.069],[1.096,.114]],9)
        m.bead(trim,[x,y+1.207,z],.104)
      }
    }
  }
  for(const k of signs) {
    box(g,surface('stone'),7.78,1.237,4.07,k*15.89,.049,0)
    for(const d of signs) {
      box(g,surface('stone'),1.14,1.76,1.143,k*11.422,1.28,d*1.792)
      m.turn(trim,[k*11.422,2.129,d*1.792],[[0,.61],[.183,.5],[.39,.318],[.546,.514],[.951,.79],[1.03,.809]],16)
    }
  }
  m.mount(g,'cast-iron footbridge')
  // Ragged banks, rushes and a succession of tree lines between the lake
  // and the apartment towers. Water extends behind the stone embankments.
  const rand=random(7201)
  for(const k of signs) {
    const z=-22+k*10.67
    box(s.fixed,surface('stone'),30,.642,1.445,-2,.132,z)
    for(let i=0;i<182;i++) {
      const x=i*.35-33, r=.315+rand()*.64
      if(x < -16.236 || x > 12.236) continue
      m.bead(matte(i%3 ? 0x626257 : 0x4c534a),[x,.054,z-k*(.151+rand()*.679)],[r,r*.56,.768*r],7,4)
      for(let j=0;j<4;j++) {
        const u=x+.12*sin(j), v=z-k*(.982+.257*rand())
        m.rod(matte(0x7f874a),[u,.002,v],[u+.076*sin(i),.329+.658*rand(),v+.098*cos(i)],.017,.002,3)
      }
    }
  }
  for(const k of signs) box(s.fixed,surface('turf'),17,.814,23,-2+k*23.5,.26,-22)
  parkTerrain(s)
  const foliage=material('park trees',()=>new T.MeshStandardMaterial({
    map:texture('bough'),alphaTest:.45,side:T.DoubleSide,vertexColors:true,
  }))
  for(let i=0;i<34;i++) {
    const x=-31+i*1.845, z=-33-rand()*4, h=4+rand()*6
    m.rod(cherry,[x,-.03,z],[x,h*.72,z],.19,.108)
    for(let j=0;j<13;j++) {
      m.at([x+2.83*sin(j*2.37),h*(.442+rand()*.466),z+rand()*3],[rand()-.5,rand()*PI,0],()=>{
        m.panel(paint('damask',j%3 ? 0x74824d : 0x9b9453),[0,0,0],4.782,4.127)
      })
    }
  }
  m.mount(s.fixed,'reservoir banks',{damask:foliage})
}

function plantings(m:Detail) {
  const rand=random(1918)
  for(const k of signs) {
    const x=k*10.169
    for(let i=0;i<118;i++) {
      const u=x+rand()*13.9-6.95,z=-7.117+rand()*.34
      const h=.198+rand()*.423
      const leaf=matte(i%3 ? 0x384925 : 0x657434)
      m.rod(leaf,[u,.007,z],[u,h,z],.012,.004,4)
      for(let j=0;j<5;j++) {
        const a=j*tau/5+rand()
        const r=.052+.205*rand()
        m.patch(leaf,2,3,(t,v)=>{
          const w=(t-.5)*sin(v*PI)*.121
          return [u+cos(a)*r*v-w*sin(a),h*(.12+j*.087)+.081*sin(v*PI)+v*.117,z+v*sin(a)*r+w*cos(a),.58+.41*v]
        })
      }
      if (i%4===0) {
        const petal=matte([0xe7a78e,0xffd6ac,0xeecae0,0xd87a62][Math.floor(rand()*4)])
        for(let j=0;j<5;j++) m.bead(petal,[u+.03*sin(j*tau/5),h,z+.03*cos(j*tau/5)],[.031,.023,.032],5,3)
        m.bead(gold,[u,h+.023,z],.021,5,3)
      }
    }
  }
}

function pennants(m:Detail,x:number,y:number,z:number,w:number) {
  const colors=[0x892132,0xf3e6c9,0x243456,0xf3e6c9,0x952232]
  // Folded tricolour bunting pools towards its centre rosette.
  for(let j=0;j<5;j++) {
    const p=paint('batiste',colors[j])
    m.patch(p,54,3,(u,v)=>{
      const r=(j+v+.111)/5, a=PI*u, fold=sin(28*a)
      return [x+w*.5*r*cos(a),y-w*.233*r*sin(a),z+.038*r*fold+.107*sin(a),.81+.19*fold,u,r]
    })
  }
  m.bead(brass,[x,y,z+.039],.101,9,5)
}

function louisville(s:Stage,m:Detail) {
  const g=s.fixed
  const p=iron(0x304d3e)
  for(const k of signs) {
    const x=k*3.107
    box(g,surface('stone'),.831,1.521,.836,x,.794,-7.718)
    m.block(limestone,[x,.213,-7.718],[1,.266,.934],.019)
    for(const y of [1.362,1.517,1.629]) m.block(trim,[x,y,-7.718],[.947,.112,.991],.014)
    m.turn(limestone,[x,1.692,-7.718],[[0,.274],[.087,.282],[.147,.131],[.27,.101],[.338,.192],[.441,.199],[.568,.324],[.613,.321]],18)
    m.bead(p,[x,2.343,-7.718],[.317,.356,.324],12,7)
    s.block(x,-7.718,.912,.921)
    const banner=2.446
    m.rod(oak,[x,.98,-7.243],[x,3.866,-7.243],.044,.027)
    m.bead(brass,[x,3.911,-7.243],.064)
    m.rod(brass,[x,3.471,-7.241],[x+k*banner,3.471,-7.241],.019)
    pennants(m,x+k*banner/2,3.467,-7.201,banner)
    for(let j=0;j<4;j++) pennants(m,k*(j*2.899+4.935),1.048,-7.201,2.896)
  }
  // Distant porticoes across the street, not the same house repeated.
  for(const [i,x] of [-22,-7,8,23].entries()) {
    const z=18.316+cos(x)*2.163
    const house=group(g,x,0,z,PI)
    const cornice=new Detail()
    box(house,surface(i%2 ? 'brick' : 'cottage'),13.339,7.233,8.231,0,3.56,-4.115)
    for(const k of signs) {
      box(house,surface('slate',0x847f7b),13.721,.263,4.997,0,8.257,-4.071+k*2.186).rotation.x=.443*k
      cornice.block(trim,[0,7.181,k===1 ? .121 : -8.313],[13.772,.318,.556])
    }
    for(let j=-2;j<=2;j++) {
      const x=j*2.563
      for(const y of [2.137,5.466]) {
        if (!j && y===2.137) continue
        sash(house,[x,y,.121],1.412,2.165,s.late && (i+j)%3!==1,abs(i+j)%4)
        cornice.block(trim,[x,y,.147],[.051,2.178,.068])
        for(const k of signs) {
          cornice.block(p,[x+k*.925,y,.128],[.375,2.16,.098])
          cornice.block(trim,[x,y+k*1.099,.12],[1.735,.127,.183])
        }
      }
    }
    const w=i%2 ? 8.139 : 11.117
    cornice.block(trim,[0,.18,1.218],[w,.368,2.551])
    cornice.block(trim,[0,3.773,1.218],[w,.42,2.551])
    for(let j=-1.5;j<=1.5;j++) {
      const u=w*.284*j
      cornice.turn(trim,[u,.365,2.134],[[0,.276],[.423,.171],[3.014,.163],[3.19,.247]],10)
      if(j!==1.5) pennants(cornice,u+w*.142,3.686,2.532,w*.267)
    }
    opposingPorch(s,house,x,z,w,i)
    cornice.mount(house,'Louisville porches')
  }
  bicycle(m)
  s.block(-4.693,-6.91,1.758,.447)
}

function bicycle(m:Detail) {
  m.at([-4.693,.042,-6.931],[-.119,-.138,0],()=>{
    for(const k of signs) {
      const x=.527*k
      m.at([x,.339,0],[half,0,0],()=>{
        m.hoop(black,[0,0,0],.319,.024,36,7)
        m.hoop(nickel,[0,0,0],.287,.012,32,6)
        m.disc(nickel,[0,0,0],.046,.147,12)
        for(let j=0;j<24;j++) m.rod(nickel,[0,j%2 ? .041 : -.041,0],[.285*sin(j*PI/12),0,.285*cos(j*PI/12)],.003,.003,4)
        m.tube(green,sequence(17,j=>[.358*cos((j/16+.06)*PI),0,-.358*sin((j/16+.06)*PI)]),.016,6)
      })
      m.rod(green,[x,.339,0],[.158*k,.391,.014],.021)
      m.rod(green,[x,.339,.038],[.281*k,.823,.04],.02)
    }
    m.beam(green,[-.103,.357,0],[-.233,.919,0],.043)
    m.rod(green,[-.229,.826,0],[.323,.88,0],.022)
    m.rod(green,[.323,.866,0],[-.095,.361,0],.021)
    m.rod(nickel,[.277,.746,0],[.347,1.047,0],.019)
    m.tube(nickel,[[.208,1.045,-.273],[.404,1.045,-.201],[.351,1.045,0],[.411,1.045,.201],[.241,1.045,.264]],.017,7,12)
    m.bead(cherry,[-.232,.936,0],[.171,.048,.097],14,6)
    m.at([-.104,.354,.066],[half,0,0],()=>{
      m.hoop(iron(0x55615e),[0,0,0],.103,.011,22)
      m.rod(nickel,[0,0,-.146],[0,0,.146],.02)
      for(const k of signs) m.block(black,[0,.079*k,k*.146],[.114,.074,.033])
    })
    m.turn(oak,[.564,.748,0],[[0,.112],[.247,.181],[.252,.172],[.024,.108]],18,1.142,false)
    for(let i=0;i<7;i++) m.hoop(cherry,[.564,.757+.039*i,0],.114+.011*i,.008,14)
  })
}

function leaves(s:Stage,m:Detail) {
  const rand=random(197)
  for(let i=0;i<1263;i++) {
    const x=rand()*38-19,z=(i%2 ? 1 : -1)*(4.293+rand()*4.164-.987*rand())
    const shade=matte([0x965022,0xad742a,0xc89045,0x945021][i%4])
    m.at([x,abs(z)>4.298 ? .051 : .014,z],[0,tau*rand(),0],()=>{
      m.patch(shade,2,4,(u,v)=>[(u-.5)*.109*sin(PI*v),.071*(u-.5)**2,.122*v],false,true)
    })
  }
  if(s.id!=='kiss') return
  const a=new T.InstancedMesh(new T.CircleGeometry(.058,6),
    new T.MeshStandardMaterial({color:0xc18732,side:T.DoubleSide}),139)
  const matrix=new T.Matrix4(), angle=new T.Euler()
  const seeds=sequence<P>(a.count,()=>[rand()*27-13,rand()*8,rand()*11-9])
  a.frustumCulled=false
  a.instanceMatrix.setUsage(T.DynamicDrawUsage)
  s.live.add(a)
  s.ticks.push(t=>{
    seeds.forEach(([x,y,z],i)=>{
      const h=(8+y-t*(.52+.023*(i%7))%8)%8
      matrix.makeRotationFromEuler(angle.set(t*1.7+i,i+t,t*1.2))
      matrix.setPosition(x+sin(t+i)-.284*h,h,z+.286*cos(i+t*.7))
      a.setMatrixAt(i,matrix)
    })
    a.instanceMatrix.needsUpdate=true
  })
}

export function promenade(s:Stage,park:boolean) {
  const g=s.fixed,m=new Detail(),lights=new Detail(),places:P[]=[]
  s.bounds=park ? [-33.45,29.44,-26.694,24.931] : [-52.1,52.1,-11.293,24.963]
  plane(g,surface('turf'),260,206,0,-.042,0,true)
  plane(g,surface(park ? 'drive' : 'street',park ? 0xd3bc97 : 0xd5ccc3),228,8.62,0,0,0,true)
  for(const k of signs) {
    box(g,surface(park ? 'pavers' : 'pavement'),147,.152,3.122,0,-.036,5.862*k)
    for(let i=-40;i<=40;i++) {
      const x=i*1.324
      m.block(limestone,[x,.043,4.392*k],[1.311,.118,.204],.012)
      m.block(matte(0x85766b),[x-.661,.041,5.951*k],[.011,.004,2.914])
      if(!(i%3)) stain(g,[x,.006,k*2.111],3.984,2.42,'ruts',park ? .373 : .19)
    }
    const end=park ? 4 : 8
    for(let i=-end;i<=end;i++) {
      if(k<0 && (i===0 || !park&&i===5)) continue
      const x=i*6.28
      tree(g,x,k*8.514,10.33+(i%4)*.53,!park && (i%2===0 || s.id==='kiss'&&abs(i)>3))
      s.block(x,k*8.514,1.31,1.372)
    }
    hedge(g,10.316*k,-8.211,13.341,.843)
    s.block(10.316*k,-8.211,13.361,.763)
    grasses(g,k*7.313,-7.719,6.432,1.411,.192)
    for(let i=-4;i<=4;i++) {
      const x=i*10.412+(k<0 ? 4.842 : -3.971),z=k*4.83
      places.push([x,.036,z])
      contact(g,x,.046,z,1.237,1.047)
      s.block(x,z,.453,.453)
      if(s.late && abs(x)<9) {
        spark(g,x,3.297,z,0xffc15a,1.617,.42)
        if (i===0 && k===(park ? 1 : -1)) s.practical('Promenade lamp', {
          at: [x,3.297,z], aim: [0,.42,park ? 0 : -5.742],
          color: 0xffc383, intensity: park ? 49 : 35, range: 12, near: .39,
        })
        else s.lightAt(x,3.297,z,0xffbd76,6.4,5.8)
      }
    }
  }
  streetlight(lights,s.late)
  lights.mount(g,'promenade lamps',{},places)
  gardenFence(g,park)
  plantings(m)
  outskirts(s,park)
  if (park) {
    parkBridge(s)
    for(const x of [-13.43,-5.221,6.177,12.05]) bench(s,m,x,-6.471,0)
    for(const x of [-11,0,10]) bench(s,m,x,6.711,PI)
  } else {
    louisville(s,m)
    leaves(s,m)
  }
  for(const k of signs) s.block(10.169*k,-7.26,13.933,1.161)
  m.mount(g,'promenade')
}
