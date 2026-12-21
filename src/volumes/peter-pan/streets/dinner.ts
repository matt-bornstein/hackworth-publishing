import { paint } from '../../../furniture/finishes'
import { oval, pi, sequence } from '../../../furniture/workshop'
import { ease, hold, mix, peak, turn, vec, type Direction } from '../direction'
import type { london } from '../london'
import { crossing, join } from './crossings'
import { hinge } from './joinery'

export type Square = ReturnType<typeof london>
const {sin,cos} = Math
const profile = pi/2

/** Street doors swing into the houses, about the reader's right jamb
 * when facing No. 14. There is a brass knob on each side. */
export function knob(house:14|27,open:number,inside=false) {
  const k = house===14 ? -1 : 1, a = open*k*profile
  const offset = (inside ? 1 : -1)*k*.12
  return vec(.9-.9*cos(a)+offset*sin(a),1.1,7*k+.9*sin(a)+offset*cos(a))
}

/** The table keeps its seating plan when we cut away from it. The empty
 * chairs are on the aisle, where two late arrivals have just been standing. */
export function supper(d:Direction) {
  const hostess = d.actor('hostess',-3.35,12.60,pi,'sit')
  const lady = d.actor('lady',-4.45,9.95,profile,'sit')
  const man = d.actor('man',-4.45,10.8,profile,'sit')
  const clerk = d.actor('clerk',-4.45,11.65,profile,'sit')
  const guest = d.actor('admirer',-2.25,10.8,-profile,'sit')
  const maid = d.actor('maid',1.32,9.67,-profile)
  function table(p:number, attention:number, surprise:number, target: Parameters<typeof hostess.watch>[0]) {
    hostess.watch(clerk,1-attention)
    hostess.watch(target,attention)
    hostess.pose('sitTalk',1-surprise,ease(p,d.start,d.end))
    hostess.mood.tilt = -.08+.24*attention
    hostess.mood.brow = .22*attention+.5*surprise
    hostess.mood.smile = .45*(1-surprise)
    hostess.mood.jaw = .195*surprise
    lady.watch(guest,1-attention)
    lady.watch(target,attention)
    lady.mood.twist = -.33*surprise
    lady.mood.tilt = -.18*attention
    lady.mood.brow = .53*surprise
    man.watch(lady,1-attention)
    man.watch(target,attention)
    man.mood.bend = .15*(1-attention)-.23*surprise
    man.mood.round = .34*surprise
    clerk.watch(hostess,1-surprise)
    clerk.watch(target,surprise)
    clerk.mood.nod = .175*(1-attention)
    clerk.mood.tilt = .12*attention
    guest.watch(lady)
    guest.mood.twist = 1.01*surprise
    guest.mood.bend = -.128*surprise
    guest.watch(target,surprise)
  }
  return { hostess, maid, lady, man, guest, table }
}

function prints(d: Direction, path:ReturnType<typeof crossing>, colour:number) {
  const first = hinge(d.s.live,'A mark in the powder',[0,0,0],m=>{
    const grey = paint('satin',colour)
    m.block(grey,[0,0,.065],[.091,.003,.147],.001,.044)
    m.outline(paint('satin',0xc6d5e4),[0,.001,.065],oval(.091,.147,.044),.002)
    m.block(grey,[0,0,-.047],[.051,.002,.059],.0008,.017)
  })
  const marks = sequence(21,i=>{
    const g = i===0 ? first : first.clone()
    if (i) d.s.live.add(g)
    const u=(i+.38)/22,{x,z,yaw}=path(u)
    const side=i%2 ? 1 : -1
    g.position.set(x+side*.086*cos(yaw),.006,z-side*.086*sin(yaw))
    g.rotation.y = yaw+side*.09
    return {g,u}
  })
  return (u:number) => { for (const mark of marks) mark.g.visible = mark.u<=u }
}

export function stars(d:Direction,set:Square) {
  const start = d.cue(103,'No callers or passers-by. The parents are just beyond the portico of 14.')
  const yards = d.word(103,'few yards','An offered hand and the first testing step down from the walk.')
  const snow = d.word(103,'slight fall of snow','The leading slipper stays in the air an instant above the drift.')
  const pick = d.word(103,'picked their way','Take the strip of bare setts across the wheel marks, arm in arm.')
  const shoes = d.word(103,'soil their shoes','George holds still while Mary looks at the toe she has saved.')
  const alone = d.word(103,'only persons','Look along the deserted street, both ways at once.')
  const starsAt = d.word(103,'stars were watching','Mary feels observed and checks over the far shoulder.')
  const forever = d.word(103,'look on for ever','Half turn towards the nursery window; she is the one who cannot leave.')
  const punishment = d.word(103,'a punishment','He notices her hand slacken. Wait one more instant by the rut.')
  const older = d.word(103,'older ones','Take her hand again, drawing her over the last ridge of snow.')
  const wink = d.word(103,'winking','A foot catches. The couple laugh without quite looking at each other.')
  const little = d.word(103,'little ones','The last exposed stretch; the maid recognises them from the landing.')
  const peter = d.word(103,'friendly to Peter','Find the dry stone at 27. Mary turns, listening for the dog.')
  const blow = d.word(103,'blow them out','An approach to the door from the dining-room side. A hand on the knob.')
  const fun = d.word(103,'fond of fun','The maid draws the door back; the light reaches the couple.')
  const side = d.word(103,'his side to-night','George stands aside to let his wife pass him.')
  const away = d.word(103,'grown-ups out of the way','George too is over the threshold. The maid follows the door back.')
  const door = d.word(103,'door of 27','Return the great panel against the jamb.')
  const shut = d.word(103,'closed on','Catch the last gleam on the brass knob. Only the stars have the street.')
  const sky = d.word(103,'commotion','The hostess looks past the late guests to the little light outside.')
  const small = d.word(103,'smallest of all','Nobody at supper answers it. Give the square to the tiny star.')
  const now = d.word(104,'Now','At the call, the last upward glance is gone and the window is unguarded.')
  const mary = d.actor('maryEvening',-.32,-5.23)
  const george = d.actor('georgeEvening',.5,-4.88)
  const meal = supper(d)
  const going = crossing([-.32,-5.23],[-.69,-4.09],[-.37,-3.37],[-.305,-1.92],
    [-.395,-.46],[-.12,.65],[-.17,2.86],[-.55,3.76],[-.37,5.53])
  const company = crossing([.5,-4.88],[.139,-4.04],[.347,-3.49],[.505,-2.133],
    [.39,-.58],[.622,.65],[.568,2.68],[.237,3.911],[.546,5.29])
  const herShoes = prints(d,going,0x8f9cb3), hisShoes = prints(d,company,0x69798a)
  const star = hinge(d.s.live,'The smallest star',[-2,10.86,-6.91])
  d.guide(mary)
  d.guide(star,'The nursery window',true)
  const arms = (p:number)=>hold(p,yards,snow,starsAt,forever)+hold(p,punishment,older,little,peter)
  const opened = (p:number)=>hold(p,blow,fun,door,shut)
  d.block(p=>{
    const open = opened(p)
    set.door14(0)
    set.door27(open)
    const u=.22*ease(p,start,snow)+.24*ease(p,pick,shoes)+.123*ease(p,alone,starsAt)
      +.235*ease(p,punishment,wink)+.182*ease(p,little,peter)
    const lookBack = hold(p,starsAt,forever,punishment,older)+peak(p,little,peter,fun)
    const stumble = peak(p,older,wink,little)
    const a = going(u), b = company(u)
    herShoes(u); hisShoes(u)
    if (p<fun) {
      mary.place(a.x,a.z,turn(a.yaw,-2.19,lookBack))
      george.place(b.x,b.z,turn(b.yaw,-.79,peak(p,starsAt,punishment,older)))
      const move = hold(p,start,yards,pick,shoes)+peak(p,shoes,alone,starsAt)
        +hold(p,punishment,older,older+.04,wink)+peak(p,little,(little+peter)*.5,peter)
      mary.stride(a.distance,move)
      george.stride(b.distance,move)
    } else {
      mary.route(p,[fun,-.37,5.53,0],[side,-.29,7.027,0],[away,-.39,9.118,-.46],
        [shut,-1.13,10.24,-.61],[small,-1.21,11.29,[-3.35,12.6]])
      george.route(p,[fun,.546,5.29,0],[side,.288,5.864,-.29],[away,-.034,7.838,0],
        [shut,-.039,9.114,-.6],[sky,-1.184,9.86,[-3.35,12.6]])
    }
    const down = peak(p,start,snow,starsAt)+peak(p,older,wink,little)
    mary.watch(george,1-lookBack)
    mary.watch(vec(a.x,.05,a.z+.344),down)
    mary.watch(vec(-2,10,-7),lookBack)
    mary.watch(meal.hostess,ease(p,side,away))
    mary.mood.bend = .135*down+.096*peak(p,sky,small,now)
    mary.mood.tilt = -.141*stumble-.13*lookBack
    mary.mood.brow = .48*lookBack
    mary.mood.smile = .38*stumble+.24*ease(p,away,sky)
    george.watch(mary)
    george.watch(vec(b.x,.04,b.z+.429),down)
    george.watch(vec(9,1.52,0),peak(p,shoes,alone,starsAt))
    george.watch(meal.hostess,ease(p,away,sky))
    george.mood.lean = .136*stumble
    george.mood.bend = .091*down+.13*peak(p,shut,sky,small)
    george.mood.smile = .17+.3*stumble
    const hand = knob(27,open,true)
    const serve = hold(p,little,blow,shut,sky)
    meal.maid.place(mix(1.37,hand.x-.326,serve),mix(9.78,hand.z+.342,serve),[hand.x,hand.z])
    meal.maid.watch(mary)
    meal.table(p,ease(p,side,door),0,george)
    meal.hostess.watch(star,peak(p,door,sky,small))
  })
  d.contact(p=>{
    join(mary,'left',george,'right',arms(p),.517)
    meal.maid.hand('left',knob(27,opened(p),true),hold(p,peter,blow,shut,sky))
    mary.hand('right',mary.at('hips',-.219,-.142,.131),hold(p,start,yards,peter,side),.7)
  })
}
