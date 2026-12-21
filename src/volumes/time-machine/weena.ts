import { brass, ivory, paint } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { ball, half, lit, PI, spark } from '../../world/workshop'
import { iron, leaf, mallow, mount, origin, posy, wreath } from './atelier'
import { arc, between, ease, hold, point, type Part, type Score } from './blocking'
import { bar, bend, carry, grasp, grass, lift, limp, match, meet } from './business'

const {sin,cos}=Math

function rescue(r:Score,t:Part,w:Part) {
  const [see,float,cramp,current,cry,wait,alarm,strip,wade,catchAt,tow,bank,rub,revive,
    check,leave,look]=r.script(
    [7,'The Traveller looks across the shallows.'],[7.067,'The bathers play in the stream.'],
    [7.142,'Weena doubles up with cramp.'],[7.215,'The quick current sweeps her downstream.'],
    [7.406,'Her hand breaks the surface as she calls.'],[7.484,'The others go on bathing.'],
    [7.555,'The Traveller realises they are not moving to help.'],[7.594,'Shed the heavy coat.'],
    [7.62,'Wade in downstream.'],[7.663,'Catch Weena by the arms.'],
    [7.682,'Draw her back with him.'],[7.712,'Lift her clear of the water.'],
    [7.719,'Kneel and rub her limbs.'],[7.77,'She stirs.'],
    [7.78,'Wait until she can sit up.'],[7.861,'Retrieve the coat and leave her.'],
    [7.965,'Weena turns to watch him go.'])
  t.path([see,-.551,-.83,'listen',2.811],[cry,'listen',2.932],[alarm,'brace',2.99],
    [strip,'pull'],[wade,'run'],[catchAt,-.481,-3.683,'kneel',1.546],[tow,'walk',1.321],
    [bank,-.416,-1.176,'kneel',1.501],[rub,'kneel'],[check,'kneel'],[leave,'walk'],[look,-1.563,2.132,'walk'])
  w.path([see,2.812,-3.637,'listen',-.24],[float,'dance'],[cramp,'brace'],
    [current,2.652,-3.68,'idle',half,.167,-1.456],[cry,1.834,-3.71,'reach',half,.174,-1.467],
    [wait,1.546,-3.708,'idle',half,.177,-1.531],[catchAt,1.041,-3.696,'idle',half,.192,-1.462],
    [tow,1.035,-3.643,'idle',half,.244,-1.443],[bank,.594,-1.149,'idle',half,.132,-half],
    [revive,'idle',half,-half],[check,.31,-1.12,'sit',-1.487],[leave,'sit'],[look,'listen',-.579])
  grass(r,w,check,look)
  w.expression('blink',p=>p>=tow&&p<revive?1:undefined)
  w.hand('right',cry,wait,p=>w.at('chest',-.581,.063,.313+.156*arc(p,cry,wait)))
  // Tow the shoulders, not the feet. Both bodies follow the real bed;
  // as the rescuer stands the shoulder line must rise with his hands.
  bend(t,p=>.402*hold(p,wade,catchAt,bank,check)+.562*hold(p,bank,rub,revive,check),r)
  r.posture(p=>{
    if(p<catchAt||p>=rub)return
    const mid=between(w.at('armL'),w.at('armR'),.5)
    const [x,,z]=point(t.root,0,0,.463)
    const y=(t.at('armL')[1]+t.at('armR')[1])*.5-.479
    w.root.position.x+=x-mid[0]
    w.root.position.y+=y-mid[1]
    w.root.position.z+=z-mid[2]
  })
  t.hand('right',catchAt,rub,()=>w.at('armR'))
  t.hand('left',catchAt,rub,()=>w.at('armL'))
  t.hand('right',rub,revive,p=>between(w.at('elbowL'),w.at('handL'),sin(p*214)**2))
  const coat=mount(r.s.live,'Discarded walking coat',[-.868,.083,-.991],0,m=>{
    m.bead(paint('damask',0x45434a),origin,[.286,.096,.191])
    m.bead(iron,[-.088,.012,.197],[.163,.077,.172])
    for(const k of signs)m.bead(brass,[.072*k,.085,.077],.012)
  })
  const wake=mount(r.s.live,'Wake in the shallows',origin,0,m=>{
    for(let i=0;i<3;i++)m.hoop(ivory,origin,.287+.132*i,.007,42,6)
  })
  r.frame(p=>{
    coat.visible=p>=strip&&p<leave
    wake.visible=p>=cramp&&p<bank
    wake.position.set(w.root.position.x-.621,-.209,w.root.position.z)
    wake.scale.setScalar(.634+.27*sin(p*47)**2+.516*arc(p,catchAt,bank))
  })
  for(let i=0;i<5;i++){
    const x=3.561+i*.917,z=-3.724+.527*sin(i)
    const bather=r.cast('eloi',[x,z],.631,'listen',{variant:i+1})
    bather.path([float,i%2?'dance':'kneel'],[wait,'walk'],[bank,x+.394,z-.68,'listen',2.413])
  }
}

function waning(r:Score,t:Part,w:Part) {
  const [trap,revulsion,dark,fear,moon,think,hands,returning,food,defend,refuge,back]=r.script(
    [1,'Look over his shoulder as though trapped.'],[1.695,'Recoil at the remembered touch.'],
    [2.017,'Look for the missing moon.'],[2.034,'Weena explains with nervous signs.'],
    [2.12,'A longer interval of darkness spreads.'],[2.251,'Test the second explanation.'],
    [2.524,'Examine the hem of Weena’s sleeve.'],[2.769,'Draw her back from the dark water.'],
    [2.835,'Remember the shape of the dish in the cavern.'],[3.365,'Raise a fist in self-defence.'],
    [3.413,'Survey the banks for shelter.'],[3.891,'Shiver at the thought of the last few nights.'])
  t.path([trap,'listen',-1.37],[revulsion,'brace',.78],[dark,'listen',2.417],[fear,'listen',1.416],
    [think,'kneel'],[returning,'walk'],[food,-.288,.23,'listen',2.711],[defend,'brace'],[refuge,'walk'],
    [back,-1.223,-.524,'listen',-1.971])
  w.path([trap,'listen'],[fear,'talk'],[moon,'brace'],[hands,'listen'],[returning,'walk'],
    [food,.287,.591,'listen',-2.628],[back,'brace'])
  w.hand('right',fear,moon,()=>w.at('head',-.114,.139,.181),true)
  grasp(r,t,'left',think,hands,returning,food,()=>w.at('elbowR'))
  t.look(p=>[-.49*arc(p,dark,think),.497*arc(p,refuge,back),.069*sin(p*131)*arc(p,back,4)])
  const dish=mount(r.s.live,'Memory of the covered dish',[.064,.721,-1.317],0,m=>{
    m.disc(ivory,origin,.283,.029)
    m.turn(paint('lacquer',0x893f32),origin,[[0,.262],[.187,.141],[.209,.052]],22)
    m.bead(brass,[0,.216,0],.031)
  })
  r.frame(p=>{
    r.s.exposure=1-.376*ease(p,moon,think)
    dish.visible=p>=food&&p<3
    dish.scale.setScalar(.047+.923*arc(p,food,3))
  })
}

function ford(r:Score,t:Part,w:Part) {
  const [crest,stop,show,explain,still,below,go,stars,tired,take,neck,sleep,hill,water,cross,climb,statue,look]=r.script(
    [7,'Walk on in the hush of evening.'],[7.094,'Weena pulls back towards the old hall.'],
    [7.155,'Point out the far pinnacles.'],[7.231,'Explain their refuge in signs.'],
    [7.375,'Listen to the stillness.'],[7.684,'Peer at the seemingly hollow ground.'],
    [8,'Set off together again.'],[8.123,'Stars come out overhead.'],
    [8.215,'Weena sinks with fatigue.'],[8.268,'Take her up in both arms.'],
    [8.377,'Her hands close about his neck.'],[8.415,'She closes her eyes.'],
    [8.496,'Start down the slope.'],[8.548,'Check suddenly at the little river.'],
    [8.621,'Wade across.'],[8.638,'Climb the opposite bank.'],
    [8.731,'Pass the headless figure.'],[8.83,'Look back for pursuers.'])
  t.path([crest,'walk'],[stop,-.398,-1.163,'listen',1.03],[show,'reach',-2.709],[explain,'talk',.566],
    [still,'listen'],[below,'kneel'],[go,'walk'],[tired,-.381,-1.269,'listen',.163],[take,'brace',.446],
    [neck,'talk',1.771],[hill,'walk'],[water,.33,-1.99,'brace',PI],[cross,'walk'],
    [climb,.33,-5.586,'walk'],[statue,3.776,-6.286,'walk'],[look,6.144,-6.49,'listen',.139])
  w.path([crest,'walk'],[stop,.551,-.796,'talk',-.916],[explain,'listen'],[go,'walk'],
    [tired,.024,-.976,'kneel',-2.174],[take,'embrace'])
  t.hand('right',show,explain,()=>t.at('head',-.199,.186,.302),true)
  lift(r,t,w,take,neck)
  w.expression('blink',p=>p>=sleep?1:undefined)
  t.look(p=>[-.327*arc(p,stars,tired),-.78*arc(p,statue,look),0])
  r.frame(p=>{r.s.exposure=1-.267*ease(p,go,stars)})
}

export function river(r:Score) {
  const rescueVisit=r.v.beat==='rescue'
  const t=r.cast('traveller',[-.551,-.83],[.433,-1.041])
  const w=r.cast('weena',[.446,-1.034],[-.551,-.83])
  if(rescueVisit)rescue(r,t,w)
  else if(r.v.beat==='waning')waning(r,t,w)
  else ford(r,t,w)
  r.s.view(-.492,3.109,-.089,-.896,rescueVisit?.863:1.297)
  r.follow(t,rescueVisit?'Safe on the bank':'At the ford',rescueVisit?1.342:1.938)
  if(r.v.turn)r.follow(w,'Weena',1.369,true)
}

function friendship(r:Score,t:Part,w:Part) {
  const [arrive,meetAt,gift,take,thanks,sit,smiles,sharing,kiss,reply,ask,name,go,follow,tired,
    call,alone,back,welcome]=r.script(
    [8,'Return from exploring in the afternoon.'],[8.166,'Weena runs up with a delighted cry.'],
    [8.217,'Present her chain of blossoms.'],[8.305,'Accept it on both palms.'],
    [8.388,'Show appreciation with a low bow.'],[8.462,'Sit together in the arbour.'],
    [8.551,'Exchange smiles.'],[8.659,'Pass a pair of flowers between them.'],
    [8.692,'Weena brings his hand to her lips.'],[8.72,'He returns the courtesy.'],
    [8.747,'Try a spoken question.'],[8.768,'Weena tells him her name.'],
    [9.026,'The Traveller sets off again.'],[9.054,'Weena hurries after him.'],
    [9.148,'She can go no farther.'],[9.168,'Call after the departing figure.'],
    [9.328,'He hesitates, then goes on alone.'],[9.731,'Return towards familiar ground.'],
    [9.924,'Watch for a glimpse of white and gold.'])
  t.path([arrive,-.731,1.241,'walk'],[meetAt,-.577,.437,'listen',1.347],[take,'embrace'],[thanks,'listen'],
    [sit,-.351,-.426,'sit',1.22],[ask,'sitTalk'],[name,'sit'],[go,-.639,.314,'walk'],
    [tired,-.386,2.479,'walk'],[alone,.611,5.113,'listen',PI],[9.502,'walk'],
    [back,1.994,8.724,'walk'],[welcome,.224,3.773,'listen',-2.936])
  w.path([arrive,.754,-.062,'listen',-1.17],[meetAt,'run'],[gift,.119,.576,'talk',-1.784],
    [thanks,'listen'],[sit,.318,-.424,'sit',-1.193,.113],[name,'sitTalk'],[go,'sit'],
    [follow,.348,.464,'run'],[tired,.198,1.817,'kneel',-.253],[call,'yearn'],[alone,'weep'],
    [9.621,'kneel'],[back,'listen'],[welcome,'run'],[9.997,.316,3.03,'embrace',.038])
  const garland=mount(r.s.live,'Weena’s garland',origin,0,m=>wreath(m,.188))
  const flowers=mount(r.s.live,'Passed blossoms',origin,0,m=>posy(m))
  bend(t,p=>.443*arc(p,take,sit)+.411*hold(p,smiles,sharing,ask,name),r)
  bend(w,p=>.214*hold(p,smiles,sharing,ask,name),r)
  w.hand('right',arrive,thanks,p=>between(w.at('chest',-.147,.037,.287),[-.251,1.132,.468],ease(p,meetAt,take)))
  t.hand('left',gift,sit,p=>between([-.206,1.119,.474],[-.419,1.408,.613],ease(p,take,thanks)))
  w.hand('right',sharing,kiss,[.039,1.021,-.321])
  t.hand('left',sharing,kiss,[.011,1.019,-.324])
  t.hand('left',kiss,reply,()=>w.at('lips',-.021,-.031,.081))
  w.hand('right',reply,ask,()=>t.at('lips',.047,-.047,.071))
  t.expression('smile',p=>.614*arc(p,smiles,name)+.432*arc(p,welcome,10))
  r.frame(p=>{
    garland.visible=p<go
    const at=p<take?w.at():t.at('leftHand')
    garland.position.set(...between(at,[-.141,.523,-.449],ease(p,thanks,sit)))
    garland.rotation.x=1.108*(1-ease(p,take,sit))
    flowers.visible=p>=smiles&&p<go
    flowers.position.set(...between(w.at(),t.at('leftHand'),ease(p,sharing,kiss)))
  })
}

function tears(r:Score,t:Part,w:Part) {
  const [reflect,upper,below,question,ask,confusion,refuse,shiver,press,tears,stop,comfort,
    smile,light]=r.script(
    [25,'Study Weena while reconsidering his theory.'],[25.598,'Compare her slight arm with his own.'],
    [25.837,'Indicate the race below ground.'],[26.034,'Check for both levers.'],
    [26.315,'Ask Weena about the underground people.'],[26.401,'She looks puzzled.'],
    [26.456,'She refuses to answer.'],[26.503,'Her whole frame shivers.'],
    [26.56,'He presses her.'],[26.617,'She bursts into tears.'],[26.724,'He stops abruptly.'],
    [26.798,'Lean close and offer a hand.'],[26.902,'Weena smiles and claps.'],
    [26.964,'Burn a single match for her.'])
  t.path([reflect,'sit',.811],[upper,'sit'],[below,'sitTalk'],[question,'sit'],
    [ask,'sitTalk'],[confusion,'sit'],[press,'sitTalk'],[stop,'sit'],[comfort,'sitTalk'],[smile,'sit'])
  w.path([reflect,'sit',-.871],[ask,'sitTalk'],[refuse,'sit',.161],[shiver,'sit'],
    [tears,'sitWeep',-.413],[smile,'sitTalk',-.874])
  t.hand('left',upper,25.728,()=>w.at('elbowR'))
  t.hand('right',below,25.971,()=>t.at('waist',-.027,-.236,.349),true)
  t.hand('right',question,ask,()=>t.at('waist',-.131,.093,.141))
  w.look(p=>[.213*arc(p,refuse,tears),.36*arc(p,confusion,refuse),.092*sin(243*p)*arc(p,shiver,tears)])
  bend(t,p=>.333*arc(p,stop,smile)+.326*arc(p,reflect,below),r)
  t.hand('left',comfort,smile,()=>w.at('armR',0,-.051,0))
  for(const k of signs)w.hand(k<0?'right':'left',smile,27,p=>w.at('chest',k*(.024+.17*sin(124*p)**2),.132,.273))
  t.hand('right',smile,27,[-.274,1.054,-.073])
  match(r,t,light,27)
}

export function arbourVisits(r:Score) {
  const t=r.cast('traveller',[-.397,-.426],.811,'sit')
  const w=r.cast('weena',[.341,-.424],-.87,'sit',{y:.113})
  const gift=r.v.beat==='friend'
  if(gift)friendship(r,t,w)
  else tears(r,t,w)
  r.s.view(.172,3.043,.038,-.42,1.037)
  r.follow(w,'Weena',1.244);r.follow(t,gift?'The gift of a garland':'An old novelty',1.394,true)
}

function aches(r:Score,t:Part,w:Part) {
  const [walk,trees,remember,take,hill,heel,limpAt,sight,delight,down,run,flower,pocket,
    puzzled,vase,pause]=r.script(
    [4,'Try one unpromising refuge after another.'],[4.137,'Judge the climb up a tree.'],
    [4.273,'Remember the polished pinnacles.'],[4.415,'Lift Weena onto the shoulder.'],
    [4.461,'Set off over the hills.'],[4.712,'The loose heel begins to give.'],
    [4.753,'Shorten the painful step.'],[4.87,'Pick out the palace against the sunset.'],
    [5,'Weena laughs from her high perch.'],[5.129,'Lower her at her request.'],
    [5.239,'She runs beside him.'],[5.311,'Dart out for a blossom.'],
    [5.456,'Tuck it into his pocket.'],[5.487,'Examine the curious new vase.'],
    [5.568,'Arrange the flowers.'],[5.884,'He looks down at the decorated coat and pauses.'])
  t.path([walk,'walk'],[trees,-1.446,-.194,'listen',-1.921],[remember,-.747,.217,'listen',-2.483],
    [take,'brace',.897],[hill,'walk'],[heel,.044,-1.041,'walk'],[sight,-.513,-2.838,'listen',-2.651],
    [down,'brace',.447],[run,'walk'],[pocket,-.392,-.111,'listen',.274],[pause,'listen',.536])
  w.path([walk,'walk'],[take,-.198,.716,'embrace',-.638],[hill,'sit'],[delight,'sitTalk'],
    [run,.479,-1.932,'run'],[flower,1.843,-1.053,'kneel',half],[5.381,'run'],
    [pocket,.151,.099,'reach',-1.736],[puzzled,'listen'],[vase,'reach'],[pause,'talk'])
  lift(r,t,w,take,hill,down,run,true)
  limp(r,t,limpAt,sight)
  const posies=mount(r.s.live,'Flowers for his pocket',[2.137,.387,-1.113],0,m=>posy(m))
  const stalks=mount(r.s.live,'On the verge',[2.132,0,-1.142],0,m=>{
    for(const k of signs){
      m.rod(leaf,origin,[k*.071,.263,.061],.011)
      mallow(m,[k*.071,.263,.061],.071)
    }
  })
  w.hand('right',flower,5.381,()=>point(stalks,.06,.351,.043))
  w.hand('right',5.406,5.722,()=>t.at('waist',.162,.118,.149))
  r.frame(p=>{
    posies.visible=p<pocket
    if(p>=flower)carry(posies,w)
    else{posies.position.set(2.137,.387,-1.113);posies.rotation.set(0,0,0)}
    t.part('A useful pocket').visible=p>=pocket
  })
  t.look(p=>[-.412*arc(p,trees,remember)+.413*ease(p,vase,pause),0,0])
  w.expression('smile',p=>.591*arc(p,delight,down))
}

export function hills(r:Score) {
  const t=r.cast('traveller',[-.63,-1.451],[-16,-30])
  const w=r.cast('weena',[.614,-1.411],[-.63,1.424])
  const {s,v}=r
  if(v.beat==='banstead'){
    const [climb,see,glint,advance,late,returning,welcome,morning,recognise,go]=r.script(
      [3,'Walk farther up the slope.'],[3.163,'Catch sight of the distant building.'],
      [3.328,'Shade the eyes against a green reflection.'],[3.504,'Begin to approach the palace.'],
      [3.536,'Stop in the failing light.'],[3.619,'Abandon the attempt and turn back.'],
      [3.669,'Return to Weena’s welcome.'],[3.72,'Morning finds him still hesitating.'],
      [3.874,'Turn deliberately away from the palace.'],[3.927,'Set off for the well.'])
    t.path([climb,'walk'],[see,-1.112,-2.347,'listen',-2.537],[advance,'walk'],[late,-1.347,-3.421,'listen'],
      [returning,'walk'],[welcome,-.247,-.931,'embrace',1.247],[morning,'listen',-2.477],
      [recognise,'listen',-.161],[go,'walk'],[3.999,.114,.84,'walk'])
    t.hand('left',glint,advance,()=>t.at('head',.06,.126,.137))
    w.path([returning,.946,.527,'run'],[welcome,.234,-.756,'embrace',-1.887],[morning,'listen'])
      .show(returning,go)
    r.frame(p=>{s.exposure=.938-.273*ease(p,late,welcome)+.411*ease(p,welcome,morning)})
    r.follow(t,'The south-western view')
  }else{
    if(v.beat==='pockets')aches(r,t,w)
    else{
      const [distance,scorn,turn,fear,refuge,weapon,torch,ram,open,weena,go]=r.script(
        [14,'Walk apart from Weena in thought.'],[14.522,'Suppress sympathy with a dismissive wave.'],
        [14.638,'Turn back to her.'],[14.889,'Draw together against the dark.'],
        [15.076,'Study the palace as a refuge.'],[15.131,'Test the heft of a piece of wood.'],
        [15.301,'Raise it like a torch.'],[15.543,'Try the motion of a battering ram.'],
        [15.577,'Imagine passing through the doors.'],[15.806,'Take Weena’s hand.'],
        [15.866,'Set out together towards the building.'])
      t.path([distance,'walk'],[scorn,-1.442,-.621,'listen',1.026],[turn,'walk'],[fear,-.421,.242,'listen',1.166],
        [refuge,'listen',-2.721],[weapon,'kneel'],[torch,'reach'],[ram,'brace'],[open,'listen'],
        [weena,'talk',1.029],[go,'walk'],[15.993,-1.377,-2.187,'walk'])
      w.path([distance,'dance'],[turn,'listen'],[fear,'walk'],[refuge,.448,.617,'listen',-1.771],
        [weena,.189,.472,'listen',-1.577],[go,'walk'],[15.993,-.812,-2.531,'walk'])
      const stick=mount(s.live,'A possible ram',origin,0,m=>m.rod(iron,[0,-.28,0],[0,.663,0],.042))
      r.frame(p=>{
        stick.visible=p>=weapon&&p<open
        carry(stick,t);stick.rotateX(half*ease(p,torch,ram))
      })
      meet(t,w,weena,go,[.179,1.055,.347])
    }
    r.follow(t,'Over Combe Wood')
    r.follow(w,'Weena',1.391,true)
  }
  s.view(1.113,4.576,-.406,-1.411,1.282)
}

function night(r:Score,t:Part,w:Part) {
  const [stop,scan,lower,sit,wood,stay,sleep,coat,watch,stars,milky,red,planet,
    world,drift,forget,shiver,friend,away]=r.script(
    [9,'Halt with Weena on his shoulder.'],[9.123,'Look left and right along the wood.'],
    [9.263,'Lower the sleeping Weena gently.'],[9.316,'Sit down on the turf.'],
    [9.451,'Study the dark gaps between the trees.'],[9.903,'Decide to stay in the open.'],
    [10,'Find Weena asleep.'],[10.063,'Wrap her in his jacket.'],[10.091,'Settle down beside her.'],
    [10.275,'Search the unfamiliar stars.'],[10.613,'Trace the familiar band overhead.'],
    [10.722,'A red star shines above the wood.'],[10.862,'Find the steadier light of a planet.'],
    [11,'The watcher sinks back under the immensity.'],[11.129,'Follow the long drift of the heavens.'],
    [11.556,'Let the hand fall.'],[11.782,'Shudder at the sudden recognition.'],
    [11.883,'Look down at Weena.'],[11.966,'Put the thought away.'])
  t.path([stop,'listen',2.971],[scan,'listen',-2.319],[lower,'brace',1.256],
    [sit,-.637,0,'sit',1.267],[wood,'sit',2.293],[stay,'sit',1.712],[sleep,'kneel',1.48],
    [watch,'sit',1.916],[world,'sit',2.441],[friend,'sit',1.327])
  grass(r,t,sit,sleep)
  grass(r,t,watch,12)
  w.path([stop,.612,.223,'idle',0,.132,-half]).expression('blink',()=>1)
  lift(r,t,w,stop,stop,lower,sit,true)
  const blanket=mount(r.s.live,'A coat for a blanket',[.617,.217,-.264],0,m=>{
    m.bead(paint('damask',0x40464e),origin,[.249,.171,.467],29,16)
    for(let k=0;k<4;k++)m.bead(brass,[0,.168,-.144+k*.089],.015)
  })
  t.hand('right',coat,watch,p=>between(t.at('chest',-.16,.147,.16),[.267,.362,-.289],ease(p,coat,watch)))
  const star=ball(r.s.live,lit(0xff704b,3),.518,.511,.517,-22,28.413,-86)
  const flare=spark(r.s.live,-22,28.413,-86,0xf56d46,5.367)
  r.frame(p=>{
    const wrap=ease(p,coat,watch)
    blanket.visible=p>=coat
    blanket.position.set(...between(t.at(),[.617,.217,-.264],wrap))
    blanket.scale.z=.423+.577*wrap
    star.scale.setScalar(.494+.287*arc(p,red,planet))
    flare.visible=p>=red
    t.part('waist').rotateZ(.061*sin(139*p)*arc(p,shiver,friend))
  })
  t.hand('right',milky,red,p=>t.at('head',-.273+.52*ease(p,milky,red),.422,.211),true)
  t.look(p=>[-.668*hold(p,stars,milky,forget,shiver)+.483*arc(p,friend,away),.523*arc(p,drift,forget),0])
  r.follow(w,'Asleep under strange stars',.687,true)
}

function brush(r:Score,t:Part,w:Part) {
  const [leave,plan,gather,full,tired,wood,halt,behind,unsafe,think,drop,idea]=r.script(
    [1,'Leave the museum at sunset.'],[1.155,'Point towards the wood across their path.'],
    [1.392,'Gather dry sticks and grass.'],[1.46,'Balance an armful of litter.'],
    [1.546,'Weena falls behind.'],[1.652,'Night overtakes them at the wood.'],
    [1.703,'She begs him to stop.'],[2,'Three crouching figures show behind the bushes.'],
    [2.14,'Glance through the tall grass.'],[2.364,'Consider a lighted passage through the trees.'],
    [2.725,'Put the sticks down to free his hands.'],[2.774,'Turn back with the idea of lighting them.'])
  t.path([leave,'walk'],[plan,-.491,-.613,'listen',2.714],[gather,-1.417,-.151,'kneel',-.571],
    [full,'embrace'],[wood,-.763,1.344,'listen',.213],[halt,'listen',-2.671],[behind,'listen',2.991],
    [unsafe,'brace'],[think,'listen',-.726],[drop,-1.015,.742,'kneel',-2.479],[idea,'listen'])
  w.path([leave,'walk'],[gather,.634,-.397,'listen',-1.411],[tired,'walk'],[wood,.314,.947,'weep',-1.76],
    [halt,'talk'],[behind,'brace'],[idea,'listen'])
  const pile=mount(r.s.live,'Brushwood in his arms',origin,0,m=>{
    for(let i=0;i<17;i++)m.rod(i%3?leaf:iron,[-.438,.113*sin(i),.08*cos(i)],[.31+.1*cos(i),.11*sin(i+1),.101*cos(i+1)],.018,.008)
  })
  r.frame(p=>{
    pile.position.set(...between([-1.782,.107,.151],t.at('chest',0,.062,.313),hold(p,gather,full,drop,idea)))
    pile.rotation.y=t.root.rotation.y
  })
  for(const k of signs)t.hand(k<0?'right':'left',1.428,drop,()=>point(pile,.207*k,-.073,.033))
  bar(r,t,leave,gather)
  for(const [i,x] of [-2.881,.638,2.681].entries()){
    r.cast('morlock',[x,-5.219],.193,'crouch',{variant:2+i}).show(behind)
      .path([behind,'crouch'],[unsafe,'walk'],[think,x*.873,-4.421,'crouch',[0,1.23]])
  }
  r.s.point(r.v.turn!,'Among the black bushes',.612,-5.281,1.249)
}

export function overlook(r:Score) {
  const t=r.cast('traveller',[-.637,0],.867)
  const w=r.cast('weena',[.612,.223],-.97)
  if(r.v.beat==='brush')brush(r,t,w)
  else night(r,t,w)
  r.s.view(-.898,4.423,-.092,-.33,1.175)
  r.follow(t,'Above the wood',1.612)
}
