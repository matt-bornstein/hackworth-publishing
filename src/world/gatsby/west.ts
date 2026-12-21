import { Vector3, type Quaternion, type Object3D } from 'three'
import { chair } from '../../furniture'
import { boat } from '../../vehicles'
import { actor, ivory, navy } from '../acting'
import { ball, box, column, metal, put, rod } from '../workshop'
import { oars } from './chassis'
import { mourners } from './mourners'
import { expression, hold, prop } from './props'
import { G, H, J, N, O, PI, T, W, cos, half, sin, type Direction, type Play } from './score'
import { board, chassis, drive } from './travel'

const cemetery:Direction=r=>{
  const minister='The minister'
  const [rain,hearse,limousine,wagon,gate,footsteps,look,recognize,take,wipe,canvas,pray,amen,
    returnWalk,ask,deny,shock,again,inside,end]=r.script(
    [6198,'Bring three cars in through the drizzle.'],
    [6198.146,'The black hearse stops beyond the gate.'],
    [6198.221,'Roll the limousine up beside it.'],
    [6198.349,'The servants follow in the wood-sided wagon.'],
    [6198.541,'Get out under the umbrellas and start through the gate.'],
    [6198.665,'A fourth car stops and a late arrival splashes after the others.'],
    [6198.765,'Nick glances back.'],
    [6209,'The man from the library catches up.'],
    [6209.41,'Take off the thick, rain-covered spectacles.'],
    [6209.596,'Wipe the glass clear with a handkerchief.'],
    [6209.792,'Roll the wet protective canvas back from the grave.'],
    [6214,'Bow their heads; Nick studies the empty space for Daisy’s flowers.'],
    [6214.753,'Owl Eyes answers the prayer.'],
    [6220,'Straggle back toward the waiting cars.'],
    [6223,'Owl Eyes stops Nick at the gate.'],
    [6225,'Nick turns to face him.'],
    [6227,'Recoil in astonishment at the empty funeral.'],
    [6230,'Remove the glasses a second time.'],
    [6230.609,'Wipe both sides of the lenses.'],
    [6232,'Hold them loosely at his side.'])
  const saloon=chassis(r,'ford',.109,14.443), black=chassis(r,'ford',-6.626,14.546)
  const wood=chassis(r,'ford',6.626,14.546)
  r.path(black,[rain,-2.288,14.546],[hearse,-6.626,14.546])
  r.path(saloon,[rain,3.742,14.443],[limousine,.109,14.443])
  r.path(wood,[rain,12.443,14.546],[wagon,6.626,14.546])
  for(const car of [black,wood]) {
    const rear=prop(r,'Carriage box clearance')
    r.before(()=>rear.position.set(car.position.x+1.641,0,car.position.z))
    r.block(rear,2.483,1.799)
  }
  const late=drive(r,'ford',23.371,12.892,-half)
  r.path(late,[gate,23.371,12.892],[footsteps,9.482,12.892])
  r.before(p=>{late.visible=p>=gate})
  for(const [i,id] of [H,minister,N].entries()) {
    const side=i-1
    r.move(id,[rain,'sit'],[gate,'walk',[side*.834,13.471]],[look,'walk',[side*.611,9.668]],
      [6198.961,'walk',[side*1.141,4.821]],
      [recognize,id===H?'weep':'idle',i===0?[-.89,.39]:i===1?[0,-1.76]:[1,-.53],[0,0]],
      [pray,'idle',undefined,[0,-.08],0,.152],[amen,'idle'],[returnWalk,'walk'],
      [6220.426,'walk',[side*1.221,4.119]],[ask,'idle',[side*.798,9.284],i===2?O:0],
      [deny,i===2?'listen':'walk'],[shock,'idle',i===2?[.779,9.263]:[side*.957,12.616],i===2?O:0])
    board(r,id,saloon,'ford',i+1,rain,gate)
  }
  const staff=['The butler','The gardener','The chauffeur','A housemaid','The West Egg postman']
  for(const [i,id] of staff.entries()){
    const {x,z}=r.object(id).position
    r.move(id,[rain,'sit'],[gate,'walk',[6.519-i*.788,13.132]],[footsteps,'walk',[1.231-i*.417,11.372]],
      [look,'walk',[1.132-i*.456,8.914]],[recognize,'idle',[x,z],[0,0]],
      [pray,'idle',undefined,[0,0],0,.136],[returnWalk,'walk'],[6220.478,'walk',[1.232-i*.513,6.41]],
      [ask,'walk',[1.274-i*.557,10.681]],[shock,'idle',[5.683+i*.774,13.144],0])
    r.cue(id,(p,g,pose)=>{
      if(p>=gate)return pose
      g.position.copy(wood.localToWorld(new Vector3((i%2?1:-1)*.31,.423,-.324-.717*Math.floor(i/2))))
      return 'sit'
    })
  }
  for(const id of [N,...staff])r.frame(p=>{
    const umbrella=r.part(id,'rightHand').children[0]
    if(umbrella)umbrella.visible=p>=gate
  })
  r.move(O,[footsteps,'run',[8.221,11.732]],[look,'run',[1.061,10.946]],
    [6209,'idle',[1.147,1.402],N],[take,'idle',undefined,[0,-.297]],
    [wipe,'idle',undefined,[0,0],0,.192],[pray,'idle',undefined,[0,0],0,.143],
    [amen,'listen',undefined,minister],[returnWalk,'walk'],[6220.493,'walk',[.171,4.471]],
    [ask,'listen',[-.449,9.281],N],[shock,'brace'],[again,'idle',undefined,N,0,.133],[end,'listen'])
  r.show(O,footsteps)
  const cover=prop(r,'Rain canvas over the grave')
  const tarp=box(cover,0x635d45,1.241,.025,2.361,0,.093,0)
  const roll=r.object('The protective roll')
  r.block(roll,1.263,.198)
  r.frame(p=>{
    const u=r.ease(p,canvas,pray)
    tarp.scale.z=2.36*(1-u)+.002
    tarp.position.z=1.182*u
    roll.position.z=-1.113+2.381*u
    roll.rotation.x=8.81*u
    tarp.visible=p<pray
  })
  const hanky=box(r.s.live,0xf9eed9,.123,.136,.017,0,0,0)
  const cloth=(p:number)=>p>=wipe&&p<pray||p>=again&&p<end
  const remove=(p:number)=>p>=take&&p<pray||p>=again
  for(const [a,b] of [[take,pray],[again,end]]){
    r.reach(O,'right',a,b,p=>r.local(O,-.049,1.448-.24*r.ease(p,a,b),.273))
    r.reach(O,'left',a,b,()=>r.local(O,.052+.038*sin(12*r.articulation),1.283,.289))
  }
  let spectacles:Object3D|undefined, original:Vector3, rotation:Quaternion
  r.frame(p=>{
    hanky.visible=cloth(p)
    r.follow(hanky,O,'leftHand')
    if(!spectacles) {
      spectacles=r.object(O).getObjectByName('Owl spectacles')
      if(!spectacles)return // donor-only rehearsal
      original=spectacles.position.clone()
      rotation=spectacles.quaternion.clone()
    }
    if(remove(p)){
      const right=r.part(O,'rightHand')
      right.add(spectacles)
      spectacles.position.set(.045,0,.011)
      spectacles.rotation.set(p>=inside?PI:0,-.247,-.136)
    } else {
      const head=r.part(O,'head')
      head.add(spectacles)
      spectacles.position.copy(original)
      spectacles.quaternion.copy(rotation)
    }
  })
  r.say([6214.556,minister],[amen,O],[returnWalk],[ask,O],[deny,N],[shock,O],[again],[end,O])
  r.s.follow(rain,'The funeral cars',saloon,1.926)
  r.s.follow(gate,H,r.object(H));r.s.follow(take,O,r.object(O))
  r.s.follow(canvas,'The protecting canvas',roll,.768);r.s.follow(pray,minister,r.object(minister))
  r.s.follow(returnWalk,N,r.object(N));r.s.follow(ask,O,r.object(O))
}

function dream(r:Play,appear:number,walk:number,hand:number,turn:number,vanish:number) {
  const cot=prop(r,'The dream stretcher')
  r.path(cot,[appear,-6.684,2.823,0,half],[walk,-4.259,2.78],
    [hand,-1.183,2.742],[turn,.426,3.061,0,.827],[vanish,1.267,6.348,0,0])
  box(cot,0x635452,.678,.033,1.939,0,.813,0)
  for(const k of [-1,1])rod(cot,metal(),.018,[k*.348,.814,-1.323],[k*.348,.814,1.323])
  r.before(p=>{cot.visible=p>=appear&&p<vanish})
  r.block(cot,.734,2.64)
  const woman='Woman on the stretcher'
  actor(r.s,'lady',0,.827,0,'idle',{name:woman,parent:cot,color:ivory})
  r.move(woman,[appear,'idle',[0,.841],0,.975,-half])
  r.reach(woman,'right',appear,vanish,()=>r.local(cot.name,-.438,.509,-.286))
  const gems=prop(r,'The dangling bracelet')
  for(let j=0;j<12;j++)ball(gems,metal(0xf9fcff),.011,.011,.011,.031*cos(PI*j/6),.031*sin(PI*j/6),0)
  hold(r,gems,woman,hand,vanish)
  expression(r,woman,'blink',()=>1)
  for(const k of [-1,1])for(const h of [-1,1]) {
    const bearer=actor(r.s,'guest',k*.734,h*1.073,0,'walk',{name:'Four pallbearers',parent:cot,color:'#221f26'})
    const id=r.identify(`Stretcher ${k} ${h}`,bearer)
    r.move(id,[appear,'walk',[k*.734,h*1.073],0],[vanish,'idle'])
    const point=()=>r.local(cot.name,k*.348,.822,h*1.073)
    r.reach(id,k<0?'left':'right',appear,vanish,point)
    r.cue(id,(p,_,pose)=>{r.steps(id,10.774*r.progress(p,appear,vanish));return pose})
  }
  r.s.follow(appear,'The stretcher',cot,1.552)
}

const winter:Direction=r=>{
  const friend='A Chicago school friend', student='A student home from college', sister='His sister'
  const [arrival,gather,wave,ticket,train,depart,windows,walk,breath,remember,shadow,dreaming,men,carry,
    jewelry,turn,vanish,returning]=r.script(
    [6236,'Nick returns to the station for Christmas.'],
    [6236.137,'Friends gather with bags and hurry down the platform.'],
    [6236.54,'Recognize an old acquaintance and wave high overhead.'],
    [6236.708,'Hold a long green ticket in a gloved hand.'],
    [6236.822,'Turn toward the Milwaukee cars.'],
    [6249,'The train pulls out into the snow.'],
    [6249.298,'Station lights slide along the line of windows.'],
    [6249.529,'Walk back from dinner through the cold vestibule.'],
    [6249.676,'Draw a deep breath of the winter air.'],
    [6257,'Stop to listen for the sleigh bells of home.'],
    [6257.677,'Turn from the platform to the memory of the East.'],
    [6268.344,'The light changes over the dream street.'],
    [6268.612,'Four men step out of the dark carrying a stretcher.'],
    [6268.708,'Keep the white dress level as they pass.'],
    [6268.796,'A jewelled hand hangs limply over one side.'],
    [6268.856,'Turn in at the wrong house.'],
    [6268.938,'The party vanishes into the doorway.'],
    [6282.44,'Nick takes up his case and chooses home.'])
  r.move(N,[arrival,'walk',[.702,.141]],[gather,'walk',[-2.335,1.443]],[wave,'idle',[-4.082,2.991],friend],
    [ticket,'idle',undefined,sister],[train,'walk'],[depart,'idle',[-2.431,-1.097],PI],
    [walk,'walk'],[breath,'idle',[.527,-.981],-half,0,-.144],[remember,'idle',undefined,half],
    [shadow,'walk'],[dreaming,'idle',[-.047,1.334],[-6.781,3.311]],
    [turn,'idle',undefined,[1.131,4.412]],[returning,'walk'],[6282.997,'idle',[-3.77,-1.017],PI])
  r.move(friend,[arrival,'walk',[-10.508,6.229]],[wave,'reach',[-5.437,2.887],N],
    [ticket,'listen'],[depart,'walk'],[windows,'idle',[-4.43,1.473],N])
  r.move(student,[arrival,'listen',undefined,sister],[gather,'walk'],[wave,'idle',[-3.038,2.368],friend],
    [train,'walk'],[depart,'idle',[-1.367,-.782],PI])
  r.move(sister,[arrival,'listen',undefined,student],[gather,'walk'],[wave,'idle',[-4.365,1.808],friend],
    [train,'walk'],[depart,'idle',[-2.08,-.673],PI])
  r.move('A departing passenger',[arrival,'walk',[-9,-1.438]],[ticket,'idle',[2.22,-1.417],PI],
    [train,'walk'],[depart,'idle',[4.63,-1.467],PI])
  r.hide('A departing passenger',depart)
  for(const id of [N,friend,student])r.reach(id,'left',wave,ticket,()=>r.local(id,.357,1.863+.091*cos(r.since(wave)*.113),.199))
  const pass=box(r.s.live,0x58936b,.214,.074,.005,0,0,0)
  hold(r,pass,N,ticket,depart,'leftHand')
  const car=r.object('Clerestory coaches')
  r.path(car,[arrival,0,-4.126,-1],[depart,0,-4.126],[windows,-4.441,-4.126],[breath,-22.341,-4.126],[remember,-54,-4.126])
  const lamps=r.s.lightAt(0,2.411,-1.669,0xffcf72,11,5)
  const cold=r.s.lightAt(-2.161,3.426,2.854,0x6d90e3,0,10)
  r.frame(p=>{
    lamps.position.x=9.84-18.519*r.ease(p,depart,breath)
    cold.intensity=24*r.ease(p,dreaming,men)*(1-r.ease(p,turn,vanish))
    r.part(N,'head').rotation.x-=.081*r.arc(p,walk,remember)
  })
  dream(r,men,carry,jewelry,turn,vanish)
  r.say([wave,N],[ticket,friend],[train])
  r.s.follow(wave,N,r.object(N));r.s.follow(vanish,N,r.object(N))
  r.s.follow(returning,N,r.object(N))
}

const jordan:Direction=r=>{
  const [order,speak,still,chin,engaged,doubt,stand,complain,shake,car,surprise,accuse,pride,reply,end,leave]=r.script(
    [6287,'Nick sits opposite Jordan, unsure how to begin.'],
    [6287.576,'Talk around the rupture instead of looking at her.'],
    [6287.866,'She lies perfectly still in the large chair.'],
    [6295.162,'Raise her chin just above the level of his eyes.'],
    [6295.411,'Announce the engagement without otherwise moving.'],
    [6295.562,'Nick makes a show of surprise.'],
    [6295.889,'Rise to leave while still in doubt.'],
    [6305,'Jordan checks him with the story of the telephone call.'],
    [6309,'Clasp hands briefly.'],
    [6311,'Hold him there with a question about driving.'],
    [6314,'He hesitates, trying to remember.'],
    [6316,'She makes the accusation and releases his hand.'],
    [6316.865,'Look straight at him on the final point.'],
    [6321,'Nick stands very straight to give his age.'],
    [6324,'No reply; look down once more.'],
    [6324.631,'Turn away from her and leave.'])
  r.move(J,[order,'sit'],[still,'sit',undefined,-1.349,0,-.101],[chin,'sit',undefined,-1.382,0,-.133],
    [engaged,'sit'],[complain,'sit',undefined,-1.449,0,.042],[shake,'sit',undefined,N,0,.114],
    [car,'sit'],[accuse,'sit',undefined,N,0,.017],[pride,'sit',undefined,N,0,-.066],
    [end,'sit',undefined,-1.269,0,-.094])
  r.move(N,[order,'sit'],[speak,'sit',undefined,.614],[still,'sit',undefined,J],
    [doubt,'sit',undefined,J,0,-.121],[stand,'walk',[-.442,.496]],[complain,'listen',[-.211,.928],J],
    [shake,'listen',[-.054,.331],J,0,.163],[car,'listen'],[surprise,'idle',undefined,J,0,-.046],
    [accuse,'listen'],[reply,'idle',undefined,J],[end,'idle',undefined,J,0,.083],
    [leave,'walk'],[6324.996,'idle',[.224,5.928],0])
  r.join(J,N,shake,accuse,[.402,1.078,.257])
  expression(r,N,'brow',p=>p>=doubt&&p<stand?.538:undefined)
  r.say([speak,N],[still],[engaged,J],[doubt],[complain,J],[shake],[car,J],[surprise,N],[accuse,J],[reply,N],[end])
  r.s.follow(stand,N,r.object(N));r.s.follow(shake,J,r.object(J),1.415)
}

const october:Direction=r=>{
  const [walk,arms,eyes,slow,window,see,offer,refuse,ask,stare,turn,catchArm,story,push,threat,admit,
    correct,boxAt,sit,cry,step,shake,leave,enter]=r.script(
    [6329,'Tom strides down Fifth Avenue ahead of Nick.'],
    [6329.248,'Carry both hands clear of his sides.'],
    [6329.441,'Look sharply from one side of the street to the other.'],
    [6329.617,'Nick eases back to avoid catching up.'],
    [6329.707,'Tom stops at the jeweller’s glass.'],
    [6329.872,'He notices Nick and doubles back.'],
    [6329.944,'Offer a hand.'],
    [6339,'Nick pointedly keeps his own hand down.'],
    [6344,'Ask the question about Wilson.'],
    [6346,'Wait through Tom’s silent stare.'],
    [6346.559,'Nick turns away.'],
    [6346.847,'Tom catches up and grabs his arm.'],
    [6350,'Summon the missing visitor in Tom’s account.'],
    [6350.164,'Wilson presses toward the stairs.'],
    [6350.434,'Keep one hand inside his pocket.'],
    [6350.612,'Tom breaks off, then justifies himself.'],
    [6360,'Nick looks away, withholding the correction.'],
    [6363.475,'The remembered box of biscuits catches Tom’s eye.'],
    [6363.718,'He sinks down.'],
    [6363.834,'Cover his face and weep.'],
    [6368,'Regain the pavement between the two men.'],
    [6375,'This time Nick accepts the offered hand.'],
    [6375.422,'Tom turns toward the shop.'],
    [6375.843,'Leave Nick on the pavement without looking back.'])
  r.move(T,[walk,'walk',[.722,-5.341],undefined,.053],[eyes,'walk',[2.247,-5.301]],
    [window,'idle',[3.619,-6.722],PI,.052,.086],[see,'walk'],
    [offer,'reach',[2.373,-5.63],N],[refuse,'idle'],[stare,'idle',undefined,N],
    [turn,'walk'],[catchArm,'listen',[1.687,-5.442],N],[story,'listen',undefined,W],
    [admit,'listen',undefined,N],[correct,'idle'],[boxAt,'idle',undefined,[-2.133,-6.754]],
    [sit,'sit',[-1.313,-6.171],-half],[cry,'sitWeep'],[step,'listen',[1.679,-5.471],N],
    [shake,'idle'],[leave,'walk'],[enter,'idle',[.071,-7.688],PI])
  r.hide(T,enter)
  r.move(N,[walk,'walk',[-1.276,-5.017],undefined,.054],[slow,'idle',[1.213,-5.236],T],
    [offer,'idle',[1.351,-5.426],T],[refuse,'idle',undefined,T,.053,-.07],[ask,'listen'],
    [turn,'walk'],[catchArm,'idle',[1.001,-5.295],-half],[story,'listen',undefined,T],
    [correct,'idle',undefined,0],[step,'listen',[.687,-5.318],T],[leave,'idle',undefined,T])
  for(const k of [-1,1])r.reach(T,k<0?'right':'left',arms,window,()=>r.local(T,k*.372,.951,.107))
  r.frame(p=>{
    if(p>=eyes&&p<window)r.part(T,'head').rotation.y+=.471*sin(r.since(eyes)*.107)
  })
  r.reach(T,'right',offer,refuse,[1.858,1.046,-5.437])
  r.reach(T,'right',catchArm,story,()=>r.local(N,.184,1.061,.099))
  actor(r.s,'george',-1.672,-5.832,half,'walk',{color:'#736f68'})
  r.move(W,[story,'walk'],[push,'argue',[.622,-6.396],T],[threat,'idle'],[admit,'walk'],[correct,'idle',[4.941,-5.812]])
  r.show(W,story,correct)
  r.reach(W,'right',push,admit,()=>r.local(W,-.168,.941,.051))
  const seat=put(r.s.live,chair(),-1.313,.055,-6.171,-half)
  const tin=column(r.s.live,metal(0x749082),.091,.221,-1.784,.167,-6.322)
  r.before(p=>{seat.visible=tin.visible=p>=boxAt&&p<step})
  r.block(seat,.521,.511)
  r.join(T,N,shake,leave,[1.179,1.16,-5.441])
  r.say([6337,T],[refuse,N],[6341,T],[ask,N],[stare],[story,T],[correct],[6363,T],[step],[shake,N],[leave])
}

const empty:Direction=r=>{
  const driver='The village taxi driver', fare='A fare'
  const [grass,stop,point,avoid,music,cars,actual,guest,pack,look,see,wipe,leave]=r.script(
    [6382,'Nick studies the overgrown lawn from the edge of the drive.'],
    [6382.212,'A village taxi stops outside the gate.'],
    [6382.357,'The driver leans out to point into the grounds.'],
    [6382.719,'Nick takes another path to avoid the story.'],
    [6390,'Pause at the remembered sound of Saturday music.'],
    [6390.235,'Lamps sweep back and forth across the empty drive.'],
    [6390.515,'A real car turns in and stops at the steps.'],
    [6390.754,'Its passenger waits without a welcome.'],
    [6398,'The last case is packed.'],
    [6398.183,'Nick returns alone to look at the mansion.'],
    [6398.382,'Notice brick marks on the white stone.'],
    [6398.682,'Scrape the marks away with the sole of a shoe.'],
    [6398.843,'Leave the cleared step and walk down toward the beach.'])
  const cab=chassis(r,'taxi',12.798,18.619)
  r.path(cab,[grass,12.798,18.619],[stop,.362,13.38,0,PI],[point,.362,13.38],[avoid,-9.182,15.032,0,-half])
  r.move(driver,[grass,'drive'],[point,'sit',undefined,0],[avoid,'drive'])
  r.move(fare,[grass,'sit'],[stop,'sit'],[point,'sit'])
  board(r,driver,cab,'taxi',0,grass);board(r,fare,cab,'taxi',2,grass)
  r.reach(driver,'right',point,avoid,()=>r.local(driver,-.511,1.114,.412))
  const car=drive(r,'ford',-.122,9.147,PI)
  r.before(p=>{car.visible=p>=actual&&p<pack})
  r.path(car,[actual,.126,9.288],[guest,.121,1.534],[pack,.121,1.534])
  for(const k of [-1,1]){
    const light=r.s.lightAt(.518*k,.941,1.849,0xffdf94,5,7)
    car.add(light)
    const beam=r.s.lightAt(0,.941,2.14,0xffda89,0,9)
    r.frame(p=>{
      beam.position.x=5.83*sin(PI*2*r.progress(p,cars,actual))+k*.594
      beam.intensity=6.56*r.arc(p,cars,actual)
    })
  }
  const trunk=prop(r,'Nick’s packed trunk',-1.489,.187,2.316)
  box(trunk,0x654433,.917,.366,.549,0,0,0)
  for(const k of [-1,1])box(trunk,metal(0xb89154),.071,.373,.568,.311*k,0,0)
  r.block(trunk,.917,.549)
  r.before(p=>{trunk.visible=p>=pack})
  r.move(N,[grass,'walk',[-.579,-1.946]],[stop,'idle',[1.374,.813],driver],
    [point,'walk'],[avoid,'idle',[3.472,2.692],PI],[music,'idle',undefined,[-.176,-4.938]],
    [actual,'listen',undefined,[0,4.711]],[guest,'walk'],[pack,'kneel',[-1.687,1.631],[-1.489,2.316]],
    [look,'walk'],[see,'idle',[-.578,-2.919],PI,.118,.229],[wipe,'idle',undefined,PI,.124,.217],
    [leave,'walk'],[6398.991,'idle',[.486,4.342],0,0])
  const chalk=prop(r,'Brick scratches',-.432,.255,-3.302)
  for(let i=0;i<11;i++)box(chalk,0x993d29,.085,.004,.017,.052*i-.29,0,.021*sin(i*4)).rotation.y=sin(i*5.77)
  r.frame(p=>{
    const u=r.ease(p,wipe,leave)
    for(const [i,line] of chalk.children.entries())line.visible=p>=see&&u<i/11+.07
    if(p>=wipe&&p<leave){
      const thigh=r.part(N,'thighR')
      thigh.rotation.x-=.409
      thigh.rotation.z+=.334-.607*u
      r.part(N,'footR').rotation.x+=.235
    }
  })
  r.s.follow(point,driver,r.object(driver),1.476)
  r.s.follow(avoid,N,r.object(N));r.s.follow(actual,'A last arrival',car,1.854)
  r.s.follow(pack,N,r.object(N))
}

const beach:Direction=r=>{
  const [shore,glow,moon,island,trees,pause,remember,light,reach,behind,future,arms,current,back]=r.script(
    [6405,'Nick sits facing the shuttered shore.'],
    [6405.128,'The lit ferry moves out across the dark water.'],
    [6405.214,'Moonlight begins to efface the distant shore.'],
    [6405.278,'A little boat noses toward the island of the early sailors.'],
    [6405.456,'Look back at the trees between the sand and the house.'],
    [6405.644,'Hold the breath at the sight of the unbroken shore.'],
    [6418,'Gatsby appears again in Nick’s thought, facing the water.'],
    [6418.247,'The green lamp fixes both their gazes.'],
    [6418.442,'His hand almost closes round the imagined promise.'],
    [6418.621,'Let that figure recede behind Nick.'],
    [6426,'Nick leans forward, alone again.'],
    [6426.694,'Both arms stretch farther out over the water.'],
    [6431,'Two sets of oars pull hard toward the light.'],
    [6431.583,'The current carries both hulls back toward the sand.'])
  const ferry=r.object('Sound ferry')
  r.path(ferry,[shore,-41.166,-57.37,-.446],[glow,-37.636,-57.37],[moon,-30.481,-57.37],
    [trees,-24.23,-57.37],[pause,-21.173,-57.37],[light,-14.476,-57.37])
  r.move(N,[shore,'sit',[-.623,-2.303],PI,-.434],[glow,'sit',undefined,ferry.name,-.434,-.047],
    [island,'sit',undefined,PI,-.434,-.111],[trees,'sit',undefined,.361,-.434],
    [pause,'sit',undefined,PI,-.434,-.093],[remember,'sit',undefined,G,-.434],
    [light,'sit',undefined,[-3.5,-64.7],-.434],[future,'sit',undefined,PI,-.434,.143],
    [arms,'kneel',[-.653,-2.633],PI,.014],[current,'kneel',undefined,PI,.014,.166])
  actor(r.s,'gatsby',.493,-2.514,PI,'idle',{color:navy})
  r.move(G,[remember,'idle',[.493,-2.514],[-3.5,-64.7]],[light,'yearn'],
    [behind,'walk'],[future,'idle',[.944,1.34],PI])
  r.show(G,remember,future)
  r.frame(p=>{if(p>=reach&&p<behind)r.part(G,'handL').rotation.z+=.123*sin(r.articulation*19)})
  for(const k of [-1,1])r.reach(N,k<0?'right':'left',arms,current,p=>r.local(N,k*.343,.947,.389+.228*r.ease(p,arms,current)))
  for(const [i,x] of [-3.147,2.271].entries()){
    const hull=prop(r,`Against the current ${i+1}`)
    put(hull,boat('rowboat'),0,0,0)
    const blades=oars(hull)
    r.path(hull,[island,x*2.11,-19.663-i*4,-.419,PI+.119*i],[trees,x*1.24,-11.026-i*3],
      [current,x,-9.312-i*3.086],[back,x-.579,-11.611-i*3.086,-.431,PI+.093],
      [6431.999,x+.418,-7.367-i*2.117,-.449,PI-.123])
    r.frame(p=>{
      hull.visible=p>=(i?future:island)
      const u=r.progress(p,current,6431.999)
      hull.rotation.z=.066*sin(5*PI*u+i)
      for(const [j,blade] of blades.entries()){
        const k=j?1:-1, t=i*.56+u*PI*5
        blade.position.set(k*.621,.336,-.011)
        blade.rotation.set(.124+.163*sin(t),-k*(half+.416*sin(t)),0,'YXZ')
      }
    })
  }
  r.s.follow(remember,G,r.object(G));r.s.point(light,'The green light',-3.5,-64.7,2)
  r.s.follow(future,N,r.object(N),1.214)
}

export const book={...mourners,cemetery,winter,jordan,october,empty,beach}
