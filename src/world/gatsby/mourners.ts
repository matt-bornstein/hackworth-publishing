import { PointLight } from 'three'
import { chair, telephone } from '../../furniture'
import { actor, ivory, linen, navy } from '../acting'
import { travelCase } from '../grounds/sculpture'
import { print } from '../interiors/studio'
import { ball, box, column, group, metal, put, rod } from '../workshop'
import { door, expression, fold, hold, phone, prop, stand } from './props'
import { B, D, G, H, N, PI, T, W, cos, half, sin, type Direction, type Play } from './score'

function boys(r:Play,enter:number,go:number,end:number) {
  for(const k of [-1,1]) {
    const boy=actor(r.s,'guest',k*.532,4.956,PI,'walk',{name:'Boys at the gate',scale:.717,color:k<0?'#684938':'#677467'})
    const id=r.identify(k<0?'Older boy':'Younger boy',boy)
    if(r.s.id==='reporters')
      r.move(id,[enter,'run',[-7.516,12.847+k*.838]],[go,'idle',[-1.783+k*.462,4.236],[-10,2]],[end,'idle',[-4+k*.446,2.517]])
    else
      r.move(id,[enter,'walk',[k*.53,7.446]],[go,'idle',[k*.47,5.324],N],
        [5929.806,'walk'],[end,'idle',[k*.551,7.667]])
    r.show(id,enter,end)
  }
}

function earpiece(r:Play,id:string,from:number,to:number) {
  const ear=prop(r,`${id} · receiver`)
  column(ear,0x211e21,.023,.167,0,0,0)
  column(ear,metal(),.041,.036,0,.072,0).rotation.z=half
  hold(r,ear,id,from,to)
}

const reporters:Direction=r=>{
  const journalist='The press', officer='The policeman', detective='A detective', sister='Catherine'
  const greek='Michaelis', examiner='The coroner'
  const [arrival,run,rope,bypass,stop,word,report,testify,look,swear,cry,leave,call,alone]=r.script(
    [5766,'Nick looks back at a day of relentless callers.'],
    [5766.128,'Flashbulbs pop; the reporters rush the mansion.'],
    [5766.294,'The policeman stretches the cordon across the gate.'],
    [5766.423,'Two boys circle it through the neighbouring yard.'],
    [5766.534,'Stop to stare toward the pool.'],
    [5766.651,'The detective bends over the still figure of Wilson.'],
    [5766.851,'The newspapermen crowd in to write down his verdict.'],
    [5777.1,'At the inquest Michaelis turns toward the coroner.'],
    [5777.365,'Catherine meets the examiner’s gaze.'],
    [5777.524,'Raise a hand and swear to her sister’s fidelity.'],
    [5777.704,'Break down into the handkerchief.'],
    [5791,'Nick disengages from the group.'],
    [5791.18,'Telephone the village and turn back to a new wave of questions.'],
    [5791.533,'Stand watch alone at Gatsby’s door.'])
  const ropeLine=r.object('The police cordon')
  r.block(ropeLine,4.769,.051)
  r.before(p=>{
    ropeLine.visible=p>=rope
    ropeLine.scale.x=.012+.988*r.ease(p,rope,bypass)
    ropeLine.position.x=-2.356+2.356*ropeLine.scale.x
  })
  boys(r,bypass,stop,testify)
  actor(r.s,'george',-2.618,2.066,half,'idle',{name:W,parent:r.s.live})
  r.move(W,[arrival,'idle',[-2.614,2.061],-half,.171,-half])
  r.still(W,arrival)
  r.hide(W,testify)
  expression(r,W,'blink',()=>1)
  actor(r.s,'lady',1.614,1.781,PI,'listen',{name:sister,color:'#715672'})
  actor(r.s,'guest',1.358,-1.371,0,'listen',{name:greek,color:'#855f48'})
  actor(r.s,'guest',-.491,-.841,0,'listen',{name:examiner,color:navy,prop:'letter'})
  r.move(N,[arrival,'idle',[-.831,.144],journalist],[run,'walk'],[rope,'idle',[-1.313,3.929],officer],
    [word,'listen',[-1.479,1.036],detective],[testify,'walk'],[look,'listen',[-1.564,-.26],sister],
    [leave,'walk'],[call,'phone',[-.747,-2.353],-half],[5791.361,'listen',undefined,journalist],
    [alone,'walk'],[5791.914,'idle',[-.116,-3.627],PI,.36])
  earpiece(r,N,call,5791.361)
  r.move(journalist,[arrival,'listen',[.854,-.176],N],[run,'run'],[rope,'idle',[.281,-3.085],PI,.24],
    [stop,'walk'],[word,'idle',[-2.761,.911],detective,0],[report,'idle',undefined,detective,0,.126],
    [testify,'listen',undefined,greek],[call,'walk'],[5791.361,'listen',[-1.276,-.921],N],[alone,'walk'],[5791.938,'idle',[.418,6.322]])
  const correspondent=r.identify('The second reporter',r.s.directions.find(d=>d.line===5777)!.anchor)
  r.move(correspondent,[arrival,'walk',[-3.614,4.147]],[run,'idle',[-2.871,1.841],journalist],
    [word,'walk'],[report,'idle',[-1.254,1.621],detective],[testify,'listen',undefined,greek],
    [swear,'listen',undefined,sister],[leave,'walk'],[alone,'idle',[1.539,2.139],N])
  r.move(officer,[arrival,'walk',[-2.332,9.861]],[rope,'walk'],[bypass,'idle',[2.31,9.938],0],
    [stop,'walk'],[word,'idle',[.511,9.749],0])
  r.reach(officer,'left',rope,bypass,()=>[ropeLine.position.x+2.371*ropeLine.scale.x,1.176,10.26])
  r.move(detective,[arrival,'walk',[1.861,7.725]],[stop,'walk',[-.534,3.642]],
    [word,'kneel',[-1.985,2.794],[-1.756,2.062],0,.144],[report,'listen',undefined,journalist],
    [testify,'walk'],[swear,'idle',[-3.187,1.21],sister])
  for(const [i,id] of r.company('A photographer').entries()) {
    const flash=new PointLight(0xfff8ef,0,12)
    flash.position.set(i?7.001:-7.001,1.934,i?6.798:.621)
    r.s.live.add(flash)
    r.move(id,[arrival,'idle'],[run,'reach'],[rope,'idle'],[report,'reach'],[testify,'idle'])
    r.frame(p=>{flash.intensity=69*r.arc(p,run+i*.064,run+.031+i*.064)+58*r.arc(p,report,5766.888)})
  }
  r.move(greek,[testify,'listen',[.833,-.476],examiner],[look,'listen',undefined,sister])
  r.move(examiner,[testify,'listen',undefined,greek],[look,'listen',undefined,sister])
  r.move(sister,[testify,'walk'],[look,'idle',[.366,.053],examiner],[swear,'listen'],[cry,'weep'])
  for(const id of [greek,examiner,sister])r.show(id,testify,leave)
  hold(r,box(r.s.live,0xf3e7d7,.126,.102,.019,0,0,0),sister,cry,leave)
  r.reach(sister,'right',swear,cry,()=>r.local(sister,-.334,1.507,.266))
  r.say([word,detective],[report],[testify,greek],[look],[swear,sister],[cry],[call,N],[5791.361,journalist],[alone])
  r.s.follow(rope,'At the gate',r.object(officer))
  r.s.follow(word,detective,r.object(detective),1.287)
  r.s.follow(testify,greek,r.object(greek));r.s.follow(look,sister,r.object(sister))
  r.s.follow(leave,N,r.object(N))
}

const calls:Direction=r=>{
  const butler='The butler with Wolfshiem’s letter',official='An official'
  const information='The information operator', slagle='Slagle'
  const [dial,leave,ask,stop,search,number,again,fail,returning,sheet,pull,open,cody,send,wait,answer,read,
    postscript,bell,voice,warning,interrupt,silence,click]=r.script(
    [5800,'Nick takes up the desk receiver to ask for Daisy.'],
    [5800.556,'Tom and Daisy hurry away from the house with their bags.'],
    [5804,'Question the unseen servant about a forwarding address.'],
    [5816,'Set the receiver down and turn toward the closed room.'],
    [5820,'Search the phone book; the butler supplies a Broadway address.'],
    [5820.469,'Call Information and wait for a number.'],
    [5825,'Ask the operator to ring once more.'],
    [5831,'She takes her hand away from the switchboard.'],
    [5833,'Nick returns to the officials in the drawing room.'],
    [5833.56,'Draw back the sheet a little and recoil.'],
    [5841,'Break away from the official’s questions.'],
    [5841.325,'Slide the unlocked drawer out to its stop.'],
    [5841.627,'Look up at the portrait of Dan Cody.'],
    [5847,'Send the butler off with a sealed letter.'],
    [5847.339,'Wait in vain for a wire, watching the door.'],
    [5847.738,'Take Wolfshiem’s reply from the messenger.'],
    [5857,'Unfold it at the desk and read.'],
    [5870,'Turn down the corner to inspect the hasty addition.'],
    [5874,'Jump for the phone at the Chicago call.'],
    [5874.616,'The wrong voice makes Nick straighten.'],
    [5886,'Slagle hurries through his warning.'],
    [5891,'Nick cuts across him to give the news.'],
    [5894,'Wait through the silence at the other end.'],
    [5894.814,'The other receiver drops with a sudden click.'])
  actor(r.s,'tom',3.827,3.46,0,'walk',{prop:'suitcase'})
  actor(r.s,'daisy',2.997,3.117,0,'walk',{prop:'suitcase',color:ivory})
  r.move(T,[leave,'walk'],[ask,'idle',[.52,7.226],0])
  r.move(D,[leave,'walk'],[ask,'idle',[-.493,7.192],0])
  r.show(T,leave,ask);r.show(D,leave,ask)
  actor(r.s,'guest',3.917,1.844,-1.836,'phone',{name:slagle,color:'#5d5653'})
  actor(r.s,'lady',-3.714,1.468,1.721,'phone',{name:information,color:'#6a625d'})
  r.move(information,[number,'phone'],[again,'reach'],[fail,'idle'])
  r.show(information,number,returning);earpiece(r,information,number,fail)
  r.move(slagle,[voice,'phone'],[warning,'phone',undefined,-1.716,0,.143],
    [interrupt,'phone',undefined,-1.619,0,-.072],[silence,'idle'],[click,'brace'])
  r.show(slagle,voice,click);earpiece(r,slagle,voice,click)
  const bier=stand(r,'The sheet in the drawing room',[10.11,.628,5.063],.845,2.04)
  actor(r.s,'gatsby',10.13,5.897,0,'idle',{y:.806,color:ivory,parent:r.s.live})
  r.move(G,[dial,'idle',undefined,0,.802,-half])
  r.still(G,dial)
  expression(r,G,'blink',()=>1)
  const drape=ball(bier,0xece8d5,.418,.338,1.039,0,.131,.019)
  r.frame(p=>{drape.position.z=.019+.392*r.arc(p,sheet,pull)})
  r.move(N,[dial,'sit'],[ask,'sit',undefined,-.289],[stop,'sit',undefined,.782],
    [search,'read'],[number,'sit'],[again,'sit',undefined,-.218,0,.109],[returning,'walk',[-.578,-1.612]],
    [5833.21,'walk',[-1.56,.424]],[5833.391,'walk',[4.414,6.397]],
    [sheet,'idle',[9.447,4.748],G],[pull,'walk'],[5841.134,'walk',[5.399,6.321]],
    [5841.232,'walk',[-1.179,.217]],[open,'pull',[-.458,-1.934],[.08,-1.029],0,.252],
    [cody,'idle',undefined,[.072,-4.174],0,-.136],[send,'idle',[-1.168,-1.273],butler],
    [wait,'sit',[.092,-1.8],.243],[answer,'sit',undefined,-.987],
    [read,'read',undefined,.013],[postscript,'read',undefined,.022,0,.104],[bell,'sit',undefined,-.441,0,-.062],
    [voice,'sit',undefined,-.271],[interrupt,'sit',undefined,-.212,0,.118],[silence,'sit'],[click,'idle',[-.516,-1.642]])
  r.move(butler,[dial,'listen'],[stop,'walk'],[search,'reach',[-1.136,-1.453],N],
    [number,'walk'],[returning,'idle',[-2.114,1.318],N],[cody,'walk'],[send,'idle',[-1.748,-.432],N],
    [5847.129,'walk'],[wait,'idle',[.148,6.978]],[5847.558,'walk',[-.178,6.931]],
    [answer,'reach',[-1.039,-1.802],N],[read,'walk'],[5857.341,'idle',[-.583,3.449],N])
  r.hide(butler,wait,5847.558)
  r.move(official,[dial,'idle',[11.044,4.997],G],[sheet,'reach',undefined,G,0,.134],
    [5838,'brace'],[pull,'listen',undefined,N])
  r.reach(official,'right',sheet,5838,[10.275,.958,4.683])
  r.move('A reporter with a cable form',[returning,'walk'],[sheet,'idle',[9.476,5.873],G],[pull,'listen',undefined,N])
  phone(r,[-.44,-1.043],[dial,stop,N],[number,returning,N],[bell,click,N])
  for(const [a,b] of [[dial,stop],[number,returning],[bell,click]])r.reach(N,'right',a,b,()=>r.local(N,-.127,1.142,.078))
  const drawer=prop(r,'The unlocked drawer')
  box(drawer,0x835031,.721,.143,.397,0,0,0)
  box(drawer,metal(),.127,.027,.069,0,0,-.216)
  r.path(drawer,[dial,.08,-1.212,.562],[open,.08,-1.212],[5841.536,.08,-1.567],[cody,.08,-1.567],[send,.08,-1.212])
  r.join(N,butler,send,5847.127,[-1.49,1.144,-.818])
  r.join(N,butler,answer,5847.913,[-.51,1.061,-1.703])
  const letter=fold(r,'The refusal from Broadway')
  r.frame(p=>{
    letter.visible=p>=send&&p<bell&&!(p>=wait&&p<5847.661)
    r.follow(letter,p>=5847.82||p<5847.075?N:butler)
    if(p>=postscript)letter.rotateZ(-.31)
  })
  r.say([dial,N],[leave],[ask,N],[5806],[5808,N],[5810],[5812,N],[5814],[stop],[search,butler],
    [number,N],[5820.802],[again,N],[5827,information],[5829,N],[fail,information],[returning],
    [pull,official],[5841.127],[send,N],[5847.32],[bell,information],[voice],[5878,slagle],[5880,N],
    [5882,slagle],[5884,N],[warning,slagle],[interrupt,N],[silence])
  r.s.follow(sheet,'The drawing room',bier,.836);r.s.follow(open,N,r.object(N))
  r.s.follow(read,'Wolfshiem’s reply',letter,.278);r.s.follow(bell,N,r.object(N),1.474)
}

const father:Direction=r=>{
  const servant='A servant on duty', suit='Henry without his ulster',shirt='Henry in shirtsleeves', k='Klipspringer'
  const [wire,arrive,bag,beard,coat,sit,milk,spill,story,glance,ask,lead,boysIn,out,look,pride,change,correct,
    shake,touch,bed,sleep,call,hope,doubt,shoes,hang,alone]=r.script(
    [5899,'Open the telegram from Minnesota.'],
    [5903,'Receive the old man still bundled in his ulster.'],
    [5903.293,'Take both the bag and the umbrella.'],
    [5903.402,'He pulls at his beard as Nick tries to free the collar.'],
    [5903.618,'Help him out of the ulster and support him to the sofa.'],
    [5903.794,'Make him sit before his legs give way.'],
    [5903.86,'The servant presents milk to his unsteady hand.'],
    [5903.931,'Milk spills over the edge of the glass.'],
    [5912,'He indicates the paper that sent him east.'],
    [5917,'His eyes wander round the hall.'],
    [5927,'Ask urgently for his son.'],
    [5929,'Nick leads him aside and leaves him alone.'],
    [5929.351,'Warn the boys away from the steps.'],
    [5934,'Henry returns with his mouth open, still weeping.'],
    [5934.405,'For the first time, look upward at the great height of the room.'],
    [5934.583,'Pride begins to displace the grief.'],
    [5934.887,'Leave the coat and vest behind.'],
    [5946,'Correct Nick crisply with the family name.'],
    [5950,'Shake the head at the proposal to go West.'],
    [5960,'Tap his temple and watch Nick nod.'],
    [5967,'Fumble at the coverlet and lie down stiffly.'],
    [5967.809,'Fall immediately asleep.'],
    [5970,'Nick answers a nervous caller.'],
    [5975,'Klipspringer finally gives his name.'],
    [5988,'Nick’s relief gives way to suspicion.'],
    [6004,'The caller asks only for his tennis shoes.'],
    [6009,'Cut off the address with a sharp click.'],
    [6011,'Leave the shoes where they are and turn away.'])
  actor(r.s,'henry',.627,-.242,0,'listen',{name:suit})
  actor(r.s,'henry',.914,-.78,0,'listen',{name:shirt})
  actor(r.s,'guest',-2.763,1.428,.928,'phone',{name:k,color:linen})
  boys(r,boysIn,5929.566,out)
  r.s.view(-1.568,3.182,-.521,-.371,1.277)
  const standPhone=stand(r,'The hall telephone',[.434,.739,1.579],.62,.591)
  const set=put(standPhone,telephone(),0,0,0)
  r.s.fixed.attach(set)
  phone(r,[.434,1.579],[call,hang,N])
  const cot=stand(r,'The embroidered coverlet',[1.106,.633,3.844],2.253,1.262)
  for(let i=-6;i<=6;i++)box(cot,i%2?0xe3dbbd:0xf8f0d3,.179,.06,1.247,.164*i,.023,0)
  r.move(H,[wire,'idle',[.231,6.543],PI],[arrive,'walk',[.681,4.946]],[bag,'idle',[.877,.023],N],
    [beard,'weep'],[coat,'idle',[1.177,-.581],N,0,.181])
  r.show(H,arrive,coat)
  r.move(suit,[coat,'walk',[1.177,-.581]],[sit,'sit',[1.966,-1.819],-.254],
    [milk,'sit'],[spill,'sit',undefined,-.453,0,.123],[story,'sit',undefined,N],
    [glance,'sit',undefined,-.812],[5919,'sit',undefined,.774],[ask,'sit',undefined,N],
    [lead,'walk',[1.347,-1.269]],[boysIn,'idle',[5.46,-.921],half],[out,'walk',[5.37,-.966]],
    [look,'idle',[2.636,.516],-.897,0,-.14],[pride,'listen',undefined,N],[5934.761,'walk'],
    [change,'idle',[.741,2.834],N])
  r.show(suit,coat,change);r.hide(suit,boysIn,out)
  r.move(shirt,[change,'listen',[.741,2.834],N],[correct,'idle',undefined,N,0,-.083],
    [shake,'listen'],[touch,'listen'],[bed,'pull',[.312,3.014],[.837,3.811]],
    [5967.511,'sit',[.327,3.575],-.697,.23],[sleep,'idle',[.351,3.856],-half,.829,-half])
  r.show(shirt,change)
  r.move(N,[wire,'idle',[-.69,-.86],.42,0,.155],[arrive,'walk'],
    [bag,'listen',[-.142,.017],H],[beard,'pull',[.152,-.112],H],
    [coat,'walk'],[sit,'listen',[1.184,-.679],suit],[milk,'listen',undefined,servant],
    [story,'listen',undefined,suit],[lead,'walk'],[boysIn,'walk',[4.123,-.832]],
    [5929.613,'idle',[.142,4.237],0],[out,'walk'],[look,'idle',[1.56,.661],suit],
    [change,'idle',[-.336,2.643],shirt],[touch,'listen',undefined,shirt,0,.134],
    [sleep,'walk'],[call,'phone',[-.151,1.782],[.434,1.579]],
    [hope,'phone'],[doubt,'phone',undefined,.843,0,-.053],[shoes,'phone',undefined,[1.29,2.784]],
    [hang,'pull',undefined,[.434,1.579]],[alone,'walk'],[6011.914,'idle',[-.413,-.913],PI])
  hold(r,fold(r,'The Minnesota telegram'),N,wire,arrive)
  const valise=travelCase(r.s);r.s.live.add(valise)
  const umbrella=prop(r,'Henry’s rolled umbrella')
  column(umbrella,0x292a32,.046,.706,0,-.429,0,.023)
  column(umbrella,0x79462e,.013,.996,0,-.412,0)
  for(const [i,item] of [valise,umbrella].entries()){
    const hand=i?'leftHand':'rightHand'
    r.frame(p=>{
      item.visible=p>=arrive
      if(p<coat)r.follow(item,p<bag?H:N,hand)
      else {
        item.position.set(3.914+.563*i,i?.921:.48,.142)
        item.rotation.set(0,.373,.134*i)
      }
    })
  }
  r.reach(H,'right',beard,coat,()=>r.local(H,-.028,1.357+.024*sin(r.articulation*8),.189))
  r.reach(N,'left',beard,coat,()=>r.local(H,.113,1.375,.061))
  const ulster=prop(r,'The discarded ulster',3.884,.624,.915)
  for(const k of [-1,1])box(ulster,0x877255,.329,1.104,.197,.161*k,0,0).rotation.z=.075*k
  r.frame(p=>{ulster.visible=p>=coat})
  r.move(servant,[wire,'idle',[-1.981,1.477],N],[coat,'walk'],[milk,'idle',[2.837,-1.079],suit],
    [spill,'kneel'],[5919,'walk'],[ask,'idle',[4.364,1.219],N],[call,'idle',[4.131,-1.196],N])
  const glass=prop(r,'A glass of milk')
  column(glass,0xeee7d3,.041,.126,0,0,0,.051)
  r.join(servant,suit,milk,spill,[2.421,1.069,-1.458],'right','left')
  r.reach(suit,'left',spill,story,()=>r.local(suit,.238,.817+.032*sin(r.articulation*17),.308))
  const wet=ball(r.s.live,0xfff4d5,.184,.005,.113,2.426,.012,-1.212)
  r.frame(p=>{
    glass.visible=p>=coat&&p<story
    r.follow(glass,p<milk?servant:suit,p<milk?'rightHand':'leftHand')
    glass.rotation.z+=1.267*r.ease(p,spill,5903.999)
    wet.visible=p>=spill;wet.scale.x=.172*r.ease(p,spill,story)
  })
  for(let i=0;i<12;i++){
    const drop=ball(r.s.live,0xfff7ed,.011,.027,.011,0,0,0)
    r.frame(p=>{
      const u=r.progress(p,spill+i*.003,5912)
      drop.visible=u>0&&u<1
      drop.position.set(2.329+.074*sin(i),.837*(1-u*u),-1.336+.188*u)
    })
  }
  r.reach(shirt,'right',touch,5962,()=>r.local(shirt,-.142,1.484,.073))
  expression(r,shirt,'blink',p=>p>=sleep?1:undefined)
  r.move(k,[call,'phone'],[doubt,'phone',undefined,N],[shoes,'phone',undefined,.514,0,.107])
  r.show(k,call,hang);earpiece(r,k,call,hang)
  const pair=prop(r,'The unclaimed tennis shoes',1.277,.047,2.841)
  for(const k of [-1,1]){
    ball(pair,0xfffdf2,.066,.059,.134,.076*k,.017,0)
    for(let j=0;j<5;j++)rod(pair,0xd9d6ce,.004,[.076*k-.041,.074,.022*j-.071],[.076*k+.041,.075,.022*j-.042])
  }
  r.say([story,suit],[5915,N],[glance],[5919,suit],[5921,N],[5923,suit],[5925,N],[ask,suit],[lead],
    [5929.633,N],[out],[change,N],[correct,shirt],[5948,N],[shake],[5952,shirt],[5955,N],[5957,shirt],
    [touch],[5962,shirt],[5965,N],[bed],[call,k],[5973,N],[hope,k],[5977],[5982,N],[5985,k],[doubt],
    [5990,N],[5992,k],[5994,N],[5996,k],[6001,N],[shoes,k],[hang])
  r.s.follow(coat,'Henry Gatz',r.object(suit))
  r.s.follow(milk,'The milk',glass,.384)
  r.s.follow(story,'Henry Gatz',r.object(suit),1.441)
  r.s.follow(boysIn,N,r.object(N))
  r.s.follow(out,'Henry Gatz',r.object(suit))
  r.s.follow(change,'Henry Gatz',r.object(shirt))
  r.s.follow(call,N,r.object(N))
  r.s.follow(shoes,'The tennis shoes',pair,.433)
}

const office:Direction=r=>{
  const secretary='Stella'
  const [entrance,open,call,argue,appear,deny,whistle,stella,advance,name,go,reveal,invite,cigar,
    memory,job,food,fingers,ask,tears,refuse,rise,question,shake,end]=r.script(
    [6017,'Nick comes to the company door.'],
    [6017.248,'Push the panel inward on the elevator boy’s advice.'],
    [6017.473,'Call into the apparently empty room.'],
    [6017.694,'A dispute breaks out behind the private partition.'],
    [6017.824,'Stella emerges and eyes him through the narrow gap.'],
    [6026,'Block the doorway with the claim that nobody is in.'],
    [6028,'Nick turns at a tuneless whistle.'],
    [6035,'Wolfshiem calls through the partition.'],
    [6043,'Stella steps forward and slides both hands along her hips.'],
    [6050,'The mention of Gatsby checks her.'],
    [6055,'Stella slips inside.'],
    [6055.192,'Wolfshiem takes her place with hands extended.'],
    [6055.449,'Draw Nick inside by both hands.'],
    [6055.791,'Offer him a cigar.'],
    [6060,'A penniless major in uniform appears in recollection.'],
    [6060.483,'The young man asks for a job.'],
    [6060.701,'Invite him to lunch and watch him eat.'],
    [6075.781,'Wolfshiem raises two fingers to illustrate the partnership.'],
    [6085,'Nick reminds him of the funeral.'],
    [6092,'Shake the head as the eyes fill.'],
    [6095,'Protect himself with a refusal.'],
    [6104,'Nick gives up and stands.'],
    [6107,'A last question about college stops him.'],
    [6109.639,'One nod and a handshake.'],
    [6112,'Deliver the parting advice.'])
  const handle=door(r,[entrance,0],[open,0],[6017.378,1.271],[argue,0])
  const partition=r.object('The private office door')
  r.block(partition,1.036,.146)
  r.before(p=>{
    const a=1.447*(r.ease(p,argue,appear)-r.ease(p,deny,6031)+r.ease(p,name,go))
    partition.position.set(4.119-.518*cos(a),0,2.806-.518*sin(a))
    partition.rotation.y=PI-a
  })
  const seat=put(r.s.live,chair(),-1.33,0,-.513,1.851)
  r.block(seat,.507,.523)
  r.s.view(-1.997,3.875,.137,6.524,1.396)
  r.move(N,[entrance,'walk',[-.114,5.766]],[open,'pull',[.058,7.334],0],[call,'walk'],
    [argue,'idle',[1.946,3.75],secretary],[deny,'listen'],[whistle,'idle',undefined,[3.516,2.117]],
    [stella,'listen',undefined,secretary],[advance,'idle',undefined,secretary,0,-.098],[name,'listen'],
    [go,'walk'],[reveal,'idle',[3.181,3.763],B],[invite,'walk'],[6055.612,'walk',[3.518,1.916]],
    [cigar,'walk',[.602,.071]],[memory,'sit',[-1.33,-.513],1.851],
    [job,'sit',undefined,G],[6069,'sit',undefined,B],[ask,'sit',undefined,B,0,.134],
    [tears,'sit',undefined,B],[rise,'walk',[-1.512,-.079]],[question,'idle',[-1.719,.671],B],
    [shake,'idle',[-1.074,.592],B],[end,'listen'])
  r.reach(N,'left',open,6017.361,handle)
  r.move(secretary,[entrance,'idle',[3.621,.759],B],[argue,'walk'],[appear,'listen',[3.509,3.358],N],
    [deny,'listen'],[stella,'idle',undefined,[3.325,2.483]],[advance,'walk'],[6046,'listen',[2.865,3.478],N],
    [name,'idle',undefined,N,0,-.057],[go,'walk'],[reveal,'idle',[3.114,1.376],B])
  r.hide(secretary,reveal)
  for (const k of [-1,1])r.reach(secretary,k<0?'right':'left',advance,name,()=>r.local(secretary,k*.204,.952+.112*sin(r.articulation*8),.08))
  r.move(B,[entrance,'idle',[3.389,1.831],secretary],[argue,'argue'],[deny,'idle'],
    [stella,'talk'],[6038,'idle'],[go,'walk'],[reveal,'embrace',[3.49,2.917],N],
    [invite,'walk'],[6055.608,'walk',[2.841,1.173]],[cigar,'walk',[.101,-.216],N],
    [memory,'sit',[.092,-1.8],-.718],[food,'sit',undefined,G],[6069,'sit',undefined,N],
    [ask,'sit',undefined,N,0,-.074],[tears,'sit',undefined,N,0,.146],[refuse,'sit',undefined,N],
    [rise,'walk',[-.69,-1.743]],[question,'walk',[-1.093,-1.034]],[shake,'idle',[-.738,-.343],N],[end,'listen'])
  for(const k of [-1,1])r.join(B,N,reveal,invite,[3.348+.17*k,1.134,3.324],k<0?'right':'left',k<0?'left':'right')
  const cigarillo=column(r.s.live,0x72482c,.009,.142,0,0,0)
  hold(r,cigarillo,B,cigar,memory)
  actor(r.s,'gatsby',1.553,-.177,-half,'idle',{color:'#706449'})
  r.move(G,[memory,'walk',[3.463,1.08]],[job,'listen',[1.417,-.433],B],
    [food,'walk'],[6060.861,'sit',[-1.121,-.134],B])
  r.show(G,memory,6069)
  r.reach(B,'right',fingers,6082,()=>r.local(B,-.141,1.214,.431))
  r.frame(p=>{
    if(p>=fingers&&p<6082)for(const j of [2,3])for(let i=1;i<=3;i++)r.part(B,`f${j}${i}R`).rotation.x=0
    if(p>=tears&&p<refuse)r.part(B,'head').rotation.y+=.184*sin(r.since(tears)*.17)
  })
  expression(r,B,'grief',p=>p>=tears&&p<rise?.529:undefined)
  r.join(N,B,shake,end,[-.912,1.124,.11])
  r.say([call,N],[argue,secretary,B],[appear],[deny,secretary],[whistle],[6031,N],[6033,secretary],
    [stella,B],[6038,secretary],[6041,N],[advance],[6046,secretary],[name,N],[6052,secretary],
    [go],[invite,B],[6069,N],[6071,B],[6073,N],[6075,B],[6082],[ask,N],[6088,B],[6090,N],[tears],
    [refuse,B],[6097,N],[6099,B],[rise],[question,B],[6109],[end,B])
  r.s.follow(entrance,N,r.object(N))
  r.s.follow(appear,secretary,r.object(secretary));r.s.follow(reveal,B,r.object(B))
}

const schedule:Direction=r=>{
  const minister='The minister from Flushing'
  const [enter,pace,pride,wallet,photo,show,look,keep,close,book,open,turn,start,resolve,save,parents,
    read,wait,arrive,cars,staff,blink,watch,delay,empty]=r.script(
    [6116,'Nick returns in a drizzle while Henry waits.'],
    [6116.288,'Walk excitedly up and down the hall.'],
    [6116.631,'Approach Nick with something to show him.'],
    [6122,'Take out a wallet with a shaking hand.'],
    [6125,'Show the cracked corners of the mansion photograph.'],
    [6125.311,'Point out the details one at a time.'],
    [6125.557,'Look eagerly into Nick’s eyes for confirmation.'],
    [6140,'Hold out the photograph a moment longer.'],
    [6140.488,'Return it to the wallet and reach for the ragged book.'],
    [6145,'Show the worn cover.'],
    [6148,'Open the book at the back.'],
    [6148.238,'Turn the flyleaf to face Nick.'],
    [6152,'Trace the day’s entries in order.'],
    [6160,'Move the finger down to the resolutions.'],
    [6170,'Pause at the alteration in the weekly savings.'],
    [6172,'Stop at the promise to his parents.'],
    [6174,'Look up again to press the point.'],
    [6184,'Keep the book open, waiting for Nick to copy it.'],
    [6188,'The minister enters from the hall.'],
    [6188.207,'Nick and Henry look out for cars.'],
    [6188.372,'The servants gather at the door.'],
    [6188.503,'The old man blinks anxiously and points at the rain.'],
    [6188.693,'The minister consults his watch again.'],
    [6188.804,'Nick draws him aside to ask for half an hour.'],
    [6188.925,'The waiting group looks out at an empty drive.'])
  r.move(H,[enter,'walk',[.629,-.357]],[pace,'walk',[1.519,.633]],
    [6116.465,'walk',[-2.039,.837]],[pride,'idle',[-.391,-.261],N],
    [wallet,'idle',undefined,N,0,.127],[photo,'listen'],[look,'idle',undefined,N,0,-.056],
    [keep,'idle'],[close,'walk'],[book,'sit',[.18,-.907],-.379],[open,'read'],[read,'sit',undefined,N],
    [wait,'read'],[arrive,'sit',undefined,minister],[cars,'walk',[-.298,-.482]],
    [staff,'idle',[-2.351,-2.444],[-3.5,-5]],[blink,'listen',undefined,N],[empty,'idle',undefined,PI])
  r.move(N,[enter,'walk',[-1.978,1.229]],[pride,'listen',[-1.471,-.287],H],
    [show,'idle',undefined,H,0,.136],[look,'listen'],[book,'walk'],[turn,'listen',[-.937,-.463],H,0,.121],
    [read,'listen',undefined,H],[arrive,'walk'],[cars,'idle',[-2.791,-1.679],PI],
    [watch,'walk'],[delay,'idle',[-1.261,.738],minister],[empty,'idle',undefined,[-3,-5]])
  const purse=prop(r,'Henry’s wallet')
  box(purse,0x714b34,.169,.106,.034,0,0,0)
  hold(r,purse,H,wallet,book,'leftHand')
  const picture=fold(r,'A cracked photograph',print.sound,.162,.117)
  for(const k of [-1,1])rod(picture,0x4d3b2a,.001,[.051*k,.058,.011],[.079*k,.031,.011])
  hold(r,picture,H,6122.496,close)
  r.reach(H,'right',wallet,close,()=>r.local(H,-.189,1.169+.006*sin(r.articulation*24),.351))
  r.reach(H,'left',show,look,p=>r.local(H,-.146,1.167+.049*r.arc(p,show,look),.351))
  const journal=prop(r,'Hopalong Cassidy')
  const binding=group(journal)
  for(const k of [-1,1]){
    const page=group(k<0?binding:journal,k*.083)
    box(page,0x632d1e,.172,.228,.026,0,0,0)
    box(page,0xe9dcb9,.156,.212,.028,0,0,.004)
    const art=fold(r,k<0?'An old novel':'The flyleaf',k<0?print.cassidy:print.schedule,.154,.208)
    page.add(art);art.position.z=.021
  }
  r.frame(p=>{
    journal.visible=p>=close&&p<arrive
    journal.position.set(-.021,.933,-.571)
    journal.rotation.set(-.421,-.333-.827*r.ease(p,turn,start),0,'YXZ')
    binding.rotation.y=PI*(1-r.ease(p,open,turn))
    if(p>=blink&&p<empty)r.part(H,'head').rotation.y+=.196*sin(.162*r.since(blink))
  })
  r.reach(H,'left',book,arrive,[-.076,.935,-.579])
  r.reach(H,'right',start,read,p=>{
    const y=.068-.073*r.progress(p,start,resolve)-.034*r.progress(p,resolve,save)-.029*r.progress(p,save,parents)
    return [-.048+Math.sin(17*r.articulation)*.024,.95+y,-.498]
  })
  r.move(minister,[arrive,'walk',[.178,7.313]],[staff,'listen',[-.389,1.433],H],
    [watch,'idle',undefined,N,0,.143],[delay,'listen',undefined,N],[empty,'idle',undefined,PI])
  r.show(minister,arrive)
  r.reach(minister,'left',watch,delay,()=>r.local(minister,.138,1.289,.281))
  for(const [i,id] of ['The butler','A maid waiting for the cars','A second servant'].entries()){
    r.move(id,[enter,'idle'],[staff,'walk',[i===2?5.616:-5.628,6.33]],
      [blink,'idle',[2.466+.731*i,3.124+.144*i],minister],[empty,'idle',undefined,[-3,-5]])
  }
  r.say([wallet,H],[photo],[show,H],[look],[6130,H],[6133,N],[6135,H],[keep],[book,H],[open],
    [read,H],[6177,N],[6179,H],[arrive],[blink,H],[watch],[delay,N],[empty])
  r.s.follow(photo,'The family photograph',picture,.347)
  r.s.follow(close,H,r.object(H))
  r.s.follow(open,'The schedule',journal,.318)
  r.s.follow(arrive,minister,r.object(minister))
  r.s.follow(empty,H,r.object(H))
}

export const mourners={reporters,calls,father,office,schedule}
