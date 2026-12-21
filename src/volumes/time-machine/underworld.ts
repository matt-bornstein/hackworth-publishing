import type { Group, PointLight } from 'three'
import { ivory } from '../../furniture/finishes'
import { signs, type P } from '../../furniture/workshop'
import { box, half, PI } from '../../world/workshop'
import { iron, mount, nickel, origin } from './atelier'
import { arc, between, ease, hold, mix, point, type Part, type Score } from './blocking'
import { bend, carry, grasp, match, matchbox } from './business'
import { machine, type Machine } from './machine'

const {sin}=Math
const rung=(n:number,k:number):P=>[1.179+.137*k,n*.338,-1.103]

function descent(r:Score,t:Part,broken:Group) {
  const [start,pain,bendAt,slip,hang,grip,down,up,shadow,noise,empty,hesitate,
    continueDown,tunnel,swing,lie,shake]=r.script(
    [5,'Lower himself one cramped rung at a time.'],[5.247,'Hunch with fatigue.'],
    [5.326,'A bar buckles under his grip.'],[5.375,'Swing out into the shaft.'],
    [5.429,'Hang from the other hand alone.'],[5.463,'Catch the next bar.'],
    [5.579,'Descend more rapidly.'],[5.661,'Look up to the blue disc.'],
    [5.749,'Weena leans over the lip above.'],[5.813,'The pump below quickens.'],
    [5.948,'Her silhouette withdraws.'],[6.048,'Reach tentatively for a higher bar.'],
    [6.175,'Continue down instead.'],[6.319,'Look right towards the loophole.'],
    [6.438,'Swing into the cross passage.'],[6.523,'Lie down at the edge.'],
    [6.687,'Tremble from the exertion.'])
  t.path([start,1.175,-1.454,'pull',0,.891],[pain,1.187,-1.452,'pull',0,.684],
    [bendAt,1.177,-1.477,'pull',0,.597],[slip,1.109,-1.631,'pull',0,.529,.189],
    [hang,.819,-1.812,'reach',-.081,.531,.296,-.236],[grip,1.041,-1.661,'pull',0,.422,.211],
    [down,1.192,-1.456,'pull',0,-.086],[up,1.198,-1.452,'pull',0,-.379],
    [noise,1.166,-1.474,'pull',0,-.724],[empty,1.17,-1.462,'pull',0,-.853],
    [hesitate,1.164,-1.486,'pull',0,-.552],[continueDown,1.19,-1.451,'pull',0,-.967],
    [tunnel,1.119,-1.468,'pull',.143,-1.129],[swing,1.139,-1.414,'pull',-.671,-.618],
    [6.482,.694,-.583,'kneel',.014],[lie,.618,-.352,'idle',.034,.183,half])
  t.look(p=>[-.831*arc(p,up,empty),.518*arc(p,tunnel,swing),.063*sin(92*p)*arc(p,shake,7)])
  r.frame(p=>{broken.rotation.x=.731*ease(p,bendAt,slip)})
  t.hand('right',start,bendAt,p=>rung(p<pain?7:6,-1))
  t.hand('right',bendAt,slip,()=>point(broken,-.135,0,.341))
  t.hand('left',start,grip,p=>rung(p<pain?8:7,1))
  t.hand('right',grip,continueDown,p=>rung(p<down?5:p<up?4:p<noise?3:2,-1))
  t.hand('left',grip,tunnel,p=>rung(p<down?5:p<shadow?4:p<hesitate?3:p<6.101?4:p<continueDown?3:2,1))
  t.hand('right',continueDown,6.461,p=>rung(p<tunnel?2:p<swing?1:3,-1))
  t.hand('left',tunnel,6.462,p=>rung(p<swing?1:2,1))
  const weena=r.cast('weena',[0,-2.281],PI,'kneel',{y:29.324}).show(shadow,empty)
  weena.look(p=>[.626*arc(p,shadow,empty),0,0])
  r.s.point(r.v.turn!,'The opening in the wall',.98,-.45,.716)
}

function escape(r:Score,t:Part,broken:Group) {
  const [caught,pull,strike,wave,blind,run,fails,third,edge,ground,hooks,grab,tug,
    last,bar,kick,free,up,watch,follow]=r.script(
    [12,'Several pale hands catch his coat.'],[12.04,'Haul him backwards.'],
    [12.099,'Strike the second of four matches.'],[12.121,'Wave it across their faces.'],
    [12.154,'They blink in confusion.'],[12.313,'Retreat to the shaft.'],
    [12.369,'The second match dies.'],[12.401,'Strike the third on the run.'],
    [12.449,'Reach the opening.'],[12.482,'Drop to the floor in vertigo.'],
    [12.551,'Feel sideways for the hooks.'],[12.609,'A pursuer seizes his feet.'],
    [12.639,'Drag him back by the ankles.'],[12.672,'Strike the last match; it goes straight out.'],
    [12.72,'A hand closes on a rung.'],[12.759,'Kick out against the grip.'],
    [12.781,'Wrench the boot free.'],[12.83,'Clamber up the shaft.'],
    [12.868,'The crowd blinks up at him.'],[12.962,'A single climber reaches for his boot.'])
  broken.rotation.x=.731
  t.path([caught,-.39,2.384,'brace',2.951],[pull,-.42,2.824,'brace',1.09],[strike,-.189,2.991,'reach',.051],
    [run,'run'],[fails,.741,1.167,'run'],[third,.877,.371,'reach',PI],
    [edge,.861,-.761,'kneel',PI],[ground,.651,.941,'idle',PI,.193,half],
    [hooks,.674,.822,'idle',PI,.183,half],[grab,.687,.847,'idle',PI,.183,half],
    [tug,.749,1.23,'idle',PI,.16,half],[last,.799,.947,'idle',PI,.171,half],[12.698,.866,.319,'kneel',PI],
    [bar,1.116,-.948,'pull',PI],[kick,1.148,-1.221,'brace',half],
    [free,1.183,-1.426,'pull',0,-.647],[up,1.164,-1.461,'pull',0,-.041],
    [watch,1.17,-1.45,'pull',0,.383],[follow,1.176,-1.44,'pull',0,1.054],
    [12.999,1.177,-1.44,'pull',0,1.793])
  const pursuer=r.cast('morlock',[.272,2.691],-1.741,'reach',{variant:1})
  pursuer.path([caught,'pull'],[blind,'brace'],[run,'run'],[ground,1.257,1.602,'walk'],
    [grab,.751,1.176,'kneel',-2.796],[tug,.782,1.524,'kneel',-2.789],[last,.799,1.331,'kneel',PI],
    [12.698,.754,.971,'kneel',PI],[bar,1.124,-.231,'kneel',PI],[kick,'brace'],
    [free,'crouch'],[up,'run'],[watch,1.24,-.827,'kneel',PI],[follow,1.184,-1.713,'pull',0,-.153],
    [12.999,1.16,-1.766,'pull',0,.452])
  bend(pursuer,p=>.64*hold(p,hooks,grab,kick,free),r)
  grasp(r,pursuer,'left',caught,caught,strike,blind,()=>t.at('armL',0,-.147,0))
  grasp(r,pursuer,'right',hooks,grab,kick,free,()=>t.at('footL',0,.037,0))
  grasp(r,pursuer,'left',watch,follow,13,13,()=>t.at('footR'))
  t.hand('right',strike,run,p=>t.at('chest',-.469+.886*arc(p,wave,12.217),.153,.433))
  t.hand('left',hooks,tug,[.96,.118,-.936])
  t.hand('right',bar,follow,p=>rung(p<free?3:p<up?2:p<watch?4:6,-1))
  t.hand('left',free,13,p=>rung(p<up?3:p<watch?4:p<follow?6:8,1))
  r.frame(p=>{t.part('thighL').rotateX(-1.247*arc(p,kick,free))})
  match(r,t,strike,fails)
  match(r,t,third,edge)
  match(r,t,last,12.691)
  for(const [i,x] of [-1.141,-.161,1.019].entries()){
    const mor=r.cast('morlock',[x,3.069+.297*i],PI,'reach',{variant:2+i})
    mor.path([caught,'pull'],[blind,'crouch'],[run,'run'],[edge,x*1.474,1.671,'listen',2.879],
      [watch,x*.821,-.086,'listen',2.471])
    if(i<2)grasp(r,mor,'right',caught,caught,strike,blind,()=>t.at('chest',i===0?-.097:.071,.085,-.151))
    mor.expression('blink',p=>hold(p,strike,blind,run,third)+.88*arc(p,watch,follow))
    mor.look(p=>[-.436*ease(p,watch,follow),0,0])
  }
}

export function climb(r:Score) {
  const broken=mount(r.s.live,'Buckling rung',[1.181,2.028,-1.401],0,m=>{
    m.tube(nickel,[[.352,0,-.075],[.247,0,.319],[-.237,0,.3],[-.305,0,.055]],.031,9)
  })
  const out=r.v.beat==='escape'
  const t=r.cast('traveller',[.737,-.161],0)
  if(out)escape(r,t,broken)
  else descent(r,t,broken)
  r.s.view(out?2.894:3.471,out?4.491:.929,out?-.27:.548,out?2.693:-.474,out?1.37:1.741)
  r.follow(t,out?'Back to the hooks':'Above the drop')
}

function touch(r:Score,t:Part) {
  const [lie,hand,start,matchAt,see,back,eyes,look,dash,gone,glare]=r.script(
    [7,'Lie still at the end of the tunnel.'],[7.037,'A crouching Morlock feels his cheek.'],
    [7.095,'Spring up and snatch for the matches.'],[7.167,'Strike the first light below ground.'],
    [7.194,'Three stooping bodies stand revealed.'],[7.31,'They back away from the flame.'],
    [7.44,'Their pupils catch the light.'],[7.614,'The Traveller raises the match for a closer look.'],
    [7.842,'The three flee together.'],[7.873,'Dive for the side gutters.'],
    [7.924,'Only the glint of their eyes remains.'])
  t.path([lie,-.433,.623,'idle',0,.172,-half],[hand,'idle',0,-half],[7.089,'idle',0,-half],[start,-.387,-.437,'kneel',2.797],
    [matchAt,'brace'],[see,'listen'],[look,'reach'],[dash,'listen',2.879])
  t.expression('blink',p=>p<hand?1:undefined)
  t.hand('right',start,matchAt,()=>t.at('waist',-.177,.131,.162))
  t.hand('right',matchAt,glare,p=>t.at('chest',-.233,.17+.198*ease(p,look,dash),.409))
  match(r,t,matchAt,7.951)
  for(const [i,x] of [.061,-1.168,1.252].entries()){
    const mor=r.cast('morlock',[x,-1.017-.263*i],-.607,'kneel',{variant:i})
    mor.path([lie,'kneel',[-.41,-.92]],[start,'listen'],[back,'walk',.041],
      [eyes,x,-2.041-i*.424,'crouch',.062],[dash,'run'],[gone,x*1.254,-4.878,'run'],
      [glare,(i-1)*1.671,-7.68,'kneel',-.166])
    if(i===0){
      bend(mor,p=>.461*arc(p,lie,start),r)
      mor.hand('right',hand,start,()=>t.at('head',.086,.021,.112))
    }
    mor.expression('blink',p=>.817*arc(p,see,back))
  }
}

function engines(r:Score,t:Part) {
  const [call,none,resolve,feel,listen,open,strike,light,turn,hide,air,smell,table,study,
    shadows,stung,drop]=r.script(
    [8,'Call after the fleeing figures.'],[8.17,'Stop to listen for an answer.'],
    [8.393,'Brace for the way ahead.'],[8.439,'Feel along the tunnel rib.'],
    [8.489,'Turn towards the growing engine noise.'],[8.557,'Pass into the broad cavern.'],
    [8.669,'Strike another match.'],[8.712,'Sweep the light up into the arches.'],
    [9.039,'Follow the great shapes of the pumps.'],[9.15,'The white figures duck into their shadows.'],
    [9.221,'Loosen the collar.'],[9.289,'Shield the nose from a heavy smell.'],
    [9.363,'Discover the metal table.'],[9.535,'Peer towards the covered dish.'],
    [9.811,'Turn on the watching shadows.'],[9.912,'Recoil as the match burns low.'],
    [9.94,'The ember drops and wriggles out.'])
  t.path([call,-.474,-.621,'talk',PI],[none,'listen',-2.925],[resolve,'walk'],
    [feel,-3.049,.171,'reach',-1.234],[listen,'walk'],[open,-2.019,-1.27,'walk'],
    [strike,-.713,-2.114,'pull',2.647],[turn,'reach',-1.631],[air,'listen',2.284],
    [table,'walk'],[study,.136,-4.058,'listen',2.893],[shadows,'listen',1.511],[stung,'brace'])
  t.hand('left',feel,listen,[-3.429,1.134,.487])
  t.hand('right',strike,stung,p=>t.at('chest',-.312,.178+.227*arc(p,light,hide),.329))
  t.hand('left',air,smell,()=>t.at('neck',.04,0,.116))
  t.hand('left',smell,table,()=>t.at('head',.028,-.015,.131))
  bend(t,p=>.321*arc(p,table,shadows),r)
  match(r,t,strike,drop,[.643,.014,-4.301])
  for(const [i,[x,z]] of [[2.777,-1.371],[-2.741,-1.692],[4.361,-4.28],[-5.472,-3.333],[-1.191,-5.617],[2.655,-6.677]].entries()){
    const mor=r.cast('morlock',[x,z],[-.721,-2.104],'listen',{variant:i+1})
    mor.path([strike,'brace'],[hide,'run'],[air,Math.sign(x)*(5.436+i*.313),z-.521,'kneel',[.1,-3.2]],
      [shadows,'walk'],[drop,Math.sign(x)*3.022,z+.032,'reach',[.13,-4.06]])
  }
  r.s.point(r.v.turn!,'The covered dish',.477,-5.406,1.215)
}

function dwindling(r:Score,t:Part) {
  const [inventory,pockets,camera,empty,count,guard,hand,face,steal,pull,shout,away,grip,shake,cry,
    laugh,plan,strike,paper,run,dark,chase]=r.script(
    [10,'Take stock among the machines.'],[10.373,'Search his empty pockets.'],
    [10.566,'Frame the lost picture with his hands.'],[10.768,'Lower them in the dark.'],
    [10.918,'Expose just four safety matches.'],[11,'Guard the box.'],
    [11.243,'A long hand touches his.'],[11.256,'Fingers reach his cheek.'],
    [11.358,'Someone tugs at the matchbox.'],[11.395,'Others pluck at his coat.'],
    [11.542,'Shout into the dark.'],[11.565,'The crowd starts backwards.'],
    [11.605,'They close again.'],[11.646,'The inventor shivers.'],[11.658,'He cries out again.'],
    [11.708,'The Morlocks laugh as they advance.'],[11.769,'Recover the box.'],
    [11.818,'Strike the first of the four matches.'],[11.823,'Feed the flame with paper.'],
    [11.861,'Make for the narrow tunnel.'],[11.917,'The light blows out.'],
    [11.968,'The white company pours after him.'])
  t.path([inventory,'listen',.841],[pockets,'pull'],[camera,'listen'],[empty,'idle'],[count,'pull'],
    [guard,'listen'],[hand,'brace'],[shout,'argue'],[away,'listen'],[grip,'brace'],[cry,'argue'],
    [laugh,'brace'],[plan,'pull'],[strike,'reach'],[run,'run'],[dark,-.397,2.611,'run'],[11.997,.201,5.487,'run'])
  t.hand('right',pockets,camera,()=>t.at('waist',-.167,.112,.123))
  for(const k of signs)t.hand(k<0?'right':'left',camera,empty,()=>t.at('head',k*.091,0,.24))
  t.hand('left',count,run,p=>t.at('chest',.141+.171*arc(p,steal,shout),-.147,.301))
  const carton=mount(r.s.live,'Four safety matches',origin,0,m=>{
    matchbox(m)
    for(let j=0;j<4;j++){
      const x=.018*j-.031
      m.rod(ivory,[x,.008,0],[x,.008,.081],.004)
      m.bead(iron,[x,.008,.077],.005)
    }
  })
  const scrap=box(r.s.live,0xbeb498,.077,.113,.006,0,0,0)
  r.frame(p=>{
    carton.visible=p>=count&&p<strike
    carry(carton,t,'leftHand')
    scrap.visible=p>=paper&&p<dark
    carry(scrap,t,'rightHand',.011,.048,0)
    t.part('chest').rotateZ(.066*sin(p*211)*arc(p,shake,cry))
  })
  const pressing=[[.087,-.177],[-.707,-.164],[-.885,-.921],[.016,-1.151]]
  for(const [i,[x,z]] of [[1.48,-1.416],[-1.48,-1.416],[.71,.118],[-1.7,-.162],[-.572,-1.926],
    [1.441,-2.391],[-2.986,.983],[3.068,1.84],[-2.333,-3.33]].entries()){
    const mor=r.cast('morlock',[x,z],[-.474,-.621],'listen',{variant:i%8})
    const [dx,dz]=pressing[i]??[x*.772,z*.748]
    mor.path([guard+i*.021,'walk'],[hand+i*.007,dx,dz,'reach',[-.474,-.621]],
      [away,'walk'],[11.588,x*.898,z*.891,'walk'],[grip,dx,dz,'pull',[-.474,-.621]],
      [cry,'listen'],[laugh,'talk'],[strike,'run'],[run,x*1.433,z-.612,'brace',.071],
      [chase,'run'],[11.998,dx,.487+i*.451,'run'])
    if(i===0)grasp(r,mor,'right',11.175,hand,away,11.58,()=>t.at('leftHand'))
    if(i===1)grasp(r,mor,'right',11.178,face,shout,away,()=>t.at('head',-.092,-.042,.082))
    if(i===2)grasp(r,mor,'left',steal,pull,away,11.58,()=>t.at('waist',0,.064,-.132))
    if(i<4)grasp(r,mor,'left',11.588,grip,strike,run,()=>t.at(i===1||i===2?'armR':'armL',0,-.154,.032))
  }
  t.hand('right',strike,run,()=>t.at('chest',-.342,.172,.413))
  match(r,t,strike,dark)
  r.follow(t,'The last four lights',1.437,true)
}

export function encounters(r:Score) {
  const thin=r.v.venue==='tunnel'
  const t=r.cast('traveller',[-.474,-.621],.842)
  r.follow(t,thin?'A soft touch':'A single light',thin?1.414:1.897)
  if(thin)touch(r,t)
  else if(r.v.beat==='machinery')engines(r,t)
  else dwindling(r,t)
  r.s.view(thin?.164:-.723,thin?2.338:3.901,-.236,-.818,thin?.914:1.319)
}

function sealed(r:Score,t:Part,m:Machine,door:Group,leak:PointLight) {
  const [duck,guess,laugh,enter,clean,examine,touch,listen,rise,slam,dark,chuckle]=r.script(
    [10,'Stoop at the entrance to the pedestal.'],[10.2,'Recognise the trap.'],
    [10.312,'Suppress an amused smile.'],[10.41,'Enter through the frame.'],
    [10.554,'Find the machine cleaned and oiled.'],[11,'Investigate the empty bearings.'],
    [11.116,'Run a hand over the polished nickel.'],[11.322,'Pause at a sound behind him.'],
    [11.449,'The panel rises abruptly out of its groove.'],[11.668,'It strikes the frame.'],
    [11.703,'The last light from outside goes out.'],[11.891,'The inventor chuckles.'])
  m.handles.forEach(h=>{h.visible=false})
  t.path([duck,-.739,-3.157,'listen',.379],[guess,'listen'],[enter,'walk'],
    [clean,-.691,-1.009,'listen',1.528],[examine,-.332,-.222,'pull',1.996],
    [touch,-.269,-.553,'reach',1.991],[listen,'listen',2.449],[slam,'brace',2.791],[chuckle,'talk',1.289])
  bend(t,p=>.251*(1-ease(p,duck,guess))+.476*hold(p,clean,examine,listen,rise),r)
  t.expression('smile',p=>.369*arc(p,laugh,enter)+.671*arc(p,chuckle,12))
  t.hand('right',examine,touch,()=>point(m.rig,-.165,.877,.663))
  t.hand('right',touch,listen,p=>point(m.rig,-.461,.901,mix(.411,-.152,ease(p,touch,listen))))
  r.frame(p=>{
    const f=ease(p,rise,slam)
    door.position.y=-4.014*(1-f)-.031*arc(p,slam,dark)
    leak.intensity=6*(1-f)
    r.s.exposure=1-.37*ease(p,rise,dark)
  })
  r.follow(t,'Reunion in the dark',1.686)
  r.s.follow(r.v.turn!,'The closing door',door,1.711)
}

function scramble(r:Score,t:Part,m:Machine,door:Group,leak:PointLight) {
  const [approach,attempt,handles,fail,near,touch,sweep,mountAt,hands,fight,stud,
    snatch,slip,butt,regain,fit,start,release,light,escape]=r.script(
    [12,'Hear the approach of the Morlocks.'],[12.252,'Scrape a match against the metal.'],
    [12.397,'Feel in his pocket for the levers.'],[12.617,'The match fails without the box.'],
    [13.066,'A Morlock steps close.'],[13.125,'A pale hand touches him.'],
    [13.15,'Sweep the loose handles across the darkness.'],[13.244,'Scramble sideways into the saddle.'],
    [13.329,'Two more hands close on him.'],[13.399,'Fight them off the controls.'],
    [13.516,'Search for the mounting studs by touch.'],[13.618,'One Morlock almost takes a lever.'],
    [13.685,'The right lever slips down.'],[13.729,'Butt the intruder with his head.'],
    [13.819,'Retrieve the control.'],[14,'Seat the handles over the studs.'],
    [14.125,'Pull the first lever hard over.'],[14.243,'The clinging fingers slip away.'],
    [14.421,'Grey light spreads into the compartment.'],[14.629,'The gauges race into the future.'])
  door.position.y=0;leak.intensity=0
  const grip=m.handles.map(h=>h.position.clone())
  const mount=point(m.rig,0,.192,0)
  t.path([approach,-.434,-.203,'listen',2.106],[attempt,'pull'],[handles,'idle'],[fail,'brace',-.261],
    [touch,'brace'],[sweep,'reach',-1.313],[mountAt,'jump',-1.093],
    [hands,mount[0],mount[2],'drive',-.139,.192],[fight,'drive',-.22],[stud,'drive',-.47],
    [butt,'drive',-.97,.202],[regain,'drive',-.621],[fit,'drive',-.227])
  const matchstick=box(r.s.live,0xe8c877,.008,.092,.008,0,0,0)
  matchstick.name='The unlit match'
  t.hand('right',attempt,handles,p=>point(m.rig,-.489,.908,.227+.109*sin(134*p)))
  bend(t,p=>.443*hold(p,approach,attempt,handles,fail),r)
  t.hand('right',handles,fail,()=>t.at('waist',-.189,.103,.118))
  const side=r.cast('morlock',[-2.668,.971],[0,0],'walk',{variant:1})
  side.path([approach,'walk'],[near,-1.243,-.041,'walk'],[touch,-.968,-.002,'reach',1.761],
    [sweep,'brace'],[fight,-.353,-.206,'reach',1.882],[snatch,-.118,-.393,'pull',1.774],
    [butt,'brace'],[regain,-.717,-.061,'crouch',1.698],[release,'run'],[light,-2.147,1.729,'run'])
  const back=r.cast('morlock',[2.87,1.32],[-.43,-.203],'walk',{variant:2})
  back.path([near,'walk'],[hands,1.116,-.127,'reach',-2.143],[release,'brace'],[light,'kneel'])
  const front=r.cast('morlock',[1.37,2.33],[-.43,-.203],'walk',{variant:3})
  front.path([fail,'walk'],[hands,.113,.458,'reach',2.974],[release,'brace'],[light,'run'],[escape,.571,2.391,'run'])
  for(const guest of [side,back,front])guest.show(approach,escape)
  side.hand('right',touch,sweep,()=>t.at('armR'))
  grasp(r,back,'right',mountAt,hands,release,light,()=>t.at('armL'))
  grasp(r,front,'left',hands,fight,release,light,()=>t.at('elbowL'))
  bend(t,p=>.541*arc(p,butt,regain),r)
  m.drive(p=>({right:-.623-.668*ease(p,start,release),left:-.813,
    phase:83*ease(p,start,15),glow:.363+.51*ease(p,start,light),sway:.052*ease(p,release,escape)}))
  r.frame(p=>{
    matchstick.visible=p>=attempt&&p<fail
    carry(matchstick,t)
    m.handles.forEach((h,i)=>{
      const k=signs[i]
      h.visible=p>=fail
      h.position.copy(grip[i])
      const at=point(t.root,.198*k,p<hands?.892:.817,.345)
      const target=between(at,point(m.rig,...grip[i].toArray()),hold(p,stud,13.569,snatch,slip)+ease(p,regain,fit))
      if(i===0){
        target[0]-=.219*arc(p,snatch,regain)+.184*arc(p,sweep,mountAt)
        target[1]-=.258*arc(p,slip,regain)
        h.rotation.z=1.611*arc(p,sweep,mountAt)+.49*arc(p,slip,regain)
      }
      h.position.copy(m.rig.worldToLocal(h.position.clone().set(...target)))
    })
    r.s.exposure=.618+.511*ease(p,start,light)
  })
  m.steer(t,fail)
  side.hand('left',snatch,regain,()=>m.grip(0,.238))
  r.follow(t,'The ivory levers',1.686)
  r.s.follow(r.v.turn!,'Out of the trap',m.counters,.29)
}

export function trap(r:Score,door:Group,leak:PointLight) {
  const m=machine(r.s,r.v,[.47,0,-.614],-.841,'idle')
  const t=r.cast('traveller',[-.942,-.349],[.319,.05])
  const later=r.v.beat==='studs'
  if(later)scramble(r,t,m,door,leak)
  else sealed(r,t,m,door,leak)
  r.block(door,2.842,.592,()=>door.position.y> -3.944)
  r.s.view(later?-.778:-1.644,2.71,later?.254:-.45,-.431,1.294)
}
