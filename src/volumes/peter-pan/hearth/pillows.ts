import { clamp, ease, hold, mix, peak, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { folds, foot, heels, stool, teller } from '../storytime/bed'
import { onCouch, seat, stow } from '../storytime/company'
import { berth, boys, cos, face, focus, half, hostess, join, pi, reach, row, sides, sign, sin, type House } from './house'
import { socket } from './needlework'
import { quilt } from './quilt'

// The last hand on the ring is the first into the bed. Keep this order
// through the turn so nobody has to thread between moving pairs.
const start = [
  [-1.92,-1.02],[-1.237,-1.03],[-.614,-1.017],[.06,-1.034],[.76,-.99],
  [1.42,-.98],[2.084,-1.026],[2.72,.43],[3.86,3.05],[-1.784,.977],
]

export function pillows(d: Direction, h: House) {
  const w=hostess(d), c=boys(d,'night'), peter=d.actor('peter',2.72,.43,.51)
  const tink=d.actor('tink',3.04,-4.115)
  const pipes=prop(d.s,'pipes')
  const { michael, slightly, tootles, nibs }=c
  const ring=[...row.map(name=>c[name]),peter,w,michael]
  const bolsters=ring.slice(0,8).map((a,i)=>{
    h.pillow(i,false)
    const item=prop(d.s,'pillow')
    item.name=`Dance partner · ${a.who}`
    return item
  })
  d.cue(97,'A moment when no one moves. The children look from the far seat to the last empty space in their ring.')
  const better=d.word(97,'best not to know','Peter takes a step backwards and offers Wendy his hand across the space.')
  const glad=d.word(97,'one more glad hour','Michael tugs her into the ring and joins her to Peter. Close up the last gap.')
  const sixty=d.word(97,'sixty glad minutes','The captain sets the feet going; pass the step right round the ring.')
  const sing=d.word(97,'sang and danced','Sing on the turn. Hands joined, draw the ring in and send it out again.')
  const gowns=d.word(97,'night-gowns','Let the sleeves and hems go on turning after the feet have stopped.')
  const creepy=d.word(97,'creepy song','Loosen one hand, lean away from the lamp and look down behind.')
  const scare=d.word(97,'frightened','Point at the long shadows. A shriek that turns to a laugh.')
  const shadows=d.word(97,'own shadows','Drop hands; the lamp swings back past the vertical. The twins duck a little late.')
  const close=d.word(97,'shadows would close','Huddle for protection for one real moment. Then break towards the bed.')
  const flee=d.word(97,'shrink in real fear','Scatter north in the old sleeping order. Michael and Wendy stand guard below.')
  const gay=d.word(97,'uproariously','Up onto the bed, one spring apiece. Come down on the knees.')
  const reachAt=d.word(97,'and how','Each hand finds one piped corner and lifts its own pillow.')
  const buffet=d.word(97,'buffeted','The four on the left of each pair draw back. Watch the other four brace.')
  const bed=d.word(97,'on the bed','Four soft contacts on the outside of the sleeve, with the stuffing still compressing.')
  const out=d.word(97,'out of it','Hop down together. The ones who were hit have the advantage of the landing.')
  const fight=d.word(97,'pillow fight','Four replies, now on the earthen floor. Tootles is the last to get clear.')
  const finish=d.word(97,'finished','The fighters bow; every pillow hangs down as though asleep.')
  const insist=d.word(97,'pillows insisted','The down seems to wake of itself; their wrists float up after it.')
  const bout=d.word(97,'one bout more','A last unrehearsed exchange down the row, the second pair first.')
  const partners=d.word(97,'like partners','Pillows rest edge to edge. A quick private look at the other dancer.')
  const release=d.word(97,'never meet again','Send the pillows back in high arcs to the very places they came from.')
  const stories=d.word(97,'stories they told','Tootles begins with a great leap. Nibs completes it with a sweep of the hands.')
  const goodnight=d.word(97,'good-night story','The last pillow lands. Slightly asks for the floor.')
  const tryIt=d.word(97,'Even Slightly','Step out alone, square the shoulders and raise a forefinger.')
  const beginning=d.word(97,'beginning was','The forefinger gets no farther. Michael tries to suppress a yawn.')
  const dull=d.word(97,'fearfully dull','The listeners sink one after the other, with Slightly himself still a beat behind.')
  const himself=d.word(97,'but himself','He looks at his own raised finger in horror.')
  const gloomy=d.word(97,'gloomily','Trace a very short full stop in the air.')
  d.cue(98,'Honour the confession with complete silence.')
  const pretend=d.word(98,'pretend','Slightly can salvage an ending at least. He indicates the bed.')
  const end=d.word(98,'the end','His last word sends Curly and the others to their places.')
  const scramble=d.word(99,'got into bed','Seven separate leaps to seven places. Michael stays out this time.')
  const story=d.word(99,'Wendy’s story','Wendy takes the first stool facing the bed and Michael folds up at her feet.')
  const loved=d.word(99,'loved best','The row has seven eager faces, the end stool only one reluctant one.')
  const hate=d.word(99,'Peter hated','Peter tries to find a way out of listening without being seen to mind.')
  const door=d.word(99,'left the room','His eyes measure the distance to his own shaft. His feet stay planted.')
  const ears=d.word(99,'hands over his ears','Two hands start up, but stop conspicuously short of the ears.')
  const might=d.word(99,'either of those things','Hold both possibilities in the balance. Michael waits for the first word.')
  const remain=d.word(99,'remained on his stool','He deliberately grips the mushroom instead. The children turn back to Wendy.')
  const see=d.word(99,'see what happened','Settle into the very positions of the next chapter.')

  d.s.view(.27,4.39,.26,-.57,1.04)
  focus(d,'One dance more',p=>face(p<glad?w:p<close?peter:p<stories?tootles:slightly))
  focus(d,'The last listener',()=>face(peter),true)
  const linked=(p:number)=>hold(p,better,glad,gowns,creepy)
  const step=(p:number)=>ramp(p,glad,gowns)
  const fear=(p:number,i:number)=>peak(p,creepy,mix(scare,shadows,.115*(i%6)),close)
  const squeeze=(p:number,i:number)=>{
    const hit=i%2===0 ? bed:fight
    const last=mix(insist,partners,[.47,.66,.19,.38,.31,.52,.54,.76][i])
    return peak(p,mix(buffet,hit,.75),hit,mix(hit,i%2===0?out:finish,.42))+
      peak(p,mix(insist,last,.71),last,mix(last,partners,.6))
  }
  const taking=(p:number)=>hold(p,gay,reachAt,reachAt,buffet)
  const ground=(p:number)=>ease(p,bed,out)
  const crush=(p:number,i:number)=>squeeze(p,i^1)
  const toBed=(p:number,i:number)=>clamp((d.u(p,end,loved)*1.71-.113*i))
  quilt(d,ring.slice(0,7),(p,i)=>ease(toBed(p,i),.76,1))
  const leave=(p:number,i:number)=>clamp(ramp(p,release,goodnight)*1.45-.047*i)
  const finishAt=(a: Performer,i:number,p:number)=>{
    const u=toBed(p,i), vault=ease(u,0,.76), settle=ease(u,.72,1)
    const x=berth(i)
    a.place(mix(a.x,x,vault),mix(a.z,-3.03,vault),turn(a.yaw,.067-.025*i,vault),
      .48*vault+.46*sin(pi*vault)+settle*(seat(a,.48)-.48))
    a.pose('jump',sin(pi*vault))
    a.pose('sit',settle)
    a.watch(w)
    a.mood.smile=(i===6?.04:.41)*settle
    a.mood.bend=(i===6?.16:.036)*settle
    a.mood.tilt=.1*sin(2*i)*peak(p,loved,hate,door)
  }
  d.block((p,t)=>{
    h.bed(1)
    h.tea(0,0,0)
    h.stool(0,d.u(p,end,scramble))
    h.stool(9,d.u(p,end,scramble))
    h.pot(0)
    h.curtains(0)
    h.fire(.58+.31*peak(p,glad,creepy,close))
    h.lamp(.91-.38*peak(p,creepy,shadows,flee),
      .24*sin(2*pi*ramp(p,gowns,close))+.09*peak(p,buffet,bed,out))
    onCouch(tink,0)
    tink.mood.lids=1
    tink.mood.glow=.06
    ring.forEach((a,i)=>{
      const k=i%2?-1:1
      const partner=ring[i^1]
      const [x0,z0]=start[i], wind=step(p), u=ease(p,better,glad)
      const beat=sin(pi*wind*8-i*.29), dance=hold(p,better,glad,gowns,creepy)
      const theta=pi+(3-i)*pi*.2+2*pi*ease(wind,0,1)
      const radius=1.39-.16*peak(p,sixty,sing,gowns)+.15*fear(p,i)-.36*peak(p,shadows,close,flee)
      const wheelX=.09+radius*sin(theta), wheelZ=.814+radius*cos(theta)
      const duck=fear(p,i)
      const inward=theta+pi
      const spin=inward+k*.07*beat*dance+1.73*duck*k
      if (p<flee) {
        a.place(mix(x0,wheelX,u),mix(z0,wheelZ,u),turn(i===8?-half:i===7?.51:1.24,spin,u),
          i===8?seat(a,.38)*(1-u):0)
        if (i===8) a.pose('sit',1-u)
        a.stride(u*Math.hypot(wheelX-x0,wheelZ-z0)+1.39*2*pi*wind,sin(pi*u)+dance)
        a.pose('dance',dance*.72)
        a.pose('crouch',.61*duck)
        a.pose('brace',.47*peak(p,shadows,close,flee))
        a.mood.jaw=hold(p,sixty,sing,scare,shadows)*(.116+.31*Math.abs(sin(9*t+i*.12)))+.34*duck
        a.mood.brow=.84*duck
        a.mood.lean=.11*beat*dance+.31*k*duck
        a.mood.smile=.57*dance-.43*duck
        a.mood.swing=.93*beat*dance
        a.mood.wind=.69*dance
        a.watch(p<glad?w:p<creepy?partner:vec(wheelX+.62*sin(theta),0,wheelZ+.62*cos(theta)))
        return
      }
      if (i<8 && p<stories) {
        const x=berth(i), before=ease(p,flee,gay)
        const up=ease(before,.31,.9), down=ground(p)
        const z=mix(mix(wheelZ,-3.014,before),-2.29,ease(p,reachAt,buffet))
        const floor=.48*(up-down)+.42*sin(pi*up)+.36*sin(pi*down)
        const heading=turn(inward,pi,before)+turn(0,k*half-pi,ease(p,reachAt,buffet))
        const close=i>=6?.103:0
        const stepIn=close*k*hold(p,reachAt,buffet,partners,release)
        a.place(mix(wheelX,x+.088,before)-.088*ease(p,reachAt,buffet)+stepIn,
          mix(z,-.79+.1*k,down),heading,floor)
        a.stride(before*2.04+1.59*down,sin(pi*before)+sin(pi*down),true)
        a.pose('jump',sin(pi*up)+sin(pi*down))
        a.pose('kneel',taking(p))
        const hit=squeeze(p,i), react=crush(p,i)
        a.mood.bend=.45*taking(p)+.14*hit-.19*react+.36*peak(p,fight,finish,insist)
        a.mood.lean=k*(.14*hit-.23*react)
        a.mood.twist=.45*peak(p,reachAt,buffet,bed)-.28*hit
        a.mood.lids=.82*react
        a.mood.flush=.63*react
        a.mood.smile=.51+.31*hit
        a.mood.jaw=.39*react
        a.watch(p<buffet?vec(x,.54,-3.39):partner)
      } else if (a===w||a===michael) {
        const adult=a===w, [x,z,yaw]=adult?teller:foot
        const where=adult?[-1.42,1.31]:[-2.16,.84]
        const sit=d.u(p,end,story)
        a.route(p,[flee,wheelX,wheelZ,inward],[gay,where[0],where[1],2.73],
          [fight,where[0]+.31,where[1]-.22,2.36],[partners,where[0],where[1],2.69],
          [end,where[0],where[1],2.82],[story,x,z,yaw,seat(a,adult?.36:0)])
        a.pose('dance',hold(p,flee,gay,bout,partners))
        a.pose('jump',peak(p,fight,finish,insist))
        a.pose('sit',sit)
        a.mood.bend=.19*peak(p,tryIt,dull,himself)
        a.mood.smile=.32+.36*peak(p,bed,bout,stories)
        if (!adult) a.mood.jaw=.73*peak(p,beginning,dull,himself)
        a.watch(p<stories?tootles:p<end?slightly:adult?michael:w)
      } else {
        const mine = a===slightly
        const [x,z,yaw] = a===peter?stool:[berth(i),-.83,i<6?1.37:-half]
        const slump=peak(p,beginning,mix(dull,himself,.11*i),gloomy)
        const speak=hold(p,goodnight,tryIt,pretend,end)
        a.place(mine?x-.21*speak:x,mine?z+.94*speak:z,mine?-half-.19*speak:i===7?-half:yaw)
        a.watch(mine?p<himself?w:vec(.83,.92,.14):p<goodnight?tootles:slightly)
        a.mood.bend=.23*slump
        a.mood.lids=.45*slump
        a.mood.tilt=-.17*slump
        a.mood.grief=(mine?.51:.19)*slump
        a.mood.smile=.41-.48*slump
        if (a===tootles) {
          const leap=peak(p,stories,mix(stories,goodnight,.48),goodnight)
          a.pose('jump',leap)
          a.pivot.position.y+=.29*leap
        }
        if (a===nibs) a.pose('yearn',peak(p,stories,goodnight,tryIt))
        if (mine) a.mood.grief+=.43*hold(p,himself,gloomy,pretend,end)
        if (p>=end && i<7) finishAt(a,i,p)
        if (p>=end && a===peter) {
          const sit=d.u(p,end,story)
          a.place(stool[0],mix(-.83,stool[1],sit),turn(-half,stool[2],sit),seat(a,.36)*sit)
          a.pose('sit',sit)
          a.watch(p<door?w:p<ears?vec(4.35,1.06,-2.35):p<remain?vec(1.398,.58,-.24):w)
          a.mood.brow=-.49*peak(p,loved,hate,door)
          a.mood.smile=-.117*hold(p,story,hate,remain,see)
          a.mood.lean=.27*peak(p,hate,door,ears)
          a.mood.nod=.11*peak(p,ears,might,remain)
        }
      }
    })
  })

  d.contact(p=>{
    if (p<flee) {
      ring.forEach((a,i)=>{
        join(a,'left',ring[(i+1)%10],'right',linked(p),-.12+.081*sin(pi*8*step(p)))
        a.hand('right',reach(a,-.146,.63,.237),fear(p,i),.83,.03)
      })
    }
    bolsters.forEach((item,i)=>{
      const a=ring[i], other=ring[i^1], k=i%2?-1:1
      const rest=vec(berth(i),.534,-3.39)
      const take=ease(p,reachAt,buffet)
      const strike=squeeze(p,i)
      const lastThrow=leave(p,i)
      const atRest=1-hold(p,reachAt,buffet,release,goodnight)
      // Cushion broadside to the sleeve. The corners continue to move
      // while the ticking dents, then the down springs out on the parry.
      const wind=peak(p,reachAt,buffet,bed)+peak(p,finish,insist,bout)
      const twist=k>0?2.32:.79
      item.rotation.set(.39*wind,.21*wind*k+2*pi*lastThrow,
        twist*(1-atRest),'YXZ')
      item.scale.set(1+.027*strike,1-.38*strike,1+.05*strike)
      const attack=other.at('armL').add(vec(-k*.201,.008,k*.046))
      const idle=reach(a,-.097,a.at('armR').y-.072+.23*wind-.27*peak(p,fight,finish,insist),.256)
      const takeAim=idle.lerp(attack,strike)
      item.position.copy(rest).lerp(takeAim,take)
      const target=socket(item,'corner')
      const grip=hold(p,gay,reachAt,release,stories)
      const held=a.hand('right',target,grip,.81,.69)
      item.position.addScaledVector(held.sub(target),take*(1-lastThrow))
      item.position.lerp(rest,lastThrow)
      item.position.y+=.84*4*lastThrow*(1-lastThrow)
      if (lastThrow===1) item.rotation.set(0,0,0)
    })
    michael.hand('left',michael.at('lips',.017,.002,.054),peak(p,beginning,dull,himself),.08)
    const attempt=hold(p,goodnight,tryIt,himself,gloomy)
    slightly.hand('right',reach(slightly,-.121,1.26,.218),attempt,.86,.024)
    slightly.hand('right',reach(slightly,-.211,.746,.304),peak(p,himself,gloomy,pretend),.74,.061)
    if (p>=end) {
      for (const [i,name] of row.entries()) {
        const a=c[name], sit=ease(toBed(p,i),.72,1)
        if (sit>0) heels(a,.48,...folds[i],1-sit)
      }
      const atFeet=d.u(p,end,story)
      if (atFeet>.27) heels(michael,0,.69,.57,1-atFeet)
      for (const hand of sides) {
        const s=sign(hand)
        peter.hand(hand,peter.at('head',s*.192,.014,.08),peak(p,door,ears,might)*.65,.18)
        peter.hand(hand,reach(peter,.144*s,.39,.071),peak(p,might,remain,see),.64)
      }
    }
  })
  d.after(()=>stow(peter,pipes))
}
