import { pi } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import { tether } from './chain'
import { crossing, pace } from './crossings'
import { knob, supper, type Square } from './dinner'
import { hinge } from './joinery'

export function alarm(d:Direction,set:Square) {
  const start = d.cue(151,'Hold the D still under the little finger; close the last iron link on it.')
  const tied = d.word(151,'up again','Liza tests her handiwork. The loose iron swings below her hand.')
  const bark = d.word(151,'ceased to bark','Nana barks twice, the second time looking past Liza at the back door.')
  const wish = d.word(151,'Bring master','Prick up at the threat, turn towards 27, and invite the promised summons.')
  const wanted = d.word(151,'just what she wanted','One hopeful step after the cook. Wag for the first time since the nursery.')
  const safe = d.word(151,'charges were safe','An anxious upward glance, then round to Liza with a paw to spare.')
  const left = d.word(151,'Liza returned','Liza turns on her heel; the raisin is still on her cheek.')
  const puddings = d.word(151,'puddings','Slip into the kitchen. The dog waits for a last change of mind.')
  const alone = d.word(151,'no help','Sink the hindquarters. Fix on the gap in the yard wall.')
  const strain = d.word(151,'strained and','One tremendous pull. Pick all but the last inch of iron off the ground.')
  const again = d.word(151,'strained at','Recoil a pace and charge a second time, shoulders down.')
  const taut = d.word(151,'until at last','The whole line has taken her weight. Give it one more wrench.')
  const snap = d.word(151,'broke it','The post end recoils into the yard; the short length on the D follows her.')
  const away = d.word(151,'another moment','Fly through the mews, clearing the brick return and the narrow kerb.')
  const road = d.word(151,'burst','Cut diagonally across the street. Hearing the clatter, the maid opens to her.')
  const door = d.word(151,'dining-room','Slide through 27 under the maid’s hand, already turning towards the parents.')
  const inRoom = d.word(151,'of 27','Stop on the bare boards before the cloth. All the talk stops too.')
  const leap = d.word(151,'flung up','Rock back on two planted feet. The forepaws clear the table line.')
  const heaven = d.word(151,'to heaven','Hold the paws high until Mary does the same with her hands.')
  const signal = d.word(151,'most expressive','The hostess offers reassurance and immediately doubts it herself.')
  const meaning = d.word(151,'communication','Bring the paws down hard. Face the street to show them the way.')
  const parents = d.word(151,'Mrs. Darling knew','Recognition in Mary’s face, then in George’s, when he looks at her.')
  const awful = d.word(151,'something terrible','Forget dinner. George cuts behind the dog; Mary is already in the aisle.')
  const nursery = d.word(151,'their nursery','Turn for the door. The hostess extends a hand after them.')
  const goodbye = d.word(151,'without a good-bye','A parting word catches in the open mouth of the hostess.')
  const rush = d.word(151,'rushed','Through the portico. Nana is almost in the road before either shoe is out.')
  const street = d.word(151,'the street','A double take as they come into the light from across the square.')
  const ten = d.cue(152,'The old house is still shut. Look for a movement three floors up.')
  const curtains = d.word(152,'behind the curtains','The three quick breaths remembered in the suddenly empty silence.')
  const peter = d.word(152,'Peter Pan','The light above is no longer the colour they left behind them.')
  const minutes = d.word(152,'in ten minutes','Lean into the next run. It has been much too long.')

  const {s} = d
  const nana = animal(s,'nana'), D=nana.root.getObjectByName('collar')!
  const liza = d.actor('lizaPudding',-.493,-14.83)
  // The speck on her cheek is fitted to the speaking face. The other
  // currants are in the little cup beside the actual bowl in No. 14.
  const currants = vec(-2.01,.899,-11.309)
  const mary = d.actor('maryEvening',-1.21,11.29)
  const george = d.actor('georgeEvening',-1.184,9.86)
  const meal = supper(d)
  const chain = tether(d,nana,set.ring,false)
  const flight = crossing([.156,-14.828],[1.89,-14.52],[2.98,-14.46],[3.655,-14.11],
    [3.749,-12.925],[3.75,-8],[3.669,-6.712],[3.319,-5.383],[2.175,-4.58],
    [.935,-2.982],[-.318,2.841],[-.298,5.252],[-.27,7],[-.22,9.041],[-.292,10.511])
  const lead = crossing([-.292,10.511],[.269,9.38],[-.203,7.67],[-.178,6.108],[-.39,4.11])
  const window = vec(-2,10.27,-7)
  const f = (p:number) => pace(ramp(p,snap,inRoom),.14,.113)
  const alert = (p:number) => hold(p,leap,heaven,signal,meaning)
  const recoil = (p:number) => ease(p,snap,snap+.012)
  const exit = (p:number) => pace(ramp(p,awful,rush))
  const guide = hinge(s.live,'Nana’s warning')
  d.guide(guide)
  d.guide(mary,undefined,true)

  d.block((p,t)=>{
    const snapBack = peak(p,strain,again,taut)
    const tension = .324*ease(p,wanted,safe)+.578*ease(p,alone,strain)-.396*snapBack+.098*ease(p,again,snap)
    const tug = peak(p,(alone+strain)*.5,strain,again)+hold(p,again,taut,snap,snap+.008)
    const pull = hold(p,puddings,alone,snap,snap+.009)
    const yelp = peak(p,tied,bark,wish)+peak(p,wish,(wish+wanted)*.5,wanted)
    const walkOut = lead(exit(p))
    const dash = flight(f(p))
    const going = p>meaning ? walkOut : dash
    const yawn = ease(p,inRoom,leap)
    const yaw = turn(going.yaw,-1.44,yawn*(1-ease(p,meaning,awful)))
    if (p<=snap) {
      nana.root.position.set(mix(-.922,.156,tension),0,mix(-15.371,-14.828,tension))
      nana.root.rotation.y = turn(.537,dash.yaw,ease(p,safe,alone))
    } else {
      nana.root.position.set(going.x,0,going.z)
      nana.root.rotation.y = yaw
    }
    const ground = going.distance
    nana.sample({phase:t,stride:(ground+1.2*tension)/.74,walk:going.weight+.29*tug*(1-going.weight),
      bite: .83*yelp+.55*alert(p),paw: .49*peak(p,wanted,safe,left),
      rear:alert(p),shake:.39*tug+.21*peak(p,heaven,signal,meaning),
      pitch:-.29*yelp+.26*tug-.63*peak(p,wanted,safe,left)-.42*alert(p)-.46*ease(p,rush,street),
      turn:-.34*peak(p,left,puddings,alone)+.5*peak(p,leap,heaven,meaning),crouch:.32*pull,
      tail: .39*peak(p,wish,wanted,left)+.104*going.weight})
    liza.route(p,[start,-.685,-14.755,-2.836],[tied,-.694,-14.706,-2.61],[wanted,-.38,-14.458,-2.74],
      [left,-.289,-14.411,-.28],[puddings,-.034,-12.909,.017],[alone,.033,-11.137,-.61],
      [strain,-1.056,-10.661,-1.42],[again,-1.936,-10.724,-2.813],[taut,-2.17,-10.886,pi])
    liza.pose('crouch',.488*(1-ease(p,tied,bark)))
    liza.pose('argue',.52*peak(p,bark,wish,wanted))
    liza.watch(D,1-ease(p,safe,left))
    liza.watch(currants,ease(p,alone,strain))
    liza.mood.bend=.135*ease(p,strain,taut)
    liza.mood.brow = -.47+.192*tug
    liza.mood.tilt = -.083*peak(p,tied,bark,wish)

    const unlock = ease(p,road-.009,door)
    set.door14(0)
    set.door27(unlock)
    const open = hold(p,away,road,door,inRoom)
    const hand = knob(27,unlock,true)
    meal.maid.place(mix(1.342,hand.x-.292,open),mix(9.721,hand.z+.391,open),[hand.x,hand.z])
    meal.maid.mood.bend = .15*peak(p,road,door,inRoom)
    meal.maid.watch(nana.jaw)
    meal.table(p,ease(p,door,inRoom),ease(p,inRoom,heaven),nana.jaw)

    // The first impulse is to go to Nana. Only when she wheels about does
    // Mary take the shortest line out, with George one shoe behind her.
    const alarm = ease(p,heaven,meaning)
    const beyond = d.u(p,street,minutes)
    mary.route(p,[start,-1.21,11.29,[-3.35,12.6]],[door,-1.21,11.29,-1.12],
      [leap,-1.197,11.257,2.317],[parents,-.873,11.112,2.312],
      [awful,-.812,10.538,pi],[nursery,-.77,9.321,2.94],
      [goodbye,-.418,7.79,pi],[rush,-.392,6.385,-3.02],[street,-.566,5.414,-3.021],
      [minutes,-.711,5.12,-3.044])
    george.route(p,[start,-1.184,9.86,[-3.35,12.6]],[door,-1.184,9.86,-.54],
      [inRoom,-1.218,9.86,.992],[meaning,-1.301,9.69,1.099],[parents,-1.32,9.44,.541],
      [awful,-1.271,9.15,2.813],[nursery,-.977,8.394,2.312],
      [goodbye,.231,7.876,pi],[rush,.27,6.843,pi],[street,.33,5.958,pi],[minutes,.34,5.446,3.038])
    mary.watch(meal.hostess,1-ease(p,road,inRoom))
    mary.watch(nana.jaw,hold(p,road,inRoom,awful,nursery))
    george.watch(meal.guest,1-ease(p,road,inRoom))
    george.watch(nana.jaw,hold(p,door,inRoom,heaven,meaning))
    george.watch(mary,hold(p,signal,meaning,goodbye,rush))
    for (const a of [mary,george]) {
      a.watch(window,ease(p,rush,curtains))
      a.mood.brow = .71*alarm
      a.mood.bend = -.119*alert(p)+.13*peak(p,awful,nursery,rush)+.11*beyond
      a.mood.jaw = .17*alert(p)+.21*peak(p,curtains,peter,minutes)
      a.mood.smile = .193*(1-ease(p,road,leap))
      a.mood.grief = .369*alarm
    }
    mary.pose('brace',.646*alert(p))
    george.pose('brace',.326*peak(p,signal,meaning,parents))
    george.mood.tilt = -.11*peak(p,ten,curtains,peter)
  })
  d.contact((p,t)=>{
    const collar=chain(recoil(p),Math.max(flight(f(p)).weight,lead(exit(p)).weight),t,ease(p,again,snap))
    liza.hand('right',collar,1-ease(p,tied,bark),.9,.69)
    liza.hand('left',collar.clone().lerp(set.ring,.036),1-ease(p,start,tied),.79,.63)
    liza.hand('right',currants,hold(p,again,snap,inRoom,heaven),.46,.196)
    const open=hold(p,away,road,door,inRoom)
    meal.maid.hand('left',knob(27,ease(p,road-.009,door),true),open)
    meal.hostess.hand('right',meal.hostess.local(-.388,1.186,.54),hold(p,awful,nursery,goodbye,rush),.071)
    mary.hand('left',mary.at('lips',0,0,.043),hold(p,heaven,signal,parents,awful),.128)
    guide.position.copy(point(nana.jaw,0,.312,0))
  })
}
