import { Vector3, type Group } from 'three'
import { chair } from '../../furniture'
import { actor } from '../acting'
import { bottle } from '../dressing'
import { ball, box, column, metal, put, rod, spark } from '../workshop'
import { door, expression, hold, phone, prop, release } from './props'
import { D, G, J, N, PI, T, arch, cos, half, mix, sin, type Direction, type Play } from './score'

const porter='The Plaza clerk', waiter='The waiter with ice and mint'

function directory(r:Play,slip:number,fall:number,reach:number,inspect:number,toss:number) {
  const book=release(r,r.s.fixed.getObjectByName('Fallen directory') as Group,-2.465,6.974)
  const seat=put(r.s.live,chair(),-2.01,0,5.647,PI)
  r.block(seat,.512,.52)
  const string=rod(r.s.live,0xbca890,.003,[-4.42,1.192,7.425],[-4.251,1.046,7.29])
  r.before(p=>{
    const u=r.progress(p,slip,fall)
    book.position.set(mix(-4.224,-2.465,u),1.024*(1-u*u)+.011,mix(7.222,6.974,u))
    book.rotation.set(half*(1-u),-.217,-.313*arch(u))
    string.scale.y=.229*(1-.682*u)
  })
  r.reach(G,'right',reach,inspect,p=>[-2.472,.071+.817*r.ease(p,reach,inspect),6.908])
  r.reach(G,'right',inspect,toss,p=>[-2.482+.224*r.ease(p,inspect,toss),.949+.224*r.arc(p,inspect,toss),6.674])
  r.frame(p=>{
    if(p<reach)return
    if(p<toss) {
      r.follow(book,G)
      book.rotateX(-.427)
    } else {
      const u=r.progress(p,toss,4449.976)
      book.position.set(-2.258+.248*u,.949+.339*arch(u)-.464*u,6.674-1.027*u)
      book.rotation.set(-.427*(1-u),-.239,2*PI*u)
    }
  })
  r.s.follow(slip,'The directory',book,.486)
}

function unopened(r:Play,open:number,table:number,take:number,pack:number) {
  const quart=bottle(r.s.live,0,0,0,false)
  quart.name='The unopened whisky'
  const cloth=prop(r,'Tom’s towel')
  for(let i=0;i<16;i++) {
    const strip=box(cloth,i===2||i===13?0x904e44:0xf3e1c5,.034,.24,.008,0,.112,0)
    r.frame(p=>{
      const w=1-r.ease(p,open,table)+r.ease(p,take,pack)
      const a=(i-7.5)*.39
      strip.position.set(mix(.031*(i-7.5),.082*sin(a),w),.123*w,.084+.08*w*(cos(a)-1))
      strip.rotation.set(-half*(1-w),a*w,0,'YXZ')
    })
  }
  const target=new Vector3(1.841,.765,-.091)
  r.frame(p=>{
    const place=r.ease(p,open,table)*(1-r.ease(p,take,pack))
    quart.position.set(...r.point(T))
    quart.position.y-=.119
    quart.position.lerp(target,place)
    cloth.position.copy(quart.position)
    cloth.position.x-=.165*place
  })
}

function match(r:Play,strike:number,throwIt:number,impact:number) {
  const match=prop(r,'A match on the carpet')
  rod(match,0x775633,.003,[0,-.046,0],[0,.031,0])
  ball(match,0x702919,.004,.006,.004,0,.036,0)
  const smoke=prop(r,'The discarded cigarette')
  column(smoke,0xffefcb,.005,.079,0,0,0)
  const light=r.s.lightAt(0,0,0,0xffae49,0,1.847)
  const flame=spark(match,0,.048,0,0xffb351,.128,.874)
  const trembling=(p:number)=>.013*sin(r.since(strike)*1.46)*r.arc(p,strike,throwIt)
  for(const k of [-1,1]) r.reach(D,k<0?'right':'left',strike,throwIt,p=>
    r.local(D,.043*k+trembling(p),1.114+.027*k+trembling(p),.213))
  r.frame(p=>{
    for(const [item,side,x,z] of [[match,'rightHand',-.209,-1.373],[smoke,'leftHand',-.252,-1.334]] as const) {
      item.visible=p>=strike
      if(p<throwIt)r.follow(item,D,side)
      else {
        const u=r.progress(p,throwIt,impact)
        item.position.set(mix(-.439,x,u),1.116*(1-u)+.286*arch(u)+.017,mix(-1.916,z,u))
        item.rotation.set(half*u,1.361*u,PI*2*u)
      }
    }
    flame.visible=p>=strike&&p<4684.091
    light.position.copy(match.position)
    light.intensity=flame.visible?.263*(1-r.ease(p,impact,4684.091)):0
  })
}

/** Five places to sit and five quite different reasons for getting up.
 * Gatsby is still sitting when he makes the first declaration. */
export const plaza:Direction=r=>{
  const [enter,crowd,windows,mirror,order,bottle,table,slip,fall,offer,pick,inspect,toss,turn,ring,
    music,biloxi,toast,stare,tap,oxford,knock,serve,close,explain,watch,rise,mint,stop,quarrel,beg,
    tell,no,standNick,love,jump,land,leave,block,sit,face,fingers,scorn,approach,appeal,deny,
    remember,strike,throwIt,impact,sob,blink,wince,turnBack,panic,effort,threat,charge,anger,chin,look,
    defend,recoil,despair,home,go,exit,stand,pack,ask,birthday,thirty]=r.script(
    [4407,'File into the hired parlour, keeping close to the doorway.'],
    [4410.727,'Crowd the baffled clerk, all speaking at once.'],
    [4420.338,'Nick opens both leaves to admit the hot air.'],
    [4420.671,'Daisy turns her back on everyone and fixes her hair before the mirror.'],
    [4428,'Ask for another open window without turning.'],
    [4437,'Tom unrolls the towel around the whisky.'],
    [4437.771,'Put the unopened bottle on the table.'],
    [4443.223,'The directory breaks free of its nail.'],
    [4443.527,'It hits the floor; Jordan murmurs an apology.'],
    [4447,'Nick starts toward it.'],
    [4449,'Gatsby gets there first.'],
    [4449.319,'Examine the pieces of string.'],
    [4449.746,'Toss the directory onto the spare chair.'],
    [4458,'Daisy spins round on Tom.'],
    [4462,'Tom lifts the receiver.'],
    [4462.547,'Turn toward the sound of a wedding below.'],
    [4471,'Daisy and Jordan reconstruct the Biloxi episode across the room.'],
    [4487,'The cheer at the windows briefly interrupts them.'],
    [4511,'Tom and Nick exchange a blank look.'],
    [4517,'Gatsby’s shoe drums the floor and attracts Tom’s eye.'],
    [4519,'Tom opens his Oxford cross-examination.'],
    [4531,'A knock at the door breaks the pause.'],
    [4531.227,'The waiter slips through with ice and crushed mint.'],
    [4531.578,'Ease the door shut; nobody thanks him.'],
    [4539,'Gatsby supplies the dates.'],
    [4542,'Tom scans the room, finding everybody intent on Gatsby.'],
    [4552,'Daisy rises from the sofa and goes to the table.'],
    [4554,'Touch the mint and offer to make a julep.'],
    [4557,'Tom stops her before she can open the bottle.'],
    [4562,'Face Gatsby squarely at last.'],
    [4566,'Daisy looks desperately between them.'],
    [4589,'Gatsby straightens to make his announcement.'],
    [4592,'Daisy interrupts and gestures toward the door.'],
    [4595,'Nick gets up to take her side.'],
    [4599,'Gatsby tells Tom whom Daisy loves.'],
    [4604,'Spring from the seat.'],
    [4604.618,'Land clear of it and advance on Tom.'],
    [4610,'Jordan rises and tries to leave with Nick.'],
    [4610.412,'Both men bar the departure with outstretched arms.'],
    [4615,'Daisy returns reluctantly to the couch.'],
    [4621,'Tom turns on her.'],
    [4630,'He taps his fingertips together and leans back in his chair.'],
    [4647,'Daisy turns to Nick with a low, scornful question.'],
    [4652,'Gatsby crosses and stands beside her.'],
    [4662,'Daisy appeals silently to the two witnesses.'],
    [4667,'Look down and make the reluctant denial.'],
    [4676,'Tom’s tone softens; Daisy looks at Gatsby.'],
    [4679.374,'Attempt to light a cigarette with shaking hands.'],
    [4679.72,'Fling the burning match and cigarette away together.'],
    [4679.942,'Both settle on the carpet and the flame goes out.'],
    [4684.603,'Break into sobs and admit to loving both men.'],
    [4688,'Gatsby blinks hard in disbelief.'],
    [4696,'Recoil from Tom’s account of their marriage.'],
    [4706,'Daisy turns back toward her husband.'],
    [4713,'Gatsby tries to cut him off.'],
    [4723,'Daisy confirms her intention with visible effort.'],
    [4725,'Tom leans over Gatsby with the accusation.'],
    [4738,'Turn to Nick and Jordan to deliver the drugstore charges.'],
    [4754,'Tom lashes out at Gatsby’s habitual address.'],
    [4764.216,'Jordan resumes balancing something invisible on her chin.'],
    [4764.409,'Nick catches the terrible stillness of Gatsby’s face.'],
    [4772,'Gatsby turns from his accuser to protest to Daisy.'],
    [4772.328,'She draws further into the cushions with every word.'],
    [4772.546,'Leave the hand reaching across a gap that cannot close.'],
    [4782,'Daisy begs Tom to end the scene.'],
    [4787,'He sends them home together, pointing to the hall.'],
    [4795,'They disappear through the doorway without answering.'],
    [4798,'Tom rises to retrieve the unopened bottle.'],
    [4798.816,'Roll the towel back around it.'],
    [4801,'Offer it first to Jordan, then to Nick.'],
    [4811,'Nick declines, remembering his birthday.'],
    [4813,'Turn away from the others and look out.'])
  const seats=[
    [1.528,-.526,-1.463],[-1.928,.768,1.83],[-3.442,-.181,1.516],
  ]
  for(const [i,[x,z,yaw]] of seats.entries()){
    const seat=put(r.s.live,chair(),x,0,z,yaw)
    seat.name=`${[G,T,N][i]} · Plaza chair`
    r.block(seat,.518,.521)
  }
  standTable(r)
  actor(r.s,'guest',.452,1.976,PI,'idle',{name:porter,color:'#71573e'})
  r.move(porter,[enter,'listen'],[crowd,'brace'],[4420,'walk'],[windows,'idle',[.387,6.812],0])
  r.hide(porter,windows)
  r.move(D,[enter,'walk',[.136,.843]],[crowd,'listen',[.029,1.073],porter],[4420,'walk'],
    [windows,'walk',[-2.697,-1.14]],[mirror,'idle',[-.031,-3.576],PI],[order,'idle'],
    [turn,'listen',undefined,T],[ring,'walk'],[music,'sit',[-.557,-2.14],.228],
    [biloxi,'sit',undefined,J],[toast,'sit',undefined,-.772],[stare,'sit',undefined,N],
    [oxford,'sit',undefined,G],[watch,'sit',undefined,G,0,.086],
    [rise,'walk',[-.313,-1.598]],[mint,'idle',[1.346,-.671],[1.876,.195]],
    [stop,'idle',undefined,T],[beg,'listen',undefined,G],[4566.491,'listen',undefined,T],
    [no,'reach',undefined,[0,7.617]],[love,'idle',undefined,G],[jump,'brace'],
    [block,'walk'],[sit,'sit',[-.557,-2.14],.17],[face,'sit',undefined,T],[scorn,'sit',undefined,N],
    [approach,'sit',undefined,.702],[appeal,'sit',undefined,J],[4662.436,'sit',undefined,N],
    [deny,'sit',undefined,T,0,.122],[remember,'sit',undefined,G],[strike,'sit',undefined,.104],
    [throwIt,'sit',undefined,.12,0,.144],[4684,'sit',undefined,G],[sob,'sitWeep',undefined,.217],
    [turnBack,'sit',undefined,T],[effort,'sit',undefined,T,0,.154],[threat,'sitWeep'],
    [charge,'sit',undefined,T],[anger,'sit',undefined,G],[defend,'sit',undefined,G],
    [recoil,'sitWeep',[-.911,-2.173],.628,0,.174,-.079],[despair,'sitWeep',[-1.528,-2.173],.625,0,.251],
    [home,'sit',undefined,T],[go,'walk',[-1.134,-1.677]],
    [4792,'walk',[-.223,2.329]],[exit,'idle',[-.168,7.263],0])
  r.hide(D,exit)
  r.move(J,[enter,'walk',[1.497,.681]],[crowd,'listen',[1.338,1.149],porter],[windows,'walk'],
    [4425,'idle',[2.991,.429],D],[fall,'listen',undefined,[ -2.465,6.974]],
    [turn,'walk'],[music,'sit',[3.65,-.424],-half],[biloxi,'sit',undefined,D],
    [toast,'sit',undefined,-2.13],[stare,'sit',undefined,T],[oxford,'sit',undefined,G],
    [rise,'sit',undefined,D],[no,'sit',undefined,T],[leave,'walk',[3.009,-.173]],
    [block,'idle',[1.051,2.591],T],[sit,'listen',undefined,D],[fingers,'walk'],
    [4633,'sit',[3.65,-.424],-half],[scorn,'sit',undefined,D],[blink,'sit',undefined,G],
    [chin,'sit',undefined,-1.776,0,-.139],[defend,'sit',undefined,G],[go,'sit',undefined,[0,7.1]],[ask,'sit',undefined,T])
  r.move(N,[enter,'walk',[-1.124,1.037]],[crowd,'listen',[-.657,1.894],porter],[4410.924,'walk'],
    [windows,'pull',[-3.542,-3.883],PI],[order,'idle',undefined,D],[slip,'idle',undefined,[-4.227,7.326]],
    [offer,'walk'],[pick,'idle',[-2.477,3.681],G],[toss,'walk'],
    [music,'sit',[-3.442,-.181],1.516],[biloxi,'sit',undefined,J],[stare,'sit',undefined,T],
    [tap,'sit',undefined,G],[watch,'sit',undefined,G,0,.093],[rise,'sit',undefined,D],
    [standNick,'walk',[-2.942,-.189]],[love,'idle',[-2.714,.088],G],[leave,'walk'],
    [block,'idle',[-.621,2.682],T],[sit,'listen',undefined,D],[scorn,'listen',undefined,D],
    [appeal,'idle',undefined,D],[charge,'listen',undefined,T],[chin,'listen',undefined,J],
    [look,'listen',undefined,G],[recoil,'idle',undefined,D],[exit,'idle',undefined,[0,7.636]],
    [ask,'idle',undefined,T,0,.124],[4807,'listen',undefined,T],[birthday,'idle',undefined,[-3.49,-4.07]],
    [thirty,'walk'],[4813.94,'idle',[-2.413,-1.079],PI])
  r.move(T,[enter,'walk',[-1.766,1.59]],[crowd,'listen',[-.647,2.281],porter],
    [4420,'walk'],[mirror,'idle',[1.081,.998],D],[bottle,'pull',[1.489,.707],[1.841,-.091]],
    [table,'listen',undefined,G],[slip,'idle',undefined,[-3.81,7.178]],
    [4452,'listen',undefined,G],[turn,'walk'],[ring,'phone',[3.144,.665],[3.72,.52]],
    [music,'phone'],[4468,'walk'],[biloxi,'idle',[-1.389,.133],D],
    [toast,'walk'],[stare,'idle',[-2.237,-.302],N],[tap,'idle',undefined,G],
    [oxford,'listen'],[knock,'idle',undefined,[0,7.2]],[close,'listen',undefined,G],
    [watch,'listen',undefined,N],[4542.46,'listen',undefined,J],[4545,'listen',undefined,G],
    [stop,'walk'],[quarrel,'argue',[.331,.221],G],[beg,'listen',undefined,D],
    [4569,'argue',undefined,G],[4576,'idle'],[4581,'argue'],[tell,'listen',undefined,G],
    [love,'idle',undefined,G],[4602,'argue'],[land,'idle',[-.739,.514],G],
    [block,'reach',[-.781,1.481],N],[sit,'walk'],[face,'sit',[-1.928,.768],D],
    [fingers,'sit',undefined,G,0,-.114],[4633,'sit',undefined,G,0,.169],
    [4641,'sit',undefined,D],[deny,'sit',undefined,D,0,.113],[remember,'sit',undefined,D],
    [4692,'sit',undefined,G],[turnBack,'sit',undefined,D],[4716,'sit',undefined,G,0,-.087],
    [threat,'walk',[-1.521,.726]],[4725.368,'argue',[-.243,-.369],G,0,.129],
    [charge,'argue',undefined,N],[4744,'idle',undefined,G],[anger,'argue'],
    [4760,'walk'],[look,'sit',[-1.928,.768],G],[home,'sit',undefined,D],[go,'sit',undefined,.472],
    [stand,'walk',[-1.471,.811]],[4798.656,'pull',[1.351,.536],[1.841,-.091]],
    [pack,'idle'],[ask,'listen',undefined,J],[4803,'listen',undefined,N],[birthday,'idle'])
  r.move(G,[enter,'walk',[.963,.063]],[crowd,'listen',[.832,1.014],porter],[windows,'walk'],
    [bottle,'idle',[.037,-.347],T],[4440,'listen'],[slip,'walk'],
    [fall,'walk',[-1.522,2.741]],[pick,'kneel',[-2.411,6.423],0,0,.44],[inspect,'idle',[-2.463,6.181],0],
    [toss,'reach',undefined,[ -2.01,5.647]],[4452,'walk'],[turn,'walk',[-.877,2.434]],
    [music,'sit',[1.528,-.526],-1.463],[tap,'sit',undefined,T],[explain,'sit',undefined,T,0,.124],
    [rise,'sit',undefined,D],[quarrel,'sit',undefined,T],[tell,'sit',undefined,T,0,.137],
    [love,'sit',undefined,T],[jump,'jump',[1.197,-.557],T,.083],[4604.324,'jump',[.962,-.441],T,.384],
    [land,'brace',[.713,-.356],T,0],[4606,'argue',[.661,.086],T],
    [leave,'walk'],[block,'reach',[1.324,1.453],J],[sit,'listen',undefined,T],
    [face,'listen',undefined,D],[fingers,'listen',undefined,T],[scorn,'listen',undefined,D],
    [approach,'walk'],[4654,'listen',[.387,-1.433],D,0,.132],
    [deny,'listen',undefined,T],[remember,'idle',undefined,D],[blink,'idle',undefined,D,0,-.07],
    [wince,'brace',[.616,-1.264],T,0,-.085],[4698,'listen',undefined,T],[panic,'listen',undefined,D],
    [4719,'listen',undefined,T],[threat,'brace'],[4736,'listen'],[charge,'idle',undefined,T],
    [4751,'listen'],[anger,'idle'],[look,'idle',undefined,T,0,.073],[defend,'talk',undefined,D],
    [recoil,'talk',[.219,-1.371],D],[despair,'reach',[-.028,-1.326],D],[home,'idle',undefined,D],
    [go,'walk'],[4792,'walk',[.717,1.732]],[exit,'idle',[.741,6.859]])
  r.hide(G,exit)
  for(const k of [-1,1]){
    const sash=r.object(k<0?'Right French window':'Left French window')
    r.before(p=>{sash.rotation.y=-k*1.11*r.ease(p,windows,mirror)})
    r.reach(N,k<0?'left':'right',windows,mirror,[-3.49+.156*k,1.19,-4.491])
    r.reach(T,k<0?'right':'left',fingers,4633,()=>r.local(T,k*(.036+.014*cos(r.articulation*15)),.944,.313))
  }
  const handle=door(r,[enter,1.422],[4420,0],[knock,0],[serve,1.411],[close,0],[go,0],[4792,1.44],[exit,1.44],[stand,0])
  r.move(waiter,[enter,'idle'],[tap,'walk'],[knock,'reach',[-.413,7.353],0],
    [serve,'walk'],[4531.418,'idle',[.638,.977],[1.87,.038]],[close,'idle',[.257,6.922],0],
    [4535,'walk'],[4539,'idle',[-6.334,6.334]])
  r.reach(waiter,'right',knock,serve,handle)
  const tray=prop(r,'Crushed mint and ice')
  column(tray,metal(),.158,.022,0,.031,0)
  for(let j=0;j<21;j++)box(tray,j%2?0x648843:0xc9eff7,.039,.031,.036,.092*sin(j),.048+.03*(j%3),.073*cos(3*j)).rotation.y=j
  r.reach(waiter,'left',serve,4531.518,()=>r.local(waiter,.144,1.096,.34))
  hold(r,tray,waiter,serve,4531.518,'leftHand')
  r.frame(p=>{
    if(p>=4531.518) {tray.visible=true;tray.position.set(1.789,.749,.257);tray.rotation.set(0,0,0)}
    if(p>=tap&&p<oxford){
      r.part(G,'footR').rotation.x+=.282*Math.abs(sin(r.since(tap)*.62))
    }
    if(p>=4639&&p<4641)r.part(G,'head').rotation.y+=.247*sin(.46*r.since(4639))
    if(p>=chin&&p<defend)r.part(J,'head').rotation.x-=.123
  })
  r.reach(D,'left',mirror,order,()=>r.local(D,.104,1.579,.021))
  r.reach(D,'right',mint,stop,[1.746,.828,.192])
  r.reach(T,'right',bottle,table,[1.794,.871,.086])
  r.reach(T,'right',4798.56,pack,[1.844,.895,.071])
  directory(r,slip,fall,pick,inspect,toss)
  unopened(r,bottle,table,4798.562,pack)
  match(r,strike,throwIt,impact)
  phone(r,[3.72,.52],[ring,4468,T])
  expression(r,G,'blink',p=>p>=blink&&p<4690?arch(r.progress(p,blink,4690)):undefined)
  expression(r,G,'brow',p=>p>=4758&&p<defend?-.714:undefined)
  expression(r,D,'grief',p=>p>=sob&&p<go?.749:undefined)
  expression(r,D,'smile',p=>p>=rise&&p<mint?.267:undefined)
  r.say([crowd,T,D,N,J,G],[4420],[4425,J],[order,D],[4430,T],[4432,D],[4434,T],[bottle],[4440,G],[4443],
    [4443.589,J],[offer,N],[pick,G],[inspect],[4452,T],[4454,G],[4456,T],[turn,D],[ring,T],[music],[4466,J],
    [4468,D],[biloxi,T],[4473,D],[4476,J],[4482,N],[4484,J],[toast],[4491,D],[4494,J],[4496,T],[4499,D],
    [4502,T],[4506],[4508,J],[stare],[4513,N],[4515,T],[tap],[oxford,T],[4521,G],[4523,T],[4525,G],[4527],
    [4529,T],[knock],[4531.491,waiter],[close],[4535,G],[4537,T],[explain,G],[watch],[4545,G],[4549],[mint,D],
    [stop,T],[4560,G],[quarrel,T],[4564],[beg,D],[4569,T],[4576],[4579,J],[4581,T],[4585],[tell,G],[no,D],
    [standNick,N],[4597,T],[love,G],[4602,T],[jump],[4606,G],[leave],[block,T,G],[sit,T],[4618,G],[face],[4623,T],
    [4625,G],[fingers,T],[4639,G],[4641,T],[scorn,D],[approach],[4654,G],[4658,D],[4660,G],[appeal],[deny,D],
    [4669,T],[4671,D],[4673],[remember,T],[4679,D],[throwIt],[4684,D],[blink],[4690,G],[4692,T],[wince],
    [4698,G],[4701,D],[4704,T],[turnBack],[4708,D],[4710,T],[panic,G],[4716,T],[4719,G],[4721,T],[effort,D],
    [threat,T],[4729,D],[4731,T],[4736,G],[charge,T],[4744,G],[4747,T],[4751,G],[anger,T],[4758],[4760,T],
    [4764],[defend,G],[despair],[home,D],[4784],[go,T],[4789],[4792,T],[exit],[ask,T],[4803],[4805,T],
    [4807,N],[4809,T],[birthday,N],[thirty])
  r.s.follow(enter,D,r.object(D))
  r.s.follow(pick,G,r.object(G),1.39)
  r.s.follow(serve,waiter,r.object(waiter))
  r.s.follow(explain,G,r.object(G),1.48)
  r.s.follow(rise,D,r.object(D))
  r.s.follow(strike,D,r.object(D),1.47)
  r.s.follow(stand,T,r.object(T))
  r.s.follow(birthday,N,r.object(N))
}

function standTable(r:Play) {
  const top=prop(r,'The julep table',1.961,0,.137)
  column(top,0x8b593c,.434,.042,0,.726,0)
  column(top,0x67432d,.071,.712,0,.357,0)
  column(top,metal(),.304,.037,0,.021,0)
  r.block(top,.871,.871)
}
