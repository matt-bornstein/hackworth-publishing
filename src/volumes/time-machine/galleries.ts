import { brass, bronze, ebony, ivory, paint, silver } from '../../furniture/finishes'
import { radial, type P } from '../../furniture/workshop'
import { box, glass, half, PI } from '../../world/workshop'
import { chalk, iron, mount, origin, piece, seaGlass } from './atelier'
import { arc, between, ease, hold, mix, point, ramp, type Part, type Score } from './blocking'
import { bar, bend, carry, grass, mace, match, meet } from './business'

const {sin,cos}=Math

function facade(r:Score,t:Part,w:Part) {
  const [approach,ruin,glaze,look,water,touch,script,ask,answer,go]=r.script(
    [1,'Approach the abandoned museum at noon.'],[1.178,'Study the broken window edges.'],
    [1.271,'Follow a missing sheet of glaze down to the frame.'],
    [1.486,'Turn round before entering.'],[1.568,'Point out the unexpected estuary.'],
    [2,'Touch the glazed facing.'],[2.183,'Trace the row of unknown signs from below.'],
    [2.44,'Ask Weena to interpret them.'],[2.55,'She follows the hand, puzzled.'],
    [2.741,'Take her towards the opening.'])
  t.path([approach,'walk'],[ruin,1.936,12.12,'listen',2.133],[glaze,'walk'],[look,3.246,12.214,'listen',.062],
    [water,'listen',.036],[touch,4.194,12.097,'reach',2.871],[script,'listen',-2.141],
    [ask,'talk',-1.621],[go,'walk'],[2.986,.514,11.213,'walk'])
  w.path([approach,'walk'],[look,2.433,12.591,'listen',.017],[touch,3.489,12.452,'listen',1.434],
    [answer,'listen',-2.187],[go,'walk'],[2.976,-.113,11.336,'walk'])
  t.look(p=>[-.486*arc(p,ruin,glaze)-.493*arc(p,script,ask),.237*arc(p,look,touch),0])
  w.look(p=>[-.56*arc(p,answer,go),.135*sin(27*p)*arc(p,answer,go),.251*arc(p,answer,go)])
  t.hand('left',water,1.869,[3.445,1.528,12.797],true)
  t.hand('right',touch,script,[4.284,1.524,11.567])
  t.hand('right',script,ask,p=>t.at('head',-.173-.131*ease(p,script,ask),.313,.216),true)
  r.s.point(r.v.turn!,'An unknown script',0,11.465,4.172)
}

function fossils(r:Score,t:Part,w:Part) {
  const [enter,dust,see,feet,skull,rain,barrel,shelves,clear,glassAt,broken,listen,
    roll,come,hand,think]=r.script(
    [3,'Enter the long gallery.'],[3.177,'A shoe disturbs the dust on the tiles.'],
    [3.293,'Halt by the fragmentary skeleton.'],[3.407,'Recognise the slant of the feet.'],
    [3.505,'Find the skull on the floor.'],[3.58,'Look up along the path of the leak.'],
    [3.667,'Survey the barrel of the great skeleton.'],[3.766,'Cross to the sloping shelves.'],
    [3.829,'Brush a layer of dust aside.'],[3.86,'Expose the glass beneath.'],
    [4.503,'Inspect a string of broken fossils.'],[4.745,'Halt in the muffled silence.'],
    [4.818,'Weena rolls an urchin down the case.'],[4.901,'She comes quietly to him.'],
    [4.943,'Take his hand.'],[5,'Stand awed beneath the great bones.'])
  t.path([enter,'walk'],[dust,.282,3.602,'walk'],[see,1.632,3.824,'listen',1.041],
    [feet,1.988,4.024,'kneel',1.266],[skull,'kneel',2.414],[rain,'listen',1.782],
    [barrel,1.228,2.432,'listen',-2.472],[shelves,'walk'],[clear,1.918,2.683,'reach',2.597],
    [glassAt,'listen'],[broken,'kneel'],[listen,1.237,2.693,'listen',-2.727],[hand,'listen',1.079],[think,'listen',-2.899])
  w.path([enter,'walk'],[see,.978,3.171,'listen',.874],[barrel,1.341,2.974,'listen',-2.281],
    [shelves,'walk'],[broken,2.612,2.451,'listen',PI],[roll,'reach'],[come,'walk'],
    [hand,1.721,2.931,'listen',-1.772],[think,'listen',-2.816])
  t.look(p=>[-.618*arc(p,rain,shelves)-.42*ease(p,think,5.361),0,0])
  const shelf=piece(r.s,'Sloped shell case',[2.443,0,2.004],0,m=>{
    m.block(iron,[0,.361,0],[1.381,.722,.761],.039)
    m.at([0,.802,0],[.174,0,0],()=>{
      m.block(seaGlass,origin,[1.413,.046,.821],.014)
      m.rod(brass,[-.716,.044,.397],[.716,.044,.397],.023)
    })
    for(let i=0;i<14;i++)m.bead(ivory,[-.384+i*.041,.604+.044*sin(i),.386],.026)
  },1.432,.893)
  const dustLayer=box(r.s.live,0xb19c7e,.664,.007,.742,2.118,.837,2.013)
  dustLayer.rotation.x=.174
  bend(t,p=>.387*arc(p,shelves,glassAt),r)
  t.hand('right',clear,glassAt,p=>[2.36-.49*ease(p,clear,glassAt),.84,2.273])
  const shell=mount(r.s.live,'An urchin on the case',[2.714,.902,1.739],0,m=>{
    m.bead(chalk,origin,.094,17,9)
    radial(27,a=>m.rod(brass,origin,[.126*sin(a),.021*cos(6*a),.129*cos(a)],.007,.001))
  })
  r.frame(p=>{
    const f=ease(p,clear,glassAt)
    dustLayer.scale.x=1-.947*f
    dustLayer.position.x=2.118-.309*f
    const u=ramp(p,roll,come)**2
    shell.position.set(2.714,.983-.094*u,1.739+.538*u)
    shell.rotation.x=u*5.209
  })
  w.hand('right',4.779,roll,()=>point(shelf,.263,.99,-.179))
  bend(w,p=>.453*hold(p,listen,4.779,roll,come),r)
  meet(t,w,hand,think,[.049,.942,.268])
  r.follow(w,'Weena and the urchin',1.401,true)
}

function signal(r:Score,t:Part,w:Part) {
  const [search,sulphur,aisle,ruins,engines,linger,close,walk,alarm,print,patter,hand,turn,
    climb,grip,strain,cry,breakAt,join,swing,holdBack]=r.script(
    [6,'Seek useful exhibits in a transverse gallery.'],[6.197,'Study a block of sulphur.'],
    [6.38,'Move on to the natural history aisle.'],[6.473,'Look into a jar at its shrivelled contents.'],
    [6.62,'Find the dim gallery of machines.'],[6.862,'Linger over an unexplained wheel.'],
    [7,'Weena presses suddenly against him.'],[7.399,'Walk slowly down the fading strip of light.'],
    [7.488,'Her increasing alarm makes him stop.'],[7.671,'Look down at fresh marks in the dust.'],
    [7.909,'Turn to the patter from the black end.'],[8,'Take Weena’s hand.'],
    [8.058,'Release it and turn towards the signal lever.'],[8.162,'Clamber onto its stand.'],
    [8.191,'Grasp it with both hands.'],[8.231,'Put his weight on it sideways.'],
    [8.322,'Weena whimpers alone in the aisle.'],[8.402,'The lever breaks at the foot.'],
    [8.444,'Rejoin her with the bar.'],[8.567,'Test a short swing.'],
    [8.911,'Check the urge to pursue the noise.'])
  t.path([search,'walk'],[6.153,-10.327,-8.697,'listen',2.796],[sulphur,-10.155,-8.916,'reach',PI],
    [aisle,'walk'],[ruins,-11.368,-6.817,'listen',-1.871],[engines,'walk'],
    [linger,-9.963,-5.462,'listen',half],[close,-10.021,-4.528,'brace',.079],[walk,'walk'],
    [alarm,-11.413,-2.161,'listen',PI],[print,'kneel'],[patter,'listen'],[hand,'listen',-.414],
    [turn,'walk'],[climb,-9.739,-2.497,'brace',1.417],[grip,-9.396,-2.438,'pull',1.291,.348],
    [strain,'pull'],[breakAt,-9.684,-2.44,'brace',1.27,.348,.069,.227],[join,-9.959,-2.386,'walk'],
    [8.535,-11.346,-2.372,'listen',-1.48],[swing,'reach',-2.993],[holdBack,'listen',-1.561])
  w.path([search,'walk'],[sulphur,-11.373,-7.781,'listen',2.357],[aisle,'walk'],
    [ruins,-11.951,-6.361,'listen',2.891],[engines,'walk'],[linger,-11.24,-4.183,'listen',2.424],
    [close,-10.431,-4.532,'listen',half],[walk,'walk'],[alarm,-11.724,-1.868,'listen',2.699],
    [patter,'brace'],[hand,'listen'],[cry,'weep'],[join,'listen'],[holdBack,'reach'])
  meet(t,w,hand,turn,[-.167,1.062,.342])
  w.hand('left',close,walk,()=>t.at('elbowR'))
  t.hand('right',sulphur,6.289,[-10.232,1.354,-9.336],true)
  for(let i=0;i<11;i++)mount(r.s.live,'Small tracks in the gallery',[-11.207+.127*cos(i*PI),.013,-3.08-.379*i],PI,m=>{
    m.bead(paint('satin',0x595343),origin,[.041,.004,.086])
    for(let j=-1;j<=1;j++)m.bead(iron,[.029*j,0,.102],.014)
  })
  const shaft=mount(r.s.live,'Iron bar',origin,0,mace)
  const stump=mount(r.s.live,'Lever stand',[-9.136,.347,-2.283],0,m=>{
    m.block(iron,[-.183,-.171,0],[.784,.342,.989],.016)
    m.turn(bronze,origin,[[0,.133],[.051,.109],[.191,.048],[.477,.029]],22)
    m.hoop(silver,[0,.435,0],.032,.006)
  })
  r.block(stump,.784,.989,undefined,[-.183,0,0])
  r.frame(p=>{
    const tilt=.471*ease(p,strain,breakAt)
    shaft.position.set(-9.136-.152*sin(tilt),.821+.152*cos(tilt),-2.283)
    shaft.rotation.set(0,0,tilt)
    if(p>=breakAt){
      carry(shaft,t)
      shaft.rotateX(.533+.931*arc(p,swing,8.753))
      shaft.rotateZ(-.538*arc(p,swing,8.753))
    }
    r.s.exposure=1-.395*ease(p,walk,patter)
  })
  t.hand('right',grip,breakAt,()=>point(shaft,0,.373,0))
  t.hand('left',grip,breakAt,()=>point(shaft,0,.496,0))
  bend(t,p=>.331*arc(p,grip,breakAt),r)
  w.hand('right',holdBack,9,()=>t.at('elbowL'))
  r.follow(w,'Weena listens',1.397,true)
}

function paper(r:Score,t:Part,w:Part) {
  const [hand,enter,high,pages,reach,crumble,clasp,waste,remember]=r.script(
    [9,'Lead Weena with the hand not carrying the mace.'],[9.054,'Cross into a wider gallery.'],
    [9.129,'Look up at what seem to be tattered flags.'],[9.293,'Approach the ruined books.'],
    [9.36,'Stretch out a hand.'],[9.404,'A strip of paper falls to dust.'],
    [9.454,'Touch the remaining metal clasp.'],[9.691,'Look along the rows of wasted work.'],
    [9.847,'Recall his own papers, hand arrested above the empty shelf.'])
  t.path([hand,'walk'],[enter,-12.829,4.218,'walk'],[high,-14.01,4.31,'listen',-1.286],
    [pages,'walk'],[reach,-15.443,5.319,'reach',-half],[clasp,'listen'],[waste,'listen',-.649],
    [remember,'reach',-half])
  w.path([hand,-12.354,5.118,'walk'],[enter,-12.729,4.772,'walk'],[high,-13.748,4.798,'listen',-1.716],
    [pages,'walk'],[reach,-14.91,5.876,'listen',-1.952],[waste,'listen',-.313])
  t.hand('left',hand,high,()=>between(point(t.root,0,1.053,.037),point(w.root,0,1.053,.047),.5))
  w.hand('right',hand,high,()=>t.at('leftHand'))
  bar(r,t)
  t.look(p=>[-.482*arc(p,high,pages),.67*arc(p,waste,remember),0])
  const strip=mount(r.s.live,'Paper without print',[-16.02,1.584,5.339],0,m=>{
    m.block(paint('batiste',0x966c43),origin,[.008,.187,.136])
  })
  t.hand('left',reach,clasp,[-16.017,1.591,5.341])
  t.hand('left',clasp,waste,[-16.088,1.326,5.496])
  r.frame(p=>{
    const f=ease(p,crumble,9.615)
    strip.position.set(-16.02+.29*f,1.584-1.56*f,5.339+.076*sin(16*f))
    strip.rotation.z=f*4.69
    strip.scale.y=1-.469*f
  })
}

function shatter(r:Score,at:P,width:number,height:number,name:string,breakAt:number,end:number) {
  const pane=box(r.s.live,glass(0xbfe8d5,.41),width,height,.031,...at)
  pane.name=name
  const shards=Array.from({length:28},(_,j)=>box(r.s.live,glass(0xbce1cd,.617),width*.15,.012,height*(.122+.062*cos(j)),0,0,0))
  r.frame(p=>{
    pane.visible=p<breakAt
    shards.forEach((piece,j)=>{
      piece.visible=p>=breakAt
      const f=ease(p,breakAt,end+.014*sin(j))
      const x=at[0]+width*((j%7)-3)*.142,y=at[1]+height*(Math.floor(j/7)-1.5)*.252
      piece.position.set(x+f*.58*sin(j*3.96),mix(y,.026+.006*cos(j)**2,f*f),at[2]+f*(.752+.592*cos(j*6.41)))
      piece.rotation.set((1-f)*j,j*.722,(1-f)*j*1.46)
    })
  })
}

function chemistry(r:Score,t:Part,w:Part) {
  const [enter,search,cases,find,test,light,turn,dance,step,kick,tap,tail,finish,
    jar,wax,breakAt,smell,discard,use,pocket,barAt,leave]=r.script(
    [10,'Enter the roof-broken gallery.'],[10.109,'Scan for intact glass.'],
    [10.253,'Move rapidly from case to case.'],[10.348,'Take the sealed matchbox.'],
    [10.376,'Try a match.'],[10.404,'Hold up the steady light.'],
    [10.458,'Turn to Weena.'],[10.478,'Invite her to dance.'],
    [10.702,'Whistle and step out on the dusty floor.'],[10.813,'Kick one leg high.'],
    [10.847,'Change feet for a step dance.'],[10.87,'Lift the ends of the tailcoat.'],
    [10.931,'End with an improvised leap.'],[11.219,'Examine a sealed jar.'],
    [11.303,'Study the waxy substance.'],[11.344,'Break the glass.'],
    [11.376,'Recognise the scent of camphor.'],[11.666,'Draw an arm back to throw it away.'],
    [11.693,'Remember its bright flame.'],[11.792,'Pocket the lump.'],
    [11.892,'Take up the iron bar again.'],[11.955,'Leave in high spirits.'])
  t.path([enter,'walk'],[search,10.133,-4.38,'listen',-1.471],[cases,'walk'],
    [find,12.139,-5.132,'reach',PI],[test,'pull'],[turn,'listen',.719],[dance,'talk'],
    [step,11.334,-3.979,'dance',1.18],[kick,'dance'],[tap,'dance'],[tail,'dance',-.441],
    [finish,'jump',.733],[10.981,'listen',1.171],[jar,12.703,-5.026,'listen',2.994],
    [breakAt,'pull'],[smell,'listen'],[discard,'reach',1.841],[use,'listen',.731],
    [pocket,'pull'],[barAt,11.574,-4.922,'kneel',-.441],[leave,'walk'],[11.997,11.548,-2.976,'walk'])
  w.path([enter,'walk'],[cases,11.157,-3.287,'listen',2.921],[light,12.471,-4.166,'listen',-2.743],
    [dance,'talk'],[step,'dance',-1.137],[finish,'talk'],[jar,13.36,-4.71,'listen',-2.276],[smell,'brace'],[leave,'walk'])
  w.expression('smile',p=>.741*hold(p,light,dance,finish,11))
  const carton=r.s.live.getObjectByName('Sealed matches')!
  const lump=mount(r.s.live,'A block of camphor',[12.788,1.611,-5.773],0,m=>m.block(ivory,origin,[.112,.083,.097],.013))
  const shaft=bar(r,t)
  shatter(r,[12.788,1.667,-5.687],.273,.371,'Camphor jar',breakAt,11.433)
  t.hand('left',10.319,find,p=>between(t.at('chest',.137,.019,.294),[12.022,1.498,-5.678],ease(p,10.319,find)))
  t.hand('left',find,dance,p=>between([12.022,1.498,-5.678],t.at('chest',.131,.086,.319),ease(p,find,test)))
  t.hand('right',test,turn,p=>t.at('chest',-.216,.201+.088*arc(p,light,turn),.389))
  match(r,t,test,10.521)
  t.hand('right',wax,breakAt,[12.784,1.627,-5.615])
  t.hand('right',breakAt,smell,p=>between([12.788,1.611,-5.773],t.at('lips',-.083,-.041,.107),ease(p,breakAt,smell)))
  t.hand('right',smell,discard,()=>t.at('lips',-.057,-.051,.144))
  t.hand('right',use,pocket,p=>between(t.at('chest',-.162,.112,.322),t.at('waist',-.131,.067,.177),ease(p,use,pocket)))
  r.frame(p=>{
    carton.visible=p<dance
    if(p>=find)carry(carton,t,'leftHand')
    else{carton.position.set(12.03,1.496,-5.688);carton.rotation.set(0,0,0)}
    lump.visible=p<pocket
    if(p>=breakAt)carry(lump,t)
    else{lump.position.set(12.788,1.611,-5.773);lump.rotation.set(0,0,0)}
    if(p>=find&&p<barAt){shaft.position.set(11.39,.058,-4.752);shaft.rotation.set(half,.519,0)}
    t.part('thighR').rotateX(-1.158*arc(p,kick,tap))
    t.part('thighL').rotateX(-.612*arc(p,tap,tail))
    t.root.position.y+=.264*arc(p,finish,10.981)
  })
  r.s.point(r.v.turn!,'A sealed jar',12.03,-6.014,1.64)
}

function antiquities(r:Score,t:Part,w:Part) {
  const [memory,rack,choose,keep,ruin,idol,idea,write,evening,mine,find,cry,breakAt,
    wait,trial,still,nothing,dummy,relief]=r.script(
    [12,'Wander among the rusted exhibits.'],[12.16,'Pause at the old weapons.'],
    [12.216,'Compare a hatchet with his bar.'],[12.309,'Keep the iron.'],
    [12.604,'Study the shattered corner.'],[12.711,'Cross to the stone heads.'],
    [12.841,'Draw out a point for writing.'],[12.891,'Scrawl on the nose of the steatite monster.'],
    [13,'Leave the idol in the fading light.'],[13.209,'Stop at the tin-mine model.'],
    [13.336,'Make out two cylinders through the glass.'],[13.389,'Shout in triumph.'],
    [13.425,'Break the case.'],[13.468,'Hesitate over the objects.'],
    [13.526,'Leave the pair in the side aisle.'],[13.546,'Retreat and wait.'],
    [13.614,'Look again; neither has moved.'],[13.676,'Pick one up and recognise the dummy.'],
    [13.896,'Look back from the unbroken room with relief.'])
  t.path([memory,'listen',-.638],[rack,'walk'],[choose,9.774,4.511,'reach',-1.73],[keep,'listen'],
    [ruin,'listen',2.617],[idol,'walk'],[idea,11.112,3.771,'listen',PI],[write,'reach'],
    [evening,'walk'],[mine,12.416,7.074,'listen',.386],[find,12.49,7.648,'listen',.069],
    [cry,'talk'],[breakAt,'pull'],[wait,'listen'],[trial,10.677,7.881,'kneel',-1.09],
    [still,'run'],[13.591,11.979,6.291,'brace',-.947],[nothing,'walk'],
    [dummy,10.514,7.894,'kneel',-.827],[relief,'listen',-.313])
  w.path([memory,'listen'],[choose,10.776,5.133,'listen',-2.329],[idea,11.842,4.333,'listen',-2.641],
    [evening,'walk'],[mine,11.731,6.92,'listen',.681],[cry,'talk'],[breakAt,'brace'],[still,'kneel'],[dummy,'listen'])
  piece(r.s,'Rusted hatchet rack',[9.142,0,4.423],half,m=>{
    m.block(iron,[0,.886,0],[1.157,1.772,.133],.021)
    for(let i=-1;i<=1;i++){
      m.rod(bronze,[.353*i,.414,.126],[.353*i,1.54,.126],.026)
      m.block(iron,[.353*i+.076,1.42,.114],[.221,.149,.049],.014)
    }
  },1.224,.32)
  t.hand('left',choose,keep,[9.289,1.239,4.477])
  const signature=Array.from({length:10},(_,i)=>{
    const x=11.123+i*.011
    return mount(r.s.live,'A stroke on steatite',[x,1.824+.009*sin(i*1.54),3.368-.007*(i-5)**2*.076],0,m=>{
      m.rod(ebony,[0,-.011,0],[.006,.014,0],.0029)
    })
  })
  const pointOf=(p:number):P=>[11.123+.1*ease(p,write,12.989),1.825+.019*sin(236*p),3.369]
  t.hand('right',idea,evening,pointOf,true)
  t.hand('left',idea,evening,()=>t.at('chest',.336,-.117,.296))
  const shaft=bar(r,t)
  const props=[0,1].map(i=>mount(r.s.live,'Exhibition dummy',[12.361+i*.176,1.583,8.064],0,m=>{
    m.disc(paint('damask',0x993b2c),origin,.053,.246,24)
    m.disc(ivory,origin,.055,.114)
  }))
  shatter(r,[12.478,1.642,8.009],.524,.418,'Model case glass',breakAt,13.513)
  t.hand('left',breakAt,trial,p=>between([12.464,1.638,8.011],[10.348,.294,8.043],ease(p,wait,trial)))
  t.hand('left',dummy,13.806,p=>between([10.314,.147,8.052],t.at('head',.185,-.17,.361),ease(p,dummy,13.776)))
  bend(t,p=>.471*arc(p,nothing,13.73),r)
  r.frame(p=>{
    if(p>=idea&&p<evening)carry(shaft,t,'leftHand')
    signature.forEach((stroke,i)=>{stroke.visible=p>=write+i*.009})
    props.forEach((prop,i)=>{
      if(p<breakAt){
        prop.position.set(12.361+i*.176,1.642,8.064)
        prop.rotation.set(0,0,0)
      }else if(p<trial||i===0&&p>=dummy&&p<13.806)carry(prop,t,'leftHand',i*.091,0,0)
      else {prop.position.set(10.279+.136*i,.064,8.056);prop.rotation.set(half,.227*i,0)}
    })
  })
  r.s.point(r.v.turn!,'The model tin mine',13.378,8.443,2.581)
}

function courtyard(r:Score,t:Part,w:Part) {
  const [out,fruit,rest,sunset,night,matches,camphor,ground,mace,gates]=r.script(
    [14,'Come out into the small turfed court.'],[14.095,'Count the three fruit trees.'],
    [14.121,'Sit down to eat.'],[14.158,'Consider the approaching sunset.'],
    [14.206,'Look for a defensible place.'],[14.392,'Feel for the new matchbox.'],
    [14.432,'Check the other pocket for camphor.'],[14.491,'Mark out a place for an open fire.'],
    [14.675,'Take up the bar again.'],[14.879,'Test the motion of prising a door.'])
  t.path([out,'walk'],[fruit,-.433,-14.219,'listen',-1.327],[rest,'sit',1.181],[sunset,'sit',.684],
    [night,'sit',-1.641],[matches,'sit'],[ground,'kneel'],[mace,'listen'],[gates,'pull',-1.773])
  w.path([out,'walk'],[rest,.474,-14.037,'sit',-1.42],[night,'sitTalk'],[camphor,'sit'],[mace,'listen'])
  grass(r,t,rest,ground);grass(r,w,rest,mace)
  const barAt=bar(r,t)
  const apple=mount(r.s.live,'Fruit of the court',origin,0,m=>m.bead(paint('satin',0xe3a44e),origin,.082))
  t.hand('left',rest,sunset,()=>t.at('lips',.048,0,.116))
  t.hand('right',matches,camphor,()=>t.at('waist',-.163,.088,.139))
  t.hand('left',camphor,ground,()=>t.at('waist',.167,.085,.139))
  t.hand('right',ground,14.611,p=>t.at('waist',-.338+.482*ease(p,ground,14.611),-.326,.421),true)
  r.frame(p=>{
    apple.visible=p>=fruit&&p<night
    carry(apple,t,'leftHand')
    if(p>=rest&&p<mace){barAt.position.set(-.682,.067,-14.367);barAt.rotation.set(half,.442,0)}
    barAt.rotateZ(.891*arc(p,gates,15))
  })
}

export function galleries(r:Score,x:number,z:number) {
  const {s,v}=r
  const t=r.cast('traveller',[x-.603,z],[x+.709,z+.311])
  const w=r.cast('weena',[x+.728,z+.099],[x-.603,z])
  const court=v.beat==='court'
  s.view(x+(v.beat==='name'?-.897:-.322),z+3.716,x,z-.221,court?.936:1.314)
  r.follow(t,v.beat==='dance'?'A dance for Weena':'The Time Traveller',court?1.282:1.913)
  switch(v.beat){
    case 'script':return facade(r,t,w)
    case 'bones':return fossils(r,t,w)
    case 'patter':return signal(r,t,w)
    case 'papers':return paper(r,t,w)
    case 'dance':return chemistry(r,t,w)
    case 'name':return antiquities(r,t,w)
    case 'court':return courtyard(r,t,w)
  }
}
