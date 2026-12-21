import { ivory } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { box, half, PI, spark } from '../../world/workshop'
import { mallow, mount, nickel, origin } from './atelier'
import { arc, between, ease, hold, ramp, type Part, type Score } from './blocking'
import { bend, carry, grasp, match, throwTo } from './business'

const {sin,cos}=Math

function experiment(r:Score,t:Part) {
  const [survey,see,rim,sit,peer,flame,hear,draught,paper,drop,sucked,look,flicker,trace,guess]=r.script(
    [1,'Take in the sweep of buildings and hills.'],[1.34,'Approach a circular opening.'],
    [1.533,'Run his hand over the worked bronze.'],[1.606,'Sit sideways on the lip.'],
    [1.634,'Peer down for water.'],[1.692,'Strike a light to seek a reflection.'],
    [1.735,'Turn an ear to the thudding far below.'],[1.826,'The flame bends into the shaft.'],
    [1.89,'Bring a scrap of paper over the opening.'],[1.935,'Let it go.'],
    [1.966,'The downward current whisks it out of sight.'],[2,'Look from the intake to a tower.'],
    [2.206,'Hot air flickers above it.'],[2.427,'Trace the apparent connection.'],
    [2.723,'Consider and reject the simplest explanation.'])
  t.path([survey,-.587,.042,'listen',.362],[see,'walk'],[rim,-.48,-.461,'kneel',2.142],
    [sit,-.331,-.861,'sit',1.858,.232],[hear,'sit',2.256],[look,'sit',1.121],
    [trace,-.136,-.319,'reach',1.849],[guess,'listen'])
  t.hand('right',rim,sit,[-.339,.707,-.847])
  bend(t,p=>.336*hold(p,sit,peer,paper,look),r)
  t.look(p=>[.392*arc(p,peer,hear)-.419*arc(p,flicker,trace),.627*arc(p,look,flicker),.332*arc(p,hear,draught)])
  t.hand('right',flame,paper,[-.173,1.013,-1.274])
  const stick=match(r,t,flame,paper)
  r.frame(p=>{stick.rotation.z+=1.81*ease(p,draught,paper)})
  const scrap=box(r.s.live,0xf0d9af,.199,.006,.141,0,.876,-1.81)
  scrap.name='Paper in the draught'
  t.hand('left',paper,drop,[-.027,.982,-1.427])
  r.frame(p=>{
    const f=ease(p,drop,sucked),d=ease(p,sucked,1.994)
    scrap.visible=p>=paper&&p<2
    if(p<drop)carry(scrap,t,'leftHand')
    else{
      scrap.position.set(.168*sin(f*4),.982-f*.697-d*12.187,-1.427-.611*f)
      scrap.rotation.set(f*2.41+d*11,f*5.12,d*27)
    }
  })
  for(const k of signs){
    const jet=spark(r.s.live,9.789*k,12.916,-6.812,0x87d1ed,1.533,.25)
    r.frame(p=>{
      jet.visible=p>=flicker
      jet.scale.y=1.52+.61*sin(93*p)
    })
  }
  t.hand('left',trace,guess,p=>between([.29,1.772,-.671],[.02,1.03,-.791],ease(p,trace,guess)),true)
  r.s.point(r.v.turn!,'The flickering towers',9.789,-6.812,8.522)
}

function spider(r:Score,t:Part) {
  const [follow,search,opening,look,light,eyes,move,ladder,burn,fall,second,sit,human,split]=r.script(
    [17,'Watch the last of the hurried retreat.'],[17.287,'Pursue him into the fallen masonry.'],
    [17.414,'Locate the half-blocked vent.'],[17.534,'Lean round the fallen pillar.'],
    [17.575,'Strike a light over the opening.'],[17.605,'Two bright eyes look back.'],
    [17.745,'The pale climber crawls backwards down the wall.'],[17.774,'His hands reveal the metal rungs.'],
    [17.872,'The flame stings the inventor’s fingers.'],[17.923,'The falling light goes out.'],
    [17.945,'A second match reveals an empty shaft.'],[18,'Remain seated, staring into it.'],
    [18.32,'Compare his own hand with the small handhold.'],[18.482,'Look from the sunlit hill to the tunnel.'])
  t.path([follow,-.587,.042,'listen',2.161],[search,'walk'],[opening,-.91,-.424,'listen',2.519],
    [look,-.536,-.841,'kneel',2.688],[eyes,'kneel'],[burn,'brace'],[second,'kneel'],
    [sit,-.632,-.947,'sit',1.671,.232],[split,'sit',2.236])
  bend(t,p=>.374*hold(p,look,eyes,burn,fall),r)
  t.hand('right',light,burn,[-.328,.909,-1.354])
  const dropped=match(r,t,light,fall,[0,-9.422,-1.932])
  r.frame(p=>{
    if(p>=burn&&p<fall)dropped.rotation.z=4.49*ease(p,burn,fall)
  })
  t.hand('right',second,18.17,[-.372,1.073,-1.318])
  match(r,t,second,18.17)
  t.hand('left',human,split,[-.311,.886,-1.448])
  t.look(p=>[.53*arc(p,sit,human),.631*cos(9*p)*arc(p,split,19),0])
  const ghost=r.cast('morlock',[0,-2.597],PI,'pull',{variant:0})
  const depth=(p:number)=>ease(p,eyes,move)*.316+ease(p,move,burn)*1.687+ease(p,burn,second)*3.47
  ghost.show(eyes,second).cue((p,pose)=>{
    ghost.root.position.y=-.876-depth(p)
    return pose
  }).look(p=>[-.272,.961*(1-ease(p,ladder,burn)),.233])
  for(const k of signs)ghost.hand(k<0?'right':'left',eyes,second,p=>{
    const rung=Math.max(0,Math.round((.494+depth(p)+.113*k)/.343))
    return [-k*.147,.553-rung*.343,-3.127]
  })
  r.follow(t,'Two branches of humanity',1.411,true)
}

function taboo(r:Score,t:Part) {
  const [study,check,edge,afraid,run,pursue,flowers,found,gesture,question,distress,
    strike,ask,fail,leave,clue]=r.script(
    [19,'Look from the shaft to the ventilators.'],[19.392,'Peer back into the hole.'],
    [19.472,'Sit astride the rim.'],[19.687,'Shrink from the descent.'],
    [19.765,'Two Eloi run into the shade.'],[19.914,'One pursues the other.'],
    [19.953,'Fling a flower after her.'],[20,'Both stop at the sight of the visitor.'],
    [20.171,'He points at the well.'],[20.205,'He tries a question in their language.'],
    [20.264,'They turn away in distress.'],[20.367,'A light attracts them again.'],
    [20.402,'Point once more.'],[20.439,'They turn away a second time.'],
    [20.461,'Leave them to look for Weena.'],[20.676,'Look back from the shadow to the towers.'])
  t.path([study,-.587,.042,'listen',1.911],[check,'kneel',2.414],[edge,-.484,-.842,'sit',1.152,.239],
    [afraid,'sit'],[found,'sit',.89],[question,'sitTalk'],[distress,'sit'],[ask,'sitTalk'],
    [leave,-.627,-.198,'walk'],[clue,-1.891,.544,'listen',2.107],[20.98,-1.946,2.617,'walk',.127])
  const boy=r.cast('eloi',[2.973,3.841],-2.753,'run',{variant:8}).show(run)
  const girl=r.cast('teacher',[1.507,3.293],PI,'run').show(run)
  boy.path([run,'run'],[pursue,1.953,1.286,'run'],[found,1.224,-.243,'listen',-1.818],
    [distress,'brace'],[strike,'listen',-1.818],[fail,'run'],[20.724,2.82,3.534,'idle',.846])
  girl.path([run,'run'],[pursue,.568,.349,'run'],[found,.32,-.236,'listen',-2.077],
    [distress,'walk'],[strike,.673,.279,'listen',-2.377],[fail,'run'],[20.717,.641,2.41,'idle',-.073])
  r.follow(boy,'An Eloi draws back',1.39,true)
  const bloom=mount(r.s.live,'Thrown flower',origin,0,m=>mallow(m,origin,.073,ivory))
  r.frame(p=>{
    bloom.visible=p>=run
    if(p<flowers)carry(bloom,boy)
    else throwTo(bloom,[1.439,1.127,.461],[.219,.037,.011],ease(p,flowers,20.083),.28)
  })
  t.hand('right',gesture,distress,[-.144,1.071,-1.353],true)
  t.hand('right',strike,ask,[-.02,1.121,-.594])
  t.hand('left',ask,fail,[-.079,1.026,-1.197],true)
  match(r,t,strike,20.381)
  match(r,t,20.386,ask)
}

function hooks(r:Score) {
  for(let j=0;j<12;j++)mount(r.s.live,'The upper climbing hooks',[0,.554-j*.343,-1.258],0,m=>{
    m.tube(nickel,[[-.251,0,.232],[-.203,0,0],[.203,0,0],[.251,0,.232]],.021,8,10)
  })
}

function farewell(r:Score,t:Part) {
  const [run,dance,lean,fear,farewell,kiss,down,feel,watch,cry,cling,shake,climb,look,smile,descent]=r.script(
    [4,'Run towards the well together.'],[4.033,'Weena dances at his side.'],
    [4.076,'Lean over the mouth.'],[4.151,'The dancer stops.'],
    [4.196,'Bid her goodbye.'],[4.239,'Bend to touch her brow.'],[4.255,'Lower her to the ground.'],
    [4.29,'Feel for the top hook.'],[4.464,'She watches him from a little way off.'],
    [4.512,'She cries out.'],[4.579,'Seize the sleeve and pull.'],
    [4.705,'The Traveller shakes free.'],[4.76,'Slip over the lip.'],
    [4.83,'Her face appears over the parapet.'],[4.883,'Look up with a reassuring smile.'],
    [4.919,'Then look down at the unsteady hooks.'])
  hooks(r)
  const w=r.cast('weena',[.518,1.679],PI,'run')
  w.path([run,'run'],[dance,.631,.86,'dance'],[fear,.333,-.128,'listen',-1.832],
    [kiss,.17,-.208,'embrace',-1.925,.237],[down,.422,-.171,'listen',-1.669],
    [watch,.842,.223,'listen',-2.311],[cry,'weep'],[4.555,'run'],[cling,.137,-.586,'pull',-2.112],
    [shake,'brace'],[look,.162,-.583,'kneel',-2.949])
  t.path([run,-.587,1.182,'run',PI],[lean,-.488,-.407,'listen',2.981],[farewell,'talk',1.397],
    [kiss,'embrace',1.456],[feel,-.241,-.761,'kneel',2.887],[watch,'kneel',2.557],[shake,'pull'],
    [climb,-.074,-1.032,'crouch',.367,.512],[look,0,-1.657,'pull',0,-.847],
    [descent,0,-1.662,'pull',0,-1.178],[4.999,0,-1.664,'pull',0,-1.849])
  bend(t,p=>.415*arc(p,lean,fear)+.382*arc(p,farewell,down),r)
  t.hand('left',feel,cling,[.093,.557,-1.247])
  t.hand('left',cling,shake,[.053,.917,-.544])
  grasp(r,w,'right',4.563,cling,shake,climb,()=>t.at('elbowL'))
  w.hand('left',cling,shake,()=>t.at('twistL',0,-.064,0))
  t.hand('left',4.791,descent,[.169,.554,-1.258]).hand('right',look,descent,[-.176,.211,-1.258])
  t.hand('left',descent,5,p=>[.169,.214-.343*Math.round(2*ramp(p,descent,5)),-1.258])
  t.expression('smile',p=>.669*arc(p,smile,descent))
  t.look(p=>[-.661*arc(p,look,descent)+.487*ease(p,descent,5),0,0])
}

function surface(r:Score,t:Part) {
  const [climb,sick,holdOn,dizzy,over,out,fall,soil,weena,others,faint]=r.script(
    [13,'Climb the final length of the shaft.'],[13.064,'Sag with a wave of nausea.'],
    [13.184,'Recover the grip.'],[13.381,'His head swims as he reaches the last bar.'],
    [13.498,'Haul himself over the well-mouth.'],[13.587,'Stagger into sunlight.'],
    [13.684,'Fall face down onto the ground.'],[13.727,'Lie against the clean earth.'],
    [13.789,'Weena bends over his hands and ears.'],[13.871,'Others gather round.'],
    [13.94,'The Traveller loses consciousness.'])
  hooks(r)
  const w=r.cast('weena',[.593,.238],[0,-1.517],'listen')
  w.path([soil,'run'],[weena,.026,1.567,'kneel',-1.247],[others,'kneel'],[faint,'weep'])
  t.path([climb,0,-1.652,'pull',0,-1.183],[sick,'pull'],[holdOn,0,-1.645,'pull',0,-1.012],
    [dizzy,0,-1.617,'pull',0,-.497],[over,0,-1.328,'crouch',0,.473],[out,-.39,-.482,'walk'],
    [fall,-.517,.063,'brace',.192],[soil,-.519,.223,'idle',.049,.181,half])
  t.look(p=>[.34*arc(p,sick,holdOn),0,.274*sin(79*p)*arc(p,dizzy,out)])
  t.hand('right',climb,dizzy,[-.176,.554,-1.258]).hand('left',holdOn,dizzy,[.179,.554,-1.258])
  for(const k of signs)t.hand(k<0?'right':'left',dizzy,out,p=>[.282*k,.713,-.991+.136*ease(p,dizzy,out)])
  t.expression('blink',p=>p>=faint?1:undefined)
  bend(w,p=>.712*hold(p,soil,weena,faint,14),r)
  t.hand('left',soil,faint,[-.313,.196,1.387])
  w.hand('right',weena,faint,()=>t.at('leftHand'))
  w.hand('left',weena,faint,()=>t.at('head',.089,.016,.043))
  for(const [i,x] of [1.364,2.218,2.936].entries())r.cast('eloi',[x,-.032+i*.611],-.378,'walk',{variant:6+i})
    .path([others,'walk'],[13.989,.887+i*.68,.761+.416*i,'talk',-1.327])
  r.frame(p=>{r.s.exposure=.87+.223*ease(p,over,out)})
}

export function wellVisits(r:Score) {
  const {s,v}=r
  const t=r.cast('traveller',[-.587,.042],[0,-1.396])
  if(v.beat==='draft'||v.beat==='taboo')s.view(2.729,.398,-.327,-.447,1.151)
  else s.view(-2.279,3.163,-.327,-.447,1.151)
  r.follow(t,v.beat==='surface'?'Over the parapet':'At the well-mouth',1.477)
  switch(v.beat){
    case 'draft':return experiment(r,t)
    case 'spider':return spider(r,t)
    case 'taboo':return taboo(r,t)
    case 'farewell':return farewell(r,t)
    case 'surface':return surface(r,t)
  }
}
