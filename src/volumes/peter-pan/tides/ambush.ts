import { Quaternion } from 'three'
import { tarpaulinSeat } from '../../../cast/peter-pan/company/millinery'
import { type Direction, ease, hold, peak, point, vec, turn } from '../direction'
import { ashore, iron } from '../oars/company'
import { board } from './boarding'
import { combatants, draw, frog, jump, tread, swimHands, type Company } from './combatants'
import { crossfire } from './crossfire'
import { type Lagoon, PI, east, west, focus, sin, stroke } from './navigation'
import { hatYaw, onStave } from './stave'

/** Move the same hollow hat from head to hand to stave. At full lift
 * the brim is above the hair; at release the crown bears on the wood. */
function hang(c: Company, p: number, start: number, away: number, hangAt: number) {
  const { starkey,hat } = c
  hat.visible = p>=start
  const lift = ease(p,start,away), lower = ease(p,away,hangAt)
  hat.position.copy(starkey.at('head',...tarpaulinSeat))
  hat.position.y += .22*lift
  hat.position.lerp(vec(.52,1.21,-.60),lower).lerp(vec(...onStave),ease(lower,.74,1))
  hat.quaternion.copy(starkey.part('head').getWorldQuaternion(new Quaternion()))
  hat.quaternion.slerp(new Quaternion().setFromAxisAngle(vec(0,1,0),hatYaw),lower)
  const brim = point(hat,-.083,0,.177)
  const hand = starkey.hand('left',brim,hold(p,start-.22,start,hangAt,hangAt+.15),.64)
  hat.position.addScaledVector(hand.sub(brim),hold(p,start,away,hangAt-.26,hangAt))
}

export function skirmish(d: Direction, set: Lagoon) {
  const pride = d.cue(d.start,'Peter exposes an extra inch of bright face. The three heads turn east.')
  const chance = d.word(116,'saw their chance','Hook exchanges a glance with each man, keeping his iron hand still.')
  const yes = d.cue(117,'Three very eager assents, and a hand already going towards steel.')
  const reveal = d.cue(118,'Peter straightens in the water for his magnificent disclosure.')
  const pan = d.cue(119,'The name returns like an echo. Wendy shuts her eyes.')
  const self = d.cue(120,'The stoop falls out of the pirate at his full height.')
  const aides = d.word(120,'Smee and Starkey','His men find their old places. Starkey has a hat to save.')
  const cry = d.cue(121,'Hook points to the ripples that gave the boy away. Starkey uncovers.')
  const smeeIn = d.word(121,'Into the water','Smee crosses the rock. The tarpaulin clears the crown.')
  const leave = d.word(121,'Starkey','Leave the deep tarpaulin on the old marker and wheel to the boat.')
  const take = d.word(121,'Take him','Hook breaks west; Smee takes the eastern flank.')
  const leap = d.cue(122,'The captain leaves the slate in the act of giving the order.')
  const impact = d.word(122,'simultaneously','Two fans of spray, and from between them the high clear answer.')
  const ready = d.cue(123,'Peter sounds all four quarters with the question.')
  const ay = d.cue(124,'Eight scattered heads rise at different distances from the rock.')
  const lam = d.cue(125,'A downward hand sets them loose, John nearest the rail.')
  const c = combatants(d,set)
  const { peter,wendy,hook,smee,starkey,dagger,lantern } = c
  starkey.look('starkeyBare')
  const splash = set.splash(), foam = set.splash()
  d.s.view(-.83,6.55,-.86,0,.68)
  board(d,set,c,leave)
  crossfire(d,set,c,ay,lam,impact)
  d.block((p,t) => {
    if (p>=cry) starkey.wear('starkeyBare')
    const voice = peak(p,yes,pan,self)
    const respond = peak(p,impact,ready,ay)
    const dive = ease(p,lam,126.24), move = ease(p,126.6,128)
    tread(peter,3.34+.68*dive-.44*move,.64-.89*move,west+.14-.74*respond,t,1,
      .109+.217*voice+.175*respond-.24*peak(p,lam,126.19,126.45),.26+.44*dive)
    tread(wendy,3.52+.53*dive,1.15+.31*dive,west-.45,t,2,.098-.14*peak(p,ready,ay,lam),.29)
    peter.mood.smile = .57+.33*peak(p,pride,reveal,pan)
    peter.mood.brow = -.22*peak(p,ay,lam,126)
    wendy.mood.lids = peak(p,reveal,pan,self)
    wendy.mood.grief = .36+.32*peak(p,pride,pan,cry)
    wendy.watch(peter)
    peter.watch(hook,1-respond)

    const run = ease(p,leave,leap), plunge = ease(p,leap,impact)
    if (p<leap) {
      hook.route(p,[pride,-.35,.32,east],[self,-.35,.32,east-.09],
        [leave,-.43,.10,west-.42],[leap,-1.98,-1.06,west-.29])
      hook.pose('crouch',.48*peak(p,pride,yes,pan)+.57*run)
      hook.mood.bend = .19*(1-ease(p,pan,self+.35))
      hook.watch(peter,1-run)
      hook.watch(starkey,peak(p,pride,chance,yes))
      hook.watch(smee,peak(p,yes,reveal,pan))
    } else {
      const turnBack = d.u(p,impact,126.42)
      const heading = turn(west-.29,east,turnBack)+.53*sin(t*1.8)*turnBack
      tread(hook,-3.73-.58*sin(PI*turnBack),-1.49+1.58*turnBack,heading,t,3,
        .21-.44*peak(p,impact-.05,impact+.051,ready),.86)
      jump(hook,vec(-1.98,set.ground(-1.98,-1.06),-1.06),plunge,heading,.36)
      hook.pose('crouch',.57*(1-ease(plunge,0,.31)))
      hook.pose('jump',sin(PI*plunge))
      hook.fly(.284*plunge,.81)
      hook.mood.nod *= plunge
    }
    hook.mood.smile = .29*hold(p,pan,self,cry,leave)
    hook.mood.flush = .41+.52*peak(p,pan,self,smeeIn)
    hook.mood.damp = .68+.32*plunge
    splash(-3.75,-1.49,(t-d.phase(impact))/.84,1.38)
    foam(3.84,.16,(t-d.phase(impact)+.23)/.84,1.07)
    if (p<take) {
      smee.route(p,[pride,-1.34,.9,east+.05],[aides,-1.06,1.01,east-.1],
        [cry,-.68,.87,east+.39],[smeeIn,.32,.46,east+.24],[take,2.22,.16,east])
      smee.pose('listen',hold(p,chance,yes,reveal,aides))
      smee.watch(hook,1-ease(p,aides,smeeIn))
    }
    if (p<leave) {
      starkey.route(p,[pride,-1.66,-.26,east-.22],[self,-1.57,-.57,east-.05],
        [cry,.058,-.72,east-.24],[leave,.18,-.79,east-.49])
      starkey.watch(hook,1-ease(p,pan,aides))
      starkey.watch(vec(...onStave),ease(p,pan,aides))
      starkey.mood.bend = .35*ease(p,smeeIn,leave)
    }
  })
  d.contact((p,t) => {
    ashore(d,lantern,t)
    hang(c,p,cry,smeeIn,leave)
    draw(dagger,hook,0,vec(0,-1,0),true)
    const gesture = hold(p,self,cry,smeeIn,leave)
    iron(hook,hook.local(-.27,1.29,.78),gesture)
    if (p>=impact) swimHands(hook,4.89*t,.83*ease(p,impact,impact+.081))
    if (p<smeeIn) smee.hand('left',frog(smee),hold(p,chance,yes,aides,smeeIn),.72)
    swimHands(wendy,3.32*t,.84)
    swimHands(peter,3.83*t,.59)
    peter.hand('right',peter.at('chest',-.034,.096,.147),peak(p,yes,reveal,pan),.51)
    wendy.hand('right',wendy.at('lips',0,0,.038),peak(p,pride,reveal,self),.19)
    const signal = hold(p,impact,ready,lam,126.19)
    peter.hand('left',peter.local(.29,1.83-.66*ease(p,ay,lam+.18),.22),signal,.14,.01)
    stroke(peter,'right',3*t,.21*peak(p,lam,126.1,126.4))
  })
  focus(d,'Captain Hook',false,() => hook.at('head',0,.22,0))
  focus(d,'John and the pirates',true,p => p<127.11 ? c.john.at('head',0,.21,0)
    : p<127.78 ? smee.at('head',0,.23,0) : starkey.at('head',0,.19,0))
}
