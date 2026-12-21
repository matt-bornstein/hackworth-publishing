import { Group, Vector3 } from 'three'
import { chair } from '../../furniture'
import { signs } from '../../furniture/workshop'
import { actorAt } from '../../world/acting'
import { ball, box, glass, group, lit, put } from '../../world/workshop'
import { A,C,H,L,M,N,W,arc,door,ease,mix,port,pulse,ramp,sea,type Sheet } from './log'
import { instrument, specimen, trace } from './navigation'
import { cable, hold, parcel, property, show, socket, splash, track } from './rigging'
import { launch, steamer } from './ships'
import { fixture, form, iron, trunk, zero } from './yard'

const {sin,cos,PI}=Math
const diver='Pesca', admiral='Renaud'
export const mediterranean={
  europe(r) {
    r.script(
      [1,'Hurry up to verify the outline of Pelusium',[A,'scan',sea]],
      [1.889,'Ned and Conseil come up together',[L,'walk',A,1.421,-.941],[C,'walk',A,-1.83,-1.762]],
      [3.239,'Aronnax indicates the new sea',[A,'point',sea],[L,'listen',A,.53,-.638],[C,'brace',A,-.758,-1.731]],
      [6,'Ned refuses to believe the overnight passage',[L,'measure',A]],
      [7.777,'Point out the jetty to the best eyes aboard',[A,'point',[10,-17]],[L,'shade',[10,-17]]],
      [9.633,'Ned lowers his voice and draws them aside',[L,'hush',A],[C,'listen',L],[A,'lower',L]])
    r.hide(C,1,1.889);r.hide(L,1,1.889)
    const jetty=group(r.s.live,11,-.386,-23)
    box(jetty,0x8e7245,11,.343,1.424,0,0,0)
    for(let i=-5;i<=5;i++)box(jetty,0x4f392a,.237,2,.237,i,-.329,.63)
    track(r,jetty,[1,19,-.32,-38],[7.77,11,-.37,-23],[10,6,-.397,-21])
  },
  bargain(r) {
    const [,,fold,,present,,agree,,hatch,,shake]=r.script(
      [10,'Shelter on three seats beside the lantern',[L,'sit'],[C,'sit'],[A,'sit']],
      [12.512,'Ned proposes leaving at once',[L,'sitTalk'],[A,'sit',L]],
      [16.721,'Cross the arms before answering',[L,'sit',A]],
      [22.143,'Aronnax asks for another six months',[A,'sitTalk'],[C,'sit',A]],
      [25.827,'Ned points emphatically to the deck beneath them',[L,'sitTalk'],[A,'sit',L]],
      [27.416,'Press the hypothetical offer of liberty',[L,'sitTalk',A]],
      [30.724,'Yield on taking the first opportunity',[A,'sitTalk'],[L,'sit']],
      [35.558,'Indicate a dark night close to a European beach',[L,'sit',1.94],[C,'sit',L]],
      [39.573,'Mime backing the two bolts out of the pinnace',[L,'sitTalk',A]],
      [44.691,'The professor doubts they will get the chance',[A,'sitTalk'],[L,'sit',A]],
      [47.52,'Ned shakes his head and takes responsibility',[L,'sitTalk'],[A,'sit',L]],
      [48.233,'Call for silence and wait for his signal',[A,'sitTalk'],[C,'sit',L]])
    property(r,L,'watch',present,agree)
    r.reach(L,'right',p=>p>=fold&&p<18?[-.702,.862,-.542]:p>=hatch&&p<40?[-.566,.933+.059*cos(27*p),-.391+.058*sin(27*p)]:undefined)
    r.reach(L,'left',p=>p>=fold&&p<18?[-.72,.872,-.346]:undefined)
    r.frame(p=>r.part(L,'head').rotation.y+=.267*sin(18*p)*arc(p,shake,48))
  },
  proteus(r) {
    r.script(
      [49,'Look in vain for a shore within swimming distance',[A,'lower',port],[N,'study',port]],
      [50.43,'Nemo locates Carpathos with a verse',[N,'talk',A],[A,'listen',N]],
      [52.221,'Touch the island between Crete and Rhodes',[N,'point',port,.43,-2.794],[A,'lower',port,-.712,-2.428]],
      [53.668,'Search the granite base for the shepherd of seals',[A,'shade',port],[N,'lower',A]],
      [54.281,'The next watch finds a sealed shutter and the course to Candia',[A,'study',port],[N,'point',door]])
    trace(r,N,[52.221,.472,1.476],[52.774,.594,1.52],[53,.607,1.528])
    property(r,N,'notebook',49,51.925);r.hide(N,54)
  },
  pesca(r) {
    const [,open,appear,air,returnAt,shout,rail,glassAt,signal,reply,rise,gone]=r.script(
      [55,'Nemo crosses the silent saloon alone with the professor',[N,'walk',port],[A,'lower',N]],
      [55.368,'Open both panels and search first one side then the other',[N,'shade',port,.913,-2.47],[A,'point',port]],
      [56.073,'A swimmer crosses the beam outside the port',[diver,'reach',0,-3.516,-7.01,.23,.838],[A,'brace',port]],
      [56.866,'Kick up for air beyond the top of the glass',[diver,'reach',0,.418,-5.61,3.613,.142]],
      [57.163,'Return to the light with a strong downstroke',[diver,'lower',0,-.476,-5.346,.348,.755],[A,'warn',N]],
      [58,'Call to save a supposed castaway',[A,'point',diver]],
      [59.632,'Nemo leans silently against the pane',[N,'lower',port,.289,-3.167]],
      [60.463,'The diver presses his face against the other side',[diver,'listen',0,.273,-4.093,.066,.057]],
      [61.294,'Nemo signs to the visitor',[N,'point',diver]],
      [61.485,'Nicholas answers with one hand',[diver,'salute',0,.273,-4.146,.157,.079]],
      [61.69,'Kick back to the surface',[diver,'reach',0,.498,-4.718,1.132,.498]],
      [61.824,'Withdraw beyond the window for good',[diver,'reach',0,.878,-5.341,4.581,.16]],
      [62.448,'Turn to reassure Aronnax and name the visitor',[N,'offer',A],[A,'listen',N]])
    r.hide(diver,55,appear);r.hide(diver,gone)
    r.reach(N,'right',p=>p>=signal&&p<rise?[.438,1.51+.146*arc(p,signal,reply),-3.638]:undefined)
    r.reach(diver,'right',p=>p>=reply&&p<rise?[.146,1.744,-3.957]:undefined)
    specimen(r,'bream',open,appear,air)
    r.frame(p=>{
      const wave=sin(27*p)*(arc(p,appear,air)+arc(p,air,glassAt)+arc(p,reply,gone))
      r.part(diver,'thighR').rotation.x+=.473*wave
      r.part(diver,'thighL').rotation.x-=.473*wave
      r.part(diver,'armL').rotation.x+=.711*wave
      r.part(A,'head').rotation.y+=.36*arc(p,returnAt,shout)
      r.part(N,'head').rotation.x+=.211*arc(p,rail,glassAt)
      r.pivot(diver).children[0].visible=false
    })
  },
  ingots(r) {
    const [,open,,fill,lock,address,knob,crew,push,lift,,exit]=r.script(
      [65,'Go to the iron-bound chest by the left panel',[N,'lower',[0,-.62]],[A,'listen',N]],
      [66.684,'Open the safe before the watching professor',[N,'pull',[-1.72,-1.034]]],
      [67.423,'Expose the orderly rows of gold',[A,'shade',N],[N,'lower',port]],
      [68.256,'Load the bars one at a time by hand',[N,'kneel',[0,-.629]],[A,'count',N]],
      [69.121,'Fasten the lid over the full chest',[N,'kneel',[0,-.62]]],
      [69.429,'Enter the Greek address on the plate',[N,'examine',[0,-.62]]],
      [70.159,'Press the crew signal',[N,'pull',door],[A,'listen',N]],
      [70.451,'Four men approach the heavy chest',[H,'crouch',[0,-.619],-.729,-.622],[N,'lower',H,-1.431,.07]],
      [70.647,'Force it through the opening on the right',[H,'walk',door],[A,'lower',door,1.261,-1.519]],
      [70.879,'Lift it by the stair pulleys out of sight',[H,'pull',door,4.187,1.528],[N,'listen',door]],
      [72,'Nemo turns back as if resuming a conversation',[N,'offer',A],[A,'listen',N,.218,-.631]],
      [75.463,'Dismiss the professor and leave the saloon',[N,'walk',door,3.746,1.326],[A,'lower',N]])
    const chest=r.item('The Greek chest')
    const safe=group(r.s.live,-1.436,0,-.736)
    safe.name='Bullion cupboard'
    box(safe,0x273d47,.071,1.294,.684,-.157,.647,0)
    for(const k of signs){
      box(safe,0x546171,.319,.045,.684,0,k<0?.969:1.303,0)
      box(safe,0x546171,.319,1.29,.047,0,.648,k*.319)
    }
    const doorG=group(safe,.16,1.139,-.323)
    box(doorG,0x2b3943,.04,.312,.641,0,0,.32)
    ball(doorG,0xd2a344,.031,.031,.031,.031,0,.565)
    r.frame(p=>doorG.rotation.y=1.794*ease(p,open,67))
    r.block(safe,.39,.683)
    r.block(chest,.934,.701)
    track(r,chest,[push,0,0,-.626],[70.746,1.633,0,.71],[lift,4.912,0,1.571],[71,5.711,2.71,1.571])
    show(r,chest,65,71)
    const lid=group(chest,0,.513,-.279)
    lid.name='Gold chest lid'
    box(lid,0x5e372c,.876,.046,.557,0,.054,.281)
    box(lid,0xb88031,.391,.027,.212,0,.093,.287)
    property(r,N,'seal',lock,knob)
    r.hide(H,65,crew);r.hide(H,71);r.hide(N,exit+.37)
    r.frame(p=>lid.rotation.x=-1.397*pulse(p,open,67,lock-.19,lock))
    for(let i=0;i<12;i++){
      const bar=parcel(r,'bar'),a=fill+i*.058,b=a+.038
      bar.name=`Bullion ${i}`
      const place=new Vector3((i%4-1.5)*.184,.502,(Math.floor(i/4)-1)*.136)
      const source=new Vector3(-1.407,1.023+.062*(2-Math.floor(i/4)),-.538-.132*(i%4))
      // Take the top layer first. Turn on one knee between safe and
      // chest. Slide each bar into its row once it leaves the hand.
      r.reach(N,'right',p=>{
        if(p<a||p>=b)return
        const lift=ease(p,a,b)
        return [mix(source.x,-.332,lift),mix(source.y,.632,lift)+.147*arc(p,a,b),mix(source.z,-.556,lift)]
      })
      r.frame(p=>{
        bar.visible=p>=open&&p<71
        if(p<a)bar.position.copy(source)
        else if(p<b)bar.position.copy(socket(r,N))
        else bar.position.set(-.332,.632,-.556).lerp(chest.localToWorld(place.clone()),ease(p,b,a+.057))
      })
    }
    r.cue(N,(p,g,pose)=>{
      const u=(p-fill)/.058
      if(u>=0&&u<12)g.rotation.y=-1.939+3.707*pulse(u%1,0,.626,.702,1)
      return pose
    })
    r.reach(N,'right',p=>p>=address&&p<knob?[-.349+.134*ease(p,address,knob),.706,-.636]:undefined)
    for(let j=0;j<6;j++){
      const letter=box(lid,0x301a11,.008,.007,.102,-.146+.057*j,.111,.264)
      letter.rotation.y=.213*cos(17*j)
      show(r,letter,address+.036*j)
    }
    r.frame(p=>{
      for(let i=1;i<=3;i++){
        const g=r.item(`Sailor ${i}`)
        g.position.copy(chest.position).add(new Vector3(i===3?.791:0,0,i===3?0:i===1?.641:-.641))
        g.rotation.y=i===1?PI:i===2?0:-PI/2
        if(g instanceof Group)actorAt(g)?.act('kneel',p,1,{steps:chest.position.x,stroke:ramp(p,push,lift),snap:true,
          right:new Vector3(-.145,.483,.358),left:new Vector3(.143,.492,.358)})
      }
    })
    show(r,cable(r,'Gold lift',()=>new Vector3(5.638,3.432,1.571),()=>chest.position.clone().add(new Vector3(0,.569,0))),lift,71)
  },
  cargo(r) {
    const [,bed,up,lower,hit,gone,back,store,down]=r.script(
      [76,'Return to the room too troubled to sleep',[A,'study',port]],
      [76.294,'Lie turning diver and gold over in the mind',[A,'sleep',0,-3.23,-1.533,.498]],
      [76.74,'Feel the ascent through the bed frame',[A,'listenUp',port,-1.84,-1.014]],
      [77.326,'Listen to the crew free the pinnace overhead',[A,'shade',port]],
      [77.667,'Recoil at one hard knock on the side',[A,'brace',port]],
      [77.886,'Wait with the watch for company',[A,'study',port]],
      [78.211,'The boat returns in the same darkness',[A,'listenUp',port]],
      [78.718,'Hear it hoisted home',[A,'point',port]],
      [78.894,'Feel the ship plunge again',[A,'lower',port]],
      [79.49,'Search for a destination in the dark beyond the port',[A,'shade',port,-1.264,-2.833]])
    const boat=put(r.s.live,launch(),...zero)
    const chest=put(boat,form('Consigned gold',m=>trunk(m)),0,-.35,0)
    show(r,chest,up,gone);show(r,boat,up,down)
    track(r,boat,[lower,0,4.23,-6.13],[hit,0,1.27,-4.809],[gone,4,1.871,-21],[back,2,1.31,-12],[store,0,2.43,-6],[down,0,5.43,-6])
    property(r,A,'watch',bed)
  },
  heat(r) {
    const [,,notes,coat,pressure,hot,leave,enter,read]=r.script(
      [80,'Recount the unexplained shipment over the papers',[A,'sitTalk'],[C,'listen',A],[L,'lower',A]],
      [81,'Ned demands a destination for the millions',[L,'offer',A],[A,'sit',1.471]],
      [82.296,'Return alone to arrange the notes',[A,'write']],
      [82.537,'Pull away the coat as the heat rises',[A,'sit',1.57]],
      [82.817,'Check the depth against the heat',[A,'read']],
      [83.64,'The temperature becomes unbearable',[A,'sitWeep']],
      [84.263,'Start for the door to investigate a fire',[A,'walk',door,-1.063,.277]],
      [85.393,'Nemo comes in and checks the thermometer',[N,'lower',[.391,-1],.851,-.916],[A,'listen',N,.132,.619]],
      [86,'Report forty-two degrees',[N,'talk',A]],
      [90.373,'Gesture beyond the hull towards the external stove',[N,'point',port],[A,'brace',port]],
      [94,'Invite the professor to look out',[N,'offer',A],[A,'shade',port]])
    r.hide(C,notes);r.hide(L,notes);r.hide(N,80,enter)
    r.reach(A,'right',p=>p>=coat&&p<pressure?[-.978,1.014,-.533]:undefined)
    instrument(r,[.321,1.171,-1.042],p=>-.87+1.97*ease(p,notes,read))
    const fire=r.s.lightAt(0,1,-3,0xff5315,0,6)
    r.frame(p=>fire.intensity=7.163*ease(p,coat,hot)+.912*arc(p,leave,enter))
  },
  santorin(r) {
    const [,touch,pull,,rise,chart,red,smoke,leave,safe]=r.script(
      [95,'The shutters part before sulphurous white water',[N,'point',port],[A,'walk',port]],
      [95.661,'Touch the hot window with one hand',[A,'pull',port,.447,-3.152]],
      [95.855,'Snatch the hand away',[A,'clutch',port,.621,-2.671]],
      [97.515,'Nemo identifies the undersea eruption',[N,'point',port],[A,'listen',N]],
      [99.697,'Mark the rise of the new islands with both hands',[N,'measure',A]],
      [101.487,'Show their position on the map',[N,'study',A],[A,'bow',N]],
      [102.333,'The sea turns red in the salts of iron',[A,'shade',port]],
      [102.615,'Sulphur and scarlet flame drive the professor back',[A,'clutch',N,.437,-.713]],
      [105.134,'Turn away from the furnace and rise',[N,'warn',door],[A,'brace',port]],
      [105.453,'Breathe again in fresh air',[A,'listenUp',port],[N,'lower',sea]])
    r.reach(A,'right',p=>p>=touch&&p<pull?[.567,1.469,-3.756]:undefined)
    const map=parcel(r,'pages');show(r,map,chart,102);hold(r,map,N,chart,102)
    const vapor=group(r.s.live,0,0,-6.147)
    for(let i=0;i<15;i++)ball(vapor,glass(0xe9e3bc,.331),1,.733,.877,i*.716-5,.863+.622*sin(i),cos(i))
    const light=r.s.lightAt(0,1.32,-4.521,0xff3821,0,13)
    r.frame(p=>{
      vapor.position.y=1.127*arc(p,95,rise)+4*ease(p,red,smoke)
      light.intensity=76*pulse(p,red,smoke,leave,safe)
    })
  },
  express(r) {
    r.script(
      [1,'Turn from the blue outlook to the fires far below',[A,'lower',port],[C,'point',port],[L,'shade',port]],
      [2.614,'Try to hold a feature in view at full speed',[A,'scan',port],[C,'shade',port]],
      [3.729,'Show the narrowing shores on either side',[L,'measure',A]],
      [4.315,'Ned abandons the idea of casting off at speed',[L,'clutch',port],[A,'listen',L]],
      [5.582,'Watch nearby objects flash past too fast to resolve',[A,'scan',[3,-4]],[C,'point',[4,-4]]])
    for(let j=0;j<6;j++)specimen(r,'bonito',4.751+j*.157,4.899+j*.157,5.153+j*.157,1.17+.173*j)
  },
  barrier(r) {
    r.script(
      [6,'Watch the bottom rise between Sicily and Tunis',[A,'lower',port],[C,'shade',port]],
      [7.411,'Brace to clear the shallow sill',[A,'brace',port],[C,'lower',port]],
      [8.315,'Mark the narrow bank on the chart',[A,'point',port,-.202,-2.799],[C,'listen',A,.728,-2.37]],
      [10.711,'Join the two ancient capes with a fingertip',[A,'point',port]],
      [12.527,'Move west to the second barrier at Ceuta',[A,'lower',port]],
      [13.492,'Conseil illustrates a volcanic upheaval',[C,'yearn',A],[A,'listen',C]],
      [16.715,'Lower a hand to show the loss of terrestrial heat',[A,'lower',C],[C,'listenUp',port]],
      [20.594,'Compare the cold globe with the moon',[A,'measure',C]],
      [23.482,'Conseil shrugs off a distant catastrophe',[C,'bow',A]],
      [24.48,'Go back to the bank they are passing',[C,'point',port],[A,'lower',port]])
    trace(r,A,[8.315,.118,1.601],[10.711,.157,1.341],[12.527,-.27,1.547],[13,-.27,1.549])
  },
  gibraltar(r) {
    const [,high,low,ride,temple,pass]=r.script(
      [25,'Descend into the second basin',[A,'lower',port],[C,'brace',port]],
      [26.21,'Trace the Atlantic water pouring in above',[C,'point',[4,-6]],[A,'listen',C]],
      [26.337,'Indicate the compensating current beneath',[A,'point',[-4,-6]]],
      [26.793,'Enter the lower westbound stream',[A,'brace',port],[C,'lower',port]],
      [26.872,'Catch the buried temple through the glass',[A,'shade',sea],[C,'point',sea]],
      [26.966,'Come out into the Atlantic',[A,'listenUp',port]])
    specimen(r,'wrasse',high,26.43,ride,2.23)
    const fish=specimen(r,'bream',low,26.675,pass,.839)
    track(r,fish,[low,6,.82,-6,PI],[temple,-4,.726,-6,PI],[pass,-12,.728,-7,PI])
    const beam=r.s.lightAt(0,2.19,-11,0xbdffff,0,18)
    r.frame(p=>beam.intensity=112*arc(p,ride,pass))
  },
  atlantic(r) {
    const [,run,,gale,hit,down]=r.script(
      [1,'Describe the two long shores of the Atlantic',[A,'measure',sea],[C,'lower',sea],[L,'shade',sea]],
      [2.391,'Look aft over the vessel’s long run',[A,'shade',[-12,-21]]],
      [3.14,'Three men seek Cape St Vincent in the haze',[L,'point',sea],[A,'shade',sea],[C,'listenUp',sea]],
      [3.452,'The gale takes their balance',[C,'brace',port],[L,'clutch',port]],
      [3.746,'Roll a heavy sea across the platform',[A,'crouch',port],[C,'brace',L],[L,'pull',port]],
      [3.901,'Take a last breath and get below',[A,'lower',port,1.636,-.914],[C,'walk',port],[L,'walk',port]])
    splash(r,[-.61,0,-1.796],hit,down+.089,2.37)
    r.frame(p=>{
      for(const {pivot} of r.players.values())pivot.rotation.z+=.23*sin(p*29)*arc(p,gale,4)
      r.part(A,'head').rotation.y+=.31*arc(p,run,gale)
    })
  },
  nine(r) {
    r.script(
      [4,'Follow the professor into his room and close the door',[L,'walk',A,-1.724,.664],[A,'listen',L]],
      [4.826,'Sit in silence with a fixed stare',[L,'sit',1.43,-.647,-.592]],
      [7.465,'Aronnax gestures up the Portuguese coast',[A,'point',port]],
      [8.873,'Break the silence with a date for escape',[L,'sitTalk'],[A,'listen',L]],
      [9.076,'Aronnax straightens abruptly',[A,'brace',L,.731,-.614,.05]],
      [11.568,'Ned rises and draws closer',[L,'lower',A,-.162,-.171]],
      [12.513,'Place the three fugitives at their stations',[L,'count',A]],
      [12.848,'Demonstrate the wrench for the release bolts',[L,'pull',A],[A,'lower',L]],
      [13.264,'Point out the rough sea',[A,'point',port]],
      [14.936,'Ned dismisses the risk and makes for the door',[L,'bow',A,-2.414,1.218]])
    fixture(r.s,chair(),-.647,0,-.592,1.43,.52,.52)
    const tool=put(r.s.live,form('Bolt wrench',m=>{
      m.rod(iron,[0,-.116,0],[0,.136,0],.017)
      for(const k of signs)m.rod(iron,zero,[.044*k,.189,0],.011)
    }),...zero)
    show(r,tool,12.76,13.132);hold(r,tool,L,12.76,13.132)
  },
  baggage(r) {
    const [,sink,,first,second,take,,listen,leave,walk]=r.script(
      [15,'Follow the closing door in stunned silence',[A,'sit',1.137]],
      [16.426,'Feel the tanks filling as the ship dives',[A,'sit',1.929]],
      [18.551,'Hover between the promise of land and unfinished work',[A,'read']],
      [19.131,'Go out to consult the compass',[A,'lower',door,-.911,.997]],
      [19.683,'Return to check the bearing yet again',[A,'shade',port,-.442,1.316]],
      [20.638,'Gather the notes and no other luggage',[A,'lower',[-.23,-.58],-.478,.56]],
      [21.731,'Hold the papers against the chest',[A,'clutch',door]],
      [22.571,'Listen at the adjoining wall',[A,'listen',[-4.8,1.59],-4.146,1.271]],
      [23.186,'Leave the nearly untouched supper',[A,'lower',door,-1.113,.661]],
      [23.51,'Walk off a racing pulse, then double back',[A,'walk']],
      [23.846,'Stop at the thought of being led before Nemo',[A,'clutch',port,1.986,1.33]])
    const notes=parcel(r,'pages')
    track(r,notes,[15,-.32,.814,-.296])
    hold(r,notes,A,take)
    property(r,A,'pen',15,sink)
    r.frame(p=>r.part(A,'head').rotation.y+=.391*arc(p,first,second)-.21*arc(p,listen,leave)+.134*arc(p,walk,24))
  },
  chime(r) {
    const [,glassAt,ajar,back,open,step,bell,run]=r.script(
      [24,'Survey the museum as if leaving it for ever',[A,'walk']],
      [25.715,'Check the sealed iron panels',[A,'pull',port,-.384,-3.087]],
      [26.351,'Notice the captain’s door ajar',[A,'listen',door,2.413,.519]],
      [26.467,'Recoil at the thought of being seen',[A,'brace',door,1.916,.664]],
      [26.779,'Push the door farther open',[A,'pull',door,4.163,1.411]],
      [26.909,'Step inside the deserted cabin',[A,'lower',door,5.619,1.517]],
      [27.142,'Start at the first stroke of eight',[A,'brace',[-3,3]]],
      [27.894,'Hurry back out',[A,'run',[-3,3],3.923,1.682]],
      [28.332,'Check the northerly compass and the moderate log',[A,'study',port,.692,-1.433]])
    const hinge=group(r.s.live,4.689,0,.659)
    box(hinge,0x6e4435,.072,2.318,.839,0,1.159,.418)
    r.frame(p=>hinge.rotation.y=.21+1.247*ease(p,open,step)+.024*arc(p,ajar,back))
    const hammer=group(r.s.live,-3.053,1.964,2.768)
    ball(hammer,0x97661a,.071,.071,.069,0,.174,0)
    r.frame(p=>hammer.rotation.x=.58*sin(PI*8*ramp(p,bell,run))**2)
    property(r,A,'watch',glassAt,ajar)
  },
  delay(r) {
    r.script(
      [29,'Adjust the heavy coat and check the time',[A,'study',door]],
      [30.239,'Listen at the door before leaving',[A,'lower',door,2.653,.716]],
      [31.611,'Take station for Ned’s signal',[A,'listen',door,3.971,1.517]],
      [32.426,'Feel the screw stop and the keel settle',[A,'brace',port]],
      [33.387,'The captain appears instead of Ned',[N,'offer',A,3.217,.794],[A,'clutch',N]],
      [34.542,'Ask unexpectedly about Spain',[N,'measure',A],[A,'listen',N]],
      [36.217,'Repeat the question and bring him back to the room',[N,'walk'],[A,'walk']],
      [38.322,'Invite him to sit for the history',[N,'point',[0,-2.82],1.242,-1.334],[A,'bow',N,-.138,-1.346]],
      [39,'Sit on the divan and listen reluctantly',[A,'sit',.451,-.311,-2.73,.198],[N,'lower',A]])
    r.hide(N,29,33.28)
  },
  convoy(r) {
    const [,sail,turn,anchor,wait,block,enemy,fire,sink]=r.script(
      [40,'Take the deck back to the war over the Spanish crown',[admiral,'listen',W],[W,'point',sea]],
      [41.594,'Bring up the silver fleet under escort',[admiral,'shade',sea],[W,'salute',admiral]],
      [42.684,'Turn from Cadiz at the Spanish insistence',[W,'point',[-8,-16]],[admiral,'warn',W]],
      [43.742,'Enter the open road of Vigo',[admiral,'point',sea]],
      [44.574,'Stay the unloading tackle',[W,'pull',port],[admiral,'hush',W]],
      [47.752,'Hold the cargo under the royal order',[W,'clutch',admiral]],
      [48.282,'Face the arriving English vessels',[admiral,'warn',sea],[W,'point',sea]],
      [48.729,'Set fire to the treasure galleons',[W,'brace',sea],[admiral,'lower',sea]],
      [48.883,'Scuttle the fleet beneath the flames',[admiral,'bow',sea],[W,'lower',sea]])
    for(let j=-1;j<=1;j++){
      const vessel=put(r.s.live,steamer(true),...zero)
      vessel.name=`Silver fleet ${j}`
      const x=j*14,z=-22-j*4
      track(r,vessel,[sail,x-24,-1.221,z-18],[turn,x-7,-1.461,z-.714],[anchor,x,-1.395,z],[fire,x,-1.395,z],[sink,x,-3.213,z,0,.321],[49,x,-15.4,z,0,.781])
      const flames=group(vessel)
      for(let i=-3;i<=3;i++)ball(flames,lit(i%2?0xff4616:0xffb83c),.91,2.46,.62,i*1.361,2,.19)
      show(r,flames,fire,49)
      const light=r.s.lightAt(x,2,z,0xff6b21,0,21)
      r.frame(p=>light.intensity=131*arc(p,fire,49))
    }
    const ship=put(r.s.live,steamer(true),...zero)
    track(r,ship,[block,48,-1.21,-41],[enemy,9,-1,-32],[49,-8,-1,-31])
    const gold=parcel(r,'bar');show(r,gold,wait,fire);hold(r,gold,W,wait,fire)
  },
  piastres(r) {
    const [,,light,pry,spill,load,unload,returnAt]=r.script(
      [49,'Leave the blackened wrecks in shadow',[H,'lower',sea],[M,'listen',H]],
      [51.429,'Expose the site of Vigo Bay',[M,'point',port],[H,'lower',M]],
      [52.734,'Bring up the great wash of light',[H,'walk'],[M,'walk']],
      [53.312,'Clear the rotten cases and casks',[H,'kneel',port,-.945,-2.826],[M,'scoop',port,.969,-2.854]],
      [53.548,'Coins and jewels scatter on the sand',[M,'examine',H],[H,'scoop',port]],
      [53.744,'Gather a burden and start back',[H,'walk'],[M,'walk']],
      [53.872,'Set down the two loads under the entrance light',[H,'kneel',[0,1],-.678,.86],[M,'kneel',[0,1],.71,.976]],
      [54.487,'Go back for another load of silver and gold',[H,'scoop',port,-.92,-2.834],[M,'lower',port,.879,-2.374]])
    const glow=r.s.lightAt(0,2.42,-3.141,0xb9faff,0,12)
    r.frame(p=>glow.intensity=42*ease(p,light,pry))
    for(let i=0;i<23;i++){
      const coin=parcel(r,'coin'),k=i%2?1:-1
      track(r,coin,[spill,k, .57,-3.112],[load,k+.49*sin(i*2),.017,-2.81+.39*cos(i)])
      show(r,coin,spill)
    }
    for(const id of [H,M] as const) {
      const bar=parcel(r,'bar')
      track(r,bar,[unload,id===H?-.57:.71,.04,1.44])
      show(r,bar,load,returnAt+.433);hold(r,bar,id,load,unload)
    }
  },
  barren(r) {
    r.script(
      [55,'Nemo gestures to the illuminated heaps in the sand',[N,'point',port],[A,'shade',port]],
      [57.437,'Mime gathering what the sea has taken',[N,'lower',port,.83,-1.706],[A,'listen',N]],
      [60.434,'Aronnax counts the shareholders’ fantastic estimate',[A,'count',N],[N,'listen',A]],
      [62.768,'Spread two empty hands for those denied the fortune',[A,'measure',N]],
      [63.43,'Nemo recoils at the implication',[N,'clutch',A]],
      [64.319,'Step close to defend his use of the treasure',[N,'warn',A,.472,-.783],[A,'brace',N]],
      [65.186,'Break off and let Aronnax connect the Cretan shipment',[N,'hush',port],[A,'bow',N]])
  },
} satisfies Sheet
