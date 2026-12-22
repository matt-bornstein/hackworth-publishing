import { Mesh, MeshBasicMaterial, type Group, type Object3D } from 'three'
import { paint } from '../../../furniture/finishes'
import { pi, signs, Workshop, type P } from '../../../furniture/workshop'
import { ease, hold, peak, point, ramp, turn, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import { tether } from './chain'
import { crossing, pace, palmAtHeart } from './crossings'
import { supper, type Square } from './dinner'
import { hinge, origin } from './joinery'

const {sin,cos} = Math

/** No actors on the *outside* of the glass. Jointed cut shadows immediately
 * inside the woven curtain, revealed by the light farther back in the room.
 * Even the smallest boy has separate knee, sole and nightshirt silhouettes. */
function silhouettes(screen:Group) {
  const paper = paint('satin',0x332132)
  const mat = new MeshBasicMaterial({color:0x251928,name:'Lamp-black on muslin'})
  function cut(parent:Object3D, name:string, offset:P, shape:(m:Workshop)=>void) {
    const m = new Workshop()
    shape(m)
    const joint = hinge(parent,name,offset)
    joint.add(new Mesh(m.batches.get('satin')!.mesh('satin').geometry,mat))
    return joint
  }
  return ['Wendy','John','Michael','Peter'].map((who,i)=>{
    const peter=i===3
    const root = cut(screen,who+' · shadow',origin,m=>{
      m.turn(paper,origin,[[-.126,peter?.093:i===0?.148:.112],
        [-.091,.101],[.029,.071],[.096,.086],[.14,.049]],18,.53)
      m.rod(paper,[0,.109,0],[.01,.171,0],.032)
      m.bead(paper,[.019,.196,0],[.083,.091,.044],20,10)
      m.bead(paper,[.091,.189,0],[.029,.014,.016])
      for (let j=0;j<6;j++) {
        const a=j*.564
        m.bead(paper,[.017-.064*cos(a),.231+.047*sin(a),0],[.031,.033,.023])
      }
      if (i===0) {
        m.tube(paper,[[-.056,.226,0],[-.106,.209,0],[-.146,.164,0],[-.199,.189,0]],
          [.053,.035,.024,.017],8,12)
        m.bead(paper,[-.077,.268,0],[.044,.026,.021])
      }
      if (i===1) {
        m.block(paper,[.008,.277,0],[.238,.015,.038],.006)
        m.block(paper,[.011,.321,0],[.14,.101,.037],.008)
      }
      if (peter) for (let j=-2;j<=2;j++)
        m.rod(paper,[j*.037,-.068,0],[.045*j-.026,-.148-.018*cos(j*3),0],.034,.002,7)
    })
    const legs=signs.map(k=>{
      const thigh = cut(root,'Bent knee',[.046*k,-.104,0],m=>{
        m.rod(paper,origin,[0,-.118,0],.04,.026)
        m.bead(paper,[0,-.118,0],.027)
      })
      const shin = cut(thigh,'Heel',[0,-.118,0],m=>{
        m.rod(paper,origin,[0,-.096,0],.027,.018)
        m.bead(paper,[.021,-.098,0],[.042,.019,.016])
      })
      return {thigh,shin,k}
    })
    const arms=signs.map(k=>cut(root,'Flying sleeve',[.056*k,.087,0],m=>{
      m.tube(paper,[[0,0,0],[.089*k,-.018,0],[.158*k,.019,0]],[.038,.024,.03],7,7)
      m.bead(paper,[.172*k,.024,0],.021)
      for (let j=-1;j<=1;++j)
        m.rod(paper,[.18*k,.021+.009*j,0],[.216*k,.04+.016*j,0],.006,.004)
    }))
    return (angle:number,appear:number) => {
      const a=angle+i*pi*.5, move=sin(a*3)
      root.visible = !peter || appear>0
      root.position.set(1.241*cos(a),.456*sin(a),-.006*i)
      root.rotation.z = -.46*sin(a)+.112*cos(a*2)
      const scale=[.826,.711,.637,.794][i]*(.886+.12*sin(a))
      root.scale.set(scale,scale,.057)
      for (const {thigh,shin,k} of legs) {
        thigh.rotation.z=.31*k+(peter ? -.298 : .41*k*move)
        shin.rotation.z=peter ? -.131 : -.53+.3*k*sin(3*a+.74)
      }
      arms[0].rotation.z = -.48-.46*move
      arms[1].rotation.z = .93+.44*sin(a*4)
    }
  })
}

export function shadows(d:Direction,set:Square) {
  const start = d.cue(184,'The last yards out of 27; the dog is setting the pace.')
  const run = d.word(184,'hurried with Nana','Mary nearly passes her husband. Neither of them looks where they are going.')
  const street = d.word(184,'middle of the street','Plant both feet; the little remaining length of chain swings forward.')
  const up = d.word(184,'look up','Nana’s head lifts first, George’s last.')
  const window = d.word(184,'nursery window','Let the light pick them out against the darker walk.')
  const shut = d.word(184,'still shut','Sudden false relief. George begins to lower the hand he had thrown up.')
  const ablaze = d.word(184,'ablaze','A turn from the glass towards the other face below it.')
  const see = d.word(184,'they could see','Mary turns him straight back to the blind.')
  const three = d.word(184,'three little figures','Count Wendy’s streaming hair, John’s high hat and Michael’s bare heels.')
  const circles = d.word(184,'round and round','Stagger their kicks and their shadows; none ever touches the sill.')
  const air = d.word(184,'in the air','The fourth profile is still exactly under the sweep of the smallest.')
  const correction = d.cue(185,'The free flyer separates cleanly from the other three.')
  const four = d.word(185,'four','Hold the eyes wide. Mary grips her husband’s arm.')
  const shake = d.cue(186,'Turn and break for home. The five links follow the dog.')
  const open = d.word(186,'opened','George gets to the knob the instant the dog draws clear.')
  const latch = d.word(186,'street door','Thrust it inwards and advance with the knob.')
  const through = d.at(186,'Mr. Darling')
  const hurry = d.word(186,'rushed upstairs','One long step towards the newel; Mary has him by the cuff.')
  const quiet = d.word(186,'signed him','Her other hand goes to her mouth. George catches the edge of the door with his free hand.')
  const softly = d.word(186,'go softly','Ease the door back without latching it. Nana makes herself small too.')
  const heart = d.word(186,'her heart','Lay that hand on the bodice, willing the beating to stop.')
  const time = d.cue(187,'Measure what remains of the hall with the eyes alone.')
  const relief = d.word(187,'delightful','The first step is quiet enough. Try one more.')
  const firstStep = d.at(187,'breathe')
  const story = d.word(187,'no story','The dog hangs back just long enough to let the couple pass.')
  const secondStep = d.at(187,'other hand')
  const end = d.word(187,'come right','Go up in single file. Hold them a moment short of the nursery.')

  const {s} = d
  const mary = d.actor('maryEvening',-.656,2.93,pi)
  const george = d.actor('georgeEvening',.364,3.359,pi)
  const nana = animal(s,'nana')
  const short = tether(d,nana,set.ring)
  const meal = supper(d)
  const flyers = silhouettes(set.screen)
  const travel = crossing([-.418,1.859],[-.876,.277],[-1.279,-3.387],[-1.376,-5.491],[-1.028,-5.936])
  const enter = crossing([-1.028,-5.936],[-.68,-6.381],[-.409,-7.26],[-.357,-8.011],[-.197,-10.68])
  const beam = point(set.screen)
  const guide = hinge(s.live,'The nursery blind')
  d.guide(guide)
  d.guide(mary,undefined,true)
  s.view(1.671,6.12,-1.032,-1.475,3.82)
  const door = set.door14.pivot
  const warning = (p:number) => hold(p,hurry,quiet,softly,heart)
  d.block((p,t)=>{
    set.door27(1-ease(p,street,window))
    // Pass the end of the 1.8 m leaf before swinging it back. Leave the
    // doorway usable and the turn around the stair newel clear.
    set.door14(ease(p,open,latch+.035)-.41*ease(p,quiet,heart))
    set.window(0)
    meal.table(p,1,1,george)
    const knob27 = set.door27.knob('inside')
    meal.maid.place(knob27.x-.324,knob27.z+.359,[knob27.x,knob27.z])
    meal.maid.watch(mary)
    const floor=pace(ramp(p,start,street))*.38+.62*d.u(p,air,open)
    const slip = pace(ramp(p,latch,hurry+.055),.12,.22)
    const a = travel(floor), b = enter(slip)
    const first = p<latch, front = first?a:b
    const walk = first ? a.weight*(1-hold(p,run,street,air,shake)) : b.weight
    nana.root.position.set(front.x,0,front.z)
    nana.root.rotation.y = turn(front.yaw,pi,ease(p,softly,time))
    nana.sample({phase:t,stride:(a.distance+b.distance)/.74,walk,
      pitch:-.735*hold(p,street,up,four,shake)+.095*warning(p),crouch:.445*hold(p,quiet,softly,relief,story),
      turn:.47*peak(p,time,relief,story),bite:.21*peak(p,correction,four,shake),tail:.049})
    short(1,walk,t)

    // The upper casement is 30 feet off the pavement. Leave the guide
    // high only until the instant they run for the hall.
    const split = ease(p,correction,four)
    const angle = .91*(t-d.phase(three))
    for (let i=0;i<4;++i) flyers[i](angle-(i===3 ? (1-split)*pi/2 : 0),split)
    const stare = hold(p,street,up,air,shake)
    george.route(p,[start,.364,3.359,pi],[run,.234,2.127,pi],[street,.241,.51,-2.867],
      [air,.256,.418,-2.863],[shake,.18,-2.161,pi],[open,-.115,-6.425,pi],
      [latch,.146,-7.198,pi],[hurry,.288,-8.544,1.824],[quiet,.427,-9.134,.174],
      [softly,.429,-9.146,.05],[time,.57,-9.008,.676],
      [relief,1.035,-8.079,1.27,0],[firstStep,1.55,-8.146,2.468,0],
      [story,1.668,-8.625,pi,.331],[end,1.821,-10.21,pi,1.656])
    mary.route(p,[start,-.656,2.93,pi],[run,-.573,1.916,pi],[street,-.638,.184,-2.937],
      [see,-.53,.183,-2.81],[air,-.462,.16,-2.953],[shake,-.392,-1.459,pi],
      [open,-.255,-5.29,pi],[latch,-.175,-5.4,pi],[through,-.184,-5.72,pi],
      [hurry,-.114,-8.204,2.161],[quiet,-.246,-8.947,2.1],[softly,-.257,-8.979,2.11],
      [time,-.24,-9.099,1.38],[relief,.215,-8.92,.92],
      [firstStep,.754,-8.363,.978,0],[story,1.158,-8.094,1.51,0],
      [secondStep,1.613,-8.16,2.55,0],[end,1.749,-9.52,pi,.993])
    mary.watch(beam,stare)
    george.watch(beam,stare*(1-peak(p,shut,ablaze,see)))
    george.watch(mary,peak(p,shut,ablaze,see)+hold(p,hurry,quiet,heart,time))
    mary.watch(george,ease(p,shake,latch))
    george.watch(vec(.04,1,-7),peak(p,shake,open,latch))
    mary.mood.brow = .25+.33*stare+.257*warning(p)
    mary.mood.tilt = .091*peak(p,three,circles,air)-.143*peak(p,correction,four,shake)
    mary.mood.lids = .16*peak(p,softly,heart,time)
    george.mood.brow = .63*stare
    george.mood.shake = .016*sin(31*t)*hold(p,four,shake,latch,hurry)
    george.mood.bend = -.145*stare+.17*peak(p,latch,hurry,quiet)
    george.pose('brace',.394*peak(p,correction,four,shake))
    const stunned = peak(p,air,four,shake)
    for (const parent of [mary,george]) {
      parent.mood.smile=.12*peak(p,window,shut,ablaze)
      parent.mood.jaw=.21*stare+.16*stunned
      parent.mood.grief=.4*ease(p,shut,see)
    }
    guide.position.copy(mary.local(0,1.91,0)).lerp(beam,hold(p,street,window,air,shake))
  })
  d.contact(p=>{
    meal.maid.hand('left',set.door27.knob('inside'))
    george.hand('right',george.local(-.362,1.714,.344),hold(p,up,window,window,shut),.261,.061)
    george.hand('right',set.door14.knob('outside'),hold(p,shake,open,latch,through))
    // Bring the fingertips around the latch stile before laying them flat
    // on the inner face. Retract around the same edge as the leaf coasts.
    const check = hold(p,quiet-.084,quiet-.042,softly+.018,softly+.061)
    if (check) {
      const around = ease(p,quiet-.042,quiet-.021)
      const touch = hold(p,quiet-.021,quiet,softly,softly+.018)
      george.hand('left',point(door,-1.992+.18*touch,1.18,.14-.2035*around),check,.28,.21,
        vec(0,0,1).applyQuaternion(door.quaternion),vec(1,0,0).applyQuaternion(door.quaternion))
    }
    mary.hand('left',george.at('elbowR'),
      peak(p,ablaze,see,three)+peak(p,air,four,shake)+hold(p,through,hurry,quiet,softly),.811,.683)
    mary.hand('right',mary.at('lips',-.005,.009,.031),warning(p),.94,.025)
    palmAtHeart(mary,hold(p,softly,heart,time,story))
  })
}
