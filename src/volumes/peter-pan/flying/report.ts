import { ease, hold, peak, vec, type Direction } from '../direction'
import { company, cos, course, fly, flyer, guides, indicate, into, sin, type Course, type Land } from './air'
import { discharge } from './powder'
import { carry, topper, tucked } from './topper'
import { trail } from './wake'

/** The shot has an empty lane through the middle. It is the moving air
 * that hits them. Keep a different recovery time for each of the four. */
export function longTom(d:Direction,set:Land) {
  const start=d.cue(d.start,'With the fairy out of sight, listen to the silence around the black hat.')
  const still=d.word(118,'stillest silence','Take almost all motion out of the air. Even John stops kicking.')
  const ford=d.word(118,'distant lapping','Michael looks left; Peter points out the place where beasts drink.')
  const drink=d.word(118,'drinking at the ford','John puts a finger to his mouth to keep the others quiet.')
  const scrape=d.word(118,'rasping sound','Look the opposite way. Wendy draws the hat in close.')
  const knives=d.word(118,'sharpening','Peter rubs the edge of one hand down the palm of the other.')
  const quiet=d.word(119,'noises ceased','The others listen again. Michael alone cannot bear it.')
  const alone=d.word(119,'loneliness','He reaches across a little too far to find his sister.')
  const request=d.word(119,'something','Throw the small face up towards the dark.')
  const sound=d.word(119,'sound','On the final consonant the others turn to him.')
  const rent=d.word(120,'air was rent','Leave a clean line from the ship through the gap between the children.')
  const crash=d.word(120,'tremendous crash','Flash the barrel. The shot outruns the smoke and passes through the gap.')
  const fired=d.word(120,'fired Long Tom','The fore-top vanishes in the bank of smoke. Peter goes seaward; Wendy goes up.')
  const hills=d.word(121,'mountains','The downstroke of the echo turns the boys round.')
  const first=d.word(121,'Where are they','John ducks and covers both ears.')
  const second=d.word(121,'where are they','Michael reaches down through the sound.')
  const third=d.word(121,'where are they','The last echo comes from behind them.',2)
  const truth=d.word(122,'terrified three','Wendy is still going up. John rights himself; Michael never does.')
  const steady=d.word(123,'steady again','Only John and Michael are left against the dark island.')
  const tread=d.word(123,'treading','John goes on climbing stairs that are not there.')
  const float=d.word(123,'floating','Michael hangs on his back quite by accident, hands adrift.')
  const shot=d.word(124,'shot','John is afraid to touch him; the first reach stops short.')
  const tryIt=d.word(125,'tried yet','Michael tries one arm, then the other. No wound.')
  const {peter,wendy,john,michael,tink}=company(d)
  guides(d,michael,john)
  discharge(d,set,crash)
  const hat=topper(d)
  const seats=[
    course(d,[start,-1.4,1.73,-.76,1.42,.74,-.23],[still,-1.16,1.71,-.74,1.31,.49,.1],
      [ford,-1.26,1.77,-.43,-2,.39,.13],[drink,-.94,1.63,-.68,1.96,.42,.06],
      [scrape,-.89,1.68,-.78,2.29,.58,-.19],[knives,-1.24,1.74,-.44,.97,.31,.14],
      [sound,-1.19,1.8,-.11,1.91,.39,-.13],[rent,-1.02,1.85,-.71,1.81,.19,-.04]),
    course(d,[start,.59,1.73,.43,.21,.48,.11],[still,.58,1.7,.64,-.17,.29,.04],
      [ford,.46,1.62,.57,-1.03,.33,-.14],[scrape,.62,1.69,.57,1.54,.37,.04],
      [quiet,.71,1.64,.48,-.5,.41,-.11],[request,.73,1.6,.29,2.21,.32,.09],
      [rent,.89,1.74,.31,1.33,.39,-.17]),
    course(d,[start,-.49,1.59,.63,.67,.58,.21],[still,-.53,1.69,.76,.46,.25,-.09],
      [drink,-.41,1.56,.66,-.91,.27,.13],[knives,-.59,1.72,.7,-1.82,.33,-.07],
      [request,-.62,1.68,.53,1.12,.27,.14],[rent,-.52,1.48,.47,1.14,.22,.14]),
    course(d,[start,1.34,1.52,-.56,-.79,.43,-.04],[still,1.11,1.46,-.54,-1.07,.28,.19],
      [ford,.88,1.42,-1.06,-2.2,.47,.16],[scrape,1.15,1.47,-.64,1.09,.42,-.21],
      [alone,.49,1.31,-.4,.37,.33,.24],[sound,.55,1.49,-.74,.19,-.28,.11],
      [rent,.47,1.31,-.79,-.25,.08,.12]),
  ]
  const after=course(d,[crash,-2.81,2.77,-1.54,-.48,.96,-.84],
    [fired,-3.52,2.29,-1.08,.16,.53,.71],[hills,-1.29,1.39,.57,1.17,.61,.56],
    [first,-1.69,1.54,.69,1.31,.74,-.46],[third,-1.26,1.77,.33,-1.72,.17,.3],
    [truth,-1.04,1.57,.13,1.04,.74,-.11],[steady,-.84,1.74,.21,.88,.29,.12],
    [tread,-.59,1.62,.27,.86,.19,-.09],[shot,-.36,1.57,.49,1.06,.44,-.19],
    [tryIt,-.54,1.59,.39,1.31,.28,.11])
  const helpless=course(d,[crash,2.13,1.56,-1.52,1.23,-1.38,.64],
    [fired,2.62,2.89,-1.8,2.13,-2.1,-.41],[hills,1.81,2.41,-1,-.38,-1.31,.69],
    [second,1.46,1.36,-.91,-1.61,-.69,.32],[truth,.88,1.93,-.33,.84,-1.86,-.23],
    [steady,.64,1.63,-.14,1.23,-1.24,.17],[float,.56,1.47,.39,1.17,-1.44,-.09],
    [shot,.61,1.51,.51,1.16,-1.38,-.16],[tryIt,.66,1.66,.49,1.25,-1.15,.14])
  const report=d.phase(crash)
  d.block((p,t)=>{
    const age=t-report, recoil=Math.max(0,age-.14)
    const wave=1-Math.exp(-recoil*2.71), gust=wave*(1-wave)*4
    const hit=peak(age,.06,.22,.91)
    const pressure=(at:number)=>peak(t,d.phase(at)-.2,d.phase(at)+.14,d.phase(at)+.83)
    const echo=.67*pressure(first)+.49*pressure(second)+.32*pressure(third)
    const scatter=hold(p,rent,crash,truth,steady)
    const rest=ease(p,truth,steady)
    const hover=1-hold(p,start,still,quiet,alone)
    const rise:Course=[2.51+.34*recoil,5.93+recoil*1.1,-.84-.57*recoil,.91,-1.09,.65]
    const wind:Course=[-4.3-1.77*recoil,3.21+.72*sin(recoil),-3.37-1.2*recoil,-1.71,1.17,-.68]
    const goals=[wind,rise,after(t),helpless(t)]
    for (const [i,a] of [peter,wendy,john,michael].entries()) {
      const pos=into(seats[i](t),goals[i],wave)
      pos[4]+=(i%2 ? -1 : 1)*gust*.82
      pos[5]+=(i%2 ? 1 : -1)*gust*.71+echo*.32
      pos[1]+=(i===2 ? -.36 : .28)*echo
      const treadAir=a===john ? ease(p,steady,tread) : 0
      if (treadAir) pos[1]+=.065*treadAir*sin(t*5.1)
      const lift=a===michael ? 1-rest : 1
      fly(a,t+.41*i,pos,.13*hover+.84*scatter+.76*treadAir,lift,.17+.43*hover)
      a.mood.lids=.87*hit+.55*echo
      a.mood.jaw=.76*hit+.39*scatter
      a.mood.pupil+=.27-.88*hit
      a.mood.grief=.51*scatter+.7*rest
      a.mood.wind+=gust*.87
      a.mood.swing+=gust*.57
      a.watch(vec(-5,-2,-9),peak(p,still,ford,drink))
      a.watch(vec(7,1,-4),peak(p,drink,scrape,knives))
      if (a!==michael) a.watch(michael,peak(p,request,sound,rent))
    }
    michael.rest(rest)
    michael.mood.grief+=.68*peak(p,quiet,alone,sound)
    michael.mood.tilt+=.24*peak(p,knives,quiet,alone)
    michael.watch(wendy,peak(p,quiet,alone,request))
    michael.watch(john,rest)
    john.watch(michael,rest)
    john.mood.brow=.72*peak(p,float,shot,tryIt)
    john.mood.lean+=.027*sin(27*t)*rest
    peter.visible=wendy.visible=tink.visible=p<steady
    fly(tink,t,[wendy.x,wendy.y+.64,wendy.z,0,0,0],0,0,0)
    tink.pose('sit')
    tink.mood.glow=0
  })
  d.contact((p,t)=>{
    const lap=peak(p,still,ford,drink)
    indicate(peter,'left',vec(-5,-2,-9),lap)
    john.hand('right',john.at('lips',-.026,0,.051),peak(p,ford,drink,scrape),.74,.05)
    const scrapeSteel=peak(p,scrape,knives,quiet)
    peter.hand('left',peter.local(.11,1.23,.36),scrapeSteel,.19)
    peter.hand('right',peter.local(.12*sin(t*6),1.31,.39),scrapeSteel,.16)
    indicate(michael,'left',wendy.at('armL'),peak(p,quiet,alone,request))
    for (const s of [-1,1]) {
      const side=s<0 ? 'right' : 'left'
      john.hand(side,john.at('head',s*.125,.021,-.017),peak(p,hills,first,second),.47)
      michael.hand(side,michael.at('arm'+(s>0 ? 'L' : 'R')).add(vec(s*.05,-.24,0)),
        peak(p,first,second,third),.34)
      const test=peak(t,d.phase(tryIt)-.68+s*.19,d.phase(tryIt)+s*.19,d.phase(tryIt)+.77+s*.19)
      michael.hand(side,michael.local(.24*s,1.28,.36),test,.56)
    }
    indicate(john,'left',michael.at('chest'),peak(p,float,shot,tryIt),.34)
    carry(hat,t,wendy,tink,1,.48*peak(p,drink,scrape,knives)+1.05*peak(t,report+.07,report+.31,report+1))
  })
}

export function lure(d:Direction,set:Land) {
  const start=d.cue(d.start,'High over the empty water. Wendy checks herself; her other hand has never released the hat.')
  const unhurt=d.word(126,'no one had been hit','Let the searching hand come to rest on the little brass button.')
  const blown=d.word(126,'wind of the shot','Peter’s one attempt to turn back ends in a long skid seaward.')
  const sea=d.word(126,'far out to sea','Drop his rapidly diminishing figure into the dark below the horizon.')
  const high=d.word(126,'blown upwards','The last updraught lifts Wendy’s heels almost over her head.')
  const alone=d.word(126,'no companion','She remembers what is in her hand.')
  const letGo=d.word(127,'dropped the hat','For a moment only the crook of a finger keeps the brim.')
  const plan=d.word(128,'planned it','Inside the crown the passenger gathers herself to jump.')
  const pop=d.word(128,'popped out','A small, dazzling rise straight through the opening. Wendy flinches.')
  const tempt=d.word(128,'lure Wendy','The light shows her a way forwards, then comes back to fetch her.')
  const bad=d.word(129,'bad just now','The tiny face hardens; fly a little farther than Wendy can see it.')
  const good=d.word(129,'all good','Recall the other Tink in one sweet upward turn of the wings.')
  const small=d.word(129,'being so small','Turn on a pinhead, without losing the speed of the dive.')
  const change=d.word(129,'complete change','The whole creature stiffens at once, to the tips of her feet.')
  const jealous=d.word(129,'jealousy','One look at the hand that holds the hat.')
  const note=d.word(129,'lovely tinkle','Return on a seemingly gentle descending phrase.')
  const words=d.word(129,'bad words','Chop the air with two indignant hands.')
  const kind=d.word(129,'sounded kind','Wendy mistakes the gesture and extends her empty hand.')
  const forth=d.word(129,'back and forward','A long outward stroke. Turn, beckon, and do it again.')
  const follow=d.word(129,'Follow me','Indicate the forest and then look back at Wendy.')
  const well=d.word(129,'will be well','A second little rush returns to the edge of her hand.')
  const pan=d.word(130,'Peter','Wendy calls out over the water where she has lost Peter.')
  const john=d.word(130,'John','Try the right-hand darkness.')
  const michael=d.word(130,'Michael','The last call travels back towards the crag.')
  const echoes=d.word(130,'mocking echoes','Listen for a full beat, the palm still held at the mouth.')
  const hate=d.word(130,'hated her','The fairy waits with her back turned and her arms folded.')
  const stagger=d.word(130,'staggering','Wendy slips on the air, rights herself and loses height a second time.')
  const doom=d.word(130,'doom','Go after the only light, into the trees, with the button and the hat.')
  const wendy=flyer(d,'wendy'),tink=flyer(d,'tink'),peter=flyer(d,'peter')
  guides(d,wendy,tink)
  d.s.view(0,4.7,0,-.6,2.16)
  const hat=topper(d)
  const girl=course(d,[start,.06,2.08,-.26,-.34,-.62,.32],[unhurt,.41,2.17,.21,.08,-.23,.27],
    [blown,.63,2.22,.17,-1.14,.14,.17],[high,.31,3.07,-.39,-.73,-1.62,.57],
    [alone,.23,2.25,.23,.29,.44,-.2],[letGo,.17,1.97,.21,.23,.66,.26],
    [pop,.12,1.8,.23,.12,.28,-.08],[tempt,.48,1.94,.12,-1.31,.57,.14],
    [good,.36,1.89,-.52,.73,.61,.2],[small,.7,1.82,.12,.14,.16,.18],
    [jealous,.06,1.69,.13,-.41,.27,-.04],[note,.22,1.76,-.05,-1.06,.43,.28],
    [kind,.08,1.71,.23,.36,.34,.06],[follow,.41,1.83,-.48,-1.91,.46,.21],
    [well,.11,1.65,.16,-.31,.41,-.16],[pan,-.37,1.79,-.39,-2.31,.72,-.23],
    [john,-.21,1.84,-.36,1.59,.53,.21],[michael,.01,1.76,.21,.17,.44,.03],
    [echoes,.31,1.74,.36,-.24,.21,-.14],[hate,.05,1.53,-.17,-1.91,.65,-.22],
    [stagger,-.34,1.71,-1.04,2.76,.78,.41],[doom,-.64,1.02,-5.94,-2.93,1.46,-.32],
    [d.end,-.84,.79,-7.31,-2.97,1.28,.11])
  const scout=course(d,[plan,-.23,1.61,.5,0,0,0],[pop,-.29,1.81,.61,0,.04,.03],
    [tempt,-1.32,2.52,-1.38,-2.35,1.19,-.62],[bad,-1.84,2.08,-2.54,.36,.73,.19],
    [good,.74,2.88,-.17,1.16,.73,-.39],[small,.31,2.11,.76,-.32,1.38,.47],
    [change,-1.44,1.98,.51,-1.39,.26,.19],[jealous,-.32,1.89,.89,2.67,.36,.19],
    [note,-.54,2.24,.36,-1.47,.62,-.26],[words,.42,2.15,1.08,.37,.13,.08],
    [kind,.41,1.89,.7,2.27,.15,-.12],[forth,-.19,2.18,.27,-1.74,.96,-.14],
    [follow,-2.05,1.77,-2.58,2.94,1.14,-.46],[well,.17,1.9,.57,.63,.48,.4],
    [john,-.69,2.37,-.62,-2.14,.74,.41],[echoes,-1.83,1.93,-1.11,-1.74,.53,-.17],
    [hate,-1.57,1.96,-1.77,-2.66,.2,.23],[stagger,-.24,2.29,-3.59,1.91,.88,.21],
    [doom,-1.43,.83,-8.16,-2.47,1.43,-.18],[d.end,-1.75,.62,-9.47,-2.68,1.24,.08])
  const away=course(d,[start,-2.93,1.88,-5.43,-2.37,.95,.52],
    [blown,-4.61,2.76,-10.48,.72,.76,1.28],[sea,-12.73,.19,-21.52,-2.31,1.44,-.61],
    [alone,-35,set.tide+1.12,-44,-2.23,1.39,-.12])
  const signal=(t:number)=>{
    const out=scout(t)
    out[1]+=.63*peak(t,d.phase(pop),d.phase(pop)+.38,d.phase(pop)+.86)
    const shuttle=peak(t,d.phase(kind),d.phase(forth),d.phase(well))
    out[2]+=.83*shuttle*sin(4.1*t)
    out[5]+=.56*shuttle*cos(4.1*t)
    return out
  }
  const stroke=trail(d,'An invitation to follow',t=>{const [x,y,z]=signal(t);return vec(x,y,z)},.49)
  const aboard=(t:number)=>1-ease(t,d.phase(pop)-.14,d.phase(pop)+.25)
  d.block((p,t)=>{
    const folded=tucked(aboard(t))
    const route=girl(t), stumble=peak(p,hate,stagger,doom)
    route[1]+=.29*stumble*sin(4.47*t)
    route[5]+=.57*stumble*cos(4.31*t)
    route[4]+=.21*stumble*sin(4.23*t)
    fly(wendy,t,route,.16+.74*stumble)
    fly(peter,t,away(t),.32)
    peter.visible=p<alone
    peter.watch(wendy,peak(p,start,blown,sea))
    fly(tink,t,signal(t),.09,1-folded,0)
    tink.pose('sit',folded)
    tink.mood.glow=(1-ease(aboard(t),.62,.94))*(1.37+.48*peak(p,change,jealous,note))
    tink.mood.smile=.67*peak(p,bad,good,small)
    tink.mood.brow=-.85*hold(p,small,change,hate,stagger)
    tink.mood.flush=.7*peak(p,change,jealous,note)
    tink.mood.jaw=.49*hold(p,note,words,kind,forth)
    tink.watch(wendy,hold(p,plan,pop,kind,follow)+peak(p,follow,well,pan))
    wendy.watch(peter,peak(p,unhurt,blown,high))
    wendy.watch(wendy.local(-.27,.9,.43),hold(p,high,alone,plan,pop))
    wendy.watch(tink,hold(p,pop,tempt,well,pan)+ease(p,echoes,hate))
    wendy.mood.grief=.53+.29*peak(p,michael,echoes,stagger)
    wendy.mood.lids=.93*peak(t,d.phase(pop),d.phase(pop)+.26,d.phase(pop)+.64)
    wendy.mood.jaw=.68*hold(p,well,pan,michael,echoes)
    wendy.mood.tears=.63*ease(p,pan,hate)
    stroke(t,1-folded)
  })
  d.contact((p,t)=>{
    const slip=peak(p,alone,letGo,plan)
    carry(hat,t,wendy,tink,aboard(t),.61*peak(p,sea,high,alone),slip)
    wendy.hand('left',wendy.at('chest',0,.03,.14),peak(p,start,unhurt,blown),.38)
    indicate(wendy,'left',tink.at('chest'),peak(p,words,kind,forth))
    wendy.hand('left',wendy.at('lips',.071,.006,.081),hold(p,well,pan,michael,echoes),.23)
    for (const s of [-1,1]) {
      const hand=s<0 ? 'right' : 'left'
      tink.hand(hand,tink.local(.28*s,1.36+.28*sin(t*12),.33),peak(p,note,words,kind),.69)
      tink.hand(hand,tink.local(-s*.11,1.28,.23),peak(p,echoes,hate,stagger),.37)
    }
    indicate(tink,'left',vec(-2,0,-16),peak(p,forth,follow,well))
  })
}
