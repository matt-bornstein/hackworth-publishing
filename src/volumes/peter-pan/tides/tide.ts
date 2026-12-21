import { Euler, Quaternion } from 'three'
import { type Direction, type Performer, ease, hold, mix, peak, turn, vec } from '../direction'
import { seaLevel } from '../lagoon'
import { droplets, glints } from '../oars/waterline'
import { hatOnPole } from './islet'
import { type Lagoon, ahead, east, focus, hands, PI, side, sin, cos, surface, west } from './navigation'
import { overshirt } from './shirt'

/** The ordinary seated pose expects a chair. Lower the seat to the rock,
 * fold the knees and bring both heels in, retaining the seated drapery.
 * Apply before measuring either partner's arm sockets. */
export function sitOnRock(a: Performer, weight: number) {
  if (!weight) return
  const hips = a.part('hips')
  hips.position.y -= .38*weight
  const q = new Quaternion()
  for (const [i,k] of ['R','L'].entries()) {
    const s = 2*i-1
    a.part(`thigh${k}`).quaternion.slerp(q.setFromEuler(new Euler(-2.03-.11*s,.09*s,.042*s)),weight)
    a.part(`calf${k}`).quaternion.slerp(q.setFromEuler(new Euler(1.13+.22*s,0,0)),weight)
    a.part(`foot${k}`).quaternion.slerp(q.setFromEuler(new Euler(-.064,.088*s,0)),weight)
  }
}

export function childrenAtBay(d: Direction) {
  hatOnPole(d)
  const peter = d.actor('peter',.186,.28,-.315)
  const wendy = d.actor('wendyIsland',-.35,.21,.358)
  overshirt(d,peter)
  return { peter,wendy }
}

export function tide(d: Direction, set: Lagoon) {
  const last = d.cue(d.start,'Two wet heads at the eastern lip. Wait for another answer; none comes.')
  const silence = d.word(137,'cold silence','A heel scrapes the submerged face of the rock.')
  const cry = d.cue(138,'Peter can spare only one breath for both calls.')
  const batter = d.cue(139,'Let the first wave beat them off, then try again.')
  const fainted = d.word(139,'girl had fainted','The head falls back. Catch her under the upper arm.')
  const effort = d.word(139,'last effort','Bring the free hand to the seam and pull against it.')
  const pull = d.word(139,'pulled her up','Use the purchase of one knee to get both shoulders above the lip.')
  const lie = d.word(139,'lay down beside','Let his elbow fold under him; leave their sleeves touching.')
  const fade = d.word(139,'also fainted','The strain leaves his brow.')
  const rising = d.word(139,'water was rising','One last half-open eye at the rim of wet slate.')
  const still = d.word(139,'no more','Let the cheek settle again. A fan moves under the foam.')
  const approach = d.cue(140,'The jade mermaid glides up to the loose ends of the stockings.')
  const catchAt = d.word(140,'caught Wendy','One palm under each ankle.')
  const tug = d.word(140,'pulling','Swim backwards slowly, taking the weight of both feet.')
  const feeling = d.word(140,'feeling her slip','Their cuffs draw apart. Peter’s fingers close.')
  const awake = d.word(140,'woke with a start','He catches her sleeve again and gets his other palm down.')
  const save = d.word(140,'just in time','Brace and pull. The mermaid opens her hands and darts off.')
  const back = d.word(140,'back','The heels skid to a stop above the water.')
  const truth = d.word(140,'tell her the truth','Push up onto an elbow. Wendy sits up, bewildered.')
  const rock = d.cue(141,'Ease back towards the middle as he names the place.')
  const less = d.word(141,'growing smaller','Indicate the spreading edge of the water with his good hand.')
  const dazed = d.cue(142,'Wendy tries to follow his hand. She is looking inland.')
  const bright = d.cue(143,'Try rising on one knee, almost cheerful.')
  const yes = d.cue(144,'His assent costs another breath. He cannot get up.')
  const how = d.cue(145,'She makes the first half of a swimming stroke, then lifts both hands.')
  const tell = d.cue(146,'He will have to say it. Look at the distance to shore.')
  const alone = d.cue(147,'Point to the sand and look back at her, leaving a space between them.')
  const far = d.word(147,'without my help','His good hand stops just short of hers.')
  const tired = d.cue(148,'The hands fall to her knees. She shakes her head.')
  const moan = d.cue(149,'One short sigh through closed teeth.')
  const worry = d.cue(150,'Wendy turns inwards at once; take his left sleeve.')
  const cannot = d.cue(151,'He tries the beginning of a wing beat and checks it.')
  const wound = d.word(151,'Hook wounded','Protect the sore arm with the right hand.')
  const drown = d.cue(152,'Her question is almost a whisper; hold his gaze.')
  const water = d.cue(153,'Turn the two faces together towards the waterline.')
  const { peter,wendy } = childrenAtBay(d)
  const siren = d.actor('mermaid',3,.52)
  const salt = glints(d,[peter,wendy,siren])
  const drips = droplets(d,'The last heave · water from Peter’s cuff',34,8139)
  const wash = set.wake(), catchWash = set.splash(), retreat = set.splash()
  d.s.view(1.84,5.51,2.45,.38,.09)
  const drag = (p: number) => hold(p,tug,awake,save,back)
  const sat = (p: number) => d.u(p,truth,less)
  d.block((p,t) => {
    const y = seaLevel(d.v,p), haul = ease(p,effort,lie)
    const heave = peak(p,effort,pull,lie), sleep = hold(p,lie,fade,feeling,awake)
    const slip = drag(p), regain = ease(p,save,back)
    const sit = sat(p)
    const rollUp = ease(p,back,truth)
    const child = hold(p,feeling,awake,save,truth)
    const rebound = .136*peak(p,last,silence,cry)+.17*peak(p,cry,batter,fainted)
    const wave = .042*sin(4.7*t)*(1-haul)
    // The head clears the ledge before the ankles. Tilt the whole prone
    // body to the two contacts, rather than lowering it through the slate.
    const wx = mix(3.99+rebound,2.319,haul)+.854*slip-.32*regain
    const wz = .616
    const heel = Math.max(y+.069,set.ground(wx,wz)+.116)+wave
    const head = Math.max(y+.143,set.ground(wx-1.14,wz)+.136)+.037*heave+wave
    const pitch = -Math.acos((head-heel)/1.14)
    const up = peak(p,dazed,bright,yes), show = peak(p,yes,how,tell)
    wendy.place(mix(wx-.56*rollUp,-.35,sit),mix(wz,.21,sit)+.26*sin(PI*sit),turn(east,.358,sit),
      heel*(1-rollUp),pitch*(1-rollUp),.046*sin(t)*slip)
    wendy.pose('kneel',rollUp*(1-sit)+.68*up)
    wendy.pose('sit',sit*(1-.68*up))
    wendy.rest(1-rollUp)
    wendy.mood.lids = (1-rollUp)+.31*peak(p,tired,moan,worry)
    wendy.mood.damp = 1
    wendy.mood.smile = .53*up
    wendy.mood.shake = .196*sin(3*PI*ease(p,tired,moan))
    wendy.mood.grief = .63*hold(p,moan,worry,drown,154)
    wendy.mood.brow = .28*peak(p,less,dazed,bright)+.51*peak(p,moan,worry,cannot)
    wendy.mood.tilt = -.24*peak(p,rock,dazed,bright)+.17*show

    // His shoulder goes with her until his fingers have found purchase;
    // rising onto his knees any earlier would let the sleeve slip free.
    const px = mix(3.83+rebound,2.24,haul)+.773*slip-.48*regain
    const py = mix(y-.433+wave,.085,haul) + .088*heave
    const flinch = peak(p,feeling,awake,save)
    const knee = ease(p,back,truth)
    peter.place(mix(px-.89*knee,.186,sit),mix(.147,.28,sit)+.053*slip,turn(west,-.315,sit),
      py*(1-knee),mix(1.02,1.52,haul)*(1-knee)-.31*heave-.137*child,
      .08*(1-haul)*cos(5*t)-.047*sleep)
    peter.pose('kneel',knee*(1-sit))
    peter.pose('sit',sit)
    peter.rest(sleep)
    peter.mood.damp = 1
    peter.mood.lids = sleep-.46*peak(p,fade,rising,still)
    peter.mood.nod = -.45*(1-haul)-.27*flinch+.27*peak(p,tired,moan,worry)
    peter.mood.brow = .67*flinch-.39*peak(p,fainted,pull,lie)
    peter.mood.grief = .28+.42*peak(p,tired,moan,worry)
    peter.mood.jaw = .25*peak(p,tired,moan,worry)
    peter.mood.bend = .071*heave+.16*peak(p,bright,yes,how)+.123*peak(p,worry,wound,drown)
    peter.mood.tilt = -.12*peak(p,how,tell,alone)

    const breakOff = d.u(p,save,rock+.13), swimIn = ease(p,still,catchAt)
    const mx = 2.59+.818*slip+1.77*(1-swimIn)+2.82*breakOff
    siren.visible = p>=still && breakOff<1
    surface(siren,mx,y,wz,west,t,.932+.37*breakOff,.052*cos(4*t),
      .484*swimIn-.082-.41*breakOff,.78)
    siren.watch(wendy)
    siren.mood.smile = .27*hold(p,approach,catchAt,feeling,awake)
    siren.mood.brow = -.42*flinch
    wash(mx,wz,slip ? east : west,(.75*sin(PI*swimIn)+.42*slip+.9*sin(PI*breakOff))*Number(siren.visible))
    catchWash(2.81,.29,(t-d.phase(effort))/.87,.78)
    retreat(3.19,.56,(t-d.phase(save))/.83,.77)
    const gaze = vec(0,-.11,2.6)
    peter.watch(wendy,(1-sleep)*(1-ease(p,drown,water)))
    peter.watch(gaze,peak(p,fade,rising,still)+peak(p,rock,less,dazed)+ease(p,drown,water))
    wendy.watch(vec(11,.16,.55),peak(p,less,dazed,bright)+peak(p,tell,alone,far))
    wendy.watch(peter,rollUp*(1-ease(p,drown,water)))
    wendy.watch(gaze,ease(p,drown,water))
  })
  d.contact((p,t) => {
    const sit = sat(p)
    sitOnRock(peter,sit)
    sitOnRock(wendy,sit*(1-.68*peak(p,dazed,bright,yes)))
    const arm = hold(p,last-.1,last,lie,fade)+hold(p,feeling,awake,back,truth)
    const pullUp = peak(p,effort,pull,lie)
    const anchor = mix(2.72,1.32,ease(p,effort,lie))+.62*drag(p)
    peter.hand('right',vec(anchor,set.ground(anchor,.04)+.031,.04),1-ease(p,back,truth),.18,.07,vec(0,-1,0))
    peter.hand('left',wendy.at('armL',.01,-.034,.002),arm,.62)
    drips(peter.grip('right'),t-d.phase(pull),.043,.53,.4,.09)
    peter.part('thighR').rotateX(-.62*pullUp)
    peter.part('calfR').rotateX(1.07*pullUp)
    for (const hand of hands) {
      const k = side(hand)
      const ankle = wendy.at(k===1 ? 'footR' : 'footL',0,.026,0)
      siren.hand(hand,ankle,hold(p,approach,catchAt,save,save+.042),.69,.52,vec(0,1,0))
      wendy.hand(hand,ahead(wendy,.16*k,.27,.39),hold(p,truth,rock,dazed,bright),.13)
      const fly = ease(p,how+.09,tell)
      wendy.hand(hand,ahead(wendy,k*(.23+.11*fly),.27-.14*fly,.44+.37*fly),
        hold(p,yes,how,tell,alone),.05)
    }
    peter.hand('right',ahead(peter,-.17,.31,.23),peak(p,rock,less,dazed),.66,.03)
    peter.hand('left',ahead(peter,.31,.21,.477),hold(p,tell,alone,far,tired),.35,.024)
    const recover = hold(p,worry,cannot,wound,drown)
    peter.hand('left',ahead(peter,.13,.18,.36+.28*peak(p,worry,cannot,wound)),recover,.206)
    peter.hand('right',peter.at('elbowL'),hold(p,cannot,wound,drown,water),.47)
    wendy.hand('left',peter.at('elbowR'),hold(p,moan,worry,cannot,wound),.47)
    salt(t,.36)
  })
  focus(d,'Peter Pan',false,() => peter.at('head',0,.18,0))
  focus(d,'Wendy Darling',true,() => wendy.at('head',0,.18,0))
}
