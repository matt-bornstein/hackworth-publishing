import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { rug } from './cord'
import { drum, pipe } from './instruments'
import { half, home, mark, PI, placeFlat, sin } from './marks'

// Hold from each side of the wrist rather than putting two hands on
// top of one another, particularly with the difference in stature.
function shake(a: Performer, b: Performer, weight: number, y: number) {
  const meeting = vec((a.x+b.x)/2,y,(a.z+b.z)/2)
  const first = a.hand('right',meeting,weight,.54)
  b.hand('right',first.add(vec(0,.017,.012)),weight,.59)
}

export function allies(d: Direction) {
  const dawn = d.cue(1,'No pomp yet. Lily and the boy who saved her recognise one another across the doorstep.')
  const bond = d.word(1,'made the redskins their friends','They seal it with a handshake across the step.')
  const gratitude = d.word(1,'dreadful fate','For a moment she keeps his hand. Then she turns her people out to watch.')
  const watch = d.word(1,'All night','Set the posts in pairs, one looking down the path and one back at the holes.')
  const alert = d.word(1,'awaiting','The sentry at Curly’s tree touches the ground. Panther leans forward.')
  const morning = d.word(1,'Even by day','The night passes. Relax the shoulders, ease apart the hands.')
  const smoke = d.word(1,'pipe of peace','Panther takes the first draw and passes the stem across to Lean Wolf.')
  const food = d.word(1,'tit-bits','Both men look straight at Wendy’s empty hands.')
  const title = d.cue(2,'The boy tries out his new title in the manner of a very grand person.')
  const bow = d.word(2,'prostrating','The watch bows low. He tries to make himself taller.')
  const vain = d.word(2,'tremendously','That is rather good. He presents the other profile too.')
  const call = d.cue(3,'Peter holds an empty palm at shoulder height for silence.')
  const grand = d.word(3,'lordly manner','Chin above the collar; take in both ends of the watch with one sweep.')
  const glad = d.word(3,'glad to see','Acknowledge their courtesy with the smallest possible inclination.')
  const keep = d.word(3,'protecting','He points to the house and the approach from the woods.')
  const lilySays = d.cue(4,'Lily rises. She answers for herself, touching her breast.')
  const debt = d.word(4,'save me','An answering look directly at the boy, not at the people around him.')
  const pledge = d.word(4,'no let pirates','She takes the exposed place between him and the path.')
  const owed = d.cue(5,'Peter waits as if this were his due. The line of her back straightens.')
  const good = d.word(5,'It is good','Dismiss the offer with a pat of the air.')
  const said = d.word(5,'has spoken','Shut his hand. No right of reply.')
  const custom = d.cue(6,'The formula again. Panther stifles a smile when Peter turns away.')
  const halt = d.word(6,'shut up','Lower their hands, then step out to meet the other boys.')
  const equal = d.word(6,'ordinary braves','Tootles wants the bow too. He presents a shoulder to best advantage.')
  const hello = d.word(6,'How-do','Panther pumps his hand. Lily gives Nibs an ordinary nod.')
  const affront = d.word(6,'annoyed','No ceremony at all. The two boys appeal to Peter and get a shrug.')
  const apart = d.cue(7,'They take their grievance to Wendy. Her first look says they have a case.')
  const loyal = d.word(7,'too loyal','As Peter turns round she holds up both hands against the complaint.')
  const father = d.word(7,'Father knows best','Let him hear the defence. Only the boys see her misgivings.')
  const alone = d.word(7,'Her private opinion','She closes the matter, then gives Lily a very candid look.')
  home(d,.36)
  drum(d)
  const peter = d.actor('peter',-.45,2.418,half)
  const lily = d.actor('lily',.389,2.418,-half)
  const panther = d.actor('panther',-2.2,3.05,half)
  const lean = d.actor('leanWolf',-1.18,3.05,-half)
  const guard = d.actor('sentinel',-3.861,5.115,-half)
  const scout = d.actor('scout',3.42,4.031,.63)
  const wendy = d.actor('wendyIsland',2.33,3.24)
  const tootles = d.actor('tootles',3.12,-.711)
  const nibs = d.actor('nibs',4.39,-.32)
  const pipeBowl = pipe(d)
  const blankets = [guard,scout,lily,panther,lean].map((a,i)=>({
    a,rug:rug(d.s.live,[0x674754,0x39614e,0x456478,0x923d28,0x75726a][i]),
  }))
  const next = mark(d,'Tiger Lily and the boys',true)
  d.guide(peter)
  d.s.view(.44,6.295,-.021,2.61,1.137)
  const pass = (p:number) => ease(p,smoke,food)
  const honour = (p:number) => hold(p,title,bow,glad,lilySays)
  d.block(p=>{
    const night = hold(p,gratitude,watch,alert,morning)
    const reception = peak(p,bow,vain,call)
    peter.route(p,[dawn,-.45,2.418,half],[gratitude,-.45,2.418,half],[watch,-.169,1.714,.117],
      [morning,-.169,1.714,.117],[bow,-.14,2.49,-.37],[grand,-.09,2.54,.63],[keep,-.09,2.54,1.52],
      [lilySays,-.21,2.65,.845],[pledge,-.23,2.64,-.37],[good,-.23,2.64,-.37],[custom,-.129,2.459,.47],
      [halt,-.129,2.459,-1.69],[affront,-.193,2.217,1.33],[loyal,.046,1.747,1.43])
    peter.mood.nod = -.29*reception-.21*peak(p,call,grand,glad)+.113*peak(p,grand,glad,keep)
    peter.mood.smile = .19+.42*reception+.23*peak(p,hello,affront,loyal)
    peter.mood.twist = .26*reception
    peter.pose('talk',hold(p,call,grand,glad,keep),ease(p,call,keep))
    peter.pose('brace',.28*peak(p,hello,affront,apart))
    peter.watch(p<watch ? lily : p<morning ? guard : p<lilySays ? panther : p<halt ? lily :
      p<apart ? tootles : wendy)
    lily.route(p,[dawn,.389,2.418,-half],[gratitude,.389,2.418,-half],[watch,.193,3.43,-1.106],
      [call,.193,3.43,-2.29],[debt,.484,3.27,-2.31],[pledge,-.675,3.39,-1.155],
      [owed,-.675,3.39,2.59],[halt,-.675,3.39,1.185],[hello,.372,3.35,1.11],
      [affront,.372,3.35,-1.25],[alone,-.278,3.087,1.148])
    lily.pose('crouch',night)
    lily.pose('kneel',honour(p))
    lily.mood.bend = .33*honour(p)
    lily.mood.smile = .38*peak(p,dawn,bond,watch)+.28*peak(p,lilySays,debt,pledge)
    lily.mood.nod = .205*peak(p,equal,hello,affront)
    lily.watch(p<gratitude ? peter : p<morning ? guard : p<pledge ? peter : p<owed ? vec(-15,1.51,2) :
      p<custom ? peter : p<affront ? nibs : wendy)
    panther.route(p,[dawn,-2.2,3.05,half],[watch,-2.2,3.05,-half],[morning,-2.2,3.05,half],
      [halt,-2.2,3.05,half],[equal,-1.535,3.92,half],[hello,-1.535,3.92,half],[apart,-2.22,3.48,-1.52])
    lean.route(p,[dawn,-1.18,3.05,-half],[watch,-1.18,3.05,-.12],[morning,-1.18,3.05,-half],
      [bow,-1.33,2.69,1.68],[halt,-1.33,2.69,-1.84],[hello,-2.67,2.91,-half])
    for (const [i,a] of [panther,lean].entries()) {
      a.pose('crouch',hold(p,gratitude,watch,food,title))
      a.pose('kneel',honour(p))
      a.mood.bend = .76*honour(p)+.136*peak(p,watch,alert,morning)
      a.mood.smile = i===0 ? .47*peak(p,said,custom,halt) : .22*peak(p,smoke,food,title)
      a.watch(p<morning ? guard : p<food ? (i ? panther : lean) : p<title ? wendy : p<halt ? peter : tootles)
    }
    guard.pose('kneel',hold(p,gratitude,watch,alert,morning))
    guard.mood.bend = .37*peak(p,watch,alert,morning)
    scout.pose('crouch',hold(p,gratitude,watch,food,title))
    guard.watch(p<alert ? vec(-14,.67,2) : panther)
    scout.watch(p<morning ? vec(14,1.32,6) : peter)
    for (const {a,rug} of blankets) {
      const f = Math.max(.127,night)
      rug.position.set(a.x,.016,a.z)
      rug.rotation.y = a.yaw
      rug.scale.set(1,1.28*f,1)
      rug.visible = p>=gratitude && p<morning
    }
    tootles.visible = nibs.visible = p>=said
    tootles.route(p,[said,3.12,-.711,-.056],[custom,3.59,1.29,-.31],[halt,2.77,4.13,-1.11],
      [equal,-.727,3.938,-half],[hello,-.727,3.938,-half],[affront,.23,4.39,1.92],
      [apart,1.571,4.164,2.78],[loyal,1.571,4.164,2.78],[father,1.623,4.25,-2.72])
    nibs.route(p,[said,4.39,-.32,0],[halt,4.05,2.84,-1.18],[equal,1.125,3.52,-half],
      [hello,1.125,3.52,-half],[affront,1.137,3.715,-2.89],[apart,2.17,3.49,-1.47])
    tootles.mood.nod = -.31*peak(p,halt,equal,hello)
    tootles.mood.brow = -.41*peak(p,hello,affront,loyal)
    nibs.mood.tilt = .266*peak(p,hello,affront,apart)
    nibs.pose('argue',peak(p,affront,apart,loyal))
    tootles.watch(p<hello ? panther : p<apart ? peter : wendy)
    nibs.watch(p<hello ? lily : p<apart ? peter : wendy)
    wendy.route(p,[dawn,2.33,3.24,-1.48],[smoke,2.33,3.24,-1.48],[food,1.76,3.18,-1.65],
      [halt,2.43,3.11,2.64],[apart,1.494,3.212,.383],[father,1.494,3.212,-.21],[alone,1.25,3.16,-1.41])
    wendy.mood.brow = .42*peak(p,affront,apart,loyal)-.24*ease(p,father,alone)
    wendy.mood.nod = .14*peak(p,apart,loyal,father)
    wendy.mood.smile = .39*peak(p,loyal,father,alone)
    wendy.watch(p<apart ? peter : p<father ? tootles : lily)
    const focus = p<equal ? lily : p<apart ? tootles : wendy
    next(vec(focus.x,focus.y+focus.scale*1.84,focus.z))
  })
  d.contact(p=>{
    shake(peter,lily,hold(p,dawn,bond,gratitude,watch),.93+.029*sin(ease(p,bond,gratitude)*2*PI))
    const along = pass(p)
    const breakOff = ease(p,food,title)
    const pipeAt = panther.at('lips',0,-.01,.021).lerp(lean.at('lips',0,-.01,.021),along)
    pipeAt.y -= .251*sin(PI*along)
    pipeBowl.visible = p>=morning && breakOff<1
    if (pipeBowl.visible) {
      placeFlat(pipeBowl,pipeAt,half-PI*along,.18,'mouth')
      pipeBowl.position.y -= .73*breakOff
      panther.hand('right',point(pipeBowl),1-ease(along,.5,.88))
      lean.hand('right',point(pipeBowl),ease(along,.12,.5))
    }
    guard.hand('left',guard.local(.139,.031,.462),peak(p,watch,alert,morning),.139)
    lily.hand('right',lily.at('chest',0,.034,.135),peak(p,lilySays,debt,pledge),.25)
    lily.hand('left',lily.local(.234,1.36,.44),peak(p,debt,pledge,owed),.17,.02)
    peter.hand('right',peter.local(-.11,1.41,.39),peak(p,glad,keep,lilySays),.83,.01)
    peter.hand('left',peter.local(.211,1.491,.315),hold(p,owed,good,said,custom),ease(p,good,said))
    shake(panther,tootles,peak(p,equal,hello,affront),1.013)
    for (const side of ['left','right'] as const) wendy.hand(side,
      wendy.local(side==='left' ? .261 : -.261,1.264,.298),
      peak(p,mix(affront,apart,.64),loyal,father),.12)
  })
}
