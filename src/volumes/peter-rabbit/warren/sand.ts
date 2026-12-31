import { InstancedMesh, Object3D, SphereGeometry } from 'three'
import { paint } from '../../../furniture/finishes'
import { radial, sequence, tau } from '../../../furniture/workshop'
import { paint as stock, random } from '../../../world/workshop'
import { cutting } from '../crops'
import { at, ease, hold, mix, pulse, u, type Play } from '../play'
import type { Visit } from '../story'
import { birch, cane, carve, cream, leaf, madder, origin, working, type Home } from './bench'
import { local, place, socket, world, xyz, type Family } from './company'
import { creel } from './harvest'
import { pan, spoon, spoonGrip } from './service'

const { sin, cos, PI:pi } = Math
const tired=at(32,'tired'), flop=at(32,'flopped'), down=at(32,'down upon')
const soft=at(32,'soft sand'), shut=at(32,'shut'), eyes=at(32,'eyes.')
const busy=at(32,'busy'), wonder=at(32,'wondered'), done=at(32,'done')
const clothes=at(32,'clothes.'), second=at(32,'second'), jacket=at(32,'jacket')
const shoes=at(32,'pair of shoes'), lost=at(32,'lost in')

const cues: Play['cues']=[
  [32,'Peter bursts out of the passage on all fours; the last child in the doorway still has her creel.'],
  [tired,'The bounds shorten. His ears and whiskers stream back past his cheeks.'],
  [flop,'The front paws stop under him, but the hindquarters go on.'],
  [down,'His belly hits the floor; two little fans of sand leap up ahead of the paws.'],
  [soft,'The grit patters back down and the prints remain. The nearest sister checks her stride.'],
  [at(32,'rabbit-hole'),'The others steal to the mouth under the root. One ear listens for a scolding.'],
  [shut,'Peter lets his chin fall the last inch.'],
  [eyes,'The two lids meet and stay shut.'],
  [busy,'Mother catches a piece of turnip on the back of the spoon.'],
  [wonder,'The stirring stops. Her nose comes down and the spoon hangs in mid-air.'],
  [done,'She takes a half-step back for a better look. Her ears part.'],
  [clothes,'She measures the length of the bare back with the handle.'],
  [second,'She checks the pegs, looks back at the boy and gives a second, smaller shake.'],
  [jacket,'The spoon points to where the buttons ought to be.'],
  [shoes,'Down to one bare heel, then the other. A sister hides her own toes.'],
  [lost,'She sinks the spoon into the pan and bends over him; not one of them wakes him.'],
]

function scatter(h:Home) {
  const rand=random(3182), bits=sequence(128,i=>({
    side:i%2?1:-1, delay:.097*rand(), speed:.37+.67*rand(), r:.003+.009*rand()**2,
    along:.004+rand()*.189, angle:rand()*tau,
  }))
  const sand=new InstancedMesh(new SphereGeometry(1,8,5),stock(0xd99e62),bits.length)
  sand.receiveShadow=sand.castShadow=true
  sand.frustumCulled=false
  sand.name='Two fans of flying sand'
  h.s.live.add(sand)
  const grain=new Object3D()
  const prints=working(h,'Where the forepaws stopped',m=>{
    for(const k of [-1,1]) m.at([k*.117,0,.514],origin,()=>{
      m.bead(paint('satin',0xbc834b),origin,[.037,.004,.048],19,5)
      for(let i=-1;i<=1;++i) m.bead(cane,[.024*i,.001,.049],[.011,.006,.021],13,5)
      m.tube(cane,[[-.043,0,.004],[-.029,.004,.071],[0,.011,.079],[.046,.004,.061]],
        [.002,.008,.01,.003],7,14)
    })
  },[-.824,.002,-1.552])
  prints.rotation.y=1.051
  return (p:number)=>{
    const hit=u(p,down,32.245)
    sand.visible=prints.visible=hit>0
    prints.scale.setScalar(.11+.89*ease(hit,0,.27))
    bits.forEach((b,i)=>{
      const fly=ease(hit,b.delay,.64+b.speed*.322)
      const x=b.side*(.111+b.speed*fly*.407), z=.496+b.along+fly*.211*sin(b.angle)
      const y=.002+4*fly*(1-fly)*(.059+.137*b.speed)
      grain.position.set(-.824+x*cos(1.051)+z*sin(1.051),y,-1.552+z*cos(1.051)-x*sin(1.051))
      grain.rotation.set(b.angle+fly*5,fly*8,b.angle)
      grain.scale.set(b.r,b.r*.6,b.r*1.31)
      grain.updateMatrix()
      sand.setMatrixAt(i,grain.matrix)
    })
    sand.instanceMatrix.needsUpdate=true
  }
}

function firstCourse(h:Home) {
  const soup=working(h,'The tilted copper saucepan',m=>{
    pan(m)
    m.disc(paint('lacquer',0xf0b75f),[0,.163,0],.176,.012,44)
    radial(19,(a,i)=>{
      const r=.128+.021*sin(7*i)
      m.bead([milkRoot,leaf,madder][i%3],[r*sin(a),.171,r*cos(a)],
        [.019,.009,.013],11,5)
    })
  })
  const bail=socket(soup,'Left paw · the wooden bail',[0,.436,0])
  const spoonful=working(h,'The wooden stirring spoon',m=>spoon(m,birch))
  spoonful.scale.setScalar(1.3)
  const handle=socket(spoonful,'Right paw · the stirring spoon',spoonGrip)
  const piece=socket(spoonful,'One slice of turnip',[0,.001,0])
  carve(piece,m=>m.bead(cream,origin,[.022,.014,.033],15,7))
  return {soup,bail,spoonful,handle,piece}
}
const milkRoot=paint('satin',0xffedc2)

export function sand(h:Home,v:Visit,{peter,mother,girls}:Family):Play {
  const {s}=h
  s.view(-.742,1.731,-.03,-1.997,.735)
  s.follow(v.line,'Peter on the soft sand',peter.head,.18)
  s.hideaway(2.66,-11.05,-pi/2)
  const {soup,bail,spoonful,handle,piece}=firstCourse(h)
  const dust=scatter(h)
  const basket=working(h,'Last home from the blackberry lane',creel)
  basket.scale.setScalar(.653)
  for(let j=0;j<7;++j) {
    const berries=socket(basket,'A cluster from the lane',[.103*cos(j*5.3),.103,.091*sin(j*5.3)])
    cutting(berries,'bramble')
  }
  return {cues,sample(p,t) {
    // End on the exact patch marked out by the prints. His cheek does
    // not rise again, even at the end of the passage about his clothes.
    const run=1-(1-u(p,32,32.145))**1.474
    const land=ease(p,flop,32.153)
    place(peter, mix(-.16,-.824,run)-.482*sin(pi*run),mix(-4.604,-1.552,run),
      mix(-.341,1.051,ease(run,.35,1)))
    peter.pose({phase:t,coat:'bare',wet:.77,steps:3.314*run/peter.stride,hop:1-land,
      flat:land,crouch:1,ears:.87+.13*land,turn:-.074+.174*land,
      pitch:-.077+.24*ease(p,32.291,eyes),blink:ease(p,shut,eyes)})
    dust(p)
    const recoil=pulse(p,wonder,done,clothes)
    const bare=hold(p,32.501,32.566,32.964,33), peg=hold(p,32.66,32.707,second,jacket)
    const step=ease(p,wonder,32.583), tip=ease(p,jacket,shoes)
    const yaw=-.38-.54*step-.245*ease(p,shoes,lost)
    place(mother,.894+.101*recoil-.342*tip,-1.831-.128*step+.151*tip,yaw)
    const gaze=.13+.384*bare+.29*tip-.761*peg+.059*sin(t*4.1)*recoil
    const stir=1-hold(p,32.5,wonder,32.919,32.97), raise=hold(p,busy,32.508,32.541,done)
    const arc=t*5.1
    const inspect=hold(p,32.522,32.644,32.872,32.975)
    const lift=hold(p,busy,32.501,32.904,32.959)
    const swing=world(mother.root,[.102+.027*sin(t*2),.469+.036*raise-.102*inspect,.551-.03*recoil])
    soup.position.copy(swing)
    soup.rotation.set(.138+.157*recoil,yaw+.27,-.081+.09*recoil,'YXZ')
    spoonful.position.copy(world(soup,[-.034+.067*sin(arc)*stir,.139+.205*lift+.042*raise,
      .053+.018*cos(arc)*stir]))
    spoonful.position.lerp(world(mother.root,[-.164,.786-.208*tip,.611]),inspect)
    spoonful.rotation.set(.691+.665*inspect+.145*tip+.081*sin(t)*stir-.362*raise,yaw+.96-.81*inspect,
      .118*cos(t*5.1)*stir,'YXZ')
    piece.visible=p>=busy && p<done
    mother.pose({phase:t,coat:'apron',lean:.212+.37*bare-.142*recoil+.34*ease(p,lost,32.99),
      hop:.59*Math.max(pulse(p,wonder,32.56,32.583),pulse(p,jacket,32.812,shoes)),
      steps:(step*.161+tip*.354)/mother.stride,turn:-.081-.271*bare-1.003*peg+.052*sin(t*9)*recoil,
      pitch:gaze,ears:.251-.211*recoil+.315*tip,blink:pulse(p,second,32.742,32.757),
      gripL:local(mother,world(bail)),gripR:local(mother,world(handle))})
    girls.forEach((r,i)=>{
      const come=ease(p,32.057+.054*i,32.346+.047*i)
      // Leave a walking lane on the right, even while all three children
      // are between the two root jambs.
      const x=[-.598,-.149,.234][i], stop=hold(p,soft,32.318,32.419,32.532)
      const listen=pulse(p,32.542+.031*i,32.69+.025*i,32.864+.027*i)
      place(r,x+.034*sin(t*4)*stop,-7.966-.413*i+come*(4.496-.102*i),-.132-.152*i+.223*listen)
      const peep=i===2 ? pulse(p,shoes,32.864,lost) : 0
      r.pose({phase:t,coat:'bare',steps:come*(4.496-.102*i)/r.stride,hop:sin(come*pi),
        turn:-.077+.519*listen,pitch:.342*come-.331*listen+.32*peep,lean:.278*stop+.357*peep,
        ears:.29*come+.38*peep,reachL:i===2?.241:0,
        gripR:i===2?[-.181,.461,.243]:undefined})
    })
    basket.rotation.set(.004,.07,.059*sin(12*t)*pulse(p,32.18,32.302,32.49))
    basket.position.copy(world(girls[2].right)).sub(xyz(0,.421*.653,0).applyQuaternion(basket.quaternion))
  }}
}
