import { Quaternion } from 'three'
import { ease, hold, peak, point, turn, vec, type Performer } from '../direction'
import { loose } from './cloak'
import {
  atBay, bow, crow, east, edge, eyes, handle, hands, hidden, mutineers, prisoners, sheathe,
  west, type Boy, type Deck, type Hand, type Marks,
} from './company'
import { centreX, centreZ, keyStation, release, station, unlocking } from './irons'
import { slot, type Rack } from './rack'

const {sin,cos,PI} = Math
const file: Boy[]=['slightly','curly','twin1','twin2','nibs','michaelIsland','tootles','johnIsland']
const guard: Marks<Exclude<Hand,'smee'>>={
  cookson: [-1.59,4.25], noodler: [-2.19,3.47], giant: [-.283,6.32],
  mullins: [.776,6.291], sailor: [-.79,2.51], sailor2: [-1.51,5.77],
}

function cues({d}: Deck) {
  d.cue(54,'The captain catches the boys cheering. A moment to enjoy his idea before he shares it.')
  const notion=d.word(54,'notion','Curve the fingers of the good hand as if he were about to deal a card.')
  const open=d.word(54,'Open the cabin door','Smee takes the bright knob and walks the oak leaf inwards.')
  const drive=d.word(54,'drive them in','The tall pirate and Mullins come forward to make a lane.')
  const fight=d.word(54,'fight the doodle-doo','Show both halves of the idea: first send the smaller party in.')
  const kill=d.word(54,'If they kill him','Weigh the alternative with the claw.')
  const worse=d.word(54,'none the worse','The hands meet. Hook concludes he cannot lose.')
  const admire=d.word(55,'admired Hook','A last look of genuine respect passes round his men.')
  const bidding=d.word(55,'bidding','The file breaks into motion; only the prisoners know where it leads.')
  const feint=d.word(55,'pretending','Dig in heels for the benefit of the guards. John checks that Michael is in.')
  const push=d.word(55,'pushed into','A hand on the shoulder of the last prisoner; he gives way all at once.')
  const shut=d.word(55,'door was closed','Smee pulls, slips round the jamb and lets the mass of the door finish the swing.')
  const listen=d.word(56,'listen!','One raised finger stops the noise of the men themselves.')
  const avert=d.word(56,'dared to face','Wheel about, one after another. Each man expects the next to watch.')
  const wendy=d.word(56,'Wendy','Find the one pair of eyes still fixed on the door.')
  const mast=d.word(56,'bound to the mast','Wendy tests the turns round her middle; there is no slack in them.')
  const waiting=d.word(56,'watching','While she waits, Peter’s searching fingers find the key by the inkstand.')
  const listenFor=d.word(56,'reappearance','Keep looking past the men. The boys gather round Peter in the darkness.')
  const locks=[
    d.word(57,'In the cabin','John presents the left wrist first. The shank goes as far as the shoulder.'),
    d.word(57,'found','Michael raises his wrist to the same height; John makes for the knob.'),
    d.word(57,'for which','Turn to the second twin. Do not let the freed links fall on his toes.'),
    d.word(57,'in search','Curly almost snatches his hand back before the bit is out.'),
    d.word(57,'key','Slightly sees the bow turn; one eye is already on the lantern.'),
    d.word(57,'free the','Change the angle to catch the first twin’s clasp.'),
    d.word(57,'children','Nibs presents his hands before the first twin pulls back.'),
    d.word(57,'manacles','The last pair slides off Tootles’ wrists. Leave the key with the irons.'),
  ]
  const steal=d.word(57,'stole forth','John eases the latch back. Peter goes through on the balls of his feet.')
  const arms=d.word(57,'armed','Take the short steel from the rack on the way out; a shuttered lamp for Slightly.')
  const sign=d.word(57,'First signing','A flat left palm sends them up into the shadow under the gear.')
  const hide=d.word(57,'hide','One look back to see them obey. Come down quietly beside the knot.')
  const cut=d.word(57,'cut Wendy’s bonds','Brace the lower turn with his left hand. Draw the point through the crossing.')
  const drop=d.word(57,'bonds','The fibres separate; let the ends whip clear before she moves.')
  const flight=d.word(57,'fly off','Test the air together. One foot clears the boards; Peter checks the other.')
  const bar=d.word(57,'one thing','Look at the tall black hat in the middle of the men.')
  const oath=d.word(57,'Hook or me','The oath is remembered, not spoken; the mouth shuts tight.')
  const freed=d.word(57,'freed Wendy','Put the dagger away before bringing their heads together.')
  const whisper=d.word(57,'whispered','Speak against her ear, just above the edge of the mantle.')
  const remove=d.word(57,'herself','Wendy undoes the clasp and slips her arms free of the slits.')
  const exchange=d.word(57,'the others','Peter takes the weight of the cloth at the two ivory bosses.')
  const stand=d.word(57,'himself took','Wendy glides behind the mainmast. Occupy her exact mark.')
  const cloak=d.word(57,'cloak around','Draw the mantle closed, left edge a little higher than the right.')
  const pass=d.word(57,'pass for her','Drop the chin. For a moment make no more movement than Wendy did.')
  const inhale=d.word(57,'great breath','The shoulders lift against the wool. Take the biggest possible breath.')
  const call=d.word(57,'crowed','Throw the head up and crow at the backs of the men.')
  return {notion,open,drive,fight,kill,worse,admire,bidding,feint,push,shut,listen,avert,wendy,mast,waiting,
    listenFor,locks,steal,arms,sign,hide,cut,drop,flight,bar,oath,freed,whisper,remove,exchange,stand,cloak,pass,inhale,call}
}
type Sheet = ReturnType<typeof cues>

function captors(c: Deck, q: Sheet, crossing: (k:Boy)=>number) {
  const {d,hook,men,child,set}=c
  const {smee,mullins,giant}=men
  const {notion,open,drive,fight,kill,worse,admire,bidding,feint,push,shut,listen,avert,mast,waiting,steal}=q
  const closing=d.phase(shut), start=d.phase(open), out=d.phase(steal)
  d.block((p,t)=>{
    const stop=peak(t,closing,closing+.13,closing+.31)
    const angle=ease(t,start,start+1.52)-ease(t,closing-.75,closing)+.038*stop+
      ease(t,out-1.27,out-.28)
    set.door(angle)
    hook.route(p,[54,-.18,5.11,2.31],[notion,-.41,5.03,-2.21],[open,-.86,5.01,.44],
      [drive,-1.17,5.04,1.82],[kill,-1.17,5.04,1.07],[admire,-1.22,5.02,1.74],
      [push,-1.1,4.69,.52],[listen,-.53,4.38,.13],[avert,-.44,4.44,bow],
      [mast,-.24,3.57,bow],[waiting,-.24,3.57,bow])
    const model=hold(p,notion,drive,kill,worse)
    hook.mood.bend=.12*model+.09*peak(p,shut,listen,avert)
    hook.mood.smile=.62*(1-d.u(p,worse,feint))+.19*peak(p,feint,push,shut)
    hook.mood.brow=.47*peak(p,drive,fight,kill)-.48*peak(p,shut,listen,avert)
    hook.mood.lids=.23*d.u(p,listen,avert)
    hook.mood.tilt=.23*d.u(p,avert,mast)
    eyes(d,hook,t,men.cookson,[open,smee],[drive,giant],[fight,child.michaelIsland],
      [kill,child.johnIsland],[admire,men.cookson],[bidding,child.slightly],[push,child.johnIsland],
      [listen,mullins],[avert,vec(1.8,1.11,1.3)])
    // Measure his place in the rotating leaf. Following the chord would
    // leave the hand a third of a metre short halfway round the sweep.
    if (p>=open&&p<shut) {
      const toe=point(set.leaf,1.22,0,-.53)
      smee.place(toe.x,toe.z,set.leaf.rotation.y)
      smee.stride(2.09*angle,sin(angle*PI))
    } else {
      smee.route(p,[54,...mutineers.smee,[-.18,5.11]],[notion,.59,6.9,.11],[open,.44,7.07,0],
        [shut,.44,7.07,0],[listen,.08,6.94,2.68],[avert-.025,.08,6.94,bow],
        [avert+.125,.19,4.87,bow],[mast,...atBay.smee,bow])
    }
    smee.mood.bend=.112+.1*peak(p,notion,open,drive)+.09*peak(t,closing-1.38,closing-.83,closing)
    eyes(d,smee,t,hook,[open,set.leaf],[drive,child.slightly],[feint,child.michaelIsland],[push,child.johnIsland],
      [shut,hook],[avert,vec(1.4,1.08,-1.8)])
    for (const [i,k] of hands.entries()) {
      if (k==='smee') continue
      const a=men[k], [x,z]=guard[k], [ex,ez]=atBay[k]
      const start=avert-.16+.013*i
      const front=turn(-2.74,2.74,i/7)
      const escort=k==='giant'||k==='mullins'
      a.route(p,[54,...mutineers[k],[-.18,5.11]],[drive,...mutineers[k],[-1.17,5.04]],
        ...(k==='mullins' ? [[kill,.16,5.78,.16],[kill+.079,.34,6.17,east]] as const : []),
        [worse,x,z,[-1.19,5.04]],[admire,x,z,[-1.19,5.04]],[bidding,x,z,[.26,6.43]],
        [shut,x,z,[.08,7.6]],[start,x,z,[-.44,4.44]],
        ...(k==='mullins' ? [[start+.021,.27,6.05,bow],[start+.058,.22,5.01,bow]] as const : []),
        ...(k==='giant' ? [[avert-.039,.17,4.48,bow]] as const : []),
        ...(k==='sailor' ? [[avert-.012,1.52,2.13,1.91]] as const : []),
        [avert+.078,ex,ez,front])
      a.mood.smile=.54*peak(t,d.phase(worse),d.phase(admire)+i*.029,d.phase(bidding))
      a.mood.tilt=(i%2?1:-1)*d.u(p,avert,mast)*.19
      a.mood.brow=-.39*peak(p,bidding,feint,shut)
      a.mood.lids=.33*peak(p,listen,avert,mast)
      if (escort) {
        for (const [j,key] of file.entries()) if ((k==='giant')===(j%2===0)) {
          const dt=t-crossing(key)+.68
          const lean=hold(dt,-.39,-.09,.083,.412)
          a.mood.bend+=.34*lean
          a.pose('pull',.33*lean,ease(dt,-.42,.31))
          a.pose('crouch',(key==='michaelIsland' ? .82 : .54)*lean)
        }
      }
      eyes(d,a,t,hook,[bidding,child.slightly],[feint,child.twin1],[push,child.johnIsland],[listen,hook],
        [avert,vec(ex+.71,1.23,ez-1.5)])
    }
  })
  d.contact((p,t)=>{
    hook.hand('left',hook.local(.22,1.32,.32),peak(p,54,notion,open),.58)
    hook.hand('left',hook.local(.29,1.39,.52),peak(p,notion,open,drive),.94,.02)
    hook.hand('left',hook.local(.42,1.16,.41),peak(p,drive,fight,kill),.22)
    hook.hand('right',hook.local(-.4,1.25,.39),peak(p,fight,kill,worse))
    const together=peak(p,kill,worse,admire)
    hook.hand('right',hook.local(-.107,1.24,.34),together)
    hook.hand('left',hook.at('handR',.038,0,0),together,.24)
    hook.hand('left',hook.local(.21,1.69,.35),peak(p,shut,listen,avert),.92,.018)
    const holdOpen=hold(t,start-.43,start,closing-.14,closing+.19)
    smee.hand('left',handle(set),holdOpen,.64)
    for (const [j,k] of file.entries()) {
      const dt=t-crossing(k)+.68, force=hold(dt,-.36,-.061,.065,.31)
      if (!force) continue
      const a=child[k]
      if (j%2===0) giant.hand('right',a.at('armR',-.022,.036,-.031),force,.24)
      else mullins.hand('left',a.at('armL',.018,.039,-.039),force,.26)
    }
  })
}

/** Use the length of the actual paragraph to place sub-beats (the file
 * crossing the sill and the draw from each individual rack slot). */
function prisonersIn(c: Deck, q: Sheet, crossing: (k: Boy)=>number, exit: number, grab: (i:number)=>number) {
  const {d,child,peter,men,set}=c
  const {drive,fight,worse,admire,bidding,feint,listen,waiting,locks,steal,arms,sign,cut,call}=q
  const entry=(t:number)=>55+(t-d.phase(55))/(d.phase(56)-d.phase(55))
  const leave=(t:number)=>57+(t-d.phase(57))/(d.phase(58)-d.phase(57))
  d.block((p,t)=>{
    for (const [i,k] of unlocking.entries()) {
      const boy=child[k], j=file.indexOf(k), press=crossing(k)-.68
      const [x,z]=prisoners[k], {x:insideX,z:insideZ,angle}=keyStation(k)
      const [hx,hz,hy]=hidden[k], pick=slot(i+1)
      const queue=entry(press-1.52)
      const berth=angle+PI
      const grabAt=grab(i+1), pass=exit+(i+1)*.54
      const soar=ease(t,pass+.13,pass+.98)
      const wriggle=peak(t,press-.28,press,press+.26)
      const react=peak(t,d.phase(locks[i])-.29,d.phase(locks[i])+.19,d.phase(locks[i])+.67)
      const aisle=leave(grabAt-.53), berthAt=entry(crossing(k)+1.02+(insideZ-9.12)/1.53)
      // Leave a passage through the borrowed circle for the last three
      // boys. Tootles waits for the first twin to come past his shoulder.
      const depart=leave(Math.max(d.phase(locks[i])+.39,grabAt-(i===7 ? 1.47 : 2.44)))
      const near=(i===3||i===4 ? .26 : .035)*Math.sign(insideX)
      boy.route(p,[54,x,z,[-.18,5.11]],[drive,x,z,[-1.17,5.04]],
        [fight,x,z,[.14,7.55]],[worse,1.11-.07*j,4.81-.54*j,.04],
        [Math.min(admire,queue-.012),.31,4.23-.57*j,0],[queue,.26,4.74,0],[entry(press),.26,6.43,0],
        [entry(crossing(k)),.27,7.65,0],[entry(crossing(k)+(i===0 ? .77 : 1.02)),.21,9.12,0],
        [berthAt,insideX+near,insideZ,berth],[waiting,insideX+near,insideZ,berth],
        [57,insideX,insideZ,berth],[locks[i],insideX,insideZ,berth],
        ...(i===0 ? [
          [locks[2],.46,8.069,2.77] as const,[leave(exit-1.51),.46,8.069,2.77] as const,
          [leave(exit-1.18),.715,8.575,-2.95] as const,[leave(exit-.84),.742,8.94,-2.03] as const,
          [leave(exit-.34),.733,8.81,3.01] as const,
        ] : [
          [depart,insideX,insideZ,bow] as const,
          ...(i===5 ? [[leave(grabAt-1.28),.24,10.75,bow]] as const : []),
          ...(i===6 ? [[leave(grabAt-1),-.63,9.67,bow]] as const : []),
          ...(i===7 ? [[leave(grabAt-.81),.52,10.33,bow]] as const : []),
          [aisle,i===7 ? .64 : .28,i===7 ? 10.04 : 9.73,2.86] as const,
        ]),
        [leave(grabAt),.702,pick.z+.135,2.74],[leave(pass),.164,7.578,bow],
        [leave(pass+.62),.1,6.24,bow,.76,.14],
        [leave(pass+1.41),hx*.54,Math.max(2.33,hz-.8),[hx,hz],1.91,.43,.16*Math.sign(hx)],
        [leave(pass+2.36),hx,hz,[0,-2.9],hy,.23,-.13*Math.sign(hx)])
      boy.fly(soar,.24+.43*peak(t,pass+.12,pass+1.16,pass+2.37))
      boy.pose('brace',wriggle*.67)
      boy.mood.bend=-.18*wriggle+.13*react
      boy.mood.twist=(i%2?1:-1)*.26*wriggle
      boy.mood.lean=.16*peak(t,press,press+.17,press+.41)
      boy.mood.jaw=.32*wriggle
      boy.mood.brow=.41*wriggle+.24*react
      boy.mood.pupil=2.92+.41*hold(t,press,press+2,pass-.24,pass+.5)
      boy.mood.smile=.31*hold(t,press+.46,press+1.83,pass,pass+.65)+.39*react
      if (k==='johnIsland') {
        eyes(d,boy,t,men.giant,[bidding,child.michaelIsland],[feint,men.mullins],[listen,peter],
          [locks[1],set.leaf],[steal,peter],[sign,vec(hx,hy,hz)],[cut,peter])
      } else {
        eyes(d,boy,t,men.mullins,[bidding,men.giant],[listen,peter],[locks[i],vec(centreX,.85,centreZ)],
          [arms,peter],[sign,vec(hx,hy,hz)],[cut,peter],[call,men.mullins])
      }
    }
  })
  d.contact((_p,t)=>{
    const knob=point(set.leaf,1.38,1,.11)
    child.johnIsland.hand('right',knob,hold(t,exit-2.1,exit-1.58,exit-1.42,exit-1.19),.69)
  })
}

function collect(c: Deck, rack: Rack, grab: (i:number)=>number, q: Sheet) {
  const {d,peter,child,knife}=c
  const {sign,hide,cut,drop,flight,oath,freed}=q
  const onRack=new Quaternion().setFromAxisAngle(vec(1,0,0),PI)
  d.contact((p,t)=>{
    const take=(a:Performer,i:number) => {
      const elapsed=t-grab(i), draw=ease(elapsed,0,.31)
      const reach=ease(elapsed,-.39,-.022)*(i===0 ? 1-ease(elapsed,.18,.77) : 1)
      const held=a.hand('right',slot(i).lerp(a.local(-.28,1.04,.32),draw),reach,.92)
      return {grip:elapsed<0?slot(i):held,draw,elapsed}
    }
    for (const [j,k] of unlocking.entries()) {
      const a=child[k], {grip,draw}=take(a,j+1)
      if (k==='slightly') {
        rack.light(t,grip,turn(west,a.yaw,draw),.15*draw*sin(t*3.1),0,vec(0,0,0),draw)
      } else {
        const steel=rack.swords[k]
        edge(steel,grip,a.local(-.36,1.52,.777))
        steel.quaternion.slerp(onRack,1-draw)
      }
    }
    const sword=rack.swords.peter, {grip,draw,elapsed}=take(peter,0)
    sheathe(sword,peter,1)
    sword.position.lerp(grip,1-ease(elapsed,.21,.69))
    sword.quaternion.slerp(onRack,1-draw)
    sheathe(knife,peter)
    const deploy=hold(p,sign,hide,oath,freed)
    if (!deploy) return
    const slice=hold(t,d.phase(cut)-.42,d.phase(cut),d.phase(drop),d.phase(drop)+.37)
    const reach=ease(p,cut,drop), blade=knife.quaternion.clone()
    const thread=vec(.21,.77,-2.90)
    const elbow=thread.clone().add(vec(.216,.111-.14*reach,.173).setLength(.29))
    const handle=peter.hand('right',peter.local(-.284,.942,.281).lerp(elbow,slice),deploy,.94)
    const stash=knife.position.clone()
    edge(knife,handle,peter.local(-.36,.71,.618).lerp(thread,slice))
    knife.position.lerp(stash,1-deploy)
    knife.quaternion.slerp(blade,1-deploy)
    peter.hand('left',vec(.164,.721,-2.873),hold(p,hide,cut,drop,flight),.39)
  })
}

function cloakChange(c: Deck, q: Sheet) {
  const {d,wendy,peter,hook}=c
  const {wendy: see,mast,waiting,sign,hide,drop,flight,bar,oath,freed,whisper,remove,exchange,stand,cloak,pass,inhale,call}=q
  const travel=loose(d.s)
  wendy.look('wendyIsland')
  peter.look('peterCloak')
  d.block((p,t)=>{
    if (p>=remove) wendy.wear('wendyIsland')
    if (p>=cloak) peter.wear('peterCloak')
    const strain=peak(p,see,mast,waiting)
    const almost=peak(p,drop,flight,bar)
    const hush=hold(p,freed,whisper,remove,exchange)
    wendy.route(p,[54,0,-3.08,0],[drop,0,-3.08,0],[flight,-.18,-2.89,.83,.21],
      [oath,-.14,-2.89,1.03],[whisper,-.1,-2.95,.16],[exchange,-.1,-2.95,.69],
      [stand,-.65,-3.45,-1.74,.49],[cloak,-.77,-4.11,-2.62,1.02],
      [pass,.47,-4.21,1.54,.39],[call,1.72,-3.55,west])
    wendy.fly(.61*almost+hold(p,exchange,stand,cloak,call),.21)
    wendy.mood.bend+=.12*strain-.062*hush
    wendy.mood.tilt=-.19*hush+.1*strain
    wendy.mood.smile=.46*almost
    wendy.mood.brow+=.43*strain
    wendy.mood.tears=.24+.47*d.u(p,drop,whisper)
    eyes(d,wendy,t,hook,[see,vec(.174,1.16,7.64)],[sign,peter],[hide,vec(.21,.77,-2.9)],
      [drop,peter],[bar,hook],[freed,peter])
    peter.mood.bend+=.18*hush
    peter.mood.tilt=-.17*hush
    peter.mood.smile+=.52*almost
    peter.mood.jaw+=.11*hush*(1+.41*sin(t*17))
    peter.mood.nod+=.46*hold(p,cloak,pass,pass,inhale)
    peter.mood.brow-=.47*peak(p,bar,oath,freed)
    peter.mood.wind+=.49*peak(p,exchange,stand,cloak)
    crow(peter,t-d.phase(call))
  })
  d.contact((p,t)=>{
    const high=peak(p,hide,drop,flight)
    for (const k of [-1,1]) wendy.hand(k<0?'right':'left',wendy.local(.41*k,1.06,.25),high,.12)
    peter.hand('left',peter.local(.53,1.46,.24),peak(t,d.phase(sign)-.44,d.phase(sign),d.phase(sign)+.73),.14,.06)
    peter.hand('left',wendy.at('armL',.035,-.081,.009),peak(p,freed,whisper,remove),.28)
    const u=d.u(p,remove,exchange)
    const target=wendy.at('neck',.033,-.058,.167).lerp(peter.at('neck',.014,-.039,.172),u)
    target.y+=.116*sin(PI*u)
    const right=wendy.hand('left',target,hold(p,whisper,remove,exchange,stand),.61,.45)
    const left=peter.hand('left',target,hold(p,remove,exchange,cloak,pass),.77,.63)
    travel.hang(right.lerp(left,u),turn(wendy.yaw,peter.yaw,u),d.u(p,remove,cloak),d.u(p,exchange,cloak))
    travel.root.visible=p>=remove && p<cloak
  })
}

export function rescue(c: Deck, rack: Rack) {
  const {d,peter,wendy,hook}=c
  d.s.view(.1,1.42,-.18,5.51,1.32)
  d.follow(hook,peter)
  const q=cues(c)
  const {drive,kill,push,shut,listen,waiting,listenFor,locks,steal,arms,sign,hide,cut,drop,flight,bar,oath,
    freed,whisper,remove,exchange,stand,cloak,pass,inhale}=q
  const crossing=(k:Boy)=>d.phase(push)+.68-.777*(7-file.indexOf(k))
  const exit=d.phase(steal)+.236
  const grab=(i:number)=>i===0 ? exit-.622 : exit+.54*i-(slot(i).z+.11-7.6)/2.08
  const pick=steal+(grab(0)-d.phase(steal))/(d.phase(58)-d.phase(57))
  const clear=steal+(exit-.931-d.phase(steal))/(d.phase(58)-d.phase(57))
  const over=d.at(57,'weapons')
  const lockTimes=locks.map(x=>d.phase(x))
  captors(c,q,crossing)
  prisonersIn(c,q,crossing,exit,grab)
  release(c,locks,waiting)
  collect(c,rack,grab,q)
  d.block((p,t)=>{
    const survey=hold(p,kill,push,listen,waiting)
    const search=hold(t,d.phase(waiting)-1.11,d.phase(waiting)-.31,d.phase(waiting)+.12,d.phase(listenFor))
    const first=station(0)
    const last=station(7)
    const finish=locks[7]+.0081
    if (p>=57 && p<=finish) {
      let yaw=first.angle
      for(let i=1;i<8;i++) yaw=turn(yaw,station(i).angle,ease(t,lockTimes[i-1]+.18,lockTimes[i]-.27))
      peter.place(centreX+.134*sin(yaw),centreZ+.134*cos(yaw),yaw)
      peter.stride(.134*(first.angle-yaw),.62)
    } else {
      peter.route(p,[54,-.17,10.67,.2],[drive,.24,11.65,.31],[kill,.74,12.44,.21],
        [push,.97,12.54,0],[shut,.97,12.54,bow],[listen,.976,12.49,bow],
        [waiting,.972,12.552,0],[listenFor,.136,11.955,bow],
        [57,centreX+.134*sin(first.angle),centreZ+.134*cos(first.angle),first.angle],
        [finish,centreX+.134*sin(last.angle),centreZ+.134*cos(last.angle),last.angle],
        [clear,.21,9.196,2.93],
        [pick,.687,8.194,2.79],[steal,.18,7.89,bow],[arms,.11,6.37,bow,.52,.18],
        [over,.19,4.92,bow,2.28,.74],[sign,.19,.63,bow,1.87,.97,-.09],[hide,.38,-1.97,-2.91,.31,.31],
        [cut,.295,-2.523,-2.91],[drop,.295,-2.523,-2.91],[flight,.39,-2.51,-2.04,.18],
        [bar,.42,-2.42,.32],[oath,.42,-2.42,-.2],[freed,.203,-2.763,-1.91],
        [whisper,.159,-2.863,-1.83],[remove,.19,-2.746,-1.97],[exchange,.29,-2.633,-1.87],
        [stand,.124,-2.864,-.41],[cloak,0,-3.08,0],[pass,0,-3.08,0])
    }
    peter.fly(hold(p,steal,arms,sign,cut)+.66*peak(p,drop,flight,bar),.28)
    const loss=peak(p,hide,cut,flight)
    peter.pose('crouch',.24*search+.16*loss)
    peter.mood.bend=.1*survey+.16*search+.147*hold(p,listenFor,57,finish,pick)+.19*loss
    peter.mood.pupil=3.36-.67*d.u(p,steal,sign)
    const wrist=vec(centreX+.43*sin(peter.yaw),.817,centreZ+.43*cos(peter.yaw))
    eyes(d,peter,t,vec(.87,.81,12.98),[shut,vec(.18,1,7.6)],[waiting,vec(.87,.81,12.98)],
      [listenFor,wrist],[pick,slot(0)],[steal,wendy],[sign,c.child.johnIsland],[hide,vec(.21,.77,-2.9)],
      [drop,wendy],[bar,hook],[freed,wendy],[stand,hook],[pass,vec(.01,.3,-2.39)],[inhale,hook])
  })
  cloakChange(c,q)
}
