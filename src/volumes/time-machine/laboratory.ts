import type { Group } from 'three'
import { ivory } from '../../furniture/finishes'
import type { Point } from '../../world/stage'
import { ball, half, PI } from '../../world/workshop'
import { iron, mount, origin } from './atelier'
import { arc, between, ease, hold, mix, point, ramp, type Score } from './blocking'
import { bend, carry, limp } from './business'
import { after, before, dinner, seats } from './house'
import { machine, type Machine } from './machine'
import { door } from './richmond'
import { listen, supper, thursday, watchGesture } from './salon'

const {sin,cos}=Math

export function passage(r:Score) {
  const {s,v}=r
  if(v.beat==='slippers'){
    const [smile,pockets,out,step,look,ask,trick,story,returning,stop]=r.script(
      [50,'Turn with a smile for the whole room.'],[50.295,'Bury both hands in the trouser pockets.'],
      [50.511,'Leave the listeners through the open door.'],[50.661,'Shuffle along the long passage.'],
      [51,'The Psychologist looks from chair to chair.'],[51.536,'Ask the others what he has fetched.'],
      [52,'The doctor suggests sleight of hand.'],[52.262,'Filby starts his tale of a conjuror.'],
      [52.559,'The inventor comes back carrying a little framework.'],[52.86,'Filby gives up in mid-gesture.'])
    const host=r.cast('traveller',[-6.18,-2.09],-.251)
    host.path([smile,'listen',-2.318],[pockets,'listen',-.051],[out,'walk'],
      [step,-6.19,-.39,'walk'],[50.987,5.68,-.39,'walk'],[look,5.841,-2.129,'walk'],
      [51.413,7.446,-4.723,'reach',1.628],[ask,'walk'],[trick,5.824,-2.3,'walk'],
      [story,5.7,-.378,'walk'],[returning,-1.418,-.392,'walk'],
      [stop,-6.197,-.399,'walk'],[52.992,-6.126,-3.537,'listen',PI])
    host.expression('smile',p=>.41*hold(p,smile,pockets,step,look))
    for(const k of [-1,1])host.hand(k>0?'left':'right',pockets,look,()=>host.at('waist',k*.168,.017,.134))
    host.hand('right',ask,53,()=>host.at('chest',-.18,.08,.349))
    const model=machine(s,v,[0,0,0],.22,'scale')
    r.frame(p=>{model.root.visible=p>=ask;model.root.position.set(...host.at('rightHand',0,.025,0))})
    const company=thursday.slice(1).map((who,i)=>{
      const [x,z,a]=seats[i+1]
      return r.cast(who,[x,z],a,'sit')
    })
    listen(r,company,[ask,trick,4],[trick,story,2],[story,stop,1])
    company[4].look(p=>[0,.526*sin(p*9.38)*arc(p,look,trick),0])
    company[1].hand('left',story,stop,()=>company[1].at('chest',.231,.123,.299))
    s.view(-.77,.228,-3.932,-.446,1.293)
    r.follow(host,'In the long passage');r.follow(company[1],'Filby’s unfinished anecdote',1.5,true)
  }else{
    const [halt,walk,sore,paper,date,time,hear,wait,sniff,open,meal,returning]=r.script(
      [5,'Stand dazed at the passage mouth.'],[5.064,'Start down the corridor.'],
      [5.164,'Take the weight off the bad heel.'],[5.298,'Halt before the newspaper table.'],
      [5.397,'Bend over the date.'],[5.461,'Check the little timepiece.'],
      [5.588,'Listen to the rattle of plates.'],[5.675,'Hesitate outside the dining room.'],
      [5.743,'Draw in the smell of meat.'],[5.809,'Open the dining-room door.'],
      [5.914,'A last glance at the dinner.'],[5.934,'Turn from the memory to the listeners.'])
    const host=r.cast('traveller',[-1.213,-.211],-half)
    host.path([halt,'idle'],[walk,'walk'],[sore,-2.611,-.217,'walk'],[paper,-4.603,.134,'listen',-.054],
      [time,'listen',-.636],[hear,'walk'],[wait,-7.153,.831,'listen',.08],[sniff,'listen',-.194],
      [open,'reach',0],[meal,-7.163,1.943,'listen',.141],[returning,'talk',.216])
    limp(r,host,walk,paper)
    bend(host,p=>.39*hold(p,paper,date,time,hear),r)
    host.look(p=>[.181*arc(p,date,hear)-.23*arc(p,sniff,open),0,.072*arc(p,wait,sniff)])
    const panel=door(r,-8.356,1.5,2.348,0,p=>-ease(p,open,5.856))
    host.hand('left',open,5.825,()=>point(panel,1.644,1.112,-.086))
    const guests=supper.slice(1).map((who,i)=>{
      const [x,z,yaw]=dinner[i+1]
      return r.cast(who,[x,z],yaw,'sit')
    })
    listen(r,guests,[hear,open,4],[open,meal,0],[meal,returning,2])
    s.view(-6.439,-.687,-3.341,-.139,1.214)
    r.follow(host,'In the long passage')
  }
}

function procession(r:Score,m:Machine,light:Group) {
  const {v,s}=r
  const old=v.beat==='evidence'
  const [begin,take,through,shadow,follow,see,inspect,reachAt,confirm,reply,gesture,end,exit,finish]=old?
    r.script([16,'Turn for the passage.'],[16.04,'Raise the lamp.'],[16.128,'Carry its red glow across the threshold.'],
      [16.174,'A flicker picks out the doorposts.'],[16.207,'The others follow into the room.'],
      [16.243,'At the far corner the machine comes into view.'],[16.596,'The narrator tests the solid rail.'],
      [16.841,'Bend to see the stained ivory and moss.'],[16.948,'Follow the bend in the rail.'],
      [17,'Put the lamp down on the bench.'],[17.172,'Run the free hand along the damaged metal.'],
      [17.314,'Turn back to assure the guests.'],[17.717,'Pick the lamp up once more.'],
      [17.886,'Lead them towards the smoking room in silence.']):
    r.script([22,'Offer to show them the full-size apparatus.'],[22.097,'Lift the shaded lamp from the table.'],
      [22.155,'Lead the way in from the long passage.'],[22.242,'Swing the light through the draught.'],
      [22.379,'The others follow his silhouette.'],[22.444,'Gather round the unfinished saddle.'],
      [22.615,'Inspect the ivory and nickel fittings.'],[22.788,'The narrator goes to the unfinished spars.'],
      [22.912,'He lifts the loose twisted quartz from the bench.'],[23,'The doctor suggests another ghost.'],
      [24.302,'Hold the lamp high.'],[24.463,'The inventor declares his intention.'],
      [25,'The narrator peers over the doctor’s shoulder.'],[26.659,'Filby winks across at him.'])
  const host=r.cast('traveller',[5.769,-2.619],-.349)
  const destination:Point=old?[3.532,-9.374]:[7.479,-5.908]
  const marks:Point[]=old?[[2.152,-8.906],[3.687,-7.582],[5.724,-8.437],[1.463,-7.415],[5.741,-7.131],[6.718,-8.729]]:
    [[8.967,-6.482],[9.794,-5.718],[7.419,-4.387],[9.916,-4.144],[6.129,-5.748],[9.884,-3.051]]
  host.path([begin,'talk',.12],[through,'walk'],[see,old?4.781:6.575,-4.797,'walk'],
    [inspect,...destination,'listen',old?after:before])
  const crew=(old?supper:thursday).slice(1).map((who,i)=>{
    const x=5.517+i%2*.69,z=-1.072+Math.floor(i/2)*.706
    const person=r.cast(who,[x,z],[5.811,-4.322],'listen',{delay:.38*i})
    const start=mix(follow,see,i*.095),arrive=mix(see,inspect,.54+i*.09)
    person.path([start,'walk'],[mix(start,arrive,.388),x,-3.092,'walk'],[arrive,...marks[i],'listen',destination])
    return person
  })
  const [narrator,filby,doctor]=crew
  const putDown=(p:number)=>old?hold(p,reply,gesture,exit,finish):0
  const lampHand=(p:number)=>{
    const up=old?.528*arc(p,take,see):.524*hold(p,gesture,end,exit,finish)
    return between(host.at('chest',-.282,.084+up,.35),[4.223,1.079,-10.858],putDown(p))
  }
  host.hand('right',begin,old?17.121:Infinity,lampHand)
  if(old)host.hand('right',17.817,18,lampHand)
  r.frame(p=>{
    const f=putDown(p)
    light.position.set(...between(host.at('rightHand',0,-.134,.013),[4.216,.923,-10.975],f))
    light.rotation.z=.082*sin(p*103)*arc(p,through,follow)
    light.rotation.x=.149*arc(p,take,shadow)
  })
  if(old){
    narrator.hand('right',inspect,confirm,()=>point(m.rig,-.431,.922,.372))
    bend(narrator,p=>.481*hold(p,16.512,inspect,reachAt,reply),r)
    host.path([reply,'walk'],[17.087,4.124,-10.018,'reach',-.322],
      [gesture,3.584,-9.788,'reach',-1.819],[end,'talk',-.61],[exit,'walk'],
      [17.817,4.125,-10.082,'reach',.002],[finish,'walk'],[17.985,5.874,-2.441,'walk'])
    bend(host,p=>.52*hold(p,17.122,gesture,17.305,end),r)
    host.hand('right',gesture,end,p=>point(m.rig,.441+.09*arc(p,gesture,end),.916-.131*arc(p,gesture,end),mix(.052,.411,ease(p,gesture,end))))
    for(const [i,guest] of crew.entries())guest.path([finish+i*.008,'walk'],[17.997,5.44+(i%2)*.73,-3.626-Math.floor(i/2)*.773,'walk'])
  }else{
    narrator.path([reachAt,8.967,-6.482,'walk'],[22.846,6.142,-8.739,'walk'],
      [confirm,5.319,-10.461,'reach',PI],[22.969,'listen',2.207],[reply,'walk'],[23.586,6.914,-7.29,'listen',.961],
      [exit,'listen',1.176],[26,'listen',1.973])
    const quartz=s.live.getObjectByName('Loose quartz spar')!
    const rest=quartz.position.toArray()
    bend(narrator,p=>.366*hold(p,22.871,confirm,22.932,22.969),r)
    narrator.hand('right',confirm,23.06,p=>between(rest,[5.482,1.552,-10.349],ease(p,confirm,22.969)))
    r.frame(p=>{
      const f=hold(p,confirm,22.969,reply,23.06)
      quartz.position.set(...between(rest,narrator.at(),f))
      quartz.rotation.z=.933*f
    })
    doctor.do(reply,24,'talk')
    host.do(24,exit,'talk')
    filby.look(p=>[0,.332*ease(p,26,finish),.148*arc(p,finish,27)])
    filby.expression('blink',p=>p>=finish?hold(p,finish,26.726,26.824,26.933):undefined)
  }
  s.view(4.046,-5.143,5.809,-2.822,1.356)
  s.follow(v.line,old?'The bent rail':'An unfinished invention',m.rig,1.518)
  r.follow(host,'The Time Traveller',1.86,true)
}

function crossing(r:Score,start:number,end:number,back:boolean) {
  const watchett=r.cast('watchett',[1.124,-7.011],half,'walk')
  const f=(p:number)=>back?1-ramp(p,start,end):ramp(p,start,end)
  const distance=(p:number)=>11.081*f(p)
  watchett.show(start,end).stride(distance).cue((p,pose)=>{
    watchett.root.position.x=1.124+distance(p)
    return pose
  })
  door(r,12,-8.061,2.104,-half,p=>-ease(f(p),.71,.905))
  return watchett
}

function firstRide(r:Score,m:Machine) {
  const [survey,bar,replace,tap,screws,oil,mountAt,take,first,brake,fall,check,clock,
    grip,lurch,dim,arrive,doorAt,pass,full,night,day,blur,race]=r.script(
    [1,'Inspect the assembled frame from its side.'],[1.286,'Compare the short nickel rod to its socket.'],
    [1.338,'Fit the longer replacement.'],[1.465,'Give the frame a final tap.'],
    [1.482,'Test the screw heads.'],[1.503,'Oil the quartz spar.'],[1.537,'Swing into the saddle.'],
    [1.65,'Take one handle in each hand.'],[1.706,'Press the starter.'],[1.732,'Press the stop almost at once.'],
    [1.747,'Reel forward at the abrupt check.'],[1.792,'Search for a change in the workshop.'],
    [1.9,'Look up at the regulator, five hours ahead.'],[2.042,'Put both hands on the starter.'],
    [2.102,'Drive the handle over with a thud.'],[2.138,'The workshop dims.'],
    [2.191,'Mrs Watchett comes in.'],[2.279,'She crosses straight towards the garden.'],
    [2.461,'She shoots out of the open door.'],[2.478,'Force the lever to its full travel.'],
    [2.546,'The first night cuts the light.'],[2.611,'Daylight returns.'],
    [2.661,'The laboratory dims again.'],[2.844,'The racing days blur together.'])
  const pilot=m.pilot!,{s}=r
  pilot.path([survey,-.971,.038,'listen',half,0],[bar,'pull'],[replace,'reach'],
    [tap,'listen'],[screws,'reach'],[oil,'pull'],[mountAt,'brace'],[1.56,0,0,'drive',0,.192],
    [fall,0,0,'drive',0,.21,.187,-.117],[check,0,0,'drive',0,.192,.0,.0])
  const rod=mount(s.live,'The short nickel rod',origin,0,w=>w.rod(iron,[0,-.196,0],[0,.196,0],.015))
  const droplet=ball(s.live,0xf9b339,.012,.021,.012,0,0,0)
  pilot.hand('right',bar,1.399,()=>point(m.rig,-.483,1.077,.038))
  pilot.hand('right',tap,oil,p=>point(m.rig,-.451,.992+.143*arc(p,tap,screws),-.08))
  pilot.hand('right',oil,mountAt,()=>point(m.rig,-.512,1.291,-.469))
  r.frame(p=>{
    rod.visible=p>=bar&&p<1.399
    carry(rod,pilot)
    rod.scale.y=1+.065*ease(p,replace,1.383)
    droplet.visible=p>=oil&&p<mountAt
    droplet.position.set(...point(m.rig,-.516,1.297-.177*ease(p,oil,mountAt),-.476))
  })
  const run=(p:number)=>24*ease(p,first,1.742)+121*ramp(p,lurch,3)**2
  m.drive(p=>({phase:run(p),sway:.064*arc(p,first,check)+.037*ease(p,lurch,full),
    right:-.56-.511*hold(p,first,1.714,brake,1.749)-.272*ease(p,lurch,dim)-.39*ease(p,full,night),
    left:-.714-.426*arc(p,brake,fall),glow:.413+.91*arc(p,first,fall)+.522*ease(p,dim,full)}))
  m.steer(pilot,take,grip)
  pilot.hand('right',grip,3,()=>m.grip(0,.316))
  pilot.hand('left',grip,3,()=>m.grip(0,.39))
  pilot.look(p=>[.39*arc(p,fall,check)-.501*hold(p,clock,1.942,2,grip),.91*arc(p,check,2)-.417*arc(p,doorAt,pass),0])
  const maid=crossing(r,arrive,pass,false)
  const wash=s.lightAt(7.776,3.03,-4.327,0xe1f2ff,0,11)
  r.frame(p=>{
    const future=ease(p,lurch,dim)
    const days=hold(p,night,2.591,day,blur)
    const flicker=arc(p,blur,race)*cos(96*p)
    wash.intensity=8*future+17*(1-days)+7*flicker
    s.exposure=1-.27*future-.35*days+.084*flicker+.183*ease(p,race,3)
  })
  s.view(5.58,-4.117,...before,1.171)
  r.follow(pilot,'The starting lever',1.53)
  r.follow(maid,'Mrs. Watchett at the garden door',1.858,true)
}

function retrace(r:Score,m:Machine) {
  const [odd,remember,returning,invert,open,glide,vanish,flash]=r.script(
    [2,'The rider turns towards the garden.'],[2.204,'Recall the housekeeper’s outward course.'],
    [2.347,'Reverse the gauges through that minute.'],[2.481,'Lean over for a better look.'],
    [2.612,'The garden door swings back.'],[2.666,'Mrs Watchett retraces her exact steps backwards.'],
    [2.847,'She disappears behind the inner door.'],[2.867,'A fleeting image of Hillyer crosses the threshold.'])
  const pilot=m.pilot!
  pilot.look(p=>[.126*arc(p,odd,remember)+.21*arc(p,invert,open),.841-.892*ease(p,glide,vanish),0])
  m.drive(p=>({phase:119*(1-ease(p,returning,3)),sway:.034*(1-ease(p,invert,3)),
    left:-1.137+.48*ease(p,flash,3),glow:.89-.463*ease(p,open,3)}))
  m.steer(pilot)
  crossing(r,glide,vanish,true)
  r.cast('hillyer',[5.836,-2.167],PI,'walk').show(flash,2.967)
    .path([flash,'walk'],[2.967,5.957,-5.536,'walk'])
  r.s.view(5.538,-8.997,...after,1.171)
  r.follow(pilot,'The returning machine',1.527)
}

function stop(r:Score,m:Machine) {
  const [brake,look,dismount,sit,tremble,calm,recall,there,here,compare]=r.script(
    [3,'Check the return lever and stop.'],[3.073,'Survey the familiar tools.'],
    [3.339,'Slide shakily off the saddle.'],[3.428,'Sit on the stool by the instrument bench.'],
    [3.501,'Tremble from shoulders to feet.'],[3.612,'Steady both hands on the knees.'],
    [4,'Start up at the discrepancy.'],[4.071,'Indicate the original south-east station.'],
    [4.291,'Swing the arm to the north-west corner.'],[4.55,'Measure the displacement between the two.'])
  const host=r.cast('traveller',after,.683,'drive',{y:.192})
  host.path([brake,'drive'],[look,'drive'],[dismount,'brace'],[3.386,3.273,-10.061,'walk'],
    [sit,4.412,-10.252,'sit',.14],[recall,'sit',-.122],[there,'sit',.306],[here,'sit',-.984],[compare,'sit',-.192])
  m.drive(p=>({phase:3*(1-ease(p,brake,look)),left:-1.082+.411*ease(p,brake,look)}))
  m.steer(host,brake,dismount)
  host.look(p=>[.083*sin(123*p)*arc(p,tremble,calm),.623*arc(p,look,dismount),0])
  host.hand('left',there,4.917,p=>[4.881-.942*ease(p,here,compare),1.141,-9.877])
  r.frame(p=>{host.part('waist').rotateZ(.051*sin(166*p)*arc(p,tremble,calm))})
  r.s.view(4.362,-6.523,...after,1.097)
  r.follow(host,'On the workshop stool',1.59)
  r.s.point(r.v.turn!,'The north-west corner',...after,1.4)
}

function visitor(r:Score,m:Machine) {
  const [cab,tale,night,decide,servant,enter,look,touch,tip,startle,leave,meet,gear,laugh,shake,busy]=r.script(
    [19,'Share a moving cab with the Editor.'],[19.03,'The Editor dismisses the story with a wave.'],
    [19.191,'The narrator lies awake in thought.'],[19.239,'Sit up with a decision.'],
    [19.299,'The servant directs him to the workshop.'],[19.371,'Step into the empty room.'],
    [19.424,'Stop to stare at the machine.'],[19.472,'Reach for the ivory control.'],
    [19.506,'The entire frame rocks at his touch.'],[19.586,'Recoil and draw back his hand.'],
    [19.712,'Retreat through the passage.'],[19.745,'Meet the inventor in the smoking room.'],
    [19.819,'Notice the camera and knapsack.'],[19.885,'The busy host laughs.'],
    [19.911,'Shake the proffered elbow.'],[19.941,'The inventor indicates the workshop.'])
  const carriage=r.s.live.getObjectByName('The station cab')!
  const narrator=r.cast('narrator',[1.693,15.892],half,'sit')
  const editor=r.cast('editor',[2.817,16.15],-half,'sitTalk',{hat:true}).show(cab,night)
  editor.hand('left',tale,night,p=>editor.at('chest',.121,.186*arc(p,tale,night),.216))
  narrator.look(p=>[.252*arc(p,tale,night),0,0])
  // One narrator, even during the cuts back to the previous night.
  r.posture(p=>{
    if(p>=night)return
    narrator.root.position.set(...point(carriage,-.761,.581,-.153))
    editor.root.position.set(...point(carriage,.329,.581,.134))
  })
  r.cast('servant',[5.017,-.288],[5.719,-2.102],'talk').show(servant,enter)
  narrator.path([night,7.338,7.803,'idle',half,.721,-half],[decide,7.338,7.803,'sit',PI,.19],
    [19.298,'sit'],[servant,5.342,.514,'walk'],[enter,5.788,-2.86,'walk'],
    [look,3.04,-9.053,'listen',-2.94],[touch,'reach'],[tip,'pull'],[startle,'brace'],
    [19.654,3.664,-8.156,'walk'],[leave,5.776,-2.387,'walk'],[19.729,5.763,-.224,'walk'],
    [19.743,-6.216,-.376,'walk'],[meet,-6.21,-2.374,'walk'],[gear,-6.881,-4.641,'listen',1.248],
    [shake,-5.967,-4.044,'reach',1.328],[busy,'listen'])
  const host=r.cast('traveller',[-5.404,-4.189],-1.84,'listen',{prop:'camera'}).show(meet)
  host.do(laugh,shake,'talk').do(busy,20,'talk')
  host.hand('right',gear,20,()=>host.at('chest',-.362,-.043,.263))
  host.hand('left',gear,20,()=>host.at('chest',.374,-.048,.227))
  narrator.hand('right',shake,busy,()=>host.at('elbowL'))
  bend(narrator,p=>.243*hold(p,look,touch,19.563,startle),r)
  narrator.hand('right',touch,startle,p=>between(narrator.at('chest',-.212,-.099,.173),m.grip(1),ease(p,touch,tip)))
  m.drive(p=>{
    const w=arc(p,tip,19.681)
    return {roll:.112*sin(99*(p-tip))*w,pitch:.063*cos(91*(p-tip))*w,left:-.73-.149*arc(p,touch,startle)}
  })
  r.s.view(1.667,13.21,2.148,16.014,1.671)
  r.follow(narrator,'A touch of the lever')
}

export function departure(r:Score) {
  const [ask,answer,hesitate,scan,time,papers,offer,leave,agree,nod,slam,sit,read,advertisement,
    check,rise]=r.script(
    [20,'The narrator challenges the inventor to his face.'],[21,'Look him directly in the eye.'],
    [21.167,'Break the gaze.'],[21.206,'Search the room with a glance.'],
    [21.298,'Ask for half an hour.'],[21.546,'Indicate the magazines with a laden arm.'],
    [21.627,'Promise proof by lunch.'],[21.891,'Ask to be excused.'],[22,'The narrator consents.'],
    [22.137,'The inventor nods and hurries down the corridor.'],[22.227,'The laboratory door slams.'],
    [22.31,'The narrator sits down.'],[22.362,'Lift the paper.'],[22.503,'A finger stops on an advertisement.'],
    [22.728,'Consult the watch for the appointment.'],[22.873,'Rise and hurry towards the laboratory.'])
  const host=r.cast('traveller',[-5.404,-4.189],[-6.881,-4.641],'listen',{prop:'camera'})
  const narrator=r.cast('narrator',[-6.881,-4.641],[-5.404,-4.189],'talk')
  host.path([answer,'talk'],[hesitate,'listen'],[time,'talk'],[offer,'talk'],[agree,'listen'],
    [nod,'walk'],[22.164,-6.184,-1.847,'walk'],[22.177,-6.12,-.165,'walk'],
    [22.213,5.77,-.164,'walk'],[slam,5.774,-3.103,'listen',PI])
  host.look(p=>[.273*arc(p,nod,22.172),.816*arc(p,scan,time),0])
  host.hand('left',papers,offer,[-5.579,1.46,-4.661])
  door(r,4.677,-2,2.254,0,p=>1-ease(p,slam,22.246))
  narrator.path([ask,'talk'],[answer,'listen'],[leave,'listen'],[agree,'talk'],[nod,'walk'],
    [22.246,-7.411,-6.468,'listen',-2.533],[sit,-7.458,-7.169,'sit',2.129],
    [read,'read'],[check,'sit'],[rise,-6.966,-7.043,'walk'],[22.913,-6.231,-1.891,'walk'],
    [22.934,-6.134,-.359,'walk'],[22.989,5.68,-.319,'walk'],[22.999,5.764,-1.528,'listen',PI])
  const paper=mount(r.s.live,'Daily paper',origin,0,m=>{
    m.block(ivory,origin,[.387,.344,.008],.004)
    for(let j=0;j<19;j++)for(const k of [-1,1])m.block(iron,[k*.089,.144-j*.016,-.005],[.153,.002,.002])
  })
  narrator.hand('right',advertisement,check,()=>narrator.at('chest',.032,.112,.351),true)
  r.frame(p=>{
    paper.visible=p>=read&&p<rise
    paper.position.set(...narrator.at('leftHand',-.123,.045,.035))
    paper.rotation.set(.439,narrator.root.rotation.y,0,'YXZ')
  })
  watchGesture(r,narrator,check,rise)
  r.s.view(-6.69,-6.337,-6.231,-4.283,1.227)
  r.follow(host,'Camera and knapsack');r.follow(narrator,'The narrator’s promise',1.511,true)
}

function vanishing(r:Score,m:Machine) {
  const [handle,cry,click,gust,shards,empty,apparition,turn,rub,gone,dust,roof,shock,
    garden,arrive,exchange,ask,reply]=r.script(
    [23,'Take the handle on the passage door.'],[23.072,'The rider’s exclamation breaks off.'],
    [23.133,'The control clicks over.'],[23.168,'The door flies open against a gust.'],
    [23.216,'The skylight blows in and the shards fall.'],[23.345,'Search the draughty room.'],
    [23.394,'An attenuated rider comes briefly into view.'],[23.433,'The black-and-brass frame spins through his outline.'],
    [23.688,'Rub the eyes as the afterimage vanishes.'],[23.758,'Leave the bench visible through empty air.'],
    [23.797,'The dust settles.'],[23.913,'Look up at the broken pane.'],
    [24,'Stop in bewilderment.'],[24.731,'The door into the garden opens.'],
    [24.872,'The manservant appears.'],[25,'The two men turn to each other.'],
    [25.556,'The narrator points to the way out.'],[26,'The servant shakes his head.'])
  const {s}=r
  const panel=door(r,4.677,-2,2.254,0,p=>ease(p,gust,shards))
  const narrator=r.cast('narrator',[6.441,-1.489],PI)
  narrator.path([handle,'pull'],[gust,'brace'],[shards,'walk'],[empty,5.711,-3.541,'walk'],
    [apparition,4.476,-7.354,'listen',-2.39],[rub,'weep'],[gone,'listen',-2.473],
    [garden,'listen',-1.812],[arrive,'listen',half],[ask,'talk',half],[reply,'listen'])
  narrator.hand('right',handle,gust,()=>point(panel,2.111,1.117,.09))
  narrator.look(p=>[-.671*arc(p,roof,shock),.614*arc(p,shock,garden),-.126*arc(p,gust,shards)])
  const traveller=m.pilot!
  traveller.do(cry,click,'sitTalk')
  m.drive(p=>({phase:133*ease(p,click,gone),fade:ease(p,turn,gone),right:-.581-.561*ease(p,cry,click)}))
  m.steer(traveller)
  r.frame(p=>{m.root.visible=p<gust||p>=apparition&&p<gone})
  const grit=Array.from({length:37},(_,i)=>ball(s.live,i%2?0xc09b69:0xd8c59c,.012,.016,.011,0,0,0))
  r.frame(p=>grit.forEach((grain,i)=>{
    const f=ease(p,gust,dust),a=19*f+2.391*i
    grain.visible=p>=gust&&p<dust
    grain.position.set(2.53+(1+f)*cos(a),.043+(i%9)*.261*(1-f),-9.82+(1+.02*i)*sin(a))
  }))
  door(r,12,-8.061,2.104,-half,p=>-ease(p,garden,arrive))
  const servant=r.cast('servant',[11.856,-7.018],-half).show(arrive)
    .path([arrive,'walk'],[exchange,6.237,-7.018,'listen',-half],[reply,'talk'])
  servant.look(p=>[0,.124*sin(17*p)*arc(p,reply,27),0])
  narrator.hand('left',ask,reply,[5.07,1.357,-7.54],true)
  s.view(3.217,.521,6.107,-1.371,1.296)
  r.follow(narrator,'The last glimpse');r.follow(servant,'The garden door',1.854,true)
}

export function laboratory(r:Score,m:Machine,shade:Group) {
  switch(r.v.beat) {
    case 'quartz':case 'evidence':return procession(r,m,shade)
    case 'start':return firstRide(r,m)
    case 'watchett':return retrace(r,m)
    case 'displaced':return stop(r,m)
    case 'lever':return visitor(r,m)
    case 'gone':return vanishing(r,m)
  }
}
