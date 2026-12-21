import { bronze, ebony, gilt, ivory, paint, rosewood, tone, walnut } from '../../furniture/finishes'
import { leaf } from '../../furniture/ornament'
import { pi, radial, signs } from '../../furniture/workshop'
import type { Stage } from '../../world/stage'
import { water } from '../../world/ripples'
import { ball, box, group, lit, put, random, spark, surface } from '../../world/workshop'
import { animal, eye } from './life'
import { action, ease } from './log'
import { plate } from './playing'
import { horizon } from './seascape'
import { launch, nautilus, standard, steamer } from './ships'
import type { Visit } from './story'
import { bloom, outcrop, palm, terrain } from './terrain'
import { extra } from './wardrobe'
import { barrel, coil, fixture, form, globe, Impressions, ink, iron, keyLight, oak, rope, trunk, zero } from './yard'

const {sin,cos,abs}=Math

export function bird(polar=false,paradise=false) {
  const scarlet=paint('satin',0xbd3026), saffron=paint('satin',0xffb63d)
  const p=polar?ink:paradise?saffron:scarlet
  return form(`Bird ${polar} ${paradise}`,m=>{
    m.bead(p,[0,.254,0],[.134,.219,.136],27,15)
    m.bead(polar?ivory:saffron,[0,.226,.071],[.115,.177,.076],23,13)
    m.bead(p,[0,.466,.044],.117,24,14)
    m.tube(saffron,[[0,.45,.116],[0,.449,.179],[0,.411,.229]],[.051,.036,.003],9,14)
    for(const k of signs) {
      m.at([k*.071,.486,.128],[0,.619*k,0],()=>eye(m,zero,.022))
      m.at([k*.116,.334,.018],[.618,0,.28*k],()=>{
        for(let j=0;j<8;j++){
          m.at([.037*k,0,.04-j*.012],[.078*j,0,k*.105],()=>{
            m.bead(polar?ink:paint('satin',j%2===1?0x168e81:0x174995),[0,-.113,0],[.018,.143,.024],12,7)
          })
        }
      })
      m.rod(saffron,[.065*k,.09,0],[.07*k,.017,0],.01)
      for (let i=-1;i<=1;i++) m.rod(saffron,[.07*k,.014,0],[.07*k+i*.021,.006,.066],.006,.001)
      if(paradise)for(let j=0;j<12;j++){
        m.tube(j%3===2?ivory:saffron,[[.04*k,.254,0],[.21*k,.369,-.217],[.28*k,.557,-.452],
          [k*(.12+j*.021),.27+.106*cos(j),-.69-.031*j]],[.003,.021,.012,.002],6,13)
      }
    }
  })
}

function canopy(dragon:boolean) {
  return form(dragon?'Island dragon tree':'Breadfruit',m=>{
    const bark=paint('veneer',0x674730)
    m.turn(bark,zero,[[-.283,.438],[.137,.42],[1.736,.25],[2.168,.296],[2.537,.171]],32)
    radial(21,(a,i)=>{
      m.at(zero,[0,a,0],()=>{
        const reach=1.057+.59*sin(i*2.461),h=2.87+.477*cos(7*i)
        m.tube(bark,[[0,1.57,.075],[0,2.17,.31],[0,h-.337,reach*.79],[0,h,reach]],[.136,.112,.064,.026],9,13)
        radial(12,(b,j)=>m.at([0,h,reach],[.26+.42*cos(j*3.1),b,.47*cos(5*j)],()=>{
          const p=paint('satin',j%3?0x436b36:0x688537)
          for (const k of signs) m.at(zero,[.52,k>0?0:pi,.088*k],()=>leaf(m,p,zero,.623,dragon?.049:.145,.227))
        }))
        if(!dragon) {
          m.rod(bark,[0,h-.17,reach],[0,h-.39,reach],.012)
          m.bead(paint('satin',0x9a9d45),[0,h-.381,reach],[.134,.171,.133],16,9)
        }
      })
    })
    radial(13,a=>m.at(zero,[0,a,0],()=>{
      m.tube(tone(bark,.76),[[0,2.046,.226],[0,.43,.294],[0,.131,.361],[0,-.076,.914]],.04,9,23)
    }))
  })
}

function thicket(s:Stage,v:Visit) {
  const dense=v.venue==='orchard'||v.venue==='copse'
  const rng=random(v.line)
  const grove=new Impressions(),bark=canopy(false), palms=[palm(false),palm(true)]
  const shrubs=[bloom('tuft',4),bloom('tuft',5)]
  for(let j=0;j<8;j++) for(let i=-5;i<=5;i++) {
    const x=i*4.733+sin(j+2*i),z=j*4.01-.188+sin(i)*1.68
    if(Math.hypot(x,z)<5.69||Math.hypot(x+16,z-13.67)<4.46)continue
    const y=s.heightAt(x,z)
    if(rng()<(dense?.79:.32)||j>4) {
      const flat=abs(x)>19||z>23
      const tree=(j===0||(!flat&&i%4===0))?palms[(j+6)%2]:bark
      const scale=(flat?1.28:.769)+rng()*.75
      grove.add(tree,x,y-.096,z,i,scale)
      if(!flat) s.block(x,z,2.364,2.364)
    }
    for(let n=0;n<3;n++) {
      const f=x+.74*cos(n*2.1),t=z+.67*sin(n*2.1)
      grove.add(shrubs[n%2],f,s.heightAt(f,t)-.114,t,i*7+j,.581+rng()*.94)
    }
  }
  grove.mount(s.fixed)
  if (v.venue==='copse'||v.motif==='nutmeg') {
    const birds=new Impressions()
    const parrot=bird()
    for(let i=0;i<19;i++) {
      const x=4*sin(4*i),z=-3.4+i*.36
      if(abs(x)<2)continue
      birds.add(parrot,x,s.heightAt(x,z),z,3*i,.79+.179*sin(i))
    }
    birds.mount(s.fixed)
    const g=put(s.live,bird(false,v.motif==='nutmeg'||v.motif==='plumes'),0,0,-2.255)
    g.name='Forest bird'
  }
  if(v.motif==='pouch') {
    const joey=form('Wallaby',m=>{
      const p=paint('satin',0x996542)
      m.bead(p,[0,.434,0],[.214,.395,.228],25,14)
      m.tube(p,[[0,.281,0],[0,.098,-.34],[0,.023,-1.246]],[.134,.089,.009],12,16)
      m.bead(p,[0,.857,.142],[.129,.17,.158],17,11)
      m.bead(ebony,[0,.807,.286],.063)
      for(const k of signs) {
        m.bead(p,[k*.081,1.072,.087],[.037,.161,.04],13,8)
        m.bead(p,[k*.174,.351,0],[.151,.229,.172],18,9)
        m.rod(p,[k*.163,.224,0],[k*.183,.031,-.114],.057)
        m.rod(p,[k*.181,.031,-.136],[k*.176,.019,.156],.043,.019)
        m.rod(p,[k*.133,.646,.123],[k*.091,.47,.282],.036)
        m.bead(ebony,[k*.093,.896,.213],.023)
      }
    })
    for(let j=0;j<5;j++) {
      const x=j*1.53-2.612,z=-3.041-.731*sin(j)
      const g=put(s.live,joey.clone(),x,s.heightAt(x,z),z,j*.628)
      g.name=`Wallaby ${j}`
    }
  }
}

function supper(s:Stage,v:Visit) {
  const x=0,z=v.motif==='picnicEnds'?-2.869:-2.11
  const hearth=fixture(s,form('Breadfruit and plantain',m=>{
    radial(14,a=>{
      m.bead(tone(iron,.72),[.487*sin(a),.071,.427*cos(a)],[.138,.096,.11],14,7)
      m.rod(rosewood,[.247*sin(a),.041,.232*cos(a)],[.047*sin(a),.384,.138*cos(a)],.039)
    })
    for(const k of signs) {
      m.rod(walnut,[k*.636,.012,0],[k*.636,.647,0],.021)
      m.at([k*.751,.031,0],[0,.247,0],()=>plate(m,0,0,k+1))
    }
    m.rod(oak,[-.833,.622,0],[.837,.621,0],.02)
    for(let i=-1;i<=1;i++)m.bead(paint('satin',0xb09734),[i*.222,.617,0],[.109,.136,.089],20,11)
  }),x,0,z,0,1.943,1.18)
  for (let i=0;i<6;i++) {
    const flame=ball(s.live,lit(i%3?0xff8622:0xffd835,2.7),.082,.199,.071,.179*sin(i),.23,z+.168*cos(i))
    action(s,p=>{
      flame.visible=v.motif!=='bread'||p>=26.107
      flame.scale.y=.146+.094*sin(p*7+i)
    })
  }
  const glow=spark(hearth,0,.281,0,0xff9332,1.724)
  const fire=s.lightAt(0,.68,z,0xff7f36,3,5.81)
  action(s,p=>{
    glow.visible=v.motif!=='bread'||p>=26.107
    fire.intensity=glow.visible?4.5+1.3*sin(11*p):0
  })
  if(v.motif==='picnicEnds') for(let i=-3;i<=3;i++) extra(s,v,'islander',i*1.051,6.031,[0,0],'reach')
}

function fieldwork(s:Stage,v:Visit) {
  const {motif}=v
  const polar=v.horizon==='snow'
  if(!polar) {
    const yard=motif==='island'||motif==='miners'
    for(const k of signs) {
      const x=k*6.799,z=7.242,y=s.heightAt(x,z)
      if(yard) {
        const timber=fixture(s,form('An open workshop',m=>{
          for(const a of signs)for(const b of signs) m.block(oak,[a*1.636,1.301,b*1.291],[.179,3.424,.173],.009)
          for(const a of signs)m.at([a*.974,3.326,0],[0,0,-a*.44],()=>{
            for(let i=-6;i<=6;i++)m.block(rosewood,[0,0,i*.269],[2.176,.144,.265],.009)
          })
          m.block(iron,[0,.869,0],[2.74,.129,1.111],.015)
          for(const a of signs)for(const b of signs)m.disc(bronze,[a*1.223,.281,b*.482],.072,1.211)
          m.at([.526,.943,0],zero,()=>coil(m,.401))
          m.at([-.634,.94,0],zero,()=>trunk(m,true))
        }),x,y,z)
        globe(timber,0,2.619,-.8,0xffc15d)
        const index=s.walls.length
        s.block(x,z,2.891,1.397)
        for(const i of signs)for(const j of signs) s.block(x+i*1.636,z+j*1.291,.21,.211)
        if(motif==='island'){
          const walls=s.walls.slice(index), saved=walls.map(w=>w.slice())
          s.live.add(timber)
          action(s,p=>{
            const fall=ease(p,38.758,38.932)
            timber.visible=fall<1
            timber.scale.y=1-.96*fall
            walls.forEach((w,i)=>w.forEach((_,j)=>w[j]=timber.visible?saved[i][j]:-132))
          })
        }
        extra(s,v,'miner',x,z-1.174,[x,z],'reach')
      }
      for(let j=0;j<3;j++) {
        const u=k*(3.052+j), w=2.686
        fixture(s,form('Hooped barrel',barrel),u,s.heightAt(u,w),w,0,.72,.72)
      }
      if(v.venue==='vanou'||v.venue==='tikopia') {
        extra(s,v,'crew',k*3.01,-.12,[0,-2],'listen')
        if(!yard)extra(s,v,'islander',k*4.27,-1.571,[k*3.01,-.12],'talk')
      }
    }
  }
  if(motif==='honey') {
    const tree=fixture(s,canopy(true),1.982,0,-2.91,0,1.032,1.12)
    for(let j=0;j<7;j++) ball(tree,0xb27639,.271-.022*abs(j-3),.076,.179,-.142,1.384+j*.074,.267)
    for(let j=0;j<30;j++) {
      const b=ball(s.live,0xe1b32a,.018,.013,.015,0,0,0)
      action(s,p=>{
        const retreat=ease(p,42.676,42.811)
        b.visible=retreat<1
        b.position.set(1.822+.52*sin(p*3+j*2.4)+retreat*2.71,1.538+.42*sin(p*4+j)+retreat,-2.349+.294*cos(j+5*p))
      })
    }
  }
}

function poles(s:Stage,v:Visit) {
  if(v.venue==='summit') {
    standard(s,1.696,-2.119,v.turn!+.172)
    return
  }
  if(v.venue==='floes'&&v.motif==='landing') for(const k of signs)extra(s,v,'crew',k*3.41,-3.981,[0,0],'idle')
  const rookery=new Impressions(), penguin=bird(true)
  const creature=animal(v.motif==='morses'?'morse':'seal')
  for(let j=0;j<19;j++) {
    const x=sin(j*5)*16.419,z=cos(j*.638)*7.62+9.824
    if(Math.hypot(x,z)<5||Math.hypot(x+16,z-13.713)<4.61)continue
    const f=1.331+.576*sin(j*.47)
    rookery.add(creature,x,s.heightAt(x,z)+.172*f,z,j*.873,f)
    s.block(x,z,f*1.158,f*.986)
  }
  for(let i=0;i<52;i++) {
    const x=sin(7.4*i)*14.71,z=sin(4*i)*6.928+4.725
    if(Math.hypot(x,z)<3.25) continue
    rookery.add(penguin,x,s.heightAt(x,z),z,i*1.39,.625+.292*sin(i))
  }
  rookery.mount(s.fixed)
  if(v.motif==='seals'||v.motif==='morses') {
    const g=put(s.live,creature.clone(),.07,.292,-2.653,.488)
    g.scale.setScalar(1.994)
    s.block(0,-2.663,2.53,1.417)
    g.name='Rookery sentinel'
  }
}

export function coast(s:Stage,v:Visit) {
  const {venue,motif}=v, ice=v.horizon==='snow'||venue==='haven'
  const lava=venue==='lava'||venue==='grove'
  const forest=venue==='orchard'||venue==='copse'
  const plain=!forest&&venue!=='camp'&&venue!=='beach'
  terrain(s,ice?'snow':lava?'volcanic':plain?'shore':'turf',true)
  keyLight(s,ice?'Polar survey lantern':lava?'The miners’ lamp':'Lamp at the landing',false,lava)
  s.lightAt(2.6,1.615,-3.563,ice?0xb2e6ff:0xffd289,6.478,7)
  water(s,0,-.432,0,268,268)
  horizon(s,v,-.432,true)
  const stones=new Impressions(),rng=random(v.line)
  const boulder=outcrop(ice?'ice':lava?'basalt':'limestone')
  for(let i=0;i<83;i++) {
    const x=rng()*48-24,z=rng()*25-3
    if(Math.hypot(x,z)<8.476||Math.hypot(abs(x)-16,z-13.593)<4.13||Math.hypot(abs(x)-6.73,z-6.97)<3)continue
    const f=.725+rng()
    stones.add(boulder,x,s.heightAt(x,z)-.11,z,2*i,[f,(plain?3:.81)*rng()+.21,f])
    s.block(x,z,1.78*f,1.74*f)
  }
  if(lava||ice){
    for(let i=-8;i<=8;i++) stones.add(boulder,i*4.719,0,31,i,[8,8+rng()*18,7])
  }
  stones.mount(s.fixed)
  if(ice) {
    if(venue!=='haven') poles(s,v)
    else for(let j=-2;j<=2;j++)put(s.fixed,launch(),j*7.142,.143,-11+.79*sin(j),.072*j)
  }
  if(!plain) thicket(s,v)
  if(venue==='camp'||motif==='bread') supper(s,v)
  if(plain&&!ice) fieldwork(s,v)
  if(motif==='coconut'||motif==='sago') {
    const basket=form('Provisions gathered ashore',m=>{
      m.turn(rope,zero,[[0,.31],[.26,.456],[.294,.42],[.094,.284]],38)
      for(let i=0;i<9;i++)m.hoop(oak,[0,.027+i*.031,0],.326+.016*i,.009,36)
      for(let i=0;i<13;i++)m.bead(i%2?walnut:gilt,[.284*sin(i),.27+.139*cos(3.827*i),.28*cos(i)],[.121,.146,.114],17,10)
    })
    fixture(s,basket,0,0,motif==='sago'?-2.791:-2.122,0,1.069,.936)
  }
  if(lava||ice&&venue!=='haven'||!plain)put(s.fixed,nautilus(),0,-3.695,-28,.032)
  if(venue==='vanou'||venue==='tikopia')put(s.fixed,steamer(true),0,.864,-27,-.137)
  if(venue!=='summit'&&!forest&&venue!=='haven')fixture(s,launch(venue==='tikopia'),6.631,.216,-5.72,0,7.427,1.963)
  if(lava) {
    const wall=group(s.fixed,0,4,-23.261)
    box(wall,surface('slate'),18,4,.54,0,0,0)
    for(const k of signs) put(s.fixed,outcrop('basalt'),k*11,0,-19.691).scale.set(8.14,9.41,7.987)
    s.lightAt(0,3.77,-17.166,0x68d3ff,79,17)
  }
}
