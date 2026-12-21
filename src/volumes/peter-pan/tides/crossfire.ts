import type { Group, Vector3 } from 'three'
import { type Direction, type Performer, ease, hold, mix, peak, vec, turn } from '../direction'
import { prop } from '../props'
import { blade, draw, frog, jump, openWater, swimHands, tread, type Company } from './combatants'
import { type Lagoon, east, west, PI, sin, stroke } from './navigation'

// Bring the point to the outside of a garment. The point is always a full
// blade length from the grip, including the oblique parry in the spray.
function parry(tool: Group, a: Performer, mark: Vector3, axis: Vector3, length: number, weight: number) {
  const wrist = mark.clone().addScaledVector(axis.normalize(),-length)
  const hilt = a.hand('right',wrist,weight,.94)
  const guard = vec(.17,.87,.42)
  blade(tool,hilt,guard.lerp(mark.sub(hilt).normalize(),weight))
}

export function crossfire(d: Direction, set: Lagoon, c: Company, ay: number, lam: number, impact: number) {
  const heads = d.cue(127,'One head, then two; a hollow closes behind Curly’s heel.')
  const glint = d.word(127,'flash of steel','The two boys fling up their short swords on different sides of a breaker.')
  const whoop = d.word(127,'whoop','A shout at the wrong voice. Michael comes out of the trough.')
  const muddle = d.word(127,'confusion','Nibs turns towards him, taking the bobbing head for a pirate.')
  const hit = d.word(127,'struck','The two points ring together. Pull both elbows back at once.')
  const mistake = d.word(127,'own side','Two abashed looks. Michael lets his guard down.')
  const cock = d.word(127,'corkscrew','Smee takes the blade round in a small tight circle.')
  const touch = d.word(127,'Tootles','Catch the seam under Tootles’s arm with the flat turned out.')
  const side = d.word(127,'fourth rib','A hand closes over the seam; draw back, coughing.')
  const counter = d.word(127,'pinked','Curly flicks the sailmaker’s sleeve before Smee can turn round.')
  const curlyCue = d.word(127,'Curly','Leave Smee inspecting the sleeve; Curly kicks clear.')
  const far = d.word(127,'Farther from the rock','Look beyond the drifting stern, towards Starkey.')
  const pursue = d.word(127,'pressing','He has no cutlass now; lunge with both empty hands.')
  const scatter = d.word(127,'the twins','Slightly takes the middle; one twin dives, the other doubles back.')
  const { smee,tootles,curly,michael,nibs,slightly,twin1,twin2,cork,starkey } = c
  const swords = [michael,nibs,curly].map(a => {
    const item = prop(d.s,'sword')
    item.name = `${a.pivot.name} · short sword`
    return item
  })
  const wrong = set.splash(), startle = set.splash(), tail = set.splash()
  const positions = [
    [-5.52,1.41,east], [3.79,-.61,east], [-3.86,1.52,west],
    [-8.29,-1.46,east], [5.87,.71,west], [-8.92,-.45,east], [-8.95,1.05,east],
  ]
  const take = d.at(121,'Take him')
  d.block((p,t) => {
    const back = peak(p,side,counter,curlyCue), advance = peak(p,cock,touch,side)
    const flurry = hold(p,glint,whoop,hit,mistake)
    const turns = ease(p,counter,curlyCue)
    const end = ease(p,curlyCue,128)
    if (p>=take) {
      const dive = d.u(p,take,impact), cross = d.u(p,impact,heads)
      const position = mix(3.87,5.17,cross)-.11*advance+.72*end
      const yaw = turn(east,west,cross)+2.43*turns
      tread(smee,position,mix(.17,-1.55,end),yaw,t,2,.13+.29*hold(p,mistake,cock,counter,far),.69)
      jump(smee,vec(2.22,set.ground(2.22,.16),.16),dive,yaw,.42)
      smee.pose('jump',sin(PI*dive))
      smee.fly(.228*dive,.727)
      smee.mood.nod *= dive
      smee.mood.brow = .51*back
      smee.mood.jaw = .53*back
      smee.mood.lids = .78*peak(p,take,impact,ay)+.56*back
      smee.watch(tootles,1-turns)
      smee.watch(curly,turns)
    }
    const swimmers = [michael,tootles,nibs,slightly,curly,twin1,twin2]
    for (const [i,a] of swimmers.entries()) {
      const [x,z,yaw] = positions[i], [fx,fz,fy] = openWater[i+1]
      const appear = ease(p,ay+.057*i,ay+.32+.057*i)
      const clear = d.u(p,lam,heads)
      const split = a===twin1 || a===slightly || a===twin2
      const u = split ? d.u(p,126.7,128) : end
      let px = mix(x,fx,u), pz = mix(z,fz,u)
      let eye = -.57+.744*appear-.21*sin(PI*clear)
      if (a===nibs || a===michael) {
        const k = a===nibs ? -1 : 1
        px += k*.183*flurry
        pz += .127*flurry
        eye += .21*flurry-.17*peak(p,heads,glint,whoop)
        a.mood.lids = peak(p,muddle,hit,mistake)
        a.mood.tilt = -.25*k*peak(p,hit,mistake,cock)
        a.watch(a===nibs ? michael : nibs)
      } else if (a===tootles) {
        px += .12*advance-.27*back
        pz += .57*hold(p,heads,mistake,side,curlyCue)
        eye += .33*hold(p,whoop,cock,touch,side)-.17*back
        a.watch(smee)
        a.mood.grief = .76*hold(p,touch,side,curlyCue,128)
      } else if (a===curly) {
        px += .25*peak(p,lam,heads,glint)+.087*back
        pz -= .27*back
        eye += .27*back
        a.watch(smee)
        a.mood.smile = .47*peak(p,counter,curlyCue,128)
      } else {
        const press = peak(p,far,pursue,scatter)
        const dip = peak(p,pursue,scatter,128)
        pz += (i===5 ? -.33 : .29)*press
        px += i===3 ? .42*press : -.29*dip
        eye += (a===twin1 ? -.42 : .17)*dip
        a.watch(starkey)
        a.mood.brow = .48*press
      }
      const lunge = sin(PI*u)
      tread(a,px,pz,turn(yaw,fy,u),t,i+2,eye,.46+.53*lunge)
      a.visible = appear>0
    }
    wrong(-4.71,1.62,(t-d.phase(hit))/.84,.57)
    startle(3.99,-.14,(t-d.phase(side))/.83,.74)
    tail(-10.01,-1.4,(t-d.phase(scatter))/.87,.93)
  })
  d.contact((p,t) => {
    const lift = d.u(p,lam,126.69)
    const wrongSide = hold(p,whoop,hit,hit+.012,mistake)
    const leftSeam = hold(p,cock,touch,touch+.008,side)
    const countering = hold(p,side,counter,counter+.008,curlyCue)
    const sweep = sin(PI*ease(p,cock,touch))
    const startled = hold(p,touch,side,curlyCue,128)
    const press = peak(p,far,pursue,scatter)
    for (const [i,a] of [michael,nibs,curly].entries()) {
      const weapon = swords[i]
      weapon.visible = p>lam && p<127.985
      const dip = ease(p,far,127.985)
      const high = hold(p,heads,glint,mistake,cock)
      const base = a.local(-.24,.91+.51*high-1.21*dip,.1+.28*lift)
      a.hand('right',base,lift,.96)
      stroke(a,'left',t*(3.12+.27*i),.84)
      const k = i ? -1 : 1
      blade(weapon,a.grip('right'),vec(.47*k,.42+.29*high,-.26))
      if (i<2 && wrongSide>0) parry(weapon,a,vec(-4.687,.167,1.59),
        vec(.89*k,.53,k*.04),.60,wrongSide)
    }
    if (p>=take) {
      stroke(smee,'left',4.1*t,.88*ease(p,take,impact))
      const ready = frog(smee).lerp(smee.local(-.31,1.49,.37),lift)
      smee.hand('right',ready,d.u(p,ay,lam),.87)
    }
    draw(cork,smee,lift,vec(-.78,.58,.12))
    if (leftSeam) {
      parry(cork,smee,tootles.at('chest',-.108,-.011,.126),vec(-.96,.18*sweep,-.24),.76,leftSeam)
      cork.rotateY(2.6*sweep)
    }
    smee.hand('left',smee.at('armR'),peak(p,counter,curlyCue,128),.47)
    if (countering) parry(swords[2],curly,smee.at('armL',.01,-.091,.041),vec(-.97,-.07,-.09),.60,countering)
    swimHands(tootles,4.07*t)
    tootles.hand('right',tootles.at('chest',-.108,-.011,.126),startled,.52)
    for (const [i,a] of [slightly,twin1,twin2].entries()) {
      swimHands(a,(4.6+.38*i)*t,.61+.35*press)
    }
    starkey.hand('left',slightly.at('elbowL'),press,.63)
    starkey.hand('right',twin1.at('armL'),press,.57)
  })
}
