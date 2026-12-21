import { ease, hold, mix, peak, turn, vec, type Performer } from '../direction'
import { joint } from '../props/bench'
import { muddy } from './door'
import { between, china, drink, lip, sipYaw } from './draught'
import { ledge } from './drops'
import { angle, guide, half, pad, path, type Room } from './room'
import { cradle, knees, perch, tears } from './touch'

const { sin, cos, PI } = Math
const stand = vec(3.185,0,-.728)
export const kneesAt = vec(3.005,pad.y,-3.74)
export const pillow = vec(2.947,.939,-4.081)

export function atBedside(boy:Performer) {
  boy.place(kneesAt.x,kneesAt.z,PI,pad.y)
  boy.pose('kneel')
  boy.mood.bend=.176
  boy.mood.smile=-.09
  boy.mood.grief=.78
  boy.mood.tears=.97
  boy.mood.brow=.62
  boy.watch(pillow)
}

export function sill(a:Performer,weight=1) {
  knees(a,weight)
  for (const s of [-1,1]) {
    const target=vec(3.041-s*.164,.826,-3.91)
    a.hand(s>0?'left':'right',target,weight,.36,.19,vec(0,-1,0),vec(0,0,-1))
  }
}

export function fading({d,boy,cup}:Room) {
  const tink=d.actor('tink',3.46,-.74)
  const run=tears(d,boy,tink,d.at(52,'let them run'))
  const mark=joint(d.s.live,'From the shoulder to the little room')
  d.s.view(2.541,.819,3.336,-.751,1.08)
  guide(d,tink,'Tinker Bell')
  d.guide(mark,'Peter and Tinker Bell',true)

  d.cue(44,'The last mouthful gone, hold them in this attitude for a beat.')
  const scold=d.word(44,'Tink','Break away from the empty cup, one hand still on the rim.')
  const dare=d.word(44,'dare','He turns the vessel so she can see what she has done.')
  const his=d.word(44,'my medicine','Claim it to himself, one finger against his chest.')
  const mute=d.word(45,'did not answer','No retort. The first wing stroke misses.')
  const reel=d.word(45,'reeling','Pitch forward, right herself, lose the other side.')
  const matter=d.word(46,'matter','He puts down the cup and holds a hand underneath her.')
  const free=d.word(46,'cried','Release the loop, then leave the ledge.')
  const fear=d.word(46,'suddenly afraid','See that she cannot steady herself; stop scolding.')
  const soft=d.word(47,'poisoned','On the second telling there is hardly a sound.')
  const peter=d.word(47,'Peter','At his name she lifts her head to his.')
  const dead=d.word(47,'dead','Let it sink. The two bright wings almost meet behind her.')
  const save=d.word(48,'save me','He draws both palms in as understanding comes.')
  const yes=d.word(49,'Yes','Only the smallest nod.')
  const why=d.word(50,'why','The question he cannot answer for himself.')
  const fail=d.word(51,'scarcely','One short climb and a drop.')
  const reply=d.word(51,'in reply','Try once more, directly at his shoulder.')
  const land=d.word(51,'alighted','Plant the right boot on the seam of his left sleeve.')
  const shoulder=d.word(51,'shoulder','Let him feel her weight. Fold the hind wings.')
  const nose=d.word(51,'his nose','Turn in over the cheek and take exact aim.')
  const bite=d.word(51,'bite','A small affectionate nip on the very tip; both eyes shut.')
  const round=d.word(51,'whispered','Skirt the cheek, escaping the forelock.')
  const ear=d.word(51,'his ear','Balance next to the upper fold of his ear.')
  const whisper=d.word(51,'You silly ass','Put the whole of her remaining strength into three words.')
  const off=d.word(51,'and then','Slip from his shoulder, past the open leaf of the door.')
  const totter=d.word(51,'tottering','Fall twice on the crossing. He follows.')
  const room=d.word(51,'her chamber','Between the curtains at quilt height.')
  const lie=d.word(51,'lay down','Roll onto her side facing the opening.')
  const couch=d.word(51,'the bed','Head to the little white pillow, wings against the green.')
  const wall=d.word(52,'fourth wall','Up onto the hassock. Lower first one knee, then the other.')
  const down=d.word(52,'knelt','Brace both hands on the sill.')
  const faint=d.word(52,'fainter','His features are losing the warm light first.')
  const out=d.word(52,'went out','A falter. Peter scarcely breathes.')
  const liked=d.word(52,'liked his tears','Look away from his mouth to the wet seam of the eyelid.')
  const reach=d.word(52,'put out','Slip the right arm out from under the little quilt.')
  const finger=d.word(52,'beautiful finger','Offer the back of one nail, as if holding a flower.')
  const tear=d.word(52,'let them run','Catch one drop and then another on the forefinger.')
  const low=d.word(53,'so low','He turns his ear towards the bed. She lets the finger sink.')
  const listen=d.word(53,'could not','Frown, strain to hear. She begins again.')
  const hear=d.word(53,'made it out','The brow clears. He looks back to her.')
  const well=d.word(53,'get well','Her head rises a fraction at the thought.')
  const hope=d.word(53,'believed','Turn her eyes up to the room beyond him.')
  const fingerOut=(p:number)=>hold(p,reach,finger,53,low)

  d.block((p,t)=>{
    const back=ease(p,scold,dare)
    const returnCup=d.u(p,his,reel)
    const worry=ease(p,free,fear)
    const lift=hold(p,reply,land,whisper,off)
    const climb=ease(p,totter,wall)
    const away=ease(p,off,totter)
    const flutter=hold(p,his,mute,matter,fear)
    const pause=peak(p,nose,bite,round)
    const arc=hold(p,shoulder,nose,round,ear)
    const hush=hold(p,round,ear,whisper,off)
    between(boy,tink,1-back)
    if(p>scold) {
      const x=mix(3.273,3.788,returnCup)-.603*worry
      const z=mix(-.821,-.625,returnCup)-.103*worry
      const yaw=turn(half,-.123,worry)
      const turnBack=ease(p,off,totter)
      boy.place(mix(x,stand.x-.242,turnBack),mix(z,-1.523,turnBack),turn(yaw,PI,turnBack))
      boy.stride(.542*returnCup+.634*worry+.829*turnBack,
        hold(p,his,mute,mute,reel)+sin(PI*worry)+sin(PI*turnBack))
      boy.mood.grief=.73*worry-.39*lift
      boy.mood.brow=-.62*d.u(p,scold,his)+1.12*worry
      boy.mood.tilt=-.126*peak(p,scold,dare,his)+.142*peak(p,soft,dead,save)-.183*hush
      boy.mood.lean=-.066*lift
      boy.mood.shake=.47*arc-.247*hush
      boy.mood.nod=.056*arc+.172*pause+.061*peak(p,peter,dead,yes)
      boy.mood.lids=.96*pause
      boy.mood.smile=.16*worry+.26*pause
      boy.watch(tink,back*(1-lift)*(1-ease(p,wall,down)))
    }
    if(p>totter) {
      const kneel=ease(p,wall,down)
      const step=ease(climb,.72,.913)
      boy.place(mix(stand.x-.242,kneesAt.x,climb),mix(-1.523,kneesAt.z,climb),PI,pad.y*step)
      boy.stride(2.164*climb,sin(PI*climb))
      boy.pose('kneel',kneel)
      boy.mood.bend=.176*kneel
      boy.mood.tears=ease(p,wall,faint)
      boy.mood.grief=.81
      boy.mood.brow=.68
      if(p<down) boy.watch(pillow,kneel)
      else {
        atBedside(boy)
        const strain=peak(p,tear,listen,hear)
        boy.mood.tilt=-.17*strain
        boy.mood.shake=-.668*strain
        boy.mood.brow-=.54*strain
        boy.mood.lids=.37*peak(p,down,faint,out)
        boy.mood.tears*=.6+.4*ease(p,down,liked)
      }
    }

    if(p>scold) {
      const route=path(p,[scold,tink.pivot.position],[dare,vec(3.599,1.025,-.522)],
        [his,vec(3.73,1.195,-.366)],[mute,vec(3.833,1.109,-.309)],
        [reel,vec(3.644,.962,-.234)],[matter,vec(3.494,.888,-.288)],
        [fear,vec(3.296,.882,-.439)],[peter,vec(3.249,1.038,-.433)],
        [dead,vec(3.244,.942,-.374)],[save,vec(3.20,.951,-.334)],
        [why,vec(3.289,.928,-.385)],[fail,vec(3.36,.871,-.418)],
        [reply,vec(3.388,.892,-.552)],[land,vec(3.32,1.014,-.674)],
        [nose,vec(3.308,1.016,-.694)],[ear,vec(3.319,1.019,-.743)],
        [off,vec(3.404,.965,-.924)],[totter,vec(3.355,1.088,-1.659)],
        [room,vec(3.049,.922,-3.612)],[lie,vec(3.042,.947,-4.047)])
      if(p<lie) {
        const stagger=sin(PI*ease(p,totter,room))
        const yaw=turn(sipYaw,-PI,back)-.57*flutter+1.745*lift
        tink.place(route.x+.117*flutter*sin(t*5.8)+.044*stagger*sin(t*8),
          route.z,yaw,route.y+.076*flutter*cos(t*6)-.097*stagger*sin(6*t),
          .213*(1-back)+.49*flutter+.216*arc+.169*away,
          -.14*(1-back)+.672*flutter*sin(t*4.32)+.212*stagger*cos(t*7))
        tink.fly((.47+.43*back-.431*worry)*(1-lift),.12+.15*back+.341*flutter)
        tink.pose('brace',.68*hush)
        tink.watch(boy,back*(1-Math.max(lift,away)))
        tink.mood.nod=-.24*(1-back)+.221*peak(p,save,yes,why)-.192*arc+.079*peak(p,ear,whisper,off)
        tink.mood.jaw=.44*peak(p,shoulder,nose,bite)
        tink.mood.smile=.7*lift
        tink.mood.lids=.63*pause
      } else {
        const lay=ease(p,lie,couch)
        cradle(tink,0)
        tink.pivot.position.lerp(route,1-lay)
        // Edge forward on the narrow couch to get the nail plumb
        // beneath the cheek; her wings still lie over the quilt.
        const edge=hold(p,liked,finger,53,low)
        tink.pivot.position.add(vec(.008*edge,0,.025*edge))
        tink.mood.bend=.091*edge
        boy.mood.bend+=.112*edge
        tink.pivot.quaternion.slerp(angle(-PI,.169),1-lay)
        tink.rest(lay)
        tink.fly(.469*(1-lay),.27)
        tink.mood.lids=hold(p,lie,couch,out,liked)+.43*peak(p,tear,low,listen)
        tink.mood.nod*=lay
        tink.mood.nod-=.21*peak(p,out,liked,reach)+.148*peak(p,listen,well,hope)
        tink.mood.brow=.42*peak(p,liked,finger,tear)
        tink.mood.jaw=.067*hold(p,low,listen,well,hope)
        tink.mood.smile=.33*peak(p,liked,tear,low)
      }
    }
    muddy(tink)
    tink.mood.glow=.93-.31*d.u(p,his,fear)-.14*d.u(p,fear,dead)-.17*d.u(p,fail,couch)
      -.14*ease(p,wall,faint)-.073*ease(p,faint,out)-.047*ease(p,tear,hope)
    tink.mood.flush=.72-.57*d.u(p,his,dead)
    tink.mood.grief=.63*d.u(p,his,dead)-.47*lift-.41*ease(p,down,faint)
  })

  d.contact((p,t)=>{
    const near=lip(boy)
    const right=ease(p,scold,dare)
    const place=ease(p,reel,matter)
    const to=path(p,[scold,near.at],[dare,boy.local(.131,1.472,.43)],
      [his,boy.local(.128,1.29,.366)],[reel,vec(4.111,1.181,-.684)],[matter,ledge])
    const release=ease(p,matter,free)
    china(boy,cup,to,near.q.slerp(angle(half),right),t,0,place<1,1-release,1-release)
    drink(tink,cup,1-ease(p,scold,dare))
    boy.hand('right',boy.at('chest',.066,.061,.157),peak(p,dare,his,mute),.72,.085)
    const catchHer=hold(p,reel,matter,fear,peter)
    boy.hand('right',tink.local(0,-.241,.12),catchHer,.18,.13,vec(0,1,0))
    const inwards=peak(p,dead,save,why)
    for (const s of [-1,1]) boy.hand(s>0?'left':'right',boy.at('chest',s*.079,.146,.134),inwards,.372)
    const contact=hold(p,reply,land,whisper,off)
    perch(boy,tink,contact,hold(p,shoulder,nose,round,ear),ease(p,bite,ear),hold(p,bite,round,whisper,off))
    const bed=ease(p,room,down)
    if(bed) sill(boy,bed)
    run(t,fingerOut(p))
  })
  d.after(()=>mark.position.copy(tink.at('head',0,.116,0)))
}
