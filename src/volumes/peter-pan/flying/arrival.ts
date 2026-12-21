import { ivory, paint } from '../../../furniture/finishes'
import { model, radial } from '../../../furniture/workshop'
import { ease, hold, peak, vec, type Direction, type Hand, type Performer, type XYZ } from '../direction'
import { animal } from '../fauna'
import { company, cos, course, fly, guides, indicate, ride, sin, type Land } from './air'

function shore(d:Direction,set:Land,dig:number,fold:number,appear:number,recognize:number) {
  const [x,y,z]=set.sand, [bx,by,bz]=set.brush
  const flamingo=animal(d.s,'flamingo')
  const waders=[animal(d.s,'turtle'),animal(d.s,'turtle')]
  const mother=animal(d.s,'wolf'), litter=[animal(d.s,'whelp'),animal(d.s,'whelp')]
  const nests=waders.map((_,i)=>{
    const eggs=model('A hollow in the sand',m=>{
      radial(9,a=>m.bead(ivory,[.071*sin(a),.012+.016*sin(a*3),.071*cos(a)],.024,14,8))
      m.bead(ivory,[.01,.026,.005],.025,14,8)
    })
    const sand=model('Spoil from the hollow',m=>{
      const ochre=paint('satin',0xd8b578)
      m.bead(ochre,[0,0,0],[.21,.063,.19],24,8)
      radial(84,(a,k)=>{
        const r=.13+.068*sin(k*9)
        m.bead(ochre,[r*sin(a),.045+.012*cos(k*31),r*cos(a)],.006+.004*cos(k*8),6,4)
      })
    })
    d.s.live.add(eggs,sand)
    eggs.position.set(x+i*1.13-.43,y,z+.32+.57*i)
    return {eggs,sand}
  })
  d.block((p,t)=>{
    const limp=peak(p,39,fold,40.2)
    flamingo.root.position.set(x-1.15,y,z-.32)
    flamingo.root.rotation.y=.41-.63*limp
    flamingo.sample({phase:t,broken:1,wings:.52*limp,pitch:.39-.22*limp,turn:.53*limp})
    for (const [i,turtle] of waders.entries()) {
      const {eggs,sand}=nests[i]
      const bury=ease(p,dig+i*.17,39.21+i*.28)
      turtle.root.position.copy(eggs.position).add(vec(.03,0,-.38-.41*bury))
      turtle.root.rotation.y=3.1+.1*sin(4*t+.37*i)
      turtle.sample({phase:t+i*.3,walk:.63,stride:t*.81+.5*i,crouch:1-bury})
      sand.position.copy(eggs.position).add(vec(.29*(1-bury),.015*bury,0))
    }
    const stand=ease(p,41,appear), answer=peak(p,appear,recognize,43.73)
    mother.root.position.set(bx-.62,by,bz-.38)
    mother.root.rotation.y=.79-.51*stand
    mother.sample({phase:t,crouch:1-.89*stand,turn:.52*answer,bite:.42*answer})
    for (const [i,whelp] of litter.entries()) {
      const u=d.u(p,appear,43.37+i)
      whelp.root.position.set(bx+.11+.48*i-.23*u,by,bz-.32+.73*u+.12*i)
      whelp.root.rotation.y=.14-.3*i
      whelp.sample({phase:t+.39*i,walk:sin(Math.PI*u),stride:u*2.36,crouch:1-stand,
        turn:.21+.32*answer,pitch:-(.17+.16*answer),tail:i ? .15 : .88*answer})
    }
  })
  return {flamingo,litter}
}

export function arrows(d:Direction,set:Land) {
  const start=d.cue(d.start,'Peter announces the island with hardly a glance. The others are looking the wrong way.')
  const where=d.word(33,'Where','Three heads turn through different arcs, all a little late.')
  const aim=d.word(34,'arrows','Trace the line of a ray from the sun to the coast.')
  const gold=d.word(35,'golden arrows','John mistakes the light for the island; Michael looks under it.')
  const sun=d.word(35,'friend the sun','They have to shield their eyes to see what the sun is showing them.')
  const tiptoe=d.word(36,'tip-toe','Rise on the very ends of their toes. Michael needs the extra inch most.')
  const know=d.word(36,'recognized','The three different surprises settle into the same smile.')
  const hail=d.word(36,'hailed it','A great holiday wave: from the elbow, from the wrist and with both hands.')
  const home=d.word(36,'home for the holidays','Mount the last warm current and begin to exchange discoveries.')
  const lagoon=d.word(37,'lagoon','Wendy points beyond the blue spit to the water she knows.')
  const turtle=d.word(38,'turtles','John bends across her to look straight down the sand.')
  const eggs=d.word(38,'eggs','Two hind flippers scuff the sand back over the white clutch.')
  const bird=d.word(39,'flamingo','Michael tries to show John the pink bird by balancing like it.')
  const leg=d.word(39,'broken leg','One leg doubles under the pink feathers; Michael wobbles.')
  const cave=d.word(40,'cave','John points out the entrance that Michael could see all along.')
  const brush=d.word(41,'brushwood','Wendy loses sight of something moving under the trees.')
  const wolf=d.word(42,'wolf','The mother rises, exposing the litter; John leans out over the rushes.')
  const whelp=d.word(42,'little whelp','The smaller one comes clear and Wendy offers a hand to it across the gap.')
  const boat=d.word(43,'boat','Michael identifies a favourite bit of wreckage.')
  const stove=d.word(43,'stove in','Trace the missing side with one crooked finger.')
  const burn=d.word(44,'burned','John strikes the boat from the record with a great sweep of his arm.')
  const insist=d.word(45,'at any rate','A stubborn little nod. Then he sees something far more important.')
  const camp=d.word(45,'smoke','Follow the column above the trees all the way up.')
  const show=d.word(46,'Show me','John comes alongside to borrow his sightline.')
  const curls=d.word(46,'curls','Trace the curl in the air; break off, still unable to see it.')
  const river=d.word(47,'Mysterious River','Michael leads the eye across the river mouth and inland.')
  const see=d.word(48,'see now','John gets it at last. Let the wrist fall slowly.')
  const sure=d.word(48,'right enough','Stop smiling a little before the others.')
  const {peter,wendy,john,michael,tink}=company(d)
  guides(d,peter,john)
  const {flamingo,litter}=shore(d,set,eggs,leg,wolf,whelp)
  const captain=course(d,[start,-.36,1.72,.06,.84,.37,-.1],[aim,-1,1.85,-.47,-2.89,.88,.21],
    [tiptoe,-1.93,1.58,-.2,.82,.48,.06],[home,-1.82,1.86,.31,1.33,.46,-.15],
    [cave,-1.76,1.58,.58,1.64,.18,.2],[boat,-1.38,1.72,.77,1.02,.69,-.09],
    [camp,-1.12,1.65,.24,1.53,.43,-.13],[sure,-.75,1.83,.67,1.29,.31,.09])
  const sister=course(d,[start,.37,1.62,.51,-1.32,.52,.19],[where,.72,1.67,.49,.52,.56,.14],
    [gold,.25,1.65,-.25,-2.73,.84,.04],[tiptoe,-.71,1.82,-.94,-2.37,.09,-.08],
    [home,-.76,1.63,-1.58,-2.1,.71,-.24],[lagoon,-.81,1.8,-1.74,-2.45,.45,.09],
    [turtle,-.88,1.55,-1.93,2.12,.47,.13],[brush,-.86,1.38,-2.14,-2.58,.91,-.2],
    [whelp,-1.09,1.16,-2.6,2.97,1.18,.08],[burn,-.38,1.51,-1.76,1.13,.37,.13],
    [river,-1.03,1.64,-1.86,2.48,.69,-.26],[sure,-1.18,1.59,-1.36,1.7,.44,.21])
  const brother=course(d,[start,1.52,1.74,-.53,-1.33,.93,-.17],[where,1.13,1.9,-.75,-2.17,.21,.11],
    [gold,.73,1.87,-1.29,-1.81,-.14,-.27],[tiptoe,.33,1.72,-1.42,-2.36,.13,.09],
    [home,.18,1.68,-1.08,-1.73,.66,-.11],[eggs,.05,1.37,-2.01,-2.51,1.06,-.17],
    [leg,.27,1.62,-1.9,1.24,.28,.13],[cave,.45,1.44,-2.33,-2.16,.86,.24],
    [wolf,-.17,1.64,-2.72,-2.63,.82,-.12],[boat,.44,1.58,-2.01,1.24,.52,.24],
    [burn,.44,1.84,-1.03,1.25,.23,-.26],[show,.46,1.47,-1.91,2.05,.31,.09],
    [river,.48,1.51,-2.33,-2.83,.87,.21],[sure,.57,1.41,-1.03,2.81,.39,-.16])
  const little=course(d,[start,-.56,1.4,-1.02,1.34,.72,-.14],[aim,.09,1.31,-1.26,-2.54,.71,.21],
    [sun,1.44,1.39,-1.04,-2.43,1.03,.2],[tiptoe,1.46,1.76,-1.16,-2.19,.12,.03],
    [turtle,1.72,1.37,-1.87,-2.01,.61,.17],[leg,1.54,1.62,-2.04,-1.26,.13,-.34],
    [brush,1.41,1.39,-1.1,-1.64,.62,.43],[stove,1.19,1.45,-2.27,-2.12,.81,-.22],
    [insist,1.46,1.33,-1.14,-1.33,.27,.27],[camp,1.33,1.4,-1.7,2.98,.77,.13],
    [show,1.04,1.36,-1.96,-2.29,.37,-.17],[river,1.27,1.51,-2.37,-2.97,.91,.14],
    [sure,1.76,1.44,-.91,-1.87,.54,-.17])
  const fairy=course(d,[start,-1.1,2.36,-.14,1.19,.77,.11],[gold,-.7,2.86,-3.74,-2.46,.98,.31],
    [tiptoe,.65,2.42,-2.61,.94,.64,-.45],[home,-1.49,2.44,-.21,.45,.69,-.21],
    [leg,-.74,1.89,.17,-1,.74,-.26],[whelp,-1.32,2.34,-.6,-1.12,.92,.21],
    [burn,-1.32,2.03,.52,.1,.44,.15])
  const beach:XYZ=[set.sand[0]-1.15,set.sand[1]+1,set.sand[2]-.32]
  // Whose discovery, which hand, and what it actually points to.
  const discoveries:[number,Performer,Hand,XYZ][]=[
    [lagoon,wendy,'right',set.lagoon],[turtle,john,'left',set.sand],
    [bird,michael,'right',beach],[cave,john,'right',set.cave],
    [brush,wendy,'left',set.brush],[wolf,john,'right',set.brush],
    [boat,michael,'right',set.boat],[camp,michael,'left',set.smoke],
    [river,michael,'right',[-3,-6,-30]],[see,john,'left',set.smoke],
  ]
  const attend=(i:number,t:number)=>{
    const at=d.phase(discoveries[i][0])
    return hold(t,at-.61,at,d.phase(discoveries[i+1]?.[0] ?? sure)-.51,
      d.phase(discoveries[i+1]?.[0] ?? sure)+.07)
  }
  const toe=(t:number)=>hold(t,d.phase(tiptoe)-1.17,d.phase(tiptoe)-.3,d.phase(know),d.phase(hail))
  d.block((p,t)=>{
    fly(peter,t,captain(t),.07)
    const sleepy=d.u(p,whelp,burn)
    fly(tink,t,fairy(t),.02,1-sleepy)
    tink.pose('sit',sleepy)
    tink.mood.glow=1-sleepy
    tink.mood.lids=sleepy
    for (const [i,[a,path]] of ([[wendy,sister],[john,brother],[michael,little]] as const).entries()) {
      const u=toe(t-i*.14), seat=path(t)
      seat[1]+=(.31+.097*i)*u
      fly(a,t+i*.39,seat,(.25+.19*i)*(1-u))
      a.mood.smile=.12+.58*hold(p,tiptoe,know,i===1 ? see : sure,d.end)
      a.mood.brow=.6*peak(p,sun,tiptoe,know)
      a.mood.lids=.56*peak(p,gold,sun,tiptoe)
      a.watch(peter,1-ease(p,where,aim))
      a.watch(vec(...set.lagoon),hold(p,aim,gold,home,lagoon))
      for (const [j,[,speaker,,target]] of discoveries.entries()) {
        const u=attend(j,t)
        a.watch(vec(...target),u)
        if (speaker!==a) a.watch(speaker,.68*peak(t,d.phase(discoveries[j][0])-1,d.phase(discoveries[j][0])-.56,d.phase(discoveries[j][0])))
      }
    }
    michael.watch(flamingo.root,peak(p,turtle,bird,cave))
    michael.mood.nod+=.23*peak(p,burn,insist,camp)
    john.mood.shake=.32*peak(p,stove,burn,insist)
    john.mood.brow-=.61*peak(p,river,sure,d.end)
    wendy.watch(litter[0].root,peak(p,wolf,whelp,boat))
    peter.watch(wendy)
    peter.mood.smile=.4-.39*d.u(p,home,show)
    peter.mood.brow=-.32*d.u(p,leg,sure)
  })
  d.contact((p,t)=>{
    indicate(peter,'left',vec(...set.lagoon),hold(p,where,aim,gold,sun))
    for (const [i,a] of [wendy,john,michael].entries()) {
      const high=toe(t-i*.14)
      a.hand('right',a.at('head',-.055,.09,.17),peak(p,gold,sun,tiptoe),.13)
      for (const s of [-1,1]) {
        const foot=a.part(s>0 ? 'footL' : 'footR')
        foot.rotateX(.41*high)
        if (i===2 || (i===1 ? s>0 : s<0)) a.hand(s>0 ? 'left' : 'right',
          a.local(s*(.28+.15*sin(t*(4+i))),1.79,.23),hold(p,know,hail,home,lagoon),.14)
      }
    }
    for (const [i,[,a,hand,object]] of discoveries.entries()) indicate(a,hand,vec(...object),attend(i,t))
    const balance=peak(p,bird,leg,cave)
    michael.part('thighR').rotateX(-1.13*balance)
    michael.part('calfR').rotateX(1.3*balance)
    indicate(wendy,'right',litter[0].root.position,peak(p,wolf,whelp,boat))
    const sweep=d.u(p,stove,insist)
    john.hand('left',john.local(.49-.69*sweep,1.28,.39),peak(p,stove,burn,insist),.09)
    john.hand('right',john.local(-.21+.11*cos(5*t),1.5+.12*sin(5*t),.4),peak(p,show,curls,river),.72,.08)
    ride(tink,peter,d.u(p,whelp,burn))
  })
}
