import { Quaternion, type Vector3 } from 'three'
import { aim, elbow, path, type Duet } from './direction'
import type { Pair } from './light'
import { at, ease, hold, mix, peak, phase, ramp } from './phrasing'
import { type Player, vec } from './players'
import { trowel } from './props'
import { caughtDrop, saltTip } from './vaults/water'
import { exchange } from './wine'

const { sin, cos, PI, max } = Math

// Five broken phrases of three coughs. The third expulsion is weaker;
// the chest doesn't fully recover between the members of a phrase.
const attacks = Array.from({length:15},(_,i)=>i ? at(32,'ugh!',i) : at(32,'Ugh!'))
export function cough(p: number) {
  if (p<32 || p>=33) return 0
  let seizure = 0
  for (const [i,start] of attacks.entries()) {
    const interval = (attacks[i+1] ?? 33)-start
    const release = start + interval*(i%3===2 ? .73 : .91)
    seizure = max(seizure,peak(p,start,start+.29*interval,release)*[1,.866,.723][i%3]*(1-.014*i))
  }
  return seizure
}

export function nitre(r:Duet, fire:Pair) {
  const {m,f,s} = r
  s.view(-.108,2.161,-.033,-.464,1.391)
  r.follow(f,m)
  const gait = r.cue(26,'Fortunato misses his footing in the damp.')
  const trip = r.word(26,'unsteady','Right foot strays across the next step.')
  const bells = r.word(26,'jingled','Balance recovered, the cone rings on.')
  const pipe = r.cue(27,'Search the lower ranks of casks for the pipe.')
  const on = r.cue(28,'Montresor points past the first pier.')
  const web = r.word(28,'white web-work','Turn his light across the salt in the joints.')
  const turn = r.cue(29,'The guest turns back, blinking in the light.')
  const eyes = r.word(29,'my eyes','Struggle to focus at arm’s length.')
  const rheum = r.word(29,'rheum','The film at the lower lid catches the flame.')
  const what = r.cue(30,'A belated question, eyebrows raised.')
  const ask = r.cue(31,'Watch the swelling throat.')
  const breath = r.word(31,'that cough','Fortunato inhales to answer.')
  const attack = r.cue(32,'The answer is forced out of him in three coughs.')
  r.word(32,'ugh!','A second volley drives his shoulders in.',3)
  r.word(32,'ugh!','Try to suppress the third against the hand.',6)
  r.word(32,'ugh!','Bend farther over his shaking fist.',9)
  r.word(32,'ugh!','Three last dry coughs. The throat is empty.',12)
  const wait = r.cue(33,'Wait, stooped, until he can draw breath.')
  const voice = r.cue(34,'He lifts his head to deny the symptoms.')
  const back = r.cue(35,'The host turns towards the stairs at once.')
  const life = r.word(35,'precious','Reach out as if to steady his guest.')
  const rich = r.word(35,'rich','Turn the palm up and weigh his position.')
  const once = r.word(35,'as once I was','The playing of concern flags for an instant.')
  const missing = r.word(35,'missed','Check the distant arch once more.')
  const refuse = r.word(35,'will be ill','Make a second, firmer move towards the stairs.')
  const rival = r.word(35,'Luchesi','The name arrests Fortunato again.')
  const enough = r.cue(36,'A sharp upraised hand refuses retreat.')
  const die = r.word(36,'die of a cough','Straighten the back and face the host.')
  const assent = r.cue(37,'Montresor assents twice, already looking for a bottle.')
  const caution = r.word(37,'proper caution','Pivot to the rack. Hold the light high for the search.')
  const medoc = r.word(37,'this Medoc','Select a dark bottle from the front rank.')
  const pull = r.cue(38,'Raise it clear and bring it down across the edge.')
  const snap = r.word(38,'off','The sealed neck shears away.')
  const neck = r.word(38,'neck','The broken glass skips to the floor.')
  const row = r.word(38,'long row','Turn the jagged edge away from the guest.')
  const drink = r.cue(39,'Present the bottle, keeping hold until Fortunato takes it.')
  const pass = r.word(39,'presenting','A second hand closes below the first.')
  const lift = r.cue(40,'The drinker lifts the broken lip.')
  const sip = r.word(40,'lips','Tip the base up and drink.')
  const leer = r.word(40,'leer','The smile spreads about the rim.')
  const pause = r.word(40,'paused','Hold it away and catch the other man’s eye.')
  const nod = r.word(40,'nodded','A familiar nod; the gold tongues swing past.')
  const jingle = r.word(40,'bells','A smaller answering swing.')
  const toast = r.cue(41,'Raise the wine to the surrounding dead.')
  const bones = r.word(41,'buried','Glance along the wall of skulls and return the bottle.')
  const long = r.cue(42,'Montresor toasts life and wets his own lips.')
  const returnGlass = r.cue(43,'Return the open bottle to the end of its row.')
  const arm = r.word(43,'my arm','Fortunato takes the elbow again.')
  const go = r.word(43,'proceeded','Turn together into the next gallery.')

  r.block((p,t)=>{
    m.route(p,[gait,-.52,-2.35,0],[pipe,-.49,-.15,.37],[web,-.537,.051,-1.721],
      [eyes,-.51,.123,1.076],[attack,-.503,.083,1.167],[wait,-.37,.13,1.523],
      [back,-.37,.13,1.523],[life,-.498,.48,.43],[once,-.473,.363,1.131],
      [refuse,-.646,.634,.17],[enough,-.632,.584,1.932],[assent,-.646,.373,2.54],
      [medoc,-.89,.531,-1.968],[pull,-.89,.531,-1.968],[neck,-.869,.48,-1.891],
      [row,-.604,.212,.833],[drink,-.426,.169,1.466],[pass,-.409,.151,1.472],
      [nod,-.48,.22,1.365],[long,-.461,.082,1.363],[42.658,-.618,.234,1.439],
      [returnGlass,-.923,.393,-1.81],[43.136,-.923,.393,-1.867],[arm,-.498,.13,2.38],
      [go,-.33,-.126,PI],[44,-.334,-3.47,PI])
    f.route(p,[gait,.53,-2.38,-.011],[trip,.361,-1.54,-.332],[bells,.65,-.824,.126],
      [pipe,.531,-.077,.134],[on,.561,.041,-.69],[turn,.615,.063,-2.164],
      [eyes,.522,.107,-1.19],[attack,.517,.094,-1.384],[wait,.68,.161,-1.061],
      [voice,.646,.116,-1.187],[rich,.524,.091,-1.279],[refuse,.49,.032,-1.227],
      [enough,.231,.261,-1.082],[die,.356,.161,-1.27],[pull,.496,.146,-1.44],
      [drink,.424,.18,-1.626],[lift,.407,.176,-1.29],[toast,.474,.079,-1.439],
      [long,.389,.096,-1.437],[returnGlass,.223,.118,-1.459],[arm,.166,-.083,-2.53],
      [go,.304,-.302,-PI],[44,.318,-3.617,-PI])
    const convulse = cough(p), fit = hold(p,breath,attack,wait,voice)
    const recover = peak(p,wait,33.42,voice)
    f.mood.bend = .234*fit+.206*convulse+.091*recover+.153*peak(p,turn,eyes,what)
    f.mood.tilt = -.185*peak(p,gait,trip,pipe)+.174*peak(p,eyes,rheum,what)+.138*peak(p,lift,leer,nod)
    f.mood.lean = .19*peak(p,gait,trip,bells)-.121*peak(p,trip,bells,pipe)+.06*fit
    f.mood.nod = .21*peak(p,gait,pipe,on)+.143*convulse-.138*peak(p,voice,34.471,back)
      -.236*peak(p,lift,sip,pause)+.231*peak(p,pause,nod,jingle)-.109*peak(p,nod,jingle,toast)
    f.mood.shake = .079*sin(t*6)*peak(p,rival,enough,die)
    // Half-lowered lids on the turn, then he opens them to focus on the
    // other man's eyes. Keep the glistening lower margin in view.
    f.mood.lids += .217*peak(p,turn,29.127,eyes)-.142*hold(p,eyes,29.482,rheum,what)+.25*fit
    f.mood.blink = max(.94*convulse,peak(p,wait,33.323,33.617),.34*peak(p,sip,leer,nod))
    f.mood.brow = .681*peak(p,rheum,what,ask)-.33*fit-.51*peak(p,rival,enough,assent)
    f.mood.pain = .48*fit+.22*convulse
    const sipWine = hold(p,40.06,40.198,40.317,40.416)
    f.mood.jaw = .46*convulse+.244*recover+.084*sipWine
    f.mood.round = .311*sipWine
    m.mood.round = .384*hold(p,42.389,42.607,42.741,42.87)
    f.mood.smile += -.48*hold(p,ask,breath,die,assent)+.296*peak(p,sip,leer,nod)
    f.mood.flush = .61+.368*fit
    f.mood.tears = .59+.37*hold(p,eyes,rheum,voice,enough)
    f.mood.swing += -.75*peak(p,trip,bells,pipe)+.481*convulse+.67*peak(p,pause,nod,jingle)
      -.42*peak(p,nod,jingle,toast)
    m.mood.nod = .143*fit+.171*peak(p,die,assent,37.054)+.169*peak(p,37.054,37.086,37.136)
      -.186*peak(p,42.344,42.62,42.784)
    m.mood.brow = .346*fit+.2*peak(p,rich,once,missing)-.197*peak(p,die,assent,caution)
    m.mood.smile = .072+.101*peak(p,once,refuse,rival)+.295*peak(p,enough,assent,medoc)
    m.mood.bend = .135*fit+.327*hold(p,caution,medoc,snap,row)+.296*peak(p,42.795,returnGlass,arm)
    m.mood.swing = -.49*peak(p,pull,snap,neck)
    for (const a of [m,f]) {
      a.watch(gait,pipe,vec(.15,1.14,2))
      a.watch(assent,row,vec(-1.33,.985,.24))
      a.watch(go,Infinity,vec(0,1.42,-6.58))
    }
    f.watch(pipe,turn,vec(-1.632,1.446,-1.071))
    m.watch(on,eyes,vec(-1.626,1.54,-.816))
    f.watch(breath,voice,f.local(-.041,.639,.73))
    m.watch(back,life,vec(1,2.05,4.2))
    m.watch(missing,rival,vec(1,2.05,4.2))
    f.watch(bones,long,vec(1.779,1.693,-1.313))
  })

  r.contact((p,t)=>{
    const fit=hold(p,breath,attack,wait,voice)
    fire.m.hold(m,t,.883,.789*peak(p,on,web,eyes)+.654*peak(p,caution,pull,row))
    fire.f.pass(f,t,.861-.16*fit,ramp(p,42.29,42.88))
    m.hand('right',m.local(-.29,1.413,.548),peak(p,pipe,on,web),.72,.046)
    f.hand('right',f.at('lips',-.026,-.036,.116),fit,.834,.843)
    m.hand('right',elbow(f,'L'),peak(p,attack,wait,voice),.51)
    m.hand('right',m.local(-.36,1.162,.343),peak(p,life,rich,once),.117,.088,vec(0,1,0))
    f.hand('right',f.local(-.091,1.482,.445),peak(p,rival,enough,die),.135)
    const linked = ease(p,43.179,arm)
    m.hand('right',m.local(-.267,1.045,.274),linked,.53)
    f.hand('left',elbow(m,'R'),linked,.864)
  })
  exchange(r,'Medoc')
}

// The palm socket is offset from the pointing finger. Turn the wrist
// until the line through the last two index joints meets the relief.
// In wrist space the fingertip ray intersects a sphere at the range
// of the desired mark; rotate that intersection onto the mark.
function indicate(m:Player, mark:Vector3, effort:number) {
  if (!effort) return
  const offset=vec(-.054,-.099+.117*(1-ease(mark.y,1.16,1.55)),.186)
  m.hand('right',offset.add(mark),effort,.84,.036)
  const wrist=m.part('handR')
  const from=wrist.worldToLocal(m.at('f22R'))
  const axis=wrist.worldToLocal(m.at('f23R')).sub(from).normalize()
  const target=wrist.worldToLocal(mark.clone())
  const along=from.dot(axis)
  const distance=Math.sqrt(max(0,target.lengthSq()-from.lengthSq()+along*along))-along
  const direction=from.addScaledVector(axis,distance).normalize()
  const turn=new Quaternion().setFromUnitVectors(direction,target.normalize())
  wrist.quaternion.multiply(new Quaternion().slerp(turn,effort))
}

export function heraldry(r:Duet, fire:Pair) {
  const {s,m,f} = r
  s.view(-.093,2.319,.41,-.346,1.427)
  s.follow(r.v.line,'Fortunato',f.pivot,1.89)
  const arms = r.target('The Montresor arms',1.65,1.92,-.6)
  const start = r.cue(44,'Drift in from the cross-vault still linked at the elbow.')
  const extent = r.word(44,'extensive','Look up and let the last word echo down the ribbing.')
  const family = r.cue(45,'Montresor turns from the skulls to the carven shield.')
  const many = r.word(45,'numerous','Release the guest and indicate the generations on the shelves.')
  const forgotten = r.cue(46,'Fortunato peers over his shoulder, groping for the blazon.')
  const gold = r.cue(47,'Montresor lifts his hand to the gilt foot.')
  const azure = r.word(47,'azure','Show the ground with a sweep of the wrist.')
  const crush = r.word(47,'crushes','Trace the foot down to the coil under its ball.')
  const bite = r.word(47,'fangs','His finger arrests the stroke at the puncture.')
  const ask = r.cue(48,'The other man leans in towards the ribbon.')
  const latin = r.cue(49,'Read the family device almost without moving the lips.')
  const word = r.word(49,'lacessit','Look directly at the guest for the last word.')
  const good = r.cue(50,'Fortunato approves what he has not understood.')
  const wine = r.cue(51,'He lifts his eyes; the wine lends them a new lustre.')
  const bells = r.word(51,'bells','An extravagant nod rings the bells.')
  const warmth = r.word(51,'warm','Montresor touches his own hot cheek beneath the silk.')
  const go = r.word(51,'passed through','They turn into the long alley of casks.')
  const remains = r.word(51,'piled bones','Lift a light to the relics on the way through.')
  const barrels = r.word(51,'puncheons','Fortunato swerves to read the barrel heads.')
  const deep = r.word(51,'inmost recesses','The walls close on either side.')
  const pause = r.word(51,'paused','Montresor stops dead and the drunkard overshoots him.')
  const take = r.word(51,'seize','Catch him by the upper arm.')
  const holdArm = r.word(51,'above the elbow','The fingers tighten. Both turn.')
  const shield = vec(1.65,1.657,-.443)
  const ankle = vec(1.631,1.789,-.4482), field = vec(1.496,1.865,-.5441)
  const puncture = vec(1.565,1.674,-.4757)
  const tracing: [number,Vector3][] = [
    [gold,ankle],[at(47,"d'or"),ankle],[azure,field],[at(47,'the foot'),field],
    [crush,vec(2.04,1.58,-.5256)],[at(47,'serpent'),vec(2.041,1.543,-.5008)],
    [bite,puncture],[at(47,'the heel'),puncture],[ask,vec(1.503,1.159,-.4871)],
  ]
  r.block((p,t)=>{
    m.route(p,[start,-.369,-1.58,.19],[extent,-.364,.149,.394],[family,-.38,.216,1.297],
      [many,-.262,.334,1.241],[forgotten,.227,.487,1.826],[gold,.998,.017,2.148],
      [azure,1.077,-.073,2.283],[ask,1.096,-.078,2.309],[word,1.052,-.052,1.503],
      [good,.873,.083,-1.32],[warmth,.709,.246,-1.477],[go,-.308,.162,-2.31],
      [remains,-.482,-1.361,-2.957],[barrels,-.412,-2.866,-PI],[deep,-.403,-4.131,-3.01],
      [pause,-.334,-4.722,2.279],[take,-.241,-4.849,2.113],[52,-.221,-4.914,1.884])
    f.route(p,[start,.35,-1.525,-.191],[extent,.367,.22,-.273],[family,.34,.118,-.537],
      [many,.295,.052,-1.478],[forgotten,.114,-.533,-2.567],[gold,.214,-.519,1.054],
      [ask,.442,-.483,1.465],[word,.425,-.441,1.229],[good,.221,-.471,1.353],
      [warmth,-.031,-.49,1.274],[go,.307,-.704,2.937],[remains,.448,-1.64,3.051],
      [barrels,.806,-3.393,2.481],[deep,.495,-4.134,3.34],[pause,.357,-4.768,3.31],
      [take,.381,-5.233,-2.376],[holdArm,.352,-5.165,-1.33],[52,.332,-5.115,-1.18])
    const trace = hold(p,forgotten,gold,ask,latin)
    f.watch(start,family,vec(2.41,3.414,-2.912))
    m.watch(family,word,shield)
    f.watch(forgotten,word,shield)
    const mark = path(p,...tracing)
    m.concentrate(mark,trace)
    f.concentrate(mark,trace)
    m.watch(go,barrels,vec(-1.54,1.711,m.z-1.539))
    m.watch(barrels,pause,vec(-.2,1.711,m.z-1.539))
    f.watch(go,deep,vec(1.73,1.354,f.z-1.2))
    f.watch(deep,pause,vec(.3,1.354,f.z-1.2))
    f.mood.nod = -.23*peak(p,start,extent,family)+.297*peak(p,bite,ask,latin)
      +.252*peak(p,wine,bells,warmth)
    f.mood.brow = .323*peak(p,many,forgotten,gold)+.405*peak(p,word,good,wine)
    f.mood.smile += .246*peak(p,word,good,warmth)-.235*peak(p,pause,take,52)
    f.mood.bend = .134*trace+.181*peak(p,remains,barrels,deep)
    f.mood.lean = .121*peak(p,remains,barrels,deep)-.129*peak(p,pause,take,52)
    f.mood.swing += .63*peak(p,wine,bells,warmth)+.201*sin(3*t)*peak(p,pause,take,52)
    f.mood.tears = .63+.31*peak(p,good,wine,warmth)
    m.mood.bend = .166*trace+.143*ease(p,pause,take)
    m.mood.flush += .223*ease(p,wine,warmth)
    m.mood.brow = -.263*peak(p,ask,word,good)
    m.mood.nod = .135*peak(p,crush,bite,ask)
  })
  r.contact((p,t)=>{
    fire.m.hold(m,t,.739,.621*peak(p,go,remains,deep))
    fire.f.hold(f,t,.757,.257*peak(p,start,extent,many),'right')
    f.hand('left',elbow(m,'R'),1-ease(p,extent,many),.77)
    indicate(m,path(p,...tracing),hold(p,forgotten,gold,ask,latin))
    m.hand('right',m.at('lips',-.063,.028,.073),peak(p,bells,warmth,go),.31)
    m.hand('right',elbow(f,'L'),ease(p,pause,holdArm),.834)
    if (p>=go) {
      arms.position.copy(f.at('head',0,.27,0))
      s.directions[1].label = 'Fortunato'
    } else {
      arms.position.set(1.65,1.92,-.6)
      s.directions[1].label = 'The Montresor arms'
    }
  })
}

export function brotherhood(r: Duet, fire:Pair) {
  const {s,m,f} = r
  s.view(.107,2.252,0,.04,1.351)
  r.follow(f,m)
  const tool = trowel(s)
  tool.name = 'The mason’s sign'
  const start = r.cue(52,'Keep a grip above the elbow; bring the other man round.')
  const moss = r.word(52,'like moss','The torch rises as Fortunato follows the encrustation.')
  const under = r.word(52,'below the river','Look up as if to measure the weight of the river.')
  const notice = at(52,'drops of moisture')
  const drops = r.word(52,'trickle','Catch a single drop from the hanging mass.')
  const again = r.word(52,'go back','Wipe the fingers down the cloak. Offer retreat.')
  const catchWater = caughtDrop(s,drops,again)
  const nothing = r.cue(53,'A sharp shrug throws off the warning.')
  const more = r.word(53,'another draught','Fortunato demands the bottle; Montresor reaches into the rank.')
  const edge = r.cue(54,'Bring a much stouter flagon down on the stone edge.')
  const snap = r.word(54,'and reached','Leave the sealed neck falling and hold out the body.')
  const grave = r.word(54,'De Grave','Fortunato takes it in his right hand.')
  const gulp = r.word(54,'emptied','Turn it nearly upside down at the mouth.')
  const drained = r.word(54,'breath','Swallow the last mouthful in the same draught.')
  const flash = r.word(54,'flashed','Lower the empty glass. Lift the eyelids wide.')
  const laugh = r.word(54,'laughed','A laugh and the downward wind-up of a throw.')
  const cast = r.word(54,'threw','The hand opens on the upward stroke.')
  const high = r.word(54,'upwards','The flagon spins high above the empty hand.')
  const catchIt = r.word(54,'gesticulation','Catch it and twist the other wrist.')
  const surprise = r.cue(55,'Montresor stares at the flagon, bewildered.')
  const repeat = r.word(55,'repeated','Repeat the opening stroke.')
  const broad = r.word(55,'grotesque','An enormous crooked turn of the elbow this time.')
  const understand = r.cue(56,'Fortunato holds the final attitude, waiting.')
  const no = r.cue(57,'A very slight movement of refusal.')
  const brother = r.cue(58,'Fortunato draws an exclusion line with the bottle.')
  const how = r.cue(59,'A puzzled forward inclination.')
  const lodge = r.cue(60,'The guest gives his verdict; put the flagon down.')
  const yes = r.cue(61,'The host nods twice.')
  const impossible = r.cue(62,'Look Montresor up and down as if assessing his trade.')
  const man = r.cue(63,'Settle the feet and look back at him.')
  const sign = r.cue(64,'Demand proof with two short thrusts of an open palm.')
  const cloak = r.cue(65,'The hand slips into the lining of the roquelaire.')
  const show = r.word(65,'producing','Uncover the trowel by its turned grip.')
  const steel = r.word(65,'trowel','Flash the edge, then turn it flat against the flame.')
  const jest = r.cue(66,'Fortunato recoils from the tool.')
  const recoil = r.word(66,'few paces','Two backward paces before he laughs it off.')
  const urge = r.word(66,'proceed','Fortunato shifts his torch to his right hand.')
  const replace = r.cue(67,'Lower the blade and slip it back under the cloak.')
  const away = r.word(67,'beneath','The tool disappears into the folds.')
  const offer = r.word(67,'offering','Turn the bent right arm toward the guest.')
  const weight = r.word(67,'heavily','Fortunato sags against it, Montresor takes his weight.')
  const walk = r.word(67,'continued','Lead him under the first arch.')
  const low = r.word(67,'low arches','Duck beneath the intrados.')
  const first = r.word(67,'descended','Feel for the first lower tread.')
  const second = r.word(67,'descending again','Shorten the stride at the second flight.')
  const deep = r.word(67,'deep crypt','Arrive in the deep chamber and part.')
  const air = r.word(67,'foulness','Tilt the torch to try to catch a current of air.')
  const glow = r.word(67,'glow','The last tongues of flame collapse to red coals.')
  r.block((p,t)=>{
    m.route(p,[start,-.42,.07,1.72],[moss,-.49,.069,1.473],[under,-.562,.093,.759],
      [again,-.603,.286,1.49],[nothing,-.677,.248,1.34],[more,-.899,.482,-1.99],
      [edge,-.91,.52,-1.968],[snap,-.877,.483,-1.839],[grave,-.402,.119,1.376],
      [laugh,-.455,.109,1.367],[catchIt,-.557,.136,1.399],[understand,-.517,.106,1.276],
      [lodge,-.556,.006,1.436],[impossible,-.631,.064,1.375],[sign,-.492,.064,1.543],
      [steel,-.46,.074,1.487],[recoil,-.338,.078,1.623],[away,-.382,.136,2.116],
      [offer,-.344,.025,2.86],[weight,-.304,-.123,PI],[walk,-.348,-.325,PI],
      [low,-.361,-3.006,PI],[first,-.357,-4.547,PI],[second,-.366,-8.494,PI],
      [deep,-.413,-11.249,PI],[air,-.432,-11.367,2.229],[68,-.447,-11.424,2.052])
    f.route(p,[start,.364,-.169,-1.242],[under,.526,-.09,-.053],[again,.515,.03,-1.074],
      [nothing,.412,.086,-1.242],[edge,.453,.083,-1.516],[grave,.39,.091,-1.33],
      [flash,.431,.076,-1.443],[high,.423,-.078,-1.562],[broad,.539,.096,-1.013],
      [brother,.507,.137,-1.379],[how,.543,.085,-1.35],[lodge,.646,-.041,2.68],
      [60.77,.65,-.051,2.73],[61.26,.646,-.041,-1.531],[man,.473,.087,-1.416],
      [jest,.5,.089,-1.527],[recoil,1.066,-.422,-1.195],[urge,1.083,-1.166,-.941],
      [replace,.732,-.864,-1.276],[away,.473,-.431,-1.551],[offer,.367,-.227,-2.811],
      [weight,.337,-.239,-3.013],[walk,.334,-.371,-PI],[low,.334,-3.051,-PI],
      [first,.339,-4.552,-PI],[second,.328,-8.526,-PI],[deep,.346,-11.208,-PI],
      [air,.421,-11.337,-2.09],[68,.442,-11.377,-2.33])
    const drink = hold(p,grave,gulp,drained,flash)
    const stagger = peak(p,jest,recoil,urge)
    if (p>=jest && p<urge) f.stride(-1.49*ramp(p,jest,urge),stagger)
    const burden = hold(p,offer,weight,second,deep)
    f.mood.lean = .136*peak(p,laugh,catchIt,surprise)+.307*peak(p,repeat,broad,understand)-.21*burden
    f.mood.nod = -.218*peak(p,moss,under,drops)-.259*drink-.204*peak(p,cast,high,catchIt)
      +.188*peak(p,impossible,62.61,man)+.192*burden
    f.mood.smile += .262*peak(p,flash,laugh,high)-.513*stagger-.297*burden
    f.mood.brow = .637*peak(p,drained,flash,laugh)-.267*peak(p,broad,understand,brother)+.486*stagger
    f.mood.jaw = .428*peak(p,flash,laugh,cast)+.153*stagger+.121*drink
    f.mood.round = .387*drink
    f.mood.lids = .247*(1-hold(p,drained,flash,high,understand))+.182*burden
    f.mood.swing += .539*peak(p,laugh,high,surprise)-.67*peak(p,repeat,broad,understand)+.43*stagger
    f.mood.bend = -.197*stagger+.247*burden+.147*peak(p,walk,low,first)+.556*peak(p,lodge,60.718,61.28)
    f.pose('crouch',hold(p,lodge,60.595,60.767,61.263))
    f.pose('brace',.622*stagger)
    m.mood.brow = .653*peak(p,cast,surprise,understand)+.297*peak(p,brother,how,lodge)
    m.mood.tilt = .181*peak(p,high,surprise,repeat)
    m.mood.nod = -.293*peak(p,moss,under,drops)+.173*peak(p,yes,61.21,61.48)
      +.184*peak(p,61.48,61.671,impossible)+.19*peak(p,walk,low,first)
    m.mood.shake = .101*sin(4.8*(t-phase(no)))*peak(p,no,57.541,brother)
    m.mood.smile = .028+.258*peak(p,man,steel,recoil)
    m.mood.cloak -= .743*hold(p,cloak,show,steel,jest)+.48*peak(p,replace,away,offer)
    m.mood.bend = .35*hold(p,more,edge,snap,grave)+.169*peak(p,brother,how,lodge)
      +.105*burden+.173*peak(p,walk,low,first)
    m.mood.lean = .087*burden
    for(const a of [m,f]) {
      a.watch(moss,notice,vec(.096,2.977,-1.71))
      a.watch(notice,drops,vec(...saltTip))
      a.watch(drops,again,vec(saltTip[0],1.589,saltTip[2]))
      a.watch(more,grave,vec(-1.33,.985,.24))
      a.watch(cast,catchIt,vec(.235,2.14,-.18))
      a.watch(walk,deep,m.local(0,.76,1.61))
    }
    f.watch(lodge,yes,vec(.848,.17,-.493))
    f.watch(show,urge,m.local(-.19,1.31,.563))
    m.watch(air,Infinity,m.local(.436,1.835,.473))
  })
  r.contact((p,t)=>{
    const power = mix(.69,.263,ease(p,air,glow))
    fire.m.hold(m,t,power,.71*peak(p,start,moss,drops)+.37*peak(p,air,glow,68))
    fire.f.pass(f,t,power,1-ease(p,moss,under)+ease(p,urge,replace))
    // Clear the hanging flame from the line between the two hands.
    // He lowers the light as he demands a sign, then snatches it back.
    const outboard = hold(p,man,sign,jest,recoil)
    if (outboard) {
      const grip = f.hand('left',f.local(.521,.927,.102),outboard,.93)
      const direction = vec(0,1,0).applyQuaternion(fire.f.object.root.quaternion)
      fire.f.set(grip,direction.lerp(vec(.41,1,.249),outboard),power,.41*outboard)
    }
    m.hand('right',elbow(f,'L'),1-ease(p,start,moss),.816)
    m.hand('right',m.local(-.27,1.611,.439),peak(p,under,drops,again),.164,.091,vec(0,1,0))
    m.hand('right',m.local(-.19,1.037,.214),peak(p,drops,again,nothing),.386)
    m.hand('right',m.local(-.263,1.311,.282),peak(p,cast,surprise,repeat),.087)
    m.hand('right',m.local(-.151,1.239,.327),peak(p,brother,how,lodge),.171)
    f.hand('right',f.local(-.153,1.151+.13*cos((p-64)*PI*4),.414),peak(p,man,sign,cloak),.137,.043,vec(0,1,0))
    const out = hold(p,show,steel,replace,away)
    const pull = path(p,[cloak,m.local(-.124,1.078,.123)],[show,m.local(-.152,1.16,.182)],
      [steel,m.local(-.203,1.415,.363)],[jest,m.local(-.257,1.373,.417)],
      [replace,m.local(-.234,1.164,.34)],[away,m.local(-.136,1.074,.141)])
    const grip = m.hand('right',pull,hold(p,cloak,show,away,offer),.93,.74)
    tool.visible = p>=show && p<away
    aim(tool,grip,vec(.04,mix(-.88,.228,out),.59).applyQuaternion(m.pivot.quaternion),'z',out*1.24)
    const arm = hold(p,away,offer,second,deep)
    m.hand('right',m.local(-.299,1.073,.273),arm,.483)
    f.hand('left',elbow(m,'R'),arm,.952)
    catchWater(t,m.part('handR'))
  })
  exchange(r,'De Grave')
}
