import { road } from '../gatsby/score'
import * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import { actor, alternate, navy } from '../acting'
import { tree } from '../garden'
import { hat } from '../journeys/millinery'
import { produce } from '../journeys/wayside'
import type { Stage } from '../stage'
import { batch, group, half, material, PI, plane, random, sign, surface, texture } from '../workshop'
import { countryside } from './country'
import { black, brass, Detail, glass, iron, lamp, matte, plates, stain, trim } from './detail'
import { roadside } from './railings'
import { cistern } from './skyline'

const { cos, sin } = Math
const oak=paint('veneer',0x694527), tar=matte(0x41372d)
const span=94
const repeats:P[]=[[-span,0,0],[0,0,0],[span,0,0]]

function farm(m:Detail, x:number,z:number,industrial:boolean) {
  const p=industrial ? iron(0x865541) : matte(0xd2b38e)
  const r=industrial ? 8 : 5
  m.at([x,0,z],[0,z>0 ? PI : 0,0],()=>{
    m.block(p,[0,r*.53,0],[2.64*r,1.06*r,8])
    m.block(black,[0,r*1.04,0],[2.7*r,.271,8.32])
    m.block(trim,[0,r*1.07,0],[2.735*r,.124,8.45])
    if (industrial) {
      cistern(m,[5,8.54,.327],1.81)
      m.turn(tar,[-5,0,-.46],[[7,.861],[14.43,.619],[14.62,.69]],12)
    } else {
      for (const k of signs) {
        m.at([0,r*1.27,2.106*k],[k*.456,0,0],()=>m.block(tar,[0,0,0],[2.77*r,.19,4.822]))
        m.block(p,[k*4.816,6,-1.181],[.688,3.678,.681])
      }
      m.block(trim,[0,2.486,4.953],[9.364,.221,2.134])
      for(const x of [-4.511,-1.333,1.333,4.511]) m.disc(trim,[x,1.232,5.903],.089,2.464,8)
    }
    for(let j=-4;j<=4;j++) {
      const x=j*.287*r
      for(let n=0;n<=1;n++) {
        const y=r*(.253+.48*n)
        m.panel(tar,[x,y,4.044],1.127,1.702)
        m.panel(industrial ? matte(0x5c7886) : matte(0x526063),[x,y,4.051],.989,1.591)
        m.block(trim,[x,y,4.066],[.056,1.62,.073])
        m.block(trim,[x,y-.044,4.066],[1.094,.047,.079])
        m.block(trim,[x,y-.856,4.098],[1.241,.099,.161])
      }
    }
  })
}

// Clear the medium band in front of the depot, cottages and barn. Move
// those crowns onto the ridge rather than growing trunks through buildings.
const clearings = [
  [-37,-18,10,6],[-22,-24,12,10],[10,-24,9,13],[34,-28,13,11],
  [-35,-41,7,6],[-26,26,10,13],[-12,18,7,6],[4,33,12,7],
  [21,25,10,7],[36,34,7,11],
]

function hedgerows(root:T.Object3D, train:boolean) {
  const m=new Detail(),rand=random(9234)
  const bough=material('trackside foliage',()=>new T.MeshStandardMaterial({
    map:texture('bough'),vertexColors:true,alphaTest:.41,roughness:.89,side:T.DoubleSide,
  }))
  for(const k of signs) {
    for(let i=0;i<32;i++) {
      const x=-span/2+rand()*span, depth=k*(14+rand()*26)
      const z=clearings.some(([u,v,w,d])=>Math.abs(u-x)<w && Math.abs(v-depth)<d)
        ? k*46.32+depth*.393 : depth
      const h=4.5+rand()*10
      const color=paint('damask',[0x97a859,0x718444,0x95a250,0x586c38][i%4])
      m.rod(oak,[x,-.13,z],[x-.2,.731*h,z],h*.022,.097,7)
      for(let j=0;j<5;j++) {
        const a=j*tau/5
        const h1=h*(.51+rand()*.31),r=rand()*h*.211
        const u=x+r*cos(a),v=z+r*sin(a)
        m.rod(oak,[x,.331*h,z],[u,h1,v],h*.012,.039,5)
        for(let t=0;t<4;t++) {
          const q=(i*29+j*5+t)*2.4
          m.at([u+.16*h*cos(q),h1+.137*h*sin(q-.7),v+.149*h*sin(q)],[rand()-.5,q,rand()-.5],()=>{
            m.panel(tone(color,.63+.7*rand()),[0,0,0],h*.56,h*.57)
          })
        }
      }
    }
    // Continuous irregular scrub along the drainage strip, with fence rails
    // passing in front, close enough to read as discrete elements in motion.
    for(let i=0;i<186;i++) {
      const x=i*span/186-span*.5,h=.71+rand()*.76
      if (!train && Math.abs(x-(k>0 ? 20.336 : -8.442))<5.862) continue
      const z=k*(9.66+.77*sin(i*.119))
      m.at([x,h*.48,z],[.311*rand(),.72*rand()-.36,0],()=>{
        m.panel(paint('damask',i%3 ? 0x6c7132 : 0x9b9948),[0,0,0],h*2.7,h*1.83)
      })
    }
    for(let i=0;i<1347;i++) {
      const x=span*(rand()-.5), z=k*((train ? 4 : 6.397)+rand()*1.958)
      const h=.14+.49*rand()
      m.patch(matte(i%2 ? 0x8e9041 : 0x788331),1,2,(u,v)=>[
        x+(1-v)*u*.074+v*v*.12,v*h-.04,z+.114*sin(x*1.4)*v,.38+.76*v,
      ],false,k>0)
    }
  }
  m.mount(root,'the verges',{damask:bough},repeats)
}

function posts(root:T.Object3D,train:boolean) {
  const m=new Detail(),near=new Detail(),far=new Detail()
  for (const k of signs) {
    const z=k*(train ? 8.73 : 7.238)
    const w=span/5
    m.turn(oak,[0,0,z],[[-.27,.144],[2.16,.112],[7.54,.079]],10)
    for (const y of [6.438,7.113]) {
      m.block(oak,[0,y,z],[.137,.109,2.113])
      for (const d of signs) {
        m.beam(tar,[0,y-.568,z],[0,y,z+.831*d],.059)
        for(const u of [.51,.916]) {
          const v=z+u*d
          m.turn(matte(0x4e7163),[0,y,v],[[.015,.041],[.089,.067],[.193,.05]],7)
          m.tube(black,sequence(9,i=>[w*i/8,y+.16-.796*sin(i*PI/8),v]),.013,4)
        }
      }
    }
    const fence=paint('veneer',train ? 0x795a37 : 0xc4bda2)
    for(let i=0;i<8;i++) {
      const x=i*w/8
      roadside(near,fence,x,z,w/8,k,i)
      far.block(fence,[x,.463,z-.526*k],[.138,.977,.139])
      for(const y of [.362,.784]) far.block(fence,[x+w/16,y,z-.61*k],[w/8,.131,.048])
      if (!train && i===0) m.block(black,[x,.604,z-.558*k],[.131,.042,.153])
    }
  }
  m.mount(root,'telegraph lines',{},sequence(14,i=>[(i-7)*span/5,0,0]))
  // Keep the mortised fence continuous past the observer at either end
  // of the scroll. Only the final spans use a simplified section.
  const n=train ? 4 : 6
  const sections=sequence<P>(14,i=>[(i-7)*span/5,0,0])
  near.mount(root,'mortised rails',{},sections.slice(7-n,7+n))
  far.mount(root,'distant rails',{},sections.filter((_,i)=>i<7-n||i>=7+n))
}

function streetcar(s:Stage) {
  const car=new T.Group()
  const m=new Detail(), chrome=iron(0x332f2a), yellow=iron(0xde9c29)
  m.block(chrome,[0,.917,0],[9.678,.174,2.535],.064)
  m.block(chrome,[0,3.116,0],[10.012,.338,2.726],.154)
  m.block(oak,[0,3.355,0],[8.821,.331,1.726],.072)
  m.block(chrome,[0,3.576,0],[9.102,.204,1.936],.086)
  for(const k of signs) {
    m.block(brass,[0,1.436,k*1.218],[9.545,.049,.047])
    m.block(yellow,[0,1.334,k*1.163],[9.763,.775,.109],.041)
    m.block(yellow,[k*4.822,1.334,0],[.115,.775,2.36],.033)
    m.block(oak,[0,2.87,k*1.124],[9.565,.171,.146])
    m.block(oak,[k*4.743,2.323,0],[.178,1.43,2.146])
    m.block(oak,[k*4.531,2.321,k*1.177],[.531,1.245,.131])
    m.block(oak,[-k*4.531,2.321,k*1.177],[.531,1.245,.131])
    m.block(black,[0,1.469,k*.794],[7.183,.146,.442],.047)
    for(let i=-5;i<=5;i++) {
      const x=i*.806
      m.block(chrome,[x+.385,2.312,k*1.217],[.09,1.291,.091],.009)
      m.block(oak,[x,2.605,k*1.211],[.782,.049,.058])
      m.panel(glass,[x,2.322,k*1.203],.771,1.247)
      m.block(brass,[x,1.721,k*1.225],[.787,.051,.126],.01)
      if(!(i%2)) m.bead(lamp,[x,2.876,k*.713],[.098,.122,.097],12,6)
    }
  }
  for(const x of [-3.883,-2.373,2.373,3.883]) for(const k of signs) m.at([x,.528,k*.778],[half*k,0,0],()=>{
    m.disc(chrome,[0,0,0],.431,.307,22)
    m.disc(black,[0,.161,0],.177,.116,12)
  })
  m.rod(chrome,[0,3.647,0],[3.657,5.524,0],.068,.022)
  m.rod(black,[-118,5.524,0],[118,5.524,0],.027)
  m.mount(car,'Louisville streetcar')
  s.company.push(()=>{
    group(s.live,-6.618,-1.06,0,half).add(car)
    actor(s,'guest',-3.181,-.748,0,'sit',{parent:car,y:1.08,name:'A Louisville clerk',color:navy,fit:hat(s,'straw',0x60242a)})
    actor(s,'lady',-.806,-.748,.38,alternate(3,'sitTalk','sit'),
      {parent:car,y:1.08,name:'A woman riding the trolley',color:'#964254',fit:hat(s,'cloche',0x972f2f)})
    actor(s,'guest',.406,-.748,-.42,'sit',{parent:car,y:1.08,name:'The woman’s companion',color:'#957851'})
    actor(s,'lady',2.416,-.748,0,'sit',{parent:car,y:1.08,name:'A streetcar passenger',color:'#4a7657'})
  })
  // Keep both ends of the wrap well beyond the observation platform.
  road(s,d=>{car.position.x=73-(d*.2595+70)%146})
}

/** The entire near field moves together in true world coordinates. All
 * geometry repeats on the same 94 m pitch; wrapping never jumps a pole,
 * wheel track, house or shadow to a different phase. */
export function passing(s:Stage,train:boolean) {
  const frame=group(s.live,0,train ? -1.196 : 0,0,train ? half : 0)
  const root=group(frame)
  const m=new Detail(), trees=group(root)
  const turf=plane(root,surface('turf'),span*3,147,0,-.037,0,true)
  const uv=turf.geometry.getAttribute('uv')
  for(let i=0;i<4;i++) uv.setX(i, i%2 ? 51 : 0)
  posts(root,train)
  hedgerows(root,train)
  for(const [x,z,h] of [[-39,11.947,8.98],[2.044,-13.88,10.923],[29,15.8,11.714]]) {
    tree(trees,x,z,h)
  }
  for (const k of signs) root.add(trees.clone().translateX(k*span))
  for (const k of signs) {
    farm(m,k*21,k*25.74,train && s.id==='train' && k<0)
    farm(m,k*-26.74,k*34.32,false)
  }
  if (train) {
    const ties=new Detail()
    const tracks=s.id==='louisville' ? [-6.618,-3.578,0,3.578] : [-3.578,0,3.578]
    for (const z of tracks) {
      ties.block(oak,[0,.078,z],[.217,.153,2.66])
      for (const d of signs) m.block(iron(0x757169),[0,.171,z+d*.753],[span,.128,.104])
    }
    ties.mount(root,'wayside sleepers',{},sequence(340,i=>[(i-170)*span/140,0,0]))
    if(s.id==='louisville') streetcar(s)
    else for (const [x] of repeats) sign(root,'NATIONAL BISCUIT COMPANY',16.88,1.173,x-21,7.46,-21.612,'#793326','#eedbb5')
  } else {
    plane(root,surface('drive',0xcbb497),span*3,13.811,0,-.012,0,true)
    plane(root,surface('street',0xc0b6ad),span*3,8.618,0,0,0,true)
    produce(s,root,span,repeats)
    for (const k of signs) {
      const z=k*6.901
      m.block(oak,[15,1.059,z],[.165,2.104,.15])
      m.block(black,[15,1.886,z],[2.347,.513,.097])
      m.at([15,1.886,z-k*.057],[0,k>0 ? PI : 0,0],()=>m.print(plates.road,[0,0,0],2.267,.46))
      for (let i=0;i<18;i++) {
        const x=(i-9)*span/18
        m.block(iron(0xd1bda1),[x,.213,z-.383*k],[.146,.52,.177])
        m.block(tar,[x,.312,z-.383*k],[.156,.071,.189])
      }
      for (let i=-17;i<=17;i++) stain(root,[i*span/10,.005,k*2.118],9.411,2.464,'ruts',.149)
    }
  }
  m.mount(root,'trackside and roadside',{},repeats)
  batch(root)
  countryside(s,frame,train,span)
  road(s,d=>{root.position.x=span/2-(d+span/2)%span})
}
