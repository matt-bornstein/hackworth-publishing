import type { Rabbit, RabbitPose } from '../../../cast/peter-rabbit/rabbits'
import { girth } from '../../../cast/peter-rabbit/rabbits/body'
import { studies } from '../../../cast/peter-rabbit/rabbits/studies'
import { tone } from '../../../furniture/finishes'
import { pi, radial, sequence, type P } from '../../../furniture/workshop'
import { bow } from '../../../world/interiors/collections/shop'
import { cutting } from '../crops'
import { at, ease, hold, mix, pulse, u, type Play } from '../play'
import type { Visit } from '../story'
import type { bed } from './bed'
import { cane, carve, cornflower, cream, furnish, half, milk, origin, poppy, rose,
  working, type Home } from './bench'
import { grip, local, place, socket, world, xyz, type Family } from './company'
import { berryBasket, morsel } from './harvest'
import { basin, pitcher, spoon, spoonGrip } from './service'
import { bedside } from './tea'

const { sin, cos }=Math
const z=10.557, surface=.308
const flopsy=at(36,'Flopsy'), mopsy=at(36,'Mopsy'), cotton=at(36,'Cotton-tail')
const share=at(36,'had'), bread=at(36,'bread'), drink=at(36,'milk')
const berries=at(36,'blackberries'), finish=at(36,'for supper'), last=at(36,'supper.')

const cues:Play['cues']=[
  [36,'Back on the sand, the big white bowl and the three sisters. Mother sits up with Peter in the next passage.'],
  [flopsy,'Flopsy folds down an ear, sets her paw on the near rim and watches a piece of bread float by.'],
  [mopsy,'Mopsy pushes the silver spoon under it and sends a ring of milk across the bowl.'],
  [cotton,'Cotton-tail leans over and takes the softened crust on the other side.'],
  [share,'She lifts it clear, and shakes off a drop.'],
  [bread,'One bite, another, then a crumb falls back into the milk.'],
  [drink,'Mopsy drinks from the far side of her spoon. Flopsy sees the last little stalk by the basket handle.'],
  [berries,'Flopsy picks the cluster out from between the leaves and turns the blackest fruit uppermost.'],
  [finish,'The last berry touches her lips. Cotton-tail reaches for a floating crumb.'],
  [last,'The spoon goes back into the milk. Flopsy licks the purple stain off her paw.'],
]

/** Bibs of differently edged cambric like the three at the big basin in
 * plate 58. Cut each over the actual chest, then tie to the same spine
 * so the little gathers below the chin travel with a lean. */
function bib(r: Rabbit,i:number) {
  const study=studies[(['Flopsy','Mopsy','Cotton-tail'] as const)[i]]
  const spine=r.spine
  const trim=[poppy,cornflower,rose][i]
  const g=socket(spine,`${r.root.name} · supper bib`,spine.position.clone().negate().toArray())
  carve(g,m=>{
    const edge=(u:number,v:number):P=>{
      const t=2*u-1, y=mix(.413+.113*t**4,.721-.018*cos(2*t),v)
      const w=.023+.007*cos(11*t+4*v)+.016*(1-v)
      return girth(study,t*(.911-.132*v),y,w).toArray()
    }
    m.patch(cream,44,25,(u,v)=>[...edge(u,v),.91+.11*v,.271*u,.297*v])
    for(const k of [0,.043,1]) m.tube(k===0?trim:cream,sequence(47,j=>edge(j/46,k)),.003,6)
    for(const k of [0,1]) m.tube(trim,sequence(27,j=>edge(k,j/26)),.0026)
    m.tube(cream,sequence<P>(56,j=>girth(study,pi*j/28,.7,.024).toArray()),.006,7,0,true)
    m.at(girth(study,pi,.7,.028).toArray(),[0,pi,0],()=>bow(m,origin,.052,trim))
  })
}

function dishes(h: Home) {
  const bowl=furnish(h,'Bread and milk · the big sharing bowl',0,z,0,.662,.662,m=>{
    basin(m,origin,.329,.348)
    m.disc(milk,[0,surface-.003,0],.298,.006,58)
    radial(4,(a,i)=>m.at([.139*sin(a),.304,.134*cos(a)],[0,.36*i,.167],()=>morsel(m)))
    for(let j=0;j<24;++j) m.bead(cream,[.283*sin(6*j),surface,.283*cos(6*j)],.004+.004*cos(j)**2)
  })
  furnish(h,'Milk jug · the pink handle',.414,z+.378,-.906,.361,.308,m=>pitcher(m,origin))
  const basket=h.place('Blackberries and a fallen leaf',[-.504,0,z+.487],.327,.49,.429)
  berryBasket(h,basket)
  const crust=working(h,'Cotton-tail · the last crust',morsel)
  socket(crust,'Crust · the soft corner',[0,.035,0])
  const silver=working(h,'Mopsy · the little spoon',m=>spoon(m))
  silver.scale.setScalar(.821)
  socket(silver,'Silver · the sipping edge',[0,-.001,.056])
  const handle=socket(silver,'Silver · chisel handle',spoonGrip)
  const sip=socket(silver,'Milk in the spoon',[0,-.006,0])
  carve(sip,m=>m.bead(milk,origin,[.033,.007,.049],17,7))
  const fruit=cutting(h.s.live,'bramble')
  socket(fruit,'The darkest berry',[0,.124,-.012])
  const crumb=working(h,'The falling crumb',m=>m.bead(cane,origin,[.009,.008,.012],13,5))
  const ripple=working(h,'Two rings in the bread and milk',m=>{
    for(const r of [.062,.083]) m.hoop(tone(milk,.79),origin,r,.0023,42,6)
  })
  return {bowl,crust,silver,handle,sip,fruit,crumb,ripple}
}

type Meal=ReturnType<typeof dishes>

function cottonTail(r:Rabbit,t:number,p:number,meal:Meal) {
  const reach=ease(p,cotton,36.362)
  const lift=ease(p,36.373,bread), nibble=ease(p,bread,36.565), lick=ease(p,36.546,36.741)
  const peep=pulse(p,berries,finish,37)
  const reachCrumb=hold(p,36.791,36.958,36.988,37.054)
  place(r,.502,z-.246,-1.088)
  const pose:RabbitPose={phase:t,coat:'bare',lean:.233+.351*(reach-lift)+.246*peep+.21*reachCrumb,
    turn:-.121-.208*peep,pitch:.371-.133*lift+.144*peep,ears:.157+.372*reach-.314*lift,
    chew:hold(p,36.461,bread,36.585,36.669),blink:pulse(p,36.45,36.502,36.55)}
  r.pose(pose)
  const {crust,crumb}=meal
  const from=xyz(.224,.333,z-.035)
  const size=1-.97*nibble
  crust.visible=nibble<1
  crust.rotation.set(-.45*lift,-1.088,.078*cos(t*4)*lift,'YXZ')
  crust.scale.setScalar(size)
  const corner=xyz(0,.035*size,0).applyQuaternion(crust.quaternion)
  const mouth=world(r.mouth).sub(corner)
  crust.position.lerpVectors(from,mouth,lift)
  crust.position.y+=.093*sin(pi*lift)
  const gripAt=crust.position.clone().sub(corner)
  const fall=u(p,36.542,36.638)
  crumb.position.lerpVectors(world(r.mouth),xyz(.199,surface+.005,z-.089),fall)
  crumb.position.y+=.118*sin(pi*fall)
  crumb.visible=p>=36.542
  const rim=world(meal.bowl,[.273,.353,-.181])
  const grasp=grip(r,[.121,.441,.192],gripAt,reach*(1-lick))
  r.pose({...pose,gripL:grip(r,grasp,crumb.position,reachCrumb),gripR:local(r,rim)})
}

function mopsysSpoon(r:Rabbit,t:number,p:number,meal:Meal) {
  const scoop=hold(p,mopsy,cotton,36.327,share), sip=hold(p,36.416,36.583,36.656,36.904)
  const swallow=ease(p,drink,36.67)
  const tilt=hold(p,drink,36.629,36.647,36.714)
  place(r,-.059,z-.562,.144)
  const pose:RabbitPose={phase:t,coat:'bare',lean:.471+.17*scoop-.29*sip,
    pitch:.329-.167*sip-.184*tilt,turn:-.174+.211*scoop+.135*swallow,ears:.244*scoop+.094*sip,
    chew:hold(p,36.561,drink,36.65,36.734), blink:pulse(p,36.603,36.626,36.656)}
  r.pose(pose)
  const {silver,handle,ripple}=meal
  const toward=world(r.mouth)
  silver.rotation.set(mix(.373,.084,sip)+.377*tilt,mix(.226,2.313,sip),0,'YXZ')
  const edge=xyz(0,-.001,.056).multiply(silver.scale).applyQuaternion(silver.quaternion)
  silver.position.lerpVectors(xyz(-.077-.047*scoop,.329-.029*scoop,z-.193+.042*scoop),toward.sub(edge),sip)
  silver.position.y+=.111*sin(pi*sip)
  meal.sip.scale.setScalar(.001+.999*hold(p,36.242,36.334,drink,36.652))
  r.pose({...pose,gripR:local(r,world(handle)),gripL:local(r,world(meal.bowl,[.104,.351,-.306]))})
  const second=p>36.526
  const wave=second?u(p,36.638,36.873):u(p,36.204,36.471)
  ripple.position.copy(second?xyz(.192,surface+.0004,z-.095):xyz(-.129,surface+.0004,z-.125))
  ripple.scale.set(.03+.95*wave,Math.max(.01,sin(pi*wave)),.03+.95*wave)
  ripple.visible=wave>0 && wave<1
}

function flopsysBerries(r:Rabbit,t:number,p:number,meal:Meal) {
  const sniff=pulse(p,flopsy,36.163,36.284)
  const pick=hold(p,36.554,36.685,berries,36.866)
  const reach=hold(p,36.548,36.677,36.938,37.066)
  const lift=ease(p,berries,36.839), chew=ease(p,36.863,36.957)
  place(r,-.548,z+.032,1.616-.426*pick)
  const pose:RabbitPose={phase:t,coat:'bare',lean:.239+.277*sniff+.391*pick,
    pitch:.401+.076*sniff+.149*pick-.29*lift,turn:.123*sniff-.562*pick-.127*lift,
    ears:.167+.608*sniff+.246*chew,blink:pulse(p,36.849,36.907,36.936),
    chew:hold(p,36.816,36.855,36.952,36.995)}
  r.pose(pose)
  const {fruit}=meal
  const size=.811*(1-.978*chew)
  fruit.visible=chew<1
  fruit.scale.setScalar(size)
  fruit.rotation.set(-.533*lift,1.646-.115*lift,.141*pick*lift,'YXZ')
  const tip=xyz(0,.124,-.012).multiplyScalar(size).applyQuaternion(fruit.quaternion)
  fruit.position.lerpVectors(xyz(-.407,.231,z+.334),world(r.mouth).sub(tip),lift)
  fruit.position.y+=.157*sin(pi*lift)
  const rim=world(meal.bowl,[-.287,.355,-.143])
  r.pose({...pose,gripL:grip(r,[.128,.456,.199],rim,ease(p,flopsy,mopsy)),
    gripR:grip(r,[-.14,.451,.167],fruit.position,reach)})
}

export function supper(h:Home,v:Visit,b:Family,cover:ReturnType<typeof bed>):Play {
  const {s}=h
  s.view(.046,z+2.391,.01,z-.076,.558)
  s.follow(v.line,'Flopsy, Mopsy and Cotton-tail',b.girls[1].head,.15)
  s.hideaway(-14.837,-.385,half)
  const meal=dishes(h)
  const quiet=bedside(h,b,cover)
  b.girls.forEach(bib)
  return {cues,sample(p,t) {
    quiet(p,t)
    cottonTail(b.girls[2],t,p,meal)
    mopsysSpoon(b.girls[1],t,p,meal)
    flopsysBerries(b.girls[0],t,p,meal)
  }}
}
