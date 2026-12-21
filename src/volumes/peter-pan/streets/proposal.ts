import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction } from '../direction'
import type { london } from '../london'
import { prop } from '../props'
import { cab } from './cab'
import { crossing, join, pace } from './crossings'
import { hinge } from './joinery'

const half = Math.PI/2

export function proposal(d:Direction, set:ReturnType<typeof london>) {
  d.cue(3,'Three unconnected errands, none of them yet taking anybody to the door.')
  const crowd = d.word(3,'many gentlemen','One sees the lady in the doorway. The others follow his gaze.')
  const boys = d.word(3,'been boys','Recognise one another; the involuntary salutes of old schoolfellows.')
  const notice = d.word(3,'discovered simultaneously','Three shoulders square at once. No more salutes.')
  const love = d.word(3,'loved her','The first toe leaves the ground before anyone admits there is a race.')
  const sprint = d.word(3,'all ran','Break for the crossing. Alongside, the carriage makes up the difference.')
  const front = d.word(3,'her house','The coachman checks the horse with the gate nearly level.')
  const propose = d.word(3,'propose','George turns sideways under the low roof, reaching for the latch.')
  const except = d.word(3,'except Mr. Darling','The carriage stops; swing the door out of his way.')
  const step = d.word(3,'who took','One boot on the iron step, already looking inward past the rail.')
  const fare = d.word(3,'a cab','Spring clear. The other men have been running on the wrong side.')
  const nip = d.word(3,'nipped','Cut across in front of all three. Take the threshold in a single stride.')
  const first = d.word(3,'first','The two hands meet inside the hall; brake the rivals on the pavement.')
  const accept = d.word(3,'he got her','A private curtsey. The first suitor pulls up the second by the sleeve.')
  const box = d.word(3,'innermost box','As the others disperse, he thinks there must be something more.')
  const tryKiss = d.word(3,'the kiss','Mary turns her cheek, leaving precisely one corner out of reach.')
  const giveUp = d.word(3,'gave up','An abashed bow and his own hand to his lips. Admit defeat.')
  const wendyAt = d.word(3,'Wendy thought','The street years later. The laughing daughter pictures an impossible rival.')
  const temper = d.word(3,'in a passion','Nothing in the empty hall but the imagined pull on the hinges.')
  const slam = d.word(3,'slamming','Let the door do the impersonation all by itself.')
  const shut = d.word(3,'the door.','The brass knocker jumps. Wendy starts at the sound of her own idea.')
  const boast = d.cue(4,'Come round on Father’s side; he is going to tell her what really counts.')
  const respect = d.word(4,'respected him','George straightens a cuff and stands at his full height.')
  const deep = d.word(4,'deep ones','Wendy tries the same pose, gravely; he produces the market book.')
  const noOne = d.word(4,'no one really','An instant’s doubt at the figures. Turn the book the other way up.')
  const seems = d.word(4,'seemed to know','Close it with one finger between the pages; address the air over her head.')
  const up = d.word(4,'stocks were up','Draw a rising quotation. Both pairs of eyes climb with it.')
  const down = d.word(4,'shares were down','One long fall, ending at the height of her nose.')
  const nod = d.word(4,'any woman','A satisfying little nod, caught and imitated exactly half a beat late.')

  const {s} = d
  const rig = cab(d)
  const george = d.actor('george',-19,-1.46)
  const mary = d.actor('mary',-.11,-7.99)
  const wendy = d.actor('wendySchool',-1,-5.21)
  const suitors = (['suitor','admirer','clerk'] as const).map((role,i)=>{
    const actor = d.actor(role,-7.56-i*1.2,-5.4,half)
    const z = -5.61+i*.51, x=-1.04-i*.694
    const race = crossing([-7.56-i*1.2,z],[-6.9-i*1.15,z-.024],[-4.23,z+.14],[x,z])
    return {actor,race,x,z}
  })
  const ledger = prop(s,'book')
  const lead = hinge(s.live,'A race to 14')
  d.guide(lead,'The race to No. 14')
  d.guide(george,undefined,true)
  s.view(-4,2.62,-6.07,-4.58,1.374)
  const prise = (p:number) => hold(p,propose,except,fare,nip)
  const success = (p:number) => hold(p,nip,first,tryKiss,giveUp)
  const finger = (p:number) => hold(p,seems,up,down,nod)
  const quote = (p:number) => vec(-.76,mix(1.872,1.144,ease(p,up,down)),-5.66)
  d.block((p,t)=>{
    const carry = pace(ramp(p,crowd,propose),.19,.39), leave = pace(ramp(p,accept,giveUp))
    const dist = 18.68*carry+17.7*leave
    rig.drive(-19.1+dist,-1.42,half,dist,
      hold(p,crowd,boys,front,propose)+hold(p,accept,box,tryKiss,giveUp),t,prise(p))
    const future = p>=wendyAt, late = ease(p,tryKiss,giveUp), cut = ease(p,fare,first)
    const out = ease(p,except,step), land = ease(p,step,fare)
    const jump = peak(p,step,fare,nip)
    const mark = point(rig.root,.955*out+.492*land,.495-.247*out-.248*land,-.486+.517*ease(p,front,except))
    const bow = peak(p,first,accept,box)
    const test = peak(p,box,tryKiss,giveUp)
    if (future) {
      george.place(.038,-5.864,turn(-1.11,-1.48,ease(p,boast,respect)))
      george.mood.twist = .16*peak(p,boast,respect,deep)
      george.mood.nod = -.11*peak(p,boast,respect,deep)+.138*peak(p,down,nod,4.993)
      george.mood.brow = .26*peak(p,deep,noOne,seems)
      george.mood.smile = .31*ease(p,noOne,seems)
      george.watch(vec(wendy.x,1.145,wendy.z).lerp(vec(-.25,1.07,-5.68),peak(p,respect,noOne,seems))
        .lerp(quote(p),finger(p)))
    } else {
      const x = mix(mark.x,-.201,cut)
      const z = mix(mark.z,-7.281,cut)-.058*test
      george.place(x,z,turn(turn(half,Math.PI,ease(p,front,except)),2.93,cut),mix(mark.y,0,cut))
      george.pose('sit',1-ease(p,propose,step))
      george.pose('crouch',.52*peak(p,propose,except,fare)+.19*jump)
      george.stride(4.55*cut,hold(p,step,fare,nip,first),true)
      george.mood.bend = .13*jump+.259*bow+.392*test+.132*late
      george.mood.lean = -.061*jump+.086*test
      george.mood.tilt = -.11*test
      george.mood.smile = .46*success(p)
      george.mood.flush = .35*ease(p,crowd,nip)
      george.watch(mary)
    }
    mary.visible = !future
    mary.place(-.11+.122*test,-7.997,.048-.72*test)
    mary.pose('crouch',bow*.196)
    mary.mood.tilt = .218*test
    mary.mood.smile = .21+.43*bow+.28*test
    mary.watch(george)
    const startled = peak(p,slam,shut,boast+.087)
    wendy.visible = future
    wendy.place(-1.03,-5.415,turn(2.47,1.889,d.u(p,shut,boast+.106)))
    wendy.pose('brace',.26*startled)
    wendy.mood.brow = .44*peak(p,wendyAt,temper,shut)+.18*ease(p,boast,deep)
    wendy.mood.smile = .41*peak(p,temper,slam,boast+.055)
    wendy.mood.tilt = -.201*peak(p,deep,noOne,seems)
    wendy.mood.nod = -.091*peak(p,respect,deep,noOne)+.156*peak(p,nod,4.969,4.999)
    wendy.watch(p<boast ? vec(0,1.48,-7) : vec(george.x,1.63,george.z).lerp(quote(p),finger(p)))
    ledger.visible = p>=respect
    set.door14(1-ease(p,slam,shut))

    suitors.forEach(({actor,race,x,z},i)=>{
      const raceTime = pace(ramp(p,love+i*.005,first+.048*i),.32,.19)
      const salute = peak(p,crowd+i*.008,boys+i*.007,notice)
      const arrive = ease(p,nip,first+.048*i)
      const exit = pace(ramp(p,box+.016*i,giveUp))
      const path = race(raceTime)
      actor.visible = !future
      actor.place(mix(path.x,x-4.261*exit,arrive),mix(path.z,z,arrive),
        turn(turn(half,2.44-.15*i,arrive),-half,ease(p,box,box+.068+i*.004)))
      actor.stride(path.distance+4.26*exit,Math.max(path.weight,hold(p,box,box+.081,tryKiss,giveUp)),p<box)
      actor.pose(i===1?'reach':'listen',.49*salute)
      actor.pose('brace',(.391+i*.09)*peak(p,nip,first+.038*i,box))
      actor.mood.bend = .13*salute+.082*peak(p,love,sprint,propose)
      actor.mood.brow = .42*peak(p,boys,notice,love)+.52*peak(p,nip,accept,box)
      actor.mood.grief = (.29+i*.085)*ease(p,nip,accept)
      actor.mood.tilt = i===2?.132*arrive:0
      actor.watch(p<notice && p>crowd ? suitors[(i+1)%3].actor : p<propose ? mary : george)
    })
    lead.position.lerpVectors(suitors[0].actor.local(0,1.9,0),george.local(0,1.91,0),ease(p,love,front))
    lead.position.lerp(wendy.local(0,1.98,0),ease(p,giveUp,wendyAt))
  })
  d.contact(p=>{
    if (p<wendyAt) {
      const unlatch = hold(p,front,propose,except,step)
      george.hand('left',point(rig.door!,-.08,.72,-.54),unlatch,.77,.52)
      join(george,'right',mary,'left',success(p))
      george.hand('right',george.at('lips',0,0,.047),peak(p,tryKiss,giveUp,wendyAt),.26,.09)
      const check = peak(p,first,accept,box)
      suitors[0].actor.hand('left',suitors[1].actor.at('armR'),check,.44)
      return
    }
    const invert = ease(p,noOne,seems)
    const book = george.hand('left',george.local(.171,.978+.106*invert,.382),ease(p,respect,deep),.73)
    ledger.position.copy(book)
    ledger.rotation.set(-.734,george.yaw,Math.PI*(1-invert),'YXZ')
    ledger.getObjectByName('cover')!.rotation.y = -2.57*hold(p,respect,deep,noOne,seems)
    george.hand('right',quote(p),finger(p),.98,.027)
    wendy.hand('left',wendy.at('chest',.116,.075,.139),peak(p,respect,deep,noOne),.33,.12)
  })
}
