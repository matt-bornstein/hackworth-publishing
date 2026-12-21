import { ease, hold, mix, peak, ramp, vec, type Direction, type Performer } from '../direction'
import { animal } from '../fauna'
import { prop } from '../props'
import { cos, face, focus, half, hostess, occupied, pi, reach, sin, type House } from './house'

export function ordinary(d: Direction, h: House) {
  const w = hostess(d), peter=d.actor('peter',-.325,-.81), john=d.actor('johnIsland',.325,-.81)
  const michael=d.actor('michaelIsland',.975,-.81), wolf=animal(d.s,'whelp')
  const company = [w,peter,john,michael]
  const games = company.slice(1).map(()=>prop(d.s,'ball'))
  d.cue(15,'The inventor stops an expedition at the door. Wendy has something better in her palm.')
  const invent=d.word(15,'Peter invented','Turn the captain away from his tree and set him face to face with an empty stool.')
  const help=d.word(15,'Wendy’s help','She gives him a stitched ball, with great ceremony.')
  const fascinated=d.word(15,'fascinated','Balance it, transfer it and peer underneath it.')
  const bored=d.word(15,'no more interest','Let it roll right off his palm at the very instant his interest expires.')
  const gamesEnd=d.word(15,'his games','Wendy catches it up before it escapes under the bed.')
  const converse=d.word(15,'pretending not','Begin the game proper. No swords, no threats; just three red balls.')
  const tradition=d.word(15,'John and Michael','His brothers demonstrate how it is done at home.')
  const stool=d.word(15,'sitting on stools','Down on four mushrooms; Michael checks that the captain is watching.')
  const throwAt=d.word(15,'flinging','John and Michael lead, Peter tries an extra-high throw.')
  const air=d.word(15,'in the air','Three stitched seams turn in mid-air; catch with the opposite hand.')
  const push=d.word(15,'pushing','Peter pushes John by the near shoulder. The impulse travels one place down.')
  const reply=d.word(15,'each other','Michael pushes back; all three come upright in time to go out.')
  const walk=d.word(15,'going out','A properly improving walk, arms swinging as though on a parade.')
  const loop=d.word(15,'walks','Round the far seat and out into the eastern passage without so much as looking for prey.')
  const back=d.word(15,'coming back','Turn the column inward; Wendy inspects three completely unspotted coats.')
  const bear=d.word(15,'grizzly','Present their hands: not a single trophy.')
  const nothing=d.word(15,'doing nothing','Peter folds his hands and tries the unprecedented sensation of doing absolutely nothing.')
  const solemn=d.word(15,'solemn','Compress the mouth into a remarkably straight line.')
  const still=d.word(15,'sit still','The corners threaten to give him away. Michael nearly spoils it.')
  const comic=d.word(15,'comic','One shoulder goes, then both; he cannot help smiling.')
  const boast=d.word(15,'boasted','Lay a hand on the heart and offer a much improved pulse for inspection.')
  const health=d.word(15,'his health','John obligingly feels the wrist.')
  const suns=d.word(15,'several suns','Repeat the sun’s passage over four people who have not moved from the stools.')
  const pretend=d.word(15,'pretend to be delighted','The brothers break into two different quite unconvincing demonstrations of joy.')
  const warning=d.word(15,'otherwise','Catch their eye: stop them in the act of letting their faces drop.')
  const severe=d.word(15,'severely','They restore both grins at once.')

  d.s.view(-.27,2.53,.05,-.5,.89)
  focus(d,'An ordinary adventure',()=>face(peter))
  const fly = (p:number,i:number) => ramp(p,mix(tradition,throwAt,[1,.86,.94][i]),mix(air,push,[.97,.66,.84][i]))
  const shove = (p:number) => peak(p,push,reply,walk)
  const returnPush = (p:number) => peak(p,reply,mix(reply,walk,.67),walk)
  const silly = (p:number) => peak(p,still,comic,boast)
  d.block((p,t)=>{
    for (let i=0;i<4;i++) h.stool(i,1)
    h.curtains(0)
    h.pot(0)
    h.lamp(.88-.24*sin(pi*3*ramp(p,suns,pretend))**2)
    d.s.exposure=1-.27*sin(pi*3*ramp(p,suns,pretend))**2
    w.route(p,[15,.12,.65,.91],[invent,-.68,.51,1.52],[help,-.68,.51,1.52],
      [fascinated,-.74,.85,1.98],[bored,-.91,.85,1.84],[gamesEnd,-.61,.55,1.12],
      [converse,-.84,.23,2.74],[tradition,-.975,-.81,0])
    w.pose('kneel',peak(p,bored,gamesEnd,converse))
    peter.route(p,[15,2.42,-1.31,2.18],[invent,.36,.28,-1.27],[help,-.054,.51,-half],
      [fascinated,-.054,.51,-half],[bored,-.054,.51,.7],[gamesEnd,.32,.07,1.43],
      [converse,-.29,.24,-1.58],[tradition,-.325,-.81,0])
    if (p<converse) {
      john.place(1.48,.53,-1.78)
      michael.place(.95,1.65,-2.64)
    } else if (p<tradition) {
      john.route(p,[converse,1.48,.53,-1.78],[tradition,.325,-.81,0])
      michael.route(p,[converse,.95,1.65,-2.64],[tradition,.975,-.81,0])
    }
    company.forEach((a,i)=>{
      if (p<tradition) return
      const x=h.seats[i][0]
      if (i>0 && p>=walk && p<bear) {
        const lane=4.71-.36*(i-1)
        a.route(p,[walk,x,-.81,.49],[loop,1.17+i*.642,2.32,.63],
          [mix(loop,back,.53),2.94+i*.18,lane,half],[back,4.575+.41*(i-1),lane,half],
          [mix(back,bear,.24),4.63+.42*(i-1),lane,-half],
          [mix(back,bear,.5),2.84+.19*i,lane,-2.58],[bear,x,-.81,0])
      } else occupied(a,h,i,i ? hold(p,tradition,stool,reply,walk)+ease(p,bear,nothing) : ease(p,tradition,stool))
    })
    w.watch(p<invent?john:p<gamesEnd?peter:p<converse?vec(-.4,.12,.6):p<air?john:p<loop?peter:p<bear?michael:peter)
    w.mood.smile=.29+.42*peak(p,invent,help,bored)+.45*silly(p)
    const impulse = shove(p), reverse = returnPush(p)
    peter.mood.brow=.53*peak(p,help,fascinated,bored)-.49*peak(p,pretend,warning,severe)
    peter.mood.bend=.17*peak(p,invent,help,fascinated)+.1*silly(p)*sin(8.1*t)
    peter.mood.lean=-.19*impulse-.097*peak(p,boast,health,suns)
    peter.mood.smile=.43-.56*hold(p,bear,nothing,still,comic)+.39*silly(p)-.4*ease(p,pretend,warning)
    peter.mood.tilt=.31*peak(p,invent,fascinated,bored)
    peter.mood.nod=-.123*peak(p,back,bear,nothing)
    peter.watch(p<invent?w:p<fascinated?vec(-.32,.94,.59):p<bored?vec(-.04,1.14,.69):
      p<gamesEnd?vec(3.45,1,-1.47):p<converse?w:p<walk?john:p<back?vec(4.5,1.18,4.35):p<boast?w:p<pretend?john:michael)
    john.watch(p<tradition?peter:p<push?michael:p<reply?peter:p<bear?w:peter)
    michael.watch(p<throwAt?peter:p<bear?john:peter)
    john.mood.lean=-.29*impulse+.21*reverse
    michael.mood.lean=-.32*peak(p,push,reply,walk)+.24*reverse
    const bluff=hold(p,suns,pretend,pretend,warning)+ease(p,warning,severe)
    john.mood.smile=.07+.74*bluff
    michael.mood.smile=.18+.61*bluff+.37*silly(p)
    john.mood.brow=.47*bluff
    michael.mood.jaw=.41*bluff
    michael.mood.nod=.17*bluff*sin(14*ramp(p,pretend,severe))
    company.slice(1).forEach((a,i)=>{
      const flight=fly(p,i)
      a.watch(vec(a.x,1.61+.44*(i===0?1:0),a.z+.29),sin(pi*flight))
      a.mood.nod-=.18*sin(pi*flight)
    })
    wolf.root.position.set(-1.83,0,mix(.805,-.46,ease(p,gamesEnd,stool)))
    wolf.root.rotation.y=2.1
    wolf.sample({phase:t,walk:peak(p,gamesEnd,tradition,stool),stride:3.21*ease(p,gamesEnd,stool),tail:.84,
      turn:-.51*peak(p,walk,back,bear),pitch:-.48*peak(p,throwAt,air,push),sleep:peak(p,nothing,solemn,comic)})
  })
  d.contact(p=>{
    const transfer=ease(p,invent,help)
    const first=w.hand('left',vec(-.359,.942,.58),transfer*(1-ease(p,help,fascinated)),.56)
    const second=peter.hand('right',first,peak(p,invent,help,fascinated),.58)
    const roll = ease(p,bored,gamesEnd)
    const catchIt = w.hand('right',vec(-.364,.162,.61),peak(p,bored,gamesEnd,converse),.6)
    if (p<converse) {
      const ball = games[0]
      ball.position.copy(first).lerp(second,transfer)
      const palm=peter.hand('left',reach(peter,.121,1.008,.205),peak(p,help,fascinated,bored),.4)
      ball.position.lerp(palm,ease(p,help,fascinated))
      ball.position.lerp(catchIt,roll)
      ball.position.y+=.239*peak(p,help,mix(help,fascinated,.53),fascinated)-.17*sin(pi*roll)
      ball.rotation.x=9*roll
      if (p>=gamesEnd) {
        const rejoin=ease(p,gamesEnd,converse)
        const receive=peter.hand('right',reach(peter,-.111,.807,.197),rejoin,.56)
        ball.position.lerp(receive,rejoin)
      }
    }
    games.forEach((ball,i)=>{
      const a:Performer=company[i+1]
      if (p<converse && !i) return
      const u=fly(p,i), prop=hold(p,tradition,stool,push,reply)
      const right=a.hand('right',reach(a,-.133,.756-.063*i+.139*sin(pi*u),.201),prop*(1-u),.51)
      const left=a.hand('left',reach(a,.132,.751-.063*i+.06*sin(pi*u),.188),u*prop,.51)
      ball.position.copy(right).lerp(left,u)
      ball.position.y+=[1.26,.91,.755][i]*4*u*(1-u)
      const drop = ease(p,push,walk)
      const rest = vec(h.seats[i+1][0]+.198,.047,-.494+.12*i)
      ball.position.lerp(rest,drop)
      ball.position.y+=.074*sin(2*pi*drop)**2
      ball.rotation.x=8*u+17*drop
    })
    peter.hand('left',john.at('armR'),shove(p),.14)
    john.hand('left',michael.at('armR'),shove(p),.21)
    michael.hand('right',john.at('armL'),returnPush(p),.11)
    const wrists=hold(p,comic,boast,health,suns)
    peter.hand('right',peter.at('chest',-.051,.077,.149),wrists,.22)
    const pulse = peter.hand('left',reach(peter,.294,.762,.158),wrists,.21)
    john.hand('right',pulse,peak(p,boast,health,suns),.6)
    for (const s of [-1,1]) {
      const hand=s<0?'right':'left'
      peter.hand(hand,reach(peter,.028*s,.548+.024*s,.124),hold(p,bear,nothing,still,comic),.29)
      michael.hand(hand,reach(michael,.184*s,1.029,.06),peak(p,suns,pretend,warning),.02)
      john.hand(hand,reach(john,s*(.109+.078*cos(pi*4*ramp(p,suns,warning))),.829,.21),
        peak(p,suns,pretend,warning),.07)
    }
  })
}
