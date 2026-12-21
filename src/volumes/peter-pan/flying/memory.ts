import { Quaternion } from 'three'
import { paint, silver } from '../../../furniture/finishes'
import { model, sequence } from '../../../furniture/workshop'
import { ease, hold, peak, vec, type Direction, type Performer } from '../direction'
import { company, cos, course, fly, guides, indicate, PI, sin, type Land } from './air'
import { flecks, spray, trail } from './wake'

// A few loose iridescent wrasse scales. The ridges run round the exposed
// fan, not up the length of it. Some stay on longer than Peter's memory.
function scales(d:Direction,peter:Performer,emerge:number,forget:number,rest:number) {
  const enamel=paint('lacquer',0x49a59b), lip=paint('metal',0xf0d583)
  const make=()=>model('Worn away from the lagoon',m=>{
    for (const s of [-1,1]) m.patch(enamel,20,24,(u,v)=>{
      const a=(u-.5)*2.56, r=.026*v
      return [r*sin(a),-r*cos(a),.0029*sin(PI*u)*v+.00045*s,.55+.53*v]
    },false,s>0)
    for (let i=0;i<6;i++) {
      const r=.008+i*.0035
      m.tube(i<5 ? silver : lip,sequence(22,j=>{
        const u=j/21,a=(u-.5)*2.56
        return [r*sin(a),-r*cos(a),.0029*sin(PI*u)*r/.026+.00035]
      }),i<5 ? .00022 : .00071)
    }
  })
  for (const [i,[bone,x,y,z]] of ([
    ['armR',-.037,.025,.021],['chest',-.084,.08,.094],['chest',.075,.029,.117],
    ['head',.115,.082,.015],['waist',.094,.017,.11],['elbowL',.034,.013,.033],
    ['armR',-.031,.014,.052],['waist',.061,.003,.134],
  ] as const).entries()) {
    const scale=make()
    d.s.live.add(scale)
    const shed=d.phase(i%2 ? rest : forget)+.32*i
    d.after((p,t)=>{
      const age=Math.max(0,t-shed)
      scale.visible=p>=emerge && age<1.42 && peter.visible
      scale.position.copy(peter.at(bone,x,y,z))
      scale.quaternion.copy(peter.part(bone).getWorldQuaternion(new Quaternion()))
      scale.rotateY(x*9)
      scale.rotateZ(.2*i+age*8)
      scale.rotateX(age*11)
      scale.position.add(vec(.46*age+.12*sin(3*age),-2.7*age*age,.44*age))
    })
  }
}

export function remember(d:Direction,set:Land) {
  const start=d.cue(d.start,'The three fly well enough to make the next collision inevitable. No one is leading.')
  const kick=d.word(25,'kicked far too much','Michael kicks twice as hard to turn; the thrust sends him the wrong way.')
  const sight=d.word(25,'a cloud','The first corner of the cloud comes out of the sun.')
  const avoid=d.word(25,'avoid it','John puts both hands up, then tries to steer with the wrong foot.')
  const bump=d.word(25,'bump into it','Michael meets it squarely with his forehead.')
  const nana=d.word(25,'Nana','Wendy pats his head, a poor substitute for the nurse.')
  const bandage=d.word(25,'bandage','He holds his palm to the spot.')
  const alone=d.word(26,'lonely','The three discover there is no fourth voice.')
  const fast=d.word(26,'faster','A remembered dash: Peter catches up from below and passes through.')
  const away=d.word(26,'shoot out of sight','He shows them his soles and goes up like a lark.')
  const laugh=d.word(26,'down laughing','He returns out of a star, laughing too hard to steer.')
  const star=d.word(26,'a star','Try to tell the others what the star said.')
  const lost=d.word(26,'forgotten','Search the palm for the words; fold and go down towards the sea.')
  const swim=d.word(26,'come up','Turn underneath the swell.')
  const scalesOn=d.word(26,'mermaid scales','Come through the spray glittering with small green scales.')
  const irritate=d.word(26,'irritating','John tries to see a scale; it is already moving away.')
  const why=d.word(27,'forgets them','Wendy looks into the boys’ faces as though checking she can remember them.')
  const fear=d.word(27,'remembering us','Take hold of one brother as the other tries to follow.')
  const returnTo=d.word(28,'returned','Peter comes back quite decorously, greeting three strangers.')
  const uncertainty=d.word(28,'not remember','Glide the length of the group; give no sign of recognition.')
  const know=d.word(28,'recognition','The eyes come alive, then the whole body adjusts for the turn.')
  const pass=d.word(28,'go on','Let him nearly make the same mistake a second time.')
  const name=d.word(28,'call him by name','Wendy catches his sleeve as he passes.')
  const call=d.word(29,'Wendy','She points at herself; the name brings him up short.')
  const sorry=d.word(30,'very sorry','Peter loses height and looks up at her.')
  const hush=d.word(30,'whispered','Shield the admission with a hand.')
  const repeat=d.word(30,'keep on saying','Indicate her, then himself, as if rehearsing a difficult formula.')
  const amends=d.word(31,'make amends','He offers the broad wind as an apology.')
  const flat=d.word(31,'lie out flat','First show them the balance on the small of the back.')
  const wind=d.word(31,'strong wind','Let the wind fill their shirts and carry the children east.')
  const trial=d.word(31,'tried it several times','Michael sits up and tries again, Wendy rolls a shoulder, John shuts his eyes first.')
  const safe=d.word(31,'sleep thus','Hold the long line from heel to ear. No one sinks this time.')
  const longer=d.word(31,'slept longer','Peter peeps to see if anyone else is awake.')
  const bored=d.word(31,'tired quickly','Shut his eyes again with great determination, then give up.')
  const captain=d.word(31,'captain voice','He sits up without losing an inch of height.')
  const here=d.word(31,'get off here','Jerk the three awake in succession.')
  const tiff=d.word(31,'tiffs','A reproving look from John and a brisk shove of air from Michael.')
  const roll=d.word(31,'rollicking','They exchange places on the rising wind.')
  const moons=d.word(31,'many moons','Straighten the company into a long diagonal.')
  const find=d.word(31,'looking for them','The fairy turns first; all their eyes pick up the same shore.')
  const {peter,wendy,john,michael,tink}=company(d)
  guides(d,michael,wendy)
  const [x,y,z]=set.cloud
  const wing=course(d,[start,8,6,-11,2.21,.82,.19],[alone,-4,-1.1,-8,.51,1.21,.4],
    [fast,-1.47,1.94,-1.46,.94,.36,-.32],[away,3.82,6.47,-1.66,2.81,.34,.43],
    [laugh,1.43,3.45,-1.37,-1.63,2.2,.91],[star,-.58,1.69,-.21,.36,-.13,.33],
    [lost,-1.93,1.58,-1.49,-2.63,.81,-.57],[swim,-1.21,set.sea-.38,-11.31,2.69,.73,-.61],
    [scalesOn,-.67,.88,-1.86,.52,.13,-.13],[irritate,.84,1.67,.13,-.1,.48,-.08],
    [why,2.56,3.19,-3.63,2.04,1.14,-.41],[fear,5.93,4,-6.38,1.98,.26,.47],
    [returnTo,1.96,2.3,-2.41,-.42,.83,.56],[uncertainty,.45,1.87,.09,-1.36,.66,-.1],
    [know,-1.74,1.74,.31,-1.19,.46,-.44],[pass,-.65,1.73,.62,1.23,.72,.36],
    [name,.43,1.83,.35,1.18,.42,-.04],[call,.57,1.8,.4,-.83,.19,-.1],
    [sorry,.45,1.39,.18,-1.11,.31,.16],[hush,.32,1.65,.06,-1.24,.21,.13],
    [repeat,.65,1.8,.16,-1.12,.29,-.26],[amends,-.92,1.53,-1,.53,-.1,-.12],
    [flat,-.21,1.64,-.37,-1.54,-1.56,.09],[wind,.42,1.78,-.45,-1.58,-1.57,.03],
    [safe,1.34,1.89,-.25,-1.56,-1.58,.01],[bored,1.85,1.86,-.38,-1.58,-1.41,-.13],
    [captain,2.07,2.31,-.23,-1.24,.09,.26],[here,1.13,2.19,-.4,-1.16,.91,-.25],
    [roll,-1.28,2.42,-3.51,-2.26,1.12,.71],[moons,-.56,1.92,-1.7,.42,.82,-.16],
    [find,-.68,1.68,-1.32,2.29,.63,.08],[d.end,-.71,1.81,-.62,1.82,.45,-.03])
  const little=course(d,[start,.19,1.57,.08,1.78,.63,.23],[kick,.51,1.42,-.52,2.42,1.14,-.58],
    [sight,.91,1.48,-1.44,1.53,.69,.17],[avoid,x-1.34,y-.39,z+.36,1.03,.47,.61],
    [bump,x-.58,y-.31,z+.33,1.67,.93,.32],[nana,.62,1.34,-.15,-.79,.19,-.1],
    [bandage,.71,1.44,-.16,-1.17,.13,.18],[alone,.57,1.36,-.37,-1.01,.23,.15],
    [fast,.73,1.56,-.84,-1.21,.68,-.21],[star,.52,1.56,.19,-1.46,.27,-.21],
    [swim,.64,1.33,-2.7,-2.83,1.16,.12],[irritate,1.81,1.54,-.49,-1.32,.78,.3],
    [fear,.18,1.45,-.64,-1.05,.32,-.17],[know,-1.03,1.45,-.78,-1.41,.74,.13],
    [call,-1.22,1.29,-.1,1.32,.48,-.16],[repeat,-1.34,1.55,.35,1.13,.61,.13],
    [amends,-1.62,1.42,.43,-1.32,.37,.17],[wind,-2.26,1.45,.07,-1.57,-1.37,-.13],
    [trial,-1.82,1.55,.11,-1.58,-.11,.22],[safe,-1.32,1.4,.31,-1.6,-1.53,.09],
    [here,-.69,1.48,.63,-1.62,-1.52,.02],[tiff,-.45,1.65,.12,.87,.63,-.37],
    [roll,.64,1.32,-.19,-1.02,1.11,-.56],[moons,.93,1.52,.41,2.41,.53,.33],
    [find,.96,1.34,.11,2.51,.84,.14])
  const sister=course(d,[start,-1.21,1.82,-.38,1.71,.72,-.25],[sight,-.54,1.66,-.37,1.18,.55,.21],
    [bump,.12,1.52,-.75,1.94,.79,-.19],[nana,.08,1.31,.09,1.69,.27,-.03],
    [alone,-.22,1.62,.22,.36,.08,-.24],[away,-.95,1.84,-.54,1.65,-.21,.11],
    [star,-1.32,1.83,.13,1.35,.31,.14],[swim,-1.56,1.41,-2.17,-3,1.1,-.25],
    [irritate,-.87,1.63,-.47,1.18,.61,-.14],[fear,-.46,1.59,-.31,1.17,.21,-.02],
    [know,-.14,1.66,-.18,-1.41,.37,.17],[name,-.21,1.79,.34,1.19,.54,-.09],
    [call,-.28,1.78,.41,1.5,.24,-.21],[hush,-.24,1.63,.24,1.32,.16,-.04],
    [amends,.11,1.87,-1.93,-1,.48,.13],[wind,-1.42,2.25,-1.53,-1.55,-1.43,-.18],
    [trial,-.86,2.04,-1.44,-1.36,-.7,.48],[safe,-.17,2.23,-1.38,-1.64,-1.55,-.11],
    [here,.51,2.14,-1.44,-1.59,-1.57,.09],[tiff,-1.22,1.87,-.81,-1.44,.66,.36],
    [roll,-.61,1.45,.56,1.29,1.16,.49],[moons,.12,1.77,.05,2.16,.31,.04],
    [find,.13,1.68,.46,-1.86,.27,-.05])
  const brother=course(d,[start,1.3,2.02,-.64,2.24,.68,.17],[avoid,1.73,2.64,z+.1,1.82,1,.44],
    [bump,.96,2.74,-1.9,.43,.19,-.63],[alone,-1.06,1.72,-.46,.72,.45,.27],
    [laugh,-.7,2.24,-1.46,1.24,-.11,-.14],[swim,-.6,1.45,-2.93,2.93,1.2,.34],
    [irritate,.15,1.52,.42,1.18,.54,.19],[fear,1.37,2.34,-1.63,1.96,1.23,-.23],
    [returnTo,1.97,1.42,-.57,-1.86,.84,.32],
    [know,1.12,1.78,-.85,-1.31,.72,.08],[call,.78,1.77,-1.26,-1.47,.51,-.21],
    [flat,1.15,1.64,-1.97,-1.03,.37,-.05],[wind,.82,1.58,-2.56,-1.56,-1.31,.32],
    [trial,1.19,1.61,-2.56,-1.63,-1.09,-.3],[safe,1.58,1.65,-2.12,-1.58,-1.55,-.07],
    [here,2.21,1.58,-2.16,-1.57,-1.46,-.12],[tiff,.34,1.72,-.38,-1.29,.37,.13],
    [roll,1.52,2.18,-1.87,1.32,1.29,-.56],[moons,1.79,1.81,.54,-1.39,.48,-.15],
    [find,1.66,1.84,-.51,-2.25,.83,-.09])
  const spark=course(d,[alone,-2.3,1.56,-5,1.04,.38,.18],[away,2.84,6.04,-1.77,2,.41,.07],
    [star,-.9,2.43,-.19,-1,.74,.19],[swim,-2.23,.15,-5,-2.3,1.53,-.17],
    [irritate,.99,2.23,.3,1.53,.27,-.09],[fear,5.19,4.6,-6.34,2.04,.54,-.34],
    [know,-2.24,2.55,-.21,-1.43,.36,.41],[sorry,.88,2.12,.46,.18,.45,-.29],
    [wind,-.64,2.41,-.1,-1.43,1.09,.17],[safe,1.09,2.37,-.14,1.39,.71,-.07],
    [here,-.66,2.69,-.27,-1.16,.63,-.21],[roll,2.67,2.42,-1.04,1.91,.92,-.33],
    [moons,1.73,2.41,-3,2.33,1.04,.36],[find,-.73,2.56,-2.87,-2.44,.42,.11])
  scales(d,peter,swim,why,amends)
  const wash=spray(d,'The return · droplets')
  const drops=flecks(d,'Scales · running water',66,0xc0e6ee)
  const streak=trail(d,'Dust falling behind Peter',t=>{const [x,y,z]=wing(t); return vec(x,y,z)},.51)
  d.block((p,t)=>{
    const demo=hold(p,amends,flat,bored,captain)
    const joy=peak(p,away,laugh,lost), regret=peak(p,name,sorry,repeat)
    peter.visible=t>d.phase(fast)-.92
    tink.visible=peter.visible
    fly(peter,t,wing(t),.08,1-demo)
    fly(tink,t,spark(t),.06)
    peter.rest(demo)
    peter.mood.lids=.97*hold(p,wind,safe,longer,bored)+.88*peak(p,longer,bored,captain)
    peter.mood.smile=.09+.74*joy+.42*peak(p,uncertainty,know,pass)
    peter.mood.jaw=.64*joy
    peter.mood.brow=.49*peak(p,laugh,star,lost)+.65*peak(p,uncertainty,know,pass)
    peter.mood.grief=.48*regret
    peter.mood.damp=hold(p,lost,swim,irritate,amends)
    peter.watch(vec(3,11,-6),peak(p,laugh,star,lost))
    peter.watch(wendy,peak(p,uncertainty,know,pass)+hold(p,pass,name,repeat,flat))
    peter.mood.tilt-=.25*regret
    peter.mood.nod+=.16*peak(p,longer,bored,captain)
    for (const [i,[a,path]] of ([[wendy,sister],[john,brother],[michael,little]] as const).entries()) {
      const rest=hold(p,flat,wind,here,tiff)*(1-[.47,.24,.93][i]*peak(p,wind,trial,safe))
      const wake=d.phase(here)+[.43,.13,.7][i]
      const wakeUp=peak(t,wake-.11,wake+.23,wake+.68)
      const where=path(t)
      where[1]+=.31*wakeUp
      where[4]+=.82*wakeUp
      where[5]+=.21*(i-1)*wakeUp
      fly(a,t+.65*i,where,[.19,.59,.92][i],1-rest)
      a.rest(rest)
      a.watch(peter,hold(p,fast,away,irritate,why)+hold(p,fear,returnTo,flat,wind))
      a.mood.lids=hold(t,d.phase(trial)-i*.16,d.phase(safe),wake-.29,wake+.12)
      a.mood.brow+=.74*wakeUp
      a.mood.smile=.49*hold(p,wind,trial,safe,longer)+.59*peak(p,tiff,roll,moons)
      a.watch(vec(-2.3,1,-20),ease(p,moons,find))
    }
    michael.mood.bend+=.18*peak(p,start,kick,sight)
    michael.mood.lids+=peak(t,d.phase(bump)-.12,d.phase(bump),d.phase(bump)+.56)
    michael.mood.grief=.71*peak(p,avoid,bump,bandage)
    michael.watch(wendy,hold(p,bump,nana,bandage,alone))
    wendy.watch(michael,hold(p,avoid,bump,bandage,alone)+peak(p,irritate,why,returnTo))
    wendy.mood.grief=.34*peak(p,nana,alone,fast)+.63*hold(p,why,fear,call,hush)
    wendy.mood.brow=.64*peak(p,pass,call,sorry)
    wendy.mood.shake=.13*peak(p,repeat,amends,flat)
    john.mood.tilt+=.25*peak(p,swim,irritate,why)
    john.mood.brow=-.62*peak(p,here,tiff,roll)
    john.watch(michael,peak(p,here,tiff,roll))
    tink.watch(peter,1-ease(p,moons,find))
    streak(t,peak(p,fast,away,laugh))
    const up=ease(t,d.phase(swim),d.phase(scalesOn))
    wash(up,vec(-1.21,set.sea,-11.31),1.04,1.23,set.sea)
  })
  d.contact((p,t)=>{
    const cradle=peak(p,bump,nana,bandage)
    wendy.hand('left',michael.at('head',0,.096,.078),cradle,.24)
    michael.hand('right',michael.at('head',-.028,.07,.137),peak(p,nana,bandage,alone),.16)
    for (const s of [-1,1]) {
      const side=s>0 ? 'left' : 'right'
      indicate(john,side,vec(x,y,z),peak(p,sight,avoid,bump))
    }
    indicate(peter,'left',vec(3,11,-6),peak(p,laugh,star,lost))
    peter.hand('left',peter.local(.09,1.31,.32),peak(p,star,lost,swim),.08)
    indicate(john,'left',peter.at('waist'),peak(p,scalesOn,irritate,why))
    wendy.hand('left',michael.at('elbowR'),peak(p,why,fear,returnTo),.79)
    const stop=hold(p,pass,name,call,sorry)
    const arm=peter.at('elbowR').lerp(peter.at('armR'),.46)
    wendy.hand('left',arm,stop,.86)
    wendy.hand('right',wendy.at('chest',-.025,.043,.141),peak(p,name,call,sorry),.68,.11)
    peter.hand('right',peter.at('lips',-.087,-.027,.096),peak(p,sorry,hush,repeat),.26)
    indicate(peter,'left',wendy.at('chest'),peak(p,hush,repeat,amends))
    peter.hand('right',peter.at('chest',0,.03,.117),peak(p,repeat,amends,flat),.53)
    indicate(michael,'left',john.at('armR'),peak(p,here,tiff,roll))
    const wet=hold(p,swim,scalesOn,irritate,why)
    drops(wet,i=>{
      const age=((t-d.phase(swim))*.95+i*.618)%1
      const origin=peter.at(i%2 ? 'armR' : 'waist')
      return [origin.add(vec(.17*cos(i)+age*.17,-.81*age*age,.11*sin(11*i))),
        .005*sin(PI*age),1+age*2.2]
    })
  })
}
