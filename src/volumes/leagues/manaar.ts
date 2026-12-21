import { Vector3 } from 'three'
import { ivory } from '../../furniture/finishes'
import { radial, signs } from '../../furniture/workshop'
import { ball, glass, put } from '../../world/workshop'
import { sweeps } from './boats'
import { silt, trawl } from './crespo'
import { animal, clam, spiral } from './life'
import { A,C,D,H,L,M,N,S,arc,door,ease,port,pulse,sea,type Sheet } from './log'
import { instrument,specimen } from './navigation'
import { cable,fog,hold,join,parcel,property,show,socket,splash,track,weapon } from './rigging'
import { launch } from './ships'
import { form,oak,rope,zero } from './yard'

const {sin,cos,PI}=Math
export const manaar={
  questions(r) {
    r.script(
      [1,'Break off the journal over the memory of the burial',[A,'write'],[C,'listen',A]],
      [2,'Turn from the page to Conseil',[A,'sit',1.336],[C,'offer',A]],
      [3.183,'Conseil defends a scholar’s retreat from the world',[C,'measure',A],[A,'sit',1.619]],
      [3.627,'Recall the snatched glass and the wounded man',[A,'sitWeep'],[C,'lower',A]],
      [4.693,'Return to the record of facts',[A,'write'],[C,'bow',A]])
    property(r,A,'pen',3.926)
  },
  polish(r) {
    const [,smoke,,clean,watch,leave]=r.script(
      [5,'The second raises the sextant at noon',[M,'scan',sea],[A,'listen',M]],
      [5.344,'Light a cigar beside him',[A,'hush',M]],
      [5.72,'Try loud French without disturbing the sight',[A,'talk',M],[M,'scan',sea]],
      [6.217,'The strong sailor wipes the concentric lantern lenses',[H,'pull',[9.897,0],9.91,1.344],[A,'walk',H]],
      [6.456,'Inspect the graphite arc through the polished rings',[A,'shade',H,8.77,1.614],[M,'lower',sea]],
      [6.909,'Return below as the panel closes',[A,'lower',port,3.082,-.846],[H,'lower',sea,9.47,1.476]])
    r.hide(H,5,clean-.156)
    const cigar=put(r.s.live,form('Noon cigar',m=>m.rod(oak,zero,[0,0,.121],.011)),...zero)
    show(r,cigar,smoke,watch);hold(r,cigar,A,smoke,watch)
    r.reach(H,'right',p=>p>=clean&&p<leave?[9.897+.164*sin(29*p),1.115+.143*cos(29*p),.847]:undefined)
    r.hide(A,leave+.031)
  },
  boxes(r) {
    const [,birds,open,box,borrow,spines,jet,frog]=r.script(
      [7,'Compare library notes at the transparent opening',[C,'study',A],[A,'lower',C]],
      [8.398,'Turn to the cries of distant long-winged birds',[A,'listenUp',port],[C,'shade',port]],
      [9.288,'Follow unfamiliar fish into the illumination',[A,'point',port,-.633,-2.546],[C,'lower',port,.598,-2.42]],
      [10.312,'Trace the quadrangle of the bony box',[A,'measure',port],[C,'study',A]],
      [11.015,'Aronnax borrows the daily notes',[C,'offer',A],[A,'offer',C]],
      [11.457,'A spiny globe swells before them',[C,'point',port],[A,'study',port]],
      [11.887,'Spot a tubular snout send a drop upwards',[A,'point',port],[C,'shade',port]],
      [12.684,'Recoil from a seafrog’s irregular horns',[A,'brace',port],[C,'lower',A]])
    const boxfish=specimen(r,'box',open,box,borrow,1.323)
    r.frame(p=>boxfish.rotation.x=.32*arc(p,open,borrow))
    const balloon=specimen(r,'box',borrow,spines,jet)
    r.frame(p=>balloon.scale.set(.549,.54+.79*arc(p,borrow,jet),.521+.542*arc(p,borrow,jet)))
    const water=ball(r.s.live,glass(0xd8fffd,.81),.031,.117,.029,0,0,0)
    show(r,water,jet,12)
    track(r,water,[jet,.381,1.471,-5.724],[12,.456,3.456,-5.891])
    specimen(r,'wrasse',12,frog,13,1.827)
    property(r,C,'notebook',birds)
    join(r,C,A,[-.021,1.304,-2.497],borrow-.08,borrow+.131)
    r.frame(p=>{
      const book=r.part(C,'Nautilus · Property · notebook')
      r.part(p>=borrow?A:C,'rightHand').add(book)
    })
  },
  keeling(r) {
    const [,isle,haul,find,,planes]=r.script(
      [13,'Watch the following shoals fall behind',[A,'shade',sea],[H,'lower',sea]],
      [13.518,'Pick out the coral island and its coconut trees',[A,'point',[7,-17]],[H,'pull',sea,.619,-2.75]],
      [13.724,'Bring the net over the side',[H,'brace',port,.531,-1.463]],
      [13.877,'Add a polyp-bearing shell to the captain’s collection',[A,'scoop',port,-.471,-1.4],[H,'lower',A]],
      [14.57,'Turn north-west as the island disappears',[A,'study',H],[H,'shade',sea]],
      [15.219,'Incline with the diving planes and read the lower temperature',[A,'brace',sea],[H,'lower',port]])
    trawl(r,isle,haul,14.23,planes)
    const shell=put(r.s.live,form('Parasitic polyp',m=>{
      spiral(m,zero,.082)
      radial(8,a=>m.bead(ivory,[.047*sin(a),.077,.033*cos(a)],.019))
    }),...zero)
    show(r,shell,find);hold(r,shell,A,find)
  },
  argonauts(r) {
    const [,steamer,joinAt,appear,travel,fold,turn,sink,dark]=r.script(
      [16,'Search the empty surface alone',[A,'shade',sea]],
      [16.604,'Follow a steamer’s masts westward',[A,'point',[-18,-29]]],
      [17.616,'Conseil joins him at the rail',[C,'shade',sea,.656,-1.264],[A,'lower',C]],
      [18.106,'Count a flotilla on the water',[C,'count',sea],[A,'measure',sea]],
      [19.223,'Track the shells moving backwards under paired sails',[A,'point',[9,-11]],[C,'lower',sea]],
      [20.403,'All the little sails fold together',[A,'brace',sea]],
      [20.618,'Turn every shell over',[C,'point',sea]],
      [20.774,'The entire fleet dives out of sight',[A,'lower',sea],[C,'bow',sea]],
      [21.213,'Night leaves only reeds at the hull',[A,'listenUp',sea]])
    r.hide(C,16,joinAt)
    const ship=r.item('The other ship')
    show(r,ship,steamer,17);track(r,ship,[steamer,31,-.462,-41],[17,-33,-.417,-37])
    const fleet=r.item('Argonaut flotilla')
    show(r,fleet,appear,dark)
    r.frame(p=>{
      const dive=ease(p,turn,sink+.111)
      fleet.position.set(-8+11*ease(p,appear,fold),-.833-2.121*dive,-8.7+2.41*ease(p,travel,turn))
      fleet.scale.y=1-.46*ease(p,fold,turn)
      fleet.rotation.z=PI*ease(p,turn,sink)
    })
  },
  milk(r) {
    const [,strike,,away,funeral,white,question,why,,clear]=r.script(
      [22,'Look over the side as sharks come alongside',[C,'lower',sea],[A,'shade',sea],[L,'listenUp',sea]],
      [22.571,'Flinch at a collision below the window',[C,'brace',port],[A,'clutch',port]],
      [22.784,'Ned raises the harpoon at the tiger shark',[L,'pull',sea],[A,'hush',L]],
      [22.927,'Acceleration leaves all the sharks behind',[A,'point',[-11,-18]]],
      [23.466,'Lower heads at the sad procession from the Ganges',[C,'bow',sea],[A,'lower',sea]],
      [24.187,'The white sea appears; check the absent moon',[A,'listenUp',sea],[C,'shade',sea]],
      [25.231,'Conseil rubs his eyes and questions the professor',[C,'study',A],[A,'listen',C]],
      [28.619,'Demonstrate the hairlike scale of a single worm',[A,'count',C],[C,'bow',A]],
      [30.589,'Stretch the arms to suggest their immense reach',[A,'measure',sea],[C,'listenUp',sea]],
      [31.19,'Watch the ordinary water return beneath a lingering glow',[C,'point',[-10,-22]],[A,'shade',sea]])
    const pole=weapon(r,'harpoon')
    show(r,pole,strike,away);hold(r,pole,L,strike,away)
    r.hide(L,away)
    for(const k of signs) {
      const fish=put(r.s.live,animal('shark'),...zero)
      fish.scale.setScalar(4.4+k)
      show(r,fish,22,funeral)
      track(r,fish,[22,k*6,-1.614,-15],[strike,k*1.517,-1.341,-5.493],[away,k*5.11,-1.511,-7.216],[23,-24,-1.701,-12])
    }
    const glow=r.s.lightAt(0,.58,-8,0xaffffa,0,19)
    r.frame(p=>glow.intensity=32*pulse(p,white,question,clear,31.85)+3*arc(p,question,why))
  },
  ceylon(r) {
    const [,arrive,,order,leave,sink]=r.script(
      [1,'Resolve the western mountains into Ceylon on the chart',[A,'shade',port]],
      [2.149,'Both officers come in to check the map',[N,'study',port,.631,-1.464],[M,'lower',N,1.371,-.26],[A,'listen',N]],
      [3.433,'Offer the professor a visit to the fisheries',[N,'offer',A]],
      [5.794,'Indicate the Gulf of Manaar',[N,'point',port],[A,'bow',N]],
      [6.281,'Dispatch the second with the order',[M,'salute',N],[N,'point',door]],
      [6.763,'The depth needle comes to thirty feet',[N,'lower',A],[A,'point',port]],
      [8.113,'Agree to watch a working diver if one is there',[A,'offer',N]])
    r.hide(N,1,arrive);r.hide(M,1,arrive);r.hide(M,leave)
    instrument(r,[1.218,1.492,-3.174],p=>-.966+1.537*ease(p,order,sink))
  },
  casual(r) {
    r.script(
      [9,'Ask the shark question in passing',[N,'lower',A],[A,'listen',N]],
      [10,'Recoil at the unexpected proviso',[A,'brace',N]],
      [12.169,'Nemo waits for an answer',[N,'offer',A],[A,'lower',N]],
      [14.631,'Refer casually to the weapons and turn to leave',[N,'point',door],[A,'clutch',N]],
      [15.281,'Leave Aronnax weighing the invitation alone',[N,'lower',door,4.177,1.372],[A,'lower',port]],
      [17.274,'Wipe the cold sweat from the forehead',[A,'shade',port]],
      [17.672,'Imagine a blade in one hand and a noose in the other',[A,'measure',port]])
    r.hide(N,15.354)
    r.reach(A,'right',p=>p>=17.274&&p<17.552?[.491+.237*ease(p,17.274,17.552),1.659,-1.044]:undefined)
  },
  definition(r) {
    const [,,,sit,ask,dew,,sand,layer]=r.script(
      [18,'Ned and Conseil enter in high spirits',[A,'listen',L],[L,'walk',A,2.719,1.279],[C,'walk',A,1.796,1.262]],
      [21,'Conseil explains the polite invitation',[L,'lower',A,1.13,.601],[C,'offer',A,-.826,.783]],
      [24.357,'Ask for a lesson in pearl fishing',[C,'bow',A],[A,'offer',C]],
      [28.123,'The two take their seats',[L,'sit',-2.209,1.11,.04],[C,'sit',2.29,-1.15,.044]],
      [29,'Ned asks the most basic question',[L,'sitTalk'],[A,'listen',L]],
      [30.235,'Hold up a pearl as if it were a single drop',[A,'study',C],[C,'sitTalk']],
      [32.611,'Compare the iridescent lining of different shells',[A,'measure',L]],
      [36.763,'Pinch a tiny grain between the fingers',[A,'count',C]],
      [36.908,'Build one translucent layer over another',[A,'study',L]])
    const pearl=parcel(r,'pearl')
    show(r,pearl,dew)
    hold(r,pearl,A,dew)
    r.frame(p=>{
      pearl.scale.setScalar(p>=sand?.18+.82*ease(p,sand,layer+.41):1)
      r.part(A,'head').rotation.y+=.28*arc(p,sit,ask)
    })
  },
  slip(r) {
    r.script(
      [38,'Aronnax loses his place while counting the pearls',[A,'count',L],[L,'listen',A],[C,'lower',A]],
      [39,'Ned recoils at the intrusion of sharks',[L,'brace',A]],
      [40.39,'The professor hastily corrects his slip',[A,'hush',L]],
      [42.361,'Demonstrate pincers, washing and opening',[A,'pull',C],[C,'study',A]],
      [44.451,'Sort a sample by shape and colour',[A,'count',L],[L,'bow',A]],
      [45.532,'Conseil presses the question of danger',[C,'offer',A],[A,'clutch',C]],
      [48.649,'Affect Nemo’s careless tone about sharks',[A,'lower',L],[L,'point',A]],
      [53.256,'Ned grasps that this means entering the water',[L,'lower',port]],
      [55.768,'Show the turn and the instant for a thrust',[L,'strike',port],[A,'brace',L]],
      [57,'Put the question directly to Conseil',[A,'offer',C]],
      [60.337,'Conseil aligns himself with his master',[C,'bow',A,.521,-1.611],[L,'listen',C]])
    const pearl=parcel(r,'pearl')
    show(r,pearl,38,45);hold(r,pearl,A,38,45)
  },
  beforeDawn(r) {
    r.script(
      [1,'The steward wakes the doctor before dawn',[S,'lower',A],[A,'kneel',S]],
      [1.718,'Rise and hurry towards the saloon',[A,'run'],[S,'bow',A]],
      [2.216,'Meet the waiting captain',[A,'bow',N,.712,-.503],[N,'listen',A]],
      [5,'Lead towards the staircase',[N,'point',[3,-2]],[A,'listen',N]],
      [8.394,'Aronnax asks about the missing suits',[A,'clutch',N]],
      [9.512,'Indicate that the apparatus is already in the boat',[N,'point',[3,-2],1.633,-1.211],[A,'lower',N]])
    r.hide(N,1,2);r.hide(S,2.072)
  },
  manaar(r) {
    const [,,seat,cast,first,,sun,rise,anchor]=r.script(
      [10,'Come to the boat alongside the delighted companions',[N,'sit'],[A,'sit'],[C,'sit'],[L,'sit']],
      [11.235,'Study the almost invisible western coast',[A,'sit',-2.26]],
      [12.154,'Settle the passengers in the stern',[N,'sit',1.32],[C,'sit',.917]],
      [12.815,'Cast the painter loose and sheer away',[A,'sit',-1.639]],
      [13.159,'Give a long pull and let the boat run',[L,'sit',-.17],[N,'sit',2.23]],
      [14.149,'Hold silence on the way towards land',[C,'sit',1.56]],
      [15.444,'Cut through the last mist at tropical sunrise',[A,'sit',-2.293]],
      [15.912,'Nemo stands and searches the shallows',[N,'shade',sea,-1.272,-1.43]],
      [16.097,'At his sign drop a very short length of chain',[N,'lower',port],[L,'sit',N]],
      [17.332,'Indicate where the fleet will assemble',[N,'point',sea],[A,'sit',N]])
    sweeps(r,[seat,0],[cast,.17],[first,1],[14,3],[sun,7],[rise,8],[anchor,8.25])
    fog(r,[0,.3,-12],15,sun)
    const stone=parcel(r,'stone');stone.scale.setScalar(4)
    track(r,stone,[anchor,-.536,.652,-3.184],[16.331,-.536,-1.37,-4.656])
    show(r,cable(r,'Manaar anchor',()=>new Vector3(-.516,1.047,-3.82),()=>stone.position.clone(),.024),anchor)
    track(r,r.item('Attendant boat'),[cast,1.79,-.11,-8],[sun,11,-.12,-19])
  },
  shallow(r) {
    const [,,,helmets,ask,blade,belt,brandish,seal,land,lead]=r.script(
      [18,'Pull on the heavy rubber and watch the waves',[A,'lower',sea],[N,'clutch',port],[C,'scoop',port],[L,'kneel',port]],
      [19.323,'Test the braces of the air packs',[A,'clutch',N],[C,'clutch',port]],
      [20.389,'Nemo rejects lamps that might attract predators',[N,'point',sea],[A,'listen',N]],
      [21.447,'The two hooded men cannot hear Aronnax',[C,'lower',A],[L,'shade',sea],[A,'offer',C]],
      [23,'Ask for the missing guns',[A,'offer',N],[N,'lower',A]],
      [24.716,'Nemo presents a dagger in place of a gun',[N,'offer',A,.433,-.683],[A,'offer',N,-.596,-.557]],
      [24.834,'Stow the steel at the belt',[A,'lower',N]],
      [25.551,'Ned brandishes his much larger iron',[L,'strike',sea],[C,'listen',L]],
      [26.192,'Fit the last two copper helmets',[N,'shade',port],[A,'clutch',port]],
      [26.518,'Step over the side into shallow water',[N,'walk',sea,.71,-2.963],[A,'walk',sea,-.474,-2.132],[C,'walk',sea,.37,-1.517],[L,'walk',sea,1.63,-1.761]],
      [26.747,'Follow Nemo’s sign down the slope',[N,'point',sea,.813,-4.556,-2.3],[A,'lower',sea,-.416,-4.653,-2.037],[L,'lower',sea,1.92,-4.611,-1.857],[C,'lower',sea,.281,-4.24,-1.524]])
    const knife=weapon(r,'knife')
    show(r,knife,ask);hold(r,knife,N,ask,blade);hold(r,knife,A,blade,belt);hold(r,knife,A,belt,27,'hips',[.171,.066,.116])
    join(r,N,A,[-.054,1.318,-.63],blade-.11,belt)
    const iron=weapon(r,'harpoon')
    show(r,iron,helmets);hold(r,iron,L,helmets)
    r.frame(p=>{if(p>=helmets)iron.rotateX(.563*arc(p,brandish,seal))})
    splash(r,[0,-.69,-4.341],land,lead,.96)
    sweeps(r,[18,0],[27,0])
  },
  oysters(r) {
    const [,fish,,crabs,bank,point,take,raise]=r.script(
      [27,'Step among the tail-finned shoal',[A,'walk'],[C,'walk'],[L,'walk'],[N,'walk']],
      [27.317,'Follow a gold-striped serpent between the boots',[A,'point',port,-.621,-.083],[C,'lower',port,-1.686,.228]],
      [28.457,'Pick through the boulders covered with molluscs',[N,'lower',port,.571,.291],[L,'scoop',port,1.629,-.335]],
      [29.182,'Pass round the triangular crustaceans',[A,'walk'],[L,'walk']],
      [30.286,'Stop over the beds of pearl oysters',[A,'lower',port,-.619,-1.363],[L,'kneel',port,1.27,-1.953]],
      [31.069,'Nemo singles out the immense heap',[N,'point',port,.413,-1.341]],
      [31.349,'Ned fills the side net while they wait',[L,'scoop',port],[A,'listen',N]],
      [31.672,'Reach above the low water on a rise in the bank',[A,'listenUp',port],[N,'point',[-3,-4]]])
    specimen(r,'bonito',27,fish,crabs,.253,-.954,.58)
    const shell=put(r.s.live,form('Bank oyster',m=>clam(m,zero,.107,.122)),...zero)
    track(r,shell,[bank,1.312,.03,-2.481],[take,1.312,.286,-2.481])
    hold(r,shell,L,take,raise);hold(r,shell,L,raise,32,'hips',[-.205,.04,.033])
    r.reach(A,'right',p=>p>=raise?[-.721,1.995,-1.436]:undefined)
    r.reach(N,'left',p=>p>=point&&p<take?[.26,1.186,-1.82]:undefined)
  },
  pearl(r) {
    const [,,stop,close,knife,lift,reveal,reach,refuse,withdraw,snap]=r.script(
      [32,'Enter the dark grotto in single file',[N,'walk'],[A,'walk'],[C,'listenUp',port],[L,'lower',port]],
      [32.316,'Look up at the granite arches',[A,'listenUp',port,.439,-.716],[N,'lower',port,-.561,-.835]],
      [32.573,'Stop at the rim and indicate the tridacna',[N,'point',port],[L,'measure',port]],
      [32.794,'Approach the slightly open valves',[N,'kneel',port,-.41,-1.247],[A,'kneel',port,.468,-1.249]],
      [33.214,'Insert a dagger between the lips',[N,'scoop',port]],
      [33.289,'Lift the fringed mantle with the free hand',[N,'examine',port]],
      [33.38,'Expose the great loose pearl in its folds',[A,'examine',port],[L,'listen',N]],
      [33.593,'Aronnax reaches into the opening',[A,'scoop',port]],
      [33.672,'Intercept his wrist and forbid the touch',[N,'kneel',A],[A,'kneel',N]],
      [33.716,'Pull out the stop',[N,'examine',port]],
      [33.75,'The valves snap shut; leave the pearl to grow',[A,'brace',port],[N,'lower',A]])
    const hinge=r.item('Tridacna hinge'),pearl=r.item('Living pearl')
    const blade=weapon(r,'knife')
    show(r,blade,close,snap);hold(r,blade,N,close,snap)
    const mantle=ball(r.s.live,0xc37c76,.342,.14,.279,0,.393,-2.257)
    r.frame(p=>{
      const raised=pulse(p,lift,reveal,withdraw,snap)
      hinge.rotation.x=-.117*(1-ease(p,withdraw,snap))-.861*pulse(p,knife,lift,withdraw,snap)
      pearl.visible=p>=lift&&p<snap
      pearl.position.y=.224+.276*raised
      mantle.position.z=-2.216-.279*raised
      mantle.position.y=.209+.396*raised
      if(p>=close&&p<snap)blade.rotateX(-.369)
    })
    r.reach(N,'right',p=>p>=knife&&p<withdraw?[-.244,.496,-1.812]:undefined)
    r.reach(A,'right',p=>p>=reach&&p<withdraw?[.146,.688,-1.614]:undefined)
    r.reach(N,'left',p=>p>=lift&&p<reach?[-.112,.585,-1.761]:p>=reach&&p<withdraw?[.113,.689,-1.614]:undefined)
    r.frame(p=>r.part(L,'head').rotation.x+=.22*arc(p,stop,refuse))
  },
  fisher(r) {
    const [,shadow,first,pluck,up,again,startle,sharkAt,dodge,tail,turn,rise,attack,thrust,cling,rock,fall,charge,strike,roll]=r.script(
      [34,'Nemo signals the others to crouch in the cleft',[N,'point',port,.632,-.347],[A,'kneel',port,1.612,.156],[L,'crouch',port,-1.368,.369],[C,'kneel',port,-1.93,-.623]],
      [35.224,'A weighted silhouette descends from a canoe',[D,'lower',0,.174,-3.14,3.09],[A,'brace',D]],
      [36.314,'The diver surfaces and dives again with a stone',[D,'lower',0,.174,-3.14,2.71]],
      [36.716,'Kneel and fill the bag with oysters',[D,'scoop',0,.174,-3.14]],
      [36.878,'Ascend to empty it and haul the sinker after him',[D,'reach',0,.174,-3.14,3.213]],
      [37.462,'Repeat the dive and tug at the byssus',[D,'scoop',0,.174,-3.14]],
      [38.672,'Spring from the bed in terror',[D,'jump',0,.16,-3.12,.583],[N,'listenUp',D]],
      [39.226,'A great shark bears down across the line',[A,'brace',D],[N,'crouch',D]],
      [40.413,'The diver springs aside clear of the fins',[D,'jump',0,-.572,-2.479,.363,0,-.661]],
      [40.827,'The tail clips his chest and lays him flat',[D,'sleep',0,-.711,-1.58]],
      [41.178,'The shark doubles back and rolls over',[N,'brace',D]],
      [41.427,'Nemo rises and advances alone with his knife',[N,'walk',port]],
      [41.853,'Divert the charge from the fisherman',[N,'brace',port,.793,-1.717]],
      [42.688,'Sidestep and bring the dagger into the flank',[N,'pull',port,1.376,-1.213]],
      [43.618,'Hang on by the fin through the clouded water',[N,'pull',port,.791,-1.376,.373]],
      [44.291,'The disturbance rocks Aronnax but he cannot move',[A,'brace',N],[L,'lower',N]],
      [46.249,'Nemo loses his footing under the weight',[N,'sleep',.074,.914,-.472]],
      [46.779,'Land darts out from cover with the iron',[L,'run',N]],
      [46.949,'Put the harpoon between the shark and the captain',[L,'pull',[.45,-1.966],-.117,-.947]],
      [47.873,'A last convulsion throws Conseil down',[C,'prone',sea,-1.733,.383],[L,'brace',N]])
    r.hide(D,34,shadow)
    const boat=put(r.s.live,launch(true),0,5.31,-3.2)
    show(r,boat,shadow)
    const stone=parcel(r,'stone')
    stone.scale.set(3.27,5.161,3.1)
    show(r,stone,shadow)
    hold(r,stone,D,shadow,dodge,'footR',[.094,.064,.07])
    r.frame(p=>{if(p>=dodge){stone.position.set(.211,.183,-3.141);stone.rotation.set(0,0,0)}})
    show(r,cable(r,'Sinker line',()=>new Vector3(.21,4.73,-3.17),()=>stone.position.clone()),shadow)
    show(r,cable(r,'Diver’s cord',()=>socket(r,D,'hips'),()=>stone.position.clone()),shadow)
    const bag=put(r.s.live,form('Oyster net',m=>{
      m.bead(rope,[0,-.135,0],[.147,.204,.106],18,10)
      for(let i=0;i<7;i++)m.hoop(oak,[0,-.036*i,0],.142,.006)
    }),...zero)
    show(r,bag,first,tail);hold(r,bag,D,first,tail,'leftHand')
    r.frame(p=>{
      bag.scale.setScalar(.621+.372*arc(p,pluck,up)+.317*arc(p,again,startle))
      r.pivot(N).rotation.z+=.263*sin(23*p)*arc(p,cling,fall)
      r.pivot(A).rotation.z+=.176*sin(28*p)*arc(p,rock,45)
    })
    const shark=r.item('Nautilus · Creature · shark')
    show(r,shark,sharkAt)
    track(r,shark,[sharkAt,-6.93,4.89,-3.24,0,-.531],[dodge,-.231,1.73,-2.933,0,-.245],
      [tail,1.77,1.159,-2.352],[turn,3.42,1.429,-3.121,PI,0,PI],[rise,1.39,1.167,-3.169,PI,0,PI],
      [attack,.644,1.338,-4.267,-PI/2],[thrust,1.338,1.168,-2.147,.161],
      [cling,.71,1.968,-2.196,.217,.223],[fall,1.043,1.107,-2.093,PI,.211],
      [charge,1.317,.942,-1.874,PI,-.041],[strike,1.211,1.119,-1.927,PI,-.221],[roll,1.63,1.652,-2.12,PI,.17,PI])
    const knife=weapon(r,'knife'),spear=weapon(r,'harpoon')
    show(r,knife,rise);hold(r,knife,N,rise)
    show(r,spear,34);hold(r,spear,L)
    r.frame(p=>{
      spear.rotateX(1.574*pulse(p,charge,strike,roll,48))
      if(p>=thrust&&p<fall)knife.rotateX(1.392+.312*sin(14*p))
      if(p>=strike)shark.rotation.x+=.319*sin(42*p)*arc(p,strike,48)
    })
    const cloud=silt(r,[1,1.18,-2])
    r.frame(p=>cloud.scale.setScalar(.013+1.821*arc(p,thrust,44)+1.35*arc(p,strike,48)))
  },
  gift(r) {
    const [,cut,arms,heel,boat,revive,rub,wake,purse,give,tremble,returnAt]=r.script(
      [48,'Ned frees the captain; Nemo reaches the fallen diver',[N,'kneel',D],[D,'sit'],[L,'brace',N],[A,'lower',D],[C,'kneel',D]],
      [48.491,'Cut the short line to the stone',[N,'scoop',D]],
      [48.643,'Take the diver under both arms',[N,'embrace',D,-.456,-.874],[D,'sit',0,0,-1.034]],
      [48.817,'Kick up together towards the canoe',[N,'jump',D,-.47,-.931,.342],[D,'sit',0,0,-1.034,.294]],
      [49.611,'Set the diver down in the fisherman’s boat',[N,'kneel',D,-.627,-.94],[D,'sit',0,0,-1.02],[L,'lower',N,1.62,.189],[A,'listen',D,-1.617,.371]],
      [50.154,'Begin resuscitation from the left side',[N,'kneel',D]],
      [51.057,'Conseil assists from the right',[C,'kneel',D,.649,-.921]],
      [51.177,'The fisherman opens his eyes on four copper helmets',[D,'sit',-.31],[N,'listen',D],[C,'lower',D]],
      [51.503,'Nemo takes a little bag from his pocket',[N,'lower',D]],
      [51.608,'Put the bag of pearls directly into the fisherman’s hand',[N,'offer',D],[D,'sit',-.421]],
      [51.798,'Withdraw and leave the purse in the trembling grip',[N,'lower',D],[D,'sit',-.288]],
      [52.178,'Nemo signals the return to the anchor',[N,'point',port],[L,'lower',port],[A,'listen',N]])
    const line=cable(r,'Severed cord',()=>socket(r,D,'hips'),()=>new Vector3(.21,.063,-1.488))
    show(r,line,48,cut)
    const knife=weapon(r,'knife')
    show(r,knife,48,arms);hold(r,knife,N,48,arms)
    r.reach(N,'right',p=>p>=arms&&p<boat?[-.143,1.031+.318*arc(p,arms,boat),-.945]:
      p>=revive&&p<wake?[-.124,1.019+.121*sin(33*p),-.846]:undefined)
    r.reach(C,'left',p=>p>=rub&&p<wake?[.134,.933+.132*cos(46*p),-.867]:undefined)
    join(r,N,D,[-.299,1.024,-.81],purse+.053,tremble)
    r.reach(D,'right',p=>p>=tremble?[-.161+.017*sin(54*p),.894,-.746]:undefined)
    r.frame(p=>{
      const bag=r.part(N,'Nautilus · Property · pearl')
      bag.visible=p>=purse
      const hand=r.part(p>=give?D:N,'rightHand')
      if(bag.parent!==hand)hand.add(bag)
      r.part(D,'head').rotation.x+=.38*(1-ease(p,rub,wake))
    })
    splash(r,[0,0,-1.18],heel,boat,1.241)
    track(r,r.item('Attendant boat'),[boat,0,-.17,-7],[returnAt,1,-.14,-7],[53,-7,-.141,-16])
    sweeps(r,[48,0],[53,0])
  },
  thanks(r) {
    const [,,,smile,order,mass,frenzy]=r.script(
      [53,'Unfasten the last heavy helmet',[N,'sit'],[L,'sit'],[C,'sit'],[A,'sit']],
      [55,'Thank the harpooner directly',[N,'sitTalk',L],[L,'sit',N]],
      [56.616,'Ned marks the debt as paid',[L,'sitTalk'],[N,'sit']],
      [57.194,'A strained smile passes over Nemo’s face',[N,'sit',L]],
      [58,'Give the order to return',[N,'sitTalk',1.037]],
      [59.259,'Pass the floating black-tipped shark',[A,'sit',.173],[L,'sit',-2.36]],
      [60.452,'A dozen sharks close around the still body',[N,'sit',2.113],[C,'sit',1.99]])
    sweeps(r,[53,0],[order,0],[mass,4],[frenzy,9],[61,12])
    const dead=put(r.s.live,animal('shark'),...zero)
    dead.scale.setScalar(6.1)
    track(r,dead,[order,18,-.827,-9,0,0,PI],[mass,4,-.794,-8,0,0,PI],[61,-12,-.781,-11,0,0,PI])
    for(let i=0;i<12;i++){
      const a=i*PI/6,fish=put(r.s.live,animal('shark'),...zero)
      fish.scale.setScalar(2.79)
      show(r,fish,frenzy)
      r.frame(p=>{
        const d=11-9*ease(p,frenzy,60.844)
        fish.position.copy(dead.position).add(new Vector3(d*sin(a),-.21,d*cos(a)))
        fish.rotation.y=PI/2+a
      })
    }
    r.frame(p=>r.part(N,'head').rotation.z+=.124*arc(p,smile,58))
  },
  country(r) {
    r.script(
      [61,'Take a quiet look back towards the bank',[A,'shade',sea],[N,'lower',sea]],
      [62.338,'Count courage and charity on separate fingers',[A,'count',N]],
      [63,'Put the observation to the captain',[A,'offer',N],[N,'listen',A]],
      [64.533,'Nemo touches his chest in solidarity with the diver',[N,'clutch',A],[A,'bow',N]])
  },
} satisfies Sheet
