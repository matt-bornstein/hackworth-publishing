import { clamp, ease, hold, mix, peak, ramp, turn, vec, type Direction } from '../direction'
import { prop } from '../props'
import { ask, boys, face, focus, half, hostess, inBasket, join, nights, pi, rack, reach, rock, row, seatY,
  sides, sign, sin, sit, work, type House } from './house'
import { nut, sewing } from './needlework'
import { doorLine } from './returning'

export const nightLine = [
  [-1.68,-.84],[-1.05,.17],[-.28,-.72],[.48,-.61],[1.47,-.76],[2.15,-.22],[1.34,1.12],
  [-1.72,1.15],
]
const party = [...row,'michael'] as const

export function saturday(d: Direction, h: House) {
  const w=hostess(d), c=boys(d,'change'), peter=d.actor('peter',4.78,-2.35,-half)
  const { john,nibs,twin1,twin2,slightly,curly,michael,tootles }=c
  const stitch=sewing(d,w), gun=prop(d.s,'pistol')
  const nuts=party.map((_,i)=>nut(d,i))
  d.cue(49,'The fingers of the new arrival are barely clear of the bark. John and Nibs make ready on either side.')
  const ready=d.word(49,'gay children','Come back on their heels; catch a different hand apiece.')
  const haul=d.word(49,'dragged him','The two pullers give one long united haul, Peter letting both heels skate.')
  const out=d.word(49,'from his tree','Peter comes through. Break the chain at the inside end of the leaf.')
  const again=d.word(49,'never again','He looks back once at the dark square. All the others are still laughing.')
  const nutsAt=d.word(50,'nuts','Open a full hand and let the curved row catch seven brown nuts. Curly takes two.')
  const boysAt=d.word(50,'for the boys','Each looks into his own fist; Curly hurries off with Michael’s share.')
  const time=d.word(50,'correct time','The counted hour on his fingers is for Wendy alone.')
  const spoil=d.word(51,'spoil them','A smile over the work; defer the next stitch until he answers.')
  const old=d.word(52,'old lady','He turns for the horn rests, drawing the little gun from his belt.')
  const hang=d.word(52,'hanging up','Lower the barrel onto both curved hooks. Keep his grip until the weight settles.')
  const release=d.word(52,'his gun','Take the fingers away one after another. Leave it there.')
  const me=d.word(53,'me told him','Curly hands the second nut over the wicker. Michael beckons him closer.')
  const whisper=d.word(53,'whispered','He confides the secret directly into Curly’s near ear.')
  const complain=d.word(54,'complain','Curly whips about and sticks his hand straight up.')
  const twin=d.word(55,'came to Peter','The first twin escapes his brother to ask a private favour.')
  const dance=d.word(55,'want to dance','Make a bow and extend the lead hand.')
  const grant=d.word(56,'Dance away','Peter sends him off with a sweeping arm and the outline of a first step.')
  const you=d.word(57,'you to dance','The small hand will not withdraw without its partner.')
  const best=d.word(58,'best dancer','A betraying half turn on the ball of the foot.')
  const scandal=d.word(58,'pretended','Catch himself. Replace the dancer with a very, very old man.')
  const rattle=d.word(59,'bones would rattle','Try a feeble shaking knee; the other hand supports the small of the back.')
  const mummy=d.word(60,'mummy too','Two hands now invite Wendy into the set.')
  const armful=d.word(61,'such an armful','Measure an armful out from the breast; welcome two chins to either side of her.')
  const saturday=d.word(62,'Saturday night','Slightly offers the day, privately, almost under Wendy’s elbow.')
  const count=d.word(63,'lost count','Two boys count on their fingers, get different answers and make them the same.')
  const special=d.word(63,'anything special','Pass the new calendar from ear to ear. The decision reaches the first twin.')
  const doIt=d.word(63,'then they did it','The dancing foot slips out again, quite of its own accord.')
  const relent=d.word(64,'relenting','She agrees, folds her work together and bends to see Peter’s answer.')
  const figures=d.word(65,'our figure','Turn sideways and describe a stout waist that neither possesses.')
  const own=d.word(66,'our own progeny','Wendy embraces the spread of small faces with one open hand.')
  const trueAt=d.word(67,'True, true','Two precise assents, first to Wendy and the other to the little partner.')
  const permit=d.word(68,'could dance','Spring back to leave a lane for the bed.')
  const change=d.word(68,'put on','Each turns away. Exchange complete fitted outfits in the turn of a skirt.')
  const night=d.word(68,'nighties','Let the white hems flare in a wave, youngest bringing up the end.')
  const first=d.word(68,'first','Restrain them on the very edge of the first figure.')

  d.s.view(1.01,1.42,3.76,-2.25,1.14)
  focus(d,'The last homecoming',p=>face(p<me?peter:curly))
  focus(d,'The invitation',p=>face(p<mummy?twin1:p<saturday?w:p<relent?slightly:p<permit?peter:michael),true)
  const grip=(p:number)=>hold(p,49,ready,haul,out)
  const rickety=(p:number)=>hold(p,best,scandal,rattle,mummy)
  const advance=(p:number,i:number)=>clamp(ramp(p,change,first)*2.46-.19*i)
  const offer=(p:number)=>hold(p,twin,dance,grant,best)
  const feast=(p:number,i:number)=>clamp(ramp(p,nutsAt,time)*1.62-.081*i)
  const take=(p:number)=>hold(p,spoil,old,hang,release)
  const turnAt=(p:number)=>ease(p,old,hang)

  d.block((p,t)=>{
    h.peter(1-ease(p,out,again))
    h.curtains(0)
    h.pot(0)
    h.lamp(1-.14*ease(p,count,permit),.048*peak(p,ready,haul,out))
    h.bed(ease(p,trueAt,night))
    h.fire(.65+.35*ease(p,saturday,figures))
    w.watch(p<me?peter:p<twin?michael:p<mummy?twin1:p<armful?peter:p<relent?slightly:p<permit?peter:curly)
    sit(w,work,turn(half,2.48,peak(p,me,whisper,complain)))
    w.mood.brow=.53*peak(p,mummy,armful,saturday)
    w.mood.tilt=.25*peak(p,time,spoil,old)-.19*peak(p,complain,twin,dance)
    w.mood.bend=.16+.13*peak(p,doIt,relent,figures)
    w.mood.smile=.19+.55*peak(p,time,spoil,old)+.39*ease(p,doIt,relent)

    peter.route(p,[49,4.78,-2.35,-half,.265],[ready,4.47,-2.35,-half],[haul,3.91,-2.35,-half],
      [out,3.25,-2.25,-1.26],[again,3.25,-2.25,half],[nutsAt,3.25,-2.25,-.94],[time,3.25,-2.25,-1.17],
      [spoil,3.68,-1.55,1.98],[old,3.871,-1.495,half],[release,3.871,-1.495,half],
      [me,2.59,-.64,-1.29],[twin,.95,.08,-1.42],[you,.95,.08,-1.42],[best,1.13,.32,-.98],
      [rattle,.88,.45,-1.29],[mummy,.82,.58,-1.74],[saturday,-.17,.86,-1.72],
      [count,-.79,.81,-1.75],[special,-1.41,.24,-1.51],[doIt,-1.64,.12,-1.42],
      [figures,-1.83,-.16,-.99],[own,-1.94,-.41,-.89],[trueAt,-2.36,-.61,-1.1],
      [night,-3.15,-.28,-half])
    peter.watch(p<haul?john:p<out?nibs:p<nutsAt?vec(4.78,1.37,-2.35):p<time?tootles:
      p<old?w:p<release?rack:p<twin?curly:p<mummy?twin1:p<trueAt?w:twin1)
    const shuffled=sin(17*pi*ramp(p,scandal,mummy))*rickety(p)
    peter.mood.bend=-.12*grip(p)+.32*rickety(p)-.16*peak(p,relent,figures,own)
    peter.mood.lean=.057*shuffled+.18*peak(p,you,best,scandal)
    peter.mood.brow=-.62*rickety(p)
    peter.mood.smile=.39+.34*peak(p,ready,haul,again)-.61*rickety(p)
    peter.mood.nod=.13*sin(4*pi*ramp(p,trueAt,permit))
    peter.pose('dance',peak(p,dance,grant,you)+peak(p,you,best,scandal)+peak(p,special,doIt,relent))
    peter.pose('brace',.54*rickety(p))
    peter.pivot.rotation.y+=1.93*peak(p,you,best,scandal)+.06*shuffled

    const landing = [[1.41,-1.12],[1.74,-1.86],[2.29,-1.38],[2.634,-2.47],[2.039,-2.87],[2.72,-1.931],[3.03,-.998]]
    const listening = [[-2.98,-1.74],[.348,.194],[-1.23,2.11],[-.15,1.63],[-2.054,.01],[-1.92,1.246],[-2.19,1.94]]
    party.forEach((name,i)=>{
      const a=c[name], [u,v]=nightLine[i]
      const dress=advance(p,i)
      if (dress>=.5) a.wear(nights[name])
      if (a===michael) {
        const rise=d.u(p,complain,mummy)
        if (p<complain) rock(h,a,.027*sin(t*2.1)*peak(p,me,whisper,complain))
        else {
          h.cradle(0)
          a.place(mix(-3.55,-2.56,rise),mix(-1.9,-.21,rise),half,(1-rise)*seatY(a,.62)+.91*sin(pi*rise))
          a.pose('sit',1-rise)
          a.fly(sin(pi*rise))
        }
        if (p>=mummy) a.route(p,[mummy,-2.56,-.21,-.71],[armful,-2.51,.19,-1.03],
          [saturday,-2.397,-.45,1.44],[count,-1.91,-.56,1.39],[special,-.73,1.48,-1.41],[permit,u,v,-2.04])
      } else {
        const [x,z]=doorLine[i], [X,Z]=landing[i], [lx,lz]=listening[i]
        const puller=a===john||a===nibs
        const start= puller?4.014:x
        a.route(p,[49,x,z,half],[ready,start,z,half],[haul,mix(start,X,.46),mix(z,Z,.46),half],[out,X,Z,[3.25,-2.25]],
          [boysAt,X,Z,[3.25,-2.25]],[a===curly?me:twin,lx,lz,a===curly?[-3.55,-1.9]:[.95,.08]])
        if (puller) {
          a.pose('brace',.58*grip(p))
          a.mood.bend=-.17*grip(p)
        }
        if (a===curly && p>=me) {
          a.route(p,[me,lx,lz,-1.85],[whisper,-3.011,-1.815,-half],[complain,-2.81,-1.57,.15],
            [mummy,-2.15,1.11,-1.98],[armful,-2.45,.754,-1.91],[saturday,-2.13,1.178,-2.06],
            [count,-2.17,1.76,1.82],[special,-1.4,1.79,2.81],[permit,u,v,-1.97])
          a.mood.bend=.19*peak(p,me,whisper,complain)
          a.mood.lean=.25*peak(p,me,whisper,complain)
        } else if (a===twin1 && p>=twin) {
          a.route(p,[twin,lx,lz,1.77],[you,lx,lz,1.77],[best,.48,.81,2.19],[mummy,.25,.71,-1.64],
            [saturday,-.17,1.51,-1.49],[count,-1.15,1.64,-1.64],[special,-.46,.76,-1.72],[permit,u,v,-1.9])
          a.mood.bend=.32*peak(p,twin,dance,grant)
          a.mood.brow=.67*peak(p,grant,you,best)
        } else if (a===slightly && p>=saturday) {
          a.route(p,[saturday,-2.28,.754,-2.02],[count,-1.91,1.15,2.86],
            [special,-.49,2.19,1.66],[permit,u,v,-1.6])
          a.mood.bend=.26*peak(p,armful,saturday,count)
          a.mood.tilt=.21*peak(p,saturday,count,special)
        } else if (p>=mummy) {
          a.route(p,[mummy,lx,lz,-half],[saturday,lx,lz,[-2.91,.46]],[special,u+.22,v+.57,-half],[permit,u,v,-half])
        }
      }
      const witness=p<again?peter:p<time?tootles:p<me?w:p<twin?michael:p<mummy?twin1:p<saturday?w:p<doIt?slightly:peter
      a.watch(a===witness?peter:witness)
      if (a===michael||a===curly) a.watch(a===michael?curly:michael,peak(p,release,whisper,complain))
      a.mood.smile=.24+.4*peak(p,nutsAt,time,old)+.41*peak(p,trueAt,night,69)
      a.mood.swing+=sin(pi*dress)*.87
      a.mood.wind=.35*sin(pi*dress)
      a.pivot.rotation.y+=2*pi*ease(dress,0,1)
      a.pose('dance',sin(pi*dress)*.71)
    })
  })
  d.contact(p=>{
    if (p<complain) inBasket(michael)
    const takeHands=grip(p)
    join(peter,'right',john,'right',takeHands,-.094)
    join(peter,'left',nibs,'left',takeHands,-.063)
    const pour=hold(p,haul,nutsAt,boysAt,time)
    const palm=peter.hand('left',reach(peter,.11,.914,.321),pour,.39)
    // A second nut for the boy in the cradle travels all the way across
    // the room in Curly's other hand before he whispers.
    nuts.forEach((shell,i)=>{
      const receive=feast(p,i), courier=i===7, a=courier?curly:c[party[i]]
      const open=hold(p,nutsAt,boysAt,time,spoil)
      const chewAt=i===0?me:i===1?old:mix(time,spoil,i/8)
      const chew=peak(p,time,chewAt,chewAt+.17)
      const position=reach(a,courier?-.141:.105,.878,.241)
      const grip = a.hand(courier?'right':'left',position.lerp(a.at('lips',0,0,.033),courier?0:chew),
        courier?hold(p,nutsAt,boysAt,me,whisper):Math.max(open,chew),.59)
      const end = courier?michael.hand('left',grip,peak(p,release,me,whisper),.67):grip
      const handoff=ease(p,me,whisper)
      shell.visible=p>=nutsAt && p<(courier?complain:chewAt+.11)
      shell.position.copy(palm).add(vec(.034*sin(i),.014+.019*(i%2),.035*sin(4*i))).lerp(grip,receive)
      shell.position.y+=.524*sin(pi*receive)
      shell.rotation.set(receive*7,i,receive*3)
      if (courier) shell.position.lerp(end,handoff)
    })
    peter.hand('left',reach(peter,.19,1.15,.19),peak(p,boysAt,time,spoil),.04,.0)
    // The grip travels with the belt until he lifts it. The dead stop in
    // the two horn cradles is independent of his retreating wrist.
    const hand=take(p), lift=turnAt(p)
    const belt=peter.at('hips',-.215,.04,.03)
    const target=belt.clone().lerp(rack,lift)
    target.y+=.29*sin(lift*pi)
    const gunHand=peter.hand('right',target,hand,.94,.71)
    gun.position.copy(belt).lerp(gunHand,hand).lerp(rack,ease(p,hang,release))
    gun.rotation.set(mix(1.41,0,lift),turn(peter.yaw,0,lift),0,'YXZ')
    ask(curly,peak(p,whisper,complain,twin))
    michael.hand('right',michael.at('lips',-.048,.006,.051),peak(p,me,whisper,complain),.03)
    join(twin1,'left',peter,'right',offer(p),-.16)
    peter.hand('right',peter.at('waist',-.107,-.018,-.136),rickety(p),.37)
    peter.hand('left',peter.at('calfL',0,.064,.044),rickety(p),.24)
    for (const s of sides) {
      twin1.hand(s,reach(twin1,sign(s)*.16,.99,.309),peak(p,rattle,mummy,armful),.09)
      peter.hand(s,peter.at('waist',sign(s)*.173,.02,.17),peak(p,relent,figures,own),.23)
    }
    const embrace = peak(p,mummy,armful,saturday)
    const sew = 1-Math.max(hold(p,mummy,armful,armful,saturday),hold(p,doIt,relent,own,trueAt))
    stitch(3*d.u(p,49,time)+3*d.u(p,old,dance)+4*d.u(p,saturday,doIt),sew,0,peak(p,time,spoil,old))
    w.hand('right',michael.at('armR'),embrace,.21)
    w.hand('left',curly.at('armL'),embrace,.22)
    w.hand('right',reach(w,-.197,.951,.235),peak(p,figures,own,trueAt),.09)
    slightly.hand('left',slightly.at('lips',.056,.022,.042),peak(p,armful,saturday,count),.24)
    for (const a of [twin2,john]) {
      const amount=hold(p,saturday,count,special,doIt)
      const tally = clamp(ramp(p,count,special)*1.41-(a===john?.4:0))
      const palm=a.hand('left',a.at('chest',.092,.03,.302),amount,mix(.08,.71,tally))
      a.hand('right',palm.add(vec(.027*sin(17*tally),.017,.016)),amount,.84,.02)
    }
  })
}
