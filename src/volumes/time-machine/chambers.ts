import { bronze, ivory, paint } from '../../furniture/finishes'
import { half, PI } from '../../world/workshop'
import { blossomLight, key, leaf, mount, origin, pendant, piece, waxFlower } from './atelier'
import { arc, between, ease, hold, type Part, type Score } from './blocking'
import { bend, carry, match, throwTo } from './business'
import { machine } from './machine'

const {sin,cos}=Math

function portal(r:Score) {
  const [size,gather,turn,bloom,abandon,arch,inspect,enter,others,lead,whirl]=r.script(
    [7,'The garlanded visitor looks up at the huge entrance.'],[7.108,'A growing crowd sweeps him forward.'],
    [7.321,'Look back over their heads at the wild garden.'],[7.544,'Note the white spikes among the shrubs.'],
    [7.895,'Leave the machine unattended beyond the flowers.'],[8,'Look up at the weathered carving.'],
    [8.178,'A quick glance along the ridges.'],[8.246,'Pass through the broken arch.'],
    [8.444,'Three brightly clothed strangers come to meet him.'],[8.544,'The guide leads the party inside.'],
    [8.749,'The two groups eddy round the stranger.'])
  const {s,v}=r
  const t=r.cast('traveller',[-.254,11.681],PI,'listen',{flowers:true})
  const guide=r.cast('purple',[.941,10.877],[-.256,11.681],'talk',{prop:'garland'})
  const abandoned=machine(s,v,[-9.726,0,14.234],-.847,'idle')
  abandoned.handles.forEach(h=>{h.visible=false})
  for(const k of [-1,1])piece(s,'A waxen spike',[k*4.76,0,12.147],0,m=>waxFlower(m,1.921,false))
  t.path([size,'listen'],[gather,'walk'],[turn,-.174,10.032,'listen',-1.348],
    [bloom,'walk'],[abandon,-.218,8.11,'listen',-1.941],[arch,'listen',PI],[enter,'walk'],
    [others,-.154,6.967,'listen',1.96],[lead,'walk'],[whirl,.172,5.292,'walk'],[8.991,-.214,3.271,'listen',PI])
  t.look(p=>[-.533*arc(p,size,turn)-.44*arc(p,arch,others),.364*arc(p,inspect,others),0])
  guide.path([size,'talk'],[gather,'walk'],[bloom,.817,9.216,'listen',-.872],
    [arch,'walk'],[others,.821,6.663,'talk',-1.371],[lead,'walk'],[8.971,.8,2.832,'listen',-1.312])
  for(const [i,[x,z]] of [[-1.384,9.866],[2.454,11.291],[1.519,8.41],[-1.938,12.413],[-1.314,8.227],[1.791,5.66]].entries()){
    const guest=r.cast('eloi',[x,z],[0,11.691],'listen',{variant:i+1})
    guest.path([gather,'walk'],[arch,x*.722,z-1.716,'listen',[0,7.91]],[lead,'run'],
      [whirl,x*.71,4.659+(i%3)*.677,'dance',[0,5.11]],[8.991,-x*.869,2.719+(i%3)*.756,'listen',[0,3.27]])
  }
  for(let j=-1;j<=1;j++)r.cast('eloi',[j*1.252,3.506],0,'walk',{variant:j+9})
    .path([others,'walk'],[lead,j*1.543,5.658,'talk',[0,6.34]],[whirl,'walk'],[8.998,j*1.592+.311,4.098,'dance',PI])
  blossomLight(s,-2.808,11.883,[0,.96,10.833])
  s.view(.384,15.517,-.016,10.681,1.39)
  r.follow(t,'The garlanded visitor');r.follow(guide,'At the portal',1.499,true)
}

function diners(r:Score,n:number) {
  return Array.from({length:n},(_,j)=>{
    const x=(j%2?1:-1)*5.311+[-1.261,-.432,.432,1.261][Math.floor(j/2)%4]
    const z=-6.66+(Math.floor(j/8)+1)*3.743-.848
    return r.cast('eloi',[x,z],.23*cos(j),'sit',{variant:j%12,prop:j%4===1?'fruit':undefined})
  })
}

function meal(r:Score,host:Part,fair:Part) {
  const [enter,windows,floor,channel,table,fruit,cushions,sit,sign,eat,throwPeel,hole,join,look,
    breakage,dust,chip,watch]=r.script(
    [9,'Halt inside the hall.'],[9.138,'Examine the high coloured windows.'],
    [9.287,'Look down at the white metal pavement.'],[9.54,'Follow the deep worn channel.'],
    [9.623,'Turn in towards a table.'],[9.795,'Study the heaps of strange fruit.'],
    [10,'Step round a cushion.'],[10.143,'The guide sits.'],[10.246,'Gesture to the empty place.'],
    [10.319,'The guide bites into the fruit.'],[10.506,'She flicks a stalk and peel towards the side opening.'],
    [10.6,'The peel drops through the round lip.'],[10.721,'The visitor follows suit.'],
    [10.89,'Look up from his first bite.'],[11.102,'Inspect a broken window.'],
    [11.25,'Turn to the dusty curtains.'],[11.355,'Run fingertips over the broken corner.'],
    [11.768,'The nearest diners look over their fruit at him.'])
  host.path([enter,-1.839,1.376,'listen',2.294],[floor,'walk'],[channel,-2.378,-.293,'walk'],
    [table,-2.266,-1.139,'walk'],[fruit,-1.537,-1.113,'listen',.841],[cushions,'walk'],
    [sign,-.457,-1.419,'listen',1.317],[eat,-.437,-.923,'sit',.711],[join,'sit',.217],
    [breakage,'sit',-.672],[chip,-1.307,-.948,'kneel',-.734],[watch,-.437,-.923,'sit',.619])
  host.look(p=>[-.572*arc(p,windows,floor)+.432*arc(p,floor,table)-.43*arc(p,look,dust),
    -.473*arc(p,dust,chip),0])
  fair.path([enter,.81,-1.341,'talk',-.632],[sit,.687,-.838,'sit',-.758],[sign,'sitTalk'],[eat,'sit'])
  fair.hand('right',sign,eat,[.326,.628,-.851])
  fair.hand('right',eat,throwPeel,()=>fair.at('lips',-.033,0,.093))
  fair.hand('left',throwPeel,hole,()=>fair.at('chest',.163,.016,.271))
  const rind=mount(r.s.live,'Discarded peel',origin,0,m=>{
    m.tube(paint('satin',0xec9932),[origin,[.042,.014,.041],[.083,-.023,0]],[.018,.023,.006],7,12)
    m.rod(leaf,[.047,.009,.022],[.021,.041,.066],.006)
  })
  r.frame(p=>{
    rind.visible=p>=throwPeel&&p<hole
    throwTo(rind,[.598,.777,-.666],[1.519,.196,-.503],ease(p,throwPeel,hole),.133)
  })
  bend(host,p=>.226*hold(p,hole,join,10.819,look)+.394*hold(p,dust,chip,11.473,watch),r)
  host.hand('right',join,look,p=>between([-.581,.585,-.319],host.at('lips',-.047,-.014,.1),arc(p,join,look)))
  host.hand('right',chip,11.472,[-1.777,.357,-.452])
  r.frame(p=>{host.part('In hand · fruit').visible=p>=join&&p<chip})
  for(const [i,guest] of diners(r,21).entries()){
    if(i%4===1)guest.hand('right',eat,look,()=>guest.at('lips',0,-.031,.093))
    guest.look(p=>[-.165*ease(p,watch,11.942),(i%2?-.74:.74)*ease(p,chip,watch),0])
  }
}

function lesson(r:Score,t:Part,fair:Part) {
  const [meal,choose,breakOpen,taste,resolve,raise,ask,laugh,repeat,explain,
    pronounce,mirth,persist,pointAt,eat,bored,go]=r.script(
    [12,'Finish a fruit course.'],[12.48,'Single out a fruit in a three-sided husk.'],
    [12.657,'Turn its angular rind in both hands.'],[12.75,'Taste the floury core.'],
    [13.086,'Face the teacher with a question.'],[13.216,'Hold the example up to her.'],
    [13.247,'Point to it and make an interrogative sound.'],[13.321,'The diners stare, then laugh.'],
    [13.379,'The fair-haired teacher repeats a name.'],[13.449,'Turn to the other diners to explain.'],
    [13.504,'The visitor attempts the pronunciation.'],[13.588,'The teacher rocks back laughing.'],
    [13.643,'Insist on more nouns.'],[13.708,'Indicate first his teacher, then himself.'],
    [13.739,'Show the act of eating.'],[13.776,'The teacher turns away in fatigue.'],
    [13.835,'Let the lesson break up.'])
  const husk=mount(r.s.live,'Three-sided fruit',origin,0,m=>{
    m.turn(paint('satin',0xefca84),origin,[[-.083,.031],[.018,.092],[.071,.046]],3)
    m.bead(ivory,[0,.076,0],[.053,.024,.041])
  })
  t.path([meal,'sit',.273],[choose,'sit',.314],[resolve,'sitTalk',.972],[laugh,'sit'],
    [pronounce,'sitTalk'],[mirth,'sit'],[persist,'sitTalk'],[bored,'sit'])
  t.hand('right',choose,resolve,p=>between([-.332,.542,-.409],t.at('lips',-.053,0,.139),ease(p,choose,taste)))
  t.hand('left',breakOpen,taste,()=>t.at('rightHand',.109,0,0))
  t.hand('left',raise,bored,p=>between([.043,1.123,-.682],t.at('lips',-.013,-.023,.107),arc(p,eat,bored)))
  t.hand('right',ask,laugh,()=>t.at('leftHand',-.049,.057,.032),true)
  t.hand('right',pointAt,eat,p=>between([.194,1.099,-.677],t.at('chest',0,.077,.138),ease(p,pointAt,eat)),true)
  r.frame(p=>{
    husk.visible=p>=choose&&p<bored
    carry(husk,t,p>=raise?'leftHand':'rightHand')
    husk.rotateY(2.714*ease(p,breakOpen,taste))
    t.part('In hand · fruit').visible=p<choose
  })
  fair.path([meal,'sit',-.632],[repeat,'sitTalk',-.911],[explain,'sitTalk',.427],[pronounce,'sit',-.721],
    [mirth,'sitTalk'],[bored,'sit',1.056],[go,1.279,-1.029,'walk'],[13.999,2.35,-4.416,'walk'])
  bend(fair,p=>-.311*arc(p,mirth,persist),r)
  for(const [i,guest] of diners(r,21).entries()){
    if(i<6)guest.do(explain,pronounce,'sitTalk')
    guest.expression('smile',p=>.71*arc(p,laugh,repeat)+.56*arc(p,mirth,persist))
    if(i%4===3)guest.path([go,'walk'],[13.989,guest.root.position.x,guest.root.position.z-.928,'listen',PI])
  }
}

function language(r:Score,t:Part,fair:Part) {
  if(r.v.beat==='avoidance') {
    const [walk,avoid,stop,recover,ask,verb,confusion,stow,returning]=r.script(
      [15,'Walk through the great palace.'],[15.026,'The nearest Eloi shies away.'],
      [15.196,'Check the urge to pursue.'],[15.268,'Another meeting restores the old footing.'],
      [15.327,'Point to a tangible object and ask its name.'],[15.608,'Repeat a two-word answer.'],
      [15.654,'Fail to convey a more complicated idea.'],[15.715,'Put the control back in his pocket.'],
      [15.94,'Circle back towards the familiar entrance.'])
    t.path([walk,'walk'],[stop,-.453,-1.318,'idle',1.516],[recover,'listen'],[ask,'talk'],[verb,'listen'],
      [confusion,'talk'],[stow,'pull'],[returning,'walk'],[15.999,-.849,.449,'listen',.097])
    fair.path([avoid,'run'],[stop,.684,-4.218,'listen',.053],[recover,'walk'],
      [ask,.674,-1.392,'listen',-1.201],[verb,'talk'],[confusion,'idle'],[returning,'listen',-.617])
    const control=mount(r.s.live,'The pocketed control',origin,0,m=>{
      m.disc(ivory,origin,.014,.274);m.hoop(bronze,[0,.13,0],.018,.004)
    })
    t.hand('right',ask,stow,p=>between([-.003,1.057,-1.397],t.at('waist',-.161,.089,.126),ease(p,confusion,stow)))
    r.frame(p=>{control.visible=p>=ask&&p<stow;carry(control,t)})
    for(const guest of diners(r,4))guest.look(p=>[.242*arc(p,avoid,stop),-.426*arc(p,walk,recover),0])
  }else{
    const [look,explain,scan,older,hall,silk,shoe,inspect,play,eat,stolen,wells,puzzle]=r.script(
      [3,'Look under the tables for concealed fittings.'],[3.243,'Try to explain a device with signs.'],
      [4,'Search beyond the doors.'],[4.832,'Scan the diners for an older face.'],
      [5.219,'Examine the bare floor.'],[5.403,'Study the fabric of an Eloi sleeve.'],
      [5.498,'Look closely at the complex sandal.'],[5.542,'Trace the metalwork with a finger.'],
      [5.788,'The untroubled owner drifts into play.'],[5.916,'The others keep eating.'],
      [6,'The visitor checks his pocket.'],[6.281,'Look back towards the wells.'],
      [6.455,'Count the few pieces of the puzzle on his fingers.'])
    t.path([look,'kneel'],[explain,'talk'],[scan,'walk'],[older,-1.274,.526,'listen',1.165],
      [hall,-.268,-.257,'kneel',1.605],[silk,'kneel'],[shoe,'kneel'],[play,'listen'],[stolen,'pull'],
      [wells,'listen',-.031],[puzzle,'listen',.485])
    fair.path([look,'listen'],[explain,'talk'],[scan,'idle'],[silk,.27,-.327,'listen',-1.777],
      [play,'dance'],[eat,'walk'],[6.421,.72,3.732,'listen',.075])
    t.hand('left',silk,shoe,()=>fair.at('elbowR'))
    bend(t,p=>.935*hold(p,shoe,inspect,5.714,play),r)
    t.hand('right',inspect,5.714,()=>fair.at('footR',0,0,.034),true)
    t.hand('right',stolen,wells,()=>t.at('waist',-.153,.058,.117))
    t.hand('left',puzzle,7,()=>t.at('chest',.062,.162,.373))
    for(const [i,guest] of diners(r,10).entries())if(i%4===1)guest.hand('right',eat,6.242,()=>guest.at('lips',0,0,.087))
  }
}

function sleepingHall(r:Score) {
  const {s,v}=r
  const beds:Part[]=[]
  for(const x of [-6.044,-3.479,3.224,5.524])for(let i=0;i<4;i++){
    const bed=-18.677+i*2.112
    const sleeper=r.cast('eloi',[x,bed+.571],0,'idle',{variant:beds.length%12,y:.291,sleeping:true})
    sleeper.path([r.start,'idle',0,-half])
    beds.push(sleeper)
  }
  const t=r.cast('traveller',[-.49,-13.361],1.161)
  const friend=r.cast(v.beat==='search'?'teacher':'weena',[.79,-13.328],-1.291)
  if(v.beat==='search'){
    const [frantic,animal,beat,returning,slip,hit,matchAt,curtain,sleeping,wake,shout,shake,panic,stop]=r.script(
      [7,'Dash through the last bushes towards the hall.'],[7.194,'A pale shape bolts from the branches.'],
      [7.367,'Beat the broken twigs with his fist.'],[7.601,'Run inside the deserted hall.'],
      [7.735,'Slip on the uneven metal.'],[7.782,'Fall across the edge of a malachite table.'],
      [7.884,'Strike a match.'],[7.961,'Pass the dusty curtains.'],[8,'Find the second chamber of sleepers.'],
      [8.233,'The flare wakes the nearest sleepers.'],[8.408,'Shout for the machine.'],
      [8.488,'Shake the nearest tunic.'],[8.616,'The others recoil.'],[8.706,'Stop and let them go.'])
    t.path([frantic,-1.257,12.734,'run'],[animal,-3.267,11.641,'run'],[beat,-5.201,10.716,'argue',-half],
      [returning,'run'],[7.644,-.447,8.731,'run'],[slip,2.718,3.65,'brace',2.107],
      [hit,3.495,1.672,'idle',PI,.483,1.148],[matchAt,2.874,-.636,'kneel',PI],
      [7.911,'walk'],[curtain,-.411,-8.661,'walk'],[sleeping,-.582,-11.732,'walk'],
      [wake,-.438,-13.196,'listen',1.449],[shout,'argue'],[shake,'pull'],[stop,'idle'])
    const shape=r.cast('morlock',[-4.121,12.281],-half,'run',{variant:0}).show(animal,beat)
    shape.path([animal,'run'],[beat,-11.24,14.959,'run'])
    friend.path([sleeping,.76,-13.281,'idle',0,.133,-half],[wake,.657,-13.334,'kneel',-1.285],
      [shout,.238,-13.256,'listen',-1.541],[panic,'weep'],[stop,'listen'])
    friend.cue((p,pose)=>{friend.root.position.x+=.057*sin(153*p)*arc(p,shake,panic);return pose})
    bend(t,p=>.371*hold(p,shout,shake,panic,stop),r)
    t.hand('left',shake,panic,()=>friend.at('chest',-.11,.178,.079))
    t.hand('right',matchAt,8.965,()=>t.at('chest',-.341,.227,.321))
    match(r,t,matchAt,9.016)
    for(const [i,x] of [1.511,-1.441,-.822].entries()){
      const guest=r.cast('eloi',[x,-14.301-i*.733],0,'kneel',{variant:i+4})
      guest.path([wake+i*.017,'listen'],[panic,'run'],[stop,x*1.202,-16.056-i*.483,'listen',.43])
    }
    s.view(.227,15.832,-1.051,12.691,1.141)
  }else if(v.beat==='dread'){
    const [light,grimace,laugh,black,shadows,gather,alone,go,rest,earlier,dream,alarm,vanish,getUp,leave]=r.script(
      [10,'Weena faces him without fear.'],[10.207,'Make an alarming face.'],[10.247,'She laughs at him.'],
      [10.283,'The light fails and the laughter stops.'],[10.312,'Weena shrinks from the shadows.'],
      [10.533,'The hall fills with sleeping bodies.'],[10.929,'The inventor insists on sleeping apart.'],
      [11,'She follows in distress.'],[11.166,'Rest her head on his outstretched arm.'],
      [11.267,'Return to the night before the rescue.'],[11.422,'A pale hand brushes his dreaming face.'],
      [11.497,'Start awake.'],[11.519,'A grey figure bolts through the curtains.'],
      [11.823,'Get up without sleeping again.'],[11.871,'Cross the great hall towards the morning light.'])
    t.path([light,'listen'],[grimace,'argue'],[laugh,'listen'],[alone,'walk'],[go,-.376,-14.931,'kneel',.711],
      [rest,-.341,-14.634,'idle',0,.183,-half],[earlier,'idle',0,-half],[11.493,'idle',0,-half],
      [alarm,-.397,-14.527,'kneel',.03],[vanish,'listen',.262],[11.607,'kneel'],[getUp,'walk'],
      [leave,.211,-8.314,'walk'],[11.992,.267,8.967,'listen',.31])
    t.expression('blink',p=>p>=rest&&p<alarm?1:undefined)
    t.expression('brow',p=>-.757*arc(p,grimace,laugh))
    friend.path([light,'listen'],[laugh,'talk'],[black,'brace'],[shadows,'weep'],[alone,'walk'],
      [go,.213,-14.836,'kneel',-.724],[rest,.014,-14.886,'idle',0,.209,-half]).show(light,earlier)
    friend.expression('blink',p=>p>=rest?1:undefined).expression('smile',p=>.59*arc(p,laugh,black))
    t.hand('left',rest,earlier,()=>friend.at('head',0,-.019,-.083))
    const ghost=r.cast('morlock',[.058,-16.331],-1.276,'kneel',{variant:0}).show(dream,11.641)
    ghost.path([vanish,'run'],[11.641,.348,-8.34,'run'])
    bend(ghost,p=>.471*hold(p,dream,11.437,11.481,alarm),r)
    ghost.hand('right',dream,alarm,()=>t.at('head',0,.026,.097))
    r.frame(p=>{s.exposure=1-.392*ease(p,black,gather)+.346*ease(p,getUp,leave)})
    s.view(.272,-9.913,-.026,-13.361,1.117)
  }else{
    const [wait,shrink,cold,restless,fear,creep,see,moon,turn,alone,back]=r.script(
      [1,'Hesitate on the way to the sleeping hall.'],[1.266,'Remember the pale skin and recoil.'],
      [1.625,'Rub the fingers that touched it.'],[2,'Start again after another restless night.'],
      [2.106,'Glance back in sudden fear.'],[2.186,'Creep among the cushions.'],
      [2.28,'Find Weena sleeping there.'],[2.365,'Look up into the waning light.'],
      [2.661,'Move towards the exit then hesitate.'],[2.841,'Look back for a companion.'],
      [2.966,'Turn to guard his back.'])
    t.path([wait,-.497,-13.211,'listen',.534],[shrink,'brace'],[cold,'idle'],[restless,'walk'],
      [fear,-.737,-11.842,'listen',-.022],[creep,'walk'],[see,-.239,-13.809,'kneel',1.617],[moon,'listen'],
      [turn,'walk'],[alone,.632,-11.728,'listen',2.861],[back,'brace',.173])
    friend.path([wait,.617,-13.169,'idle',0,.146,-half]).expression('blink',()=>1)
    t.hand('left',cold,restless,()=>t.at('chest',.039,-.066,.261))
    t.hand('right',cold,restless,()=>t.at('leftHand'))
    t.look(p=>[-.52*arc(p,moon,turn),.587*arc(p,alone,back),0])
    s.view(.272,-9.913,-.026,-13.361,1.117)
  }
  r.follow(t,'The second chamber',1.48)
  r.follow(friend,v.beat==='delay'?'Weena among the sleepers':'A stir among the cushions',1.171,true)
}

export function chambers(r:Score) {
  const {v,s}=r
  if(v.venue==='portal')return portal(r)
  const beds=v.venue==='cushions',z=beds?-13.361:0
  pendant(s,[1.136,3.671,z+.913],8.266,'globe')
  key(s,'Light in the upper hall',[1.136,3.671,z+.913],[0,.824,z],s.late?0xa6cffa:0xffe0b7,s.late?14:29)
  if(beds)return sleepingHall(r)
  const feast=v.beat==='fruit'||v.beat==='nouns'
  const host=feast?r.cast('traveller',[-.437,-.923],.817,'sit',{flowers:true,prop:'fruit'}):
    r.cast('traveller',[-.532,-.399],1.177)
  const fair=feast?r.cast('teacher',[.687,-.838],-.728,'sit',{prop:'fruit'}):r.cast('eloi',[.713,-.328],-1.61)
  if(v.beat==='fruit')meal(r,host,fair)
  else if(v.beat==='nouns')lesson(r,host,fair)
  else language(r,host,fair)
  const lecture=v.beat==='nouns'
  s.view(lecture?-.391:.263,lecture?2.464:3.371,0,-.812,feast?.883:1.203)
  r.follow(host,'The Time Traveller',feast?1.521:1.929)
  if(v.turn)r.follow(fair,lecture?'The language lesson':'The people of the hall',1.374,true)
}
