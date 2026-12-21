import { brass, satinwood, walnut } from '../../../furniture/finishes'
import { ease, hold, mix, peak, ramp, turn, vec, type Direction } from '../direction'
import { prop } from '../props'
import { ask, boys, cos, face, focus, half, hostess, inBasket, occupied, pi, places, reach, rock,
  seatY, sides, sign, sin, yaw, type Boy, type House } from './house'
import { make, socket } from './needlework'

/** Empty china everywhere except Slightly's place. His "mug" has
 * neither a visible rim nor a shadow. Wendy can see all the way through
 * his carefully cupped fingers. Peter's end of the board is bare. */
export function service(d: Direction, h: House) {
  const w = hostess(d), c = boys(d)
  const settings = [...places.map(id=>c[id]),w]
  const cups = settings.map((a,i)=>{
    if (i===2) return
    const cup = prop(d.s,'cup')
    cup.name = `Empty china · ${a.who}`
    cup.getObjectByName('liquid')!.visible=false
    const well = make(d,'Cup keeper',m=>{
      m.turn(walnut,[0,0,0],[[0,.064],[.003,.065],[.006,.063],[.008,.058],
        [.016,.055],[.017,.048],[.008,.042],[.006,.035]],39)
      m.hoop(brass,[0,.014,0],.055,.0017,48)
      for (let n=0;n<17;n++) {
        const a=n*2*pi/17
        m.bead(satinwood,[.058*sin(a),.009,.058*cos(a)],[.003,.002,.003],8,4)
      }
    })
    const [x,,z] = h.seats[i], angle=yaw(i)
    const rest = vec(x+.37*sin(angle)+.058*cos(angle),.731,z+.37*cos(angle)-.058*sin(angle))
    const stow = vec(x+.483*sin(angle)-.134*cos(angle),.731,z+.483*cos(angle)+.134*sin(angle))
    return { cup, well, angle, rest, stow }
  })
  d.block(()=>{
    h.curtains(0)
    h.pot(0)
    if (d.start!==41) {
      h.tea(1,1,1)
      settings.forEach((a,i)=>{
        if (d.v.beat!=='complaints'||a!==c.michael) occupied(a,h,i)
      })
    }
  })
  // Lift by the loop, put the rear rim on the lips, then return it to its
  // turned wooden well. The wells ride back up with the old door.
  function serve(lifts: Partial<Record<Boy|'wendy',number>>, clear=0, rise=0) {
    cups.forEach((entry,i)=>{
      if (!entry) return
      const a=settings[i], { cup, well, angle, rest, stow }=entry
      const u = lifts[places[i]??'wendy']??0
      const move = ease(clear,.035*(i%4),.84+.035*(i%4))
      const home = rest.clone().lerp(stow,move)
      home.y+=rise
      well.position.copy(home).y-=.051
      cup.rotation.set(-.61*u,angle,0,'YXZ')
      const mouth = a.at('lips',0,.004,.011).sub(vec(0,.045,-.043).applyQuaternion(cup.quaternion))
      cup.position.copy(home).lerp(mouth,u)
      cup.position.y+=.041*sin(pi*u)
      if (u>0 || (move>0 && move<1 && i!==4)) {
        const loop = socket(cup,'handle')
        a.hand('left',loop,Math.max(ease(u,0,.135),hold(move,0,.2,.8,1)),.82,.73)
      }
    })
  }
  return { w,c,serve }
}

export function tea(d: Direction, h: House) {
  const { w,c,serve }=service(d,h)
  const { nibs,slightly,tootles,john,twin1,twin2,curly,michael }=c
  const vacant=vec(1.59,.37,0)
  d.cue(8,'An empty seat at the end of a long door. Wendy is counting heads under the lamp.')
  const night=d.word(8,'Night of Nights','Everyone looks up, but there is still nothing more alarming than supper.')
  const above=d.word(8,'posts above','Wendy hears the guard take up their places. John notices her glance.')
  const meal=d.word(8,'evening meal','The cups go up unevenly on both sides of the board.')
  const absent=d.word(8,'except Peter','John eases round to admire the vacant chair and studies the distance to it.')
  const time=d.word(8,'get the time','Slightly solemnly consults a bare wrist. The twins make jaws at one another.')
  const clock=d.word(8,'clock struck','Snap the jaws shut, one after the other. Back to supper.')
  const pretend=d.word(9,'make-believe tea','Slightly sets down a mug of air even more carefully than the others set down their china.')
  const greed=d.word(9,'guzzling','Tip seven empty cups, hold their lips to nothing and swallow.')
  const chatter=d.word(9,'chatter','Curly, Nibs and the twins all try to get Wendy’s ear at once.')
  const deaf=d.word(9,'positively deafening','Wendy takes a breath and waits for the racket to run down.')
  const grab=d.word(9,'grabbing things','Nibs grabs past Tootles; Tootles catches the offending elbow.')
  const elbow=d.word(9,'pushed their elbow','The elbow flies up. Six faces turn accusingly to the meekest boy.')
  const rule=d.word(9,'fixed rule','A flattened palm arrests the return blow.')
  const right=d.word(9,'raising the right arm','Wendy demonstrates the regulation angle of the right arm.')
  const polite=d.word(9,'politely','John gives an almost courtly imitation.')
  const forgotten=d.word(9,'forgot to do','Nibs opens his mouth with both hands still on the table.')
  const repeated=d.word(9,'too much','Two rows of upright arms, entirely immoderate.')
  const silence=d.word(10,'Silence','Wendy cuts across the rows with the side of her hand.')
  const twenty=d.word(10,'twentieth time','Wait for the last of the hands, Curly’s, to come down.')
  const question=d.word(10,'your mug','The gaze narrows to Slightly’s unoccupied place.')
  const look=d.word(11,'Not quite empty','Slightly brings the outline of a vessel almost to his chin.')
  const inside=d.word(11,'looking into','Roll it round to catch the light at the very bottom.')
  const milk=d.word(12,'hasn’t even begun','Nibs gets an eye against the bare table for a better view of the untouched milk.')
  const interpose=d.word(12,'interposed','John puts his hand up first, under cover of the interruption.')
  const chance=d.word(13,'seized his chance','Slightly drops the imaginary handle and shoots his right arm up after John’s.')
  const complain=d.word(14,'complain of Nibs','Point across the two empty settings, one furious beat.')
  d.cue(15,'Reveal John’s hand, still up; Slightly is obliged to yield to it.')
  const johnAt=d.word(16,'John','Wendy looks past Slightly. John sits to attention.')
  const chair=d.word(17,'Peter’s chair','The left hand reaches out delicately in the direction of the vacant mushroom.')
  const shock=d.word(18,'father’s chair','She recoils from the very idea and draws her elbows in.')
  const refusal=d.word(18,'Certainly not','Chop the question short.')
  const father=d.word(19,'really our father','John drops his eyes and mutters into the hollow of his cup.')
  const showed=d.word(19,'I showed him','Demonstrate just how splendidly he himself holds an imaginary household.')
  const twins=d.word(20,'We complain','Two arms come up nearly together, the second about an eyelash late.')
  const verdict=d.word(20,'cried the twins','Leave the fingers in the air. Tootles is considering a request of his own.')

  d.s.view(1.98,3.42,.16,-.12,.94)
  focus(d,'Make-believe tea',p=>face(p<night?w:p<clock?john:p<grab?curly:p<question?nibs:slightly))
  focus(d,'The empty chair',p=>face(p<twins?john:twin1),true)
  const noise = (p:number)=>hold(p,greed,chatter,deaf,grab)
  const mug = (p:number)=>peak(p,clock,pretend,greed)+hold(p,question,look,inside,milk)
  const handJohn = (p:number)=>hold(p,milk,interpose,johnAt,chair)
  d.block((p,t)=>{
    h.lamp(1-.18*peak(p,night,above,meal))
    places.forEach((boy,i)=>{
      const a=c[boy], yelp=noise(p)
      a.watch(p<meal?vec(0,2.7,0):p<clock?i<4?w:john:p<greed?c[places[(i+4)%8]]:
        p<elbow?w:p<rule?tootles:p<question?w:p<interpose?slightly:p<15?nibs:
        p<shock?john:p<father?w:john)
      a.mood.jaw=yelp*(.25+.18*sin(4.7*t+i*1.22))+.18*peak(p,pretend,greed,chatter)
      a.mood.bend=.21*peak(p,clock,greed,chatter)+.09*yelp*sin(6*t+i)
      a.mood.smile=.21+.34*peak(p,above,meal,absent)+.31*yelp
      a.mood.brow=.35*peak(p,grab,elbow,rule)
      a.mood.tilt=.21*cos(i*1.74)*peak(p,elbow,rule,right)
    })
    w.watch(p<above?vec(4.77,2.65,-2.35):p<absent?michael:p<clock?vacant:
      p<chatter?curly:p<rule?nibs:p<question?twin2:p<milk?slightly:p<15?nibs:p<twins?john:twin1)
    w.mood.brow=.59*peak(p,greed,deaf,grab)+.84*peak(p,chair,shock,refusal)
    w.mood.bend=.11*peak(p,question,look,milk)-.22*peak(p,chair,shock,refusal)
    w.mood.smile=.25-.24*peak(p,deaf,rule,polite)-.32*peak(p,chair,refusal,showed)
    w.mood.shake=-.33*peak(p,shock,refusal,father)
    john.watch(vacant,peak(p,meal,absent,time)+peak(p,johnAt,chair,shock))
    john.mood.twist=.73*peak(p,meal,absent,time)+.67*peak(p,johnAt,chair,shock)
    john.mood.bend+=.22*peak(p,refusal,father,showed)-.16*peak(p,father,showed,twins)
    john.mood.grief=.43*peak(p,refusal,father,showed)
    john.mood.brow=.43*handJohn(p)
    nibs.mood.lean=-.31*peak(p,grab,elbow,rule)
    nibs.mood.bend+=.27*peak(p,deaf,grab,elbow)+.48*peak(p,inside,milk,interpose)
    nibs.mood.jaw+=.64*peak(p,polite,forgotten,repeated)
    nibs.watch(tootles,hold(p,deaf,grab,rule,right))
    tootles.mood.grief=.56*peak(p,grab,elbow,right)
    tootles.watch(nibs,peak(p,deaf,grab,rule))
    slightly.watch(reach(slightly,.004,.768,.233),mug(p))
    slightly.mood.twist=.29*peak(p,inside,milk,chance)
    slightly.mood.brow=.54*mug(p)-.53*peak(p,milk,complain,15)
    slightly.mood.tilt=.41*peak(p,look,inside,milk)
    twin1.watch(twin2,peak(p,absent,time,clock))
    twin2.watch(twin1,peak(p,absent,time,clock))
    twin1.mood.jaw+=.66*peak(p,absent,time,clock)
    twin2.mood.jaw+=.6*peak(p,time,clock,pretend)
  })
  d.contact(p=>{
    const gobble=(shift:number)=>peak(p,mix(pretend,greed,shift),mix(greed,chatter,shift),chatter)
    serve({wendy:peak(p,night,above,meal),john:peak(p,above,meal,absent)+gobble(.1),
      nibs:gobble(0),tootles:peak(p,night,meal,absent)+gobble(.29),michael:gobble(.41),
      twin1:gobble(.21),twin2:gobble(.32),curly:peak(p,meal,absent,time)+gobble(.08)})
    for (const [i,a] of [twin1,twin2].entries()) {
      const jaws=hold(p,absent,time,clock,pretend)
      for (const hand of sides) {
        const apart=(.048+.091*sin(pi*ramp(p,time,clock)))*sign(hand)
        a.hand(hand,reach(a,apart,.86+apart*.45,.24),jaws,.24)
      }
      ask(a,hold(p,mix(twins,verdict,i*.31),verdict,21,21))
    }
    const mime=mug(p)
    for (const s of sides) slightly.hand(s,reach(slightly,sign(s)*.066,.738+.086*mime,.21),mime,.72,.52)
    slightly.hand('left',reach(slightly,0,.841,.165),peak(p,absent,time,clock),.18)
    const snatch=peak(p,deaf,grab,elbow)
    nibs.hand('right',reach(nibs,-.224,.734,.383),snatch,.68)
    tootles.hand('left',nibs.at('elbowR'),peak(p,deaf,grab,elbow),.33)
    nibs.hand('right',reach(nibs,-.26,1.076,.27),peak(p,grab,elbow,rule),.19)
    w.hand('right',reach(w,-.15,.917,.334),peak(p,elbow,rule,right),.06)
    ask(w,hold(p,rule,right,polite,forgotten))
    ask(john,peak(p,right,polite,forgotten)+handJohn(p))
    for (const [i,boy] of places.entries()) {
      const end=boy==='curly'?twenty:silence
      ask(c[boy],hold(p,mix(forgotten,repeated,.084*i),repeated,repeated,end))
    }
    w.hand('right',reach(w,-.148,1.145,.128),peak(p,repeated,silence,twenty),.022)
    w.hand('left',reach(w,.135,.852,.333),peak(p,twenty,question,look),.68,.02)
    nibs.hand('right',reach(nibs,.125,.825,.235),peak(p,inside,milk,interpose),.74,.08)
    ask(slightly,hold(p,interpose,chance,complain,15))
    john.hand('left',reach(john,.352,.681,.284),peak(p,johnAt,chair,shock),.51,.07)
    w.hand('right',reach(w,-.071,.79,.3),peak(p,shock,refusal,father),.12)
    for (const hand of sides) john.hand(hand,john.at('waist',sign(hand)*.177,.04,.093),peak(p,father,showed,twins),.56)
  })
}

const grievances = [
  ['nibs','slightly','Nibs raises his right hand while Slightly doubles over the board.'],
  ['john','twin1','John catches two twins taking their sweet course first.'],
  ['twin1','curly','The first twin can actually see both of Curly’s hands at once.'],
  ['slightly','nibs','Slightly is suddenly quite well enough to point at Nibs’s full mouth.'],
  ['michael','twin2','Michael protests over the lip of his basket.'],
  ['twin2','curly','Second twin, right arm, same culprit as the first.'],
  ['curly','nibs','Curly needs to empty one hand before he can denounce Nibs.'],
] as const

export function complaints(d: Direction, h: House) {
  const { w,c,serve }=service(d,h)
  const { tootles,michael,nibs,curly,twin1,twin2,slightly }=c
  d.cue(21,'The twins lower their hands. A third hand rises hesitantly, just high enough to be seen.')
  const up=d.word(21,'his hand','Tootles needs his other hand to help the right one up.')
  const gentle=d.word(21,'specially gentle','Wendy leans to hear him, leaving Michael to slip away to his basket.')
  const father=d.word(22,'could be father','Try the breadth of a father across his own shoulders.')
  d.cue(23,'No, very kindly. He lets go of one elbow at a time.')
  const again=d.word(24,'going on','One breath for another attempt. He wheels round to Michael.')
  const baby=d.word(25,'let me be baby','Fold empty arms into a cradle, then rock it.')
  const no=d.word(26,'No, I won’t','Michael plants both hands on the wicker and sets it swinging.')
  const heavier=[1,2,3].map(i=>d.word(27,'heavier',`Tootles sinks a further notch, ${i} of three.`,i))
  const twin=d.word(27,'be a twin','Measure the distance between the twins; they close it.')
  const difficult=d.word(28,'awfully difficult','Turn the same way, then the other, to demonstrate the skill.')
  const trick=d.word(29,'do a trick','Close one empty fist, then produce the other from behind his back.')
  d.cue(30,'An absolutely unanimous refusal. Stop the trick before the reveal.')
  const hope=d.word(31,'any hope','Both hands in his lap; he will not put either one up again.')
  d.cue(32,'The others exchange glances; not a single one is thinking of Tootles now.')
  const shouts=grievances.map(([, ,note],i)=>d.cue(33+i,note))
  const out=d.word(40,'Oh dear','Six fingers still pointing; Wendy raises both hands to her temples.')
  const spinster=d.word(40,'spinsters','Same words as the darning night, considerably less beam.')
  d.s.view(-1.95,2.91,-.75,-.44,.88)
  focus(d,'Tootles',()=>face(tootles))
  focus(d,'A matter of dispute',p=>face(p<33?nibs:p<40?c[grievances[Math.floor(p)-33][0]]:w),true)
  const deny=(p:number)=>peak(p,29.94,30.19,31)
  const shout=(p:number,i:number)=>hold(p,shouts[i]-.13,shouts[i]+.12,shouts[i]+.73,shouts[i]+1.51)
  const swing=(p:number,t:number)=>.073*sin((t-d.phase(no))*2.28)*hold(p,baby,no,twin,29)+
    .036*sin((t-d.phase(37))*2.4)*hold(p,36.7,37,38,39)
  d.block((p,t)=>{
    if (p<gentle) {
      const fly=ramp(p,up,gentle)
      const [x,,z]=h.seats[4]
      const angle = turn(pi,half,fly)
      const y=mix(seatY(michael),seatY(michael,.62),fly)+1.07*sin(pi*fly)
      michael.place(mix(x,-3.55,fly)-.77*sin(pi*fly),mix(z,-1.9,fly)+.91*sin(pi*fly),angle,y)
      michael.pose('sit',1-sin(pi*fly))
      michael.fly(sin(pi*fly))
      h.cradle(0)
    } else rock(h,michael,swing(p,t))
    const weary=heavier.reduce((v,mark)=>v+.092*ease(p,mark,mark+.081),0)
    tootles.mood.bend=.14*peak(p,up,gentle,father)+weary*(1-ease(p,twin,difficult))+.187*ease(p,30,hope)
    tootles.mood.grief=.21*peak(p,23,again,baby)+.37*peak(p,no,twin,difficult)+.39*ease(p,trick,hope)
    tootles.mood.brow=.43*peak(p,21,up,gentle)+.59*peak(p,29,trick,30)
    tootles.mood.tilt=.193*peak(p,21,up,23)
    tootles.mood.twist=-.98*hold(p,23,again,no,27)+.64*hold(p,heavier[0],twin,difficult,trick)
    tootles.watch(p<again?w:p<heavier[0]?michael:p<trick?twin1:p<30?curly:vec(-1,.64,-.43))
    const subject=p<32?tootles:p<33?nibs:p<40?c[grievances[Math.floor(p)-33][0]]:w
    w.watch(p<40?subject:vec(.17,.72,.06))
    w.mood.smile=.11+.32*peak(p,up,gentle,23)-.17*ease(p,hope,out)
    w.mood.bend=.16*peak(p,up,gentle,23)-.13*peak(p,39,out,spinster)
    w.mood.shake=.18*peak(p,father,23,again)
    w.mood.tilt=.15*peak(p,23,again,baby)
    w.mood.grief=.31*peak(p,39.36,out,41)
    for (const [i,[accuser,target]] of grievances.entries()) {
      const a=c[accuser], pulse=shout(p,i)
      a.watch(subject,.72*(1-pulse))
      a.watch(c[target],pulse)
      a.mood.shake=.3*deny(p)*sin(11*ramp(p,30,31))
      a.mood.brow=-.43*pulse
      a.mood.nod=.17*pulse
      a.mood.smile=.21-.26*deny(p)
    }
    const close=peak(p,heavier[2],twin,difficult)
    const match=.39*sin(2*pi*ramp(p,twin,29))
    twin1.mood.lean=.19*close+match
    twin2.mood.lean=-.19*close+match
    twin1.mood.tilt=twin2.mood.tilt=.17*match
    michael.mood.bend=.21*peak(p,baby,no,27)
    michael.mood.shake-=.43*peak(p,baby,no,27)
    const cough=peak(p,32.8,33.31,33.47)+peak(p,33.4,33.68,34)
    slightly.mood.bend+=.53*cough
    slightly.mood.lids=cough
    slightly.mood.jaw=.52*cough
    curly.mood.bend=.27*peak(p,34,35,36)
    nibs.mood.round=.83*hold(p,35,36,39,40)
    nibs.mood.jaw=.23*hold(p,35.71,36,36.76,37)
    nibs.mood.brow=.48*peak(p,35,36,37)
  })
  d.contact(p=>{
    serve({curly:peak(p,gentle,father,again),nibs:peak(p,no,twin,trick),twin1:peak(p,23,again,baby)})
    if (p>=gentle) inBasket(michael)
    ask(twin1,1-ease(p,21,up))
    ask(twin2,1-ease(p,21,gentle))
    ask(tootles,hold(p,21,up,gentle,father))
    tootles.hand('left',tootles.at('elbowR'),peak(p,21,up,gentle),.44)
    w.hand('right',reach(w,-.11,.77,.23),peak(p,up,gentle,father),.13)
    for (const hand of sides) {
      const s=sign(hand)
      tootles.hand(hand,tootles.at('chest',s*.168,.099,.128),peak(p,gentle,father,23),.46)
      tootles.hand(hand,reach(tootles,.054*s+.038*sin(5*ramp(p,again,no)),.739+.04*s,.228),peak(p,again,baby,no),.41)
      michael.hand(hand,reach(michael,.118*s,.878,.399),peak(p,baby,no,27),.53)
      tootles.hand(hand,reach(tootles,.207*s,.821,.228),peak(p,heavier[2],twin,difficult),.19)
      for (const twin of [twin1,twin2]) twin.hand(hand,reach(twin,.217*s,.811,.177),peak(p,twin===twin1?33:33.3,34,35),.69)
      curly.hand(hand,reach(curly,.187*s,.735,.385),peak(p,34,35,35.7),.59)
      curly.hand(hand,curly.at('lips',s*.048,-.012,.045),peak(p,35,s<0?35.36:35.78,36.15),.72)
      w.hand(hand,w.at('head',s*.132,.11,.091),peak(p,39,out,spinster),.21)
    }
    tootles.hand('right',reach(tootles,-.039,.907,.212),peak(p,difficult,trick,30),1)
    tootles.hand('left',tootles.at('waist',.098,0,-.146),peak(p,29,trick,30),.9)
    slightly.hand('left',slightly.at('lips',.023,-.017,.039),hold(p,32.89,33.16,33.76,34),.21)
    nibs.hand('left',nibs.at('lips',.041,-.044,.014),peak(p,35,35.77,37),.74)
    grievances.forEach(([name,target],i)=>{
      const a=c[name], who=c[target], pulse=shout(p,i)
      ask(a,pulse)
      if (name==='curly') return
      const targetEye=who.at('eyeL'), at=a.at('armL')
      const direction=targetEye.sub(at).normalize()
      a.hand('left',at.addScaledVector(direction,.356),pulse*.77,.81,.01)
    })
  })
}
