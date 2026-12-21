import { Quaternion, type Vector3 } from 'three'
import { sequence } from '../../../furniture/workshop'
import { boys, east, eyes, tally, west, type Boy, type Marks } from '../cabin/company'
import { ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { flax, ink, ivory, joint, oak, work } from '../props/bench'
import { beach, waterline } from '../ship/sea'
import { aside, type Company } from './company'
import { fringe } from './farewell'
import { position } from './steel'

const { PI,sin,cos } = Math
const semicircle: Marks<Boy> = {
  johnIsland:[-1.07,1.49], michaelIsland:[-.716,.973], tootles:[-1.92,1.582], nibs:[-2.386,1.023],
  slightly:[-2.43,.229], curly:[-2.011,-.369], twin1:[-1.389,-.581], twin2:[-.765,-.261],
}
// Left and right pairs share an aisle but never a berth. The deep berths
// board first. Head end is always towards the bow.
const stations: Record<Boy,[x:number,z:number,side:number,bed:number,end:number]> = {
  johnIsland:    [-1.341,11.865, 1,1.48,-12.45],
  michaelIsland: [-.609,12.063, 1, .46,-10.05],
  tootles:       [-.041,11.811,-1, .46,-12.45],
  nibs:          [-2.052,11.618,-1,1.48,-12.45],
  slightly:      [-1.997,10.889, 1,1.48,-10.05],
  curly:         [-1.168,10.884,-1, .46,-10.05],
  twin1:         [-.493,10.855,-1,1.48,-10.05],
  twin2:         [.253,10.911, 1, .46,-12.45],
}

/** Two other people know how far out Slightly's arithmetic was.
 * Follow them across the actual shallows. A wicker cradle comes into
 * Starkey's arms; on the other path Smee rehearses his new profession. */
function shore(d: Direction) {
  const two = d.word(99,'two reached','Two wet heads in the channel, going in different directions.')
  const surf = d.word(99,'shore','The swimmers find their feet on the rising sand.')
  const stop = d.word(99,'captured','The scout arrests Starkey with a hand on the sleeve.')
  const nurse = d.word(99,'nurse','The other hand has brought a covered cradle. The pirate is obliged to take it.')
  const charge = d.word(99,'papooses','Rock it, with a dismayed glance down at the quiet bundle.')
  const escape = d.word(99,'Smee','The bo’sun goes on past them and up the farther path.')
  const specs = d.word(99,'spectacles','Fit the crooked spectacles straight. He has not lost those.')
  const boast = d.word(99,'only man','Both thumbs towards himself; his imaginary audience is getting larger.')
  const feared = d.word(99,'feared','An elaborate bow, taking care to keep the glasses on.')
  const starkey = d.actor('starkey',12,-.863,east)
  const smee = d.actor('smee',13,-3.613,east)
  const scout = d.actor('scout',23,-.863,west)
  const basket = joint(d.s.live,'Starkey’s new charge')
  work(basket,'Bent ash cradle with woven walls','oak',m=>{
    for (const k of [-1,1]) {
      m.tube(oak,sequence(24,i=>[k*139,23*(2*i/23-1)**2-94,251*(2*i/23-1)]),8,9)
    }
    m.bead(oak,[0,-34,0],[159,53,243],42,12)
    for (let j=0;j<14;j++) m.tube(j===13?oak:flax,sequence(111,i=>{
      const a = i*2*PI/111
      const w = 1+.017*sin(a*24+j*PI)+.009*(j-12)
      return [171*w*sin(a),-63+8.6*j,257*w*cos(a)]
    }),4.64,7,0,true)
    for (let j=0;j<24;j++) {
      const a=j*PI/12
      m.tube(oak,[[148*sin(a),-69,228*cos(a)],[171*sin(a),54,257*cos(a)]],4,7)
    }
  })
  work(basket,'Hood and turned-down blue hem','cloth',m=>{
    m.bead(ivory,[0,21,0],[156,66,241],46,23)
    for (const k of [-1,1]) m.tube(ink(0x497579),sequence(32,i=>{
      const x=2*i/31-1
      return [143*x,24+63*Math.sqrt(1-x*x),k*41+x*24]
    }),4,7)
  })
  const bank = (z:number,r:number) => vec(beach(z)+r,waterline+.21*r,z)
  const at = bank(-.863,1.43), from = bank(-.863,2.113)
  d.block((p,t)=>{
    for (const a of [starkey,smee]) {
      const first = a===starkey, depth = first ? -.863 : -3.613
      const arrive = ease(p,99,first ? stop : nurse), dry = ease(p,two,first ? surf : stop)
      const go = first ? 0 : ease(p,escape,boast)
      const z = depth+1.27*go, distance = (first ? 9.43 : 7.82)*arrive+2.951*go
      const x = (first ? 12 : 13)+distance
      const y = mix(waterline-.482,bank(z,x-beach(z)).y,dry)
      a.place(x,z,east-.75*go,y,1.226*(1-dry))
      a.stride(distance,dry*(1-ease(p,surf,stop))+sin(go*PI))
      a.fly(1-dry,.93)
      a.mood.damp = 1-.31*go
      a.mood.bend = dry*(.17*peak(p,surf,stop,nurse)-.028)+.084*(1-dry)*sin(t*3)
    }
    const caught = ease(p,surf,stop)
    scout.place(from.x+.74*(1-caught),from.z,west,from.y+.155*(1-caught))
    scout.stride(.74*caught,sin(PI*caught))
    scout.watch(starkey)
    const care = ease(p,stop,charge)
    starkey.mood.grief = .54*care
    starkey.mood.brow = .614*peak(p,surf,stop,nurse)
    starkey.mood.bend += .25*care
    starkey.watch(vec(at.x+.23,at.y+1,at.z),care)
    starkey.watch(scout,1-care)
    smee.mood.smile = .697*hold(p,escape,specs,boast,100)
    smee.mood.bend += .718*peak(p,boast,feared,100.091)
    smee.mood.brow = .47*peak(p,specs,boast,feared)
    smee.mood.nod = -.18*peak(p,specs,boast,feared)
  })
  d.contact((p,t)=>{
    const nurseNow = ease(p,stop,nurse), cradle = ease(p,nurse,charge)
    basket.position.copy(scout.at('chest',.026,-.163,.307))
      .lerp(starkey.at('chest',0,-.24,.354),nurseNow)
    basket.rotation.x = .168*cradle*sin(t*2.1)
    scout.hand('left',starkey.at('armR'),hold(p,surf,stop,nurse,charge),.45)
    scout.hand('right',point(basket,0,-.07,.086),1-cradle,.37,.23,vec(0,1,0))
    for (const k of [-1,1]) {
      const side = k<0?'right':'left'
      starkey.hand(side,point(basket,0,-.081,-.144*k),nurseNow,.25,.19,vec(0,1,0))
      smee.hand(side,smee.at('chest',.096*k,.073,.19),peak(p,specs,boast,feared),.77)
    }
    smee.hand('right',smee.at('eyeR',-.068,.012,.042),peak(p,escape,specs,boast),.44,.18)
  })
}

// Correct the sight line, not the length of an index finger. The bend
// starts at the base knuckle; all three links still animate together.
function indicate(a: Performer, grip: Vector3, target: Vector3, weight: number) {
  if (!weight) return
  a.hand('right',grip,weight,.86,.021,vec(0,-1,0),target.clone().sub(grip))
  for (const joint of ['f21R','f22R']) {
    const knuckle = a.part(joint), frame = knuckle.parent!
    const direction = (v: Vector3) => frame.worldToLocal(v).sub(knuckle.position).normalize()
    const aim = new Quaternion().setFromUnitVectors(direction(a.at('f23R')),direction(target.clone()))
    knuckle.quaternion.premultiply(new Quaternion().slerp(aim,weight))
  }
}

export function bunks({d,set,child,wendy,peter,knife}: Company) {
  d.s.view(-1.51,3.835,-3.335,1.21,1.025)
  const {slightly,michaelIsland:michael} = child
  position(knife,aside.dagger)
  const guide = joint(d.s.live,'Wendy · from the watch to Long Tom')
  d.guide(slightly)
  d.guide(guide,'Wendy Darling',true)
  d.cue(99,'Slightly takes the last ripple for a seventeenth tally.')
  const tallyEnd = d.word(99,'sang out','Sing the figure out with both hands, a little too pleased to check it.')
  const count = d.word(99,'Fifteen','John tries it over on his fingers; the twins have already lost count.')
  shore(d)
  const stand = d.cue(100,'Wendy stays where she has stood, looking only at Peter.')
  const eyesWet = d.word(100,'glistening','Blink once; the moisture remains below the lids.')
  const forward = d.word(100,'prominent','Step into the space the boys have left for her.')
  const praise = d.word(100,'praised','Turn first to one half of the company, then the other with precisely the same bow.')
  const equal = d.word(100,'equally','Include Peter at the back; Michael has got hold of her sleeve.')
  const thrill = d.word(100,'shuddered','She draws in her breath and shivers all over, laughing.')
  const show = d.word(100,'showed her','Michael leads her to the very plank, bending low to indicate it.')
  const spot = d.word(100,'place','Her eyes follow his finger. A second little shiver.')
  const come = d.word(100,'took them','Beckon over the shoulder and take the lead. Through the cabin door in pairs.')
  const cabin = d.word(100,'cabin','The cabin lamp is up. Pass the rug and gather below the watch.')
  const finger = d.word(100,'pointed','Wendy rises a few inches to put a finger against the minute hand.')
  const watch = d.word(100,'his watch','Eight boys look up the line of her arm at the little white face.')
  const hour = d.word(100,'half-past','Wendy drops her hand as if the watch itself had spoken.')
  const biggest = d.word(101,'biggest','Each boy seems suddenly to realise how tired he is.')
  const off = d.word(101,'got them','File out, low through the door, then take the short way past the mast.')
  const beds = d.word(101,'bunks','The first pair turn sideways at the foot of the far berths.')
  const quick = d.word(101,'quickly','The twins divide, one to each tier. Michael takes the low starboard berth.')
  const except = d.word(101,'all but','Count eight sleeping faces. The captain has elected to keep watch.')
  const strut = d.word(101,'strutted','Peter makes his last very grand crossing, chest out and chin high.')
  const turn = d.word(101,'down on','Pivot on one heel. Only half a pace left in him now.')
  const sink = d.word(101,'fell asleep','The knees give first; let him uncurl on the clean planks.')
  const gun = d.word(101,'Long Tom','His head comes to rest beside the gun carriage.')
  const dream = d.word(101,'dreams','A hitch in the breathing. The same fist he curled in triumph clenches again.')
  const cry = d.word(101,'cried','Eyes still tightly shut. Wendy bends over him and reaches under his head.')
  const sleep = d.word(101,'sleep for','Catch him as the second sob lifts his shoulders.')
  const holdHim = d.word(101,'held him','Gather him up, one hand behind his head, the other across the shoulder.')
  const tight = d.word(101,'tightly','Wendy draws him into the crook of her arm. His hand uncurls against her sleeve.')
  const dial = point(set.watch,0,-.028,.012)
  const plank = vec(-.512,.006,.692)

  d.block((p,t)=>{
    const pointAt = hold(p,cabin,finger,100.936,hour)
    const shiver = peak(p,equal,thrill,show)+.64*peak(p,show,spot,100.688)
    const delighted = hold(p,eyesWet,praise,spot,come)
    const nod = peak(p,forward,praise,equal)+peak(p,praise,equal,thrill)
    const shelter = d.u(p,101.715,cry)
    const hug = d.u(p,sleep,holdHim)
    const weeping = hold(p,dream,cry,101.91,tight)
    const catchBreath = peak(p,dream,cry,101.839)+peak(p,101.839,sleep,101.884)
    const soften = ease(p,holdHim,tight)
    wendy.route(p,[99,-.89,-1.12,west],[stand,-.89,-1.12,west],[eyesWet,-.846,-.733,west],
      [forward,-1.361,.371,-1.54],[praise,-1.343,.463,-.97],[equal,-1.303,.461,.44],
      [show,-.991,.477,.78],[spot,-.987,.483,.78],[100.677,-.842,1.513,.22],
      [come,-.14,7.672,0,.193],[cabin,-.096,11.634,-.092,.184],[finger,-.612,13.022,-.287,.168],
      [hour,-.612,13.022,-.287,.168],[biggest,-.737,12.361,PI,.214],
      [off,.133,7.391,PI,.256,.23],[101.241,-.273,.069,PI,.519,.34],
      [beds,-1.086,-4.111,PI,.325,.29],[101.325,.026,-8.712,PI,.184],
      [except,1.286,-9.847,east],[strut,1.229,-9.67,.08],[turn,.037,-8.312,0,.18],
      [sink,-1.286,-3.5,0,.43,.371],[101.642,-2.223,-.37,-.634,.285],
      [gun,-3.217,.338,west],[dream,-4.237,.116,PI],[102,-4.237,.116,PI])
    wendy.fly(hold(p,100.648,come,100.756,cabin)*.64+hold(p,biggest,off,beds,except)*.87
      +hold(p,strut,turn,sink,gun)*.87,.19)
    wendy.pose('kneel',shelter)
    wendy.mood.bend = .11*nod+.176*shiver-.081*pointAt+.582*shelter+.145*hug
    wendy.mood.lean = .047*shiver*sin(32*t)+.083*hug
    wendy.mood.tilt = .076*delighted-.133*pointAt+.139*hug
    wendy.mood.brow = .59*pointAt+.43*shiver+.38*shelter
    wendy.mood.nod = .17*nod+.182*pointAt+.18*shiver*cos(t*24)-.029*hug
    wendy.mood.smile = .114+.577*delighted-.23*pointAt+.121*soften
    wendy.mood.grief = .274*weeping
    wendy.mood.lids = .93*peak(t,d.phase(eyesWet)-.09,d.phase(eyesWet),d.phase(eyesWet)+.138)+.26*hug
    wendy.mood.jaw = .251*shiver
    eyes(d,wendy,t,peter,[forward,child.nibs],[praise,child.twin1],[equal,michael],[show,plank],
      [come,dial],[hour,michael],[off,vec(0,1,-8.5)],[quick,michael],[strut,peter])
    for (const [i,key] of boys.entries()) {
      const a = child[key]
      const [x,z] = semicircle[key], [cx,cz,side,level,end] = stations[key]
      const delay = .009*i, lane = side*.219
      const outbound = end===-12.45 ? i*.003 : .036+i*.004
      const arrival = (end===-12.45 ? beds : quick)+.018+i*.0068
      const tuck = ease(p,arrival,arrival+.046)
      const rest = ease(p,arrival-.026,arrival+.037)
      // Rest the temple on the bolster, irrespective of the boy's height.
      const z0 = end-.748+a.scale*(key==='johnIsland' ? 1.54 : key==='michaelIsland' ? 1.51 : 1.49)
      a.route(p,[99,...fringe[key],west],[count,...fringe[key],[-4.36,1.11]],
        [99.73,...semicircle[key],[-.89,-1.12]],[forward,x,z,[-1.31,.42]],
        [100.63+delay,x,z,[-.74,.489]],
        [100.711+delay,lane,5.319,0,.214],[100.746+delay,lane,7.814,0,.184],
        [100.791+delay,lane,9.772,0,.17],[100.845+delay,cx,cz,[-.9,13.55]],
        [101.036+outbound,cx,cz,[-.9,13.55]],[101.066+outbound,lane,9.745,PI,.18],
        [101.088+outbound,lane,7.38,PI,.217],[101.149+outbound,lane,1.06,PI,.412,.36],
        [101.193+outbound,side*1.084,-3.346,PI,.417,.377],
        [101.236+outbound,lane,-8.744,PI,.17],
        [arrival,side*1.179,z0,0,level+.174,-1.484],
        [arrival+.046,side*2.14,z0,0,level+.068,-1.499])
      const fly = hold(p,100.639+delay,100.712+delay,100.791+delay,100.845+delay)
        +hold(p,101.036+outbound,101.066+outbound,arrival-.06,arrival-.009)
      a.fly(fly,.17+.068*(i%4))
      a.rest(rest)
      a.mood.lids = .49*peak(p,100.932,101.014,101.078)+tuck
      a.mood.smile = .091+.51*peak(p,forward,praise+.009*i,show)
      a.mood.nod = .14*peak(p,praise,praise+.052+.007*i,spot)-.161*pointAt
      a.mood.jaw = .39*pointAt+.29*peak(p,hour,101.05,101.19)
      a.mood.brow = .53*pointAt-.16*rest
      a.mood.tilt = (i%2 ? .061 : -.133)*rest
      if (p<hour) eyes(d,a,t,a===slightly ? peter : slightly,[count,peter],[stand,wendy],[watch,dial])
      else a.watch(dial,1-ease(p,hour,101.036+outbound))
      if (key==='michaelIsland') {
        a.mood.bend = .398*peak(p,thrill,show,100.66)
        a.mood.brow += .438*peak(p,equal,show,100.696)
      }
      if (tuck) a.pivot.rotateY((i%2 ? .217 : -.167)*tuck)
    }
    slightly.mood.jaw += .28*peak(p,99,tallyEnd,count)
    slightly.mood.brow += .639*peak(p,99,tallyEnd,count)
    const proud = hold(p,101.105,off,strut,sink)
    const lie = ease(p,sink,gun)
    peter.route(p,[99,-4.629,.985,west],[tallyEnd,-4.609,1.049,-.096],
      [99.46,-3.277,1.51,east,.469],[stand,-2.693,1.991,east,.38],[eyesWet,-2.233,2.018,[wendy.x,wendy.z],.367],
      [spot,-1.82,2.118,east,.32],[100.788,-.067,6.76,0,.302],[watch,-.109,9.743,0,.271],
      [100.936,-.12,10.088,PI,.391],[101.065,-.159,6.49,PI,.33],[off,-.482,1.29,west],
      [101.29,-3.666,.926,west],[101.359,-3.717,.63,east],[strut,-1.357,.53,east],
      [turn,-1.444,.116,west],[101.568,-3.061,-.187,west],[sink,-3.268,-.312,east],
      [gun,-3.294,-.313,east,.096,-east])
    peter.fly(hold(p,tallyEnd,99.46,101.066,off),.08)
    peter.pose('crouch',peak(p,101.546,sink,gun))
    peter.rest(lie)
    peter.pivot.rotation.x += .074*catchBreath+.179*hug
    peter.mood.bend = -.146*proud+.038*catchBreath
    peter.mood.smile = .51*(1-lie)
    peter.mood.brow = .48*proud-.341*weeping
    peter.mood.lids = lie
    peter.mood.jaw = .21*catchBreath
    peter.mood.grief = .91*weeping+.06*hug
    peter.mood.tears = ease(p,dream,cry)
    peter.mood.nod = -.224*proud+.093*catchBreath
    peter.mood.tilt = -.083*proud+.09*hug
    if (p<hour) eyes(d,peter,t,slightly,[count,wendy],[cabin,dial])
    else peter.watch(dial,1-ease(p,hour,biggest))
  })
  d.contact(p=>{
    tally(slightly,hold(p,99,tallyEnd,99.074,count))
    tally(child.johnIsland,peak(p,99.118,count,99.319),.38)
    const lead = hold(p,praise,equal,show,spot)
    michael.hand('left',wendy.at('elbowL'),lead,.42)
    indicate(michael,michael.local(-.183,.783,.335),plank,hold(p,thrill,show,spot,100.665))
    indicate(wendy,vec(-.819,1.36,13.274),dial,hold(p,cabin,finger,100.936,hour))
    wendy.hand('left',wendy.local(.491,1.312,-.191),peak(p,spot,come,cabin),.131)
    for (const [i,key] of boys.entries()) {
      const a = child[key], end = stations[key][4]
      const sleep = ease(p,(end===-12.45 ? beds : quick)+.032+i*.0068,101.473+i*.002)
      const left = i%2===0, side = left?'left':'right'
      const where = i%3===0 ? a.at('head',left ? .139 : -.139,-.071,.031) : a.at('chest',.01,-.081,.184)
      a.hand(side,where,sleep,.28,.18)
    }
    wendy.hand('right',michael.at('armR'),peak(p,quick,except,strut),.21)
    const proud = hold(p,101.118,off,strut,sink)
    for (const k of [-1,1]) peter.hand(k<0?'right':'left',peter.at('hips',k*.156,.113,.103),proud,.73)
    const sob = hold(p,dream,cry,sleep,holdHim)
    peter.hand('right',peter.at('chest',-.031,.118,.162),sob,.89)
    peter.hand('left',peter.at('head',.117,.032,.116),sob,.37)
    const lift = ease(p,dream,cry), gather = ease(p,cry,holdHim)
    const cradle = ease(p,sleep,holdHim)
    wendy.hand('left',peter.at('head',mix(-.123,.061,cradle),-.073,mix(.026,-.086,cradle)),
      lift,.32,.28,vec(0,1,0))
    wendy.hand('right',peter.at('chest',.108,.082,.121),gather,.35,.25,vec(0,-1,0))
    peter.hand('right',wendy.at('elbowR'),.57*gather,.39)
  })
  d.after(()=>guide.position.copy(wendy.at('head',0,.255,0)))
}
