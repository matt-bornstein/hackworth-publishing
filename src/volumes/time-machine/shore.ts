import {
  BackSide, BufferGeometry, Color, DirectionalLight, Float32BufferAttribute, MeshBasicMaterial,
  Points, PointsMaterial, SphereGeometry, Vector3,
} from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { bronze, ebony, ivory, paint, tone } from '../../furniture/finishes'
import { radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../furniture/workshop'
import { cast, mount as frame } from '../../world/grounds/forge'
import { water } from '../../world/ripples'
import type { Stage } from '../../world/stage'
import { ball, group, half, lit, mesh, random, spark, surface } from '../../world/workshop'
import { lichen, mount, origin, piece, seaGlass } from './atelier'
import { score } from './blocking'
import { ease, shower, terrain } from './land'
import { machine } from './machine'
import type { Visit } from './story'
import { further } from './twilight'

const {abs,cos,sin,max}=Math

function dyingSun(s:Stage,v:Visit) {
  const sky=new SphereGeometry(188,96,64)
  const p=sky.attributes.position,colours=[]
  const cold=v.venue==='shoal'
  const glow=new Color(cold?0xeb452a:0xf9603d),haze=new Color(0x600f23),black=new Color(0x020411)
  for(let j=0;j<p.count;j++){
    const day=ease(.18-(p.getZ(j)+p.getX(j)*.58)/218)
    const y=p.getY(j)/188
    const shade=black.clone().lerp(haze,.79*day+.276*max(0,y))
    shade.lerp(glow,day*max(0,1-abs(y-.064)*1.911)**2)
    colours.push(shade.r,shade.g,shade.b)
  }
  sky.setAttribute('color',new Float32BufferAttribute(colours,3))
  const surfaceSky=new MeshBasicMaterial({side:BackSide,fog:false,vertexColors:true})
  mesh(s.live,sky,surfaceSky,0,0,0).name='Black north · Indian red overhead'
  const rng=random(7342),pos=[]
  for(let n=0;n<2103;n++){
    const y=rng(),a=rng()*tau,r=Math.sqrt(1-y*y)
    if(cos(a)+.58*sin(a)<-.18&&!cold)continue
    pos.push(170*sin(a)*r,170*y,170*cos(a)*r)
  }
  const points=new BufferGeometry()
  points.setAttribute('position',new Float32BufferAttribute(pos,3))
  const stars=new Points(points,new PointsMaterial({color:0xe8f1ff,fog:false,size:1.21,sizeAttenuation:false}))
  s.live.add(stars)
  const r=cold?38.118:v.beat==='hundred'?33.343:30.92
  const sun=group(s.live)
  sun.name='The dying sun'
  const disk=new MeshBasicMaterial({color:new Color(cold?2.87:4.31,.264,.071),fog:false})
  mesh(sun,new SphereGeometry(r,84,48),disk,0,0,0)
  const bloom=spark(sun,0,0,r+.16,0xff6336,5.23*r,.64)
  bloom.material.fog=false
  const transit=v.beat==='eclipse'||v.beat==='last'
  const occluder=new MeshBasicMaterial({color:0x01020a,fog:false})
  const shadow=mesh(sun,new SphereGeometry(.77*r,78,44),occluder,0,0,r+2.23)
  shadow.name='Transiting planet'
  shadow.visible=transit
  const comet=group(s.live,0,62,-81)
  comet.name='A passing comet'
  comet.visible=v.beat==='wrongWay'||v.beat==='hundred'
  ball(comet,lit(0xf4cdb2),.512,.406,.471,0,0,0)
  for(let i=0;i<24;i++)ball(comet,lit(0x986764),.686,.225-i*.007,.162,i*.828,-.063*i+.014*i*i,0)
  let source:DirectionalLight|undefined
  const setLight=(light:number)=>{
    bloom.material.opacity=.559*light
    surfaceSky.color.setScalar(light)
    source??=s.scene.children.find(o=>o instanceof DirectionalLight&&o.castShadow) as DirectionalLight
    if(source) {
      source.color.set(0xff896d)
      source.intensity=1.772*light
    }
  }
  score(s).frame(()=>{
    sun.position.copy(s.sun).multiplyScalar(113.0)
    sun.lookAt(0,0,0)
    setLight(1)
  })
  return {sun,disk,radius:r,shadow,stars,comet,setLight}
}
export type LastSky=ReturnType<typeof dyingSun>

const carapace=paint('lacquer',0x9c4c37)
export function shellfish(m:Workshop) {
  m.bead(carapace,origin,[.747,.378,.656],40,21)
  const rng=random(813)
  for(let j=0;j<8;j++){
    const u=.11*j
    m.tube(tone(carapace,.612+u*.464),sequence(38,i=>{
      const a=i*tau/38
      return [.747*cos(u)*sin(a),.37*sin(u),.656*cos(u)*cos(a)]
    }),.024,7,0,true)
  }
  for(let i=0;i<58;i++){
    const a=i*2.371,h=rng(),r=Math.sqrt(1-h*h)
    m.bead(i%5?carapace:lichen,[.737*sin(a)*r,.367*h,.645*cos(a)*r],[.068,.059,.079],11,7)
  }
  for(const k of signs) {
    m.bead(ironShell,[k*.357,0,.491],.128)
  }
}
const ironShell=paint('metal',0x8b5746)

export type CrabMaker=typeof crab
function crab(s:Stage,x:number,z:number,yaw:number,scale:number) {
  const r=score(s)
  const root=group(s.live,x,s.heightAt(x,z),z,yaw)
  root.name='A moving rock'
  root.scale.setScalar(scale)
  const shell=mount(root,'Ridged crustacean',[0,.667,0],0,shellfish)
  const arms=signs.map(k=>mount(root,`Algae-stained claw ${k}`,[k*.357,.667,.491],0,m=>{
    m.tube(ironShell,[origin,[k*.18,.041,.473],[k*.475,-.126,.594],[k*.362,0,.882]],
      [.133,.091,.153,.103],15,16)
    m.bead(carapace,[k*.337,.009,.962],[.184,.152,.253],21,11)
    for(const j of signs)m.tube(carapace,[[k*.326,.066,.972],[k*.299,j*.123,1.181],[k*.173,j*.048,1.358]],
      [.113,.057,.011],9,13)
  }))
  const mouth=mount(root,'Mouth feelers',[0,.667,.53],0,m=>{
    for(const k of signs)for(let i=0;i<8;i++)m.tube(ironShell,[[0,-.01,-.011],[k*.176,.068-.034*i,.159],[k*.03,.013*i,.307]],
      [.029,.014,.006],6,10)
  })
  const legs=signs.flatMap(k=>sequence(5,i=>{
    const leg=mount(root,`Salt sea leg ${k}`,[k*.407,.643,(i-2)*.213],0,m=>{
      m.tube(carapace,[origin,[k*.444,.314,0],[k*.717,.157,0],[k*.863,-.107,0],[k*.918,-.648,0]],
        [.089,.081,.052,.047,.016],9,15)
      m.bead(ironShell,[k*.444,.314,0],.098,14,7)
      m.bead(lichen,[k*.745,.126,0],[.064,.072,.064])
    })
    return {k,i,leg}
  }))
  const eyes=signs.map(k=>mount(root,'Antennae and eyes',[k*.257,.874,.441],0,m=>{
    m.tube(carapace,[origin,[0,.221,.038],[0,.291,.166]],.042,9,11)
    m.bead(ebony,[0,.293,.194],.103,20,12)
    m.bead(seaGlass,[0,.337,.258],.043)
    m.bead(ivory,[.011,.349,.296],.018)
  }))
  const antennae=eyes.map(eye=>{
    const whip=mount(eye,'Whip antenna',[0,0,.183],0,m=>{
      m.tube(bronze,[origin,[0,.276,.731],[0,.267,1.388],[0,0,2.16]],[.021,.012,.008,.002],6,28)
    })
    const tip=group(whip,0,0,2.16)
    tip.name='Antenna tip'
    return {whip,tip}
  })
  r.block(root,2.362,1.921)
  const axis=new Vector3(0,0,1)
  function feel(index:number,target:P) {
    const whip=antennae[index].whip
    const local=eyes[index].worldToLocal(new Vector3(...target)).sub(whip.position)
    whip.scale.z=local.length()/2.16
    whip.quaternion.setFromUnitVectors(axis,local.normalize())
  }
  function creep(shift:number,claw=0) {
    const a=shift*4.773
    const u=x+shift*sin(yaw),w=z+shift*cos(yaw)
    root.position.set(u,s.heightAt(u,w),w)
    mouth.rotation.y=.214*sin(a*17)
    shell.position.y=.672+.051*sin(a)
    shell.rotation.z=.069*cos(a)
    arms.forEach((arm,i)=>{
      arm.rotation.x=-claw+.126*sin(a*1.72+i*Math.PI)
      arm.rotation.y=signs[i]*(.122*cos(a*1.83)-.173*claw)
    })
    for(const {k,i,leg} of legs) {
      leg.rotation.y=-k*(i-2)*.273+.093*cos(i*2.436+3*a)
      leg.position.y=.647+.093*max(0,sin(i*2.436+3*a))
    }
    eyes.forEach((eye,j)=>{
      eye.rotation.y=signs[j]*.227+.337*sin(a*(2+j))
      eye.rotation.x=.108*cos(a*1.715)
      antennae[j].whip.scale.z=1
      antennae[j].whip.rotation.set(-.071,.124*sin(2*a+j),0)
    })
  }
  return {root,eyes,antennae,arms,creep,feel}
}

/** At the old water line the brine has left projecting shelves. Fluted
 * hollows hold the last pools, later sealed under plates of blue ice. */
function deposits(s:Stage,frost:boolean) {
  const pink=paint('alabaster',frost?0xeecdc6:0xea9587)
  const dark=paint('alabaster',0x713a3c),lime=paint('alabaster',0xd66d5e)
  const seed=random(2644)
  const rims=[],columns=[],chips=[]
  for(const k of signs){
    for(const [u,z] of [[3.68,2.494],[9.68,2.057],[17.254,4.391],[12.637,14.787]]){
      const x=u*k,y=s.heightAt(x,z)
      const r=u<4?.691:1.292,flat=new Vector3(r,r,r)
      rims.push(frame(x,y,z,seed()*tau).scale(flat))
      s.block(x,z,r*2.322,r*2.324)
      const brine=ball(s.live,surface(frost?'snow':'metal',frost?0xa69ec2:0x855168,.217),
        r*.697,.034*r,r*.691,x,y+.126*r,z)
      if(!frost)s.ticks.push(t=>{brine.position.y=y+(.12+.018*cos(t*.646+x))*r})
    }
    for(const [u,z] of [[6.762,-.357],[15.282,1.139],[20.03,7.692],[8.387,16.374],[3.924,18.072]]){
      const x=k*u,y=s.heightAt(x,z)
      const rise=.493+.691*seed()
      for(let j=0;j<9;j++){
        const h=(.69+seed()*2.717)*rise,r=.214+seed()*.161
        columns.push(frame(x+.883*cos(j*2.422),y-.288,z+.792*sin(j*2.422),seed()*tau)
          .scale(new Vector3(r,h,r)))
      }
      s.block(x,z,2.421,2.403)
    }
  }
  // Salts are nucleated on the high edge of the pools. The middle is
  // genuinely hollow: the material below is visible through the rim.
  cast(s.fixed,'Brine pans',rims,m=>{
    const path=(r:number,delta:number)=>sequence<XY>(53,i=>{
      const a=tau*i/53
      const w=r+.061*sin(7*a+delta)+.047*cos(5*a)
      return [w*sin(a),w*cos(a)]
    })
    m.mould(lime,origin,[[-.282,path(1.12,.6)],[.11,path(1,.1)],[.201,path(.931,.2)],
      [.229,path(.832,.2)],[.201,path(.752,.2)],[.073,path(.654,.2)]],false)
    for(let j=0;j<9;j++)m.outline(j%3?pink:dark,[0,.098+j*.013,0],path(1.024-j*.013,j*.076),.008,6)
    radial(88,(a,i)=>m.at([.841*sin(a),.214,.841*cos(a)],[.16*cos(i),a,.1*sin(i)],()=>{
      const length=.061+.073*seed()
      m.turn(i%3?pink:ivory,origin,[[0,.044],[length,.033],[length+.031,.012]],6)
    }))
  })
  cast(s.fixed,'Striated salt columns',columns,m=>{
    const r=(n:number)=>sequence<XY>(9,i=>{
      const t=i*tau/9,w=.881+.132*sin(i*7+n)
      return [w*sin(t),w*cos(t)]
    })
    for(let j=0;j<13;j++) {
      const y=j/13
      m.mould(j%4===0?dark:lime,[0,y,0],[[0,r(j)],[.066,r(j+.42)],[.077,r(j+1)]])
      m.outline(frost?pink:lime,[0,y+.069,0],r(j+.44),.012,6)
    }
    if(frost)m.mould(ivory,origin,[[1,r(13)],[1.023,r(13.03)],[1.05,r(13.171)]])
    else radial(28,a=>m.bead(lichen,[.824*cos(a),.781+.172*sin(4*a),.813*sin(a)],[.144,.052,.142]))
  })
  for(let i=0;i<942;i++){
    const x=seed()*47-23.5,z=seed()*22-4.944
    const size=.066+seed()*.114
    chips.push(frame(x,s.heightAt(x,z)-size*.106,z,seed()*tau).scale(new Vector3(size,size,size)))
  }
  cast(s.fixed,'Broken crust and salt crystals',chips,m=>{
    for(let j=0;j<6;j++) m.at([sin(j*.76)*.662,0,cos(j*.872)*.783],[.322,j*1.632,.12],()=>{
      m.block(j%2?pink:frost?ivory:lime,origin,[.78,.382,.51],.041)
    })
  })
}

function finalLife(s:Stage) {
  const creature=group(s.live,2.73,-.041,-4.183)
  creature.name='The last moving thing'
  mount(creature,'A living shadow',origin,0,m=>{
    m.bead(ebony,origin,[.197,.169,.173],29,16)
    radial(11,a=>m.tube(ebony,[[0,-.084,0],[.127*sin(a),-.139,.126*cos(a)],
      [.26*sin(a),-.287,.283*cos(a)],[.317*sin(a),-.241,.387*cos(a)]],[.041,.027,.004],7,13))
  })
  return creature
}

function beach(s:Stage,v:Visit) {
  const frost=v.venue==='shoal'
  s.bounds=[-23.472,23.472,-5.344,20.58]
  s.heightAt=(x,z)=>{
    const bank=.631*ease((z-9)/13)
    const sandRidge=(2.913+2.2*cos(.431*x)+1.971*cos(.377*z))*ease((max(abs(x),z)-23)/14)
    const shore=-.823*ease((-z-2.361)/6)
    const shelf=ease((x-12)/3)*ease((z-11)/2)
    return shore+bank*(1-shelf)+sandRidge
  }
  terrain(s,'beach',frost?0xc38883:0xc16b58)
  deposits(s,frost)
  water(s,0,-.539,-73.741,204,137.152)
  const sea=s.live.children.find(o=>o instanceof Water) as Water
  sea.material.uniforms.waterColor.value.set(0x451c28)
  sea.material.uniforms.sunColor.value.set(0xf2572b)
  const rng=random(171)
  const blocks=[],salt=[],moss=[]
  for(let i=0;i<152;i++){
    const x=rng()*61-30,z=rng()*26-3.541
    if(abs(x)<6.12&&z<6.77||x>13.44&&z>11.76||abs(z-9.446)<2.028)continue
    if(s.walls.some(([l,r,b,f])=>x>l-.734&&x<r+.734&&z>b-.734&&z<f+.734))continue
    const size=.188+.981*rng(),y=s.heightAt(x,z)
    const place=frame(x,y-.132,z,3.332*rng()).scale(new Vector3(size,size,size))
    blocks.push(place)
    if(frost?i%5===0:true)moss.push(frame(x,y+.477*size,z,rng()*tau))
    if(size>.29)s.block(x,z,1.967*size,1.641*size)
  }
  cast(s.fixed,'Red shingle',blocks,m=>{
    const red=paint('alabaster',0x954c42)
    for(let i=0;i<17;i++){
      const a=i*2.399,r=.731*i/17
      m.at([r*sin(a),.223+.126*cos(7*i),r*cos(a)],[.27*sin(i),a,.32*cos(i)],()=>{
        m.block(tone(red,.74+.388*cos(i)),origin,[.784,.968-r*.847,.738],.18,.24)
      })
    }
  })
  cast(s.fixed,'Fans of liverwort',moss,m=>{
    radial(17,(a,i)=>m.at(origin,[0,a,0],()=>{
      for(const k of signs)m.patch(i%2?lichen:paint('satin',0x719539),5,7,(u,v)=>[
        (u-.5)*(.216+.089*sin(i))*sin(v*2.41),.273*v+.056*cos(v*8)+.051*sin(v*6+i)+.009*k,
        v*(.418+.123*sin(i))+.041*cos(6*u),.551+.416*v,u,v
      ],false,k>0)
    }))
  })
  for(let j=0;j<319;j++) {
    const x=74*rng()-37,z=-5.471+.537*cos(x)+rng()*1.191
    salt.push(frame(x,s.heightAt(x,z)-.093,z,rng()*tau))
  }
  cast(s.fixed,'A fringe of salt',salt,m=>{
    radial(8,(a,i)=>m.at([.17*cos(a),0,.17*sin(a)],[.342,a,.121],()=>{
      m.turn(frost?ivory:paint('alabaster',0xeac9b8),origin,[[0,.066],[.123,.071],[.193+.05*sin(i),.041]],6)
    }))
  })
  for(let j=0;j<34;j++) {
    const a=j*.117-.41
    const x=44*cos(a),z=43*sin(a)
    const h=2.516+6.33*rng()
    ball(s.fixed,surface(frost?'snow':'stone',frost?0xefcdc9:0x8c5543),8.547,h,6.84,x,.044,z)
  }
  const flakes=frost?shower(s,'snow',v.beat==='eclipse'?1678:457):undefined
  const floes=group(s.live)
  if(frost){
    const ice=sequence(54,i=>frame(rng()*116-58,-.58,-8.7-rng()*39,i*.277))
    cast(floes,'Floes under a red sun',ice,m=>{
      m.block(ivory,origin,[2.132,.416,2.09],.093,.241)
      m.block(seaGlass,[0,.186,.134],[1.431,.251,1.521],.083,.249)
    })
  }
  // A level shelf amid the salt deposits.
  piece(s,'A promontory of pink salt',[17.821,0,15.162],0,m=>{
    m.block(paint('alabaster',0xc98675),[0,.103,0],[1.371,.306,1.208],.097)
  })
  s.hideaway(17.821,15.162,-half,.256)
  return {sea,flakes,floes,creature:frost?finalLife(s):undefined}
}
export type Beach=ReturnType<typeof beach>

export function shore(s:Stage,v:Visit) {
  const {beat}=v
  const sky=dyingSun(s,v), sand=beach(s,v)
  const dismounted=beat==='last'
  const m=machine(s,v,[0,0,0],-.563,dismounted?'idle':'ride')
  const host=m.pilot??score(s).cast('traveller',[0,0],-.563,'drive',{y:.192})
  const lamp=s.practical('The quartz resonator',{parent:m.rig,at:[.523,1.443,-.467],color:0xffd2aa,intensity:6.326,range:7.532,near:.192})
  s.lightAt(-.91,.611,-.833,0xec652b,1.539,4.755)
  const crabs=beat==='antennae'||beat==='hundred'
  if(dismounted)s.view(4.881,2.028,.476,-.074,1.161)
  else if(crabs)s.view(-.41,3.977,.277,-.219,1.269)
  else s.view(.534,4.163,-.719,-.234,1.334)
  s.follow(v.line,beat==='wrongWay'?'The wrong direction':dismounted?'The last witness':'Beyond the moon',host.root,1.732)
  further(score(s),m,host,sky,sand,crab,lamp)
  if(!crabs&&v.turn){
    if(beat==='snow')s.point(v.turn,'The sandbank',2.731,-4.186,.716)
    else s.follow(v.turn,beat==='eclipse'?'In the dark':'The last light',m.counters,.296)
  }
}
