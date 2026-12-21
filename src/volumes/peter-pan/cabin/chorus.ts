import type { Vector3 } from 'three'
import { ease, hold, peak, vec, type Performer } from '../direction'
import { prop } from '../props'
import {
  audience, bow, boys, chorus, crew, crow, dagger, door, east, edge, eyes, huddle, prisoners,
  rail, relay, tally, west, type Deck, type Man, type Marks,
} from './company'

const {PI,cos,sin} = Math

/** Smee slides the spectacles down and away from his nose, holding the
 * temple while he rubs first one lens, then the other. Work on his own
 * fitted pair; never leave a second pair behind the handkerchief. */
function polish({d,men:{smee}}: Deck, wipe: number, done: number) {
  const cloth = prop(d.s,'handkerchief')
  let rest: Vector3
  d.contact((p,t) => {
    const frames = smee.part('Smee spectacles')
    rest ??= frames.position.clone()
    const lift = hold(t,d.phase(wipe)-.88,d.phase(wipe),d.phase(done),d.phase(done)+.58)
    const touch = hold(t,d.phase(wipe)-1.35,d.phase(wipe)-.87,d.phase(done)+.57,d.phase(done)+.94)
    const rub = d.u(p,wipe,done), rubAt = 4*PI*rub
    const away = vec(0,-.154*ease(lift,.51,1),.21*lift)
    const delta = (x:number,y:number,z:number) => smee.at('head',x+away.x,y+away.y,z+away.z)
    const local = frames.parent!.worldToLocal(delta(0,0,0))
      .sub(frames.parent!.worldToLocal(smee.at('head')))
    frames.position.copy(rest).add(local)
    const lens = smee.at('eyeR').lerp(smee.at('eyeL'),ease(rub,.37,.61))
      .add(delta(0,0,0).sub(smee.at('head')))
    const grip = smee.hand('right',lens.add(delta(.014*sin(rubAt),.014*cos(rubAt),.04)
      .sub(delta(0,0,0))),lift,.52,.41)
    smee.hand('left',smee.at('eyeL').add(delta(.051,-.01,.024).sub(smee.at('head'))),touch,.57,.4)
    cloth.visible = p < 10.15
    cloth.position.copy(grip)
    cloth.rotation.set(.22*lift,smee.yaw,.21*lift*sin(rubAt),'YXZ')
    cloth.scale.setScalar(1-ease(p,9.94,10.15)*.99)
  })
}

/** The onlookers hear the interruption. A reader who took the side walk
 * can see Peter move too. Check the point at cloth, never beyond it. */
function interruption(c: Deck, pirate: Performer, cry: number) {
  const {d,peter,knife}=c
  const attack = d.phase(cry)
  d.contact((_p,t) => {
    const beat = hold(t,attack-.39,attack,attack+.052,attack+.33)
    const high = hold(t,attack-1.18,attack-.51,attack+.31,attack+.96)
    if (!beat) return dagger(c,high)
    const fold = pirate.at('chest',-.04,-.176,.13)
    const ready = peter.local(-.29,.89+.44*high,.27+.13*high)
    const touch = fold.clone().addScaledVector(ready.clone().sub(fold).normalize(),.29)
    const grip = peter.hand('right',ready.lerp(touch,beat),1,.96)
    edge(knife,grip,peter.local(-.38,.56+1.2*high,.6).lerp(fold,beat))
  })
}

const part: Marks<Man> = {
  smee: [-3.71,-.23], starkey: [-4.46,-.17], bill: [-2.56,.01], cecco: [-3.51,2.09],
  cookson: [-4.61,2.28], noodler: [-3.13,-.29], giant: [-2.12,1.75], mullins: [-1.29,-.4],
  sailor: [-2.69,2.2], sailor2: [-4.16,2.61],
}

export function cat(c: Deck) {
  const {d,men,peter,hook,wendy,child}=c
  const {smee,bill,cecco}=men, {slightly}=child
  d.s.view(-.15,-1.22,-3.94,1.05,1.31)
  d.guide(smee)
  d.cue(9,'Smee is still bent almost double. Make the news as gentle as possible.')
  const wipe = d.word(9,'wiping','Ease the rims off the ears, clear the salt off both glasses.')
  const still = d.word(9,'All’s still','Find Hook again over the rims before putting them back.')
  const emerge = d.word(10,'emerge','Lift the eyes out of the lace. The claw is the last thing to stir.')
  const hear = d.word(10,'listened','Hold the entire ring still, heads inclined towards the boarding ladder.')
  const none = d.word(10,'not a sound','Give him room. Smee looks back over his own shoulder.')
  const tall = d.word(10,'full height','Unbend, one joint at a time; set the hat square.')
  const plank = d.word(11,'Johnny Plank','He points as if proposing a toast, but his eye is on the witnesses.')
  const unbend = d.word(11,'unbend','The grin stiffens. Cross in front of them and start to sing.')
  const ho = d.word(12,'Yo ho','See a plank where there is none. Take the balance with the iron hand.')
  const walk = d.word(12,'walks along','Toe in front of heel; two malicious little steps.')
  const down = d.word(12,'goes down','Tilt the shoulders as though the board itself tips.')
  const jones = d.word(12,'Davy Jones','One leg over the imaginary edge; let the other knee fold.')
  const dance = d.word(13,'danced','Up in an unseemly hop and back down the narrow line.')
  const faces = d.word(13,'grimacing','Make a face at Michael, then at the older boy protecting him.')
  const sting = d.word(13,'touch of the cat','Show them the nine ends by flicking the fingers of the good hand.')
  const knees = d.word(14,'fell on their knees','Michael gives way first; the twins and John are the last to drop.')
  const pity = d.word(14,'piteously','An answering smile spreads from Cookson to the tallest pirate.')
  const fetch = d.word(15,'Jukes','Pick out Bill from among the smiles; point aft.')
  const cabin = d.word(16,'Peter was','The boys know exactly what is missing from the deck.')
  const exchange = d.word(16,'each other','A question passes down the kneeling line without a word.')
  const ay = d.word(17,'Ay, ay','A bob to the captain; into the lane between the guns.')
  const stride = d.word(17,'strode','Swing through the open door, not the side passage.')
  const follow = d.word(17,'their eyes','Eight chins turn after him, the captain quite forgotten.')
  const join = d.word(17,'joining in','The men catch Hook’s rhythm; Cecco edges up to the jamb.')
  const cat = d.word(18,'scratching','Hook curls his fingers round an imaginary handle.')
  const nine = d.word(18,'nine','Bill feels in the blackness. Peter draws back from his searching arm.')
  const back = d.word(18,'back—','Lose the last note in mid-breath. Bill half turns towards the sound.')
  const scream = d.word(19,'dreadful screech','Bill recoils in the cabin. The company outside flinches in a widening wave.')
  const died = d.word(19,'died away','Bill lies still. The nearest pirate turns one ear to the door.')
  const call = d.word(19,'crowing sound','Peter lifts his breast and calls. Look for recognition on the boys’ faces.')
  const eerie = d.word(19,'eerie','Hook’s hand closes over the vanished song.')
  const question = d.word(20,'What was that','Snap round on the crew to see who will answer.')
  const two = d.word(21,'Two','Slightly looks down at the score he is keeping on his fingers.')
  relay(d,'The cabin',p=>p<stride?bill:p<call?cecco:p<two?hook:slightly)
  polish(c,wipe,still)
  interruption(c,bill,scream)
  // Pass either side of the water breaker. Keep each file in order as
  // it turns through ninety degrees; the brothers come round last.
  const corner = {
    slightly:[[hear,1.58,-1.62,-.11],[tall,1.61,1.97,0]],
    twin1:[[hear+.077,1.56,-1.73,-.24],[tall,1.59,1.32,0]],
    nibs:[[hear+.154,1.54,-1.81,-.38],[tall,1.58,.66,0]],
    tootles:[[hear+.231,1.51,-1.89,-.41],[tall,1.57,.03,0]],
    curly:[[hear,2.44,.55,.23],[tall,2.62,2,0]],
    twin2:[[hear,2.59,-.35,-.05],[tall,2.65,1.26,0]],
    michaelIsland:[[hear,4.17,.74,-.16],[none,3.39,.93,west],[tall,2.79,.73,west]],
    johnIsland:[[hear,4.91,.47,-.28],[none,4.16,.61,west],[tall,3.49,.59,west]],
  } as const

  d.block((p,t) => {
    const crouched = 1-d.u(p,none,tall)
    const listen = hold(p,emerge,hear,none,tall)
    const song = hold(p,unbend,ho,dance,faces)
    const tip = peak(p,walk,down,jones)
    const sink = peak(p,down,jones,dance)
    const leap = peak(t,d.phase(dance)-.32,d.phase(dance),d.phase(dance)+.32)
    const mouth = peak(p,dance,faces,sting)
    const shock = hold(t,d.phase(scream)-.03,d.phase(scream)+.16,d.phase(died),d.phase(call))
    hook.route(p,[9,-5.04,1,east],[tall,-5.04,1,east],[plank,-3.91,.86,east],
      [unbend,-.83,.76,east],[ho,-.18,-.09,.27],[walk,-.18,.67,.09],
      [down,-.18,1.71,.02],[jones,-.18,2.18,.38],[dance,-.18,2.19,bow],
      [faces,-.18,.89,east],[sting,.42,.88,east],[fetch,.49,1.15,-.96],
      [ay,.28,1.67,.12],[follow,.02,2.26,east],[join,-.83,3.72,1.91],
      [back,-1.19,4.56,1.8],[scream,-1.19,4.56,.49],[eerie,-1.04,4.46,.18],
      [question,-.91,4.37,2.23],[two,-.89,4.36,.34])
    hook.pivot.position.y += .146*leap
    hook.pose('kneel',crouched)
    hook.pose('dance',.57*song,d.u(p,ho,dance))
    hook.pose('crouch',.69*sink+.27*shock)
    hook.pose('jump',leap,.46)
    hook.mood.bend = .37*crouched-.24*listen+.18*sink+.17*mouth
    hook.mood.lean = -.11*listen+.28*tip-.19*sink+.084*song*sin(t*3.75)
    hook.mood.brow = .61*listen-.51*mouth+.7*shock
    hook.mood.smile = .64*hold(p,tall,plank,sting,knees)+.78*mouth+.43*hold(p,knees,pity,back,scream)
    hook.mood.grief = .57*(1-d.u(p,emerge,hear))+.24*shock
    hook.mood.tilt = .33*listen-.22*mouth+.19*shock
    hook.mood.lids = .44*listen+.19*mouth
    hook.mood.jaw = .39*mouth+.29*shock
    hook.mood.flush = .45*hold(p,plank,unbend,fetch,cabin)
    eyes(d,hook,t,smee,[hear,vec(5.68,1,-1.65)],[plank,child.johnIsland],[ho,child.curly],
      [down,vec(-.18,.1,2.76)],[dance,child.michaelIsland],[sting,child.johnIsland],
      [fetch,bill],[join,child.tootles],[scream,door],[question,men.starkey],[two,cecco])
    eyes(d,wendy,t,hook,[knees,child.michaelIsland],[ay,bill],[follow,door],[call,slightly])
    for (const [i,key] of boys.entries()) {
      const a=child[key], [x,z]=prisoners[key], [sx,sz]=rail[key]
      const drop = ease(t-d.phase(knees),key==='michaelIsland'?-.49:-.35+.039*i,.16+.071*i)
      const glance = hold(p,cabin,exchange,ay,stride)
      a.route(p,[9,sx,sz,west],[emerge,sx,sz,west],...corner[key],[unbend,x,z,[-.18,1.2]],
        [exchange,x,z,[-.2,1.4]],[follow,x,z,[.18,7.6]])
      a.pose('kneel',drop)
      a.mood.bend = .21*drop-.11*glance
      a.mood.tilt = (i%2?1:-1)*glance*.24
      a.mood.grief = (.32+.042*i)*hold(p,ho,sting,pity,cabin)
      a.mood.smile = .52*d.u(p,call,eerie)
      a.mood.brow = .35*glance+.45*shock
      a.mood.jaw = .18*glance+.37*shock
      eyes(d,a,t,smee,[emerge,hook],[fetch,bill],[cabin,door],[exchange,child[boys[i^1]]],
        [stride,bill],[follow,door],[two,slightly])
    }
    for (const [i,key] of crew.entries()) {
      const a=men[key], [sx,sz]=huddle[key], [mx,mz]=part[key]
      const delay=i*.037
      const smile=ease(t-d.phase(pity),-.44+delay,.18+delay)*(1-d.u(p,cat,back))
      const sing=hold(t,d.phase(join)+delay,d.phase(cat),d.phase(back),d.phase(back)+.35)
      const recoil=peak(t-d.phase(scream),delay,.25+delay,1.2+delay)
      if (key!=='bill') {
        const [x,z]=audience[key]
        a.route(p,[9,sx,sz,[-5.04,1]],[hear,sx,sz,[-5.04,1]],
          [tall,mx,mz,[-5.04,1]],[plank,mx,mz,[2,1]],
          ...(key==='mullins' ? [[ho,.89,-.14,0],[jones,.83,2.93,west]] as const : []),
          ...(key==='cecco' ? [[unbend,-2.68,2.06,east],[walk,-2.53,3.64,.43]] as const : []),
          ...(key==='sailor2' ? [[unbend,-4.39,3.95,.18],[jones,-3.1,4.23,east]] as const : []),
          [faces,x,z,[2,1]],
          [fetch,x,z,[2,1]],[stride,x,z,[-.83,3.72]],[back,x,z,[-1.19,4.56]],
          [died,x,z,[.18,7.6]])
        a.pose('brace',.58*recoil)
        a.mood.lean = .081*sing*sin(3.23*t+i*.31)
        a.mood.brow = .29*listen+.7*recoil
        a.mood.jaw = .49*recoil+.11*listen
        eyes(d,a,t,hook,[hear,vec(5.67,1,-1.65)],[none,hook],[knees,child[boys[i%8]]],
          [ay,bill],[join,hook],[scream,door],[two,cecco])
      }
      a.mood.smile = .73*smile
      a.mood.nod = .08*sing*cos(t*3.26+delay)
    }
    const rub = hold(p,9,wipe,still,emerge)
    smee.mood.bend = .22*rub
    smee.mood.lids = .53*rub
    smee.mood.tilt = -.12*rub
    smee.mood.grief = .31*(1-d.u(p,still,tall))
    const flat = ease(t-d.phase(scream),.039,.91)
    bill.route(p,[9,...huddle.bill,west],[hear,...huddle.bill,west],[tall,...part.bill,west],
      [plank,...part.bill,east],[dance,-2.16,.31,east],[faces,-1.52,.91,.3],
      [knees,-1.24,2.27,east],[ay,-1.24,2.27,.19],
      [stride,.02,5.18,.08],[follow,.18,8.19,0],[join,.15,9.74,-.57],
      [cat,-.56,10.69,-.15],[nine,-1.04,11.87,west],[back,-1.01,11.92,east])
    if (p >= back) bill.place(-1.01,11.92,east,.174*flat,-east*flat,-.16*flat)
    bill.pose('reach',hold(p,follow,cat,nine,back),d.u(p,follow,back))
    bill.mood.nod += .28*peak(t,d.phase(ay)-.17,d.phase(ay)+.12,d.phase(ay)+.41)
    bill.mood.lids = flat
    bill.mood.jaw = .87*peak(t,d.phase(scream)-.07,d.phase(scream)+.11,d.phase(scream)+.62)
    bill.rest(flat)
    eyes(d,bill,t,hook,[stride,door],[follow,vec(-1.48,.71,12.33)],[back,peter])
    peter.route(p,[9,-.92,10.16,2.07],[fetch,-.92,10.16,2.07],[stride,.78,10.48,-2.57],
      [nine,.46,11.34,-1.25],[back,-.22,11.83,west],[scream,-.45,11.83,west],
      [died,-.06,11.17,2.86],[call,-.06,11.17,2.86],[two,.68,10.32,-2.58])
    peter.pose('crouch',.65*hold(p,exchange,stride,nine,back)+.42*d.u(p,eerie,two))
    peter.mood.pupil=3.38
    peter.mood.smile=.41*d.u(p,died,call)
    eyes(d,peter,t,vec(-1.3,.65,12),[fetch,door],[follow,bill],[died,door])
    crow(peter,t-d.phase(call))
  })

  d.contact((p,t) => {
    const spread=hold(p,unbend,ho,dance,faces), sink=peak(p,walk,down,jones)
    const point=hold(p,tall,plank,unbend,ho), whip=peak(p,faces,sting,knees)
    const order=peak(p,pity,fetch,cabin), song=hold(p,join,cat,back,scream)
    hook.hand('right',hook.local(-.81,.96+.51*sink,.26),spread,.8)
    hook.hand('left',hook.local(.73,1.51-.65*sink,.25),spread,.14)
    hook.hand('right',hook.local(-.24,1.32,.6),point)
    hook.hand('left',hook.local(.19,1.43,.46),order,.91,.07)
    hook.hand('left',hook.local(.37,1.37+.21*cos(6*t),.44),whip,.08)
    hook.hand('left',hook.local(.21,1.11+.27*peak(p,cat,nine,back),.37),song,.93)
    hook.hand('left',hook.at('head',.152,.07,.16),peak(p,none,tall,plank),.43)
    tally(slightly,ease(t,d.phase(two)-.27,d.phase(two)),2)
  })
}

export function cecco(c: Deck) {
  const {d,men,peter,hook,wendy,child}=c
  const italian=men.cecco, slightly=child.slightly
  d.s.view(1.04,2.05,-.55,5.64,1.35)
  d.follow(italian,hook)
  d.cue(22,'The mounted piece of eight swings as Cecco stops at the sill.')
  const waver=d.word(22,'hesitated','One foot on the way in and his face still turned to the captain.')
  const enter=d.word(22,'swung','Turn on that foot and step round the open leaf.')
  const inside=d.word(22,'cabin','Discover the sleeve on the boards. Peter is quite still behind him.')
  const stagger=d.word(22,'tottered','Back out reaching for the jamb; never lose sight of that sleeve.')
  const pale=d.word(22,'haggard','The fingers part from the wood. Fold over to catch breath.')
  const demand=d.word(23,'Bill Jukes','Hook steps very close to demand an account.')
  const tower=d.word(23,'towering','Leave the Italian no room to straighten.')
  const answer=d.word(24,'dead','Say it to the planks, then let the eyes climb to Hook’s chin.')
  const chorusAt=d.word(25,'startled','A short recoil down the line. Cecco is not the only man afraid now.')
  const dark=d.word(26,'black as a pit','Indicate the darkness with an open hand; not one step nearer it.')
  const horrible=d.word(26,'terrible','His fingers close on nothing, searching for the size of the thing.')
  const echo=d.word(26,'crowing','Mimic a beak but not the call. The children understand.')
  const joy=d.word(27,'exultation','Tootles rises. John tries to keep Michael quiet.')
  const frown=d.word(27,'lowering','The captain reads the second half of the room.')
  const steel=d.word(28,'steely','The smile disappears. The captain’s chin swings towards the door.')
  const back=d.word(28,'go back','Send Cecco in again with one forefinger.')
  const refuse=d.word(29,'cowered','Duck from an order as if it were a physical blow.')
  const no=d.word(29,'No, no','Two quick small shakes of the head. Look for help in the ranks.')
  const purr=d.word(29,'purring','Hook turns aside to speak into the curl of his iron hand.')
  const go=d.word(30,'would go','Show the point to Cecco and wait for him to decide.')
  const fling=d.word(31,'flinging his arms','He throws both hands in the air before he turns his back.')
  const quiet=d.word(31,'no more singing','A long stride through the doorway. Every voice is still.')
  const listen=d.word(31,'listened','Cecco feels his way to Bill, his back to Peter.')
  const cry=d.word(31,'death-screech','A hand falls out of view. Cecco goes down beside his shipmate.')
  const call=d.word(31,'a crow','Peter answers the familiar call without leaving the dark.')
  const three=d.word(32,'Three','One boy is still keeping count; nobody else can find a voice.')
  interruption(c,italian,cry)

  d.block((p,t) => {
    const unfurl = peak(t,d.phase(fling)-.24,d.phase(fling)+.16,d.phase(fling)+.83)
    const drop = ease(t-d.phase(cry),.044,.847)
    const start = d.phase(cry)
    italian.route(p,[22,...audience.cecco,.26],[waver,-.24,6.78,-.31],[enter,.18,7.69,.06],
      [inside,.06,9.92,-.67],[stagger,.18,8.27,-.34],[pale,.16,6.57,-.65],
      [demand,-.15,5.92,-2.68],[tower,-.19,5.84,-2.53],[dark,-.15,5.77,-2.23],
      [echo,-.18,5.8,-2.36],[refuse,.04,6.11,-2.64],[purr,.17,6.24,-2.7],
      [go,.15,6.28,-2.82],[fling,.09,6.43,2.72],[quiet,.18,8.07,.06],
      [listen,-.18,10.06,-.19],[cry,-1.01,11.19,east])
    if (p >= cry) italian.place(-1.01,11.19,east,.174*drop,-east*drop,-.16*drop)
    const loss = hold(p,inside,pale,answer,chorusAt)
    const plea = hold(p,back,refuse,go,fling)
    const babble = hold(p,chorusAt,dark,echo,joy)
    italian.pose('brace',.46*peak(p,inside,stagger,pale))
    italian.pose('crouch',.31*loss+.69*plea)
    italian.mood.bend = .26*loss+.12*babble+.14*plea
    italian.mood.lean = -.2*peak(p,inside,stagger,pale)+.079*babble*sin(4*t)
    italian.mood.jaw = .28*loss+.41*unfurl+.95*peak(t,start-.06,start+.12,start+.56)
    italian.mood.brow = .5*loss+.45*babble+.86*plea
    italian.mood.grief = .63*plea+.37*loss
    italian.mood.shake = .21*sin(12*(t-d.phase(no)))*peak(p,refuse,no,purr)
    italian.mood.damp=.82*hold(p,enter,pale,listen,cry)
    italian.mood.lids=drop
    italian.rest(drop)
    eyes(d,italian,t,hook,[enter,men.bill],[pale,vec(-.07,.02,5.51)],[answer,hook],
      [dark,door],[echo,hook],[no,men.starkey],[purr,hook],[fling,door],[listen,men.bill],[cry,peter])
    hook.route(p,[22,-.89,4.36,.34],[pale,-.73,4.98,.64],[tower,-.64,5.17,.66],
      [chorusAt,-.77,4.85,.72],[joy,-.84,4.83,2.29],[frown,-.9,4.66,-2.85],
      [steel,-.76,4.77,.54],[back,-.57,5.11,.48],[purr,-.57,5.32,.92],
      [go,-.35,5.46,.41],[quiet,-.67,4.82,.23],[three,-.95,4.62,.21])
    const stoop=peak(p,demand,tower,answer)
    const confer=hold(p,no,purr,go,fling)
    const reaction=peak(t,start,start+.21,start+.79)
    hook.mood.bend = .209*stoop+.18*confer
    hook.mood.brow = -.53*stoop-.31*hold(p,frown,steel,refuse,no)+.79*reaction
    hook.mood.smile = .44*confer
    hook.mood.lids = .28*confer
    hook.mood.tilt = -.28*confer
    hook.mood.flush = .27*stoop+.62*confer
    eyes(d,hook,t,italian,[enter,door],[pale,italian],[joy,child.tootles],[frown,men.starkey],
      [steel,italian],[purr,hook.local(-.19,1.42,.38)],[go,italian],[quiet,door],[three,men.starkey])
    peter.route(p,[22,.68,10.32,-2.58],[inside,.89,10.65,-1.83],[pale,.72,10.94,-2.26],
      [back,.73,10.94,-2.26],[quiet,.38,11.18,-1.87],[listen,-.26,11.36,-1.41],
      [cry,-.48,11.24,west],[call,-.29,10.82,2.86],[three,-.56,10.33,2.6])
    peter.pose('crouch',.46*(1-d.u(p,quiet,listen)))
    peter.mood.pupil=3.38
    peter.mood.smile=.38*hold(p,stagger,pale,quiet,listen)
    eyes(d,peter,t,door,[enter,italian],[pale,door],[quiet,italian],[call,door])
    crow(peter,t-d.phase(call))
    for (const [i,key] of chorus.entries()) {
      const a=men[key], [x,z]=audience[key]
      const jump=peak(t-d.phase(chorusAt),-.63+i*.04,-.33+i*.04,.38+i*.04)
      const hear=peak(t-start,i*.029,.22+i*.029,1.05+i*.029)
      a.place(x,z,[.13,6.31])
      a.pose('brace',jump*.69+hear*.37)
      a.mood.brow = .68*jump-.51*hold(p,joy,frown,fling,quiet)
      a.mood.jaw = .48*jump+.31*hear
      a.mood.lean = (i%2?1:-1)*(.09*hear+.13*jump)
      a.mood.tilt = .23*hold(p,quiet,listen,call,three)
      eyes(d,a,t,italian,[inside,door],[pale,italian],[joy,slightly],[steel,hook],[quiet,door],[three,hook])
    }
    for (const [i,key] of boys.entries()) {
      const a=child[key], [x,z]=prisoners[key]
      const up = ease(t-d.phase(joy),key==='tootles'?-.47:i*.058,1.08+i*.083)
      const answer=hold(p,horrible,echo,joy,frown)
      a.place(x,z,[.18,7.6])
      a.pose('kneel',1-up)
      a.mood.jaw = .26*answer
      a.mood.smile = .25+.44*answer-.22*hold(p,frown,steel,cry,call)
      a.mood.tilt = (i%2?1:-1)*.13*answer
      a.mood.lids = .37*reaction
      eyes(d,a,t,italian,[echo,child[boys[i^1]]],[frown,hook],[fling,italian],[quiet,door],[three,slightly])
    }
    eyes(d,wendy,t,door,[pale,italian],[joy,child.tootles],[steel,hook],[fling,door],[three,slightly])
  })

  d.contact((p,t) => {
    const a=italian
    const prop=hold(p,inside,stagger,pale,demand)
    a.hand('left',vec(.695,1.19,7.62),prop,.35)
    const tell=hold(p,chorusAt,dark,horrible,echo)
    a.hand('right',a.local(-.59,1.42,-.17),tell,.14+.62*ease(p,dark,horrible))
    const hands=peak(t,d.phase(fling)-.24,d.phase(fling)+.16,d.phase(fling)+.83)
    a.hand('left',a.local(.48,1.89,.16),hands,.12)
    a.hand('right',a.local(-.54,1.86,.26),hands,.13)
    const backhand=hold(p,steel,back,refuse,no)
    hook.hand('left',hook.local(.47,1.57,.55),backhand,.82,.01)
    const steelUp=hold(p,no,purr,go,fling)
    hook.hand('right',hook.local(-.135,1.43,.284+.26*d.u(p,purr,go)),steelUp)
    tally(slightly,peak(t,d.phase(three)-.36,d.phase(three),d.phase(three)+.89),3)
  })
}
