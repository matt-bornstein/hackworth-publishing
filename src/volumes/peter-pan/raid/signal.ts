import { Quaternion } from 'three'
import { ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { prop } from '../props'
import { atTree, line, station, waiting } from './company'
import { drum, dx, dz, skinHeight } from './instruments'
import { cos, half, holdAt, home, mark, PI, sin, type Wood } from './marks'

export function silence(d: Direction, wood: Wood) {
  const hooks = d.cue(d.start,'Hold the men on the perimeter. No one can tell what their captain thinks.')
  const air = d.word(9,'breathing heavily','Smee takes three very bad breaths through his nose.')
  const wipe = d.word(9,'wiping their cutlasses','Draw the rag down a flat. Smee cleans the glass of his spectacles instead.')
  const close = d.word(9,'gathered','Four dirty blades drop as the men close the circle.')
  const hook = d.word(9,'his hook','The claw turns outward. The nearest man takes a pace back.')
  const eyes = d.word(9,'squinted','Look up through narrowed lids. Wait for a sign of approval.')
  const still = d.word(9,'aloof','None. Hook turns his back on them.')
  const bees = d.cue(10,'His gaze passes over the scattered weapons without a pause.')
  const see = d.word(10,'the honey','He looks past the cottage to Peter’s shaft.')
  const thought = d.word(10,'chiefly Pan','An image of the small, impossibly assured boy starts out of the dark.')
  const size = d.cue(11,'Measure the head-height of the absent boy against his own shoulder.')
  const loss = d.word(11,'arm to the crocodile','Instinctively take the ferrule in the surviving hand.')
  const fear = d.word(11,'insecurity','Look behind him, listening for the telltale clock.')
  const snap = d.word(11,'frenzy','At a familiar flash of teeth, his fist closes; his face changes colour.')
  const no = d.word(11,'not his courage','The boy plants his feet on the mushroom and admires the view.')
  const laugh = d.word(11,'cockiness','He throws back his head without so much as looking at Hook.')
  const twitch = d.word(12,'iron claw twitch','A contraction in the elbow, then another, briefer one in the wrist.')
  const night = d.word(12,'like an insect','He cannot shake the image loose.')
  const cage = d.word(12,'cage','The captain’s shoulders hunch in on him. The boy flits straight over them.')
  const vanish = d.word(12,'sparrow','Let him fall out of sight behind the sod roof.')
  const search = d.cue(13,'One look down the child-sized holes makes the real difficulty apparent.')
  const consider = d.word(13,'dogs down','Turn his gaze on the men instead. Each tries to make himself broader.')
  const choose = d.word(13,'thinnest ones','Sight along Noodler’s jacket. He tries to hide behind Bill.')
  const wriggle = d.word(13,'wriggled','One man draws in his elbows, one guards his head, one sidles out.')
  const pole = d.word(13,'poles','The whole company looks up at the trees. Smee sinks onto the drum.')
  home(d,.042)
  const captain = d.actor('hook',-.51,2.66,.16)
  const boy = d.actor('peter',2.85,.55)
  const { stick } = drum(d)
  const hands = line.map((id,i)=>{
    const x = [-3.72,1.58,-2.69,-.67,2.83,4.12][i], z = [2.15,3.73,4.18,5.03,4.18,2.24][i]
    const a = d.actor(id,x,z,[-.51,2.66])
    const sword = prop(d.s,'cutlass'), rag = prop(d.s,'handkerchief')
    rag.name = `Salt cloth · ${id}`
    return { x,z,a,id,sword,rag }
  })
  const posts = waiting(d,wood)
  d.guide(captain)
  const change = mark(d,'The narrowest shoulders',true)
  d.s.view(.01,6.29,-.54,2.73,1.41)
  d.block((p,t)=>{
    const twitching = peak(p,twitch-.025,twitch,twitch+.067)+.73*peak(p,twitch+.053,twitch+.086,twitch+.13)
    captain.route(p,[hooks,-.51,2.66,.16],[eyes,-.51,2.66,.38],[still,-.51,2.66,-2.89],
      [bees,-1.05,2.24,-2.71],[see,-2.16,1.55,[0,-5.95]],[size,-2.13,1.83,1.64],
      [fear,-1.92,2.21,.65],[snap,-1.05,2.46,1.98],[laugh,-.547,2.59,1.79],
      [night,-.547,2.59,1.79],[cage,-.76,3.084,.917],[vanish,-.76,3.084,PI],
      [search,-.76,3.084,-.4],[consider,-.65,3.06,1.145],[choose,-.38,3.12,1.27],[pole,-.38,3.12,1.48])
    captain.mood.flush = .86*hold(p,fear,snap,night,search)
    captain.mood.brow = -.64*peak(p,fear,snap,search)
    captain.mood.bend = .29*peak(p,night,cage,search)
    captain.mood.twist = -.217*twitching
    captain.mood.shake = -.32*peak(p,loss,fear,snap)
    captain.mood.pupil = 2.9-1.16*peak(p,fear,laugh,night)
    captain.watch(p<eyes ? hands[3].a : p<thought ? vec(0,1,-5.95) : p<vanish ? boy : hands[4].a)
    boy.visible = p>=thought && p<vanish
    const launch = ease(p,night,vanish)
    boy.place(2.85-launch*3.22,.55-.91*launch,-1.33,.48+2.9*launch,.49*launch,-.37*launch)
    boy.fly(launch,.63)
    boy.pose('yearn',.49*peak(p,snap,no,laugh))
    boy.mood.smile = .91*ease(p,no,laugh)
    boy.mood.nod = -.54*peak(p,no,laugh,twitch)
    boy.mood.jaw = .43*peak(p,no,laugh,twitch)
    for (const [i,{a,x,z,id}] of hands.entries()) {
      const closeIn = hold(p,wipe+.01*i,close+.01*i,hook,eyes+.016*i)
      const recoil = peak(p,choose+.015*i,wriggle+i*.012,pole)
      const hide = id==='noodler' ? ease(p,choose,pole) : 0
      const sit = id==='smee' ? ease(p,wriggle,pole) : 0
      a.place(mix(x-.21*closeIn*x+.24*recoil-2.53*hide,dx,sit),
        mix(z+.22*closeIn*(3-z)+.36*recoil+.6*hide,dz,sit),[captain.x,captain.z])
      a.stride(.67*(closeIn+sit)+hide*2.61,Math.max(sin(PI*closeIn),sin(PI*hide),sin(PI*sit)))
      a.pose('sit',sit)
      a.pose('brace',i===4 ? .76*hide : .28*recoil)
      a.mood.lean = (i%2 ? -.19 : .13)*recoil
      a.mood.bend = (.21+.073*cos((t+i)*4.68))*hold(p,hooks,air,wipe,close)
      a.mood.damp = .73
      a.mood.nod = .12*recoil
      a.mood.lids = .36*peak(p,hook,eyes,still)
      a.watch(captain)
    }
    for (const [i,a] of Object.values(posts).entries()) {
      a.pose('kneel',ease(p,consider+.03*i,pole))
      a.watch(p<choose ? captain : vec(a.x,.22,a.z))
    }
    change(hands[4].a.local(0,1.85,0))
  })
  d.contact(p=>{
    const flick = peak(p,twitch-.025,twitch,twitch+.067)+.71*peak(p,twitch+.053,twitch+.086,twitch+.13)
    const level = peak(p,thought,size,loss)
    captain.hand('right',captain.local(-.38-.117*flick,1.12+.27*flick,.36+.11*flick),
      hold(p,close,hook,cage,vanish)+flick)
    captain.part('handR').rotateX(-.62*flick)
    captain.hand('left',captain.local(.31,1.24,.37),level,.23,.05,vec(0,-1,0))
    captain.hand('left',captain.at('handR',0,.035,-.021),peak(p,size,loss,fear),.66)
    for (const [i,{a,sword,rag,id}] of hands.entries()) {
      const u = ramp(p,wipe+i*.013,close+i*.013)
      const scrub = hold(u,0,.12,.845,1)
      const sit = id==='smee' ? ease(p,wriggle,pole) : 0
      a.hand('right',a.local(-.19,1.06,.372),1,.93)
      holdAt(sword,a,'right',1.15,-1.22*scrub-.56)
      sword.visible = sit<.12
      const touch = id==='smee' ? a.at('eyeL',-.028*sin(u*PI*4),.013,.046) :
        point(sword,0,.153+.313*u,.012)
      a.hand('left',touch,scrub,.77)
      holdAt(rag,a,'left',-.19,.26)
      rag.visible = p<eyes
      if (id==='smee') {
        stick.position.set(dx-.37,.034,dz).lerp(a.grip('right'),sit)
        stick.rotation.set(half,a.yaw*sit,-.28*sit,'YXZ')
      }
    }
  })
}

export function falseSignal(d: Direction, wood: Wood) {
  const sit = d.cue(18,'Smee has made himself a seat of the very thing the boys are listening for.')
  const oath = d.word(18,'never hear','His lips move; Hook hears no more of it than the children below.')
  const quiet = d.word(18,'strict silence','Let the nearest pirate suppress a cough against his own fist.')
  const order = d.word(18,'signed him','The iron indicates the skin and then the stick. No word from Hook.')
  const wonder = d.word(18,'slowly','Look from the beater to the captain, back to the beater.')
  const rise = d.word(18,'understanding','Stand up carefully so the drum makes no answering noise.')
  const admiration = d.word(18,'admired Hook','Swing behind the drum. Kneel, arm suspended.')
  const twice = d.cue(19,'Take the first upbeat from the wrist.')
  const one = d.word(19,'beat','First blow, just off centre; let the felt rebound clear.')
  const two = d.word(19,'instrument','Second blow, lighter and a little closer to the rim.')
  const rest = d.word(19,'stopped','Hold the beater up. The skin has stopped moving.')
  const listen = d.word(19,'listen','Cup his left ear and tip his head toward the nearest hole.')
  const hear = d.cue(20,'Below, Peter recognises the sound. Several faces brighten independently.')
  const won = d.word(20,'victory','Smee meets Hook’s glance; Bill puts a warning finger up.')
  const cheer = d.word(21,'a cheer','Faces turn as the cheer runs round the ring of trees.')
  const goodbye = d.word(21,'good-byes','A puzzled look; Smee almost spoils it with a question.')
  const coming = d.word(21,'come up the trees','A headlong look from the hollow to the hands that will catch them.')
  const rub = d.word(21,'rubbed their hands','Put down the stick. The two palms begin working together.')
  const lineUp = d.word(21,'gave his orders','Hook crosses to Wendy’s tree, indicating each mouth in passing.')
  const string = d.word(21,'one man','Square each waiting man to his own opening.')
  const stations = d.word(21,'line two yards','Close the line at two-yard intervals, with the first place vacant for Cecco.')
  home(d,.04)
  const { skin,stick } = drum(d)
  const smee = d.actor('smee',dx,dz,-.86)
  const hook = d.actor('hook',-.38,3.12,1.48)
  const men = line.map((id,i)=>id==='smee' ? smee : d.actor(id,...station(i),[dx,dz]))
  const pickets = waiting(d,wood)
  const attention = mark(d,'The false signal',true)
  d.guide(smee)
  d.s.view(.16,6.49,.79,2.32,1.18)
  const impact = (p:number) => peak(p,one-.051,one,one+.046)+peak(p,two-.059,two,two+.055)
  d.block((p,time)=>{
    const getUp = ease(p,wonder,rise)
    const listenIn = peak(p,rest,listen,won)
    skin.position.y = skinHeight-.005*impact(p)
    smee.route(p,[sit,dx,dz,-.86],[rise,dx,dz,-.86],
      [mix(rise,admiration,.51),dx-.456,dz-.16,-2.34],[admiration,dx,dz-.426,0],
      [coming,dx,dz-.426,0],[rub,dx-.111,dz-.41,-.14],
      [lineUp,dx-.49,dz+.48,-half],[stations,...station(1),-.52])
    smee.pose('sit',1-getUp)
    smee.pose('kneel',hold(p,rise,admiration,rub,lineUp))
    smee.mood.bend = .08*listenIn+.16*impact(p)
    smee.mood.tilt = -.18*peak(p,oath,quiet,order)+.21*peak(p,order,wonder,rise)+.38*listenIn
    smee.mood.smile = .43*peak(p,rise,admiration,one)+.71*hold(p,listen,hear,cheer,goodbye)
    smee.mood.brow = .63*peak(p,quiet,order,rise)+.74*peak(p,cheer,goodbye,coming)
    smee.watch(p<quiet ? vec(dx,.45,dz+.35) : p<wonder || p>=won ? hook : skin,.78)
    hook.route(p,[sit,-.38,3.12,1.48],[order,-.16,2.97,1.94],[cheer,-.16,2.97,1.94],
      [coming,-.65,3.31,1.37],[lineUp,-1.69,4.53,-.61],[stations,-3.77,6.53,1.16])
    hook.watch(p<lineUp ? smee : vec(-3.1,1.3,7.85))
    hook.mood.nod = .183*peak(p,quiet,order,wonder)
    hook.mood.smile = .26*ease(p,won,cheer)
    for (const [i,a] of men.entries()) {
      if (a===smee) continue
      const [x,z] = station(i)
      const [tx,tz,yaw] = i===0 ? atTree(wood,'curly') : [x,z,i===5 ? -1.02 : -.52]
      const offset = i===0 ? .93 : i===2 ? -.78 : i===3 ? 1.04 : i===4 ? .81 : -.19
      const f = ease(p,lineUp+i*.006,stations)
      a.place(mix(x,tx,f),mix(z+offset,tz,f),f>.79 ? yaw : [dx,dz])
      a.stride(f*Math.hypot(x-tx,z+offset-tz),sin(PI*f))
      a.watch(p<cheer ? smee : p<coming ? hook : vec(tx,1,tz+.26))
      a.mood.brow = .57*peak(p,cheer,goodbye+.01*i,coming)
      a.mood.smile = .42*ease(p,hear+.03*i,won)
    }
    for (const [i,a] of Object.values(pickets).entries()) {
      const getReady = ease(p,coming+.009*i,string)
      a.pose('kneel',1-getReady)
      a.pose('brace',.47*getReady)
      a.mood.tilt = .28*peak(p,hear,cheer,coming)
      a.mood.bend = .096*sin(time*.86+i)*peak(p,cheer,goodbye,rub)
      a.watch(hook,hold(p,hear,won,lineUp,string))
    }
  })
  d.contact((p,time)=>{
    const strike = impact(p)
    const sign = peak(p,quiet,order,wonder)
    hook.hand('right',hook.local(-.079,1.13,.577),sign)
    hook.part('handR').rotateX(.52*sign)
    men[2].hand('left',men[2].at('lips',0,0,.039),peak(p,oath,quiet,order),.88)
    men[3].hand('right',men[3].at('lips',-.021,-.051,.038),peak(p,hear,won,cheer),.83,.04)
    attention(p<rub ? point(skin,0,.23,0) : vec(smee.x,1.86,smee.z))
    const poised = hold(p,rise,admiration,rest,listen)
    const wind = peak(p,admiration,twice,one)
    const centre = vec(dx-.037-.038*ease(p,one+.04,two-.035),
      skin.position.y+.033+.262*(1-strike)+.11*wind,dz+.02)
    const shaft = vec(.081,-.224,.184).normalize()
    const start = centre.clone().addScaledVector(shaft,-.313)
    const lower = ease(p,goodbye,rub)
    const hand = smee.local(-.206,.744,.342).lerp(start,poised).lerp(vec(dx-.37,.034,dz),lower)
    smee.hand('right',hand,1,.91)
    const drop = ease(p,rub-.047,rub)
    stick.position.copy(smee.grip('right')).lerp(vec(dx-.37,.034,dz),drop)
    stick.rotation.set(half,smee.yaw*(1-drop),-.287*(1-drop),'YXZ')
    if (poised) stick.quaternion.slerp(
      new Quaternion().setFromUnitVectors(vec(0,1,0),centre.sub(stick.position).normalize()),poised)
    smee.hand('left',smee.at('head',.122,.019,-.04),peak(p,rest,listen,won),.29)
    for (const [i,a] of men.entries()) {
      const rubHands = hold(p,coming+.009*i,rub+.006*i,lineUp-.014,lineUp+.012*i)
      const slide = .061*sin(time*17+i)
      for (const side of ['left','right'] as const) {
        const sign = side==='left' ? 1 : -1
        a.hand(side,a.local(sign*.023,1.15+sign*slide,.293),rubHands,.18)
      }
    }
  })
}
