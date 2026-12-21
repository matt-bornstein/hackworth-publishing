import { Vector3 } from 'three'
import { brass, walnut } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { actorAt } from '../../world/acting'
import { ball, group, put } from '../../world/workshop'
import { animal } from './life'
import { A,C,E,F,L,W,arc,ease,pulse,ramp,sea,type Log,type Sheet } from './log'
import { cable, castOff, fog, hold, parcel, property, show, socket, splash, track, weapon } from './rigging'
import { launch } from './ships'
import { form, iron, oak } from './yard'

const {cos,sin,PI}=Math
const salt='OldSalt'
const water=-2.796

function gun(r:Log,x:number,z:number) {
  const base=group(r.s.live,x,0,z)
  base.add(form('Carriage of the bow gun',m=>{
    m.block(walnut,[0,.453,0],[.831,.277,1.27],.04)
    for(const k of signs){
      m.block(oak,[.353*k,.746,0],[.129,.649,.923],.02)
      for(const j of signs)m.rod(iron,[.366*k,.231,.428*j],[.524*k,.231,.428*j],.231)
    }
    m.rod(brass,[-.489,1,0],[.489,1,0],.084)
  }))
  const tube=put(base,form('Rifled deck gun',m=>{
    m.rod(iron,[0,0,.629],[0,0,-1.654],.268,.113)
    for(let i=0;i<4;i++)m.rod(brass,[0,0,.41-.563*i],[0,0,.442-.563*i],.291-.039*i)
    m.bead(iron,[0,0,.671],.139)
  }),0,1,0)
  r.block(base,1.11,1.42)
  return tube
}

function wheel(r:Log,rotation:(p:number)=>number) {
  const helm=r.item('Nautilus · Quarterdeck helm')
  r.frame(p=>{
    const a=rotation(p)
    helm.rotation.z=a
    const pilot=r.s.live.children.find(o=>o.name.startsWith('Lookout ')&&o.position.x===helm.position.x)
    const rig=pilot&&actorAt(pilot as import('three').Group)
    if(!rig)return
    const handle=(side:number)=>rig.root.worldToLocal(helm.localToWorld(new Vector3(.344*side,.187,0)))
    rig.act('pull',p,1,{right:handle(1),left:handle(-1),steps:0,stroke:0,snap:true})
  })
}

function vents(r:Log,a:number,b:number,h:number) {
  const beast=r.item('The moving reef'),jets=r.item('Exhalation')
  r.frame(p=>{
    jets.visible=p>=a&&p<b
    jets.position.copy(beast.position)
    jets.scale.setScalar(.01+h*arc(p,a,b))
  })
}

/** I.4–6 · From a harpooner's doubts to an actual, unsuccessful cast. */
export const pursuit={
  bounty(r) {
    const [,,award,,,weapons,load]=r.script(
      [1,'Farragut surveys his command through the glass',[F,'scan',sea],[W,'listen',F],[A,'shade',sea]],
      [2.283,'Clamber into the shrouds for the best lookout',[W,'pull',[-10,0],-2.31,-1.63],[F,'lower',W]],
      [3.298,'Announce the bounty right down to the youngest hand',[F,'offer',W],[A,'listen',F],[W,'listen',F]],
      [4,'Everyone leans out at once',[F,'scan',[-11,-18]],[A,'shade',[4,-13]],[W,'point',sea]],
      [5.29,'Aronnax takes his own share of the search',[A,'shade',[-11,-16],-.11,-2.53],[F,'lower',A]],
      [6.313,'Inspect the harpoon, arrows and heavy shot',[W,'scoop',[1.8,-1],1,-1.54],[A,'lower',W]],
      [6.711,'Demonstrate the narrow bore of the exhibition gun',[W,'point',[2,-2]],[A,'measure',W]])
    const money=parcel(r,'coin')
    show(r,money,award,4);hold(r,money,F,award,4,'leftHand')
    const gunner=gun(r,2.18,-2.25)
    const shaft=weapon(r,'harpoon')
    track(r,shaft,[1,1.51,.093,-1.14,0,0,PI/2],[weapons,1.51,.093,-1.14,0,0,PI/2],[load,1.51,.48,-1.14,0,0,1.15])
    r.frame(p=>gunner.rotation.x=.143*ease(p,load,7))
  },
  canadian(r) {
    const [,grip,,friends,yarn]=r.script(
      [7,'The officer gives way to the harpooner’s demonstration',[A,'listen',L],[L,'lower',sea]],
      [8.23,'Snap the shaft up to throwing height in one hand',[L,'strike',sea],[A,'shade',L]],
      [9.67,'Hold the level stare instead of casting',[L,'point',sea],[A,'listen',L]],
      [10.34,'Relax over a cup at the sound of French',[L,'offer',A,-.58,-.52],[A,'bow',L]],
      [11.297,'Shape the curve of a northern whale fight',[L,'measure',[-3,-7]],[A,'listen',L,.49,-.48]],
      [12.442,'Close shoulder to shoulder over an old adventure',[L,'lower',A],[A,'offer',L,.253,-.25]])
    const iron=weapon(r,'harpoon')
    show(r,iron,7,friends);hold(r,iron,L,7,friends)
    r.frame(p=>iron.rotateX(.6*arc(p,grip,9.67)))
    property(r,L,'cup',friends,yarn)
  },
  pressure(r) {
    const [,,,forehead,,shake,column,weight,,flat,iron]=r.script(
      [13,'Ned sits half turned from the question',[L,'sit',-1.95],[A,'sit',1.94]],
      [14.51,'Aronnax leans in to press the matter',[A,'sit',L],[L,'sit',A]],
      [15,'Hold the sceptic’s direct gaze',[A,'sitTalk',L],[L,'sit']],
      [16.39,'Strike the broad forehead before answering',[L,'sitTalk',A],[A,'sit']],
      [18.801,'Contrast a wooden plank with the frigate’s iron',[L,'sitTalk',A],[A,'read']],
      [22.34,'Shake off the hypothesis of a horn',[L,'sit',A],[A,'sit',L]],
      [25.121,'Raise a column of water a handspan at a time',[A,'sitTalk'],[L,'sit']],
      [27.127,'Count up the load on Ned’s skin',[A,'read'],[L,'sitTalk',A]],
      [30.276,'Bring the hands level to balance the pressures',[L,'sit',A],[A,'sit',L]],
      [31.705,'Flatten one palm over the other like a press',[A,'sitTalk'],[L,'sit',A]],
      [34.26,'Give the thickness of a warship’s armour',[L,'sitTalk'],[A,'sit',L]],
      [36.754,'Hedge the concession and turn away again',[L,'sit',-1.93],[A,'sitTalk',L]],
      [39,'Reopen the notebook at the Scotia',[A,'read'],[L,'sit',A]])
    r.reach(L,'right',p=>p>=forehead&&p<17?[.758-.25*(1-arc(p,forehead,17)),1.313,-.544]:undefined)
    r.reach(A,'left',p=>p>=column&&p<weight?[-.567,.791+.407*ramp(p,column,weight),-.571]:
      p>=flat&&p<iron?[-.515,1.105-.282*ease(p,flat,32),-.416]:undefined)
    r.reach(A,'right',p=>p>=flat&&p<iron?[-.515,.765,-.416]:undefined)
    r.frame(p=>r.part(L,'head').rotation.y+=.26*sin(18*(p-shake))*arc(p,shake,23))
  },
  monroe(r) {
    const [,call,board,first,chase,second]=r.script(
      [1,'The American whaler heads across the frigate’s track',[F,'shade',sea],[W,'point',sea],[L,'listen',F]],
      [2.326,'Turn to the request from the Monroe',[F,'offer',L],[L,'salute',F]],
      [2.636,'Take station at the whaler’s gunwale',[L,'pull',sea,-.41,-3.11],[F,'shade',L],[W,'listen',L]],
      [2.844,'First cast checks the nearer whale',[L,'reach',sea],[W,'point',sea]],
      [2.902,'Recover a second iron and follow the survivor',[L,'strike',[4,-11]],[F,'point',[4,-11]]],
      [2.976,'Hit a second time before the whale can turn',[L,'pull',[4,-11]]],
      [3,'Let both trailing lines come taut',[L,'brace',sea],[F,'salute',L]])
    track(r,r.item('The other ship'),[1,-22,-1.4,-32],[call,0,-1.4,-19],[second,9,-1.4,-17])
    for(const k of signs) {
      const at=k<0?first:second, from=k<0?board:chase, end=at+.36
      const x=k<0?-2:4,z=k<0?-8:-11
      const whale=put(r.s.live,animal('whale'),0,0,0)
      whale.scale.setScalar(5.2)
      track(r,whale,[call,x-9,water-.28,z-3],[at,x,water,z],[end,x+.61,water-.489,z,0,-.28])
      const tool=weapon(r,'harpoon')
      show(r,tool,from);hold(r,tool,L,from,from+(at-from)*.55)
      castOff(r,tool,from+(at-from)*.55,at,[-.41,1.4,-3.56],[x,water+.45,z])
      show(r,cable(r,'Whale line',()=>socket(r,L,'leftHand'),()=>tool.position.clone()),from)
      splash(r,[x,water,z],at,end,1.4)
    }
  },
  capeHorn(r) {
    const [,,turn,,squint,back,check,sink,west]=r.script(
      [4,'Compare the narrows with the open route round the Horn',[A,'point',[-14,-17]],[C,'listen',A],[W,'shade',sea]],
      [5.446,'Spread both arms to suggest a blocked strait',[W,'measure',A],[A,'bow',W]],
      [6.545,'Swing the helm away from the solitary rock',[W,'point',sea],[A,'shade',sea]],
      [7,'Call the watch as the screw reaches Pacific water',[W,'warn',A],[C,'listen',W]],
      [9.215,'Lean on the taffrail and narrow the eyes',[A,'lower',sea,-.71,-3.224],[C,'listen',A,.38,-2.52]],
      [9.556,'A black back draws the men to the rail',[W,'point',[5,-11],1.61,-2.92],[A,'shade',[5,-11]]],
      [10,'Conseil gently checks the professor’s squint',[C,'offer',A],[A,'listen',C]],
      [11.759,'An ordinary whale slips under and leaves foam',[A,'lower',sea],[W,'clutch',sea]],
      [12.815,'Survey the fine clear horizon once more',[A,'shade',[-11,-12],-.44,-1.63],[W,'listenUp',sea]])
    wheel(r,p=>1.32*ease(p,turn,7)-.87*ease(p,sink,west))
    const whale=put(r.s.live,animal('whale'),0,0,0)
    whale.scale.setScalar(7)
    show(r,whale,back,12)
    track(r,whale,[back,-4,-3,-14],[check,3,water,-11],[sink,7,-2.93,-13],[12,9,-6,-16,.3,-.56])
    r.frame(p=>r.part(A,'eyeL').rotation.y-=.08*arc(p,squint,check))
    splash(r,[7,water,-13],sink,12.31,2)
  },
  reprieve(r) {
    const [,,plea,terms,,bait,boats,expiry]=r.script(
      [13,'Turn west and resume a feverish sweep towards China',[E,'listen',F],[W,'shade',sea],[F,'point',sea]],
      [14.267,'Veer, stop, back; catch footing each time',[W,'brace',F,-.45,-.68],[F,'warn',W]],
      [15.273,'Put the case for home before Farragut',[W,'offer',F],[E,'listen',W]],
      [16.592,'Hold up the three-day reprieve',[F,'count',W],[W,'bow',F]],
      [17.439,'Muster once more along the rail',[W,'shade',sea,-.22,-2.41],[F,'point',sea]],
      [18.401,'Trail bait to a shark in the wake',[E,'pull',[-3,-8],-1.49,-2.86],[W,'lower',sea]],
      [18.663,'Spread the search boats in a fan',[F,'measure',sea],[W,'point',[11,-15]]],
      [18.919,'Give up the last empty bearing',[F,'lower',W],[E,'bow',F]])
    wheel(r,p=>1.9*sin(9*(p-14))*arc(p,14,15)+.34*arc(p,plea,terms))
    const shark=put(r.s.live,animal('shark'),0,0,0);shark.scale.setScalar(3.65)
    const food=parcel(r,'bundle')
    track(r,food,[bait,-1.31,1.14,-3.49],[boats,-3,water,-8])
    track(r,shark,[bait,-12,-3.21,-11],[boats,-4.84,water,-8],[expiry,.23,-4,-13])
    show(r,shark,bait,expiry);show(r,food,bait,boats)
    show(r,cable(r,'Bacon',()=>socket(r,E),()=>food.position.clone()),bait,boats)
    for(const k of signs)track(r,put(r.s.live,launch(),0,0,0),[boats,k*3.93,-2.33,-7],[expiry,k*17,-2.33,-21,-k*.67])
  },
  lastChance(r) {
    const [,,,lean,prize,home,,warn,call,sight]=r.script(
      [19,'Check the lee shore of Japan before night closes in',[A,'shade',sea],[C,'idle',sea]],
      [20.596,'Listen to eight bells as the moon goes behind cloud',[A,'listenUp',sea],[C,'lower',sea]],
      [21.066,'Aronnax rests both forearms on the netting',[A,'lower',sea,-.7,-3.201],[C,'listen',sea,.37,-2.83]],
      [22.215,'Look sideways for curiosity in Conseil’s face',[A,'listen',C],[C,'shade',sea]],
      [23,'Weigh the vanishing bounty on one palm',[A,'offer',C],[C,'bow',A]],
      [26.371,'Conseil sorts imaginary fossils back in Paris',[C,'count',A],[A,'lower',C]],
      [28.625,'Lean closer for his candid judgement',[C,'hush',A],[A,'listen',C,-.58,-2.92]],
      [32.529,'Stop the reprimand in mid-gesture',[C,'point',A]],
      [33.479,'Ned’s call wheels both men towards him',[L,'warn',sea,-1.85,-1.857],[A,'listen',L],[C,'listen',L]],
      [34.515,'Follow his arm to the weather beam',[L,'point',sea],[A,'shade',sea],[C,'listenUp',sea]])
    r.hide(L,19,call)
    show(r,r.item('The moving reef'),sight)
    track(r,r.item('The moving reef'),[sight,-22,water,-41],[35,-9,water,-27])
    r.reach(A,'left',p=>p>=21.066&&p<lean?[-.93,1,-3.77]:undefined)
    r.reach(C,'right',p=>p>=prize&&p<home?[.05,1.21,-2.93]:p>=warn&&p<call?[-.16,1.46,-2.88]:undefined)
  },
  electric(r) {
    const [,,reveal,,astern,advance,order,port,right,,ring,run,rush,stop,off,again]=r.script(
      [1,'Converge from both watches on Ned’s post',[L,'point',sea],[A,'run',L,2.21,.11],[F,'run',L,1.81,-1.64],[W,'run',L,-2.28,-.62]],
      [2.077,'Stop the engines; the frigate coasts',[L,'shade',sea,-.51,-1.27],[A,'listen',L,.76,-.29],[F,'lower',L,.74,-1.54],[W,'listen',L,-1.71,-1.38]],
      [2.506,'A burning oval comes up through the water',[W,'point',sea],[A,'shade',sea]],
      [3,'Challenge the explanation of a luminous shoal',[W,'measure',A],[A,'listen',W]],
      [4.675,'Track the light as it doubles back',[A,'point',[-12,-17]],[F,'shade',sea]],
      [4.874,'It turns straight in towards the frigate',[A,'brace',sea],[W,'crouch',sea]],
      [6,'Silence the cry and reverse the screw',[F,'warn',[4,0]],[L,'brace',sea]],
      [7.43,'Helm hard over into the port half-circle',[W,'pull',sea],[A,'brace',[-16,-9]]],
      [8.114,'Right the helm; release steam ahead',[F,'point',[5,0]],[W,'salute',F]],
      [10.6,'The light closes at twice their speed',[L,'point',sea],[F,'shade',sea]],
      [11.136,'Make a full luminous circuit about the hull',[F,'listen',[-21,3]],[A,'shade',[7,11]]],
      [11.265,'Retire across a long phosphorescent trail',[F,'point',sea],[A,'shade',sea]],
      [11.474,'Rush the broadside out of the darkness',[W,'brace',sea],[L,'crouch',sea]],
      [11.561,'Stop short of the plates',[A,'brace',sea],[F,'clutch',sea]],
      [11.61,'The electric source cuts out',[F,'listen',L]],
      [11.766,'Reappear beyond the opposite rail',[L,'point',[4,17]],[A,'shade',[1,11]],[F,'listenUp',[1,11]]])
    const reef=r.item('The moving reef'),stack=r.item('Stack draught')
    track(r,reef,[2,-14,-5,-31],[reveal,-5,water,-25],[4,6,water,-21],[astern,-9,water,-19],
      [advance,1,water,-13],[order,2,water,-10],[port,-19,water,-17],[right,-23,water,-31],
      [ring,0,water,-14],[run,-4,water,-18],[rush,-8,water,-51],[stop,0,water,-11],[off,0,water,-11],[again,4,water,13],[12,1,water,25])
    r.frame(p=>{
      reef.visible=p>=reveal&&(p<off||p>=again)
      if(p>=ring&&p<run){
        const a=2*PI*ramp(p,ring,run)
        reef.position.set(-35*sin(a),water,-14*cos(a))
        reef.rotation.y=a+PI
      }
      stack.scale.setScalar(1-.96*pulse(p,1,2,order,port)-.85*pulse(p,port,7.81,right,9))
    })
    wheel(r,p=>-3.67*pulse(p,order,port,right,9))
    splash(r,[0,water,-12],stop,off,2.9)
  },
  roar(r) {
    const [,,,,gone,blast,,risk]=r.script(
      [12,'The captain turns an astonished face to Aronnax',[F,'listen',A],[A,'listen',F],[L,'shade',sea]],
      [13.443,'Keep men back from a blind attack',[F,'warn',L],[L,'lower',F]],
      [15.354,'Point at the electric narwhal rocking abreast',[F,'point',sea],[A,'measure',sea]],
      [18.19,'Moderate the pace alongside it',[F,'lower',sea],[A,'shade',sea]],
      [18.552,'The outline goes black at midnight',[L,'listenUp',sea],[F,'shade',sea]],
      [18.839,'A violent whistle; turn to the unseen source',[A,'listenUp',[-3,-14]],[L,'point',sea]],
      [20,'Consult the harpooner about whale calls',[F,'offer',L],[L,'measure',F]],
      [24,'Farragut withholds the boat at risk of his crew',[F,'warn',L],[L,'clutch',F]],
      [25,'Ned includes himself among the lives at stake',[F,'listen',L],[A,'listen',L],[L,'clutch',F]])
    const beast=r.item('The moving reef')
    r.frame(p=>beast.visible=p<gone)
    track(r,beast,[12,2,water,-19],[gone,-6,water,-23],[risk,-17,water,-36])
    vents(r,blast,19,6)
  },
  mizzen(r) {
    const [,prepare,sharpen,dawn,climb,,call,showAt,blow]=r.script(
      [26,'Look into the wind for the beating tail',[A,'shade',sea],[L,'listenUp',sea],[F,'lower',sea],[W,'point',sea]],
      [28.154,'Lay guns and irons against the netting',[W,'scoop',sea,-1.67,-2.69],[F,'point',W]],
      [28.821,'Ned works a stone down the barb',[L,'examine',sea,.46,-1.68]],
      [29.156,'At first light the electric eye goes out behind fog',[A,'scan',sea],[L,'listen',sea]],
      [30.024,'Go hand over hand up the mizzen shrouds',[A,'pull',[-10,0],-2.84,-1.33],[W,'listenUp',A]],
      [30.47,'Sight from the mast as the bank lifts',[A,'scan',sea,-9.94,.07,3.57],[W,'shade',sea]],
      [31,'Ned calls the port quarter again',[L,'point',sea],[F,'shade',sea]],
      [32.278,'A dark body curves through a white wake',[F,'point',[7,-11]],[W,'listen',sea]],
      [34.628,'Catch the two jets through the telescope',[A,'scan',[3,-16],-9.94,.07,3.57],[L,'listenUp',sea]])
    const reef=r.item('The moving reef')
    r.frame(p=>{reef.visible=p>=26.09&&p<dawn||p>=showAt;r.item('Electric oval').visible=p<dawn})
    track(r,reef,[26,-16,water,-36],[dawn,0,water,-31],[showAt,-12,water,-24],[33,3,water,-17,.4],[35,8,water,-15])
    fog(r,[0,.27,-9],30.325,call)
    vents(r,blow,34.859,18)
    const file=parcel(r,'stone'),spear=weapon(r,'harpoon')
    show(r,file,sharpen,dawn);hold(r,file,L,sharpen,dawn,'leftHand')
    show(r,spear,prepare);hold(r,spear,L,prepare)
    r.reach(L,'left',p=>p>=sharpen&&p<dawn?[.57,.907+.14*sin(46*p),-2.066]:undefined)
    property(r,A,'scope',dawn)
    r.cue(A,(p,g,pose)=>{
      if(p>=climb&&p<30.47)g.rotation.y=-PI/2
      return pose
    })
  },
  speed(r) {
    const [,run,full,smoke,near,turn,launchAt,post,go]=r.script(
      [35,'Await the commander’s inspection in silence',[F,'shade',sea],[A,'listen',F],[L,'lower',sea],[E,'run',F,3.08,.37]],
      [35.815,'The engineer runs up to report',[E,'salute',F,.613,-.67],[F,'listen',E]],
      [38.281,'Order full fires',[F,'warn',E],[E,'salute',F]],
      [39.618,'Brace as black vapor pours from the stack',[A,'brace',sea],[L,'point',sea],[E,'brace',F]],
      [40.343,'Draw within half a cable',[L,'pull',sea],[F,'shade',sea]],
      [40.82,'Follow the mocking turn out of range',[A,'point',[12,-19]],[L,'clutch',sea]],
      [42.34,'The captain offers a boat; Ned refuses',[F,'offer',L],[L,'warn',F],[E,'listen',F,1.56,.24]],
      [45.559,'Claim the place under the bowsprit',[L,'point',[9,-2]],[F,'listen',L]],
      [46.231,'Send Ned forward and the engineer back to the fires',[F,'warn',E],[L,'run'],[E,'run']],
      [46.91,'Clear the after deck',[L,'lower',[5,-2],3.26,-1.61],[E,'salute',F,3.61,.83]])
    const stack=r.item('Stack draught')
    r.frame(p=>stack.scale.setScalar(.52+.85*ease(p,full,smoke)+.39*ease(p,go,47)))
    track(r,r.item('The moving reef'),[run,0,water,-36],[near,2,water,-12],[turn,14,water,-18,-.48],[launchAt,16,water,-19],[post,4,water,-26])
    r.hide(L,46.91);r.hide(E,46.96)
  },
  log(r) {
    const [,,first,,beard,,full,second,read,more,near,away]=r.script(
      [47,'Ned takes his station beneath the bowsprit',[L,'pull',sea,-1.14,-1.29],[W,'listen',F],[F,'shade',sea],[E,'point',sea]],
      [47.297,'The valves lift as the screw accelerates',[E,'listenUp',[-6,3]]],
      [47.631,'Heave the first log over the rail',[W,'point',sea,.31,-2.511],[L,'study',W]],
      [48.34,'The moving reef holds exactly the same speed',[F,'clutch',sea],[W,'lower',F]],
      [49.873,'Farragut twists and bites his beard',[F,'hush',sea],[L,'bow',sea]],
      [50.321,'Recall the engineer for the last reserve',[F,'point',E],[E,'salute',F]],
      [53.452,'The masts tremble and the smoke thickens',[E,'brace',sea],[L,'pull',sea]],
      [54,'Cast the log a second time',[W,'reach',sea]],
      [56.04,'Report nineteen and three tenths to the commander',[W,'offer',F],[F,'listen',W]],
      [58.211,'Advance the pressure needle to ten',[E,'pull',[-1,-2]],[F,'point',sea]],
      [59.328,'Raise the iron at the apparent gain',[L,'strike',sea],[W,'shade',sea]],
      [59.55,'Check the throw as the target breaks away',[L,'brace',sea],[F,'warn',sea]])
    const chip=parcel(r,'bundle')
    track(r,chip,[first,.4,1.51,-2.866],[48,.7,water,-8],[beard,1,water,-16],[50,.4,1.26,-2.933],
      [second,.4,1.26,-2.933],[54.94,.4,water,-8],[read,.7,water,-18],[more,.42,1.3,-2.95])
    const line=cable(r,'Knotted log',()=>socket(r,W),()=>chip.position.clone())
    r.frame(p=>line.visible=chip.visible=p>=first&&p<50||p>=second&&p<more)
    property(r,L,'notebook',first,49)
    const spear=weapon(r,'harpoon')
    show(r,spear,full);hold(r,spear,L,full)
    r.frame(p=>spear.rotateX(.9*arc(p,near,away)))
    track(r,r.item('The moving reef'),[47,3,water,-18],[more,4,water,-17],[near,1,water,-10],[away,14,water,-14],[60,38,water,-26])
  },
  ricochet(r) {
    const [,,load,miss,correct,aim,fire,hit,lost,,night]=r.script(
      [60,'At noon take stock of the wasted chase',[F,'lower',sea],[A,'shade',sea],[salt,'listen',F]],
      [62.436,'Call for the conical shot',[F,'warn',salt],[salt,'salute',F]],
      [63.281,'Slew the bow gun off the port rail',[salt,'pull',[1.7,-2.7],1.68,-1.44],[A,'listen',salt,.279,-.217]],
      [63.651,'Fire high; the first shot passes over',[F,'point',sea],[salt,'brace',sea]],
      [64.185,'Correct the aim to the right',[F,'point',[4,-19]],[salt,'listen',F]],
      [65.367,'The old gunner settles over the breech',[salt,'lower',[1.7,-2.7],1.51,-1.49]],
      [65.711,'Touch off the second shot',[salt,'brace',sea],[A,'listenUp',sea]],
      [66.291,'Strike the rounded plate and glance away',[F,'shade',sea],[A,'point',[4,-19]]],
      [66.849,'The spent projectile falls into deep water',[salt,'bow',sea],[F,'lower',A]],
      [67.536,'Farragut leans close to swear he will continue',[F,'warn',A,-.596,-.42],[A,'listen',F]],
      [71.746,'Drop the pursuit into darkness',[F,'shade',sea],[A,'lower',sea]])
    const tube=gun(r,1.71,-2.691)
    const shot=ball(r.s.live,0x515665,.099,.099,.177,0,0,0)
    shot.name='Conical shot'
    r.frame(p=>{
      tube.rotation.y=.31*ease(p,load,miss)-.41*ease(p,correct,aim)
      tube.rotation.x=-.05-.187*ease(p,correct,aim)
      tube.position.z=.284*(arc(p,miss,correct)+arc(p,fire,hit))
      shot.visible=p>=miss&&p<correct||p>=fire&&p<lost+.09
    })
    track(r,shot,[miss,2.23,.96,-4],[correct,-6,-.4,-32],[fire,1.86,.64,-4.25],[hit,3.1,-2.298,-17],[hit+.197,5.6,-.77,-20],[lost,10,water,-25],[lost+.09,10,-7,-26])
    track(r,r.item('The moving reef'),[load,-5,water,-17],[miss,-3,water,-17],[aim,3,water,-17],[lost,3,water,-17],[night,28,water,-39])
    show(r,r.item('The moving reef'),60,night)
    splash(r,[10,water,-25],lost,67.2,1.29)
  },
  spouts(r) {
    const [,,,post,coast,grip,release,hit,lights,jets,shock,fall]=r.script(
      [72,'Find the lamp burning in the dark again',[L,'shade',sea],[A,'listenUp',sea]],
      [73.193,'Watch the motionless back rise on the swell',[A,'lower',sea],[L,'study',sea]],
      [74.199,'Bring the engines down to half speed',[L,'walk'],[A,'walk']],
      [74.86,'Slip below the bowsprit',[L,'brace',sea,-.713,-3.21,-.2],[A,'lower',sea,.67,-2.672]],
      [75.398,'Stop the screw and coast on the luminous track',[A,'shade',sea]],
      [76.128,'Left hand on the martingale, iron high in the right',[L,'pull',sea],[A,'lower',L,.57,-3.17]],
      [76.367,'Straighten the throwing arm and let go',[L,'reach',sea]],
      [76.447,'The barb rings against the steel hide',[A,'listenUp',sea]],
      [76.556,'Extinguish the oval instantly',[L,'brace',sea]],
      [76.635,'Water pours over the bridge; lashings give way',[L,'crouch',sea],[A,'brace',sea]],
      [76.852,'Take the shock against the rail',[A,'jump',sea,.57,-3.23,.38,.34],[L,'prone',sea]],
      [76.949,'Pitch Aronnax over the bulwark',[A,'jump',sea,.62,-4.73,1.12,1.72,.35]],
      [76.996,'Disappear in the sea',[A,'idle',sea,.81,-6.19,-4.59,2.19,.79]])
    const shaft=weapon(r,'harpoon')
    hold(r,shaft,L,72,release)
    const launchPoint:[number,number,number]=[-.537,1.32,-3.78]
    r.reach(L,'left',p=>p>=post&&p<shock?[-.96,.944,-3.764]:undefined)
    r.reach(L,'right',p=>p>=grip&&p<release?[-.537,1.32+.27*(1-ease(p,grip,release)),-3.18-.6*ease(p,grip,release)]:undefined)
    const martingale=cable(r,'Martingale',()=>new Vector3(-1.49,.97,-3.76),()=>new Vector3(.55,.88,-3.76),.025)
    show(r,martingale,72,jets)
    castOff(r,shaft,release,hit,launchPoint,[-.544,-1.617,-6.21],.27)
    r.frame(p=>{
      if(p>=hit){
        shaft.position.y-=3*ease(p,hit,jets)
        shaft.rotation.x+=1.7*ease(p,hit,jets)
      }
      r.item('Stack draught').scale.setScalar(.68-.62*ease(p,post,coast))
    })
    track(r,r.item('The moving reef'),[72,-11,water,-42],[post,-4,water,-19],[coast,-2,water,-12],[grip,0,water,-7.03],[jets,0,water,-7.03],[77,17,water,-9])
    show(r,r.item('Electric oval'),72.453,lights)
    vents(r,lights,shock,8.9)
    splash(r,[0,.1,-2],jets,77,3.48)
    splash(r,[.8,water,-6],fall,77,1.86)
  },
} satisfies Sheet
