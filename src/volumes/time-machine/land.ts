import { Color, IcosahedronGeometry, InstancedMesh, Matrix4, MeshStandardMaterial, PlaneGeometry, Vector3 } from 'three'
import { bronze, ebony, gilt, ivory, paint, silver, tone } from '../../furniture/finishes'
import { pi, radial, sequence, signs, tau, type P, type Workshop } from '../../furniture/workshop'
import { flowerBed, grasses, tree } from '../../world/garden'
import { cast, mount as frame } from '../../world/grounds/forge'
import { pave } from '../../world/grounds/paving'
import { water } from '../../world/ripples'
import type { Point, Stage } from '../../world/stage'
import { ball, box, group, half, lit, mesh, random, spark, surface } from '../../world/workshop'
import { blossomLight, chalk, leaf, lichen, mallow, mount, origin, patina, piece, shadow, waxFlower } from './atelier'
import { arc, ease as sweep, hold, point, ramp, score } from './blocking'
import { machine } from './machine'
import { arbour, arch, palace, pillar, seat, skyline, spire } from './monuments'
import type { Visit } from './story'

const { cos,sin,abs,pow } = Math
export const ease = (x:number)=>x<0?0:x>1?1:x*x*(3-2*x)

/** Y is sampled from the same function as the walking surface. When there
 * is a pit, four independent cuts surround it; no invisible lid at y=0. */
export function terrain(s:Stage, stock:'turf'|'lawn'|'ashes'|'beach'|'snow', colour:number,
  pit?:[x:number,z:number,size:number], level=s.heightAt) {
  const floor=surface(stock,colour)
  function stretch(l:number,r:number,b:number,f:number) {
    const geo=new PlaneGeometry(r-l,f-b,Math.ceil((r-l)*1.45),Math.ceil((f-b)*1.45))
    geo.rotateX(-half)
    const {position:p,uv}=geo.attributes
    for(let i=0;i<p.count;i++) {
      const x=p.getX(i)+(l+r)/2,z=p.getZ(i)+(f+b)/2
      p.setXYZ(i,x,level(x,z),z)
      uv.setXY(i,x/4.23,z/4.23)
    }
    geo.computeVertexNormals()
    mesh(s.fixed,geo,floor,0,0,0).name='The surface of the Earth'
  }
  if(!pit)stretch(-94,94,-94,94)
  else {
    const [x,z,r]=pit
    stretch(-94,x-r,-94,94);stretch(x+r,94,-94,94)
    stretch(x-r,x+r,-94,z-r);stretch(x-r,x+r,z+r,94)
  }
}

export function hills(x:number,z:number) {
  const r=Math.hypot(x,z)
  return ease((r-26)/23)*(1.35+2.53*cos(x*.114+z*.15)+1.63*sin(z*.177)+1.173*cos(x*.456))
}

// The future has no hedges. A system of mown ways passes between the
// bridge, half-ruined loggia, fruit walk and the great air intakes.
function plantations(s:Stage,v:Visit) {
  const seed=random(v.venue.length*1472)
  const western:Point[]=[[-12.436,2.79],[-8.946,10.142],[-18.481,14.307],[-4.166,14.101]]
  const eastern:Point[]=[[10.83,7.336],[7.31,14.31],[19.537,10.818],[17.736,1.32]]
  for(const [i,[x,z]] of [...western,...eastern].entries()) {
    tree(s.live,x,z,5.73+seed()*4.381,i%6===1&&v.light==='dusk').position.y=s.heightAt(x,z)
    s.block(x,z,1.14,1.14)
    grasses(s.live,x,z,3.437,3.199,.217)
  }
  for (const k of signs) {
    for(const [i,z] of [4.387,7.211,10.237,13.088,16.564].entries()){
      const x=k*(5.741+seed()*1.229)
      const b=flowerBed(s.live,x,z,2.361,.828,.138+k*1.291,i%2?'wild':'blue')
      b.position.y=s.heightAt(x,z)
      s.block(x,z,.94,2.442)
    }
    for(let j=0;j<7;j++){
      const z=1.56+j*2.643, x=k*(23.117+seed()*4.819)
      tree(s.live,x,z,5.741+seed()*8.167).position.y=s.heightAt(x,z)
    }
    // The naturally terraced stair of stone in the long grass.
    for(let j=0;j<6;j++) {
      const x=k*(5+seed()*8), z=18.172+seed()*.671
      const stone=box(s.fixed,surface('stone'),1+seed(),.39+seed()*.791,1.345,x,.233,z)
      stone.rotation.z=.182*seed()
      s.block(x,z,1.972,1.388)
    }
  }
  const fernPlaces=[],pyramids=[],blooms=[]
  for(const k of signs) for(let j=0;j<24;j++){
    const x=k*(8.11+seed()*1.307),z=1+j*.601
    const size=.617+seed()*.567
    const matrix = frame(x,s.heightAt(x,z),z,seed()*tau).scale(new Vector3(size,size,size))
    if(j%6===1)fernPlaces.push(matrix)
    else if (j%4===1)blooms.push(matrix)
    else pyramids.push(matrix)
    if(j%6===1) s.block(x,z,.691,.691)
  }
  cast(s.fixed,'Feathered tree ferns',fernPlaces,fern)
  cast(s.fixed,'Nettles with a pagoda habit',pyramids,nettle)
  cast(s.fixed,'Cultivated mallows',blooms,m=>waxFlower(m,1.718,false))
}

export function fern(m:Workshop) {
  const bark=paint('veneer',0x73553a)
  m.turn(bark,origin,[[0,.206],[.224,.161],[.384,.125],[1.93,.107],[2.124,.143]],16)
  for(let j=0;j<23;j++)m.hoop(j%2?bark:bronze,[0,.21+.081*j,0],.128,.023,12)
  radial(12,(a,n)=>m.at([0,2,0],[0,a,0],()=>{
    const p=(v:number):P=>[0,.373+.647*sin(v*2.187)-v*v*(1.329-.294*(n%3)),.073+1.581*v]
    m.tube(lichen,[[0,-.257,0],...sequence(13,i=>p(i/12))],[.044,.023,.009],6)
    for (let j=1;j<=12;j++) for (const k of signs) {
      const start = p(j/13)
      const size=.314*pow(sin(j*pi/13),.66)
      m.tube(tone(j%2?leaf:lichen,.83+.21*sin(a*3)),[start,
        [k*size*.51,start[1]+.066,start[2]+.099],[k*size,start[1]-.088,start[2]+.153]],
      [.021,.049,.002],4,4)
    }
  }))
}

function nettle(m:Workshop) {
  m.rod(lichen,origin,[0,.927,0],.019,.009)
  for(let j=0;j<6;j++)radial(7,a=>{
    const r=.374-j*.051
    m.at([0,.187+j*.124,0],[0,a+.44*j,0],()=>{
      m.tube(leaf,[[0,.013,0],[0,.04,r*.526],[0,-.045,r]],[.023,r*.193,.005],5,5)
      m.bead(paint('satin',0x9c5e38),[0,-.049,r],[.028,.014,.036])
    })
  })
  m.bead(gilt,[0,.936,0],.04)
}

export function flowering(s:Stage,x:number,z:number,w:number,a=0) {
  flowerBed(s.live,x,z,w,1.251,a,'blue')
  const bed=group(s.fixed,x,.072,z,a)
  const plants=sequence(Math.ceil(w*.71),i=>frame(i*1.032-w*.332,0,-.218*cos(i),.831*i))
  cast(bed,'Pink and mauve rhododendrons',plants,m=>{
    radial(7,(a,i)=>m.at(origin,[0,a,0],()=>{
      const h=.574+.176*sin(i*7.427)
      m.tube(leaf,[origin,[0,.32,.102],[0,h,.266]],.017,7,7)
      for(let j=0;j<6;j++)m.bead(j%2?lichen:leaf,[.117*(j%2?1:-1),h-.046*j,.243],[.134,.027,.114])
      m.at([0,h,.266],[.52,0,0],()=>mallow(m,origin,.172,paint('satin',i%2?0x985692:0xc47cb1)))
    }))
  })
  s.block(x,z,abs(w*cos(a))+1.283*abs(sin(a)),abs(w*sin(a))+1.283*abs(cos(a)))
}

export function butterfly(s:Stage,x:number,y:number,z:number,scale=1,seed=0) {
  const insect=group(s.live,x,y,z)
  insect.name='A Perpetual Summer'
  insect.scale.setScalar(scale)
  mount(insect,'Butterfly · body',origin,0,m=>{
    m.bead(ebony,origin,[.018,.021,.083],14,8)
    for(const k of signs)m.tube(ebony,[[0,0,.063],[.017*k,.091,.096],[.059*k,.087,.139]],.003,5,9)
  })
  const wings=signs.map(k=>mount(insect,`Butterfly · ${k} ${scale>3}`,origin,0,m=>{
    for (const j of signs) {
      const colour=scale>3?ivory:j>0?paint('satin',0xe78c3f):sea
      m.bead(ebony,[k*.099,0,.068*j],[.093,.008,.075],18,9)
      m.bead(colour,[k*.097,0,.07*j],[.084,.009,.068],18,9)
      for(let i=0;i<6;i++)m.bead(ebony,[k*(.128+.034*cos(i)),.006,.03*j+.081*i/6*j],.009)
    }
  }))
  const r=score(s)
  r.frame(p=>{
    const t=(p-r.start)*12
    const a=t*.86+seed
    insect.position.set(x+1.18*sin(a),y+.51*cos(a*1.65),z+.931*cos(a))
    insect.rotation.y=a+half
    wings.forEach((wing,i)=>{wing.rotation.z=signs[i]*(.393+.726*sin(t*16+seed))})
  })
  return insect
}
const sea=paint('satin',0x3c9d9b)

function bridge(s:Stage) {
  // Local bed descends into a shallow ford. A separate walkway carries
  // the reader across the same water without entering it.
  const bed=(x:number,z:number)=>hills(x,z)-.541*ease((2.267-abs(z+3.74))/1.134)
  const deck=(z:number)=>.183*ease((2.96-abs(z+3.74))/.819)
  terrain(s,'turf',0xa8c281,undefined,bed)
  s.heightAt=(x,z)=>abs(x+11.67)<1.289&&abs(z+3.74)<2.96?deck(z):bed(x,z)
  water(s,0,-.226,-3.74,158,4.1)
  const span = piece(s,'Bridge over the new cut',[-11.67,0,-3.74],0,m=>{
    for(let i=-8;i<=8;i++){
      const z=i*.349
      m.block(shadow,[0,deck(z-3.74)-.1,z],[2.608,.208,.347],.023)
      for(const k of signs) {
        if(i%2===0)m.turn(patina,[k*1.244,0,z],[[0,.104],[.381,.068],[.83,.047],[1.061,.084]],15)
        else m.bead(chalk,[k*1.244,.631,z],[.051,.336,.139])
      }
    }
    for(const k of signs)m.rod(chalk,[k*1.239,1.083,-2.91],[k*1.239,1.083,2.91],.066)
  })
  for(const k of signs)s.block(span.position.x+k*1.218,-3.74,.177,5.969)
  // A wader has a true bed underfoot, with a fringe of reeds beyond.
  for(let i=-6;i<=6;i++){
    const x=i*3.43
    if(abs(x+11.67)<2.96||abs(x)<5)continue
    grasses(s.live,x,-6.34,2.98,.83,.23)
    tree(s.live,x,-13.1+1.61*cos(i),6.234+i%3)
    s.block(x,-13.1+1.61*cos(i),1.1,1.1)
  }
}

function secondary(s:Stage,v:Visit) {
  const arbourMain=v.venue==='arbour'
  if(!arbourMain)arbour(s,-15.337,8.237,half)
  else {
    piece(s,'Sun-warmed bench',[-14.763,0,6.311],half,m=>seat(m,false),2.066,.69)
    piece(s,'Obelisk',[-15.436,0,11.369],0,spire,3.518)
  }
  const path=group(s.fixed,-13.691,0,6.842)
  pave(path,'marble',7.614,14.246,.013)
  piece(s,'The ventilating tower',[14.821,0,5.37],0,spire,3.547)
  const east=frame(13.987,0,11.38,half)
  cast(s.fixed,'Ruined screen', [east],m=>{
    for(const k of signs)m.at([k*2.6,0,0],origin,()=>pillar(m,3.61))
    arch(m,2.37,3.581,.558)
  })
  for(const k of signs)s.block(13.987,11.38+2.6*k,1.027,1.026)
  const southeast = group(s.fixed,16.863,0,14.814)
  pave(southeast,'flagstone',4.738,4.544,.012)
  s.hideaway(17.617,14.821,-half,.018)
}

export function meadow(s:Stage,v:Visit) {
  const {venue}=v
  const stream=venue==='river', high=venue==='ridge'
  s.bounds=[-21.544,21.544,high?-11.02:-18.592,19.169]
  if(stream)bridge(s)
  else{
    s.heightAt=(x,z)=>{
      const outer=hills(x,z)
      if(high)return outer-4.634*ease((-z-2.011)/14.023)+3.14*ease((-z-32)/6)
      return outer+1.193*ease((-z-8.821)/10.132)
    }
    terrain(s,'turf',0xe2f5c6,venue==='well'?[0,-2.19,1.12]:undefined)
    if(high)water(s,0,-3.106,-24.05,142,24.264)
  }
  skyline(s,high,venue==='down')
  plantations(s,v)
  secondary(s,v)
  if(!high&&!stream) {
    for(const k of signs) for(let j=0;j<4;j++){
      const x=k*(6.036+j*4.096),z=-13.976+4.03*cos(j*4.97)
      tree(s.live,x,z,6.478+2.091*cos(j)).position.y=s.heightAt(x,z)
      s.block(x,z,1.074,1.074)
    }
  }
  if(venue==='down'){
    const roof=piece(s,'The distant porcelain museum',[-16,1.13,-30.063],.497,m=>palace(m,true))
    roof.scale.setScalar(1.377)
  }
  if(venue==='overlook')for(let i=0;i<13;i++){
    const x=i*3.56-21,z=-7.873+.967*sin(i*2.781)
    tree(s.live,x,z,8.776+1.94*sin(i*.627))
    s.block(x,z,1.21,1.21)
  }
  if(!s.late&&v.light!=='rain') {
    for(let i=0;i<4;i++)butterfly(s,4.61*sin(i*2.6+.28),1.6+i*.16,-.53-.448*i,1,i)
  }
  s.lightAt(-15.017,2.482,8.649,0xffdd8e,s.late?6.184:1.52,5.756)
  s.lightAt(14.233,3.31,5.376,0x9bdef4,6.172,7.67)
}

/** Rebounding hail, snow or falling petals. One batch, each seed on its
 * own trajectory; it is safe to enter the chapter directly in mid-storm. */
export function shower(s:Stage,kind:'hail'|'snow'|'petals',n:number) {
  const rng=random(n)
  const hail=kind==='hail',flakes=kind==='snow'
  const pale=flakes?0xe9e9fc:hail?0xe3f3fc:0xe690bc
  const shower=new InstancedMesh(new IcosahedronGeometry(1,hail?0:1),
    new MeshStandardMaterial({color:pale,roughness:.48,emissive:new Color(pale).multiplyScalar(.104)}),n)
  shower.name=kind
  shower.frustumCulled=false
  s.live.add(shower)
  const seeds=sequence(n,()=>[rng()*34-17,rng()*29-15,rng()*10,rng()*3,.011+rng()*.024])
  const m=new Matrix4(),p=new Vector3()
  const r=score(s)
  r.frame(at=>{
    const t=(at-r.start)*16
    seeds.forEach(([x,z,y,a,r],i)=>{
      const dt=(y+t*(hail?6.12:flakes?.62:.461))%10
      const drop=dt>8&&hail?abs(sin(dt*pi))*(10-dt)*.18:8-dt
      m.makeRotationX(a+t*1.36)
      m.scale(p.set(r,flakes||hail?r:r*.261,r))
      m.setPosition(x+(hail?.084:1)*sin(t+a),drop+.023+s.heightAt(x,z),z+.36*sin(a+t*.617))
      shower.setMatrixAt(i,m)
    })
    shower.instanceMatrix.needsUpdate=true
  })
  return shower
}

export function voyage(s:Stage,v:Visit) {
  meadow(s,v)
  const r=score(s)
  const reverse=v.beat==='reverse',wreck=v.beat==='centuries'
  const rider=machine(s,v,[0,0,0],-.741,wreck?'idle':'ride')
  const pilot=rider.pilot??r.cast('traveller',[0,0],-.741,'drive',{y:.192})
  blossomLight(s,2.186,1.01,[0,.947,0])
  s.view(-.39,4.217,0,-.34,1.184)
  r.follow(pilot,'In the saddle',1.564)
  if(v.turn)s.follow(v.turn,'The racing dials',rider.counters,.24)
  // The arch moves between the solstices while several generations of
  // buildings appear and sink. Smooth exposure avoids flashing the scene.
  const sky=group(s.live,0,-4.69,-38.141)
  const path=(a:number,r:number):P=>[r*cos(a),r*.78*sin(a),4.776*sin(a)]
  const orbits=mount(sky,'Orbits through blue twilight',origin,0,m=>{
    for(const [r,w] of [[26,.064],[34,.233],[35,.026],[41,.04],[43,.021]]){
      m.tube(r===34?paint('filament',0xffc478):silver,sequence(104,i=>path(i*pi/103,r)),w,8)
    }
  })
  const sun=ball(sky,lit(0xfdd687,6),1.28,1.28,1.28,0,0,0)
  const moon=ball(sky,lit(0xaccfee),.831,.831,.831,0,0,0)
  const flare=spark(sky,0,0,0,0xffc17e,21,.87)
  const city=sequence(4,i=>{
    const x=i*15.41-23,z=-24.644+1.21*cos(i)
    return mount(s.live,'Palaces of mist',[x,0,z],.067,m=>palace(m))
  })
  const trees=sequence(5,i=>{
    const x=i*6.74-13.42,z=-6.243-.969*sin(i)
    const trunk=tree(s.live,x,z,5.661+i*.712,!!(i%2))
    r.block(trunk,1.235/trunk.scale.x,1.235/trunk.scale.z,()=>trunk.visible)
    return {trunk,h:trunk.scale.y}
  })
  const snow=shower(s,'snow',688)
  const scaffold=group(s.live,0,0,-10.317)
  cast(scaffold,'The vanishing scaffold',sequence(9,i=>frame(i*2.03-8.12)),m=>{
    for(const k of signs) {
      m.rod(bronze,[k,0,0],[k,8.31,0],.064)
      for(let i=0;i<5;i++) m.rod(bronze,[k,i*1.656,0],[-k,(i+1)*1.656,0],.032)
    }
  })
  r.block(scaffold,18.3,.181)
  const light=s.lightAt(-1.761,3.532,-.873,0xffe0c1,10,9)
  function epochs(t:number,tremor:number,building:number,wood:number,season:number) {
    sky.rotation.z=.204*sin(season)
    sun.position.set(...path((t%1+1)%1*pi,34))
    moon.position.set(...path((t*.47%1+1)%1*pi,26))
    flare.position.copy(sun.position)
    city.forEach((block,i)=>{
      block.visible=building>.01
      block.scale.y=.004+building*(.463+1.33*ease(.5+.53*cos(t*.517+5*i)))
    })
    trees.forEach(({trunk,h},i)=>{
      trunk.visible=wood>.01
      trunk.scale.y=h*(.013+wood*(.58+.529*ease(.5+.49*cos(i*1.784+.647*t))))
    })
    light.intensity=11+4*cos(t*tau)*tremor
    s.exposure=1+.094*cos(t*tau)*tremor
  }
  if(reverse){
    const [returning,slump,days,gold,air,earth,back,houses,pass,million,slow,thousand,nights,home,check]=r.script(
      [1,'Set both handles in reverse.'],[1.021,'Slump unconscious over the gauges.'],
      [1.102,'Night and day begin to alternate again.'],[1.181,'The pale fire of the sun turns gold.'],
      [1.234,'Lift the head and draw breath.'],[1.277,'The hillside grows and falls away.'],
      [1.35,'Look down on four hands racing backwards.'],[1.402,'A generation of palaces rises.'],
      [1.511,'The towers sink and are replaced.'],[1.576,'The million counter approaches its stop.'],
      [1.636,'Ease back on the return lever.'],[1.744,'The thousands hand reaches zero.'],
      [1.811,'Separate nights become visible again.'],[1.87,'The workshop framework encloses him.'],
      [1.938,'Press home the brake gently.'])
    const travel=(p:number)=>7*(1-sweep(p,returning,slow))+2*(1-sweep(p,days,check))
    rider.drive(p=>({phase:-30*(9-travel(p)),sway:.041*(1-sweep(p,million,check)),
      left:-1.189+.531*sweep(p,slow,check),right:-.92+.383*sweep(p,check,2),
      dials:[travel(p)*104,51*(1-sweep(p,back,nights)),15*(1-sweep(p,days,slow)),3*(1-sweep(p,returning,million))]}))
    rider.steer(pilot)
    pilot.expression('blink',p=>p>=slump&&p<air?1:undefined)
      .look(p=>[.472*hold(p,slump,days,gold,air)+.38*arc(p,back,pass),.471*arc(p,slow,home),0])
    r.frame(p=>{
      const age=travel(p)
      epochs(age,hold(p,days,gold,nights,check),hold(p,houses,pass,thousand,home),arc(p,earth,nights),age)
      orbits.visible=p>=gold&&p<nights
      scaffold.visible=p>=home
      scaffold.scale.y=.019+.98*sweep(p,home,check)
      snow.visible=p>=earth&&p<slow&&sin(age*3)>.61
    })
    return
  }
  if(!wreck){
    const [clutch,plunge,pace,open,hop,build,moonAt,grey,arch,blue,treesAt,spread,dissolve,
      palaces,melt,dials,solstice,winter,spring]=r.script(
      [3,'Cling to the accelerating saddle.'],[3.073,'Pitch forward with the switchback sensation.'],
      [3.185,'Days begin to pulse past.'],[3.235,'The last suggestion of the walls falls away.'],
      [3.288,'The sun leaps over the rider.'],[3.417,'A scaffold rises and disappears.'],
      [3.622,'The moon spins through its quarters.'],[3.738,'The alternating light settles into twilight.'],
      [3.858,'The sun traces a single burning bow.'],[4,'Look along the dim hillside.'],
      [4.179,'Trees well up from the turf.'],[4.29,'Crowns shiver at full spread.'],
      [4.313,'A stand of trees passes away.'],[4.335,'A palace builds and dwindles.'],
      [4.419,'The horizon seems to flow.'],[4.521,'The rider follows the racing indicators.'],
      [4.633,'The luminous arc oscillates between solstices.'],[4.835,'Snow passes over the whole scene.'],
      [4.931,'New green emerges.'])
    const years=(p:number)=>ramp(p,clutch,pace)+5*ramp(p,hop,grey)+18*ramp(p,grey,5)**2
    rider.drive(p=>({phase:31*years(p),sway:.041+.057*arc(p,plunge,open),right:-1.156,
      pitch:.126*arc(p,plunge,pace),glow:.817+.37*arc(p,grey,arch)}))
    rider.steer(pilot)
    pilot.look(p=>[-.439*arc(p,hop,grey)+.427*arc(p,dials,solstice),.749*arc(p,blue,palaces),0])
    r.frame(p=>{
      epochs(years(p),hold(p,pace,open,moonAt,grey),arc(p,palaces,dials),
        hold(p,treesAt,spread,dissolve,palaces)+sweep(p,spring,5),13*ramp(p,solstice,5))
      orbits.visible=p>=arch
      scaffold.visible=p<open||p>=build&&p<moonAt
      scaffold.scale.y=.02+(1-sweep(p,pace,open))+arc(p,build,moonAt)
      moon.visible=p>=moonAt
      moon.scale.x=.113+.718*abs(cos(years(p)*4.4))
      sky.position.y=-4.69+1.61*arc(p,melt,dials)
      snow.visible=p>=winter&&p<spring
    })
    return
  }
  const [relief,sway,rush,search,walls,green,stop,risk,nerve,jerk,pull,tip,eject]=r.script(
    [5,'The rider relaxes into a wild exhilaration.'],[5.115,'The saddle begins to swing sideways.'],
    [5.255,'Throw the starter farther over.'],[5.359,'Search the rapidly changing hillside.'],
    [5.686,'Greater palaces rise through the mist.'],[5.817,'The green stays and winter ceases.'],
    [5.953,'Feel for the brake.'],[6,'Withdraw the hand at the risk of an obstructed landing.'],
    [6.732,'A violent shudder runs up the standards.'],[6.854,'Resolve suddenly to check the motion.'],
    [6.915,'Haul on the stopping lever.'],[6.934,'The frame heels over onto its side.'],
    [6.969,'The rider is pitched clear of the saddle.'])
  const fall=(p:number)=>sweep(p,tip,6.994)
  rider.drive(p=>({phase:239*ramp(p,relief,tip)+119*sweep(p,rush,pull),
    sway:(.043*hold(p,sway,rush,jerk,tip)+.071*arc(p,nerve,pull))*(1-fall(p)),
    right:-.799-.341*sweep(p,rush,search),left:-.62-.62*sweep(p,pull,tip),fall:fall(p)}))
  pilot.expression('smile',p=>.417*arc(p,relief,search))
  pilot.look(p=>[.267*arc(p,stop,risk),.51*arc(p,search,green),0])
  pilot.do(eject,7,'jump')
  r.frame(p=>{
    const f=ramp(p,eject,7)
    if(p<eject){
      pilot.root.position.set(...point(rider.rig,0,.192,0))
      rider.rig.getWorldQuaternion(pilot.root.quaternion)
    }else{
      pilot.root.position.set(-.169-f*2.062,.542+1.123*arc(f,0,1),.061+1.529*f)
      pilot.root.rotation.set(1.641*f,-.741,1.033*(1-f),'YXZ')
    }
    epochs(11*ramp(p,relief,tip),0,hold(p,walls,green,nerve,tip),sweep(p,walls,green),11*ramp(p,relief,green))
    orbits.visible=p<tip
    scaffold.visible=false
    snow.visible=p<green&&p>=search&&p<walls
    sky.position.y=-4.69
  })
  pilot.hand('right',relief,eject,()=>rider.grip(0))
  pilot.hand('left',relief,risk,()=>rider.grip(1))
  pilot.hand('left',jerk,eject,()=>rider.grip(1))
}
