import { Quaternion, type Vector3 } from 'three'
import { ease, hold, peak, point, vec, type Performer } from '../direction'
import { addPoison, drops, ledge } from './drops'
import { phial, pouring } from './phial'
import { angle, clasp, guide, half, low, path, wick, type Room } from './room'
import { shaftLight } from './shaft'
import { captain, dreamless, limbs, onQuilt } from './sleeper'

const { sin, cos, PI } = Math

// Turn the elbow round the shoulder–wrist axis. Neither the grip nor the
// line of the knuckles moves. A normally low elbow would pass straight
// through the planks when the fingertips feel down the room side.
function overGate(h:Performer,pole:Vector3,amount:number) {
  if(!amount) return
  const upper=h.part('armL'), wrist=h.part('handL')
  const shoulder=point(upper), axis=point(wrist).sub(shoulder).normalize()
  const bend=h.at('elbowL').sub(shoulder).projectOnPlane(axis).normalize()
  pole.projectOnPlane(axis).normalize()
  const turn=Math.atan2(axis.dot(bend.clone().cross(pole)),bend.dot(pole))
  const q=wrist.getWorldQuaternion(new Quaternion())
  const parent=upper.parent!.getWorldQuaternion(new Quaternion())
  const twist=new Quaternion().setFromAxisAngle(axis,turn*amount)
  upper.quaternion.premultiply(twist.multiply(parent).premultiply(parent.clone().invert()))
  wrist.quaternion.copy(wrist.parent!.getWorldQuaternion(new Quaternion()).invert().multiply(q))
}

export function poison({d,set,boy,cup}:Room) {
  const h=d.actor('hookBare',4.81,-.3,-2.19).look('hook')
  const gate=d.s.live.getObjectByName('Slightly · door below the gap')!
  const glass=phial(d.s.live)
  const level=addPoison(d.s.live,cup,glass.mouth)
  const shadow=shaftLight(h)
  let hatSeat:Vector3|undefined
  d.s.view(2.27,.025,4.209,-.477,1.346)
  guide(d,h,'Captain Hook')
  d.guide(cup,'The medicine',true,.051)

  d.cue(13,'The bare head remains just above the dark woodwork. Both hands idle.')
  const pity=d.word(13,'compassion','The left fist begins to loosen.')
  const flowers=d.word(13,'loved flowers','Follow a curl of blossom on the little green quilt.')
  const keys=d.word(13,'sweet music','Set the left fingers on an imaginary keyboard.')
  const play=d.word(13,'harpsichord','A rapid little run, curled back into the palm.')
  const soften=d.word(13,'idyllic','Let the shoulders go. Almost a smile.')
  const turn=d.word(13,'returned','Take the weight back. Lift the head to the way out.')
  const stay=d.word(13,'but for one','Catch the corner of a smile in the light.')
  const offence=d.cue(14,'Stop halfway round.')
  const mouth=d.word(14,'open mouth','Take in the open mouth.')
  const arm=d.word(14,'drooping arm','Trace the fall of the arm from cuff to nail.')
  const knee=d.word(14,'arched knee','Find the raised knee and hold it against him.')
  const all=d.word(14,'taken together','Put the three offences together, chin projecting.')
  const steel=d.word(14,'steeled','Close the fingers one by one.')
  const anger=d.word(14,'hundred pieces','The iron makes one short lurch of its own.')

  const glimmer=d.word(15,'one lamp','Keep the sleeper in the pool. Leave the man out.')
  const step=d.word(15,'stealthy step','Ease one boot over the shavings.')
  const stop=d.word(15,'obstacle','Bring up short behind the planks.')
  const clear=d.word(15,'entirely fill','Get the open hand clear of the stile first.')
  const top=d.word(15,'looking over','Set the left hand on the door top.')
  const feel=d.word(15,'Feeling for','Down the other face with the fingers.')
  const catchAt=d.word(15,'low down','Feel left, to the side of the shelf; the bolt is much lower.')
  const fail=d.word(15,'beyond his reach','Stretch from the shoulder once more.')
  const back=d.word(15,'disordered brain','Withdraw vertically, clear of the ledge.')
  const face=d.word(15,'Peter’s face','Bring the wrist back over the top and seize the rail.')
  const rattle=d.word(15,'rattled the door','Three blows against the keeper. The rail wins.')
  const throwAt=d.word(15,'flung himself','Take the blow at the hips.')
  const spent=d.word(15,'escape him','Spring back. Wait for the sleeper to stir.')
  const notice=d.cue(16,'Hold the eye still. Something this side of the bed.')
  const red=d.word(16,'red in his eye','The red sparks return under the lids.')
  const medicine=d.word(16,'medicine','Find the china among the roots.')
  const fathom=d.word(16,'fathomed','Follow the blue line to the water level.')
  const power=d.word(16,'in his power','Release the gate. Recover his manners.')
  const carry=d.word(17,'carried about','Slip the hand in at the left lapel.')
  const draw=d.word(17,'dreadful drug','Draw the little phial, seal uppermost.')
  const rings=d.word(17,'rings','Roll the five signets past his eyes.')
  const yellow=d.word(17,'yellow liquid','Lift it against the lamp to see what remains.')
  const unseal=d.word(17,'probably','Spring the catch and lower the thumb.')
  const over=d.word(17,'in existence','Take the mouth of the glass over the lip of the china.')
  const five=d.cue(18,'Turn the phial. Lose the first bead.')
  const origin=d.phase(five)
  for (const [i,drop] of drops.entries()) {
    d.cue(18+drop.hit/(d.phase(19)-origin),[
      'Strike the still water just off centre.',
      'A second bead runs into the returning wave.',
      'The third leaves the neck well off the first mark.',
      'The smallest drop. Check the wrist.',
      'The fifth and last. A yellow curl in the bowl.',
    ][i])
  }
  const shake=d.word(18,'hand shook','Restore the phial to the vertical, trembling.')
  const joy=d.word(18,'exultation','Recover the cap. Turn up one corner of the mouth.')
  const avert=d.word(18,'avoided glancing','Keep looking at the water, not the bed.')
  const pocket=d.word(18,'avoid spilling','Slip the phial back into the coat.')
  const gloat=d.word(18,'long gloating look','Now, and only now, look across at Peter.')
  const reverse=d.word(18,'turning','Turn the narrow way in the shaft.')
  const worm=d.word(18,'wormed','Walk the shoulders alternately up the whittled wood.')
  const emerge=d.word(18,'emerged','The shoulders break out into the moonlight.')
  const hole=d.word(18,'from its hole','Pull both feet clear.')
  const hat=d.word(18,'Donning','Reach for the fallen hat.')
  const rakish=d.word(18,'rakish angle','Turn it down over one brow.')
  const cloak=d.word(18,'wound his cloak','Wind the cloak round the shoulders.')
  const covered=d.word(18,'holding one end','Draw the free corner up to the chin.')
  const mutter=d.word(18,'muttering','Turn to the woods, lips still at work.')
  const leave=d.word(18,'stole away','The last shadow leaves the cut wood.')

  d.block((p,t)=>{
    onQuilt(boy)
    dreamless(boy)
    const recoil=peak(p,throwAt,spent,medicine)
    const attack=hold(p,step,stop,throwAt,spent)
    const lean=hold(p,top,feel,fail,face)
    const search=peak(p,feel,catchAt,fail)
    const pour=hold(p,yellow,over,shake,joy)
    const retreat=peak(p,soften,turn,offence)
    const impact=peak(p,rattle,throwAt,spent)
    const climb=ease(p,worm,emerge)
    const pass=ease(p,emerge,hole)
    const risen=4.51*climb+1.89*pass
    const shimmy=sin(PI*climb*10)*sin(PI*climb)
    const exit=ease(p,leave,d.end)
    const roll=hold(p,rattle,rattle+.003,throwAt-.008,throwAt)
    const kick=sin(22.7*(t-d.phase(rattle)))*roll
    set.slightly(0,.87*kick+impact)
    set.lamp(wick+.057*peak(p,anger,glimmer,step),.007*impact)
    captain(h)
    const forward=attack*.125+.066*lean+.045*impact+.123*pour
    const yaw=-2.19+.92*retreat+.25*attack-.15*lean-.42*pour+3.68*ease(p,reverse,worm)
    h.place(4.811-forward+.067*retreat+.046*recoil+.024*shimmy+2.49*exit,
      -.306-.074*pour-.017*search+.027*shimmy,yaw,risen)
    h.visible=risen<2.18
    if(p>=hole) {
      h.wear('hook')
      h.stride(2.49*exit,hold(exit,0,.11,.93,1))
      h.mood.wind=.73*peak(p,cloak,covered,mutter)
      h.mood.twist=.64*peak(p,rakish,cloak,covered)
    } else h.stride(.17*attack,.61*peak(p,glimmer,step,stop))
    h.pose('brace',.42*lean+.16*impact)
    h.mood.bend=.084*peak(p,knee,all,anger)+.29*attack+.53*lean+.091*search+
      .27*impact+.371*pour-.12*retreat+.073*shimmy
    h.mood.lean=.052*retreat+.034*shimmy+.013*kick
    h.mood.tilt=.149*peak(p,pity,flowers,keys)-.117*peak(p,notice,medicine,power)
    h.mood.brow=.32*peak(p,pity,keys,turn)-.71*hold(p,offence,steel,spent,power)
    h.mood.flush=.68*hold(p,knee,anger,throwAt,spent)+.96*hold(p,notice,red,reverse,worm)
    h.mood.smile=.23*peak(p,pity,soften,stay)-.23*attack+.35*hold(p,fathom,power,gloat,worm)
    h.mood.pupil=3.18-.6*peak(p,rings,yellow,over)
    h.mood.jaw=.15*hold(p,covered,mutter,leave,d.end)*(.6+.4*sin(t*16))
    h.watch(path(p,[13,vec(1.74,.72,-3.39)],[flowers,vec(3,.913,-4.1)],
      [keys,vec(4.22,1.093,-.222)],[soften,vec(1.74,.70,-3.41)],[turn,vec(4.75,3.4,-.3)],
      [stay,vec(1.74,.72,-3.38)],[mouth,vec(1.78,.724,-3.33)],
      [arm,vec(2.18,.33,-3.03)],[knee,vec(1.74,.807,-2.655)],[all,vec(1.81,.59,-2.921)],
      [step,vec(1.73,.72,-3.4)],[stop,vec(4.35,.97,-.24)],[feel,low],[fail,low],
      [face,vec(1.76,.71,-3.4)],[spent,vec(1.76,.71,-3.4)],[red,ledge],[medicine,ledge],
      [rings,vec(4.354,1.344,-.372)],[yellow,vec(4.274,1.53,-.418)],
      [over,ledge],[avert,ledge],[pocket,ledge],[gloat,vec(1.74,.735,-3.39)],
      [reverse,vec(1.74,.735,-3.39)],[worm,vec(4.89,6.4,-.3)]))
  })

  d.contact((p,t)=>{
    limbs(boy)
    const claw=hold(p,steel,anger,spent,notice)
    const cross=hold(p,stop,top,throwAt,spent)
    const reach=hold(p,top,feel,fail,face)
    const pull=peak(p,steel,anger,glimmer)
    h.hand('right',vec(4.579-.061*cross,1.211+.215*pull,-.592),claw,.57,.63,
      vec(0,1,0),vec(-.78,-.19,.12))
    const chord=hold(p,flowers,keys,play,soften)
    const music=chord*(.59+.41*sin(t*16))
    const clench=hold(p,all,steel,anger,glimmer)
    if(chord || clench) {
      h.hand('left',vec(4.405,1.122+.016*music,-.218+.059*sin(t*2.7)),chord+clench,
        .15+.46*music+.82*clench,.31-.15*music+.7*clench,vec(0,-1,0),vec(-1,0,0))
    }
    const on=hold(p,stop,clear,spent,power)
    if(on) {
      const ready=point(gate,.092,1.152,-.12)
      const rail=point(gate,.076,.994,.033)
      const inside=point(gate,.056,1.023,.172)
      const other=point(gate,-.106,.822,.152)
      const to=path(p,[clear,ready],[top,rail],[feel,inside],[catchAt,other],
        [fail,point(gate,-.138,.731,.138)],[back,inside],[face,rail],[throwAt,rail],[spent,ready])
      h.hand('left',to,on,.83-.64*reach,.81-.78*reach,vec(.44*reach,-1+reach,.58*reach),
        vec(-1+reach,-reach,-.25*reach))
      overGate(h,vec(-.42,.82,.87),on)
    }
    const holdBottle=hold(p,power,draw,pocket,gloat)
    const up=hold(p,rings,over,shake,joy)
    const tip=hold(p,unseal,over,shake,joy)
    const effect=pouring(t-origin)
    const q=angle(-2.23,.15,.16).slerp(angle(-.25,-.28,.11),peak(p,draw,rings,yellow))
      .slerp(effect.angle,tip)
    const inset=h.at('chest',.145,-.019,.118)
    const look=vec(4.345,1.354,-.321)
    const to=path(p,[carry,inset],[draw,inset],[rings,look],[yellow,vec(4.276,1.522,-.415)],
      [over,effect.grip],[shake,effect.grip],[joy,look],[avert,look],[pocket,inset])
    const grip=clasp(h,'left',to,q.clone().multiply(angle(-half*up)),holdBottle,.96)
    glass.root.visible=p>=draw && p<pocket
    glass.root.position.copy(grip)
    glass.root.quaternion.copy(q)
    const open=hold(p,yellow,unseal,shake,joy)
    glass.tilt(open,level(t),t)

    const climb=hold(p,reverse,worm,emerge,hole)
    if(climb) for(const s of [-1,1]) {
      const beat=t*5.71+s*half
      h.hand(s===1?'left':'right',h.local(.236*s,1.61+.238*sin(beat),.302+.039*cos(beat)),
        climb,.41)
      h.part(s===1?'thighL':'thighR').rotateX(-climb*(.23+.19*sin(beat)))
      h.part(s===1?'calfL':'calfR').rotateX(climb*(.42+.42*sin(beat)))
    }
    if(p>=hole) {
      const beaver=h.part('Hook hat')
      hatSeat??=beaver.position.clone()
      beaver.position.copy(hatSeat)
      h.part('Hook cloak').visible=p>=cloak
      const brim=point(beaver,.163,.034,.036)
      const hand=h.hand('left',path(p,[hat,h.local(.232,.538,-.098)],[rakish,brim],
        [cloak,h.at('chest',.218,.171,.109)],[covered,h.at('chest',-.113,.167,.209)]),
        hold(p,hole,hat,leave,d.end),.78-.45*peak(p,hat,rakish,cloak))
      if(p<rakish) {
        const skull=beaver.parent!
        beaver.position.add(skull.worldToLocal(hand).sub(skull.worldToLocal(brim)))
      }
    }
  })
  d.after(p=>shadow(hold(p,worm,emerge,leave,d.end)))
}
