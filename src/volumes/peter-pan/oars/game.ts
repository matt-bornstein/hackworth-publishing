import { ease, hold, mix, peak, turn, vec, type Direction, type Performer } from '../direction'
import { seaLevel } from '../lagoon'
import { prop } from '../props'
import { overshirt } from '../tides/shirt'
import { rainbow, shoal, size } from './film'
import { children, droplets, east, glints, mark, scull, swim, west, type Lagoon } from './waterline'

const { sin, cos, PI, max } = Math
const forehead = (a: Performer) => a.at('eyeL').lerp(a.at('eyeR'),.5).add(vec(0,.091+size,.018))

export function bubbles(d: Direction,set: Lagoon) {
  const sisters = (['mermaid','mermaid2','mermaid3'] as const).map(role=>d.actor(role,0,0))
  const [jade,coral,silver]=sisters
  const {boys,peter,john,michael,wendy,nibs}=children(d)
  overshirt(d,peter)
  const diving = sisters.map(()=>set.splash()), vanish=sisters.map(()=>set.splash())
  const childrenWash=[...boys,wendy].map(()=>set.wake())
  const kick = [set.splash(),set.splash()]
  const salt=droplets(d,'Tail · the deliberate shower',84,885)
  const combs=sisters.map(()=>prop(d.s,'comb'))
  const {volley,ball}=rainbow(d)
  const catchLight=glints(d,[...sisters,john,wendy])
  d.s.view(.33,6.77,.12,-.53,.96)
  const bask=mark(d,'The singers on the rock',false)
  const play=mark(d,'The goals of the rainbow',true)

  d.cue(1,'Eyes quite shut, a little moving colour under each lid.')
  const pool=d.word(1,'pale colours','Refracted drops rise off the three mantles, pale at first.')
  const press=d.word(1,'tighter','The silver singer lifts her face first. One last effort against the glare.')
  const flame=d.word(1,'go on fire','An intake of breath like blowing on a coal.')
  const open=d.word(1,'you see the lagoon','Open the three pairs of eyes outwards, not at the onlooker.')
  const song=d.word(1,'surf','The wrasse gives the note; the moonfish resolves it.')
  const swimTime=d.word(2,'swimming','A loose procession dividing at the rock. Michael floats chin first.')
  const playTime=d.word(2,'mermaid games','Nibs challenges John; the answer is a kick of white water.')
  const cold=d.word(2,'friendly terms','The three combs turn away at once.')
  const regret=d.word(2,'lasting regrets','Wendy opens her lips on a greeting which never comes off.')
  const steal=d.word(2,'stole softly','A noiseless approach in the right-hand channel.')
  const comb=d.word(2,'combing','Draw out a tangle while the others watch in the back of the comb.')
  const creep=d.word(2,'tiptoe','Stop kicking; even the wet hands come out of the water.')
  const near=d.word(2,'a yard','The gap closes to one yard. So near and no one looks up.')
  const caught=d.word(2,'saw her','One pair of eyes cuts sideways, and then all three.')
  const plunge=d.word(2,'dived','Go down like spoons tipping the light out of their bowls.')
  const slap=d.word(2,'splashing','One tail comes up again expressly to wet Wendy.')
  const insult=d.word(2,'intentionally','Wendy wipes her eye, the other one wide open.')
  const exception=d.word(3,'except','The very same head pops up for Peter.')
  const chat=d.word(3,'chatted','Up the lip of the rock; she tells him something over her shoulder.')
  const sit=d.word(3,'sat on','Peter sits down on the fluke as if it were his private throne.')
  const cheek=d.word(3,'cheeky','He relents, and takes one comb by the narrow end.')
  const gift=d.word(3,'gave Wendy','Turn it teeth down. At first she thinks he is teasing her too.')
  const thanks=d.word(3,'combs','Let both children hold it for an instant.')
  const moon=d.word(4,'moon','No mortals present: three throats silvered by a quite different light.')
  const wail=d.word(4,'cries','The singers arch back in turn, jaws round, gills working.')
  const peril=d.word(4,'dangerous','Submerge to the eyes. The cries seem to persist in open water.')
  const bed=d.word(4,'by seven','Close even the last pair of eyes on Wendy’s rule.')
  const shower=d.word(4,'after rain','Break the surface on either side; the rainbow takes root in the gullies.')
  const make=d.word(4,'their bubbles','One amber bubble detaches from the water in the west goal.')
  const rainbowWater=d.word(4,'rainbow water','Follow its arch into the silver striker’s end.')
  const first=d.word(4,'hitting','Somersault. The bright tail hits the near side of the ball.')
  const second=d.word(4,'tails','The wrasse sends it high in the return, without putting a hand up.')
  const keep=d.word(4,'rainbow till','Hang it on the uppermost violet band.')
  const breakUp=d.word(4,'burst','Leave only drops, coming down much faster than the bubble went up.')
  const goal=d.word(4,'goals','The coral keeper sends another across.')
  const save=d.word(4,'hands','A left-handed parry. That privilege belongs to the keepers alone.')
  const many=d.word(4,'dozen','Shorter rallies scribble all the way up the arch.')
  const pretty=d.word(4,'pretty sight','The last return meets the water in the west goal.')
  const join=d.word(5,'tried','The children come up in the very places the keepers are vacating.')
  const hide=d.word(5,'disappeared','A sudden rush of fins through the surface. Lose all three.')
  const spy=d.word(5,'secretly watched','Leave a single pair of eyes in the wash behind John.')
  const johns=d.word(5,'John','Something has occurred to John. Let both hands go behind him.')
  const launch=d.word(5,'hitting','Nibs pops it just too high for John’s hand.')
  const header=d.word(5,'head','Throw the forehead up under the returning ball.')
  const copy=d.word(5,'adopted','Precisely the same movement at the far goal. John does not see.')
  const markLeft=d.word(5,'one mark','A small involuntary nod between the sisters; rain all over John.')
  const time=(p:number)=>d.phase(p)
  shoal(d,time(flame),time(open),time(shower),time(hide))

  const amber=d.s.lightAt(0,.48,1.17,0xff9377,0,3.37)
  amber.name='The lagoon behind shut eyes'
  d.block((p,t)=>{
    const water=seaLevel(d.v,p)
    const glare=hold(p,pool,flame,flame,open)
    amber.intensity=glare*(1.34+.6*cos(t*2.9))
    amber.color.setHSL(.51-.46*ease(p,press,flame),.78,.67)
    const roll=peak(p,swimTime,playTime,cold), anger=peak(p,regret,comb,caught)
    const recoil=peak(p,plunge,slap,insult)
    const returnTrip=d.u(p,insult,chat)
    const absent=hold(p,thanks,moon,pretty,join)
    const call=hold(p,thanks,moon,peril,bed)
    const parry=peak(t,time(save)-.56,time(save),time(save)+.8)
    const fly=peak(t,time(header)-.62,time(header),time(header)+.77)
    const copied=peak(t,time(copy)-.41,time(copy),time(copy)+.68)
    const crowd=d.u(p,pretty,hide)

    for(const [i,a] of boys.entries()) {
      const s=i%2===0 && a!==nibs?1:-1, n=Math.floor(i/2)
      const flirt=hold(p,swimTime,playTime,cold,regret)
      const surface=d.u(p,open,swimTime)
      const x=s*(4.33+.972*n+.57*sin(.3*t+i)+.33*flirt)
      const z=-1.08+.62*(i%4)+.37*cos(i+.38*t)
      const race=d.u(p,join,spy)
      const endX=a===john?-3.68:a===nibs?-4.46:s*(4.49+.79*n)
      const endZ=a===john?.36:a===nibs?-.59:-1.79+.84*(i%5)
      const tilt = a===michael ? -1.17*roll : .55*flirt
      const facing=turn(-s*east+.22*sin(i+t*.26),a===nibs?.71:-s*east,race)
      swim(a,mix(x,endX,race),mix(z,endZ,race),facing,water+.253
        +.048*sin(3*t+i)-.94*(1-surface+absent),.24+tilt)
      if(a===peter && p>=insult && p<=moon) {
        const land=d.u(p,insult,chat), lean=hold(p,chat,sit,gift,thanks)
        a.place(mix(x,2.12,land),mix(z,.69,land),turn(west,-2.29,land)+1.04*d.u(p,sit,gift),
          mix(water-.96,-.055,land)-.225*lean-1.62*absent)
        a.pose('kneel',land*(1-lean))
        a.pose('sit',lean)
        a.watch(p<gift?jade:wendy)
        a.mood.smile=.36+.52*lean
        a.mood.jaw=hold(p,exception,chat,sit,cheek)*(.16+.15*sin(18*t))
      } else if (a===john && p>spy) {
        a.mood.nod=.44*peak(p,johns,launch,header)-.51*fly
        a.mood.bend=.28*peak(p,johns,launch,header)-.12*fly
        a.mood.smile=.64*ease(p,launch,header)
        a.mood.brow=.78*peak(p,spy,johns,header)
        a.pivot.position.y+=.341*fly
        a.watch(p<launch?nibs:vec(-2.86,2.12,.3))
      } else {
        a.watch(p<join?(i%3?wendy:nibs):john)
        a.mood.smile=.35*flirt+.49*peak(p,launch,header,copy)
      }
      a.visible=surface>.24 && absent<.94
      childrenWash[i](x,z,-s*east,(a.visible?1:0)*flirt*.72)
    }

    const stealth=d.u(p,steal,near)
    const offer=hold(p,cheek,gift,thanks,moon)
    const wx=6.05-2.52*stealth+.29*recoil
    swim(wendy,wx,.58+.39*(1-stealth),west,water+.35+.037*sin(2.9*t)-.17*recoil,.28+.37*stealth)
    if (p>=insult && p<moon) {
      wendy.place(mix(wx,2.62,returnTrip),.69,west,mix(water-.81,-.22,returnTrip)-absent*1.6)
      wendy.pose('kneel',returnTrip)
    }
    if(p>=moon) swim(wendy,4.03,1.44,west,water+.24+.047*sin(t*3.55))
    wendy.visible=p>swimTime && absent<.94
    wendy.watch(p>=gift?peter:jade)
    wendy.mood.smile=.22*peak(p,cold,regret,steal)+.65*offer
    wendy.mood.jaw=.36*peak(p,cold,regret,steal)
    wendy.mood.brow=-.74*anger+.5*offer
    wendy.mood.lids=.98*recoil
    wendy.mood.shake=.29*recoil
    wendy.mood.damp=1
    childrenWash.at(-1)!(wx,1,west,.42*hold(p,steal,comb,creep,near))
    salt(vec(3.45,-.27,.49),t-time(slap)+.19,.21,.27,3.32,.96)

    for(const [i,a] of sisters.entries()) {
      const dive=ease(t,time(plunge)-.38+.21*i,time(slap)+.38+.21*i)
      const come=hold(p,insult,chat,thanks,moon)
      const s=i===1 ? -1 : 1
      const note=hold(p,open,song,swimTime,playTime)
      const singing=(note+call)*(.67+.3*sin((t-i*.34)*2.82+time(wail)))
      const diveAge=t-time(slap)-.19*i
      const startX=[1.67,-1.34,-.28][i], startZ=[.12,-.07,.69][i]
      const basinX=[-3.63,-4.89,4.68][i], basinZ=[-.95,-1.64,-1.58][i]
      const plummet=dive*(1-come)
      if (p<moon) {
        const yaw=turn([.72,-.36,.19][i],s*east,dive)+s*.52*hold(p,playTime,cold,near,caught)
        const lift=sin(PI*plummet)
        const x=mix(startX,s*(4.72+i*.27),plummet)
        const z=mix(startZ,[-.21,-.24,1.15][i],plummet)
        a.place(x,z,turn(yaw,.81,come),-.445+.72*lift-1.72*plummet,2.08*plummet,-.12+.06*i)
        a.pose('sit',1-plummet)
        a.watch(p>=exception?peter:wendy,hold(p,near,caught,slap,4))
        a.mood.lids=1-ease(t,time(press)+i,time(open)-1+i)
        a.mood.tilt+=.29*peak(p,steal,comb,creep)
        a.mood.smile=.51*peak(p,near,caught,plunge)+.21*come
        a.mood.brow=-.61*peak(p,sit,cheek,gift)
        a.visible=plummet<.928
      } else {
        const attack = i===2?time(first):time(second)
        const tail=i===1?0:peak(t,attack-.68,attack,attack+.61)
        const fall=hold(p,peril,bed,bed,shower)+ease(t,time(join)+.27*i,time(hide)-.33*i)
        const sneak=(i===0 ? d.u(p,hide,spy) : i===2 ? d.u(p,johns,launch):0)
        const returnHead=i===2?copied:0
        const crown=water+.48-.14*ease(p,shower,make)+.041*sin(i+t*2.32)
          +.19*call+.19*parry*(i===2?1:0)-.94*(fall-sneak)
          -.177*sneak+.47*returnHead
        const x=basinX+.12*sin(t*.75+i) + (i===0?-1.63*sneak:0)
        const z=basinZ+(i===0?1.17*sneak:0)
        // Roll back and bring the actual six-joint tail up over the
        // surface. The cupped fan accelerates the ball, not her hands.
        swim(a,x,mix(z,-1.59,tail),i===2?west:east,crown+.41*tail,
          .16+.08*cos(t*2+i)-.3*tail,-.08*tail)
        a.mood.swing=tail
        a.mood.lids=.61*peak(p,peril,bed,shower)
        a.mood.bend-=.19*call
        a.mood.nod-=.34*call+.44*returnHead
        a.mood.smile=.38*crowd+.22*tail
        a.watch(p>=spy?john:vec(i===2?-4.5:4.5,2.4,-1.67),1-call)
        a.visible=crown>water-.54
      }
      a.mood.damp=1
      a.mood.jaw=singing*.64
      a.mood.round=singing
      a.mood.nod-=.18*singing
      a.mood.wind=.31+.25*singing
      diving[i](s*(3.49+.41*i),startZ,(diveAge+.25)/1.53,i===0?1.21:.82)
      vanish[i](basinX,basinZ,(t-time(hide)+1.27-.36*i)/1.22,.92)
    }
    kick[0](4.01,-1.62,(t-time(first)+.31)/1.12,.63)
    kick[1](-3.59,-1.59,(t-time(second)+.31)/1.13,.61)
  })

  d.contact((p,t)=>{
    const careless=hold(p,swimTime,steal,creep,caught)
    for(const [i,a] of sisters.entries()) {
      const brush=combs[i]
      brush.visible=a.visible && p<4 && (i===0 || p<plunge)
      const pull=.5-.5*cos((t-time(comb))*1.47+i*.72)
      const stroke=a.at('head',-.14,.19-.295*pull,.023-.067*pull)
      if(brush.visible) {
        const hand=a.hand('right',stroke,careless,.66)
        brush.position.copy(hand)
        brush.rotation.set(.03,a.yaw+.62,-.12+.33*pull,'YXZ')
      }
    }
    const breaststroke=hold(p,open,swimTime,cold,regret)
    boys.forEach((a,i)=>{
      if(a.visible) scull(a,t*(2.68+.117*i)+i,breaststroke)
    })
    if(wendy.visible) {
      scull(wendy,t*1.86,hold(p,swimTime,steal,comb,creep))
      wendy.hand('right',wendy.at('eyeR',0,0,.041),peak(p,slap,insult,exception),.08)
    }
    if (p>=chat && p<4) {
      // Carry one physical comb throughout. Both hands take it for a
      // brief overlap at each exchange; there is no second copy in her hair.
      const take=d.u(p,chat,cheek), give=ease(p,cheek,thanks)
      const out=vec(1.95,.514,.55), across=vec(2.369,.449,.82)
      const from=jade.hand('right',out,take*(1-ease(p,cheek,gift)),.47)
      const hand=peter.hand('left',out.clone().lerp(across,give),take,.66)
      const catchIt=wendy.hand('right',across,ease(p,sit,thanks),.52)
      combs[0].position.copy(from).lerp(hand,ease(p,sit,cheek)).lerp(catchIt,ease(p,gift,thanks))
      combs[0].rotation.set(.14,.25,.12+.62*(1-give))
    }
    const toss=peak(t,time(goal)-.43,time(goal),time(goal)+.64)
    const catchIt=peak(t,time(save)-.55,time(save),time(save)+.66)
    coral.hand('right',coral.local(-.27,1.78,.38),toss,.09)
    silver.hand('left',silver.local(.23,1.89,.24),catchIt,.04)
    const trick=hold(p,spy,johns,header,copy)
    for (const s of [-1,1]) john.hand(s>0?'left':'right',john.local(s*.16,.859,-.22),trick,.29)
    nibs.hand('left',nibs.local(.19,1.87,.19),peak(t,time(launch)-.68,time(launch),time(launch)+.42),.12)
    const centre=vec(0,3.25,-1.7)
    const rebound=(a:Performer)=>{
      // Fit her tail now: the ordinary finish pass follows the contacts.
      a.detail(t)
      return a.at('fluke').add(vec(0,size,0))
    }
    const above=(a:Performer,left=false)=>a.grip(left?'left':'right').add(vec(0,size,0))
    if(p<goal) {
      volley(t,[time(make),vec(-4.56,-.39,-1.62),2.71],
        [time(rainbowWater),vec(.25,3.09,-1.66),.31],
        [time(first),vec(3.98,.57,-1.62),2.52,()=>rebound(silver)],
        [time(second),vec(-3.53,.51,-1.59),.66,()=>rebound(jade)],
        [time(keep),vec(-.3,3.22,-1.7),.11],
        [time(breakUp),centre,0])
    } else if (p<join) {
      volley(t,[time(goal),vec(-4.56,.125,-1.68),2.89,()=>above(coral)],
        [time(save),vec(4.49,.368,-1.57),1.71,()=>above(silver,true)],
        [time(many),vec(1.09,2.79,-1.73),.45],
        [time(pretty),vec(-4.61,-.32,-1.63),0])
    } else {
      volley(t,[time(spy),vec(-6.19,-.345,-.49),.79],
        [time(launch),vec(-4.19,.25,-.47),.61,()=>above(nibs,true)],
        [time(header),vec(-3.68,.57,.36),2.67,()=>forehead(john)],
        [time(copy),vec(4.4,.47,-1.57),1.67,()=>forehead(silver)],
        [time(markLeft),vec(-3.57,1.39,.33),0])
    }
    bask.copy(jade.eye).lerp(wendy.eye,hold(p,creep,plunge,insult,exception))
    const main=p<join ? (p<moon && peter.visible?peter:jade) : john
    play.copy(main.eye)
    play.y=max(-.11,play.y)
    if(ball.visible) play.copy(ball.position)
    catchLight(t,.36+.63*hold(p,bed,shower,save,pretty))
  })
}
