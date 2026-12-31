import { Vector3 } from 'three'
import { gardener } from '../../../cast/peter-rabbit/gardener'
import { neighbour } from '../../../cast/peter-rabbit/neighbours'
import { looseJacket, looseShoe, type Rabbit } from '../../../cast/peter-rabbit/rabbits'
import { paint } from '../../../furniture/finishes'
import { front, sequence, signs, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { half, random } from '../../../world/workshop'
import { at, ease, hold, mix, phase, pulse, scrapes, u, type Play } from '../play'
import type { Visit } from '../story'
import { ash, brass, draw, frame, impressions, iron, joint, oak, origin } from '../wood/ink'
import type { wheelbarrow } from './gear'
import { peter, point, route, shadow } from './motion'
import { gateZ } from './walls'

const { sin, cos, PI } = Math
type Barrow = ReturnType<typeof wheelbarrow>

// Each written scrape has a downstroke and a silent recovery. In the later
// view there's no punctuation to follow, just the steady work in the onions.
function onions(s:Stage) {
  const man=gardener(s)
  shadow(s,man.root,1.58,1.53)
  const clods = joint(s.live,'Earth from the hoe')
  const rng=random(881)
  impressions(clods,'Earth crumbs',m=>m.bead(oak,origin,[.023,.014,.018],7),
    sequence(24,i=>frame([rng()*.28-.14,.115*rng(),.079*sin(4*i)],i,.43+rng())))
  let lift=0
  s.script!.details.push(()=>{
    clods.visible=lift>.014
  })
  return {
    pose(p:number,t:number) {
      const beat=scrapes.findLastIndex(v=>v<=p)
      const strokes=beat<0 ? .24 : (.24+u(p,scrapes[beat],scrapes[beat+1] ?? 27.36))%1
      const meter=(.24+(Math.min(t,phase(29))-phase(27.36))*.569)%1
      const work= p<27.36 ? strokes : mix(meter,.049,ease(p,29,29.167))
      const turn=ease(p,29.046,29.302)
      man.root.position.set(-1.49,0,-5.837)
      man.root.rotation.y=-2.897-1.08*turn
      man.pose({action:'hoe',stroke:work,pitch:.98-.65*turn,turn:-.622*turn})
      lift=pulse(work,.328,.662,.916)
    },
    finish() {
      clods.position.copy(point(man.edge))
      clods.position.y+=.113*lift
      clods.scale.setScalar(.31+lift)
    },
  }
}

/** Both cuts share the stance on the floor of the barrow. Take the hand
 * target from the top of the moving rail rather than from a world height. */
function peep(boy:Rabbit, cart:Barrow, amount:number) {
  cart.rock(amount)
  const base=cart.foot.localToWorld(new Vector3(0,0,-.601))
  boy.root.position.lerp(base,amount)
  const grip=(side:number): P => {
    const lip=cart.foot.localToWorld(new Vector3(-.145*side,.543,-.984))
    const hand=boy.root.worldToLocal(lip)
    return [mix(.141*side,hand.x,amount),mix(.393,hand.y,amount),mix(.174,hand.z,amount)]
  }
  return {gripL:grip(1),gripR:grip(-1)}
}

export function hoe(s:Stage,v:Visit,cart:Barrow):Play {
  const boy=peter(s,v,'Peter and the wheelbarrow'), work=onions(s)
  const hear=at(27,'heard'), hide=at(27,'scuttered'), emerge=at(27,'came out'), climb=at(27,'climbed')
  const peepOver=at(27,'peeped'), see=at(27,'first'), gate=at(27,'gate!')
  const travel=route(
    [27,2.666,4.032,-half],[hear,1.353,3.425,-2.313],[hide,1.352,3.425,-2.744],
    [27.431,1.572,2.231,-2.69],[27.527,1.572,2.231,-half],[emerge,1.263,2.843,-.405],
    [climb,.864,3.818,-1.396],[peepOver,0,3.349,PI],[28,0,3.349,PI])
  s.view(1.479,7.138,1.067,3.387,1.288)
  return {
    cues:[
      [27,'Turn towards the shed, keeping the wheelbarrow on the right.'],
      [at(27,'suddenly'),'Stop with one paw still off the ground.'],
      [hear,'Prick both ears. Look towards the onions.'],
      [scrapes[0],'McGregor bites into the soil with the hoe.'],
      [scrapes[1],'A short second pull between two rows.'],
      [scrapes[2],'Loosen a second clod.'],
      [scrapes[3],'A fourth draw. Peter flinches.'],
      [hide,'Dive head first between the black-currant stems.'],
      [at(27,'bushes'),'Tuck his tail out of sight.'],
      [at(27,'nothing'),'One listening ear appears again.'],
      [emerge,'Come out beside the right-hand shaft.'],
      [climb,'Spring over the side, paws stretched out for the lip.'],
      [at(27,'wheelbarrow'),'Land on the boards. The tyre rolls and the shafts rise a little.'],
      [peepOver,'Bring both paws up to the rail.'],
      [see,'Lift his chin above the front board.'],
      [at(27,'hoeing'),'Watch the back of the mustard waistcoat move with the hoe.'],
      [at(27,'beyond'),'Lift the ears towards the gap in the yew.'],
      [gate,'At last! Both eyes on the pale bars.'],
    ],
    sample(p,t) {
      work.pose(p,t)
      const move=travel(p,boy.root,boy.stride)
      const low=hold(p,hide,27.419,27.523,emerge)
      const land=u(p,climb,peepOver)
      const rail=peep(boy,cart,ease(land,.34,1))
      boy.root.position.y+=.96*sin(PI*land)
      boy.pose({phase:t,coat:'bare',wet:.327,...move, ...(land>0 ? rail : {}),
        pitch:.28*(1-land)-.153*ease(p,peepOver,see),ears:low,flat:.68*low,
        lean:.36*land,crouch:.79*low,turn:.61*hold(p,hear,27.221,27.329,hide)
          -.43*hold(p,see,27.777,27.859,gate),blink:pulse(p,scrapes[3],27.345,hide)})
    },
    finish:work.finish,
  }
}

export function dash(s:Stage,v:Visit,cart:Barrow): Play {
  const boy=peter(s,v,'Off the wheelbarrow'), work=onions(s)
  s.follow(v.turn!,'Peter at the gate',boy.head,.29)
  shadow(s,boy.root,.86,.96)
  const birds=[0,1,2].map(i=>neighbour(s,'sparrow',i))
  const down=at(28,'down'), jump=at(28,'off the'), go=at(28,'started')
  const corner=at(29,'corner'), slip=at(29,'slipped'), gate=at(29,'gate,'), safe=at(29,'safe')
  const race=route([28,0,3.349,PI],[down,0,3.349,PI],[jump,.338,3.739,1.33],
    [28.288,.964,3.954,1.23],[go,1.42,3.952,1.41],[28.531,3.227,2.84,2.962],
    [28.85,3.293,-5.126,PI],[29,3.228,-8.611,PI],[29.134,3.091,-9.979,-2.761],
    [corner,1.825,-11.495,-2.372],[29.389,.351,-12.36,-2.682],[slip,.038,gateZ+1.051,PI],
    [29.57,0,gateZ,PI],[29.683,0,gateZ-.989,PI],[safe,-.162,gateZ-1.62,-2.631],
    [30,-3.681,-19.113,-2.438])
  s.view(2.86,5.827,1.241,2.767,1.265)
  return {
    cues:[
      [28,'Look from the barrow to the gate and back to the gardener.'],
      [down,'Let go with both paws and turn on the straw.'],
      [jump,'Slip over the side, landing beside the wheel.'],
      [at(28,'wheelbarrow'),'The handles settle again. Listen for the next stroke.'],
      [go,'Push off with both bare hind feet.'],
      [at(28,'fast'),'Reach the straight walk and run flat out.'],
      [at(28,'behind'),'Keep the thick currant bushes between himself and the hoe.'],
      [29,'The last bush is nearly behind him.'],
      [at(29,'sight'),'The blade stops and McGregor turns.'],
      [corner,'Swing round the last bush into the opening opposite the gate.'],
      [at(29,'care.'),'Keep his eyes ahead. The birds watch from the bars.'],
      [slip,'Flatten his ears, stretch his hind legs behind him.'],
      [at(29,'underneath'),'The nose appears on the wood side.'],
      [gate,'Both paws on the sand outside, draw his haunches through.'],
      [safe,'Get his feet under him again and spring up into the wood.'],
      [at(29,'outside'),'Never look back. The sparrows lift from the gate.'],
    ],
    sample(p,t) {
      work.pose(p,t)
      const move=race(p,boy.root,boy.stride)
      const landing=u(p,down,28.289)
      const rail=peep(boy,cart,1-ease(landing,.084,.887))
      boy.root.position.y+=.846*sin(landing*PI)
      const flat=hold(p,29.376,slip,29.681,29.814)
      boy.pose({phase:t,coat:'bare',wet:.237,...move,...(landing<1?rail:{}),flat,
        turn:-.26*pulse(p,28,down,jump),pitch:.373*sin(landing*PI),ears:ease(p,jump,go),
        lean:.36*(1-landing),crouch:ease(p,go,28.559)})
      birds.forEach((bird,i)=>{
        const lift=ease(p,29.819+.04*i,30)
        bird.root.position.set([-1.514,-.389,1.514][i]+(i-1)*lift*1.8,
          (i===1?2.36:2.517)+lift*(1.18+i*.32),gateZ-2.116*lift)
        bird.root.rotation.y=(1-i)*.69+PI*lift
        bird.pose({phase:t+i*.241,wings:ease(lift,0,.2),pitch:.19+.53*ease(p,corner,gate)-.82*lift})
      })
    },
    finish:work.finish,
  }
}

export function scarecrow(s:Stage,v:Visit):Play {
  const man=gardener(s)
  shadow(s,man.root,1.42,1.58)
  const x=-4.829,z=-5.846
  draw(s.fixed,'Hazel stake',m=>{
    m.turn(oak,origin,[[-.083,.05],[.076,.055],[1.443,.044],[2.637,.04],[2.713,.037],[2.74,.016]],21)
    for (const y of [.451,1.11,1.871]) m.rod(ash,[0,y,0],[.051,y+.073,.04],.021,.013)
    m.rod(iron,[0,2.59,.019],[0,2.591,.159],.019,.021,14)
  },[x,0,z])
  s.block(x,z,.15,.15)
  const coat=joint(s.live,'The garden scare-crow')
  looseJacket(coat)
  draw(coat,'Hazel crosspiece',m=>{
    m.rod(oak,[-.574,-.112,0],[.57,-.112,0],.026,.019,20)
    m.at([0,.015,0],front,()=>m.hoop(brass,origin,.047,.007,28,8))
    for(const k of signs) for(let i=0;i<4;i++) m.at([k*(.47+.009*i),-.111,0],[0,0,half],
      ()=>m.hoop(ash,origin,.027,.004,20))
  })
  const twine=paint('batiste',0xb69462)
  const shoes=([1,-1] as const).map(k=>{
    const string=joint(coat,'Shoe string',[k*.487,-.124,0])
    const tie=draw(string,'Flax cord',m=>{
      m.tube(twine,sequence(81,i=>[.0018*cos(.6*i),-.373*i/80,.0018*sin(.6*i)]),.0027)
    })
    const shoe=looseShoe(string,k)
    return (p:number,t:number)=>{
      const drop=ease(p,30.397+(1-k)*.043,30.604+(1-k)*.028)
      const wave=sin(8.272*t+k)*drop*.327
      string.rotation.z=.081*k+wave
      tie.scale.y=mix(.137,1,drop)
      shoe.position.set(.012*k,-.373*tie.scale.y-.051,0)
      shoe.rotation.set(1.27+.24*drop,.182*k,.127*cos(9*t+k))
    }
  })
  const robin=neighbour(s,'robin')
  const birds=[0,1,2].map(i=>neighbour(s,'blackbird',i))
  s.follow(v.line,'The second use of a jacket',coat,.29)
  const retreat=route([30,x,-6.959,0],[30.596,x,-6.959,0],
    [30.753,x-1,-7.188,-1.751],[31,x-4.835,-8.491,-1.824])
  const lift=at(30,'hung'), peg=at(30,'jacket'), fright=at(30,'frighten')
  s.view(-2.277,-3.42,x,-6.27,1.646)
  return {
    cues:[
      [30,'Bring the clothes up to the hazel stake, both shoes bundled at the ends.'],
      [lift,'Lift the sleeves on the crosspiece.'],
      [at(30,'little'),'Reach up to the brass ring over the collar.'],
      [peg,'Drop the ring onto the peg.'],
      [at(30,'shoes'),'Let the two shoes fall to the ends of their strings.'],
      [at(30,'scare-crow'),'McGregor leaves the swinging sleeves and turns back to his work.'],
      [fright,'A robin promptly alights on one of them.'],
      [at(30,'blackbirds.'),'Three entirely unworried blackbirds hop in to inspect the shoes.'],
    ],
    sample(p,t) {
      const move=retreat(p,man.root,2.0592)
      const up=ease(p,30.039,peg), hang=ease(p,peg,30.398)
      coat.position.set(x,mix(1.674,2.688,up)-.072*hang,z+mix(-.317,.101,up))
      coat.rotation.z=.042*sin(t*6.43)*hang
      const sleeve=(k:number)=>coat.localToWorld(new Vector3(.383*k,-.11,.014))
      man.pose({action:p<30.596?'hang':'idle',steps:move.steps,walk:move.hop,
        stroke:u(p,30,30.521),left:sleeve(1),right:sleeve(-1),reach:1-ease(p,30.437,30.589)})
      for (const sway of shoes) sway(p,t)
      const land=ease(p,30.596,fright+.057)
      robin.root.position.copy(coat.localToWorld(new Vector3(-.476,-.081,0)))
      robin.root.position.add(new Vector3(-2.05,1.344,-1.805).multiplyScalar(1-land))
      robin.root.rotation.y=1.14
      robin.pose({phase:t,wings:1-ease(land,.73,1),perch:land,pitch:.36,call:ease(p,fright,31)})
      birds.forEach((bird,i)=>{
        const approach=u(p,30.63+i*.043,30.972+i*.012)
        const h=sin(PI*(approach*3%1))
        bird.root.position.set(x+[-1.18,.139,.868][i]*(2.4-1.4*approach),.116*h,z+.567+.25*i+.76*(1-approach))
        bird.root.rotation.y=2.015+1.11*i
        bird.pose({phase:t+i*.457,walk:h,steps:approach*3,pitch:-.143+.62*pulse(p,30.91,30.953,31)})
      })
    },
  }
}
