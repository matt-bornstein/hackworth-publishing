import { ease, hold, peak, vec, type Direction, type Performer } from '../direction'
import { east, west, type Watch } from './company'

export function discipline(d:Direction,{hook,crew}:Watch,teynte:Performer) {
  const {smee}=crew
  d.s.view(-1.227,4.129,-2.984,2.636,1.329)
  d.guide(hook)
  d.guide(crew.cecco,'Cecco and the watch',true)
  d.cue(25,'A last silent instant at the elbow of the still industrious bo’sun.')
  const rage=d.word(25,'cry of rage','Red points in the eyes; air into the chest. Smee continues to wind.')
  const rise=d.word(25,'raised','One violent sweep of the iron out to the side and up.')
  const high=d.word(25,'head','Take the measure of Smee’s crown with the point. Stop well clear.')
  const check=d.word(25,'did not tear','All movement drains out of the wrist. A look at the piece of work below it.')
  const cause=d.cue(26,'His own voice surprises him; his lips scarcely move on the question.')
  const form=d.word(26,'good form','Smee, then the iron again. Shut his eyelids almost all the way.')
  const verdict=d.cue(27,'Drop the hand. There is only one possible answer.')
  const wilt=d.cue(28,'A moment on unlocked knees, the fingers plucking at his wet collar.')
  const fall=d.word(28,'fell forward','Turn away from Smee and crumple at waist and knees, the good hand down first.')
  const flower=d.word(28,'cut flower','Hat, head and finally iron droop. The machine coasts to a stop.')
  const relief=d.cue(29,'One eye opens. The four carriers get up in succession.')
  const release=d.word(29,'relaxed','Cards abandoned, shoulders and weight come off both rails.')
  const reel=d.word(29,'dance','A wild half figure, no one keeping time with anyone else.')
  const feet=d.word(29,'feet at once','Hook is up in one spring, already heading across the waist.')
  const water=d.word(29,'bucket','The knees straighten and the slack mouth shuts hard.')
  const command=d.cue(30,'A single sweep of the claw cuts through the dance.')
  const still=d.word(30,'hushed','He checks first the nearest and then the farthest man. No one moves.')
  const chain=d.word(30,'chained','A questioning turn of the wrist to the quartermaster at the stairs.')
  const answer=d.cue(31,'Teynte answers from the companion lip and starts down.')
  const order=d.cue(32,'Hook beckons almost lazily with the left fingers: up.')
  const lift=d.word(32,'hoist','Teynte turns in the hold as the order reaches him.')
  const stop=(p:number)=>hold(p,rise,high,form+.167,verdict+.831)
  const down=(p:number)=>hold(p,fall-.065,flower,reel,feet+.048)
  d.block((p,t)=>{
    const freeze=stop(p), bend=down(p), fury=hold(p,25,rage,high,check+.114)
    const shout=hold(p,reel,feet,command+.29,still)
    hook.route(p,[25,-2.629,2.785,west],[rise,-2.681,2.806,west],
      [high,-2.74,2.817,west],[verdict,-2.74,2.817,west],
      [wilt,-2.512,2.485,-2.887],[fall,-2.39,2.18,2.391],[flower,-2.27,1.995,2.278],
      [reel,-2.27,1.995,2.278],[feet,-1.947,1.819,east],[water,-.28,1.147,east],
      [command,1.319,1.109,east],[still,2.927,.945,2.295],[chain,4.071,.673,west],
      [answer,4.18,-.1,west],[lift,4.18,-.1,west])
    hook.pose('kneel',bend)
    hook.pose('brace',.61*peak(p,reel,reel+.057,feet))
    hook.mood.bend=.162*freeze+.199*peak(p,verdict,wilt,fall)+.979*bend-.096*shout
    hook.mood.twist=.118*fury-.17*peak(p,verdict,wilt,flower)+.141*shout
    hook.mood.lean=-.133*peak(p,rage,rise,high)+.161*bend
    hook.mood.nod=.245*peak(p,check,cause,form+.16)+.237*bend-.161*shout
    hook.mood.tilt=-.217*peak(p,high,check,cause)+.148*peak(p,cause,form,verdict)
    hook.mood.brow=-.72*fury+.592*peak(p,check,cause,form)-.76*shout
    hook.mood.lids=.706*peak(p,cause,form,verdict+.38)+.86*bend
    hook.mood.grief=.314*peak(p,check,form,verdict)+.83*hold(p,verdict,wilt,relief,release)
    hook.mood.jaw=.52*fury+.17*peak(p,fall,flower,relief)
    hook.mood.tears=.35*peak(p,cause,wilt,reel)
    hook.mood.smile=-.204*fury-.311*shout
    hook.mood.flush=.18+.812*fury+.73*shout
    hook.mood.pupil=2.72-.751*fury+.42*bend-.89*shout
    hook.mood.swing=.28*Math.sin(t*5.8)*peak(p,reel,feet,water)
    const contemplate=hold(p,high,check,cause,form)
    hook.watch(smee,(1-contemplate)*(1-ease(p,form,verdict)))
    hook.watch(vec(-3.319,1.55,2.717),contemplate)
    hook.watch(crew.bill,peak(p,relief,feet,command))
    hook.watch(crew.starkey,peak(p,water,command,still))
    hook.watch(teynte,ease(p,still,chain))
    teynte.mood.nod=.23*peak(p,chain,answer+.32,lift)
    teynte.mood.grief=.32*peak(p,reel,still,chain)
    teynte.pose('brace',.53*peak(p,order,lift,33))
  })
  d.contact((p,t)=>{
    const pause=stop(p), start=peak(p,rage,rise,high)
    const hard=hold(p,rise,high,form,verdict)
    // Above the crown in deck coordinates. The bo’sun is looking down;
    // using the tilted head's +Y would move the iron towards his work.
    const raised=smee.at('head').add(vec(.074,.412,.04))
    raised.y+=.097*(1-hard)+.003*hard*Math.sin(17*t)
    hook.hand('right',hook.local(-.377,1.69,.209),start*.91)
    hook.hand('right',raised,pause,.96,.96,vec(0,-1,0))
    hook.hand('left',hook.at('neck',.061,-.086,.129),peak(p,verdict,wilt,fall),.66,.38)
    const knee=down(p)
    hook.hand('left',hook.local(.255,.043,.742),knee,.099,.091,vec(0,-1,0))
    hook.hand('right',hook.local(-.271,.229,.645),knee,.47)
    const cut=hold(p,reel,feet,command+.097,still)
    hook.hand('right',hook.local(-.34+.47*ease(p,water,command),1.411,.477),cut)
    const beckon=hold(p,answer,order,32.834,33)
    hook.hand('left',hook.local(.15,1.047+.316*ease(p,order,lift+.277),.493),beckon,.62,
      .094+.819*peak(p,lift,lift+.352,33),vec(0,1,0))
  })
}
