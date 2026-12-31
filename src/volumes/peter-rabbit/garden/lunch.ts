import { Vector3 } from 'three'
import { neighbour } from '../../../cast/peter-rabbit/neighbours'
import type { Rabbit } from '../../../cast/peter-rabbit/rabbits'
import type { Stage } from '../../../world/stage'
import { cutting } from '../crops'
import { at, ease, hold, mix, pulse, type Play } from '../play'
import type { Visit } from '../story'
import { spade } from './gear'
import { peter, point, route, shadow } from './motion'
import { gateZ } from './walls'

const { sin, cos, PI } = Math

export function gate(s:Stage,v:Visit): Play {
  const boy = peter(s,v)
  shadow(s,boy.root,.93,.78)
  const start=at(8,'ran'), low=at(8,'squeezed'), through=at(8,'under'), inside=at(8,'gate!')
  const cross=route(
    [8,-.574,-17.664,1.08],[start,-.5,-17.64,.22],[8.62,-.13,-15.51,.1],
    [low,-.021,gateZ-.839,0],[through,0,gateZ,0],[inside,0,gateZ+.842,-.1],[9,-.19,-12.78,-.69])
  const lookouts=[neighbour(s,'sparrow',0),neighbour(s,'sparrow',1)]
  s.view(-2.45,-19.54,-.32,-17,.796)
  return {
    cues:[
      [8,'Peter stops at the fork, one ear turned back towards his sisters.'],
      [at(8,'very naughty'),'Both ears point at the bars and both shoes turn with them.'],
      [start,'Run out of the shade of the trees.'],
      [at(8,'Mr.'),'The first bird leans out over the path.'],
      [at(8,'garden,'),'Drop his shoulders and feel for the gap.'],
      [low,'Stretch his forepaws beyond his nose; press both ears flat.'],
      [through,'Pull his brass buttons over the grit; leave the hind feet outside.'],
      [inside,'Draw the tail through and spring up on the garden side.'],
    ],
    sample(p,t) {
      const run=cross(p,boy.root,boy.stride)
      const flat=hold(p,8.593,low,inside,9)
      boy.pose({phase:t,coat:'blue',shoes:3,...run,flat,
        crouch:hold(p,8.48,8.674,8.96,9),ears:hold(p,8.51,low,inside,9),
        turn:.59*pulse(p,8,8.12,8.28)-.28*pulse(p,8.48,8.62,low),pitch:.314*pulse(p,8.39,8.628,low)})
      lookouts.forEach((bird,i)=>{
        bird.root.position.set((i?1:-1)*1.514,2.517,gateZ)
        bird.root.rotation.y=i?-1.95:1.75
        const bend=ease(p,8.51+i*.073,8.755+i*.052)
        bird.pose({phase:t,turn:(i?1:-1)*mix(.73,-.41,bend),pitch:.33+.73*bend,call:pulse(p,8.52,8.56,8.6)})
      })
    },
  }
}

// Each cutting has its origin at the stalk and grows along +Y. Align the
// narrow end with the actual moving muzzle while the paw closes the gap.
function mouthful(s:Stage,boy:Rabbit,kind:'lettuce'|'bean'|'radish',left:boolean,
  start:number,bite:number,finish:number) {
  const food=cutting(s.live,kind), up=new Vector3(0,1,0)
  const tip = {lettuce:.26,bean:.23,radish:.24}[kind]
  const hand=left ? boy.left : boy.right
  return (p:number) => {
    const contact=hold(p,start,bite,finish-.025,finish)
    const taken=ease(p,bite,finish)
    food.visible=p>=start && p<finish
    const paw=point(hand), reach=point(boy.mouth).sub(paw)
    food.position.copy(paw)
    const upright=new Vector3(left ? .55 : -.55,1,.13).normalize()
    const length=mix(1,reach.length()/tip,contact)
    food.quaternion.setFromUnitVectors(up,upright.lerp(reach.normalize(),contact).normalize())
    food.scale.setScalar(1-.94*taken)
    food.scale.y*=length
  }
}

export function feast(s:Stage,v:Visit): Play {
  const boy=peter(s,v,'Peter and the robin'), robin=neighbour(s,'robin')
  shadow(s,boy.root,.9,.81)
  s.follow(v.turn!, 'In search of parsley', boy.head, .37)
  const a=at(9,'ate'), b=at(9,'and some'), c=at(9,'French'), d=at(9,'and then'), e=at(9,'ate some radishes')
  const sick=at(10,'sick'), off=at(10,'went'), parsley=at(10,'parsley')
  const walk=route(
    [9,-6.24,-10.54,-.45],[b,-6.24,-10.54,-.85],[c,-6.79,-10.29,-.66],
    [d,-6.79,-10.29,-.98],[e,-7.16,-10.136,-.134],[10,-7.16,-10.136,.31],
    [sick,-7.16,-10.136,-.24],[off,-7.16,-10.136,-1.49],[parsley,-10.69,-9.51,-1.34],[11,-11,-9.37,-.32])
  const bites=[
    mouthful(s,boy,'lettuce',true,9,a,b),
    mouthful(s,boy,'bean',false,b,c,d),
    mouthful(s,boy,'radish',true,d,e,10.032),
    mouthful(s,boy,'radish',false,d,10.03,10.196),
  ]
  s.view(-6.02,-8.096,-6.948,-10.465,.78)
  return {
    cues:[
      [9,'Hold up a crinkled leaf with the pale heart facing Peter.'],
      [a,'Fold the stalk in the left paw and bring the tip between his teeth.'],
      [at(9,'lettuces'),'Nibble down to the stem.'],
      [b,'Turn along the row to the pods on the canes.'],
      [c,'The other paw lifts a bean; the robin tips its head.'],
      [d,'Two red roots now, one clutched in each paw.'],
      [e,'Throw back the muzzle for the first radish.'],
      [at(9,'radishes'),'Greens dangling from his sleeve; follow with the second.'],
      [10,'Swallow hard. The robin hops to the end of the handle.'],
      [at(10,'feeling'),'Draw both forepaws in against the buttons.'],
      [sick,'A shudder from the shoulders to the tips of the ears.'],
      [off,'Turn away from the canes and walk the narrow path between beds.'],
      [parsley,'Peer down among the curly leaves by the glass frame.'],
    ],
    sample(p,t) {
      const move=walk(p,boy.root,boy.stride)
      const dull=pulse(p,10.055,sick,10.67)
      const chew=(hold(p,a,9.155,10.062,10.18)*(.48+.46*sin(t*21)))
      const raise=(side:number,lift:number):[number,number,number]=>[
        side*mix(.18,.083,lift),mix(.434,.566,lift),mix(.189,.259,lift)]
      const l= Math.max(pulse(p,9,a,b),pulse(p,d,e,10.033))
      const r= Math.max(pulse(p,b,c,d),pulse(p,9.871,10.03,10.196))
      boy.pose({phase:t,coat:'blue',shoes:3,...move,chew,blink:.81*dull,ears:.63*dull,
        gripL:p<10.55 ? raise(1,l) : undefined,gripR:p<10.55 ? raise(-1,r) : undefined,
        lean:.44*dull+.344*ease(p,parsley,11), turn:-.44*pulse(p,9.38,9.59,9.83)-.33*ease(p,parsley,11),
        pitch:-.28*pulse(p,9.59,9.85,10.12)+.19*dull+.32*ease(p,parsley,11)})
      const hop=ease(p,9.98,10.13), dx=mix(-.061,.076,hop)
      robin.root.position.set(spade.x+dx*cos(spade.yaw),spade.handle+.089*sin(PI*hop),spade.z-dx*sin(spade.yaw))
      robin.root.rotation.y=spade.yaw
      robin.pose({phase:t,perch:1-sin(PI*hop),turn:.74-.48*hop+.3*cos(t*3.43),
        pitch:.32+.31*chew,call:pulse(p,9.375,9.453,9.54)})
      for (const bite of bites) bite(p)
    },
  }
}
