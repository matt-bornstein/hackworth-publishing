import { ease, hold, mix, peak, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { bench, boys, face, fire, focus, half, hostess, join, pi, reach, row,
  seatY, sides, sign, sin, sit, work, type Children, type House } from './house'
import { sewing } from './needlework'
import { nightLine } from './saturday'

const pair: [number,number] = [-3.12,-.29]
const girl: [number,number] = [-3.01,.092]
const waiting = [
  [-1.92,-1.02],[-1.237,-1.03],[-.614,-1.017],[.06,-1.034],[.76,-.99],
  [1.42,-.98],[2.084,-1.026],[-1.784,.977],
]
const cast = [...row,'michael'] as const

/** The same hand and the same shoulder on both sides of the cut. Place
 * the palm over the head of the humerus, outside Peter's leaf collar. */
function shoulder(w: Performer,peter: Performer,u: number) {
  const place=peter.at('armL').add(vec(0,.031,.017))
  w.hand('right',place,u,.27,.21,vec(0,-1,0))
}

function family(c: Children, where: Performer, u: number, drift=0) {
  cast.forEach((name,i)=>{
    const a=c[name], [x,z]=nightLine[i], [X,Z]=waiting[i]
    const f=ease(u,i*.046,.632+i*.046)
    const angle=turn(-half,Math.atan2(where.x-X,where.z-Z),f)
    a.place(mix(x,X,f),mix(z,Z,f),angle)
    a.stride(Math.hypot(x-X,z-Z)*f,sin(pi*f))
    a.pose('dance',drift*.61)
    a.watch(where)
    a.mood.smile=.29+.43*drift
    a.mood.tilt=(i%2?.18:-.14)*f
    a.mood.lean=.09*drift*sin(5*drift+i)
  })
}

export function fireside(d: Direction, h: House) {
  const w=hostess(d), peter=d.actor('peter',-3.15,-.28,-half), c=boys(d,'night')
  const { curly, michael }=c
  const stitch=sewing(d,w)
  d.cue(69,'Lower both voices. Wendy has got to the turning of a heel; Peter is warming his open hands.')
  const warm=d.word(69,'warming himself','Turn the palms over. Test the backs of the fingers against the heat.')
  const down=d.word(69,'looking down','Look over the right shoulder at the travelling needle, then at her eyes.')
  const heel=d.word(69,'turning a heel','Wendy turns her left wrist under the patch and draws the thread right through.')
  const pleasant=d.word(69,'nothing more pleasant','Put a shoulder comfortably against the warmth. He can just see the row beyond her.')
  const toil=d.word(69,'day’s toil','Flex the tired fingers; turn the patch back upon itself.')
  const little=d.word(69,'little ones','Give the last words to the children with a very small nod.')
  const sweet=d.word(70,'sweet','A little intake of breath. Wendy forgets to complete the stitch.')
  const gratified=d.word(70,'frightfully gratified','The eyes lead a little involuntary lift of the head.')
  const nose=d.word(70,'your nose','Sight along Curly’s nose and then Peter’s. Curly tests his with a finger.')
  const takes=d.word(71,'takes after','Michael faithfully assumes the tilt of Wendy’s head.')
  const went=d.word(72,'went to him','Set down needle and work together. Rise and close the small gap.')
  const put=d.word(72,'put her hand','The hand comes up over the edge of the leaf collar.')
  const touch=d.word(72,'his shoulder','Settle the palm on the shoulder. Keep it there through the change of tone.')
  const dear=d.word(73,'Dear Peter','No more sewing. A frank look into his eyes.')
  const best=d.word(73,'passed my best','Touch her own cheek to examine the ravages of time.')
  const change=d.word(73,'want to change','Withdraw the smile a little and wait for the answer.')
  const no=d.word(74,'No, Wendy','His first shake of the head is entirely uncomplicated.')
  const uneasy=d.word(75,'uncomfortably','The other shoulder hitches and the line of his back goes stiff.')
  const blink=d.word(75,'blinking','One startled blink, then a longer one. She follows him with her eyes.')
  const awake=d.word(75,'awake or asleep','Open his eyes on a disquietingly real family.')
  const matter=d.word(76,'what is it','Wendy tries to meet his glance again.')
  const thinking=d.word(77,'just thinking','He makes as if to take her hand; thinks better of it.')
  const scared=d.word(77,'little scared','A fractional retreat from her palm without breaking contact.')
  const pretend=d.word(77,'only make-believe','Point with the eyes, not the finger, to the row of children.')
  const father=d.word(77,'their father','Wait for the answer with lips apart.')
  const prim=d.word(78,'primly','An impeccably small nod. She draws herself up to give it.')
  const sorry=d.word(79,'apologetically','Both hands open, very low between them.')
  const old=d.word(79,'so old','The mock rheumatism of the dance invitation returns, now without the laugh.')
  const ours=d.word(80,'ours','She claims the little circle for them both.')
  const yours=d.word(80,'yours','One palm out towards him.')
  const mine=d.word(80,'mine','Bring the same palm back to the bodice.')
  const doubt=d.word(81,'not really','He looks up from the hand to her face, wanting a different answer.')
  const anxious=d.word(81,'anxiously','Hold the intake of breath into the next sentence.')

  d.s.view(-1.07,1.97,-3.07,-.11,1.015)
  focus(d,'By the fire',()=>face(w))
  focus(d,'Only make-believe',()=>face(peter),true)
  const touchAt=(p:number)=>ease(p,put,touch)
  const turnToHer=(p:number)=>d.u(p,warm,pleasant)
  const worry=(p:number)=>hold(p,no,uneasy,prim,sorry)+ease(p,mine,anxious)
  const flinch=(p:number)=>peak(p,thinking,scared,pretend)
  const pulse=(p:number)=>ramp(p,blink,awake)
  d.block(p=>{
    h.bed(1)
    h.curtains(0)
    h.pot(0)
    h.fire(1-.27*d.u(p,touch,pretend))
    h.lamp(.86-.12*peak(p,uneasy,scared,ours))
    const rise=d.u(p,takes,put)
    w.place(mix(work[0],girl[0],rise),mix(work[2],girl[1],rise),
      turn(half,Math.atan2(pair[0]-girl[0],pair[1]-girl[1]),rise),seatY(w,.37)*(1-rise))
    w.pose('sit',1-rise)
    w.watch(p<down?vec(-2.71,.67,.44):p<heel?peter:p<little?vec(-2.71,.67,.44):
      p<gratified?peter:p<takes?curly:p<went?michael:p<ours?peter:p<yours?curly:peter)
    w.mood.bend=.158*(1-rise)-.071*peak(p,father,prim,sorry)+.103*peak(p,awake,matter,thinking)
    w.mood.twist=.31*peak(p,gratified,nose,takes)
    w.mood.tilt=.23*peak(p,pleasant,sweet,nose)+.17*peak(p,touch,dear,change)-.21*peak(p,blink,matter,thinking)
    w.mood.smile=.29+.41*hold(p,little,sweet,nose,takes)+.19*peak(p,went,dear,best)-.26*ease(p,best,change)
    w.mood.brow=.42*peak(p,uneasy,matter,scared)-.36*peak(p,father,prim,sorry)
    w.mood.nod=.121*peak(p,father,prim,sorry)
    w.mood.grief=.16*ease(p,best,change)+.14*ease(p,mine,anxious)
    const looking=turnToHer(p)
    peter.place(mix(-3.15,pair[0],looking),mix(-.28,pair[1],looking)-.019*flinch(p),
      turn(-half,.18,looking))
    peter.watch(p<down?fire:p<little?w:p<sweet?curly:p<nose?w:p<went?michael:p<awake?w:
      p<thinking?c.john:p<pretend?w:p<father?c.tootles:w)
    peter.mood.bend=.18*peak(p,69,warm,down)+.103*peak(p,down,heel,toil)-.08*flinch(p)+.182*peak(p,sorry,old,ours)
    peter.mood.lean=.1*peak(p,pleasant,toil,little)+.058*peak(p,no,uneasy,awake)
    peter.mood.nod=.09*peak(p,toil,little,sweet)-.101*ease(p,mine,anxious)
    peter.mood.smile=.31+.12*peak(p,little,takes,went)-.32*ease(p,no,uneasy)
    peter.mood.grief=.148*worry(p)
    peter.mood.lids=peak(pulse(p),0,.051,.13)+hold(pulse(p),.22,.34,.45,.58)
    peter.mood.pupil+=.71*worry(p)
    peter.mood.shake=.176*sin(2*pi*ramp(p,change,75))
    peter.mood.brow=.37*peak(p,no,blink,awake)+.47*peak(p,scared,pretend,prim)+.57*ease(p,mine,doubt)
    peter.mood.jaw=.101*ease(p,mine,anxious)
    family(c,p<little?w:peter,d.u(p,69,touch),1-d.u(p,69,sweet))
    curly.mood.nod=-.15*peak(p,gratified,nose,takes)
    michael.mood.tilt=.28*peak(p,nose,takes,went)
    michael.watch(w,peak(p,nose,takes,went))
  })
  d.contact(p=>{
    const over=peak(p,69,warm,down)
    const heat=1-ease(p,warm,down)
    for (const hand of sides) {
      const s=sign(hand)
      peter.hand(hand,vec(-3.49,.844+.061*over,-.22+.134*s),heat,.16,.21,vec(mix(-1,1,over),-.5,.01))
      peter.hand(hand,reach(peter,.132*s,.813,.151),peak(p,prim,sorry,old),.09,.11,vec(0,1,0))
    }
    stitch(3*ramp(p,69,heel)+2*ramp(p,heel,toil)+1.51*ramp(p,toil,sweet),
      1-ease(p,takes,went),peak(p,warm,heel,pleasant),peak(p,toil,sweet,takes))
    curly.hand('right',curly.at('head',-.028,.072,.166),peak(p,gratified,nose,takes),.81,.09)
    shoulder(w,peter,touchAt(p))
    w.hand('left',w.at('head',.079,.037,.105),peak(p,dear,best,change),.16)
    peter.hand('left',w.grip('right').add(vec(.037,-.113,.053)),peak(p,matter,thinking,scared),.44)
    w.hand('left',reach(w,.22,.96,.198),peak(p,old,ours,yours),.09)
    w.hand('left',peter.at('chest',-.08,.09,.153),peak(p,ours,yours,mine),.13)
    w.hand('left',w.at('chest',.054,.12,.157),peak(p,yours,mine,doubt),.21)
  })
}

export function answering(d: Direction, h: House) {
  const w=hostess(d), peter=d.actor('peter',...pair,.18), c=boys(d,'night')
  const tink=d.actor('tink',3.04,-4.11,0,'idle',seatYForCouch())
  const stitch=sewing(d,w)
  d.cue(82,'The same shoulder under her hand. Give him just the answer he wants.')
  const sigh=d.word(82,'sigh of relief','His shoulders drop, the hand sinking with them. She distinctly feels it.')
  const ask=d.word(82,'Peter,','Wait while she recovers the firmness of her voice.')
  const feelings=d.word(82,'exact feelings','Steady the spare wrist with a closed fist and meet his eyes.')
  const son=d.word(83,'devoted son','His face opens into quite unclouded devotion. Her fingers open too.')
  const so=d.word(84,'thought so','Let the hand fall. She refuses to turn again to see his reaction.')
  const went=d.word(84,'went and sat','Take the long diagonal all the way to the opposite wall.')
  const far=d.word(84,'extreme end','Turn into the low seat, putting the whole width of the room between them.')
  const queer=d.word(85,'queer','Peter starts after her; the distance puzzles him even more than the question.')
  const lily=d.word(85,'Tiger Lily','A glance up the hollow towards the guard. A second puzzle.')
  const mother=d.word(85,'not my mother','Extend a hand to Wendy as if the answer could be handed back.')
  const emphasis=d.word(86,'it is not','Wendy plants both feet and grips the bench at each side.')
  const what=d.word(87,'what is it','He opens both hands, utterly at a loss.')
  const lady=d.word(88,'lady to tell','She folds hers, ankle and knee together, and turns aside.')
  const nettled=d.word(89,'nettled','Draw the shoulders up almost to his ears.')
  const askTink=d.word(89,'Tinker Bell','Another source occurs to him. Make straight for the bird-cage end of the bed.')
  const scorn=d.word(90,'tell you','Wendy inclines her head without taking her eyes from him.')
  const abandoned=d.word(90,'abandoned','The two folds part just enough to show an indignant listener.')
  const hear=d.word(91,'eavesdropping','Tink takes her ear from the seam and flies up to answer.')
  const squeak=d.word(91,'squeaked out','A beat of brilliant light on the nearest wood, and an even faster hand.')
  const glory=d.word(92,'glories','He turns to interpret, borrowing her posture.')
  const idea=d.word(93,'sudden idea','A sudden halt, one raised forefinger.')
  const question=d.word(93,'my mother','Turn the question straight back into the recess.')
  const passion=d.word(94,'silly ass','She rushes to the lip of the alcove, stamped foot first.')
  const tongue=d.word(95,'no translation','Wendy has understood. A look of agreement passes across the room.')
  const agree=d.word(96,'almost agree','Cut across the translation before it can begin.')
  const snap=d.word(96,'snapped','Wendy cuts the air with the edge of her palm, startling herself.')
  const tried=d.word(96,'much tried','Let her see her hand and put it away on her lap.')
  const known=d.word(96,'If she had known','An unspoken apology, while Peter draws away and the little curtain closes.')

  function seatYForCouch() { return .905-.0445 }
  d.s.view(-1.68,1.64,-3.12,-.11,1.12)
  focus(d,'The answer',()=>face(w))
  focus(d,'The listener in the wall',p=>face(p<squeak?tink:p<question?peter:p<tongue?tink:w),true)
  const release=(p:number)=>1-ease(p,son,so)
  const relief=(p:number)=>peak(p,82,sigh,ask)
  d.block(p=>{
    h.bed(1)
    h.pot(0)
    h.fire(.73)
    h.lamp(.86-.13*peak(p,idea,passion,tongue))
    h.curtains(.34*hold(p,scorn,abandoned,known,97)+.66*hold(p,abandoned,hear,tried,known))
    if (p<far) w.route(p,[82,...girl,pair],[so,...girl,pair],[went,-2.34,-.076,1.18],
      [mix(went,far,.47),.51,1.126,1.13],[far,3.86,3.05,-half])
    else sit(w,bench,-half,ease(p,far,85))
    w.watch(p<went?peter:p<far?vec(3.86,.64,3.05):p<queer?vec(3.44,.43,3.08):
      p<lady?peter:p<scorn?vec(3.45,.59,3.41):p<tongue?tink:p<tried?peter:vec(3.68,.64,3.05))
    w.mood.grief=.28+.43*peak(p,son,so,queer)+.16*peak(p,passion,snap,tried)
    w.mood.brow=.34*peak(p,sigh,feelings,son)-.74*peak(p,mother,emphasis,what)-.83*peak(p,agree,snap,tried)
    w.mood.bend=.113*peak(p,ask,feelings,son)+.184*peak(p,mother,emphasis,what)+.16*peak(p,agree,snap,tried)
    w.mood.twist=.33*peak(p,what,lady,askTink)
    w.mood.tilt=-.23*peak(p,askTink,scorn,hear)
    w.mood.nod=.17*peak(p,son,so,far)-.122*peak(p,scorn,abandoned,hear)
    peter.route(p,[82,...pair,.18],[so,...pair,.18],[far,-2.32,-.24,1.18],[queer,-1.56,.11,1.18],
      [lily,-1.07,.28,1.57],[mother,-.54,.76,1.21],[nettled,.06,.83,.89],
      [askTink,1.43,.021,2.57],[scorn,2.66,-1.68,2.96],[abandoned,2.98,-3.34,pi],
      [squeak,2.98,-3.34,pi],[glory,2.98,-3.34,.35],[question,2.99,-3.37,pi],
      [passion,2.99,-3.37,pi],[tongue,2.85,-3.01,.23],[tried,2.68,-1.76,.08],[97,2.72,.43,.51])
    peter.watch(p<lily?w:p<mother?vec(4.78,2,-2.35):p<askTink?w:p<glory?tink:
      p<idea?w:p<tongue?tink:w)
    peter.mood.smile=.24+.5*peak(p,feelings,son,so)-.39*peak(p,lady,nettled,askTink)
    peter.mood.bend=.124*relief(p)+.115*peak(p,idea,question,passion)-.18*peak(p,question,passion,tongue)
    peter.mood.tilt=.22*peak(p,far,queer,mother)-.23*peak(p,hear,glory,idea)
    peter.mood.brow=.57*peak(p,far,queer,lily)+.49*peak(p,squeak,idea,question)-.27*peak(p,tongue,snap,tried)
    peter.mood.jaw=.159*relief(p)
    peter.mood.round=.278*relief(p)
    peter.mood.lids=.57*relief(p)+.47*peak(p,question,passion,tongue)
    peter.pose('brace',.27*relief(p))

    tink.route(p,[82,3.04,-4.11,0,seatYForCouch()],[scorn,3.04,-4.11,0,seatYForCouch()],
      [abandoned,3.032,-3.982,-.11,.826],[hear,3.031,-3.938,-.39,.859],[squeak,3.04,-3.878,.17,.973],
      [glory,3.023,-3.921,.13,.877],[question,3.033,-3.925,.11,.838],[passion,3.04,-3.847,-.07,.952],
      [tongue,3.04,-3.847,.28,.855],[snap,3.049,-3.897,.21,.918],[tried,3.04,-3.993,.02,.825],
      [known,3.04,-4.11,0,seatYForCouch()])
    tink.pose('sit',1-ease(p,scorn,abandoned)+ease(p,tried,known))
    tink.fly(hold(p,abandoned,hear,snap,tried),.51)
    tink.watch(p<askTink?w:p<tongue?peter:w)
    tink.mood.glow=.028+hold(p,scorn,abandoned,tried,known)*.83+
      peak(p,hear,squeak,glory)+1.06*peak(p,question,passion,tongue)
    tink.mood.brow=-.87*hold(p,abandoned,squeak,passion,tried)
    tink.mood.tilt=.41*peak(p,scorn,abandoned,squeak)-.31*peak(p,idea,question,passion)
    tink.mood.nod=-.23*peak(p,squeak,glory,idea)
    family(c,p<queer?w:p<askTink?peter:p<tried?tink:w,1,ease(p,tried,97))
  })
  d.contact(p=>{
    stitch(6.51,0)
    shoulder(w,peter,release(p))
    w.hand('left',w.at('waist',.122,.084,.141),peak(p,sigh,feelings,son),.9)
    peter.hand('right',peter.at('chest',.036,.047,.134),peak(p,feelings,son,so),.19)
    for (const hand of sides) {
      const s=sign(hand)
      peter.hand(hand,reach(peter,.267*s,.876,.26),peak(p,emphasis,what,lady),.093)
      w.hand(hand,reach(w,.191*s,.43,.12),peak(p,mother,emphasis,what),.7)
      w.hand(hand,reach(w,.04*s,.575+.018*s,.123),hold(p,what,lady,agree,snap),.21)
      tink.hand(hand,tink.at('waist',s*.194,.05,.138),peak(p,squeak,glory,idea),.4)
      peter.hand(hand,peter.at('waist',s*.187,.068,.104),peak(p,squeak,glory,idea),.37)
    }
    peter.hand('left',reach(peter,.132,.969,.34),peak(p,lily,mother,emphasis),.13)
    tink.hand('right',tink.at('head',-.141,.098,.008),peak(p,abandoned,hear,squeak),.12)
    tink.hand('right',vec(3.007,1.101,-3.829),peak(p,hear,squeak,glory),.67,.03)
    peter.hand('right',reach(peter,-.141,1.28,.184),peak(p,glory,idea,question),.81,.034)
    tink.hand('left',vec(3.064,1.106,-3.796),peak(p,question,passion,tongue),.62,.014)
    w.hand('right',reach(w,-.113,.988,.272),peak(p,agree,snap,tried),.14)
    join(c.twin1,'left',c.twin2,'right',ease(p,known,97),-.17)
  })
}
