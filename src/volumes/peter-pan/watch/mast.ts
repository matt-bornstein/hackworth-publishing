import { ease, hold, mix, peak, point, turn, vec, type Direction, type Performer } from '../direction'
import { lashing } from './bonds'
import { boys, east, hands, pi, plankEnd, west, type Boy, type Boys, type Hand, type Mark, type Watch } from './company'
import { centre, family, onlookers, opposite } from './plank'

const { sin, cos, atan2 }=Math
export const trapped:Record<Boy,Mark>={
  tootles:[1.433,-1.872], slightly:[1.591,-1.08], twin1:[2.125,-1.509], nibs:[2.165,-2.298],
  johnIsland:[2.829,-1.61], michaelIsland:[2.62,-.816], curly:[2.068,-.221], twin2:[2.98,-2.412],
}
export const sentries:Record<Hand,Mark>={
  smee:[.673,-2.856], bill:[2.867,1.907], cecco:[3.076,3.283], mullins:[-3.069,.051],
  noodler:[-2.313,1.285], cookson:[-1.821,-2.629], starkey:[-1.523,1.148],
  giant:[-1.728,-.439], sailor:[-2.326,2.183], sailor2:[-1.559,2.653],
}
export const waiting:Mark=[.198,.635]
export const mast:Mark=[0,-3.08]

export function lastWords(d:Direction,{crew,hook}:Watch,lads:Boys,wendy:Performer) {
  const {smee}=crew, {tootles,nibs,twin2,johnIsland:john}=lads
  const rope=lashing(d.s)
  d.s.view(-1.946,1.958,-.064,-1.129,1.112)
  d.guide(wendy)
  d.guide(smee,'Smee at the mast',true)
  d.cue(59,'A snarl to cover the stumble. Wendy waits until he can look at her again.')
  const quiet=d.word(59,'Silence all','Ring silence out of the men with the iron; make a stage for her.')
  const gloat=d.word(59,'mother’s last words','A deep theatrical inclination to the small hood.')
  const open=d.cue(60,'The reply begins before her lips move: hands still, feet square, head quite level.')
  const dear=d.word(60,'dear boys','Gather them with a look. Michael first, then the tall ones.')
  const real=d.word(60,'real mothers','Both hands to the heart. Let the message go from one face to the next.')
  const hope=d.word(60,'We hope','One small movement out from the breast.')
  const gentlemen=d.word(60,'gentlemen','Finish with the fingers held together. No one moves until the word has gone.')
  const awe=d.cue(61,'Even Hook straightens. The men look at one another for permission to be moved.')
  const sob=d.word(61,'hysterically','Tootles has to take two breaths to begin.')
  const call=d.word(61,'What are you','The shout goes to Nibs, along with both shackled hands.')
  const reply=d.cue(62,'Nibs catches it with his head and throws it to the other twin.')
  const second=d.word(62,'Twin','He turns in place. The twin holds John’s eye.')
  const third=d.cue(63,'Repeat the promise; get as far as John’s name.')
  const johnAt=d.word(63,'John','John turns his palms out; his answer never comes.')
  const voice=d.cue(64,'A swallow from the captain. The boys are cut off again.')
  const order=d.cue(65,'Hook points past Wendy, to the mast behind her.')
  const lead=d.cue(66,'Smee is already there. Leave the passage between the children open for her.')
  const wind=d.word(66,'tied her','Stooping at the mast, gather the hemp. Lift the first bight over the cloak.')
  const whisper=d.word(66,'honey','Talk into the folds by her ear as if offering a very good bargain.')
  const save=d.word(66,'save you','A tentative pause: one end of the rope still loose.')
  const request=d.word(66,'my mother','Wait, looking up at her. Both hands keep hold of the knot.')
  const negative=d.cue(67,'A single, quite unambiguous movement of her head.')
  const children=d.word(67,'no children','Draw her chin away. The sailor attends to his work again.')
  const apart=d.cue(68,'The final turn comes taut. Not a single child has watched him do it.')
  const plank=d.word(68,'on the plank','The row breaks up slightly; no one can take the last step.')
  const walk=d.word(68,'little walk','Tootles tries the step with one toe. The knee gives.')
  const shiver=d.word(68,'shiver','A tremor runs down the broken row; the shackles shake.')
  const tying=(p:number)=>.58*ease(p,wind,whisper)+.145*ease(p,whisper,save)+.275*ease(p,children,apart+.12)
  d.block((p,t)=>{
    rope.fit(tying(p))
    const escort=ease(p,order,lead+.189)
    const grand=hold(p,gloat,open,gentlemen,awe+.22)
    const no=peak(p,negative,negative+.371,children)
    wendy.route(p,[59,...centre,east],[open,...centre,.653],[dear,...centre,.026],
      [real,...centre,-.862],[hope,...centre,-.194],[gentlemen,...centre,.208],
      [johnAt,...centre,1.147],[order,...centre,east],[65.433,-.317,-1.664,pi],
      [lead,...mast,pi*.5],[wind,...mast,0])
    wendy.mood.smile=-.117+.139*grand-.113*no
    wendy.mood.brow=-.231+.266*grand+.146*peak(p,sob,reply,third)-.17*no
    wendy.mood.grief=.147*peak(p,dear,real,gentlemen)+.256*peak(p,sob,reply,voice)
    wendy.mood.tears=.409*hold(p,real,gentlemen,johnAt,order)
    wendy.mood.nod=-.073*grand-.144*peak(p,negative,children,apart)
    wendy.mood.shake=.196*no*sin((p-negative)*19)
    wendy.mood.tilt=.083*peak(p,whisper,save,negative)
    wendy.watch(hook,1-ease(p,gloat,open))
    wendy.watch(lads.michaelIsland,peak(p,gloat,open,dear))
    wendy.watch(lads.slightly,hold(p,open,dear,real,hope))
    wendy.watch(tootles,hold(p,real,hope,sob,call))
    wendy.watch(nibs,hold(p,sob,call,reply,second))
    wendy.watch(twin2,hold(p,reply,second,johnAt,voice))
    wendy.watch(hook,hold(p,johnAt,voice,order,lead))
    wendy.watch(smee,hold(p,lead,whisper,children,apart))
    wendy.watch(john,ease(p,children,apart))

    hook.route(p,[59,...opposite,centre],[quiet,1.669,-.542,1.261],[gloat,1.479,.083,centre],
      [dear,1.347,.409,centre],[awe,.604,.892,centre],[voice,...waiting,centre],
      [order,...waiting,mast],[walk,...waiting,[2.07,-1.41]])
    hook.mood.bend=.099+.19*peak(p,quiet,gloat,open)-.163*peak(p,hope,awe,reply)
    hook.mood.smile=.519*peak(p,quiet,gloat,dear)-.117*peak(p,hope,awe,johnAt)
    hook.mood.brow=-.392*peak(p,59,quiet,gloat)+.394*peak(p,real,awe,sob)-.513*peak(p,johnAt,order,lead)
    hook.mood.jaw=.151*hold(p,hope,awe,third,voice)
    hook.mood.nod=.115*peak(p,third,voice,order)
    hook.mood.flush=.472*peak(p,59,quiet,gloat)+.64*peak(p,third,order,lead)
    hook.watch(wendy,1-ease(p,awe,sob))
    hook.watch(tootles,hold(p,awe,sob,call,reply))
    hook.watch(twin2,hold(p,call,reply,johnAt,voice))
    hook.watch(smee,hold(p,johnAt,voice,children,apart))
    hook.watch(john,ease(p,children,apart))

    const working=hold(p,lead,wind+.073,apart+.12,plank)
    smee.route(p,[59,...onlookers.smee,centre],[voice,...onlookers.smee,waiting],
      [order,1.109,-2.734,mast],[lead,...sentries.smee,west],
      [wind,.584,-2.876,west],[children,.584,-2.876,west],[plank,...sentries.smee,waiting])
    smee.pose('kneel',working)
    smee.mood.bend=working*(.282+.65*peak(p,wind-.035,wind+.073,whisper))-.142*peak(p,save,request,negative)
    smee.mood.lean=-.11*working
    smee.mood.brow=.338*peak(p,whisper,request,negative)-.184*peak(p,children,apart,plank)
    smee.mood.smile=.123+.238*hold(p,whisper,save,request,negative)
    smee.mood.grief=.318*peak(p,request,children,plank)
    smee.mood.nod=.145*peak(p,whisper,save,request)
    const offer=hold(p,wind,whisper,request,children)
    smee.watch(wendy,(1-working)+working*offer)
    smee.watch(rope.knot,working*(1-offer))
    for(const [i,name] of hands.entries()) {
      if(name==='smee') continue
      const man=crew[name], from=onlookers[name], to=sentries[name]
      const begin=voice-.132*i
      // Around the two sides of the family, keeping the centre clear
      // while the captain and Wendy are changing places.
      if(name==='giant'||name==='cookson') {
        man.route(p,[begin,...from,centre],[wind,1.197,-4.461,west],
          [save,-1.199,-4.176,0],[children,...to,mast])
      } else if(name==='noodler'||name==='mullins'||name==='starkey') {
        const z=1.82+i*.14
        man.route(p,[begin,...from,centre],[order,2.366,z,west],
          [whisper,-.247,z,west],[request,-1.612,z-.354,pi],[apart,...to,waiting])
      } else {
        man.route(p,[begin,...from,centre],[negative,...to,waiting])
      }
      const struck=hold(p,hope+.019*i,gentlemen,awe+.041*i,sob+.286)
      man.mood.bend=-.083*struck
      man.mood.jaw=.148*struck
      man.mood.lids=.414*peak(p,sob+i*.011,call,reply)
      man.mood.brow=.291*struck
      man.watch(wendy,1-ease(p,sob,reply))
      man.watch(hook,ease(p,sob,reply))
    }
    for(const [i,name] of boys.entries()) {
      const boy=lads[name]
      const [x,z]=family[name], [x1,z1]=trapped[name]
      const u=d.u(p,voice+.074*i,save+.074*i)
      const port=name==='slightly'||name==='tootles'||name==='nibs'
      const pitch=Math.sin(pi*u)*(port?.94:-.283)
      const tx=mix(x,x1,u), tz=mix(z,z1,u)+pitch
      const face=atan2(centre[0]-x,centre[1]-z)
      const to=atan2(plankEnd.x-tx,plankEnd.z-tz)
      boy.place(tx,tz,turn(face,to,ease(p,voice,lead)))
      boy.stride(u*Math.hypot(x1-x,z1-z),Math.sin(pi*u))
      boy.watch(wendy,(1-escort)*(1-ease(p,awe,sob)))
      const answer=name==='tootles'?nibs:name==='nibs'?twin2:name==='twin2'?john:tootles
      boy.watch(answer,ease(p,awe,sob)*(1-escort))
      boy.watch(plankEnd,escort)
      const shaking=hold(p,apart+.009*i,walk+.013*i,shiver,69.29)
      const shake=shaking*(.74+.253*sin(t*2.18+i))
      boy.mood.nod=.119*ease(p,apart,plank)+.012*shake*cos(t*17+i)
      boy.mood.lean=.026*shake*sin(t*22+i)
      boy.mood.tilt=.064*peak(p,open,real,gentlemen)*sin(i*.8)
      boy.mood.brow=.204*peak(p,dear,real,gentlemen)+.353*ease(p,apart,plank)
      boy.mood.grief=.184+.17*peak(p,hope,gentlemen,awe)+.613*ease(p,negative,walk)
      boy.mood.flush=-.42*ease(p,apart,plank)
      boy.mood.pupil=2.71+.582*ease(p,negative,walk)
    }
    const breath=peak(p,awe,sob,call)
    tootles.mood.jaw=.423*breath
    tootles.mood.bend=.14*breath+.037*breath*sin(t*7)
    tootles.mood.grief+=.693*breath
    tootles.mood.tears=.629*breath
    tootles.pose('brace',.257*peak(p,plank,walk,shiver))
    nibs.mood.nod+=.148*peak(p,call,reply,second)
    twin2.mood.nod+=.135*peak(p,second,third,johnAt)
    john.mood.jaw=.17*peak(p,third,johnAt,voice)
  })
  d.contact((p,t)=>{
    hook.hand('right',hook.local(-.477,1.541,.343),peak(p,59,quiet,gloat))
    hook.hand('left',hook.local(.153,1.534,.392),peak(p,voice,order,lead),.957,.019)
    const address=hold(p,dear,real,hope,gentlemen)
    const send=ease(p,real,hope)
    for(const k of [-1,1]) {
      const side=k<0?'right':'left'
      wendy.hand(side,wendy.local(k*(.062+.161*send),1.189,.161+.203*send),address,.164)
      tootles.hand(side,tootles.local(k*.123,1.126,.417),peak(p,sob,call,reply),.34)
      john.hand(side,john.local(k*.171,1.04,.302),peak(p,third,johnAt,voice),.161)
      for (const [i,who] of boys.entries()) {
        const boy=lads[who], pulse=hold(p,apart,plank,shiver,69.23)
        boy.hand(side,boy.local(k*.126,.828+.023*Math.sin(19*t+i+k),.295),pulse,.954)
      }
    }
    const gather=hold(p,wind,wind+.096,apart+.099,plank)
    const knot=point(rope.knot)
    smee.hand('left',knot,gather,.81,.419)
    smee.hand('right',knot.clone().add(vec(.011,.044,-.089)),gather,.78)
  })
}
