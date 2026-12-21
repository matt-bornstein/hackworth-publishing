import { Quaternion } from 'three'
import { type Direction, type Performer, ease, hold, mix, peak, point, vec, turn } from '../direction'
import { iron } from '../oars/company'
import { droplets } from '../oars/waterline'
import { blade, combatants, draw, frog, jump, swimHands, tread } from './combatants'
import { type Lagoon, PI, sin, cos, tau, ahead, east, west, focus, hands, side, stroke } from './navigation'
import { search } from './search'

/** Rub a knee forward as the opposite palm finds a purchase. The supporting
 * hand moves BACK through the actor frame by the distance the chest travels;
 * it only leaves that seam of stone during recovery. */
function scramble(a: Performer, steel: boolean, distance: number, weight: number) {
  if (!weight) return
  const s = steel ? 1 : -1, step = steel ? .74 : .55
  for (const hand of hands) {
    const k = side(hand), f = distance/step + (k<0 ? .5 : 0)
    const u = f-Math.floor(f), reach = ease(u,.59,1)
    const pull = sin(PI*reach)
    const shoulder = a.at(k<0 ? 'armR' : 'armL')
    const x = shoulder.x+s*(.13+(reach+.265-u)*step)
    const z = a.z - s*k*(steel ? .237 : .169)
    const y = a.s.heightAt(x,z) + .026 + .093*pull
    const target = vec(x,y,z)
    if (steel && k<0) iron(a,target,weight)
    else a.hand(hand,target,weight,.14,.05,vec(0,-1,0))
    const leg = k>0 ? 'R' : 'L'
    a.part(`thigh${leg}`).rotateZ(-k*.21*weight)
    a.part(`thigh${leg}`).rotateX(-(.11+.36*pull)*weight)
    a.part(`calf${leg}`).rotateX((.51+.44*pull)*weight)
  }
}

export function fairness(d: Direction, set: Lagoon) {
  const seek = d.cue(d.start,'Peter looks straight past the victory at the dinghy, searching for the iron.')
  const game = d.word(128,'bigger game','He hears a stroke from the other side and turns across the wash.')
  const brave = d.cue(129,'For a moment Nibs and Michael face the captain together.')
  const back = d.word(129,'backing','One pair of heels goes first. The captain turns in the widening space.')
  const circle = d.word(129,'circle of dead water','Draw the iron across the surface in a flat wide sweep.')
  const scatter = d.word(129,'fled','A last ring of spray and both boys are outside his reach.')
  const ready = d.cue(130,'Peter swims towards that sound; Wendy loses sight of him.')
  const enter = d.word(130,'enter that circle','Check at the rock. Hook has changed his mind.')
  const stone = d.cue(131,'Choose the same breathing place from two opposite gullies.')
  const breath = d.word(131,'Hook rose','One wet elbow over the edge, a breath caught through the teeth.')
  const climb = d.word(131,'Peter scaled','The boy pulls abreast on the far face.')
  const slip = d.word(131,'slippery','Lose a handhold. Both slide back half a stroke.')
  const crawl = d.word(131,'crawl','Go down on the knees, shifting the load from palm to palm.')
  const blind = d.word(131,'Neither knew','Keep both faces down. Watch the stone, not each other.')
  const grope = d.word(131,'feeling for a grip','Two hands probe the same seam.')
  const meet = d.word(131,'other’s arm','The captain’s forearm meets Peter’s hand where the slate ought to be.')
  const surprise = d.word(131,'surprise','The crawl stops dead at the touch.')
  const lift = d.word(131,'raised their heads','One chin rises; the other follows.')
  const face = d.word(131,'almost touching','Hold the faces within a hand’s breadth.')
  const heroes = d.cue(132,'Peter need only look away to break the spell. He does not.')
  const sink = d.word(132,'a sinking','It is the captain who changes his breathing.')
  const feared = d.word(132,'Sea-Cook','The older man tucks his shoulder under him.')
  const joy = d.word(132,'gladness','Peter comes up onto a knee with a delighted grin.')
  const teeth = d.word(132,'gnashed','An audible little click of the teeth. His eye finds the belt.')
  const fast = d.word(132,'Quick as thought','Go in low on the left for the hilt.')
  const knife = d.word(132,'snatched','Fingers on the belt knife before the captain can move his arm.')
  const drawOut = d.word(132,'Hook’s belt','Clear the frog. Stand over the hunched pirate.')
  const strike = d.word(132,'drive it home','Check at the very top of the stroke.')
  const halt = d.word(132,'he saw','Break eye contact and take stock of their relative heights.')
  const high = d.word(132,'higher up','Lower the point out of play and behind his left hip.')
  const fair = d.word(132,'fighting fair','Turn the free palm up.')
  const give = d.word(132,'gave the pirate','Offer it without any condition.')
  const hand = d.word(132,'hand to help','Close the captain’s left fingers under the smaller palm.')
  const trap = d.cue(133,'Begin to take his weight. Hook’s head comes forward instead.')
  const bite = d.word(133,'bit him','The small offered hand is checked against the pirate’s mouth.')
  const shocked = d.cue(134,'Pull back without striking. The blade slips harmlessly away.')
  const unfair = d.word(134,'unfairness','His gaze shifts from his hand to the man he offered it to.')
  const stare = d.word(134,'stare','Peter stops trying to explain. Hold the disbelieving look.')
  const hurt = d.word(134,'is fairness','Try, very slowly, to open the hand again.')
  const forget = d.word(134,'except Peter','A flicker of puzzlement displaces the hurt.')
  const helpless = d.cue(135,'His hand is still open, still expecting an answer.')
  const first = d.word(135,'Twice','A first glancing blow on the sleeve turns his shoulder.')
  const last = d.word(135,'clawed','A second knocks him off balance towards Wendy’s side.')
  const c = combatants(d,set)
  const { hook,peter,wendy,dagger,boat } = c
  const { swimming,clock,find,hail } = search(d,set,c,back,circle,scatter)
  const splash = set.splash(), fall = set.splash(), cut = set.wake()
  const drops = droplets(d,'The hook disturbs the water',65,8129)
  d.s.view(1.84,6.05,1.48,.23,.26)
  const drag = (p: number) => peak(p,slip-.043,slip+.031,crawl)
  const advance = (p: number) => ease(p,climb,meet)
  const reach = (p: number) => hold(p,grope,meet,lift,face)
  const offer = (p: number) => hold(p,fair,hand,bite,shocked+.065)
  const snap = (p: number) => hold(p,trap,bite,bite+.052,shocked+.035)
  const shock = (p: number) => ease(p,bite,unfair)
  const blows = (p: number) => peak(p,first-.09,first,first+.068)+peak(p,last-.094,last,last+.063)
  d.block((p,t) => {
    const search = d.u(p,seek,game), wind = d.u(p,ready,enter)
    const whirl = ease(p,back,scatter)
    const foot = ease(p,stone,climb)
    const meetOnTop = advance(p)
    const raise = ease(p,lift,face)
    const up = d.u(p,sink,joy)
    const draw = ease(p,knife,drawOut)
    const take = ease(p,strike,high)
    const stunned = shock(p)
    const recoil = blows(p)
    const tumble = ease(p,last,swimming+.014)
    const side = ease(p,136.074,137)
    const seaX = mix(3.76,2.83,wind), seaZ = mix(-.26,-1.38,search)+1.71*wind
    tread(peter,seaX,seaZ,west+.49*search-.47*wind,t,1,.173,.74*(1-foot))
    if (p<136) {
      const yaw = east+tau*whirl
      tread(hook,-3.74-.53*sin(PI*whirl)+.83*wind,.09+.32*whirl,yaw,t,3,.26,.71*(1-foot))
      hook.mood.flush = .43+.36*peak(p,brave,circle,scatter)
      hook.mood.damp = 1
    }
    // Angle of the rock steepens just where the swimmers get out. Let
    // the feet trail below the wet edge before bringing the knees up.
    for (const [i,a] of [peter,hook].entries()) {
      if (p>=136 && i) continue
      const sign = i ? -1 : 1, yaw = i ? east : west
      const heel = mix(i ? 4.27 : 3.69,i ? 1.89 : 1.23,meetOnTop)+.283*drag(p)
      const edge = ease(heel,2.21,3.83)
      const pitch = 1.435-.48*edge-.143*raise
      const z = i ? .347 : .308
      const bottom = Math.max(set.ground(sign*heel,z)+(i ? .155 : .128),
        .223-(i ? 1.37 : .86)*cos(pitch))
      const gully = a.pivot.position
      const swim = 1-foot
      // Peter gets shoulder to hip, not face to face, for the snatch.
      const lunge = hold(p,joy,fast,knife,drawOut)
      const closer = i ? -.492 : .122+.051*stunned-.09*lunge
      const reachX = mix(sign*heel,closer,up)
      const height = mix(bottom,0,up)
      a.place(mix(reachX,gully.x,swim),mix(mix(z,i ? .194 : .574-.129*draw-.057*lunge,up),gully.z,swim),
        turn(a.yaw,yaw,foot)-.237*up,
        mix(height,gully.y,swim),mix(pitch*(1-up),a.pivot.rotation.x,swim),
        .048*sin(12*meetOnTop)*foot*(1-up))
      a.rest(foot*(1-up))
      a.pose('crouch',up*(i ? 1 : 1-draw))
      a.mood.nod = mix(a.mood.nod,-.38-.54*raise,foot)*(1-up)
      a.mood.bend = -.102*raise*(1-up)+up*(i ? .076+.78*take+.04*snap(p) : .33*(1-draw))
      a.mood.lids = .41*drag(p)+.21*peak(p,meet,surprise,lift)
    }
    if (p<136) {
      const roll = peak(p,brave,circle,scatter)
      hook.watch(peter,raise)
      hook.mood.grief = .31*peak(p,heroes,sink,feared)
      hook.mood.smile = .37*hold(p,give,trap,shocked,stare)
      hook.mood.brow = -.6*roll+.47*peak(p,meet,lift,heroes)
      hook.mood.jaw = .76*peak(p,trap,bite-.09,bite+.018)
      hook.mood.nod -= .49*take
      hook.mood.twist = .26*recoil
      hook.mood.lean = -.09*peak(p,heroes,sink,feared)
    }
    peter.watch(hook,hold(p,surprise,face,first,last))
    peter.mood.smile = .17+.71*hold(p,feared,joy,drawOut,halt)-.17*stunned
    peter.mood.jaw = .37*peak(p,joy,teeth,fast)
    peter.mood.lids += .82*recoil
    peter.mood.lean = -.144*recoil
    peter.mood.brow = .73*peak(p,meet,lift,heroes)+.46*stunned
    peter.mood.bend += .24*offer(p)-.12*recoil
    peter.mood.nod += .37*peak(p,halt,high,fair)+.31*peak(p,shocked,unfair,stare)
    peter.mood.grief = .83*stunned-.43*peak(p,hurt,forget,helpless)
    peter.mood.tilt = -.18*peak(p,unfair,stare,hurt)+.09*peak(p,forget,helpless,first)
    if (tumble>0) {
      const start = peter.pivot.position.clone()
      tread(peter,3.29-.37*side,.22-.065*side,west,t,1,.109-.28*peak(p,136,swimming,clock),.31)
      jump(peter,start,tumble,west,.24)
      peter.pose('brace',sin(PI*tumble))
    }
    const join = d.u(p,first,clock)
    tread(wendy,4.05-.85*join,1.46-.81*join,west,t,5,.14-.085*join,.43)
    wendy.watch(peter)
    wendy.mood.grief = .57
    wendy.mood.lids = d.u(p,clock,find)
    splash(-2.8,.35,(t-d.phase(breath))/.89,.82)
    fall(2.78,.41,(t-d.phase(swimming))/.88,.93)
  })
  d.contact((p,t) => {
    const motion = advance(p)
    const pull = hold(p,breath,climb,blind,meet)
    const surpriseAt = hold(p,lift,face,heroes,sink)
    // Offset the two head sizes on the last inch of the approach. Neither
    // face should pass through the other as the chins come up.
    const near = peter.at('lips').sub(hook.at('lips')).sub(vec(.082,.006,0))
    peter.pivot.position.addScaledVector(near,-.5*surpriseAt)
    hook.pivot.position.addScaledVector(near,.5*surpriseAt)
    const swim = 1-ease(p,stone,breath)
    swimHands(peter,4.83*t,swim)
    swimHands(wendy,3.83*t,1-ease(p,clock,find))
    stroke(hook,'left',5*t,swim)
    const sweep = hold(p,brave,back,scatter,ready)
    const bladeAt = ahead(hook,-.46,.51,-.41+.073*sin(t*12))
    iron(hook,bladeAt,sweep)
    const tip = hook.at('Hook point')
    cut(tip.x,tip.z,hook.yaw+east,.78*sweep,.72)
    drops(tip,t-d.phase(circle),.04,.67,1.87)
    scramble(hook,true,2.38*motion-.283*drag(p),pull)
    scramble(peter,false,2.46*motion-.283*drag(p),pull)
    const touch = reach(p)
    hook.hand('left',vec(.043,.078,.158),touch,.18)
    const forearm = hook.at('handL').lerp(hook.at('elbowL'),.27)
    peter.hand('right',forearm,touch,.67)
    const arm = hold(p,teeth,knife,shocked,unfair)
    const wrench = ease(p,knife,drawOut), check = ease(p,strike,high)
    const highPoint = ahead(peter,.232,.063,1.24)
    const low = ahead(peter,.184,-.113,.697)
    peter.hand('left',frog(hook,true).lerp(highPoint,wrench).lerp(low,check),arm,.96)
    draw(dagger,hook,0,vec(0,-1,0),true)
    const drop = ease(p,shocked,unfair)
    if (p>knife) {
      const sheath = dagger.quaternion.clone()
      const away = vec(-.38,.89,.36).lerp(vec(.74,-.73,.21),check)
      blade(dagger,peter.grip('left'),away)
      dagger.quaternion.slerp(sheath,1-wrench)
      if (drop>0) {
        dagger.position.lerp(vec(.49,.032,.935),drop)
        dagger.quaternion.slerp(new Quaternion().setFromAxisAngle(vec(0,0,1),west),drop)
      }
    }
    const slide = d.u(p,last,swimming)
    if (slide>0) {
      const x = .49+2.77*slide
      dagger.position.set(x,set.ground(x,.935)+.032,.935)
      dagger.rotateZ(.41*sin(PI*slide))
    }
    dagger.visible = slide<1
    const offering = offer(p)
    const handhold = vec(-.171,.866,.297).lerp(hook.at('lips',0,-.012,.019),snap(p))
    const palm = peter.hand('right',handhold,offering,.17,.1,vec(0,1,0))
    hook.hand('left',palm.clone().add(vec(-.017,-.024,0)),offering,.69)
    const stareAt = hold(p,bite,shocked+.045,helpless,first)
    peter.hand('right',peter.at('chest',-.097,.062,.26),stareAt,.87-.78*ease(p,stare,hurt),.12)
    const contact = blows(p)
    const patch = peter.at('armL',.048,-.083,.027)
    iron(hook,patch,contact)
    if (p>=136) swimHands(hook,6.32*t,ease(p,136,swimming))
    if (p>swimming) {
      swimHands(peter,2.93*t,.29)
      peter.hand('left',wendy.at('armL'),ease(p,clock,hail),.57)
    }
  })
  focus(d,'Peter Pan',false,() => peter.at('head',0,.19,0))
  focus(d,'The offered hand',true,p => {
    if (p<136) return p>give && p<unfair ? peter.grip('right') : peter.at('head',0,.19,0)
    return p<clock ? hook.at('head',0,.19,0) : p<find ? c.nibs.at('head',0,.19,0) : point(boat.root,0,1.38,0)
  })
}
