import { type Direction, ease, hold, mix, peak, point, vec, turn } from '../direction'
import { aboard, float } from '../oars/company'
import { prop } from '../props'
import { blade, draw, frog, jump, openWater, swimHands, tread, type Company } from './combatants'
import { type Lagoon, east, west, PI, sin, cos } from './navigation'

/** A boarding seen broadside. −X aboard is the rail nearest the south
 * reef. John comes up on this side and pursues Starkey over the other. */
export function board(d: Direction, set: Lagoon, c: Company, leave: number) {
  const sharp = d.cue(126,'The boat rolls as John throws his weight upwards out of the water.')
  const rail = d.word(126,'First to draw','Two palms catch the near rail. The pirate turns towards it.')
  const first = d.word(126,'John','Kick up; pass a wet knee across the rail.')
  const climb = d.word(126,'climbed','Over the gunwale, between the thwarts. One foot, then the other.')
  const grab = d.word(126,'held Starkey','Catch the coat and weapon wrist before the cutlass comes round.')
  const twist = d.word(126,'fierce struggle','Starkey twists to free the cuff. His feet slide apart.')
  const steel = d.word(126,'cutlass','Put John’s left hand below the guard and his right on the cuff.')
  const tear = d.word(126,'torn','John twists the blade clear of his own face. Starkey’s fingers spring open.')
  const free = d.word(126,'grasp','John has the whole weight of the cutlass; pitch it away.')
  const wriggle = d.word(126,'wriggled','Starkey folds over the far side and kicks loose.')
  const out = d.word(126,'overboard','The rail springs back under John’s feet.')
  const chase = d.word(126,'John leapt','Steal a spring off the edge of the thwart.')
  const wet = d.word(126,'after him','A second, smaller sheet of water.')
  const drift = d.word(126,'drifted','The empty boat rolls past them both, oars still shipped.')
  const { boat,starkey,john } = c
  const tool = prop(d.s,'cutlass')
  tool.name = 'Starkey · cutlass'
  const wake = set.wake(), splash = set.splash(), jumpIn = set.splash(), lost = set.splash()
  const pushOff = 122.43, land = 122.84
  const eastMark = vec(-2.45,set.ground(-2.45,-.12),-.12)
  d.block((p,t) => {
    const heave = peak(p,sharp,first,climb)
    const struggle = hold(p,grab,twist,steel,tear)
    const buck = struggle*sin(4*PI*ease(p,grab,tear))
    const tilt = peak(p,free,wriggle,chase)
    const stream = d.u(p,drift,128)
    const x = -5.04-.34*ease(p,first,out)-2.36*stream
    float(boat,t,-.4,x,.091*stream,.057*peak(p,pushOff,land,123.84),
      .083*heave+.046*buck-.116*tilt,.042*stream)
    boat.row(t,0)
    wake(x,.091*stream,west,.29*stream,2.1)
    if (p < leave) {
      john.visible = false
      splash(0,0,0)
      jumpIn(0,0,0)
      lost(0,0,0)
      return
    }
    // Starkey gets back to the empty dinghy from the top of the rock.
    if (p<pushOff) {
      starkey.route(p,[leave,.18,-.79,east-.49],[121.79,-.93,-.71,west+.25],[pushOff,-2.45,-.12,west+.16])
      starkey.pose('brace',.47*ease(p,122.22,pushOff))
    } else if (p<wriggle) {
      const aboardNow = ease(p,pushOff,land), step = d.u(p,land,124)
      const turnToBoy = ease(p,sharp,first)
      aboard(starkey,boat,.052+.151*step+.067*buck+.092*tilt,.36-.315*step,
        1.47-.46*step+.042*buck,turn(west,.17,turnToBoy)+.17*buck)
      if (aboardNow<1) jump(starkey,eastMark,aboardNow,west+.16*(1-aboardNow),.508)
      starkey.pose('jump',sin(PI*aboardNow))
      starkey.pose('brace',.47*(1-aboardNow)+.46*peak(p,pushOff,land,124)+.42*turnToBoy)
      starkey.pose('crouch',.43*struggle+.68*tilt)
      starkey.mood.twist = .39*buck
      starkey.mood.bend = .21*turnToBoy-.4*tilt
      starkey.watch(john,turnToBoy)
    } else {
      const shore = point(boat.root,.295,.045,1.01)
      const over = ease(p,wriggle,out+.043)
      const run = d.u(p,wet,127.885)
      const press = ease(p,127.78,127.985)
      tread(starkey,-4.53-5.13*run,-1.54+.77*press,turn(.17,turn(PI,west,run),over),t,7,
        .19-.44*peak(p,out,out+.061,chase),.86)
      jump(starkey,shore,over,starkey.yaw,.68)
      starkey.pose('brace',.42*(1-over))
      starkey.pose('crouch',.68*(1-over))
      starkey.fly(.28*over,.81)
      starkey.mood.bend = -.19*(1-over)
      starkey.mood.nod *= over
      starkey.mood.damp = 1
      starkey.watch(c.slightly,press)
    }
    starkey.mood.lids = .72*peak(p,tear,free,wriggle)
    starkey.mood.brow = -.58*struggle
    starkey.mood.grief = .41*peak(p,steel,tear,out)
    const rise = ease(p,sharp,rail)
    const vault = ease(p,rail,climb+.044)
    const over = ease(p,chase,wet+.04)
    const arrive = ease(p,124.06,124.72)
    if (p<rail) {
      const near = point(boat.root,-1.33+.36*rise,0,.94)
      tread(john,near.x,near.z,PI,t,1,-.33+.48*arrive+.31*rise,.92-.77*rise)
      // Establish a moving point of support before taking the feet out of
      // the water. The same local transform starts the vault.
      const water = john.pivot.position.clone(), inclination = john.pivot.quaternion.clone()
      aboard(john,boat,-.96,-.518,.941,PI)
      john.pivot.position.lerp(water,1-rise)
      john.pivot.quaternion.slerp(inclination,1-rise)
      john.mood.bend = .19*heave
      john.mood.nod *= 1-rise
      john.fly(.304*(1-rise),.82)
    } else if (p<chase) {
      const lane = -.96+.713*vault+.028*buck+.148*tilt
      const sole = mix(-.518,.045,vault)+.637*sin(PI*vault)
      aboard(john,boat,lane,sole,.941+.034*buck,PI+.08*buck)
      john.pose('crouch',.78*sin(PI*vault)+.48*peak(p,out,chase,wet))
      john.mood.twist = -.31*buck
      john.mood.bend = .18*struggle+.19*heave
    } else {
      const foot = point(boat.root,-.247,.045,.941)
      const follow = d.u(p,wet,128)
      const [jx,jz] = openWater[0]
      tread(john,mix(-4.58,jx,follow),mix(-1.21,jz,follow),turn(PI,west,follow),t,1,
        .18-.36*peak(p,wet,wet+.056,drift+.05),.84)
      jump(john,foot,over,john.yaw,.774)
      john.pose('crouch',.48*(1-over))
      john.pose('jump',sin(PI*over))
      john.fly(.277*over,.80)
      john.mood.nod *= over
    }
    john.visible = arrive>0
    john.mood.damp = 1
    john.mood.smile = .72*peak(p,steel,free,chase)
    john.mood.brow = -.43*struggle
    john.watch(starkey)
    splash(-4.47,-1.26,(t-d.phase(out))/.83,1.07)
    jumpIn(-4.61,-1.27,(t-d.phase(wet))/.84,.88)
    lost(-4.29,1.28,(t-d.phase(out+.033))/.69,.57)
  })
  d.contact((p,t) => {
    const drawSteel = d.u(p,123,125)
    const transfer = ease(p,tear,free)
    const engagement = hold(p,climb,grab,tear,free)
    const rock = sin(4*PI*ease(p,grab,tear))*engagement
    const handle = point(boat.root,-.033-.064*rock,.932+.086*cos(t*4)*engagement,.852)
    const level = hold(p,sharp,grab,tear,free)
    const ready = starkey.local(-.3,1.026,.38).lerp(handle,level)
    const parry = frog(starkey).lerp(ready,drawSteel)
    const holdSteel = hold(p,122.91,123,tear,free)
    starkey.hand('right',parry,holdSteel,.98)
    const pivot = starkey.grip('right')
    const lostGrip = point(boat.root,-.54,.984,1.011)
    const crossed = pivot.clone().lerp(lostGrip,transfer)
    if (p<rail) swimHands(john,t*4.2,.71*(1-ease(p,sharp,rail)))
    for (const k of [-1,1]) {
      const hand = k<0 ? 'right' : 'left'
      const z = .941-.117*k
      const x = -.763*(1-.952*(z/2.166)**2.7)
      john.hand(hand,point(boat.root,x,.509+.016*z,z),hold(p,sharp,rail,first,climb),.79)
      const reach = sin(PI*ease(p,rail+.053*(k+1),climb+.04))
      john.part(`thigh${k>0 ? 'L':'R'}`).rotateX(-.83*reach)
      john.part(`calf${k>0 ? 'L':'R'}`).rotateX(1.22*reach)
    }
    const coat = starkey.at('waist',.085,.032,.115)
    john.hand('right',coat.lerp(starkey.at('handR'),ease(p,twist,steel)),engagement,.82)
    john.hand('left',crossed,hold(p,climb,grab,free,wriggle),.88)
    starkey.hand('left',john.at('armR'),hold(p,grab,twist,steel,tear),.69)
    const edge = vec(-.24+.48*rock,.68,.63).normalize()
    if (p<tear) draw(tool,starkey,drawSteel,edge)
    else {
      // The cutlass remains in John's hand until the toss. Its angular
      // velocity and fall are absolute, even on a seek into the splash.
      const drop = ease(p,free,out+.061)
      // The crossed left palm already describes the transfer. A second
      // interpolation here would leave the hilt suspended between hands.
      const pos = john.grip('left')
      if (p>=free) {
        pos.copy(lostGrip).lerp(vec(-4.29,-1.37,1.28),drop)
        pos.y += .43*sin(PI*drop)
      }
      blade(tool,pos,edge.lerp(vec(-.52,.18,.83),transfer))
      tool.rotateX(drop*2*PI)
    }
    tool.visible = p<out+.061
    if (p>out) swimHands(starkey,4.32*t,ease(p,out,chase))
    if (p>wet) swimHands(john,4.67*t,ease(p,wet,drift))
  })
}
