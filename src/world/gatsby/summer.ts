import type { Group } from 'three'
import { actor, coupe, ivory, linen, pink } from '../acting'
import { bottle } from '../dressing'
import { print } from '../interiors/studio'
import { ball, box, column, metal, rod, type XYZ } from '../workshop'
import { runningGear } from './chassis'
import { afterDark } from './dusk'
import { plaza } from './plaza'
import { door, expression, fold, hold, prop, release } from './props'
import { D, G, J, M, N, PI, T, W, arch, cos, half, sin, type Direction, type Play } from './score'
import { bench, board, chassis, drive } from './travel'

const silent:Direction=r=>{
  const butler='The new butler', housekeeper='Nick’s housekeeper'
  const [dark,turn,leave,knock,ask,who,slam,report,garage,call,why,invite,relief]=r.script(
    [3874,'Nick searches for lights in the dark facade.'],
    [3874.48,'An expectant car turns in and hesitates.'],
    [3874.616,'Back out of the empty drive.'],
    [3874.712,'Cross the grass to confront the new butler.'],
    [3882,'Nick inquires anxiously at the door.'],
    [3889,'The servant leans out to demand the name again.'],
    [3895,'Slam the panel in Nick’s face.'],
    [3897,'The housekeeper intercepts Nick on the way home.'],
    [3897.62,'The grocer’s informant points out the kitchen.'],
    [3904,'Next day a call from Gatsby interrupts Nick.'],
    [3912,'Gatsby glances over his shoulder as he explains the dismissals.'],
    [3923,'Pass on the lunch invitation.'],
    [3923.291,'Daisy takes the place of the first caller and relaxes at the answer.'])
  const car=drive(r,'ford',1.352,2.123,half)
  const driver='A man from the garage'
  r.move(driver,[dark,'drive'],[report,'walk',[4.634,1.216],undefined,0],[garage,'reach',[.541,1.119],[11,6]])
  board(r,driver,car,'ford',0,dark,knock)
  r.hide(driver,knock,report)
  r.path(car,[dark,1.119,2.31],[turn,6.672,2.334],[leave,7.226,2.401],[knock,-1.21,2.516])
  r.before(p=>{car.visible=p<knock})
  actor(r.s,'lady',-3.639,1.386,half,'listen',{name:housekeeper,color:'#746653'})
  actor(r.s,'gatsby',7.54,1.899,-half,'phone',{color:linen})
  actor(r.s,'daisy',1.446,.177,-half,'phone',{color:ivory})
  r.move(N,[dark,'idle',[5.297,1.061],[13,3],0,-.113],[turn,'idle',undefined,[7,2]],
    [knock,'walk'],[ask,'listen',[10.573,3.027],butler],[who,'idle'],[slam,'brace'],
    [report,'walk'],[3897.313,'listen',[-1.641,1.092],housekeeper],
    [garage,'listen',undefined,driver],[call,'phone',[-3.838,.874],-half],[invite,'phone'],[relief,'phone'])
  r.move(butler,[dark,'idle',[12.223,3.457],N,.36],[ask,'listen',[11.751,3.344],N,.24],
    [who,'listen',undefined,N,.24,.174],[slam,'pull'],[3895.67,'idle',[12.364,3.454],half,.36])
  r.hide(butler,3895.67)
  const panel=prop(r,'Butler’s door')
  box(panel,0x4d3021,1.284,2.347,.116,0,1.173,0)
  for(const k of [-1,1])box(panel,0x623d28,1.011,.861,.035,0,1.176+k*.519,.073)
  ball(panel,metal(),.051,.047,.049,-.479,1.107,.104)
  r.path(panel,[dark,12.31,3.656,.357,-1.34],[knock,12.31,3.656],[ask,11.907,4.129,.357,-.191],
    [slam,11.907,4.129],[3895.567,12.31,3.656,.357,-1.34])
  r.block(panel,1.284,.143)
  r.move(housekeeper,[report,'walk'],[3897.293,'listen',[-2.633,1.419],N],[garage,'listen',undefined,driver])
  r.show(housekeeper,report,call)
  r.move(G,[call,'phone'],[why,'phone',undefined,[13,3]],[invite,'phone',undefined,-half])
  r.show(G,call,relief)
  r.move(D,[relief,'phone'],[3923.557,'phone',undefined,-1.261,0,-.063])
  r.show(D,relief)
  for(const id of [N,G,D]){
    const receiver=prop(r,'Telephone bell')
    column(receiver,0x242122,.019,.177,0,0,0)
    column(receiver,metal(),.052,.04,0,.067,0).rotation.z=half
    hold(r,receiver,id,call)
  }
  r.say([ask,N],[3884,butler],[3886,N],[who,butler],[3891,N],[3893,butler],[slam],[report,housekeeper],
    [garage,driver],[call],[3906,N],[3908,G],[3910,N],[why,G],[3915],[3918,G],[3921,N],[invite,G],[relief,D],[3923.581])
  r.s.follow(slam,'The front door',panel,1.531)
  r.s.follow(report,N,r.object(N))
  r.s.follow(call,G,r.object(G))
  r.s.follow(relief,D,r.object(D))
}

const train:Direction=r=>{
  const woman='The woman in a shirtwaist', conductor='The Long Island conductor'
  const [tunnel,sun,paper,slump,drop,floor,cry,bend,take,offer,returnBag,hot,ticket,stain]=r.script(
    [3930,'The passengers slump on the hot cane seats.'],
    [3930.16,'Carry the coach out of the tunnel into hard light.'],
    [3930.636,'The newspaper droops in the woman’s damp fingers.'],
    [3930.82,'She gives way in the heat.'],
    [3930.921,'The clasp slips from her fingers.'],
    [3930.984,'The pocketbook lands in the aisle and rolls onto its side.'],
    [3939,'She gasps and stares down at the bag.'],
    [3941,'Nick gets up with a weary bend.'],
    [3941.137,'Catch the bag by the corner of the handle.'],
    [3941.31,'Offer it back at the full reach of the arm.'],
    [3941.477,'The passenger snatches it back and eyes him suspiciously.'],
    [3946,'The conductor threads the aisle greeting his regulars.'],
    [3949,'Pass back Nick’s commutation ticket.'],
    [3949.264,'Nick examines the dark mark left by the conductor’s thumb.'])
  r.journey([tunnel,0],[sun,14],[slump,167],[offer,298],[hot,452],[ticket,576],[r.end,762])
  const leak=r.s.lightAt(-1.386,2.107,-.769,0xffd893,0,5)
  r.frame(p=>{leak.intensity=5.421*r.ease(p,sun,3930.363)})
  r.move(woman,[tunnel,'sit'],[paper,'read'],[slump,'sit',undefined,PI,0,.157,.112],
    [drop,'sit',undefined,-2.817,0,.195,.184],[cry,'sit',undefined,-2.557,0,.127],
    [offer,'sit',undefined,-2.013],[returnBag,'sit',undefined,-1.864,0,-.083],[hot,'sit',undefined,-2.761])
  r.move(N,[tunnel,'sit'],[sun,'sit',undefined,-2.684],[drop,'sit',undefined,2.972],
    [cry,'sit',undefined,2.464,0,.126],[bend,'walk',[-.576,-.482]],
    [take,'kneel',[.057,-.578],1.253,0,.426],[offer,'kneel',[.095,-.518],.957],
    [returnBag,'idle',[.073,-.524],1.196],[3941.813,'walk'],[hot,'sit',[-1.058,-.08],PI],
    [ticket,'sit',undefined,2.363],[stain,'read',undefined,2.946])
  r.move(conductor,[tunnel,'walk',[.038,6.489]],[sun,'listen',[.023,4.182],[1.21,5.23]],
    [floor,'walk'],[hot,'listen',[.021,1.662],N],[3946.626,'walk'],[ticket,'reach',[-.124,-.416],N],
    [stain,'walk'],[3949.951,'idle',[.037,-4.466],PI])
  const bag=r.object('The fallen pocketbook')
  const paperCopy=fold(r,'A damp newspaper',print.world,.303,.421)
  hold(r,paperCopy,woman,tunnel,slump,'leftHand')
  r.reach(woman,'right',tunnel,drop,[.786,.784,-.446])
  r.reach(N,'right',take,offer,p=>[.421,.219+.535*r.ease(p,take,offer),-.699])
  r.join(N,woman,offer,returnBag,[.532,.828,-.366])
  r.reach(woman,'right',returnBag,hot,p=>[.532+.293*r.ease(p,returnBag,hot),.828,-.366])
  r.frame(p=>{
    if(p<drop||p>=returnBag)r.follow(bag,woman)
    else if(p<take){
      const u=r.progress(p,drop,floor)
      bag.position.set(.786-.362*u,.784-.565*u*u,-.446-.26*u)
      bag.rotation.set(0,-.264,-.285*u)
    } else r.follow(bag,N)
  })
  const pass=fold(r,'Commutation ticket',print.certificate,.116,.066)
  const printMark=ball(pass,0x694330,.018,.011,.001,-.039,.013,.009)
  r.join(conductor,N,ticket,3949.177,[-.583,1.083,-.231])
  r.frame(p=>{
    pass.visible=p>=3946.818
    printMark.visible=p>=3949.157
    r.follow(pass,p<3949.157?conductor:N)
  })
  r.say([cry,woman],[bend],[hot,conductor],[ticket])
  r.s.follow(drop,'The pocketbook',bag,.418)
  r.s.follow(hot,conductor,r.object(conductor))
  r.s.follow(stain,N,r.object(N),1.56)
}

function boater(r:Play,id:string,at:number,position:XYZ) {
  const hat=prop(r,`${id} · stiff straw hat`)
  column(hat,0xefcf8e,.171,.008,0,0,0)
  column(hat,0xd2ad6d,.096,.106,0,.054,0)
  column(hat,0x413127,.101,.031,0,.024,0)
  r.frame(p=>{
    if(p<at)r.follow(hat,id)
    else if(p<3970)r.follow(hat,'The Buchanan butler',id===G?'rightHand':'leftHand')
    else {hat.position.set(...position);hat.rotation.set(0,half,0)}
  })
}

const salon:Direction=r=>{
  const butler='The Buchanan butler', nurse='The nurse', child='Pammy Buchanan'
  const [hall,phone,release,hats,point,sofa,both,hello,voice,look,laugh,call,swing,hand,request,stand,kiss,turn,
    tap,childIn,sit,welcome,rush,hug,powder,offer,second,surprise,dress,show,lookUp,around,father,nurseHand,
    goodbye,exit,returnTom,pick,drink,sun,out]=r.script(
    [3953,'Nick and Gatsby wait in the hot entrance hall.'],
    [3953.416,'The butler leans into the telephone mouthpiece.'],
    [3963,'Hang the receiver on its fork.'],
    [3963.61,'Take the two stiff straw hats in separate hands.'],
    [3966,'Show the visitors into the cooler room.'],
    [3970,'Reveal the two women stretched out on the sofa.'],
    [3974,'They protest together without getting up.'],
    [3976,'Jordan rests her fingers briefly in Nick’s hand.'],
    [3981,'Tom takes the same receiver in the hall.'],
    [3984,'Gatsby studies the room from the centre of the carpet.'],
    [3984.438,'A tiny cloud of powder rises at Daisy’s laugh.'],
    [3991,'Tom raises his voice over the sale of the car.'],
    [4001,'Fling the door open, block the light, then hurry in.'],
    [4004,'Tom extends his flat hand to Gatsby.'],
    [4007,'Daisy sends Tom away for drinks.'],
    [4009,'She rises the instant he leaves.'],
    [4009.72,'Pull Gatsby’s face down to kiss him.'],
    [4016,'Turn uncertainly at Jordan’s objection.'],
    [4022,'Stamp a few clog steps at the hearth.'],
    [4022.338,'The nurse enters with Pammy in tow.'],
    [4022.528,'Daisy guiltily sits back on the couch.'],
    [4026,'Open both arms to the child.'],
    [4029,'Pammy slips free and runs across the room.'],
    [4029.651,'Bury her face in Daisy’s skirt.'],
    [4032,'Daisy brushes the powder from the curls.'],
    [4035,'Gatsby kneels to take Pammy’s reluctant hand.'],
    [4035.262,'Pass that same little hand to Nick.'],
    [4035.524,'Gatsby stays bent in astonishment.'],
    [4039,'The child turns proudly to her mother.'],
    [4042,'Bend to the back of the child’s neck.'],
    [4046,'Pammy glances at Jordan’s matching white dress.'],
    [4049,'Daisy turns her round to face Gatsby.'],
    [4052,'The child looks toward the door for her father.'],
    [4057,'The nurse steps up with an outstretched hand.'],
    [4062,'Daisy bids the child goodbye.'],
    [4064,'Pammy looks back over her shoulder as she is led away.'],
    [4064.603,'Tom precedes four glasses of iced gin into the room.'],
    [4068,'Gatsby takes one, tense at the interruption.'],
    [4072,'The four guests drink deeply.'],
    [4074,'Tom gestures at the sun and contradicts himself.'],
    [4079,'Lead Gatsby and Nick out to the veranda.'])
  const handle=door(r,[hall,0],[swing,0],[4001.179,1.476],[stand,1.476],[4009.255,0],[exit,0],[returnTom,1.316])
  r.move(butler,[hall,'idle',[-3.748,6.478],0],[phone,'phone'],[release,'pull'],[3963.214,'walk'],
    [hats,'listen',[-1.751,6.414],N],[point,'reach',undefined,[.145,-1]],
    [sofa,'idle',[-3.036,6.611],0],[swing,'walk'],[hand,'idle',[-5.013,6.418],-half],
    [exit,'walk'],[returnTom,'walk',[-.624,6.796]],[pick,'idle',[1.153,.617],G],
    [drink,'walk'],[out,'idle',[-2.811,5.871],0])
  r.move(N,[hall,'listen',[-1.124,6.903],butler],[hats,'listen'],[point,'walk'],
    [sofa,'walk',[-1.447,.991]],[hello,'listen',[-1.174,-.513],J],
    [look,'listen',undefined,G],[laugh,'idle',undefined,D],[3988,'listen',undefined,J],
    [swing,'listen',undefined,T],[stand,'listen',undefined,D],[rush,'idle',[-.411,-.686],child],
    [offer,'kneel',[-.017,-.676],child],[second,'kneel',[.088,-.58],child],
    [dress,'idle',[-.423,-.684],D],[around,'idle',undefined,child],[exit,'idle',undefined,nurse],
    [returnTom,'walk'],[pick,'idle',[-.661,.941],butler],[drink,'drink'],[sun,'listen',undefined,T],
    [out,'walk'],[4079.947,'idle',[.336,5.78]])
  r.move(G,[hall,'listen',[-1.114,5.841],butler],[hats,'listen'],[point,'walk'],
    [sofa,'idle',[1.186,.949],D],[look,'idle',undefined,-1.21],[laugh,'listen',undefined,D],
    [swing,'listen',undefined,T],[hand,'listen',[.967,.671],T],[stand,'idle',[1.188,-.378],D],
    [kiss,'embrace',[1.153,-.462],D,0,.169],[4012,'listen'],[turn,'listen',undefined,J],
    [tap,'idle',undefined,D],[sit,'listen',undefined,child],[offer,'kneel',[1.193,-.324],-2.04],
    [surprise,'kneel',undefined,-2.04],[4042.999,'kneel',undefined,-2.04],[lookUp,'idle',[1.229,-.252],-2.623],
    [around,'listen',undefined,child],[returnTom,'listen',undefined,T],[pick,'listen',undefined,butler],
    [drink,'drink'],[sun,'idle',undefined,T],[out,'walk'],[4079.908,'idle',[1.163,4.931]])
  r.move(J,[hall,'sit',[-.679,-1.29],-.177,0,-.101],[both,'sit'],[hello,'sit',undefined,-.571],
    [3988,'sit',undefined,N,0,.063],[3996,'sit',undefined,.514],[stand,'sit',undefined,.622],
    [4014,'sit',undefined,D],[tap,'sit',undefined,-.981],[childIn,'sit',undefined,.261],
    [lookUp,'sit',undefined,child],[returnTom,'sit',undefined,.641],[drink,'sit'],[sun,'sit',undefined,T])
  r.move(D,[hall,'sit',[.615,-1.296],.312,0,-.072],[both,'sit'],[look,'sit',undefined,G],
    [laugh,'sit',undefined,.234,0,-.147],[request,'sit',undefined,T],
    [stand,'walk',[.858,-.837]],[kiss,'embrace',[.886,-.688],G,0,-.082],[4012,'listen'],
    [turn,'idle',undefined,J],[4020,'walk'],[tap,'dance',[-4.293,.021],half],[childIn,'run'],
    [sit,'sit',[.615,-1.296],.051],[welcome,'sit',undefined,.018,0,.157],
    [hug,'sit',undefined,.027,0,.283],[powder,'sit',undefined,.022,0,.141],
    [show,'sit',undefined,.028,0,.303],[lookUp,'sit',undefined,-.137],[around,'sit',undefined,.083,0,.166],
    [nurseHand,'sit',undefined,.081],[goodbye,'sit',undefined,-.263],[drink,'sit'],[sun,'sit',undefined,T])
  r.move(T,[hall,'idle',[-4.918,6.3],0],[hello,'walk'],[voice,'phone',[-3.746,6.427],0],
    [call,'phone'],[3998,'walk'],[swing,'pull',[-.496,7.126],0],[4001.442,'run'],
    [hand,'listen',[.936,1.833],G],[request,'walk'],[stand,'walk',[.831,6.368]],
    [4009.275,'idle',[.282,7.11]],[returnTom,'run',[.197,5.748]],
    [pick,'listen',[1.847,1.21],G],[sun,'talk'],[out,'walk'],[4079.993,'idle',[.744,6.656]])
  r.hide(T,4009.278,returnTom)
  r.reach(T,'right',swing,4001.174,handle)
  boater(r,N,hats,[-3.162,.888,7.063]);boater(r,G,3963.835,[-2.863,.925,7.079])
  r.join(butler,N,hats,3963.818,[-1.437,1.172,6.661],'left')
  r.join(butler,G,3963.818,point,[-1.437,1.172,6.136])
  r.join(N,J,hello,3976.841,[-.917,1.096,-.937])
  r.join(T,G,4004.176,4004.834,[.921,1.134,1.262])
  r.reach(D,'right',kiss,4012,()=>r.local(G,-.092,1.53,.092))
  r.cue(D,(p,g,pose)=>{if(p>=tap&&p<childIn)g.position.y=.135*Math.abs(sin(r.since(tap)*.17));return pose})
  for(let i=0;i<21;i++){
    const fleck=ball(r.s.live,0xfff7ee,.007,.006,.007,0,0,0)
    r.frame(p=>{
      const u=r.progress(p,laugh,3988)
      fleck.visible=u>0&&u<.83
      fleck.position.set(.669+u*.347*sin(i),.994+.398*u+.087*sin(i*3),-1.134+u*.231*cos(2*i))
    })
  }
  r.move(nurse,[tap,'walk',[-2.016,-.388],half],[welcome,'idle',[-1.998,-.402],D],
    [nurseHand,'walk'],[4060,'reach',[-.079,-.431],child],[exit,'walk'],
    [returnTom,'idle',[-2.51,-.344],-half])
  r.show(nurse,tap,returnTom)
  const little=r.object(child)
  const feet=['Right','Left'].map(side=>({shoe:r.part(child,side+' shoe'),arm:r.part(child,side+' sleeve')}))
  r.before(p=>{
    const toDaisy=r.ease(p,rush,hug), back=r.ease(p,exit,returnTom)
    const u=toDaisy-back
    little.visible=p>=tap&&p<returnTom
    little.position.set(-1.425+2.029*u-.427*back,0,-.477-.149*u)
    let facing=half+half*r.ease(p,4029.438,hug)
    if(p>=offer) facing=half+half*r.ease(p,second,dress)
    if(p>=lookUp)facing=PI+half*r.ease(p,lookUp,lookUp+.561)
    if(p>=around)facing=half-.668*r.ease(p,around,father)
    if(p>=nurseHand)facing=-half
    little.rotation.y=facing
    const rock=sin(u*12*PI)
    r.part(child,'Pammy head').rotation.set(-.327+.133*r.arc(p,hug,offer),.144*sin(2*r.articulation)+1.023*arch(back),.074*rock)
    r.part(child,'Pammy eyes').scale.y=1-.88*Math.max(0,cos(r.articulation*1.8))**108
    r.part(child,'Pammy waist').position.y=.501+.019*Math.abs(rock)
    r.part(child,'Pammy hem').rotation.z=.079*rock
    for(const [i,{shoe,arm}] of feet.entries()) {
      const k=i?1:-1
      shoe.position.z=k*.092*rock;shoe.position.y=.052*Math.max(0,k*rock)
      arm.rotation.set((p<rush||p>=nurseHand||p>=offer&&p<surprise?-1.426:-.381)+k*.369*rock,0,.256*k)
    }
  })
  r.reach(nurse,'right',tap,rush,()=>r.point(child,'leftHand'))
  r.reach(nurse,'left',4060,returnTom,()=>r.point(child,'rightHand'))
  for(const k of [-1,1])r.reach(D,k<0?'right':'left',welcome,powder,()=>r.local(child,k*.116,.687,.038))
  r.reach(D,'right',powder,offer,()=>r.local(child,.025,.918,.091))
  r.reach(G,'right',offer,second,()=>r.point(child))
  r.reach(N,'right',second,surprise,()=>r.point(child))
  r.reach(D,'left',around,nurseHand,()=>r.local(child,.138,.694,.038))
  const tray=prop(r,'Four iced gin rickeys')
  column(tray,metal(),.286,.024,0,.016,0)
  hold(r,tray,butler,returnTom,drink)
  r.reach(butler,'left',returnTom,drink,()=>r.local(butler,.011,1.076,.368))
  r.reach(butler,'right',returnTom,drink,()=>r.local(butler,-.01,1.071,.377))
  for(const [i,id] of [G,N,D,J].entries()){
    const glass=coupe(r.s.live)
    for(let j=0;j<4;j++)box(glass,0xd4f1fd,.023,.021,.022,.023*cos(3*j),.068,.017*sin(3*j)).rotation.z=.41*j
    r.frame(p=>{
      glass.visible=p>=returnTom&&p<out
      if(p>=pick+i*.115)r.follow(glass,id)
      else {
        glass.position.copy(tray.position);glass.position.x+=i%2?.119:-.119
        glass.position.z+=i<2?.128:-.128;glass.position.y+=.109;glass.quaternion.identity()
      }
    })
    if(i>1)r.reach(id,'right',pick,4074, p=>r.local(id,-.069,.823+.293*r.arc(p,drink,sun),.243))
  }
  r.say([3957,butler],[release],[point,butler],[sofa],[both,D,J],[hello],[3979,N],[voice,T],[look],[3988,J],[call,T],
    [3996,D],[3998,N],[swing],[hand,T],[request,D],[stand],[4012,D],[4014,J],[turn],[4018,D],[4020,J],
    [tap,D],[childIn],[welcome,D],[rush],[powder,D],[offer],[show,D],[lookUp],[around,D],[father],[4054,D],
    [nurseHand],[4060,nurse],[goodbye,D],[exit],[4070,G],[drink],[sun,T])
  r.s.follow(stand,D,r.object(D));r.s.follow(pick,G,r.object(G))
}

const sound:Direction=r=>{
  const [walk,sail,point,answer,look,pass,nod]=r.script(
    [4082,'Walk out of the salon and stop beneath the porch roof.'],
    [4082.292,'A single sail crawls out of the still water.'],
    [4082.61,'Gatsby lifts a hand to point across the bay.'],
    [4089,'Tom follows the line of his arm.'],
    [4091,'All three turn from the rose beds to the horizon.'],
    [4091.414,'The small boat heels away toward open water.'],
    [4096,'Tom nods after it, then turns back to Gatsby.'])
  const boat=r.object('The small white sail')
  r.path(boat,[walk,-12.28,-38,-.451,.721],[sail,-11.76,-38.72,-.46,1.852,.018,.083],
    [point,-9.224,-39.681],[pass,-3.857,-43.782,-.456,2.136,.024,.157],[nod,1.149,-50.285])
  r.move(T,[walk,'walk',[.83,-.31]],[sail,'idle',[1.053,-2.927],G],[answer,'listen',undefined,boat.name],
    [look,'idle',undefined,PI],[nod,'listen',undefined,boat.name,0,.073],[4096.573,'listen',undefined,G])
  r.move(G,[walk,'walk',[-.85,-.9]],[sail,'idle',[-.731,-2.73],boat.name],
    [point,'reach',undefined,[-2,-48]],[answer,'listen',undefined,T],[look,'idle',undefined,boat.name])
  r.move(N,[walk,'walk',[-.73,.56]],[point,'idle',[.056,-1.747],G],[look,'listen',undefined,boat.name,0,-.048])
  r.say([4087,G],[answer,T],[look],[nod,T])
  r.s.follow(point,G,r.object(G))
}

const lunch:Direction=r=>{
  const [ale,cry,tears,talk,call,stare,drop,see,look,back,snap,stand,yell,sip,move,pause,go]=r.script(
    [4099,'Pass the ale round the table, laughing too readily.'],
    [4102,'Daisy turns on Jordan with her desperate question.'],
    [4108,'She fights tears and proposes the trip to town.'],
    [4114,'Tom is still addressing Gatsby across the table.'],
    [4118,'Gatsby’s gaze drifts away from him toward Daisy.'],
    [4121,'Hold the look across the plates.'],
    [4121.648,'Daisy drops her eyes to the table.'],
    [4126,'Tom catches the look; his mouth opens.'],
    [4126.35,'Look first at Gatsby.'],
    [4126.586,'Snap back to Daisy in recognition.'],
    [4134,'Cut across Daisy’s talk of advertisements.'],
    [4137,'Tom abruptly stands. Nobody else moves.'],
    [4140,'Try again with a sharp summons.'],
    [4143,'Lift the last of the ale to his lips in a shaking hand.'],
    [4143.581,'At Daisy’s voice everyone else rises and files out.'],
    [4147,'She holds them up to ask about a cigarette.'],
    [4156,'Turn back for Jordan and head upstairs.'])
  const chair=release(r,r.s.fixed.getObjectByName('tom’s dining chair') as Group,-1.93,0)
  r.path(chair,[stand,-1.93,0],[4137.367,-2.547,0])
  r.move(T,[ale,'sit'],[talk,'sit',undefined,G],[see,'sit',undefined,.962],
    [look,'sit',undefined,.891],[back,'sit',undefined,1.937],[snap,'sit',undefined,D,0,.146],
    [stand,'idle',[-1.989,.094],G],[4137.457,'idle',[-1.992,.469],D],[yell,'argue'],
    [sip,'drink'],[move,'walk'],[pause,'idle',[-1.711,2.789],D])
  r.move(D,[ale,'sit'],[cry,'sit',undefined,-1.071],[tears,'sit',undefined,-.423],
    [call,'sit',undefined,-.53],[stare,'sit',undefined,G],[drop,'sit',undefined,-.472,0,.173],
    [4124,'sit',undefined,G],[snap,'sit',undefined,-.883],[move,'walk',[.143,-1.036]],
    [4143.722,'walk',[1.688,-1.023]],[pause,'listen',[2.312,1.639],T],
    [go,'walk'],[4156.904,'idle',[.446,5.937]])
  r.move(G,[ale,'sit'],[talk,'sit',undefined,T],[call,'sit',undefined,D],[stare,'sit',undefined,D],
    [drop,'sit',undefined,D,0,.073],[stand,'sit',undefined,T],[move,'walk',[-.319,1.197]],
    [pause,'idle',[-.484,2.496],D],[go,'listen',undefined,T])
  r.move(J,[ale,'sit'],[cry,'sit',undefined,.769],[stare,'sit',undefined,G],[stand,'sit',undefined,T],
    [move,'walk',[-.877,-1.291]],[4143.846,'walk',[-2.749,-.944]],[pause,'listen',[-3.346,1.781],D],
    [go,'walk'],[4156.979,'idle',[-.428,5.816]])
  r.move(N,[ale,'sit'],[cry,'sit',undefined,D],[see,'sit',undefined,T],
    [move,'walk',[1.948,.569]],[pause,'idle',[.651,2.314],D])
  r.reach(T,'right',sip,move,p=>r.local(T,-.115+.094*r.arc(p,sip,move),1.147+.381*r.arc(p,sip,move)+.012*sin(23*r.articulation),.23))
  const glass=coupe(r.s.live)
  hold(r,glass,T,sip,move)
  expression(r,T,'speak',p=>p>=see&&p<4131?.219:undefined)
  expression(r,D,'grief',p=>p>=tears&&p<talk?.393:undefined)
  r.say([cry,D],[4105,J],[tears,D],[4111],[talk,T],[call,D],[stare],[4124,D],[see],[4131,D],[snap,T],
    [stand],[yell,T],[sip],[move,D],[4150,T],[4152,D],[4154],[go,D])
}

function towel(r:Play,id:string,from:number) {
  const whisky=prop(r,'Whisky in a towel')
  bottle(whisky,0,-.139,0,false)
  for(let i=0;i<7;i++)column(whisky,i===4?0x698a97:0xffedda,.067+.003*cos(i),.034,0,.031*i-.111,0)
  hold(r,whisky,id,from)
}

const cars:Direction=r=>{
  const [steps,start,ask,angry,window,away,turn,money,bottle,hats,feel,trade,gauge,look,push,open,change,touch,
    boardCar,gear,go]=r.script(
    [4158,'Daisy and Jordan run upstairs while the men shuffle gravel.'],
    [4158.635,'Gatsby starts to speak; Tom wheels on him.'],
    [4163,'Deflect the question toward the stables.'],
    [4171,'Tom’s temper breaks in the silence.'],
    [4174,'Daisy calls down from a second-storey window.'],
    [4176,'Tom goes in to fetch whisky.'],
    [4178,'Gatsby turns stiffly to Nick.'],
    [4185,'Finish Nick’s thought about Daisy’s voice.'],
    [4192,'Come out wrapping a quart bottle.'],
    [4192.354,'The women follow with capes over their arms.'],
    [4196.36,'Gatsby tests the hot green leather.'],
    [4203,'Tom claims the yellow car and points out his blue one.'],
    [4209.286,'Look down at the gasoline gauge.'],
    [4213,'Daisy frowns; Gatsby’s expression hardens.'],
    [4218,'Tom puts an arm around Daisy to steer her toward the big car.'],
    [4221,'Swing the door out; Daisy slips free.'],
    [4223,'Reassign Nick and Jordan to Tom and turn to Gatsby.'],
    [4225,'Daisy brushes his coat and stands close beside him.'],
    [4225.269,'Crowd the three travellers onto the broad front bench.'],
    [4225.506,'Tom feels for the unfamiliar gear lever.'],
    [4225.762,'Shoot off, leaving Gatsby and Daisy behind.'])
  const yellow=chassis(r,'gatsby',-4.46,-.11),blue=chassis(r,'coupe',3.91,.09,false)
  const gearSet=runningGear(yellow,'gatsby',true),leaf=gearSet.pop()!
  r.path(yellow,[steps,-4.46,-.11,0,half],[go,-4.46,-.11],[4225.896,-3.461,2.29,0,.613],
    [4225.999,.028,7.078,0,.132])
  const clear=prop(r,'Open touring door')
  r.block(clear,.114,2.299)
  r.frame(p=>{
    leaf.rotation.y=-1.147*r.arc(p,open,boardCar)
    clear.position.copy(leaf.localToWorld(clear.position.set(0,0,-1.091)))
    clear.rotation.y=yellow.rotation.y+leaf.rotation.y;clear.visible=p>open&&p<boardCar
    for(const wheel of gearSet)wheel.rotation.x=r.ease(p,go,4225.999)*17.32
  })
  r.move(T,[steps,'idle',[-.676,1.076],0],[start,'listen',undefined,G],[ask,'idle',undefined,[-6,4]],
    [angry,'argue',undefined,G],[window,'idle',undefined,D,0,-.123],[away,'walk'],[turn,'idle',[.21,-3.168],PI,.36],
    [bottle,'walk'],[hats,'walk',[-.743,-1.826],undefined,0],[feel,'idle',[-2.284,-1.516],G],
    [trade,'reach',undefined,[3.911,.09]],[gauge,'idle',[-4.161,-1.216],[-3.832,-.124],0,.19],
    [push,'reach',[-3.116,-1.563],D],[open,'pull',[-4.165,-1.499],0],
    [change,'idle',undefined,D],[boardCar,'drive'])
  r.hide(T,turn,bottle)
  r.move(G,[steps,'idle',[.64,-.58],N],[start,'idle',undefined,T],[turn,'listen',undefined,N],
    [money,'listen',undefined,[0,-4.117]],[bottle,'walk'],[feel,'reach',[-4.472,1.027],PI,0,.191],
    [trade,'idle',undefined,T],[gauge,'walk'],[look,'idle',[-1.054,.471],T],
    [push,'idle',undefined,D],[touch,'listen',[.881,.679],D],[go,'walk'],[4225.999,'idle',[2.744,1.293],D])
  r.move(N,[steps,'idle',[-1.124,-.679],G],[ask,'listen',undefined,T],[window,'idle',undefined,D,0,-.177],
    [turn,'listen',[-.574,-.742],G],[hats,'walk'],[feel,'idle',[-2.162,1.619],T],
    [change,'walk'],[boardCar,'sit'])
  r.move(D,[steps,'walk',[.921,1.208]],[start,'idle',[.036,-3.163],PI,.36],
    [window,'idle',[-2.857,-4.016],0,4.638,.142],[hats,'walk',[.363,-3.436],undefined,.36],
    [4196,'walk',[-1.037,-1.572],undefined,0],[trade,'listen',[-2.462,-1.859],T],
    [look,'idle',undefined,T],[push,'walk',[-3.726,-1.741]],[open,'walk',[-3.681,-1.933]],
    [change,'walk',[-1.062,-1.694]],[touch,'listen',[.414,.279],G],[go,'walk'],
    [4225.992,'idle',[2.942,.937],G])
  r.hide(D,start,window);r.hide(D,away,hats)
  r.move(J,[steps,'walk',[-.062,-1.214]],[start,'idle',[.627,-3.344],PI,.36],
    [hats,'walk',[-.446,-3.233],undefined,.36],[feel,'idle',[-.642,-1.691],D,0],
    [change,'walk'],[boardCar,'sit'])
  r.hide(J,start,hats)
  towel(r,T,bottle)
  for(const [i,id] of [D,J].entries()) {
    const cape=prop(r,'Summer cape')
    for(let j=-4;j<=4;j++)box(cape,i?0xc3c0a4:0xeac8ca,.037,.446+.029*cos(j),.068,j*.031,-.179,.029*sin(j))
    hold(r,cape,id,hats,boardCar,'leftHand')
  }
  r.reach(G,'right',feel,4199,[-4.446,.983,.486])
  r.reach(T,'left',push,open,()=>r.local(D,.132,1.29,-.097))
  r.reach(D,'right',touch,go,()=>r.local(G,-.194,1.318,.054))
  bench(r,yellow,'gatsby',boardCar)
  r.reach(T,'left',gear,go,p=>r.local(T,.324,.691+.076*r.arc(p,gear,go),.414))
  r.frame(p=>{
    if(p<start)for(const [i,id] of [N,G,T].entries())r.part(id,'footR').rotation.y+=.37*sin(i+r.since(steps)*.11)
  })
  expression(r,G,'brow',p=>p>=look&&p<touch?-.43:undefined)
  r.say([ask,G],[4165,T],[4167,G],[4169],[angry,T],[window,D],[away,T],[turn],[4180,G],[4182,N],[money,G],
    [4187],[4196,G],[4199,T],[4201,G],[trade,T],[4205],[4207,G],[4209,T],[look],[push,T],[open],[change,D],[touch])
  r.s.follow(window,D,r.object(D))
  r.s.follow(away,T,r.object(T))
  r.s.follow(turn,G,r.object(G))
  r.s.follow(bottle,T,r.object(T))
  r.s.follow(hats,D,r.object(D))
  r.s.follow(go,'The cream-coloured car',yellow)
  r.s.follow(4225.982,'The waiting coupé',blue)
}

const pursuit:Direction=r=>{
  const [ask,watch,accuse,pause,medium,laugh,oxford,snap,silent,gas,stop]=r.script(
    [4230,'Tom looks hard at the two sharing his bench.'],
    [4234,'Hold Nick’s gaze, then look past him at Jordan.'],
    [4237,'Stab the air with a free hand.'],
    [4241,'Abandon the argument and catch the wheel again.'],
    [4247,'Jordan leans across Nick to tease Tom.'],
    [4249,'Both passengers laugh; Tom stares at them.'],
    [4256,'Jordan returns to the question of Oxford.'],
    [4266,'Her smile disappears as she challenges the invitation.'],
    [4272,'Turn all three faces back to the road.'],
    [4272.444,'Nick remembers the gasoline and points toward the dial.'],
    [4279,'Jordan indicates the garage ahead.'])
  r.journey([ask,0],[pause,114],[laugh,201],[silent,409],[gas,458],[stop,535],[r.end,579])
  r.move(T,[ask,'drive',undefined,.17],[watch,'drive',undefined,.289],[accuse,'drive',undefined,.107],
    [pause,'drive',undefined,0],[laugh,'drive',undefined,.349,.332,-.039],
    [oxford,'drive',undefined,.162],[snap,'drive',undefined,.245],[silent,'drive',undefined,0])
  r.move(N,[ask,'sit',undefined,-.677],[watch,'sit',undefined,-.213],[medium,'sit',undefined,.592,.332,-.086],
    [laugh,'sitTalk'],[4251,'sit',undefined,-.577],[silent,'sit',undefined,.061],[gas,'sit',undefined,-.33,.332,.123])
  r.move(J,[ask,'sit',undefined,-.246],[medium,'sit',undefined,-.786,.332,.114],[laugh,'sitTalk'],
    [4251,'sit',undefined,-.589],[snap,'sit',undefined,-.874,.332,.159],[silent,'sit',undefined,.021],
    [stop,'sit',undefined,.312,.332,.134])
  bench(r,r.object('Touring car'),'gatsby',ask)
  r.reach(T,'right',accuse,pause,p=>r.local(T,-.211,1.046+.221*r.arc(p,accuse,pause),.448))
  r.reach(N,'right',gas,4277,()=>r.local(N,-.242,.932,.526))
  r.reach(J,'left',stop,r.end+1,()=>r.local(J,.263,1.103,.497))
  expression(r,J,'smile',p=>p>=medium&&p<oxford?.626:undefined)
  r.say([ask,T],[4232,N],[watch],[accuse,T],[pause],[4244,T],[medium,J],[laugh,T],[4251,J],
    [4253,T],[oxford,J],[4258,T],[4261,J],[4263,T],[snap,J],[4269,T],[silent],[4277,T],[stop,J])
}

const fuel:Direction=r=>{
  const [brake,stop,appear,call,sick,approach,cap,pump,rest,shade,pass,wave,ask,pay,look,curtain,gaze,jordan]=r.script(
    [4282,'Throw on the brakes and slide up in a cloud of dust.'],
    [4282.364,'The nose of the car rebounds under Wilson’s sign.'],
    [4282.463,'George emerges, clinging to the edge of the doorway.'],
    [4286,'Tom calls for gasoline.'],
    [4289,'The mechanic answers without moving.'],
    [4298,'Drag himself out into the sun.'],
    [4298.614,'Unscrew the fuel cap.'],
    [4308,'Bear down on the crank.'],
    [4317,'Pause at the thought of moving West.'],
    [4322.286,'Lean on the pump, shading both eyes.'],
    [4326,'The blue coupé flashes by on the opposite side.'],
    [4326.728,'A hand waves through the dust.'],
    [4329,'Tom breaks off to demand the price.'],
    [4337,'Pass over the small change.'],
    [4339.376,'Nick compares the two stricken husbands.'],
    [4353.749,'The upstairs curtains part.'],
    [4360,'Myrtle leans out above the sign.'],
    [4360.832,'She fixes her eyes on Jordan, not Tom.'])
  const car=chassis(r,'gatsby',.23,-.714)
  r.path(car,[brake,5.834,-.712,0,-half],[4282.29,.478,-.714,0,-half,.038],
    [stop,.23,-.714,0,-half,-.009],[appear,.23,-.714])
  r.move(T,[brake,'drive'],[call,'drive'],[sick,'drive'],[rest,'drive'],[pass,'drive'],[ask,'drive'])
  r.move(N,[brake,'sit'],[stop,'sit'],[rest,'sit'],[look,'sit'],[curtain,'sit'],[gaze,'sit'])
  r.move(J,[brake,'sit'],[stop,'sit'],[pass,'sit'],[ask,'sit'])
  bench(r,car,'gatsby',brake)
  for(const id of [T,N,J])r.cue(id,(p,g,pose)=>{
    g.rotation.y+=p>=curtain?.738:p>=pass&&p<ask?-1.132:p>=appear?.638:0
    return pose
  })
  r.move(W,[brake,'idle',[1.621,-6.973],T],[appear,'walk'],[call,'listen',[1.009,-5.633],T,0,.114],
    [approach,'walk'],[cap,'pull',[1.984,-2.091],[2.44,-1.52]],
    [4302,'walk'],[pump,'pull',[.363,-3.833],[-.38,-4.6]],
    [rest,'listen',undefined,T],[shade,'idle',[.087,-3.895],T,0,.142],
    [pass,'listen',undefined,[3,2]],[ask,'walk'],[4331,'listen',[.641,-2.094],T],
    [pay,'listen',[.512,-2.046],T],[look,'idle',undefined,T,0,.18],[4350,'listen'])
  const capMetal=prop(r,'The petrol cap')
  column(capMetal,metal(),.056,.042,0,0,0)
  r.reach(W,'right',cap,4302,[2.034,1.131,-1.554])
  r.frame(p=>{
    capMetal.position.set(2.034,1.131+.036*r.ease(p,cap,4302),-1.554)
    capMetal.rotation.y=r.ease(p,cap,4302)*PI*2
  })
  const nozzle=prop(r,'The long pump hose')
  for(let i=0;i<20;i++) {
    const at=(t:number):XYZ=>[-.343+2.376*t,1.176-.974*arch(t),-4.352+2.826*t]
    rod(nozzle,0x2e2824,.024,at(i/20),at((i+1)/20))
  }
  r.frame(p=>{nozzle.visible=p>=4302&&p<pass;capMetal.visible=p<pump||p>=pass})
  r.reach(W,'right',pump,rest,()=>[-.214,1.108+.18*sin(.136*r.since(pump)),-4.389])
  r.reach(W,'left',shade,pass,()=>r.local(W,.047,1.511,.144))
  r.join(T,W,pay,4339,[.431,1.334,-1.558])
  const silver=column(r.s.live,metal(),.026,.014,0,0,0)
  hold(r,silver,W,pay,4339)
  r.move(M,[curtain,'idle',[3.805,-6.117],J,4.078,.116],[gaze,'idle',undefined,J,4.078,.138],
    [jordan,'idle',undefined,J,4.078,.196])
  r.show(M,curtain)
  expression(r,M,'brow',p=>p>=gaze?.132+.453*r.ease(p,gaze,jordan):undefined)
  expression(r,M,'grief',p=>p>=jordan?.494:undefined)
  const coupe=drive(r,'coupe',9.146,2.031,-half)
  actor(r.s,'daisy',0,0,0,'drive',{color:ivory})
  actor(r.s,'gatsby',0,0,0,'sit',{color:pink})
  r.move(D,[pass,'drive']);r.move(G,[pass,'sit'])
  for(const [i,id] of [D,G].entries()){
    board(r,id,coupe,'coupe',i,pass,ask)
    r.show(id,pass,ask)
  }
  r.path(coupe,[pass,17.381,2.031],[wave,-.16,2.031],[ask,-14.917,2.031])
  r.before(p=>{coupe.visible=p>=pass&&p<ask})
  r.reach(G,'right',pass,ask,()=>r.local(G,-.443,1.427+.122*cos(r.since(wave)*.39),.189))
  for(let i=0;i<32;i++) {
    const clod=ball(r.s.live,0x99866d,.027,.014,.019,0,0,0)
    r.frame(p=>{
      const u=r.progress(p,brake,appear)
      clod.visible=p<appear||p>=pass&&p<ask
      clod.position.set((p<appear?car:coupe).position.x+1.843+.934*sin(i),
        .019+(.103+i*.007)*(p<appear?arch(u):r.arc(p,pass,ask)),(p<appear?-.715:2.023)+.89*cos(i))
    })
  }
  r.say([call,T],[sick,W],[4291,T],[4293,W],[4295,T],[approach],[4302,W],[4306,T],[pump,W],[4310,T],
    [4312,W],[4315,T],[rest,W],[4320,T],[4322,W],[pass],[ask,T],[4331,W],[4335,T],[pay,W],[4339],[4350,T],[4353])
  r.s.follow(brake,'The arriving car',car,1.876)
  r.s.follow(appear,W,r.object(W))
  r.s.follow(pass,'The passing coupé',coupe,1.955)
  r.s.follow(ask,T,r.object(T),1.431)
}

const astoria:Direction=r=>{
  const [panic,press,fast,sight,movies,slow,wave,stop,question,horn,follow,look,lag,catchUp]=r.script(
    [4372,'Tom hunches over the wheel in a rising panic.'],
    [4372.468,'Press the accelerator down.'],
    [4372.695,'Race under the elevated with the girders flashing by.'],
    [4372.91,'Pick up the blue car ahead between the columns.'],
    [4381,'Jordan leans over with a suggestion.'],
    [4386.511,'The coupé slows to a standstill.'],
    [4386.741,'Daisy signals the yellow car in alongside.'],
    [4390,'Both stop, their occupants turned toward one another.'],
    [4394.617,'Daisy holds up two fingers in a feeble joke.'],
    [4398.426,'The impatient lorryman bears down on the horn.'],
    [4398.585,'Tom gestures to follow and sets off.'],
    [4402,'Look back over one shoulder for the second car.'],
    [4402.451,'Traffic cuts her off; ease the throttle.'],
    [4402.617,'Wait for the blue bonnet to come back into view.'])
  const blue=r.object('The blue coupé'), car=r.object('Touring car')
  const van=release(r,r.object('The express truck'),-10.883,1.706)
  r.journey([panic,0],[press,51],[fast,107],[sight,213],[slow,507],[wave,526],[stop,528],
    [follow,528],[look,574],[lag,616],[catchUp,623],[r.end,646])
  r.path(blue,[panic,42,-3.21],[fast,32.412,-3.21],[sight,16.141,-3.21],[movies,10.61,-3.21],
    [slow,4.387,-3.21],[wave,1.414,-3.21],[stop,-.024,-3.21],[follow,-.024,-3.21],
    [look,-6.24,-3.21],[lag,-10.693,-3.21],[catchUp,-6.409,-3.21],[r.end,-4.394,-3.21])
  r.path(van,[panic,-10.883,1.706],[slow,-10.883,1.706],[horn,-6.079,.724],[follow,-6.079,.724],[look,-10.379,.617])
  r.move('The impatient truck driver',[panic,'drive'],[horn,'drive'],[follow,'drive'])
  r.reach('The impatient truck driver','right',horn,follow,()=>r.local('The impatient truck driver',-.034,.921,.417))
  r.move(T,[panic,'drive',undefined,0,.332,.081],[press,'drive'],[sight,'drive'],[slow,'drive',undefined,.156],
    [stop,'drive',undefined,.529],[follow,'drive',undefined,.145],[look,'drive',undefined,.457],
    [lag,'drive',undefined,.019],[catchUp,'drive',undefined,.386])
  r.move(N,[panic,'sit'],[sight,'sit',undefined,.192],[movies,'sit',undefined,.459],[stop,'sit',undefined,.819],[follow,'sit',undefined,.056])
  r.move(J,[panic,'sit'],[movies,'sit',undefined,-.695],[slow,'sit',undefined,.359],[stop,'sit',undefined,.831],[look,'sit',undefined,.427])
  bench(r,car,'gatsby',panic)
  r.move(D,[panic,'drive'],[wave,'drive',undefined,-.391],[stop,'drive',undefined,-.551],[follow,'drive',undefined,0])
  r.move(G,[panic,'sit'],[stop,'sit',undefined,-.648],[follow,'sit',undefined,-.143])
  r.reach(D,'right',wave,stop,()=>r.local(D,-.446,1.271+.134*sin(.342*r.since(wave)),.196))
  r.reach(D,'right',question,4398,()=>r.local(D,-.331,1.238,.149))
  r.frame(p=>{
    if(p>=press&&p<slow)r.part(T,'footR').rotation.x+=.294*r.ease(p,press,fast)
    if(p>=look)r.part(T,'head').rotation.y+=.789*(r.arc(p,look,lag)+r.arc(p,lag,r.end))
  })
  r.say([movies,J],[4386],[stop,D],[4392,J],[4394,D],[4398,T],[look])
}

export const book={silent,train,salon,sound,lunch,cars,pursuit,fuel,astoria,plaza,...afterDark}
