import { Quaternion } from 'three'
import { ease, hold, mix, peak, point, vec, type Performer } from '../direction'
import { angle, guide, half, path, reedRest, reeds, wick, type Room } from './room'

const { sin, cos, PI } = Math
const pillow = vec(1.888,.561,-2.84)

// Roll about the pelvis, not the ankles. At the edge of the truckle
// the lower legs can fall, but not until they have cleared its apron.
export function onQuilt(a:Performer, sit=0, out=0, lap=0, rock=0) {
  const yaw=.12*(1-sit)+half*out
  const pitch=-half*(1-sit)+.14*lap
  const hip=pillow.clone().add(vec(.083*out+.258*lap,.018*out+.20*lap+.011*rock,.039*lap))
  hip.y+=.056*sin(sit*PI)+.065*sin(out*PI)
  const at=hip.sub(vec(0,mix(.86,.54,out)*a.scale,0).applyQuaternion(angle(yaw,pitch)))
  a.place(at.x,at.z,yaw,at.y,pitch)
  a.pose('sit',out)
  a.rest(1-out)
  a.mood.bend=.24*(1-sit)+.13*lap
  a.mood.lean=.079*rock
}

export function dreamless(a:Performer, sleep=1, laugh=1) {
  a.mood.lids=sleep
  a.mood.smile=.13+.53*laugh
  a.mood.jaw=.47*laugh
  a.mood.nod=.104*sleep
  a.mood.shake=.218*sleep
}

// Leave enough bend in the straight leg for the heel to lie on the
// counterpane. The off knee draws up without lifting the heel.
export function limbs(a:Performer, hanging=1, knee=1, sit=0, out=0, lap=0) {
  for(const side of ['L','R'] as const) {
    const s=side==='L'?1:-1
    const fold=side==='R'?knee:.54*lap
    const thigh=a.part('thigh'+side), calf=a.part('calf'+side), foot=a.part('foot'+side)
    thigh.quaternion.slerp(angle(0,-half*sit-.915*fold-.012,s*.025),1-out)
    calf.quaternion.slerp(angle(0,.114+1.82*fold),1-out)
    foot.quaternion.slerp(angle(.18*s,.303-.724*fold),1-out)
  }
  const reach=a.at('chest',.274,-.24,.027).lerp(vec(2.185,.347,-3.029),hanging)
  a.hand('left',reach,1-out,.21,.13,vec(-1,0,.16),vec(0,-1,.39))
  a.hand('right',a.at('chest',-.127,-.14,.131),(1-out)*(1-sit),.23,.12)
}

const inTree=vec(4.811,0,-.306)
export function captain(hook:Performer, y=0) {
  hook.place(inTree.x,inTree.z,-2.19,y)
  hook.mood.damp=.42
  hook.mood.pupil=3.1
}

export function sleeper({ d,set,boy,pipes }:Room) {
  const hook=d.actor('hookBare',inTree.x,inTree.z,-2.19)
  const wendy=d.actor('wendyIsland',1.11,-2.775,half)
  d.s.view(-1.22,1.44,3.27,-1.77,1.18)
  guide(d,hook,'Captain Hook')
  guide(d,boy,'Peter Pan',true)
  d.cue(d.start,'Finish the noiseless slide, feet together in the white cut wood.')
  const land=d.word(10,'foot of the shaft','Take the last six inches through bent knees.')
  const still=d.word(10,'stood still','Do not let the breath out yet.')
  const breath=d.word(10,'biting','Close the left fist against the shirt.')
  const adapt=d.word(10,'accustomed','The pupils open. Fix on one landmark at a time.')
  const shapes=d.word(10,'objects','Find the cold kettle and then the unused cradle.')
  const gaze=d.word(10,'greedy gaze','Follow the eight white shapes along the wall.')
  const bed=d.word(10,'great bed','At the last bolster, the search stops.')
  const now=d.word(10,'fast asleep','Release the breath on the discovery.')

  const before=d.cue(11,'Cut to the bright room just after the last goodbye. No pirate yet.')
  const left=d.word(11,'children left','Turn both eyes up the shaft of the last traveller.')
  const play=d.word(11,'play gaily','Blow from the long reed to the short. Overplay the high note.')
  const falter=d.word(11,'forlorn attempt','The last change of note fails. Let the pipes down.')
  const refuse=d.word(11,'not to take','Reach half-way, then jerk the empty hand back from the dose.')
  const grieve=d.word(11,'grieve Wendy','Turn on the heel and hurry back to the foot of the bed.')
  const lie=d.word(11,'lay down','Lay the reeds down, swing the legs over the edge.')
  const release=d.word(11,'on the bed','Let go of the lashing with the thumb and lift the hand away.')
  const quilt=d.word(11,'outside the coverlet','Fall back. Leave the coverlet rigorously smooth.')
  const tucked=d.word(11,'tucked them','One hand feels for its edge, against his will.')
  const chilly=d.word(11,'grow chilly','Pull in the elbows. A shiver from the heels up.')
  const tears=d.word(11,'nearly cried','The lip goes soft first, then both brows.')
  const instead=d.word(11,'indignant','Have a much better idea. Take air for it.')
  const laugh=d.word(11,'haughty laugh','One full shake and half another.')
  const sleep=d.word(11,'fell asleep','Lose the breath in mid-laugh. Leave the teeth showing.')

  const dream=d.word(12,'dreams','Earlier still. The same face loses all its bravado.')
  const pain=d.word(12,'painful','Curl the knee tight, try to get free.')
  const wail=d.word(12,'wailed','Roll the head on the pillow without opening the eyes.')
  const why=d.word(12,'riddle','The searching hand finds nothing to hold.')
  const custom=d.word(12,'Wendy’s custom','Wendy crosses the quilt on her knees and stoops.')
  const lift=d.word(12,'take him out','Scoop beneath shoulder and knee. Keep his head supported.')
  const seated=d.word(12,'her lap','She slides underneath and sits on the edge.')
  const soothe=d.word(12,'soothing','Rock the weight across her knees; brush his cheek.')
  const calm=d.word(12,'grew calmer','The great heaving breaths dwindle to a sigh.')
  const lower=d.word(12,'put him back','Rise off the seat, and slip the boy back on the quilt.')
  const wake=d.word(12,'woke up','Pull the supporting hand out last. Watch those eyelids.')
  const secret=d.word(12,'indignity','Hurry back over the quilt, out of his sight.')
  const tonight=d.word(12,'this occasion','Return to the watching captain. Tonight there is no Wendy.')
  const blank=d.word(12,'dreamless','The wrist rolls a little way outwards.')
  const arm=d.word(12,'dropped','The arm falls free of the mattress.')
  const knee=d.word(12,'arched','Draw one heel up while the other stays put.')
  const halfLaugh=d.word(12,'unfinished','Recover the old, interrupted smile.')
  const pearls=d.word(12,'little pearls','Leave him in the circle of lamp light.')

  d.block((p,t)=>{
    const memory=p>=before && p<tonight
    hook.visible=!memory
    wendy.visible=p>=why && p<tonight
    const down=ease(p,10,land)
    captain(hook,.249*(1-down*down))
    hook.pose('brace',.62*peak(p,10,land,still))
    hook.mood.pupil=1.9+1.2*ease(p,10,shapes)
    hook.mood.bend=.19*peak(p,10,breath,adapt)
    hook.mood.brow=-.37*hold(p,10,breath,adapt,bed)
    hook.mood.jaw=.24*peak(p,bed,now,before)
    hook.watch(path(p,[still,vec(4.3,.91,-.27)],[adapt,vec(-4,.70,1.5)],
      [shapes,vec(-3.46,.68,-1.9)],[gaze,vec(-2.28,.54,-3.36)],[bed,vec(1.77,.69,-3.38)]))
    const fade=peak(p,now,before,left)+peak(p,secret,tonight,blank)
    d.s.exposure=(.77+.23*ease(p,10,shapes))*(1-.98*fade)
    set.lamp(memory?.89:wick)
    if(!memory) {
      onQuilt(boy)
      dreamless(boy,1,p<before?1:.58+.42*ease(p,halfLaugh,pearls))
      return
    }
    if(p<lie) {
      const step=ease(p,grieve,lie)
      boy.route(p,[before,2.95,-.62,.4],[play,3.6,.61,.53],[falter,3.27,-.16,2.78],
        [refuse,3.699,-.643,half],[grieve,3.553,-.75,-1.91],[lie,1.59,-1.321,PI])
      boy.watch(vec(4.73,2.55,1.14),1-ease(p,left,play))
      boy.watch(vec(4.12,1.12,-.68),hold(p,play,falter,refuse,grieve))
      boy.mood.round=.85*hold(p,left,play,falter,refuse)
      boy.mood.brow=-.39*peak(p,falter,refuse,grieve)
      boy.mood.smile=.69*peak(p,before,play,refuse)
      boy.pose('crouch',ease(step,.6,1))
      return
    }
    const sit=1-ease(p,lie,quilt)
    const lap=hold(p,lift,seated,lower,wake)
    const distress=hold(p,dream,pain,soothe,calm)
    const rock=lap*sin(3.56*t)
    const catchBreath=peak(p,instead,laugh,sleep)
    onQuilt(boy,0,0,lap,rock)
    if(sit) {
      // Climb on at the foot, then scoot up the quilt and tip backwards.
      const shift=ease(sit,.08,.92)
      boy.place(mix(boy.x,1.59,shift),mix(boy.z,-1.321,shift),
        mix(boy.yaw,PI,shift),boy.y*(1-shift)+.57*sin(PI*shift),-half*(1-shift))
      boy.pose('crouch',shift)
      boy.rest(1-shift)
      boy.mood.bend*=1-shift
    }
    const eyes=hold(p,laugh,sleep,wake,secret)+ease(p,secret,tonight)
    dreamless(boy,eyes,ease(p,instead,laugh)*(1-distress)*(1-.42*ease(p,secret,tonight)))
    boy.mood.bend+=.16*distress+.106*catchBreath*sin(t*11)
    boy.mood.tears=peak(p,chilly,tears,instead)
    boy.mood.grief=.76*boy.mood.tears+.84*distress
    boy.mood.jaw+=catchBreath*(.083+.26*cos(t*11))+.39*peak(p,pain,wail,why)
    boy.mood.shake+=.33*distress*sin(t*2.7)+.064*peak(p,tucked,chilly,tears)*sin(t*19)
    if(wendy.visible) {
      const near=hold(p,why,custom,wake,secret)
      wendy.place(1.02+.469*near+.46*lap,-2.732,half,mix(.48,.16,lap))
      wendy.pose('kneel')
      wendy.pose('sit',lap)
      wendy.mood.bend=.34*near-.32*lap
      wendy.mood.lean=.068*rock
      wendy.mood.brow=.54*near
      wendy.mood.grief=.37*distress
      wendy.watch(boy)
    }
  })

  d.contact((p,t)=>{
    if(hook.visible) {
      hook.hand('left',hook.at('chest',.03,.124,.163),hold(p,land,breath,adapt,shapes),.73)
    }
    const inHand=p>=before && p<lie
    pipes.position.copy(reeds)
    pipes.quaternion.copy(reedRest)
    if(inHand) {
      const high=hold(p,before,left,falter,refuse)
      const head=boy.part('head').getWorldQuaternion(new Quaternion())
      const note=.016*(2*sin(5*t)+cos(3.1*t))*high
      const horizontal=angle(boy.yaw).slerp(reedRest,ease(p,grieve,lie))
      pipes.quaternion.copy(horizontal).slerp(head,high)
      const atLip=boy.at('lips',0,-.003,.004).sub(vec(note,.08,-.008).applyQuaternion(pipes.quaternion))
      const low=boy.local(-.21,1.12,.287)
      const centre=path(p,[before,low],[left,atLip],[falter,atLip],[refuse,low],[grieve,low],[lie,reeds])
      pipes.position.copy(centre)
      const right=point(pipes,-.046)
      const grip=boy.hand('right',right,1,.67,.59)
      pipes.position.add(grip.sub(right))
      const veto=peak(p,falter,refuse,grieve)
      boy.hand('left',point(pipes,.052).lerp(vec(3.998,1.124,-.699),veto),
        1-ease(p,refuse,grieve),.51-.42*veto)
      return
    }
    const ready=p<before?1:ease(p,lie,quilt)
    const lap=hold(p,lift,seated,lower,wake)
    const hang=p<before?1:ease(p,blank,arm)
    const arch=p<before?1:.66*hold(p,dream,pain,calm,wake)+ease(p,arm,knee)
    limbs(boy,hang,arch,0,1-ready,lap)
    if(p>=lie && p<release) {
      const up=ease(p,lie,release)
      boy.hand('right',point(pipes,-.046).add(vec(0,.08*up,0)),1-up,.67-.46*up,.59-.42*up)
    }
    const reach=peak(p,pain,why,custom)
    if(reach) boy.hand('right',vec(1.65,.935,-3.22),reach,.12)
    const tug=peak(p,quilt,tucked,chilly)
    if(tug) boy.hand('left',vec(2.044,.511,-2.97),tug,.56)
    if(wendy.visible) {
      const support=hold(p,custom,lift,wake,secret)
      const hand=boy.at('chest',.006,.097,-.105)
      wendy.hand('left',hand,support,.16,.08,vec(0,1,0))
      const brush=hold(p,seated,soothe,calm,lower)
      wendy.hand('right',boy.at('thighL',0,-.137,-.064).lerp(boy.at('head',.089,.094,.074),brush),
        support,.17,.05,vec(0,1,0))
    }
  })
}
