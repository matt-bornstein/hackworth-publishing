import { Vector3 } from 'three'
import { chair } from '../../furniture'
import { actor, coupe, ivory, navy } from '../acting'
import { print } from '../interiors/studio'
import { ball, box, column, metal, put, rod } from '../workshop'
import { runningGear } from './chassis'
import { floor } from './dance'
import { expression, fold, hold, prop } from './props'
import { G, J, N, O, PI, arch, cos, half, mix, sin, type Direction } from './score'
import { board, chassis } from './travel'

const lucille='Lucille', twin='Lucille’s companion', usher='Gatsby’s butler'
const party:Direction=r=>{
  const [music,clean,juice,press,band,bar,flock,grab,dance,hush,deliver,accept,enter,ask,meet,hello,hand,twins,
    escort,sit,whisper,lean,shiver,leave,east,go,up]=r.script(
    [1329,'Open on the dance in progress; a stream of guests turns in from the drive.'],
    [1329.777,'Clear the deck; one man stoops to scrub while another takes up the clippings.'],
    [1342,'Carry fresh fruit from the five slatted cases.'],
    [1342.665,'Press the button and feed an orange to the spinning reamer.'],
    [1358,'Bring up the orchestra; brushes, strings and horn take their places.'],
    [1358.637,'Send the first tray out from the bar.'],
    [1370.402,'The girl in opal weaves her way into the circle.'],
    [1381,'She snatches a glass and downs it.'],
    [1381.285,'Break out onto the canvas alone, hands flying.'],
    [1381.462,'Hold the room for an instant; the drummer changes the rhythm for her.'],
    [1398,'A blue-coated chauffeur crosses with the written invitation.'],
    [1398.219,'Put the note into Nick’s hands.'],
    [1406,'In white flannels, Nick edges into the noisy groups.'],
    [1417,'Ask for the host, then retreat to the cocktail table.'],
    [1424,'Jordan appears at the head of the steps.'],
    [1432,'Nick hurries toward her, calling too loudly.'],
    [1438,'She holds his hand absently while listening for the twins.'],
    [1438.491,'The girls in yellow stop to greet Jordan in unison.'],
    [1450.371,'Descend arm in arm; a tray intercepts them.'],
    [1450.774,'Join the two girls and three Mumbles at the west table.'],
    [1487,'The three women lean into the rumour.'],
    [1491,'All three listeners crane forward; one confirms it.'],
    [1507,'Shiver and turn together, looking for the host.'],
    [1507.356,'Leave the rumour behind and cross between the dancing couples.'],
    [1513,'Take the two empty places beside the undergraduate.'],
    [1525,'Jordan bends past her escort to whisper to Nick.'],
    [1528,'Both rise to hunt for Gatsby; the escort nods them away.'])
  floor(r,[music,clean,23],[bar,hush,11],[1381.653,deliver,12],[enter,up,84])
  const fruit='The juice attendant', waiter='A waiter', opal='The opal dancer', driver='Gatsby’s chauffeur'
  actor(r.s,'lady',0,0,0,'idle',{name:opal,color:'#d6e6ce'})
  actor(r.s,'guest',0,0,0,'walk',{name:driver,color:'#79b9cf'})
  r.move(fruit,[music,'idle',[-16,1.407],0],[clean,'kneel'],[juice,'walk',[-17.636,-1.968]],
    [press,'idle',[-16.011,1.63],0],[1349,'listen'])
  r.reach(fruit,'right',press,1349,[-16.1,1.463,2.218])
  r.reach(fruit,'left',press,1349,[-15.369,1.002,2.282])
  const orange=ball(r.s.live,0xe07d20,.069,.07,.069,0,0,0)
  hold(r,orange,fruit,juice,1349)
  r.frame(p=>{
    r.object('Citrus press spindle').rotation.y=45*r.progress(p,press,1349)
    orange.scale.y=.07-.048*r.ease(p,press,1349)
  })
  r.move('A caterer',[music,'walk',[-13.431,1.68]],[clean,'kneel',[-15.026,.451],fruit],
    [juice,'walk'],[1349,'reach',[-17.154,1.258],fruit],[band,'idle',undefined,waiter])
  r.move(waiter,[music,'walk',[-2,5.227]],[clean,'kneel',[-1.566,1.387],1.85],
    [juice,'walk'],[bar,'walk',[-5.053,1.624]],[flock,'walk',[-3.817,1.168]],
    [grab,'idle',[-1.69,1.053],opal],[hush,'walk'],[enter,'idle',[4.817,1.552],N],
    [hand,'walk'],[escort,'walk',[-2.869,-3.62]],[1450.613,'idle',[-3.683,1.954],J],
    [sit,'walk'],[whisper,'idle',[-4.182,4.236],N],[east,'idle',[4.467,3.649],J])
  const tray=prop(r,'Passing cocktails')
  column(tray,metal(),.263,.016,0,.036,0)
  for(const k of [-1,1]) coupe(tray,.086,.121,.122*k)
  hold(r,tray,waiter,bar)
  r.reach(waiter,'right',bar,r.end+1,()=>r.local(waiter,-.078,1.171,.347))
  r.move(opal,[music,'dance',[.294,-2.688],-.15],[clean,'walk'],[juice,'idle',[3.457,-.364],-half],
    [flock,'walk'],[grab,'drink',[-.781,.929],waiter],[dance,'dance'],[hush,'dance',[.461,-.313],-.8],
    [1381.653,'dance',[.229,-.432],1.927],[1388,'walk'],[deliver,'idle',[4.163,.992],-half])
  r.hide(opal,clean,flock)
  r.cue(opal,(p,g,pose)=>{
    if(p>=dance&&p<1381.653) {
      const u=r.progress(p,dance,1381.653)
      g.rotation.y=-half+u*PI*3
      g.position.y=.024+.14*arch(u)
    }
    return pose
  })
  const cocktail=coupe(r.s.live)
  hold(r,cocktail,opal,grab,dance)
  r.move('The drummer',[music,'piano'],[clean,'sit'],[band,'piano'],[hush,'sit'],[1381.576,'piano'])
  r.move('The harpist',[music,'piano'],[clean,'sit'],[band,'piano'])
  r.move('The cornet soloist',[music,'drink'],[clean,'idle'],[band,'drink'],[hush,'listen'],[1381.653,'drink'])
  r.move(driver,[deliver,'walk',[-5.243,4.899]],[accept,'reach',[-2.146,3.056],N],
    [1398.496,'walk'],[enter,'idle',[-5.413,1.843]])
  r.show(driver,deliver,enter)
  r.move(N,[music,'idle',[-1.197,1.543],-.429],[clean,'walk'],[juice,'idle',[-1.112,3.113],driver],
    [accept,'listen'],[1398.477,'idle',undefined,-.21,0,.142],[enter,'walk'],
    [1406.27,'walk',[1.451,3.056]],[ask,'listen',[3.938,1.563],waiter],[1417.541,'walk'],
    [meet,'drink',[-4.434,1.924],J],[1429,'walk'],[hello,'walk',[-2.061,-4.443]],
    [hand,'listen',[.411,-7.193],J],[escort,'walk'],[1450.578,'walk',[-1.918,-3.523]],
    [1450.659,'walk',[-3.382,2.753]],[sit,'sit',[-5.579,5.117],twin],
    [whisper,'sit',undefined,lucille,0,.077],[shiver,'sit',undefined,half],[leave,'walk',[-5.11,5.044]],
    [1507.855,'walk',[4.737,4.149]],[east,'sit',[5.61,4.145],half],[go,'sit',undefined,2.296],
    [up,'walk',[5.213,4.086]],[1528.96,'idle',[3.839,.914],J])
  hold(r,coupe(r.s.live),N,meet,1429)
  r.move(J,[music,'idle',[.449,1.543],N],[meet,'idle',[.944,-8.732],-.258,.36,-.079],
    [hello,'walk'],[hand,'listen',[1.184,-7.683],N,.0],[twins,'listen',undefined,twin],
    [escort,'walk'],[1450.578,'walk',[-1.338,-3.885]],[1450.659,'walk',[-3.669,2.109]],
    [sit,'sit',[-5.579,3.579],-1.137],[1459,'sit',undefined,lucille],
    [whisper,'sit',undefined,lucille,0,.164],[shiver,'sit',undefined,1.446],
    [leave,'walk',[-5.026,3.584]],[1507.855,'walk',[4.702,3.432]],
    [east,'sit',[5.61,3.408],.943],[go,'sit',undefined,.629,0,.114],
    [up,'walk',[5.14,3.394]],[1528.96,'idle',[3.617,-.167],-2.692])
  r.hide(J,music,meet)
  const invitation=fold(r,'The formal invitation')
  r.join(driver,N,accept,1398.457,[-1.66,1.182,3.061])
  r.frame(p=>{invitation.visible=p>=deliver&&p<enter;r.follow(invitation,p<accept?driver:N)})
  r.join(J,N,hand,escort,[.804,1.128,-7.396])
  r.reach(J,'right',escort,1450.56,()=>r.local(N,.197,1.093,.118))
  for(const [i,id] of [lucille,twin].entries()) {
    r.move(id,[music,'sit'],[1429,'walk',[3.981,-3.883]],[twins,'listen',[1.659+i*.682,-6.467],J],
      [1450,'walk'],[1450.471,'walk',[-2.019-i*.863,-3.13]],[sit,'sit',[-6.27,i?5.126:3.487],i?PI:0],
      [1462,'sit',undefined,i?J:twin],[1468,'sit',undefined,J],[whisper,'sit',undefined,J,0,.183],
      [shiver,'sit',undefined,half],[leave,'sit',undefined,i?PI:0])
    r.frame(p=>{if(p>=shiver&&p<leave)r.part(id,'chest').rotation.z+=.043*sin(r.since(shiver)*.67+i)})
  }
  const men=r.company('Mr. Mumble')
  for(const [i,id] of men.entries()) {
    r.move(id,[music,'sit'],[lean,'sit',undefined,twin,0,.152],[1497,'sit',undefined,lucille,0,i?.119:.201],
      [1502,'sit',undefined,twin,0,.131],[shiver,'sit',undefined,1.442],[leave,'sit',undefined,[-6.41,4.33]])
  }
  r.move('Jordan’s undergraduate escort',[music,'sit'],[east,'sit',undefined,.113],
    [1513.359,'sitTalk',undefined,-.687,0,.109],[go,'sit'],[1528.7,'sit',undefined,J,0,.143])
  r.say([ask,N],[1417.418,waiter],[1417.541],[hello,N],[1435,J],[hand],[1442,lucille,twin],[1444],[1447,twin],
    [1450,J],[1450.138],[1459,J],[1462,twin],[1466],[1468,lucille],[1473,J],[1475,lucille],[1479,twin],
    [1483,N],[1485,twin],[whisper],[1489,twin],[lean],[1494,lucille],[1497],[1499,men[0]],[1502,twin],[shiver],
    [go,J],[up],[1528.071,J],[1528.7])
  r.s.follow(juice,'The citrus press',r.object(fruit))
  r.s.follow(flock,opal,r.object(opal))
  r.s.follow(deliver,driver,r.object(driver))
  r.s.follow(up,J,r.object(J))
}

const library:Direction=r=>{
  const [search,enter,wheel,ask,wave,nod,dash,pull,show,take,snatch,replace,askWho,reply]=r.script(
    [1532,'Search opposite sides of the bar for the missing host.'],
    [1532.458,'Try the heavy door together and come in beside the table.'],
    [1538.62,'Owl Eyes wheels on the edge of the table and inspects Jordan.'],
    [1543,'Bend forward and demand a verdict.'],
    [1547,'Sweep the right arm toward the shelves.'],
    [1554,'Nod vigorously, then lean off the table to demonstrate.'],
    [1560,'Dash around Nick to the left bookcase.'],
    [1560.462,'Pull down the first volume and hurry back.'],
    [1563,'Present it, open to the uncut leaves.'],
    [1563.458,'Nick takes its weight with both hands.'],
    [1568,'Snatch it back, dodging Nick’s fingers.'],
    [1568.432,'Slide it into the gap and steady the next book.'],
    [1572,'Turn on Jordan again with the question of who brought her.'],
    [1587,'Nick cuts off the second demonstration.'])
  r.move(O,[search,'sit',[.18,-.884],-1.046,.312],[wheel,'sit',undefined,.894,.312,.123],
    [ask,'sit',undefined,.713,.312,.148],[wave,'sit',undefined,-1.148,.312],
    [nod,'sit',undefined,-.794,.312,.136],[1556.839,'idle',[-.113,-.539],-half,0],
    [dash,'run'],[1560.238,'run',[-1.354,.493]],[pull,'reach',[-4.698,-.816],-half],
    [1560.563,'run'],[show,'listen',[-2.384,-.484],N],[take,'listen',undefined,N],
    [snatch,'pull'],[1568.174,'run'],[replace,'reach',[-4.69,-.818],-half],
    [1568.76,'walk'],[askWho,'listen',[-2.359,-.413],J],[1577,'talk'],[1582,'listen'],[1584,'talk'],[reply,'idle',undefined,N])
  r.move(N,[search,'walk',[-2.248,1.873]],[enter,'walk',[-2.544,.791]],[1538,'listen',[-1.59,-.429],O],
    [wave,'idle',undefined,[-5.2,-.819]],[dash,'walk'],[pull,'listen',[-1.344,-.272],O],
    [take,'idle',undefined,O,0,.081],[snatch,'brace'],[replace,'listen',undefined,O],[reply,'listen',undefined,O])
  r.move(J,[search,'walk',[2.801,1.507]],[enter,'walk',[1.668,.711]],[wheel,'listen',[1.417,-.156],O],
    [wave,'listen',undefined,[-5.224,-.813]],[dash,'walk'],[show,'listen',[-.776,.573],O],
    [1575,'listen',undefined,O,0,-.035])
  const book=prop(r,'Stoddard · volume one')
  box(book,0x833528,.172,.252,.046,0,0,0)
  box(book,0xf7e4bc,.163,.242,.047,.008,0,0)
  for(const k of [-1,1])box(book,metal(),.167,.004,.054,0,.089*k,0)
  const fly=fold(r,'Uncut frontispiece',print.lectures)
  book.add(fly);fly.position.z=.025
  const rest=new Vector3(-5.172,1.414,-.784)
  r.reach(O,'right',pull,1560.58,()=>rest.toArray())
  r.join(N,O,1563.298,take,[-1.849,1.218,-.288])
  r.join(N,O,snatch,1568.103,[-1.85,1.184,-.307])
  r.reach(O,'right',replace,1568.72,()=>rest.toArray())
  r.frame(p=>{
    if(p<pull||p>=replace) {
      book.position.copy(rest);book.rotation.set(0,half,0)
    } else r.follow(book,p>=take&&p<snatch?N:O)
  })
  r.say([ask,O],[1545,J],[wave],[1549,O],[1552,J],[nod],[1556,O],[dash],[show,O],[snatch],
    [askWho,O],[1575],[1577,O],[1582,J],[1584,O],[reply,N])
  r.s.follow(dash,O,r.object(O))
  r.s.follow(show,'The uncut volume',book,.287)
  r.s.follow(askWho,O,r.object(O))
}

const meeting:Direction=r=>{
  const laugh='The laughing guest', leader='The orchestra leader', tenor='A tenor'
  const [leave,dance,solo,twins,sit,laughs,drink,smile,army,turn,wave,identity,shock,beam,stop,call,bow,away,
    ask,doubt,drum,speech,steps,swoon,approach,summon,stand]=r.script(
    [1589,'Shake hands with Owl Eyes and leave him at the steps.'],
    [1591,'Cross beside the couples shuffling backward on the canvas.'],
    [1591.417,'A tenor takes centre stage, followed by the contralto.'],
    [1591.661,'The two stage sisters match each other’s little comic steps.'],
    [1606,'Take the free chairs beside the stranger and his laughing companion.'],
    [1606.319,'Fold over the table in an uncontrollable fit of laughter.'],
    [1606.606,'Nick takes a second deep pull from the broad champagne bowl.'],
    [1613,'The stranger looks directly at Nick and smiles.'],
    [1615,'Compare service in France, then sketch the hydroplane’s route.'],
    [1633,'Jordan interrupts their exchange with a smile.'],
    [1638.456,'Nick waves toward his imaginary hedge.'],
    [1645,'Gatsby breaks the pause by naming himself.'],
    [1647,'Nick jerks back, then folds forward in apology.'],
    [1651,'The broad smile narrows to include only Nick.'],
    [1651.663,'The smile disappears.'],
    [1665,'The butler hurries in with the Chicago call.'],
    [1665.69,'Rise beside the chair and bow to all three guests.'],
    [1673,'Gatsby and the butler disappear; Nick turns straight to Jordan.'],
    [1677,'Press Jordan on her host’s origins.'],
    [1689,'She shakes her head at the Oxford story.'],
    [1707,'One blow on the drum cuts them off.'],
    [1710,'The bandleader steps forward for his announcement.'],
    [1720,'Gatsby reappears high on the marble, alone above the dance.'],
    [1720.689,'A girl swoons backwards into waiting arms.'],
    [1735,'The butler returns, asking permission to interrupt.'],
    [1739,'Present Gatsby’s summons to Jordan.'],
    [1746,'Rise slowly, glance at Nick and follow the servant uphill.'])
  actor(r.s,'wolfshiem',1.04,-6.996,0,'idle',{name:O})
  actor(r.s,'guest',-.75,-5.512,0,'idle',{name:leader,color:navy})
  actor(r.s,'guest',-1.97,-5.126,0,'idle',{name:tenor,color:ivory})
  r.move(O,[leave,'reach',[1.214,-7.48],N],[1589.63,'walk'],[dance,'idle',[1.326,-8.994],0,.36])
  r.hide(O,dance)
  r.move(N,[leave,'listen',[1.19,-6.509],O],[1589.634,'walk'],[dance,'walk',[1.354,-4.711]],
    [solo,'walk',[-1.33,-3.182]],[twins,'idle',[-1.443,-1.032],twin],[sit,'sit',[-.832,.116],1.71],
    [drink,'sit'],[smile,'sit',undefined,2.054],[turn,'sit',undefined,1.544],
    [wave,'sit',undefined,.98],[identity,'sit',undefined,2.059],[shock,'sit',undefined,2.118,0,-.158],
    [1647.659,'sit',undefined,2.157,0,.133],[beam,'sit',undefined,2.131],[call,'sit',undefined,1.936],
    [away,'sit',undefined,1.36],[ask,'sit',undefined,1.54,0,.098],[doubt,'sit',undefined,1.512],
    [drum,'sit',undefined,2.678],[steps,'sit',undefined,2.841],[approach,'sit',undefined,1.784],
    [stand,'sit',undefined,1.457])
  r.join(O,N,leave,1589.547,[1.196,1.174,-6.997])
  r.move(G,[leave,'sit',[.183,-.819],-.22],[smile,'sit',undefined,-.769],[army,'sit'],
    [1627,'sit',undefined,-.264],[wave,'sit',undefined,-.794],[identity,'sit',undefined,-.754,0,.066],
    [beam,'sit',undefined,-.038],[1651.306,'sit',undefined,-.814],[stop,'sit',undefined,-.786],
    [call,'sit',undefined,1.71],[bow,'idle',[.695,-.768],N,0,.198],
    [1670,'walk',[.857,-1.388]],[away,'idle',[1.137,-6.171]],
    [steps,'idle',[1.132,-8.946],-.741,.36],[1720.418,'idle',undefined,.533],[approach,'idle',undefined,-.129])
  r.hide(G,away,steps)
  r.move(J,[leave,'listen',[.424,-7.139],O],[dance,'walk'],[solo,'walk',[1.381,-3.142]],
    [twins,'idle',[1.26,-1.177],lucille],[sit,'sit',[.791,.279],-1.91],[turn,'sit',undefined,-1.619],
    [wave,'sit',undefined,-2.18],[away,'sit',undefined,-1.688],[doubt,'sit',undefined,-1.812],
    [drum,'sit',undefined,-2.766],[approach,'sit',undefined,1.928],[summon,'sit',undefined,1.681],
    [1744,'sit',undefined,1.834],[stand,'walk',[1.471,.218],N],[1746.132,'walk',[1.566,-.517]],
    [1746.687,'walk',[1.487,-4.972]],[1746.986,'idle',[1.12,-8.815],G,.24])
  r.move(laugh,[leave,'sit'],[laughs,'sitTalk',undefined,-2.996,0,.194,-.147],
    [drink,'sit'],[shock,'sitTalk',undefined,N,0,.099],[beam,'sit'],[drum,'sit',undefined,PI])
  r.move(usher,[1651.919,'run',[1.422,-4.477]],[call,'listen',[1.146,-1.517],G],
    [bow,'walk'],[away,'idle',[1.364,-7.917]],[1720.879,'walk',[1.325,-7.614]],
    [approach,'idle',[1.739,-.517],J],[summon,'listen'],[stand,'walk',[1.341,-.811]],
    [1746.132,'walk',[1.355,-1.593]],[1746.687,'walk',[1.311,-6.021]],[1746.986,'idle',[.112,-8.842],J,.36])
  r.show(usher,1651.919);r.hide(usher,away,1720.879)
  r.move(tenor,[dance,'walk'],[solo,'talk',[-1.694,-3.673],.28],[1591.471,'walk'],[twins,'idle',[-2.392,-5.049]])
  r.move('The vocalist',[dance,'idle'],[solo,'walk'],[1591.471,'talk',[1.611,-4.024],-.31],
    [twins,'walk'],[sit,'idle',[2.592,-6.846]])
  for(const [i,id] of [lucille,twin].entries()) {
    r.move(id,[leave,'walk',[-5.259,3.231+i*.71]],[1591.61,'idle',[-.472+i,-2.89],0],
      [twins,'dance'],[1591.768,'walk'],[sit,'sit',[-6.27,i?5.126:3.487],i?PI:0])
    r.cue(id,(p,g,pose)=>{
      if(p>=twins&&p<1591.768)g.position.y=.16*Math.abs(sin(r.progress(p,twins,1591.768)*PI*3))
      return pose
    })
  }
  r.move(leader,[leave,'idle',[-1.226,-5.133],-2.634],[drum,'walk'],[speech,'listen',[-.587,-4.472],0],
    [1717,'talk'],[steps,'reach',undefined,PI])
  r.reach(leader,'right',steps,1720.568,p=>r.local(leader,-.248,1.326+.321*cos(p*218),.435))
  r.reach('The drummer','right',drum,speech,p=>[-3.619,.869+.273*(1-r.arc(p,drum,speech)),-6.57])
  floor(r,[dance,sit,12],[sit,smile,4],[army,drum,36],[steps,1720.568,18],[swoon,stand,7])
  const [pair]=r.company('Partners on the canvas')
  r.frame(p=>{
    const woman=r.object(pair).children[2]
    woman.rotation.x=-.717*r.arc(p,swoon,1720.812)
    r.object(pair).children[1].rotation.x=.256*r.arc(p,swoon,1720.812)
  })
  r.reach(N,'right',wave,1643,[-1.188,1.258,-.284])
  const glass=coupe(r.s.live)
  glass.scale.setScalar(1.56);hold(r,glass,N,drink,smile)
  r.reach(N,'right',drink,smile,p=>r.local(N,-.098,.886+.194*r.arc(p,drink,smile),.24))
  expression(r,G,'smile',p=>p>=beam&&p<stop?.41+.312*r.arc(p,beam,stop):p>=stop&&p<call?0:undefined)
  expression(r,J,'brow',p=>p>=1742&&p<1746.34?.662:undefined)
  r.say([army,G],[1618,N],[1620,G],[1623,N],[1623.348,G],[1629,N],[1631,G],[1633],[1636,J],[1638,N],
    [1643],[identity,G],[shock,N],[1649,G],[beam],[call,usher],[bow],[1670,G],[away],[ask,N],[1679,J],[1681,N],
    [1683,J],[1686],[doubt,J],[1691,N],[1693,J],[1695],[1703,J],[drum],[speech,leader],[steps],
    [approach,usher],[1737],[summon,usher],[1742,J],[1744,usher],[stand])
}

const singing:Direction=r=>{
  const star='The singer', pupil='Jordan’s undergraduate', actress='The young actress'
  const wife='The indignant wife', husband='A husband from East Egg'
  const [alone,dodge,song,sobs,ink,hands,drop,sleep,explain,flirt,attack,dispute,struggle,kick,
    emerge,shake,yawn,leave,join,touch,phone,end]=r.script(
    [1752,'Nick pauses outside the noisy room.'],
    [1752.513,'Side-step the undergraduate and his two companions.'],
    [1758,'The girl in yellow plays behind the tall singer.'],
    [1758.39,'Break the song for a sob; try to pick up the melody again.'],
    [1758.627,'Black tracks run from the beaded lashes.'],
    [1758.894,'Throw both hands up at the joke.'],
    [1758.936,'Sink into the waiting chair.'],
    [1758.974,'Head falls to one side and eyes close for the night.'],
    [1772,'A chorus girl slips beside Nick to explain.'],
    [1775.363,'The married man sidles up to the actress.'],
    [1775.684,'His wife rushes in to hiss in his ear.'],
    [1784,'Two more couples confront one another in the hall.'],
    [1800,'Both men grasp their protesting wives.'],
    [1800.694,'Lift them clear of the floor and carry them kicking outside.'],
    [1804,'Jordan and Gatsby emerge side by side from the library.'],
    [1809,'Jordan holds back long enough to shake hands with Nick.'],
    [1817.331,'Hide a yawn behind a hand.'],
    [1817.653,'Hurry back to the waiting party with a jaunty wave.'],
    [1824,'Join the last little knot around Gatsby.'],
    [1829.318,'Gatsby brushes Nick’s shoulder reassuringly.'],
    [1835,'The butler materializes behind him with the Philadelphia call.'],
    [1843,'Hold back the departure for one last smile.'])
  floor(r,[alone,hands,13],[explain,dispute,5])
  const seat=put(r.s.live,chair(),-.798,0,-.881,.325)
  r.block(seat,.501,.503)
  r.move(star,[alone,'idle',[-.477,-.14],.378],[song,'talk'],[sobs,'weep',undefined,.274,0,.136],
    [1758.507,'talk'],[ink,'weep'],[hands,'brace',[-.677,-.508],.359],
    [drop,'sit',[-.798,-.881],.325],[sleep,'sit',undefined,.291,0,.241,-.171])
  r.move('At the piano',[alone,'piano'],[hands,'sit',undefined,star],[sleep,'sit'])
  expression(r,star,'blink',p=>p>=sleep?1:undefined)
  r.frame(p=>{
    if(p>=sleep)r.part(star,'head').rotation.z=.249*r.ease(p,sleep,1758.996)
  })
  for(const k of [-1,1]){
    const mark=prop(r,'A trail of mascara')
    ball(mark,0x241d27,.0029,.021,.002,0,-.019,0)
    r.frame(p=>{
      r.follow(mark,star,k<0?'eyeR':'eyeL')
      mark.translateY(-.009);mark.translateZ(.014)
      mark.visible=p>=ink
      mark.scale.y=.11+.89*r.ease(p,ink,hands)
    })
  }
  r.move(N,[alone,'idle',[-1.126,4.492],star],[dodge,'walk'],[song,'idle',[-1.312,1.721],star],
    [explain,'listen',undefined,'A chorus girl in gold'],[attack,'idle',undefined,wife],
    [dispute,'walk'],[1791,'idle',[-.772,3.794],.124],[kick,'walk'],
    [emerge,'listen',[-.216,2.665],J],[shake,'listen',[.611,2.236],J],[leave,'listen'],
    [join,'walk'],[1824.525,'listen',[2.161,1.917],G],[touch,'idle',[2.419,2.031],G],
    [phone,'listen',undefined,usher],[end,'walk'],[1843.688,'idle',[1.413,3.62],G])
  r.move(pupil,[alone,'listen'],[dodge,'reach',[-2.023,4.431],N],[song,'listen',undefined,'Another chorus girl'],
    [shake,'talk',[-.967,5.421],J],[leave,'walk'],[join,'idle',[-.159,6.728]])
  r.move('A chorus girl in gold',[alone,'listen'],[song,'walk'],[sleep,'idle',[-2.174,1.876],N],
    [explain,'listen'],[flirt,'idle',undefined,actress])
  r.move(husband,[alone,'listen'],[flirt,'talk',[-3.876,1.326],actress],[attack,'listen',undefined,wife],[dispute,'idle'])
  r.move(wife,[alone,'idle'],[flirt,'listen',undefined,husband],[attack,'run'],[1775.919,'argue',[-3.731,.753],husband,0,.134],[dispute,'idle'])
  r.move(actress,[alone,'listen'],[flirt,'listen',undefined,husband],[attack,'walk'],[dispute,'idle',[-4.791,2.731],wife])
  const wives:string[]=[],men:string[]=[]
  for(const [i,k] of [-1,1].entries()){
    const first=i?'second':'first', man=`The ${first} departing husband`, partner=`The ${first} departing wife`
    wives.push(partner);men.push(man)
    actor(r.s,'guest',k*1.631,4.914,0,'listen',{name:man,color:i?'#645455':navy})
    actor(r.s,'lady',k*.771,4.779,0,'listen',{name:partner,color:i?'#cb8e6e':'#846a9e'})
    r.move(man,[dispute,'listen',undefined,partner],[struggle,'embrace',[k*.816,4.522],0],
      [kick,'walk'],[1800.987,'idle',[k*.647,6.824],0])
    r.move(partner,[dispute,'listen',undefined,-k*half],[1797,'argue',undefined,man],
      [struggle,'brace',[k*.816,4.924],PI],[kick,'sit',[k*.816,4.974],PI,.618,-.131],
      [1800.987,'sit',[k*.647,7.206],PI,.624,-.189])
    r.hide(man,1804);r.hide(partner,1804)
    for(const h of [-1,1]) r.reach(man,h<0?'right':'left',kick,1804,()=>r.local(partner,-h*.165,.716,.017))
    r.frame(p=>{
      if(p>=kick&&p<1804)for(const [j,side] of ['L','R'].entries())
        r.part(partner,'calf'+side).rotation.x+=.549*sin(r.since(kick)*.416+j*PI)
    })
  }
  r.move(G,[emerge,'walk',[5.299,-.94]],[1804.409,'walk',[4.613,.768]],
    [1804.83,'idle',[3.317,2.276],J],[shake,'listen',undefined,'A guest taking leave'],
    [join,'listen',undefined,N],[touch,'listen',[3.122,2.247],N],[phone,'listen',undefined,usher],
    [1839,'listen',undefined,N],[end,'idle',undefined,N])
  r.move(J,[emerge,'walk',[4.878,-.822]],[1804.596,'walk',[3.883,.862]],
    [shake,'listen',[1.507,2.387],N],[yawn,'idle',undefined,N,0,-.081],
    [leave,'walk'],[1817.859,'reach',[.526,4.677],N],[join,'idle',[.311,6.394],pupil])
  r.show(G,emerge);r.show(J,emerge,join)
  r.join(J,N,1809.526,1812.201,[1.068,1.111,2.311])
  r.reach(J,'right',yawn,1817.527,()=>r.local(J,-.022,1.442,.174))
  r.reach(G,'right',touch,1829.69,()=>r.local(N,.113,1.418,.072))
  r.move(usher,[alone,'idle',[4.53,4.017],G],[1829.721,'walk'],[phone,'listen',[3.673,2.912],G],
    [1839,'walk'],[end,'idle',[4.758,-.166],PI])
  expression(r,G,'smile',p=>p>=end?.593:undefined)
  r.say([dodge,pupil],[song,star],[sobs],[1758.507,star],[ink],[explain,'A chorus girl in gold'],[flirt,husband],
    [1775.919,wife],[dispute],[1789,wives[0]],[1791,wives[1]],[1793,wives[0]],[1795,wives[1]],[1797,men[1]],
    [struggle],[1804.428,G],[1804.83],[1812,J],[1815,N],[1817,J],[join],[1824.525,N],[1829,G],[phone],
    [1837,usher],[1839,G],[1841,N],[end,G])
}

const ditch:Direction=r=>{
  const driver='The driver'
  const [steps,light,swerve,hit,roll,look,ask,shrug,deny,hush,admit,open,back,foot,sway,point,sky,
    straighten,reverse,leave,turn,wave]=r.script(
    [1847,'Nick descends toward the horns; flash back to the last yards of the coupé’s run.'],
    [1847.113,'The waiting headlights pick out the boundary wall.'],
    [1847.247,'Swerve off the drive.'],
    [1847.479,'The projecting corner strikes the right front wheel.'],
    [1847.582,'Lose the wheel; let it roll free as the chassis drops to one side.'],
    [1858.497,'Owl Eyes gets clear and looks from the car to the tyre to the men.'],
    [1868,'A chauffeur demands an explanation.'],
    [1870,'Owl Eyes shrugs up both shoulders.'],
    [1882,'Throw up both palms: he was not even trying.'],
    [1885,'Hold the ring of chauffeurs still.'],
    [1891,'Indicate a second man still inside.'],
    [1894,'The door swings out slowly on its front hinge.'],
    [1894.306,'The onlookers recoil and leave a gap.'],
    [1894.602,'A tentative shoe probes for the ground.'],
    [1901,'The driver straightens unsteadily in the glare.'],
    [1909,'Six men point to the same loose wheel.'],
    [1909.509,'The driver tilts his head almost straight up.'],
    [1919,'Fill the chest and square the shoulders.'],
    [1928,'Thumb over one shoulder: try reversing it.'],
    [1936,'Nick cuts across the lawn to escape the horns.'],
    [1936.213,'Look back just once.'],
    [1936.858,'Gatsby lifts his hand, alone in the porch light.'])
  const car=r.object('The wrecked coupé')
  const [wheel,...rest]=runningGear(car,'coupe',true)
  const door=rest.pop()!
  r.s.live.attach(wheel)
  wheel.name='Sheared wheel'
  r.block(wheel,.824,.84);r.block(car,1.896,4.883)
  r.path(car,[steps,-4.524,-2.81,0,1.159],[swerve,-2.647,-1.719,0,1.122],
    [hit,-.85,-.38,0,.86],[roll,-.57,-.58,-.13,1.237,.066,.163],
    [1847.697,-.481,-.591,-.14,1.281,.073,.152])
  // The foremost tread block lands on the third course at (.193, .421, 1.521).
  const wall=prop(r,'The projecting corner',-.014,0,1.726)
  box(wall,0x948575,.689,.058,.427,0,.029,0)
  for(let j=0;j<5;j++) {
    for(let i=0;i<3;i++){
      const x=.214-.196*i-.057*(j%2), y=.119+j*.128
      const brick=box(wall,(j+i)%2?0xb09275:0x927457,.208,.122,.169,x,y,-.126+.126*i)
      if(i||j<2)continue
      // Crack the contacted brick free, then topple the unsupported pair.
      const n=j-2
      brick.name=n?'Falling masonry':'Struck brick'
      r.frame(p=>{
        const u=r.progress(p,hit+.017*n,roll+.036*n)
        brick.position.set(x+(.235+.102*n)*u,mix(y,.062,u)+.117*arch(u),-.126+(.021+.241*n)*u)
        brick.rotation.set(.143*arch(u),(.371+.391*n)*u,PI*u)
      })
    }
  }
  r.block(wall,.686,.421)
  const wing=prop(r,'Open door clearance')
  r.block(wing,.114,1.134)
  r.frame(p=>{
    const spin=r.ease(p,steps,hit)*11.024
    const fall=r.progress(p,hit,1847.794)
    for(const fixed of rest)fixed.rotation.x=spin
    const hub=car.localToWorld(new Vector3(-.76,.421,1.61))
    if(p<hit)wheel.position.copy(hub)
    else wheel.position.set(mix(-.126,1.71,fall),.421+.141*arch(fall)-.314*fall**3,mix(1.247,1.13,fall))
    wheel.rotation.set(spin+fall*4.151,p<hit?car.rotation.y:.86+fall*.79,-half*fall**2,'YZX')
    door.rotation.y=p<=open?0:-1.364*r.ease(p,open,1894.541)
    wing.position.copy(door.localToWorld(new Vector3(0,0,-.57)))
    wing.rotation.y=car.rotation.y+door.rotation.y
    wing.visible=p>open
  })
  for(const k of [-1,1]) {
    const lamp=r.s.lightAt(-3.719,.854,1.61+k*.525,0xffe5bb,0,7)
    lamp.name='The waiting headlamps'
    r.frame(p=>{lamp.intensity=11*r.ease(p,steps,light)})
  }
  actor(r.s,'gatsby',-.118,-3.712,0,'idle',{color:ivory,y:.36})
  r.move(G,[turn,'idle',undefined,N],[wave,'reach'])
  r.show(G,turn)
  r.reach(G,'right',wave,r.end+1,()=>r.local(G,-.41,1.812,.172))
  r.move(N,[steps,'walk',[.022,-3.792],undefined,.36],[light,'idle',[.229,-2.683],[-1,0],0],
    [roll,'walk'],[look,'idle',[2.332,-1.017],O],[ask,'listen',undefined,O],
    [open,'listen',undefined,driver],[point,'listen',undefined,[1.71,1.13]],
    [leave,'walk'],[turn,'idle',[5.264,1.917],G],[wave,'walk'],[1936.999,'idle',[6.527,4.271]])
  r.move(O,[steps,'sit'],[1847.754,'walk',[-.764,.593],undefined,.133],
    [look,'idle',[1.921,.17],[0,-1],0],[1858.76,'listen',undefined,[1.71,1.13]],
    [1862,'listen',undefined,N],[shrug,'idle',undefined,N,0,-.076],[1872,'listen'],
    [deny,'brace'],[hush,'idle'],[admit,'reach',undefined,driver],[back,'walk'],
    [foot,'idle',[2.404,.167],driver],[point,'reach',undefined,[1.71,1.13]],[sky,'listen',undefined,driver])
  board(r,O,car,'coupe',1,steps,1847.754)
  r.move(driver,[steps,'drive'],[foot,'sit',[-.55,-1.128],2.776,.262],
    [1894.827,'sit',[-.726,-1.716],2.772,.177],[sway,'idle',[-.956,-2.037],O,0,-.011,.086],
    [1901.713,'idle',[-.894,-2.09],O,0,.087,-.076],[1905,'listen',undefined,O],
    [point,'idle',undefined,[1.71,1.13],0,.194],[sky,'idle',undefined,1.07,0,-.164],
    [1915,'idle',undefined,O,0,.081],[straighten,'idle',undefined,O,0,-.096],
    [reverse,'reach',undefined,[-2,-.246]],[1932,'idle',undefined,O],[1934,'talk'])
  board(r,driver,car,'coupe',0,steps,foot)
  r.frame(p=>{if(p>=sky&&p<1913)r.part(driver,'head').rotation.x-=.506})
  const crowd=r.company('A curious chauffeur')
  for(const [i,id] of crowd.entries()) {
    const {x,z}=r.object(id).position
    r.move(id,[steps,'idle',undefined,[-1,0]],[roll,'walk'],[look,'listen',[x,z],O],
      [hush,'idle'],[back,'walk'],[foot,'listen',[1.118*x,1.167*z],driver],
      [point,'reach',undefined,[1.71,1.13]],[1913,'listen',undefined,driver],[1924,'talk'],[reverse,'listen'])
    r.reach(id,'right',point,1913,()=>r.local(id,-.196,1.069,.521))
    r.hide(id,steps,hit)
    if(i===5)r.cue(id,(p,_,pose)=>p>=ask&&p<admit?'kneel':pose)
  }
  r.s.follow(hit,'Sheared wheel',wheel,.69)
  r.s.follow(look,O,r.object(O));r.s.follow(open,'The driver',r.object(driver))
  r.s.follow(wave,G,r.object(G))
  r.say([1862,O],[1864],[ask,crowd[1]],[shrug],[1872,O],[1874,crowd[3]],[1876,O],[1880,crowd[4]],[deny,O],
    [hush],[1887,crowd[3]],[1889,crowd[2]],[admit,O],[open],[1905,driver],[1907,O],[point],[1913,crowd[1]],
    [1915],[1917,driver],[straighten],[1922,driver],[1924,...crowd],[reverse,driver],[1930,crowd[3]],[1932],[1934,driver],[leave])
}

const bonds:Direction=r=>{
  const [read,turn,work,clerks,lunch,date,brother]=r.script(
    [1946,'Read back through the manuscript at the desk.'],
    [1946.507,'Close the pages on the three remembered evenings.'],
    [1952,'Hurry past the clerks to take up the morning business.'],
    [1952.278,'Greet the bond salesman and accept his new prices.'],
    [1952.401,'Put aside the sheets to join the lunch crowd.'],
    [1952.59,'Catch the eye of the girl from Accounting.'],
    [1952.774,'Her brother’s stare separates them.'])
  const woman='The girl from Accounting', man='A young bond salesman', sibling='Her brother'
  actor(r.s,'guest',4.121,3.113,0,'idle',{name:sibling,color:'#655142'})
  r.move(N,[read,'read'],[turn,'sit',[.092,-1.8],0],[1946.807,'walk',[-.558,-1.943]],
    [work,'walk',[-1.256,-1.617]],[clerks,'listen',[-2.119,-1.873],man],
    [lunch,'walk'],[date,'listen',[-1.517,.54],woman],[brother,'idle',undefined,sibling],
    [1952.898,'walk'],[1952.99,'idle',[-1.131,-1.89],[0,-1.22]])
  r.move(man,[read,'idle'],[work,'listen',undefined,N],[clerks,'reach'],[lunch,'walk'],[date,'idle',[-2.046,1.291],N])
  r.move(woman,[lunch,'walk',[1.817,2.906]],[date,'listen',[-.442,.627],N],
    [brother,'walk'],[1952.927,'idle',[2.08,2.918],sibling])
  r.move(sibling,[date,'walk'],[brother,'idle',[.911,1.711],N,0,.124])
  r.show(sibling,date)
  hold(r,fold(r,'Pages of the unfinished account'),N,read,turn)
  r.join(N,man,clerks,lunch,[-2.685,1.062,-1.792])
  expression(r,sibling,'brow',()=>-.565)
  r.say([clerks,man],[1952.356,N],[lunch],[date,woman],[1952.714,N],[brother])
}

const club:Direction=r=>{
  const [dinner,leave,read,noise,finish,station]=r.script(
    [1962,'Nick puts a solitary fork down at the club table.'],
    [1962.198,'Push away from the empty place opposite.'],
    [1962.261,'Open the investment book alone in the adjoining reading room.'],
    [1962.429,'Two men raise a toast in the hall but stop at the door.'],
    [1962.675,'Shut the book and come back through the smoking room.'],
    [1962.893,'Take the passage toward the station.'])
  r.move(N,[dinner,'sit'],[leave,'walk',[-.871,.532]],[read,'read',[-.822,0],half],
    [noise,'read',undefined,half,0,.087],[finish,'walk',[-1.197,.529]],[station,'walk',[-.386,3.592]],
    [1962.99,'idle',[.224,6.492],0])
  const fork=prop(r,'Club silver')
  rod(fork,metal(),.006,[0,0,-.116],[0,0,.08])
  for(let i=-1;i<=1;i++)rod(fork,metal(),.002,[.007*i,0,.061],[.007*i,0,.11])
  hold(r,fork,N,dinner,leave)
  r.reach(N,'right',dinner,leave,p=>[-.41,.819+.184*(1-r.ease(p,dinner,leave)),.111])
  hold(r,fold(r,'Investment securities',print.bonds,.2,.273),N,read,finish)
  r.move('An old Yale man',[dinner,'idle'],[noise,'drink'],[finish,'listen'])
  r.move('A classmate',[dinner,'listen'],[noise,'talk'],[finish,'idle',undefined,N])
}

const avenue:Direction=r=>{
  const woman='A lady window-shopping',clerk='A bonds clerk outside the bookshop'
  const [walk,follow,corner,smile,fade,window,cabs,laugh,turn]=r.script(
    [1970,'Set out among the strollers along Fifth Avenue.'],
    [1970.207,'Pick one figure out of the passing crowd.'],
    [1970.434,'Follow her in imagination down the corner street.'],
    [1970.545,'She turns back and smiles.'],
    [1970.623,'She slips out of sight; Nick stops alone.'],
    [1970.749,'Look over at the young clerk waiting at a shop window.'],
    [1984,'Come to the waiting theatre cabs.'],
    [1984.489,'A passenger leans into the cab; a cigarette traces a bright loop.'],
    [1984.756,'Nick lifts his hand after the departing party.'])
  r.move(N,[walk,'walk',[-2.175,-5.176],undefined,.047],[follow,'walk',[-6.702,-5.211]],
    [corner,'walk',[-13.221,-5.513]],[smile,'listen',[-16.622,-5.177],woman],
    [fade,'idle',undefined,clerk],[window,'listen',[-15.438,-6.142],clerk],[1970.874,'walk'],
    [cabs,'idle',[-11.545,-4.317],[-10,-2.64]],[laugh,'walk'],[turn,'reach',[-8.754,-4.53],[-4,-1.91]])
  r.move(woman,[walk,'walk',[-7.381,-6.026]],[corner,'walk',[-16.861,-6.157]],
    [smile,'idle',[-17.471,-6.965],N],[1970.594,'walk'],[fade,'idle',[-17.569,-7.781],PI])
  r.hide(woman,fade)
  expression(r,woman,'smile',p=>p>=smile?.644:undefined)
  r.move(clerk,[walk,'idle'],[window,'listen',undefined,N],[1970.846,'walk'],[cabs,'idle',[-12.719,-6.47],PI])
  const cab=chassis(r,'taxi',-17.263,-2.777)
  r.path(cab,[walk,-17.263,-2.777],[turn,-17.263,-2.777],[1984.99,-27.52,-2.778])
  const passenger='A passenger in evening dress'
  r.move(passenger,[walk,'sit'],[laugh,'sitTalk',undefined,-.37,.348,.128],[turn,'sit'])
  const cigarette=prop(r,'A glowing cigarette')
  column(cigarette,0xffffff,.004,.071,0,.03,0)
  ball(cigarette,0xe07b24,.005,.006,.006,0,.067,0)
  hold(r,cigarette,passenger,cabs)
  r.reach(passenger,'right',laugh,turn,()=>r.local(passenger,-.15+.084*sin(r.since(laugh)*.21),1.146+.087*cos(r.since(laugh)*.21),.276))
}

const driving:Direction=r=>{
  const man='The road workman', mate='His fellow workman', caddy='The caddy'
  const [meet,rain,golf,move,retreat,back,work,hit,protest,deny,look,letter,end]=r.script(
    [1992,'Jordan drives the open roadster; Nick keeps glancing across.'],
    [1992.437,'Stop the borrowed car and leave the top down in the rain.'],
    [1992.642,'On the verge a caddy watches the disputed lie.'],
    [1992.731,'In the remembered accusation Jordan shifts the ball into shorter grass.'],
    [1992.852,'The caddy backs away from his statement.'],
    [2009,'Back at the wheel Jordan keeps her cool smile.'],
    [2017.669,'Come perilously close to the two men on the road.'],
    [2017.885,'The front wing flicks a button on one coat; its owner recoils.'],
    [2023,'Nick leans over to protest.'],
    [2034,'Jordan holds her course, leaving it to others to avoid her.'],
    [2042,'Look straight ahead through the charged silence.'],
    [2042.504,'Nick turns a letter over in his hands.'],
    [2052,'Fold it away and look back at the road.'])
  const car=r.object('Touring car')
  actor(r.s,'guest',6.012,-1.164,0,'idle',{name:man,color:'#7f6851'})
  actor(r.s,'guest',7.628,-1.649,0,'idle',{name:mate,color:'#6b7169'})
  actor(r.s,'guest',2.499,4.162,-half,'listen',{name:caddy,color:'#aa9078'})
  r.journey([meet,0],[rain,137],[back,137],[work,558],[hit,563.36],[protest,568],[deny,777],[end,1132],[r.end,1183])
  r.move(N,[meet,'sit',undefined,.338],[rain,'sit',undefined,.622],[golf,'sit',undefined,-.891],
    [back,'sit',undefined,.453],[work,'sit',undefined,.352],[hit,'sit',undefined,.693,.233,-.114],
    [protest,'sit',undefined,.813,.233,.103],[deny,'sit',undefined,.665],[look,'sit',undefined,.323],
    [letter,'read'],[end,'sit',undefined,.06])
  r.move(J,[meet,'drive'],[rain,'idle',[.461,-1.141],N],[golf,'walk'],[move,'kneel',[1.236,3.922],0],
    [retreat,'idle',[1.23,3.908],caddy],[back,'drive'],[hit,'drive'],[look,'drive'])
  board(r,J,car,'roadster',0,meet,rain);board(r,J,car,'roadster',0,back)
  r.move(caddy,[golf,'idle',undefined,J],[move,'reach'],[retreat,'walk'],[back,'idle',[3.646,4.513]])
  r.show(caddy,golf,back)
  const ballInRough=ball(r.s.live,0xfffee8,.027,.027,.027,1.147,.027,4.396)
  r.frame(p=>{
    ballInRough.visible=p>=golf&&p<back
    ballInRough.position.x=1.147+.414*r.ease(p,move,retreat)
  })
  r.reach(J,'right',move,retreat,p=>[1.147+.414*r.ease(p,move,retreat),.104,4.396])
  for(let i=0;i<55;i++) {
    const drop=column(r.s.live,0xbfd4de,.002,.097,0,0,0)
    r.frame(p=>{
      drop.visible=p>=rain&&p<golf
      drop.position.set(2.43*sin(5.036*i),3.91*((i*.618+1-r.progress(p,rain,golf))%1),1.29*cos(i*1.978))
    })
  }
  for(const [i,id] of [man,mate].entries()) {
    r.move(id,[work,'idle',undefined,0],[hit,'brace',undefined,0],[protest,'idle',undefined,half])
    r.show(id,work,2026)
    r.cue(id,(p,g,pose)=>{
      g.position.x=1.46+1.06*i+563.36-r.distance(p)
      g.position.z=-1.119-.62*i-.69*r.ease(p,hit,protest)
      return pose
    })
  }
  const button=ball(r.s.live,metal(),.024,.024,.012,0,0,0)
  button.name='Flicked coat button'
  r.frame(p=>{
    button.visible=p>=work&&p<2026
    const u=r.progress(p,hit,protest)
    button.position.set(...r.local(man,-.094,.841,.177))
    if(p>hit)button.position.set(1.366+563.36-r.distance(p),.841*(1-u)+.287*arch(u),-.942-.814*u)
  })
  r.reach(N,'right',protest,2026,()=>r.local(N,-.266,1.056,.421))
  expression(r,J,'smile',p=>p>=back&&p<work?.392:undefined)
  hold(r,fold(r,'An unfinished letter home'),N,letter,end)
  r.say([protest,N],[2026,J],[2028,N],[2030,J],[2032,N],[deny,J],[2037,N],[2039,J],[look])
  r.s.follow(golf,J,r.object(J))
  r.s.follow(back,'The roadster',car,1.916)
  r.s.follow(work,'The men in the road',r.object(man))
  r.s.follow(protest,N,r.object(N),1.49)
}

export const book={party,library,meeting,singing,ditch,bonds,club,avenue,driving}
