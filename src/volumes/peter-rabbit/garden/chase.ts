import { Quaternion, Vector3 } from 'three'
import { gardener, plantedDibber } from '../../../cast/peter-rabbit/gardener'
import { neighbour } from '../../../cast/peter-rabbit/neighbours'
import { looseShoe, type Rabbit } from '../../../cast/peter-rabbit/rabbits'
import { paint } from '../../../furniture/finishes'
import { sequence } from '../../../furniture/workshop'
import { Growth, leaves, plant, radial } from '../../../world/botany/growth'
import { pleated } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { half, random } from '../../../world/workshop'
import { at, ease, hold, mix, pulse, u, type Play } from '../play'
import type { Visit } from '../story'
import { draw, frame, impressions, joint, oak } from '../wood/ink'
import { peter, point, route, shadow } from './motion'
import { castOff, type gooseberries, release, snag } from './net'

const { cos, sin, PI } = Math
const tau = PI*2
const rise=at(12,'but he'), run=at(12,'ran after')

function transplants(s:Stage) {
  const seedlings = joint(s.fixed,'Seedlings beside the cold frame',[-10.77,0,-2.66])
  const clay = paint('alabaster',0x9f623f)
  const g = new Growth(p=>.046*p.y)
  for(let k=0;k<7;k++) {
    pleated(g,new Vector3(0,.026,0),radial(2.4*k,.16-.013*k,.065+k*.035),.062,.041,0x91b382,0,.25)
  }
  const shapes = g.finish('Young cabbages · new plugs')
  const starts = sequence(8,i=>frame([-.55*(i%2),0,.53*Math.floor(i/2)],i,.79+.14*cos(i)))
  const bed = plant(seedlings,shapes,leaves(),starts.length)
  starts.forEach((m,i)=>bed.setMatrixAt(i,m))
  impressions(seedlings,'Seedling mounds',m=>m.bead(clay,[0,0,0],[.197,.067,.182],15,7),starts)
  s.block(-11.04,-1.88,.94,1.99)
  // The planting tool is part of the rig until he takes up the rake.
  const dibber=plantedDibber(s.live)
  dibber.position.set(-10.79,0,-2.99)
  dibber.rotateOnWorldAxis(new Vector3(0,1,0),half)
  return (p:number)=>{ dibber.visible=p>=run }
}

export function plantings(s:Stage,v:Visit) {
  const bed=transplants(s)
  bed(v.start)
  if (v.beat==='rake') s.script!.details.push((_,line)=>bed(line-10000))
}

export function rake(s:Stage,v:Visit):Play {
  const boy=peter(s,v), man=gardener(s)
  shadow(s,boy.root,.84,.75)
  shadow(s,man.root,1.36,1.74)
  s.follow(v.turn!,'Mr. McGregor',man.root,2.24)
  const frame=at(11,'frame'), meet=at(11,'meet'), plant=at(12,'planting')
  const stop=at(12,'Stop'), thief=at(12,'thief')
  const wander=route([11,-10.69,-6.039,0],[frame,-10.59,-5.336,-.18],
    [meet,-10.36,-4.47,-.79],[rise,-10.36,-4.47,-1.05],[run,-10.08,-4.52,1.37],
    [13,-7.76,-4.58,1.45])
  const chase=route([11,-12.19,-3.32,half],[run,-12.19,-3.32,half],
    [12.762,-11.717,-3.56,1.95],[13,-9.972,-4.041,1.687])
  s.view(-7.24,-5.85,-10.93,-4.964,1.063)
  return {
    cues:[
      [11,'Leave the parsley; follow the shiny sash.'],
      [at(11,'end'),'Round the corner on two feet, turning towards the sound.'],
      [frame,'Look up past the raised light of the cucumber frame.'],
      [meet,'Freeze opposite the big blue sleeve.'],
      [at(11,'McGregor!'),'Both ears stand up together.'],
      [12,'The gardener has his eyes on the dark soil.'],
      [at(12,'hands'),'Left palm flat, weight forward.'],
      [plant,'Press the dibber into the earth beside the first cabbage.'],
      [at(12,'cabbages'),'Look over the spectacles. Peter stares back.'],
      [rise,'Leave the dibber where it is. Reach across for the shaft.'],
      [at(12,'jumped'),'Put a foot forward and heave upright. Peter wheels away.'],
      [run,'Take the first long stride across the open path.'],
      [at(12,'waving'),'The rake clears his shoulder, teeth first.'],
      [stop,'A great round vowel, chin turned after the rabbit.'],
      [thief,'Sling the iron teeth back up. Peter flattens his ears.'],
    ],
    sample(p,t) {
      const move=wander(p,boy.root,boy.stride)
      const panic=ease(p,rise,run)
      boy.pose({phase:t,coat:'blue',shoes:3,...move,turn:-.353*hold(p,frame,meet,rise,run),
        pitch:-.66*hold(p,frame,meet,12.518,run),ears:.29*ease(p,meet,11.937)+.71*panic,
        lean:.35*pulse(p,rise,12.511,run),blink:pulse(p,rise,12.537,run)})
      const steps=chase(p,man.root,2.844)
      man.pose({
        action:p<run?'plant':'rake', rise:u(p,rise,run),steps:steps.steps,walk:steps.hop,
        stroke:p<run ? u(p,12.1,12.45) : u(p,run,13),
        turn:.44*hold(p,12.332,12.42,12.53,12.712),
        speak:Math.max(pulse(p,stop-.031,stop,thief),pulse(p,thief-.013,thief+.012,12.998)),
      })
    },
  }
}

const first=at(14,'shoes'), second=at(14,'shoe amongst')
// The same shoes settle in the same two beds for the rest of the chase.
const landing = [
  { side:1, start:first, end:14.471, to:new Vector3(-8.343,.069,-1.884), yaw:1.323 },
  { side:-1, start:second, end:14.957, to:new Vector3(-7.588,.061,2.195), yaw:-.367 },
] as const

export function dropped(s:Stage,boy?:Rabbit) {
  const rng=random(516)
  const shoes=landing.map(({side,to,yaw,start,end})=>{
    const shoe=looseShoe(s.live,side)
    shoe.position.copy(to)
    shoe.rotation.y=yaw
    const goal=shoe.quaternion.clone()
    if (!boy) return
    const foot=side===1?boy.footL:boy.footR
    const dirt=draw(s.live,'The soil leaps up',m=>{
      for(let i=0;i<27;i++) {
        const a=rng()*tau
        m.bead(oak,[.153*sin(a),rng()*.112,.106*cos(a)],.003+rng()*.01,6)
      }
    })
    return (p:number)=>{
      const f=u(p,start,end), bounce=pulse(p,end,end+.018,Math.min(end+.059,14.994))
      const t=ease(f,0,1)
      shoe.visible=p>=start
      shoe.position.copy(point(foot)).lerp(to,t)
      shoe.position.y+=.458*sin(PI*f)+.046*bounce
      shoe.quaternion.copy(foot.getWorldQuaternion(new Quaternion())).slerp(goal,t)
      shoe.rotateX(tau*f-.266*bounce)
      dirt.position.copy(to)
      dirt.position.y+=.167*bounce
      dirt.scale.setScalar(.64+bounce)
      dirt.visible=bounce>.02
    }
  })
  return (p:number)=>shoes.forEach(sample=>sample?.(p))
}

export function shoes(s:Stage,v:Visit):Play {
  const boy=peter(s,v), man=gardener(s), scatter=dropped(s,boy)
  shadow(s,boy.root,.83,.84)
  shadow(s,man.root,1.72,1.41)
  s.follow(v.turn!, 'Peter’s shoes',boy.root,.48)
  const escape=route(
    [13,-7.76,-4.58,1.45],[13.204,-5.23,-4.404,1.194],[13.372,-4.994,-3.69,-.7],
    [13.55,-6.727,-3.532,-1.566],[13.737,-8.698,-3.592,-1.39],[14,-9.136,-2.934,.02],
    [first,-8.86,-1.987,.138],[14.45,-8.971,.024,.055],[14.611,-8.71,.692,1.35],
    [second,-7.89,.946,1.45],[14.791,-7.416,1.124,-.013],[14.884,-8.02,1.374,-1.523],
    [15,-9.547,.827,-half])
  const runAfter=route([13,-9.972,-4.041,1.687],[13.387,-7.67,-4.851,1.18],
    [13.567,-7.51,-4.87,-1.136],[14,-9.52,-4.585,-1.127],[first,-9.827,-3.439,-.08],
    [14.551,-9.8,-2.043,.462],[15,-9.785,-1.317,1.136])
  s.view(-7.2,-8.387,-7.788,-4.158,1.15)
  return {
    cues:[
      [13,'Keep just clear of the rake on the first turn.'],
      [at(13,'frightened'),'Stop short of the onion beds and double back.'],
      [at(13,'rushed'),'Race across the head of the cabbages.'],
      [at(13,'garden,'),'McGregor checks his stride. Turn back after Peter.'],
      [at(13,'forgotten'),'Peter looks up the wrong path, then down the next.'],
      [at(13,'gate.'),'Swerve round the end of the first row.'],
      [14,'The left heel starts slipping as he hops.'],
      [first,'Kick the left shoe off into the cabbage leaves.'],
      [at(14,'cabbages'),'It tumbles, sole uppermost, then bounces in the earth.'],
      [at(14,'and the other'),'Turn hard by the potatoes; only the right paw is shod.'],
      [second,'The second shoe sails into the next bed.'],
      [at(14,'potatoes'),'The bare paws skid round. A last spatter of soil settles.'],
    ],
    sample(p,t) {
      const move=escape(p,boy.root,boy.stride)
      boy.pose({phase:t,coat:'blue',shoes:p<first ? 3 : p<second ? 2 : 0,...move,
        turn:.56*sin(t*4.9)*hold(p,13.45,13.621,13.884,14),
        ears:.88-.32*pulse(p,13.522,13.715,14),lean:.21+.26*pulse(p,second,14.78,14.898)})
      const pursuit=runAfter(p,man.root,2.844)
      man.pose({action:'rake',steps:pursuit.steps,walk:pursuit.hop,
        turn:.742*pulse(p,13.372,13.484,13.673),stroke:(p-13)/2})
      scatter(p)
    },
  }
}

const impact = at(15,'net,'), snagged = at(15,'caught')
const free = at(17,'out just')
const recoil = new Vector3(snag.x,.637,snag.z-.061)

export function abandoned(s:Stage, net: ReturnType<typeof gooseberries>) {
  castOff(s)(recoil,-.186)
  net.stretch(recoil)
}

export function netting(s:Stage,v:Visit,net: ReturnType<typeof gooseberries>):Play {
  const boy=peter(s,v), man=gardener(s), jacket=castOff(s)
  const flock = [0,1,2].map(i=>neighbour(s,'sparrow',i))
  s.follow(v.turn!,'Peter and the sparrows',boy.head,.37)
  shadow(s,boy.root,.83,.81)
  shadow(s,man.root,1.91,1.76)
  const run=route([15,-9.547,.827,-half],[15.217,-10.994,.567,-1.79],[15.384,-13.42,.424,-1.287],
    [15.482,-13.658,1.643,.62],[15.55,-12.596,2.42,.35],[impact,-12.4,3.231,.023],
    [release,-12.376,3.141,.043],[free,-12.146,2.653,1.55],[17.773,-10.477,2.614,1.166],
    [17.83,-9.222,3.352,.24],[18,-9.21,8.818,0])
  const pursuit=route([17,-16.07,1.164,1.33],[17.209,-14.119,1.471,.914],
    [17.373,-13.416,1.754,.567],[18,-13.416,1.754,.567])
  const loop = new Vector3()
  s.view(-9.056,-1.38,-10.982,2.42,.671)
  return {
    cues:[
      [15,'Peter doubles back along the bare strip of soil.'],
      [at(15,'four legs'),'Pitch forward onto his paws and flatten the ears.'],
      [at(15,'faster'),'Stretch through a long run, tail bobbing up.'],
      [at(15,'altogether'),'Swing left across the ends of the rows.'],
      [at(15,'unfortunately'),'Look up too late and rush into the twine.'],
      [impact,'The mesh bows forward at the first brass button.'],
      [snagged,'Catch the shank. The hindquarters continue over his head.'],
      [at(15,'buttons'),'Tug the diamonds sideways; the brass does not come loose.'],
      [at(15,'blue jacket'),'The blue coat takes his whole weight.'],
      [at(15,'quite new'),'A little kick; the twine springs back.'],
      [16,'The kicking dies away.'],
      [at(16,'shed'),'Close the lids, then spill two great drops down the cheeks.'],
      [at(16,'sobs'),'The loose cords move with his heaving shoulders.'],
      [at(16,'overheard'),'The first sparrow turns on a twig.'],
      [at(16,'flew'),'Launch three little birds, each on its own curve.'],
      [at(16,'excitement'),'Two hover. The third lands by Peter’s nose.'],
      [at(16,'exert'),'Hands spread, Peter begins to struggle.'],
      [17,'The gardener hurries in with the inverted sieve.'],
      [at(17,'sieve,'),'His two hands lift the rim together; the birds break formation.'],
      [at(17,'pop'),'Bring the sieve over the net. Peter half rights himself.'],
      [at(17,'top'),'Fold his ears into the collar; the shoes are already gone.'],
      [at(17,'wriggled'),'Draw both elbows through the cuffs.'],
      [release,'The last paw comes free. Only the jacket remains on the loop.'],
      [free,'Turn under the rim and bound away.'],
      [at(17,'time,'),'The hoop meets the soil just behind his tail.'],
      [at(17,'jacket'),'It swings on the shank as Peter races for the open shed.'],
    ],
    sample(p,t) {
      const move=run(p,boy.root,boy.stride)
      const roll=hold(p,impact,15.801,17.367,release)
      const nod=hold(p,15.777,16.19,16.755,17.18)
      const wriggle=hold(p,16.832,16.984,17.611,release)
      const toss=.131*sin(t*13)*wriggle+.093*sin(t*6)*pulse(p,15.854,15.975,16.19)
      boy.root.rotation.z=roll*(PI-.19+toss)
      boy.root.rotation.y+=roll*(.527+.19*nod)
      boy.pose({phase:t,...move,coat:p<release?'blue':'bare',ears:Math.min(1,.76+roll),shoes:0,
        crouch:ease(p,15,15.119)*(1-roll),turn:-roll*(1.09+.125*sin(4*t)),pitch:.134*nod,
        blink:.44*nod,cry:nod,fasten:1-ease(p,17.27,release),
        liftL:.618*wriggle,reachR:.473*wriggle,reachL:.15*roll})
      // Resolve contact against this pose, not a captured previous frame.
      // A single live loop follows the shank even during inversion.
      const take=hold(p,impact,snagged,release,free)
      const button=point(boy.button)
      const catchHeight=.239+.177*roll+.406*sin(roll*PI)+.28*pulse(p,impact,15.622,15.715)
      const target=new Vector3(snag.x+.076*sin(t*6)*wriggle,catchHeight+toss*.22,snag.z-.105-.21*roll+toss*.22)
      boy.root.position.addScaledVector(target.clone().sub(button),take)
      boy.root.updateMatrixWorld(true)
      const away=ease(p,release,17.894)
      loop.copy(snag).lerp(point(boy.button),ease(p,impact-.012,snagged))
      if (p>=release) loop.set(snag.x,.239,snag.z-.105).lerp(recoil,away)
      net.stretch(loop)
      jacket(loop,mix(.61,-.186,away)+.35*sin(away*tau)*(1-away),p>=release)
      flock.forEach((bird,i)=>{
        const dive=ease(p,16.467+i*.051,16.823+i*.031)
        const fly=ease(p,17.079+i*.052,17.656+i*.049)
        const end=i===1 ? .015 : .67+.34*i+.059*sin(9*t+i)
        bird.root.visible=p>=16.385 && fly<1
        bird.root.position.set(
          mix(-15.5+i*2.65,-13.25+i*.811,dive)+fly*(2*i-2.44),
          mix(2.01,end,dive)+.55*sin(PI*dive)+fly*(2.3+i),
          mix(4.19,2.752-.51*(i%2),dive)-fly*3.7)
        bird.root.rotation.y=mix((1-i)*.84+PI,(1-i)*1.09,dive)+PI*fly
        bird.pose({phase:t+.112*i,wings:i===1?Math.max(1-ease(dive,.81,1),ease(fly,0,.09)):1,
          pitch:i===1?-.26:.5,call:dive*(1-fly)*(.5+.5*sin(24*t+i))})
      })
      man.root.visible=p>=17
      const step=pursuit(p,man.root,2.0592)
      const stroke=.181*u(p,17,17.361)+.19*u(p,17.361,release)+.629*u(p,release,17.809)
      man.pose({action:'sieve',steps:step.steps,walk:step.hop,stroke,turn:.381*away})
    },
  }
}
