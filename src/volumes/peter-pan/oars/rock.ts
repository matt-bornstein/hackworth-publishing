import {
  ease, hold, mix, peak, point, ramp, turn, vec, type Direction, type Performer,
} from '../direction'
import { prop } from '../props'
import { cord } from '../raid/cord'
import { overshirt } from '../tides/shirt'
import { children, east, glints, mark, west, type Lagoon } from './waterline'

const { sin, cos, PI, hypot } = Math

// Nine places, two ranks, heads outward. The gap in rank two is the
// treasure stake, not an empty tenth place. The twins lie side by side.
const beds = [
  [0,.14], [-.62,.16], [1.22,.12], [-1.25,.11], [-1.22,-.15],
  [1.04,-.14], [.61,.15], [-.58,-.16], [.04,-.16],
]

function bed(a: Performer, i: number, lying: number, close: number, standing=i%2 ? -.16 : .12) {
  const [x,z] = beds[i], face = z>0 ? PI : 0
  const hip = z - cos(face)*.6
  a.place(x,mix(hip,z,lying),turn(standing,face,lying),.128*lying,
    -east*lying,.035*sin(i*3.2)*lying)
  a.rest(lying)
  a.mood.lids = close
  a.mood.damp = .82
}

export function siesta(d: Direction) {
  const { boys,wendy,michael,twin1,twin2,curly,nibs,peter } = children(d)
  overshirt(d,peter)
  const sewing=prop(d.s,'sewing'), needle=prop(d.s,'needle')
  const thread=cord(d.s.live,'Wendy · last stitch',.0011,.35)
  const lens=glints(d,boys)
  const story=d.actor('sailor',-2.15,.12)
  const captain=d.actor('sailor2',-2.43,-.51)
  const echo=d.s.lightAt(-2.5,.65,.63,0x89d4ff,0,2.76)
  echo.name='Lagoon · the water in Wendy’s story'
  d.s.view(1.55,5.54,.47,.06,.59)
  const resting=mark(d,'The children on the rock',false)
  d.guide(wendy,undefined,true)

  d.cue(6,'A last mouthful of nothing. Michael tips his palm all the way up.')
  const rest=d.word(6,'half an hour','Wendy counts off the half hour, a little finger at a time.')
  const down=d.word(6,'real rest','Enforce the rule. Nibs drops before the word; the twins fold up last.')
  const noon=d.word(6,'glistened','The wet sleeves and stockings take the sun all together.')
  const important=d.word(6,'looked important','Her chin rises as the last eyelids come down.')
  const room=d.word(7,'much room','Two heads move opposite ways to make a pillow of the same elbow.')
  const peep=d.word(7,'eyes shut','One twin opens one eye. The other has been watching out of both.')
  const pinch=d.word(7,'pinching','Two fingers at a cuff; a knee and an indignant shoulder fly up.')
  const caught=d.word(7,'not looking','The hand goes limp a shade too late. Wendy is deep in her work.')
  const stitch=d.word(7,'stitching','Draw out the twist. The needle goes back into exactly the same hole.')
  const change=d.word(8,'a change','A cold rim travels over the clothes in the other direction.')
  const cold=d.word(8,'shivers','The wind finds Michael first. His two arms close across him.')
  const sun=d.word(8,'sun went away','Pull the thread into the last light.')
  const miss=d.word(8,'thread her needle','Try to meet the eye; miss by a hair. Try, with both hands higher.')
  const look=d.word(8,'looked up','Forget both hands in the air. The eyes travel the whole waterline.')
  const dark=d.word(9,'dark as night','Wendy checks the sky but the change is below her.')
  const coming=d.word(9,'shiver through','Something is on the way. Look for the disturbance, not the source.')
  const tales=d.word(10,'stories','Her mind puts an abandoned seaman in the empty place on the rock.')
  const leave=d.word(10,'leave them there','The hand which brought him slips off. Only he reaches back.')
  const flood=d.word(10,'tide rises','Blue water seems to mount to his throat. The story folds away.')
  const stir=d.word(11,'roused','Drop a hand almost to Michael’s hair; she could touch him now.')
  const chill=d.word(11,'rock grown chilly','The child curls up. She gathers the torn work against her breast.')
  const rule=d.word(11,'stick to your rule','Count again, exactly as in the sunshine. Withdraw the hand.')
  const alone=d.word(11,'male voices','Look for Peter’s eyes. No help there.')
  const oars=d.word(11,'muffled oars','Her chin snaps west. The needle stops dead.')
  const protect=d.word(11,'stood over them','Stand, not between the boys, but between them and the sound.')
  const brave=d.word(11,'brave','The shiver goes entirely into her knees. Keep the chin quite level.')

  d.after(p=>resting.copy(peter.eye).lerp(twin1.eye,hold(p,room,peep,pinch,caught)))
  d.block((p,t)=>{
    const touch=peak(p,peep,pinch,caught), flinch=peak(p,pinch,pinch+.03,caught)
    const needlework=hold(p,important,stitch,miss,look), tend=hold(p,stir,chill,rule,alone)
    const shiver=d.u(p,cold,miss), see=d.u(p,miss,look), rise=ease(p,protect,brave)
    const guard=d.u(p,oars,protect)
    for (const [i,a] of boys.entries()) {
      const lie=ease(p,down-.075+.012*i,noon-.11+.011*i)
      bed(a,i,lie,ease(p,down,important))
      if (lie<1) {
        a.pose('kneel',(1-lie)*hold(p,rest-.065,rest,down,noon))
        a.watch(wendy,1-lie)
      }
      a.mood.tilt += .049*sin(3*i+t*.41)*lie
      a.mood.lean += .019*shiver*sin(7*i+t*9)
    }
    michael.mood.jaw=.33*peak(p,6,rest-.046,rest)
    michael.mood.tilt-=.26*shiver
    nibs.mood.nod=-.29*peak(p,down-.1,down,noon)
    curly.mood.smile=.39*hold(p,room,peep,pinch,caught)
    twin1.mood.lids=ease(p,down,important)-.65*touch
    twin2.mood.lids=ease(p,down,important)-.86*flinch
    twin1.mood.tilt+=.44*touch
    twin1.mood.smile=.48*touch
    twin2.mood.brow=-.78*flinch
    twin2.pose('brace',.29*flinch)
    twin2.mood.twist=-.65*flinch
    const proud=peak(p,noon,important,room)
    wendy.place(1.87-.21*guard, .35+.66*guard,west-.28+.46*d.u(p,look,dark)-.52*d.u(p,dark,coming),
      undefined,0,.027*shiver*sin(28*t)*(1-rise))
    wendy.pose('kneel',1-rise)
    wendy.mood.bend = .24*needlework+.47*tend-.16*proud
    wendy.mood.brow = .47*see-.38*needlework+.37*guard
    wendy.mood.nod = -.18*proud+.12*needlework-.11*rise
    wendy.mood.grief = .44*shiver+.31*tend
    wendy.mood.lids = .48*peak(p,sun,miss,look)
    wendy.mood.pupil += .91*d.u(p,change,miss)
    wendy.mood.smile = .23*proud-.17*shiver
    wendy.mood.wind = shiver*(.55+.31*sin(4*t))
    const remembered=hold(p,tales,leave,flood,11)
    const wash=ease(p,flood,11)
    captain.visible=p>=tales && p<11
    story.visible=captain.visible
    // A brief recollection on the *other* edge; the children don't stir
    // and the true tide does not rise until long after the fight.
    captain.place(-2.22-.65*wash,-.73,turn(.15,west, wash),-.078-.53*wash)
    story.place(-2.03-.5*wash,.06+.48*wash,[captain.x,captain.z],-.061-.22*wash)
    captain.pose('reach',remembered)
    story.pose('yearn',remembered,.38)
    story.pose('kneel',wash)
    story.mood.grief=.66*remembered
    story.watch(captain)
    captain.watch(story,1-wash)
    echo.intensity=remembered*(.8+2.65*wash)
    echo.position.y=.15+1.16*wash
    if (p<important) wendy.watch(p>noon ? twin1 : michael)
    else if (p<look) wendy.watch(wendy.local(0,.84+.21*shiver,.43))
    else if (p<tales) wendy.watch(vec(-4,p<dark ? .21 : 1.6-1.93*d.u(p,dark,coming),5*cos(t*.39)))
    else if (p<11) wendy.watch(story)
    else if (p<oars) wendy.watch(p<alone ? michael : peter)
    else wendy.watch(vec(-8,.09,.12))
  })

  d.contact((p,t)=>{
    const counting=peak(p,6,rest,down)+peak(p,chill,rule,alone)
    const curl=.91*(1-counting)
    const grasp=hold(p,tales,tales+.11,leave,leave+.04)
    if (grasp>0) captain.hand('right',story.at('armR'),grasp)
    michael.hand('left',michael.at('lips'),peak(p,6,rest-.05,rest),.14)
    const freeze=ease(p,cold,miss)
    michael.hand('left',michael.at('armR'),freeze,.35)
    michael.hand('right',michael.at('armL'),freeze,.3)
    const tease=hold(p,room,pinch,pinch+.021,caught)
    twin1.hand('left',twin2.at('elbowR'),tease,.26+.73*tease,.09+.83*tease)
    const high=ease(p,sun,miss), study=hold(p,miss-.08,miss,look,dark), rise=ease(p,protect,brave)
    const pull=(.5-.5*cos(4.34*(t-d.phase(stitch))))*hold(p,important,stitch,sun,miss)
    // The thumbnail holds the darn still. The needle must meet that
    // moving piece of work, including the moment she lifts it to the sky.
    const pocket=d.u(p,oars,protect)
    const grip=wendy.local(.034+.19*pocket,.82+.19*high-.18*pocket+.19*rise,.36-.19*ease(p,look,coming))
    sewing.position.copy(wendy.hand('left',grip,1,.48,.4))
    sewing.rotation.set(-.32+.38*study,wendy.yaw,-.12+.15*pull,'YXZ')
    const hole=point(sewing.getObjectByName('stitch')!)
    const act=hold(p,noon,important,look,dark)
    const seek=hole.clone().add(vec(.032+.21*pull,.011+.073*pull,.017+.11*pull))
    seek.addScaledVector(vec(sin(t*6)*.023,.121+.029*cos(t*4.5),-.032),study)
    const reach=hold(p,stir,chill,chill+.03,rule)
    const target=wendy.local(-.18,.79+.32*counting+.28*rise,.27)
      .lerp(seek,act).lerp(michael.at('head',0,.135,0),reach)
    const hand=wendy.hand('right',target,1,curl,.13)
    // Stow the needle in the turned hem before she reaches for Michael.
    const tuck=d.u(p,look,dark)
    needle.position.copy(hand).lerp(point(sewing,.032,.054,.014),tuck)
    needle.quaternion.setFromUnitVectors(vec(0,1,0),hole.clone().sub(needle.position).normalize())
    const eye=point(needle.getObjectByName('eye')!)
    thread.shape((u,out)=>{
      out.lerpVectors(hole,eye,u)
      out.y-=(.055+.071*(1-pull))*sin(PI*u)+study*.009*u
      out.z+=.032*sin(2*PI*u)+study*.004*u
    })
    sewing.visible=needle.visible=thread.root.visible=pocket<1
    lens(t,(1-ease(p,change,sun))*(.56+.44*peak(p,down,noon,important)))
  })
}

// From the huddle to each take-off lane. Offset the twins' entries by a
// fraction; they go in feet together, on opposite sides of the island.
const launch = [
  // huddle X,Z    bank  Z in water    delay
  [-.14,.26,        1,   .46,          .02],
  [-.76,.42,       -1,   .12,          .19],
  [1.25,.18,        1,  -.24,          .03],
  [-1.23,.77,      -1,  1.47,          .04],
  [-1.24,-.64,     -1, -1.38,          .06],
  [1.19,-.65,       1, -1.54,          .21],
  [.5,.53,          1,  1.12,          .15],
  [-.65,-.5,       -1,  -.68,          .27],
  [.03,-.35,        1,  -.95,          .32],
  [1.18,1.09,       1,  1.78,          .28],
]

export function dive(d: Direction, set: Lagoon) {
  const {boys,peter,wendy}=children(d)
  overshirt(d,peter)
  const pupils=[...boys,wendy], flashes=glints(d,pupils)
  const rings=pupils.map(()=>set.splash())
  d.s.view(-.23,5.67,.28,.02,.64)
  const ear=mark(d,'Peter Pan',false)
  d.after(()=>ear.copy(peter.eye))
  const attention=mark(d,'Marooners’ Rock',true)
  d.cue(12,'All but one asleep; Peter’s nose wakes first.')
  const sniff=d.word(12,'sniff danger','A catch of breath, eyes still shut; take the scent from the west.')
  const up=d.word(12,'sprang erect','Both heels under him in the spring. No sleepy intermediate pose.')
  const wide=d.word(12,'wide awake','Listen with the whole of his weight pitched the wrong way.')
  const cry=d.word(12,'warning cry','Wake them with the chin up; the call hits them in two waves.')
  const awake=d.word(12,'roused','Michael half rolls over, the twins knock elbows, all are on their feet.')
  const still=d.cue(13,'A sudden stop. Put the hollow of one hand behind the right ear.')
  const word=d.word(14,'Pirates','No one looks away from him, even towards the danger.')
  const close=d.word(14,'closer','Squeeze up with their feet still braced apart.')
  const grin=d.word(14,'strange smile','The awful pleasure of it comes up on one side of his mouth.')
  const wendySees=d.word(14,'Wendy saw','She had almost reached him. Let the tremor send the hand back.')
  const shake=d.word(14,'shuddered','First the neck and then the sleeves.')
  const ready=d.word(14,'stand ready','They set their heels, looking down their allotted strips of water.')
  const sharp=d.word(14,'sharp and incisive','Turn the listening hand into a knife edge.')
  const go=d.word(15,'Dive','Palm cuts the air before any foot moves.')
  const heels=d.word(16,'gleam of legs','Heels in the sky. The younger boys tuck; Peter enters straight.')
  const stillness=d.word(16,'deserted','The last pair of feet is replaced by a spreading circle.')
  const alone=d.word(16,'alone','The rings run down the stone; there is no one to answer the oars.')
  const signal=d.phase(go), leap=d.phase(heels)
  d.block((p,t)=>{
    const savor=hold(p,close,grin,sharp,go)
    const shiver=hold(p,wendySees,shake,shake+.1,ready)
    const bunch=d.u(p,word,grin)
    for (const [i,a] of pupils.entries()) {
      const [x,z,s,lane,delay]=launch[i]
      const leave=signal+delay
      const bank=s*Math.sqrt(2.34**2-lane**2)
      const strike=leap+delay+.53
      const run=ramp(t,leave,leap+delay), fly=ramp(t,leap+delay,strike+.37)
      const towards=atan(x,z,-.14,.26)
      const setOff=turn(a===peter?west:towards,s*east,ease(p,ready,sharp))
      const stand=a===peter?ease(p,up,wide):a===wendy?1:ease(p,cry+.012*(i%4),awake+.067)
      if (stand<1) bed(a,i,1-stand,1-stand,setOff)
      else {
        const sx=a===wendy?1.66:beds[i][0]
        const sz=a===wendy?1.01:beds[i][1]+.6*Math.sign(beds[i][1])
        const bx=mix(sx,x,bunch), bz=mix(sz,z,bunch)
        const footX=mix(bx,bank,run), footZ=mix(bz,lane,run)+(i===8?.267*sin(PI*run):0)
        a.place(footX,footZ,setOff,undefined,0,shiver*(a===wendy ? .06*sin(28*t):0))
        a.mood.damp=.85
        const path=hypot(x-sx,z-sz)
        a.stride(path*bunch+hypot(x-bank,z-lane)*run,
          Math.max(hold(p,word,close,close+.03,grin),hold(run,0,.27,.83,1)),run>0)
        a.pose('brace',.52*hold(p,ready,sharp,go,heels))
        if (run<1) {
          a.watch(a===peter?vec(-8,-.26,0):peter,1-ease(p,ready,sharp))
        } else {
          const arc=.84*a.scale, pitch=.33+2.23*fly
          const centre=arc+.23*sin(PI*fly)-1.94*fly**2
          const cx=mix(bank,s*(4.39+.21*sin(i)),fly)
          a.place(cx-s*arc*sin(pitch),lane,s*east,centre-arc*cos(pitch),pitch,.12*sin(i)*sin(PI*fly))
          a.fly(1,.18+.52*sin(PI*fly))
          a.pose('jump',(i===2||i===3?.33:.1)*sin(PI*fly))
          a.mood.lids=ease(fly,.49,.67)
          a.mood.wind=1
        }
      }
      a.visible=fly<1
      rings[i](s*(3.63+.18*cos(i)),lane,(t-strike)/1.71,i===2?.68:.89)
    }
    const nose=peak(p,sniff,up,wide)
    peter.mood.nod=-.23*nose-.32*peak(p,wide,cry,awake)
    peter.mood.tilt=-.41*nose+.18*hold(p,awake,still,word,close)
    peter.mood.lids=1-ease(p,sniff,up)
    peter.mood.smile=.86*savor
    peter.mood.jaw=.72*peak(p,wide,cry,awake)
    peter.mood.brow=-.63*hold(p,still,word,go,heels)
    wendy.mood.grief=.56*shiver
    wendy.mood.tilt=.13*sin(18*t)*shiver
    wendy.mood.lids+=.59*shiver
    wendy.mood.lean=.071*shiver
    const focus=3.64*hold(p,go,heels,stillness,alone)
    attention.set(focus,Math.max(-.4,set.ground(focus,.44))+.13,.44)
  })
  d.contact((p,t)=>{
    const listen=hold(p,awake,still,close,grin)
    const knife=hold(p,ready,sharp,go,heels)
    if (listen>0) peter.hand('right',peter.at('head',-.119,.05,-.012),listen,.17,.08)
    if (knife>0) peter.hand('right',peter.local(-.34,1.81-.97*ease(p,go,heels),.36),knife,.04,.02)
    const almost=peak(p,grin,wendySees,shake)
    if (almost>0) wendy.hand('right',peter.at('armR'),almost,.22,.12)
    pupils.forEach((a,i)=>{
      const u=ramp(t,leap+launch[i][4],leap+launch[i][4]+.9)
      if (u===0 || !a.visible) return
      for (const s of [-1,1]) a.hand(s<0?'right':'left',a.local(.107*s,1.99,.025),ease(u,0,.37),.03,.02)
    })
    flashes(t,.23+.77*peak(p,go,heels,stillness))
  })
}

function atan(x: number,z: number,targetX: number,targetZ: number) {
  return Math.atan2(targetX-x,targetZ-z)
}
