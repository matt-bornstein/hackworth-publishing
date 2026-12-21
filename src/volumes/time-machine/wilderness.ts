import { brass, bronze, ebony, ivory, paint } from '../../furniture/finishes'
import { radial, signs, type P } from '../../furniture/workshop'
import { ball, half, lit, PI } from '../../world/workshop'
import { blossomLight, leaf, mount, origin, piece } from './atelier'
import { arc, between, ease, hold, mix, type Part, type Score } from './blocking'
import { bar, bend, carry, grasp, grass, lift, limp, match, throwTo } from './business'
import type { FireMaker } from './forest'

const {sin,cos}=Math
const wood=paint('veneer',0x493622)

function breakfast(r:Score) {
  const [night,search,doze,moon,sun,stand,heel,sit,remove,toss,wake,wood,fruit,laugh,
    memory,horror,dance]=r.script(
    [12,'Watch over the sleeping Weena.'],[12.086,'Trace the unfamiliar star patterns.'],
    [12.275,'Nod off momentarily.'],[12.429,'The thin moon rises.'],
    [12.55,'Pink light overtakes it.'],[12.82,'Stand and try the injured foot.'],
    [12.873,'Take the weight off his painful heel.'],[12.931,'Sit down again.'],
    [12.956,'Pull the old shoes off.'],[12.982,'Throw both away.'],
    [13,'Wake Weena gently.'],[13.014,'Descend into the green wood.'],
    [13.084,'Break fast on fruit.'],[13.123,'Meet laughing dancers.'],
    [13.229,'The visitor stops eating.'],[13.622,'Look from the fruit to the dancers with a shudder.'],
    [13.968,'Weena spins beside him.'])
  const {s}=r
  blossomLight(s,2.786,.906,[0,1,0])
  const t=r.cast('traveller',[-.652,-.264],.862,'sit',{prop:'fruit'})
  const w=r.cast('weena',[.771,.267],-.84,'idle')
  t.path([night,'sit'],[stand,'listen'],[heel,'brace'],[sit,'sit'],[wake,'kneel'],[wood,'walk'],
    [fruit,-.51,-1.491,'listen',1.131],[memory,'idle'],[horror,'listen',2.366],[dance,'listen',1.371])
  grass(r,t,night,stand);grass(r,t,sit,wake)
  bend(t,p=>.56*hold(p,sit,remove,toss,wake)+.761*hold(p,toss,wake,13.006,wood),r)
  t.expression('blink',p=>arc(p,doze,moon))
  t.look(p=>[-.513*arc(p,search,moon)+.413*arc(p,stand,sit),.347*arc(p,moon,sun),.083*sin(121*p)*arc(p,memory,horror)])
  t.hand('right',wake,13.006,()=>w.at('armR'))
  t.hand('right',fruit,memory,()=>t.at('lips',-.04,-.026,.121))
  w.path([night,-.024,.667,'idle',0,.146,-half],[wake,'idle',0,-half],[13.006,'idle',0,-half],[wood,.512,-.279,'walk'],
    [fruit,.671,-1.199,'listen',-1.631],[laugh,'dance'],[horror,'dance',.274],[dance,'dance',-1.571])
  w.expression('blink',p=>p<wake?1:undefined)
  r.frame(p=>{
    t.part('In hand · fruit').visible=p>=fruit
    t.part('thighL').rotateX(-.446*arc(p,heel,sit))
    w.root.rotation.y+=PI*2*ease(p,dance,14)
    s.exposure=.556+.12*ease(p,moon,sun)+.331*ease(p,sun,12.734)
  })
  for(const k of signs){
    const shoe=mount(s.live,'Discarded house shoe',origin,0,m=>{
      m.bead(paint('veneer',0x543b27),[0,.037,0],[.073,.051,.149],19,12)
      m.block(ebony,[0,0,-.084],[.109,.042,.099],.008)
      m.bead(brass,[0,.091,.043],.016)
    })
    const grip=k<0?'rightHand':'leftHand',start:P=[-.352+k*.162,.617,-.012]
    t.hand(k<0?'right':'left',remove,toss,p=>between(t.at(k<0?'footR':'footL'),start,ease(p,remove,toss)))
    r.frame(p=>{
      shoe.visible=p>=remove
      if(p<toss)carry(shoe,t,grip)
      else throwTo(shoe,start,[k*2.42,.081,.381+k*.513],ease(p,toss,13.012),.561)
    })
  }
  for(const [i,x] of [1.482,-1.736,.186,2.569].entries()){
    const z=-2.48+.721*sin(i)
    r.cast('eloi',[x,z-.917],0,'dance',{variant:i+2}).show(laugh)
      .path([laugh,'run'],[13.193,x,z,'dance',[0,-1.49]],[horror,'talk'],[dance,'dance'])
  }
  s.view(-.341,3.731,0,-.584,1.146)
  r.follow(t,'Breakfast at the wood’s edge',1.411)
  r.follow(w,'Weena dancing',1.361,true)
}

function lightWood(r:Score,t:Part,w:Part,fire:FireMaker,places:P[]) {
  const [prepare,tinder,scratch,fireAt,play,catchAt,carryAt,trees,look,spread,curve,
    laugh,cling,sky,ironAt]=r.script(
    [3,'Kneel at the heap of sticks.'],[3.529,'Part the dry grass to make a nest.'],
    [3.71,'Draw the match across the box.'],[3.836,'The first tongues climb the sticks.'],
    [4,'Weena darts eagerly towards them.'],[4.081,'Catch her before she reaches the flames.'],
    [4.123,'Lift her in spite of her struggles.'],[4.18,'Plunge under the trees.'],
    [4.279,'Look over one shoulder.'],[4.348,'The bushes catch from the pile.'],
    [4.429,'A curving fire runs up the grass.'],[4.499,'He laughs and turns back.'],
    [4.59,'Weena clings to him.'],[4.779,'Look up through a gap in the branches.'],
    [4.961,'Tighten the right hand around the bar.'])
  t.path([prepare,-1.48,.192,'kneel',-1.413],[fireAt,'kneel'],[play,'listen',1.371],
    [catchAt,-1.116,.412,'brace',.721],[carryAt,'embrace'],[trees,'walk'],
    [look,-.556,-1.32,'listen',.347],[laugh,'talk',.581],[4.519,'walk'],
    [sky,-.043,-3.214,'listen',2.674],[ironAt,'walk'],[4.997,.38,-4.111,'walk'])
  w.path([prepare,.719,.113,'listen',-1.347],[fireAt,'talk'],[play,'run'],
    [catchAt,-1.346,.812,'reach',-2.021],[carryAt,'brace'])
  lift(r,t,w,carryAt,trees)
  bend(t,p=>.437*hold(p,prepare,tinder,fireAt,play),r)
  w.look(p=>[.427*ease(p,cling,sky),0,.174*sin(p*173)*arc(p,carryAt,trees)])
  t.hand('right',tinder,fireAt,[-1.916,.338,.403])
  match(r,t,scratch,3.943)
  t.hand('left',catchAt,carryAt,()=>w.at('armR'))
  bar(r,t,carryAt)
  t.look(p=>[-.417*arc(p,sky,ironAt),.489*arc(p,look,laugh),0])
  t.expression('smile',p=>.481*arc(p,laugh,cling))
  fire(r,places,(p,i)=>i===0?.054+ease(p,scratch,fireAt):ease(p,spread+.023*Math.abs(i-7),curve+.047*Math.abs(i-7)))
  for(let i=0;i<4;i++)r.cast('morlock',[-4.38+i*2.381,4.93],[0,0],'crouch',{variant:i})
    .path([fireAt,'run'],[trees,-5.14+i*3.141,7.871,'brace',PI]).show(prepare,spread)
}

function pursuit(r:Score,t:Part,w:Part,fire:FireMaker,places:P[]) {
  const [walk,patter,faster,near,coat,arm,shiver,still,stop,down,search,fight,hands,neck,
    strike,scatter,camphor,check,stoop,light,split,liftAt]=r.script(
    [5,'Pick a way through the snapping twigs.'],[5.306,'Listen to a patter behind.'],
    [5.391,'Press on with Weena in his arms.'],[5.629,'Several runners converge.'],
    [5.801,'The first tugs the coat.'],[5.859,'Another catches the arm.'],
    [5.905,'Weena shakes violently.'],[5.958,'She goes still.'],[6,'Stop to find a light.'],
    [6.063,'Put her down.'],[6.074,'Feel in a pocket.'],[6.109,'A struggle starts about his knees.'],
    [6.252,'Pale hands creep up the coat.'],[6.315,'A hand touches the neck.'],
    [6.339,'Scratch a match.'],[6.397,'The white backs scatter.'],[6.465,'Take out a lump of camphor.'],
    [6.602,'Find Weena motionless at his feet.'],[6.688,'Stoop to check her breathing.'],
    [6.762,'Light the lump and cast it down.'],[6.819,'It splits with a flare.'],
    [6.896,'The visitor kneels and gathers her up.'])
  t.path([walk,'walk'],[patter,-.412,-.678,'listen',.163],[faster,'walk'],[coat,-.44,.381,'walk'],
    [stop,-.49,.831,'brace',.42],[down,'listen',1.247],[search,'pull'],[strike,'reach',-.851],
    [check,'listen',.471],[stoop,'kneel'],[light,'kneel',-1.622],[liftAt,'kneel',.413])
  w.path([walk,.173,1.341,'listen',-1.41],[down,.436,1.521,'kneel',-1.147],
    [fight,.714,1.491,'idle',.983,.146,half],[check,.727,1.47,'idle',.983,.146,half],
    [liftAt,'idle',.983,half])
  lift(r,t,w,walk,walk,stop,down)
  lift(r,t,w,liftAt,6.984)
  w.expression('blink',p=>p>=still?1:undefined)
  w.look(p=>[0,0,.148*sin(p*257)*arc(p,shiver,still)])
  const shaft=bar(r,t)
  r.frame(p=>{
    if(p>=stop){shaft.position.set(.316,.067,.579);shaft.rotation.set(half,.681,0)}
  })
  const cam=mount(r.s.live,'Burning camphor',origin,0,m=>m.block(ivory,origin,[.107,.076,.117],.017))
  t.hand('right',search,fight,()=>t.at('waist',-.161,.09,.133))
  t.hand('right',strike,light,()=>t.at('chest',-.147,.137,.331))
  t.hand('left',camphor,light,()=>t.at('rightHand',.053,.069,0))
  match(r,t,strike,light)
  r.frame(p=>{
    cam.visible=p>=camphor&&p<6.922
    if(p<light)carry(cam,t,'leftHand')
    else throwTo(cam,[-.602,.901,.816],places[0],ease(p,light,split),.221)
  })
  fire(r,places,(p,i)=>i?0:.034+.864*ease(p,light,split))
  for(const [i,[x,z]] of [[-.513,.076],[.137,.472],[-1.142,.447],[-1.12,1.139]].entries()){
    const mor=r.cast('morlock',[-3.39+i*1.931,-4.716],0,'run',{variant:i+1}).show(patter)
    mor.path([patter,'run'],[near,x*1.214,z-1.327,'walk'],[coat+i*.013,x,z,'pull',[-.49,.72]],
      [fight,'kneel'],[hands,'reach'],[scatter,'run'],[camphor,x*2.971,z-3.721,'brace',.241],
      [split,'run'],[6.979,x*3.57,z-4.946,'run'])
    if(i===0)grasp(r,mor,'right',near,coat,stop,down,()=>t.at('chest',.057,.113,-.136))
    if(i===1)grasp(r,mor,'right',near,arm,down,fight,()=>t.at('armL',0,-.116,0))
    if(i===2)grasp(r,mor,'right',fight,neck,strike,scatter,()=>t.at('neck',-.058,-.058,-.074))
    else grasp(r,mor,'left',fight,hands,strike,scatter,()=>t.at('waist',i===1?.143:-.128,.115,-.078))
  }
}

function lost(r:Score,t:Part,w:Part,fire:FireMaker,places:P[]) {
  const [faint,raise,turn,doubt,plan,set,lay,sticks,eyes,fade,light,dash,blind,
    punch,stagger,fall,next,branches,fireAt,check,liftAt]=r.script(
    [7,'Support the fainting Weena.'],[7.039,'Raise her onto a shoulder.'],
    [7.241,'Turn about, trying to recover his bearings.'],[7.392,'Face back towards the palace in doubt.'],
    [7.596,'Choose to stay put.'],[7.674,'Lower Weena carefully.'],[7.717,'Lay her on the turfy rise.'],
    [7.826,'Collect loose sticks as the light wanes.'],[7.879,'Eyes shine among the trunks.'],
    [8,'The first piece of camphor goes out.'],[8.039,'Strike another match.'],
    [8.074,'Two figures by Weena dash away.'],[8.15,'One runs straight at the Traveller.'],
    [8.217,'Check the charge with his fist.'],[8.306,'The dazzled figure staggers aside.'],
    [8.332,'It collapses.'],[8.348,'Light another lump.'],
    [8.646,'Spring up and pull a dry branch down.'],[8.698,'Green wood sends up smoke.'],
    [8.806,'Turn back to Weena beside the mace.'],[8.865,'Try to rouse her.'])
  t.path([faint,'kneel',.716],[raise,'brace'],[7.109,'listen',.346],[turn,'walk'],
    [doubt,.527,-.346,'listen',2.749],[plan,'listen',-.766],[set,'kneel'],[lay,'kneel'],
    [sticks,'walk'],[eyes,-.312,-.814,'kneel',-2.221],[light,'reach',.913],[blind,'brace',.846],
    [punch,'pull',.933],[fall,'listen'],[next,'kneel',-1.454],[branches,'jump',-1.014],
    [fireAt,-1.478,-.419,'pull',-1.061],[check,'walk'],[liftAt,-.339,-.117,'kneel',1.271])
  t.cue((p,pose)=>{t.root.rotation.y+=2*PI*ease(p,turn,doubt);t.root.position.y+=.281*arc(p,branches,fireAt);return pose})
  w.path([faint,.931,.611,'idle',1.16,.181,-half],[lay,.931,.611,'idle',1.16,.181,-half])
  w.expression('blink',()=>1)
  lift(r,t,w,faint,7.081,set,lay,true)
  const rod=bar(r,t)
  r.frame(()=>{rod.position.set(.613,.077,.167);rod.rotation.set(half,.267,0)})
  const attackers=[[-.316,.267],[.201,1.007],[.646,-1.337],[1.691,-1.217]]
  for(const [i,[x,z]] of attackers.entries()){
    const mor=r.cast('morlock',[(i%2?1:-1)*3.213,-3.919],.214,'crouch',{variant:i+1}).show(eyes)
    if(i<2)mor.path([eyes,'walk'],[fade,x,z,'crouch',[.712,.331]],[dash,'run'],[8.311,-.68+i*3.448,4.427,'run'])
    else if(i===2){
      mor.path([eyes,'walk'],[blind,.816,.446,'run'],[punch,.136,-.483,'brace',-2.413],
        [stagger,1.414,-1.41,'brace',.473,.0,.332,-.373],[fall,1.647,-1.866,'idle',-.883,.128,-half])
      t.hand('right',punch,8.235,()=>mor.at('head',0,-.079,.073))
    }else mor.path([eyes,'walk'],[light,1.713,-1.391,'crouch',-.267],[next,'run'],[8.72,3.461,-4.177,'run'])
  }
  match(r,t,light,next)
  const twig=mount(r.s.live,'Branch dragged down',[-1.487,2.167,-.449],0,m=>{
    m.tube(wood,[[-1.687,-.367,0],[-.618,.112,0],origin,[.274,.117,.019]],[.071,.057,.033,.019])
    for(let j=0;j<14;j++)m.bead(leaf,[-1.416+j*.119,.076+.142*sin(j),.087*cos(j)],[.094,.04,.057])
  })
  t.hand('left',branches,fireAt,()=>t.at('head',.074,.403,.309))
  r.frame(p=>{
    if(p<branches)twig.position.set(-1.487,2.167,-.449)
    else twig.position.set(...between(t.at('leftHand'),[-2.079,.218,.489],ease(p,branches,fireAt)))
    twig.rotation.z=.944*arc(p,branches,fireAt)
  })
  bend(t,p=>.781*ease(p,check,liftAt),r)
  t.hand('left',liftAt,9,()=>w.at('armL'))
  fire(r,places,(p,i)=>i?0:.65*(1-ease(p,sticks,fade))+.481*ease(p,next,8.413)+.56*ease(p,branches,fireAt))
}

function embers(r:Score,t:Part,w:Part,fire:FireMaker,places:P[]) {
  const [smoke,weary,sit,nod,dark,caught,fling,box,again,down,fall,roll,barAt,
    up,thrust,free,tree,swing,glow,run,red,sparkAt,know]=r.script(
    [9,'Turn away from the smoke.'],[9.147,'Droop in the fumes.'],[9.175,'Sit down.'],
    [9.24,'Nod off.'],[9.269,'Open his eyes on darkness.'],[9.283,'Hands close over him.'],
    [9.314,'Fling them off.'],[9.377,'Find the match pocket empty.'],[9.389,'They close again.'],
    [9.594,'Pull him down by the arms.'],[9.728,'He falls.'],[9.77,'Roll sideways.'],
    [9.781,'His hand finds the iron lever.'],[9.836,'Force his way up.'],
    [9.893,'Thrust the short-held bar.'],[9.978,'Gain a moment’s freedom.'],
    [10.153,'Back against a tree.'],[10.18,'Swing the bar across his front.'],
    [10.493,'A distant glow picks out three fallen figures.'],[10.629,'Other Morlocks stream past.'],
    [10.73,'Their backs redden in the growing light.'],[10.79,'A spark drifts into the gap overhead.'],
    [10.871,'Recognise the oncoming blaze.'])
  t.path([smoke,'listen',1.372],[weary,'idle'],[sit,'sit'],[dark,'sit'],[caught,'brace'],[fling,'argue'],
    [box,'pull'],[again,'brace'],[down,'kneel'],[fall,-.633,-.721,'idle',-.013,.187,half],
    [roll,-.367,-.676,'idle',.427,.19,half],[barAt,-.039,-.537,'idle',.441,.203,half],
    [9.811,'idle',.441,half],
    [up,'kneel',.113],[thrust,-.22,-.398,'pull',.46],[free,'walk'],[tree,-.592,-1.588,'brace',.161],
    [swing,'pull'],[glow,'listen'],[know,'listen',-2.613])
  grass(r,t,sit,dark)
  t.cue((p,pose)=>{
    // Roll about the longitudinal axis of the prone body; its shoulder
    // stays next to the bar on the ground throughout the turn.
    t.root.rotateY(-1.48*arc(p,fall,9.811))
    return pose
  })
  t.expression('blink',p=>p>=nod&&p<dark?1:undefined)
  t.look(p=>[.471*arc(p,weary,dark)-.512*arc(p,sparkAt,know),.38*arc(p,run,red),0])
  w.path([smoke,.931,.611,'idle',1.16,.181,-half]).show(smoke,dark).expression('blink',()=>1)
  t.hand('right',9.343,again,()=>t.at('waist',-.132,.119,.117))
  const grip:P=[.158,.093,.623]
  t.hand('right',roll,up,p=>between(grip,t.at('chest',-.218,.061,.312),ease(p,9.811,up)))
  t.hand('right',thrust,free,p=>t.at('chest',-.179,-.119,.173+.36*arc(p,thrust,free)))
  const shaft=bar(r,t)
  r.frame(p=>{
    if(p<barAt){shaft.position.set(...grip);shaft.rotation.set(half,.226,0)}
    else if(p>=thrust&&p<free){shaft.rotateX(1.047);shaft.position.z+=.126*arc(p,thrust,free)}
    else if(p>=swing&&p<glow)shaft.rotateZ(1.581*sin(p*47))
  })
  for(const [i,[x,z]] of [[-.769,-.732],[-.877,.271],[.061,-.189],[-.023,.629]].entries()){
    const mor=r.cast('morlock',[x*2.416,z*3.189],[0,0],'crouch',{variant:i}).show(nod)
    mor.path([nod,'walk'],[caught,x,z,'pull',[-.45,-.237]],[fling,'brace'],[again,'pull'],
      [fall,'kneel'],[up,'brace'],[thrust,'kneel'],[free,x*1.536,z*1.897,i<3?'idle':'run',.671,i<3?.17:0,i<3?-half:0])
    grasp(r,mor,'right',nod,caught,fling,box,()=>t.at(i===1||i===0?'armR':'armL',0,-.124,0))
    grasp(r,mor,'left',box,again,down,fall,()=>t.at(i===1?'neck':i===0?'armR':'armL',0,-.074,0))
  }
  for(const [i,x] of [-3.82,-2.12,.916,1.883,3.71].entries()){
    const start=run+.023*i
    r.cast('morlock',[x,-4.261],0,'listen',{variant:3+i}).show(glow)
      .path([start,'run'],[start+.211,x+.542,4.569,'run'])
  }
  const mote=ball(r.s.live,lit(0xf77537,4),.022,.022,.022,0,0,0)
  r.frame(p=>{
    mote.visible=p>=sparkAt&&p<know
    mote.position.set(mix(-2.9,3.1,ease(p,sparkAt,know)),3.624+.63*arc(p,sparkAt,know),-1.66)
  })
  fire(r,places,(p,i)=>i?ease(p,glow,know):1-ease(p,nod,dark))
}

function blaze(r:Score,t:Part,fire:FireMaker,places:P[]) {
  const [step,look,fireAt,search,gone,burst,grip,chase,flank,dodge,clear,blind,pass,into]=r.script(
    [11,'Step out from behind the tree.'],[11.073,'Look through the rows of black stems.'],
    [11.149,'The first fire comes into sight.'],[11.252,'Look down for Weena.'],
    [11.294,'Search the empty place again.'],[11.373,'The next trunks flare up.'],
    [11.499,'Grip the bar again.'],[11.538,'Run in the wake of the Morlocks.'],
    [11.616,'A front of fire advances on the right.'],[11.712,'Break left.'],
    [11.785,'Emerge into a clearing.'],[11.876,'A blinded Morlock comes towards him.'],
    [11.93,'The two pass each other.'],[11.949,'The figure disappears towards the blaze.'])
  t.path([step,-.571,-1.384,'walk'],[look,.231,-.974,'listen',PI],[search,'crouch',.719],
    [gone,'listen',-1.341],[grip,'brace',.154],[chase,'run'],[flank,.622,.221,'run'],
    [dodge,1.014,1.056,'run'],[clear,2.414,2.277,'brace',-.521],[blind,'listen',-.361],
    [pass,2.067,2.237,'brace',-2.717],[into,'listen',-2.83])
  t.hand('right',grip,chase,()=>t.at('chest',-.211,-.147,.227))
  bar(r,t)
  for(let i=0;i<7;i++){
    const x=[-4.31,-3.08,-1.49,.7,1.471,3.264,4.211][i]
    const start=step+i*.021
    r.cast('morlock',[x,-4.966+.29*i],0,'run',{variant:i}).show(start,clear)
      .path([start,'run'],[chase,x+.362,1.876,'run'],[clear,x+.171,5.777,'run'])
  }
  const last=r.cast('morlock',[1.63,5.154],PI,'run',{variant:7}).show(blind,11.991)
  last.path([blind,'run'],[pass,1.518,2.482,'run'],[into,.682,.273,'run'],[11.991,-.157,-3.741,'run'])
  last.expression('blink',()=>1)
  fire(r,places,(p,i)=>i?.316+.321*ease(p,look,fireAt)+.434*ease(p,fireAt,burst):0,
    (p,i)=>i?3.74*ease(p,fireAt,clear)+(i<7?6.37*ease(p,flank,dodge):0):0)
}

function hawthorn(r:Score,t:Part,fire:FireMaker,places:P[]) {
  const [bright,hill,ring,group,blind,charge,hit,fall,grope,realise,stop,elude,dim,
    swing,flare,lower,walk,seek,sit,smoke,stars,collide,push,shake]=r.script(
    [12,'Shield his face in the sudden brightness.'],[12.185,'Head for the scorched hawthorn.'],
    [12.365,'The last gap in the ring of fire closes.'],[12.422,'White figures fill the hillside.'],
    [12.51,'They stumble against one another.'],[12.59,'One blunders within reach.'],
    [12.636,'The visitor swings the bar in alarm.'],[12.726,'One body falls still.'],
    [12.768,'Watch a blinded figure groping by the hawthorn.'],[12.895,'Realise they cannot see.'],
    [12.969,'Stop striking.'],[13.12,'Dodge the next approach.'],[13.255,'The flames dwindle.'],
    [13.479,'Raise the iron again.'],[13.66,'Fire flares up.'],[13.739,'Stay his hand.'],
    [13.784,'Thread a path between the dazzled figures.'],[13.892,'Search without finding Weena.'],
    [14,'Sit down on the summit.'],[14.416,'Follow the rising smoke.'],[14.723,'See stars through it.'],
    [14.771,'Two Morlocks blunder against him.'],[14.865,'Drive them off with his fists.'],
    [14.954,'Tremble beside the fallen bar.'])
  t.path([bright,'brace',2.742],[hill,'walk'],[ring,-.421,-1.386,'listen',.171],
    [charge,'brace'],[hit,'pull'],[grope,'listen',2.846],[stop,'idle'],[elude,'walk'],
    [dim,.612,-.927,'listen',.419],[swing,'pull'],[lower,'idle'],[walk,'walk'],
    [seek,1.174,.439,'listen',-1.218],[sit,.218,.157,'sit',.133],[push,'sit'],[shake,'sitWeep'])
  grass(r,t,sit,15)
  t.hand('right',hit,fall,p=>t.at('chest',-.27+.421*arc(p,hit,fall),.034,.317))
  t.hand('right',swing,lower,()=>t.at('head',-.347,.047,.188))
  const shaft=bar(r,t)
  r.frame(p=>{
    shaft.rotateZ(-1.236*arc(p,hit,fall)+.73*arc(p,swing,flare))
    if(p>=sit){shaft.position.set(-.181,.058,.031);shaft.rotation.set(half,-.438,0)}
  })
  const forward=r.cast('morlock',[-.147,1.893],PI,'walk',{variant:2})
  forward.path([group,'walk'],[charge,-.374,-.354,'reach',PI],[hit,'brace'],[fall,-.233,-.076,'idle',3.021,.131,-half])
  const groping=r.cast('morlock',[1.672,-2.388],-half,'listen',{variant:0})
  groping.path([blind,'walk'],[grope,.902,-2.467,'reach',-half],[realise,'kneel'],[stop,'listen'])
  groping.hand('right',grope,realise,[.464,1.119,-2.519])
  for(let i=0;i<29;i++){
    const a=i*2.399, radius=3.121+1.307*(i%4)
    const x=radius*sin(a),z=radius*cos(a)
    const mor=r.cast('morlock',[x,z],[0,0],'brace',{variant:i%8})
    mor.expression('blink',p=>.961-.38*arc(p,dim,flare))
    mor.path([blind,'walk'],[realise,x+.764*cos(a),z-.677*sin(a),'reach',[0,-2.116]],
      [elude,'walk'],[dim,x-.437,z-.792,'crouch',[0,0]],[flare,'brace'],[sit,'walk'],
      [smoke,x+.736,z-.268,'listen',[0,0]])
    if(i===1||i===5){
      const k=i===1?1:-1
      mor.path([stars,'run'],[collide,.218+.471*k,.61,'kneel',[.218,.157]],[push,'brace'],
        [shake,1.836*k,1.64,'kneel',PI])
      t.hand(k<0?'right':'left',push,14.879,()=>mor.at('chest',0,.047,.137))
    }
  }
  t.look(p=>[-.56*arc(p,smoke,stars),.619*arc(p,seek,sit),.061*sin(159*p)*arc(p,shake,15)])
  fire(r,places,(p,i)=>i?(i<7?ease(p,hill,ring):1)*(.98-.559*hold(p,dim,swing,flare,lower)):.109)
}

function ashes(r:Score,t:Part,fire:FireMaker,places:P[]) {
  const [night,bite,earth,rise,pace,sit,rub,run,smoke,dawn,search,anger,stop,bearing,
    grassAt,wrap,leave,limpAt,home,pocket,find]=r.script(
    [15,'Sit among the dwindling figures.'],[15.108,'Bite his hand and cry out.'],
    [15.203,'Strike the earth with both hands.'],[15.255,'Get to his feet.'],
    [15.305,'Wander about the summit.'],[15.351,'Sit again.'],[15.383,'Rub the eyes.'],
    [15.502,'Three figures rush out one after another.'],[15.643,'The red glare subsides.'],
    [15.947,'White daylight breaks through the smoke.'],[16,'Search again for Weena.'],
    [16.194,'Turn on the remaining Morlocks.'],[16.252,'Master the impulse and stop.'],
    [16.319,'Take a bearing from the palace.'],[16.522,'Gather wisps of grass.'],
    [16.542,'Bind the injured feet.'],[16.583,'Pass through the smoking stems.'],
    [16.654,'Limp across the hot ashes.'],[16.905,'Think of the room at home.'],
    [17.374,'Feel loose objects in his pocket.'],[17.481,'Bring the surviving matches into view.'])
  t.path([night,'sit',.161],[earth,'kneel'],[rise,'walk'],[pace,.613,-.816,'walk'],[sit,.427,-.217,'sit',-.671],
    [rub,'sitWeep'],[dawn,'listen',2.73],[search,'walk'],[anger,-1.229,-.479,'brace',-1.272],
    [stop,'listen'],[bearing,'listen',2.874],[grassAt,'kneel'],[leave,'walk'],
    [limpAt,-.393,.488,'walk'],[home,.746,2.773,'listen',-1.168],[pocket,'pull'],[find,'listen'])
  grass(r,t,night,earth);grass(r,t,sit,dawn)
  t.hand('right',bite,earth,()=>t.at('lips',0,-.016,.03))
  for(const k of signs){
    const hand=k<0?'right':'left'
    t.hand(hand,earth,rise,p=>t.at('waist',k*.237,-.284-.151*arc(p,earth,rise),.281))
    t.hand(hand,grassAt,leave,()=>t.at(k<0?'footR':'footL',0,.046,.037))
  }
  bend(t,p=>.393*arc(p,earth,rise)+.891*hold(p,16.473,grassAt,wrap,leave),r)
  const grassBand=mount(r.s.live,'A handful of coarse grass',origin,0,m=>{
    for(let j=0;j<14;j++)m.tube(leaf,[[-.159,.011,.018*cos(j)],origin,[.153+.021*sin(j),.089*sin(j),.011*j]],.004)
  })
  limp(r,t,leave,home)
  const shaft=bar(r,t,stop)
  const matches=mount(r.s.live,'Matches loose in the pocket',origin,0,m=>{
    for(let i=-1;i<=1;i++){
      m.rod(ivory,[-.013*i,-.054,0],[.017*i,.067,0],.004)
      m.bead(ebony,[.017*i,.067,0],.007)
    }
  })
  t.hand('left',pocket,18,p=>between(t.at('waist',.164,.089,.124),t.at('chest',.114,.137,.344),ease(p,pocket,find)))
  r.frame(p=>{
    r.s.exposure=.723+.338*ease(p,smoke,dawn)
    grassBand.visible=p>=grassAt&&p<wrap
    carry(grassBand,t)
    if(p>=grassAt&&p<leave){shaft.position.set(-.896,.077,-.461);shaft.rotation.set(half,.127,0)}
    matches.visible=p>=find
    carry(matches,t,'leftHand')
  })
  for(let i=0;i<5;i++){
    const k=i%2?1:-1
    const mor=r.cast('morlock',[k*(3.541+i*.483),-1.629+i*.716],[0,-2.013],'kneel',{variant:i})
    if(i<3){
      const start=run+i*.046
      mor.path([start,'run'],[start+.061,k*(8.471-.119*i),-1.716+i*2.263,'run']).show(night,start+.061)
    }else mor.path([run,'walk'],[dawn,k*3.117,1.761,'kneel'],[anger,'brace'],[leave,'walk'],[home,4.99*k,-.811,'kneel'])
  }
  fire(r,places,(p,i)=>(i?.421:.234)*(1-.91*ease(p,smoke,dawn)))
}

export function wilderness(r:Score,fire:FireMaker) {
  const {s,v}=r
  if(v.beat==='dawn')return breakfast(r)
  const hill=v.venue==='heath',flight=v.beat==='flight'
  const places:P[]=[[-2.278,0,.387]]
  if(hill)radial(29,a=>{
    const x=9.45*sin(a),z=9.45*cos(a)
    places.push([x,s.heightAt(x,z),z])
  })
  else for(let i=-6;i<=6;i++)places.push([i*2.341,0,(v.beat==='kindling'?6.631:-8.716)+.651*cos(i)])
  const pile=mount(s.live,'A tangle of boughs',places[0],0,m=>{
    for(let i=0;i<14;i++){
      const a=i*2.728
      m.rod(i%3?wood:bronze,[.418*sin(a),.066,.416*cos(a)],[.081*cos(a),.411+.201*sin(i),.106*sin(a)],.038,.027)
    }
  })
  if(v.beat==='lost')r.frame(p=>{pile.scale.setScalar(.027+.966*ease(p,7.826,8.698))})
  if(v.beat==='pursuit'||flight)pile.visible=false
  if(v.beat==='embers'||flight)piece(s,'A tree at his back',[-.605,0,-2.249],0,m=>{
    m.turn(wood,origin,[[0,.593],[.527,.392],[3.178,.327],[8.221,.141]],24)
    for(let j=0;j<17;j++)m.rod(ebony,[.426*sin(j),.091,.426*cos(j)],[.222*sin(j),5.174,.222*cos(j)],.018)
  },.877)
  const t=r.cast('traveller',[-.453,-.237],.634)
  const w=hill||flight?undefined:r.cast('weena',[.727,.136],-.761)
  switch(v.beat){
    case 'kindling':lightWood(r,t,w!,fire,places);break
    case 'pursuit':pursuit(r,t,w!,fire,places);break
    case 'lost':lost(r,t,w!,fire,places);break
    case 'embers':embers(r,t,w!,fire,places);break
    case 'flight':blaze(r,t,fire,places);break
    case 'hawthorn':hawthorn(r,t,fire,places);break
    case 'ashes':ashes(r,t,fire,places);break
  }
  s.view(flight?2.608:.146,flight?4.517:3.919,-.118,-.415,1.232)
  r.follow(t,hill?'The light on the hill':'In the shadow of the trees',1.662)
  if(v.turn){
    if(v.beat==='hawthorn')s.point(v.turn,'The scorched hawthorn',0,-2.63,2.04)
    else if(v.beat==='ashes')r.follow(t,'A last discovery',1.297,true)
    else s.point(v.turn,v.beat==='embers'?'Beyond the clearing':v.beat==='kindling'?'The glow among the trees':'Weena’s last camp',-.71,-.071,.924)
  }
}
