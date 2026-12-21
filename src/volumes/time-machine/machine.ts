import { Box3, Mesh, type Material } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, silver, tone, type Paint } from '../../furniture/finishes'
import { front, oval, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { contact, group, half, random, spark } from '../../world/workshop'
import { amber, iron, lichen, mount, nickel, origin, seaGlass } from './atelier'
import { point, score, type Part } from './blocking'
import type { Visit } from './story'

const { sin,cos } = Math
const leather = paint('damask',0x743322)
const quartz = paint('prism',0xc5f1f0)

/** A twisted spar, not a pane with a picture of a crystal on it. Each ridge
 * has two faces and a tapered return; the ferrules are turned separately. */
export function spar(m:Workshop,h:number,r:number) {
  for(let i=0;i<8;i++) m.patch(i%2?quartz:seaGlass,1,24,(u,v)=>{
    const a = tau*(i+u)/8+2*v
    return [r*sin(a),v*h,r*cos(a),.83+.12*cos(7*v),u,v]
  })
  m.rod(lt,origin,[0,h,0],.079*r)
  for (const y of [0,h]) {
    m.turn(nickel,[0,y,0],[[-.041,r*.69],[-.035,r],[-.006,r*1.2],[.016,r*1.18],[.029,r]],18)
    m.hoop(brass,[0,y,0],r*1.18,.007)
  }
}
const lt = paint('filament',0x99eaf0)

// An open train of wheels. The swept spokes, rims and individual teeth
// cast moving shadows through the gaps in the two parallel side plates.
export function gear(m:Workshop,r:number,n:number,metal:Paint=brass) {
  const arc = (angle:number, radius:number):P => [r*radius*sin(angle),0,r*radius*cos(angle)]
  m.turn(metal,origin,[[-.11*r,.184*r],[-.076*r,.236*r],[.076*r,.236*r],[.11*r,.184*r]],30)
  m.hoop(gilt,[0,.103*r,0],r*.167,.019*r,28)
  m.disc(ebony,[0,.137*r,0],.092*r,.074*r,8)
  m.hoop(metal,origin,.912*r,.069*r,n*2,8)
  m.hoop(iron,origin,.788*r,.026*r,n*2)
  radial(7,a=>{
    m.tube(metal,[arc(a,.14),arc(a+.26,.49),arc(a,.91)],[.059*r,.038*r,.064*r],7,16)
    m.tube(tone(metal,.81),[arc(a+.26,.49),arc(a+.35,.71),arc(a+.69,.92)],.021*r,5,8)
    m.bead(silver,arc(a,.81),[.039*r,.088*r,.039*r])
  })
  radial(n,a=>m.at(arc(a,.985),[0,a,0],()=>{
    m.block(metal,origin,[2.67*r/n,.103*r,.108*r],.008*r)
  }))
}

function gauge(m:Workshop,index:number) {
  m.turn(ebony,origin,[[-.036,.079],[-.026,.089],[.009,.089],[.014,.082]],36)
  m.disc(ivory,[0,.015,0],.081,.006,48)
  m.hoop(brass,[0,.019,0],.08,.006,48,8)
  m.hoop(bronze,[0,.018,0],.053,.0013,48)
  for(let i=0;i<=index;i++) m.bead(iron,[(i-index*.5)*.009,.018,.031],.0037)
  radial(50,(a,k)=>m.at(origin,[0,a,0],()=>{
    m.block(k%5?iron:bronze,[0,.019,-.068],[k%5?.0013:.003,.0018,k%5?.006:.012])
    if(k%5===0) m.bead(k===0?leather:iron,[0,.019,-.047],.0032)
  }))
  m.bead(paint('glass',0xecffff),[0,.021,0],[.078,.013,.078],34,9)
}

function chassis(m:Workshop,unfinished:boolean,damaged:boolean) {
  // The narrow saddle hangs from a single fluted pedestal. The stirrup
  // rails make room for the seated performer's feet at z=.47.
  m.block(ebony,[0,.124,.018],[.918,.089,1.319],.022,.189)
  m.outline(brass,[0,.161,.018],oval(.902,1.312,.18),.014,9)
  m.block(rosewood,[0,.177,.36],[.724,.032,.593],.009,.047)
  for(let i=-13;i<=13;i++) m.rod(i%2 ? nickel:bronze,[-.322,.196,.364+i*.02],[.322,.196,.364+i*.02],.006,.006,8)
  m.turn(iron,origin,[[.159,.192],[.207,.187],[.251,.11],[.448,.086],[.513,.142],[.537,.158]],36)
  m.flutes(brass,origin,24,[[.236,.143,0],[.262,.121,.017],[.437,.102,.017],[.486,.128,0]],.337)
  for (const y of [.252,.474,.51]) m.hoop(nickel,[0,y,0],y>.5?.145:.121,.012,40)
  m.block(ebony,[0,.544,-.029],[.499,.071,.439],.019,.119)
  m.bead(leather,[0,.591,-.022],[.261,.087,.242],36,14)
  m.outline(brass,[0,.597,-.02],oval(.486,.449,.161),.009)
  for(const k of signs) {
    const x=k*.432
    for(const j of signs) {
      m.turn(iron,[x,0,j*.593],[[0,.092],[.013,.099],[.036,.094],[.069,.06],[.111,.07]],30)
      m.hoop(brass,[x,.033,j*.593],.09,.008)
      m.bead(bronze,[x,.137,j*.593],.084,16,9)
      m.at([x,.149,j*.593],front,()=>m.disc(gilt,[0,j*.071,0],.034,.044,6))
    }
    m.tube(brass,[[x,.168,-.601],[x,.502,-.616],[x,.654,-.382],
      [x+k*.041,.588,-.015],[x,.605,.397],[x,.386,.672],[x,.166,.584]],.029,12,37)
    const bend = damaged&&k>0
    m.tube(ivory,[[x,.167,-.546],[x,.31,-.343],[x,.372,-.067],
      [x+.048,.391,.247],[x,.158,.597]],[.039,.027,.031,.039],14,39)
    m.tube(nickel,[[x,.63,-.48],[x,.924,-.472],[x,.87,-.103],
      [x+(bend?.114:0),bend?.772:.923,.224],[x,.977,.503],[x,.611,.431]],.023,13,42)
    for(let i=0;i<18;i++) {
      m.bead(gilt,[x,.179,-.55+i*.064],[.009,.018,.011])
      m.bead(brass,[k*.232,.606,-.119+i*.012],.006)
    }
    // Switchboard standards cant asymmetrically to one side.
    m.tube(nickel,[[k*.364,.193,.482],[x,.414,.673],[k*.402,.801,.749],
      [k*.365+.041,1.036,.714]],.032,13,24)
    m.tube(iron,[[x,.957,.551],[x,.998,.677],[k*.324,1.001,.707]],.021,11,12)
    for(const j of signs) m.tube(brass,sequence(46,i=>{
      const a=tau*i/11
      return [x+j*.033+.025*sin(a),.579+.008*i,-.5+.024*cos(a)]
    }),.006,6)
    if(!unfinished) m.at([x,.215,-.534],[.061,0,-.092*k],()=>spar(m,1.067+k*.152,.046))
    // Ebonite packs with glazed, separately wound copper coils.
    m.at([x,.434,-.214],front,()=>{
      m.turn(ebony,origin,[[-.151,.131],[-.119,.138],[-.102,.113],[.113,.113],[.14,.133]],24)
      for (let i=0;i<19;i++) m.hoop(i%4?bronze:brass,[0,-.107+.012*i,0],.121,.0054,31,6)
      for(const j of signs) m.disc(nickel,[0,j*.147,0],.106,.033,8)
    })
    m.at([k*.421,.433,.178],[0,0,half],()=>{
      m.disc(iron,origin,.066,.332)
      m.disc(silver,[0,-k*.161,0],.077,.029,9)
    })
  }
  m.tube(brass,[[-.424,.132,-.613],[-.397,.541,-.587],[-.25,.668,-.322],
    [0,.779,-.29],[.254,.691,-.339],[.378,.466,-.586],[.421,.129,-.608]],.027,14,38)
  m.block(ebony,[0,.762,-.318],[.521,.199,.069],.018,.036)
  m.bead(leather,[0,.766,-.271],[.246,.107,.078],32,12)
  for(let i=-4;i<=4;i++) m.bead(brass,[i*.043,.764,-.195-.003*i*i],.011)
  for(const k of signs) {
    // Pivot bearings beneath the detachable control handles.
    m.at([k*.165,.877,.663],[0,0,half],()=>{
      m.disc(iron,origin,.073,.098)
      m.hoop(gilt,[0,.048,0],.059,.007,30)
      m.disc(nickel,[0,.053,0],.037,.021,6)
    })
  }
  if (!unfinished) {
    m.tube(brass,[[-.521,1.124,-.48],[-.377,1.321,-.602],[0,1.263,-.677],
      [.338,1.461,-.583],[.543,1.451,-.458]],.019,10,37)
    m.at([-.519,1.098,-.468],[0,0,-1.283],()=>spar(m,1.109,.049))
  }
  // The four counters face the rider. Another person can read them from
  // the side even when the saddle is occupied.
  m.at([.031,1.036,.698],[-1.059,0,.051],()=>{
    m.block(ebony,origin,[.83,.088,.252],.017,.054)
    m.outline(gilt,[0,.039,0],oval(.819,.246,.048),.006,8)
    for(let j=0;j<4;j++) m.at([-.298+j*.199,.061,0],origin,()=>gauge(m,j))
    for (const k of signs) for(const j of signs) m.disc(silver,[.39*k,.046,.075*j],.012,.011,6)
  })
  if (damaged) {
    const rnd=random(135)
    for(let n=0;n<66;n++){
      const x = -.38+.758*rnd()
      m.bead(lichen,[x,.182,-.56+rnd()*.074],[.034*rnd(),.034*rnd(),.031*rnd()])
      m.tube(tone(lichen,.63+rnd()),[[x,.147,-.63],[x-.011,.113,-.651],[x+.027*rnd(),.095,-.634]],
        [.006,.001],4)
    }
  }
}

function handle(m:Workshop) {
  m.turn(ivory,origin,[[0,.026],[.05,.024],[.23,.014],[.27,.02],[.358,.017],[.39,.012]],18)
  for(const y of [.028,.055,.246,.382]) m.hoop(gilt,[0,y,0],.023,.004)
  m.bead(amber,[0,.395,0],.023,17,9)
}

type State = 'bench'|'idle'|'ride'|'fallen'|'scale'|'echo'
type Drive = {
  phase?:number; sway?:number; roll?:number; pitch?:number; fall?:number
  fade?:number; left?:number; right?:number; glow?:number; dials?:number[]
}
export function machine(s:Stage,v:Visit,[x,y,z]:P,yaw:number,state:State) {
  const r=score(s)
  const trial = state==='bench'
  const tiny = state==='scale', ghost = state==='echo'
  const worn = !tiny && !trial && (v.line>=150001||v.line>=30006&&v.line<40001)
  const mountPoint = group(s.live,x,y,z,yaw)
  mountPoint.name = tiny?'Model Time Machine':'The Time Machine'
  const rig = group(mountPoint)
  mount(rig,`Saddle frame · ${trial?'unfinished':worn?'returned':'complete'}`,origin,0,m=>chassis(m,trial,worn))
  if(tiny) mountPoint.scale.setScalar(.208)
  const pilot = state==='ride'||ghost ? r.cast('traveller',[0,0],0,'drive',{
    parent:rig,y:.192,prop:ghost?'camera':undefined,
  }) : undefined
  const wheels = signs.map(k=>{
    const wheel = mount(rig,'Slotted pinion',[k*.543,.433,.178],0,m=>gear(m,.176,32))
    wheel.rotation.set(0,0,half,'ZXY')
    const drive = mount(rig,'Clock pinion',[k*.543,.278,.407],0,m=>gear(m,.096,18,nickel))
    drive.rotation.set(0,0,half,'ZXY')
    return {wheel,drive}
  })
  const handles = signs.map(k=>mount(rig,'Detachable ivory control',[k*.165,.877,.663],0,handle))
  const counters = group(rig,.031,1.036,.698)
  counters.rotation.set(-1.059,0,.051)
  const hands=sequence(4,i=>mount(counters,'Blued steel indicator',[-.298+i*.199,.084,0],0,m=>{
    m.rod(iron,[0,0,.018],[0,0,-.064],.004,.001)
    m.hoop(iron,[0,0,-.043],.007,.0018,20)
    m.bead(brass,origin,.007)
  }))
  const light = spark(rig,.523,1.443,-.466,0xa6faff,.48)
  light.visible=!trial
  let lift=0
  if(state==='fallen'||v.beat==='centuries') {
    rig.rotation.z=1.36
    mountPoint.updateWorldMatrix(true,true)
    lift=y-new Box3().setFromObject(rig,true).min.y
    rig.rotation.z=0
  }
  const footprint=group(mountPoint)
  if(!tiny&&!ghost){
    // Tiling the angled bed leaves the empty corners beside the controls
    // walkable. When the frame tips over the same tiles follow the wreck.
    for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++) {
      r.block(footprint,.242,.309,()=>mountPoint.visible&&rig.visible,[.241*i,0,.306*j+.044])
    }
    contact(footprint,0,.013,0,1.92,2.04)
  }
  const fades = ghost || tiny&&v.beat==='vanish'
  const copies = new Map<Material,Material>()
  function transparency() {
    rig.traverse(obj=>{
      if(!(obj instanceof Mesh)) return
      const mat:Material=obj.material
      if(!copies.has(mat)){
        const glass = mat.clone()
        glass.transparent=true
        glass.depthWrite=false
        copies.set(mat,glass)
      }
      obj.material=copies.get(mat)
      obj.castShadow=false
    })
    s.cleanup.push(()=>copies.forEach(mat=>mat.dispose()))
  }
  if(fades)s.cast.push(Promise.all(s.cast).then(transparency))
  let controls:(p:number)=>Drive=()=>({})
  const drive=(fn:typeof controls)=>{controls=fn}
  r.frame(p=>{
    const {phase=0,sway=0,roll=0,pitch=0,fall=state==='fallen'?1:0,
      fade=0,right=-.55,left=-.73,glow=.43,dials}=controls(p)
    rig.rotation.z=fall*1.36+roll+sin(phase)*sway
    rig.rotation.x=pitch+cos(phase*.82)*sway*.59
    rig.position.y=lift*sin(fall*1.36)/sin(1.36)
    footprint.position.x=-.68*fall
    footprint.scale.x=1+.79*fall
    if (fades) {
      rig.rotation.y=fade*fade*tau*2
      const opacity = (1-fade)*(ghost?.41:1)
      rig.visible=fade<1
      copies.forEach((mat,original)=>{mat.opacity=original.opacity*opacity})
    }
    light.scale.setScalar(glow*(.88+.12*cos(phase)))
    wheels.forEach(({wheel,drive})=>{
      wheel.rotation.y=phase
      drive.rotation.y=-phase*32/18
    })
    hands.forEach((hand,i)=>{hand.rotation.y=dials?.[i]??-phase*7*.112**i})
    handles[0].rotation.x=right
    handles[1].rotation.x=left
  })
  const grip=(index:number,h=.338)=>point(handles[index],0,h,0)
  function steer(actor:Part,a=r.start,b=Infinity) {
    actor.hand('right',a,b,()=>grip(0))
    actor.hand('left',a,b,()=>grip(1))
  }
  return { root:mountPoint, rig, pilot, handles, counters, drive, grip, steer }
}
export type Machine = ReturnType<typeof machine>
