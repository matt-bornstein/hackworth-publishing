import { Quaternion } from 'three'
import { brass, gilt, ivory, mahogany, paint } from '../../../furniture/finishes'
import { model, radial } from '../../../furniture/workshop'
import { ease, hold, peak, ramp, vec, type Direction, type Performer } from '../direction'
import { animal } from '../fauna'
import { axis, company, cos, course, fly, guides, indicate, PI, ride, sin, type Land } from './air'
import { flecks } from './wake'

// Along the contour, not through the sloping ground. The story never
// supplies this sailor's name. No one actually goes down to wake him.
export function sleeper(d:Direction,set:Land) {
  const [x,y,z]=set.sleeper
  const a=d.actor('sailor2',x-.84,z,-PI/2,'idle',y+.16)
  d.s.block(x,z,1.95,.7)
  const slope=new Quaternion().setFromAxisAngle(vec(1,0,0),-Math.atan(.31))
  d.block((_,t)=>{
    a.place(x-.84,z,-PI/2,y+.158,-PI/2,-.19)
    a.pivot.quaternion.premultiply(slope)
    a.rest()
    a.mood.lids=1
    a.mood.jaw=.06+.043*sin(t*1.64)
    a.mood.bend=.021*cos(t*1.64)
  })
  d.contact(()=>{
    a.hand('right',a.at('waist',.06,.07,.18),.94,.31)
    a.hand('left',a.at('head',.099,.08,-.09),.96,.27)
  })
  return a
}

function recollection(d:Direction,cloud:number,lamps:number,mantel:number,gone:number) {
  const nurse=animal(d.s,'nana')
  const ledge=model('The night nursery · seen in the dark',m=>{
    m.block(mahogany,[0,-.063,0],[2.44,.126,.86],.028)
    m.block(brass,[0,-.095,0],[2.46,.014,.88],.005)
    m.block(mahogany,[0,-.149,0],[2.33,.054,.78],.022)
    for (let i=0;i<3;i++) {
      const x=-1+.265*i
      m.turn(gilt,[x,0,0],[[.001,.109],[.018,.117],[.024,.072],[.045,.067],[.054,.081]],24)
      m.turn(ivory,[x,.05,0],[[0,.061],[.153,.062],[.164,.056],[.153,.018]],24)
      m.bead(paint('filament',0xffb852),[x,.231,0],[.021,.049,.021],16,9)
      radial(15,a=>m.bead(brass,[x+.086*sin(a),.023,.086*cos(a)],.0046))
    }
  })
  d.s.live.add(ledge)
  const light=d.s.lightAt(1.52,1.85,-4.35,0xffc579,0,2.7)
  light.name='A recollection of home'
  d.block((p,t)=>{
    const memory=hold(p,cloud,lamps,mantel,gone)
    ledge.visible=nurse.root.visible=memory>0
    ledge.position.set(1.81,1.13+.57*memory,-4.35)
    ledge.scale.setScalar(.91*memory)
    nurse.root.scale.setScalar(.91*memory)
    nurse.root.position.copy(ledge.position).add(vec(.32*memory,0,.038))
    nurse.root.rotation.y=-1.23
    nurse.sample({phase:t,turn:.3*memory,pitch:-.11*memory,bite:.17*peak(p,lamps,mantel,gone)})
    light.intensity=memory*(1.45+.17*sin(t*14))
  })
}

// Both arms are solved on the current pair of shoulders. Let the small
// fist close around the outside of Wendy's hand, not into her wrist.
function thank(wendy:Performer,michael:Performer,u:number) {
  if (!u) return
  const together=wendy.at('armL').lerp(michael.at('armR'),.52).add(vec(0,-.095,.143))
  const hand=wendy.hand('left',together,u,.42,.36,vec(0,1,.1))
  michael.hand('right',hand.add(vec(.011,.022,0)),u,.94,.91,vec(0,-1,.1))
}

export function resistance(d:Direction,set:Land) {
  const start=d.cue(d.start,'Peter has had quite enough of the local experts; Tink is asleep on his shoulder.')
  const triumph=d.word(49,'triumph','Suppress a smirk and turn to face the sunset.')
  const fear=d.word(49,'fear fell','A shiver catches John in mid-gesture.')
  const dark=d.word(50,'arrows went','The sun goes out of their eyes.')
  const patches=d.word(51,'unexplored patches','Michael peers into what had been the best-lit part of his island.')
  const shadow=d.word(51,'black shadows','A heavy striped shoulder passes in the brush.')
  const roar=d.word(51,'roar of the beasts','The three children recoil. Peter alone leans into the sound.')
  const certain=d.word(51,'certainty','Let the remembered nursery show through the trees.')
  const lights=d.word(51,'night-lights','Wendy opens both palms to the warmth of the three little lights.')
  const nana=d.word(51,'Nana','Michael looks up at a remembered nurse.')
  const mantel=d.word(51,'mantelpiece','The dog turns to reassure him about the ledge beneath her paws.')
  const real=d.word(52,'real now','The nursery shrinks away; there is nowhere safe for the old look to go.')
  const nurse=d.word(52,'where was Nana','The empty hand closes and searches for someone else.')
  const close=d.word(53,'huddled','Pull the scattered company into a tight knot around Peter.')
  const tingle=d.word(53,'tingle','A shock passes from one elbow to the next.')
  const touch=d.word(53,'touched his body','Two hands close on his sleeves and let go in quick succession.')
  const low=d.word(53,'flying so low','Michael slips out of the group on the downhill side.')
  const graze=d.word(53,'tree grazed','Lift a spray of leaves with the small boy’s trailing foot.')
  const slow=d.word(53,'slow and laboured','The air thickens. Even the weight of four shoulders will not shift it.')
  const push=d.word(53,'pushing','John walks furiously against nothing and slides back.')
  const hang=d.word(53,'hung in the air','Lose every inch gained; Peter stops with his arms drawn in.')
  const beat=d.word(53,'beaten on it','Strike the invisible obstruction once with each fist.')
  const fists=d.word(53,'his fists','The second blow gives them room to drive through.')
  const they=d.word(54,'They','He looks resentfully down through his hands.')
  const who=d.word(55,'Who','Wendy goes very still except for a shudder through her shoulders.')
  const refuse=d.word(56,'would not say','Peter keeps his mouth tight and turns his cheek away.')
  const seat=d.word(56,'on his shoulder','Look down at the small weight supported there.')
  const wake=d.word(56,'wakened her','A touch with one finger. The wings unfold, and the light returns.')
  const send=d.word(56,'sent her','Push her a little way forwards; she darts ahead.')
  const listen=d.word(57,'listening','Peter halts alone above the grass.')
  const ear=d.word(57,'hand to his ear','Hold the cupped palm quite still behind the ear.')
  const stare=d.word(57,'stare down','Bend until the eyes are almost directly above the ground.')
  const earth=d.word(57,'earth','The scout comes back to see what he is looking at.')
  const advance=d.word(57,'on again','Start forward with an irritatingly casual swing.')
  const invite=d.word(58,'adventure now','Peter turns to John, opens one hand for adventure.')
  const tea=d.word(58,'tea first','The other hand, as though supporting a delicate cup.')
  const answer=d.word(59,'tea first','Wendy snatches at that choice before John can speak.')
  const thanks=d.word(59,'pressed her hand','Michael presses her fingers with his own.')
  const wait=d.word(59,'hesitated','John looks into the unoffered hand.')
  const what=d.word(60,'What kind','A cautious advance with the knees drawn back.')
  const pirate=d.word(61,'pirate asleep','Point at the living, breathing man in the grass.')
  const offer=d.word(61,'go down','Poise as if for the descent. John hangs back.')
  const pauseSee=d.word(62,'long pause','Squint, lift the brim, try not to see him.')
  const doSee=d.word(63,'I do','Peter closes one eye to measure the distance.')
  const suppose=d.word(64,'Suppose','John swallows and ventures an objection.')
  const open=d.word(64,'wake up','The sailor’s shoulder shifts but his eyes stay shut.')
  const affront=d.word(65,'indignantly','Both Peter’s palms go up in injured honour.')
  const first=d.word(65,'wake him first','Demonstrate a vigorous shake on the empty air.')
  const always=d.word(65,'always do','Dismiss the rest with a flourish.')
  const many=d.word(66,'many','John attempts to count the imaginary victims.')
  const tons=d.word(67,'Tons','Hands fly apart: beyond counting.')
  const choose=d.word(68,'tea first','John instantly adopts the shape of the proffered cup.')
  const myriad=d.word(68,'never known','Peter sweeps a hand across the whole island.')

  const {peter,wendy,john,michael,tink}=company(d)
  guides(d,peter,tink)
  const man=sleeper(d,set)
  const stripes=animal(d.s,'tiger')
  recollection(d,certain,lights,mantel,real)
  const [x,y,z]=set.canopy
  const leaves=flecks(d,'Leaves taken by Michael’s heel',34,0x8fa451)
  const captain=course(d,[start,-.58,1.88,.5,1.01,.39,.07],[triumph,-.29,1.91,.31,2.91,.5,-.19],
    [dark,-.79,1.54,-.68,1.87,.65,.1],[roar,.28,1.59,-.48,2.65,.94,-.17],
    [nurse,.14,1.72,.52,.51,.38,-.09],[close,-.06,1.71,.49,.31,.22,.05],
    [touch,-.29,1.73,.23,-.12,.19,.04],[graze,-1.37,1.42,-2.31,-2.06,.84,.31],
    [slow,-.53,1.53,-1.38,.93,.92,.22],[push,-.32,1.47,-1.11,.78,.91,.17],
    [hang,-.58,1.78,-1.43,.54,.46,-.09],[beat,-.4,1.58,-1.09,.41,.84,.13],
    [fists,-.28,1.49,-.81,.29,.77,-.19],[they,.23,1.72,.19,.73,.54,.09],
    [refuse,.41,1.63,.36,-.86,.31,.13],[seat,.14,1.54,.47,.25,.16,.06],
    [send,.07,1.68,.23,1.32,.47,.28],[listen,.71,1.91,-.53,1.56,.47,.11],
    [ear,.81,1.87,-.78,1.87,.25,-.04],[stare,1.12,1.54,-1.16,2.08,1.29,-.29],
    [advance,.54,1.5,-.26,.36,.63,.24],[invite,.04,1.79,.52,1.08,.27,.13],
    [wait,-.06,1.72,.63,1.32,.19,-.03],[pirate,.23,1.7,.18,2.26,.69,-.19],
    [offer,.66,1.53,-.35,2.4,1.12,.16],[pauseSee,.91,1.33,-.77,1.93,.86,.21],
    [suppose,.22,1.76,.21,1.02,.33,.08],[affront,-.14,1.96,.11,1.31,.05,-.18],
    [first,.09,1.76,.19,1.09,.68,.21],[tons,-.43,1.82,.14,.82,.31,-.1],
    [myriad,-.51,1.79,.14,1.46,.5,.14])
  const sister=course(d,[start,-1.27,1.59,-1.42,1.64,.36,.2],[fear,-1.51,1.71,-1.12,2.62,.71,.09],
    [roar,-1.34,1.95,.37,-.82,-.24,-.34],[lights,-.94,1.52,.31,2.51,.42,.13],
    [nurse,-1.22,1.63,-.1,.62,.23,-.17],[close,-.54,1.59,.49,1.29,.26,.1],
    [touch,-.74,1.65,.25,1.39,.28,-.09],[graze,-1.78,1.91,-1.48,-2.58,.68,.26],
    [hang,-1.48,1.68,-.73,.78,.47,-.18],[who,-.71,1.57,.63,1.47,.27,.12],
    [ear,-.94,1.69,-.03,1.71,.49,.08],[invite,-1.38,1.54,.39,.81,.33,-.27],
    [thanks,-1.18,1.53,.49,.14,.12,.02],[pirate,-1.27,1.57,.44,1.46,.43,.14],
    [open,-1.4,1.59,-.11,1.87,.43,.09],[choose,-1.27,1.72,-.44,.96,.39,.15])
  const little=course(d,[start,1.74,1.54,-.87,-1.69,.47,-.11],[patches,1.56,1.38,-1.57,2.87,.91,.29],
    [shadow,1.84,1.27,-1.74,-2.65,1.04,.41],[roar,1.66,1.81,-.45,-1.36,-.17,-.24],
    [nana,1.13,1.48,-1.14,2.99,.16,-.04],[real,.73,1.34,-.56,2.89,.38,.14],
    [nurse,.67,1.35,-.42,-1.04,.42,.17],[close,-.23,1.49,-.04,.36,.16,-.13],
    [touch,-.41,1.44,-.31,.36,.55,.07],[low,-2.35,1.52,-3.3,-2.36,.47,-.34],
    [graze,x,y+.59,z,-2.16,.21,.06],[slow,-1.51,1.34,-2.6,.34,.31,.24],
    [hang,-1.06,1.29,-1.54,.66,.73,-.27],[who,-.61,1.36,-.46,1.01,.41,.19],
    [stare,-.31,1.41,-1.16,1.42,.92,.37],[invite,-.69,1.43,-.09,.54,.28,-.13],
    [thanks,-.63,1.53,.49,-.21,.17,.07],[what,-.66,1.42,.14,-.68,.29,-.11],
    [suppose,-.61,1.47,-.3,2.23,.46,.19],[myriad,-.69,1.36,-.91,.41,.62,-.08])
  const brother=course(d,[start,.58,1.51,-1.04,2.87,.54,-.09],[dark,1.37,1.72,.31,-2.46,.38,.21],
    [roar,.86,1.81,.88,1.94,-.13,-.24],[nurse,1.44,1.78,.36,-1.11,.39,.14],
    [close,.47,1.67,.48,-1.11,.33,.09],[touch,.27,1.64,.33,-.89,.28,.17],
    [graze,-.43,1.72,-1.92,-1.46,1.11,-.13],[slow,.46,1.69,-1.12,1.02,.69,.24],
    [push,.69,1.77,-.48,.64,.93,.37],[hang,.23,1.63,-1.36,.57,.49,-.27],
    [who,1.22,1.71,-.43,-.75,.46,.06],[ear,1.57,1.84,.66,-2.22,.61,-.06],
    [wait,.94,1.72,.43,-1.21,.33,-.12],[what,.82,1.71,.36,-.96,.42,.32],
    [offer,1.56,1.79,.36,2.57,.44,-.14],[pauseSee,1.63,1.64,-.55,2.65,1.1,.19],
    [open,1.24,1.68,.44,-1.09,.31,.19],[first,1.19,1.64,.09,-1.27,-.11,.13],
    [many,.75,1.61,.4,-1.12,.54,-.14],[choose,.94,1.71,.21,-1.37,.21,.11])
  const scout=course(d,[seat,.25,1.87,.35,.19,.13,.14],[wake,.39,2,.42,.72,.13,-.03],
    [send,1.85,2.33,-.46,2.28,1.19,-.3],[ear,2.65,.91,-2.29,-1.66,1.42,.5],
    [earth,1.62,1.22,-1.54,-1.14,.62,-.26],[tea,.11,2.41,.44,-1.64,.46,.12],
    [pirate,1.89,1.46,-1.41,2.32,1.17,.33],[open,2.59,.36,-1.83,-.29,.19,-.14],
    [first,1.36,2.21,-1.32,-.43,.64,.36],[myriad,-.17,2.54,.31,-1.51,.81,-.17])
  const hanging=(p:number)=>hold(p,slow,hang,beat,fists)
  d.block((p,t)=>{
    const pause=hanging(p)
    const labour=peak(p,slow,push,hang)
    const startle=peak(t,d.phase(roar)-.12,d.phase(roar)+.34,d.phase(roar)+1.8)
    for (const [i,[a,path]] of ([[peter,captain],[wendy,sister],[john,brother],[michael,little]] as const).entries()) {
      const pos=path(t)
      const shake=peak(t,d.phase(tingle)+i*.14-.13,d.phase(tingle)+i*.14,d.phase(tingle)+i*.14+.61)
      pos[1]+=.091*shake
      pos[5]+=.08*shake*sin(t*25)
      pos[4]+=.09*labour*sin(t*6-i)
      fly(a,t+i*.48,pos,(i*.18+.07+.53*labour)*(1-pause),1,1-pause)
      a.mood.bend+=.26*labour
      if (a!==peter) {
        a.mood.grief=.49*hold(p,fear,dark,answer,choose)
        a.mood.jaw=.5*startle
        a.mood.pupil+=.65*d.u(p,dark,shadow)
        a.watch(peter,hold(p,nurse,close,touch,low)+hold(p,hang,fists,tea,what))
        a.watch(man,hold(p,what,pirate,pauseSee,affront))
      }
    }
    const release=d.u(p,wake,send)
    fly(tink,t,scout(t),.06,release)
    tink.pose('sit',1-release)
    tink.mood.lids=1-ease(t,d.phase(wake),d.phase(wake)+.21)
    tink.mood.glow=1-tink.mood.lids
    tink.watch(peter,release)
    peter.mood.smile=.43*peak(p,start,triumph,fear)+.18*peak(p,advance,tea,what)
    peter.mood.brow=-.41*peak(p,hang,beat,who)-.67*peak(p,open,affront,always)
    peter.mood.nod+=.47*peak(p,ear,stare,advance)
    peter.mood.tilt-=.45*peak(p,listen,ear,stare)
    peter.watch(tink,peak(p,refuse,seat,send))
    peter.watch(man,peak(p,listen,stare,advance)+peak(p,what,pirate,pauseSee))
    peter.watch(john,hold(p,advance,invite,what,pirate)+ease(p,pauseSee,suppose))
    peter.mood.lids=.57*peak(p,pauseSee,doSee,suppose)
    wendy.mood.lean+=.067*sin(t*26)*peak(p,they,who,refuse)
    wendy.watch(michael,peak(p,tea,thanks,wait))
    michael.watch(vec(1.91,2.1,-4.35),hold(p,lights,nana,mantel,real))
    michael.watch(wendy,hold(p,tea,answer,thanks,wait))
    john.watch(peter,peak(p,tea,what,pirate)+hold(p,suppose,affront,choose,myriad))
    john.mood.bend+=.19*peak(p,offer,pauseSee,doSee)
    john.mood.lids=.52*peak(p,offer,pauseSee,doSee)
    john.mood.round=.54*peak(p,first,many,tons)
    man.mood.lean+=.17*peak(p,suppose,open,affront)
    const u=d.u(p,patches,certain)
    const [bx,by,bz]=set.brush
    stripes.root.position.set(bx-1.63+3.52*u,by,bz)
    stripes.root.rotation.y=PI/2
    stripes.sample({phase:t,walk:sin(PI*u),stride:u*3.4,bite:peak(p,shadow,roar,certain),turn:-.69*startle})
  })
  d.contact((p,t)=>{
    const on=hold(p,close,tingle,touch,low)
    wendy.hand('left',peter.at('armR'),on,.68)
    john.hand('right',peter.at('elbowL'),on,.71)
    michael.hand('left',peter.at('waist',-.11,.08,-.11),on,.58)
    const brush=peak(t,d.phase(graze)-.47,d.phase(graze),d.phase(graze)+.57)
    const heel=michael.at('footR',0,-.087,.071)
    michael.pivot.position.addScaledVector(vec(x,y,z).sub(heel),brush)
    const u=ramp(t,d.phase(graze),d.phase(graze)+2.56)
    leaves(sin(PI*u),i=>[vec(x+1.11*u*sin(i),y+.53*sin(PI*u)-1.87*u*u,z+u*cos(i*2.33)),
      .012+.004*cos(i),2.21,vec(sin(i*2),cos(4*u+i),cos(i))])
    for (const s of [-1,1]) {
      const hand=s<0 ? 'right' : 'left'
      wendy.hand(hand,wendy.local(.31*s,1.37,.41),peak(p,certain,lights,real),.11)
      for (const a of [john,michael,wendy]) {
        a.hand(hand,a.local(.31*s,1.29,.47),peak(p,slow,push,hang),.28,.12,axis(a,0,0,1))
      }
      const strike=d.phase(s<0 ? beat : fists)
      const thrust=peak(t,strike-.36,strike,strike+.28)
      peter.hand(hand,peter.local(s*.24,1.27+.13*thrust,.21+.35*thrust),hold(p,push,hang,fists,they),.99)
      const shake=peak(p,affront,first,always)
      peter.hand(hand,peter.local(s*.23,1.32+.14*sin(t*12),.4),shake,.84)
      peter.hand(hand,peter.local(.56*s,1.38,.08),peak(p,many,tons,choose),.13)
    }
    peter.hand('right',peter.at('armL',0,.056,0),peak(p,seat,wake,send),.61,.06)
    ride(tink,peter,1-d.u(p,wake,send))
    peter.hand('right',peter.at('head',-.143,.018,-.026),hold(p,send,listen,ear,stare),.46,.24)
    indicate(peter,'right',man.at('chest'),peak(p,what,pirate,pauseSee))
    const pour=peak(p,invite,tea,wait)
    peter.hand('left',peter.local(.19,1.29,.4),pour,.63)
    thank(wendy,michael,hold(t,d.phase(answer),d.phase(thanks)-.06,d.phase(thanks)+.66,d.phase(wait)))
    john.hand('left',john.at('head',.04,.13,.19),peak(p,offer,pauseSee,doSee),.68)
    john.hand('right',john.local(-.29,1.36,.41),peak(p,always,many,tons),.28,.07)
    john.hand('left',john.local(.21,1.29,.4),peak(p,tons,choose,myriad),.63)
    indicate(peter,'left',vec(...set.smoke),peak(p,choose,myriad,d.end))
  })
}
