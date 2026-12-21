import { ease, hold, peak, turn, vec } from '../direction'
import { prop } from '../props'
import { loose } from './cloak'
import {
  atBay, bow, boys, crow, eyes, hands, hidden, rush, sheathe, west, type Deck,
} from './company'
import { hiddenArms, type Rack } from './rack'

export function weapons(c: Deck) {
  const rapier=prop(c.d.s,'rapier')
  rapier.name='Rio · the captain’s rapier'
  const cutlasses=hands.map(k=>{
    const blade=prop(c.d.s,'cutlass')
    blade.name=`Cutlass · ${k}`
    return blade
  })
  return {rapier,cutlasses}
}

export function jonah(c: Deck, rack: Rack) {
  const {d,peter,wendy,hook,child,men,knife}=c
  const {rapier,cutlasses}=weapons(c)
  const {noodler,cookson,giant,mullins,smee}=men
  const cloth=loose(d.s)
  peter.look('peter')
  d.s.view(2.74,.11,-.14,2.75,1.44)
  d.follow(hook,peter)
  d.cue(58,'A second of terrible relief, as if the voice had spared them a fight.')
  const gone=d.word(58,'lay slain','Smee looks at the empty space where the boys stood.')
  const fear=d.word(58,'panic-stricken','Hands go to hilts. The tallest man all but steps on Cookson.')
  const hearten=d.word(58,'hearten','The captain tries to put one hand on each of two shoulders.')
  const teeth=d.word(58,'fangs','Bare teeth instead of an answer. Withdraw both arms.')
  const stare=d.word(58,'eyes off','Do not turn to check the door; stay with the nearest pair of eyes.')
  const leap=d.word(58,'leap at him','The men shift on the balls of their feet. Hook listens to the boards.')
  const court=d.word(59,'cajole','Open the good hand. The claw is still held like a weapon.')
  const strike=d.word(59,'strike','A quick change of balance to the front foot, no blow.')
  const idea=d.word(59,'thought it out','Show them that the good hand is empty.')
  const name=d.word(59,'Jonah','Place the two syllables very deliberately in the gap between them.')
  const snarl=d.word(60,'snarled','All eyes on the iron; one of the crew dares to point at it.')
  const accuse=d.word(60,'a hook','Hide the claw behind the skirts of his long coat.')
  const girl=d.word(61,'the girl','Only now dare to look over their heads towards the mast.')
  const unlucky=d.word(61,'Never was luck','Make it an old maxim, almost a lesson in seamanship.')
  const right=d.word(61,'right the ship','Indicate the water with one graceful turn of the wrist.')
  const flint=d.word(62,'Flint’s','An exchange of looks between the bo’sun and Noodler.')
  const tryIt=d.word(62,'trying','A grudging nod. Leave the way to the mast open.')
  const fling=d.word(63,'Fling the girl','Give the order from well behind their shoulders.')
  const run=d.word(63,'made a rush','Mullins runs straight at the small figure. The others spread either side.')
  const figure=d.word(63,'figure','Stop close enough for the wool to stir in the draught.')
  const missy=d.word(64,'missy','Bend low and reach for the clasp without quite seeing the face.')
  const one=d.word(65,'one','Answer from under the fold. Do not lift the head yet.')
  const who=d.word(66,'Who’s that','A pause of genuine curiosity. Mullins almost smiles.')
  const avenger=d.word(67,'avenger','Bring the face into the light; pull the two bosses apart.')
  const release=d.word(67,'flung off','The mantle leaves Peter’s shoulders in one great upward sweep.')
  const knew=d.word(67,'all knew','The foremost ranks recoil into the men behind.')
  const cabin=d.word(67,'in the cabin','The captain alone looks the length of the deck towards the door.')
  const first=d.word(67,'essayed','Begin to form a word. Let the breath out before a consonant.')
  const second=d.word(67,'twice he failed','Try again. The mouth closes with no sound.')
  const breakAt=d.word(67,'heart broke','The head falls a little sideways; the good arm is heavy.')
  const off=d.phase(release)
  const lastCall=d.phase(d.at(57,'crowed'))

  d.block((p,t)=>{
    const composure=hold(p,leap,court,strike,name)
    const danger=hold(p,hearten,teeth,stare,leap)
    const calm=hold(p,accuse,girl,right,tryIt)
    const loss=ease(p,second,breakAt)
    const attempt=peak(t,d.phase(first)-.33,d.phase(first)+.11,d.phase(first)+.65)
      +.67*peak(t,d.phase(second)-.31,d.phase(second)+.15,d.phase(second)+.71)
    hook.route(p,[58,-.24,3.57,bow],[fear,-.28,3.24,-2.87],[hearten,-.11,2.21,bow],
      [teeth,-.11,2.21,bow],[stare,-.31,2.9,-2.81],[strike,-.25,2.67,-2.94],
      [idea,-.25,2.79,2.93],[girl,-.25,2.79,bow],[right,-.28,2.88,2.69],
      [fling,-.28,2.88,bow],[figure,-.46,1.14,-3.11],[one,-.46,.65,3.06],
      [knew,-.49,.58,3.01],[cabin,-.53,.64,1.03],[first,-.55,.67,2.96],[breakAt,-.6,.82,2.99])
    hook.pose('brace',.57*danger+.41*peak(p,court,strike,idea))
    hook.mood.lids=.34*calm+.31*loss
    hook.mood.jaw=.31*danger+.49*attempt
    hook.mood.grief=.74*loss
    hook.mood.nod=.16*calm+.28*loss-.148*attempt
    hook.mood.smile=.54*composure+.29*calm
    hook.mood.brow=.58*danger+.61*attempt-.36*peak(p,strike,idea,name)
    hook.mood.tilt=-.063*calm+.18*loss
    hook.mood.bend=.21*peak(p,fear,hearten,teeth)+.12*composure+.17*loss
    hook.mood.twist=-.22*peak(p,snarl,accuse,girl)
    hook.mood.flush=.26*danger+.31*peak(p,tryIt,fling,figure)
    eyes(d,hook,t,giant,[gone,smee],[hearten,giant],[teeth,mullins],[stare,giant],[court,cookson],
      [strike,mullins],[idea,giant],[snarl,cookson],[girl,peter],[right,smee],[tryIt,noodler],
      [fling,mullins],[figure,peter],[cabin,vec(.16,1.62,7.63)],[first,peter])

    for (const [i,k] of hands.entries()) {
      const a=men[k], [x,z]=atBay[k], [rx,rz]=rush[k]
      const push=hold(t,d.phase(teeth)+.062*i,d.phase(leap)+.074*i,d.phase(name),d.phase(girl))
      const step=peak(t,d.phase(leap)-.48+i*.041,d.phase(leap)+.15+i*.041,d.phase(leap)+1.07+i*.041)
      const scared=peak(t,d.phase(fear)-.57+.052*i,d.phase(fear)+.06+.052*i,d.phase(hearten))
      const recoil=peak(t,off+i*.024,off+.29+i*.024,off+1.16+i*.024)
      const jeer=k==='mullins' ? hold(p,figure,missy,who,avenger) : 0
      const stagger=(k==='mullins'?0:i+1)*.008
      a.route(p,[58,x,z,turn(-2.74,2.74,i/7)],[fear,x,z,[-.12,2.9]],
        [hearten,x*.86,z+.22,[-.11,2.21]],[leap,x*.87,z+.22,[-.21,2.9]],
        [girl,x,z,[-.25,2.77]],[flint,x,z,[0,-3.08]],[run+stagger,x,z,[0,-3.08]],
        ...(k==='sailor2' ? [[run+.69*(figure-run),-2.48,-.58,bow]] as const : []),
        [figure+stagger,rx,rz,[0,-3.08]])
      a.pivot.position.z+=.18*step+.24*recoil
      a.pose('brace',.71*scared+.28*step+.83*recoil)
      a.mood.grief=.58*scared+.37*recoil
      a.mood.jaw=.31*scared+.27*push+.47*recoil
      a.mood.nod=-.071*push-.13*jeer
      a.mood.brow=-.71*push+.51*recoil
      a.mood.tilt=.13*calm*(i%2?-1:1)
      a.mood.lean=(i%2?1:-1)*(.13*scared+.18*recoil)
      a.mood.bend=.17*push+.13*step+.38*jeer-.24*recoil
      a.mood.smile=.56*jeer
      const glance=k==='smee'?noodler:k==='noodler'?smee:hook
      eyes(d,a,t,k==='smee'?vec(2.4,1.06,1.61):hook,[fear,hook],
        [snarl,hook.local(-.28,1.2,.23)],[girl,peter],[flint,glance],[fling,peter])
    }
    smee.mood.nod+=.19*peak(p,flint,tryIt,fling)
    noodler.mood.shake=.11*peak(p,flint,tryIt,fling)

    if (p>=release) peter.wear('peter')
    peter.place(0,-3.08,0)
    const draw=hold(p,who,avenger,release,knew)
    const throwAt=peak(t,off-.27,off+.11,off+.63)
    peter.mood.nod=.48*hold(p,58,gone,who,avenger)-.16*draw
    peter.mood.tilt=-.11*peak(p,missy,one,who)
    peter.mood.smile=.26*peak(p,missy,one,who)+.5*d.u(p,release,knew)
    peter.mood.brow=-.36*draw
    peter.mood.twist=.45*throwAt
    peter.mood.wind=.83*throwAt
    peter.mood.bend=-.16*draw
    crow(peter,t-lastCall)
    eyes(d,peter,t,vec(0,.47,-2.03),[one,mullins],[release,hook])
    wendy.place(1.72,-3.55,west)
    wendy.watch(peter)
    wendy.mood.tears=.69
    wendy.mood.brow=.63*peak(p,run,missy,one)
    wendy.mood.jaw=.24*peak(p,one,who,avenger)
    for (const [i,k] of boys.entries()) {
      const a=child[k], [x,z,y]=hidden[k]
      const launch=ease(t,off+i*.046,d.phase(knew)+.31+i*.06)
      a.place(x,z,[0,-2.9],y+.077*launch,.23+.29*launch,-.13*Math.sign(x))
      a.fly(1,.19+.27*launch)
      a.watch(peter)
      a.mood.tilt=.17*peak(p,fling,figure,missy)
      a.mood.smile=.43*launch
    }
  })
  d.contact((p,t)=>{
    const ask=peak(p,fear,hearten,teeth)
    hook.hand('left',mullins.at('armL',.013,.046,.019),ask,.17)
    hook.hand('right',giant.at('armR',.04,.116,.09),ask)
    hook.hand('left',hook.local(.35,1.21,.43),hold(p,leap,court,idea,name),.07,.04,vec(0,1,0))
    hook.hand('right',hook.local(-.36,.86,-.27),peak(p,snarl,accuse,girl))
    hook.hand('left',hook.local(.21,1.47,.52),peak(p,accuse,girl,unlucky),.84,.012)
    hook.hand('left',hook.local(.64,1.11,.22),peak(p,unlucky,right,flint),.14)
    hook.hand('right',hook.local(-.31,1.68,.46),peak(p,tryIt,fling,run))
    cookson.hand('right',cookson.local(-.34,1.16,.51),peak(p,name,snarl,accuse),.92,.009)
    mullins.hand('right',peter.at('neck',.064,-.053,.182),hold(p,figure,missy,one,who),.21,.13)
    const take=hold(t,d.phase(who),d.phase(avenger),off+.06,off+.57)
    const toss=ease(t,off-.39,off+.18)
    const grip=peter.hand('left',peter.at('neck',.019,-.063,.149)
      .lerp(peter.local(.59,1.71,.157),toss),take,.42)
    cloth.fling(grip,t-off)
    sheathe(knife,peter)
    sheathe(rack.swords.peter,peter,1)
    sheathe(rapier,hook)
    hiddenArms(c,rack,t)
    for (const [i,k] of hands.entries()) {
      const a=men[k], steel=cutlasses[i]
      sheathe(steel,a,1)
      a.hand('right',steel.position,hold(p,gone,fear,teeth,stare),.61)
    }
    // His arms are free, but he does not lose the shock in his face.
    hook.hand('left',hook.at('chest',.08,.12,.157),ease(p,second,breakAt),.53)
    wendy.hand('left',wendy.at('lips',.037,-.031,.049),hold(p,run,figure,release,knew),.16)
  })
}
