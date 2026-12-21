import {chair} from '../../furniture'
import {brass, bronze} from '../../furniture/finishes'
import {put} from '../../world/workshop'
import {A,C,L,M,N,S,arc,door,ease,port,pulse,ramp,type Log,type Sheet} from './log'
import {hold,join,parcel,property,show,track,weapon} from './rigging'
import {fixture,form,iron,oak,steel,zero} from './yard'

function bolts(r:Log,open:(p:number)=>number) {
  const gate=put(r.s.live,form('Sliding cell door',m=>{
    m.block(iron,[0,1.21,0],[.074,2.42,.846],.016)
    for(let i=0;i<4;i++)m.block(steel,[0,.173+i*.694,0],[.098,.074,.84])
    m.rod(brass,[-.1,1.18,.2],[-.1,1.18,.558],.036)
  }),4.591,0,1.063)
  r.block(gate,.151,.85)
  r.frame(p=>gate.position.z=1.063-.913*open(p))
}

function restrain(r:Log,from:number,to:number) {
  r.reach(L,'right',p=>p>=from&&p<to?[.321,.419,-.991]:undefined)
  r.reach(C,'left',p=>p>=from&&p<to?[.261,.482,-.906]:undefined)
}

export const prison={
  blind(r) {
    const [,,shut,,knife,,wall,table,meet,light]=r.script(
      [1,'Shiver under the closing panel',[A,'clutch',port],[C,'pull',port],[L,'brace',port]],
      [2.498,'Feel for the rungs, descend in file',[A,'lower',door,-1.1,-1.08],[C,'pull',door,.06,-.12],[L,'pull',door,1.22,.64]],
      [2.915,'The partition slams behind the prisoners',[C,'brace',door],[L,'warn',door]],
      [5,'Rail at the unseen captors',[L,'warn',door],[C,'offer',L]],
      [7.448,'Draw the bowie knife to fend off another hand',[L,'pull',door],[A,'hush',L]],
      [9.013,'Count five uncertain steps through the dark',[A,'walk',port,-.81,-.451],[C,'walk',0,-.09,.144]],
      [9.106,'Stop a palm against the bolted plates',[A,'pull',port,-.52,-3.134],[C,'lower',A,-.77,.927]],
      [9.284,'Wheel about and bump the wooden table',[A,'brace',[1.4,-2.24],1.16,-1.685]],
      [9.677,'Meet Conseil coming the other way',[A,'offer',C,.341,-.279],[C,'listen',A,-.636,-.358],[L,'listenUp',port]],
      [10.167,'Throw up a hand against the sudden white glare',[A,'shade',[0,1]],[C,'clutch',A],[L,'brace',door]],
      [10.822,'Trace the beam up to the half-globe',[A,'listenUp',[-.68,1.23]]],
      [11,'Ned keeps the knife ready',[L,'pull',door],[A,'lower',L]],
      [14.165,'Count the stools in the deathly quiet',[A,'count',[2,-2]],[C,'point',door]])
    const blade=weapon(r,'knife');show(r,blade,knife);hold(r,blade,L,knife)
    bolts(r,p=>1-ease(p,shut-.103,shut))
    r.reach(A,'right',p=>p>=wall&&p<table?[-.37,1.33,-3.704]:p>=table&&p<meet?[1.31,.795,-2.155]:undefined)
    r.frame(p=>r.part(A,'head').rotation.x-=.327*arc(p,light,11))
  },
  languages(r) {
    const [,mate,chief,,look,tongue,,,,french,english,german,latin,leave]=r.script(
      [15,'Slide the bolts; turn all three towards the opening',[A,'listen',door],[C,'bow',door],[L,'brace',door],[N,'walk',A,3.21,1.221],[M,'walk',A,2.612,.641]],
      [16,'The shorter officer steps clear first',[M,'listen',C,1.74,-.34]],
      [17.24,'The chief surveys the strangers without speaking',[N,'listen',A,.789,-.819],[A,'listen',N,-.692,-.793],[C,'listen',M,-1.624,.418],[L,'lower',N,-.276,.73]],
      [18.364,'Aronnax examines the stranger’s hands and face',[A,'bow',N]],
      [19.417,'Narrow the captain’s gaze to a single point',[N,'listen',L]],
      [20.695,'Exchange words in the language of the ship',[N,'talk',M],[M,'listen',N]],
      [21.422,'The second shakes his head and questions Aronnax',[M,'talk',A],[N,'listen',A]],
      [22,'Answer in French to blank looks',[A,'offer',M],[M,'listen',A]],
      [23,'Conseil prompts a fuller explanation',[C,'point',A]],
      [24.662,'Introduce Conseil and Ned in person',[A,'point',C],[C,'bow',N],[L,'listen',N]],
      [27,'Ned takes over in English',[L,'talk',N,.19,.136],[A,'listen',L],[N,'listen',L]],
      [30,'Conseil offers his German account',[C,'offer',N,-.916,.357],[L,'lower',C],[N,'listen',C]],
      [31.475,'Aronnax tries schoolroom Latin',[A,'talk',N],[C,'listen',A]],
      [31.75,'Break off, confer and retire through the opening',[N,'walk',door],[M,'walk',door]],
      [31.991,'Both officers pass out of earshot',[N,'lower',door,4.31,1.62],[M,'lower',door,5.19,1.51]])
    bolts(r,p=>ease(p,15,15.47))
    r.hide(M,15,15.321);r.hide(N,15,15.474);r.hide(M,31.966);r.hide(N,31.991)
    r.frame(p=>{
      r.part(M,'head').rotation.y+=.33*Math.sin(p*16)*arc(p,21,22)
      r.part(N,'head').rotation.y+=.39*arc(p,mate,chief)-.24*arc(p,look,tongue)
      r.part(A,'head').rotation.y+=.38*arc(p,french,english)-.41*arc(p,german,latin)
      r.part(L,'head').rotation.x-=.2*arc(p,latin,leave)
    })
  },
  rogues(r) {
    r.script(
      [32,'Shut the door in Ned’s face',[L,'brace',door,1.141,.319],[A,'listen',L],[C,'listen',L,-1.43,.43]],
      [33.442,'Tick off the four unanswered languages',[L,'count',A],[A,'hush',L]],
      [35.409,'Threaten starvation with both hands to the stomach',[L,'clutch',A,.414,-.17],[C,'bow',L]],
      [37.443,'Ask both companions for patience',[A,'offer',L],[C,'listen',A]],
      [40.256,'Indicate the supposed country beyond the door',[L,'point',door],[A,'lower',L]],
      [41.585,'Weigh the two strangers’ likely origins',[A,'measure',C],[L,'listen',A]],
      [42.471,'Conseil spreads hands over the lack of a common tongue',[C,'measure',L],[A,'listen',C]])
    bolts(r,p=>1-ease(p,32,32.54))
  },
  monogram(r) {
    const [,enter,coat,lay,,sit,drink,inspect,read,eat,,floor,sleep]=r.script(
      [43,'A sound interrupts the argument at the table',[A,'sit',door],[C,'sit',door],[L,'sit',door],[S,'walk',A,3.91,1.521]],
      [43.199,'The silent steward enters with folded clothes',[S,'offer',A,1.596,.383]],
      [43.546,'Accept the dry layers and pull them close',[A,'sit',1.57],[C,'sit',0],[L,'sit',-1.57]],
      [43.782,'Lay three places in quick succession',[S,'lower',A,.178,.721]],
      [45.548,'Ned distrusts the unfamiliar dishes',[L,'sitTalk',-1.57],[C,'sit',.07]],
      [47.087,'Settle round the bell-metal service',[A,'sit',1.57],[S,'walk',door]],
      [47.479,'Ned tastes the water and lowers it in disgust',[L,'sip'],[S,'bow',door,3.76,1.46]],
      [47.865,'Turn a utensil to read the engraving',[A,'sit',1.57]],
      [48,'Trace the motto above the initial',[A,'read']],
      [50.219,'The three hungry men fall to together',[A,'sip'],[C,'sip'],[L,'sip']],
      [51.73,'Slow down and droop over the empty places',[A,'sit'],[C,'sit'],[L,'sit']],
      [54.054,'Stretch out on opposite sides of the carpet',[L,'sleep',0,1.648,1.47],[C,'sleep',0,-1.673,1.443],[A,'sit']],
      [54.867,'Aronnax at last gives in to sleep',[A,'sleep',0,-2.41,1.17]])
    r.hide(S,43,enter);r.hide(S,drink)
    bolts(r,p=>pulse(p,43,enter,sit,drink))
    const suit=parcel(r,'bundle')
    show(r,suit,enter,lay);hold(r,suit,S,enter,coat);hold(r,suit,A,coat,lay)
    for(const id of [A,C,L] as const)property(r,id,'cup',sit,id===A?sleep:floor)
    r.reach(A,'right',p=>p>=inspect&&p<eat?[-.654,1.026+.086*arc(p,inspect,read),-.394]:undefined)
  },
  breath(r) {
    const [,,air,roll,,wake,rub,rise]=r.script(
      [1,'The professor wakes first on the carpet',[A,'sleep',0,-.436,.563],[C,'sleep',0,-1.673,1.443],[L,'sleep',0,1.648,1.47]],
      [2.467,'Check the cleared table; struggle for breath',[A,'clutch',[2.1,-2.52],-.371,-.317]],
      [4.393,'Lift the chin into the incoming sea breeze',[A,'listenUp',port]],
      [5.165,'Brace against the roll at the surface',[A,'brace',port]],
      [6.642,'Locate the louvres above the door',[A,'point',port,-.446,-1.793]],
      [7.162,'The air wakes both companions',[L,'crouch',A],[C,'kneel',A]],
      [7.649,'Rub eyes and stretch cramped arms',[L,'shade',A],[C,'yearn',A]],
      [7.916,'Spring to their feet',[L,'jump',A,1.133,-.424],[C,'jump',A,-1.38,-.791]],
      [8,'Conseil inquires after his master',[C,'bow',A],[L,'listenUp',port],[A,'listen',C]],
      [10.589,'The sailor catches the salt in the air',[L,'shade',port],[C,'listen',L]],
      [12.41,'Connect the roar off the frigate with the air intake',[L,'measure',A],[A,'point',port]])
    r.cue(A,(p,g,pose)=>{g.rotation.z+=.134*arc(p,roll,6);return pose})
    r.reach(C,'right',p=>p>=rub&&p<rise?[-1.433,1.466,.204]:undefined)
    const leaf=parcel(r,'pages')
    track(r,leaf,[air,1.89,.803,-2.51],[roll,1.849,1.26,-2.299],[wake,1.497,.816,-2.368])
  },
  breakfast(r) {
    r.script(
      [14,'Look for the missing hour in an empty stomach',[L,'clutch',A],[C,'listen',L],[A,'offer',L]],
      [16.48,'Conseil counts a whole day on his fingers',[C,'count',A],[L,'listen',C]],
      [18.673,'Look hopefully towards the passage',[L,'point',door],[A,'lower',L]],
      [20.198,'Round on the servant’s composure',[L,'warn',C,-.116,-.341],[C,'bow',L,1.416,-.624]],
      [21.562,'Stride the length of the empty room',[L,'walk',door]],
      [22.232,'Shout through the unresponsive iron',[L,'warn',door,3.912,1.391],[A,'clutch',L],[C,'listen',L]],
      [23.64,'Ned wheels on his two companions and roars',[L,'argue',A,1.211,.52],[A,'brace',L]])
    bolts(r,()=>0)
  },
  voice(r) {
    const [,lock,enter,dash,fall,holdAt,pry,stop,speak]=r.script(
      [24,'Freeze at the sound of boots on metal',[L,'listen',door],[A,'listenUp',door],[C,'listen',door],[S,'walk',L,4.12,1.437],[N,'listen',L,2.673,.519]],
      [24.581,'The locks turn',[C,'point',door],[A,'lower',L]],
      [24.866,'The steward crosses the threshold',[S,'walk',L,2.11,.539],[L,'brace',S]],
      [25.112,'Land lunges before Aronnax can intercept',[L,'run',S],[A,'run',L]],
      [25.493,'Force the steward down onto the carpet',[S,'sleep',0,.348,.543],[L,'kneel',S,-.276,-.86],[A,'brace',L,-1.253,-.73]],
      [25.687,'Hold him at the collar',[L,'kneel',[.33,-1]],[C,'run',L]],
      [26.208,'Conseil seizes the Canadian’s wrist',[C,'kneel',[.21,-.884],.782,-1.134],[A,'reach',L]],
      [26.752,'A voice arrests the professor mid-stride',[A,'brace',N],[C,'listen',N]],
      [27,'Address Ned in French, then Aronnax',[N,'warn',L,1.714,-.136],[A,'listen',N]])
    bolts(r,p=>ease(p,lock,enter))
    r.hide(S,24,enter);r.hide(N,24,stop)
    restrain(r,holdAt,28)
    r.cue(S,(p,g,pose)=>{
      g.rotation.z+=.36*arc(p,dash,fall)
      return pose
    })
    r.frame(p=>r.part(N,'head').rotation.y+=.337*ease(p,pry,speak+.66))
  },
  stranger(r) {
    const [,rise,exit,lean,verify,,breakOff,anger,smile]=r.script(
      [1,'Nemo takes command of the struggle',[N,'warn',L,1.714,-.136],[A,'brace',N,-1.253,-.73],[S,'sleep',0,.348,.543],[C,'kneel',N,.782,-1.134],[L,'kneel',S,-.276,-.86]],
      [2.079,'Land releases his hold and springs upright',[L,'jump',N],[S,'crouch',N],[C,'listen',N]],
      [2.341,'Dismiss the unsteady steward with one sign',[N,'point',door],[S,'walk',door],[L,'lower',N]],
      [3.171,'Lean folded-armed against the corner of the table',[N,'listen',A,1.261,-1.796],[S,'lower',door,4.89,1.51],[C,'listen',N,.921,.213]],
      [4.671,'Identify each of the three in turn',[N,'talk',A],[L,'listen',N]],
      [5.024,'The professor bows without answering',[A,'bow',N]],
      [7.779,'Break the last tie with humanity',[N,'lower',port],[A,'listen',N]],
      [9.772,'Reproach Land over the harpoon strike',[N,'warn',L,.514,-1.58],[L,'clutch',N]],
      [12.073,'Let the defence of the sea-monster theory draw a half-smile',[N,'listen',A],[A,'lower',N]],
      [15.517,'Claim the right to treat them as enemies',[N,'point',A],[C,'listen',A]],
      [17.571,'Indicate the deck, then the possible descent',[N,'lower',port],[L,'brace',N]],
      [19.211,'Repudiate the laws of society',[N,'warn',A],[A,'brace',N]],
      [21.45,'Withdraw into silence under scrutiny',[N,'bow',port],[A,'listen',N]])
    restrain(r,1,rise);r.hide(S,lean)
    r.cue(S,(p,g,pose)=>{g.rotation.z+=.121*Math.sin(22*p)*arc(p,exit,lean);return pose})
    r.reach(N,'right',p=>p>=lean&&p<breakOff?[1.116,1.36,-1.569]:undefined)
    r.reach(N,'left',p=>p>=lean&&p<breakOff?[.977,1.226,-1.837]:undefined)
    r.frame(p=>r.part(N,'head').rotation.y+=.298*arc(p,verify,5)-.149*arc(p,anger,smile))
  },
  liberty(r) {
    r.script(
      [22,'Wait for the commander to break his silence',[A,'listen',N],[N,'bow',port],[C,'listen',N],[L,'lower',N]],
      [23.661,'Hold up the single condition of freedom',[N,'point',A],[A,'listen',N]],
      [25.337,'Indicate the cabins in which they may be confined',[N,'point',door],[L,'listen',door]],
      [27.046,'Accept, then raise one question',[A,'bow',N],[N,'listen',A]],
      [32.3,'Describe the extent of the permitted promenade',[N,'measure',A],[L,'point',door]],
      [34.457,'Pace off a prisoner’s notion of freedom',[A,'walk',door]],
      [36.26,'Turn back at the thought of family',[A,'clutch',N,-1.413,.682],[C,'listen',A]],
      [38.25,'Land steps forward refusing any pledge',[L,'warn',N,.27,-1.496],[N,'listen',L]],
      [40.379,'Aronnax advances in rising anger',[A,'warn',N,-.59,-.291],[N,'lower',A]],
      [41.817,'Nemo draws his secret back against his chest',[N,'clutch',A]],
      [43.326,'Weigh the two alternatives',[A,'measure',N],[L,'listen',A]],
      [45,'Release both companions from any oath',[A,'offer',C],[C,'bow',A],[N,'listen',A]])
  },
  name(r) {
    const [,,,name,call,order,escort,lead]=r.script(
      [47,'Change the tone and address the naturalist alone',[N,'offer',A],[A,'listen',N],[C,'listen',N],[L,'lower',N],[S,'walk',N,4.2,1.58]],
      [48.469,'Outline the professor’s volumes between both hands',[N,'measure',A],[A,'listenUp',N]],
      [49.421,'Aronnax leans in, caught by the promise of discovery',[A,'offer',N,-.429,-.713]],
      [51.324,'Introduce himself and name the vessel',[N,'bow',A],[L,'listen',N]],
      [52.191,'Call the steward back in',[N,'point',door],[S,'bow',N,2.282,.53]],
      [52.431,'Give the order in the ship’s tongue',[N,'talk',S],[S,'listen',N]],
      [53.672,'Send Ned and Conseil after the steward',[S,'walk',door],[L,'walk',S],[C,'walk',L]],
      [54.679,'Offer to lead Aronnax to breakfast',[N,'offer',A],[S,'lower',door,5.31,1.659],[L,'listen',S,4.62,1.376],[C,'lower',L,3.57,1.243]],
      [55.31,'The two principals start down the passage',[N,'lower',door,1.527,.64],[A,'bow',N,.419,.277]])
    r.hide(S,47,call);r.hide(S,lead);r.hide(L,55.17);r.hide(C,55.614)
    bolts(r,p=>ease(p,name,call))
    r.frame(p=>r.part(N,'head').rotation.y+=.2*arc(p,order,escort))
  },
  banquet(r) {
    r.script(
      [56,'Go through the second door in Nemo’s wake',[N,'walk',A,1.782,1.29],[A,'walk',N,.318,1.411]],
      [57.277,'Take in both sideboards',[A,'shade',[-3,-3],-.816,.685],[N,'listen',A,1.358,.716]],
      [58.624,'Indicate the professor’s chair',[N,'point',A,1.224,.079],[A,'bow',N,-1.184,.165]],
      [59.318,'Taste the unfamiliar sea dishes',[A,'sip',1.57,-.964,-.448],[N,'sit',-1.57,.96,-.481]],
      [60.228,'Nemo watches Aronnax work out the ingredients',[A,'sit'],[N,'sitTalk']],
      [63.22,'Mime drawing the laden nets hand over hand',[N,'sitTalk'],[A,'sit']],
      [65.147,'Pick out the turtle and the successive preserves',[N,'sitTalk'],[A,'sitTalk']],
      [66.13,'Try the last preserve from curiosity',[A,'sip'],[N,'sit']],
      [68.715,'Raise both hands over the reach of the sea',[N,'sitTalk'],[A,'sit']],
      [69.211,'Break off, rise and pace behind the chair',[N,'walk',door,1.534,-.431]],
      [69.586,'Turn back more calmly',[N,'walk',A,1.71,-1.753]],
      [70.363,'Offer the tour',[N,'offer',A,1.716,.244]])
    for(const id of [A,N] as const)property(r,id,'cup',59.25,69)
    r.reach(N,'left',p=>p>=63&&p<66?[.491+.12*Math.sin(18*p),.956,-.292]:undefined)
    r.reach(N,'right',p=>p>=65&&p<66?[.422,.856,-.752+.31*ramp(p,65,66)]:undefined)
  },
  volumes(r) {
    const [,,sit,,shelf,,give,take,light,draw]=r.script(
      [71,'Enter the library through the double door',[N,'walk'],[A,'walk']],
      [72.364,'Admire the mobile desks and ebony shelving',[A,'point',[2.2,2],-.761,-.565],[N,'lower',A,.52,-1.689]],
      [73.194,'Nemo drops onto the leather divan',[N,'sit',.013,.53,-2.725,.196],[A,'measure',N]],
      [76.202,'Double the estimated number of books',[N,'sitTalk'],[A,'listenUp',[-3,-3]]],
      [77.239,'Walk along the multilingual shelves',[A,'point',[-3,-3],-2.383,-2.626]],
      [79.409,'Turn back at the mention of a smoking-room',[A,'listen',N,-.812,-1.61],[N,'sitTalk']],
      [83.271,'Offer a rolled golden leaf',[N,'offer',A,.448,-1.53],[A,'offer',N,-.658,-1.523]],
      [84.044,'Transfer the cigar to Aronnax',[N,'lower',A],[A,'study',N]],
      [84.455,'Touch the tip to the brazier',[A,'lower',[-1.11,-1.99]]],
      [84.683,'Draw the first whiff and inspect the leaf',[A,'hush',N]],
      [86.463,'Nemo reveals its marine source',[N,'point',port],[A,'study',N]])
    join(r,N,A,[-.103,1.294,-1.501],give,take+.046)
    const cigar=put(r.s.live,form('Sea leaf cigar',m=>m.rod(oak,[0,0,-.029],[0,0,.086],.009)),0,0,0)
    show(r,cigar,give);hold(r,cigar,N,give,take);hold(r,cigar,A,take)
    fixture(r.s,form('Small smoking brazier',m=>{
      m.turn(bronze,zero,[[0,.172],[.091,.056],[.881,.029],[.941,.168],[1,.156]])
      m.bead(brass,[0,1,0],[.132,.047,.132])
    }),-1.11,0,-1.99,0,.33,.33)
    const glow=r.s.lightAt(-1.11,1.1,-1.99,0xff7332,0,1.24)
    r.frame(p=>glow.intensity=.33*ease(p,sit,shelf)+1.3*arc(p,light,draw))
    r.reach(A,'right',p=>p>=light&&p<draw?[-1.04,1.057,-1.958]:undefined)
  },
  masters(r) {
    r.script(
      [87,'Nemo opens into the illuminated gallery',[N,'point',door],[A,'walk']],
      [88.489,'Aronnax turns slowly under the cornice',[A,'listenUp',[-4,-1],-.716,.116],[N,'lower',A]],
      [89.171,'Recognise a row of old masters on the left',[A,'point',[-4.6,-1.3],-2.122,-.743]],
      [89.746,'Turn to the bronzes in the opposite corner',[A,'measure',[3.5,-2]],[N,'listen',A,-.614,-1.317]],
      [90.395,'Apologise for the disorder',[N,'bow',A],[A,'listen',N]],
      [93.141,'Point out the scores of the great composers',[A,'point',[0,-2.8],-.847,-1.94],[N,'lower',A,.701,-1.923]],
      [94.593,'Nemo turns his back on the living world',[N,'listen',port]],
      [95.542,'Rest an elbow against the table and forget the guest',[N,'lower',[0,-2.8],.601,-2.187],[A,'listen',N]])
    r.reach(N,'right',p=>p>=95.542?[.331,.964,-2.493]:undefined)
  },
  conch(r) {
    r.script(
      [96,'Leave the reverie undisturbed',[A,'walk',port],[N,'lower',[0,-2.8],.614,-2.187]],
      [97.072,'Study the first copper-fastened case',[A,'lower',[-3.55,-2],-2.579,-1.427]],
      [98.569,'Trace the spread of a fan coral',[A,'measure',[-3.55,-2]]],
      [99.384,'Lean closer to the rare shell',[A,'examine',[0,-2.78],-.596,-2.047]],
      [100.181,'Turn to the separate rows of pearls',[A,'point',[3.5,-2],1.631,-1.294]],
      [101.471,'Try and fail to reckon the value',[A,'count',N]],
      [102.411,'Nemo shows the collecting hand',[N,'offer',A,.479,-1.227],[A,'listen',N]],
      [103.844,'Aronnax points past the shells to instruments',[A,'point',[-3,-3]]],
      [104.61,'Lead him towards his quarters',[N,'point',door],[A,'bow',N]])
    property(r,A,'shell',99.154,102.39)
  },
  neighbours(r) {
    const [,,,through,sit]=r.script(
      [105,'Follow Nemo towards the bow',[N,'walk',door],[A,'walk',N]],
      [105.793,'Survey the guest’s bed and dressing table',[N,'point',[-3,-2],.357,-.446],[A,'shade',[3,-3],-.616,-.516]],
      [106,'Thank the host with a bow',[A,'bow',N]],
      [107.437,'Open the connecting door to the captain’s cabin',[N,'pull',[-4.8,1.5],-4.238,1.483],[A,'listen',N,-3.072,1.561]],
      [108.366,'Contrast the small iron bed with his own',[A,'point',[-12,-2],-6.812,1.339],[N,'listen',A,-8.457,.617]],
      [109,'Offer the chair below the instruments',[N,'point',[-9.61,-.421]],[A,'walk']],
      [110.637,'Sit facing the captain',[A,'sit',1.571,-9.61,-.421],[N,'lower',A,-8.417,-.671]])
    fixture(r.s,chair(),-9.61,0,-.421,1.571,.52,.52)
    r.reach(N,'left',p=>p>=through&&p<sit-.32?[-4.619,1.21,1.719]:undefined)
  },
} satisfies Sheet
