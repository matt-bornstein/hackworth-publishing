import { Vector3 } from 'three'
import { chair } from '../../furniture'
import { actor, coupe, ivory, linen, navy } from '../acting'
import { Detail } from '../boroughs/detail'
import { globePump } from '../boroughs/garage'
import { bottle } from '../dressing'
import { travelCase } from '../grounds/sculpture'
import { print } from '../interiors/studio'
import { ball, box, column, metal, put, rod } from '../workshop'
import { trot } from './animals'
import { runningGear } from './chassis'
import { floor } from './dance'
import { expression, fold, hold, prop, release } from './props'
import { B, D, G, J, M, N, PI, T, arch, cos, half, sin, type Direction, type Play } from './score'
import { board, chassis, drive } from './travel'

const guests:Direction=r=>{
  const [bells,gossip,rose,list,east,noses,white,fight,fallen,strike,west,game,lose,boarder,benny,hip,end]=r.script(
    [2059,'Turn the Sunday arrivals out onto the lawn.'],
    [2063,'Two women drift from the bar toward the flower bed, trading accusations.'],
    [2063.729,'Offer the requested rose; tip the last drink into her glass.'],
    [2069,'Nick writes in the margins of the folded train schedule.'],
    [2077,'The East Egg contingent sweeps across the floor.'],
    [2077.469,'The Blackbucks gather in a corner and lift their noses at a passerby.'],
    [2077.835,'The white-haired Beaver pushes past the group.'],
    [2086.148,'Clarence Endive and Etty come to blows in the garden.'],
    [2086.492,'Snell stumbles and puts a hand out on the gravel.'],
    [2086.644,'Mrs Swett’s car crosses his outstretched hand; he rolls clear.'],
    [2097,'The arriving West Egg crowd divides around him.'],
    [2097.6,'Chips change hands around the little card table.'],
    [2097.8,'Ferret steps outside empty-handed.'],
    [2109,'Klipspringer makes himself at home again by the piano.'],
    [2118,'Benny arrives with four almost identical companions.'],
    [2127.552,'Claudia and Duke come through behind the last party.'],
    [2135,'Fold up the grey list while the party continues around it.'])
  floor(r,[bells,white,19],[fight,fallen,2],[west,end,28])
  const guest=r.identify('At the roses',r.s.live.children.find(o=>o.userData.rawRole==='lady'&&Math.abs(o.position.x-.83)<.01)!)
  const hostess='A woman from East Egg'
  r.move(G,[bells,'listen',[-.83,-.022],guest],[gossip,'walk'],[rose,'reach',[2.944,.253],guest],
    [list,'walk'],[east,'idle',[1.021,-1.409],-half],[fight,'listen',undefined,'Etty'],[west,'walk'],[game,'idle',[1.522,1.239],-.977])
  r.move(guest,[bells,'listen'],[gossip,'walk'],[rose,'listen',[3.754,.377],G],[list,'drink'],[east,'walk'],[noses,'idle',[5.218,2.16],hostess])
  r.move(hostess,[bells,'walk',[3.46,2.242]],[gossip,'listen',[1.473,-.377],guest],
    [rose,'walk'],[list,'idle',[4.194,1.304],guest])
  const stem=prop(r,'The last rose')
  rod(stem,0x4a6236,.004,[0,-.106,0],[0,.177,0])
  for(let i=0;i<11;i++)ball(stem,0xe29199,.028,.023,.018,.023*cos(i*2.538),.174+.003*i,.024*sin(i*2.538)).rotation.y=i
  r.join(G,guest,rose,2063.868,[3.342,1.116,.333])
  r.frame(p=>{stem.visible=p>=rose&&p<east;r.follow(stem,p<2063.836?G:guest)})
  hold(r,coupe(r.s.live),guest,2063.869,east)
  actor(r.s,'nick',-.932,2.224,-.34,'listen',{color:linen})
  r.move(N,[bells,'idle',[-.87,2.947],G],[list,'idle',undefined,-.676,0,.14],
    [noses,'idle',undefined,-.248],[fallen,'idle',undefined,[-2.3,6.61]],[west,'idle',undefined,.051,0,.083],
    [boarder,'idle',undefined,[-1,-5]],[benny,'listen',undefined,'Benny McClenahan'],[end,'idle',undefined,.08])
  const page=fold(r,'Nick’s guest list',print.schedule,.239,.272)
  hold(r,page,N,list,end,'leftHand')
  const pencil=prop(r,'Pencil on the timetable')
  rod(pencil,0xd5ab3b,.005,[0,.083,-.05],[.031,-.061,.061])
  hold(r,pencil,N,list,end)
  r.reach(N,'left',list,end,()=>r.local(N,.032,1.177,.356))
  r.reach(N,'right',list,end,()=>r.local(N,-.067+.043*sin(r.articulation*4),1.245,.294))
  for(const [id,x,z,tone] of [
    ['Doctor Civet',1.88,-3.894,'#c6c0ad'],['A Blackbuck',3.238,-4.681,'#3c3c46'],
    ['Mrs. Blackbuck',4.443,-4.081,'#984c69'],['Edgar Beaver',2.026,-4.632,'#778992'],
  ] as const) {
    actor(r.s,id==='Mrs. Blackbuck'?'lady':'guest',x,z,0,'idle',{name:id,color:tone})
    r.move(id,[east,'walk',[x,-6.08]],[noses,'idle',[x,z],1.303],
      [white,id==='Edgar Beaver'?'walk':'listen',undefined,id==='Edgar Beaver'?0:'Edgar Beaver',0,-.101],
      [fight,'idle',id==='Edgar Beaver'?[2.102,-1.314]:[x,z],[-.216,-1.417]])
    r.show(id,east)
  }
  for(const [id,k] of [['Clarence Endive',1],['Etty',-1]] as const) {
    actor(r.s,'guest',0,0,0,'listen',{name:id,color:k>0?ivory:'#685543'})
    r.move(id,[white,'walk',[-3.621+1.37*k,3.228]],[fight,'argue',[-3.618+.421*k,2.823],-k*half],
      [2086.23,k>0?'reach':'brace'],[2086.326,'walk',[-3.618+.516*k,2.823]],
      [fallen,'idle',[-3.618+1.173*k,3.501],-half])
    r.show(id,white,west)
  }
  const car=drive(r,'ford',-13,7.27,half),snell='Ripley Snell'
  actor(r.s,'lady',0,0,0,'drive',{name:'Mrs. Ulysses Swett',color:'#d88577'})
  r.move('Mrs. Ulysses Swett',[fallen,'drive'])
  board(r,'Mrs. Ulysses Swett',car,'ford',0,fallen,west)
  r.show('Mrs. Ulysses Swett',fallen,west)
  r.path(car,[fallen,-12.414,7.27],[strike,-3.641,7.27],[2086.838,2.633,7.27],[west,9.139,7.27])
  r.before(p=>{car.visible=p>=fallen&&p<west})
  actor(r.s,'guest',-2.33,5.78,.076,'idle',{name:snell,color:'#655965'})
  r.move(snell,[2086.326,'walk'],[fallen,'brace',[-2.31,5.908],.047,0,.143,.17],
    [2086.594,'kneel',[-2.302,5.976],0,0,.657],[strike,'kneel',[-2.303,5.962],0,0,.712],
    [2086.708,'weep',[-2.034,5.841],-.243,.169,-.042,-1.412],[west,'kneel',[-1.724,5.774],1.17])
  r.reach(snell,'right',2086.577,2086.682,[-2.371,.074,6.582])
  r.show(snell,2086.326,2097.301)
  const ferret='James B. Ferret', roommate='Klipspringer'
  actor(r.s,'guest',-5.617,4.334,-half,'idle',{name:ferret,color:'#625148'})
  r.move(ferret,[west,'listen'],[game,'reach'],[lose,'walk'],[boarder,'idle',[-2.018,2.541],PI])
  r.show(ferret,west)
  for(let i=0;i<11;i++){
    const chip=column(r.s.live,i%2?0x923036:0xe5d3a4,.026,.014,0,0,0)
    r.frame(p=>{
      chip.visible=p>=west
      chip.position.set(-6.14-.427*r.ease(p,game,lose),.77+.016*(i%4),4.226+.071*Math.floor(i/4))
    })
  }
  actor(r.s,'guest',1.58,-7.417,0,'idle',{name:roommate,color:'#9b876c'})
  r.move(roommate,[lose,'walk'],[boarder,'listen',[.554,-5.194],[-.3,-6.76]],[2109.208,'reach'],[benny,'idle'])
  r.show(roommate,lose)
  const leader='Benny McClenahan'
  actor(r.s,'guest',.251,7.234,PI,'walk',{name:leader,color:navy})
  r.move(leader,[benny,'walk'],[2118.416,'idle',[.336,2.015],G])
  r.show(leader,benny)
  for(let i=0;i<4;i++){
    const id=`Benny’s companion ${i+1}`
    actor(r.s,'lady',i*.88-1.177,8.243,PI,'walk',{name:id,color:['#d4c5a5','#e1bd95','#c8bb94','#edcda6'][i]})
    r.move(id,[benny,'walk'],[2118.416,'listen',[i*.871-1.174,3.375],leader],[2127,'listen',undefined,'Duke'])
    r.show(id,benny)
  }
  for(const [id,k] of [['Miss Claudia Hip',1],['Duke',-1]] as const) {
    actor(r.s,k<0?'guest':'lady',-.752*k,9.647,PI,'walk',{name:id,color:k<0?navy:'#bc787c'})
    r.move(id,[hip,'walk'],[end,'listen',[2.719+.482*k,4.572],leader])
    r.show(id,hip)
  }
  r.s.follow(fight,'Endive and Etty',r.object('Clarence Endive'))
  r.s.follow(fallen,snell,r.object(snell),1.037)
  r.s.follow(west,ferret,r.object(ferret))
  r.s.follow(benny,leader,r.object(leader))
  r.say([gossip,guest,hostess],[rose,guest],[list],[fight,'Clarence Endive'],[2086.23,'Etty'],[fallen])
}

const rolls:Direction=r=>{
  const [lurch,horn,call,perch,tap,admire,jump,land,inspect,sit,town]=r.script(
    [2139,'Lurch up the rocky drive and stop by the cottage.'],
    [2139.644,'Lean on the horn for the three notes.'],
    [2147,'Call out the invitation as Nick comes up to the car.'],
    [2150,'Gatsby balances above the dashboard.'],
    [2150.757,'A foot taps and one hand keeps closing.'],
    [2158,'Follow Nick’s admiring look along the bonnet.'],
    [2160.336,'Leap off the running board.'],
    [2160.592,'Land clear of the car, opening the view for Nick.'],
    [2163,'Nick inspects the luggage and the rows of glass.'],
    [2163.721,'Climb into the green leather seats.'],
    [2163.934,'Move off in sudden silence toward the city.'])
  const car=chassis(r,'gatsby',1,2.34)
  r.path(car,[lurch,6.332,2.34],[2139.455,1.807,2.334,.074,-half,.016,-.018],[horn,1,2.34,0],
    [town,1,2.34],[2170.299,.068,2.373,0,-1.532],[2170.678,2.564,2.348,0,half],[2170.99,10.15,2.279])
  r.move(G,[lurch,'drive'],[call,'sit',[.744,1.748],-2.639,.728],
    [perch,'sit',[.649,1.755],N,.789],[tap,'sit'],[admire,'sit',undefined,[-1,2.3]],
    [jump,'jump',[.505,1.421],PI,.685],[2160.427,'jump',[.429,1.17],PI,.788],
    [land,'brace',[.257,.901],N,0],[2160.786,'listen'],[inspect,'walk'],
    [2163.511,'idle',[1.433,1.037],N],[sit,'drive'])
  board(r,G,car,'gatsby',0,lurch,call);board(r,G,car,'gatsby',0,sit)
  r.move(N,[lurch,'idle',[-1.192,.636],[5.63,2.365]],[horn,'listen',[-.743,.807],G],
    [call,'listen',[-.31,.678],G],[admire,'idle',undefined,[3.5,2.634]],[jump,'walk'],
    [inspect,'walk',[-1.922,1.209]],[2163.215,'walk',[-2.186,3.221]],
    [2163.518,'walk',[.901,3.588]],[sit,'sit'],[2170,'sit'])
  board(r,N,car,'gatsby',1,sit)
  r.reach(G,'right',horn,2143,p=>r.local(G,-.021,.953,.443+.043*Math.abs(sin(3*PI*r.progress(p,horn,2143)))))
  r.frame(p=>{
    if(p>=tap&&p<admire){
      r.part(G,'footL').rotation.x+=.23*sin(r.articulation*13)
      for(let i=1;i<=5;i++)r.part(G,`f${i}1R`).rotation.x+=.361*sin(r.articulation*7)
    }
  })
  r.say([call,G],[perch],[2160,G],[jump],[2160.721,G],[inspect])
  r.s.follow(perch,G,r.object(G))
  r.s.follow(sit,'The cream-coloured car',car,1.934)
}

const ride:Direction=r=>{
  const patrol='The motorcycle patrolman'
  const [ride,knee,question,oath,side,laugh,war,nod,pocket,drop,flip,photo,returning,silence,pump,
    siren,along,slow,card,salute,clear]=r.script(
    [2176,'Drive out of the village with the car gathering speed.'],
    [2176.643,'Gatsby slaps his own knee with his free hand.'],
    [2181,'Look sharply at Nick for an opinion.'],
    [2194.103,'Raise the right hand to swear to the story.'],
    [2200,'Risk a sideways glance over the Oxford claim.'],
    [2223,'Nick suppresses a laugh behind his fingers.'],
    [2228,'Straighten at the wheel and sketch the advance with one hand.'],
    [2240,'A nod and a smile for Montenegro.'],
    [2248,'Fish a ribboned medal from the coat.'],
    [2248.726,'Let the metal drop into Nick’s open palm.'],
    [2256,'Turn the medal over so the reverse catches light.'],
    [2260,'Pass across an Oxford photograph.'],
    [2272,'Gather both souvenirs and slip them back in the pocket.'],
    [2295,'Clamp both hands back on the wheel.'],
    [2295.767,'Pass Myrtle, straining at the pump handle.'],
    [2303.361,'The motorcycle pulls out from behind.'],
    [2303.753,'The policeman draws level, signalling frantically.'],
    [2308.342,'Gatsby slows the car beside the motorcycle.'],
    [2308.557,'Wave a white card across the windscreen.'],
    [2311,'The policeman touches his cap.'],
    [2314,'The motorcycle falls behind as Nick questions the driver.'])
  const car=r.object('Touring car')
  r.journey([ride,0],[oath,251],[war,745],[pocket,1210],[returning,1706],[silence,2109],[pump,2254],
    [siren,2295],[along,2314],[slow,2371],[card,2374],[salute,2377],[clear,2386],[r.end,2484])
  r.move(G,[ride,'drive'],[question,'drive',undefined,.234],[oath,'drive',undefined,0],
    [side,'drive',undefined,.212],[2210,'drive',undefined,0],[nod,'drive',undefined,.124,.332,.062],
    [pocket,'drive',undefined,.218],[drop,'drive',undefined,.198],[photo,'drive',undefined,.221],
    [returning,'drive',undefined,.197],[silence,'drive',undefined,0],[along,'drive',undefined,.189],
    [clear,'drive',undefined,0])
  r.move(N,[ride,'sit'],[question,'sit',undefined,-.521],[side,'sit',undefined,-.613],
    [laugh,'sit',undefined,-.263,.332,.136],[war,'sit',undefined,-.424],
    [pocket,'sit',undefined,-.684],[drop,'sit',undefined,-.427,.332,.168],[flip,'sit'],
    [photo,'sit',undefined,-.397],[2264,'sit',undefined,-.259,.332,.138],
    [returning,'sit',undefined,-.542],[2289,'sit',undefined,-.011,.332,-.068],
    [pump,'sit',undefined,.639],[along,'sit',undefined,.717],[clear,'sit',undefined,-.683])
  r.reach(G,'right',knee,question,p=>r.local(G,-.117,.856-.191*r.arc(p,knee,question),.294))
  r.reach(G,'right',oath,2194.337,()=>r.local(G,-.32,1.404,.219))
  r.reach(N,'right',laugh,war,()=>r.local(N,-.046,1.143,.166))
  r.reach(G,'left',2228.303,2228.639,p=>r.local(G,.186+.193*r.arc(p,2228.303,2228.639),1.037,.436))
  const medal=prop(r,'The Montenegrin order')
  const gold=metal(0xe5ab46)
  column(medal,gold,.046,.009,0,0,0, .046).rotation.x=half
  for(let i=0;i<8;i++)box(medal,gold,.019,.101,.011,0,0,0).rotation.z=i*PI/8
  for(const k of [-1,1]) {
    column(medal,0xa4292a,.024,.002,0,0,k*.007).rotation.x=half
    for(let i=0;i<14;i++)ball(medal,gold,.0024,.002,.002,.029*sin(PI*i/7),.029*cos(PI*i/7),k*.007)
  }
  box(medal,0x9b3434,.048,.133,.006,0,.109,0)
  box(medal,0xffe1ad,.014,.133,.007,0,.109,0)
  r.reach(G,'left',pocket,drop,p=>r.local(G,.183+.137*r.ease(p,pocket,drop),.787+.231*r.ease(p,pocket,drop),.211))
  r.reach(N,'right',2248.517,photo,p=>r.local(N,-.311+.21*r.ease(p,drop,2253),.875+.122*r.ease(p,drop,2253),.271))
  const oxford=fold(r,'The Oxford photograph',print.bridge,.184,.113)
  for(let i=0;i<6;i++){
    const x=(i-2.5)*.024
    box(oxford,0x55483b,.016,.034,.001,x,-.02,.011)
    ball(oxford,0xb69c77,.008,.009,.002,x,.006,.011)
    if(i===2)rod(oxford,0x7d603d,.004,[x,-.026,.017],[x-.01,.023,.017])
  }
  r.join(G,N,2260.184,2260.359,()=>r.local(G,.326,.958,.274),'left')
  r.reach(N,'right',2260.359,returning,()=>r.local(N,-.169,1.023,.312))
  r.join(G,N,returning,2272.126,()=>r.local(G,.319,.924,.248),'left')
  r.frame(p=>{
    medal.visible=p>=pocket&&p<2272.187
    if(p<drop||p>=returning)r.follow(medal,G,'leftHand')
    else r.follow(medal,N,p>=photo?'leftHand':'rightHand')
    medal.rotateY(PI*r.ease(p,flip,2258))
    oxford.visible=p>=photo&&p<2272.187
    if(p<2260.359||p>=returning)r.follow(oxford,G,'leftHand')
    else r.follow(oxford,N)
  })
  const pumpFrame=prop(r,'Wilson’s pump in passing')
  const m=new Detail()
  globePump(m,1);m.mount(pumpFrame,'The petrol globe')
  actor(r.s,'myrtle',.774,.127,-half,'reach',{name:M,parent:pumpFrame,color:'#815273'})
  r.move(M,[pump,'pull'],[2303,'brace'])
  r.before(p=>{
    pumpFrame.position.set(2261-r.distance(p),0,-5.128)
    pumpFrame.visible=p>=2295.694&&p<2303.253
  })
  r.reach(M,'right',pump,2303,()=>r.local(pumpFrame.name,.449,1.123,-.236))
  const bike=release(r,r.object('Patrol motorcycle'),-.214,-3.064)
  r.path(bike,[siren,-16.667,-2.923],[along,-1.523,-2.293],[slow,-.193,-1.81],[salute,.142,-1.784],
    [clear,-3.415,-2.234],[2316,-16.416,-2.845])
  r.before(p=>{bike.visible=p>=siren&&p<2316;car.position.z=-.201*r.arc(p,siren,salute)})
  r.move(patrol,[siren,'drive'],[along,'drive',undefined,1.178],[salute,'drive',undefined,1.111,.321,.115],[clear,'drive',undefined,half])
  r.reach(patrol,'right',along,slow,()=>r.local(patrol,-.341,1.269+.169*sin(r.since(along)*.18),.229))
  r.reach(patrol,'right',salute,2311.66,()=>r.local(patrol,-.113,1.238,.123))
  const pass=fold(r,'Commissioner’s white card',print.certificate,.117,.077)
  hold(r,pass,G,card,salute,'leftHand')
  r.reach(G,'left',card,salute,()=>r.local(G,.585,1.282+.069*sin(r.since(card)*.38),.268))
  expression(r,G,'smile',p=>p>=nod&&p<pocket?.576:undefined)
  r.s.follow(drop,'Gatsby’s medal',medal,.164)
  r.s.follow(photo,'The Oxford photograph',oxford,.165)
  r.s.follow(returning,G,r.object(G),1.542)
  r.s.follow(along,patrol,r.object(patrol),1.49)
  r.s.follow(clear,N,r.object(N),1.51)
  r.say([ride,G],[knee],[question,G],[2184,N],[2187,G],[2191],[2194,G],[side],[2206,N],[2208,G],[2210,N],
    [2212,G],[2214],[2218,G],[laugh],[war,G],[nod],[2251,G],[2253],[flip,G],[2258,N],[photo,G],[2264],
    [returning,G],[2279,N],[2281,G],[2284,N],[2286,G],[2289],[2308,G],[slow],[salute,patrol],[clear,N],[2316,G])
}

const bridge:Direction=r=>{
  const [cross,city,hearse,friends,meet,pass,look,laugh,clear,end]=r.script(
    [2319,'Run the trusses and their shadows across the moving cars.'],
    [2319.593,'Nick follows the new skyline through the girders.'],
    [2326,'A flower-covered hearse passes, two closed carriages in its wake.'],
    [2326.177,'The last carriage draws alongside with the mourners looking out.'],
    [2326.427,'Nick returns the look, indicating the long bonnet.'],
    [2326.595,'The limousine overtakes on the other side.'],
    [2326.811,'Its three passengers turn to appraise the rival car.'],
    [2326.862,'Nick breaks into laughter.'],
    [2336,'Clear the overtaking cars.'],
    [2339,'Look back from Manhattan to the man driving.'])
  r.journey([cross,0],[hearse,175],[pass,326],[clear,485],[r.end,572])
  for(const [i,x] of [37.64,30.42,23.87,15.122].entries()) {
    const car=chassis(r,'ford',x,i===3?2.947:2.969)
    r.path(car,[cross,x,2.969],[2319.673,x-22.63,2.969],[hearse,x-36.662,2.969],[friends,x-16.382,2.97],[meet,x-11.276,2.97],[pass,x+4.622,2.97])
  }
  const limo=chassis(r,'ford',11.773,-2.727)
  r.path(limo,[cross,-31.274,-2.727],[pass,-9.381,-2.727],[look,-.214,-2.725],[laugh,1.187,-2.725],[clear,17.22,-2.727])
  for (const id of ['A mourner','A friend of the family'])r.move(id,[cross,'sit'],[friends,'sit',undefined,.942],[pass,'sit',undefined,.052])
  for(const id of ['A young man in evening dress','A gentleman from the city','A fashionably dressed passenger']){
    r.move(id,[pass,'sit'],[look,'sit',undefined,-.894],[laugh,'sit',undefined,-1.023,.346,-.068],[clear,'sit',undefined,.083])
  }
  r.move(G,[cross,'drive'],[hearse,'drive',undefined,-.165],[pass,'drive',undefined,.042],[end,'drive'])
  r.move(N,[cross,'sit'],[city,'sit',undefined,.634,.332,-.117],[hearse,'sit',undefined,-.824],
    [meet,'sit',undefined,-.737],[pass,'sit',undefined,.212],[look,'sit',undefined,.933],
    [laugh,'sitTalk',undefined,.733,.332,-.124],[clear,'sit',undefined,.015],[end,'sit',undefined,-.634])
  r.reach(N,'right',meet,pass,()=>r.local(N,-.27,1.113,.471))
  expression(r,N,'smile',p=>p>=laugh&&p<clear?.777:undefined)
  r.s.follow(hearse,'The funeral procession',r.object('The hearse driver'),1.67)
  r.s.follow(pass,'The passing limousine',limo,1.871)
  r.s.follow(clear,G,r.object(G),1.55)
}

const cellar:Direction=r=>{
  const waiter='The head waiter', rosy='Rosy Rosenthal'
  const [blink,meet,shake,drop,link,sit,memory,pull,leave,ask,hash,sweep,talk,watch,jump,call,cuffs,flip,
    returnSeat,drink,stand,wave,bye,fixed,pay,see,standTom,greet,join,exit]=r.script(
    [2343,'Nick blinks away the noon glare in the anteroom.'],
    [2347,'Gatsby turns his companion around to meet him.'],
    [2353,'Wolfshiem pumps Nick’s hand while carrying on with Gatsby.'],
    [2358,'Drop the wrong man’s hand and turn back to the story.'],
    [2365,'Gatsby takes both men by the arms and steers them inside.'],
    [2369,'The head waiter approaches the seated party.'],
    [2384.418,'At another table in memory Rosy looks up at a summons.'],
    [2384.831,'Wolfshiem pulls him back down by the sleeve.'],
    [2401.421,'Rosy turns in the doorway for his last instruction.'],
    [2408,'Wolfshiem mistakes the nature of Nick’s business.'],
    [2423,'The waiter serves the hash; Wolfshiem attacks it.'],
    [2423.587,'Turn nearly round to inspect the rest of the room.'],
    [2430,'Gatsby leans in to disarm Nick’s annoyance.'],
    [2443,'Consult the watch.'],
    [2443.31,'Jump clear of the chair and hurry to the telephone.'],
    [2446,'Follow him out with the eyes, then take charge of the table.'],
    [2464.846,'Offer both cuffs for inspection.'],
    [2478,'Flip the sleeves back with a jerk.'],
    [2482,'Gatsby returns to his chair.'],
    [2482.548,'Wolfshiem takes his coffee in one sudden gulp.'],
    [2482.867,'Stand clear of the table.'],
    [2489.592,'Raise one hand in solemn blessing.'],
    [2498,'Shake hands, turn away and depart.'],
    [2511.63,'The revelation about the Series makes Nick rock back.'],
    [2531,'Insist on paying and take change from the waiter.'],
    [2531.557,'Spot Tom across the room.'],
    [2537,'Tom springs up from his table and comes six steps toward them.'],
    [2540,'Close the distance to Nick with an eager greeting.'],
    [2545,'Tom and Gatsby exchange a brief, uncomfortable handshake.'],
    [2548,'While Tom addresses Nick, Gatsby slips out.'])
  const seat=put(r.s.live,chair(),2.369,0,1.599,-half)
  r.block(seat,.5,.5)
  const mChair=put(r.s.live,chair(),-2.437,0,-.843,.87)
  r.block(mChair,.51,.51)
  actor(r.s,'guest',-2.437,-.843,.87,'sit',{name:rosy,color:'#7a5942'})
  r.move(rosy,[memory,'sit'],[pull,'walk',[-2.131,-.682]],[2384.935,'sit',[-2.437,-.843],.87],
    [2399,'walk',[-2.163,-.582]],[leave,'idle',[-1.721,2.687],B],[2401.751,'walk'],[2406,'idle',[.431,6.387],0])
  r.show(rosy,memory,2406)
  r.move(N,[blink,'walk',[-1.156,3.014]],[meet,'listen',[-1.612,1.181],B],
    [link,'walk'],[sit,'sit',[-.822,0],half],[memory,'sit',undefined,2.084],[ask,'sit',undefined,2.252],
    [hash,'sit',undefined,half],[talk,'sit',undefined,half,0,.067],[jump,'sit',undefined,1.411],
    [call,'sit',undefined,2.179],[cuffs,'sit',undefined,2.067,0,.164],[returnSeat,'sit',undefined,half],
    [stand,'sit',undefined,2.344],[bye,'sit',undefined,2.036],[2501,'sit',undefined,half],
    [fixed,'sit',undefined,half,0,-.131],[2523,'sit'],[pay,'sit',undefined,-1.888],
    [see,'walk',[-.618,.581]],[standTom,'walk',[.212,1.148]],[greet,'idle',[.399,1.812],T],
    [join,'idle',undefined,G],[exit,'listen',undefined,T],[2553,'idle',undefined,[2.073,-.651]])
  r.move(B,[blink,'listen',[-.667,1.271],G],[meet,'listen',undefined,N],[drop,'listen',undefined,G],
    [link,'walk',[.014,1.519]],[sit,'sit',[0,-.844],-.26],[2371,'sit',undefined,-.27,0,-.086],
    [memory,'sit',undefined,-.637],[pull,'sit',undefined,-1.061,0,.103],[leave,'sit',undefined,-.66],
    [ask,'sit',undefined,-.627],[hash,'sit',undefined,0],[sweep,'sit',undefined,2.527],
    [talk,'sit',undefined,.254],[jump,'sit',undefined,G],[call,'sit',undefined,-.571],
    [cuffs,'sit',undefined,-.711],[flip,'sit',undefined,-.746,0,-.046],
    [returnSeat,'sit',undefined,.487],[drink,'sit',undefined,.017,0,.119],
    [stand,'idle',[-.488,-.811],N],[wave,'listen',undefined,G],[bye,'idle',[-.917,-.796],N],
    [2498.387,'walk'],[2501,'idle',[-2.071,3.043]])
  r.hide(B,2501)
  r.move(G,[blink,'listen',[.567,1.439],B],[meet,'talk'],[shake,'listen'],[link,'walk',[-.788,1.611]],
    [sit,'sit',[.823,0],-half],[2414,'sit',undefined,-2.342],[talk,'sit',undefined,-half,0,.139],
    [watch,'sit',undefined,-1.309,0,.171],[jump,'jump',[1.021,.483],.342,.337],
    [2443.475,'run',[1.33,.812],undefined,0],[call,'idle',[.222,5.862],PI],
    [returnSeat,'walk',[1.699,.97]],[2482.412,'sit',[.823,0],-half],[stand,'sit',undefined,-2.25],
    [2501,'sit',undefined,-half],[see,'walk',[1.074,.462]],[greet,'idle',[.22,.78],T],
    [join,'idle',[.221,.894],T],[exit,'walk'],[2551,'walk',[1.896,-1.321]],[2553,'idle',[5.369,.201],half])
  r.hide(G,call,returnSeat);r.hide(G,2553)
  r.move(T,[blink,'sit',[2.369,1.599],-half],[see,'sit',undefined,N],[standTom,'jump',[2.071,1.31],-half,.318],
    [2537.241,'walk',[1.811,1.137],undefined,0],[greet,'listen',[1.211,1.374],N],
    [join,'listen',[1.069,1.232],G],[exit,'listen',undefined,N])
  r.move(waiter,[blink,'idle',[-2.148,.653],N],[sit,'listen',[-1.511,.657],G],
    [memory,'walk'],[pull,'listen',[-2.341,.077],rosy],[leave,'idle',undefined,rosy],
    [ask,'walk'],[hash,'reach',[-1.378,-.573],B],[sweep,'walk'],[talk,'idle',[-3.361,-1.353],N],
    [2529,'walk'],[pay,'listen',[-1.681,-.217],N],[see,'idle'])
  expression(r,N,'blink',p=>p<meet?1-r.ease(p,blink,2343.83):undefined)
  r.join(B,N,shake,drop,()=>[-1.122,1.138+.056*sin(r.since(shake)*.27),1.248])
  r.reach(G,'right',link,2365.231,()=>r.local(N,.152,1.062,.124))
  r.reach(G,'left',link,2365.231,()=>r.local(B,-.162,1.071,.141))
  r.reach(B,'right',pull,2393,[-.772,1.059,-.84])
  r.reach(B,'left',hash,sweep,p=>r.local(B,.087,.841+.216*r.arc(p,hash,sweep),.311))
  r.reach(G,'left',watch,jump,()=>r.local(G,.151,1.022,.316))
  for(const k of [-1,1])r.reach(B,k<0?'right':'left',cuffs,returnSeat,p=>r.local(B,k*.136,.944+.227*r.arc(p,flip,returnSeat),.421))
  r.reach(B,'right',drink,stand,p=>r.local(B,-.054,.818+.223*r.arc(p,drink,stand),.216))
  hold(r,coupe(r.s.live),B,drink,stand)
  r.reach(B,'right',wave,2492.278,()=>r.local(B,-.366,1.731,.186))
  r.join(B,N,bye,2498.315,[-.773,1.17,-.419])
  r.join(waiter,N,pay,see,[-1.212,1.039,-.117])
  hold(r,fold(r,'The luncheon check',print.certificate,.083,.123),N,pay,see)
  r.join(T,G,join,2545.468,[.649,1.109,1.07])
  expression(r,G,'smile',p=>p>=join?-.121:p>=talk&&p<watch?.56:undefined)
  r.say([blink,G],[2349],[shake,B],[2356,N],[drop],[2361,B],[link],[sit,waiter],[2371,B],[2375,G],[2378,B],
    [2380,N],[2382,G],[2384,B],[2399,N],[2401,B],[leave,rosy],[2401.741,B],[2406,N],[ask,B],[2411],[2414,G],
    [2416,B],[2418,G],[2421,B],[hash],[talk,G],[2433],[2435,N],[2439,G],[watch],[call,B],[2450,N],[2452,B],
    [2454,N],[2456,B],[2458,N],[2460,B],[2462,N],[2464,B],[2471],[2474,B],[2476,N],[flip,B],[returnSeat],
    [2486,B],[2489,G],[wave],[2492,B],[bye],[2501,G],[2505,N],[2507,G],[2509,N],[2511,G],[2514,N],[2516],
    [2523,N],[2525,G],[2527,N],[2529,G],[pay,N],[see],[2534,N],[standTom],[greet,T],[2543,N],[join],[exit,T],[2551,N],[2553])
  r.s.follow(watch,G,r.object(G))
  r.s.follow(call,B,r.object(B),1.49)
  r.s.follow(returnSeat,G,r.object(G),1.49)
  r.s.follow(2553,N,r.object(N))
}

const plazaTea:Direction=r=>{
  const [date,speak,straight,listen]=r.script(
    [2557,'Jordan pauses over a cup as she fixes the date.'],
    [2559,'Place the cup back on its saucer.'],
    [2559.412,'Draw both shoulders straight against the high chair.'],
    [2559.702,'Nick inclines toward the storyteller, leaving his tea untouched.'])
  r.move(J,[date,'sit',undefined,-half,0,.154],[speak,'sit',undefined,-half,0,.066],
    [straight,'sit',undefined,-half,0,-.035],[listen,'sit',undefined,-half,0,-.081])
  r.move(N,[date,'sit'],[straight,'sit'],[listen,'sit',undefined,half,0,.117])
  const cup=prop(r,'Jordan’s teacup')
  column(cup,0xfff5d2,.041,.061,0,.004,0,.054)
  column(cup,0x966145,.049,.003,0,.034,0)
  for(const k of [-1,1])rod(cup,metal(),.006,[.041,k*.021,0],[.081,0,0])
  const target=(p:number):[number,number,number]=>[.431,.805+.231*(1-r.ease(p,date,straight)),.132]
  r.reach(J,'right',date,straight,target)
  r.frame(p=>{cup.position.set(...target(p))})
  r.say([date,J],[speak])
}

function pearls(r:Play) {
  const necklace=prop(r,'The bridal pearls')
  const finish=metal(0xfff1d4,.354)
  for(let i=0;i<58;i++){
    const a=i*PI/29
    ball(necklace,finish,.013,.013,.013,.107*cos(a),-.073*sin(a),.116*sin(a)+.019)
  }
  box(necklace,metal(),.026,.018,.012,0,.073,-.101)
  return necklace
}

const roadster:Direction=r=>{
  const mother='Mrs. Fay'
  const [walk,lawn,banner,house,close,greet,request,look,go,pack,stop,returning,gift]=r.script(
    [2562,'Jordan zigzags from pavement to soft grass.'],
    [2562.213,'Press a rubber sole into the turf.'],
    [2562.499,'A gust catches the plaid and the flags.'],
    [2570,'Look across the Fay lawn to the little white car.'],
    [2578.637,'The pair in the car notice nothing until Jordan draws near.'],
    [2583,'Daisy beckons her over.'],
    [2585.17,'Pass on the message for the Red Cross.'],
    [2585.399,'Gatsby keeps his eyes on Daisy as Jordan withdraws.'],
    [2595,'Their paths diverge; Jordan leaves for a tournament.'],
    [2595.328,'Daisy takes up the travelling bag to follow a soldier.'],
    [2595.512,'Her mother stops her at the steps.'],
    [2606.325,'Tom appears in the young soldier’s place.'],
    [2606.767,'Lay the pearls across Daisy’s palms.'])
  const car=chassis(r,'roadster',0,-2.78,false)
  actor(r.s,'lady',.451,-8.32,0,'idle',{name:mother,color:'#62706b'})
  actor(r.s,'tom',2.46,-6.891,-half,'idle',{color:linen})
  r.move(J,[walk,'walk',[-4.918,-5.369],undefined,.051],[lawn,'walk',[-3.36,-7.186]],
    [banner,'walk',[-1.478,-5.968]],[house,'idle',[-1.319,-6.73],D],[2578,'walk'],
    [close,'listen',[.824,-4.758],D],[greet,'walk'],[request,'listen',[.639,-3.927],D],
    [look,'walk'],[go,'idle',[4.972,-5.423],D])
  r.move(D,[walk,'sit'],[greet,'sit'],[request,'sit'],[go,'walk',[.781,-4.314],undefined,.051],
    [pack,'walk',[.157,-8.151]],[stop,'listen',[.157,-7.693],mother],[2595.746,'idle',[.38,-8.184],PI],
    [returning,'walk'],[gift,'listen',[.033,-6.653],T])
  board(r,D,car,'roadster',0,walk,go)
  r.cue(D,(p,g,pose)=>{
    if(p<go){g.rotation.y=p<greet?.376:2.722;return 'sit'}
    return pose
  })
  r.move(G,[walk,'sit',undefined,.995],[close,'sit',undefined,1.194],[look,'sit',undefined,1.216,.233,.061])
  r.hide(G,go)
  r.move(mother,[pack,'walk'],[stop,'brace',[.167,-7.041],D],[2595.746,'listen'])
  r.show(mother,pack,2606)
  r.move(T,[returning,'walk'],[gift,'listen',[.941,-6.721],D])
  r.show(T,returning)
  r.reach(D,'left',greet,request,()=>r.local(D,.369,1.161,.382))
  const bag=travelCase(r.s);r.s.live.add(bag);hold(r,bag,D,pack,2595.746)
  r.reach(mother,'right',stop,2595.642,()=>r.local(D,-.139,1.193,.078))
  const chain=pearls(r)
  r.join(T,D,gift,r.end,[.49,1.162,-6.763])
  hold(r,chain,D,gift)
  r.say([greet,D],[2585],[request,D],[2585.304,J],[2585.321,D],[look])
  r.s.follow(pack,D,r.object(D))
  r.s.follow(gift,'The wedding present',chain,.435)
}

const bridal:Direction=r=>{
  const maid='Mrs. Fay’s maid'
  const [enter,bed,glass,ask,search,give,cry,fetch,bath,crush,dish,ice,fasten,wed,go]=r.script(
    [2615,'Jordan comes into the bridal room.'],
    [2615.315,'Daisy lies back across the counterpane in her flowered dress.'],
    [2615.736,'Lift the bottle in one hand, the letter in the other.'],
    [2623,'Jordan comes closer, frightened.'],
    [2627.124,'Set the bottle down and grope in the basket for Tom’s gift.'],
    [2627.457,'Hold the pearls out to Jordan and demand they be returned.'],
    [2632,'Daisy bursts into tears.'],
    [2632.132,'Jordan runs to find the maid; together they help Daisy into the bathroom.'],
    [2632.403,'At the cold bath she still refuses to part with the letter.'],
    [2632.588,'Squeeze the wet pages into a ball.'],
    [2632.715,'Let Jordan take the pulpy fragments to the soap dish.'],
    [2638,'Hold ice to the forehead while the maid fastens the dress.'],
    [2638.337,'Hook the pearls around Daisy’s neck; walk out together.'],
    [2638.639,'Tom takes her hand at the wedding.'],
    [2638.851,'Leave arm in arm for the long journey.'])
  const tub=r.s.fixed.getObjectByName('The cold bath · Roll-top bath and soap dish')!
  const {x,z}=tub.getWorldPosition(new Vector3())
  actor(r.s,'tom',.621,2.536,-half,'idle',{color:navy})
  r.move(D,[enter,'idle',[-1.754,-1.33],.183,.804,-half],[bed,'idle'],
    [glass,'idle',undefined,.186,.805,-1.31],[2620,'sit',[-1.717,-1.618],.711,.185,-.17],
    [search,'sit',undefined,-.318,.179,.186],[give,'sit',undefined,.956,.181],
    [cry,'sitWeep'],[fetch,'walk',[-1.076,-.813],undefined,0],[2632.304,'walk',[-5.32,5.793]],
    [bath,'sit',[x,z],half,-.028],[crush,'sit',undefined,half,.013,.131],
    [dish,'sit',undefined,half],[ice,'sit',undefined,half,.031,-.039],
    [2638.216,'idle',[x+.94,z],half,0],[fasten,'walk'],[2638.49,'walk',[-5.13,5.784]],
    [wed,'idle',[-.386,2.509],T],[go,'walk'],[2638.998,'idle',[-.427,6.167],0])
  r.move(J,[enter,'walk',[.693,1.248]],[bed,'listen',[-.849,-.551],D],
    [ask,'listen',[-.969,-.939],D,0,.129],[give,'listen'],[fetch,'run'],
    [2632.304,'walk',[-5.679,6.411]],[bath,'idle',[x+.824,z+.096],D],[dish,'kneel',undefined,D],
    [ice,'idle',[x+.541,z+.633],D],[fasten,'walk',[x+1.471,z+.46]],
    [2638.49,'walk',[-4.966,6.488]],[wed,'idle',[-1.379,2.086],D])
  r.move(maid,[fetch,'walk'],[bath,'kneel',[x-.814,z],D],[ice,'idle',[x+.846,z-.74],D],
    [fasten,'idle',[x+.403,z],D],[wed,'idle',[x+.437,z+.54],half])
  r.move(T,[wed,'listen',[.611,2.584],D],[go,'walk'],[2638.998,'idle',[.316,6.167],0])
  r.show(T,wed)
  r.join(T,D,wed,go,[.119,1.094,2.492])
  const drink=bottle(r.s.live,0,0,0,false)
  r.frame(p=>{
    if(p<search) {
      r.follow(drink,D);drink.position.y-=.127
    } else { drink.position.set(-2.829,.651,-2.261);drink.rotation.set(0,.37,0) }
  })
  const chain=pearls(r)
  r.join(D,J,give,2627.731,[-1.327,1.246,-1.196])
  r.frame(p=>{
    if(p<search){chain.position.set(-1.886,.668,-1.857);chain.rotation.set(.491,0,0)}
    else if(p<fasten)r.follow(chain,p<2627.606?D:J)
    else {
      r.follow(chain,D,'neck')
      chain.position.y-=.046
    }
  })
  const letter=fold(r,'The wet letter')
  r.reach(D,'left',bath,dish,()=>r.local(D,.112,.942,.266))
  r.frame(p=>{
    letter.visible=p<dish
    r.follow(letter,D,'leftHand')
    letter.scale.setScalar(1-.72*r.ease(p,crush,dish))
  })
  const scraps=prop(r,'Paper in the soap dish')
  for(let i=0;i<16;i++)box(scraps,0xfff9dc,.033,.007,.019,.063*sin(i*2.414),.004*(i%5),.039*cos(i*1.389)).rotation.z=.289*sin(i)
  r.frame(p=>{
    scraps.visible=p>=dish
    if(p<2632.87)r.follow(scraps,J)
    else { scraps.position.set(x+.427,.713,z-.426);scraps.rotation.set(0,0,0) }
  })
  r.reach(J,'right',ice,2638.212,()=>r.local(D,-.039,1.279,.134))
  const cube=box(r.s.live,0xbcdce8,.073,.071,.069,0,0,0);hold(r,cube,J,ice,2638.212)
  r.reach(maid,'right',2638.247,fasten,()=>r.local(D,.073,1.314,-.118))
  r.say([2620,D],[ask,J],[2625],[2627,D],[cry])
  r.s.follow(bath,'The letter',letter,.271)
  r.s.follow(dish,D,r.object(D),1.48)
}

const coast:Direction=r=>{
  const maid='A chambermaid'
  const [returning,away,back,lap,eyes,road,hit,breakAway,injury,baby,chicago,hear,wake,recognize]=r.script(
    [2645,'Daisy clings to Tom on the shore at Santa Barbara.'],
    [2645.14,'He leaves her side. She searches the room uneasily.'],
    [2645.254,'Turn smartly at his return.'],
    [2645.353,'Sit on the sand and receive his head in her lap.'],
    [2645.479,'Touch his eyelids with both hands.'],
    [2645.643,'A week later Tom drives with a chambermaid along the Ventura road.'],
    [2645.739,'Hit the projecting rear of a wagon.'],
    [2645.777,'A front wheel breaks free and the car tips forward.'],
    [2645.891,'The passenger cradles her arm.'],
    [2658,'Daisy rocks the new baby; the couple sets out for France.'],
    [2658.266,'In Chicago the others raise their glasses but Daisy leaves hers alone.'],
    [2670,'Hearing Gatsby’s name, Daisy breaks away.'],
    [2670.35,'She rouses Jordan to ask which Gatsby.'],
    [2670.81,'The sleepy listener sits up in recognition.'])
  actor(r.s,'jordan',2.891,.424,-half,'listen',{color:ivory})
  r.move(D,[returning,'embrace'],[away,'idle',undefined,[-2.55,-1.222]],[back,'listen',undefined,T],
    [lap,'sit',[-.37,-.651],0,-.432],[eyes,'sit',undefined,0,-.436,.102],
    [baby,'idle',[-.371,-.611],-.42,0],[chicago,'listen',undefined,T],
    [hear,'walk'],[wake,'idle',[1.98,.271],J],[recognize,'listen'])
  r.hide(D,road,baby)
  r.move(T,[returning,'embrace'],[away,'walk'],[2645.214,'walk',[-2.774,-1.129]],
    [back,'walk',[-1.546,-1.277]],[lap,'idle',[1.182,-.442],half,.261,-half],
    [eyes,'idle',undefined,half,.293,-half],[road,'drive'],[baby,'listen',[.624,-.277],D,0],
    [chicago,'drink'],[hear,'walk'],[wake,'idle',[-2.443,-1.113]])
  r.hide(T,wake)
  for(const k of [-1,1]) r.reach(D,k<0?'right':'left',lap,road,()=>r.local(T,.032*k,1.611,.135))
  const car=drive(r,'coupe',-6.116,2.713,half)
  const [wheel]=runningGear(car,'coupe')
  r.s.live.attach(wheel)
  wheel.name='The broken Ventura wheel'
  r.block(wheel,.866,.866)
  const wagon=prop(r,'Ventura delivery wagon',2.47,0,3.54)
  for(let i=-3;i<=3;i++)box(wagon,0x845331,3.421,.043,.17,0,.714,.175*i)
  for(const k of [-1,1]) {
    for(const h of [-1,1])column(wagon,0x3a2c29,.449,.097,1.143*k,.451,.689*h).rotation.x=half
    for(let j=0;j<4;j++)box(wagon,0xad7744,3.433,.114,.078,0,.825+.13*j,.579*k)
  }
  r.block(wagon,3.426,1.46)
  r.move(maid,[road,'sit'],[breakAway,'sit'],[injury,'sitWeep'])
  r.show(maid,road,baby)
  board(r,T,car,'coupe',0,road,baby)
  board(r,maid,car,'coupe',1,road,baby)
  r.reach(maid,'left',injury,baby,()=>r.local(maid,-.162,.804,.229))
  r.path(car,[road,-7.611,2.208],[hit,-1.23,2.196],[breakAway,-.961,2.149,-.153,1.822,.147,.083])
  r.path(wagon,[hit,2.47,3.54],[breakAway,2.749,3.741,.017,.146,0,.087],[injury,2.766,3.825,0,.161])
  r.frame(p=>{
    wagon.visible=wheel.visible=car.visible=p>=road&&p<baby
    const u=r.progress(p,hit,injury)
    if(p<hit)wheel.position.copy(car.localToWorld(new Vector3(-.76,.421,1.61)))
    else wheel.position.set(.38+2.318*u,.421+.426*arch(u)-.334*u*u,2.956-1.631*u)
    wheel.rotation.set(6.34*u,half,-half*u,'YZX')
  })
  const infant=prop(r,'A bundled infant')
  ball(infant,0xfff8ee,.13,.105,.263,0,0,0)
  ball(infant,0xeaba93,.083,.087,.086,0,.056,.198)
  hold(r,infant,D,baby,chicago)
  r.reach(D,'right',baby,chicago,()=>r.local(D,-.038,1.147,.291))
  r.reach(D,'left',baby,chicago,()=>r.local(D,.102,1.143,.271))
  hold(r,coupe(r.s.live),T,chicago,hear)
  r.move(J,[returning,'idle',[3.74,1.04],D],[hear,'idle',[3.123,.324],half,.164,-half],
    [wake,'idle',undefined,half,.191,-1.276],[recognize,'kneel',[2.778,.331],D,0])
  r.show(J,hear)
  r.say([2645.207,D],[back],[2670.451,D],[2670.546,J],[2670.676,D],[recognize])
  r.s.follow(road,'The Ventura collision',car,1.862)
  r.s.follow(baby,D,r.object(D))
}

const park:Direction=r=>{
  const [drive,dusk,song,answer,house,invite,ask,explain,tell,hesitate,bridge,embrace,secret,
    trees,closer,smile]=r.script(
    [2680,'Roll away from the Plaza along the drive in the Victoria.'],
    [2680.414,'Look up through the treetops at the last sunlight.'],
    [2686,'Two children turn toward the carriage, singing across the grass.'],
    [2689,'Nick turns back to Jordan.'],
    [2695,'She indicates the distance Gatsby has put between the houses.'],
    [2701,'Lean in to deliver his request.'],
    [2708,'Nick rocks back against the carriage cushions.'],
    [2717,'Jordan places the two houses side by side with her fingertips.'],
    [2722.51,'Recreate Gatsby’s elaborate preamble at the dance.'],
    [2732,'Hold the hands apart, remembering his moment of doubt.'],
    [2737,'Dip down the shaded stretch of road; Nick puts an arm around her.'],
    [2737.21,'Draw Jordan into the curve of his shoulder.'],
    [2751,'A quiet injunction not to tell Daisy.'],
    [2754,'Beyond the trees the city comes back into view.'],
    [2754.64,'Nick tightens his arm around Jordan.'],
    [2754.782,'She smiles and he draws her closer still.'])
  const horse=r.object('The carriage horse'), coach=r.object('The Victoria'), driver='The Victoria driver'
  r.journey([drive,0],[song,2.13],[answer,2.844],[invite,4.131],[tell,6.911],[bridge,10.212],[trees,12.68],[r.end,14.356])
  const wheels=coach.children.filter(g=>g.name.endsWith('carriage wheel'))
  const run=(p:number)=>r.distance(p)
  r.before(p=>{
    const d=run(p)
    coach.position.x=d
    horse.position.x=d+2.71
    for(const wheel of wheels)wheel.rotation.x=d/(wheel.name.startsWith('Front')?.471:.589)
  })
  trot(r,horse.name,run)
  r.move(driver,[drive,'drive'],[song,'drive',undefined,1.21],[answer,'drive',undefined,half])
  r.move(N,[drive,'sit'],[dusk,'sit',undefined,1.31,.637,-.076],[song,'sit',undefined,.413],
    [answer,'sit',undefined,2.293],[invite,'sit',undefined,2.414],[ask,'sit',undefined,2.267,.637,-.098],
    [explain,'sit',undefined,2.106],[bridge,'sit',undefined,2.546],
    [embrace,'sit',[-.511,.268],2.426],[secret,'sit'],[closer,'sit',[-.448,.231],2.736],
    [smile,'sit',[-.429,.214],2.914,.637,.134],[2754.976,'sit',[-.469,.169],3.09,.637,.142])
  r.move(J,[drive,'sit'],[answer,'sit',undefined,.966],[house,'sit',undefined,1.147],
    [invite,'sit',undefined,.843,.637,.086],[explain,'sit',undefined,.817],
    [tell,'sit',undefined,.624],[hesitate,'sit',undefined,1.216],
    [bridge,'sit',undefined,1.413],[embrace,'sit',[-.573,-.249],1.111,.637,-.091],
    [secret,'sit',undefined,.854],[trees,'sit',undefined,1.239],
    [closer,'sit',[-.553,-.208],.641],[smile,'sit',[-.479,-.194],.412],[2754.976,'sit',[-.442,-.169],.094,.637,.099])
  for(const id of [N,J,driver])r.cue(id,(p,g,pose)=>{g.position.x+=run(p);return pose})
  for(const [i,id] of ['A child on the grass','A second child on the grass'].entries()) {
    actor(r.s,i?'lady':'guest',4.213+i*.637,7.976,PI,'idle',{name:id,scale:i?.742:.698,color:i?ivory:'#879bb4'})
    r.move(id,[drive,'run'],[song,'talk',[3.175+.631*i,7.819],N],[answer,'idle',undefined,N])
  }
  for(const k of [-1,1])r.reach(J,k<0?'right':'left',explain,2720,()=>r.local(J,.229*k,.938,.312))
  r.reach(N,'left',bridge,r.end+1,()=>r.local(J,-.144,1.024,-.08))
  r.reach(N,'right',closer,r.end+1,()=>r.local(J,.176,.948,.048))
  expression(r,J,'smile',p=>p>=smile?.376:undefined)
  r.say([answer,N],[2691,J],[2693,N],[house,J],[2697],[invite,J],[2704],[ask,N],[2710,J],[2713],[2715,N],
    [explain,J],[2720,N],[2722,J],[bridge],[embrace,N],[2737.429],[2746,J],[2749,N],[secret,J],[trees])
}

export const book={guests,rolls,ride,bridge,cellar,plazaTea,roadster,bridal,coast,park}
