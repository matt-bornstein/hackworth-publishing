import { Vector3 } from 'three'
import { paint } from '../../furniture/finishes'
import { actor, coupe, ivory, navy } from '../acting'
import { craft, print } from '../interiors/studio'
import { box, column, group, metal, rod } from '../workshop'
import { animal } from './animals'
import { expression, fold, hold, phone, prop, release } from './props'
import { D, G, J, N, PI, T, arch, cos, half, sin, type Direction } from './score'
import { board, chassis, drive } from './travel'

const father='Nick’s father', student='A college confidant', stranger='The stranger', butler='The butler'

const west:Direction=r=>{
  const [home,advice,silence,approach,sleep,leave,turn,exempt,hope,dust,clan,look,restless,permit,depart]=r.script(
    [65,'Turn from the packed trunk to hear the old man out.'],
    [68,'Father arrests the retort with an open hand.'],
    [72,'Let the hand fall; both men look down the path.'],
    [72.358,'A fellow undergraduate comes close for an unwelcome confidence.'],
    [72.52,'Nick drops his chin and shuts his eyes.'],
    [72.776,'The confidant gives up. Watch him go.'],
    [91.155,'Come back from the East; put the heels together at attention.'],
    [91.314,'Leave one figure standing apart on the lawn.'],
    [91.704,'Gatsby lifts both hands as if to touch the distant shore.'],
    [91.872,'Turn away from the shadow and retrace the path to the cases.'],
    [114,'Bring Father back beside the family trunk.'],
    [122.096,'Compare the hard face in the little portrait with Nick’s.'],
    [122.35,'Break ranks; pace out the first restless steps east.'],
    [122.861,'Father passes over the travelling money.'],
    [122.916,'Take the case by its handle and leave the trunk behind.'])
  actor(r.s,'guest',2,1,0,'listen',{name:student,color:navy})
  actor(r.s,'gatsby',1,-4,0,'idle',{color:ivory})
  r.say([advice,father],[silence],[72.429,student],[72.657])
  r.move(N,[home,'idle',[-.63,-.59],[-1.8,.12]],[65.35,'listen',undefined,father],
    [silence,'idle',undefined,[-.91,-9]],[approach,'listen',undefined,student],
    [sleep,'idle',undefined,-.6,0,.15],[leave,'listen',undefined,student],
    [91,'walk',[-.63,-.59]],[turn,'idle',[-.48,-2.7],-2.99],[exempt,'listen',undefined,G],
    [dust,'walk',[-.48,-2.7]],[clan,'listen',[-.977,-.391],father],[look,'idle',undefined,father,0,.086],
    [restless,'walk',[-.977,-.391]],[122.528,'idle',[1.88,.46],half],[122.74,'walk'],
    [permit,'listen',[-.98,-.36],father],[depart,'kneel',[-1.216,-.34],[-1.81,.01]],
    [122.948,'walk',[-1.216,-.34]],[122.999,'idle',[1.56,2.13],half])
  r.move(father,[home,'listen',[.96,-.32],N],[silence,'idle',undefined,[-1,-9]],
    [72.174,'walk'],[approach,'idle',[2.61,2.06],N],[clan,'listen',[.061,-.3],N],
    [122,'reach'],[122.202,'idle'],[permit,'talk'],[depart,'idle'])
  r.hide(father,approach,clan)
  r.move(student,[approach,'walk',[3.22,1.84]],[72.429,'listen',[.36,-.37],N],
    [72.657,'walk'],[leave,'idle',[3.82,1.74]])
  r.show(student,approach,leave)
  r.move(G,[exempt,'walk',[2.6,-2.73]],[91.472,'idle',[1.34,-5.4],[-3.5,-71]],
    [hope,'yearn'],[dust,'idle'])
  r.show(G,exempt,dust)
  expression(r,N,'blink',p=>p>=sleep&&p<72.626?1:undefined)
  const portrait=fold(r,'The family portrait',print.cody)
  hold(r,portrait,father,122,122.202)
  const note=fold(r,'One year’s allowance',print.bonds,.154,.072)
  r.join(N,father,permit,depart,[-.443,1.121,-.3])
  hold(r,note,father,122.792,depart)
  const trunk=r.s.fixed.getObjectsByProperty('name','Trunk').find(t=>t.position.x===-1.857)!
  const bag=trunk.getObjectByName('Case')!, hat=trunk.getObjectByName('Boater')!
  const rest=bag.getWorldPosition(new Vector3()), angle=bag.getWorldQuaternion(bag.quaternion.clone())
  r.s.live.attach(bag);r.s.live.attach(hat)
  r.frame(p=>{
    bag.position.copy(rest);bag.quaternion.copy(angle)
    hat.position.y=.766-.195*r.ease(p,depart,122.96)
    if(p>=122.939) {
      r.follow(bag,N)
      bag.rotateY(half);bag.rotateX(-half)
      bag.position.y-=.247
    }
  })
  r.s.follow(exempt,'Gatsby across the lawn',r.object(G))
  r.s.follow(dust,N,r.object(N))
}

const cottage:Direction=r=>{
  const [rent,leave,escape,road,question,point,walk,books,island,tower,cross,driveOff]=r.script(
    [137,'The two prospective tenants measure the cottage frontage together.'],
    [137.548,'Send the other man off with his Washington orders.'],
    [137.705,'Nick bends to the dog; it bolts out of reach.'],
    [148,'A stranger stops the solitary walker on the drive.'],
    [151,'The newcomer opens both hands, at a loss.'],
    [153,'Nick points him along the path toward the village.'],
    [153.12,'Lengthen the homeward stride as the stranger takes the turning.'],
    [161.155,'Carry the red investment books back to the porch.'],
    [174.257,'Trace the two headlands from the path to the pier.'],
    [188.354,'Turn right to take in the tower, then left to the little house.'],
    [204,'Leave the bank, come round to the waiting Dodge.'],
    [204.427,'Take the wheel and drive round the pavilion toward East Egg.'])
  const clerk='Nick’s colleague'
  actor(r.s,'guest',0,0,0,'listen',{name:clerk,color:'#746453',prop:'letter'})
  r.move(clerk,[rent,'walk',[-3.418,1.4]],[137.29,'talk',[-2.39,1.47],N],
    [leave,'walk'],[137.7,'idle',[2.1,2.56]])
  r.hide(clerk,137.7)
  r.move(N,[rent,'walk',[-3.966,2.32]],[137.29,'listen',[-2.616,2.641],clerk],
    [leave,'idle'],[escape,'kneel',[-2.614,2.527],.91],[137.788,'reach',[-2.24,2.78],1.23],
    [137.844,'walk'],[road,'idle',[-1.3,2.083],-1.885],[question,'listen',undefined,stranger],
    [point,'reach',undefined,[6,5]],[walk,'walk'],[157,'idle',[-4.091,1.434],[-3,-6]],
    [books,'walk',[-2.08,2.221]],[161.344,'idle',[-4.93,1.127],-half,.134],
    [161.726,'walk'],[174,'walk',[-1.113,.554],undefined,0],[island,'idle',[-.68,-7.52],PI],
    [174.693,'reach',undefined,[-6,-18]],[188,'idle',undefined,[3,-11]],
    [tower,'listen',undefined,[13,-1],0,-.07],[188.76,'idle',undefined,[-6,1]],
    [cross,'walk'],[204.278,'walk',[-1,.671]],[driveOff,'drive',[-1.302,6.618],1.48,.297])
  r.move(stranger,[road,'walk',[3.27,2.534]],[148.81,'reach',[.078,2.196],N],
    [question,'listen'],[walk,'walk'],[157.582,'idle',[7.2,2.31]])
  r.show(stranger,road,157.582)
  r.say([question,stranger],[point,N],[walk])
  const dog=animal(r,'dog')
  r.path(dog.body,[137.641,-3.43,3.08,0,1.86],[escape,-2.12,2.932,0,1.26],
    [137.824,4.35,4.991],[137.96,11.92,2.369,0,1.89])
  r.frame(p=>{
    dog.body.visible=p>=137.641&&p<137.96
    dog.animate(dog.body.position.x+3.43,-.66*(1-r.ease(p,escape,137.77)),0,.83*sin(r.since(escape)))
  })
  r.reach(N,'right',escape,137.755,[-2.19,.497,2.916])
  const stack=prop(r,'Red and gold bond primers')
  for(let i=0;i<4;i++) {
    box(stack,0x962d27,.236,.049,.159,0,.054*i,0)
    box(stack,0xe1c987,.232,.036,.151,0,.054*i,.006)
    for(const k of [-1,1])box(stack,metal(),.014,.041,.004,.076*k,.054*i,-.08)
  }
  hold(r,stack,N,books,161.344)
  r.reach(N,'right',books,161.344,()=>r.local(N,-.134,1.154,.333))
  r.reach(N,'left',books,161.344,()=>r.local(N,.097,1.214,.341))
  const car=chassis(r,'ford',-1.32,6.89)
  board(r,N,car,'ford',0,driveOff)
  r.path(car,[driveOff,-1.32,6.89],[204.614,.73,6.981,0,1.68],[211.253,4.957,6.545,0,1.969],
    [211.649,7.865,4.993,0,1.688],[222.691,16.912,3.28,0,half])
  r.s.follow(walk,N,r.object(N))
  r.s.follow(driveOff,'Nick’s car',car,1.8)
}

const east:Direction=r=>{
  const [air,meet,lean,shoulder,boast,chat,place,catchArm,sweep,again,inside]=r.script(
    [230,'Nick comes up the porch; Tom keeps the entrance.'],
    [230.879,'Plant the riding boots wide and let Nick come to him.'],
    [242.348,'Tom bears down on the slighter man.'],
    [242.747,'Roll the near shoulder under the coat.'],
    [257,'A patronizing palm held just above Nick’s line of sight.'],
    [263,'Nick answers; Tom looks past him toward the gardens.'],
    [265,'Close in on the visitor’s right.'],
    [268,'Take his upper arm and pivot him to the water.'],
    [268.283,'Sweep the far hand from the sunken garden to the launch.'],
    [273,'Pull Nick smartly back the other way.'],
    [273.826,'Go through the porch together.'])
  r.move(N,[air,'walk',[-1.05,-3.662]],[meet,'listen',[-.77,-.84],T],
    [lean,'idle',[-.89,-.86],T,0,-.053],[chat,'listen',[-.674,-.819],T],
    [place,'idle',[-.415,-.637],T],[catchArm,'listen',[-.339,-.666],T],
    [sweep,'idle',[-.296,-.856],PI],[again,'listen',undefined,-2.92],
    [273.685,'walk',[-.36,-.711]],[inside,'walk',[-.383,.135]],[273.999,'idle',[-.463,2.392],0])
  r.move(T,[air,'idle',[.83,-.31],N],[meet,'listen'],[lean,'listen',[.591,-.447],N,0,.083],
    [shoulder,'reach',undefined,N,0,.051,-.034],[252,'idle'],[boast,'talk'],
    [chat,'idle',undefined,[-4,-7]],[place,'walk'],[catchArm,'reach',[.354,-.552],N],
    [sweep,'idle',[.426,-.603],PI],[268.83,'idle',undefined,2.46],[again,'talk',undefined,N],
    [inside,'walk',[.433,.167]],[273.999,'idle',[.467,2.531],0])
  r.reach(T,'left',catchArm,inside,p=>r.local(N,-.182,1.285,.031+.067*r.arc(p,catchArm,again)))
  r.reach(T,'right',sweep,again,p=>{
    const u=r.ease(p,sweep,268.943)
    return r.local(T,-.54+.72*u,1.43+.1*sin(PI*u),.387+.12*sin(PI*u))
  })
  r.say([252,T],[257.41],[chat,N],[place,T],[catchArm],[again,T])
}

const parlor:Direction=r=>{
  const [entry,gust,slam,settle,balance,rise,laugh,grip,nod,ask,hover,touch,startle,stand,drinks,swallow,inspect,name]=r.script(
    [276,'Nick checks in the doorway as Tom heads for the far casements.'],
    [276.503,'Blow the embroidered sheers up over the rug.'],
    [285.69,'Tom snatches both rear handles and bangs the leaves together.'],
    [285.862,'Let the fabric and both white dresses settle on the divan.'],
    [296.253,'Jordan keeps her chin level, eyes only turning toward the visitor.'],
    [303,'Daisy leans as if to rise, then gives it up.'],
    [303.601,'Nick laughs and crosses to the near end of the couch.'],
    [310.265,'Hold his hand while drawing him down to hear Jordan’s name.'],
    [318,'A tiny nod nearly upsets Jordan’s imaginary balance.'],
    [325,'Daisy takes the conversation back from her silent friend.'],
    [344,'Turn Tom’s way, then catch Nick with a question about the baby.'],
    [355.61,'Tom comes to a halt with a possessive hand on Nick’s shoulder.'],
    [376.18,'Jordan’s outburst makes Nick recoil against that hand.'],
    [376.708,'Yawn, swing the knees off the couch and rise in one quick movement.'],
    [387,'Refuse the butler’s tray; Tom takes the nearest glass.'],
    [392.079,'Drain the cocktail in a single gulp.'],
    [395,'Jordan draws herself up to return Nick’s searching look.'],
    [408,'Her mention of Gatsby snaps Daisy round.'])
  r.move(N,[entry,'walk',[-.91,2.24]],[gust,'idle',[-1.478,.901],[3.43,8]],
    [285,'idle',undefined,J],[settle,'listen',undefined,D],[laugh,'walk'],
    [308,'walk',[1.353,.911]],[310,'listen',[1.24,-.636],D],[grip,'listen',undefined,D,0,.09],
    [nod,'listen',undefined,J],[ask,'listen',undefined,D],[355,'idle',[1.315,-.546],T],
    [touch,'listen',undefined,T],[368,'idle',undefined,T,0,-.049],[startle,'brace',[1.327,-.647],J],
    [stand,'listen',[1.377,-.612],J],[swallow,'idle',undefined,T],[inspect,'listen',undefined,J])
  r.move(D,[entry,'sit',[.615,-1.296],.31,.045],[slam,'sit'],[296,'sit',undefined,.23,0],
    [rise,'sit',undefined,N],[303.478,'sit',undefined,.87,.079,.18],
    [laugh,'sit',undefined,.77,0,-.036],[grip,'sit',undefined,.806,0,.055],
    [nod,'sit',undefined,-.571],[ask,'sit',undefined,.716],[hover,'sit',undefined,.842],
    [355,'sit',undefined,N],[stand,'sit',undefined,-.642],[name,'sit',undefined,-.71],[410,'sit',undefined,-.926,0,.138])
  r.move(J,[entry,'sit',[-.679,-1.29],-.18,.036,-.09],[slam,'sit'],[balance,'sit',undefined,-.048,0,-.096],
    [nod,'sit'],[318.19,'sit',undefined,.174,0,.017],[318.31,'sit',undefined,.179,0,-.12],
    [376,'sit',undefined,.381],[stand,'sit',[-.711,-1.081],-.74,0,.141],
    [376.845,'walk',[-.924,-.803]],[381,'idle',[-1.455,-.366],N],
    [drinks,'listen',undefined,butler],[inspect,'listen',undefined,N,0,-.075],[name,'listen',undefined,N])
  r.move(T,[entry,'walk',[1.55,1.42]],[gust,'idle',[3.424,7.352],[3.43,8.4]],
    [slam,'reach'],[settle,'walk'],[296,'walk',[1.88,3.738]],[balance,'idle',[2.618,1.495],J],
    [ask,'walk'],[325.701,'listen',[2.811,-.86],D],[hover,'walk'],[355,'listen',[2.078,-.243],N],
    [touch,'listen',[1.981,-.243],N],[372.47,'idle',undefined,D],[372.732,'listen',undefined,N],
    [stand,'walk'],[387,'idle',[1.477,1.355],butler],[390,'listen',undefined,J],
    [swallow,'drink'],[392.489,'talk'],[inspect,'listen',undefined,J])
  for(const k of [-1,1]) {
    const hinge=r.object(k<0?'Right French window':'Left French window')
    r.before(p=>{hinge.rotation.y=PI-k*1.15*(1-r.ease(p,slam,285.791))})
    r.reach(T,k<0?'left':'right',slam,285.819,p=>[3.43-k*(.372-.274*r.ease(p,slam,285.791)),1.208,7.949])
  }
  r.join(N,D,grip,310.759,[.924,1.08,-.871],'right','left')
  r.reach(T,'right',touch,startle,()=>r.local(N,.162,1.433,.025))
  expression(r,D,'smile',p=>p>=laugh&&p<310?.68:undefined)
  const tray=prop(r,'A tray of four cocktails')
  column(tray,metal(),.32,.022,0,.026,0)
  const drink=coupe(r.s.live)
  for(const [x,z] of [[-.129,-.12],[-.129,.12],[.129,-.12]]) coupe(tray,x,.114,z)
  r.move(butler,[381,'walk',[4.87,-2.163]],[384,'walk',[2.448,.399]],[384.716,'walk',[1.356,1.84]],
    [drinks,'idle',[-.712,1.211],J],[387.715,'walk'],[390,'idle',[.714,1.632],T],
    [392.63,'walk'],[395.467,'walk',[2.477,1.398]],[403,'idle',[4.918,-2.289]])
  r.show(butler,381,403)
  r.reach(butler,'right',381,403,()=>r.local(butler,-.064,1.116,.407))
  r.frame(p=>{
    tray.visible=p>=381&&p<403
    r.follow(tray,butler)
    drink.visible=p>=381
    if(p<390) {
      drink.position.copy(tray.localToWorld(new Vector3(.129,.114,.12)))
      drink.quaternion.identity()
    } else r.follow(drink,T)
  })
  r.say([308,D],[310.674],[ask,D],[335,N],[338,D],[340,N],[344,D],[347,N],[349,D],[351,N],[353,D],
    [355],[358,T],[360,N],[362,T],[364,N],[366,T],[368],[370,N],[372,T],[376,J],[376.318],
    [381,J],[384,D],[drinks,J],[390],[392,T],[swallow],[392.489,T],[inspect],[403,J],[406,N],[name,J],[410,D])
  r.s.follow(gust,'The French windows',r.object('Right French window'),1.511)
  r.s.follow(slam,T,r.object(T))
  r.s.follow(balance,J,r.object(J),1.441)
  r.s.follow(stand,J,r.object(J))
  r.s.follow(swallow,T,r.object(T))
}

const supper:Direction=r=>{
  const [urge,women,wicks,sit,bruise,show,object,claret,outburst,shift,ring,whisper,back,push,rush,drop,
    eavesdrop,secret,returning,search,second,relight]=r.script(
    [412,'Tom hooks Nick by the elbow and marches him onto the porch.'],
    [416,'The women go ahead on opposite sides of the dinner table.'],
    [421.115,'Daisy snaps out four flames in succession.'],
    [427,'Jordan yawns and sinks slowly onto her chair.'],
    [433,'Daisy holds her little finger up to the fading light.'],
    [438,'The other three bend toward the same bruised knuckle.'],
    [444,'Tom pushes back against the word; Daisy repeats it.'],
    [460,'Nick lifts his second claret as he tries to change the subject.'],
    [467,'Tom lunges forward across his plate to interrupt.'],
    [489.63,'Shift heavily in the chair and count the diners with a finger.'],
    [498.466,'First ring. The butler leaves the porch for the telephone.'],
    [498.824,'Daisy leans toward Nick and whispers about the absent servant.'],
    [525,'The butler returns and bends to Tom’s ear.'],
    [525.33,'Tom shoves his chair back, clears it and strides to the stand.'],
    [530,'Daisy makes a sudden show of affection for her cousin.'],
    [534.705,'Throw the napkin down, stand abruptly and follow Tom.'],
    [540,'Jordan straightens, signals silence, then inclines toward the voices.'],
    [558,'Turn away from the phone just long enough to let Nick in on the secret.'],
    [567,'Leather boots and silk hurry back round the table.'],
    [573,'Daisy sits, looking from Jordan to Nick.'],
    [582,'A second ring; Daisy shakes her head and Tom stays put.'],
    [582.322,'Relight the four wicks one by one. No one quite meets another eye.'])
  const chair=release(r,r.s.fixed.getObjectByName('tom’s dining chair') as ReturnType<typeof group>,-1.93,0)
  r.path(chair,[push,-1.93,0],[525.448,-2.458,0],[567.596,-2.458,0],[571,-1.93,0])
  r.move(T,[urge,'walk',[.198,2.349]],[women,'walk',[-1.952,1.151]],
    [416.7,'idle',[-2.134,.61],D],[sit,'sit',[-1.93,0],half],[show,'sit',undefined,1.939,0,.144],
    [object,'sit',undefined,1.833,0,-.046],[claret,'sit',undefined,half],[outburst,'sit',undefined,half,0,.149],
    [477,'sit',undefined,1.911],[shift,'sit',[-1.968,-.042],1.74,0,-.07,-.07],
    [492,'sit',[-1.93,0],half],[back,'sit',undefined,1.9],[push,'sit',undefined,half],
    [525.448,'walk',[-2.206,.05]],[525.655,'walk',[-2.391,.89]],
    [525.91,'phone',[-2.952,1.657],[-3.5,1.92]],[drop,'phone'],[540,'listen',undefined,D],
    [returning,'walk'],[567.457,'walk',[-2.117,.716]],[567.723,'sit',[-2.276,.071],half],
    [571,'sit',[-1.93,0],D],[579,'sit',undefined,N],[second,'sit',undefined,[-3.5,1.92]],
    [582.17,'sit',undefined,D],[582.507,'sit',undefined,1.444,0,.129])
  r.move(N,[urge,'walk',[.783,2.478]],[women,'walk',[.428,1.359]],[416.776,'walk',[1.921,1.236]],
    [sit,'sit',[1.93,0],-half],[show,'sit',undefined,-2.07,0,.142],[object,'sit',undefined,-half],
    [whisper,'sit',undefined,-2.026,0,.138],[back,'sit',undefined,-half],
    [rush,'sit',undefined,-2.018],[eavesdrop,'sit',undefined,J],[secret,'sit',undefined,J,0,-.052],
    [returning,'sit',undefined,-1.819],[second,'sit',undefined,[-3.5,1.92]],[relight,'sit',undefined,-half,0,.149])
  r.reach(T,'left',urge,412.473,()=>r.local(N,-.16,1.104,.061))
  r.move(D,[urge,'walk',[2.529,1.276]],[women,'walk',[2.675,-.861]],[416.576,'walk',[.173,-1.54]],
    [wicks,'reach',[-.751,-.686],0,0,.117],[421.245,'idle',[.797,-.684],0,0,.114],
    [sit,'sit',[.64,-.97],-.19],[bruise,'sit',undefined,.213],[440,'sit',undefined,-.94],
    [object,'sit',undefined,-.678],[claret,'sit',undefined,.617],[outburst,'sit',undefined,-.59],
    [whisper,'sit',undefined,.877,0,.143],[back,'sit',undefined,-.73],[rush,'sit',undefined,.834],
    [drop,'sit',undefined,.062,0,.147],[534.845,'walk',[.277,-.867]],[540,'walk',[.301,-1.636]],
    [540.22,'walk',[-2.984,-1.63]],[540.555,'idle',[-3.31,.922],T],
    [returning,'walk'],[567.374,'walk',[-3.081,-1.741]],[567.722,'idle',[.337,-1.709],J],
    [571,'walk'],[search,'sit',[.64,-.97],-.724],[573.323,'sit',undefined,.766],
    [573.789,'sit',undefined,-.876],[second,'sit',undefined,-.78],[582.403,'sit',undefined,-.311,0,.133])
  r.move(J,[urge,'walk',[-2.474,1.387]],[women,'walk',[-2.562,-1.45]],[416.628,'idle',[-1.017,-1.606],D],
    [sit,'walk'],[427.567,'sit',[-.64,-.97],.22],[show,'sit',undefined,.69,0,.127],
    [object,'sit',undefined,.24],[shift,'sit',undefined,-.867],[ring,'sit',undefined,-.48],
    [eavesdrop,'sit',undefined,.892,0,-.046],[540.386,'sit',undefined,-.776,0,.226],
    [secret,'sit',undefined,.976],[562,'sit',undefined,.946,0,.114],[564,'sit',undefined,.598],
    [returning,'sit',undefined,-.613],[second,'sit',undefined,-.75],[582.625,'sit',undefined,.081,0,.061])
  r.move(butler,[urge,'idle',[-2.78,.489],T],[ring,'walk'],[498.833,'phone',[-2.986,1.827],[-3.5,1.92]],
    [520.68,'walk'],[back,'idle',[-2.608,.23],T,0,.316],[push,'walk'],
    [525.609,'idle',[-1.925,1.634],T],[returning,'walk'],[571,'idle',[-.946,1.13],D],
    [second,'walk'],[relight,'reach',[-.785,.664],PI,0,.142],[582.426,'idle',[.758,.709],PI],[582.818,'walk'],
    [582.99,'idle',[2.897,1.88],T])
  const flames=[-.911,-.591,.591,.911]
  for(const [i,x] of flames.entries()) {
    const a=421.155+.031*i, b=582.338+.019*i
    r.reach(D,'right',a-.017,a+.014,[x,1.21,-.011])
    r.reach(butler,'right',b-.01,b+.009,[x,1.216,.012])
  }
  phone(r,[-3.5,1.92],[498.833,520.68,butler],[525.91,540,T])
  r.reach(D,'left',bruise,447.891,[.841,1.231,-.527])
  const veil=prop(r,'Abandoned napkin')
  for(let k=0;k<6;k++)box(veil,0xffead1,.247,.009,.146,-.003*k,.006*k,0).rotation.y=k*.076
  r.frame(p=>{
    veil.visible=p>=drop
    const u=r.ease(p,drop,534.914)
    veil.position.set(.433-.267*u,1.112+.127*arch(u)-.328*u,-.715+.332*u)
    veil.rotation.set(PI*(1-u),u,0)
    if(p>=second&&p<582.163)r.part(D,'head').rotation.y+=.33*sin(17*r.progress(p,second,582.163))
  })
  r.reach(D,'right',534.664,drop,[.433,1.112,-.715])
  const wine=coupe(r.s.live)
  hold(r,wine,N,460,464)
  r.reach(N,'right',460,464,p=>[1.659,.828+.374*r.arc(p,460,464),-.207])
  r.say([421,D],[sit,J],[430,D],[bruise],[436,D],[show],[440,D],[object,T],[447,D],[449,D,J],[449.513],
    [claret,N],[464],[outburst,T],[471,N],[473,T],[477,D],[481,T],[486,D],[489,J],[shift],[492,T],
    [498],[504,D],[508,N],[510,D],[515,J],[517,D],[520],[back,butler],[push],[rush,D],[534],
    [540.226,J],[540.386],[547,N],[549,J],[551,N],[553,J],[556,N],[secret,J],[560,N],[562],
    [564,J],[returning],[571,D],[search],[573.227,D],[579,T],[second])
}

const veranda:Direction=r=>{
  const [split,follow,sit,face,ask,turn,remember,weep,defy,smirk]=r.script(
    [594,'Tom and Jordan separate as they head back indoors.'],
    [594.516,'Nick trails Daisy around the porch.'],
    [594.847,'Sit together on the wicker settee.'],
    [601,'Daisy cups her cheeks and looks past the rail.'],
    [601.488,'Nick bends toward her with a question about the child.'],
    [611,'She starts an answer, then turns her face away.'],
    [620,'Catch Nick’s eye and begin the story of the birth.'],
    [625.528,'Turn the head away again at the nurse’s news.'],
    [633.587,'Sweep the porch with a defiant stare and laugh.'],
    [640.541,'Wait for Nick’s attention, then let the smile turn sly.'])
  actor(r.s,'tom',-2,2,0,'walk')
  actor(r.s,'jordan',-3,1,0,'walk',{color:ivory})
  r.move(T,[split,'walk',[-2.71,2.11]],[follow,'idle',[-.744,5.211]])
  r.move(J,[split,'walk',[.186,1.938]],[follow,'idle',[.978,5.006]])
  r.hide(T,follow);r.hide(J,follow)
  r.move(N,[split,'walk',[-3.384,.396]],[follow,'walk',[-1.738,.153]],
    [sit,'sit',[-.69,-.78],.89],[ask,'sit',undefined,.948,0,.097],
    [614,'sit',undefined,.778,0,-.067],[remember,'sit',undefined,.899],[640,'sit',undefined,.796,0,-.09])
  r.move(D,[split,'walk',[-1.956,-.038]],[follow,'walk',[-.213,-.066]],[sit,'sit',[.49,-.78],-.8],
    [face,'sit',undefined,.018],[ask,'sit',undefined,-.477],[606,'sit',undefined,-.965],
    [turn,'sit',undefined,.391],[remember,'sit',undefined,-1.06],[weep,'sitWeep',undefined,.574],
    [625.77,'sit',undefined,-.768],[defy,'sit',undefined,.822],[633.887,'sit',undefined,-.22,0,-.077],
    [640,'sit',undefined,.018],[smirk,'sit',undefined,-.963])
  for (const k of [-1,1]) r.reach(D,k<0?'right':'left',face,ask,()=>r.local(D,k*.082,1.142,.088))
  expression(r,D,'smile',p=>p>=smirk?.08+.496*r.ease(p,smirk,640.746):p>=defy&&p<640?.74:undefined)
  r.say([ask,N],[606,D],[609,N],[turn,D],[614],[614.483,N],[remember,D],[623,N],[625,D],[weep],[625.77,D],[640])
}

const crimson:Direction=r=>{
  const [read,page,pause,cast,rise,hour,recognize,leave,stairs,lock,door,call,protest,out]=r.script(
    [650,'Tom stretches out while Jordan reads aloud beside him.'],
    [650.776,'Turn a thin page into the lamplight.'],
    [657,'Hold up the free hand to silence the returning pair.'],
    [659.31,'Send the magazine skidding onto the low table.'],
    [662,'Jig the knee, lean forward and get to the feet.'],
    [665,'Read the hour off the ceiling.'],
    [671,'Nick steps nearer as he recognizes the golfer.'],
    [683,'Turn for the stairs, calling back to Nick.'],
    [690,'Jordan throws one last reply back down the passage.'],
    [705,'The Buchanans exchange a long, silent look.'],
    [721.29,'Nick rises; the others escort him to the door.'],
    [721.924,'Daisy stops him on the threshold with a lifted hand.'],
    [732,'Turn to deny the engagement; Daisy opens her arms.'],
    [744,'Nick disappears and the couple stays in the rectangle of light.'])
  r.move(J,[read,'read'],[pause,'sit',undefined,.252],[cast,'sit',undefined,.023],
    [rise,'sit',undefined,-.479],[662.676,'walk',[-.948,-.816]],[hour,'idle',[-1.4,-.331],N,0,-.096],
    [recognize,'listen',undefined,N],[leave,'walk'],[685,'walk',[-1.924,1.972]],[stairs,'idle',[-.38,6.632],N])
  r.hide(J,693)
  r.move(N,[read,'walk',[2.61,2.014]],[pause,'listen',[1.892,.573],J],[recognize,'walk'],
    [673,'listen',[.133,1.082],J],[685,'walk'],[693,'sit',[3.486,.711],-1.329],
    [lock,'sit',undefined,-1.656],[door,'walk',[2.893,.843]],[721.633,'walk',[1.197,3.981]],
    [call,'listen',[.27,7.348],D],[protest,'idle',undefined,T],[out,'walk'],[744.21,'idle',[.06,7.835]])
  r.hide(N,744.21)
  r.move(T,[read,'sit'],[leave,'sit',undefined,-.77],[lock,'sit',undefined,D],
    [712,'sit',undefined,D,0,.079],[719,'sit',undefined,N],
    [door,'walk',[.997,-.815]],[721.527,'walk',[1.45,.482]],[call,'idle',[.738,6.317],N],[out,'idle',undefined,.11])
  r.move(D,[read,'walk',[-2.441,2.163]],[pause,'listen',[-1.83,-.096],J],[668,'listen',undefined,N],
    [685,'walk'],[stairs,'idle',[-.11,1.21],N],[lock,'listen',undefined,T],[715,'listen',undefined,N],
    [door,'walk'],[call,'reach',[-.546,6.257],N],[726,'listen'],[734,'talk'],[out,'idle',undefined,-.069])
  r.reach(J,'left',pause,cast,[-.261,1.414,-.937])
  const issue=prop(r,'Jordan’s Saturday Evening Post'), leaf=fold(r,'Turning page',print.tattle)
  for(const [k,tile] of [[-1,print.post],[1,print.mother]]) {
    const side=fold(r,'Open magazine',tile)
    issue.add(side);side.position.x=k*.074
  }
  const paper=group(issue)
  paper.add(leaf);leaf.position.x=.074
  r.frame(p=>{
    const u=r.ease(p,cast,659.754)
    issue.position.set(-.55+.23*u,.878+.218*arch(u)-.387*u,-.944+.838*u)
    issue.rotation.set(-.827-half*.473*u,.366-.157*u,.065*arch(u),'YXZ')
    paper.rotation.y=-PI*r.ease(p,page,pause)
    if(p>=rise&&p<662.635)r.part(J,'thighL').rotation.x+=.123*sin(r.since(rise)*.48)
  })
  r.say([650.246,J],[pause],[659,J],[rise],[hour,J],[668,D],[recognize,N],[673],[679,J],[681,D],[leave,J],
    [685,D],[stairs,J],[693,T],[696,D],[698,T],[700,D],[lock],[707,N],[709,D],[712,T],[715,D],[719,T],
    [721,N],[door],[726,D],[729,T],[protest,N],[734,D],[738])
}

const light:Direction=r=>{
  const [road,park,sit,cat,see,stars,call,stretch,tremble,look,gone]=r.script(
    [754,'Nick steers home through the quiet estate.'],
    [754.169,'Bring the Dodge under cover and step down.'],
    [754.225,'Sit on the old grass roller and listen.'],
    [754.473,'A cat slips through the moonlit gap.'],
    [754.545,'Follow it with the eyes; pick out a man leaving the shadows.'],
    [754.657,'Gatsby stands star-gazing, hands at his pockets.'],
    [769,'Nick raises a hand to call to him.'],
    [769.31,'The greeting dies as Gatsby extends both arms to the Sound.'],
    [769.52,'Let the hands tremble at full extension.'],
    [769.57,'Nick looks past him to the tiny green light.'],
    [769.867,'When Nick looks back the solitary figure is gone.'])
  const car=drive(r,'ford',2.5,2.404,-half)
  r.path(car,[road,2.5,2.404],[park,-2.3,2.124])
  const roller=craft(r.s.live,'Abandoned grass roller',m=>{
    const iron=paint('metal',0x394238)
    m.at([0,.23,0],[0,0,half],()=>{
      m.disc(iron,[0,0,0],.231,.796,40)
    })
  })
  for(const k of [-1,1]) {
    rod(roller,metal(0x41463c),.021,[k*.428,.23,0],[k*.212,.679,.674])
    column(roller,metal(),.041,.056,k*.405,.23,0).rotation.z=half
  }
  rod(roller,0x745438,.027,[-.328,.679,.674],[.328,.679,.674])
  roller.position.set(-2.409,0,.468);r.block(roller,.861,.476)
  r.move(N,[road,'drive',[-2.403,1.852],-half,.297],[park,'walk',[-2.487,1.094],undefined,0],
    [sit,'sit',[-2.395,.437],PI],[cat,'sit',undefined,2.428],[see,'sit',undefined,G],
    [call,'sit',undefined,G,0,.08],[stretch,'sit',undefined,G],[look,'sit',undefined,[-3.5,-71]],
    [gone,'sit',undefined,[.24,-8.36]])
  board(r,N,car,'ford',0,road,park)
  r.reach(N,'right',call,769.184,[-2.098,1.377,.064])
  const shadow=animal(r,'cat')
  r.path(shadow.body,[cat,-4.41,-2.836,0,1.822],[see,-1.857,-3.681],[754.673,2.713,-4.354,0,1.815])
  r.frame(p=>{
    shadow.body.visible=p>=cat&&p<754.673
    shadow.animate(shadow.body.position.x+4.41,.35-.7*r.ease(p,cat,see))
  })
  r.move(G,[road,'idle',[1.761,-6.633],-.309],[see,'walk'],[stars,'idle',[.24,-8.36],PI,0,-.107],
    [call,'idle',undefined,[-3.5,-71]],[stretch,'yearn'],[769.753,'walk'],[gone,'idle',[3.1,-8.968]])
  r.hide(G,gone)
  r.reach(G,'left',stars,stretch,()=>r.local(G,.184,.86,.087))
  r.reach(G,'right',stars,stretch,()=>r.local(G,-.184,.86,.087))
  r.frame(p=>{if(p>=tremble&&p<look)r.part(G,'handR').rotation.x+=.041*cos(r.since(tremble)*2.176)})
  r.s.follow(road,N,r.object(N),1.452)
  r.s.follow(see,G,r.object(G))
  r.s.point(look,'The green light',-3.5,-71,2)
  r.s.follow(gone,N,r.object(N),1.45)
}

export const book={west,cottage,east,parlor,supper,veranda,crimson,light}
