import { BufferAttribute, BufferGeometry, InterleavedBuffer, InterleavedBufferAttribute,
  MeshPhysicalMaterial, SkinnedMesh, Vector3, type Group } from 'three'
import { brass, bronze, ebony, gilt, paint } from '../../furniture/finishes'
import { front, pi, radial, sequence, signs, type Workshop } from '../../furniture/workshop'
import { copper, form, gauge, iron, pane, ring, steel, stud, zero } from '../../volumes/leagues/yard'
import type { Visit } from '../../volumes/leagues/story'
import type { Stage } from '../../world/stage'
import { disposeScenery } from '../../world/workshop'
import { bell, blend, sides, tau, v } from '../fitting/pattern'
import { band, belt, button, inset, pocket, welt, type Edge } from '../fitting/seams'
import type { Actor } from '../index'
import type { PortraitFit } from '../portrait'
import { brass as rivet, cut, gilt as gold, pewter, seal } from './loft'
import { net } from './shores'
import { cards, type Identity } from './watches'

const { cos, sin, sqrt, abs, max } = Math

// 15:17. The spherical middle is cut in two gores with genuine circular
// holes in BOTH flanks. A copper shell behind decorative "windows" would
// prevent the diver from looking sideways.
export function helmet(m: Workshop) {
  const radius=.191, port=.059, join=sqrt(radius*radius-port*port)
  m.at([0,.025,-.015],front,()=>{
    m.turn(copper,zero,[[-.191,0],[-.186,.045],[-.161,.103],[-.114,.154],[-port,join]],64,1,false)
    m.turn(copper,zero,[[port,join],[.098,.164],[.132,.143],[.148,.137],[.168,.146],[.18,.142]],64,1,false)
    for(const k of signs) m.patch(copper,32,22,(u,t)=>{
      const z=port*sin((t-.5)*pi), r=sqrt(radius*radius-z*z)
      const cut=Math.asin(sqrt(max(0,port*port-z*z))/r), a=cut+u*(pi-2*cut)
      return [k*r*cos(a),z,k*r*sin(a)]
    },false,true)
  })
  m.bead(pane,[0,.026,.169],[.138,.138,.041],34,18)
  ring(m,bronze,[0,.026,.165],.14,.017)
  ring(m,gilt,[0,.026,.182],.133,.005)
  radial(18,a=>stud(m,brass,[.141*cos(a),.026+.141*sin(a),.182],.006))
  for(const k of signs) {
    m.at([k*join,.025,-.015],[0,k*pi/2,0],()=>{
      ring(m,bronze,zero,.064,.012)
      m.bead(pane,[0,0,.009],[.058,.058,.017],24,14)
      ring(m,gilt,[0,0,.019],.057,.006)
      for(const i of [-2,-1,1,2]) {
        const y=.018*i, x=sqrt(.061**2-y*y)
        m.rod(copper,[-x,y,.025],[x,y,.025],.003)
      }
      radial(10,a=>stud(m,brass,[.067*cos(a),.067*sin(a),.012],.004))
    })
    m.tube(brass,[[0,-.131,-.122],[k*.122,-.101,-.13],[k*.16,.045,-.11],[0,.213,0]],.006,8,16)
  }
  m.turn(iron,[0,-.184,-.013],[[0,.193],[.024,.199],[.034,.148],[.09,.144]],44,1,false)
  m.hoop(gilt,[0,-.154,-.013],.188,.009,44)
}

// Recut the actual hand charts, retaining the influence of every digit.
// Inflate the rubber along each skin normal, not around the palm's pivot.
function gloves(f: PortraitFit) {
  const g=f.face.geometry, index=g.index!.array
  const a=g.attributes, take=new Map<number,number>(), surface:number[]=[]
  const wrist=f.p.handL.x-.04
  for(let j=0;j<index.length;j+=3) {
    if(abs(a.position.getX(index[j]))<wrist) continue
    for(const i of [index[j],index[j+1],index[j+2]]) {
      if(!take.has(i))take.set(i,take.size)
      surface.push(take.get(i)!)
    }
  }
  const n=take.size, positions=new Float32Array(3*n), normal=new Int8Array(4*n)
  const weights=new Uint8Array(4*n), ids=new Uint8Array(4*n), uv=new Uint16Array(2*n)
  const dye=new Uint8Array(4*n), p=v(), axis=v()
  for (const [i,j] of take) {
    p.fromBufferAttribute(a.position,i)
    axis.fromBufferAttribute(a.normal,i)
    p.addScaledVector(axis,.00275).toArray(positions,j*3)
    for(let k=0;k<4;k++) {
      normal[j*4+k]=a.normal.array[i*4+k]
      weights[j*4+k]=a.skinWeight.array[i*4+k]
      ids[j*4+k]=a.skinIndex.array[i*4+k]
    }
    uv.set([a.uv.getX(i)*65535,a.uv.getY(i)*65535],2*j)
    dye.set([11,9,8,255],4*j)
  }
  const skin=new BufferGeometry()
  skin.setAttribute('position',new BufferAttribute(positions,3))
  skin.setAttribute('normal',new InterleavedBufferAttribute(new InterleavedBuffer(normal,4),3,0,true))
  skin.setAttribute('color',new BufferAttribute(dye,4,true))
  skin.setAttribute('uv',new BufferAttribute(uv,2,true))
  skin.setAttribute('skinIndex',new BufferAttribute(ids,4))
  skin.setAttribute('skinWeight',new BufferAttribute(weights,4,true))
  skin.setIndex(surface)
  const mesh=new SkinnedMesh(skin,new MeshPhysicalMaterial({vertexColors:true,roughness:.436,clearcoat:.087}))
  mesh.name='Rubber gloves'
  mesh.material.name=mesh.name
  mesh.userData.refineAs='Trim'
  mesh.castShadow=mesh.receiveShadow=true
  mesh.bind(f.face.skeleton,f.face.bindMatrix)
  mesh.boundingSphere=f.face.boundingSphere!.clone()
  f.face.parent!.getObjectByName('Fittings')!.add(mesh)
}

export function pressure(f: PortraitFit,id: Identity, bank=false) {
  const ink=id==='Nemo'?0x283a42:id==='Land'?0x634437:id==='Conseil'?0x365556:
    id==='Aronnax'?0x505553:id==='Hercules'?0x50463a:id==='Mate'?0x275456:0x455152
  const copper=0xdb8347
  const s=cut(f,id,'Seamless pressure rubber',{
    dye:(a,h)=>blend(ink,cards[id].coat,.12+.052*sin(a*7+3*h)),pad:19,
    length:41,neck:[128,126,11],crumple:.47,finish:[.404,.119,.233],
    relief:(a,h)=>4.1*cos(54*h+1.4*sin(a))*bell(h,.159,.103),
    armRelief:(a,t)=>5.7*cos(119*t+sin(a*3))*bell(t,.574,.119),
    leg:{dye:ink,width:[72,79,83,cards[id].build[8]+13],ripple:.76,crease:.34,
      boot:[.307,seal,copper],relief:(a,t)=>4.7*sin(103*t+2*cos(a))*bell(t,.445,.124)},
    last:'steel',upper:0x332b2a,sole:0x494843,edge:pewter,
  })
  const {body,coat,metal}=s
  for(const k of sides) {
    const brace=(d:number):Edge=>[[k*.981+d*.119,.22],[k*.604+d*.116,.531],
      [k*.697+d*.123,.788],[k*1.48+d*.264,.932],[k*2.45+d*.147,.786],[k*2.55+d*.151,.28]]
    inset(s.hide,body,seal,brace(-1),brace(1),9,6,41,4)
    welt(s.hide,body,0xb58960,brace(k),1.43,10,43)
    const cross=(d:number):Edge=>[[-k*.761+d*.123,.317],[-k*.217+d*.126,.466],
      [k*.691+d*.107,.701],[k*.816+d*.123,.767]]
    inset(metal,body,copper,cross(-1),cross(1),k>0?21:15,6,32,1)
    for(const j of sides)welt(metal,body,rivet,cross(j),1.96,k>0?22:16,31)
    for(const h of [.331,.736,.799]) button(metal,body,k*(h>.7?.726:.651),h,gold,6.71,24)
    const wrist=s.arms[k>0?1:0].at
    band(coat,wrist,.856,.999,seal,5,32)
    for(const h of [.859,.923])band(metal,wrist,h,h+.019,copper,11,32)
    button(metal,wrist,-k*1.32,.933,rivet,7.2,17)
    const leg=s.legs[k>0?1:0].at
    band(s.trousers,leg,.177,.221,0x1b2323,5,32)
    for(const h of [.187,.288])button(metal,leg,1.5,h,copper,8.1,11)
  }
  button(metal,body,0,.531,pewter,31,25)
  button(metal,body,0,.531,rivet,23,36)
  belt(s,.151,.111,seal,gold)
  band(metal,body,.84,.946,copper,9)
  for(let j=0;j<12;j++)button(metal,body,tau*j/12,.871,pewter,7.4,13)
  if(bank) {
    pocket(s,-.645,.264,.471,.173,seal,ink,rivet,.012)
    if(id==='Land')net(s,-1.48,.203,.674,.277)
  }
  gloves(f)
  return s
}

function reservoir(m: Workshop) {
  m.block(iron,[0,.119,-.155],[.346,.513,.143],.036)
  for(const k of signs) {
    m.turn(copper,[k*.094,-.112,-.231],[[0,.039],[.019,.077],[.066,.086],[.373,.086],
      [.429,.067],[.45,.027],[.501,.027]],28)
    for(const y of [.013,.173,.241])m.hoop(iron,[k*.094,y,-.231],.086,.009)
    m.tube(ebony,[[k*.094,.368,-.232],[k*.106,.432,-.211],[k*.094,.435,-.137],[k*.079,.373,-.071]],.018,9,14)
    for(const y of [.332,.376,.389])m.hoop(brass,[k*.094,y,-.231],.031,.004)
    m.tube(steel,[[k*.126,-.041,-.197],[k*.171,.174,-.142],[k*.159,.319,-.133],[k*.131,.362,-.107]],.014,9,13)
  }
  m.block(iron,[0,.361,-.13],[.178,.104,.123],.018)
  for(let j=0;j<7;j++)m.block(bronze,[0,.338+j*.008,-.194],[.151,.004,.015],.001)
  m.at([0,.259,-.236],[0,pi,0],()=>gauge(m,zero,.054,-1))
}

function lantern(m:Workshop) {
  m.block(iron,zero,[.099,.128,.067],.012)
  for(let i=0;i<5;i++)m.block(copper,[.037-.018*i,.012,.036],[.009,.07,.007],.001)
  m.tube(ebony,[[0,.054,.022],[.073,.041,.047],[.078,-.048,.064],[.037,-.087,.063]],.005,7,13)
  m.turn(bronze,[0,-.124,.068],[[0,.063],[.027,.066],[.046,.034],[.078,.031]],23)
  m.bead(pane,[0,-.159,.068],[.058,.063,.054],23,12)
  m.hoop(brass,[0,-.217,.068],.043,.006)
  radial(6,a=>m.rod(brass,[.057*sin(a),-.121,.068+.057*cos(a)],[.043*sin(a),-.216,.068+.043*cos(a)],.003))
}

function hoodOn(v: Visit,id: Identity,p: number) {
  if(v.motif==='boots')return p >= (id==='Nemo'?17.073:id==='Hercules'?17.224:17.379)
  if(v.motif==='shallow')return p >= (id==='Land'?20.61:id==='Conseil'?20.74:id==='Nemo'?26.113:26.192)
  if(v.motif==='thanks')return p < 53.91
  if(v.motif==='noLight')return p >= 29
  if(v.motif==='rain'&&id==='Aronnax')return p>=29.205
  return true
}

// The diver turns his head INSIDE the collar. Anchor the screwed hood and
// both feed lines in the chest frame, measured from this actor's bind pose.
export function apparatus(s: Stage, visit: Visit, actor: Actor, id: Identity, handheld: boolean) {
  const {root}=actor
  const gloves=root.getObjectByName('Rubber gloves')!
  const {skeleton} = root.getObjectByName('Face') as SkinnedMesh
  const rest=(bone:string)=>new Vector3().setFromMatrixPosition(
    skeleton.boneInverses[skeleton.bones.findIndex(b=>b.name===bone)]).negate()
  const add=(g:Group,joint:string)=>{
    root.getObjectByName(joint)!.add(g)
    s.cleanup.push(()=>disposeScenery(g))
    return g
  }
  const at=rest('chest')
  const crown=add(form('Copper diving hood',helmet),'chest')
  crown.position.copy(rest('head')).sub(at)
  crown.position.y=rest('eyeL').y-at.y-.025
  crown.position.z+=.016
  const back=add(form('Rubber and copper harness',reservoir),'chest')
  back.position.z=.118-.001*cards[id].build[5]
  const {y,z}=crown.position
  const hoses=add(form('Twin respirator hoses · '+id,m=>{
    for(const k of signs) {
      m.tube(ebony,[[k*.046,.386,back.position.z-.132],[k*.064,.441,back.position.z-.174],
        [k*.081,y+.011,z-.223],[k*.077,y+.039,z-.174]],.014,10,18)
      m.at([k*.077,y+.039,z-.18],[0,pi,0],()=>stud(m,brass,zero,.029,.015))
    }
  }),'chest')
  const boots=signs.map(k=>{
    const foot=k<0?'footR':'footL', base=rest(foot)
    const sole=add(form('Weighted sole',m=>{
      m.block(iron,[0,.017,.066],[.139,.026,.279],.008,.036)
      for(const i of signs)for(let j=0;j<6;j++)
        m.at([i*.067,.021,-.028+j*.034],[0,i*pi/2,0],()=>stud(m,copper,zero,.004))
      m.turn(iron,zero,[[.064,.074],[.088,.077],[.109,.07],[.153,.071]],28,1,false)
      m.hoop(copper,[0,.141,0],.074,.007)
    }),foot)
    sole.position.y=-base.y
    return sole
  })
  const division=Math.floor(visit.line/10000)
  const lamp=!handheld&&(division===15||division===16||division===23)
    ?add(form('Belt dynamo and lantern',lantern),'waist'):undefined
  const coil=lamp&&form('Ruhmkorff spiral',m=>{
    m.tube(paint('filament',0xaffaff),sequence(65,i=>[.027*cos(i*.48),-.194+i*.0011,.068+.027*sin(i*.48)]),.004,6)
  })
  if(lamp&&coil) {
    lamp.position.set(-.164,-.024,.142)
    lamp.rotation.y=-.814
    lamp.add(coil)
  }
  return (p:number,worn:boolean)=>{
    crown.visible=hoses.visible=worn&&hoodOn(visit,id,p)
    back.visible=worn
    gloves.visible=worn&&(visit.motif!=='boots'||p>=10.797)
    for(const sole of boots)sole.visible=visit.motif==='boots'?p>=10.449:worn
    if(lamp&&coil) {
      lamp.visible=worn
      const ignite=id==='Nemo'?13.522:id==='Hercules'?13.61:id==='Conseil'?13.698:13.739
      coil.visible=division===23?p>=48:division===16&&p>=ignite
    }
  }
}
