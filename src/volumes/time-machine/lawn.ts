import { brass, ivory } from '../../furniture/finishes'
import { signs, type P } from '../../furniture/workshop'
import { box, half, PI } from '../../world/workshop'
import { chalk, mount, origin, patina, wreath } from './atelier'
import { arc, between, ease, hold, point, ramp, type Score } from './blocking'
import { bar, bend, carry, grasp, grass, throwTo } from './business'
import { shower } from './land'
import { machine, type Machine } from './machine'
import type { BirdMaker } from './valley'

const {sin,cos}=Math
const crash:P=[1.142,0,-1.224]

function hail(r:Score) {
  const {s,v}=r
  const [shock,comeTo,turn,flowers,bounce,complain,stand,shape,thin,wing,face,lose,clear,panic]=r.script(
    [7,'Sit stunned in front of the overturned saddle.'],[7.174,'Feel the wet turf on either side.'],
    [7.389,'Look round at the enclosed lawn.'],[7.534,'Blossoms beat down under the hail.'],
    [7.688,'Shield the eyes from the rebounding stones.'],[7.883,'Complain to the empty garden.'],
    [8.198,'Scramble up out of the wet.'],[8.324,'Make out an enormous shape.'],
    [9.042,'The curtain of hail thins.'],[9.256,'Trace the spread wings with the eyes.'],
    [9.446,'Stop at the stone smile.'],[9.753,'Lose the figure momentarily in another squall.'],
    [9.884,'Glance away as the sky clears.'],[10,'Look back up in alarm and draw in the arms.'])
  machine(s,v,crash,-.847,'fallen')
  const man=r.cast('traveller',[-.536,.481],1.136,'sit')
  man.path([shock,'sit'],[turn,'sit',-.57],[bounce,'sit',1.272],[complain,'sitTalk',.263],
    [8,'kneel',.633],[stand,'brace',2.896],[shape,'listen',3.064],[face,'idle',3.031],
    [clear,'listen',2.136],[panic,'brace',3.041],[10.605,'listen',2.619])
  grass(r,man,shock,8)
  man.hand('left',comeTo,turn,[-.286,.121,.208])
  man.hand('right',bounce,complain,()=>man.at('head',-.066,.119,.176))
  man.look(p=>[-.46*hold(p,stand,shape,lose,clear)-.29*arc(p,panic,11),.571*sin(p*8)*arc(p,thin,face),.17*arc(p,wing,face)])
  const deluge=shower(s,'hail',1241)
  const petals=shower(s,'petals',174)
  r.frame(p=>{
    petals.visible=p>=flowers&&p<thin
    deluge.count=Math.round(1241*(1-.769*ease(p,thin,wing)+.56*arc(p,lose,clear)-.153*ease(p,clear,panic)))
    s.exposure=.84+.174*ease(p,clear,panic)
  })
  s.view(.119,4.194,.037,-.194,1.138)
  r.follow(man,'Among the hailstones',1.291)
  s.point(v.turn!,'The White Sphinx',0,-4.929,6.621)
}

function restore(r:Score) {
  const [see,panic,heave,sun,clear,exposed,breath,wrestle,lift,chin,saddle,lever,calm,window,voices,
    run,emerge,purple,study,free]=r.script(
    [11,'Look beyond the hail to the parapets.'],[11.173,'Whirl back to the wreck.'],
    [11.21,'Heave without success.'],[11.238,'Sunlight breaks through.'],[11.295,'Sweep the storm off the lawn.'],
    [11.62,'Cower, exposed in the open.'],[11.754,'Stop for breath.'],
    [11.789,'Brace a knee and grasp the rail with both hands.'],[11.844,'Roll the saddle back onto its feet.'],
    [11.888,'The rising control catches his chin.'],[11.913,'Keep one hand on the saddle.'],
    [11.934,'Grip the lever with the other.'],[12,'Catch breath with the escape route open.'],
    [12.453,'A group looks down from a circular opening.'],[13,'Turn towards voices.'],
    [13.066,'Heads bob out from the rhododendrons.'],[13.233,'One runner emerges onto the path.'],
    [13.428,'The violet tunic comes into the open.'],[14,'Study the slight newcomer.'],
    [14.886,'The Traveller releases both grips.'])
  const {s,v}=r
  const m=machine(s,v,crash,-.847,'fallen')
  const man=r.cast('traveller',[-.536,.481],2.877)
  man.path([see,'listen'],[panic,'run'],[heave,.011,-1.232,'pull',2.394],
    [exposed,'brace',.772],[breath,'listen',1.266],[wrestle,'kneel',2.394],
    [lift,'pull'],[chin,.454,-1.067,'crouch',1.805],[saddle,.467,-1.049,'brace',1.968],
    [lever,'brace'],[window,'brace',1.842],[voices,'brace',1.622],[study,'brace',1.511],[free,'idle',.217])
  m.drive(p=>({fall:1-.096*arc(p,heave,sun)-ease(p,lift,chin),roll:-.083*arc(p,chin,saddle),
    right:-.55-.677*hold(p,lift,chin,chin,lever)}))
  for(const [a,b] of [[heave,11.371],[wrestle,11.867]]){
    man.hand('right',a,b,()=>point(m.rig,.432,.923,.224))
    man.hand('left',a,b,()=>point(m.rig,.432,.961,.473))
  }
  man.hand('right',saddle,free,()=>point(m.rig,-.21,.663,.127))
  man.hand('left',lever,free,()=>m.grip(0))
  bend(man,p=>.49*hold(p,panic,heave,11.371,exposed)+.553*hold(p,chin,saddle,study,free),r)
  man.look(p=>[-.291*arc(p,chin,saddle)-.431*arc(p,window,voices)+.264*arc(p,study,free),
    .421*arc(p,calm,voices)-.927*hold(p,voices,purple,study,free),0])
  const rain=shower(s,'hail',947)
  const glow=s.lightAt(-1.73,5.83,.62,0xffe599,0,11)
  r.frame(p=>{
    rain.count=Math.round(947*(1-ease(p,clear,11.37)))
    glow.intensity=13*ease(p,sun,clear)
    s.exposure=.891+.162*ease(p,sun,11.37)
  })
  mount(s.live,'Round gallery window',[-7.271,4.196,-5.151],.871,w=>{
    w.block(chalk,[0,-1.629,-.236],[3.974,1.267,1.34],.077)
    w.block(patina,[0,-3.734,-.236],[3.87,3.076,1.309],.067)
    w.at(origin,[half,0,0],()=>w.hoop(chalk,origin,1.406,.217,54,9))
  })
  s.block(-7.271,-5.151,3.74,3.793)
  for(const i of [-1,0,1]){
    const f=r.cast('eloi',[-7.27+.398*i,-5.174-.452*i],[0,0],'listen',{variant:i+6,y:3.226})
    f.show(window+.036*(i+1)).look(p=>[.319*ease(p,window,13),0,0])
  }
  const visitor=r.cast('purple',[3.727,-2.316],[0,-1.02],'run').show(run)
  visitor.path([run,'run'],[emerge,2.624,-1.227,'run'],[purple,1.386,.036,'walk'],
    [13.773,.596,.238,'listen',[.23,-.97]],[study,'talk'])
  for(const i of [-1,1])r.cast('eloi',[3.861,-2.837+.361*i],-.344,'run',{variant:3+i}).show(emerge)
    .path([emerge,'run'],[13.793,2.257+.446*i,.149+.157*i,'listen',[.23,-.97]])
  s.view(1.587,4.115,-.183,-.61,1.293)
  s.follow(v.line,'The machine upright again',m.root,1.66)
  r.follow(visitor,'An Eloi in violet',1.448,true)
}

function hands(r:Score,m:Machine) {
  const [meet,laugh,call,gather,address,shake,ears,step,touch,probe,warn,curious,reach,turn,pocket,
    back,study,eyes]=r.script(
    [1,'Face one another beside the restored machine.'],[1.274,'The one in violet approaches, laughing.'],
    [1.636,'Call the two following him.'],[2,'The company closes round the visitor.'],
    [2.108,'A second voice addresses him.'],[2.203,'The visitor shakes his head.'],
    [2.221,'Point to the ears and shake again.'],[2.257,'One tentative step closer.'],
    [2.291,'The first exploratory hand makes contact.'],[2.311,'Others feel his back and shoulders.'],
    [2.656,'Throw up an arm in warning.'],[2.698,'Turn towards hands feeling the frame.'],
    [2.824,'Reach across to both controls.'],[2.859,'Unscrew the handles from their studs.'],
    [2.912,'Pocket the detached pair.'],[2.937,'Turn back to the little company.'],
    [3,'Bend to inspect their features.'],[3.716,'Search the wide, indifferent eyes.'])
  const man=r.cast('traveller',[.411,-1.041],.178)
  const visitor=r.cast('purple',[.596,.238],-2.839)
  const check=r.cast('check',[-1.937,-.041],[.27,-.74])
  visitor.path([meet,'listen'],[laugh,'walk'],[1.414,.324,-.203,'talk',-3.03],
    [call,'talk',1.121],[gather,'listen',-2.951],[step,'walk'],[touch,.394,-.378,'reach',-2.83],
    [warn,'brace'],[back,'listen'],[eyes,'idle',-1.443])
  check.path([call,'walk'],[address,-.161,-.885,'talk',1.785],[shake,'listen'],[probe,'reach'],
    [warn,'brace'],[back,'talk'])
  man.path([meet,'listen'],[call,'listen',.671],[address,'listen',-1.113],[step,'idle',.198],
    [warn,'brace',.742],[curious,'listen',1.117],[reach,.438,-.656,'pull',2.071],
    [back,'listen',.126],[study,'listen',-.561],[eyes,'listen',.107])
  man.look(p=>[.331*arc(p,study,4),.351*sin((p-shake)*318)*arc(p,shake,step),0])
  man.hand('right',ears,step,()=>man.at('head',-.097,.047,.024),true)
  man.hand('left',step,warn,[.383,1.055,-.726])
  visitor.hand('right',touch,2.556,()=>man.at('leftHand'))
  grasp(r,check,'right',step,probe,2.544,warn,()=>man.at('elbowR'))
  const crowd=[[-1.74,-1.64],[-2.41,.626],[2.849,-1.127],[1.182,-2.872],[-.23,-2.302],[2.149,-2.651],[-2.937,-2.037]]
  crowd.forEach(([x,z],i)=>{
    const [u,w]=[[-.061,-1.454],[-.633,.023],[1.634,-.377],[2.014,-1.383],[.472,-1.66],[1.979,-1.993],[-1.452,-1.144]][i]
    const guest=r.cast('eloi',[x,z],[0,-.762],'walk',{variant:i+1}).show(gather+i*.021)
    guest.path([gather+i*.021,'walk'],[probe+i*.016,u,w,'listen',[0,-.762]],[warn,'brace'],[back,'listen'])
    if(i===0||i===4)grasp(r,guest,'left',probe,2.42,2.56,warn,()=>man.at('chest',i===0?-.083:.057,.067,-.151))
    if(i===2||i===3)grasp(r,guest,'left',2.533,2.618,curious,2.731,()=>point(m.rig,.454,.913,i===2?.31:-.338))
  })
  const starts=m.handles.map(h=>h.position.clone())
  r.frame(p=>m.handles.forEach((h,i)=>{
    h.position.copy(starts[i]);h.rotation.set(i?-.73:-.55,0,0)
    h.visible=p<pocket+.025
    h.rotateY(ease(p,turn,pocket)*PI*3)
    if(p>=turn){
      const stowed=man.at('waist',i?.158:-.158,.049,.147)
      const f=ease(p,turn,pocket+.022)
      h.position.lerp(m.rig.worldToLocal(h.position.clone().set(...stowed)),f)
      h.position.y+=.223*arc(p,turn,pocket+.022)
      h.scale.y=1-.841*ease(p,pocket,back)
    }else h.scale.y=1
  }))
  man.hand('right',reach,back,()=>m.grip(0,.243)).hand('left',reach,back,()=>m.grip(1,.243))
  bend(man,p=>.18*hold(p,study,3.227,eyes,4),r)
  return {man,visitor}
}

function thunder(r:Score,m:Machine) {
  const [coo,begin,machineAt,me,sun,copy,boom,reel,question,disappointment,nod,clap,retreat,bring,
    crown,applause,run,throwAt,suggest,go,laugh]=r.script(
    [4,'The Eloi coo to each other without addressing him.'],[4.307,'The visitor begins.'],
    [4.369,'Point to the deserted saddle.'],[4.436,'Point back to his own chest.'],
    [4.596,'Try pointing up at the sun.'],[4.648,'The chequered Eloi follows the gesture.'],
    [4.863,'Imitate thunder with a clap and a cry.'],[5,'The Traveller staggers.'],
    [5.463,'The little figure repeats the question about the sun.'],[5.857,'The visitor’s shoulders sink.'],
    [6,'Nod and indicate the sun again.'],[6.03,'Crash both palms together.'],
    [6.102,'The company backs away and bows.'],[6.144,'One returns carrying a flower chain.'],
    [6.251,'Slip it round the bowed head.'],[6.265,'The others clap.'],
    [6.312,'Scatter in search of flowers.'],[6.372,'Shower the visitor in blossoms.'],
    [6.582,'Indicate a nearby hall.'],[6.671,'Lead the visitor past the Sphinx.'],
    [6.959,'He laughs at his earlier expectations.'])
  const man=r.cast('traveller',[.161,-.617],-.263,'listen',{flowers:true})
  const check=r.cast('check',[-.769,-.373],[.16,-.62],'talk')
  const visitor=r.cast('purple',[.714,.212],-2.554,'listen')
  m.handles.forEach(h=>{h.visible=false})
  man.path([coo,'listen'],[begin,'talk',1.672],[sun,'reach',.122],[copy,'listen',-1.304],
    [reel,'brace'],[question,'listen'],[nod,'talk',-.791],[clap,'argue'],[retreat,'listen',.31],
    [bring,'crouch',.366],[applause,'listen'],[suggest,'listen',-1.712],[go,'walk'],
    [6.796,-1.514,-1.091,'walk'],[laugh,-2.764,-2.917,'talk',-2.496])
  man.hand('right',machineAt,me,()=>point(m.rig,0,1.012,.163),true)
  man.hand('right',me,4.485,()=>man.at('chest',0,.108,.166),true)
  man.hand('right',sun,copy,()=>man.at('head',-.241,.366,.174),true)
  man.look(p=>[-.58*arc(p,sun,copy)+.251*arc(p,nod,clap),.39*arc(p,copy,boom),0])
  man.expression('smile',p=>-.146*arc(p,disappointment,nod)+.65*arc(p,laugh,7))
  check.path([begin,'listen'],[copy,'reach'],[boom,'talk'],[reel,'listen'],[question,'talk'],
    [retreat,'walk'],[bring,-1.416,-.424,'listen',1.553],[suggest,'talk',-1.448],[go,'run'],[6.881,-2.884,-2.932,'listen',.63])
  check.hand('right',copy,boom,()=>check.at('head',-.196,.24,.188),true)
  for(const k of signs){
    const side=k<0?'right':'left'
    check.hand(side,boom,reel,p=>check.at('chest',k*(.323-.292*arc(p,boom,reel)),.131,.296))
    man.hand(side,clap,retreat,p=>man.at('chest',k*(.451-.422*arc(p,clap,retreat)),.163,.319))
  }
  visitor.path([coo,'talk',-1.677],[begin,'listen',-2.521],[retreat,'walk'],
    [bring,.931,.794,'run'],[6.221,.396,-.047,'reach',-2.721],[applause,'talk'],[go,'run'],[6.893,-1.73,-2.447,'listen',.037])
  const chain=mount(r.s.live,'An offering of flowers',origin,0,w=>wreath(w,.193))
  r.frame(p=>{
    chain.visible=p>=bring&&p<crown
    man.part('A garland of living flowers').visible=p>=crown
    chain.position.set(...between(visitor.at('chest',0,.156,.361),man.at('neck'),ease(p,6.196,crown)))
    chain.position.y+=.318*arc(p,6.196,crown)
    chain.rotation.x=1.37-.926*ease(p,bring,crown)
  })
  visitor.hand('right',bring,crown,()=>point(chain,-.162,0,0))
  visitor.hand('left',bring,crown,()=>point(chain,.162,0,0))
  for(const [i,[x,z]] of [[-1.74,-1.64],[-2.41,.626],[2.849,-1.127],[1.182,-2.872],[-.23,-2.302],[2.149,-2.651],[-2.937,-2.037]].entries()){
    const guest=r.cast('eloi',[x,z],[.16,-.617],'listen',{variant:i+1})
    guest.path([retreat,'walk'],[bring,x*1.139,z+.21,'listen',[.161,-.617],0,.392],[applause,'talk'],
      [run,'run'],[throwAt,x*1.213,z+.483,'reach',[.16,-.617]],[6.456,'run'],
      [suggest,x*.768,z+.469,'listen',[.16,-.617]],[go,'walk'],[6.991,x*.694-1.53,z-.454,'walk'])
    for(const k of signs)guest.hand(k<0?'right':'left',applause,run,p=>guest.at('chest',k*(.239-.219*arc(p,applause,run)),.143,.28))
  }
  const petals=shower(r.s,'petals',395)
  r.frame(p=>{petals.visible=p>=throwAt&&p<go})
  return {man,visitor}
}

export function arrival(r:Score) {
  if(r.v.beat==='hail')return hail(r)
  if(r.v.beat==='greeting')return restore(r)
  const m=machine(r.s,r.v,crash,-.847,'idle')
  const {man,visitor}=r.v.beat==='hands'?hands(r,m):thunder(r,m)
  r.s.view(.395,4.115,-.183,-.61,1.293)
  r.follow(man,'The visitor')
  r.follow(visitor,'An Eloi in violet',1.448,true)
}

function missing(r:Score) {
  const [fear,choke,run,trip,rise,leap,cry,lawn,gone,circle,halt,hair,face,levers,where]=r.script(
    [4,'Stagger at the thought of exile.'],[4.158,'Clutch the throat.'],[4.209,'Race downhill.'],
    [4.293,'Trip and pitch headlong onto the turf.'],[4.357,'Spring to the feet.'],
    [4.379,'Run on, ignoring the cut.'],[4.921,'Call out to the empty garden.'],
    [5,'Reach the patch of turf.'],[5.203,'Recoil before the empty space.'],
    [5.385,'Circle the former position of the frame.'],[5.536,'Stop short.'],
    [5.594,'Grab his hair with both hands.'],[5.665,'Look up at the mocking Sphinx.'],
    [6.675,'Make sure the handles are still safe.'],[6.955,'Turn on the spot hunting for cover.'])
  const host=r.cast('traveller',[-.411,1.019],2.53)
  host.path([fear,'brace'],[run,'run'],[trip,1.081,-.882,'brace',2.447],
    [4.319,1.416,-1.121,'idle',2.614,.194,half],[rise,1.452,-1.261,'jump',-.659,.243],
    [leap,1.167,-1.536,'run'],[4.57,-2.133,.661,'run'],[4.786,.112,2.443,'run'],
    [cry,1.328,.617,'argue',2.886],[lawn,1.138,-.243,'listen',PI],[gone,'brace'],
    [circle,'run'],[5.428,2.277,-1.641,'run'],[5.472,.818,-2.463,'run'],
    [5.509,-.213,-1.006,'run'],[halt,.336,.181,'brace',PI],[hair,'weep'],[face,'listen'],
    [levers,'pull',2.009],[where,'listen',-.441])
  host.hand('right',choke,run,()=>host.at('neck',-.041,-.024,.092))
  for(const k of signs)host.hand(k<0?'right':'left',hair,face,()=>host.at('head',k*.087,.123,0))
  host.hand('right',levers,6.851,()=>host.at('waist',-.177,.061,.147))
  host.look(p=>[-.488*arc(p,face,6),.36*sin(31*p)*arc(p,where,7),0])
  r.s.view(-1.549,4.139,.024,-.907,1.391)
  r.follow(host,'The frantic search')
  r.s.point(r.v.turn!,'The empty patch of turf',1.142,-1.224,.367)
}

function dawn(r:Score,fly:BirdMaker) {
  const [drop,collide,out,shout,ruin,fall,sleep,day,birds,sit,remember,reason,plan,lift]=r.script(
    [9,'Fling the dying match to the ground.'],[9.033,'Knock one startled Eloi off balance.'],
    [9.126,'Blunder out of the hall.'],[9.424,'Cry to the unanswering sky.'],
    [9.605,'Grope among the bushes in exhaustion.'],[9.692,'Collapse beside the Sphinx, weeping.'],
    [9.873,'Sink into sleep.'],[9.886,'Daylight spreads over the lawn.'],
    [9.922,'Two sparrows hop within reach.'],[10,'Sit up in bewilderment.'],
    [10.187,'Memory returns with a start.'],[10.446,'Reason aloud with himself.'],
    [10.707,'Mimic working on a second machine.'],[10.93,'Look up at the fine morning.'])
  const {s}=r
  const host=r.cast('traveller',[-.458,-.711],.634,'argue')
  const guest=r.cast('eloi',[.04,-.284],-2.016,'brace',{variant:2}).show(drop,9.225)
  guest.path([collide,'brace'],[9.071,.513,.148,'kneel',1.414],[out,'run'],[9.224,2.856,3.653,'run'])
  host.path([drop,'argue'],[collide,'run'],[out,1.347,.658,'run'],[9.291,-1.531,-2.144,'run'],
    [shout,-2.028,1.58,'yearn',-.491],[9.553,'walk'],[ruin,-2.8,.048,'reach',-half],
    [fall,-.519,-.937,'kneel',.892],[9.797,'weep'],[sleep,-.769,-.627,'idle',-.855,.159,-half],
    [day,'idle',-.855,-half],[birds,'idle',-.855,-half],[sit,-.48,-.731,'sit',.617],
    [remember,'sit'],[reason,'sitTalk'],[plan,'sit'],[lift,'sit',1.31])
  grass(r,host,sit,11)
  host.expression('blink',p=>p>=sleep&&p<birds?1:undefined)
  host.look(p=>[-.329*arc(p,shout,ruin)-.349*arc(p,lift,11),.294*arc(p,remember,reason),0])
  host.hand('right',plan,lift,p=>host.at('chest',-.151,.149*arc(p,plan,lift),.354))
  const spent=mount(s.live,'Dashed match',origin,0,m=>m.rod(ivory,origin,[0,.079,0],.004))
  r.frame(p=>{
    throwTo(spent,[-.719,1.339,-.193],[-.469,.017,.356],ease(p,drop,collide),.063)
    spent.visible=p<out
    s.exposure=.487+.513*ease(p,sleep,birds)
  })
  for(const [i,x] of [.211,.861].entries()){
    const {bird,wings}=fly(s,'sparrow',x,.142)
    r.frame(p=>{
      const f=ramp(p,birds,10.281),hop=f*15+i*1.62,away=ease(p,10.287+i*.076,10.49+i*.091)
      bird.visible=p>=birds&&away<1
      bird.position.set(x-.391*f+away*(i?3:-4),.092+.132*Math.max(0,sin(hop))**2+away*2,.141+.106*cos(hop*.5)+away)
      bird.rotation.set(.52*Math.max(0,cos(hop)),.68+f*4,0)
      wings.forEach((wing,j)=>{wing.rotation.z=signs[j]*(1.172*(1-away)+.778*sin(139*p)*away)})
    })
  }
  s.view(1.37,3.563,-.126,-.367,1.102)
  r.follow(host,'The sparrows',1.216);r.follow(host,'Waking on the lawn',1.18,true)
}

function tracks(r:Score) {
  const [rest,up,inspect,ask,laugh,groove,prints,follow,rap,seam,orange,beckon,pointAt,offend,
    leave,white,tryAgain,turn,chase,grab,drag,horror,release]=r.script(
    [11,'Gather himself on the grass.'],[11.076,'Scramble up stiffly and look for water.'],
    [11.244,'Bend down to examine the lawn.'],[11.279,'Question two passers-by in signs.'],
    [11.377,'One laughs; the Traveller restrains his hands.'],[11.536,'Feel the groove in the turf.'],
    [11.624,'Follow the narrow prints with a finger.'],[11.684,'Trace them to the pedestal.'],
    [11.779,'Rap on the hollow bronze.'],[11.807,'Run a finger along the seam.'],
    [12,'Two orange tunics approach.'],[12.144,'Smile and beckon.'],[12.188,'Indicate the door.'],
    [12.258,'The two recoil.'],[12.469,'They turn away in offence.'],[12.53,'Try a third passer-by in white.'],
    [12.702,'Repeat the request.'],[12.728,'The white figure turns away.'],[12.793,'Pursue in three strides.'],
    [12.825,'Catch the loose cloth at the shoulder.'],[12.878,'Pull the reluctant figure towards the Sphinx.'],
    [12.919,'Catch sight of the terrified expression.'],[12.967,'Let the cloth go.'])
  const {s}=r
  const t=r.cast('traveller',[-.48,-1.163],1.22,'sit')
  grass(r,t,rest,up)
  t.path([rest,'sit'],[up,'walk'],[inspect,.176,-1.521,'kneel',.611],[ask,'talk',1.267],
    [laugh,'listen'],[groove,'kneel',1.921],[prints,.101,-2.093,'kneel',2.672],
    [follow,'walk'],[rap,.208,-3.142,'pull',PI],[seam,'reach'],[orange,'listen',1.199],[beckon,'reach'],
    [pointAt,'talk',2.747],[offend,'listen',.716],[white,'talk',1.131],[turn,'listen',.439],
    [chase,'run'],[grab,1.227,-1.387,'pull',.558],[drag,'walk',.531],[horror,.537,-2.667,'listen',.531],
    [release,'idle',.39])
  bend(t,p=>.856*hold(p,11.513,groove,11.671,follow),r)
  t.hand('right',groove,follow,p=>[.436-.19*ease(p,groove,prints),.077,-1.844-.684*ease(p,groove,follow)],true)
  t.hand('right',rap,seam,p=>[.379,1.272,-3.516-.128*arc(p,rap,seam)])
  t.hand('right',seam,11.94,p=>[.291+.827*ease(p,seam,11.94),1.316,-3.684],true)
  t.hand('right',pointAt,offend,[.494,1.32,-3.571],true)
  for(const [i,x] of [1.139,1.932].entries()){
    const passer=r.cast('eloi',[x,-1.417],-1.326,'listen',{variant:6+i}).show(ask,11.513)
    passer.path([laugh,i?'talk':'idle'],[11.437,'walk'],[11.513,x+.423,.738,'walk'])
    const visitor=r.cast('eloi',[x+1.11,.404],-2.497,'walk',{variant:i+1,colour:'#ee8837'}).show(orange,12.686)
    visitor.path([orange,'walk'],[beckon,x,-2.019,'walk'],[pointAt,x-.381,-2.412,'listen',-2.481],
      [offend,'brace'],[leave,'walk'],[12.686,x+1.104,.251,'walk'])
  }
  const youth=r.cast('eloi',[2.019,-1.831],-1.881,'listen',{variant:3,colour:'#fffbea'}).show(white)
  youth.path([white,'walk'],[12.62,1.004,-2.593,'listen',-2.326],[tryAgain,'brace'],
    [turn,'walk'],[grab,1.544,-.948,'listen',.311],[drag,'walk',.526],[horror,.858,-2.227,'weep',-2.464],
    [release,'run'],[12.999,1.493,-1.432,'run'])
  grasp(r,t,'right',chase,grab,release,12.997,()=>youth.at('chest',.091,.231,-.097))
  s.point(r.v.line,'A trail across the lawn',.018,-2.436,.348)
  s.view(-2.518,.389,-.512,-1.617,1.093)
  r.follow(t,'An unwelcome question',1.789,true)
}

function hammer(r:Score) {
  const [face,fist,listen,stone,hammer,dent,powder,watch,sit,restless,up,walk,patience,
    resolve,trap,laugh]=r.script(
    [13,'Square up to the shut panels.'],[13.033,'Thump the door bare-handed.'],
    [13.09,'Put an ear to the bronze.'],[13.254,'Fetch a large river pebble.'],
    [13.305,'Hammer the ornament in bursts.'],[13.367,'Flatten a raised coil.'],
    [13.395,'A shower of green flakes falls.'],[13.617,'A furtive crowd watches from the slope.'],
    [13.729,'Sit down to keep watch.'],[13.769,'Shift impatiently.'],
    [14,'Get up.'],[14.024,'Begin a slow walk back to the bushes.'],
    [14.099,'Counsel patience aloud.'],[14.479,'Turn away from the Sphinx.'],
    [14.823,'Measure the absurdity of the trap.'],[14.982,'Laugh at himself.'])
  const {s}=r
  const host=r.cast('traveller',[-.237,-3.061],3.009,'listen')
  host.path([face,'listen'],[fist,'pull'],[listen,'listen',1.97],[13.186,'walk'],
    [stone,-1.589,.132,'kneel',-.17],[13.278,'run'],[hammer,-.141,-3.047,'pull',PI],
    [13.593,'listen',2.911],[watch,'walk'],[sit,-.374,-1.406,'sit',PI],
    [up,'listen',-.599],[walk,'walk'],[patience,-1.06,-.133,'talk',-.928],[resolve,'walk'],
    [trap,-2.17,1.21,'listen',2.783],[laugh,'talk',.879])
  grass(r,host,sit,up)
  host.look(p=>[.34*arc(p,restless,up),.519*arc(p,listen,stone),.283*arc(p,listen,stone)])
  host.hand('right',fist,listen,p=>[-.081,1.423,-3.354-.308*arc(p,fist,listen)])
  const pebble=mount(s.live,'Hammerstone',[-1.771,.071,.529],0,m=>m.bead(chalk,origin,[.092,.073,.074],16,9))
  const coil=mount(s.live,'Struck coil',[.016,1.44,-3.648],0,m=>{
    m.at(origin,[half,0,0],()=>m.hoop(patina,origin,.153,.032,40,9))
    m.bead(brass,[0,0,.046],.038)
  })
  const chips=Array.from({length:18},()=>box(s.live,0x457567,.028,.032,.014,0,0,0))
  host.hand('right',hammer,13.59,p=>[.011,1.432,-3.309-.256*Math.abs(cos((p-dent)*92))])
  r.frame(p=>{
    if(p<stone)pebble.position.set(-1.771,.071,.529)
    else if(p<13.592)carry(pebble,host)
    else throwTo(pebble,[-.23,1.001,-2.899],[-.741,.063,-2.531],ease(p,13.592,watch),.052)
    coil.scale.z=1-.81*ease(p,dent,powder)
    chips.forEach((chip,i)=>{
      const f=ramp(p,powder+i*.002,13.526+i*.004)
      chip.visible=p>=powder
      chip.position.set(.149*sin(7*i)+f*.191*cos(i),1.414*(1-f*f)+.017,-3.615+f*(.128+.021*i))
      chip.rotation.set(f*19,i,f*22)
    })
  })
  for(let i=0;i<6;i++)r.cast('eloi',[-2.831+i*.831,5.772+.441*cos(i)],[0,-3.07],'listen',{variant:i+3})
    .show(watch,14.016).look(p=>[.23*arc(p,watch,sit),.317*arc(p,restless,up),0])
  host.expression('smile',p=>.69*ease(p,14.957,15))
  s.point(r.v.line,'The bronze panels',0,-3.702,1.452)
  s.view(2.753,-2.097,-.512,-2.784,1.286)
  r.follow(host,'A little patience',1.853,true)
}

function invitation(r:Score) {
  const [approach,open,groove,halt,peek,lever,surrender,throwAt]=r.script(
    [7,'Walk towards the pedestal with bar in hand.'],[7.588,'Notice the unguarded aperture.'],
    [7.756,'Look down into the grooves.'],[8,'Stop short of the opening.'],
    [9,'Peer into the corner.'],[9.345,'Feel for the little controls.'],
    [9.512,'Let the bar hang at his side.'],[9.803,'Throw it away from the doorway.'])
  const {s,v}=r
  const m=machine(s,v,[.464,.0,-6.444],-.493,'idle')
  m.handles.forEach(handle=>{handle.visible=false})
  const t=r.cast('traveller',[-1.43,-2.44],[0,-3.917],'walk')
  t.path([approach,'walk'],[open,-.622,-2.925,'listen',3.01],[groove,'walk'],[halt,-.289,-3.19,'brace',3.009],
    [peek,'listen',2.946],[lever,'pull'],[surrender,'idle'],[throwAt,'reach',-1.431])
  t.look(p=>[.523*arc(p,groove,halt),.36*arc(p,peek,lever),0])
  t.hand('left',lever,surrender,()=>t.at('waist',.149,.093,.141))
  const iron=bar(r,t)
  r.frame(p=>{
    if(p>=throwAt)throwTo(iron,[-.499,1.211,-3.036],[-2.609,.069,-1.664],ease(p,throwAt,9.974),.632)
  })
  s.view(2.38,-.091,-.627,-2.817,1.432)
  r.follow(t,'The open bronze portal')
  s.point(v.turn!,'In the recess',.464,-6.444,1.218)
}

export function theft(r:Score,fly:BirdMaker) {
  switch(r.v.beat){
    case 'stolen':return missing(r)
    case 'sparrows':return dawn(r,fly)
    case 'tracks':return tracks(r)
    case 'bronze':return hammer(r)
    case 'invitation':return invitation(r)
  }
}
