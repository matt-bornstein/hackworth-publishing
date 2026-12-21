import { Euler, Quaternion } from 'three'
import { paint } from '../../../furniture/finishes'
import { model, radial, type P } from '../../../furniture/workshop'
import { ease, hold, mix, peak, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { animal } from '../fauna'
import { prop } from '../props'
import { aboutWaist, cos, half, holdAt, mark, PI, sin, type Wood } from './marks'

const tide = -.15

function shush(a: Performer, amount: number) {
  if (!amount) return
  // The index rather than the grip touches the lips. The distance
  // beyond the last hinge scales with this boy's hand, not an adult's.
  const rest = a.grip('left')
  const contact = a.at('lips',.007,0,.012)
  const reach = a.at('lips',.039,-.067,.026)
  const nail = a.part('f23L').position.clone().multiplyScalar(.71)
  const palm = vec(-1,0,0)
  for (let i=0; i<6; ++i) {
    a.hand('left',reach,1,.83,0,palm)
    reach.add(contact.clone().sub(a.at('f23L',nail.x,nail.y,nail.z)))
  }
  a.hand('left',rest.lerp(reach,amount),1,.83,0,palm)
}

function armed(d: Direction, peter: Performer) {
  const sword = prop(d.s,'sword'), knife = prop(d.s,'dagger')
  sword.name = 'The sword at Peter’s belt'
  knife.name = 'Dagger at the ready'
  return (draw: number, lip: number, crawl=0) => {
    shush(peter,lip)
    sword.position.copy(peter.at('hips',.187,.031,-.05))
    // The belt follows the same rotation into the crawl and the swim;
    // a gravity-hung sword would go straight through the snow.
    peter.part('hips').getWorldQuaternion(sword.quaternion)
    sword.rotateX(PI+.35).rotateZ(.19)
    peter.hand('right',peter.local(-.327,1.284-.27*crawl,.311-.211*crawl),draw,.94)
    knife.position.copy(peter.at('hips',-.19,.024,.021)).lerp(peter.grip('right'),draw)
    peter.part('hips').getWorldQuaternion(knife.quaternion)
    knife.rotateX(PI+.35).rotateZ(-.198)
    knife.quaternion.slerp(new Quaternion().setFromEuler(new Euler(.71+.80*crawl,peter.yaw-.22,-.34,'YXZ')),draw)
  }
}

function crossing(reptile: ReturnType<typeof animal>, phase: number, f: number) {
  const x = 4.97-17.55*f
  reptile.root.position.set(x,0,-.86+.18*sin(PI*f))
  reptile.root.rotation.set(0,-half,0)
  reptile.sample({phase,tick:0,stride:17.55*f/1.03,walk:1,tail:.64,turn:.21*peak(f,.11,.23,.34)})
}

// A recollection, not a trail of clues actually discovered in the snow.
// The sapling, the children, the seeds and the token all vanish together
// on “morning”; let Peter's searching hand pass through empty air.
function trailSigns(d: Direction, peter: Performer, taught: number, cut: number, drop: number, hanky: number, day: number) {
  const boy = d.actor('slightly',-.95,-.684,half)
  const curly = d.actor('curly',.278,-.54,-.37)
  const wendy = d.actor('wendyCloak',1.77,-.74,-half)
  const nick = prop(d.s,'dagger'), linen = prop(d.s,'handkerchief')
  const twig = model('What Slightly would have done', m=>{
    const wood = paint('veneer',0x744128), green = paint('satin',0x406349)
    m.tube(wood,[[-.503,0,-.58],[-.513,1.16,-.56],[-.487,1.48,-.61],[-.56,2.28,-.71]],
      [.097,.05,.047,.024],26,32)
    m.tube(wood,[[-.52,1.72,-.66],[.21,1.53,-.65],[1.21,1.26,-.77],[1.36,1.12,-.75]],
      [.037,.03,.011,.004],12,26)
    for (let i=0; i<18; ++i) {
      const start: P = [-.52+.107*i,1.72-.028*i,-.64]
      m.tube(green,[start,[start[0]+.06,start[1]+.08*sin(i),-.55],
        [start[0]+.13,start[1]+.2*sin(i),-.52]],[.004,.024,.001],7,8)
    }
  })
  d.s.live.add(twig)
  const blaze = model('Pale blaze in memory',m=>{
    const sap = paint('veneer',0xf3db96)
    m.bead(sap,[-.56,.978,-.533],[.026,.151,.053],22,11)
  })
  d.s.live.add(blaze)
  const seeds = Array.from({length:11},()=>{
    const seed = model('Curly’s seed',m=>{
      m.bead(paint('veneer',0xb68f51),[0,0,0],[.012,.019,.014],11,8)
      m.tube(paint('satin',0xe4cf87),[[0,.011,0],[.004,.028,0],[.009,.035,.007]],[.0034,.0012],6,6)
    })
    d.s.live.add(seed)
    return seed
  })
  d.block(p=>{
    const now = p>=taught && p<day
    twig.visible = now
    blaze.visible = now && p>=cut
    boy.visible = now
    curly.visible = now && p>=cut
    wendy.visible = now && p>=drop
    boy.mood.bend = .22*peak(p,taught,cut,drop)
    boy.watch(vec(-.56,.91,-.532))
    curly.pose('crouch',.51*peak(p,cut,drop,hanky))
    curly.watch(vec(.238,0,-.28))
    wendy.watch(vec(1.32,1.2,-.75))
    wendy.mood.brow = .37*ease(p,drop,hanky)
    peter.watch(p<cut ? boy : p<drop ? curly : wendy,hold(p,taught,cut,hanky,day))
  })
  d.contact(p=>{
    nick.visible = boy.visible
    if (boy.visible) {
      const stroke = ease(p,cut,drop)
      boy.hand('right',vec(-.76,.988-stroke*.31,-.493))
      holdAt(nick,boy,'right',.85+.29*stroke)
    }
    const start = curly.hand('right',curly.local(-.096,.824,.42),1,.91-.8*ease(p,cut,drop))
    seeds.forEach((seed,i)=>{
      const u = ramp(p,drop+i*.0015,drop+.021+i*.0015)
      seed.visible = curly.visible && u>0
      seed.position.copy(start).lerp(vec(.15+.183*sin(i),.014,-.11+.208*cos(i)),u*u)
      seed.rotation.set(i+u*5,0,half*u)
    })
    linen.visible = wendy.visible
    const at = vec(1.314,1.181,-.754)
    const reach = ease(p,drop,hanky)
    wendy.hand('left',at,reach*(1-ease(p,hanky,day)),.48)
    holdAt(linen,wendy,'left',.103)
    linen.position.lerp(at,reach)
    linen.rotation.z = .21*reach
  })
}

export function snow(d: Direction, set: Wood) {
  const tree = set.trees.peter
  const peter = d.actor('peter',tree.x,tree.z)
  const weapons = armed(d,peter)
  const bird = animal(d.s,'swallow')
  const croc = animal(d.s,'crocodile')
  const moon = d.cue(65,'A head framed in the tree. Search the clouds before clearing the rim.')
  const rise = d.word(65,'rose from his tree','Draw in, wriggle, and set the first toe beyond the pit.')
  const ready = d.word(65,'begirt with weapons','Ease the sword past the right-hand cheek. Clear the lower branches.')
  const trial = d.word(65,'hoped to fly','Try the air for an instant, keeping low.')
  const check = d.word(65,'fitful light','The patch of moonlight opens beneath him. He sees the shadow.')
  const cast = d.word(65,'trailing his shadow','Put out the palms; break the flight before it reaches the sleeping birds.')
  const danger = d.word(65,'disturbing birds','Touch down in two steps. The nearest swallow stirs.')
  const regret = d.cue(66,'Try to get close enough for an apology.')
  const name = d.word(66,'strange names','A name comes to his lips. The bird shoots straight up.')
  const shy = d.word(66,'difficult of approach','Put away the reaching hand and count on his own feet instead.')
  const scout = d.cue(67,'Take the weight from the heels. Stay on the softest part of the ground.')
  const uncertain = d.word(67,'what direction','He doubles back at the crossing, expecting the sign to the ship.')
  const frost = d.word(67,'light fall of snow','Lower one knee; bring the eye down level with the prints.')
  const lost = d.word(67,'obliterated','Probe with a fingertip. The mark crumbles to snow.')
  const still = d.word(67,'Nature stood still','Behind the lifted finger, the whole avenue is still.')
  const lore = d.word(67,'forest lore','His last lesson returns, acted out in a single patch of light.')
  const blaze = d.word(67,'blaze the trees','Slightly’s knife pares a mark in pale wood.')
  const seeds = d.word(67,'drop seeds','Curly opens a fist over the path.')
  const knot = d.word(67,'her handkerchief','Wendy catches the corner on a twig and lets the rest fall.')
  const day = d.word(67,'morning was needed','All three images are gone; his hand finds no sign.')
  const blind = d.word(67,'no help','Look up from the empty hand to the sky. The scales start across behind him.')
  const pass = d.cue(68,'The crocodile passes on the far side of the path, without a single knock.')
  const hush = d.word(68,'not a sound','Keep his mind on the absent children; let the enormous tail go by.')
  const back = d.word(68,'from behind','A glance back over the left shoulder. Nothing there.')
  const vow = d.cue(69,'Get his feet under him again. Make the oath very quietly.')
  const oath = d.word(69,'Hook or me','The point of the dagger rises with his chin.')
  const crawl = d.cue(70,'Fold down behind the little ridge. Hold the dagger flat.')
  const prone = d.word(70,'like a snake','Draw forward on the elbows, knees working separately.')
  const stand = d.word(70,'again erect','One knee comes under him. Up in a single movement.')
  const run = d.word(70,'darted across','Run through the light before a shadow can give him away.')
  const bright = d.word(70,'moonlight played','Check the run on the leading foot.')
  const finger = d.word(70,'one finger','Touch the lips with the pad of the index finger only.')
  const grin = d.word(70,'frightfully happy','No mistaking that grin, even with the finger there.')
  trailSigns(d,peter,lore,blaze,seeds,knot,day)
  const opening = mark(d,'Peter Pan'), next = mark(d,'The silent crossing',true)
  d.s.view(1.42,.086,0,tree.z,1.026)
  const low = (p:number)=>hold(p,crawl,prone,prone+.027,stand)
  const down = (p:number)=>hold(p,frost,lost,day,blind)
  d.block((p,phase)=>{
    const push = ease(p,moon,rise), trialFlight = hold(p,trial,check,cast,danger)
    const prowl = low(p)
    peter.route(p,[moon,tree.x,tree.z,tree.yaw,-.42],[rise,tree.x,tree.z,0,0],
      [ready,0,-4.82,0],[trial,-.062,-3.81,0],[check,-.46,-2.44,.062,.52,.63,-.128],
      [cast,-.174,-1.65,.21,.36,.29],[danger,-.01,-1.17,1.24],[regret,.229,-.87,1.21],
      [name,1.07,-.53,1.36],[shy,1.11,-.39,2.21],[scout,1.11,-.39,1.18],
      [uncertain,1.54,.488,-1.51],[frost,.215,1.028,-2.01],[lost,-.473,1.091,-2.03],
      [still,-.473,1.091,PI],[lore,-.473,1.091,PI],[day,-.473,1.091,2.63],
      [blind,-.45,1.032,1.72],[pass,-.45,1.032,1.72],[hush,-.306,1.002,1.62],
      [back,-.163,.996,2.52],[vow,-.13,1.046,2.14],[oath,-.13,1.046,1.68],
      [crawl,-.13,1.046,half],[prone,.321,1.043,half],[stand,1.351,.988,half],
      [run,1.351,.988,half],[bright,2.842,.819,half],[finger,2.972,.813,half])
    peter.mood.bend = .16*(1-push)+.13*down(p)+.19*peak(p,scout,uncertain,lost)
    peter.mood.nod = -.54*(1-push)+.42*peak(p,trial,check,danger)-.17*peak(p,vow,oath,crawl)
    peter.mood.shake = .52*peak(p,cast,danger,regret)+.61*peak(p,hush,back,vow)
    peter.mood.smile = .79*ease(p,bright,grin)
    peter.mood.brow = -.33*hold(p,scout,frost,stand,bright)
    peter.fly(trialFlight,.14)
    peter.pose('kneel',down(p))
    peter.pose('crouch',.67*peak(p,shy,scout,frost))
    if (prowl) {
      const y = mix(.73,.176,prowl)
      aboutWaist(peter,vec(peter.x,y,peter.z),half,.098*sin(phase*3.6)*prowl,1.456*prowl)
      peter.rest(prowl)
      peter.mood.nod = -.72*prowl
    }
    const soar = ease(p,name,shy)
    bird.root.visible = p<shy
    bird.root.position.set(1.65+soar*3,.014+soar*4.8,-.332-soar*3)
    bird.root.rotation.y = turn(-1.57,2.47,soar)
    bird.sample({ phase, sleep:1-ease(p,cast,danger), wings:Math.max(soar,.35*peak(p,cast,danger,regret)) })
    peter.watch(bird.root,hold(p,cast,danger,name,shy))
    peter.watch(vec(12,1.5,0),ease(p,back,oath)*(1-prowl))
    const f = d.u(p,blind,back)
    croc.root.visible = p>=blind && p<back
    crossing(croc,phase,f)
  })
  d.contact((p,phase)=>{
    const press = hold(p,frost,lost,still,lore)
    peter.hand('left',peter.local(.094,.026,.534),press,.52,.04)
    peter.hand('left',peter.local(.155,1.196,.484),peak(p,regret,name,shy),.29,.08)
    const prowl = low(p)
    if (prowl) {
      const beat = phase*3.6
      for (const side of ['L','R']) {
        const reach = .5+.5*sin(beat+(side==='L'?0:PI))
        peter.part(`thigh${side}`).rotateX(-.75*reach*prowl)
        peter.part(`calf${side}`).rotateX((.24+1.15*reach)*prowl)
      }
      peter.hand('left',vec(peter.x+1.11+.159*cos(beat),.048,peter.z-.26),prowl,.1)
    }
    weapons(ease(p,back,oath),ease(p,bright,finger),prowl)
    opening(peter.at('head',0,.329,0))
    next(peter.at('head',0,.329,0))
  })
}

function wake(d: Direction, name: string) {
  const foam = model(`The wash · ${name}`,m=>{
    const air = paint('satin',0x96c7c6), bead = paint('prism',0x97cfe2)
    radial(43,(a,i)=>{
      const f = .82+.18*sin(i*4.23), r = .027+.016*cos(i*6.67)
      m.bead(air,[.49*f*sin(a),.007,.298*f*cos(a)],[r,.007,r*.71],9,5)
      m.bead(bead,[.57*f*sin(a),.026+.023*cos(i*5),.31*f*cos(a)],.012+.009*sin(i*2.38),8,5)
    })
  })
  d.s.live.add(foam)
  return (x: number,z: number,strength: number,width: number,beat: number)=>{
    foam.visible = strength>.01
    foam.position.set(x,tide+.009,z)
    foam.scale.set(width*(1+.14*sin(beat)),strength,width*(1+.12*cos(beat)))
  }
}

export function clock(d: Direction) {
  const peter = d.actor('peter',2.972,.813,half)
  const croc = animal(d.s,'crocodile')
  const arms = armed(d,peter)
  const ripple = wake(d,'feet'), splash = wake(d,'paddles')
  const begin = d.cue(1,'Resume on the same foot and finger. This time notice what he fails to hear.')
  const ear = d.word(1,'deaf in one ear','He turns an ear to the empty road without stopping.')
  const memory = d.word(1,'When last','Recall the missing sound. Let the long shape pass through the recollection.')
  const passed = d.word(1,'crocodile pass','The jaws have gone level with his dagger. Not a single tick.')
  const discover = d.word(1,'remembered','He notices the silence only after the tail is past him.')
  const silence = d.word(1,'not been ticking','Take his finger from his mouth; try the empty interval on his fingers.')
  const dread = d.word(1,'eerie','One backward step. He has always trusted that sound.')
  const stopped = d.word(1,'clock had run down','Close the hand round an imaginary spring.')
  const idea = d.cue(2,'Look from his own fist to the place where the animal vanished.')
  const solve = d.word(2,'consider','Try the shape of the mouth before the sound.')
  const tick = d.word(2,'decided to tick','A click behind the teeth, then the second lighter contact. Maintain the half seconds.')
  const forward = d.word(2,'unmolested','The dagger goes back into his belt as the path opens.')
  const answer = d.word(2,'unforeseen result','Something at the far end of the road begins to move.')
  const hear = d.word(2,'heard the sound','The broad head turns first; follow the sound with the shoulders and tail.')
  const follow = d.word(2,'followed him','One lane, the boy leading the length of the animal.')
  const same = d.word(2,'ticking itself','He clicks without a thought for his companion. No answer from her belly.')
  const shore = d.cue(3,'Walk directly out of the trees, the same pace at the very edge of the wet sand.')
  const water = d.word(3,'encountering the water','The first heel is in the wash. Do not look down.')
  const wade = d.word(3,'new element','Keep walking until the bottom falls away.')
  const swim = d.word(3,'swam','Roll into the first long pull. Give the crocodile room in his wake.')
  const vow = d.word(3,'Hook or me','Hold the line to the brig; the oath is to himself.')
  const unconscious = d.word(3,'without knowing','The jaw still moves at exactly the same pace as before.')
  const end = d.word(3,'occurred to him','The clicks recede with the swimmer. No furtive look behind.')
  const time = d.phase(tick)
  d.follow(peter)
  d.s.view(1.15,4.28,2.976,.812,1.13)
  const travel = (p:number) => 2.972 + .715*d.u(p,begin,discover) - .287*peak(p,discover,dread,solve)
    + 1.863*d.u(p,tick,shore)+.45*ease(p,shore,water)+1.857*ease(p,water,wade)
    + 2.3*ease(p,wade,swim)+6.08*ease(p,swim,end)
  const waterline = (x:number) => ease(x,7.76,9.68)
  d.block((p,phase)=>{
    const x = travel(p), z = .813-.74*d.u(p,forward,shore)
    const lap = waterline(x), beat = (x-7.76)*4.22
    const doubt = peak(p,discover,dread,solve)
    const y = d.s.heightAt(x,z)
    if (lap>0) {
      const centre = vec(x,mix(y+.74,tide-.197,lap)+.036*lap*sin(beat),z)
      aboutWaist(peter,centre,half,.139*sin(beat)*lap,1.327*lap)
      peter.rest(lap)
    } else peter.place(x,z,half+.54*doubt,y)
    peter.stride(x-2.972,(1-lap)*(1-hold(p,discover,silence,solve,tick)))
    const sec = phase-time
    const click = sec<0 ? 0 : peak(sec%.5,0,.029,.158)*(sec%1<.5 ? 1 : .81)
    peter.mood.jaw = .316*click
    peter.mood.round = .27*hold(p,solve,tick,vow,unconscious)+.54*click
    peter.mood.nod = -.82*lap+.019*click
    peter.mood.tilt = .181*peak(p,begin,ear,memory)
    peter.mood.brow = .57*doubt-.27*peak(p,swim,vow,end)
    peter.mood.damp = ease(p,water,swim)
    peter.mood.smile = .36*peak(p,idea,tick,answer)
    peter.watch(vec(34,.77,-1),.74*(1-doubt))
    const back = d.u(p,memory,discover)
    croc.root.visible = p>=memory
    if (p<discover) {
      crossing(croc,phase,back*.52957)
    } else {
      const wheel = ease(p,answer,hear), chase = d.u(p,hear,same)
      const cx = mix(-4.324,x-4.37,chase)
      const cz = mix(-.707,z-.178,d.u(p,hear,water))
      const current = ease(cx,6.34,8.42)
      const cy = mix(d.s.heightAt(cx,cz),tide-.59,current)
      croc.root.position.set(cx,cy,cz)
      croc.root.rotation.set(0,-half+PI*wheel,0)
      croc.sample({phase,tick:0,walk:ease(p,answer,follow),stride:(cx+4.324)/1.03,
        swim:current,tail:.27+.59*wheel,turn:.57*peak(p,forward,answer,hear),pitch:-.103*wheel})
    }
    ripple(x+.086,z,ease(p,water,wade),.66+.48*lap,beat)
    splash(croc.root.position.x+1.86,croc.root.position.z,ease(croc.root.position.x,5.68,7.74),1.72,phase*3.98)
  })
  d.contact(p=>{
    const x = travel(p), swim = waterline(x), beat = (x-7.76)*4.22
    if (swim>0) swimStroke(peter,swim,beat)
    if (p>=silence && p<tick) {
      const fist = ease(p,silence,stopped)
      peter.hand('left',peter.local(.227,1.52,.292),hold(p,silence,dread,solve,tick),fist,.35*fist)
    }
    arms(1-ease(p,tick,forward),1-ease(p,passed,silence))
  })
}

function swimStroke(a: Performer, effort: number, beat: number) {
  // The mouth, not the pivot, has to clear each little wave.
  a.pivot.position.y += effort*(tide+.088+.027*cos(2*beat)-a.at('lips').y)
  for (const side of ['L','R']) {
    const sign = side==='L' ? 1 : -1
    const f = beat + (sign<0 ? PI : 0)
    a.part(`thigh${side}`).rotateX(.214*effort*sin(f))
    a.part(`calf${side}`).rotateX(effort*(.212+.17*sin(f-.68)))
    a.part(`foot${side}`).rotateX(.57*effort)
    const stroke = vec(.309*cos(f),.231*sin(f)-.018,-sign*(.077+.042*sin(f+.42)))
    a.hand(sign>0 ? 'left' : 'right',a.at(`arm${side}`).add(stroke),effort,.117,.031,vec(-1,0,0))
  }
}
