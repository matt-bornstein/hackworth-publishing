import { brass, bronze, ebony, paint } from '../../furniture/finishes'
import { type P } from '../../furniture/workshop'
import { half, PI } from '../../world/workshop'
import { iron, mount, origin, pocketWatch } from './atelier'
import { angle, arc, between, ease, hold, point, ramp, type Part, type Score } from './blocking'
import { bend, carry, match } from './business'
import type { Player } from './company'
import { seats } from './house'
import type { Machine } from './machine'

export const thursday:Player[]=['traveller','narrator','filby','doctor','mayor','psychologist','youth']
export const supper:Player[]=['traveller','narrator','editor','doctor','silent','psychologist','journalist']
const {sin,cos}=Math
type Company=Part[]

/** Eyes lead a change of speaker, within a seated man's available turn.
 * Silences (including reported, rather than spoken, lines) are explicit. */
export function listen(r:Score,men:Company,...speeches:[number,number,number][]) {
  for(const [a,b,who] of speeches)men[who].do(a,b,'sitTalk')
  r.frame(p=>{
    const line=speeches.find(([a,b])=>p>=a&&p<b)
    if(!line)return
    const [a,b,index]=line
    const {x,z}=men[index].root.position
    for(const man of men){
      if(man===men[index]||man.pose!=='sit')continue
      const g=man.root
      const d=angle(g.position.x,g.position.z,[x,z])-g.rotation.y
      const attention=arc(p,a,b)**.25
      man.part('head').rotateY(.71*Math.tanh(Math.atan2(sin(d),cos(d)))*attention)
    }
  })
}

function pipe(r:Score,owner:Part,from:number) {
  const pipe=mount(r.s.live,'The inventor’s pipe',origin,0,m=>{
    m.tube(ebony,[[.024,0,0],[0,0,.077],[0,.011,.139]],.01,8,13)
    m.turn(paint('veneer',0x93442a),[0,-.019,.145],[[0,.021],[.024,.029],[.068,.032],[.07,.024]],23)
    m.hoop(brass,[0,.046,.145],.03,.004)
    m.disc(iron,[0,.049,.145],.024,.003)
  })
  r.frame(p=>{
    pipe.visible=p>=from
    carry(pipe,owner)
  })
  return pipe
}

export function cigar(r:Score,man:Part,from:number) {
  const tobacco=mount(r.s.live,'Rolled tobacco',origin,0,m=>{
    m.rod(paint('veneer',0x884e35),[0,0,-.04],[0,0,.119],.009)
    m.rod(brass,[0,0,.042],[0,0,.058],.01)
    m.rod(iron,[0,0,.119],[0,0,.128],.009)
  })
  r.frame(p=>{
    tobacco.visible=p>=from
    carry(tobacco,man)
  })
  return tobacco
}

function dimensions(r:Score,men:Company) {
  const [host,,filby,doctor,mayor,psych,youth]=men
  const {s,v}=r
  const cube=s.live.getObjectByName('A solid with duration')!
  switch(v.beat) {
    case 'cube':{
      const [lecture,pointing,demand,objection,line,plane,agree,corners,interrupt,stop,lost,challenge,
        think,duration,four]=r.script(
        [1,'Turn from the fire to the ring of patent chairs.'],[1.758,'Count off points with the long index finger.'],
        [2,'Challenge the schoolroom geometry; address Filby.'],[3,'Filby leans across his chair arm to protest.'],
        [4.404,'Draw a line in air along one edge.'],[4.772,'Spread the other palm flat across it.'],
        [5,'The Psychologist accepts the abstraction.'],[6,'Trace three adjoining lengths of brass.'],
        [7,'Filby thrusts a hand forward for the solid.'],[8.293,'Stop him with a raised palm.'],
        [9,'Filby turns a baffled palm upwards.'],[10,'Lift the cube clear; demand that it last.'],
        [11,'Filby retreats into his chair.'],[11.213,'Turn the little cage through three axes.'],
        [11.577,'Set it down, leaving one finger raised for time.'])
      listen(r,men,[objection,4,2],[agree,corners,5],[interrupt,8,2],[lost,challenge,2])
      host.path([lecture,'talk',.52],[pointing,'argue',-.17],[demand,'talk',1.13],[objection,'listen',1.21],
        [4,'talk',.72],[line,'talk',.17],[agree,'listen',-.72],[corners,'talk',.16],
        [interrupt,'listen',.87],[8,'talk',1.2],[lost,'listen',.29],[challenge,-6.247,-8.247,'talk',.11],[four,'argue',.48])
      host.hand('right',pointing,demand,p=>[-6.39,1.63+.092*sin((p-pointing)*71),-8.01],true)
      host.hand('right',line,agree,p=>[-6.49+.37*ease(p,line,4.702),1.21,-7.99],true)
      host.hand('left',plane,agree,[-6.09,1.17,-8.008])
      host.hand('left',stop,lost,[-5.79,1.54,-8.341])
      filby.look(p=>[.33*ease(p,think,11.16),-.14*arc(p,objection,4),.17*arc(p,lost,challenge)])
      psych.hand('left',agree,corners,[-7.004,.96,-7.692])
      const lift=(p:number)=>hold(p,challenge,10.38,four,11.733)
      bend(host,p=>.536*hold(p,9.799,challenge,11.731,12)*(1-lift(p)),r)
      host.hand('right',challenge,11.753,p=>between([-6.294,.983,-7.538],[-6.331,1.491,-7.953],lift(p)))
      r.frame(p=>{
        const f=lift(p)
        cube.position.set(...between([-6.127,.724,-7.468],host.at('rightHand',.109,-.186,.028),f))
        cube.rotation.set(.57*f*sin(7*p),.39+f*ease(p,duration,four)*2.84,.22*f)
      })
      s.view(-5.164,-4.395,-6.017,-8.425,1.288)
      r.follow(host,'The Time Traveller');r.follow(filby,'Filby',1.49,true)
      break
    }
    case 'portrait':{
      const [cigarLine,light,cheer,ask,mayorReply,axes,plan,knit,bright,show,boy,teen,lad,man,chart,draw,
        high,low,up,end]=r.script(
        [12,'The youth interrupts, cigar upright.'],[12.244,'Dip the cigar twice above the little lamp.'],
        [13,'The Traveller brightens at this support.'],[13.878,'Look round the chairs for an answer.'],
        [14,'The Mayor admits ignorance.'],[15.125,'Set both hands at right angles.'],
        [15.673,'Flatten the model in perspective between the palms.'],[16.174,'The Mayor frowns over the demonstration.'],
        [16.621,'He mouths a tentative assent.'],[17,'Step round to the easel.'],
        [17.319,'Point to the first, smallest likeness.'],[17.464,'Shift to fifteen.'],
        [17.51,'Indicate the seventeen-year-old.'],[17.562,'Finish with the grown profile.'],
        [18.265,'Drop from the pictures to the weather sheet.'],[18.357,'Place a finger on the trace.'],
        [18.471,'Mark yesterday’s high.'],[18.513,'Follow the fall after dark.'],
        [18.554,'Bring the finger up again.'],[18.656,'Lift from the chart and turn to the company.'])
      listen(r,men,[cigarLine,light,6],[12.74,cheer,6],[mayorReply,15,4],[16,knit,4],[16.427,16.92,4])
      youth.path([light,-8.738,-6.127,'walk'],[12.435,-6.131,-6.432,'walk'],
        [12.53,-5.731,-6.682,'reach',PI],[12.74,'talk',-2.67],[cheer,'walk'],[13.084,-6.91,-6.31,'walk'],[13.213,-8.738,-6.127,'sit',2.284])
      youth.hand('right',12.53,12.74,p=>[-5.701,1.179+.15*cos((p-12.53)*31)**2,-7.231])
      cigar(r,youth,cigarLine)
      host.path([cigarLine,'listen',-1.14],[cheer,'talk',-.28],[ask,'talk',1.16],
        [mayorReply,'listen',1.22],[15,'talk',.25],[16,'listen',1.01],[show,'walk'],
        [17.103,-6.791,-9.878,'walk'],[17.236,-7.838,-10.189,'walk'],
        [boy,-8.891,-9.154,'reach',-2.41],[teen,-8.601,-9.432,'reach',-2.41],
        [lad,-8.291,-9.659,'reach',-2.41],[man,-8.014,-9.941,'talk',-2.41],
        [18,'talk',1.21],[chart,'walk'],[draw,-8.857,-9.211,'reach',-2.41],
        [high,'reach',-2.41],[low,-8.549,-9.455,'reach',-2.41],
        [up,-8.331,-9.654,'reach',-2.41],[end,-8.103,-9.884,'talk',-2.41],[18.81,'talk',1.2])
      mayor.expression('brow',p=>p>=knit&&p<bright?-.59:undefined).look(p=>[.284*arc(p,knit,bright),0,.18*arc(p,bright,show)])
      host.hand('left',axes,15.296,[-5.951,1.457,-8.122])
      host.hand('right',axes,15.296,[-6.279,1.641,-7.981])
      host.hand('left',plan,16,p=>[-5.924,1.42-.22*ease(p,plan,15.893),-8.092])
      const sheet=(x:number,y:number):P=>[-8.989+.741*x+.081,y,-9.983-.67*x+.091]
      host.hand('right',boy,17.641,p=>{
        const i=ease(p,boy,teen)+ease(p,teen,lad)+ease(p,lad,man)
        return sheet(-.585+.39*i,1.615+.029*i)
      },true)
      bend(host,p=>.25*hold(p,chart,draw,end,18.743),r)
      host.hand('right',draw,end,p=>{
        const i=4*ease(p,draw,high)+14*ease(p,high,low)+12*ease(p,low,up)+12*ease(p,up,end)
        return sheet(-.757+i*.036,1.161+.118*sin(.159*i)+.042*sin(i))
      },true)
      s.view(-4.844,-5.377,-6.802,-8.681,1.414)
      r.follow(host,'The Time Traveller')
      s.point(v.turn!,'The barometer trace',-8.989,-9.983,1.451)
      break
    }
    case 'balloon':{
      const [coal,answer,sides,depth,height,balloons,jump,drop,now,fall,objection,recall,reverse,protest,reason]=r.script(
        [19,'The doctor fixes on one glowing coal.'],[20,'Smile back across the table.'],
        [20.275,'Sweep an arm from right to left.'],[20.374,'Demonstrate backward and forward.'],
        [20.782,'Reach overhead, then let gravity take the hand.'],[21.621,'The doctor raises a balloon on an imaginary tether.'],
        [22.191,'Spring briefly up on the toes.'],[24,'Snap the hand down.'],
        [26,'Pace the sweep of the present past the chairs.'],[26.763,'Illustrate the fall from a great height.'],
        [27,'The Psychologist interrupts with two hands spread.'],[28.146,'Pause, eyes unfocused, as if absent.'],
        [28.933,'Turn back against the earlier line of travel.'],[29,'Filby breaks in and the host turns on him.'],
        [32,'Challenge his reason; Filby shakes his head.'])
      listen(r,men,[coal,answer,3],[21,22,3],[23,drop,3],[25,now,3],[objection,28,5],[protest,30,2],[31,reason,2],[33,34,2])
      doctor.look(p=>[.25*arc(p,coal,answer),.62*arc(p,coal,answer),0])
      doctor.hand('left',balloons,22,p=>[-4.392,.984+.37*ease(p,balloons,21.891),-8.211])
      host.path([coal,'listen',1.421],[answer,'talk',.41],[height,'argue',.129],[21,'listen',1.527],
        [22,'talk',.341],[jump,'crouch'],[22.325,'jump'],[22.532,'brace'],[22.713,'talk'],[23,'listen',1.38],
        [drop,'talk',.914],[25,'listen',1.422],[now,'talk',.64],[26.242,'walk'],
        [26.538,-5.433,-8.422,'talk',.932],[objection,'listen',-1.014],[28,'talk',-1.013],
        [recall,'idle',-.38],[28.385,'talk',-.718],[reverse,'walk'],[protest,-6.23,-8.51,'listen',2.23],
        [30,'talk',2.1],[31,'listen'],[reason,'argue'],[33,'listen'])
      host.hand('right',sides,height,p=>[-6.384+.561*ease(p,sides,depth),1.374,-8.048-.282*arc(p,depth,height)])
      host.hand('left',height,21,p=>[-5.963,1.297+.675*arc(p,height,21),-8.414])
      host.hand('right',drop,25,p=>[-5.998,1.623-.635*ease(p,drop,24.28),-8.104])
      host.hand('right',fall,objection,p=>[-5.189,1.94-.945*ease(p,fall,26.934),-8.117])
      host.cue((p,pose)=>{host.root.position.y+=.173*arc(p,22.325,22.532);return pose})
      psych.hand('left',objection,27.76,[-6.903,1.131,-7.236]).hand('right',objection,27.76,[-7.371,1.109,-7.66])
      filby.look(p=>[0,.24*sin(16*p)*arc(p,33,34),0])
      s.view(-5.927,-4.237,-4.582,-7.828,1.097)
      r.follow(doctor,'The Medical Man',1.49);r.follow(psych,'The Psychologist',1.47,true)
      break
    }
    case 'interest':{
      const [reply,machine,interrupt,steer,laugh,proof,history,warning,greek,retort,invest,interest,society,object,
        start,insist,weary,dare]=r.script(
        [34,'Face the doubter across the rug.'],[34.747,'Describe a machine with hands braced on two controls.'],
        [35,'The youth cuts in.'],[36,'Move the invisible controls independently.'],[37,'Filby throws his head back laughing.'],
        [38,'Claim a test and turn to the Psychologist.'],[39,'The Psychologist gestures back to the battlefield.'],
        [40,'The doctor calls him to account.'],[41,'The youth tries out an ancient tongue.'],
        [42,'The doctor waves away his scholarship.'],[43,'The youth fishes out a coin.'],
        [43.635,'Measure its potential increase across a palm.'],[44,'The narrator proposes a society without capital.'],
        [45,'The Psychologist bursts out.'],[46,'The inventor attempts an explanation.'],
        [47,'The narrator insists on proof.'],[48,'Filby rubs his forehead.'],[49,'The Psychologist sweeps the way clear.'])
      listen(r,men,[interrupt,steer,6],[history,warning,5],[warning,greek,3],[greek,retort,6],[retort,invest,3],
        [invest,society,6],[society,object,1],[object,start,5],[insist,weary,1],[weary,dare,2],[dare,50,5])
      host.path([reply,'talk',2.142],[machine,'talk',.081],[interrupt,'listen',-.868],[steer,'talk',.05],
        [laugh,'listen',1.41],[proof,'argue',-.767],[history,'listen',-1.033],[warning,'listen',1.19],
        [greek,'listen',-.916],[society,'listen',-1.77],[start,'talk',-.924],[insist,'listen',-1.677],
        [weary,'listen',1.8],[dare,'listen',-.824])
      host.hand('right',machine,laugh,p=>[-6.437,1.264,-7.971-.18*arc(p,steer,laugh)])
      host.hand('left',machine,laugh,p=>[-6.016,1.3+.164*arc(p,steer,laugh),-8.069])
      filby.look(p=>[-.33*arc(p,laugh,proof),0,.061*sin(22*p)*arc(p,laugh,proof)])
      filby.hand('right',weary,dare,()=>filby.at('head',-.059,.084,.141))
      const coin=mount(s.live,'Speculative capital',origin,0,m=>m.disc(brass,origin,.022,.004))
      youth.hand('right',invest,society,p=>[-8.669+.212*ease(p,invest,interest),.651+.46*ease(p,invest,interest),-6.412])
      youth.hand('left',interest,society,p=>[-8.347,1.079+.15*arc(p,interest,society),-6.206])
      r.frame(p=>{coin.visible=p>=invest&&p<society;carry(coin,youth)})
      psych.hand('left',dare,50,p=>[-7.146+.323*arc(p,dare,50),1.108,-7.128])
      s.view(-7.038,-4.281,-6.293,-8.067,1.282)
      r.follow(host,'The Time Traveller');r.follow(youth,'The Very Young Man',1.52,true)
    }
  }
}

function trial(r:Score,men:Company,m:Machine) {
  const [host,narrator,filby,doctor,,psych,youth]=men
  const {s,v}=r
  const table:P=[-6.217,.724,-7.611]
  const [begin,draw,set,place,seat,sit,close,watch,ready,look,question,clasp,glint,pointAt,levers,
    rise,admire,peer,forward,back,saddle,examine]=r.script(
    [1,'Bring the bright framework in on the right palm.'],[1.251,'Hook the left hand round the octagonal edge.'],
    [1.333,'Drag the two near legs onto the hearthrug.'],[1.356,'Lower the model beside the lamp.'],
    [1.385,'Pull the patent chair up behind him.'],[1.404,'Sit facing the little saddle.'],
    [1.642,'The narrator draws his own armchair closer.'],[1.708,'Filby peers past the inventor’s shoulder.'],
    [1.827,'The youth stands behind the Psychologist.'],[2,'Survey the witnesses, then the machine.'],
    [2.656,'The Psychologist presses him to begin.'],[3.102,'Join both hands above the mechanism.'],
    [3.555,'A glimmer runs down the transparent stay.'],[3.796,'Point to the quivering crystal.'],
    [3.865,'Distinguish the pair of controls.'],[4,'The doctor rises and bends over the apparatus.'],
    [4.66,'He looks up to praise the workmanship.'],[5.091,'The others rise to look in turn.'],
    [5.294,'Indicate the forward detent.'],[5.395,'Point out the reversing one.'],
    [5.453,'Show where the rider belongs.'],[5.787,'The witnesses check the table itself.'])
  host.path([begin,-6.242,-7.546,'talk',.04],[draw,'pull',.03],[set,-6.23,-8.188,'reach',.159],
    [place,'reach',.041],[seat,'pull',-.723],[sit,-6.247,-8.548,'sit',.276],[look,'sit',.441],
    [3,'sitTalk',.194],[clasp,-6.247,-8.356,'sitTalk',.032],[3.985,'sitTalk',.044],
    [rise,-6.247,-8.548,'sit',1.071],[5,'sitTalk',.24],[5.191,-6.247,-8.317,'sitTalk',.147],[5.712,'sitTalk',.316])
  const carried=(p:number):P=>[-6.361,1.33+.064*arc(p,begin,draw),-7.113-.643*ease(p,draw,set)]
  host.hand('right',begin,seat,p=>between(carried(p),[-6.217,.766,-7.611],ease(p,place,seat)))
  host.hand('left',draw,set,p=>[-6.001,.719,-7.179-.74*ease(p,draw,set)])
  r.frame(p=>{
    m.root.position.set(...between(host.at('rightHand',0,.018,0),table,ease(p,place,seat)))
  })
  m.drive(p=>({glow:.25+2.31*arc(p,glint,pointAt)}))
  narrator.path([begin,-8.308,-9.047,'sit',1.172],[close,'sit'],[1.701,-7.918,-9.047,'sit',1.172])
  filby.look(p=>[.318*hold(p,watch,ready,rise,5),.162*arc(p,watch,look),-.166*arc(p,watch,look)])
  youth.path([begin,-8.738,-6.127,'listen',2.324],[ready,'walk'],[1.889,-8.066,-6.733,'listen',2.21])
  listen(r,men,[question,3,5])
  bend(host,p=>.394*hold(p,1.22,draw,set,place)+.57*hold(p,3,clasp,3.985,rise)+.586*hold(p,peer,5.191,5.538,5.67),r)
  host.hand('right',clasp,pointAt,[-6.173,1.055,-7.816])
  host.hand('left',clasp,pointAt,[-6.108,1.054,-7.817])
  host.hand('right',pointAt,levers,()=>point(m.rig,-.214,1.214,-.471),true)
  host.hand('left',levers,rise,p=>m.grip(p<3.951?0:1),true)
  host.hand('right',forward,saddle,p=>m.grip(p<back?0:1),true)
  host.hand('left',saddle,5.538,()=>point(m.rig,0,.68,0),true)
  doctor.path([rise,-4.594,-7.99,'walk'],[4.32,-5.227,-7.88,'listen',-1.103,.0,.273],
    [admire,'talk',-2.12],[5.092,'walk'],[5.34,-4.051,-8.036,'sit',-1.694])
  psych.path([peer,-7.041,-7.388,'walk'],[5.165,-6.843,-7.292,'listen',1.642,0,.227],[examine,'kneel'])
  for(const guest of [narrator,filby,men[4],youth])bend(guest,p=>.32*hold(p,peer,5.178,examine,5.961),r)
  s.view(-5.628,-5.609,-6.193,-7.633,1.032)
  s.follow(v.line,'The little mechanism',m.root,.337)
  r.follow(doctor,'The Medical Man',1.67,true)
}

function borrowed(r:Score,men:Company,m:Machine) {
  const [host,,filby,,,psych]=men
  const {s,v}=r
  const [still,almost,first,refuse,borrow,guide,send,lever,gust,jump,snuff,spin,ghost,gone,
    silence,curse,stoop,laugh,question,up,grate,fill]=r.script(
    [6,'Freeze around the intact apparatus.'],[6.042,'The Psychologist starts to turn to the narrator then stops.'],
    [6.124,'The inventor extends his own finger.'],[6.201,'Withdraw the finger before the stud.'],
    [6.23,'Turn and ask for another hand.'],[6.295,'Take the Psychologist by the wrist.'],
    [6.394,'Guide the extended forefinger to the ivory tip.'],[6.522,'The borrowed finger depresses the lever.'],
    [6.611,'The witnesses draw back in a gust.'],[6.645,'The lamp flares up.'],
    [6.707,'The left mantel candle goes out.'],[6.735,'The model swings round.'],
    [6.789,'The brass thins to a translucent vortex.'],[6.923,'Leave only the lamp.'],
    [7,'Stare at the newly bare patch.'],[7.516,'Filby breaks the silence.'],
    [8.147,'The Psychologist drops down to search underneath.'],[8.273,'The inventor laughs at the search.'],
    [8.433,'Return the Psychologist’s question.'],[8.631,'Rise from the chair.'],
    [8.693,'Walk round it to the mantel.'],[8.836,'Turn away and fill the pipe.'])
  psych.path([still,-6.837,-7.327,'listen',1.72],[almost,'listen',2.45],[first,'listen',1.717],
    [guide,-6.768,-7.523,'pull',1.523],[lever,'reach',1.377],[gust,'brace',1.521],
    [silence,'listen',1.652],[stoop,'kneel',1.615])
  host.path([still,'sit',.212],[first,'sit',.035],[refuse,'sitTalk',-.17],[borrow,'sitTalk',-.626],
    [guide,-6.264,-8.324,'sit',.093],[gust,'sit',.069],[laugh,-6.247,-8.548,'sitTalk',-.654],[question,'sitTalk'],
    [up,-5.619,-8.389,'listen',-.519],[grate,'walk'],[8.765,-5.872,-9.584,'walk'],
    [fill,-6.263,-10.329,'pull',PI])
  listen(r,men,[curse,8,2])
  filby.look(p=>[.31*hold(p,jump,gone,curse,8),.36*arc(p,jump,snuff),-.12*arc(p,curse,8)])
  bend(host,p=>.42*hold(p,first,6.184,refuse,borrow)+.866*hold(p,borrow,guide,gust,6.703),r)
  bend(psych,p=>.39*hold(p,guide,send,gust,jump)+.58*ease(p,stoop,8.261),r)
  m.drive(p=>{
    const swing=ease(p,spin,gone)
    return {right:-.55-.72*ease(p,lever,6.554),glow:.393+1.02*arc(p,lever,ghost),phase:swing*31,fade:swing}
  })
  host.hand('right',first,refuse,p=>between([-6.437,1.026,-8.216],m.grip(0),ease(p,first,refuse)),true)
  psych.hand('right',guide,gust,p=>between([-6.489,1.014,-7.62],m.grip(0,.391),ease(p,send,lever)),true)
  host.hand('right',guide,6.554,()=>psych.at('handR',0,.012,-.017))
  psych.hand('right',8.22,9,p=>[-6.45,.41+.14*arc(p,8.22,9),-7.502])
  host.expression('smile',p=>p>=laugh&&p<up?.68:undefined)
  pipe(r,host,fill)
  mount(s.live,'Tobacco jar',[-6.012,1.934,-11.111],0,m=>{
    m.turn(bronze,origin,[[0,.076],[.124,.099],[.162,.076]],24)
    m.hoop(brass,[0,.162,0],.078,.006)
  })
  host.hand('left',fill,9,[-6.134,1.861,-10.812])
  s.view(-6.06,-5.046,-6.334,-7.632,1.017)
  s.point(v.line,'The white lever',-6.177,-7.516,1.074)
  r.follow(psych,'The Psychologist',1.312,true)
}

function empty(r:Score,men:Company) {
  const [host,,,doctor,mayor,psych]=men
  const [question,stoop,light,cigarAt,lab,doubt,reply,idea,why,argument,retort,objection,prompt,
    reassure,wheel,pass,see,wait,ask,morning]=r.script(
    [9,'The doctor breaks the exchange of stares.'],[10.088,'Bend to kindle a spill on the coals.'],
    [10.18,'Turn, bringing the spill to the pipe.'],[10.474,'The Psychologist tries an uncut cigar.'],
    [10.722,'Indicate the laboratory across the passage.'],[11,'Filby demands a direction of travel.'],
    [12,'Weigh two alternatives with an open palm.'],[13.443,'The Psychologist claims the past.'],
    [14,'Turn squarely to him for a reason.'],[15,'He points to the supposed forward path.'],
    [16,'The narrator traces it backwards.'],[17,'The Mayor turns to hear the inventor’s answer.'],
    [18,'Invite the Psychologist to solve his own paradox.'],[19,'He reassures the company.'],
    [19.32,'Turn his wrist to represent a spinning spoke.'],[19.861,'Sweep his open hand through the missing frame.'],
    [19.958,'Show the empty hand.'],[20,'Sit still facing the bare table.'],
    [20.487,'The host solicits a verdict.'],[21,'The doctor counsels waiting until morning.'])
  listen(r,men,[9.15,10,3],[doubt,reply,2],[idea,why,5],[argument,retort,5],[retort,objection,1],[objection,prompt,4],
    [reassure,19.212,5],[ask,morning,0],[morning,22,3])
  host.path([question,-6.263,-10.329,'listen',2.117],[10,'talk',PI],[stoop,'kneel',PI],
    [light,'listen',-.521],[10.642,'talk',.126],[lab,'argue',.911],[doubt,'listen',1.19],
    [reply,'talk',.498],[idea,'listen',-.619],[why,'talk'],[argument,'walk'],
    [15.41,-5.673,-9.179,'walk'],[15.86,-5.707,-8.267,'listen',-1.751],
    [objection,'listen',.87],[prompt,-6.247,-8.548,'sitTalk',-.914],[wait,'sit',.181])
  const bowl=pipe(r,host,question)
  host.hand('left',stoop,10.313,p=>between([-6.241,.558,-10.943],point(bowl,0,.084,.144),ease(p,10.129,light)))
  match(r,host,stoop,10.313,undefined,'leftHand')
  const roll=cigar(r,psych,cigarAt)
  r.frame(p=>{roll.visible=p>=cigarAt&&p<idea})
  psych.hand('right',10.521,lab,()=>psych.at('lips',-.037,.013,.13))
  psych.path([19.212,-7.011,-7.412,'walk'],[wheel,-6.816,-7.261,'talk',1.692],
    [pass,-6.718,-7.519,'reach',1.413],[see,'talk'],[wait,-7.458,-7.169,'sit',2.129])
  bend(psych,p=>.723*hold(p,19.742,pass,see,wait),r)
  psych.hand('right',wheel,19.721,p=>[-6.461,1.23+.142*cos(44*p),-7.37+.142*sin(44*p)])
  psych.hand('right',pass,see,p=>[-6.153,.886,-7.769+.624*ease(p,pass,see)])
  mayor.look(p=>[0,.459*ease(p,17.692,prompt),0])
  r.s.view(-6.667,-4.406,-6.481,-7.724,1.12)
  r.follow(doctor,'The Medical Man',1.5);r.follow(psych,'The Psychologist',1.49,true)
}

function returnStory(r:Score,men:Company) {
  const [host,narrator,editor,doctor,,psych,journalist]=men
  const {v,s}=r
  const flowers=s.live.getObjectByName('Two unfamiliar flowers')
  if(v.beat==='silence'){
    const [ask,lean,retort,refuse,plea,eight,fatigue,promise,assent,story,vivid,journal,glances,hush]=r.script(
      [20,'Indicate the new faces to the narrator.'],[20.543,'Lean back into the patent chair.'],
      [21,'The Editor objects.'],[22,'Wave away the debate.'],[22.275,'Raise one finger against interruptions.'],
      [22.608,'Look down at the watch chain after the eight days.'],[22.759,'The shoulders sink with exhaustion.'],
      [22.936,'Demand silence once more.'],[23,'The Editor answers and the others assent.'],
      [23.142,'Begin from deep in the chair.'],[23.208,'Lean forward into the light.'],
      [23.749,'The Journalist edges into the circle of light.'],[23.863,'Glance from guest to guest.'],
      [23.915,'Settle every gaze on the inventor.'])
    listen(r,men,[ask,retort,0],[retort,refuse,2],[refuse,assent,0],[assent,23.032,2],
      [23.032,23.063,1],[23.029,23.066,3],[23.036,23.064,5],[23.033,23.067,6],[story,24,0])
    host.cue((p,pose)=>{
      host.root.position.z+=.138*ease(p,vivid,23.349)
      host.root.rotation.y-=.41*arc(p,ask,retort)
      return pose
    })
    bend(host,p=>-.217*hold(p,lean,20.847,refuse,plea)+.183*arc(p,fatigue,promise)-.21*hold(p,story,23.183,vivid,23.316)+.186*ease(p,vivid,23.345),r)
    host.hand('right',plea,22.426,[-6.399,1.438,-8.224],true)
    host.hand('right',promise,assent,[-6.36,1.424,-8.237],true)
    host.look(p=>[.38*arc(p,eight,fatigue),-.389*arc(p,ask,retort),.067*arc(p,story,vivid)])
    bend(journalist,p=>.21*ease(p,journal,glances),r)
    for(const [i,guest] of men.slice(1).entries())guest.look(p=>[0,(i%2?.55:-.42)*arc(p,glances,hush),0])
  }else if(v.beat==='pause'){
    const [halt,pocket,draw,lay,study,resume]=r.script(
      [6,'Break off in mid-recollection.'],[6.154,'Put a hand into the jacket pocket.'],
      [6.309,'Draw out the two flattened flowers.'],[6.471,'Lean out and lay them beside the lamp.'],
      [6.74,'Let the company look at the paired blossoms.'],[6.862,'Withdraw the empty hand and continue.'])
    const end:P=[-6.169,.751,-7.784]
    host.path([halt,'sitTalk'],[pocket,'sit'],[resume,'sitTalk'])
    bend(host,p=>.57*hold(p,draw,lay,study,resume),r)
    host.hand('right',pocket,resume,p=>between(host.at('waist',-.168,.145,.143),end,ease(p,draw,study)))
    r.frame(p=>{
      flowers!.visible=p>=draw
      flowers!.position.set(...between(host.at(),end,ease(p,lay,study)))
      flowers!.rotation.set(-half*(1-ease(p,lay,study)),-.361,0)
    })
    for(const guest of men.slice(1))guest.look(p=>[.31*ease(p,lay,study),0,0])
  }else if(v.beat==='doubt'){
    const [end,look,ask,rise,tap,quiet,scrape,scan,inspect,watch,editorUp,pity,shoulder,doubt,
      evade,answer,turn,fire,puff]=r.script(
      [1,'Finish the account and search the faces.'],[1.416,'Turn especially to the doctor.'],
      [1.916,'Offer the story for judgment.'],[2,'Reach for the pipe and go to the hearth.'],
      [2.106,'Tap the bowl against successive grate bars.'],[2.198,'The hand falls still.'],
      [2.255,'The listeners shift in the creaking chairs.'],[2.366,'The narrator scans the audience.'],
      [2.737,'The Editor studies the end of his cigar.'],[2.846,'The Journalist fumbles for a watch.'],
      [3,'The Editor sighs and stands.'],[3.222,'He approaches with a rueful compliment.'],
      [3.646,'Rest a hand on the inventor’s shoulder.'],[4,'The Traveller turns to challenge him.'],
      [5,'The Editor hesitates.'],[6,'The Traveller lets him off.'],[7,'Face the room and ask for matches.'],
      [7.365,'Strike a match over the pipe.'],[7.564,'Puff and let the admission trail away.'])
    host.path([end,'sitTalk',.192],[look,'sitTalk',.843],[ask,'sitTalk',-.239],[rise,-5.656,-8.771,'walk'],
      [2.061,-5.864,-10.016,'walk'],[tap,-6.091,-10.476,'kneel',PI],[quiet,'listen',-.091],
      [doubt,'talk',1.46],[evade,'listen'],[answer,'talk'],[turn,'talk',-.282],[puff,'talk',-.123])
    pipe(r,host,rise)
    bend(host,p=>.431*arc(p,tap,quiet),r)
    host.hand('right',tap,quiet,p=>[-6.189+.33*ramp(p,tap,quiet),.483+.143*sin(122*p)**2,-10.905])
    host.hand('right',fire,8,()=>host.at('lips',-.033,-.043,.027))
    host.hand('left',fire,puff,()=>host.at('rightHand',0,.068,.144))
    match(r,host,fire,puff,undefined,'leftHand')
    narrator.look(p=>[0,.62*arc(p,scan,inspect),0])
    bend(doctor,p=>.144*arc(p,scrape,scan),r)
    editor.path([editorUp,-5.177,-9.969,'walk'],[pity,-5.356,-10.381,'talk',-1.571],
      [shoulder,-5.528,-10.478,'talk',-1.57],[doubt,'listen'],[evade,'talk'],[answer,'listen'])
    cigar(r,editor,end)
    editor.hand('right',inspect,editorUp,()=>editor.at('head',-.136,-.164,.297))
    editor.hand('left',shoulder,evade,()=>host.at('armL'))
    watchGesture(r,journalist,watch,editorUp)
  }else{
    const [gaze,turn,up,approach,study,odd,peer,request,time,cabs,inspect,ask,hesitate,refuse,
      press,temple,recall,glance,question,resolve]=r.script(
      [8,'Fall silent over the mallows.'],[8.431,'Turn the pipe hand over to inspect the knuckles.'],
      [9,'The doctor rises from his chair.'],[9.122,'Walk over to the lamplight.'],
      [9.227,'Bend close to the dried flowers.'],[9.378,'Point out the unusual centre.'],
      [9.558,'The Psychologist leans in.'],[9.785,'He puts out a hand for a specimen.'],
      [10,'The Journalist raises his watch in alarm.'],[11,'The Psychologist reassures him.'],
      [12,'The doctor turns the flowers over in the light.'],[12.858,'Offer the open palm and ask to keep them.'],
      [13,'The Traveller wavers.'],[13.475,'He sharply refuses.'],[14,'The doctor presses him on their origin.'],
      [15,'The Traveller raises his hand to his temple.'],[15.193,'Gesture back to the pocket Weena filled.'],
      [15.292,'Search the room for a familiar object.'],[15.532,'Doubt the existence of both machines.'],
      [15.92,'Rise abruptly towards the lamp.'])
    host.path([gaze,'sit'],[hesitate,'sit'],[refuse,'sitTalk'],[press,'sit'],[temple,'sitTalk'],[resolve,-5.74,-8.118,'reach',.213])
    pipe(r,host,gaze)
    host.look(p=>[.443*hold(p,gaze,turn,up,approach),.61*sin(11*p)*arc(p,glance,resolve),0])
    host.hand('right',turn,up,()=>host.at('chest',-.112,.124,.342))
    host.hand('left',temple,recall,()=>host.at('head',.092,.068,.047))
    host.hand('left',recall,glance,()=>host.at('waist',.193,.147,.118))
    host.hand('right',question,resolve,[-6.245,.974,-7.963])
    doctor.path([up,-4.563,-8.01,'walk'],[approach,-5.022,-7.966,'walk'],
      [study,-5.38,-7.667,'listen',-1.276],[odd,'talk'],[peer,'listen'],[inspect,'talk'],
      [hesitate,'listen',-1.99],[press,'talk'],[temple,'listen'])
    bend(doctor,p=>.57*hold(p,approach,study,ask,hesitate),r)
    doctor.hand('right',study,ask,p=>[-6.013,.813+.13*arc(p,inspect,ask),-7.524])
    doctor.hand('left',ask,refuse,[-5.776,1.257,-7.932])
    r.frame(p=>{
      const f=hold(p,study,odd,12.677,ask)
      flowers!.position.set(...between([-6.164,.727,-7.383],doctor.at(),f))
      flowers!.rotation.x=f*(-1.31+2.23*arc(p,inspect,ask))
    })
    bend(psych,p=>.39*hold(p,peer,request,time,cabs),r)
    psych.hand('left',request,time,[-6.813,.986,-7.329])
    listen(r,men,[time,cabs,6],[cabs,inspect,5])
    watchGesture(r,journalist,time,cabs)
    s.view(-5.042,-5.433,-5.867,-7.601,1.092)
    s.point(v.line,'The withered flowers',-6.171,-7.392,.956)
    r.follow(doctor,'The Medical Man',1.48,true)
    return
  }
  const hush=v.beat!=='doubt'
  s.view(hush?-5.397:-6.845,hush?-4.957:-4.594,-6.115,-8.434,1.181)
  if(v.beat==='pause')s.point(v.line,'The flowers from his pocket',-6.146,-7.406,.971)
  else{
    r.follow(host,'The Time Traveller',1.51)
    r.follow(hush?host:editor,hush?'The Time Traveller':'The Editor',1.55,true)
  }
}

export function watchGesture(r:Score,man:Part,a:number,b:number) {
  const watch=mount(r.s.live,'Consulting the time',origin,0,m=>pocketWatch(m))
  man.hand('right',a,b,p=>man.at('chest',-.176,.082-.35*(1-arc(p,a,b)),.317))
  r.frame(p=>{watch.visible=p>=a&&p<b;carry(watch,man);watch.rotateY(PI)})
}

export function salon(r:Score,model?:Machine) {
  const {v}=r
  const men=(v.line<30001?thursday:supper).map((who,i)=>{
    const [x,z,face]=seats[i]
    const opening=who==='traveller'&&v.line<20000
    return r.cast(who,[x,z],face,opening?'listen':'sit',{delay:.537*i})
  })
  if(v.line<20000)return dimensions(r,men)
  if(v.beat==='demonstration')return trial(r,men,model!)
  if(v.beat==='vanish'){
    men[6].path([6,-8.066,-6.733,'listen',2.21])
    return borrowed(r,men,model!)
  }
  if(v.beat==='absence')return empty(r,men)
  return returnStory(r,men)
}
