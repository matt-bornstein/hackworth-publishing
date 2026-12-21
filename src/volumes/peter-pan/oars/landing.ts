import { MathUtils } from 'three'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction } from '../direction'
import { seaLevel } from '../lagoon'
import { prop } from '../props'
import { boarding } from './boarding'
import { aboard, darkLamp, float, hands, listeners, seat, shoes } from './company'
import { cords, cut } from './cords'
import { droplets, east, mark, west, type Lagoon } from './waterline'

const { PI, sin, cos, exp, max }=Math
const tau=2*PI

export function landing(d: Direction,set: Lagoon) {
  const {boat,smee,starkey,lantern}=hands(d)
  const lily=d.actor('lily',0,0)
  const bound=cords(d)
  const impact=set.splash(), kick=boat.oars.map(()=>set.splash())
  const wake=set.wake()
  const drips=boat.oars.map((_,i)=>droplets(d,'The trailing edge of an oar',27,181+i))
  // The hull stays in the deep gully. A feathered blade can reach the
  // shallows on the return stroke; release that ground when it swings aft.
  const blades=boat.oars.map(()=>{
    d.s.block(0,0,0,0)
    return d.s.walls.at(-1)!
  })
  const first=mark(d,'Tiger Lily',false)
  const second=mark(d,'Over the stem',true)
  d.s.view(-6.63,5.83,-7.21,-.05,.59)

  d.cue(17,'The faint movement becomes two vanishing oar blades, then a heavy boat.')
  const near=d.word(17,'dinghy','Run on with the hands still down. Each lock is wrapped against the squeak.')
  const count=d.word(17,'three figures','Starkey looks back, Smee does not; the third figure rides the pitching bow.')
  const captive=d.word(17,'Tiger Lily','Show her the rock before the rowers see it.')
  const tied=d.word(17,'were tied','Her hands turn together. She tests the give once, with the eyes only.')
  const left=d.word(17,'left on the rock','Settle her heels against the boards.')
  const water=d.word(17,'no path through water','One look down into the blank beyond the gunwale.')
  const calm=d.word(17,'impassive','The chin lifts level with the next thwart. No appeal to either man.')
  const daughter=d.word(17,'chief’s daughter','Look straight ahead. A different night rises out of the water.')
  const climb=d.word(18,'boarding','The ladder of the Roger. She hauls herself up against the hull.')
  const knife=d.word(18,'knife','Both hands on the ladder; catch the light along the blade in her teeth.')
  const watch=d.word(18,'No watch','A quick look under each end of the quarter rail. No one on watch.')
  const boast=d.word(18,'boast','The ropes go taut in the wind. The men resume pulling.')
  const night=d.word(18,'night','The high side drops away. Three figures in a small boat again.')
  const gloom=d.word(19,'gloom','Commit both backs to the stroke in the dark.')
  const blind=d.word(19,'did not see','Take one more pull than they have room for.')
  const crash=d.word(19,'crashed','The stem meets slate; roll the load forward, stop the hands, let the stern come round.')
  const luff=d.word(20,'Luff','Smee’s glasses are all but in his lap. His order comes too late.')
  const here=d.word(20,'here’s the rock','The sweeps slide aft. Starkey gets to his feet first.')
  const now=d.word(20,'Now, then','Step across the thwart, Smee to port, Starkey to starboard.')
  const hoist=d.word(20,'hoist','Draw level with the captive, a hand to each sleeve.')
  const leave=d.word(20,'leave her here','Set feet on the bow seat and feel the bow go down.')
  const load=d.word(21,'work','Take up the weight before moving it.')
  const force=d.word(21,'moment','The boat kicks back free as all three leave it together.')
  const land=d.word(21,'land','Two boots down, then hers. Make the change of ground visible in the knees.')
  const ashore=d.word(21,'on the rock','Her ankles are still together as the men let go.')
  const proud=d.word(21,'too proud','Straighten of her own accord. Do not look at the place where she landed.')
  const memory=boarding(d,climb,knife,watch,boast,night)
  const stop=d.phase(crash)

  // The tide is against them. A loaded catch, a carry, a long interval
  // with the blades feathered while the boarding comes back to her.
  const pulls=[
    [17,near,.42],[count,captive,.52],[tied,left,.55],[17.49,17.61,.67],
    [water,calm,.45],[calm,daughter,.41],[boast,18.65,.56],[18.74,night,.57],
    [gloom,19.45,.64],[19.46,crash,.85],
  ].map(([a,b,distance])=>[d.phase(a),d.phase(b),distance])
  const travel=(t:number)=>{
    let phase=1.5*PI, x=-5, speed=0
    for(const [a,b,distance] of pulls) {
      const u=ramp(t,a,b)
      phase+=tau*u
      x-=distance*(1-.34*u-.66*ease(u,.13,.92))
      speed+=.63*hold(t,a,a+.94,b,b+1.01)
    }
    x-=.51*(1-ramp(t,stop-1.16,stop))
    return {phase,x,speed}
  }

  d.block((p,t)=>{
    const {phase,x,speed}=travel(t)
    const dt=max(0,t-stop), rebound=exp(-1.38*dt)*sin(7.4*dt)
    const recoil=.31*peak(dt,0,.53,2.59), weight=d.u(p,now,leave)*(1-d.u(p,load,force))
    const spring=peak(p,load,force,land)
    const strain=1-ease(t,stop+.31,stop+1.96)
    // The high nose overhangs the water. Its submerged rake hits the
    // ledge at x=-3.064; ease it back as three bodies depress the bow.
    float(boat,t,seaLevel(d.v,p)-.063*weight+.049*spring,
      x-recoil-.04*ease(dt,.25,2)-.15*weight-.21*spring,
      -.55*(1-d.u(p,17,crash))+.093*rebound,
      -.135*rebound+.055*weight-.047*spring,
      .214*rebound+.026*cos(phase)*strain,-.086*rebound)
    boat.row(phase,strain)
    const prow=point(boat.bow)
    wake(prow.x-.39,prow.z,east,(1-ease(dt,0,1.94))*(.28+speed),2.53)
    impact(-3.064,0,(t-stop)/1.87,1.56)
    boat.oars.forEach((o,i)=>{
      const blade=point(o.blade), strike=MathUtils.euclideanModulo(phase,tau)
      const base=point(o.blade,-.59), tip=point(o.blade,.12), wall=blades[i]
      wall[0]=Math.min(base.x,tip.x)-.091
      wall[1]=Math.max(base.x,tip.x)+.091
      wall[2]=Math.min(base.z,tip.z)-.091
      wall[3]=Math.max(base.z,tip.z)+.091
      kick[i](blade.x,blade.z,strike/1.98,.45*strain)
      drips[i](blade,(strike-PI)/2.64,.059,.14,.21,.22)
    })

    const off=d.u(p,load,ashore), feet=d.u(p,force,ashore)
    const stand=d.u(p,hoist,load)
    const flung=peak(dt,.01,.29,1.2)
    // Take each place in the moving frame. The last part of the hoist
    // interpolates *out* of that frame to world marks on the slate.
    for(const [i,a] of [smee,starkey].entries()) {
      const s=i?1:-1
      const rise=d.u(p,i?luff:here,i?here:now+.108)
      const walk=d.u(p,i?here:now,leave)
      const at=i?.52:-.51
      const z=mix(at-.17*rise,1.55+.059*s,walk)
      const climbOver=mix(.045,.36,ease(walk,.78,.94))
      const y=mix(seat(a),climbOver,rise)+.319*peak(z,.14,.49,.82)*walk
      aboard(a,boat,mix(.045*s,.317*s,walk),y,z,turn(west,i?.03:PI,rise))
      if(off>0) {
        const x=i?-2.11:-1.84, z=i?-.42:.64
        const landY=set.ground(x,z)
        a.place(mix(a.x,x,off),mix(a.z,z,off),turn(a.yaw,i?.77:2.89,feet),
          mix(a.y,landY,off)+.304*sin(PI*off))
      }
      a.pose('sit',1-rise)
      a.stride(walk*(1.55-at)+off*1.45,hold(walk,0,.1,.91,1)+sin(PI*off))
      a.pose('brace',.61*peak(p,force,land,ashore))
      a.mood.bend=strain*(.128+.31*cos(phase))-.41*flung+.25*weight
      a.mood.lean=s*(.03*sin(phase)*strain+.34*rebound)
      a.mood.nod=.21*flung+.22*peak(p,luff,here,now)
      a.mood.brow=-.49*peak(p,blind,crash,here)-.39*weight
      a.mood.lids=.82*flung
      a.mood.jaw=i?.62*flung:0
      a.mood.damp+=.35*ease(p,crash,luff)
      a.mood.twist=i?.51*peak(p,count,captive,tied):-.33*peak(p,luff,here,now)
      if (p>=now) a.watch(lily)
      else if (p>=crash) a.watch(i?smee:starkey)
      else a.watch(i?lily:smee,.49*peak(p,count,captive,tied))
    }
    aboard(lily,boat,0,mix(seat(lily),.36,stand),1.47,turn(west,-2.21,stand))
    if(off>0) lily.place(mix(lily.x,-1.66,off),mix(lily.z,.06,off),-2.21,
      mix(lily.y,set.ground(-1.66,.06),off)+.37*sin(PI*off))
    lily.pose('sit',1-stand)
    lily.pose('brace',.35*peak(p,land,ashore,proud))
    lily.mood.twist=-.39*hold(p,count,captive,left,water)
    lily.mood.nod=.15*peak(p,captive,tied,left)+.24*peak(p,left,water,calm)
      -.13*ease(p,ashore,proud)
    lily.mood.bend=-.36*flung-.11*spring
    lily.mood.lean=.12*rebound
    lily.mood.damp=.64
    lily.mood.lids=.71*flung+.29*peak(p,calm,daughter,climb)
    lily.mood.brow=-.31*d.u(p,calm,daughter)
    lily.mood.smile=0
    lily.watch(p<left ? vec(-4,.14,2.19) : vec(-7,-.38,-1.88),1-d.u(p,water,calm))
  })
  d.contact((p,t)=>{
    const {phase}=travel(t)
    const seize=hold(p,hoist,leave,land,ashore)
    const grip=1-ease(t,stop+.16,stop+.53)
    const stand=d.u(p,hoist,load)
    bound(lily,1-stand)
    for(const [i,a] of [smee,starkey].entries()) {
      const o=boat.oars[i]
      if(p<(i?luff:here)) shoes(a,.151,.421,.045-seat(a))
      const pull=.82+.14*sin(phase)
      a.hand('left',point(o.left),grip,pull,pull,vec(0,-1,0))
      a.hand('right',point(o.right),grip,pull,pull,vec(0,-1,0))
      if (seize>0) {
        a.hand(i?'left':'right',lily.at(i?'armR':'armL'),seize,.86)
        a.hand(i?'right':'left',lily.at(i?'elbowR':'elbowL'),seize,.69)
      }
    }
    darkLamp(boat,lantern,t)
    first.copy(lily.eye).lerp(memory.eye,hold(p,18,climb,boast,night))
    second.copy(lily.eye)
  })
}

export function imitation(d: Direction,set: Lagoon) {
  const {boat,smee,starkey,lantern}=hands(d)
  const {peter,wendy}=listeners(d,set)
  const lily=d.actor('lily',-1.66,.06,-2.21)
  const bound=cords(d)
  const knife=prop(d.s,'dagger')
  knife.name='Smee · the cut through the cords'
  const escape=set.splash(), wash=set.wake()
  d.s.view(1.74,6.55,.91,.32,.37)
  d.guide(peter)
  const attention=mark(d,'The cut in the cords',true)

  d.cue(22,'Put the two heads just below the lip of the rock, one trying to see, one trying not to.')
  const two=d.word(22,'bobbing','One comes up on the other’s backwash.')
  const hurt=d.word(22,'crying','Salt across Wendy’s cheek. Duck the chin and blink the next tear off.')
  const past=d.word(22,'forgotten','Peter blinks it all away; the anger has quite another cause.')
  const odds=d.word(22,'two against one','Count them off with the fingers, the two and the one.')
  const save=d.word(22,'save her','One eye comes up a little higher. Take a bearing over the stone.')
  const easy=d.word(22,'wait until','He almost lets the two go. A much better idea.')
  const copy=d.word(23,'imitated','Copy the captain’s posture too; weight back, fingers crooked, brow heavy.')
  const hail=d.word(24,'Ahoy','Throw the sound over the rock and duck.')
  const surprise=d.word(25,'captain','Meet one another’s stare, forehead to forehead over the prisoner.')
  const sea=d.word(26,'swimming','Starkey shades his eyes and searches the wrong stretch of water.')
  const vain=d.word(26,'in vain','Keep turning. Tiger Lily’s eyes follow the sound, not the men.')
  const putting=d.word(27,'putting','Smee indicates the prisoner to a captain he cannot see.')
  const free=d.word(28,'Set her free','The order makes Smee release the cloth before he can think.')
  const shock=d.word(29,'Free','The word sticks; he snatches his open hand back.')
  const bonds=d.word(30,'cut her bonds','Peter cuts across his wrist with one emphatic finger.')
  const but=d.word(31,'But','Hold the breath. Starkey pulls at the other man’s cuff.')
  const now=d.word(32,'At once','Enough. Even Wendy jumps at this voice.')
  const hook=d.word(32,'my hook','One crooked finger, just clear of the water. Drop it out of sight.')
  const queer=d.word(33,'queer','Smee gasps. Tiger Lily already knows which gap to use.')
  const order=d.word(34,'orders','Starkey steps back with his boots wide on the slippery stone.')
  const yes=d.word(35,'Ay, ay','Smee has the end clear of the sleeve and a knife in the other hand.')
  const slice=d.word(35,'cut','Draw the steel across the free end. The two wrists move apart.')
  const release=d.word(35,'cords','Let the loosened cords fall; the fingers are already parting.')
  const bolt=d.word(35,'At once','Down, not away. She is under their hands.')
  const eel=d.word(35,'eel','Put the head through the gap, the hands back along the seams.')
  const through=d.word(35,'between','Starkey can only watch her pass between his knees.')
  const legs=d.word(35,'legs','Clear the heels. Leave Smee with a useless knife in mid air.')
  const water=d.word(35,'water','A low white crest races aft, empty water where she went in.')
  d.block((p,t)=>{
    const weep=hold(p,two,hurt,odds,easy), idea=peak(p,easy,23,copy)
    const call=hold(p,easy,copy,hook,queer)
    const answer=peak(p,copy,hail,surprise)+peak(p,putting,free,shock)+peak(p,but,now,hook)
    const alarm=peak(p,hail,surprise,sea)
    const search=hold(p,surprise,sea,vain,putting)
    const jump=peak(p,but,now,hook)
    peter.pivot.position.y+=.11*answer-.12*alarm+.029*cos(2.39*t)*weep
    peter.mood.smile=.69*idea-.18*call+.61*ease(p,through,water)
    peter.mood.brow=-.74*hold(p,past,odds,hook,queer)
    peter.mood.nod=-.24*call-.19*answer
    peter.mood.lids=.56*peak(p,hurt,past,odds)
    peter.mood.twist=-.33*hold(p,two,odds,save,easy)
    peter.watch(p<odds?wendy:lily)
    wendy.pivot.position.y+=.045*sin(t*1.9)*weep-.135*jump
    wendy.mood.tears=weep
    wendy.mood.grief=.84*weep
    wendy.mood.lids=.77*peak(p,two,hurt,past)+.73*jump
    wendy.mood.brow=.76*alarm
    wendy.mood.smile=.68*ease(p,release,water)
    wendy.watch(p<odds?lily:peter)

    const loosen=ease(p,queer,order)
    const kneel=hold(p,order,yes,bolt,through)
    const lose=peak(p,putting,free,shock)
    smee.place(-1.84-.21*loosen,.64-.094*loosen,2.89+.87*search-.51*loosen)
    smee.pose('kneel',kneel)
    smee.mood.brow=.74*alarm+.5*lose-.41*kneel
    smee.mood.tilt=.26*peak(p,now,queer,order)
    smee.mood.bend=.23*alarm-.31*peak(p,free,shock,bonds)+.16*kneel
    smee.watch(p<surprise?lily:p<putting?starkey:p<queer?vec(-8,.11,3.9):lily)
    starkey.place(-2.11-.08*loosen,-.42+.119*loosen,.77-1.71*search+.18*loosen)
    starkey.mood.bend=.21*alarm+.42*ease(p,bolt,through)
    starkey.mood.lids=.44*search
    starkey.mood.jaw=.45*ease(p,eel,water)
    starkey.mood.lean=.087*loosen
    starkey.watch(p>=bolt?lily:search?vec(-7,-.34,3*cos(1.71*t)):smee)

    const fold=ease(p,bolt,eel), slide=ease(p,eel,water)
    const plunge=ease(p,legs-.061,36)
    const pitch=1.46*fold+.81*plunge, yaw=-2.21
    const travel=3.02*slide-.662*fold
    if(fold>0) {
      lily.place(-1.66+travel*sin(yaw),.06+travel*cos(yaw),yaw,
        -.024+.135*fold+.061*sin(PI*fold)-.805*plunge,pitch,.072*sin(PI*slide))
      lily.rest(fold)
    }
    lily.watch(vec(3.41,-.17,.71),hold(p,copy,free,now,queer))
    lily.mood.nod=-.16+.4*ease(p,hook,order)-.28*fold
    lily.mood.tilt=.072*alarm
    lily.mood.brow=-.23*call
    lily.mood.smile=.14*ease(p,slice,bolt)
    lily.mood.damp=.64+.36*plunge
    lily.visible=plunge<.997
    escape(-3.48,-1.29,(t-d.phase(legs))/.999,.94)
    wash(-3.33-slide*.87,-1.54,yaw,peak(p,through,legs,36),1.14)
  })
  d.contact((p,t)=>{
    const hookPose=hold(p,easy,copy,hook,queer)
    const number=peak(p,past,odds,save)
    peter.hand('left',peter.local(.23,1.76,.32),number,.14,.06)
    peter.hand('right',peter.local(-.21,1.74,.33),max(hookPose,number),.97,.15+.77*hookPose)
    peter.hand('left',peter.at('handR'),peak(p,shock,bonds,but),.76,.01)
    wendy.hand('right',wendy.at('eyeL',0,-.014,.044),peak(p,two,hurt,past),.12)
    const spread=hold(p,queer,order,legs,36)
    shoes(starkey,.11+.235*spread,.018)
    const at=bound(lily,0,ease(p,slice,release))
    const explicit=hold(p,vain,putting,putting+.08,free)
    smee.hand('left',lily.at('armL'),explicit,.39)
    starkey.hand('right',starkey.at('eyeR',0,.066,.105),peak(p,surprise,sea,vain),.08)
    starkey.hand('left',smee.at('elbowL'),peak(p,bonds,but,now),.69)
    const draw=hold(p,order,yes,release,bolt)
    const {grip,axis}=cut(smee,at,draw,ease(p,yes,slice)*.5+.5*ease(p,slice,release))
    const belt=smee.at('waist',-.23,.033,.072)
    knife.position.copy(belt).lerp(grip,draw)
    knife.quaternion.setFromUnitVectors(vec(0,1,0),vec(0,-.8,.41).lerp(axis,draw).normalize())
    const arms=ease(p,bolt,eel)
    for(const k of [-1,1]) lily.hand(k<0?'right':'left',lily.local(.168*k,.836,0),arms,.06)
    darkLamp(boat,lantern,t)
    attention.copy(lily.eye).lerp(vec(-3.54,-.25,-1.31),ease(p,legs,water))
  })
}
