import { Quaternion } from 'three'
import { aim, type Duet, path } from './direction'
import type { Pair } from './light'
import { at, ease, hold, mix, peak, ramp } from './phrasing'
import { vec } from './players'
import { rapier } from './props'
import { chamber, dock, dropBrand, seatedBrand, sockets } from './recess'
import { vibration, work } from './work'

const { sin, cos, PI, max } = Math

// A guard at the hip and a point one metre beyond the hand. A draw
// travels down the scabbard's own axis before the wrist is free to turn.
function blade(r:Duet) {
  const {s,m} = r
  const {blade,sheath} = rapier(s)
  blade.name = 'Montresor’s rapier'
  sheath.name = 'Baldric and scabbard'
  const draw = at(77,'Unsheathing')
  r.contact((p,t)=>{
    const grip = m.local(.193,1.016,.149)
    const resting = vec(.49,-.58,-.83).normalize().applyQuaternion(m.pivot.quaternion)
    blade.visible = sheath.visible = p>=77.185
    const pull = hold(p,draw,77.385,77.843,77.934)
    const free = hold(p,77.384,77.438,77.791,77.844)
    const angle = .675*sin(t*1.657)
    const grope = hold(p,77.39,77.436,77.487,77.562)
    const aimAt = vec(.214+.169*sin(angle),1.499+.114*cos(t*1.39),-.153)
    // Draw the baldric back as the steel comes forward. The scabbard
    // gives the last twenty centimetres, without stretching the arm.
    const throat = grip.clone().addScaledVector(resting,.217*pull)
    const shaft = throat.clone().addScaledVector(resting,-.916*pull)
    const tentative = vec(m.x+.146,1.491+.047*sin(t*4.63),m.z-.422)
    const waiting = m.local(-.283,1.056,.383).lerp(tentative,grope)
    const palm = shaft.clone().lerp(waiting,free)
    const touch = hold(p,77.256,draw,77.946,77.987)
    const actual = m.hand('right',palm,touch,.979,.824)
    const direction = vec(.365,-.422,-.751).lerp(aimAt.sub(actual),grope).normalize()
    const swivel = new Quaternion().setFromUnitVectors(resting,direction)
    const q = new Quaternion().slerp(swivel,free)
    const origin = shaft.clone().lerp(actual,touch)
    throat.addScaledVector(origin.clone().sub(shaft),1-free)
    aim(sheath,throat,resting,'z')
    aim(blade,origin,resting.applyQuaternion(q),'z',free*.18*sin(4.46*t))
  })
}

export function wall(r:Duet,fire:Pair) {
  const {s,m,f} = r
  const iron = chamber(r)
  // Sight through the unbuilt courses past the mason's left shoulder.
  s.view(-1.062,2.813,-.186,.054,1.234)
  s.follow(r.v.line,'Montresor',m.pivot,1.77)
  r.target('Above the seventh tier',0,1.817,0)
  const start = r.cue(75,'Break eye contact. Crouch beside the heaps on the left.')
  const bones = r.word(75,'pile of bones','Push a shoulder into the jumble.')
  const cast = r.word(75,'Throwing','Lift a bone free and rake the rest aside.')
  const found = r.word(75,'uncovered','Uncover the dressed stones and the mortar.')
  const sand = r.word(75,'mortar','Change footing to work across the opening.')
  const tool = r.word(75,'trowel','Turn the steel over; butter the first bed.')
  const begin = r.word(75,'vigorously','Shoulder the first stone across to the left jamb.')
  const close = r.word(75,'entrance','Span the other half of the sill.')
  const first = r.cue(76,'Press down on the second stone of the first course.')
  const bed = r.word(76,'first tier','Wipe the squeezed mortar off the bed.')
  const sober = r.word(76,'worn off','Fortunato’s fixed smile deserts him.')
  const cry = r.word(76,'moaning cry','His throat tightens into a low moan.')
  const not = r.word(76,'not the cry','The mason does not immediately go on.')
  const quiet = r.word(76,'obstinate silence','The mouth closes; a stretch of silence.')
  r.word(76,'second tier','Fill the first two vertical joints with alternating beds.')
  r.word(76,'third','Lift the third pair from the store.')
  const fourth = r.word(76,'fourth','Sweep across the fourth course.')
  const vibrationAt = r.word(76,'furious','Fortunato throws both hands against the chain and wrenches it.')
  const noise = r.word(76,'noise lasted','Work the shoulders against the irons.')
  const listen = r.word(76,'hearken','The mason stops and turns his good ear.')
  const satisfy = r.word(76,'satisfaction','The mouth betrays the pleasure of listening.')
  const cease = r.word(76,'ceased','Lower the tool to his lap.')
  const seat = r.word(76,'sat down','Let his weight fall on the bank of bones.')
  const spent = r.word(76,'clanking','The man in the recess exhausts himself.')
  const still = r.word(76,'subsided','Release the links; fingers uncurl.')
  const resume = r.word(76,'resumed','Stand and take up the trowel.')
  r.word(76,'fifth','Fill the fifth course from the second stack.')
  r.word(76,'sixth','Carry the sixth across the opening.')
  const seventh = r.word(76,'seventh','Dress the top of the seventh course.')
  const measure = r.word(76,'my breast','Draw level with the rising wall.')
  const pause = r.word(76,'again paused','Set down the steel and turn to the sockets.')
  const light = r.word(76,'flambeaux','Lift the two coals over the wall together.')
  const rays = r.word(76,'feeble rays','Tip the baskets inward to catch the captive’s face.')
  const yell = r.cue(77,'Fortunato tips his chin up and screams.')
  const bursts = r.word(77,'bursting','The scream breaks and gathers again.')
  const throat = r.word(77,'throat','The throat and jaw hold open; try to pull away.')
  const thrust = r.word(77,'thrust','Montresor sets back the shafts just in time.')
  const recoil = r.word(77,'violently back','Recoil almost off balance.')
  const tremble = r.word(77,'trembled','A fine shaking in the right hand spreads to the shoulder.')
  const steel = r.word(77,'Unsheathing','Take the hilt and draw steel clear of the throat.')
  const grope = r.word(77,'grope','Feel back and forth above the seventh course with the point.')
  const certain = r.word(77,'reassured','Lower the point; remember the unbroken piers.')
  const palm = r.word(77,'hand upon','Lay the other hand flat on the granite.')
  const stone = r.word(77,'fabric of the catacombs','Take the weight on that palm.')
  const check = r.word(77,'felt satisfied','Recover the breath and turn to face Fortunato.')
  const near = r.word(77,'reapproached','Close the distance to the wall.')
  const answer = r.word(77,'replied','Answer the scream at the same pitch.')
  const echo = r.word(77,'re-echoed','Lean in to match each attack.')
  const louder = r.word(77,'surpassed','Stand straight. Drown the other man out.')
  const strength = r.word(77,'strength','Bring the blade down and recover it.')
  const silence = r.word(77,'grew still','Fortunato’s scream dies; Montresor listens.')

  r.block((p,t)=>{
    const sorrow = hold(p,bed,sober,quiet,fourth)
    const rattle = vibration(p,t)
    const strain = hold(p,fourth,vibrationAt,spent,still)
    const seated = hold(p,cease,seat,spent,resume)
    const shovel = hold(p,start,bones,found,tool)
    const flinch = peak(p,thrust,recoil,steel)
    const fear = hold(p,thrust,recoil,tremble,certain)
    const waver = .022*fear*(sin(t*33)+.68*sin(t*28.3))
    const scream = hold(p,yell,yell+.032,echo,silence)
    const respond = hold(p,near,answer,strength,silence)
    f.place(.016*rattle,-.855+.024*rattle,-.016+.072*rattle)
    m.route(p,[start,-.618,.754,-2.78],[bones,-.853,1.334,-2.433],[cast,-.888,1.31,-2.763],
      [sand,-.477,1.261,-3.14],[tool,-.514,1.066,-2.673],[begin,-.521,.997,-3.12],
      [close,-.441,.893,-3.12],[first,-.379,.88,PI],[sober,-.497,.91,2.812],
      [quiet,-.51,.905,2.841],[fourth,-.396,1.093,2.942],[noise,-.513,1.141,2.692],
      [listen,-.691,1.496,2.629],[satisfy,-.786,1.74,2.24],[cease,-.934,1.711,2.126],
      [seat,-1.26,1.79,2.126],[spent,-1.26,1.79,2.126],[resume,-.597,1.18,2.691],
      [seventh,-.407,.989,2.993],[measure,.269,.855,-3.01],[pause,.691,.714,2.778],
      [light,.727,.593,3.115],[rays,.218,.503,-2.934],[bursts,.236,.519,-2.936],
      [throat,.813,.591,3.132],[thrust,.887,.585,-3.132],[recoil,.368,1.762,-2.993],
      [steel,.204,1.655,-3.035],[grope,.146,1.148,-3.032],[certain,.203,1.17,-3.057],
      [palm,1.015,.505,-2.915],[stone,1.015,.505,-2.953],[check,.982,.677,-2.36],
      [near,.591,.729,-2.549],[answer,.206,.592,-2.841],[strength,.143,.682,-3.028],
      [78,-.366,.871,-2.978])
    m.pose('crouch',shovel)
    m.pose('sit',seated)
    m.pose('brace',flinch)
    if (p>=thrust && p<recoil) m.stride(-1.282*ramp(p,thrust,recoil),peak(p,thrust,(thrust+recoil)*.5,recoil))
    m.mood.bend = .318*shovel+.12*peak(p,bed,cry,not)+.076*strain+.21*seated
      +.152*peak(p,light,rays,bursts)-.09*flinch+.203*peak(p,certain,stone,check)+.234*respond
    m.mood.tilt = .217*peak(p,cry,not,quiet)+.281*peak(p,noise,listen,seat)+waver
    m.mood.nod = .242*shovel-.188*sorrow+.124*seated+waver-.204*peak(p,answer,louder,strength)
    m.mood.lean = .142*peak(p,bones,cast,found)-.105*peak(p,noise,satisfy,spent)+waver
    m.mood.brow = .183*peak(p,sober,cry,not)+.571*fear-.571*respond
    m.mood.smile = .056+.422*peak(p,noise,satisfy,still)-.273*fear-.436*respond
    m.mood.lids = .097+.224*seated+.153*respond
    m.mood.swing = .62*flinch-.374*peak(p,light,rays,yell)
    m.mood.jaw = .234*fear+respond*(.536+.39*ease(p,echo,louder)+.088*sin(23*t))
    m.mood.shock = fear
    m.mood.pallor = .463*fear
    f.mood.smile = .081*(1-sorrow)-.354*ease(p,bed,sober)
    f.mood.brow = .37*sorrow+.249*strain+.58*scream
    f.mood.jaw = .459*peak(p,sober,cry,not)+.25*strain+scream*(.82+.14*sin(t*4.11)+.04*sin(t*37))
    f.mood.round = .429*peak(p,sober,cry,not)+scream*(.114+.089*sin(t*4.38))
    f.mood.pain = .6*sorrow+.482*strain+.773*scream
    f.mood.blink = .72*peak(p,bones,found,begin)+.411*strain+.89*peak(p,throat,thrust,tremble)
    f.mood.pallor = .29+.398*ease(p,bed,sober)
    f.mood.flush = .55-.496*ease(p,bed,sober)+.349*strain+.318*scream
    f.mood.tears = .68+.262*scream
    f.mood.swing = .774*rattle-.36*peak(p,spent,still,resume)+.316*scream*sin(13.6*t)
    f.mood.bend = .22*sorrow+.159*strain+.052*rattle+.167*peak(p,spent,still,measure)
    f.mood.shake = .114*rattle+.07*scream*sin(t*7.3)
    f.mood.nod = .263*sorrow+.157*strain+.061*rattle-.317*scream+.33*ease(p,louder,silence)
    m.watch(start,sand,vec(-1.187,.341,.599))
    m.watch(seventh,light,vec(.72,1.421,.16))
    m.watch(palm,check,vec(.841,1.43,0))
    f.watch(start,bed,f.local(0,.931,.353))
    f.watch(fourth,still,f.local(0,.931,.353))
    f.watch(light,thrust,vec(.028,1.533,.12))
  })
  r.contact((p,t)=>{
    const strain = hold(p,fourth,vibrationAt,spent,still), d = vibration(p,t)
    const lift = peak(p,pause,light,rays)
    const returnLights = ease(p,bursts,throat)
    const reach = hold(p,measure,pause,throat,thrust)
    for(const k of [-1,1]) {
      const side = k<0 ? 'left':'right'
      const torch = k<0 ? fire.m : fire.f
      const stored=sockets[k<0?0:1]
      const toward = vec(.196+k*.183,1.51+.139*lift,.316)
      const grip = stored.clone().lerp(toward,hold(p,pause,rays,bursts,throat))
      grip.y += .204*lift+.166*sin(PI*returnLights)
      const palm=m.hand(side,grip,reach,.918)
      const axis=seatedBrand.clone().lerp(vec(-.216*k,.43,-.89),hold(p,light,rays,bursts,throat))
      torch.set(grip.clone().lerp(palm,reach),axis,k<0?.314:.254)
      const target = f.local(-k*.142,.977+.045*d*k,.219+.018*d)
      f.hand(side,target,strain,.979)
      const shout = hold(p,yell,bursts,echo,silence)
      f.hand(side,vec(-k*.399,1.38+.063*cos(t*7.719+k),-.57),shout,.24,.14)
    }
    m.hand('right',path(p,[bones,vec(-1.077,.532,.891)],[cast,vec(-1.232,.58,.823)],
      [found,vec(-.771,.659,1.05)]),hold(p,start,bones,found,sand),.807)
    m.hand('left',vec(.83,1.325,.047),hold(p,certain,palm,stone,check),.093,.051,vec(0,0,-1))
    m.hand('left',m.local(.194,1.6,.208),peak(p,near,echo,louder),.386)
  })
  work(r,iron)
  blade(r)
}

export function midnight(r:Duet,fire:Pair) {
  const {m,f,s} = r
  const iron = chamber(r)
  s.view(-.947,2.759,-.081,.129,1.363)
  const top = r.target('The last stone',0,2.071,.22,false)
  const gap = r.target('The aperture',.196,2.116,.173)
  const stroke = r.cue(78,'Midnight. Turn from the silent face to the unfinished wall.')
  const eighth = r.word(78,'eighth','Seat the eighth course at the captive’s chin.')
  r.word(78,'ninth','Block the view of the captive’s eyes.')
  r.word(78,'tenth','Bed the tenth pair before the lintel.')
  const ends = r.word(78,'eleventh','Close the two shoulders of the last course.')
  const last = r.word(78,'single stone','Look down at the single spanning stone.')
  const lift = r.word(78,'struggled','Both hands lift it in two heaves.')
  const weight = r.word(78,'weight','Change purchase mid-lift.')
  const half = r.word(78,'partially','Rest one corner and tilt the other end against the jamb.')
  const rest = r.word(78,'destined position','Release the weight with a narrow aperture still open.')
  const laugh = r.word(78,'low laugh','A low laugh checks the final push.')
  const startle = r.word(78,'hairs','The neck stiffens and the fingers spring apart.')
  const sad = r.word(78,'sad voice','Turn one ear to the hole.')
  const doubt = r.word(78,'recognizing','Withdraw slightly, then lean in for the name.')
  const jest = r.cue(79,'Fortunato forces his mouth into a smile.')
  const excellence = r.word(79,'excellent jest','Make a show of laughing, without breath.')
  const palace = r.word(79,'palazzo','The pitch drops. Search for the light.')
  const wine = r.word(79,'over our wine','Extend both hands as far as the links will allow.')
  const title = r.cue(80,'Answer with the name of the wine alone.')
  const agree = r.cue(81,'A second run of laughter, still less convincing.')
  const late = r.word(81,'getting late','Fortunato jerks his chin towards the gap.')
  const lady = r.word(81,'Lady Fortunato','The voice almost rights itself on the name.')
  const go = r.word(81,'Let us be gone','Lift a palm to the stone.')
  const echo = r.cue(82,'The host meticulously copies his last phrase.')
  const cry = r.cue(83,'The captive flings his head back and begs him by name.')
  const invoke = r.word(83,'Montresor','Strike the stone once with the heel of a hand.')
  const answer = r.cue(84,'Montresor repeats the appeal, very quietly.')
  const silence = r.cue(85,'He bows his head and waits through a silence.')
  const impatient = r.word(85,'impatient','Remove the ear from the stone and draw breath.')
  const call = r.cue(86,'Call directly into the aperture.')
  const pause = r.cue(87,'Turn the other ear towards it. No answer.')
  const again = r.cue(88,'Call louder, then reach for a flambeau.')
  const shaft = r.cue(89,'Raise the shaft level with the opening.')
  const thrust = r.word(89,'thrust','Drive the wick in first.')
  const gapAt = r.word(89,'aperture','Shift grip and push on the butt.')
  const drop = r.word(89,'let it fall','Open the fingers. The flame falls behind the courses.')
  const reply = r.word(89,'jingling','Only the cap moves; a last small answer from the bells.')
  const sick = r.word(89,'sick','Swallow and put a hand against the breast.')
  const hurry = r.word(89,'hastened','Recover, take the last block again.')
  const force = r.word(89,'forced','Square the block to the jamb.')
  const home = r.word(89,'position','Drive it home with both palms.')
  const pointUp = r.word(89,'plastered','Run the trowel across the last joint and back.')
  const against = r.word(89,'Against','Reach down for the old screen.')
  const raise = r.word(89,'re-erected','Rebuild the front from the lower ranks upwards.')
  const after = r.word(89,'For the half','Let the man and his light go out of the memory.')
  const years = r.word(89,'century','Salt blooms on the undisturbed rampart.')
  const end = r.word(89,'In pace','Leave the niche and the house to the damp.')

  r.block((p,t)=>{
    const strain = peak(p,lift,weight,rest)+peak(p,hurry,force,home)
    const surprise = peak(p,laugh,startle,sad)
    const wait = hold(p,startle,sad,impatient,call)
    const lilt = hold(p,jest,excellence,palace,title)+hold(p,agree,81.123,81.247,late)
    const appeal = hold(p,go,cry,invoke,answer)
    const turn = peak(p,silence,85.491,impatient)
    const into = hold(p,shaft,thrust,drop,89.212)
    const falter = peak(p,reply,sick,hurry)
    const lay = peak(p,home,pointUp,against)
    const cover = hold(p,against,raise,89.802,after)
    const lastSound = peak(p,89.205,reply,89.34)
    m.route(p,[stroke,-.369,.867,-2.936],[eighth,-.391,.914,-2.92],
      [ends,-.232,.844,-2.96],[last,-.564,.922,-2.691],[lift,-.619,.844,PI],
      [half,-.273,.916,PI],[rest,-.178,.843,PI],[laugh,-.19,.896,2.937],
      [startle,-.246,1.043,2.847],[sad,.284,.617,-2.591],[doubt,.313,.542,-2.478],
      [jest,.362,.536,-2.732],[title,.296,.72,-2.923],[lady,.394,.65,-2.617],
      [echo,.443,.634,-2.452],[invoke,.421,.685,-2.657],[answer,.304,.709,-2.816],
      [silence,.284,.572,-2.421],[impatient,.331,.733,-2.818],
      [call,.133,.526,3.045],[pause,.265,.492,2.82],[again,.41,.564,2.966],
      [88.513,.874,.612,3.114],[shaft,.18,.711,PI],[thrust,.018,.658,PI],
      [gapAt,.021,.466,PI],[drop,.021,.514,PI],[reply,.117,.736,PI],
      [sick,.083,1.194,2.92],[hurry,-.112,.912,-2.854],[home,.041,.502,-3.11],
      [pointUp,-.091,.503,-3.094],[against,-.137,.949,-2.857],[raise,-.261,1.016,-2.831],
      [89.808,-.17,1.041,-2.867],[after,.436,.94,2.883],[years,.813,1.925,.309],
      [end,1.311,4.221,.202],[90,1.436,5.21,.109])
    f.place(0,-.855,0)
    if (p>=years) m.pivot.visible=false
    if (p>=home) f.pivot.visible=false
    m.pose('brace',.421*surprise+.651*falter)
    m.pose('crouch',.713*cover*max(0,cos((p-against)*PI*28)))
    m.mood.lean = -.162*wait+.106*turn+.089*strain
    m.mood.bend = .17*wait+.271*turn-.174*into+.257*falter-.18*lay
    m.mood.nod = -.271*wait-.191*peak(p,impatient,call,pause)-.221*into+.297*falter-.31*lay
    m.mood.tilt = .23*wait-.47*turn-.289*peak(p,call,pause,again)
    m.mood.brow = .673*surprise-.231*peak(p,silence,impatient,call)-.377*strain
    m.mood.lids = .162*wait+.363*falter
    m.mood.jaw = .284*surprise+.29*peak(p,call,86.4,pause)+.32*peak(p,again,88.418,shaft)+.117*falter
    m.mood.smile = -.18*strain-.29*falter+.211*peak(p,go,echo,cry)
    m.mood.pallor = .78*falter
    m.mood.shock = surprise+.241*into
    m.mood.swing = .42*surprise+.27*cover*sin(t*6)
    f.mood.smile = -.327+.505*lilt
    f.mood.brow = .372+.243*appeal
    f.mood.pain = .391+.313*appeal
    f.mood.jaw = .24*lilt*(.54+.46*sin(16.7*t))+.311*appeal
    f.mood.bend = .081+.091*lilt+.057*lastSound
    f.mood.tilt = .168*peak(p,late,lady,go)+.16*lastSound
    f.mood.nod = -.239+.041*lilt*cos(t*17.1)-.147*appeal+.139*lastSound
    f.mood.shake = .056*appeal*sin(t*16.3)+.067*lastSound
    f.mood.blink = ease(p,answer,silence)
    f.mood.pallor = .75
    f.mood.tears = .92
    f.mood.swing = .273*lilt*sin(t*14.3)+.811*lastSound
    m.watch(stroke,last,vec(0,1.667,0))
    m.watch(last,against,vec(.184,1.985,-.014))
    m.watch(against,Infinity,vec(0,1.186,.39))
    f.watch(stroke,Infinity,vec(.146,1.989,0))
  })
  r.contact((p,t)=>{
    const afterglow=1-ease(p,after,years)
    dock(fire.m,0,.305*afterglow)
    fire.m.object.root.visible=p<years
    fire.f.object.root.visible=p<home
    if(p>=88.246) dropBrand(r,fire.f,p,t)
    else dock(fire.f,1,.24)
    const move = ease(p,89.761,after)
    if (move) {
      const target = sockets[0].clone().lerp(m.local(.33,1.18,.324),move)
      const held = m.hand('left',target,move,.89)
      fire.m.set(target.lerp(held,move),seatedBrand,.305*afterglow)
    }
    f.hand('left',vec(.25,1.592,-.163),hold(p,palace,wine,echo,silence),.23)
    f.hand('right',vec(-.16,1.513,-mix(.492,.139,peak(p,cry,invoke,answer))),
      hold(p,late,go,invoke,answer),.312)
    m.hand('left',m.local(-.042,1.313,.176),peak(p,reply,sick,hurry),.279)
    // Fold the elbow beside the ribs first. A straight swing from the
    // resting pose to the wall would sweep the fingers through its face.
    const brace = vec(.068,1.587,.273)
    const reach = path(p,[85.79,m.local(.254,.962,.147)],[85.903,vec(-.017,1.349,.396)],
      [call,brace],[again,brace],[88.164,m.local(.323,1.302,.184)],[88.264,m.local(.306,.94,.122)])
    m.hand('left',reach,hold(p,impatient,85.79,88.264,88.378),.254)
    const steady=hold(p,88.92,thrust,drop,89.245)
    m.hand('left',vec(-.224,1.291,.268+.179*ease(p,drop,89.217)),steady,.263,.182)
    top.position.copy(iron.slab.position).add(vec(0,.219,.047))
    if (p<last) top.position.set(0,1.688,.182)
    const sealed = p>=89.635
    gap.position.set(sealed ? 0 : .196,sealed ? 1.81 : 2.116,sealed ? .58 : .173)
    s.directions[1].label = p>=after ? 'The old rampart' : sealed ? 'The last stone' : 'The aperture'
  })
  work(r,iron)
}
