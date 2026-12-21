import { group, type XYZ } from '../../../world/workshop'
import { type Direction, type Performer, point, vec, ease, hold, mix, peak, ramp, turn } from '../direction'
import { animal } from '../fauna'
import { seaLevel } from '../lagoon'
import { stock } from '../materials'
import { children } from '../oars/waterline'
import { prop } from '../props'
import { blade } from './combatants'
import { brood } from './islet'
import { ferry } from './lily'
import { type Lagoon, east, west, PI, tau, cos, sin, focus, afloat } from './navigation'
import { nest } from './nest'
import { rush } from './rush'
import { stave } from './stave'

/** The lower fig limb carries four children; five sit on the bough from
 * which the nest fell. These are seats, not actors scaled to fit a tree. */
function audience(d: Direction, children: Performer[], peter: Performer, from: number, wait: number, listen: number) {
  const extension = group(d.s.live)
  extension.name = 'The lower fig limb'
  const fork: XYZ[] = [[10.88,3.41,-3.72],[10.39,3.29,-2.03],[10.46,3.19,-.84],
    [9.87,2.94,.36],[9.21,2.83,.69],[8.62,2.78,.97],[7.95,2.63,1.04],[7.46,2.67,1.17]]
  const seats: XYZ[] = [[7.47,2.99,-1.82],[8.28,3.02,-2.28],[9.14,3.17,-3.03],[10.06,3.56,-3.33],
    [10.88,3.71,-3.72],...fork.slice(3,7).map(([x,y,z],i): XYZ=>[x,y+.142-.016*i,z])]
  rush(extension,stock('bark',0xecdfa7,.46),.167,fork,.64,17)
  d.block(p => {
    const show = p>=from && p<20
    extension.visible = show
    if (p<from) return
    children.forEach((a,i) => {
      const [x,y,z] = seats[i]
      const intake = peak(p,wait,listen+.003*i,20)
      a.visible = show
      a.place(x,z,west+.137*(i-4),y-.445*a.scale)
      a.pose('sit')
      a.mood.bend = .109+.26*intake
      a.mood.tilt = .133*sin(i*4.23)
      a.mood.jaw = .12*intake
      a.watch(peter)
    })
  })
  d.contact(p => {
    if (p<from || p>=20) return
    children.forEach((a,i) => {
      const [x,y,z] = seats[i]
      const k = i%2 ? 1 : -1
      a.hand(k>0 ? 'left' : 'right',vec(x-.032,y-.021,z+k*.161),.92,.71)
      a.hand(k>0 ? 'right' : 'left',a.at('lips',0,.004,.042),peak(p,wait,listen+.003*i,20),.18)
    })
  })
}

function dare(d: Direction, set: Lagoon, peter: Performer, watchers: Performer[], from: number) {
  const defy = d.word(19,'defiance','Feet together on the bare centre. Turn the arrow point down.')
  const lions = d.word(19,'lions','Two cats close on the uncovered sides of the rock.')
  const start = d.word(19,'drew a circle','Plant the head of the arrow in the sand on the stone.')
  const close = d.word(19,'arrow','Finish precisely where he began; come to full height.')
  const cross = d.word(19,'cross it','Open a hand beyond the mark and dare either of them to come closer.')
  const wait = d.word(19,'waited','Hours compress into a single long shift of weight.')
  const watchersAt = d.word(19,'looking on','All nine hold their breath in the branches.')
  const enough = d.word(19,'not one','The nearest lion tests the line with its nose and thinks better of it.')
  const challenge = d.word(19,'challenge','The boys can breathe again. The two tails droop.')
  audience(d,watchers,peter,from,wait,watchersAt)
  const cats = [animal(d.s,'lion'),animal(d.s,'lion')]
  const arrow = prop(d.s,'arrow')
  arrow.name = 'The challenge · arrow'
  const centre = vec(.59,0,.52)
  const at = (u: number) => {
    const a = tau*u
    const x = centre.x+.462*sin(a), z = centre.z+.462*cos(a)
    return vec(x,set.ground(x,z)+.006,z)
  }
  const ring = group(d.s.live)
  const score = rush(ring,stock('sand',0xe6bb64,.16),.0096,
    Array.from({length:105},(_,i)=>at(i/104).toArray()),0,9)
  score.name = 'The challenge · line in the sand'
  d.block((p,t) => {
    const u = ramp(p,start,close)
    const action = p>=from && p<20
    ring.visible = action && p>=start
    score.geometry.setDrawRange(0,Math.floor(u*score.geometry.index!.count/3)*3)
    arrow.visible = action
    for (const [i,cat] of cats.entries()) {
      const approach = ease(p,lions,close+.009*i)
      const back = ease(p,enough+.007*i,challenge)
      const x = mix(i ? -.13 : -1.97,i ? -.31 : -1.27,approach-.61*back)
      const z = mix(i ? -1.95 : 1.05,i ? -1.24 : .59,approach-.49*back)
      cat.root.visible = action && p>=defy
      cat.root.position.set(x,set.ground(x,z),z)
      cat.root.rotation.y = Math.atan2(centre.x-x,centre.z-z)+.41*(2*i-1)*back
      const sniff = peak(p,cross+.006*i,watchersAt,enough+.011*i)
      cat.sample({ phase:t+i, stride:.73*approach-.42*back, walk:sin(PI*approach)+sin(PI*back),
        tail:1-back, pitch:.41*sniff, crouch:sniff*.53, turn:.15*sin(3.3*t)*sniff,
        bite:.57*peak(p,lions,start,close), shake:.37*back })
    }
    if (p<from) return
    peter.visible = action
    const stand = ease(p,close,cross)
    peter.place(centre.x,centre.z,turn(.261+u*tau,west-.17,stand))
    peter.pose('crouch',hold(p,defy,start,close,cross))
    peter.mood.bend = .67*hold(p,defy,start,close,cross)
    peter.mood.lean = .141*peak(p,cross,wait,enough)
    peter.mood.smile = .58*stand
    peter.mood.nod = -.16*peak(p,close,cross,wait)
    peter.watch(at(u),1-stand)
    peter.watch(cats[0].root,stand)
  })
  d.contact(p => {
    if (!arrow.visible) return
    const u = ramp(p,start,close)
    const aim = at(u)
    // Tilt the shaft towards the current shoulder. The ground falls away
    // on the east side, but the point must keep scratching all the way.
    const out = peter.at('armR').sub(aim).setLength(.34)
    const scratch = hold(p,defy,start,close,cross)
    const grip = peter.hand('right',aim.clone().add(out),scratch,.89)
    blade(arrow,grip,vec(.22,.91,-.14).lerp(aim.sub(grip).normalize(),scratch))
    peter.hand('left',peter.local(.22,1.31,.57),hold(p,close,cross,watchersAt,enough),.51,-.02)
  })
}

/** A piece of eight (ship and waves on its face) stands for the narrator's
 * toss. A gull covets it but even a second peck does not change the result. */
function toss(d: Direction) {
  const choose = d.cue(20,'A new spectator brings a silver piece down to the slate.')
  const weigh = d.word(20,'choose','Test this promising thing with one side of the bill.')
  const toss = d.word(20,'toss','The coin flips four times above the open beak.')
  const spin = d.cue(21,'A last wobble on the milled edge.')
  const lagoon = d.word(21,'lagoon has won','The ship and the waves settle face up.')
  const doubt = d.word(21,'almost makes','The gull circles the answer, still unconvinced.')
  const leaf = d.word(21,'Tink’s leaf','One sidelong look towards the wrecked leaf.')
  const redo = d.word(21,'do it again','Threaten the edge with the bill a second time.')
  const fair = d.word(21,'fairest','Resist. Give it up and turn towards the water.')
  const fly = d.word(21,'stick to the lagoon','Leave the sea face uppermost and fly out over the real lagoon.')
  const coin = prop(d.s,'coin')
  coin.name = 'The toss · ship and waves'
  const gull = animal(d.s,'gull')
  const release = d.phase(toss), land = d.phase(spin)
  d.block((p,t) => {
    const hop = peak(p,choose,choose+.09,weigh)
    const approach = ease(p,choose,weigh)
    const turnAside = ease(p,doubt,leaf)
    const last = ease(p,fair,fly)
    const go = ease(p,fly,22)
    gull.root.visible = coin.visible = p>=choose
    gull.root.position.set(1.23-.36*approach+.501*turnAside+2.3*go,.233*hop+.95*go,.51+.212*turnAside)
    gull.root.rotation.y = turn(east,west,turnAside)+last*PI
    gull.sample({ phase:t,wings:hop+.86*go,stride:.44*approach+.7*turnAside,walk:sin(PI*turnAside),
      pitch:.41*peak(p,choose,weigh,toss)-.27*peak(p,weigh,toss,spin)+.47*peak(p,leaf,redo,fair),
      bite:peak(p,weigh,toss,spin), turn:.32*peak(p,doubt,leaf,redo) })
    const u = ramp(t,release,land)
    const perch = point(gull.jaw)
    const answer = vec(1.158,d.s.heightAt(1.158,.574)+.003,.574)
    coin.position.copy(perch).lerp(answer,u)
    coin.position.y += 4.905*(land-release)**2*u*(1-u)+.015*peak(p,spin,spin+.026,lagoon)
    coin.rotation.set(-east+tau*4*u+.62*sin(t*44)*hold(p,spin,spin+.016,spin+.047,lagoon),0,.21*sin(PI*u))
  })
  d.guide(coin,'The toss',true,.12)
}

export function leaf(d: Direction, set: Lagoon) {
  const flock = d.cue(d.start,'A swallow skims Peter’s palm on its way to the overhanging fig.')
  const friends = d.word(19,'Peter’s friends','He offers the other palm to the larger bird.')
  const mother = d.word(19,'Never bird','The mother sees him and places her last rush in the rim.')
  const built = d.word(19,'built','Press the stalk down. The fork bends underneath her.')
  const loose = d.word(19,'the nest fell','Hold on while the dry twigs give way.')
  const fell = d.word(19,'fell','Nest, bird and eggs drop together, with no early splash.')
  const water = d.word(19,'water','The bowl rights itself on the swell. She is still aboard.')
  const eggs = d.word(19,'her eggs','Fold the primaries to the sides of the brood.')
  const order = d.word(19,'gave orders','Peter bars the way with an outstretched palm.')
  const peace = d.word(19,'disturbed','The boys let her through untouched.')
  const gratitude = d.word(19,'grateful','A lift of the head towards the sentinel on the rock.')
  const lagoon = d.word(19,'whole adventure','Trace the nest’s course round the northern shoulder.')
  const two = d.word(19,'two adventures','The two smaller birds fly ahead and Peter banks after them.')
  const { peter,wendy,boys } = children(d)
  const bird = animal(d.s,'never'), swallow = animal(d.s,'swallow'), companion = animal(d.s,'swallow')
  const { root } = nest(d.s)
  const twig = group(d.s.live)
  rush(twig,stock('timber',0xfac875,.13),.004,[[-.13,0,0],[0,0,0],[.107,.023,0],[.187,.073,.017]],.83)
  const crest = set.splash(), wake = set.wake()
  stave(d.s)
  const { thought,end } = ferry(d,set,wendy)
  dare(d,set,peter,[...boys.slice(1),wendy],end)
  toss(d)
  d.s.view(3.76,6.01,4.45,-.4,1.27)
  d.block((p,t) => {
    const drop = ramp(t,d.phase(fell),d.phase(fell)+.78)
    const waterY = seaLevel(d.v,p), away = ease(p,eggs,two)
    const x = set.fork[0]-1.81*away
    const z = set.fork[2]+1.26*peak(p,water,peace,lagoon)-4.35*ease(p,gratitude,thought)
    const done = ease(p,two,thought)
    afloat(root,x,waterY,z,west,t,drop)
    root.position.y = mix(set.fork[1],root.position.y,drop*drop)-.082*peak(p,fell+.0116,water,water+.013)
    root.rotation.x += .089*peak(p,loose,fell,water)
    root.rotation.z += .226*peak(p,fell,water,eggs)
    root.visible = twig.visible = bird.root.visible = p<thought
    brood(root,bird,west-.52*done)
    bird.sample({ phase:t, crouch:1,wings:.93*peak(p,loose,water,eggs),
      pitch:.69*peak(p,mother,built,loose)-.33*peak(p,peace,gratitude,lagoon),
      bite:.42*peak(p,friends,mother,built),turn:.5*peak(p,peace,gratitude,lagoon) })
    const tuck = ease(p,mother,built)
    twig.position.copy(point(bird.jaw)).lerp(point(root,0,.153,.391),tuck)
    twig.rotation.copy(root.rotation)
    crest(x,z,(t-d.phase(fell)-.78)/.89,1.08)
    wake(x,z,west-.59*away,.38*sin(Math.PI*away),1.37)

    swallow.root.visible = companion.root.visible = p<thought
    if (p<end) {
      const swoop = d.u(p,fell,order)
      peter.visible = p<thought
      peter.place(4.69-.92*swoop+1.17*done,-.31+.48*swoop-3*done,
        turn(east+.44,west-.05,ease(p,eggs,order)),1.36-.985*swoop+.088*cos(1.69*t)+1.16*done,
        .201+.386*done,-.205*peak(p,fell,water,eggs))
      peter.fly(1,.47)
      peter.watch(bird.root,1-hold(p,eggs,order,peace,gratitude))
      peter.mood.smile = .48*peak(p,flock,friends,mother)+.62*peak(p,peace,gratitude,lagoon)
      peter.mood.brow = .6*peak(p,loose,fell,water)
      for (const [i,a] of boys.slice(1).entries()) {
        a.visible = i<3 && p<thought
        const retreat = ease(p,order,peace+.011*i)
        a.place(2.31-.29*i-.22*retreat,.73-.59*i,east)
        a.pose('crouch',.63*peak(p,fell,water,eggs))
        a.pose('reach',.84*peak(p,water,eggs,order))
        a.watch(peter)
      }
    }
  })
  d.contact((p,t) => {
    if (p>=thought) return
    const hush = hold(p,eggs,order,peace,gratitude)
    peter.hand('left',peter.local(.52,1.53,.46),hush,.068,.012)
    const hand = peter.hand('right',peter.local(-.43,1.54,.49),peak(p,flock,friends,mother),.04,.02,vec(0,1,0))
    const play = ease(p,flock,friends), fly = ease(p,friends,mother)
    const dive = ease(p,lagoon,two)
    swallow.root.position.copy(hand).add(vec(1.39*(1-play)+.74*fly,.014+.47*(1-play+fly),-.74*(1-play)-1.12*fly-1.29*dive))
    swallow.root.rotation.y = turn(west,east,fly)
    swallow.sample({ phase:t,wings:1-peak(p,flock,friends,mother),turn:.61*fly })
    const other = peter.hand('left',peter.local(.44,1.61,.42),peak(p,flock,friends,built),.06,.03,vec(0,1,0))
    companion.root.position.copy(other).add(vec(.35+.16*sin(t*1.4),.25+.09*cos(4*t),.32-2.34*dive))
    companion.root.rotation.y = turn(west,PI,dive)
    companion.sample({ phase:t+.37,wings:1,turn:-.21*cos(t) })
  })
  focus(d,'A choice of adventures',false,p => p<thought ? point(root,0,.51,0) :
    p<end ? wendy.at('head') : peter.at('head'))
}
