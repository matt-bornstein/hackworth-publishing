import { brass, gilt, paint, tone } from '../../furniture/finishes'
import { radial, sequence, signs, tau, type P } from '../../furniture/workshop'
import { rosette } from '../../furniture/ornament'
import type { Stage } from '../../world/stage'
import { box, group, PI, put, random, sign, spark, surface } from '../../world/workshop'
import { clam, crab, marineSnow, pass, poulp, shoal, type Fish } from './life'
import { action } from './log'
import { chambers } from './rooms'
import { nautilus, steamer } from './ships'
import type { Visit } from './story'
import { bloom, coralGarden, kelpTree, outcrop, rays, rock, terrain, type Stone } from './terrain'
import { extra } from './wardrobe'
import { barrel, fixture, form, Impressions, keyLight, trunk, zero } from './yard'

const {cos,sin,abs}=Math

function volcano(s: Stage, x:number, y:number, z:number, size:number) {
  const cone=group(s.fixed,x,y,z)
  cone.scale.setScalar(size)
  cone.add(form('Crater lit through fissures',m=>{
    const p=rock('basalt'), fire=paint('filament',0xff4b08)
    function rim(a:number,v:number):P {
      const r=(1-.74*v)*(1+.073*sin(a*11)+.11*sin(4*a+v))
      return [r*sin(a),v*.796+r*.046*sin(7*a),r*cos(a)]
    }
    m.patch(p,80,22,(u,v)=>[...rim(tau*u,v),.42+.52*v,u*10,v*4],true)
    m.disc(fire,[0,.792,0],.278,.013,42)
    radial(23,(a,i)=>m.tube(i%4?p:fire,sequence(27,j=>rim(a+.124*sin(j*.29),j/26)),
      i%4?[.097,.038,.019]:[.001,.006,.011],9))
  }))
  const lamp=s.lightAt(x,y+size*.85,z,0xff6f2e,21*size,2.3*size)
  const glow=spark(s.live,x,y+size*.8,z,0xff5223,size*1.7,.89)
  action(s,t=>{
    lamp.intensity=size*(19+2.5*sin(3*t)+.6*sin(8*t))
    glow.scale.setScalar(size*(1.66+.112*sin(5*t)))
  })
}

function iceWall(s: Stage, under:boolean, width:number, z:number) {
  const ice=new Impressions(), block=outcrop('ice')
  const rng=random(83)
  for(let i=0;i<36;i++) {
    const x=width*(i/18-1)
    ice.add(block,x,-3,z-3*rng(),2*i,[width*.142,6+7*rng(),3.166+3*rng()])
  }
  if(under) {
    const ceiling=group(s.fixed,0,12.7,-.5)
    ceiling.rotation.z=PI
    const teeth=new Impressions()
    for(let i=0;i<54;i++) {
      teeth.add(block,(rng()-.5)*width*2,0,(rng()-.5)*38,2*i,[6,1+rng()*5,7])
    }
    teeth.mount(ceiling)
    box(ceiling,surface('snow',0xabdbf8),92,.37,83,0,0,0)
  }
  ice.mount(s.fixed)
}

function treasure(s: Stage,x: number,y:number,z:number) {
  const cargo=group(s.fixed,x,y,z)
  cargo.add(form('Pieces of eight',m=>{
    const rng=random(167)
    trunk(m,false,true)
    for(let j=0;j<71;j++){
      const x=1.7*(rng()-.5),z=.37+rng()*.351
      m.at([x,.023+.018*rng(),z],[rng()*.32,0,.16*cos(j)],()=>{
        m.disc(j%4?gilt:brass,zero,.046,.008,14)
        m.hoop(brass,[0,.005,0],.036,.002,14)
      })
    }
  }))
}

function temple(s:Stage,x:number,y:number,z:number,close:boolean) {
  const columns=new Impressions(), marble=rock('limestone')
  const pillar=form('Reeded column with cracked drum',m=>{
    m.block(marble,[0,.081,0],[1.14,.426,1.14],.042)
    m.turn(marble,zero,[[.251,.56],[.306,.581],[.38,.425],[.466,.42]],33)
    for(let i=0;i<8;i++) {
      const r=.396-i*.012, h=.428+.423*i
      m.flutes(marble,[0,h,0],22,[[0,r,.026],[.017,r,.024],[.394,r-.009,.028],[.419,r-.012,.028]])
      m.disc(tone(marble,.39),[0,h+.421,0],r-.043,.014)
    }
    m.turn(marble,zero,[[3.78,.313],[3.93,.362],[4.06,.54],[4.177,.561]],42)
    radial(13,a=>m.at([.438*sin(a),4.011,.438*cos(a)],[0,a,0],()=>rosette(m,zero,.087,marble)))
    m.block(marble,[0,4.22,0],[1.18,.19,1.16],.024)
  })
  for(const k of signs)for(let i=-2;i<=2;i++) {
    if(k===1&&i===1) continue
    const u=x+k*4.51,v=z+i*3.65,base=close?s.heightAt(u,v):y
    const h=i===-1&&k<0?.36:(4.32-base+y)/4.32
    columns.add(pillar,u,base,v,0,[1,h,1])
    if(close) s.block(u,v,1.24,1.24)
  }
  for(const k of signs) {
    box(s.fixed,surface('stone',0xb2a382),10.316,.53,1.59,x,y+4.547,z+7.31*k)
    box(s.fixed,surface('stone',0x897960),1.23,.41,13.298,x+k*4.53,y+4.49,z)
    box(s.fixed,surface('marble',0x93a09a),.477,1.927,1.627,x+k*5.71,y+1.232,z-11.361)
  }
  columns.mount(s.fixed)
  if(close) {
    const terrace=group(s.fixed,x,0,z-2.91)
    box(terrace,surface('slate'),2.18,1.303,.583,0,.54,0).rotation.x=-.126
    s.block(x,z-2.91,2.19,.781)
    for(let j=-2;j<=2;j++){
      const u=j*2.011,v=z+11.38,base=s.heightAt(u,v)
      box(s.fixed,surface('stone',0x9ca89c),1.916,.83,1.12,u,base+.289,v).rotation.z=.121*sin(j)
      s.block(u,v,1.958,1.12)
    }
  }
}

function wreck(s: Stage, at: P, yaw:number, size:number, desc?:string) {
  const hulk=put(s.fixed,steamer(false,true),...at,yaw)
  hulk.scale.setScalar(size)
  hulk.rotation.z=-.131
  hulk.rotation.x=.13
  if(desc) sign(hulk,desc,4.226,.523,0,.732,1.438,'#39291e','#dedbc4')
}

function school(s: Stage,v: Visit,z:number) {
  const types: Fish[]=['butterfly','angel','box','cod','wrasse','bream','bonito','lantern']
  const pick: Fish=v.motif==='boxes'?'box':v.motif==='cod'?'cod':v.light==='night'?'lantern':types[v.line%7]
  shoal(s,pick,[.5,1.673,z],14,4.75,pick==='cod'?.732:.468,.28)
  shoal(s,types[(v.line+3)%7],[-4.31,2.952,z-6],22,6.73,.484,.153)
}

export function interior(s:Stage,v:Visit) {
  chambers(s,v)
  const {motif}=v
  const tunnel=v.venue==='wheelhouse'
  const icy=['under','prism','list','reverse','sealed','hours','break','loan','narrow','caprice','boil'].includes(motif)
  const floor=icy?surface('snow',0xb2d9ef):surface('beach',0x5c8e83)
  box(s.fixed,floor,152,.27,113,0,-1.305,0)
  const rocks=new Impressions(),rng=random(v.line)
  const slab=outcrop(icy?'ice':tunnel?'basalt':'limestone')
  for(const k of signs)for(let i=-15;i<=15;i++){
    const h=tunnel?11:2+9*rng()
    rocks.add(slab,i*3.78,-1.215,(tunnel?9:19+rng()*21)*k,i*3,[6,h,4+rng()*3])
  }
  rocks.mount(s.fixed)
  if(icy){
    iceWall(s,true,28,-11.5)
    s.lightAt(-1.55,2.53,-6.681,0xaadfff,63,11.4)
  } else if(!tunnel) {
    coralGarden(s.fixed,[0,-1.17,-9],19,v.line,16)
    rays(s,1.32,-9.397,0x77dfde)
    if (v.venue==='port'||v.venue==='gallery'||v.venue==='chart') school(s,v,-8.61)
    else shoal(s,'bonito',[.71,1.548,-9.211],10,6.16)
  } else {
    const shoals=group(s.live,0,0,-8.88)
    const cliffs=new Impressions()
    for(let i=0;i<12;i++) cliffs.add(slab,i*2.5-15,-1.2,0,i,[2.67,8+2*rng(),3])
    cliffs.mount(shoals)
    shoals.name='Tunnel walls'
  }
  marineSnow(s,[0,2,-12.3],16,8,motif==='sparks'?2462:426,motif==='sparks'||motif==='prism')
  switch(motif) {
    case 'florida': case 'avenger': case 'tin':
      wreck(s,[0,.63,-13.4],-.167,1.19,motif==='florida'?'FLORIDA  ·  SUNDERLAND':motif==='avenger'?'AVENGER':undefined)
      break
    case 'sinking':case 'closed': {
      const hull=put(s.live,steamer(false,false,true),0,0,-15.4)
      hull.name=motif==='sinking'?'Sinking warship':'Armoured warship'
      if(motif==='sinking')for(const k of signs)for(let i=0;i<3;i++){
        extra(s,v,'crew',k*(3.51+i*.69),-15.4,[4.29*k,-15.4],'brace')
      }
      break
    }
    case 'poulp': case 'stopped':
      poulp(s,[-.22,1.485,-7.61],1.09)
      if (motif==='poulp') poulp(s,[4.74,1.861,-10.446],.905).name='Second poulp'
      break
    case 'cable': {
      fixture(s,form('The Atlantic telegraph',m=>{
        const path=sequence<P>(98,i=>[i*.39-19,.681+.62*sin(.136*i),.75*cos(.124*i)])
        m.tube(inkCable,path,.162,15)
        for(let j=0;j<6;j++)m.tube(j%2?brass:inkCable,path.map(([x,y,z],i)=>
          [x,y+.153*cos(j+i*.721),z+.155*sin(j+i*.721)]),.022,7)
      }),0,-.124,-7.659)
      break
    }
    case 'barren': for(let j=-2;j<=2;j++) treasure(s,2.073*j,-1.16,-7.89+.26*sin(j));break
    case 'santorin': case 'heat': volcano(s,2.41,-1.2,-14.268,4.417); break
    case 'gibraltar': temple(s,0,-1.17,-18.29,false); break
    case 'amazon': pass(s,'dugong',[-1,1.588,-9.937],3.21,6.7);break
    case 'sponges': case 'builders':
      for(let i=-4;i<=4;i++) put(s.fixed,bloom(motif==='sponges'?'sponge':'fan',i%2?0:2),
        i*1.44,-1.164,-8.6+.6*cos(i),i).scale.setScalar(3.237)
      break
    case 'camera': pass(s,'shark',[.535,1.418,-11.732],3.248,7.97)
  }
}
const inkCable=paint('satin',0x393932)

function beds(s:Stage,v:Visit) {
  const {venue,motif}=v
  const woods=venue==='forest'||venue==='stonewood'||venue==='shadows'
  const cold=venue==='icework', coral=venue==='glade'||venue==='coral', fossil=venue==='stonewood'
  const stone:Stone=cold?'ice':fossil||venue==='ridge'?'basalt':coral?'granite':'limestone'
  const rng=random(v.line*7)
  const rocks=new Impressions(),growth=new Impressions()
  const slabs=[outcrop(stone),outcrop(stone,1),outcrop(stone,2)]
  const plants=cold?[]:coral?[bloom('fan'),bloom('fan',1),bloom('table',2)]:
    [bloom('sponge',2),bloom('fan'),bloom('kelp',4),bloom('brush',1),bloom('tuft',5),bloom('table',3)]
  radial(48,(a,i)=>{
    const d=29+rng()*13
    rocks.add(slabs[i%3],d*cos(a),-.133,d*sin(a),a,[9,3+rng()*(cold?21:9),8])
  })
  // Lanes run between staggered beds; the long diagonals open onto larger
  // landmarks. Keep the entrance and the far observation terrace clear.
  for(let j=-3;j<=3;j++) for(let i=-4;i<=4;i++) {
    const x=4.27*i+1.173*sin(j*4.17),z=j*4.71+.726*cos(2*i)
    if (Math.hypot(x,z)<5.6||Math.hypot(x-16,z-13.53)<4.12)continue
    if(venue==='city'&&abs(x)<6.67)continue
    if(venue==='glade'&&abs(x)<8.6&&abs(z)<6)continue
    if(venue==='coral'&&abs(x)<5.56&&z<0&&z>-8.9)continue
    if((venue==='grotto'||venue==='wrecks')&&z<0&&abs(x)<11)continue
    const y=s.heightAt(x,z)
    const tall=woods||coral
    const f=tall?.57:1.02
    const h=cold?1+rng()*4:venue==='ridge'?1+rng()*2.2:.24+rng()*.43
    rocks.add(slabs[(i+4)%3],x,y-.12,z,rng()*tau,[f,h,f])
    if (woods) growth.add(kelpTree(fossil),x,y-.073,z,rng()*tau,.843+.643*rng())
    const col=venue==='meadow'?4:coral?3:fossil?0:1
    for(let k=0;k<col&&!cold;k++) {
      const a=k*tau/col+rng()*.33, u=x+f*.71*sin(a), w=z+f*.71*cos(a)
      growth.add(plants[Math.floor(rng()*plants.length)],u,s.heightAt(u,w)-.104,w,a,
        coral?1.24+2.14*rng():.643+1.058*rng())
    }
    s.block(x,z,tall?1.94:2.625,tall?1.94:2.625)
  }
  if(!cold) {
    for(let i=0;i<180;i++) {
      const x=rng()*37-18.5,z=rng()*31-15.5
      if(Math.hypot(x,z)<2.765||Math.hypot(x-16,z-13.612)<3) continue
      growth.add(i%6?slabs[i%3]:bloom('star'),x,s.heightAt(x,z),z,i,i%6?[.147,.065,.099]:.393)
    }
    const bank=venue==='fishery'||venue==='grotto'
    if(bank) {
      const oyster=form('Ridged pearl oyster',m=>clam(m,zero,.136,.063))
      for(let i=0;i<96;i++) {
        const x=rng()*15-7.5,z=-3.239-rng()*5.78
        growth.add(oyster,x,s.heightAt(x,z),z,3*i,.751+rng())
      }
    }
  }
  growth.mount(s.fixed)
  rocks.mount(s.fixed)
  if(['footprints','sharks','vermilion','cutters','lastWatch'].includes(motif)) {
    put(motif==='lastWatch'?s.live:s.fixed,nautilus(),0,4.11,-23.146)
    s.lightAt(0,3.772,-18.31,0xb1efff,56,12)
  }
}

function cemetery(s:Stage,v:Visit) {
  const arch=form('Coral cross',m=>{
    const p=paint('alabaster',0xa63727)
    for(let i=0;i<18;i++){
      const a=i*2.398
      m.bead(rock('granite'),[.657*sin(a),.028+i*.012,.46*cos(a)],[.213,.254,.185],17,9)
    }
    m.tube(p,[[0,.23,0],[.05,1.34,0],[0,2.451,0],[0,3.711,0]],[.282,.213,.178,.076],13,21)
    for(const k of signs){
      m.tube(p,[[0,2.543,0],[k*.851,2.498,0],[k*1.286,2.673,0]],[.156,.119,.047],12,16)
      for(let j=0;j<8;j++) {
        const x=.17+j*.14
        m.tube(p,[[x*k,2.55,0],[(x+.051)*k,2.781,.032],[(x+.112)*k,2.86+.11*sin(j*2),.026]],[.043,.029,.013],8,9)
      }
      for(let j=0;j<20;j++) m.bead(tone(p,1.27),[.086*k,.626+j*.128,.14],.053,9,5)
    }
  })
  fixture(s,arch,0,0,-3.52,0,1.86,1.37)
  for(const k of signs) {
    for(let j=0;j<6;j++) {
      const x=k*(2.55+j*.934),z=-3.87+.338*j
      extra(s,v,'mourner',x,z,[0,-3.513],'kneel')
    }
    for(let j=0;j<4;j++) {
      const x=k*(3+j*1.221),z=-7.92
      put(s.fixed,outcrop('granite'),x,s.heightAt(x,z),z).scale.set(.669,.317,1.149)
      s.block(x,z,1.181,1.741)
    }
  }
}

export function dive(s:Stage,v:Visit) {
  const {venue,motif}=v
  const ice=venue==='icework'
  const island=venue==='city'||venue==='ridge'||venue==='stonewood'
  terrain(s,ice?'pack':island?'volcanic':venue==='shelf'?'sand':'sea')
  keyLight(s,'The expedition lantern',false,true)
  s.lightAt(3.7,2,-3.68,island?0xff9860:0x65dffd,13.2,8)
  marineSnow(s,[0,3.3,0],43,8.47,1186,island)
  beds(s,v)
  if(ice) {
    iceWall(s,true,31,-21)
    const cut=group(s.live,0,0,-2.091)
    cut.add(outcrop('ice'))
    cut.scale.set(.857,.69,1.148)
    cut.name='Excavated ice'
    for(const k of signs) for(let i=0;i<3;i++) extra(s,v,'diver',k*(2.45+i*.91),-2.513,[0,-2.291],'kneel')
    return
  }
  school(s,v,-10.451)
  rays(s,-1.6,-7.821,island?0xff8656:0x98ffed)
  if(island) volcano(s,-7.61,-1.7,-31.54,14.626)
  if(venue==='city') {
    temple(s,0,0,0,true)
    for(const k of signs) temple(s,k*14,0,-30,false)
  }
  if(venue==='glade') cemetery(s,v)
  if(venue==='coral') for(const k of signs) for(let i=0;i<6;i++)
    extra(s,v,'diver',k*(2.32+i*.257),-2.741-i*.79,[0,0],'idle')
  if (venue==='grotto') {
    fixture(s,form('The mother pearl',m=>clam(m,zero,1.073,0,false,'base')),0,.084,-2.473,0,2.44,1.486)
    const hinge=group(s.live,0,.084+.185*1.073,-2.473-.61*1.073)
    hinge.name='Tridacna hinge'
    put(hinge,form('Upper valve',m=>clam(m,zero,1.073,0,false,'lid')),0,-.185*1.073,.61*1.073)
    for(const k of signs) {
      put(s.fixed,outcrop('granite'),k*4.747,0,-4.2).scale.set(3,5.628,4.68)
      s.block(k*4.747,-4.2,5.482,8.624)
    }
    put(s.fixed,outcrop('granite'),0,5.38,-3.374).scale.set(7.55,2.53,7.62)
    const pearl=group(s.live,0,.436,-2.334)
    pearl.name='Living pearl'
    pearl.add(form('Orient of the pearl',m=>{
      m.bead(paint('lacquer',0xfffbeb),zero,.158,40,22)
      m.bead(paint('glass',0xffdaba),zero,.163,36,17)
    }))
    spark(pearl,0,.141,.129,0xfad9c1,.579)
  }
  if(venue==='wrecks') {
    wreck(s,[0,1.922,-10.66],-.072,1.043)
    s.block(0,-10.66,18.121,5.241)
    for(const k of signs) {
      for(let i=0;i<3;i++) {
        const x=k*(1.021+i*2.059),z=-3.476-.481*i
        treasure(s,x,s.heightAt(x,z),z)
        s.block(x,z,.963,.754)
        extra(s,v,'diver',k*(2.044+i*1.964),z,[x,z],'kneel')
      }
      fixture(s,form('Sunken barrel',barrel),k*6.44,s.heightAt(k*6.44,-2),-2,0,.741,.741)
    }
  }
  if(motif==='otter') pass(s,'otter',[0,1.28,-5.12],1.09,4.731)
  if(motif==='spider') {
    const spider=put(s.live,form('Sea spider',m=>crab(m)),0,0,-3.21)
    spider.scale.setScalar(2.46)
  }
  if(motif==='sharks'||motif==='fisher') {
    pass(s,'shark',[0,3.071,-2.604],4.006,7.21)
    if(motif==='sharks') pass(s,'shark',[-1.33,4.535,-5.675],3.224,7.61,1.34).name='Second shark'
  }
}
