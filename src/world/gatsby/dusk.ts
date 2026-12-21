import { chair } from '../../furniture'
import { actor, ivory, linen, navy } from '../acting'
import { ball, box, metal, put } from '../workshop'
import { runningGear } from './chassis'
import { door, expression, prop, stand } from './props'
import { D, G, J, M, N, PI, T, W, cos, half, sin, type Direction } from './score'
import { bench, board, chassis, drive } from './travel'

const homeward:Direction=r=>{
  const [start,boast,city,alone,beside,rest,press,drive]=r.script(
    [4816,'Set out in the blue car, Nick squeezed into the middle.'],
    [4816.107,'Tom laughs and talks across him to Jordan.'],
    [4816.322,'The two passengers fall silent as the lights recede.'],
    [4816.47,'Nick lowers his head at the thought of thirty.'],
    [4816.639,'Look over at the young woman beside him.'],
    [4816.785,'On the dark bridge Jordan rests her head on his shoulder.'],
    [4816.897,'Close a hand around his reassuringly.'],
    [4829,'They stay together as the coupé races into the twilight.'])
  const car=r.object('Touring car')
  r.journey([start,0],[boast,19],[city,93],[alone,167],[rest,311],[drive,398],[r.end,427])
  r.move(T,[start,'drive'],[boast,'drive',undefined,-.266],[city,'drive',undefined,-.07],[rest,'drive',undefined,0])
  r.move(N,[start,'sit'],[boast,'sit',undefined,.43],[city,'sit',undefined,.011],
    [alone,'sit',undefined,-.038,.312,.128],[beside,'sit',undefined,-.469],[rest,'sit',undefined,-.141,.312,.032,.064])
  r.move(J,[start,'sit'],[city,'sit',undefined,.039],[beside,'sit',undefined,.327],
    [rest,'sit',undefined,.214,.312,.021,-.174],[press,'sit',undefined,.121,.312,.048,-.246])
  bench(r,car,'coupe',start)
  r.join(J,N,press,r.end+1,()=>r.local(N,-.197,.723,.173),'left','right')
  r.frame(p=>{
    if(p>=rest)r.part(J,'head').rotation.z-=.256*r.ease(p,rest,press)
  })
  r.say([boast,T],[drive])
  r.s.follow(rest,J,r.object(J),1.489)
}

const witness='Michaelis'
const upstairs:Direction=r=>{
  const [visit,sick,tremble,advise,racket,lock,watch,ask,men,leave,hear,shout]=r.script(
    [4833,'Michaelis comes over from the coffee shop.'],
    [4833.406,'Discover the mechanic doubled up and ill.'],
    [4833.486,'Wilson grips the chair but cannot keep still.'],
    [4833.616,'The neighbour offers an arm; Wilson refuses to go to bed.'],
    [4833.832,'Myrtle hammers at the locked door overhead.'],
    [4842,'George indicates the lock quite calmly.'],
    [4846.48,'Recall him sitting in the doorway watching the cars.'],
    [4854,'Instead of answering he turns the interrogation on his visitor.'],
    [4854.364,'Two customers go past on their way to the restaurant.'],
    [4854.52,'Michaelis takes the opportunity to slip away.'],
    [4854.811,'At the sound of her voice he stops and turns.'],
    [4865,'Myrtle rushes past her husband toward the street.'])
  const seat=put(r.s.live,chair(),-.761,0,1.774,1.253)
  r.block(seat,.52,.522)
  const handle=door(r,[visit,0],[racket,0],[4833.869,.113],[4833.896,0],[4833.947,.128],
    [lock,0],[leave,0],[hear,1.371])
  r.move(W,[visit,'sit',[-.761,1.774],1.253,0,.166],[sick,'sitWeep'],[advise,'sit',undefined,1.146],
    [racket,'idle',[-.287,1.814],[0,7.621]],[lock,'reach'],[watch,'sit',[-.761,1.774],1.253],
    [ask,'walk',[-.286,1.637]],[4854.202,'listen',[.213,1.4],witness,0,.127],
    [leave,'idle',undefined,witness],[hear,'listen',undefined,M],[shout,'brace'])
  r.cue(W,(p,g,pose)=>{
    if(p>=tremble&&p<racket)g.rotation.z+=.029*sin(r.articulation*18)
    return pose
  })
  r.move(witness,[visit,'walk',[1.739,4.118]],[sick,'listen',[.559,1.729],W],
    [advise,'reach'],[racket,'idle',undefined,[0,7.334]],[lock,'listen',undefined,W],
    [ask,'listen',[1.061,1.674],W],[men,'idle',undefined,[3.894,4.64]],[leave,'walk'],
    [4854.666,'idle',[5.426,6.438],half],[hear,'listen',undefined,M])
  r.hide(witness,4854.666,hear)
  r.move(M,[visit,'idle',[-.798,6.376],[0,7.886]],[advise,'walk'],[racket,'pull',[-.379,7.303],0],
    [lock,'argue'],[ask,'walk'],[men,'idle',[1.626,5.859],W],
    [hear,'run'],[shout,'argue',[.918,2.602],W],[4865.597,'run'],[4865.992,'idle',[1.713,-.733],PI])
  r.reach(M,'right',racket,lock,handle)
  r.reach(M,'left',racket,lock,()=>[.113,1.633,7.814-.106*Math.abs(sin(r.articulation*11))])
  for(let i=0;i<2;i++) {
    const guest=actor(r.s,'guest',-5.047,6.453,half,'walk',{name:'Two workmen',color:i?'#634941':navy})
    const id=r.identify(`Michaelis’ customer ${i}`,guest)
    r.move(id,[men,'walk',[-5.013,5.317+.817*i]],[4854.717,'idle',[5.784,5.373+.891*i]])
    r.show(id,men,4854.717)
  }
  r.say([advise,witness],[4833.716,W],[racket],[lock,W],[4846],[ask,witness],[4854.202,W],[men],[hear,M])
  r.s.follow(visit,W,r.object(W),1.381)
  r.s.follow(racket,M,r.object(M))
  r.s.follow(ask,witness,r.object(witness))
  r.s.follow(4854.666,W,r.object(W))
  r.s.follow(hear,M,r.object(M))
}

const accident:Direction=r=>{
  const motorist='The returning motorist',passenger='His passenger',other='The other witness'
  const [rush,wave,turn,swerve,grip,impact,fall,away,waver,bend,stop,run,kneel,arrive,shield,still]=r.script(
    [4868,'Myrtle breaks through the garage opening and runs into the road.'],
    [4868.335,'Wave both arms at the oncoming yellow car.'],
    [4868.49,'Daisy steers away from her toward the opposing traffic.'],
    [4868.634,'Seeing the other car, wrench the wheel back.'],
    [4868.755,'Gatsby lunges across to catch the wheel.'],
    [4868.829,'The front of the yellow car catches Myrtle.'],
    [4868.936,'Drop to the knees as the beam sweeps past.'],
    [4871,'The car keeps going without stopping.'],
    [4871.192,'It wavers across the lane.'],
    [4871.319,'Its tail lights disappear beyond the bend.'],
    [4871.54,'The other motorist brakes and comes to a halt.'],
    [4871.704,'He gets out and runs back.'],
    [4871.872,'Michaelis kneels beside Myrtle.'],
    [4880,'The returning driver reaches her.'],
    [4880.3,'The two witnesses draw a coat over her.'],
    [4880.757,'They lower their hands and look at one another.'])
  const yellow=r.object('The yellow car')
  const ford=chassis(r,'ford',14.741,2.994)
  const wheels=runningGear(yellow,'gatsby'),coming=runningGear(ford,'ford')
  // Heading east (+X). At contact the front bumper is at x≈2.1 m;
  // she lands on the garage side of the lane, clear of the rear wheel.
  r.path(yellow,[rush,-25.834,-1.98,0,half],[wave,-12.354,-1.97],[turn,-7.661,-1.766,0,1.397],
    [swerve,-4.514,-1.181,0,1.392,.036,-.079],[grip,-2.308,-1.568,0,1.849,0,.084],
    [impact,-.791,-1.889,0,half],[fall,2.997,-1.899,0,1.597,-.033,.04],[away,7.739,-1.821],
    [waver,19.787,-1.289,0,1.392],[bend,47.987,-2.749,0,1.706],[4871.498,78.714,-2.728])
  r.path(ford,[rush,26.313,1.28],[wave,14.161,1.393],[swerve,6.423,1.717],[impact,2.327,1.72],
    [away,-4.126,1.844],[bend,-15.791,2.103],[stop,-21.174,2.248])
  r.before(p=>{
    yellow.visible=p<4871.498
    for(const wheel of wheels)wheel.rotation.x=yellow.position.x/.446
    for(const wheel of coming)wheel.rotation.x=-ford.position.x/.377
  })
  r.move(M,[rush,'run',[3.287,-6.537]],[wave,'run',[2.593,-4.316]],
    [turn,'run',[2.282,-3.706]],[swerve,'run',[2.116,-3.136]],
    [grip,'brace',[2.07,-2.812],-half],[impact,'brace',[2.07,-2.451],-half],
    [fall,'kneel',[3.418,-3.097],-.387,0,.268,-.151],[kneel,'kneel',undefined,-.415,0,.381,-.197],
    [shield,'kneel',undefined,-.413,0,.443,-.26])
  for(const k of [-1,1])r.reach(M,k<0?'right':'left',wave,grip,()=>r.local(M,k*.431,1.489+.307*sin(r.since(wave)*.31+k),.332))
  expression(r,M,'blink',p=>p>=impact?1:undefined)
  r.still(M,fall)
  r.move(D,[rush,'drive'],[turn,'drive',undefined,.124],[swerve,'drive',undefined,-.121],
    [impact,'drive',undefined,.018,.332,.152],[away,'drive',undefined,0],[waver,'drive',undefined,.227],[bend,'drive',undefined,0])
  r.move(G,[rush,'sit'],[turn,'sit',undefined,-.342],[grip,'sit',undefined,-.771,.332,.173,.219],
    [impact,'sit',undefined,-.646,.332,.192,.262],[away,'sit',undefined,-.321],[bend,'sit'])
  r.reach(G,'right',grip,waver,()=>r.local(D,.129,.986,.458))
  r.reach(D,'right',turn,away,p=>r.local(D,-.154,.967+.159*(r.arc(p,turn,swerve)-r.arc(p,swerve,impact)),.467))
  r.move(witness,[rush,'idle',[8.626,-4.57],M],[wave,'reach'],[impact,'brace'],[away,'run'],
    [kneel,'kneel',[4.013,-3.214],M],[arrive,'kneel'],[still,'kneel',undefined,motorist])
  r.move(other,[rush,'listen',[5.728,-3.392],M],[impact,'brace'],[away,'idle',undefined,[14,-1.1]],
    [stop,'run'],[arrive,'idle',[4.421,-4.318],M])
  r.move(motorist,[rush,'drive'],[run,'run',[-20.833,.986],undefined,0],
    [4871.896,'run',[-4.28,-.412]],[arrive,'kneel',[2.773,-2.914],M],[still,'kneel',undefined,witness])
  r.move(passenger,[rush,'sit'],[run,'walk',[-21.231,3.233]],[arrive,'idle',[-4.114,-.138],M])
  board(r,motorist,ford,'ford',0,rush,run);board(r,passenger,ford,'ford',1,rush,run)
  const cover=prop(r,'A coat against the dust')
  for(let i=-6;i<=6;i++)box(cover,0x5e4e40,.067,.021,.788,.057*i,.164*cos(i*.233),0).rotation.z=-.341*sin(i*.173)
  r.frame(p=>{
    cover.visible=p>=arrive
    const u=r.ease(p,arrive,shield)
    cover.position.set(3.351,.936-.219*u,-3.102+.263*u)
    cover.scale.x=.37+.63*u
    cover.rotation.set(.338,-.314,.011)
  })
  r.reach(witness,'right',arrive,still,[3.682,.817,-2.847])
  r.reach(motorist,'left',arrive,still,[3.078,.807,-2.896])
  r.say([wave,M],[impact])
  r.s.follow(bend,'The other car',ford,1.78)
  r.s.follow(run,'The returning motorist',r.object(motorist))
  r.s.follow(kneel,witness,r.object(witness),1.38)
}

const crowd:Direction=r=>{
  const cop='The policeman with a notebook', man='A witness', doctor='The doctor'
  const [approach,brake,stop,getOut,go,peer,thrust,close,inside,table,write,doorway,cling,sway,light,
    start,spell,hit,ask,explain,reach,drop,step,speak,turn,cry,tense,grab,collapse,holdUp,shake,look,
    away,carry,set,call,come,shut,whisper,push,arrive,driveAway,speed,weep]=r.script(
    [4889,'The three in the coupé see a crowd ahead.'],
    [4895,'Tom eases off at first, still intending to pass.'],
    [4895.532,'The silent faces bring him to a stop.'],
    [4901.365,'Get out on the garage side.'],
    [4906,'Tom heads the little procession to the door.'],
    [4908,'Raise up on the toes to see over the heads.'],
    [4908.547,'Shove the two nearest people apart with both hands.'],
    [4914,'The ring closes behind him.'],
    [4914.592,'More arrivals push Nick and Jordan through the gap.'],
    [4918,'Tom bends motionless over the double blankets on the worktable.'],
    [4918.248,'The officer bends over a notebook, correcting names.'],
    [4918.477,'Wilson appears on the office step.'],
    [4918.568,'Brace both hands against the jambs.'],
    [4918.645,'Sway out of reach of a neighbour’s hand.'],
    [4918.767,'His eyes travel between the swinging light and the worktable.'],
    [4935,'Tom’s head snaps up.'],
    [4939,'The officer starts the spelling out loud.'],
    [4949.264,'A broad hand interrupts him sharply on the shoulder.'],
    [4952,'Tom demands an account of the crash.'],
    [4960,'Michaelis traces the opposing directions.'],
    [4964,'Raise a hand toward the blankets.'],
    [4964.398,'Stop halfway and let it fall.'],
    [4973,'The witness from the road steps into the light.'],
    [4975,'Declare the colour of the car.'],
    [4982,'Make room for the officer to take down another name.'],
    [4989,'Wilson cries out in recognition.'],
    [4992,'Tom’s shoulder tightens; he moves quickly toward Wilson.'],
    [4992.854,'Take him firmly by both upper arms.'],
    [4999.367,'Wilson lifts onto his toes and begins to buckle.'],
    [4999.715,'Catch him before his knees touch the floor.'],
    [5002,'Shake him a little as Tom disowns the yellow car.'],
    [5013,'Turn the head toward the policeman without letting go.'],
    [5025,'Another driver confirms the blue car.'],
    [5030,'Lift Wilson bodily and carry him back into the office.'],
    [5030.615,'Set him down on a chair and come back.'],
    [5033,'Demand someone sit with him.'],
    [5033.226,'The two nearest men exchange looks and go in reluctantly.'],
    [5033.548,'Pull the door shut, descend the step and avoid the table.'],
    [5033.83,'Lean close to Nick and whisper.'],
    [5039,'Open another path through the gathering crowd.'],
    [5039.542,'Hurry past a doctor carrying his case.'],
    [5043,'Pull out in low gear.'],
    [5043.354,'Beyond the bend, press the accelerator hard.'],
    [5043.557,'Nick sees tears run down the driver’s face.'])
  const car=chassis(r,'coupe',.23,-.714)
  r.path(car,[approach,-13.113,-.811,0,half],[brake,-3.217,-.746],[stop,-.632,-.714],
    [4899,.23,-.714],[driveAway,.23,-.714],[speed,4.311,-.441],[weep,13.773,-.378],[r.end,42.278,-1.773])
  bench(r,car,'coupe',approach,getOut);bench(r,car,'coupe',driveAway)
  const casket=stand(r,'The worktable',[3.534,.865,-9.817],.789,2.032)
  for(const [i,color] of [0x665951,0x907867].entries()) {
    ball(casket,color,.316,.173+i*.031,.943,0,.133+i*.027,0)
    for(let j=-7;j<=7;j++)
      ball(casket,color,.324+.01*cos(j),.14+.051*sin(j)*sin(j),.12,0,.139+.043*i,.111*j)
  }
  const lamp=r.object('Swinging garage light')
  r.before(p=>{
    lamp.rotation.z=.247*sin(.061*r.since(peer))*r.ease(p,go,peer)
    lamp.rotation.x=.083*sin(.071*r.since(thrust))
  })
  const first='A kneeling motorist', neighbour='A grieving neighbour'
  r.move(T,[approach,'drive'],[getOut,'walk',[.186,-1.891]],[go,'idle',[2.511,-3.856],PI],
    [peer,'idle',[2.566,-4.571],PI,.087,.139],[thrust,'brace',undefined,PI,0],
    [close,'walk',[2.714,-5.967]],[inside,'walk',[2.778,-7.857]],
    [table,'idle',[2.777,-9.362],[3.57,-9.8],.041,.411],[start,'idle',undefined,cop,.041,-.073],
    [spell,'listen',undefined,cop],[hit,'reach',[2.733,-9.037],cop],[ask,'argue'],[explain,'listen',undefined,witness],
    [step,'idle',undefined,man],[cry,'idle',undefined,W],[tense,'walk'],
    [grab,'idle',[1.258,-10.658],W,.041],[collapse,'brace'],[holdUp,'brace',undefined,W,.041,.153],
    [shake,'listen',undefined,W],[look,'listen',undefined,W],[carry,'brace'],[5030.346,'walk',[1.18,-11.19],PI,.133],
    [set,'brace',[1.231,-11.392],PI,.154],[call,'idle',[1.138,-10.631],N,.041],
    [shut,'pull',[1.648,-11.447],PI,.154],[whisper,'listen',[2.512,-9.131],N,.041],
    [push,'walk'],[arrive,'walk',[2.767,-5.354],undefined,0],[driveAway,'drive'])
  r.move(N,[approach,'sit'],[getOut,'walk',[-.768,-1.863]],[go,'listen',[1.927,-3.141],T],
    [close,'idle',[2.191,-4.257],T],[inside,'walk'],[table,'listen',[2.133,-6.838],T,.041],
    [doorway,'idle',undefined,W],[start,'listen',undefined,T],[speak,'walk'],
    [tense,'idle',[2.142,-8.663],W],[shake,'listen',[2.121,-9.837],T],[away,'listen',undefined,cop],
    [call,'walk'],[whisper,'listen',[2.425,-8.443],T],[push,'walk'],[arrive,'walk',[2.139,-5.989]],
    [driveAway,'sit'])
  r.move(J,[approach,'sit'],[getOut,'walk',[-1.651,-1.891]],[go,'listen',[1.306,-3.278],T],
    [inside,'walk',[1.723,-4.442]],[table,'idle',[3.658,-6.139],T],[speak,'listen',undefined,man],
    [shut,'listen',undefined,N],[push,'walk'],[arrive,'walk',[3.386,-4.992]],
    [driveAway,'sit'])
  r.reach(T,'right',thrust,close,()=>r.local(first,.154,1.224,.121))
  r.reach(T,'left',thrust,close,()=>r.local(neighbour,-.163,1.26,.094))
  for(const [i,id] of [first,neighbour].entries()){
    const k=i?1:-1
    r.move(id,[approach,i?'weep':'kneel'],[go,'idle',[2.63+k*.392,-5.171],T],
      [thrust,'brace'],[close,'idle',[2.63+k*.987,-5.151],T],
      [4914.231,'listen',[2.687+k*.346,-5.216],N],[inside,'walk'],[table,'idle',[2.581+k*1.119,-5.637],W],
      [push,'walk'],[arrive,'idle',[2.681+k*1.396,-4.648],T])
  }
  r.move(cop,[approach,'listen',[3.386,-8.327],witness,.041],[write,'idle',undefined,witness],
    [spell,'listen'],[hit,'listen',undefined,T],[explain,'listen',undefined,witness],
    [step,'walk'],[turn,'listen',[3.039,-7.744],man],[5007.42,'listen',undefined,T],
    [away,'idle',undefined,man],[5028,'talk'])
  r.reach(T,'right',hit,4954,()=>r.local(cop,-.144,1.41,.071))
  r.move(witness,[approach,'listen',[3.168,-7.369],cop,.041],[start,'listen',undefined,cop],
    [explain,'listen',undefined,T],[reach,'idle',undefined,[3.503,-9.69]],
    [drop,'listen',undefined,cop],[step,'walk'],[turn,'idle',[2.147,-7.914],man],
    [carry,'listen',undefined,W],[come,'walk'],[shut,'idle',[1.529,-10.623],W])
  r.reach(witness,'right',reach,drop,p=>r.local(witness,-.186,.921+.311*r.arc(p,reach,drop),.312))
  r.move(man,[approach,'idle',[3.11,-2.336],[3.114,-6.2]],[step,'walk'],
    [speak,'listen',[3.643,-6.966],cop],[turn,'walk'],[cry,'listen',[2.224,-8.981],W],
    [shake,'listen',[2.156,-10.631],T],[call,'walk'],[come,'idle',[1.698,-10.504],witness],
    [shut,'idle',[.813,-10.937],W])
  const seat=put(r.s.live,chair(),1.169,.16,-11.931,.064)
  r.block(seat,.492,.487)
  const office=prop(r,'Office door')
  box(office,0x54493b,1.076,2.123,.053,0,1.114,0)
  box(office,0x887858,.854,1.091,.038,0,1.509,.031)
  ball(office,metal(),.044,.044,.044,.424,1.087,.078)
  r.path(office,[approach,.647,-11.794,.154,-half],[shut,.647,-11.794],[5033.743,1.214,-11.328,.154,0])
  r.block(office,1.076,.093)
  r.move(W,[approach,'weep',[1.192,-11.536],0,.152],[doorway,'idle'],[cling,'idle',undefined,0,.152,-.063],
    [light,'idle',undefined,[3.692,-7.319],.152,-.112],[4918.861,'idle',undefined,[3.532,-9.731],.152,.193],
    [4933,'idle',undefined,[3.692,-7.319],.152,-.089],[cry,'argue',undefined,T],
    [grab,'idle',[1.249,-11.392],T,.143],[collapse,'idle',undefined,T,.245],
    [holdUp,'crouch',[1.256,-11.292],T,.169,.158],[shake,'brace',undefined,T,.172],
    [carry,'sit',undefined,T,.667],[5030.349,'sit',[1.164,-11.762],.073,.731],
    [set,'sitWeep',[1.169,-11.931],.064,.16])
  for(const k of [-1,1]){
    r.reach(W,k<0?'right':'left',cling,grab,[1.213+.504*k,1.372,-11.887])
    r.reach(T,k<0?'right':'left',grab,set,()=>r.local(W,-.202*k,1.276,.045))
  }
  r.cue(W,(p,g,pose)=>{
    if(p>=sway&&p<grab)g.rotation.z=.126*sin(r.articulation*2.43)
    if(p>=shake&&p<5007)g.position.z+=.061*sin(r.since(shake)*.239)
    return pose
  })
  r.frame(p=>{
    if(p>=look&&p<away)r.part(T,'head').rotation.y-=.72
    if(p>=speed)r.part(T,'footR').rotation.x+=.271*r.ease(p,speed,weep)
  })
  expression(r,T,'grief',p=>p>=weep?.857:undefined)
  for(const id of [witness,man,W])r.hide(id,5033.728)
  actor(r.s,'guest',6.942,-1.779,-1.79,'run',{name:doctor,prop:'suitcase',color:navy})
  r.move(doctor,[push,'run'],[arrive,'run',[3.943,-5.36]],[driveAway,'idle',[2.553,-9.944],[3.47,-9.713]])
  r.show(doctor,push)
  r.say([4892,T],[brake],[4899,T],[4901,W],[go,T],[peer],[4933,W],[start],[4935.638,T],[spell,cop],
    [4941,witness],[4943,T],[4945,cop],[4947,witness],[4949,cop],[ask,T],[4954,cop],[4956,T],[4958,cop],
    [explain,witness],[4962,cop],[reach,witness],[4969,cop],[4971,witness],[step],[speak,man],
    [4977,cop],[4979,man],[turn,cop],[4985],[cry,W],[tense],[4996,T],[4999],[shake,T],[5007],
    [5011,cop],[look,T],[5017],[5019,cop],[5021,T],[5023,N],[away,'A driver speaking to the crowd'],
    [5028,cop],[carry],[call,T],[come],[whisper,T],[push],[5048,T])
  r.s.follow(approach,'The returning coupé',car,1.94)
  r.s.follow(getOut,T,r.object(T));r.s.follow(table,'The worktable',casket,.686)
  r.s.follow(doorway,W,r.object(W));r.s.follow(spell,cop,r.object(cop))
  r.s.follow(cry,W,r.object(W));r.s.follow(shut,T,r.object(T))
  r.s.follow(driveAway,'Tom at the wheel',car,1.859)
}

const vigil:Direction=r=>{
  const [house,stop,up,gravel,doorway,touch,linger,run,sit,walk,emerge,ask,wince,guess,confess,
    swerve,back,reach,brake,fall,returning,wait,look,leave,steps,blind]=r.script(
    [5052,'The coupé comes through the trees to East Egg.'],
    [5052.409,'Tom brakes and looks up at the two lighted windows.'],
    [5056,'Climb down and take stock of Nick.'],
    [5062.394,'Tom briskly conducts both guests across the gravel.'],
    [5066.812,'Open the way in and offer supper.'],
    [5073,'Jordan catches Nick’s arm.'],
    [5079,'She lingers while he withdraws under her hand.'],
    [5084.24,'Break away and run up the porch steps.'],
    [5084.517,'Nick sits with his head in his hands.'],
    [5084.81,'Start down the drive on foot.'],
    [5092,'A flash of pink between the bushes: Gatsby steps out.'],
    [5106,'He ventures the question about the road.'],
    [5114,'Flinch at the confirmation.'],
    [5133,'An arrested steering gesture gives him away.'],
    [5138.127,'Replay the drive with Daisy at the wheel.'],
    [5138.641,'She swerves toward the other vehicle.'],
    [5138.745,'Lose her nerve and turn back.'],
    [5138.841,'His hand reaches the steering wheel at the shock.'],
    [5150.351,'Gatsby hauls on the emergency brake.'],
    [5150.664,'Daisy folds into his lap; he takes over.'],
    [5154,'Back under the trees, he studies the bedroom light.'],
    [5165,'Gatsby settles in for a night of watching.'],
    [5167.543,'Nick searches the glowing windows.'],
    [5173,'Offer to look for signs of a disturbance.'],
    [5176,'Return along the lawn and tiptoe up the steps.'],
    [5176.665,'Crouch to look through the slit below the pantry blind.'])
  actor(r.s,'tom',.887,1.311,PI,'idle',{color:linen})
  actor(r.s,'jordan',.61,.089,PI,'idle',{color:ivory})
  actor(r.s,'daisy',0,0,0,'drive',{color:ivory})
  const blue=drive(r,'coupe',1.536,6.013,PI)
  const taxi=chassis(r,'taxi',-5,2.31)
  r.path(blue,[house,1.913,5.651,0,2.849],[stop,2.157,1.472,0,PI])
  bench(r,blue,'coupe',house,up)
  r.move(T,[house,'drive'],[up,'idle',[.764,.703],N],[gravel,'walk'],[doorway,'reach',[-.105,-3.499],PI,.36])
  r.hide(T,5073)
  r.move(J,[house,'sit'],[up,'walk',[.768,1.616]],[gravel,'walk',[.411,-.183]],
    [touch,'listen',[.468,-1.548],N],[linger,'idle'],[run,'run'],[sit,'idle',[.133,-3.585],PI,.36])
  r.hide(J,sit)
  r.move(N,[house,'sit'],[up,'idle',[-.136,.633],T],[gravel,'walk'],[doorway,'idle',[-.426,-1.513],T],
    [touch,'listen',undefined,J],[linger,'idle',[-.564,-1.51],J,0,-.077],
    [sit,'sit',[-.517,-3.446],-.112,-.104,.287],[walk,'walk',[-.527,-2.671],undefined,0],
    [emerge,'idle',[1.146,2.916],G],[ask,'listen',[1.562,3.047],G],[guess,'idle',undefined,G,0,.079],
    [confess,'listen',[.312,3.197],[1,6]],[returning,'listen',[1.893,2.639],G],
    [look,'idle',undefined,[0,-3.93],0,-.164],[leave,'listen',undefined,G],
    [steps,'walk'],[5176.246,'walk',[.036,-2.817],undefined,.12],[5176.473,'walk',[.427,-3.325],undefined,.24],
    [blind,'crouch',[2.244,-3.269],PI,.24,.092])
  r.reach(J,'right',touch,linger,()=>r.local(N,.164,1.257,.083))
  r.reach(N,'right',sit,walk,()=>r.local(N,-.066,1.094,.196))
  r.reach(N,'left',sit,walk,()=>r.local(N,.066,1.094,.196))
  r.move(G,[emerge,'walk',[4.612,3.139]],[5092.446,'idle',[2.927,3.112],N],
    [ask,'listen',undefined,N],[wince,'idle',undefined,N,0,-.058],
    [5121,'listen'],[guess,'reach'],[confess,'sit'],[brake,'sit'],[fall,'drive'],
    [returning,'idle',[3.647,3.146],[-2,-4],0],[5159,'listen',undefined,N],
    [wait,'idle',undefined,[.5,-4.1]],[leave,'listen',undefined,N],[steps,'idle',undefined,[.45,-4.1]])
  r.show(G,emerge)
  const car=drive(r,'gatsby',-6.1,6.229,half)
  r.before(p=>{car.visible=p>=confess&&p<returning;taxi.visible=p>=walk})
  r.path(car,[confess,-5.344,6.126],[swerve,-1.311,6.723,0,1.374],
    [back,.319,6.286,0,1.758],[reach,1.633,5.727,0,1.853,.051,.066],
    [brake,4.613,5.587,0,half,.143],[fall,4.887,5.533,0,half],[returning,7.352,5.513])
  r.move(D,[confess,'drive'],[swerve,'drive'],[reach,'drive'],[fall,'sit'])
  board(r,D,car,'gatsby',0,confess,returning);board(r,G,car,'gatsby',1,confess,returning)
  r.show(D,confess,returning)
  r.reach(G,'right',reach,brake,()=>r.local(D,.158,.966,.423))
  r.reach(G,'right',brake,fall,()=>r.local(G,-.294,.737,.347))
  r.cue(D,(p,g,pose)=>{
    if(p<confess||p>=returning)return pose
    const u=r.ease(p,fall,5150.938)
    g.rotation.z=-1.241*u
    g.position.y+=.223*u
    return p<fall?'drive':'sit'
  })
  r.reach(G,'left',fall,returning,()=>r.local(D,.132,.956,.471))
  const light=r.s.lightAt(-2.33,4.283,-3.93,0xffb693,0,5)
  r.frame(p=>{light.intensity=7.116*r.ease(p,house,stop)})
  r.say([up,T],[5062],[5066,T],[5070,N],[touch],[5075,J],[5077,N],[linger],[5082,J],[5084],
    [5097,N],[5099,G],[5101],[ask,G],[5108,N],[5110],[5112,G],[wince,N],[5116,G],[5119],
    [5121,G],[5125],[5128,G],[5130,N],[guess,G],[5136,N],[5138,G],[5148,N],[5150,G],
    [5159,N],[5161,G],[5163,N],[wait,G],[5167],[leave,N],[steps])
  r.s.follow(steps,N,r.object(N))
}

const eastKitchen:Direction=r=>{
  const [table,talk,hand,nod,quiet,agreement]=r.script(
    [5183,'Sit across from each other without touching the chicken.'],
    [5183.368,'Lean low across the two untouched ales.'],
    [5183.595,'Tom covers Daisy’s resting hand with his own.'],
    [5183.833,'Daisy looks up at him and nods.'],
    [5189,'The food remains between them in the pause.'],
    [5189.459,'Bend closer together in silent agreement.'])
  r.move(T,[table,'sit'],[talk,'conspire'],[hand,'conspire'],[quiet,'conspire'],[agreement,'conspire'])
  r.move(D,[table,'sit'],[talk,'conspire'],[hand,'conspire'],[nod,'conspire'],[agreement,'conspire'])
  r.reach(T,'right',talk,hand,p=>[-.44,.833-.02*r.ease(p,talk,hand),-.329+.271*r.ease(p,talk,hand)])
  r.frame(p=>{
    const head=r.part(D,'head')
    head.rotation.x+=.151*r.arc(p,nod,quiet)-.112*r.ease(p,agreement,5189.873)
    r.part(T,'head').rotation.z+=.102*r.ease(p,agreement,5189.812)
  })
  r.say([talk,T],[quiet])
}

const watch:Direction=r=>{
  const [returning,taxi,question,hesitate,shake,wait,pockets,leave,alone]=r.script(
    [5194,'Nick comes softly back across the drive.'],
    [5194.649,'A taxi noses out of the dark toward the gate.'],
    [5198,'Gatsby turns from the house to ask for news.'],
    [5200,'Nick hesitates before offering him a way home.'],
    [5203,'Gatsby shakes his head.'],
    [5205,'Say goodnight for the last time that evening.'],
    [5207,'Put both hands in his pockets and turn back to the windows.'],
    [5207.639,'Nick leaves him to the empty vigil.'],
    [5207.945,'One solitary figure remains in the moonlight.'])
  const cab=chassis(r,'taxi',12.798,18.619)
  const driver='The village taxi driver'
  r.move(driver,[returning,'drive'])
  board(r,driver,cab,'taxi',0,returning)
  r.path(cab,[returning,12.798,18.619],[taxi,7.116,15.145],[question,1.442,14.76,0,-2.421],
    [wait,.21,10.827,0,PI],[alone,.211,8.812])
  r.move(G,[returning,'idle',[3.65,3.15],-3.017],[question,'listen',undefined,N],
    [shake,'idle'],[wait,'listen'],[pockets,'idle',undefined,N],[5207.391,'idle',undefined,-3.017],[alone,'idle'])
  r.move(N,[returning,'walk',[2.091,2.16]],[taxi,'idle',[2.13,2.55],G],
    [hesitate,'listen',undefined,G],[shake,'idle',undefined,G,0,-.051],[leave,'walk'],
    [alone,'idle',[.394,6.498],0])
  r.hide(N,alone)
  for(const k of [-1,1])r.reach(G,k<0?'right':'left',pockets,r.end+1,()=>r.local(G,.171*k,.874,.088))
  r.frame(p=>{
    if(p>=shake&&p<wait)r.part(G,'head').rotation.y+=.29*sin(4*PI*r.progress(p,shake,wait))
  })
  r.say([question,G],[hesitate,N],[shake],[wait,G],[pockets])
}

export const afterDark={homeward,upstairs,accident,crowd,vigil,eastKitchen,watch}
