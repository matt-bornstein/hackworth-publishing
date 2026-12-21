import { PointLight, Vector3, type Group } from 'three'
import { actor, coupe, ivory, navy } from '../acting'
import { chair } from '../../furniture'
import { flowers } from '../garden'
import { shirtThrows } from '../interiors/bedchambers'
import { print } from '../interiors/studio'
import { ball, box, column, metal, put, rod, spark } from '../workshop'
import { door, expression, fold, hold, phone, prop, release, stand } from './props'
import { D, G, N, PI, cos, half, sin, type Direction } from './score'
import { board, chassis, drive } from './travel'

const finn='Nick’s Finnish housekeeper'

const invitation:Direction=r=>{
  const [home,turn,blink,cab,call,offer,wait,tea,hurry,grass,money,privateOffer,reject,leave,bed,dial]=r.script(
    [2764,'Nick checks his stride at the reflected glare.'],
    [2764.771,'Turn the corner to see the other house ablaze.'],
    [2770.494,'Flicker the garden light in the wind.'],
    [2770.822,'The taxi rolls off and Gatsby crosses his lawn.'],
    [2777,'Nick points back at the illuminated tower.'],
    [2779.667,'Gatsby indicates his car, then proposes the pool.'],
    [2792,'Stop moving; wait expectantly for Nick to speak.'],
    [2794,'The moment Nick mentions tea Gatsby tries to look indifferent.'],
    [2802,'Turn the question hastily back on him.'],
    [2810,'Both inspect the sharp boundary in the grass.'],
    [2818,'Gatsby fumbles for an opening about Nick’s income.'],
    [2833.677,'Close in to describe a confidential sideline.'],
    [2842,'Nick checks the offer with an open palm.'],
    [2845.772,'Gatsby reluctantly retraces his steps home.'],
    [2851,'Nick sleepwalks the last few yards to the cottage.'],
    [2851.761,'Next morning he telephones Daisy and excludes Tom.'])
  const taxi=drive(r,'taxi',1.729,2.363,half)
  const chauffeur='A chauffeur'
  r.move(chauffeur,[home,'drive'])
  board(r,chauffeur,taxi,'taxi',0,home,call)
  r.hide(chauffeur,call)
  r.path(taxi,[cab,1.729,2.363],[call,7.179,2.368],[offer,10.126,2.635])
  r.before(p=>{taxi.visible=p<offer})
  const light=r.s.lightAt(9.617,4.76,2.433,0xffdc9c,89,14)
  light.name='Flicker on the shrubs'
  r.frame(p=>{light.intensity=p>=blink&&p<cab?9+86*Math.abs(cos(r.since(blink)*.12)):89})
  r.move(N,[home,'walk',[-.416,.571]],[turn,'idle',[-1.087,-.139],[12.84,3.26],0,-.086],
    [call,'reach',undefined,[12.61,3.451]],[2779,'listen',undefined,G],[offer,'listen'],[2788,'idle',undefined,[-6.32,1.12]],
    [wait,'listen',undefined,G],[grass,'idle',undefined,[5.92,1.364],0,.205],
    [2814,'listen',undefined,G],[reject,'reach'],[leave,'walk'],[bed,'walk',[-3.436,.963]],
    [2851.285,'idle',[-5.523,1.028],-half,.134],[dial,'phone',[-4.663,1.087],-half,.134])
  r.move(G,[home,'idle',[7.661,2.308],N],[cab,'walk'],[call,'listen',[.313,-.227],N],
    [2779,'idle',undefined,[13.162,4.25]],[offer,'listen',undefined,N],[2785,'reach',undefined,[7.43,3.19]],
    [wait,'listen',undefined,N],[tea,'idle',undefined,[1,-6]],[hurry,'listen',undefined,N,0,.064],
    [grass,'idle',undefined,[6,1.23],0,.143],[money,'listen',undefined,N],[privateOffer,'listen',[.013,-.156],N,0,.103],
    [reject,'idle',undefined,N,0,-.073],[leave,'walk'],[bed,'walk',[5.818,2.119]],
    [2851.495,'idle',[10.911,2.913],1.326])
  r.hide(G,2851.495)
  actor(r.s,'daisy',2.176,-1.969,-1.11,'phone',{color:ivory})
  r.move(D,[dial,'phone'],[2859,'phone',undefined,N],[2863,'phone',undefined,-.647])
  r.show(D,dial)
  for(const id of [D,N]) {
    const receiver=prop(r,'Telephone earpiece')
    column(receiver,0x1c1411,.023,.151,0,0,0)
    column(receiver,metal(),.049,.044,0,.061,0).rotation.z=half
    hold(r,receiver,id,dial)
  }
  r.say([call,N],[2779,G],[2783,N],[2785,G],[2788,N],[2790,G],[wait],[tea,N],[2797,G],[2800,N],[hurry,G],
    [2805,N],[2807.517,G],[grass],[2814,G],[2816,N],[money,G],[2822,N],[2824],[2826,G],[2831,N],[2833,G],
    [2837],[reject,N],[2845,G],[2845.467,N],[2845.579],[dial,N],[2859,D],[2861,N],[2863,D])
  r.s.follow(2814,G,r.object(G))
  r.s.follow(bed,N,r.object(N))
}

const preparations:Direction=r=>{
  const gardener='Gatsby’s groundsman'
  const [rain,knock,fetch,flowersArrive,open,hurry,look,pantry,cakes,read,start,stand,watch,sit,engine,jump,out]=r.script(
    [2865,'The gardener drags his mower up to Nick’s door.'],
    [2865.265,'Tap with the free hand and explain Gatsby’s instructions.'],
    [2865.667,'Nick hurries after the housekeeper and returns with supplies.'],
    [2872,'Set down the last armful of greenhouse flowers.'],
    [2872.386,'The front door opens a crack and hesitates.'],
    [2872.62,'Gatsby hurries over the threshold.'],
    [2882.398,'Look out blankly at the lawn.'],
    [2890,'Follow Nick into the pantry; give the housekeeper a reproachful glance.'],
    [2890.519,'Bend together over the twelve cakes.'],
    [2899.233,'Gatsby tries to read the economics book from his chair.'],
    [2899.464,'Start at the housekeeper’s tread and look at the windows.'],
    [2899.82,'Rise indecisively to announce his departure.'],
    [2909.369,'Check the watch before Nick can object.'],
    [2915,'Drop dejectedly back into the chair.'],
    [2915.41,'Both turn to the sound of a motor.'],
    [2915.613,'Spring up together.'],
    [2915.791,'Nick heads outside, leaving Gatsby to bolt round the back.'])
  const mower=release(r,r.s.fixed.getObjectByName('The groundsman’s lawn-mower') as Group,-2.167,7.048)
  r.path(mower,[rain,-1.334,6.19,0,2.341],[knock,-.349,6.793,0,-.189],
    [2865.49,-.349,6.793],[fetch,-2.167,7.048,0,-.117])
  r.move(gardener,[rain,'walk',[-1.103,6.701]],[knock,'reach',[-.426,7.369],0],
    [2865.391,'listen',undefined,N],[fetch,'walk',[-1.682,6.311]],[flowersArrive,'idle',[-4.288,6.391],-half])
  r.hide(gardener,flowersArrive)
  r.reach(gardener,'right',rain,2865.48,()=>r.local(mower.name,-.137,.964,.581))
  r.reach(gardener,'left',knock,2865.356,()=>[-.236,1.43,7.867-.064*Math.abs(sin(r.since(knock)*.376))])
  const handle=door(r,[rain,0],[2865.31,0],[2865.434,1.4],[fetch,0],[open,0],
    [2872.461,.219],[2872.554,.212],[hurry,1.379],[2872.783,0],[jump,0],[2915.986,1.334])
  r.move(N,[rain,'walk',[-.416,-.714]],[knock,'listen',[-.919,6.425],gardener],
    [fetch,'walk',[.213,7.365]],[flowersArrive,'walk',[.168,4.662]],[open,'idle',[-.416,-.648],[.117,7.752]],
    [hurry,'listen',undefined,G],[look,'idle',undefined,G],[pantry,'walk'],[cakes,'listen',[-3.627,-1.019],finn,0,.187],
    [2894,'listen',undefined,G],[2899,'walk'],[read,'sit',[-1.572,-1.783],.791],[stand,'sit',undefined,.937],
    [engine,'sit',undefined,.211],[jump,'jump',[-1.029,-1.431],.572,.034],[2915.707,'jump',[-.787,-1.162],.593,.284],
    [out,'run',[-.149,-.796],undefined,0],[2915.989,'idle',[.133,6.542]])
  r.reach(N,'left',2865.307,2865.411,handle)
  r.move(finn,[rain,'idle'],[fetch,'walk',[-5.439,-1.887]],[flowersArrive,'walk',[-2.811,-2.81]],
    [open,'reach',[2.387,-2.097],[3.11,-3]],[hurry,'walk'],[pantry,'idle',[-4.581,-1.527],G],
    [cakes,'idle',undefined,N],[read,'walk'],[start,'walk',[-5.387,-1.824]],[stand,'idle',[-3.88,.497],G])
  r.show(finn,fetch)
  const bunch=flowers(r.s.live,0,0,0,0xffccdb)
  hold(r,bunch,finn,flowersArrive,open)
  const cakesTray=prop(r,'Twelve little lemon cakes')
  box(cakesTray,metal(),.462,.021,.322,0,0,0)
  for(let i=0;i<12;i++)column(cakesTray,0xe3b958,.039,.047,(i%4-1.5)*.108,.031,(Math.floor(i/4)-1)*.091)
  hold(r,cakesTray,finn,pantry,2899)
  r.reach(finn,'right',pantry,2899,[-4.17,1.069,-1.467])
  r.move(G,[open,'idle',[-.168,7.661],PI],[hurry,'run'],[2872.781,'listen',[.761,.174],N],
    [look,'walk'],[2886,'idle',[.626,-2.989],PI],[pantry,'walk'],[cakes,'listen',[-3.559,-1.932],finn,0,.167],
    [2896,'listen',undefined,N],[2899,'walk'],[read,'read',[1.427,.378],-1.93],
    [start,'sit',undefined,-2.442,0,-.12],[2899.649,'read'],[stand,'walk',[.947,-.076]],
    [2907,'idle',[.618,-.436],N],[watch,'idle',undefined,-1.913,0,.116],
    [sit,'sit',[1.427,.378],-1.93],[engine,'sit',undefined,-.615],[jump,'jump',[.947,.303],-.922,.087],
    [2915.707,'jump',[.728,.119],-1.777,.353],[out,'run',[.514,-.492],undefined,0],
    [2915.993,'idle',[-.73,-2.732],-half])
  r.show(G,open)
  hold(r,fold(r,'Clay’s Economics',print.economics,.189,.251),G,read,stand)
  r.reach(G,'left',watch,2909.861,()=>r.local(G,.114,1.277,.314))
  r.say([knock,gardener],[2865.486],[2878,G],[2880,N],[2882,G],[look],[2886,G],[pantry],[2894,N],[2896,G],[2899],
    [stand,G],[2907,N],[2909,G],[2913,N],[sit])
  r.s.follow(knock,gardener,r.object(gardener))
  r.s.follow(flowersArrive,finn,r.object(finn))
  r.s.follow(open,G,r.object(G))
  r.s.follow(hurry,G,r.object(G))
  r.s.follow(cakes,'The lemon cakes',cakesTray,.28)
  r.s.follow(2899,N,r.object(N))
  r.s.follow(read,G,r.object(G),1.52)
}

const arrival:Direction=r=>{
  const [drive,stop,lean,call,hair,hand,step,ear,order,leave,go]=r.script(
    [2919,'The open car passes beneath the lilac branches.'],
    [2919.368,'Brake beside Nick on the wet drive.'],
    [2919.439,'Daisy tips the lavender hat sideways and looks out.'],
    [2924,'Call up to Nick, smiling broadly.'],
    [2926.538,'He studies the damp lock across her cheek.'],
    [2926.752,'Give him a wet hand over the running board.'],
    [2926.868,'Step down into the rain.'],
    [2932,'Daisy leans to murmur in Nick’s ear.'],
    [2935,'Nick motions the driver away.'],
    [2938,'Daisy calls after Ferdie, then whispers his name.'],
    [2941,'Walk together toward the cottage.'])
  const car=chassis(r,'roadster',2.8,2.44)
  const chauffeur=r.identify('Ferdie',car.children.find(o=>o.userData.rawRole==='guest')!)
  r.path(car,[drive,6.399,2.44],[stop,.547,2.44],[leave,.547,2.44],[2938.415,1.597,2.44],
    [go,6.815,2.339],[2943.946,10.412,2.914])
  r.move(chauffeur,[drive,'drive'],[order,'drive',undefined,-.282],[leave,'drive'],[go,'drive',undefined,0])
  r.move(N,[drive,'walk',[-1.174,.74]],[stop,'idle',[.268,.981],D],[hair,'listen',undefined,D,0,.079],
    [hand,'idle',[.461,1.179],D],[step,'walk',[.417,.939]],[ear,'listen',[.085,1.019],D],
    [order,'reach',undefined,chauffeur],[leave,'listen',undefined,D],[go,'walk'],[2943.95,'idle',[-3.589,.911],D])
  r.move(D,[drive,'sit'],[lean,'sit'],[hand,'sit'],[step,'sit',[.742,1.633],-2.447,.244],
    [2926.981,'walk',[.671,1.237],undefined,0],[ear,'listen',[.573,1.044],N,0,.142],
    [order,'listen',undefined,N],[leave,'listen',undefined,chauffeur],[2938.674,'listen',undefined,N],
    [go,'walk'],[2943.95,'idle',[-3.541,1.559],N])
  board(r,D,car,'roadster',1,drive,step)
  r.cue(D,(p,g,pose)=>{
    if(p<step) {g.rotation.y=-2.411;g.rotation.z=-.179*r.ease(p,stop,lean)}
    return pose
  })
  r.join(D,N,hand,2926.99,p=>[.634,1.199-.107*r.ease(p,step,2926.99),1.513-.372*r.ease(p,step,2926.99)])
  expression(r,D,'smile',p=>p>=lean&&p<ear?.697:undefined)
  r.say([call,D],[2926],[ear,D],[order,N],[leave,D],[go,N],[2943,D])
}

const tea:Direction=r=>{
  const [inDoor,knock,open,stalk,turn,shut,laugh,hello,join,mantel,lean,glance,tilt,catchIt,set,sit,apology,answer,
    years,rise,serve,shade,leave,stop]=r.script(
    [2945,'Nick and Daisy find the room empty.'],
    [2951,'Daisy turns toward the knock.'],
    [2951.334,'Nick opens the door to a very wet Gatsby.'],
    [2956,'Gatsby stalks past Nick, both hands buried in his pockets.'],
    [2956.387,'Pivot sharply into the living room.'],
    [2956.657,'Nick pulls the door shut on the rain.'],
    [2961.555,'A choking laugh breaks the silence.'],
    [2965,'Daisy forces herself to greet him.'],
    [2967.577,'Nick finally rejoins the pair.'],
    [2970,'Feign ease against the mantel while Daisy perches on the chair.'],
    [2970.377,'Rest the back of the head against the clock face.'],
    [2977.146,'Glance toward Nick; the laugh fails.'],
    [2977.339,'Pressure at the dial tips the clock onto two feet.'],
    [2977.559,'Spin round and arrest the fall with trembling fingertips.'],
    [2977.703,'Set it squarely back on the mantel.'],
    [2977.778,'Retreat to the sofa, chin propped rigidly on one hand.'],
    [2984,'Mutter an apology from the sofa.'],
    [2989,'Nick gestures feebly toward the rescued clock.'],
    [2997,'Answer without hesitation, then sit through the silence.'],
    [2999.355,'Nick gets them both on their feet.'],
    [2999.818,'The housekeeper interrupts with a laden tray.'],
    [3004.267,'Gatsby recedes into shadow, eyes moving between the speakers.'],
    [3004.771,'Nick makes his excuse and rises.'],
    [3011,'Gatsby abruptly intercepts him on the way to the kitchen.'])
  const handle=door(r,[knock,0],[open,.379],[2951.418,1.474],[shut,1.474],[2956.918,0])
  r.move(N,[inDoor,'walk',[-.254,1.244]],[2947,'idle',[-.331,.58],D],[knock,'run'],
    [open,'pull',[-.659,7.331],0],[2951.418,'listen',[-.741,7.012],G],
    [stalk,'listen',undefined,G],[shut,'pull',[-.328,6.407],0],[2956.918,'idle',[-.549,7.372],PI],
    [join,'walk'],[mantel,'listen',[.096,.832],G],[catchIt,'brace'],[sit,'idle',undefined,G],
    [apology,'listen',undefined,G],[answer,'reach',undefined,[0,-4.1]],[2991,'idle',undefined,D],
    [rise,'listen',undefined,G],[serve,'walk'],[shade,'sit',[-1.511,-1.769],.967],[leave,'walk',[-.789,-1.29]],
    [stop,'listen',[-.711,-2.154],G],[3015,'walk'],[3015.868,'idle',[-4.708,-1.81],G])
  r.reach(N,'right',open,2951.458,handle)
  r.reach(N,'right',shut,2956.918,handle)
  r.move(D,[inDoor,'walk',[.131,.319]],[knock,'idle',[.473,-.48],[0,7.731]],
    [stalk,'listen',undefined,G],[laugh,'idle',undefined,G,0,-.046],[hello,'listen',undefined,G],
    [join,'walk'],[mantel,'sit',[1.391,.376],-2.416],[tilt,'sit',undefined,-2.717,0,-.042],
    [set,'sit',undefined,-2.442],[apology,'sit',undefined,-2.032],[years,'sit',undefined,-2.112,0,-.089],
    [rise,'walk',[.969,.051]],[serve,'listen',[.367,-.265],finn],
    [shade,'sit',[1.417,.395],-1.967],[leave,'sit',undefined,-2.343])
  r.move(G,[open,'idle',[.021,7.491],N],[stalk,'walk'],[turn,'walk',[.689,2.093]],
    [2956.523,'walk',[-.027,.844]],[shut,'idle',[-.346,-1.971],D],[laugh,'listen',undefined,D],
    [join,'walk'],[mantel,'idle',[-.049,-3.567],.238],[lean,'idle',[.038,-3.747],.137,0,-.172],
    [glance,'idle',undefined,.047,0,-.168],[tilt,'idle',undefined,.048,0,-.166],
    [2977.483,'idle',[.018,-3.466],2.876],[catchIt,'reach',[.03,-3.476],PI],
    [set,'reach'],[sit,'walk',[-.383,-3.088]],[2977.92,'walk',[-.636,-1.62]],
    [apology,'sit',[-1.123,-1.923],.987],[years,'sit',undefined,.934,0,.078],
    [rise,'walk',[-.694,-1.482]],[serve,'idle',[.071,-1.246],finn],
    [shade,'idle',[-2.641,-2.899],N],[3004.478,'idle',undefined,D],
    [leave,'walk'],[stop,'listen',[-1.632,-2.266],N],[3015,'run'],[3015.951,'idle',[-3.896,-1.803],N])
  r.show(G,2951.418)
  for(const k of [-1,1])r.reach(G,k<0?'right':'left',open,2977.428,()=>r.local(G,k*.173,.858,.069))
  const wet=ball(r.s.live,metal(0x758593),.571,.003,.386,.05,.019,7.478)
  r.frame(p=>{wet.visible=p>=open})
  const clock=r.object('Ormolu and malachite mantel clock')
  r.before(p=>{
    const fall=r.ease(p,tilt,catchIt)*(1-r.ease(p,catchIt,set))
    clock.rotation.set(.269*fall,0,-.558*fall)
    clock.position.set(.027*fall,1.29+.094*fall,-4.119+.081*fall)
  })
  for(const k of [-1,1])r.reach(G,k<0?'right':'left',2977.506,2977.764,()=>{
    const v=clock.localToWorld(new Vector3(-k*.118,.144,.052))
    return [v.x+.004*sin(r.articulation*27),v.y,v.z]
  })
  r.reach(G,'right',apology,rise,()=>r.local(G,-.038,1.096,.173))
  const tray=prop(r,'Tea and lemon cakes')
  column(tray,metal(),.327,.024,0,.015,0)
  for(const k of [-1,1]) {
    column(tray,0xf5f2ef,.061,.083,k*.111,.067,0)
    for(let i=0;i<3;i++)column(tray,0xdead42,.039,.048,k*.104*(i-1),.052,k*.152)
  }
  r.move(finn,[inDoor,'idle'],[rise,'walk',[-5.657,-1.786]],[serve,'walk',[-3.487,-.271]],
    [3004,'idle',[-2.079,.481],[-1.17,-.354]],[shade,'walk'],[leave,'idle',[-4.479,-1.248],PI])
  r.reach(finn,'right',rise,shade,()=>r.local(finn,-.077,1.061,.357))
  hold(r,tray,finn,rise,shade)
  r.say([2947,N],[2949,D],[knock],[laugh,G],[hello,D],[2967],[2977,G],[glance],[apology,G],[2986],
    [answer,N],[2991],[2994,D],[years,G],[2999],[rise,N],[serve],[shade,D],[3004.518,N],[leave],[stop,G],[3013,N],[3015,G])
  r.s.follow(open,'The visitor',r.object(N))
  r.s.follow(tilt,'The slipping clock',clock,.548)
  r.s.follow(sit,G,r.object(G),1.5)
  r.s.follow(serve,'The tea tray',tray,.276)
  r.s.follow(shade,D,r.object(D),1.513)
}

const kitchen:Direction=r=>{
  const [inDoor,close,whisper,shake,answer,start,lower,warn,stop,open,returning]=r.script(
    [3017,'Gatsby rushes after Nick into the kitchen.'],
    [3017.331,'Pull the door shut behind them.'],
    [3017.701,'Huddle close to whisper.'],
    [3022,'Shake his head emphatically over the supposed mistake.'],
    [3025,'Nick holds out a steadying hand.'],
    [3028,'Gatsby recoils at the idea of Daisy’s embarrassment.'],
    [3032,'Put a finger to the lips.'],
    [3034,'Nick breaks in and points to Daisy waiting alone.'],
    [3037,'A raised hand stops him.'],
    [3037.616,'Ease the door cautiously open again.'],
    [3037.79,'Slip back to the lonely figure in the next room.'])
  const handle=door(r,[inDoor,1.461],[close,1.461],[3017.554,0],[open,0],[returning,1.46])
  r.move(N,[inDoor,'walk',[-.086,1.476]],[close,'idle',[-.611,3.632],G],
    [whisper,'listen',undefined,G],[answer,'listen',[-.498,3.834],G],[warn,'reach',undefined,[6.01,6.411]],
    [stop,'listen',undefined,G],[returning,'idle',undefined,G])
  r.move(G,[inDoor,'run',[.834,2.262]],[close,'pull',[-.072,6.329],0],[3017.554,'walk',[-.557,7.375]],
    [whisper,'listen',[.066,4.366],N,0,.144],[shake,'listen'],[start,'idle',[.346,4.483],N,0,-.092],
    [lower,'idle',[.281,4.428],N],[stop,'reach'],[3037.28,'walk'],[open,'pull',[-.492,7.29],0],
    [returning,'walk'],[3037.965,'idle',[2.314,6.47],half])
  r.reach(G,'right',close,3017.559,handle)
  r.reach(G,'right',open,returning,handle)
  r.reach(G,'right',lower,warn,()=>r.local(G,-.02,1.512,.179))
  r.reach(G,'right',stop,3037.251,()=>r.local(G,-.167,1.442,.436))
  r.frame(p=>{if(p>=shake&&p<answer)r.part(G,'head').rotation.y+=.271*sin(.158*r.since(shake))})
  r.move(D,[inDoor,'sit'],[warn,'sit',undefined,-half,0,.152],[returning,'sit',undefined,-.823])
  r.say([whisper,G],[3020,N],[shake,G],[answer,N],[start,G],[3030,N],[lower,G],[warn,N],[stop])
  r.s.view(-2.086,1.694,.532,2.151,1.321)
}

const garden:Direction=r=>{
  const man='The grocer’s man', maid='A maid at the upper windows'
  const [out,run,mud,watch,story,light,car,windows,bay,back,silence]=r.script(
    [3041,'Slip behind the bungalow.'],
    [3041.086,'Break into a run for the knotted oak.'],
    [3041.207,'Jump a muddy patch; shake the water from the shoes.'],
    [3041.347,'Take shelter and stare across at the great house.'],
    [3041.751,'In memory a funeral wreath darkens the brewer’s doorway.'],
    [3057,'The sun breaks through after the long wait.'],
    [3057.074,'The grocer rounds the drive with the provisions.'],
    [3057.311,'A maid crosses from one upstairs window to the next.'],
    [3057.464,'Lean out of the great central bay.'],
    [3057.591,'Nick starts back toward the cottage.'],
    [3057.87,'Stop and listen for the voices that have fallen silent.'])
  r.move(N,[out,'walk',[-3.714,-2.856]],[run,'run',[-3.936,-4.223]],
    [3041.17,'jump',[-4.551,-5.036],-2.311,.188],[mud,'brace',[-5.033,-5.733],1.348,0],
    [watch,'idle',[-5.942,-6.523],[12,3]],[story,'idle',undefined,[13,3],0,-.092],
    [light,'listen',undefined,[8,1]],[windows,'idle',undefined,[13.14,3.41],0,-.183],
    [back,'walk'],[silence,'listen',[-3.891,-.623],[-6.74,1.067]])
  const puddle=ball(r.s.live,metal(0x705b43),.658,.008,.531,-4.513,.013,-5.271)
  const patch=r.s.lightAt(-3.682,4.321,-4.721,0xffe3a9,0,8)
  const wreath=prop(r,'The brewer’s mourning wreath',12.698,1.722,3.622)
  for(let i=0;i<31;i++)ball(wreath,0x1e2722,.089,.11,.11,0,.399*sin(i*.203),.399*cos(i*.203))
  r.frame(p=>{
    patch.intensity=11*r.ease(p,light,car)
    puddle.scale.y=.008+.032*r.arc(p,3041.17,3041.228)
    wreath.visible=p>=story&&p<light
  })
  const van=chassis(r,'ford',14.526,23.065,false)
  // This parked Ford is an oblique outlying placement; use the same
  // driver for the delivery run in front of the house.
  const delivery=drive(r,'ford',6.286,13.966,PI)
  for(let i=0;i<3;i++)box(delivery,0xa67543,.42,.299,.392,.426*(i-1),1.308,-1.219)
  r.path(delivery,[car,7.902,15.615,0,PI],[3057.205,7.883,5.118,0,2.894],[windows,9.174,2.492,0,half])
  r.before(p=>{delivery.visible=p>=car})
  r.move(man,[out,'idle',[17.049,23.917],[van.position.x,van.position.z]],[car,'drive'],[windows,'walk',[8.769,3.878],undefined,0],[back,'idle',[10.562,3.489],1.186])
  board(r,man,delivery,'ford',0,car,windows)
  actor(r.s,'lady',12.652,3.7,-half,'idle',{name:maid,color:navy,y:4.716})
  r.move(maid,[windows,'reach',[11.974,.333],-half,4.714],[3057.377,'walk'],
    [bay,'listen',[12.423,3.546],-half,4.714,.261],[back,'idle',undefined,-half,4.714])
  r.show(maid,windows,back)
  r.s.follow(car,'The grocer’s delivery',delivery,1.944)
  r.s.follow(windows,maid,r.object(maid))
  r.s.follow(back,N,r.object(N))
}

const reunion:Direction=r=>{
  const [enter,sofa,tears,leap,mirror,glow,greet,sun,ask,stairs,wait,challenge,correct,returning,point]=r.script(
    [3067,'Nick clatters in, trying to make himself heard.'],
    [3067.213,'At opposite ends of the sofa Daisy and Gatsby study one another.'],
    [3067.381,'Daisy finally notices Nick through her tears.'],
    [3067.544,'Jump off the sofa.'],
    [3067.641,'Hurry to the mantel mirror with a handkerchief.'],
    [3067.798,'Gatsby’s face opens into a delighted smile.'],
    [3078,'Almost shake hands with Nick.'],
    [3083.409,'Turn toward the sunlight and share the news with Daisy.'],
    [3091,'Invite both across the lawn.'],
    [3098,'Daisy goes to wash her face.'],
    [3101,'The two men wait at the door while Gatsby admires the frontage.'],
    [3109,'Nick challenges the claim about the money.'],
    [3114.574,'Gatsby bristles, catches himself and changes tack.'],
    [3123,'Daisy returns; the men turn to admit her between them.'],
    [3126,'She points toward the huge house.'])
  r.move(G,[enter,'sit',[-1.296,-1.903],-1.136],[sofa,'sit',undefined,-1.177],
    [leap,'sit',undefined,-1.249],[glow,'sit',undefined,.616],[greet,'walk',[-.942,-1.332]],
    [3081,'idle',[-.017,-.671],N],[sun,'listen',undefined,D],[ask,'listen'],
    [stairs,'walk'],[wait,'idle',[.879,5.089],1.347],[challenge,'listen',undefined,N],
    [correct,'idle',undefined,N,0,.143],[3118,'listen'],[returning,'idle',undefined,D],[point,'idle',undefined,1.414])
  r.move(D,[enter,'sit',[-2.991,-1.169],1.888],[tears,'sit',undefined,1.416,0,.093],
    [leap,'jump',[-3.179,-.789],-.793,.151],[3067.587,'jump',[-3.541,-1.019],-2.742,.286],
    [3067.61,'run',[-3.666,-1.836],undefined,0],[mirror,'idle',[-.534,-3.38],PI],
    [sun,'listen',undefined,G],[stairs,'walk'],[3098.717,'idle',[-5.372,-1.821],-half],
    [returning,'walk',[-4.372,6.381]],[point,'reach',[-.181,4.111],1.509],[3128,'listen',undefined,G])
  r.hide(D,3098.717,returning)
  r.move(N,[enter,'walk',[-4.962,-1.589]],[sofa,'walk',[-3.547,-.426]],[tears,'idle',[-2.764,.368],D],
    [mirror,'walk'],[greet,'listen',[-.386,.459],G],[sun,'idle',undefined,D],[ask,'listen',undefined,G],
    [stairs,'walk'],[wait,'idle',[-.661,5.012],G],[correct,'idle',undefined,G,0,-.053],[returning,'listen',undefined,D])
  const hanky=box(r.s.live,0xfff9e4,.144,.113,.029,0,0,0)
  hold(r,hanky,D,leap,stairs)
  r.reach(D,'right',mirror,sun,()=>r.local(D,-.044+.045*sin(r.articulation*4),1.503,.134))
  r.reach(G,'right',3078.638,3081,()=>r.local(G,-.193,1.144,.386))
  expression(r,G,'smile',p=>p>=glow&&p<challenge?.653:undefined)
  expression(r,D,'grief',p=>p<mirror?.509:undefined)
  r.say([greet,G],[3081,N],[3083,G],[3088,D],[ask,G],[3094,N],[3096,G],[stairs],[wait,G],[3104,N],[3106,G],
    [challenge,N],[3111,G],[3114,N],[correct,G],[returning],[point,D],[3128,G],[3130,D],[3132,G])
  r.s.follow(leap,D,r.object(D))
  r.s.follow(greet,G,r.object(G))
  r.s.follow(3098.717,N,r.object(N))
  r.s.follow(wait,G,r.object(G))
}

const tour:Direction=r=>{
  const [road,gate,tower,bloom,foot,steps,quiet]=r.script(
    [3135,'Turn away from the shore and take the long road.'],
    [3135.157,'Gatsby leads the way through the postern.'],
    [3135.208,'Daisy slows to look up at the towers.'],
    [3135.408,'Bend close to the flowers on the west side.'],
    [3135.616,'Rejoin the others at the foot of the flight.'],
    [3135.74,'Climb the marble steps in single file.'],
    [3135.794,'Pause on the bare landing to listen for the missing party.'])
  r.move(D,[road,'walk',[.126,2.517]],[gate,'walk',[.117,1.73]],
    [tower,'idle',[.068,.911],[4,-6],0,-.211],[bloom,'walk'],[3135.529,'idle',[-2.614,-1.859],[-3.24,-2.43],0,.169],
    [foot,'walk'],[steps,'walk',[-.531,-2.783],undefined,.12],[quiet,'idle',[-.51,-3.748],PI,.36])
  r.move(G,[road,'walk',[.978,1.814]],[gate,'reach',[1.07,.416],[-1,-2]],
    [tower,'listen',undefined,D],[bloom,'walk'],[foot,'idle',[.536,-2.776],D,.12],
    [steps,'walk'],[quiet,'idle',[.513,-3.881],D,.36])
  r.move(N,[road,'walk',[-.821,3.289]],[gate,'walk',[-.776,2.28]],[bloom,'idle',[-1.212,.558],D],
    [foot,'walk'],[steps,'walk',[-.024,-1.632]],[quiet,'idle',[.023,-2.854],G,.12])
  r.say([tower,D],[foot])
}

const gallery:Direction=r=>{
  const man='Klipspringer doing his exercises'
  const [enter,look,shut,up,exercise,drink,admire,stumble,catchStep]=r.script(
    [3144,'Conduct the visitors from the bar across the state rooms.'],
    [3144.247,'Nick peers over the back of a sofa.'],
    [3144.635,'Gatsby pulls the library door closed behind them.'],
    [3151,'Cross into the silk-hung rooms.'],
    [3151.375,'Catch the boarder on the floor in the middle of a bend.'],
    [3151.759,'Gatsby pours green cordial and the three settle together.'],
    [3161.286,'His eyes leave Daisy only long enough to survey his possessions.'],
    [3161.884,'Looking back at her, miss a step.'],
    [3161.959,'Catch himself and steady the others.'])
  const handle=door(r,[enter,1.341],[shut,1.341],[3144.765,0])
  r.move(G,[enter,'walk',[.137,-1.194]],[look,'walk',[.124,2.743]],[shut,'pull',[-.653,6.177],0],
    [3144.763,'walk',[-.774,7.233]],[up,'walk',[-5.228,6.381]],[exercise,'listen',[-9.987,-.872],man],
    [3151.572,'walk',[-9.979,6.212]],[drink,'reach',[-2.981,-.391],-half],
    [3151.944,'sit',[1.586,-1.916],D],[admire,'sit',undefined,-.753],[3161.609,'walk',[1.138,-1.317]],
    [stumble,'brace',[.589,-.516],-.972,.121,.323,.292],[catchStep,'brace',[.069,-.096],D,0,.147,-.076])
  r.move(D,[enter,'walk',[-1.028,-.944]],[look,'walk',[-.676,1.83]],[shut,'listen',[-1.616,5.929],G],
    [up,'walk',[-5.542,6.604]],[exercise,'listen',[-10.663,-.844],man],
    [3151.598,'walk',[-10.726,6.374]],[drink,'walk',[.911,1.161]],
    [3151.938,'sit',[2.408,-1.687],-.866],[admire,'sit',undefined,-.638],
    [stumble,'walk',[1.796,-.742]],[catchStep,'reach',[1.134,-.13],G])
  r.move(N,[enter,'walk',[1.411,.291]],[look,'idle',[.284,-.923],[2.414,-2.042],0,.123],
    [shut,'walk',[-.918,3.981]],[up,'walk',[-5.047,6.368]],[exercise,'idle',[-9.421,.177],man],
    [3151.577,'walk',[-9.132,6.322]],[drink,'walk',[-1.842,.427]],
    [3151.972,'sit',[.956,-2.101],.917],[admire,'sit'],[stumble,'walk',[.042,-1.084]],
    [catchStep,'reach',[-.648,-.376],G])
  r.reach(G,'right',shut,3144.76,handle)
  r.move(man,[enter,'kneel'],[exercise,'kneel',undefined,half,0,.241,.154],[3151.47,'kneel',undefined,half,0,-.143,-.206],[drink,'idle'])
  for(const id of [N,D,G]) {
    const glass=coupe(r.s.live)
    column(glass,0x839d32,.034,.019,0,.047,0)
    hold(r,glass,id,3151.913,3161.611)
    r.reach(id,'right',3151.953,3161.61,p=>r.local(id,-.144,.819+.229*r.arc(p,3151.978,admire),.245))
  }
  r.s.follow(shut,G,r.object(G))
  r.s.follow(exercise,man,r.object(man),1.43)
  r.s.follow(drink,G,r.object(G))
  r.s.follow(stumble,G,r.object(G))
}

const shirts:Direction=r=>{
  const guest='Ewing Klipspringer'
  const [gold,brush,laugh,fall,doors,choose,pile,throwOne,more,weeping,mist,row,arm,picture,ask,photo,clippings,
    ring,answer,end,cloud,leave,call,play,switchOn]=r.script(
    [3168,'Daisy crosses the bedroom to the dull-gold dressing set.'],
    [3168.487,'Pick up the brush and smooth back her hair.'],
    [3168.778,'Gatsby sits and shades his eyes to laugh.'],
    [3176.69,'The laughter runs down.'],
    [3183,'Stand up and pull the paired patent doors wide.'],
    [3187,'Measure off the English shirts with both hands.'],
    [3190,'Lift the first stack from the cabinet.'],
    [3190.102,'Send the first folded shirt spinning toward the table.'],
    [3190.423,'Bring a second pile and build the soft mound higher.'],
    [3190.815,'Daisy bends her face into the silk and sobs.'],
    [3205.373,'See the renewed rain and give up the outdoor tour.'],
    [3205.708,'Stand in a row at the window.'],
    [3214,'Daisy suddenly links arms; Gatsby stays absorbed in the distance.'],
    [3222,'Nick wanders toward the portrait in the shadows.'],
    [3226,'Point up at Dan Cody.'],
    [3234,'Daisy bends over the smaller photograph of the young yachtsman.'],
    [3241,'Gatsby puts his clippings into her hands.'],
    [3244.646,'The telephone interrupts; look up together.'],
    [3244.881,'Gatsby takes the receiver.'],
    [3251,'Hang up sharply.'],
    [3253,'Daisy beckons him over to the opening in the clouds.'],
    [3262,'Nick tries to leave but is called back.'],
    [3268,'Gatsby goes out calling and returns with the boarder.'],
    [3279,'Cut across Klipspringer’s protest.'],
    [3284.494,'Throw the switch, then lead them downstairs.'])
  stand(r,'Table under the shirts',[-.391,.744,-.468],1.186,.861)
  const seat=put(r.s.live,chair(),1.347,0,.797,-1.274)
  r.block(seat,.524,.501)
  r.move(G,[gold,'listen',[1.423,-.891],D],[brush,'walk'],[laugh,'sit',[1.347,.797],1.86],
    [fall,'sit',undefined,1.623,0,.119],[doors,'walk',[1.824,.255]],
    [3183.146,'reach',[2.491,-3.063],PI],[3183.45,'reach',[3.981,-3.076],PI],
    [choose,'idle',[3.396,-3.04],PI],[pile,'walk'],[3190.071,'listen',[1.176,-.651],-half],
    [throwOne,'talk'],[more,'walk'],[3190.466,'reach',[1.292,-1.019],-half],
    [3190.49,'idle',[1.176,-.651],-half],[weeping,'listen',undefined,D],[mist,'walk'],
    [row,'idle',[-.181,-3.546],PI],[arm,'idle'],[picture,'listen',undefined,PI],
    [ask,'listen',undefined,N],[photo,'walk'],[clippings,'reach',[-3.995,-.131],D],
    [ring,'walk'],[answer,'phone',[-.428,-2.133],[-.757,-2.664]],[end,'idle'],
    [cloud,'walk'],[3255,'listen',[-.078,-3.366],D],[leave,'reach',undefined,N],
    [3265,'walk'],[call,'walk',[3.677,3.506]],[3268.266,'idle',[5.472,6.37],half],
    [3268.394,'walk'],[3274,'listen',[2.273,1.53],guest],[play,'listen'],[switchOn,'reach',[1.293,6.75],0])
  r.hide(G,3268.266,3268.394)
  r.move(D,[gold,'walk',[-.09,.817]],[3168.209,'walk',[2.477,-.029]],
    [brush,'idle',[4.512,-.261],half],[laugh,'listen',undefined,G],[fall,'walk'],
    [doors,'listen',[.164,.518],G],[pile,'idle',undefined,G],[more,'idle',[-.243,.359],G],
    [weeping,'kneel',[-.386,.237],PI,0,.323],[3199,'kneel',undefined,PI,0,.497],
    [mist,'walk',[-1.048,.117]],[row,'idle',[-.878,-3.539],PI],
    [arm,'idle',[-.676,-3.533],PI],[ask,'walk'],[photo,'idle',[-4.471,.779],-half,0,.163],
    [clippings,'listen',undefined,G],[ring,'walk'],[answer,'walk',[-3.966,-2.433]],
    [cloud,'reach',[-3.462,-3.628],G],[3255,'idle',undefined,PI],[leave,'listen',undefined,N],
    [call,'walk'],[3274,'listen',[.444,1.394],guest],[switchOn,'walk',[.02,4.396]])
  r.move(N,[gold,'idle',[-2.795,.637],D],[laugh,'listen',undefined,G],[pile,'walk'],
    [throwOne,'idle',[-1.448,.282],G],[weeping,'listen',undefined,D],[mist,'walk'],
    [row,'idle',[-3.529,-3.687],PI],[picture,'walk'],[ask,'reach',[-4.582,.264],-half,0,-.118],
    [photo,'walk'],[clippings,'listen',[-3.758,1.073],G],[ring,'idle',undefined,G],
    [cloud,'walk'],[leave,'walk',[-.21,2.377]],[3265,'idle',[-.493,3.883],G],[switchOn,'walk',[-.334,5.716]])
  r.move(guest,[call,'walk',[7.814,6.396]],[3268.395,'walk',[5.713,6.331]],
    [3274,'listen',[1.492,2.315],D],[play,'idle',undefined,G,0,.132],[switchOn,'walk',[1.237,4.124]])
  r.show(guest,3268.27)
  const comb=r.object('Daisy’s gold brush')
  r.reach(D,'right',brush,laugh,p=>r.local(D,-.164,1.568+.113*r.arc(p,brush,laugh),.142-.281*r.ease(p,brush,laugh)))
  r.frame(p=>{
    if(p>=brush&&p<laugh) {
      r.follow(comb,D);comb.rotateZ(-half)
    } else {
      comb.position.set(5.185,.905,-.193);comb.rotation.set(0,-half,0)
    }
  })
  r.reach(G,'right',laugh,fall,()=>r.local(G,-.048,1.203,.172))
  expression(r,G,'smile',p=>p>=laugh&&p<doors?.073+.623*(1-r.ease(p,3173,fall)):undefined)
  r.reach(G,'left',pile,weeping,[1.101,1.034,-.796])
  for(const at of shirtThrows) {
    r.reach(G,'right',at-.023,at+.022,p=>[1.09-.294*r.ease(p,at-.023,at),1.074+.217*r.ease(p,at-.023,at),-.489])
  }
  for(const k of [-1,1])r.reach(D,k<0?'right':'left',weeping,mist,[-.391+k*.168,.92,-.279])
  expression(r,D,'grief',p=>p>=weeping&&p<mist?.883:undefined)
  expression(r,D,'blink',p=>p>=weeping&&p<mist?.911:undefined)
  r.reach(D,'right',arm,picture,()=>r.local(G,.189,1.076,.119))
  const news=fold(r,'Clippings about Daisy',print.tribune,.275,.34)
  hold(r,news,D,clippings,ring)
  r.join(D,G,clippings,3244,[-4.213,1.186,.312])
  phone(r,[-.757,-2.664],[answer,end,G])
  const gleam=r.s.lightAt(-3.137,2.596,-4.132,0xffac7a,0,7)
  const switchPlate=box(r.s.live,metal(),.081,.143,.02,1.291,1.387,7.835)
  const lamp=r.s.lightAt(0,3.447,.124,0xffd88f,0,11)
  r.frame(p=>{
    gleam.intensity=11*r.ease(p,cloud,3255)
    lamp.intensity=24*r.ease(p,switchOn,3284.734)
    switchPlate.rotation.x=.126-.265*r.ease(p,switchOn,3284.621)
  })
  r.say([3173,G],[3176],[choose,G],[pile],[3199,D],[3205],[3210,G],[arm],[ask,N],[3228,G],[3230],[3232,G],
    [photo],[3238,D],[clippings,G],[3244],[3247,G],[end],[cloud,D],[3255],[3258,D],[leave,N],[3265,G],
    [3268.216],[3274,D],[3276,guest],[play,G],[3282,guest],[3284,G])
  r.s.follow(brush,'The gold brush',comb,.294)
  r.s.follow(laugh,G,r.object(G),1.497)
  r.s.follow(doors,G,r.object(G))
  r.s.follow(picture,N,r.object(N))
  r.s.follow(ring,G,r.object(G))
  r.s.follow(cloud,D,r.object(D))
  r.s.follow(3268.412,guest,r.object(guest))
}

const piano:Direction=r=>{
  const k='Klipspringer'
  const [lamp,match,sofa,turn,order,play,thunder,goodbye,doubt,take,voice,offer,look,out]=r.script(
    [3287,'Gatsby switches on the one lamp by the piano.'],
    [3287.275,'Steady a trembling match under Daisy’s cigarette.'],
    [3287.56,'Cross to the far couch and sit close together.'],
    [3292,'Finish the first piece and swivel around on the bench.'],
    [3298,'Gatsby checks the apology with a curt command.'],
    [3300,'Return both hands to the keys and sing.'],
    [3302,'Pause at the thunder rolling in from the Sound.'],
    [3311,'Nick approaches to say goodnight.'],
    [3311.161,'Gatsby’s smile falters as he watches Daisy.'],
    [3322,'Gatsby shifts towards Daisy and takes her hand.'],
    [3322.27,'Turn eagerly to the low voice in his ear.'],
    [3328,'Daisy looks up and offers Nick her free hand.'],
    [3328.348,'Look back at the visitor for a last moment.'],
    [3328.666,'Nick slips out alone.'])
  const practical=r.s.scene.getObjectByName('Lotus table lamp') as PointLight
  const flame=prop(r,'The trembling match')
  rod(flame,0x9c694a,.003,[0,0,0],[0,.059,.016])
  spark(flame,0,.066,.019,0xffb328,.136)
  const glow=r.s.lightAt(0,0,0,0xff9833,0,1.059)
  const paper=prop(r,'Daisy’s cigarette')
  rod(paper,0xfff4da,.004,[0,.007,.017],[0,.009,.097])
  r.move(G,[lamp,'reach',[-3.582,-1.886],[-3.686,-2.56]],[match,'idle',[-2.084,-1.924],D],
    [3287.461,'walk'],[sofa,'walk',[.146,-1.712]],[3287.728,'sit',[1.77,-1.85],-.499],
    [order,'sit',undefined,-.819],[goodbye,'sit',undefined,.678],[take,'sit',[1.876,-1.791],.837],
    [voice,'sit',undefined,1.02,0,.079],[look,'sit',undefined,.11],[out,'sit',undefined,.943])
  r.move(D,[lamp,'idle',[-1.326,-1.871],G],[match,'idle',[-1.303,-1.875],G,0,.046],
    [3287.424,'walk'],[sofa,'walk',[.873,-1.059]],[3287.728,'sit',[2.423,-1.671],-.711],
    [voice,'sit',[2.371,-1.706],-1.073,0,.106],[offer,'sit',undefined,N],[out,'sit',undefined,G])
  r.move(N,[lamp,'listen',[-.427,1.117],G],[sofa,'walk'],[turn,'idle',[-2.477,1.517],k],
    [order,'listen',undefined,G],[play,'idle',undefined,k],[goodbye,'walk'],
    [doubt,'idle',[1.693,-.531],G],[offer,'listen',[2.361,-.688],D],[out,'walk'],
    [3328.976,'idle',[.135,6.812],0])
  r.hide(N,3328.976)
  const yaw=r.object(k).rotation.y
  r.move(k,[lamp,'piano'],[turn,'sit',undefined,1.648],[order,'sit',undefined,1.718],[play,'piano',undefined,yaw],
    [thunder,'sit'],[3302.363,'piano'])
  r.reach(G,'right',lamp,3287.167,[-3.711,1.111,-2.328])
  r.reach(G,'right',match,3287.413,()=>[-1.581+.009*sin(r.articulation*25),1.369,-1.942])
  r.reach(D,'right',match,3287.413,[-1.511,1.427,-1.907])
  hold(r,flame,G,match,3287.413)
  hold(r,paper,D,match,take)
  r.frame(p=>{
    practical.intensity=.38+5.02*r.ease(p,lamp,3287.131)
    glow.position.copy(flame.position)
    glow.intensity=flame.visible?.21:0
  })
  r.join(G,D,take,r.end+1,[2.051,.816,-1.453],'left','right')
  r.join(D,N,3328.137,look,[2.359,1.049,-1.203],'left')
  expression(r,G,'smile',p=>p>=doubt&&p<take?-.091:p>=voice?.454:undefined)
  r.say([3295,k],[order,G],[play,k],[thunder],[3308,k],[goodbye],[voice,D],[offer])
  r.s.follow(match,'The match',flame,.246)
  r.s.follow(3287.413,D,r.object(D))
  r.s.follow(sofa,G,r.object(G),1.51)
  r.s.follow(turn,k,r.object(k),1.521)
}

export const book={invitation,preparations,arrival,tea,kitchen,garden,reunion,tour,gallery,shirts,piano}
