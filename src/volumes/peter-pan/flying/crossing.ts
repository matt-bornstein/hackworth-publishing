import { ease, hold, peak, ramp, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import {
  axis, company, cos, course, fly, guides, indicate, into, place, sin, tau, type Course, type Land,
} from './air'
import { navigators, snatch } from './birds'
import { spray, trail } from './wake'

export function spires(d:Direction,set:Land) {
  const start=d.cue(d.start,'Peter hangs on the last window draught. Give Wendy directions with tremendous conviction.')
  const right=d.word(1,'right','Flick out two fingers; the second choice is made after the first has left his hand.')
  const straight=d.word(1,'straight on','Bring the finger back across his body, contradicting the first bearing.')
  const confide=d.word(2,'told Wendy','Wendy turns in the stream to commit the bearing to memory.')
  const birds=d.word(2,'birds','Two much better navigators come down the north wind.')
  const map=d.word(2,'carrying maps','The gull unrolls an entire quadrant in its beak.')
  const corner=d.word(2,'windy corners','The smaller chart folds against its owner; neither navigator can turn here.')
  const lost=d.word(2,'sighted it','Let the two charts sail straight past the spire.')
  const invent=d.word(2,'anything','A tiny betraying shrug. Tink goes ahead on quite a different course.')
  const trust=d.word(3,'trusted','The brothers fall into the wake, each trying to be the nearer.')
  const joy=d.word(3,'delights','Peter dips the inside shoulder; give him the narrow line.')
  const circle=d.word(3,'circling','Four displaced helixes turn round the weather-vane.')
  const spire=d.word(3,'church spires','John secures his hat on the outside of the bend.')
  const fancy=d.word(3,'fancy','Peel off on the rising side of the spiral.')
  const run=d.word(4,'raced','Michael gets the start before John has straightened up.')
  const handicap=d.word(4,'getting a start','John comes after him with a powerful scissoring kick.')
  const recall=d.word(5,'contempt','The boys throw back matching scornful looks.')
  const fine=d.word(5,'fine fellows','Michael attempts a turn without kicking; he cannot quite do it.')
  const room=d.word(5,'fly round a room','John makes a room-sized square between his hands; together they clear the skyline.')
  const {peter,wendy,john,michael,tink}=company(d)
  guides(d,peter,michael)
  navigators(d,map,corner,lost)
  const [x,,z]=set.spire
  const wings=[
    [peter,0,.11,[.04,1.66,.34,1.12,.45,-.09],[-1.01,2.02,-2.53,-.14,1.19,.38],[.66,1.82,-2.6,1.09,1.09,-.32],[2.9,3,-4,2.3,1.23,-.06]],
    [wendy,.48,.25,[1.01,1.46,.04,-1.02,.58,.16],[-.19,1.86,-1.93,-.34,.75,.19],[-.64,1.95,-.86,.81,.61,-.24],[2.42,2.5,-1.1,1.43,.94,-.11]],
    [john,-.6,.59,[-1.04,1.65,-.35,1.28,.83,-.26],[-1.3,2.22,-4,.41,1.23,.46],[-.98,2.41,-1.76,.32,.76,.27],[3.93,2.42,-1.04,1.74,1.28,.03]],
    [michael,-.21,.86,[-.63,1.24,1.04,2.34,.24,-.14],[-.56,1.64,-3.48,-.27,.54,.47],[-.83,1.81,.18,1.06,.86,-.04],[4.62,2.35,.24,1.85,.97,-.26]],
  ] as const
  const paths=wings.map(([a,offset,kick,open,enter,peel,end],i)=>{
    const launch=a===john ? handicap : a===michael ? run : fancy
    const lane=course(d,[start,...open],[birds,open[0]+.29,open[1]+.46,open[2]-.83,1.71,.87,-.21],
      [invent,open[0]-.18,open[1]+.14,open[2]-1.32,-.93,.84,.19],[joy,...enter],
      [launch,...peel],[recall,...end],[fine,end[0]-.34,end[1]+.34,end[2]+.51,.7,.48,.24],
      [d.end,end[0]+2.08,3.91+.41*i,end[2]-2.91,2.45,1.22,-.3])
    return (t:number)=>{
      const u=ramp(t,d.phase(joy),d.phase(fancy))
      const bend=hold(t,d.phase(trust),d.phase(joy),d.phase(fancy),d.phase(run))
      const angle=tau*(.74*u+.26*ease(u,0,1))+offset
      const radius=3.25+.21*sin(angle*2+i)
      const spiral:Course=[x+radius*cos(angle),2.21+.41*i+.67*sin(angle+.38*i)+.58*u,
        z+radius*sin(angle),-angle,1.21-.22*cos(angle),.56+.21*sin(angle)]
      const body=into(lane(t),spiral,bend)
      body[1]+=.61*peak(t,d.phase(launch),d.phase(recall)-.46,d.phase(recall))
      body[5]-=.28*peak(t,d.phase(circle),d.phase(spire),d.phase(fancy))
      fly(a,t+i*.63,body,kick)
    }
  })
  const spark=course(d,[1,-.24,2.23,.28,1.19,.5,0],[straight,1.99,2.41,.77,2.14,.8,.36],
    [confide,.74,2.18,-.93,-2.21,.98,-.38],[map,-2.32,2.3,-1.2,-1,.64,.13],
    [lost,2.24,3,-.1,1.3,1.1,.1],[trust,-1.74,2.65,-3.35,-2.1,1.3,.1],
    [spire,-1.79,5.78,-2.6,.2,.14,.23],[fancy,.38,2.81,-1.17,1.26,1.02,.58],
    [recall,4.36,3,-2.21,1.7,.91,-.42],[d.end,9.1,4,-6,2,1,0])
  d.block((p,t)=>{
    paths.forEach(path=>path(t))
    fly(tink,t,spark(t),.05)
    const shrug=peak(p,lost,invent,trust), together=1-ease(p,trust,circle)
    peter.watch(wendy,together)
    peter.mood.smile=.41+.38*shrug
    peter.mood.tilt+=.24*shrug
    peter.mood.brow=.27*shrug
    wendy.watch(peter,together)
    wendy.mood.nod+=.18*peak(p,straight,confide,birds)
    wendy.mood.smile=.4+.26*ease(p,joy,circle)
    const back=hold(p,handicap,recall,fine,room)
    for (const a of [john,michael]) {
      a.watch(peter,together)
      a.watch(a===john ? michael : john,back)
      a.mood.twist-=.44*back
      a.mood.smile=.39+.42*back
      a.mood.brow=-.33*back
    }
  })
  d.contact((p,t)=>{
    const draw=hold(p,start,right,straight,confide)
    indicate(peter,'left',vec(8,2,-3),draw)
    const other=hold(p,right,straight,confide,birds)
    indicate(peter,'right',vec(-6,3,-13),other)
    const holdOn=hold(p,circle,spire,fancy,run)
    john.hand('left',john.at('head',.096,.113,.093),holdOn,.56)
    for (const s of [-1,1]) {
      const square=hold(p,recall,fine,room,d.end)
      john.hand(s>0 ? 'left' : 'right',john.local(s*.245,1.34+.13*sin(t*3),.38),square,.65,.09)
    }
  })
}

export function plunge(d:Direction,set:Land) {
  const start=d.cue(d.start,'Wendy takes a quick look back at the others, and a much longer look for land.')
  const doubt=d.word(6,'how long ago','The coast has gone. Fly with one hand shading the eyes.')
  const sea=d.word(6,'over the sea','Michael points down; John counts the second sea.')
  const nights=d.word(6,'third night','Recount on the other hand; the sum is no better.')
  const cold=d.word(7,'very cold','Their elbows close in; Wendy rubs each sleeve with the opposite hand.')
  const warm=d.word(7,'too warm','Turn their throats up into the sun.')
  const empty=d.word(7,'hungry','Michael tests an empty stomach with both hands.')
  const feed=d.word(7,'feeding them','Peter sees a gull, the children are still looking for a table.')
  const chase=d.word(7,'pursue birds','Go downwind of the bird before overtaking it.')
  const mouth=d.word(7,'their mouths','A corner of the crust is showing beyond the bill.')
  const take=d.word(7,'snatch it from them','Close the left hand on the torn end; the gull lets go.')
  const turn=d.word(7,'birds would follow','Offer the heel to Michael but look over the other shoulder.')
  const back=d.word(7,'snatch it back','Catch the opposite corner in the yellow bill. Peter opens his fist.')
  const miles=d.word(7,'chasing each other','Now even the other gull joins the chase.')
  const part=d.word(7,'parting','One wide turn in opposite directions.')
  const goodwill=d.word(7,'good-will','Salute the receding white wings.')
  const worry=d.word(7,'gentle concern','Wendy looks from the empty fingers to Peter’s pleased face.')
  const butter=d.word(7,'bread and butter','A little domestic spreading gesture with no bread under it.')
  const yawn=d.word(8,'sleepy','Michael tries to hide a yawn in his wrist.')
  const nod=d.word(8,'popped off','The chin reaches the chest before the feet drop.')
  const sink=d.word(8,'down they fell','A first short fall. John kicks himself awake.')
  const laugh=d.word(8,'funny','Peter cocks his head and watches the experiment.')
  const again=d.word(9,'again','He is laughing before the fall.')
  const drop=d.word(9,'suddenly dropped','Michael loses all the lift in his shoulders.')
  const help=d.word(10,'Save him','Wendy reaches; her hand catches only the wind.')
  const below=d.word(10,'cruel sea','The boy dwindles below the edge; Peter lets the distance open.')
  const dive=d.word(10,'dive through','Roll head-first into a steepening dive, then overtake the fall.')
  const catchHim=d.word(10,'catch Michael','Close both hands under his upper arms. Take the weight before turning up.')
  const strike=d.word(10,'strike the sea','One crest of spray under the toes; neither child goes in.')
  const lovely=d.word(10,'lovely','Climb in a long turning arc with Michael still in both hands.')
  const last=d.word(10,'last moment','Set the little boy flying again, one arm before the other.')
  const proud=d.word(10,'cleverness','Admire the hands that did it. No look back at the boy.')
  const bored=d.word(10,'cease to engage','Catch sight of something quite unrelated off to windward.')
  const letGo=d.word(10,'let you go','Wendy closes up to her little brother; Peter has already turned away.')
  const sleep=d.word(11,'sleep in the air','Eyes shut before the feet come up.')
  const float=d.word(11,'lying on his back','Rotate about the hips and let the arms hang down.')
  const puff=d.word(11,'blew','Michael blows experimentally at the feet.')
  const fast=d.word(11,'faster','Accelerate the sleeper without waking him.')
  const {peter,wendy,john,michael,tink}=company(d)
  guides(d,wendy,michael)
  snatch(d,peter,chase,take,miles,back)
  const gull=animal(d.s,'gull')
  const gullPath=course(d,[feed,8,4,-6,-1,0,0],[mouth,2,2.93,-2,-.58,-.08,.32],
    [miles,2.93,2.3,-3.28,2.61,-.17,.81],[goodwill,-1.8,3,-1.72,-1.53,.16,.21],
    [worry,-8.1,4,-7,-2.25,-.29,-.2],[butter,-18,7,-18,-2.34,0,0])
  const wing=course(d,[start,-1.26,1.76,-.37,.72,.91,-.21],[nights,-1.9,2.17,-1.8,-1.39,.87,-.37],
    [warm,-1.52,1.96,-.14,.38,.23,.23],[feed,-1.28,2.33,-1.61,-1.1,.79,.23],
    [chase,-2.72,1.82,-.82,1.28,1.38,.66],[take,-.64,1.7,-.24,.41,.66,-.17],
    [turn,.62,2.1,-1.41,1.01,.89,-.43],[back,.36,1.65,-.05,.48,.63,.28],
    [miles,2.47,2.2,-.86,1.7,1.34,.39],[part,2.14,2.94,-3.86,-2.14,.97,.71],
    [goodwill,.83,1.94,-1.73,-.66,.51,-.18],[butter,-1.14,2.34,-.45,.93,.71,.27],
    [laugh,-.99,2.2,-2.51,1.83,.66,-.17],[again,-2.22,2.64,-2.94,1.55,.87,.34],
    [below,-2.33,2.97,-3.37,2.8,1.09,-.35],[dive,-2.24,2.66,-4.08,2.71,2.19,-.55],
    [catchHim,-.02,-3.83,-12.81,.04,.82,.03],[lovely,.69,-2.73,-11.58,.32,.61,-.07],
    [last,.95,1.55,-3.8,.58,.61,.48],[proud,-.13,1.66,-.45,-1.09,.34,.11],
    [bored,-2.31,2.6,-3.64,-2.02,1.01,-.29],[letGo,-.68,2.09,-.84,.62,.78,.34],
    [sleep,.14,1.77,-.37,-1.2,-.18,-.22],[float,.05,1.82,-.44,-1.49,-1.52,.03],
    [puff,.31,1.89,-.72,-1.58,-1.57,-.06],[fast,2.18,2.25,-1.03,-1.61,-1.54,.1],
    [d.end,4.58,2.47,-1.72,-1.79,-1.47,.03])
  const [nx,ny,nz]=set.nadir
  const boy=course(d,[start,1.56,1.53,-.56,-.82,.79,.31],[sea,1.27,1.4,-1.53,2.81,1.11,-.2],
    [cold,.97,1.56,-2.3,-1.76,.36,.18],[empty,1.48,1.37,-.91,-.86,.44,-.21],
    [take,1.47,1.82,-1.72,-.96,.76,.16],[turn,1.55,1.87,-.98,-1.25,1.07,.19],
    [miles,.73,1.24,-1,1.29,1.25,-.14],[part,2.41,1.6,-2.77,-2.11,.76,-.23],
    [worry,.58,1.55,-1.47,-.56,.39,-.17],[yawn,.34,1.77,-2.46,.25,.42,-.02],
    [nod,.85,1.91,-2.96,.86,.76,.24],[sink,.68,.31,-3.91,.48,.14,-.27],
    [laugh,.71,1.5,-4.47,1.19,.88,.56],[drop,.7,2.82,-5.54,2.59,.94,.17],
    [help,.52,1.12,-6.78,1.46,.04,.39],[below,.11,.32,-8.6,.57,-.34,.19],
    [dive,.09,-.39,-9.58,.08,-.19,-.17],[catchHim,nx,ny+.57,nz,.02,-.04,.032],
    [strike,nx+.14,ny+.56,nz+.26,.26,-.12,-.01],[lovely,.85,-2.46,-10.3,.37,.02,-.26],
    [last,1.25,1.48,-3.29,.06,.1,-.31],[proud,1.17,1.55,-.68,-1.34,.62,-.15],
    [bored,.91,1.33,-1.26,-1.08,.16,.05],[letGo,.71,1.33,-1.43,-1.34,.36,.05],
    [float,-1.45,1.65,-1.87,.88,.44,-.13],[puff,-.96,1.68,-.67,1.44,.56,-.14],
    [fast,-.4,1.8,-.52,1.86,.72,.31],[d.end,1.1,1.64,-1,2.04,1.15,.24])
  const sister=course(d,[start,.01,1.6,.22,-.7,.47,.13],[doubt,-.3,1.49,-.17,-2.67,.54,-.19],
    [sea,-.49,1.77,-.57,2.64,.73,.09],[nights,.44,1.69,.25,1.19,.34,.16],
    [cold,.13,1.61,.14,.19,.1,-.22],[warm,.31,1.87,.49,-.51,-.22,.19],
    [chase,.34,1.69,-.68,-1.31,.48,.12],[take,-1.55,1.57,.66,1.25,.38,.04],
    [miles,-.74,1.68,-.19,1.19,.94,.12],[part,.44,2,-.97,2.59,1.12,.33],
    [worry,-.65,1.5,.04,.53,.31,-.03],[butter,-.07,1.55,.57,-1.26,.12,.09],
    [sink,-.62,1.66,-.55,2.64,.81,-.19],[drop,-.36,1.79,-.92,2.91,.27,.04],
    [help,-.67,1.54,-1.56,-2.83,1.03,.42],[below,-1.22,.88,-3.22,2.94,1.39,.04],
    [catchHim,-1.41,.45,-4.51,2.86,1.72,-.16],[lovely,-1.87,1.15,-4.33,2.13,.86,-.39],
    [last,-.47,1.44,-1.32,2.51,.69,-.11],[proud,.31,1.67,.64,2.48,.41,.21],
    [letGo,.14,1.38,-1.43,1.81,.19,.06],[float,-1.4,1.73,-.14,-.21,.23,.06],
    [puff,-1.74,1.6,.05,1.93,.78,-.4],[d.end,-.34,1.37,-1.74,1.55,.8,-.13])
  const brother=course(d,[start,.97,2.02,-1.35,-1.08,.87,.24],[nights,1.49,1.81,.26,-1.19,.36,.1],
    [warm,1.38,2.4,-1.45,-.37,.17,.24],[chase,.15,2.2,-2.27,-1.42,1.21,-.43],
    [miles,1.15,2.27,-1.65,1.63,1.19,-.37],[part,.99,3.17,-3.13,2.49,.98,.52],
    [butter,1.83,1.73,-.09,-1.36,.41,-.17],[nod,1.58,2.25,-.84,-.61,.58,.12],
    [sink,1.69,1.12,-1.43,-1.63,.07,.26],[laugh,1.92,2.2,-.56,-2,.97,.24],
    [help,1.06,1.79,-1.43,-2.67,.91,-.11],[catchHim,2.56,.5,-4.38,-2.82,1.11,.36],
    [proud,2.31,1.89,-1.83,-.96,.74,-.17],[letGo,1.79,1.82,-.36,-1.72,.66,-.21],
    [float,1.52,2.35,-1.06,-1.16,.34,.1],[d.end,.27,2.09,-2.3,1.4,1.31,.61])
  const fairy=course(d,[start,-1.08,2.46,.26,1.3,.69,.35],[warm,2.64,2.32,.5,-2.32,1,.4],
    [feed,-1.93,2.53,-1.4,-1.42,.93,.37],[take,.72,2.64,-.16,.87,1.3,.44],
    [back,-.64,2.35,.02,-1.22,1,.5],[part,2.94,2.82,-3.43,2,1.29,-.09],
    [laugh,-.99,2.73,-2.06,-.25,.12,.13],[help,-1.82,3.08,-3.22,2.42,.6,.02],
    [catchHim,-1.04,-2.49,-11.96,2.44,2,.52],[last,1.95,2.64,-3.15,.31,.29,-.26],
    [bored,-1.58,3,-3.29,-2.21,1.01,.31],[float,.29,2.67,-.68,.73,.63,.17],
    [d.end,4,2.93,-2,1.11,1.21,-.4])
  const spindrift=spray(d,'Downwash · under the toes')
  const streak=trail(d,'Tink · the plunge',t=>{const [x,y,z]=fairy(t); return vec(x,y,z)},.39)
  const support=(t:number)=>hold(t,d.phase(catchHim)-.58,d.phase(catchHim),d.phase(last),d.phase(last)+.81)
  d.block((p,t)=>{
    const carried=support(t), falling=hold(p,drop,help,catchHim,lovely)
    const curl=peak(p,drop,help,catchHim)
    const fall=boy(t)
    fall[5]+=.52*curl
    // Preserve the downstroke into the catch. Most of the distance
    // happens after Peter has committed to the dive.
    const u=ramp(t,d.phase(dive),d.phase(catchHim))
    fall[1]+=5.6*u*u*(1-u)**1.3
    // Overtake on the left before turning in behind the drop. A direct
    // diagonal to the wrists would put their heads on intersecting paths.
    const join=hold(t,d.phase(catchHim)-.94,d.phase(catchHim)-.3,d.phase(last),d.phase(last)+.81)
    const soar=wing(t), bearing=fall[3], away=join*(1-carried)
    const arc:Course=[fall[0]-.53*sin(bearing)-.54*away,fall[1]+.1+.24*away,fall[2]-.53*cos(bearing)-.34*away,
      bearing,fall[4]+.86,fall[5]*.68]
    soar[4]+=.93*peak(t,d.phase(dive),d.phase(catchHim)-.99,d.phase(catchHim))
    const rest=ease(p,sleep,float)
    fly(peter,t,into(soar,arc,join),.07,1-rest,.69*(1-carried))
    fly(michael,t+.47,fall,.88*(1-falling),1-.95*falling,1-carried)
    fly(wendy,t+.93,sister(t),.25)
    fly(john,t+1.57,brother(t),.6+.4*peak(p,nod,sink,laugh))
    fly(tink,t,fairy(t),.05)
    gull.root.visible=p>=feed && p<butter
    place(gull.root,gullPath(t))
    gull.sample({phase:t,wings:1,bite:peak(p,part,goodwill,worry)})
    const shiver=peak(p,nights,cold,warm),heat=peak(p,cold,warm,empty)
    for (const a of [john,wendy,michael]) {
      a.mood.lean+=.035*shiver*sin(32*t)
      a.mood.flush=.54*heat
      a.mood.nod-=.23*heat
      a.mood.bend+=.19*shiver
    }
    peter.rest(rest)
    peter.mood.lids=rest
    peter.mood.smile=.19+.52*hold(p,nod,laugh,proud,bored)
    peter.mood.brow=.43*peak(p,proud,bored,letGo)
    peter.watch(michael,hold(p,sink,laugh,lovely,last))
    peter.watch(peter.local(.43,1.2,.46),peak(p,last,proud,bored))
    const tired=peak(p,yawn,nod,sink)
    john.mood.lids=tired
    john.mood.nod+=.44*tired
    john.watch(michael,hold(p,yawn,nod,last,proud))
    michael.rest(falling)
    michael.mood.lids=Math.max(tired,hold(p,again,drop,catchHim,lovely))
    michael.mood.jaw=.77*peak(p,butter,yawn,nod)
    michael.mood.nod+=.43*tired
    michael.mood.round=peak(p,float,puff,fast)
    michael.mood.damp=.21*hold(p,catchHim,strike,last,bored)
    michael.watch(peter,hold(p,feed,take,miles,part)+ease(p,letGo,float))
    wendy.watch(john,peak(p,sea,nights,cold))
    wendy.watch(peter,hold(p,empty,chase,butter,yawn)+peak(p,help,below,dive))
    wendy.watch(michael,hold(p,yawn,nod,letGo,sleep))
    wendy.mood.grief=.44*peak(p,part,worry,butter)+.88*hold(p,drop,help,strike,last)
    wendy.mood.brow=.7*peak(p,drop,below,lovely)
    wendy.mood.jaw=.33*hold(p,help,below,catchHim,lovely)
    wendy.mood.tears=.47*hold(p,below,catchHim,lovely,proud)
    tink.watch(peter)
    streak(t,peak(p,dive,catchHim,lovely))
  })
  d.contact((p,t)=>{
    wendy.hand('right',wendy.at('head',-.07,.116,.156),peak(p,start,doubt,sea),.17)
    john.hand('left',john.local(.22,1.54,.32),peak(p,doubt,sea,nights),.68,.06)
    for (const s of [-1,1]) {
      const hand=s<0 ? 'right' : 'left'
      wendy.hand(hand,wendy.at(s<0 ? 'elbowL' : 'elbowR'),peak(p,nights,cold,warm),.48)
      michael.hand(hand,michael.local(.077*s,1,.17),peak(p,warm,empty,feed),.33)
      indicate(wendy,hand,michael.at('chest'),hold(p,again,help,below,dive))
    }
    indicate(peter,'right',gull.root.position,peak(p,part,goodwill,worry))
    const cut=peak(p,worry,butter,yawn)
    wendy.hand('left',wendy.local(.1,1.16,.32),cut,.2)
    wendy.hand('right',wendy.local(.07+.09*sin(3*t),1.25,.34),cut,.58,.09)
    michael.hand('right',michael.at('lips',-.025,0,.055),peak(p,butter,yawn,nod),.53)
    const load=support(t)
    if (load>0) {
      // Register the two shoulders as a pair on every sample. The sleeve
      // moves with Michael's slumped torso. Neither grip is a fixed mark
      // in the water or on Peter's own body.
      const sleeve=(end:string)=>michael.at('arm'+end).lerp(michael.at('elbow'+end),.29)
      const right=sleeve('R'),left=sleeve('L')
      const from=peter.at('armR').lerp(peter.at('armL'),.5)
      const target=right.clone().lerp(left,.5).add(axis(michael,0,.14,-.309))
      peter.pivot.position.addScaledVector(target.sub(from),load)
      peter.hand('left',left,load,.92,.86,axis(michael,-1,0,.16))
      peter.hand('right',right,load,.94,.87,axis(michael,1,0,.16))
    }
    const display=peak(p,last,proud,bored)
    peter.hand('left',peter.local(.19,1.39,.41),display,.31)
    peter.hand('right',peter.local(-.22,1.32,.34),display,.24)
    const shelter=peak(p,bored,letGo,sleep)
    wendy.hand('left',michael.at('armR'),shelter,.51)
    spindrift(ramp(t,d.phase(catchHim)-.18,d.phase(strike)+.78),vec(nx,set.sea,nz),.4,1.1,set.sea)
  })
}
