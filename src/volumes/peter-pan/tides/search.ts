import { type Direction, ease, hold, mix, peak, point, turn, vec } from '../direction'
import { animal } from '../fauna'
import { aboard, float, lanternAt, seat, shoes } from '../oars/company'
import { draw, jump, openWater, swimHands, tread, type Company } from './combatants'
import { type Lagoon, east, west, PI, sin, cos, hands, side, surface } from './navigation'
import { followHull } from './stave'

// Two on each thwart. Keep the companion of each oarsman outboard,
// on the side opposite the working blade. Order follows children().
const seats = [
  [.045,.52,-1], [.20,1.47,-1], [-.24,-1.52,1], [-.045,-.51,-1],
  [.24,-1.52,1], [-.20,1.47,-1], [.436,-.51,-1], [-.439,.52,-1],
]

export function search(d: Direction, set: Lagoon, c: Company, clear: number, sweep: number, flee: number) {
  const run = d.cue(136,'A heel overturns the lantern. The captain tumbles after it.')
  const swimming = d.word(136,'in the water','Hook goes headlong into the western channel.')
  const white = d.word(136,'white fear','He dares look over one shoulder.')
  const clock = d.word(136,'crocodile','The familiar snout comes out of the wake, keeping its distance.')
  const uneasy = d.word(136,'uneasy','No one cheers. Michael counts faces in the water.')
  const lost = d.word(136,'lost both','Pair off. Look for the two heads at the opposite ends of the islet.')
  const scour = d.word(136,'scouring','Two boys cut across the northern shallows. Others beat the foam.')
  const call = d.word(136,'calling','Slightly cups one hand to call.')
  const find = d.word(136,'found the dinghy','Catch the shipped sweeps. Board by both sides, in four pairs.')
  const home = d.word(136,'went home','John and Nibs bring the sweeps out of the water together.')
  const hail = d.word(136,'Peter,','Call towards the rock, then the far shore.')
  const laugh = d.word(136,'mocking laughter','Three derisive voices answer from the northern flats.')
  const hope = d.word(136,'swimming back','Look in the foam for a swimmer.')
  const sky = d.word(136,'flying','All eight look up in the same direction.')
  const trust = d.word(136,'faith in Peter','Go back to rowing in earnest.')
  const late = d.word(136,'chuckled','A much easier thought occurs to them. Grins spread down the thwarts.')
  const blame = d.word(136,'mother Wendy’s fault','Turn to one another on the last stroke.')
  const { hook,starkey,smee,boat,cork,lantern } = c
  const crocodile = animal(d.s,'crocodile')
  const bite = set.wake(), crash = set.splash(), wash = set.wake()
  d.s.block(-7.74,0,4.4,1.58)
  const hull = d.s.walls.at(-1)!
  // A shorter catch than the adults can manage. Bend towards the pin on
  // the recovery so both hands stay on the loom at its furthest extent.
  const row = (p: number) => ease(p,home,hail)*(.89-.071*peak(p,hope,sky,trust))
  const headway = (p: number) => ease(p,home,137)
  d.block((p,t) => {
    // No pirate can remain on the rock or in the boat to hear the calls.
    const gone = d.u(p,130.28,131.7)
    tread(smee,5.89+4.11*gone,-1.55-.35*gone,east,t,2,.16-.58*gone)
    tread(starkey,-9.66-6.56*gone,-.77-.46*gone,west,t,7,.17-.48*gone)
    smee.visible = starkey.visible = gone<.97
    cork.visible = smee.visible
    const out = ease(p,run,swimming)
    const past = ease(p,swimming,136.322)
    if (p>=run) {
      const heading = turn(east-.237,west,out)
      tread(hook,-3.81-22.5*past,1.31+.27*past,heading,t,3,.214,.98)
      jump(hook,vec(-.492,0,.194),out,heading,.47)
      hook.pose('crouch',1-ease(out,0,.37))
      hook.mood.bend = .856*(1-ease(out,0,.45))
      hook.mood.nod = mix(-.49,hook.mood.nod,out)
      hook.fly(.32*out,.89)
      hook.visible = past<1
      hook.mood.grief = .84
      hook.mood.brow = .75
      hook.mood.flush = 0
      hook.mood.shake = .65*peak(p,swimming,white,clock)
    }
    const x = -3.81-22.5*past+3.27+.31*cos(t*2.13)
    const rise = ease(p,white+.002,clock)
    crocodile.root.visible = rise>0 && past<1
    crocodile.root.position.set(x,-.99-.72*(1-rise),1.46)
    crocodile.root.rotation.y = west
    crocodile.sample({ phase:t, swim:1, bite:.24+.38*peak(p,white,clock,uneasy), tick:1 })
    bite(x-2.15,1.46,west,crocodile.root.visible ? rise : 0,1.94)
    crash(-3.31,1.31,(t-d.phase(swimming))/.87,1.4)

    const round = ease(p,home,136.72)
    const yaw = .042*(1-round)+.97*sin(PI*round)
    const boatX = -7.74+15.26*headway(p)
    // The scoured channel is north of the submerged rock, including
    // clearance for the full reach of the spoon on the inside turn.
    const boatZ = .091-5.7*round
    float(boat,t,-.4,boatX,boatZ,.019*row(p)*cos(3.17*t),.037*peak(p,find,home,hail),yaw)
    boat.row((t-d.phase(home))*3.17,row(p))
    wash(boatX,boatZ,east+yaw,.47*(1-headway(p))+.43*row(p),2.53)
    followHull(hull,boat.root,.79,2.2)
  })

  const boys = c.boys.slice(1)
  for (const [i,a] of boys.entries()) {
    const [sx,sz,face] = openWater[i], [bx,bz,dir] = seats[i]
    const k = bx<0 ? -1 : 1
    const climb = find-.017+.0039*(i%4)
    const settle = climb+.047
    const splash = set.splash()
    d.block((p,t) => {
      const startle = ease(p,clear,sweep+.07)
      const scatter = d.u(p,sweep,flee)
      const run = d.u(p,131.8,uneasy)
      const gather = ease(p,lost,climb)
      const board = ease(p,climb,settle)
      const forward = i===1 || i===3
      const away = forward ? (.66+.37*i)*scatter : 0
      const pair = i===2 || i===5
      // The two on the east side must go ROUND, not through, the rock.
      const path = pair ? d.u(p,131.41,scour) : run
      const fieldX = mix(sx-away,pair ? -4.81-i*.27 : -5.01-.71*i,path)
      const fieldZ = pair ? mix(sz,-3.37-.16*i,ease(path,0,.33)) : mix(sz,(i%2 ? -1 : 1)*1.67,path)
      const near = point(boat.root,k*.985,.05,bz)
      const x = mix(fieldX,near.x,gather)
      const z = mix(fieldZ,near.z,gather)
      const look = turn(face,forward ? west : face,startle)
      const heading = turn(look,k<0 ? PI : 0,gather)
      const scan = peak(p,uneasy,scour,call)
      const eye = .193-.21*peak(p,sweep+.017*i,flee,130.77)+.08*scan+.16*gather
      if (board<1) {
        const flat = ease(Math.abs(z),1.93,2.59)
        surface(a,x,-.4,z,heading,t,.49+.97*flat,.08*sin(3.8*t+i),eye,.61)
        const seatAt = point(boat.root,bx,seat(a),bz)
        const start = a.pivot.position.clone()
        const mark = start.lerp(seatAt,board)
        a.place(mark.x,mark.z,turn(heading,dir*east,board),mark.y+.69*sin(PI*board),
          a.pivot.rotation.x*(1-board),a.pivot.rotation.z*(1-board))
        a.pose('crouch',sin(PI*board))
        a.pose('sit',ease(board,.69,1))
      } else {
        aboard(a,boat,bx,seat(a),bz,dir*east)
        a.pose('sit')
      }
      a.mood.damp = 1
      a.mood.smile = .65*ease(p,late+.006*i,blame)
      a.mood.grief = .43*hold(p,white,uneasy,laugh,trust)
      a.mood.jaw = .44*peak(p,scour,call,find)
      a.mood.tilt = .21*k*peak(p,call,find,home)
      a.mood.nod = .23*peak(p,laugh,hope,sky)-.48*peak(p,hope,sky,trust)
      a.mood.shake = .41*scan*sin(t*2.8+i)
      const rowing = i===0 || i===3
      if (rowing) a.mood.bend = row(p)*(.18+.431*cos((t-d.phase(home))*3.17))
      a.watch(hook,1-ease(p,flee,131.3))
      a.watch(vec(0,.17,.11),hold(p,uneasy,scour,laugh,hope))
      a.watch(boys[[6,5,4,7,2,1,0,3][i]],ease(p,trust,late))
      splash(near.x,near.z,(t-d.phase(climb))/.82,.56)
    })
    d.contact((p,t) => {
      const board = ease(p,climb,settle)
      const stow = ease(board,.68,1)
      if (board>=1) shoes(a,.117,.351,.045-seat(a))
      else swimHands(a,(4.01+.06*i)*t,1-ease(p,climb-.015,climb))
      if (a===c.slightly) a.hand('left',a.at('lips',.081,0,.065),peak(p,scour,call,climb),.16)
      const rowing = i===3 ? boat.oars[0] : i===0 ? boat.oars[1] : null
      for (const hand of hands) {
        const z = bz+.103*side(hand), section = z/2.166
        const breadth = .763*(1-.952*Math.max(0,section)**2.7-.372*Math.max(0,-section)**2.2)
        a.hand(hand,point(boat.root,k*breadth,.51,z),hold(p,climb-.015,climb,climb+.018,settle),.78)
        if (rowing) a.hand(hand,point(rowing[hand]),stow*ease(p,home,hail),.92)
        else if (hand==='left') a.hand(hand,a.at('lips',.086,.023,.069),peak(p,home,hail,laugh),.19)
      }
    })
  }

  const mermaids = (['mermaid','mermaid2','mermaid3'] as const).map((role,i) => {
    const m = d.actor(role,0,0)
    d.block((p,t) => {
      const rise = hold(p,hail+.017*i,laugh+.012*i,sky,trust+.007*i)
      const voice = peak(p,laugh-.024,laugh+.012*i,hope)
      m.visible = rise>0
      surface(m,-4.48+1.49*i,-.4,-1.81-.84*i,PI-.38,t,1.49,.16*cos(4*t+i),-.34+.76*rise,.62)
      m.mood.jaw = voice*(.54+.37*sin(t*19+i))
      m.mood.smile = .78
      m.mood.nod = -.24*voice
      m.watch(boat.root)
    })
    return m
  })
  d.contact((p,t) => {
    swimHands(smee,4.07*t)
    swimHands(starkey,4.71*t)
    draw(cork,smee,1,vec(-.73,.39,.08))
    for (const a of mermaids) if (a.visible) swimHands(a,2.36*t,.67)
    const roll = ease(p,run,swimming)
    const at = vec(-1.86,d.s.heightAt(-1.86,.28)+.365,.28).lerp(vec(-3.32,-.79,.72),roll)
    at.y += .29*sin(PI*roll)
    // The flame rises vertically inside the tumbling cage. Set its bank
    // before lanternAt measures up and aims the beam through the shield.
    lantern.rotation.z = roll*PI*1.31
    lanternAt(lantern,at,vec(-.47,.61,.53),t,1-ease(roll,.68,.88))
    lantern.visible = roll<1
  })
  return { swimming,clock,find,hail }
}
