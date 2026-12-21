import { Vector3 } from 'three'
import { brass, ivory, paint, silver } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { ball, group, put } from '../../world/workshop'
import { A, C, E, F, W, arc, door, ease, sea, type Sheet } from './log'
import { cable, hold, join, parcel, property, show, socket, splash, track, weapon } from './rigging'
import { newspaperCompany } from './rooms'
import { launch, steamer } from './ships'
import { form, ink, iron, oak, zero } from './yard'

const B='Baker', J='Journalist', T='Naturalist', K='Carpenter', I='Anderson'
const {PI,sin}=Math

/** I.1–3 · Witnesses before the professor joins the expedition. */
export const atlantic={
  geyser(r) {
    const [,sighting,,bank,blow,fall,cross,signal]=r.script(
      [1,'Pass the first bearings from the watch to Baker',[B,'listen',W],[W,'offer',B]],
      [2.28,'A spindle runs out of the haze; sight along its flank',[W,'point',sea],[B,'shade',sea]],
      [3.37,'Check the reported dimensions against the rail',[B,'measure',sea,-.8,-1.62],[W,'study',B]],
      [4.267,'Baker takes the apparent shoal for a fixed point',[B,'scan',sea],[W,'lower',sea,.48,-1.77]],
      [4.481,'Both columns break the surface together',[B,'brace',sea],[W,'listenUp',sea]],
      [4.779,'Let the mist collapse over the vents',[B,'point',W],[W,'shade',sea]],
      [5.39,'Carry the sighting across the Columbus’s course',[W,'point',[14,-16]],[B,'study',W]],
      [6.353,'The Atlantic pair close and exchange signals',[B,'salute',[-13,-33]],[W,'salute',[17,-34]]],
      [7,'Follow the longer back away past the bows',[B,'shade',[32,-24]],[W,'measure',sea]])
    const reef=r.item('The moving reef'),plume=r.item('Exhalation')
    show(r,reef,sighting)
    track(r,reef,[sighting,-20,-2.8,-28],[bank,1,-2.74,-17],[fall,1,-2.7,-17],
      [cross,20,-2.9,-24],[signal,2,-2.63,-22],[8,36,-2.97,-37])
    r.frame(p=>{
      plume.visible=p>=blow&&p<fall
      plume.position.copy(reef.position)
      plume.scale.setScalar(.014+20*arc(p,blow,fall))
    })
    for(const k of signs) {
      const vessel=put(r.s.live,steamer(),0,0,0)
      show(r,vessel,signal-.27)
      track(r,vessel,[signal-.27,k*34,-1,-36],[7,k*13,-1.3,-32,k*.31],[8,k*10,-1,-42])
    }
  },
  papers(r) {
    const [dispatch,cartoon,,objection,parody]=r.script(
      [8,'Spread the fresh dispatches between the two readers',[J,'study',T],[T,'listen',J]],
      [9.055,'Offer the cartoon to the café',[J,'offer',T,-.51,-.52],[T,'bow',J]],
      [9.44,'Stretch two arms round an imaginary kraken’s prize',[T,'measure',J],[J,'lower',T]],
      [10,'Let the sceptic thrust the argument back',[T,'warn',J,.46,-.61],[J,'brace',T]],
      [11.615,'Flourish the parody; fold over the disputed passage',[J,'salute',T],[T,'clutch',J]],
      [12.22,'Lower the page as the joke turns to a warning',[J,'lower',T,-.86,-.21],[T,'point',J]])
    newspaperCompany(r,dispatch,cartoon,objection,parody)
    r.frame(p=>r.part(J,'Nautilus · Property · paper').rotation.z=.7*sin(3*p)*arc(p,8,12.8))
  },
  moravian(r) {
    const [,hit,,rush,eddy,bearing,keel]=r.script(
      [13,'Check the uncharted quarter in the last dark',[W,'shade',[-11,12]],[E,'listen',W]],
      [13.27,'The submerged ram meets the starboard quarter',[W,'brace',[-9,14]],[E,'crouch',W]],
      [13.55,'Recover footing and turn aft together',[W,'run'],[E,'run']],
      [14.17,'Reach the after rail and bend over it',[W,'lower',[-7,14],-2.01,2.52],[E,'shade',[-7,14],-.88,2.86]],
      [14.389,'Point out the receding whirl, no visible shoal',[W,'point',[-7,20]],[E,'listenUp',[-7,20]]],
      [14.571,'Take the bearing before getting under way',[E,'scan',[-7,20]],[W,'count',E]],
      [14.879,'Indicate the split discovered along the keel',[E,'measure',W],[W,'bow',E]],
      [15.44,'Pass the second report aft',[W,'offer',E],[E,'study',W]])
    const reef=r.item('The moving reef')
    show(r,reef,13,eddy)
    track(r,reef,[13,-12,-3,28,PI/2],[hit,-10,-2.85,13.42,PI/2],[rush,-10,-3.2,22,PI/2])
    splash(r,[-10,-2.6,5],hit,rush,4.71)
    const swirl=group(r.s.live,-7,-2.69,18)
    swirl.add(form('Moravian eddy',m=>{for(let i=1;i<7;i++)m.hoop(ivory,[i*.17,.019*i,0],.61*i,.037)}))
    show(r,swirl,hit,keel)
    r.frame(p=>{swirl.rotation.y=(p-hit)*6;swirl.scale.setScalar(.03+arc(p,hit,bearing)*1.6)})
  },
  scotia(r) {
    const [,lunch,hit,cry,calm,holdAt,leak,halt,inspect,resume]=r.script(
      [16,'Anderson checks the clear run off Cape Clear',[I,'shade',sea],[K,'lower',[-6,1],1.91,-1.71]],
      [17,'Pause over the afternoon service',[I,'study',K],[K,'bow',sea]],
      [17.509,'A sharp point drives in abaft the port paddle',[I,'brace',sea],[K,'run',I]],
      [18.19,'Carpenter bursts on the bridge with the alarm',[K,'warn',I,.52,-.81],[I,'listen',K]],
      [18.266,'Quiet the passengers and count off the partitions',[I,'count',[5,1]],[K,'point',sea]],
      [18.405,'Anderson descends into the hold',[I,'crouch',sea,-1.22,-1.64,-.41],[K,'listen',I]],
      [18.447,'Water surges into number five, short of the boilers',[I,'examine',sea,-1.22,-1.64,-1.71]],
      [18.634,'Signal an immediate stop to the engines',[I,'warn',K,-1.22,-1.64],[K,'salute',I]],
      [18.725,'Send a man below to gauge the breach',[K,'kneel',sea,.18,-1.86,-.62],[I,'lower',K]],
      [18.843,'Restart under reduced steam, paddles awash',[I,'point',[11,-5]],[K,'measure',I,.29,-1.56]])
    const reef=r.item('The moving reef'),stack=r.item('Stack draught')
    show(r,reef,lunch,cry)
    track(r,reef,[lunch,-7,-2.95,-25,-PI/2],[hit,-6,-2.95,-13.3,-PI/2],[cry,-6,-4.3,-32,-PI/2])
    splash(r,[-6,-2.6,-5],hit,calm,4)
    const water=ball(r.s.live,0x679cab,.443,.055,.426,-1.18,.04,-1.74)
    show(r,water,leak,inspect)
    r.frame(p=>{
      water.scale.y=.1+12*arc(p,leak,inspect)
      stack.scale.setScalar(1-.977*ease(p,halt,inspect)+.52*ease(p,resume,19))
    })
    r.hide(I,holdAt+.033,halt-.052)
  },
  triangle(r) {
    const [,rent,edge,thrust,withdraw]=r.script(
      [19,'Follow the engineers down the line of blocks',[E,'walk'],[K,'walk']],
      [19.221,'Find the triangle below the waterline',[E,'point',[0,-7],-.81,-2.97],[K,'shade',[0,-7],.67,-3.04]],
      [19.443,'Check the two equal sheared edges',[K,'measure',[0,-7],.59,-4.36],[E,'study',K,-.58,-4.3]],
      [19.797,'Trace the path of the punch through the plate',[E,'pull',[0,-7]],[K,'point',[0,-7]]],
      [19.878,'Reverse the hand to show how it drew free',[E,'clutch',K],[K,'listen',E]],
      [20.49,'Reckon the unexplained losses at Lloyd’s',[K,'count',E],[E,'bow',K]],
      [21.39,'Turn to the demand coming from the wharf',[E,'warn',[1,8]],[K,'listen',[1,8]]])
    const tear=put(r.s.live,form('Sheared waterline plate',m=>{
      for(const k of signs) {
        m.rod(iron,[k*.983,0,0],[0,1.633,0],.091)
        m.rod(silver,[k*.951,0,.042],[0,1.61,.047],.031)
      }
      for(let i=0;i<40;i++)m.rod(ink,[-.981+i*.024,.04*i,0],[.981-i*.024,.04*i,0],.026)
      m.rod(silver,[-.983,0,.019],[.983,0,.019],.052)
    }),0,1.48,-5.6)
    const mark=r.s.lightAt(0,2.35,-4.67,0xfaa85a,0,4)
    r.frame(p=>{
      mark.intensity=3+14*arc(p,rent,edge)
      tear.position.z=-5.6-.12*arc(p,thrust,withdraw)
    })
  },
  nebraska(r) {
    const [,classify,news,,either]=r.script(
      [1,'Unload the American specimens by the writing table',[A,'sit',C],[C,'offer',A]],
      [1.786,'Sort minerals, plants and skins into separate piles',[A,'write'],[C,'lower',A,.591,-.88]],
      [2.171,'Break off to read both sets of newspapers',[A,'read'],[C,'bow',A]],
      [3.424,'Rule out the moving sandbank and floating hull',[A,'sitTalk',C],[C,'measure',A]],
      [5.279,'Set the rival explanations at opposite hands',[A,'sit',C],[C,'point',[-.24,-.24]]],
      [6.605,'Make the submarine ram advance between the papers',[A,'sitTalk'],[C,'study',A]],
      [7.376,'Cross the war machine off the list',[A,'write'],[C,'lower',A]],
      [8.81,'File the last denial from overseas',[A,'read'],[C,'bow',A,.91,-.22]])
    for(let i=0;i<3;i++) {
      const stone=parcel(r,'stone')
      track(r,stone,[1,-.16,.846,-.42],[classify+i*.04,-.36,.876,-.222-.106*i],[news,-.319,.846,-.212-.125*i])
    }
    const paper=parcel(r,'pages')
    show(r,paper,news,either);hold(r,paper,A,news,either)
  },
  unicorn(r) {
    const [,press,article,deep,whale,tusk,thrust,retreat]=r.script(
      [9,'The Herald asks for the author’s opinion',[J,'offer',A],[A,'lower',J]],
      [9.552,'Crowd him until he opens the notebook',[J,'point',A,.36,-.68],[A,'study',J,-.81,-.51]],
      [10,'Strike through each rejected hypothesis',[A,'count',J],[J,'listen',A]],
      [11.118,'Sound down beyond the reach of the line',[A,'lower',J],[J,'bow',A]],
      [12.81,'Outline the enlarged narwhal for the reporter',[A,'measure',J],[J,'study',A]],
      [14.069,'Give the tusk its full museum length',[A,'offer',J],[J,'measure',A]],
      [15.181,'Drive its point forward against a steamship',[A,'point',J],[J,'brace',A,.91,-.58]],
      [15.783,'Pull back at the saving qualification',[A,'clutch',J],[J,'lower',A]],
      [16,'Close the notebook before they laugh',[A,'bow',J],[J,'offer',A,.56,-.55]])
    newspaperCompany(r,article,deep,thrust,retreat)
    property(r,A,'notebook',press)
    const copy=parcel(r,'pages')
    show(r,copy,article,deep);hold(r,copy,J,article,deep)
    const horn=put(r.s.live,form('Narwhal ivory',m=>{
      m.rod(ivory,zero,[0,0,.884],.057,.001)
      for(let i=0;i<21;i++)m.rod(oak,[.052-i*.0024,0,.038*i],[.027-i*.001,.042-i*.002,.038*i+.015],.005)
    }),0,0,0)
    show(r,horn,whale,retreat)
    hold(r,horn,A,whale,retreat,'leftHand')
    r.reach(A,'left',p=>p>=tusk&&p<retreat?[-.62+.33*arc(p,tusk,thrust),1.24,-.66]:undefined)
  },
  campaign(r) {
    const [,press,arm,wait,report,load]=r.script(
      [17,'Carry the published theory out on the pier',[J,'study',E],[E,'listen',J]],
      [18.169,'Put the insurers’ papers before the engineer',[J,'offer',E,-.48,-.42],[E,'bow',J]],
      [18.583,'Lift hunting gear from the arsenal into position',[E,'pull',sea,.92,-1.361],[J,'point',sea]],
      [18.779,'Idle beside the newly armed but stranded frigate',[E,'lower',J],[J,'shade',sea]],
      [19.38,'Read the fresh intelligence from the North Pacific',[J,'study',E],[E,'salute',J]],
      [19.907,'Replenish the coal before sailing',[E,'scoop',[.82,-1.56]],[J,'offer',E]])
    const iron=weapon(r,'harpoon')
    show(r,iron,press)
    track(r,iron,[press,1.16,2.8,.94],[arm,1.13,1.2,-1.5],[wait,1.06,.1,-2.16,0,PI/2])
    track(r,parcel(r,'stone'),[report,.81,.06,-1.58],[load,.88,.47,-1.39],[20,1.17,.241,-1.74])
  },
  hobson(r) {
    const [,receive,address,cabin,seal]=r.script(
      [20,'Turn at the arrival of the dispatch',[A,'listen',door]],
      [20.62,'Accept the sealed note with the right hand',[A,'offer',door,.41,-.18]],
      [21,'Lift the address into the window light',[A,'study',[-2,-3]]],
      [22.826,'Look up at the offer of a cabin',[A,'listenUp',door]],
      [23.33,'Turn the signature towards the light again',[A,'study',[-1,-3],-.22,-.66]])
    property(r,A,'paper',receive)
    r.frame(p=>r.part(A,'Nautilus · Property · paper').rotation.z=
      .24*arc(p,receive,address)-.38*ease(p,cabin,seal))
  },
  resolve(r) {
    r.script(
      [1,'Read the last line standing still',[A,'study',door]],
      [1.442,'Swing away from the thought of home',[A,'walk']],
      [2.093,'Sway towards the bed in exhaustion',[A,'bow',[-3.1,-2.3],-1.79,-.94]],
      [2.639,'Straighten and accept the commission',[A,'offer',door]],
      [3.77,'Trace the detour to the Pacific',[A,'measure',[-1,-3],-.71,-.642]],
      [4,'Call once towards the threshold',[A,'point',door]],
      [6.166,'Reckon up the years of travelling together',[A,'count',door,.59,-.17]],
      [8.337,'Call again and snatch up travelling things',[A,'scoop',[-.27,-.85]]],
      [9.548,'Check the dangerous impulse with a hand to the heart',[A,'clutch',door]],
      [10,'Give the third call from beside the case',[A,'warn',door]])
    property(r,A,'paper',1,8.3)
    const kit=parcel(r,'bundle')
    track(r,kit,[1,.078,.097,-.594],[8.52,.078,.097,-.594])
    hold(r,kit,A,8.52)
  },
  trunks(r) {
    const [,arrive,order,pack,skins,feed,curve,,danger]=r.script(
      [11,'Conseil enters without haste',[C,'walk',A,-3.17,.93],[A,'point',C]],
      [12.72,'Halt for orders at the left of the case',[C,'bow',A,-.92,-.3],[A,'listen',C]],
      [13.78,'Show how little time is left',[A,'count',C],[C,'listen',A]],
      [15.344,'Fold coats and press down armfuls of linen',[C,'kneel',[0,-.62]],[A,'lower',[0,-.62]]],
      [18.23,'Stop at the list of fossil skins',[C,'examine',A],[A,'point',[-3,-2]]],
      [20.27,'Ask after the living specimen as well',[C,'lower',A],[A,'offer',C]],
      [23.632,'Describe a roundabout road back to Paris',[A,'measure',C],[C,'listen',A]],
      [25.681,'Turn the journey into a passage on the Lincoln',[A,'point',door],[C,'scoop',[0,-.618]]],
      [27.68,'Warn of the danger; Conseil secures the lock',[A,'warn',C],[C,'kneel',[0,-.59]]])
    const goods=parcel(r,'bundle')
    track(r,goods,[pack,-.38,.61,-.34],[skins,0,.59,-.58],[danger,0,.554,-.58])
    show(r,goods,order)
    hold(r,goods,C,order,pack)
    r.reach(C,'right',p=>p>=pack&&p<skins?[-.38+.13*ease(p,pack,skins),.64,-.4]:undefined)
    r.reach(A,'left',p=>p>=feed&&p<curve?[.58,1.31,-.48+.28*arc(p,feed,curve)]:undefined)
    r.reach(C,'left',p=>p>=arrive&&p<order?[-.638,1.02,-.521]:undefined)
  },
  welcome(r) {
    const [,caseAt,poop,hand,shake]=r.script(
      [28,'Settle the keeper’s account before the cab ride',[A,'count',C,2.76,.96],[F,'listen',[6,4]],[C,'kneel',A,3.48,1.59]],
      [28.31,'Bring the luggage aboard with Conseil following',[A,'run',F],[C,'walk',A]],
      [28.607,'The officer turns on the poop to receive them',[A,'walk',F,1.31,-.15],[F,'listen',A,-.57,-.62],[C,'listen',A,1.97,.56]],
      [28.892,'Farragut extends his hand first',[F,'offer',A],[A,'offer',F,.47,-.61]],
      [29.15,'Join palms as he checks Aronnax’s name',[F,'talk',A],[A,'listen',F],[C,'bow',F]],
      [30.58,'Return the greeting and release the grip',[A,'bow',F],[F,'listen',A]],
      [31.58,'Indicate the way aft to the ready cabin',[F,'point',[-4,1]],[A,'listen',F],[C,'lower',F]])
    const caseG=parcel(r,'bundle')
    show(r,caseG,caseAt)
    track(r,caseG,[caseAt,4.94,1.13,2.9],[poop,2.23,.41,.49],[hand,2.15,.087,.37])
    join(r,F,A,[-.038,1.19,-.62],shake,30.58)
  },
  hermit(r) {
    r.script(
      [32,'Bow to the officer and turn through the door',[A,'bow',door],[C,'lower',[0,-.62]]],
      [33.293,'Listen to the high-pressure machinery below',[A,'lower',[0,-1]],[C,'scoop',[0,-.62]]],
      [34.397,'Inspect the bunk and the opening to the gunroom',[A,'point',[-3,-2],-1.37,-.62],[C,'kneel',[0,-.61]]],
      [35,'Turn back to approve the quarters',[A,'offer',C],[C,'listen',A]],
      [36.504,'Conseil cups both hands round his imaginary shell',[C,'measure',A],[A,'bow',C]])
    const kit=parcel(r,'bundle')
    track(r,kit,[33.7,.184,.588,-.594])
    hold(r,kit,C,32,33.7)
  },
  moorings(r) {
    const [,cast,,ask,,go,cheer,flag,pilot,run]=r.script(
      [37,'Aronnax returns to the poop above the pier',[A,'walk',F,-2,1.31],[F,'point',[3,5]],[E,'listen',F,2.53,.77]],
      [38.132,'Cast the last turn free of the bollard',[F,'warn',[4,4]],[A,'shade',sea,-1.41,-1.34]],
      [39.786,'Summon the engineer out of the machinery space',[F,'point',E],[E,'run',F]],
      [40,'Question him at close quarters',[F,'talk',E],[E,'salute',F,.63,-.54]],
      [41,'Report full pressure',[E,'offer',F],[A,'listen',E]],
      [42,'Send the order ahead',[F,'warn',sea],[E,'salute',F]],
      [43.164,'Answer the waves of cheers from the pier',[A,'salute',[1,9]],[E,'point',sea]],
      [43.571,'Dip the American colours three times',[F,'salute',[8,-13]],[A,'shade',sea]],
      [44.066,'A boat returns the pilot to his schooner',[A,'point',[9,-11]],[E,'lower',F]],
      [44.782,'Increase draught beyond Fire Island',[F,'shade',sea],[A,'listenUp',sea]])
    const line=cable(r,'Brooklyn spring',()=>new Vector3(2,1,3.82),()=>new Vector3(3,.15,5.77),.039)
    show(r,line,37,cast)
    const ensign=put(r.s.live,form('Thirty-nine stars',m=>{
      for(let i=0;i<13;i++)m.block(i%2?ivory:paint('satin',0xce3934),[.806,.432-.072*i,0],[1.612,.074,.017])
      m.block(ink,[.368,.216,.011],[.738,.505,.018])
      for(let i=0;i<39;i++)m.bead(ivory,[.042+.055*(i%13),.406-.171*Math.floor(i/13),.03],.013)
      m.rod(brass,zero,[0,.53,0],.016)
    }),10.51,7.1,0)
    const stack=r.item('Stack draught')
    r.frame(p=>{
      ensign.position.y=7.1-(p>=flag&&p<44?3*sin(3*PI*(p-flag)/(44-flag))**2:0)
      stack.scale.setScalar(.22+.44*ease(p,ask,go)+.59*ease(p,pilot,run))
    })
    const boat=put(r.s.live,launch(),0,0,0)
    show(r,boat,cheer)
    track(r,boat,[cheer,-8,-2.31,-12],[pilot,2,-2.31,-6],[run,9,-2.31,-24,1.28])
    const ropeEnd=parcel(r,'stone')
    show(r,ropeEnd,cast,39)
    r.frame(p=>ropeEnd.position.copy(socket(r,F)).lerp(new Vector3(2,.18,3.82),ease(p,cast,39)))
  },
} satisfies Sheet
