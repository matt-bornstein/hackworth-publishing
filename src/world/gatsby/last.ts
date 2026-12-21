import { SpotLight, TorusGeometry, Vector3 } from 'three'
import { actor, ivory, linen, navy } from '../acting'
import { wilsonDrawer } from '../boroughs/mechanic'
import { print } from '../interiors/studio'
import { ball, box, column, mesh, metal, rod } from '../workshop'
import { turn } from './dance'
import { expression, fold, hold, phone as wire, prop } from './props'
import { D, G, J, N, PI, T, W, cos, half, sin, type Direction, type Play } from './score'
import { board, drive } from './travel'

function frenchWindows(r:Play,a:number,b:number) {
  for(const k of [-1,1]){
    const hinge=r.object(k<0?'Right French window':'Left French window')
    r.before(p=>{hinge.rotation.y=-k*1.192*r.ease(p,a,b)})
  }
}

const sleepless:Direction=r=>{
  const [night,toss,car,jump,dress,enter,table,search,curtain,crash,dust,find,open,sit,warn,refuse,tell]=r.script(
    [5215,'Nick lies awake in the darkness.'],
    [5215.213,'Toss on the cushions at the foghorn.'],
    [5215.436,'The approaching taxi makes him sit up.'],
    [5215.634,'Jump down to the floor.'],
    [5215.728,'Straighten the collar in haste and hurry out.'],
    [5222,'Cross to Gatsby’s open entrance.'],
    [5222.551,'Find him leaning against the hall table.'],
    [5229,'Hunt for cigarettes in opposite directions.'],
    [5229.196,'Sweep a curtain aside and feel for the switch.'],
    [5229.372,'Nick stumbles onto the keys of the grand piano.'],
    [5229.511,'Recover, brushing away dust.'],
    [5229.718,'Open the box and take out the last two cigarettes.'],
    [5229.852,'Throw the French leaves wide.'],
    [5229.947,'Sit down together with the stale cigarettes.'],
    [5239,'Nick urges immediate flight.'],
    [5246,'Gatsby shakes his head and turns to the dark windows.'],
    [5250,'He begins his account of the yacht, then comes back to Daisy.'])
  const piano=r.s.fixed.getObjectByName('Marie Antoinette music room · Rosewood grand')!
  const keys=piano.localToWorld(new Vector3(0,.795,.942))
  const humidor=r.s.fixed.getObjectByName('Restoration salon · Silver-edged cigarette case')!
  const caseAt=humidor.getWorldPosition(new Vector3())
  r.s.view(.172,3.264,1.994,-1.356,1.13)
  r.move(N,[night,'idle',[1.121,-2.013],-1.831,.64,-half],
    [toss,'idle',undefined,-1.831,.637,-half,.341],[car,'sit',[1.621,-1.879],-.43,0],
    [jump,'jump',[1.399,-1.323],-.416,.36],[5215.704,'brace',[1.134,-.911],-.518,0],
    [dress,'walk'],[enter,'walk',[.017,1.763]],[table,'listen',[2.161,.79],G],
    [search,'walk'],[curtain,'walk',[-4.773,6.331]],
    [5229.266,'walk',[-10.414,3.318]],[5229.328,'walk',[-10.476,-.771]],
    [crash,'brace',[keys.x+.468,keys.z+.219],-half,0,.348],[dust,'idle',undefined,-half,0,.082],
    [5229.538,'walk',[-10.391,.761]],[5229.59,'walk',[-8.574,6.288]],
    [5229.66,'walk',[9.981,6.197]],[find,'idle',[caseAt.x,caseAt.z+.602],PI,0,.146],
    [open,'walk',[.511,-3.328]],[sit,'sit',[1.377,-1.976],1.221],[warn,'sit',undefined,.911,0,.148],
    [refuse,'sit',undefined,.97],[tell,'sit',undefined,.916])
  r.move(G,[night,'idle',[3.341,.243],[3.623,-.471],0,.186],[table,'idle',undefined,N,0,.121],
    [search,'walk'],[curtain,'pull',[-3.629,-3.897],PI],[crash,'listen',undefined,[-10,-1]],
    [dust,'walk'],[find,'idle',[-3.73,-3.839],PI],[open,'reach'],[sit,'sit',[2.57,-1.617],-1.133],
    [warn,'sit',undefined,-.826],[refuse,'sit',undefined,-1.739],[tell,'sit',undefined,-1.063,0,.103])
  r.reach(N,'left',dress,enter,()=>r.local(N,.041,1.438,.138))
  r.reach(G,'right',night,table,[3.587,.743,-.217])
  r.reach(G,'left',curtain,crash,[-3.129,1.673,-4.248])
  for(const k of [-1,1]) {
    r.reach(N,k<0?'right':'left',crash,dust,[keys.x,.816,keys.z+.147*k])
    r.reach(G,k<0?'right':'left',open,sit,[-3.834+k*.197,1.163,-4.561])
    const id=k<0?N:G
    const cigarette=column(r.s.live,0xfaf1d3,.004,.093,0,0,0)
    hold(r,cigarette,id,sit)
    r.reach(id,'right',sit,r.end+1,p=>r.local(id,-.141,.847+.302*r.arc(p,id===N?warn:refuse,id===N?refuse:tell),.219))
  }
  r.reach(N,'right',find,5229.848,[caseAt.x,.888,caseAt.z])
  frenchWindows(r,open,sit)
  r.frame(p=>{if(p>=refuse&&p<tell)r.part(G,'head').rotation.y+=.191*sin(r.since(refuse)*.085)})
  r.say([5225,G],[search],[warn,N],[5242,G],[5244,N],[refuse],[tell,G])
  r.s.follow(crash,'The piano keys',r.object(N))
  r.s.follow(find,'The humidor',r.object(N))
  r.s.follow(open,G,r.object(G))
  r.s.follow(sit,N,r.object(N),1.479)
}

const fay:Direction=r=>{
  const lieutenant='An officer on the Fay porch', second='A young officer on leave'
  const [first,visit,alone,other,pockets,hand,promise,turnAway,vanish,returning,seat,kiss,tell]=r.script(
    [5256,'Gatsby watches Daisy from the edge of the walk.'],
    [5256.194,'Go up with the other officers from camp.'],
    [5256.27,'Return on his own, looking up in wonder.'],
    [5256.824,'Turn at the heels of another visitor.'],
    [5274.258,'Feel the emptiness of a uniform pocket.'],
    [5274.876,'Take her hand, looking toward the house.'],
    [5282.39,'Offer a steady arm as though his future were secure.'],
    [5291.169,'Try to leave and turn back again.'],
    [5291.721,'Daisy disappears inside, leaving him at the foot of the stairs.'],
    [5299,'He returns breathless two days later.'],
    [5299.172,'She turns toward him on the porch settee.'],
    [5299.399,'Lean together for the kiss.'],
    [5311,'Fade back to Gatsby telling Nick how love overtook his ambitions.'])
  actor(r.s,'nick',.733,-5.542,-half,'listen',{color:linen})
  const visitor='A guest on the wicker settee'
  r.move(visitor,[first,'sit'],[turnAway,'walk',[-2.91,-8.455]], [vanish,'idle',[-.153,-9.323],PI])
  r.hide(visitor,vanish)
  r.move(second,[first,'walk',[-4.34,-5.196]],[visit,'walk',[-2.545,-6.164]],
    [alone,'idle',[-.974,-9.113],PI,.36],[other,'walk'],[5274,'idle',[-5.246,-5.121],-half,0])
  r.move(lieutenant,[first,'idle'],[visit,'walk'],[alone,'idle',[.531,-9.126],PI],[other,'idle',undefined,G])
  r.move(G,[first,'idle',[-.84,-5.742],D,.041],[visit,'walk'],[alone,'idle',[-.619,-7.391],[0,-10],.041,-.14],
    [other,'idle',undefined,second],[pockets,'idle',undefined,D,.041,.131],[hand,'idle',[-.376,-7.338],D],
    [promise,'listen'],[turnAway,'walk'],[5291.458,'idle',[-1.262,-5.471],D],[vanish,'listen'],
    [returning,'run'],[seat,'sit',[-2.867,-9.067],-1.058,.357],[kiss,'sit',[-2.967,-9.068],-1.224,.357,.149],
    [5299.667,'sit'],[tell,'listen',[-.672,-5.742],N,.041])
  r.move(D,[first,'idle',[.844,-5.742],G,.041],[visit,'walk'],[alone,'idle',[.473,-7.771],G,.041],
    [hand,'listen',[.454,-7.411],G],[promise,'idle'],[vanish,'walk'],[5291.969,'idle',[.171,-9.586],PI,.36],
    [returning,'sit',[-3.512,-9.094],.357,.357],[seat,'sit',undefined,.937],[kiss,'sit',[-3.401,-9.071],1.213,.357,.101])
  r.hide(D,5291.968,returning);r.hide(D,tell)
  r.reach(G,'right',pockets,5274.56,()=>r.local(G,-.177,.914,.076))
  r.join(G,D,hand,promise,[.039,1.051,-7.354])
  r.reach(D,'right',promise,turnAway,()=>r.local(G,.183,1.137,.159))
  r.move(N,[tell,'listen'],[5311.623,'idle',undefined,G,0,.094]);r.show(N,tell)
  r.say([promise,G],[5291],[tell,G])
  r.s.follow(seat,D,r.object(D),1.464)
  r.s.follow(tell,G,r.object(G))
}

const parting:Direction=r=>{
  const dancer='A young dancing partner'
  const [sit,fire,shift,kiss,rest,fingers,front,army,orders,letters,dance,dates,sleep,decide,tom,relief,letter]=r.script(
    [5319,'Sit together at the foot of the bed, his arm around her.'],
    [5319.157,'Daisy turns toward the firelight.'],
    [5319.267,'Accommodate a little shift of her body.'],
    [5319.35,'Gatsby bends to kiss the top of her hair.'],
    [5319.781,'Brush her lips against his coat.'],
    [5319.883,'Touch only the tips of her fingers.'],
    [5332,'He rises and leaves her in the autumn room.'],
    [5332.144,'Straighten into a salute at his promotion.'],
    [5332.314,'The unexpected orders turn him away from home again.'],
    [5332.521,'Open the increasingly anxious letters in Oxford.'],
    [5342.375,'The first dance draws her back into society.'],
    [5352,'A new season carries her among the callers.'],
    [5352.299,'Drowse against the pillows, the orchids fallen beside her.'],
    [5352.558,'Sit up again, waiting for a decision.'],
    [5361,'Tom enters the picture.'],
    [5361.597,'Daisy turns from the unfinished letter to take his arm.'],
    [5361.751,'At Oxford Gatsby opens the final letter alone.'])
  actor(r.s,'tom',1.126,3.992,PI,'walk',{color:linen})
  actor(r.s,'guest',2.675,3.514,PI,'walk',{name:dancer,color:navy})
  r.move(G,[sit,'sit',[-2.463,-1.374],.663,.166],[shift,'sit',undefined,.719,.166,.07],
    [kiss,'sit',undefined,1.041,.166,.191],[rest,'sit',undefined,.464,.166,.083],
    [fingers,'sit',undefined,.528],[front,'walk',[-2.17,-.872],undefined,0],
    [army,'idle',[.433,1.479],-.546],[orders,'walk'],[letters,'idle',[2.319,-2.792],PI],
    [dance,'idle',undefined,-half,0,.154],[letter,'idle',[2.682,-2.621],PI,0,.216])
  r.move(D,[sit,'sit',[-1.924,-1.371],-.716,.166],[fire,'sit',undefined,-1.116],
    [shift,'sit',[-1.994,-1.333],-.648,.166,.049],[rest,'sit',undefined,-1.368,.166,.168,.092],
    [fingers,'sit'],[front,'sit',undefined,.652],[letters,'walk',[-1.544,-.779],undefined,0],
    [dance,'dance',[.647,1.476],-half],[dates,'walk'],[sleep,'idle',[-1.967,-1.357],0,.794,-half],
    [decide,'sit',[-1.694,-1.497],.552,.158],[tom,'walk',[-1.174,-.986],undefined,0],
    [relief,'idle',[.119,1.231],T])
  r.move(dancer,[dance,'dance',[-.151,1.414],half],[dates,'walk'],[sleep,'idle',[3.814,5.77]])
  r.show(dancer,dance,sleep)
  turn(r,dancer,D,dance,dates,.231,1.46,5)
  r.move(T,[tom,'walk'],[relief,'idle',[.837,1.202],D]);r.show(T,tom)
  r.reach(G,'left',sit,rest,()=>r.local(D,.134,.93,-.167))
  r.join(G,D,fingers,front,[-2.193,.877,-1.068],'left')
  r.join(D,T,relief,r.end+1,[.439,1.133,1.217])
  r.reach(G,'right',army,orders,()=>r.local(G,-.147,1.537,.173))
  hold(r,fold(r,'Orders for Oxford',print.certificate),G,orders,letters)
  hold(r,fold(r,'The letters to Oxford'),G,letters,dance)
  hold(r,fold(r,'The final letter'),G,letter)
  expression(r,D,'blink',p=>p>=sleep&&p<decide?1:undefined)
  const flowers=prop(r,'Fallen orchids',-1.972,.059,-.778)
  for(let j=0;j<8;j++)ball(flowers,0xc7a3bd,.069,.031,.052,.107*cos(j),0,.057*sin(j))
  r.frame(p=>{flowers.visible=p>=sleep})
  r.s.follow(front,G,r.object(G));r.s.follow(dance,D,r.object(D));r.s.follow(letter,G,r.object(G))
}

const dawn:Direction=r=>{
  const [open,gold,shadow,morning,turn,ask,chair,admit,add,quiet]=r.script(
    [5369,'Throw back the remaining window catches.'],
    [5369.266,'Cold grey light gives way to gold.'],
    [5369.415,'A long branch shadow sweeps across the boards.'],
    [5369.731,'Nick pauses in the stir of air.'],
    [5376,'Gatsby rounds on him from the open casement.'],
    [5376.504,'Raise both hands in explanation of the previous afternoon.'],
    [5382,'Sink gloomily onto the couch.'],
    [5384,'Turn up a palm, conceding just a moment of love.'],
    [5387,'Bend forward to add one last qualification.'],
    [5391,'Nick looks away, unable to make sense of it.'])
  frenchWindows(r,open,gold)
  r.move(G,[open,'pull',[-3.586,-3.917],PI],[gold,'idle'],[turn,'listen',undefined,N],
    [ask,'walk'],[5376.886,'walk',[.63,-.732]],[chair,'sit',[1.512,-1.938],-.367],
    [admit,'sit',undefined,N],[add,'sit',undefined,N,0,.119],[quiet,'sit',undefined,N,0,.063])
  r.move(N,[open,'walk',[-.613,-.871]],[gold,'reach',[-2.938,-3.964],PI],
    [shadow,'walk'],[morning,'idle',[-1.983,-2.119],G],[ask,'walk'],[chair,'listen',[.412,-.773],G],
    [quiet,'idle',undefined,[-3.582,-4.213]])
  r.reach(G,'right',open,gold,[-3.721,1.214,-4.517])
  r.reach(G,'left',admit,add,()=>r.local(G,.241,1.047,.413))
  const light=r.s.lightAt(-2.724,2.327,-4.449,0xffdb8e,0,9)
  r.frame(p=>{light.intensity=17.18*r.ease(p,open,shadow)})
  r.say([turn,G],[chair],[admit,G],[add],[5389,G],[quiet])
}

const louisville:Direction=r=>{
  const clerk='A Louisville clerk'
  const [fare,walk,search,last,vestibule,chair,depart,trolley,curve,reach,wind]=r.script(
    [5394,'Count out the last of the army pay.'],
    [5394.299,'Pace the length of the coach in the rhythm of the old walks.'],
    [5394.653,'Look past the glass for the vanished house.'],
    [5404,'Turn for one more search down the aisle.'],
    [5404.262,'Go out through the vestibule.'],
    [5404.421,'Take the canvas folding chair on the open platform.'],
    [5404.464,'Let the station fall away.'],
    [5404.624,'A streetcar races the coach; study its passengers.'],
    [5412,'Turn back to the departing city on the curve.'],
    [5412.389,'Stretch a hand desperately into the slipstream.'],
    [5412.695,'Let the fingers close on nothing.'])
  r.journey([fare,0],[chair,0],[depart,1.7],[trolley,66],[curve,211],[wind,426],[r.end,522])
  r.move(G,[fare,'sit'],[walk,'walk',[-.153,-.384]],[5394.46,'walk',[.017,-5.476]],
    [search,'idle',[-.019,-10.972],-half],[last,'walk'],[vestibule,'walk',[.003,-23.278]],
    [5404.367,'walk',[.007,-26.194]],[chair,'sit',[-.966,-26.573],-.26,-.031],
    [trolley,'sit',undefined,-1.143],[curve,'sit',undefined,-.426],[reach,'sit',undefined,-.963,-.031,.132],
    [wind,'sit',undefined,-.841,-.031,.196])
  r.move(clerk,[fare,'sit'],[trolley,'sit',undefined,.648],[curve,'sit',undefined,.121])
  r.move('A Louisville traveller',[fare,'sit'],[walk,'sit',undefined,-2.657],[last,'sit',undefined,PI])
  r.reach(G,'right',reach,wind,p=>r.local(G,-.345,1.189+.083*r.arc(p,reach,wind),.537))
  hold(r,fold(r,'The last train ticket',print.certificate,.12,.081),G,fare,walk)
  const fareCoins=prop(r,'The last coins')
  for(let j=0;j<4;j++)column(fareCoins,metal(),.013,.004,0,j*.004,0)
  hold(r,fareCoins,G,fare,walk,'leftHand')
  r.s.follow(vestibule,G,r.object(G));r.s.follow(reach,G,r.object(G),1.521)
}

const goodbye:Direction=r=>{
  const gardener='The gardener'
  const [breakfast,weather,approach,drain,refuse,watch,rise,delay,miss,call,steps,ask,shake,leave,turn,shout,
    nod,smile,wave,end]=r.script(
    [5420,'Finish breakfast and come out together on the porch.'],
    [5420.288,'Pause at the change of season.'],
    [5420.665,'The gardener approaches the lowest step.'],
    [5425,'He indicates the pool and the coming leaves.'],
    [5428,'Gatsby stops him, turning apologetically to Nick.'],
    [5431,'Nick examines his wristwatch.'],
    [5431.684,'Rise from the step.'],
    [5435,'Start away and check the impulse.'],
    [5435.65,'Two trains missed; look at the watch again.'],
    [5439,'Promise to telephone.'],
    [5445,'Walk down the steps slowly, side by side.'],
    [5447,'Gatsby searches Nick’s face for reassurance.'],
    [5454,'Join right hands in farewell.'],
    [5454.218,'Nick starts down the drive.'],
    [5454.734,'Turn abruptly at the hedge.'],
    [5457,'Cup a hand to shout the compliment.'],
    [5460.203,'Gatsby first gives a formal nod.'],
    [5460.291,'His whole expression opens into a smile.'],
    [5460.906,'Lift a hand against the white steps in remembered farewell.'],
    [5474,'Nick calls out one last time.'])
  r.move(G,[breakfast,'walk',[.26,-3.616],0,.36],[weather,'idle',[.459,-2.886],0,.12],
    [approach,'listen',undefined,gardener],[refuse,'reach'],[5428.416,'listen',undefined,N],
    [steps,'walk'],[ask,'listen',[.559,-1.988],N,0],[shake,'idle',undefined,N],
    [turn,'listen'],[nod,'idle',undefined,N,0,.083],[smile,'idle',undefined,N,0,-.036],[wave,'reach'],[end,'idle'])
  r.move(N,[breakfast,'sit',[-.561,-3.424],.221,-.109],[drain,'sit',undefined,gardener],[watch,'sit',undefined,0,-.111,.153],
    [rise,'walk',[-.531,-2.788],undefined,.124],[5433,'idle',[-.647,-2.017],G,0],
    [delay,'walk'],[miss,'idle',[-.842,-.986],G],[call,'walk'],[steps,'walk',[-.531,-2.863],undefined,.119],
    [ask,'listen',[-.479,-1.871],G,0],[leave,'walk'],[turn,'idle',[-.881,5.021],G],
    [shout,'talk'],[nod,'listen'],[wave,'idle'],[end,'talk'])
  r.move(gardener,[breakfast,'walk',[-5.121,.676]],[approach,'walk',[-2.313,-1.291]],
    [drain,'listen',[-.027,-1.658],G],[refuse,'idle'],[watch,'walk'],[miss,'idle',[-6.181,3.627]])
  r.reach(N,'left',watch,rise,()=>r.local(N,.153,.957,.294))
  r.reach(N,'left',miss,call,()=>r.local(N,.135,1.276,.359))
  r.join(N,G,shake,leave,[.063,1.113,-1.863])
  r.reach(N,'right',shout,5460,()=>r.local(N,-.11,1.552,.217))
  expression(r,G,'smile',p=>p>=nod?.083+.671*r.ease(p,nod,smile):undefined)
  r.say([drain,gardener],[refuse,G],[watch],[5433,N],[delay],[call,N],[5441,G],[5443,N],[steps],
    [ask,G],[5450,N],[5452,G],[shake],[shout,N],[5460],[5471,N])
  r.s.follow(nod,G,r.object(G))
}

const phone:Direction=r=>{
  const operator='A telephone operator'
  const [quotes,sleep,start,pick,caller,harsh,rigid,silence,want,deny,click,tryAgain,busy,mark,rest]=r.script(
    [5478,'Write quotations across the desk blotter.'],
    [5478.153,'The pencil slips as Nick sleeps in his chair.'],
    [5478.223,'The bell jerks him upright.'],
    [5478.317,'Reach for the receiver.'],
    [5478.378,'Jordan answers on the far side of the wire.'],
    [5478.798,'Her voice hardens; draw away from the earpiece.'],
    [5491,'Nick sits rigid at the next reproach.'],
    [5498,'Both hold the line in silence.'],
    [5500,'A last effort to arrange a meeting.'],
    [5507,'Shake the head and refuse the afternoon.'],
    [5513.311,'One sharp click ends the conversation.'],
    [5518,'Pick up again to call Gatsby.'],
    [5518.204,'After four attempts the operator cuts in.'],
    [5518.565,'Circle the afternoon train on the timetable.'],
    [5518.892,'Lean back and stare across the office.'])
  actor(r.s,'jordan',2.767,-.431,-half,'phone',{color:ivory})
  r.move(N,[quotes,'read'],[sleep,'sit',undefined,.041,0,.298,.099],[start,'sit',undefined,-.331,0,-.149],
    [pick,'sit',undefined,-.288],[caller,'sit',undefined,-.247],[harsh,'sit',undefined,-.22,0,-.069],
    [rigid,'sit',undefined,-.249],[silence,'sit'],[want,'sit',undefined,-.243,0,.09],
    [deny,'sit',undefined,-.312],[click,'sit',undefined,-.227,0,.163],
    [tryAgain,'sit'],[mark,'read'],[rest,'sit',undefined,.021,0,-.126])
  r.move(J,[caller,'phone'],[harsh,'phone',undefined,-1.231],[rigid,'phone',undefined,-1.473,0,.106],
    [silence,'listen'],[want,'phone'],[deny,'phone',undefined,.413],[click,'idle'])
  r.show(J,caller,click)
  r.move(operator,[quotes,'sit'],[tryAgain,'piano'],[busy,'sitTalk'],[mark,'sit'])
  r.reach(N,'right',quotes,sleep,()=>[-.096+.076*sin(r.articulation*6),.846,-1.263])
  r.reach(N,'right',pick,click,()=>r.local(N,-.111,1.097,.066))
  r.reach(N,'right',tryAgain,mark,p=>{
    const u=.5-.5*cos(r.progress(p,tryAgain,busy)*PI*8)
    return [-.386+.303*u,.961+.177*u,-1.179-.423*u]
  })
  wire(r,[-.44,-1.043],[pick,click,N],[tryAgain,mark,N])
  const receiver=prop(r,'The other end of the line')
  column(receiver,0x201d15,.026,.176,0,0,0)
  column(receiver,metal(),.05,.052,0,.068,0).rotation.z=half
  hold(r,receiver,J,caller,click)
  const timetable=fold(r,'Train times',print.schedule,.258,.239)
  timetable.position.set(-.049,.819,-1.224);timetable.rotation.x=-half
  const pencil=rod(r.s.live,0xd0a53a,.006,[0,0,0],[.044,.117,.036])
  hold(r,pencil,N,mark,rest)
  r.reach(N,'right',mark,rest,p=>{
    const turn=r.progress(p,mark,rest)*PI*2
    return [-.052+.041*cos(turn),.866,-1.211+.013*sin(turn)]
  })
  for(let i=0;i<24;i++){
    const circle=ball(timetable,0x58403c,.007,.002,.002,.041*cos(PI*i/12),.013*sin(PI*i/12),.012)
    r.frame(p=>{circle.visible=r.progress(p,mark,rest)>i/24})
  }
  r.frame(p=>{
    timetable.visible=p>=mark
    if(p>=deny&&p<5509)r.part(N,'head').rotation.y+=.204*sin(r.since(deny)*.42)
  })
  expression(r,N,'blink',p=>p>=sleep&&p<start?1:undefined)
  r.say([5488,J],[rigid],[5494,J],[5496,N],[silence],[want,J],[5502,N],[5504,J],[deny,N],[5509,J],[5511,N],[click],
    [busy,operator],[mark])
}

const michaelis='Michaelis'
const wilson:Direction=r=>{
  const sister='Catherine', motorist='A motorist helping Catherine', stranger='The last stranger', watcher='A man keeping vigil'
  const [pass,night,arrive,faint,catchHer,driveOff,rock,shut,leave,coffee,quiet,flinch,appeal,bugs,pace,sit,breakRhythm,
    point,open,lift,nod,cry,accuse,deny,shakeHead,rockAgain,twist,blue,dark,look,rise,pane,see,reply,visitor,food,go,empty]=r.script(
    [5526,'Nick moves across the passing coach to avoid looking out.'],
    [5526.801,'Return to the garage as it was after the visitors left.'],
    [5535.26,'Catherine staggers in looking for the ambulance.'],
    [5535.539,'Her knees give way.'],
    [5535.646,'A motorist catches her and helps her to his car.'],
    [5535.788,'Drive her away toward Flushing.'],
    [5543.135,'George rocks on the office couch.'],
    [5543.43,'A watcher closes the office door against the curious.'],
    [5543.595,'The crowd thins; ask the last stranger to wait.'],
    [5543.813,'Michaelis goes next door for a pot of coffee.'],
    [5554,'The rocking slows as George begins to speak about the car.'],
    [5561,'Flinch at the recollection of Myrtle’s bruise.'],
    [5561.692,'Michaelis tries to distract him.'],
    [5574,'Beetles knock against the lamp and a car tears by outside.'],
    [5574.655,'Pace the cramped room.'],
    [5574.876,'Sit down beside George to quiet him.'],
    [5594,'An effort to answer interrupts the rocking.'],
    [5598,'Wilson indicates the drawer of the bench.'],
    [5604,'Michaelis pulls the drawer all the way out.'],
    [5608,'Lift the new leash by its silver braid.'],
    [5610,'Wilson follows it with his eyes and nods.'],
    [5619.39,'Michaelis abandons his explanations at the whispered cry.'],
    [5625,'Wilson makes the accusation without looking up.'],
    [5637,'Michaelis insists it was an accident.'],
    [5639,'Narrow the eyes and shake the head.'],
    [5657,'George resumes rocking.'],
    [5657.516,'Michaelis stands twisting the leash in his hand.'],
    [5662.353,'Light creeps into the opening behind them.'],
    [5662.785,'Michaelis snaps off the hanging lamp.'],
    [5668,'George fixes his eyes on the waste ground.'],
    [5672.31,'Push up from the couch and cross to the window.'],
    [5672.569,'Press his face to the pane.'],
    [5679,'Michaelis looks over his shoulder toward the giant eyes.'],
    [5685,'Turn away from the window while Wilson remains.'],
    [5692,'A watcher returns by car.'],
    [5692.243,'Serve breakfast for three; two men eat.'],
    [5692.535,'Michaelis goes home exhausted.'],
    [5692.794,'Run back too late: Wilson has vanished.'])
  actor(r.s,'lady',2.123,-4.296,PI,'idle',{name:sister,color:'#825335'})
  actor(r.s,'guest',3.142,-4.177,PI,'idle',{name:motorist,color:'#695548'})
  actor(r.s,'nick',-1.19,-12.566,-.018,'walk',{color:navy})
  r.move(N,[pass,'walk',[-6.011,-12.412],-1.69,.724],[night,'idle',[-22.17,-12.451]])
  r.hide(N,night)
  r.move(sister,[arrive,'walk',[1.486,-2.833]],[faint,'brace',[2.011,-4.516],1.617],
    [catchHer,'crouch',[2.376,-4.277],1.193,0,.124,-.463],[driveOff,'sit'])
  r.show(sister,arrive,5543)
  r.move(motorist,[night,'idle',[3.14,-4.228],sister],[faint,'reach',[2.916,-4.36],sister],
    [catchHer,'brace'],[driveOff,'drive'])
  r.show(motorist,night,5543)
  const car=drive(r,'ford',2.649,-1.318,-half)
  r.path(car,[night,2.649,-1.318],[driveOff,2.649,-1.318],[5543,-19.828,-1.822])
  r.before(p=>{car.visible=p>=night&&p<5543})
  board(r,sister,car,'ford',1,driveOff,5543);board(r,motorist,car,'ford',0,driveOff,5543)
  for(const k of [-1,1])r.reach(motorist,k<0?'right':'left',catchHer,driveOff,()=>r.local(sister,k*.159,.884,.076))
  const couch=prop(r,'Wilson’s worn office couch',2.671,0,-8.544)
  box(couch,0x593e2b,1.891,.326,.658,0,.214,0)
  box(couch,0x7f6657,1.903,.114,.682,0,.402,0)
  box(couch,0x84685e,1.911,.736,.17,0,.682,-.373)
  r.block(couch,1.923,.854)
  r.move(W,[pass,'sit',[2.324,-8.454],.113],[rock,'sitWeep'],[quiet,'sit',undefined,michaelis],
    [flinch,'sitWeep'],[appeal,'sit'],[point,'sit',undefined,-2.828],[lift,'sit',undefined,michaelis],
    [cry,'sitWeep'],[accuse,'sit',undefined,1.137],[shakeHead,'sit'],[rockAgain,'sitWeep'],
    [look,'sit',undefined,-1.53],[rise,'walk',[1.729,-8.221]],[pane,'idle',[-.816,-8.763],-half,0,.112],
    [reply,'idle'],[go,'walk'],[empty,'idle',[3.246,-5.979]])
  r.hide(W,empty)
  r.cue(W,(p,g,pose)=>{
    if(p>=rock&&p<breakRhythm||p>=rockAgain&&p<look)g.rotation.x=.084+.137*sin(r.articulation*3.321)
    return pose
  })
  r.move(michaelis,[pass,'listen',[3.739,-7.621],W],[arrive,'walk'],[faint,'listen',[2.009,-5.76],sister],
    [rock,'walk'],[leave,'listen',[3.214,-6.968],stranger],[coffee,'walk'],
    [5543.896,'walk',[9.049,-4.679]],[quiet,'listen',[2.747,-7.34],W],
    [appeal,'listen',undefined,W,0,.087],[bugs,'idle',undefined,[3.693,-7.313],0,-.129],
    [pace,'walk'],[sit,'sit',[3.223,-8.444],-.877],[point,'walk',[3.682,-8.009]],
    [5600,'walk',[3.843,-9.41]],[open,'kneel',[3.158,-10.986],PI],
    [lift,'idle',[3.165,-10.847],W],[cry,'walk'],[accuse,'idle',[3.687,-8.742],W],
    [deny,'idle'],[rockAgain,'sit',[3.189,-8.446],-.682],[twist,'idle',[3.714,-8.067],W],
    [blue,'walk'],[dark,'reach',[3.971,-7.413],PI],[look,'idle',undefined,W],
    [rise,'walk'],[see,'idle',[.773,-8.829],-half],[reply,'listen',undefined,W],
    [visitor,'walk'],[food,'reach',[3.377,-6.667],watcher],[go,'walk'],
    [5692.68,'idle',[7.216,-4.891]],[empty,'run'],[5692.991,'idle',[3.091,-7.147],[2,-9]])
  r.move(stranger,[pass,'listen'],[leave,'idle',[2.014,-6.327],michaelis],
    [coffee,'walk'],[quiet,'idle',[3.771,-4.428],0]);r.hide(stranger,quiet)
  r.move(watcher,[pass,'idle'],[rock,'walk'],[shut,'pull',[1.41,-11.653],PI],
    [leave,'walk'],[coffee,'idle',[2.771,-4.632],0],[visitor,'walk'],[food,'listen',[2.289,-6.284],michaelis])
  r.hide(watcher,coffee,visitor)
  const door=prop(r,'Wilson’s office door')
  box(door,0x645b46,1.097,2.265,.067,0,1.19,0)
  box(door,0xa48758,.817,1.219,.073,0,1.566,.027)
  r.path(door,[pass,.601,-11.814,0,-half],[shut,.601,-11.814],[5543.521,1.21,-12.089,0,0])
  r.block(door,1.097,.094)
  const pot=prop(r,'Michaelis’ coffee pot')
  column(pot,metal(),.107,.231,0,.117,0,.073)
  rod(pot,metal(),.029,[-.077,.113,0],[-.173,.218,0])
  hold(r,pot,michaelis,5543.902,flinch)
  const passing=drive(r,'ford',-33,.442,half)
  r.path(passing,[bugs,-33,.442],[5574.328,38,.471],[visitor,13.632,.774],[food,2.611,.514])
  r.before(p=>{passing.visible=p>=bugs&&p<pace||p>=visitor})
  const drawer=prop(r,'Wilson’s drawer'),leash=prop(r,'The silver dog leash')
  wilsonDrawer(drawer,leash)
  r.path(drawer,[pass,3.04,-11.714,.029],[open,3.04,-11.714],[5604.228,3.04,-11.387])
  const stop=prop(r,'Drawer clearance')
  r.before(()=>{stop.position.set(3.04,0,drawer.position.z-.092)})
  r.block(stop,.645,.36)
  r.reach(michaelis,'right',open,5604.302,()=>[3.04,.687,drawer.position.z+.072])
  r.reach(michaelis,'right',lift,cry,()=>r.local(michaelis,-.118,1.37,.477))
  r.frame(p=>{
    if(p<lift){leash.position.set(3.04,.659,drawer.position.z-.167);leash.rotation.set(0,0,0)}
    else {
      r.follow(leash,michaelis)
      leash.rotation.z=half+(p>=twist?.677*sin(r.articulation*4.26):0)
      leash.position.y-=.137
    }
    if(p>=nod&&p<5612)r.part(W,'head').rotation.x+=.158*r.arc(p,nod,5612)
    if(p>=shakeHead&&p<5642)r.part(W,'head').rotation.y+=.209*sin(r.since(shakeHead)*.236)
  })
  const lamp=r.s.scene.getObjectByName('Repair bay pendant') as SpotLight
  const daylight=r.s.lightAt(-.579,2.416,-8.677,0xafd6ff,0,7)
  for(let i=0;i<7;i++){
    const insect=ball(r.s.live,0x4c2918,.011,.008,.019,0,0,0)
    r.frame(p=>{
      insect.visible=p>=bugs&&p<dark
      const a=r.articulation*5.172+i
      insect.position.set(3.693+.186*sin(a),2.567+.139*sin(2*a),-7.313+.216*cos(a))
    })
  }
  r.frame(p=>{
    if(lamp)lamp.intensity=22*(1-r.ease(p,dark,5662.938))
    daylight.intensity=19*r.ease(p,blue,look)
  })
  r.say([quiet,W],[flinch],[appeal,michaelis],[5569,W],[5571,michaelis],[bugs],[5582,michaelis],
    [5586,W],[5588,michaelis],[5592,W],[breakRhythm],[point,W],[5600,michaelis],[5602,W],[open],[lift,michaelis],
    [nod],[5612,W],[5615,michaelis],[5617,W],[5619,michaelis],[cry,W],[5627,michaelis],[5629,W],[5631,michaelis],
    [5635,W],[deny,michaelis],[shakeHead],[5642,W],[5647],[5652,michaelis],[5654,W],[rockAgain],[5660,michaelis],
    [5662],[5672,W],[see],[5683,W],[reply,michaelis],[5685.349])
  r.s.follow(arrive,sister,r.object(sister));r.s.follow(rock,W,r.object(W),1.52)
  r.s.follow(open,'The drawer',drawer,1.251);r.s.follow(lift,'The dog leash',leash,.371)
  r.s.follow(rise,W,r.object(W))
  r.s.follow(empty,michaelis,r.object(michaelis))
}

const walk:Direction=r=>{
  const server='A man at the restaurant door', driver='A motorist at the coffee counter'
  const [port,food,slow,boys,car,vanish,guess,returning,ask]=r.script(
    [5699,'Trace George’s slow progress on foot toward Port Roosevelt.'],
    [5699.11,'Pay for a sandwich and coffee.'],
    [5699.181,'Leave the bread untouched and resume the walk.'],
    [5699.272,'Two boys look after the unsteady stranger.'],
    [5699.396,'Stop to stare at the passing motorist.'],
    [5699.479,'George disappears from the reconstruction for three hours.'],
    [5699.61,'The waiting garage men look down the empty road.'],
    [5699.819,'Pick up Wilson’s trail much farther along.'],
    [5699.902,'Ask the way to Gatsby’s mansion and head off alone.'])
  r.move(W,[port,'walk',[2.817,-1.706]],[food,'idle',[7.843,-3.134],server],[slow,'walk'],
    [boys,'walk',[3.018,-2.004]],[car,'idle',[-2.802,-1.887],driver],
    [vanish,'walk'],[returning,'walk',[-12.817,-3.191]],[ask,'listen',[-10.183,-2.141],'A man grey with fly ash'],
    [5699.948,'walk'],[5699.996,'idle',[-7.221,-1.783],half])
  r.hide(W,vanish,returning)
  r.move(server,[port,'walk'],[food,'reach',[8.613,-3.449],W],[slow,'idle',undefined,W])
  r.join(server,W,food,slow,[8.261,1.106,-3.274])
  const sandwich=prop(r,'The uneaten sandwich')
  for(let i=0;i<3;i++)box(sandwich,i===1?0x845335:0xe7be83,.149,.028,.101,0,.027*i,0)
  hold(r,sandwich,W,food,vanish)
  const cup=column(r.s.live,0xe5ded2,.046,.101,0,0,0)
  hold(r,cup,W,food,boys,'leftHand')
  r.reach(W,'left',food,boys,p=>r.local(W,.091,1.144+.282*r.arc(p,food,boys),.214))
  const ford=drive(r,'ford',11,1.966,-half)
  r.path(ford,[boys,12.441,1.966],[car,-1.341,1.927],[vanish,-17.618,1.796])
  r.move(driver,[port,'drive'],[guess,'idle',[-40.648,-9.112],[-41.42,-11]])
  board(r,driver,ford,'ford',0,port,guess)
  const boyNames=[]
  for(let i=0;i<2;i++){
    const boy=actor(r.s,'guest',.115+i*.774,-3.84,0,'idle',{name:'Boys by the road',scale:.746,color:i?navy:'#81654e'})
    const id=r.identify(`Roadside boy ${i}`,boy)
    boyNames.push(id)
    r.move(id,[port,'kneel'],[boys,'idle',undefined,W],[car,'listen',undefined,W],[vanish,'run'],[guess,'idle',[6.761+i*.81,-2.776]])
  }
  r.move('A man grey with fly ash',[guess,'idle',[-9.227,-2.665],half],[ask,'reach',undefined,W],[5699.969,'idle',undefined,half])
  r.s.follow(vanish,'The boys by the road',r.object(boyNames[0]),1.319)
  r.s.follow(guess,server,r.object(server))
  r.s.follow(returning,W,r.object(W))
  r.say([food,server],[slow],[boys,boyNames[0]],[car],[ask,W],[5699.946,'A man grey with fly ash'])
}

const pool:Direction=r=>{
  const butler='The butler',driver='The chauffeur',gardener='The gardener'
  const [dress,message,fetch,pump,order,wing,shoulder,shift,offer,refuse,water,wait,look,shiver,approach,
    shot,fall,come,run,hurry,drain,drift,wind,leaves,edge,lift,carry,discover,stop]=r.script(
    [5716,'Gatsby steps out dressed for a swim.'],
    [5716.162,'Leave word with the butler to bring any call.'],
    [5716.321,'Collect the collapsed air mattress by the garage.'],
    [5716.513,'The chauffeur works the pump and the five seams swell.'],
    [5716.64,'Gatsby forbids anyone to take out the car.'],
    [5716.897,'The driver looks toward the damaged right wing.'],
    [5724,'Swing the inflated mattress onto a shoulder.'],
    [5724.267,'Stop beneath the trees to shift its weight.'],
    [5724.443,'The chauffeur starts forward to help.'],
    [5724.673,'Shake the head and go on alone.'],
    [5729,'Slide the mattress into the water and climb aboard.'],
    [5729.11,'The butler waits by the silent telephone.'],
    [5729.335,'Look up through the leaves.'],
    [5729.503,'A shiver runs through Gatsby.'],
    [5729.918,'A pale figure passes through the trees at the far side.'],
    [5742,'Two reports: the chauffeur stops and looks up.'],
    [5742.154,'The mattress lurches and Gatsby lies still.'],
    [5742.32,'Nick hurries from the train.'],
    [5742.463,'His run up the front steps alarms the staff.'],
    [5742.755,'All four race down to the pool.'],
    [5750,'A faint current starts the mattress moving.'],
    [5750.275,'The loaded float drifts broadside across the pool.'],
    [5750.499,'A gust changes its course.'],
    [5750.762,'A cluster of leaves touches the float and turns it in a circle.'],
    [5750.947,'Draw it alongside the marble coping.'],
    [5759,'Raise Gatsby and the mattress clear of the water.'],
    [5759.191,'Start toward the house together.'],
    [5759.465,'The gardener turns his head toward Wilson on the grass.'],
    [5759.795,'Stop at the discovery.'])
  const raft=r.object('Seamed rubber air mattress')
  r.s.view(1.72,5.49,-.261,-3.967,1.259)
  const pumpBase=prop(r,'Air pump',-1.794,0,-4.319)
  column(pumpBase,metal(),.041,.488,0,.244,0)
  box(pumpBase,0x3d3935,.281,.019,.138,0,.017,0)
  const grip=prop(r,'Pump piston',-1.794,.711,-4.319)
  column(grip,metal(),.018,.426,0,-.213,0)
  rod(grip,0x664936,.028,[-.164,0,0],[.164,0,0])
  rod(pumpBase,0x34251e,.012,[0,.166,0],[.997,.119,.334])
  r.before(p=>{
    grip.position.y=.691+.156*sin(6*PI*r.progress(p,pump,order))
    grip.visible=pumpBase.visible=p>=fetch&&p<shoulder
    const inflation=r.ease(p,pump,order)
    raft.scale.set(.61+.39*inflation,.14+.86*inflation,.79+.21*inflation)
  })
  const car=drive(r,'gatsby',-10.327,-4.713,half)
  const dent=prop(r,'Buckled edge of the right fender')
  car.add(dent)
  dent.position.set(-.921,.824,1.961)
  for(let i=-2;i<=2;i++)box(dent,metal(0x986830),.078,.017,.149,0,.018*cos(i*3),.091*i).rotation.z=.44*i
  r.path(raft,[dress,-1.164,-4.612,.034,half],[pump,-1.164,-4.612,.044,half],
    [order,-1.164,-4.612,.126,half],[shoulder,-.767,-4.689,.51,half,.337],
    [5724.156,-.038,-4.573,1.388,half,.11,half],[shift,.373,-4.336,1.384,half,.126,half],
    [offer,.737,-4.031,1.463,half,.125,1.329],[refuse,.771,-3.921,1.429,half,.133,half],
    [5724.882,1.361,-3.212,1.191,.211,.264,1.263],[water,1.343,-1.746,-.087,.171],
    [wait,1.213,-.629,-.071,.18],[look,1.274,.419,-.073,.412],
    [shot,1.917,1.131,-.076,.832],[fall,2.079,1.063,-.137,.771,.023,.147],
    [drain,2.242,1.081,-.094,.693],[drift,1.041,.912,-.092,.511],
    [wind,.073,.68,-.09,.642],[leaves,-.247,-.344,-.093,.789],
    [5750.877,-.383,-.627,-.094,2.331],[edge,-.44,-2.146,-.093,half],
    [lift,-.44,-2.47,.177,half],[carry,-.44,-3.962,.871,half],[discover,-.439,-4.76,.874,half],
    [stop,-.374,-5.936,.879,half])
  r.block(raft,1.025,2.377)
  r.move(G,[dress,'walk',[-.23,-3.967]],[message,'listen',[.417,-4.472],butler],
    [fetch,'walk'],[pump,'kneel',[-1.132,-3.627],PI],[order,'idle',[-.829,-3.911],driver],
    [wing,'idle',undefined,[-11,-5]],[shoulder,'pull',[-.214,-4.173],half],
    [shift,'idle',[.591,-4.016],half],[offer,'idle',[.829,-3.783],driver],
    [refuse,'walk'],[water,'kneel',[1.166,-3.374],0],[wait,'idle',undefined,0,.183,-half],
    [shiver,'idle'],[fall,'idle'])
  r.cue(G,(p,g,pose)=>{
    if(p<wait)return pose
    g.position.copy(raft.localToWorld(new Vector3(0,.249,.856)))
    g.rotation.set(-half+.042*r.arc(p,shot,fall),raft.rotation.y,p<shot?.055*r.arc(p,shiver,approach):.077,'YXZ')
    return 'idle'
  })
  for(const k of [-1,1]) {
    r.reach(G,k<0?'right':'left',shoulder,water,()=>raft.localToWorld(new Vector3(k*.341,.096,.078)).toArray())
    r.reach(driver,k<0?'right':'left',pump,order,()=>[-1.794+.119*k,grip.position.y,-4.319])
  }
  expression(r,G,'blink',p=>p>=fall?1:undefined)
  r.still(G,fall)
  r.move(driver,[dress,'idle',[-2.614,-4.891],G],[fetch,'walk'],[pump,'crouch',[-1.821,-3.796],PI],
    [order,'listen',[-2.068,-4.051],G],[wing,'idle',undefined,-half],
    [shift,'walk'],[offer,'reach',[-.287,-3.811],G],[water,'walk'],[wait,'idle',[-4.37,-5.37],-half],
    [shot,'brace',undefined,[2,1]],[come,'idle',undefined,N],[hurry,'run'],
    [drain,'idle',[-1.831,-3.716],G],[edge,'kneel',[-1.262,-3.336],G],[carry,'walk',[-1.34,-4.588]],
    [stop,'idle',[-1.247,-6.716],gardener])
  r.move(butler,[dress,'listen',[1.47,-4.779],G],[fetch,'walk'],[pump,'walk',[5.176,-5.381]],
    [shift,'walk',[8.139,-2.368]],[wait,'idle',[10.897,2.699],1.468],[shot,'idle'],
    [run,'run'],[hurry,'run',[6.916,-3.477]],[drain,'idle',[1.413,-3.811],G],
    [edge,'kneel',[.244,-3.337],G],[carry,'walk',[.267,-4.619]],[stop,'idle',[.357,-6.609],gardener])
  r.move(gardener,[dress,'idle',[6.771,-4.754],-.875],[run,'idle',undefined,N],[hurry,'run'],
    [drain,'idle',[1.914,-4.668],G],[edge,'kneel',[.759,-3.432],G],[carry,'walk',[.228,-3.356]],
    [discover,'walk',[.238,-4.118],W],[stop,'idle',[.34,-5.246],W])
  r.move(N,[come,'run',[.516,-9.673]],[run,'idle',[.834,-11.762],PI,.12],
    [hurry,'run'],[drain,'idle',[-.426,-3.699],G,0],[edge,'kneel',[-.684,-3.391],G],
    [carry,'walk',[-1.136,-3.334]],[stop,'idle',[-1.096,-5.203],W])
  r.show(N,come)
  for(const [id,x,z] of [[N,-.478,-.77],[driver,.511,-.797],[butler,.502,.65],[gardener,-.489,.65]] as const)
    r.reach(id,'right',lift,r.end+1,()=>raft.localToWorld(new Vector3(x,.012,z)).toArray())
  r.move(W,[approach,'walk',[9.317,-5.76]],[shot,'idle',[6.547,-2.062],G],
    [fall,'brace'],[discover,'idle',[9.617,-5.993],-1.21,.174,-half])
  r.show(W,approach)
  r.hide(W,5742.18,lift)
  r.still(W,lift)
  expression(r,W,'blink',p=>p>=lift?1:undefined)
  r.cue(W,(p,g,pose)=>{
    if(p>=lift){g.position.set(9.617,.174,-5.993);g.rotation.set(-half,-1.21,0,'YXZ')}
    return pose
  })
  const cluster=prop(r,'A cluster of leaves')
  for(let j=0;j<11;j++)ball(cluster,j%2?0x9b6f29:0xd7af54,.066,.006,.034,.171*cos(j),0,.139*sin(j)).rotation.y=j
  r.path(cluster,[dress,-2.63,-1.426,-.109],[wind,-1.992,-.738],[leaves,-.886,-.317],[edge,-1.537,-.932])
  const ring=mesh(r.s.live,new TorusGeometry(.747,.009,6,72),0x8d524c,-.376,-.114,-.568)
  ring.name='The circle in the water'
  ring.rotation.x=half
  r.frame(p=>{
    ring.visible=p>=leaves
    ring.scale.setScalar(.041+.959*r.ease(p,leaves,edge))
    if(p>=refuse&&p<water)r.part(G,'head').rotation.y+=.186*sin(r.since(refuse)*.214)
  })
  r.say([message,G],[fetch],[order,G],[wing],[offer,driver],[refuse])
  r.s.follow(message,G,r.object(G));r.s.follow(pump,driver,r.object(driver))
  r.s.follow(shoulder,'The air mattress',raft,.61);r.s.follow(wait,'At the pool',raft,.947)
  r.s.follow(hurry,N,r.object(N));r.s.follow(drain,'The floating mattress',raft,.687)
}

export const book={sleepless,fay,parting,dawn,louisville,goodbye,phone,wilson,walk,pool}
