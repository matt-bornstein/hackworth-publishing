import { brass, ebony, gilt, ivory, paint, silver } from '../../furniture/finishes'
import { type P } from '../../furniture/workshop'
import { coupe } from '../../world/acting'
import { group, half, PI } from '../../world/workshop'
import { iron, mount, origin, pocketWatch, seaGlass } from './atelier'
import { angle, arc, between, ease, hold, point, type Part, type Score } from './blocking'
import { bend, carry, limp } from './business'
import { dinner } from './house'
import { cigar, listen, supper, watchGesture } from './salon'

/** A real hinged door. The slices leave the approach to the opening free
 * throughout its swing. Richmond also has a second route via the hall. */
export function door(r:Score,x:number,z:number,width:number,yaw:number,opening:(p:number)=>number) {
  const hinge=group(r.s.live,x,0,z,yaw)
  const panel=mount(hinge,'Panelled door',origin,0,m=>{
    const oak=paint('veneer',0x713f26)
    m.block(oak,[width/2,1.362,0],[width,2.734,.067],.017)
    for(const k of [-1,1]){
      for(const y of [.684,2.01]){
        m.block(ebony,[width/2,y,k*.035],[width-.214,1.11,.021],.017)
        m.block(oak,[width/2,y,k*.046],[width-.247,1.079,.028],.013)
      }
      m.bead(brass,[width-.146,1.117,.092*k],.053)
    }
  })
  for(let i=0;i<8;i++)r.block(panel,width/8,.12,undefined,[width*(.5+i)/8,0,0])
  r.frame(p=>{panel.rotation.y=opening(p)*half})
  return panel
}

function ring(r:Score,man:Part,at:number,end:number,x:number,y:number,z:number) {
  const bell=mount(r.s.live,'The dinner bell',[x,y,z],0,m=>{
    m.turn(brass,origin,[[-.107,.076],[-.099,.071],[-.042,.043],[-.021,.012],[.058,.009]],26)
    m.bead(ebony,[0,.063,0],.018)
    m.hoop(gilt,[0,-.084,0],.062,.004)
  })
  man.hand('right',at,end,p=>[x,y+.04+.163*arc(p,at,end),z])
  r.frame(p=>{
    bell.position.y=y+.163*arc(p,at,end)
    bell.rotation.z=.613*Math.sin(18*(p-at)/(end-at))*arc(p,at,end)
  })
}

export function guests(r:Score) {
  const {s}=r
  const [arrive,enter,find,survey,time,ask,explain,note,editorLine,bell]=r.script(
    [2,'The narrator arrives late at Richmond.'],[2.263,'Pass behind the desk to the company.'],
    [2.444,'The doctor holds paper and watch before the fire.'],[2.695,'Look round for the missing host.'],
    [2.786,'The doctor consults his watch.'],[3,'The newcomer asks where the inventor is.'],
    [4,'The doctor turns back to him.'],[4.36,'Read the dinner instructions from the note.'],
    [5,'The Editor looks towards the dining room.'],[5.685,'The doctor rings for dinner.'])
  const doctor=r.cast('doctor',[10.072,4.779],[8.731,5.161],'listen',{prop:'note'})
  const narrator=r.cast('narrator',[8.167,2.061],[10.072,4.779])
  narrator.path([arrive,'walk'],[enter,8.609,3.581,'walk'],[find,8.731,5.161,'listen',1.716],
    [survey,'listen',-1.947],[time,'listen',1.891],[ask,'talk'],[explain,'listen'])
  doctor.path([arrive,'listen',-.871],[find,'listen',-1.203],[time,'talk',-1.073],
    [ask,'listen'],[explain,'talk'],[editorLine,'listen',-.686],[bell,'reach',-.072])
  const watch=mount(s.live,'Half past seven',origin,0,m=>pocketWatch(m))
  doctor.hand('left',arrive,editorLine,p=>doctor.at('chest',.241,.016+.143*arc(p,time,ask),.34))
  doctor.hand('right',arrive,editorLine,p=>doctor.at('chest',-.212,.134*arc(p,note,editorLine),.361))
  doctor.look(p=>[.295*arc(p,note,editorLine),.26*arc(p,time,ask),0])
  r.frame(p=>{
    carry(watch,doctor,'leftHand');watch.rotateY(PI)
    doctor.part('In hand · note').visible=p<bell
  })
  const editor=r.cast('editor',[6.057,7.835],PI-.28,'sit').do(editorLine,bell,'sitTalk')
  editor.look(p=>[0,-.51*arc(p,editorLine,bell),0])
  r.cast('journalist',[6.905,7.835],PI-.28,'sit').look(p=>[0,.48*arc(p,find,time),0])
  r.cast('psychologist',[7.753,7.835],PI-.28,'sit').look(p=>[0,-.44*ease(p,explain,note),0])
  r.cast('silent',[5.206,6.101],[9.042,4.776])
  mount(s.live,'Bell pedestal',[9.755,0,5.253],0,m=>m.turn(iron,origin,[[0,.216],[.07,.178],[.101,.046],[.846,.045],[.921,.223],[.946,.232]],28))
  s.block(9.755,5.253,.45,.45)
  ring(r,doctor,bell,5.982,9.755,1.054,5.253)
  s.view(8.172,2.343,9.43,4.884,1.321)
  r.follow(doctor,'The Medical Man');r.follow(doctor,'The host’s note',1.2,true)
}

function wine(r:Score,men:Part[]) {
  const [host,narrator,editor,doctor,silent,psych]=men
  const {s}=r
  const [speculate,jest,why,speaker,opening,cry,reveal,gasp,alarm,turn,dazed,enter,limping,approach,
    request,pour,slide,drink,smile,question,answer,more,second,colour,change,glance,interrupt,hush]=r.script(
    [6,'The Psychologist and doctor face the vacant place.'],[6.397,'The narrator suggests a trip through time.'],
    [6.455,'The Editor asks what he means.'],[6.496,'The Psychologist takes up the demonstration.'],
    [6.647,'The door begins to swing inwards in silence.'],[6.754,'The narrator calls out first.'],
    [6.808,'Reveal the grimy inventor on the threshold.'],[6.848,'The narrator recoils.'],
    [6.873,'The doctor breaks in.'],[6.953,'The whole company looks towards the door.'],
    [7.609,'The inventor shields his eyes.'],[7.748,'Take a faltering step inside.'],
    [7.796,'Favour the injured heel.'],[8,'Limp to the empty setting.'],
    [8.054,'Signal to the wine without speaking.'],[8.091,'The Editor tilts a bottle over the glass.'],
    [8.132,'Slide it along the edge.'],[8.16,'The Traveller drains it.'],
    [8.238,'A fleeting smile returns.'],[8.298,'The doctor questions him.'],
    [8.401,'The host tries to quiet them.'],[8.51,'Hold the glass out again.'],
    [8.54,'Take a second draught.'],[8.62,'Colour rises as he looks round the table.'],
    [8.857,'Gesture upstairs and ask them to save the meat.'],[9,'Turn to the Editor.'],
    [9.419,'The Editor begins to ask.'],[9.566,'The inventor cuts him short.'])
  listen(r,men,[jest,why,1],[why,speaker,2],[speaker,cry,5],[cry,reveal,1],[alarm,turn,3],
    [question,8.36,3],[interrupt,hush,2])
  psych.look(p=>[.219*arc(p,speculate,jest),0,0])
  door(r,-8.356,1.5,2.348,0,p=>-ease(p,opening,reveal))
  host.show(reveal).path([reveal,-7.189,1.919,'idle',.16],[dazed,'brace'],[enter,'walk'],
    [limping,-7.313,2.616,'walk'],[approach,-7.21,3.832,'walk'],[request,-7.424,4.561,'reach',-.284],
    [drink,'drink',.048],[smile,'listen',.113],[answer,'talk',.591],[more,'reach',-.827],
    [second,'drink',.122],[8.571,'talk'],[8.663,'listen',.486],[change,'talk',-.437],
    [glance,'talk',-1.426],[interrupt,'listen'],[hush,'talk'])
  limp(r,host,enter,request)
  host.hand('left',dazed,enter,()=>host.at('head',.03,.132,.167))
  host.expression('smile',p=>.394*arc(p,smile,question)+.071*ease(p,colour,glance))
    .look(p=>[.25*hold(p,reveal,dazed,enter,request),.783*Math.sin(p*19)*arc(p,colour,change),.11*arc(p,reveal,dazed)])
  narrator.look(p=>[-.329*arc(p,gasp,turn),.283*arc(p,opening,cry),0])
  bend(doctor,p=>.352*arc(p,alarm,turn),r)
  silent.look(p=>[0,-.194*ease(p,turn,7),0])
  for(const guest of men.slice(1))r.frame(p=>{
    const {position,rotation}=guest.root
    const a=angle(position.x,position.z,[-7.17,1.92])-rotation.y
    const delta=Math.atan2(Math.sin(a),Math.cos(a))*hold(p,turn,7.069,enter,request)
    guest.part('waist').rotateY(delta*.39)
    guest.part('head').rotateY(delta*.35)
  })
  const glass=coupe(s.live),bottle=mount(s.live,'Champagne for the host',origin,0,m=>{
    m.turn(paint('glass',0x2b5242),origin,[[-.181,.049],[.044,.049],[.098,.019],[.192,.017]],24)
    m.disc(ivory,[0,-.047,0],.051,.068)
    m.disc(brass,[0,.174,0],.021,.037)
  })
  glass.name='Two draughts'
  const start:P=[-8.103,.863,5.038],end:P=[-7.632,.863,4.996]
  editor.hand('left',pour,drink,p=>between(start,end,ease(p,slide,drink)))
  host.hand('right',slide,8.174,p=>p<drink?
    between([-7.708,1.07,4.806],end,ease(p,slide,drink)):
    between(end,host.at('chest',-.163,.011,.338),ease(p,drink,8.174)))
  host.hand('right',more,second,[-7.923,1.188,4.763])
  bend(editor,p=>.246*arc(p,pour,drink),r)
  editor.hand('right',pour,second,p=>[-8.29+.176*arc(p,more,second),1.157+.22*arc(p,more,second),4.891])
  r.frame(p=>{
    if(p<drink)glass.position.set(...between(start,end,ease(p,slide,drink)))
    else carry(glass,host)
    if(p<drink)glass.rotation.set(0,0,0)
    bottle.visible=p>=pour&&p<second
    carry(bottle,editor)
    bottle.rotateZ(-1.93*(arc(p,pour,slide)+arc(p,more,second)))
  })
  s.view(-7.783,7.921,-7.157,4.106,1.172)
  r.follow(narrator,'At the corridor door',1.45);r.follow(host,'The first glass',1.551,true)
}

function humour(r:Score,men:Part[]) {
  const [host,narrator,editor,doctor,silent,psych,journalist]=men
  const [put,leave,rise,feet,shut,stop,headline,look,ask,exchange,bell,cut,eat,
    demand,account,parody,brush,join,shout,returning]=r.script(
    [10,'Lower the glass to the table.'],[10.036,'Turn towards the stairs.'],
    [10.22,'The narrator stands to see him go.'],[10.318,'He notices the ragged socks.'],
    [10.422,'The door closes on the retreating figure.'],[10.48,'The narrator checks his impulse to follow.'],
    [10.705,'The Editor declaims a headline.'],[10.897,'The narrator turns back to the table.'],
    [11,'The Journalist asks for the trick.'],[11.351,'The narrator exchanges a look with the Psychologist.'],
    [12.05,'The doctor rings for a hot plate.'],[12.117,'The Editor takes up his fork.'],
    [12.161,'The Silent Man follows suit.'],[12.289,'The Editor tries another theory.'],
    [12.367,'The narrator resumes the interrupted account.'],[12.488,'The Editor pantomimes rolling in dust.'],
    [12.632,'Brush off a lapel with mock solicitude.'],[12.665,'The Journalist leans in to join the ridicule.'],
    [12.812,'Shout the dispatch across the plates.'],[12.906,'The host returns in evening dress.'])
  const glass=coupe(r.s.live,-7.528,.863,5.08)
  r.frame(p=>{glass.position.y=.863+.234*(1-ease(p,put,leave))})
  host.hand('right',put,leave,()=>point(glass))
  host.path([put,-7.424,4.561,'listen',.26],[leave,'walk'],[rise,-7.141,3.068,'walk'],
    [feet,-7.102,1.784,'walk'],[shut,-7.139,.674,'idle',PI],[returning,-7.173,1.632,'walk'],
    [12.996,-7.242,3.091,'listen',-.23])
  host.cue((p,pose)=>{host.root.visible=p<shut||p>=returning;return pose})
  limp(r,host,leave,shut)
  door(r,-8.356,1.5,2.348,0,p=>-1+hold(p,shut,stop,12.865,returning))
  narrator.path([rise,-8.921,6.344,'listen',2.729],[feet,'listen',2.711],[stop,'walk'],
    [10.563,-9.094,5.931,'listen',2.636],[headline,'walk'],[look,-8.449,6.397,'sit',PI])
  narrator.look(p=>[.353*arc(p,feet,stop),-.638*arc(p,exchange,11.891),0])
  psych.look(p=>[0,.626*arc(p,exchange,11.891),.116*arc(p,exchange,11.891)])
  listen(r,men,[headline,look,2],[ask,exchange,6],[demand,account,2],[account,12.459,1],
    [parody,join,2],[join,12.754,6],[shout,returning,6])
  ring(r,doctor,bell,cut,-6.347,.886,4.996)
  editor.hand('right',cut,12.233,[-8.457,.827,5.054])
  silent.hand('right',eat,12.229,[-5.953,.837,5.817])
  editor.look(p=>[0,0,.241*Math.sin(p*77)*arc(p,parody,brush)])
  editor.hand('right',brush,join,p=>editor.at('chest',-.126,.231-.17*ease(p,brush,join),.178))
  bend(journalist,p=>.336*arc(p,join,returning),r)
  const server=r.cast('servant',[-7.37,1.73],0)
  server.show(12.211,12.628).path([12.211,'walk'],[12.363,-7.241,4.518,'reach',.12],
    [12.423,'walk'],[12.628,-7.37,1.224,'idle',PI])
  const plate=mount(r.s.live,'A hot plate',origin,0,m=>m.turn(ivory,origin,[[0,.121],[.024,.173],[.032,.172],[.016,.107]],36))
  server.hand('right',12.211,12.423,p=>between(server.at('chest',0,-.052,.339),[-7.24,.803,5.111],ease(p,12.363,12.423)))
  r.frame(p=>{plate.visible=p>=12.211;plate.position.set(...p<12.423?server.at():[-7.24,.803,5.111] as P)})
  r.s.view(-6.71,7.943,-7.716,4.499,1.076)
  r.follow(editor,'The Editor',1.46);r.follow(journalist,'The Journalist',1.46,true)
}

function meat(r:Score,men:Part[]) {
  const [host,,editor,doctor,silent,,journalist]=men
  const [taunt,returning,sit,ask,fork,demand,refuse,salt,question,nod,offer,push,ringAt,
    recoil,wine,stories,meal,smoke,drink,done,sorry,cut,invite,call,exit]=r.script(
    [13,'The Editor calls to the approaching host.'],[14,'Take the reserved place in silence.'],
    [14.321,'Draw in the chair.'],[14.553,'Look down in search of mutton.'],
    [14.713,'Drive the fork into the meat.'],[15,'The Editor demands his story.'],
    [16,'The host rejects the request between bites.'],[16.88,'Reach across for salt.'],
    [17,'The narrator risks one question.'],[18,'Answer with a full mouth and an emphatic nod.'],
    [19,'The Editor offers payment.'],[19.056,'Push a glass towards the Silent Man.'],
    [19.106,'Ring the rim with a fingernail.'],[19.183,'The Silent Man starts.'],
    [19.198,'He tilts the decanter.'],[19.347,'The Journalist tries an anecdote.'],
    [19.417,'The host lifts another forkful.'],[19.497,'The doctor watches over a cigarette.'],
    [19.616,'The Silent Man takes refuge in his own glass.'],[19.683,'Push the plate away.'],
    [19.743,'Look round to apologise.'],[19.835,'Reach for a cigar and trim the end.'],
    [19.868,'Invite them into the smoking room.'],[19.923,'Ring the bell on the way past.'],
    [19.966,'Lead the party out.'])
  host.path([taunt,-7.242,3.091,'listen',-.502],[returning,'walk'],[14.161,-7.591,4.323,'listen',.251],
    [sit,-7.24,4.558,'sit',0],[invite,'sitTalk',-.152],[19.908,-7.247,4.04,'walk'],
    [call,-6.847,4.368,'reach',.16],[exit,'walk'],[19.999,-7.132,1.911,'walk'])
  listen(r,men,[taunt,returning,2],[ask,demand,0],[demand,refuse,2],[refuse,salt,0],[question,nod,1],
    [nod,18.294,0],[offer,push,2],[stories,meal,6],[sorry,cut,0])
  const utensil=mount(r.s.live,'The mutton fork',origin,0,m=>{
    m.rod(silver,[0,0,-.089],[0,0,.087],.006)
    for(const x of [-.012,-.004,.004,.012])m.rod(silver,[0,0,.071],[x,0,.129],.002)
  })
  bend(host,p=>.185*arc(p,ask,demand)+.291*arc(p,push,recoil)+.18*arc(p,done,sorry),r)
  for(const [a,b] of [[fork,demand],[refuse,salt],[question,nod],[meal,smoke]]){
    host.hand('right',a,b,p=>between([-7.358,.906,5.033],host.at('lips',-.021,0,.089),arc(p,a,b)))
  }
  r.frame(p=>{
    utensil.visible=p>=fork&&p<done&&!(p>=offer&&p<meal)
    carry(utensil,host)
    utensil.rotateX(1.18)
  })
  host.hand('left',salt,question,[-6.912,.897,5.073])
  host.look(p=>[.414*arc(p,18.743,offer),-.37*arc(p,sorry,cut),0])
  const glass=coupe(r.s.live)
  glass.name='Ringing champagne glass'
  const start:P=[-7.015,.864,5.039],end:P=[-6.754,.864,5.374]
  r.frame(p=>{
    glass.position.set(...between(start,end,ease(p,push,ringAt)))
    glass.rotation.z=.049*Math.sin(p*193)*arc(p,ringAt,recoil)
  })
  host.hand('left',push,recoil,p=>point(glass,0,.076*ease(p,ringAt,19.124),-.041),true)
  bend(silent,p=>-.315*arc(p,recoil,wine)+.224*arc(p,wine,19.22),r)
  const bottle=mount(r.s.live,'The reluctant pour',origin,0,m=>m.turn(seaGlass,origin,[[-.13,.063],[.05,.063],[.151,.026],[.237,.021]],28))
  silent.hand('left',wine,19.233,[-6.427,1.162,5.827])
  r.frame(p=>{bottle.visible=p>=wine&&p<19.233;carry(bottle,silent,'leftHand');bottle.rotateX(1.819*arc(p,wine,19.233))})
  const own=coupe(r.s.live)
  silent.hand('right',drink,done,p=>between([-5.918,.883,5.954],silent.at('lips',0,-.06,.084),arc(p,drink,done)))
  r.frame(p=>{own.visible=p>=drink&&p<done;carry(own,silent);own.rotateX(-.47*arc(p,drink,done))})
  cigar(r,doctor,smoke)
  doctor.hand('right',smoke,done,()=>doctor.at('lips',-.03,0,.095))
  host.hand('left',done,sorry,p=>[-7.196,.826,4.987+.236*ease(p,done,19.716)])
  cigar(r,host,cut)
  host.hand('right',cut,invite,[-7.239,1.033,4.902])
  host.hand('left',cut,invite,()=>host.at('rightHand',0,0,.113))
  editor.look(p=>[.131*arc(p,demand,refuse),0,.12*arc(p,taunt,returning)])
  journalist.look(p=>[0,-.361*arc(p,stories,meal),0])
  ring(r,host,call,exit,-6.918,.889,4.921)
  r.s.view(-7.769,7.794,-7.192,4.603,1.061)
  r.follow(host,'The Time Traveller',1.501);r.follow(men[1],'A question across the table',1.48,true)
}

export function dinnerParty(r:Score) {
  const men=supper.map((who,i)=>{
    const [x,z,a]=dinner[i]
    return r.cast(who,[x,z],a,i?'sit':'listen',{delay:i*.431})
  })
  if(r.v.beat==='door')wine(r,men)
  else if(r.v.beat==='headlines')humour(r,men)
  else meat(r,men)
}

export function later(r:Score) {
  const {s,v}=r
  if(v.beat==='cab'){
    const [help,coat,doctorAt,hesitate,warning,laugh,leave,shout]=r.script(
      [18,'Help the Editor into his coat.'],[18.202,'Draw the collar into place.'],
      [18.254,'The doctor steps in front of the host.'],[18.408,'He scrutinises the tired face.'],
      [18.507,'Deliver a hesitant diagnosis.'],[18.658,'The inventor doubles over laughing.'],
      [18.761,'The guests file through the garden gate.'],[18.926,'Bellow farewell from the doorstep.'])
    const host=r.cast('traveller',[.159,9.274],-.316)
    const editor=r.cast('editor',[-.234,9.791],-.067,'listen',{hat:true})
    const doctor=r.cast('doctor',[1.05,10.465],[.159,9.274],'listen',{hat:true})
    const narrator=r.cast('narrator',[-.403,12.623],[2.7,16.041],'listen',{hat:true})
    host.path([help,'embrace',-.516],[coat,'listen',.529],[warning,'listen',.384],[laugh,'talk'],[shout,'argue',.198])
    host.hand('right',help,coat,()=>editor.at('armR')).hand('left',help,coat,()=>editor.at('armL'))
    bend(host,p=>.27*arc(p,laugh,leave),r)
    editor.path([coat,'walk'],[18.366,-.648,11.01,'listen',2.994],[leave,'walk'],[18.869,-.099,12.417,'walk'],[18.997,2.178,14.692,'listen',.12])
    doctor.path([doctorAt,'walk'],[hesitate,.573,10.191,'listen',-2.673],[warning,'talk'],[leave,'walk'],[18.994,.548,12.91,'listen',-3.13])
    narrator.path([leave,'walk'],[18.964,2.831,14.991,'listen',0])
    s.view(-.199,13.775,.169,9.501,1.278)
    r.follow(host,'Good-night at the door')
    return
  }
  const narrator=r.cast('narrator',[7.23,3.193],0,'sit')
  const flowers=s.live.getObjectByName('Botanical keepsakes')!
  if(v.beat==='waiting') {
    const [realise,wait,story,photographs,long,years,empty]=r.script(
      [27,'Look up from the empty workroom.'],[27.056,'Let the appointment go and sit down.'],
      [27.282,'Turn to the doorway for another story.'],[27.426,'Clear a space for specimens and photographs.'],
      [27.582,'Consult the watch; lower it in resignation.'],[27.819,'Three years later, bend over the same desk.'],
      [27.939,'Search the empty passage once more.'])
    narrator.path([realise,8.167,3.118,'listen',-1.968],[wait,'walk'],[27.187,7.23,3.193,'sit',0],
      [story,'sit',-.329],[photographs,'sit',.073],[years,'sit',-.121],[empty,'sit',.363])
    watchGesture(r,narrator,long,years)
    narrator.hand('right',photographs,long,p=>[6.883+.34*ease(p,photographs,long),.859,3.721])
    bend(narrator,p=>.261*ease(p,years,empty),r)
    narrator.look(p=>[0,.686*arc(p,story,photographs)-.796*ease(p,empty,28),0])
    r.follow(narrator,'The long wait',1.43)
  }else{
    const [wonder,past,sea,reef,ahead,pile,fall,ignorance,reach,proof]=r.script(
      [1,'Lift the eyes from the desk towards the door.'],[1.033,'Turn back along the pile of old papers.'],
      [1.115,'A shadow comes up through the water in the model reef.'],[1.194,'A long neck moves between the corals.'],
      [1.296,'The narrator looks ahead through the window.'],[1.635,'Stack the cards into a precarious city.'],
      [1.693,'Let the unsupported pile collapse.'],[1.769,'Stop over the blank sheet.'],
      [1.849,'Reach for the two faded mallows.'],[1.954,'Close both hands carefully round the stems.'])
    const creature=mount(s.live,'Reef of the imagination',[7.119,.75,6.526],0,m=>{
      m.bead(iron,origin,[.071,.037,.044])
      m.tube(iron,[[0,0,0],[.073,.06,0],[.097,.121,0],[.131,.126,0]],.013,7,14)
      m.bead(iron,[.142,.128,0],[.026,.017,.021])
    })
    const cards=Array.from({length:5},(_,i)=>mount(s.live,'Calling card',[6.912,.898+i*.004,3.878],0,
      m=>m.block(ivory,origin,[.114,.003,.079],.001)))
    r.frame(p=>{
      const rising=hold(p,sea,reef,ahead,1.386)
      creature.visible=rising>0
      creature.position.x=7.082+.153*ease(p,sea,ahead)
      creature.position.y=.613+.119*rising
      creature.rotation.y=.427*arc(p,reef,ahead)
      cards.forEach((card,i)=>{
        const raise=hold(p,pile+i*.006,fall,fall+i*.003,ignorance)
        card.rotation.z=(i%2?-1:1)*raise
        card.position.y=.898+i*.004+.059*raise
        card.position.x=6.88+.016*i+.048*i*ease(p,fall,ignorance)
      })
    })
    narrator.look(p=>[.226*arc(p,past,sea)-.224*arc(p,ahead,pile)+.348*ease(p,ignorance,reach),
      -.61*arc(p,wonder,past)+.723*arc(p,ahead,pile),0])
    narrator.hand('right',pile,ignorance,p=>[6.961+.132*ease(p,pile,fall),.971,3.815])
    bend(narrator,p=>.31*ease(p,ignorance,reach),r)
    narrator.hand('right',reach,2,p=>between([7.198,.881,3.822],[7.119,1.03,3.637],ease(p,reach,proof)))
    narrator.hand('left',proof,2,()=>narrator.at('rightHand',.042,0,0))
    r.frame(p=>{
      const f=ease(p,reach,proof)
      flowers.position.set(...between([7.263,.815,3.957],narrator.at(),f))
      flowers.rotation.x=-1.432*f
    })
    s.point(v.line,'Two pressed mallows',7.265,3.954,.977)
  }
  s.view(v.beat==='mallow'?6.497:8.584,5.772,7.24,3.622,1.057)
}
