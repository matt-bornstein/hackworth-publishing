import { CatmullRomCurve3 } from 'three'
import { ease, hold, peak, point, turn, vec } from '../direction'
import { muddy } from './door'
import { atBedside, kneesAt, pillow, sill } from './fading'
import { angle, clasp, guide, half, longAxis, pad, path, weapon, type Room } from './room'
import { cradle } from './touch'

const { PI, sin, cos } = Math

export function belief({d,boy,sword,dagger,sheath}:Room) {
  const tink=d.actor('tink',3.084,-4.085)
  d.s.view(2.343,-1.23,3.005,-3.869,1.096)
  guide(d,boy,'Peter Pan')
  guide(d,tink,'Tinker Bell',true)
  d.cue(54,'His knees are still on the cushion, his hands on the sill.')
  const spread=d.word(54,'flung out','Fling the two hands wide, lifting the face away from the opening.')
  const nobody=d.word(54,'no children','Rise and turn. The eight places are empty.')
  const night=d.word(54,'night time','Step backwards off the cushion. Look to the seam in the roof.')
  const all=d.word(54,'addressed all','Carry one hand up as if sending a voice through the earth.')
  const dream=d.word(54,'dreaming','Look through the roots far beyond the room.')
  const girls=d.word(54,'boys and girls','Sweep the western shafts from right to left.')
  const baskets=d.word(54,'hung from trees','Include the highest branches. Take a great breath.')
  const first=d.word(55,'Do you believe','Send the question into the night over the empty bed.')
  const cry=d.word(55,'cried','Recoil from the effort and listen.')
  const sit=d.word(56,'sat up','She rolls up, almost too quickly. He turns at the movement.')
  const fate=d.word(56,'listen','A hand to her ear. Let the night come to her.')
  const maybe=d.word(57,'heard answers','Tip forward with the first hint of an answer.')
  const not=d.word(57,'wasn’t sure','An ear to the other side. Draw in the knees.')
  const ask=d.word(58,'What do you think','Look straight back at him for a decision.')
  const look=d.word(58,'Peter','He cannot give her one. Turn to the other side of the world.')
  const second=d.word(59,'If you believe','Call up the eastern tree now, both hands round the voice.')
  const shout=d.word(59,'shouted','Step on to the balls of his feet.')
  const clap=d.word(59,'clap your hands','Open both palms with the new command.')
  const plea=d.word(59,'don’t let Tink','Point one hand back towards the little room.')
  const many=d.word(60,'clapped','An immense answering sound. She steadies herself on the counterpane.')
  const some=d.cue(61,'He listens into a patch of silence; she sinks a little.')
  const hiss=d.word(62,'hissed','A flinch, then the first spark of indignation.')
  const hush=d.word(63,'stopped suddenly','Stop dead with the sound. His hands stay up.')
  const mothers=d.word(63,'mothers','He turns to her, his own hands slowly coming down.')
  const saved=d.word(63,'Tink was saved','The light is holding. Look at one another.')
  const voice=d.word(63,'voice grew strong','A whole clear note. Let the wings unfold.')
  const spring=d.word(63,'popped','Spring free of the bolster, clear of the chandelier.')
  const flash=d.word(63,'flashing','Out between the curtains and away in a bank, lighting the roof.')
  const merry=d.word(63,'merry and impudent','She turns on a wing. He has quite forgotten his tears.')
  const thanks=d.word(63,'thanking','Over his head without stopping to thank anybody.')
  const chase=d.word(63,'get at','She doubles back after the hiss. He returns to the weapon pegs.')
  const foes=d.word(63,'had hissed','One little fist towards the woods; one hand at the hilt.')
  const now=d.word(64,'And now','Lift the short sword clear of the horns.')
  const rescue=d.word(64,'rescue','Pull it to the left and draw the dagger with the right.')
  const wendy=d.word(64,'Wendy','Turn to the shaft. His answer is a name.')

  const arc=new CatmullRomCurve3([vec(3.041,.99,-3.771),vec(2.824,1.218,-2.416),
    vec(1.519,1.683,-.626),vec(-1.161,1.791,.524),vec(-1.947,1.405,-.47),
    vec(-.207,1.73,-1.523),vec(2.774,1.657,-1.619),vec(3.124,1.302,-.192)])
  const up=(p:number)=>ease(p,spread,nobody)
  const lit=(p:number)=>ease(p,mothers,voice)
  d.block((p,t)=>{
    // Both targets are far above eye height, in opposite parts of the
    // wood. The observer's position and input never enter the scene.
    const stand=up(p), step=ease(p,nobody,night)
    const call=hold(p,night,all,cry,fate), reply=hold(p,look,second,plea,many)
    const toEast=ease(p,look,second)
    const listen=hold(p,cry,fate,look,second)
    const pleased=lit(p)
    const fly=ease(p,spring,flash)
    const turnOut=ease(p,thanks,foes)
    const release=peak(p,shout,clap,plea)
    if(!stand) atBedside(boy)
    else if(p<night) {
      boy.place(kneesAt.x-.085*stand-.31*step,kneesAt.z+.723*stand+.629*step,
        turn(PI,-1.588,stand),pad.y*(1-step)+.069*sin(PI*step))
      boy.pose('kneel',1-stand)
      boy.mood.bend=.176*(1-stand)
      boy.stride(.725*step,sin(PI*step))
      boy.watch(pillow,1-stand)
      boy.watch(vec(1.77,.61,-3.4),stand*(1-step))
      boy.watch(vec(-1.91,3.48,1.28),step)
    } else {
      boy.route(p,[night,2.61,-2.388,-1.588],[first,2.608,-2.328,-1.347],
        [fate,2.7,-2.529,2.91],[ask,2.735,-2.651,2.856],
        [second,2.843,-2.319,half],[many,2.871,-2.089,1.318],
        [hiss,2.812,-2.229,1.52],[mothers,2.807,-2.369,2.89],
        [flash,2.682,-2.252,-2.751],[merry,2.729,-1.456,-1.284],
        [thanks,2.855,-1.281,-.11],[chase,3.392,-1.368,1.383],
        [foes,3.856,-1.391,half],[rescue,3.79,-1.432,half],
        [wendy,3.631,-1.665,2.27],[d.end,3.892,-2.209,half])
      boy.watch(path(p,[night,vec(-1.91,3.48,1.28)],[dream,vec(-6.2,7,.11)],
        [girls,vec(-4.8,6,3.36)],[baskets,vec(-4.48,8.1,-1.291)]),1-listen-toEast)
      boy.watch(tink,listen+hold(p,hiss,mothers,merry,thanks))
      boy.watch(vec(4.78,6.29,-2.35),toEast*(1-ease(p,hiss,mothers)))
      boy.watch(weapon,turnOut*(1-ease(p,now,wendy)))
      boy.watch(vec(4.68,3.21,-2.316),ease(p,rescue,wendy))
      boy.mood.bend=-.161*call-.21*reply+.139*listen+.19*peak(p,chase,foes,rescue)
      boy.mood.tilt=.172*peak(p,fate,maybe,ask)-.249*peak(p,some,hiss,hush)
      boy.mood.nod=-.091*peak(p,baskets,first,cry)-.103*release
    }
    boy.mood.grief=.78-.13*stand-.65*pleased
    boy.mood.brow=.62-.761*peak(p,look,second,clap)-.47*pleased
    boy.mood.tears=.97-.89*d.u(p,saved,merry)
    boy.mood.smile=-.09+.88*pleased-.57*turnOut
    boy.mood.pupil=3.16-1.07*pleased

    const brisk=ease(p,sit,fate)
    const heed=peak(p,fate,maybe,not)
    const wrong=peak(p,not,ask,second)
    const thrill=peak(p,plea,many,some)
    const recoil=peak(p,some,hiss,hush)
    const settle=hold(p,thanks,chase,foes,now)
    muddy(tink)
    if(p<flash) {
      cradle(tink,brisk)
      tink.pivot.position.lerp(arc.getPoint(0),fly)
      tink.pivot.position.y+=.071*sin(PI*fly)+.014*peak(p,sit,56.44,fate)
      const direction=arc.getTangentAt(0)
      tink.pivot.quaternion.slerp(angle(Math.atan2(direction.x,direction.z)),fly)
      tink.pose('idle',fly)
      tink.fly(fly,.84)
      tink.mood.bend=.19*heed+.21*wrong-.25*recoil
      tink.mood.tilt=.27*heed-.186*peak(p,maybe,not,ask)
      tink.mood.nod-=.151*thrill+.18*peak(p,saved,voice,spring)
      tink.mood.jaw=.31*peak(p,saved,voice,spring)
      tink.watch(boy,brisk*(1-fly))
    } else {
      const u=ease(p,flash,thanks)
      const at=arc.getPointAt(u), direction=arc.getTangentAt(u)
      const v=ease(p,thanks,chase), drift=ease(p,foes,wendy)
      at.lerp(vec(2.02,1.563,.429),v).lerp(vec(1.626,1.706,-.279),drift)
      const yaw=turn(Math.atan2(direction.x,direction.z),-1.383,v)
      tink.place(at.x,at.z,yaw,at.y+.087*v*sin(4.11*t),.984*sin(PI*u)+.18*settle,
        -.77*sin(3*PI*u)+.33*v*cos(4.23*t))
      tink.fly(1,.84)
      tink.watch(vec(-2,1.74,1.199),v)
    }
    const surge=peak(p,voice,flash,merry)
    tink.mood.glow=.05-.022*stand+.091*heed+.167*thrill+.104*recoil+
      1.27*pleased+.491*surge+.125*fly*sin(8.91*t)
    tink.mood.flush=.15+.72*recoil+.385*pleased
    tink.mood.grief=.22+.39*wrong-.209*pleased
    tink.mood.brow=.25*wrong-.57*recoil-.65*settle
    tink.mood.smile=.071+.24*heed+.67*pleased-.613*settle
  })

  d.contact(p=>{
    const stand=up(p)
    if(stand<1) sill(boy,1-stand)
    for(const s of [-1,1]) {
      const side=s>0?'left':'right'
      const fan=hold(p,spread,nobody,nobody,night)
      const hail=hold(p,night,all,first,cry)
      const hands=hold(p,look,second,hush,mothers)
      const mouth=boy.at('lips',s*.068,-.014,.039)
      const palms=path(p,[second,mouth],[shout,mouth],
        [clap,boy.local(.596*s,1.61,.207)],
        [plea,s>0?vec(3.034,1.1,-2.589):boy.local(-.361,1.847,.347)],
        [hiss,boy.local(.279*s,1.54,.297)])
      boy.hand(side,boy.local(s*.618,1.403,.23),fan,.057,.039,vec(0,1,0))
      boy.hand(side,boy.local(.413*s,1.694+.159*s,.411),hail,.044,.039,vec(0,1,0))
      boy.hand(side,palms,hands,.123,.069,vec(0,1,0))
      const correct=hold(p,clap,many,some,hiss)
      tink.hand(side,tink.at('hips',s*.251,-.046,.12),correct,.19,.064)
    }
    tink.hand('left',tink.at('head',.111,.042,.005),hold(p,sit,fate,maybe,not),.22,.119)
    tink.hand('right',tink.at('head',-.112,.045,.023),peak(p,maybe,not,ask),.24,.116)
    tink.hand('right',tink.local(-.272,1.491,.485),hold(p,thanks,chase,foes,wendy),1)

    const upSword=ease(p,foes,now), turnSword=ease(p,now,rescue)
    const q=longAxis.clone().slerp(angle(boy.yaw,.217,.18),turnSword)
    const high=weapon.clone().add(vec(-.029*upSword,.079*upSword,0))
    const at=high.lerp(boy.local(.256,1.164,.308),turnSword)
    const grip=clasp(boy,'left',at,q.clone().multiply(angle(half*(1-turnSword))),
      ease(p,chase,foes),.85)
    sword.position.copy(p<foes?weapon:grip)
    sword.quaternion.copy(q)
    const pull=ease(p,now,wendy)
    const dir=sheath.quaternion.clone().slerp(angle(boy.yaw,.21,-.24),ease(p,wendy,d.end))
    const withdraw=point(sheath,0,-.268*pull).lerp(boy.local(-.298,1.067,.327),ease(p,wendy,d.end))
    const hand=clasp(boy,'right',withdraw,dir,ease(p,foes,now))
    if(p>=now) {
      dagger.position.copy(hand)
      dagger.quaternion.copy(dir)
    }
  })
}
