import { CylinderGeometry, DoubleSide, Vector3 } from 'three'
import { brass, bronze, gilt, ivory, paint, silver, tone } from '../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { cast, mount as frame } from '../../world/grounds/forge'
import { pave } from '../../world/grounds/paving'
import type { Stage } from '../../world/stage'
import { ball, box, group, half, lit, mesh, spark, surface } from '../../world/workshop'
import { iron, key, mount, nickel, origin, patina, pendant, piece } from './atelier'
import { ease, score } from './blocking'
import { gear } from './machine'
import { arch, bronzeValve, pillar } from './monuments'
import type { Visit } from './story'
import { climb, encounters, trap } from './underworld'

const {sin,cos}=Math
const oxide=paint('metal',0x755040)

/** A pair of reservoir barrels with a rising yoke and an eccentric. In
 * the museum the identical bearings are all stopped, brown and empty. */
export function engine(s:Stage,x:number,z:number,yaw:number,stopped=false) {
  const stock=stopped?oxide:patina
  const motor=piece(s,stopped?'A nameless machine':'Deep air pump',[x,0,z],yaw,m=>{
    m.block(iron,[0,.162,0],[3.363,.324,2.086],.044,.089)
    m.outline(brass,[0,.24,0],oval(3.373,2.098,.118),.018)
    for(const k of signs){
      const x=k*.991
      m.block(stock,[x,.458,-.051],[1.099,.317,1.492],.064)
      m.turn(stock,[x,0,-.068],[[.591,.697],[.787,.716],[.863,.611],[2.71,.564],
        [2.788,.691],[2.896,.669],[3.021,.512],[3.133,.213]],37)
      m.flutes(iron,[x,.916,-.068],23,[[0,.617,0],[.15,.645,.057],[1.543,.625,.051],[1.714,.58,0]])
      for(const y of [.694,1.094,2.417,2.859]){
        m.hoop(nickel,[x,y,-.068],.69,.039,36,8)
        radial(17,a=>m.disc(bronze,[x+.668*sin(a),y+.044,-.068+.669*cos(a)],.033,.053,6))
      }
      for (const j of signs){
        m.rod(iron,[x+j*.528,.596,.333],[x+j*.528,4.676,.333],.042)
        m.disc(oxide,[x+j*.528,4.683,.333],.081,.081,6)
      }
      m.tube(stock,[[x,.252,-.671],[x,1.271,-.896],[k*1.216,2.611,-.867],[k*1.216,4.011,-.867],[0,4.075,-.867]],
        .149,13,23)
      m.tube(bronze,[[0,.35,.424],[k*.316,1.176,.628],[k*.324,2.147,.703],[k*.751,2.866,.434]],.076,10,25)
    }
    m.rod(iron,[0,1.528,-.944],[0,1.528,1.186],.143)
    m.block(iron,[0,4.69,.33],[3.266,.172,.207],.019)
    m.at([0,2.66,.06],front,()=>gear(m,.474,18,oxide))
  },3.477,2.367)
  const parts=group(s.live,x,0,z,yaw)
  const wheel=group(parts,0,1.528,1.006)
  wheel.rotation.x=half
  const rim=mount(wheel,`Air wheel · ${stopped}`,origin,0,m=>{
    gear(m,1.103,60,stock)
    for(const k of signs)m.hoop(iron,[0,.084*k,0],.931,.043,64,9)
    m.disc(brass,[.619,0,0],.127,.319)
  })
  const slide=mount(parts,`Piston rods · ${stopped}`,[0,3.794,0],0,m=>{
    for(const k of signs){
      m.rod(stopped?oxide:silver,[k*.991,-1.254,-.068],[k*.991,.043,-.068],.128)
      m.disc(iron,[k*.991,.079,-.068],.207,.242)
    }
    m.block(stock,origin,[2.812,.272,.354],.048)
    m.block(iron,[0,0,.658],[.201,.241,1.339],.038)
    m.at([0,0,1.216],front,()=>m.disc(gilt,origin,.174,.264,20))
  })
  const bar=mount(parts,'Eccentric link',origin,0,m=>{
    m.block(oxide,[0,.5,0],[.122,1,.061],.012)
    m.block(brass,[0,.5,.033],[.036,.93,.008])
  })
  const end=new Vector3(),up=new Vector3(0,1,0)
  score(s).frame(p=>{
    const a=x+z+(stopped?0:p*31.358)
    rim.rotation.y=a
    slide.position.y=3.831+.61*sin(a)
    bar.position.set(.619*cos(a),1.528+.619*sin(a),1.184)
    end.set(0,slide.position.y,1.184).sub(bar.position)
    bar.scale.y=end.length()
    bar.quaternion.setFromUnitVectors(up,end.normalize())
  })
  return motor
}

function ironwork(m:Workshop) {
  const h=6.487
  m.turn(iron,origin,[[0,.514],[.157,.487],[.204,.412],[.721,.364],[.913,.287],[h-.72,.263],[h-.4,.437],[h,.549]],24)
  m.flutes(oxide,origin,12,[[.347,.432,0],[.477,.466,.031],[.734,.396,.037],[.856,.361,0]])
  for(const y of [.927,2.9,h-.689]) {
    m.hoop(patina,[0,y,0],.342,.073,24,8)
    radial(13,a=>m.bead(brass,[.4*sin(a),y,.4*cos(a)],.041))
  }
  for(const k of signs) m.tube(iron,[[.264*k,h-1.643,0],[.501*k,h-.93,0],[1.243*k,h-.373,0],[2.348*k,h,.016]],
    [.183,.133,.134,.105],11,22)
  m.block(iron,[0,h-.091,0],[5.442,.226,.518],.03)
}

function cavern(s:Stage,v:Visit) {
  const shaft=v.venue==='shaft'
  s.inside=true
  s.bounds=[-17.849,17.849,-15.727,16.103]
  const granite=surface('stone',0x4b525d)
  const plate=surface('metal',0x5b6468,.7)
  const floor=(x:number,z:number,w:number,d:number)=>{
    box(s.fixed,plate,w,.34,d,x,-.181,z)
    if(!shaft||z>2) {
      const ground=group(s.fixed,x,0,z)
      pave(ground,'flagstone',w,d,-.002)
    }
  }
  if(shaft) {
    floor(0,7.952,38,17.906)
    floor(0,-12.056,38,10.012)
    for(const k of signs)floor(k*11.049,-4.026,15.962,6.074)
  }else{
    box(s.fixed,granite,38,.562,34,0,-.289,0)
    floor(0,0,7.468,32)
    for(const k of signs)floor(k*11.281,10.076,14.881,3.68)
  }
  for(const k of signs) {
    box(s.fixed,granite,.691,8.613,34,k*18.632,3.519,0)
    box(s.fixed,granite,38,8.463,.814,0,3.519,k*16.801)
    box(s.fixed,granite,15.78,.716,34,k*10.973,7.028,0)
    if(shaft){
      box(s.fixed,granite,6.39,.748,k<0?10.11:18.04,0,7.029,k<0?-12.123:8.016)
    }
  }
  if(!shaft)box(s.fixed,granite,6.35,.728,34,0,7.039,0)
  const supports=[],lines=[]
  for(const k of signs) {
    for(let i=0;i<5;i++)for(let j=0;j<3;j++) {
      const x=k*(4.014+j*5.587), z=-13.833+i*6.372
      supports.push(frame(x,0,z));s.block(x,z,1.097,1.097)
    }
    for(const x of [5.691,6.448,12.824,13.509])lines.push(frame(k*x,5.347,0))
    for(const z of [-10.674,-3.926,2.151]) {
      engine(s,k*9.314,z,-k*half)
    }
    piece(s,'Return steam pipes',[k*17.829,0,0],-k*half,m=>{
      for(let i=0;i<4;i++) {
        const y=1.347+i*.906
        const pipe=i%2?oxide:iron
        m.tube(pipe,[[-14,0,0],[-14,y-.561,0],[-13.531,y,0],[13.541,y,0],[14,y-.451,0],[14,0,0]],.174,15)
        for(let j=0;j<11;j++) m.at([j*2.433-12.165,y,0],[0,0,half],()=>{
          m.disc(iron,origin,.289,.124)
          radial(10,a=>m.disc(brass,[.234*sin(a),0,.234*cos(a)],.039,.171,6))
        })
      }
    },28.681,.764)
  }
  cast(s.fixed,'Shift columns',supports,ironwork)
  cast(s.fixed,'Air mains',lines,m=>{
    m.rod(iron,[0,0,-16.672],[0,0,16.672],.294,.294,22)
    for(let i=0;i<13;i++)m.at([0,0,i*2.398-14.56],front,()=>{
      m.disc(oxide,origin,.376,.118)
      radial(12,a=>m.disc(brass,[.334*sin(a),0,.334*cos(a)],.026,.188,6))
    })
  })
  // Thread on the rollers is the same palette as the garments above.
  for(const x of [-10.689,-5.711,5.711,10.689]) {
    piece(s,'A rack of unfinished silk',[x,0,13.692],pi,m=>{
      for(const k of signs){
        m.block(iron,[k*1.671,1.176,0],[.213,2.336,.592],.031)
        m.block(bronze,[k*1.671,.142,0],[.416,.284,1.28],.031)
      }
      for(let i=0;i<4;i++)m.at([0,.549+i*.479,0],[0,0,half],()=>{
        m.disc(nickel,origin,.076,3.708)
        const cloth=paint('damask',[0x93498e,0x7abeb2,0xd3be83,0xd98c5e][i])
        m.disc(cloth,origin,.213,2.802)
        for(let j=0;j<21;j++)m.hoop(tone(cloth,.73),[0,j*.123-1.235,0],.213,.005,22)
        for(const k of signs)m.hoop(brass,[0,k*1.427,0],.217,.018,24)
      })
    },3.782,1.264)
    s.lightAt(x,3.31,2.726,0x8fcacb,8.476,11)
  }
  for(const k of signs) {
    const x=4.057*k
    const rail=group(s.fixed,x,0,8.193)
    cast(rail,'South catwalk',[frame(0)],m=>{
      for(const k of signs)m.turn(patina,[k*1.864,0,0],[[0,.147],[.086,.188],[.736,.073],[1.162,.09]],19)
      for(const y of [.614,1.112])m.rod(iron,[-1.861,y,0],[1.861,y,0],.038)
      for(let i=0;i<12;i++)m.hoop(oxide,[-1.854+i*.334,.842,0],.111,.022)
    })
    s.block(x,8.193,3.884,.362)
  }
  s.hideaway(15.816,13.666,-half)
}

function shaft(s:Stage) {
  const centre=-4.024
  // Bottomless view both ways from the mouth of the cross passage.
  const sink=group(s.fixed,0,0,centre)
  const lining=surface('metal',0x475459).clone()
  lining.side=DoubleSide
  for(const [lo,hi,arc] of [[-27,0,tau],[0,3.361,5.148],[3.361,31,tau]]) {
    const barrel=new CylinderGeometry(3.019,3.019,hi-lo,72,1,true,(tau-arc)/2,arc)
    mesh(sink,barrel,lining,0,(lo+hi)*.5,0)
  }
  cast(sink,'Rungs and ring joints',sequence(34,j=>frame(0,j*1.617-24.113,0)),m=>{
    m.hoop(iron,origin,2.988,.078,66)
    for(let i=0;i<5;i++) {
      const y=i*.323
      m.tube(silver,[[-.312,y,-3.058],[-.312,y,-2.691],[.326,y,-2.691],[.326,y,-3.058]],.035,9)
    }
  })
  piece(s,'The loophole',[0,0,centre],0,m=>{
    m.disc(iron,[0,-26.8,0],3.076,.123)
    m.hoop(iron,origin,3.26,.444,48)
    for(let j=0;j<9;j++){
      if(j===6)continue // the hook that buckles under his weight
      const y=.338*j
      m.tube(nickel,[[1.533,y,2.548],[1.428,y,2.942],[.944,y,2.923],[.876,y,2.678]],.031,9)
    }
    m.block(iron,[0,-.11,3.112],[3.677,.211,1.095],.018)
  },6.28,5.893)
  ball(s.fixed,lit(0x82cdf8,2),3.054,.117,3.042,0,30.622,centre)
  spark(s.live,0,29.764,centre,0xebf5ff,2.464)
  s.lightAt(0,5.384,centre,0x87cdff,21.811,15)
  climb(score(s))
}

function tunnels(s:Stage,v:Visit) {
  const narrow=v.venue==='tunnel'
  const r=narrow?2.193:3.543
  for(let i=0;i<5;i++){
    const z=5.11-i*4.541
    const base=piece(s,'Rib of the cavern',[0,0,z],0,m=>{
      const spring=narrow?2.264:2.439
      for(const k of signs)m.at([k*(r+.231),0,0],origin,()=>pillar(m,spring,iron,oxide))
      arch(m,r,spring,.68,iron)
    })
    for(const k of signs)s.block((r+.231)*k,base.position.z,1.011,1.024)
    if(narrow&&i<3){
      for(const k of signs){
        box(s.fixed,surface('slate'),.719,3.828,4.461,k*(r+.48),1.873,z-2.271)
        s.block(k*(r+.48),z-2.271,.719,4.471)
      }
      box(s.fixed,surface('stone'),5.618,1.138,4.52,0,5.021,z-2.272)
    }
  }
  if(!narrow){
    piece(s,'A table of white metal',[.477,0,-5.406],0,m=>{
      m.block(silver,[0,.689,0],[2.107,.093,1.097],.082)
      for(const k of signs)for(const j of signs)m.rod(iron,[k*.923,0,j*.401],[k*.847,.671,j*.419],.063)
      // A covered dish: the discovery is suggested, never shown.
      m.disc(silver,[0,.756,0],.415,.061,36)
      m.turn(paint('lacquer',0x893f32),[0,.784,0],[[0,.339],[.161,.289],[.254,.184],[.287,.092],[.29,.03]],30)
      m.bead(gilt,[0,1.108,0],.043)
      for(const k of signs)m.disc(ivory,[k*.713,.741,0],.171,.021)
    },2.141,1.159)
  }
  encounters(score(s))
}

function vault(s:Stage) {
  // The door slides up, not sideways. The service gangway at the rear
  // remains open even when the front is completely sealed.
  for(const k of signs) {
    box(s.fixed,surface('metal',0x547463),.381,4.02,7.039,k*3.423,1.972,0)
    s.block(k*3.423,0,.381,7.039)
    for(const j of signs) {
      box(s.fixed,surface('metal',0x447763),2.041,4.124,.344,k*2.44,2,j*3.447)
      s.block(k*2.44,j*3.447,2.041,.344)
    }
    piece(s,'The back of the bronze panel',[k*3.231,0,0],-k*half,m=>bronzeValve(m,5.936,3.486))
  }
  box(s.fixed,surface('metal'),7.057,.339,7.027,0,4.164,0)
  const door=mount(s.live,'The rising valve',[0,-3.97,-3.433],0,m=>bronzeValve(m,2.819,3.986))
  const leak=s.lightAt(0,1.91,-2.83,0xffc576,6,5.416)
  trap(score(s),door,leak)
}

export function below(s:Stage,v:Visit) {
  cavern(s,v)
  const shaftRoom=v.venue==='shaft'
  if(shaftRoom)shaft(s)
  else if(v.venue==='vault')vault(s)
  else tunnels(s,v)
  const at:P=shaftRoom?[-1.422,3.172,1.496]:[.986,3.144,.952]
  const top=v.venue==='vault'?3.968:v.venue==='tunnel'?4.46:6.698
  pendant(s,at,top,'mine')
  const lamp=key(s,'Amber inspection port',at,[0,.871,-.611],0xffb269,12.17)
  score(s).frame(p=>{
    const shut=v.beat==='studs'?1:v.beat==='shut'?ease(p,11.445,11.673):0
    lamp.intensity=(10.411+1.942*sin(p*31.8)+.619*cos(111.6*p))*(1-.812*shut)
  })
}
