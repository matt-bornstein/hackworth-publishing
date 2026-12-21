import { PointLight, Vector3 } from 'three'
import { brass, silver } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { ball, box, group, put } from '../../world/workshop'
import { keyboard } from './gilboa'
import { A,C,L,N,arc,door,ease,port,pulse,ramp,sea,type Log,type Sheet } from './log'
import { fog, hold, join, parcel, property, show, socket, splash, track, weapon } from './rigging'
import { hatch, launch, nautilus } from './ships'
import { form, iron } from './yard'

const {sin,PI}=Math

/** Passengers and the bolts share the launch's frame; the observer stays
 * on the surrounding platform when the fastenings finally tear free. */
function lifeboat(r:Log) {
  const boat=put(r.s.live,launch(),0,.655,-.861)
  boat.name='Escape boat'
  r.block(boat,7.41,1.81)
  const bolts=signs.map(k=>{
    const bolt=put(boat,form('Retaining bolt',m=>{
      m.rod(iron,[0,-.59,0],[0,.076,0],.032)
      m.disc(brass,[0,.067,0],.064,.056,6)
      for(let i=0;i<13;i++)m.hoop(silver,[0,-.016*i,0],.031,.003)
    }),k*.64,-.171,.461)
    bolt.name=`Pinnace bolt ${k}`
    return bolt
  })
  const bar=put(boat,form('Iron crosspiece',m=>{
    m.rod(iron,[-.132,0,0],[.132,0,0],.064)
    m.rod(iron,[.132,-1.16,0],[.132,0,0],.044)
  }),-.916,.542,.121)
  bar.name='Iron crosspiece'
  return {boat,bolts}
}

export const loffoden={
  whisper(r) {
    const [,room,light,night,clock,,guard,sleep,wake,,shore]=r.script(
      [1,'Stand in silence after the panels have closed',[A,'clutch',port],[C,'lower',A],[L,'bow',port]],
      [1.219,'Return to the waiting men in horror',[A,'lower',C,.64,-.746],[C,'listen',A]],
      [1.328,'Check the instruments as the light returns',[A,'point',port]],
      [1.478,'Lie awake through a night of remembered destruction',[A,'sleep',0,-3.125,-1.458,.514]],
      [1.577,'Discover that the clocks are stopped',[A,'lower',port,-1.519,-.863]],
      [1.812,'The deserted vessel rises without anyone on watch',[A,'shade',port]],
      [1.884,'Conseil stands guard over the silent Canadian',[L,'bow',port,.769,-1.279],[C,'listen',L,-.139,-1.572]],
      [1.937,'Aronnax falls into an unhealthy sleep',[A,'sleep',0,-3.162,-1.278,.514]],
      [1.979,'Ned leans over the sleeper to whisper an escape',[L,'lower',A,-1.94,-1.919],[C,'listen',door]],
      [1.996,'Sit up abruptly for the news',[A,'sit',1.462,-2.383,-1.624,.041]],
      [5.449,'Ned indicates the unseen land to the east',[L,'point',port],[A,'sitTalk',L]],
      [8.477,'Aronnax commits to the attempt',[A,'lower',L,-1.474,-.613],[L,'listen',A]],
      [9.721,'Reveal the secret store of food and water',[L,'offer',A]],
      [11.609,'Ned makes clear he will resist interference',[L,'warn',A]],
      [12.316,'Offer a last pledge of solidarity',[A,'offer',L]])
    const lamp=r.s.lightAt(-.52,2.76,-.734,0xfff0ba,0,6)
    r.frame(p=>lamp.intensity=11*pulse(p,room,light,light+.041,night))
    r.hide(C,light,guard);r.hide(C,wake);r.hide(L,light,guard)
    r.frame(p=>r.part(A,'head').rotation.y+=.273*arc(p,clock,sleep)-.194*arc(p,wake,shore))
  },
  land(r) {
    const [,deck,seaAt,back,wait,eat,visit,hour]=r.script(
      [13,'Accept the plan as the Canadian leaves',[A,'bow',L],[L,'lower',port]],
      [13.097,'Struggle onto the rolling platform',[A,'brace',port]],
      [13.207,'Search the thick shadow for a coast',[A,'shade',[9,-15]]],
      [13.271,'Turn back, fearing a meeting with Nemo',[A,'lower',port]],
      [13.536,'Keep apart through the long wait',[A,'clutch',sea]],
      [13.704,'Force down a little food for strength',[A,'study',port]],
      [13.818,'Ned reappears with final instructions',[L,'hush',A,.424,-.764],[A,'listen',L]],
      [13.918,'Indicate the waiting boat and moonless hour',[L,'point',[-8,1]],[A,'lower',L]])
    r.hide(L,13.063,visit)
    fog(r,[1,.381,-12],seaAt,back+.213)
    const flash=r.s.scene.getObjectByName('Electrical storm') as PointLight
    r.frame(p=>flash.intensity=12*arc(p,deck,back))
    const food=parcel(r,'bundle');show(r,food,eat,visit);hold(r,food,A,eat,visit)
    r.cue(A,(p,g,pose)=>{g.rotation.z+=.214*sin(38*p)*arc(p,deck,wait)-.06*arc(p,visit,hour);return pose})
    splash(r,[0,-.94,-4.731],deck,back,2.477)
  },
  farewell(r) {
    r.script(
      [14,'Hurry to the compass without time to answer Ned',[A,'walk']],
      [14.266,'Check the deep northerly run',[A,'lower',port,-1.793,-1.159]],
      [14.417,'Commit the treasures beneath glass to memory',[A,'point',[-3.6,-2],-2.415,-1.419]],
      [14.678,'Turn from the works of nature to the masterpieces',[A,'listenUp',[4.6,-1],-.517,-1.312]],
      [14.812,'Linger under the luminous ceiling',[A,'lower',[3.5,-2],1.517,-1.154]],
      [14.927,'Tear himself away and return to his room',[A,'lower',door,3.693,.946]])
  },
  notes(r) {
    const [,take,store,listen,step,bed,replay,face,eyes,chord,realise]=r.script(
      [15,'Fasten heavy sea clothes beside the baggage',[A,'clutch',port]],
      [15.076,'Collect the notes together',[A,'kneel',[0,-.623]]],
      [15.125,'Secure the roll inside the coat',[A,'clutch',door]],
      [15.42,'Listen at the captain’s door',[A,'lower',[-4.8,1.6],-4.119,1.483]],
      [15.493,'Stop at the unmistakable sound of steps',[A,'brace',[-4.8,1.6]]],
      [16.147,'Return to bed to still the agitation',[A,'sleep',0,-3.09,-1.48,.512]],
      [16.474,'Relive the dives and the long imprisonment',[A,'sleep',0,-3.09,-1.48,.512]],
      [16.887,'Recoil from the magnified memory of Nemo',[A,'sitWeep',1.39,-2.357,-1.63,.047]],
      [17.377,'Close the eyes and hold the head in both hands',[A,'sitWeep']],
      [18.18,'Listen to the distant organ',[A,'sit',1.249]],
      [19.272,'Realise that the captain blocks the only route',[A,'clutch',[-4.8,1.6],-1.996,-.586]])
    property(r,A,'roll',take)
    r.frame(p=>{
      const notes=r.part(A,'Nautilus · Property · roll')
      const parent=r.part(A,p>=store?'chest':'rightHand')
      if(parent!==notes.parent)parent.add(notes)
      notes.position.set(p>=store?.097:0,p>=store?.013:0,p>=store?.106:0)
      notes.rotation.z=p>=store?.33:0
      r.part(A,'head').rotation.y+=.17*arc(p,listen,step)+.26*arc(p,bed,replay)-.34*arc(p,chord,realise)
    })
    const glow=r.s.lightAt(-3.11,2.23,-1.271,0x67b1bc,0,4)
    r.frame(p=>glow.intensity=8*arc(p,replay,face)+2*arc(p,eyes,chord))
  },
  enough(r) {
    const [,open,creep,stop,see,,end,sigh,rise,approach,sob,last]=r.script(
      [20,'Pause on the threshold as ten approaches',[A,'clutch',[-4.8,1.61]],[N,'piano']],
      [21.406,'Turn the door carefully on its hinges',[A,'pull',door,4.144,1.472]],
      [22.087,'Creep a step at a time towards the music',[A,'walk']],
      [22.226,'Stop to still the heart',[A,'clutch',N,2.917,1.135]],
      [22.638,'Recognise the player in total darkness',[A,'listen',N,1.536,1.272]],
      [23.133,'Cross the carpet without disturbing him',[A,'walk']],
      [23.93,'Reach for the opposite door to the library',[A,'pull',[-4.8,1.63],-4.189,1.539]],
      [24.196,'A sigh stops Aronnax with his hand out',[A,'brace',N],[N,'sitWeep']],
      [24.307,'Nemo rises in the strip of library light',[N,'lower',A,-.262,-.168]],
      [24.516,'Come towards the listener with arms crossed',[N,'walk']],
      [24.747,'His breast swells with sobs',[N,'clutch',A,-2.628,1.024],[A,'lower',N]],
      [25.327,'Murmur the last appeal and fall silent',[N,'weep',A]],
      [26.392,'Aronnax shrinks from the unasked question',[A,'bow',N]])
    keyboard(r,20,sigh,[19,18,17,15,17,19,22,21,19,17,18,15])
    const doorG=group(r.s.live,4.67,0,.613)
    box(doorG,0x57382c,.113,2.39,.863,0,1.194,.431)
    r.frame(p=>doorG.rotation.y=-1.481*ease(p,open,creep))
    const light=r.s.lightAt(-4.57,1.927,1.528,0xffdca8,0,7)
    r.frame(p=>light.intensity=4.3*ease(p,end,rise)+.81*arc(p,stop,see))
    r.cue(N,(p,g,pose)=>{
      if(p>=approach&&p<last){
        r.state(N).blocking.right=new Vector3(.119,1.33,.216)
        r.state(N).blocking.left=new Vector3(-.117,1.224,.191)
      }
      g.rotation.z+=.048*sin(19*p)*arc(p,sob,26)
      return pose
    })
  },
  escape(r) {
    const [,enter,ready,hull,lock,close,turn,voices,knife,give,stop]=r.script(
      [27,'Rush through the library and up the top flight',[A,'run',port,-1.447,.849],[L,'kneel',A,.846,-.861],[C,'sit',1.571,-1.107,-.861]],
      [27.746,'Climb through the opening into the boat',[A,'crouch',L,0,-.861]],
      [28.371,'Urge Ned to launch at once',[A,'sitTalk',1.571],[L,'kneel',A]],
      [30.116,'Close the panel in the Nautilus first',[L,'kneel',port],[A,'sit']],
      [30.334,'Turn the false key in its lock',[L,'examine',port]],
      [30.596,'Close the second opening in the boat',[C,'sit',1.57],[L,'kneel',A]],
      [30.812,'Begin unscrewing the retaining bolts',[L,'scoop',[.64,-.41]]],
      [31.201,'The three freeze at the answering voices',[C,'sit',1.74],[A,'sit',1.791],[L,'kneel',A]],
      [31.756,'Produce a dagger under cover of the shouts',[L,'kneel',A]],
      [31.928,'Slip the handle into the professor’s hand',[A,'sit',1.491]],
      [33.628,'Abandon the bolts to listen for the repeated word',[L,'kneel',port],[A,'sit',1.871],[C,'sit',1.937]])
    const {bolts}=lifeboat(r)
    const bottom=put(r.s.live,hatch(),.523,.157,-.647),upper=put(r.s.live,hatch(),.523,.314,-.647)
    for(const panel of [bottom,upper])panel.scale.setScalar(.579)
    const key=put(r.s.live,form('False key',m=>{
      m.rod(brass,[0,-.173,0],[0,.041,0],.011)
      m.rod(brass,[-.041,.041,0],[.041,.041,0],.012)
      m.rod(silver,[0,-.169,0],[.031,-.169,0],.01)
    }),.523,.563,-.647)
    show(r,key,lock,close)
    const spanner=put(r.s.live,form('Pinnace bolt spanner',m=>{
      m.disc(iron,[0,-.021,0],.079,.033,6)
      m.rod(silver,[-.041,0,0],[.138,.007,0],.016)
      m.rod(iron,[.135,.005,0],[.135,.116,0],.021)
    }),.64,.601,-.4)
    show(r,spanner,turn,voices)
    r.reach(L,'right',p=>{
      if(p>=lock&&p<close)return [.523,.602,-.647]
      if(p<turn||p>=voices)return
      const f=ramp(p,turn,voices),theta=5*PI*f
      return [.64+.135*Math.cos(theta),.694+.079*f,-.4-.135*sin(theta)]
    })
    r.frame(p=>{
      bottom.rotation.x=-1.47*(1-ease(p,hull,lock))
      upper.rotation.x=-1.53*(1-ease(p,lock,close))
      upper.rotation.y=2.46*ease(p,close,turn)
      key.rotation.y=PI*ease(p,lock,close)
      spanner.rotation.y=PI*5*ramp(p,turn,voices)
      spanner.position.y=.601+.079*ramp(p,turn,voices)
      for(const b of bolts){
        const f=ramp(p,turn,voices)
        b.rotation.y=f*PI*5
        b.position.y=-.171+.079*f
      }
      r.part(C,'head').rotation.x+=.272*arc(p,enter,ready)-.21*arc(p,voices,stop)
    })
    const blade=weapon(r,'knife')
    show(r,blade,knife);hold(r,blade,L,knife,give);hold(r,blade,A,give)
    join(r,L,A,[.437,.933,-.732],knife+.073,32.136)
  },
  maelstrom(r) {
    const [,water,start,spin,rock,vertical,holdAt,crash,snap,release,impact,black]=r.script(
      [34,'Recognise the repeated warning over the surrounding roar',[L,'sit',-1.571,1.106,-.861],[A,'sit',1.571,0,-.861],[C,'sit',1.571,-1.106,-.861]],
      [34.629,'Look into the meeting waves at the mouth of the gulf',[A,'sit',1.959],[C,'sit',2.27]],
      [35.271,'The Nautilus drags the fastened boat towards the hollow',[L,'sit',-1.916]],
      [36.433,'The track tightens into a dizzy spiral',[A,'sitWeep'],[C,'sit',2.091]],
      [38.221,'Brace against the first severe roll',[L,'sitTalk'],[A,'sit'],[C,'sit']],
      [38.843,'Pitch almost upright together',[C,'sitWeep'],[L,'sit',-2.03]],
      [39.286,'Reach for the bolts to stay with the ship',[L,'sitTalk',-1.177],[A,'sit',.782]],
      [40.312,'The fastening tears at the first crash',[L,'sit',-1.27]],
      [40.437,'Both retaining bolts spring out',[C,'sit',1.53],[A,'sitWeep']],
      [40.671,'Sling the launch from its socket into the hollow',[L,'sitWeep'],[C,'sit',1.839]],
      [41.112,'Aronnax’s head meets the iron crosspiece',[A,'sit']],
      [41.638,'The professor collapses unconscious in the boat',[A,'sitWeep']])
    const {boat,bolts}=lifeboat(r),vortex=r.item('The vortex')
    const other=put(r.s.live,nautilus(false),0,-4.381,-.917)
    other.name='Nautilus at the vortex'
    const knife=weapon(r,'knife')
    hold(r,knife,A,34,crash);show(r,knife,34,crash)
    r.frame(p=>{
      const u=ramp(p,start,crash),jolt=arc(p,rock,holdAt),flight=ramp(p,snap,impact)
      const angle=PI*(.67*ease(p,water,spin)+2.21*ease(p,spin,snap))
      vortex.rotation.y=angle+5*flight
      vortex.position.set(8*sin(angle)*(1-u),-.722,-21+4*u)
      const roll=.216*sin(13*p)*u+1.073*arc(p,rock,vertical+.197)-.411*arc(p,vertical,crash)
      boat.rotation.set(.114*sin(17*p)*u+jolt*.29,.274*sin(angle)+1.439*flight,roll+.334*flight,'YXZ')
      boat.position.set(-2.961*flight,.655+.327*jolt+2.458*arc(p,snap,impact)-1.36*flight,-.861-10.563*flight)
      other.position.set(7*flight,-4.381+.346*jolt,.173-1.41*flight)
      other.rotation.set(.049*sin(17*p)*u,boat.rotation.y-2.873*flight,.168*roll)
      for(const [i,b] of bolts.entries()){
        const jump=ease(p,crash,snap)
        b.position.set((i?1:-1)*(.64+.496*jump),-.092+1.313*arc(p,crash,release),.461-.421*jump)
        b.rotation.z=(i?1:-1)*jump*2.219
        b.visible=p<release
      }
      for(const [id,state] of r.players){
        const g=state.pivot
        const hit=id===A?ease(p,release,impact):0
        const local=new Vector3(g.position.x-.411*hit,g.position.y-.655,g.position.z+.861)
        g.position.copy(boat.localToWorld(local))
        g.rotation.z+=.41*hit
        g.quaternion.premultiply(boat.quaternion)
        g.children[0].visible=false
      }
      const head=r.part(A,'head')
      head.rotation.x+=.518*ease(p,impact,black)
      if(p>=impact){
        const bar=boat.localToWorld(new Vector3(-.892,.542,.121))
        const shift=bar.sub(head.getWorldPosition(new Vector3()))
        r.pivot(A).position.addScaledVector(shift,1-ease(p,impact,black))
      }
      knife.visible=p<crash
      if(knife.visible)knife.position.copy(socket(r,A))
    })
    splash(r,[0,-.742,-8],snap,impact,3.17)
  },
  loffoden(r) {
    const [,wake,hands,rise,embrace,wait]=r.script(
      [1,'Keep watch beside the exhausted survivor',[A,'sitWeep'],[C,'kneel',A],[L,'kneel',A]],
      [2.083,'Aronnax opens his eyes inside the fisherman’s cottage',[A,'sit']],
      [2.607,'Look down at his two hands held by his companions',[C,'kneel',A,-.563,-.937],[L,'kneel',A,.563,-.946],[A,'sit',0]],
      [2.857,'Rise towards them in relief',[A,'lower',C,0,-.43],[C,'lower',A,-.572,-.441],[L,'lower',A,.572,-.441]],
      [2.918,'The three embrace over the foot of the cot',[A,'embrace',0],[C,'embrace',A,-.396,-.296],[L,'embrace',A,.403,-.296]],
      [3.591,'Turn towards the harbour to await the monthly boat',[A,'shade',port,.013,.227],[C,'lower',A,-.681,.37],[L,'point',port,.643,.451]])
    for(const k of signs) {
      const friend=k<0?C:L
      r.reach(friend,'right',p=>p>=hands&&p<rise?[k*.217,.824,-.834]:p>=embrace&&p<wait?[.049*k,1.244,-.576]:undefined)
      r.reach(A,k<0?'right':'left',p=>p>=hands&&p<rise?[k*.217,.829,-.834]:p>=embrace&&p<wait?[.392*k,1.334,-.234]:undefined)
    }
    r.frame(p=>r.part(A,'head').rotation.x+=.227*arc(p,wake,hands))
  },
  revision(r) {
    const [,edit,check,pen,read,route]=r.script(
      [4,'Square the manuscript against the blotter',[A,'sit']],
      [4.291,'Revise the final passage with a quill',[A,'write']],
      [4.583,'Compare the loose sheet with the bound record',[A,'read']],
      [5.163,'Put down the pen at the question of belief',[A,'sit',1.315]],
      [5.37,'Review the evidence once more',[A,'read']],
      [5.85,'Trace the full circuit of the world across the log',[A,'sit',1.571]])
    property(r,A,'pen',edit,pen)
    const proof=parcel(r,'pages')
    track(r,proof,[4,-.42,.811,-.258],[route,-.338,.818,-.271])
    hold(r,proof,A,check,pen,'leftHand');hold(r,proof,A,read,route,'leftHand')
    r.reach(A,'right',p=>p>=route?[-.49,.846,-.27-.649*ease(p,route,6)]:undefined)
  },
  answer(r) {
    const [,survive,manuscript,name,hope,peace,deep,final]=r.script(
      [6,'Look out over the water for the missing ship',[A,'shade',sea]],
      [6.391,'Search the far side of the gulf for any trace of Nemo',[A,'listenUp',[-9,-16]]],
      [7.139,'Raise the record that might yet reach the captain',[A,'study',sea]],
      [7.613,'Turn to the remaining blank beside the unknown name',[A,'lower',port]],
      [8.219,'Imagine the steel spindle clear of the gulf',[A,'point',sea]],
      [8.536,'Let the wish for peaceful exploration replace the memory of revenge',[A,'lower',sea,.124,-1.383]],
      [8.818,'Look down into the depths at the ancient question',[A,'study',port]],
      [9,'Close the notebook and face the open sea alone',[A,'lower',sea]])
    property(r,A,'notebook',manuscript)
    const reflection=ball(r.s.live,0xacc5cb,4.51,.036,.563,0,-.461,-17)
    reflection.name='Uncertain glimmer'
    show(r,reflection,hope,deep)
    track(r,reflection,[hope,-9,-.36,-13],[peace,1,-.411,-16],[deep,14,-.494,-22])
    r.frame(p=>{
      r.part(A,'head').rotation.y+=.28*arc(p,survive,name)
      r.part(A,'Nautilus · Property · notebook').rotation.x=-.24+.79*ease(p,deep,final)
    })
  },
} satisfies Sheet
