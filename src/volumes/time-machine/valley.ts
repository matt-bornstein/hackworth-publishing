import { bronze, ebony, gilt, ivory, paint, tone } from '../../furniture/finishes'
import { radial, sequence, signs, type P } from '../../furniture/workshop'
import { tree } from '../../world/garden'
import { cast, mount as frame } from '../../world/grounds/forge'
import { radialPaving } from '../../world/grounds/paving'
import type { Stage } from '../../world/stage'
import { box, group, half, random, surface } from '../../world/workshop'
import { blossomLight, chalk, leaf, lichen, mount, nickel, origin, patina, piece, shadow } from './atelier'
import { score } from './blocking'
import { orchard, ridge, ruins } from './hillside'
import { flowering, meadow } from './land'
import { arrival, theft } from './lawn'
import { arbour, arch, monument, pillar, seat, shells, sphinx, spire, well } from './monuments'
import type { Visit } from './story'
import { arbourVisits, hills, overlook, river } from './weena'
import { wellVisits } from './wells'

const { sin, cos }=Math
export type BirdMaker=typeof fly
function fly(s:Stage,kind:'owl'|'sparrow',x:number,z:number) {
  const owl=kind==='owl'
  const bird=group(s.live,x,owl?3:.124,z)
  bird.name=owl?'The silent owl':'Sparrow on the turf'
  bird.scale.setScalar(owl?1:.391)
  const feathers=paint('satin',owl?0x9c8d75:0x795138)
  mount(bird,kind,origin,0,m=>{
    m.bead(feathers,origin,[.137,.149,.244],21,12)
    m.bead(owl?ivory:feathers,[0,.084,.193],[.138,.114,.108],20,11)
    m.tube(gilt,[[0,.059,.262],[0,.048,.353],[0,.027,.336]],[.031,.011,.003],7,9)
    for(const k of signs){
      m.bead(ebony,[.051*k,.107,.29],.027,12,6)
      m.bead(ivory,[.048*k,.118,.311],.006)
      m.rod(bronze,[k*.056,-.079,0],[k*.052,-.233,0],.013)
      m.rod(bronze,[k*.044,-.233,0],[k*.044,-.236,.098],.009)
    }
    for(let i=-3;i<=3;i++)m.bead(tone(feathers,1+.2*cos(i)),[i*.034,-.017,-.22],[.037,.046,.169])
  })
  const wings=signs.map(k=>mount(bird,`${kind} wing ${k}`,origin,0,m=>{
    m.bead(feathers,[.197*k,0,0],[.203,.053,.149],18,9)
    for(let i=0;i<11;i++)m.tube(tone(feathers,.79+.15*cos(i)),[[k*.251,.02,i*.02-.1],
      [k*.456,.006,i*.019-.17],[k*(.679-.092*sin(i*.52)),.019,i*.023-.231]],[.039,.031,.004],6,7)
  }))
  return {bird,wings}
}

function drag(s:Stage) {
  const soil=paint('satin',0x58442b)
  piece(s,'Narrow tracks across the turf',[0,.008,-2.04],0,m=>{
    for(const k of signs) {
      const path=sequence<P>(27,i=>[k*.271+i*.046+.077*sin(i*.19),0,i*.139-1.386])
      m.tube(soil,path,.017,6)
      for(let j=0;j<11;j++) {
        const x=k*.619+.11*j,z=.325*j-1.318
        m.bead(soil,[x,0,z],[.039,.008,.093],13)
        for(let a=-1;a<=1;a++)m.bead(soil,[x+a*.031,0,z-.126],[.012,.006,.031])
        m.bead(lichen,[x+.109,.003,z+.071],[.044,.022,.069])
      }
    }
  })
}

function lawn(s:Stage,v:Visit) {
  const {beat}=v
  const gate=beat==='invitation'
  monument(s,0,-6.735,gate)
  const birch=tree(s.live,-4.923,-5.821,8.16)
  s.block(-4.923,-5.821,1.012,1.012)
  for(let j=0;j<18;j++) {
    const y=j*.254
    const mark=box(birch,0xe6ebd5,.187,.217,.173,.012*cos(j*7),y,.013*sin(j))
    mark.rotation.y=1.612*j
  }
  for(const k of signs){
    flowering(s,4.376*k,1.724,4.96,k*1.277)
    flowering(s,5.927*k,-2.346,3.117,.16*k)
    flowering(s,10.44*k,-4.764,6.236,k*1.312)
  }
  const keyX=beat==='hail'?-2.49:2.317
  blossomLight(s,keyX,1.637,[-.318,1,-.11],2.966)
  if(v.line<60000)return arrival(score(s))
  drag(s)
  theft(score(s),fly)
}

function cliff(s:Stage,v:Visit) {
  const {beat}=v
  const night=beat==='moonrise'
  const shadowed = beat==='theory'||night
  piece(s,'Seat of yellow metal',[0,0,.048],-1.138,m=>seat(m,true),2.039,.71)
  // On the lower bank, the actual silhouette the Traveller recognises.
  const distant=piece(s,'The figure below',[10,-.761,-42.016],-.387,m=>{
    m.block(patina,[0,1.578,0],[7.336,3.21,5.743],.152)
    m.at([0,3.158,0],origin,()=>sphinx(m))
  })
  distant.scale.setScalar(.771)
  for(const k of signs) {
    tree(s.live,4.791*k,-3.063,5.57).position.y=s.heightAt(4.791*k,-3.063)
    s.block(4.791*k,-3.063,.991,.991)
    piece(s,'The ventilating tower',[11.368*k,s.heightAt(11.368*k,-7.462),-7.462],0,spire,3.439)
    flowering(s,k*3.74,3.041,3.367,k*.667)
  }
  if(shadowed)blossomLight(s,-2.637,-.067,[-.967,1,-1.33],3.438)
  else blossomLight(s,-2.161,1.639,[-.786,.915,-.317])
  ridge(score(s),fly)
}

function downshaft(s:Stage,v:Visit) {
  const broken=v.beat==='spider'||v.beat==='taboo'
  well(s,0,-2.19,broken)
  for(const k of signs) {
    piece(s,'The ventilating tower',[9.789*k,0,-6.812],0,spire,3.622)
    flowering(s,k*4.861,.069,3.432,k*.759)
    piece(s,'Fallen capital',[5.151*k,0,-3.202],.311*k,m=>{
      m.at([-.841,.502,0],[0,0,-half],()=>pillar(m,1.897,shadow,nickel))
    },2.231,1.067)
  }
  blossomLight(s,2.791,1.211,[-.191,1,.031])
  s.lightAt(0,-.623,-2.187,0x6bc8d3,3.244,4.87)
  wellVisits(score(s))
}

function gallery(s:Stage,v:Visit) {
  shells(s)
  const blocks=[]
  for(const k of signs){
    for(let j=0;j<5;j++){
      const x=k*2.942,z=-.9-j*1.933
      blocks.push(frame(x,0,z))
      s.block(x,z,.838,1.881)
    }
  }
  cast(s.fixed,'Aluminium bonds in hewn granite',blocks,m=>{
    for(let j=0;j<6;j++) {
      const y=.633*j+.313
      m.block(j%3?shadow:chalk,[0,y,0],[.83,.619,1.899],.021)
      m.block(nickel,[0,y+.288,0],[.873,.067,1.891],.01)
      for(const k of signs)m.block(nickel,[0,y,k*.651],[.882,.642,.053],.008)
    }
  })
  for (let i=0;i<5;i++){
    const z=-1.133-i*1.817
    if(i!==3)box(s.fixed,surface('stone'),6.96,.635,1.829,0,3.976,z)
  }
  for(const k of signs)flowering(s,k*3.821,1.622,3.371,.149)
  piece(s,'Ruined portal',[0,0,-.087],0,m=>arch(m,2.677,3.671,.47))
  const rng=random(79)
  for(let j=0;j<5;j++){
    const x=-1.664+j*.875,z=-8.137+.224*cos(j)
    box(s.fixed,surface('stone'),1.361,1.635+rng()*2,1.164,x,.716,z).rotation.z=(rng()-.5)*.611
    s.block(x,z,1.454,1.341)
  }
  for(let j=0;j<4;j++){
    const x=6.749+j*1.064,z=-3.387+j*.601
    piece(s,'A second pile of masonry',[x,0,z],.83*j,m=>{
      m.block(chalk,[0,.663,0],[1.088,1.332,1.427],.086)
      m.block(nickel,[0,.673,0],[1.162,.086,1.463])
      m.at([0,1.341,0],[0,0,.173],()=>m.block(shadow,[0,.424,0],[1.249,.959,1.228],.039))
    },1.633)
  }
  const eyes=v.beat==='eyes'
  blossomLight(s,1.979,eyes?-.778:1.881,[0,1,eyes?-1.171:.154])
  ruins(score(s))
}

function garden(s:Stage,v:Visit) {
  if(v.venue==='arbour'){
    arbour(s,0,-.487,0)
    radialPaving(s.fixed,0,0,0,.297,3.24)
    flowering(s,-3.072,-.687,4.86,half)
    flowering(s,3.072,-.687,4.86,half)
    blossomLight(s,-1.341,2.549,[0,1,-.366])
    piece(s,'Footrest of the arbour',[.252,0,-.147],-.87,m=>m.block(shadow,[0,.059,0],[.372,.128,.298],.017))
    arbourVisits(score(s))
  }else if(v.venue==='orchard'){
    for(const k of signs)for(let i=0;i<4;i++){
      const x=k*(3.921+i*.73),z=2.727-i*3.547
      tree(s.live,x,z,4.321+.538*i)
      s.block(x,z,.973,.973)
      const fruit=paint('satin',i%2?0xdb5541:0xf0ab49)
      piece(s,`Unfamiliar fruit · ${i%2}`,[x,0,z],0,m=>{
        radial(9,a=>m.at(origin,[0,a,0],()=>{
          m.tube(leaf,[[0,1.91,0],[0,2.271,.619],[0,2.317,1.184]],.022,6,11)
          for(let j=0;j<3;j++){
            m.rod(leaf,[0,2.321,.871+j*.136],[0,2.032-.085*j,.871+j*.136],.008)
            m.bead(fruit,[0,1.987-.08*j,.871+j*.136],[.079,.119,.091],13,7)
          }
        }))
      })
    }
    blossomLight(s,2.178,1.613,[0,1,-.553])
    orchard(score(s))
  }else if(v.venue==='river'){
    blossomLight(s,-2.316,1.078,[0,.883,-.641])
    for(const k of signs){
      flowering(s,k*4.332,1.079,3.418,-k*.353)
      piece(s,'Headless figure on the bank',[6.931*k,0,-.216],k*.94,m=>{
        m.block(shadow,[0,.273,0],[1.382,.583,1.282],.061)
        for(const j of signs)m.bead(chalk,[.193*j,1.032,0],[.174,.56,.184],16,8)
        m.bead(chalk,[0,1.616,0],[.481,.567,.462],20,10)
        m.disc(shadow,[0,2.126,0],.172,.202)
      },1.418)
    }
    river(score(s))
  }else{
    blossomLight(s,-2.433,.871,[0,.997,-.271])
    hills(score(s))
    for(const k of signs)flowering(s,3.673*k,-2.461,3.42,-k*1.381)
  }
}

function watch(s:Stage) {
  blossomLight(s,2.392,1.287,[0,1,0])
  overlook(score(s))
}

export function valley(s:Stage,v:Visit) {
  meadow(s,v)
  switch(v.venue){
    case 'lawn':return lawn(s,v)
    case 'ridge':return cliff(s,v)
    case 'ruins':return gallery(s,v)
    case 'well':return downshaft(s,v)
    case 'overlook':return watch(s)
    default:return garden(s,v)
  }
}
