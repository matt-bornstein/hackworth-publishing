import { Group, SkinnedMesh, Vector3 } from 'three'
import { chair } from '../../furniture'
import { bronze, ivory, paint, silver } from '../../furniture/finishes'
import { radial, signs } from '../../furniture/workshop'
import { actorAt } from '../../world/acting'
import { ball, box, group, put } from '../../world/workshop'
import { silt } from './crespo'
import { reefFish } from './life'
import { A,C,L,M,N,S,arc,door,ease,port,ramp,sea,type Sheet } from './log'
import { instrument, specimen } from './navigation'
import { hold, parcel, property, show, track, weapon } from './rigging'
import { focusScope } from './wardrobe'
import { fixture, form, zero } from './yard'

const {sin,cos,PI}=Math
const patient='Seaman'

export const coral={
  timor(r) {
    const [,,,,test,reading,deep]=r.script(
      [1,'Fail to count the rapid screw revolutions',[A,'sit',1.57]],
      [2.55,'Plot a safe line between two reefs',[A,'write']],
      [4.349,'Trace speculative bearings to south and west',[A,'read']],
      [5.563,'Lose sight of land as speed slackens',[A,'sit',1.91]],
      [6.151,'Nemo brings his temperature experiment to the chart',[N,'study',A,.781,-.432],[A,'sit',1.57]],
      [6.846,'Read the directly connected thermometer',[N,'point',[.23,-1.2]]],
      [7.338,'Repeat the reading at six descending stations',[A,'write'],[N,'lower',A]])
    r.hide(N,1,test)
    instrument(r,[.101,1.197,-1.124],p=>1.337-1.719*ease(p,reading,deep)+.19*sin(52*p)*arc(p,deep,7.861))
  },
  sparks(r) {
    const [,drift,glow,flash,porpoise,sword,small]=r.script(
      [8,'Stand at the pane with the screw stopped',[A,'lower',port],[C,'shade',port],[L,'listen',A]],
      [9.366,'Strain to make out a shadow in the unlit water',[A,'shade',port,-.176,-2.676],[C,'lower',port,.73,-2.419]],
      [9.629,'The dark shoals ignite around the ship',[A,'brace',port],[L,'point',port]],
      [10.387,'Track the flash through the drifting animalcules',[C,'point',[-3,-5]],[A,'listenUp',port]],
      [12.223,'Follow a porpoise through the light',[L,'shade',[3,-4]],[C,'point',port]],
      [12.445,'A sword strikes the pane; pull the nearest face back',[A,'brace',port,-.213,-2.231],[C,'crouch',port]],
      [12.593,'Smaller fish stripe the luminous wake',[L,'point',[4,-7]],[C,'count',A]],
      [13.602,'Ned selects possibilities for the table',[L,'measure',C],[A,'listen',L]])
    const bed=r.item('Living phosphorus')
    const glowG=r.s.lightAt(0,2.13,-5.71,0x8fefff,0,12)
    r.frame(p=>{
      bed.visible=p>=glow
      glowG.intensity=31*ease(p,glow,10)+62*arc(p,flash,flash+.197)
      glowG.position.x=2.211*sin(11*p)*arc(p,flash,small)
    })
    const swordfish=put(r.s.live,reefFish('bonito'),...zero)
    swordfish.scale.setScalar(2.184)
    const bill=put(swordfish,form('Swordfish bill',m=>m.rod(silver,[.426,.022,0],[.918,.022,0],.031,.002)),...zero)
    bill.name='Swordfish bill'
    track(r,swordfish,[drift,-6,1.681,-11,-1.2],[porpoise,-1.8,1.41,-9,-1.19],[sword,0,1.531,-5.817,-PI/2],[small,3.16,1.728,-8,.231],[13,14,1.141,-9])
    specimen(r,'wrasse',small,12.813,13.217)
    specimen(r,'bonito',small,12.706,13.075,1.736)
  },
  glass(r) {
    const [,formula,enter,lower,pace,stop,stamp,look,fetch,apply,snatch,turn,drop,roll,order]=r.script(
      [15,'Wait for the routine observation in the rising wind',[M,'scan',sea],[A,'listen',M]],
      [15.725,'Change the words of the daily report',[M,'talk',port],[A,'listenUp',M]],
      [15.867,'Nemo appears, glass trained on one bearing',[N,'scan',[-4,-18]]],
      [16.183,'Lower it to question the agitated lieutenant',[N,'lower',M],[M,'warn',N],[A,'shade',sea]],
      [17.102,'Pace the platform without acknowledging Aronnax',[N,'walk']],
      [17.679,'Stop, fold both arms and stare to sea',[N,'clutch',sea,-2.416,-.438],[M,'lower',N]],
      [19.352,'The second stamps as he sweeps his glass',[M,'scan',sea],[N,'walk']],
      [20.218,'Stop at his renewed signal and sight again',[N,'scan',sea,.17,-.268],[M,'point',sea],[A,'lower',N]],
      [20.573,'Aronnax fetches his own telescope',[A,'walk',port,1.817,-.393]],
      [21.172,'Raise it to the eye beside the light cage',[A,'scan',sea,.729,-1.016],[N,'pull',A,.189,-1.29]],
      [21.681,'Nemo snatches the barrel from the raised hand',[N,'pull',A],[A,'brace',N]],
      [22.073,'Wheel about to find the captain rigid with anger',[A,'listen',N],[N,'clutch',sea]],
      [22.788,'The telescope slips from Nemo’s fingers',[N,'brace',sea]],
      [22.934,'Roll it to a stop beside his boot',[A,'lower',N]],
      [23.826,'Recover control and demand obedience',[N,'warn',A],[M,'listen',N]],
      [25.199,'Order the passengers below',[N,'point',port],[A,'bow',N]],
      [27,'Cut off the last question',[N,'hush',A],[A,'lower',port]])
    r.hide(N,15,enter);r.hide(A,fetch,20.712)
    property(r,N,'scope',enter,apply);property(r,M,'scope',stamp,look)
    r.reach(A,'right',p=>p>=apply&&p<snatch?[.714,1.594,-1.431]:undefined)
    r.reach(N,'left',p=>p>=apply&&p<turn?[.657,1.578,-1.481]:undefined)
    r.frame(p=>{
      const tube=r.part(A,'Nautilus · Property · scope')
      tube.visible=p>=20.713
      const parent=p<snatch?r.part(A,'rightHand'):p<drop?r.part(N,'leftHand'):r.s.live
      if(tube.parent!==parent)parent.add(tube)
      tube.position.set(0,0,0)
      if(p<snatch)focusScope(actorAt(r.pivot(A))!)
      else {
        tube.scale.z=2.02
        tube.rotation.set(0,0,0)
        if(p>=drop){
          const f=ramp(p,drop,roll)
          tube.position.set(.191-.274*f,1.131-1.079*f*f,-1.397-.246*f)
          tube.rotation.set(.436*arc(p,drop,roll),1.53*f,5.1*f)
        }
      }
      r.part(M,'thighL').rotation.x-=.437*arc(p,stamp,stamp+.169)
      r.part(N,'head').rotation.x+=.142*arc(p,lower,pace)+.076*arc(p,stop,stamp)
      r.part(A,'head').rotation.y+=.23*arc(p,formula,enter)-.31*arc(p,roll,order)
    })
  },
  bolts(r) {
    const [,,escort,slam]=r.script(
      [28,'Come down to the two men in their cabin',[A,'walk'],[L,'listen',A],[C,'lower',A]],
      [28.682,'Explain the sudden order',[A,'offer',L,.46,-.527],[L,'warn',A]],
      [29.436,'Four sailors close up at the two sides of the door',[L,'walk',door],[C,'listen',door]],
      [30.582,'Cut off Ned’s protest with the sliding panel',[L,'brace',door,3.283,1.418],[A,'clutch',L]],
      [31.313,'Conseil asks for an explanation',[C,'offer',A],[A,'listen',C]],
      [32.277,'Demonstrate the snatching away of the glass',[A,'pull',C],[C,'brace',A],[L,'lower',A,1.437,.183]],
      [33.816,'Break the professor’s brooding by pointing to breakfast',[L,'point',[2,-2]],[A,'listen',L]])
    const gate=box(r.s.live,0x485a62,.12,2.5,.82,4.661,1.25,.218)
    r.frame(p=>gate.position.z=.218+.891*ease(p,escort,slam))
    r.block(gate,.12,.82)
  },
  dream(r) {
    const [,,,meal,dark,ned,conseil,close,dream,still]=r.script(
      [34,'Discover the prepared breakfast',[L,'sitTalk'],[A,'sit'],[C,'sit']],
      [38.484,'Conseil recommends that Aronnax eat while he can',[C,'sitTalk'],[A,'sit']],
      [40.515,'Ned examines the unvaried fare',[L,'sitTalk'],[C,'sit']],
      [43.426,'Eat without another word',[A,'sip'],[C,'sip'],[L,'sip']],
      [44.057,'Lose the light of the globe',[A,'sit'],[C,'sit'],[L,'sit']],
      [44.092,'Ned sinks into immediate sleep',[L,'sitWeep']],
      [44.157,'Conseil follows with an uncharacteristic slump',[C,'sitWeep']],
      [44.528,'Aronnax hears the panels close',[A,'sit',.14]],
      [44.772,'Try to keep the eyelids raised through the hallucination',[A,'sitWeep']],
      [44.967,'Lose consciousness completely',[A,'sit']])
    for(const [id,at] of [[A,dream],[L,ned],[C,conseil]] as const){
      property(r,id,'cup',meal,dark)
      r.frame(p=>{
        const limp=ease(p,at,at+.062)
        const face=r.part(id,'Face') as SkinnedMesh
        r.part(id,'chest').rotation.x+=.38*limp
        r.part(id,'head').rotation.x+=.39*limp
        const blink=face.morphTargetDictionary!.blink
        face.morphTargetInfluences![blink]=Math.max(limp,face.morphTargetInfluences![blink])
      })
    }
    const pulseG=r.s.lightAt(.143,1.927,-.329,0x82adff,0,4)
    r.frame(p=>pulseG.intensity=arc(p,close,still)*(2.2+1.7*sin(151*p)))
  },
  awake(r) {
    const [,,platform,,order,,steward]=r.script(
      [1,'Wake clear-headed and look for a sign of the night',[A,'study',port]],
      [2.423,'Try the door and mount towards daylight',[A,'walk']],
      [3.127,'Consult Ned and Conseil, already waiting',[A,'offer',C,-.601,-.796],[C,'measure',L],[L,'bow',A]],
      [4.367,'Survey the uninterrupted calm of the deck',[L,'shade',sea],[A,'lower',sea]],
      [5.239,'The second emerges with his routine order',[M,'talk',port,1.764,-.573],[C,'listen',M]],
      [6,'Look in vain for the captain',[A,'shade',port],[M,'lower',port]],
      [7.338,'Accept the steward’s silent service',[S,'offer',A,-1.531,-.489],[A,'bow',S]])
    r.hide(M,1,order);r.hide(M,6.34);r.hide(S,1,steward)
    r.hide(C,1,platform);r.hide(L,1,platform)
  },
  doctor(r) {
    const [,enter,bow,walk,sit,rise,take,drop,call]=r.script(
      [8,'Arrange the notes in the quiet saloon',[A,'study',port],[N,'walk',A,3.337,1.341]],
      [8.167,'Nemo appears and receives the professor’s bow',[A,'bow',N],[N,'listen',A,1.127,-.339]],
      [8.26,'Acknowledge him with the slightest inclination',[N,'bow',A],[A,'study',N]],
      [8.68,'Pace restlessly before the instruments',[N,'walk',port,-.496,-1.619]],
      [8.721,'Sit for a moment only',[N,'sit',0,.581,-1.968]],
      [8.75,'Get up again',[N,'lower',A,.591,-1.334]],
      [8.787,'Pick up a book at random',[N,'study',port]],
      [8.828,'Put it down and check the instruments without writing',[N,'point',[3,-3]]],
      [9,'Come directly to Aronnax to ask his profession',[N,'offer',A,.474,-.563],[A,'listen',N]],
      [11.251,'Repeat the question after a long stare',[N,'point',A],[A,'lower',N]],
      [12.539,'Confirm his experience as a surgeon',[A,'offer',N]],
      [15.241,'Ask for help with one of the men',[N,'clutch',A]],
      [19,'Lead the willing doctor out',[N,'point',door,1.43,.321],[A,'bow',N]],
      [20.22,'Follow with a hand to the beating heart',[A,'clutch',N,1.511,.96],[N,'lower',door,2.831,1.317]])
    fixture(r.s,chair(),.581,0,-1.968,0,.51,.52)
    r.hide(N,8,enter)
    property(r,A,'notebook',8,call)
    const book=parcel(r,'pages')
    show(r,book,take,drop);hold(r,book,N,take,drop)
    r.frame(p=>r.part(N,'head').rotation.x+=.234*arc(p,bow,walk)-.12*arc(p,sit,rise))
  },
  patient(r) {
    const [,,lean,unwrap,pulseAt,wrap,turn,,answer,tears,,leave]=r.script(
      [21,'Bring the doctor to the side of the cot',[A,'walk'],[N,'lower',patient],[patient,'sit',0]],
      [22,'Observe the sailor propped against the bolster',[A,'listen',patient,-.661,-.935]],
      [23.038,'Bend over the bandaged forehead',[A,'kneel',patient]],
      [23.296,'Ease the outer wrap loose without disturbing the patient',[A,'examine',patient]],
      [24.376,'Feel the hesitant pulse at the right wrist',[A,'kneel',patient],[N,'clutch',A]],
      [24.827,'Redress the wound and tighten the clean wrap',[A,'examine',patient]],
      [25,'Turn towards the captain for an explanation',[A,'lower',N],[N,'listen',A]],
      [26.523,'Nemo gestures towards the broken lever',[N,'point',door]],
      [30,'Give the prognosis after a final look',[A,'lower',N],[N,'brace',A]],
      [33.139,'A hand contracts before the tears come',[N,'clutch',patient],[A,'listen',N]],
      [33.491,'Nemo weeps beside the bed',[N,'weep',patient],[A,'bow',patient]],
      [35.178,'Dismiss the doctor with a small gesture',[N,'lower',A],[A,'walk',door]],
      [36.079,'Leave Nemo alone with the sailor',[N,'weep',patient],[A,'lower',door,3.513,1.383]])
    const band=put(r.s.live,form('Outer dressing',m=>m.rod(ivory,[-.096,0,0],[.096,0,0],.041)),...zero)
    show(r,band,unwrap,turn);hold(r,band,A,unwrap,turn)
    r.reach(A,'right',p=>p>=pulseAt&&p<wrap?[-.217,.814,-.849]:
      p>=lean&&p<turn?[-.153,1.229+.031*arc(p,unwrap,wrap),-.982]:undefined)
    r.reach(patient,'right',p=>p>=pulseAt&&p<wrap?[-.194,.792,-.849]:undefined)
    r.frame(p=>{
      r.part(patient,'chest').rotation.x+=.033*sin(8*p)*(1-ease(p,answer,leave))
      r.part(N,'head').rotation.x+=.09*arc(p,tears,leave)
    })
    r.hide(A,36.113)
  },
  anotherWalk(r) {
    r.script(
      [37,'Nemo notices the professor coming onto the bridge',[N,'walk'],[A,'listen',N]],
      [38.215,'Offer a second excursion in a level voice',[N,'offer',A,-.491,-.524],[A,'listen',N]],
      [39,'Aronnax gestures towards the companions’ cabin',[A,'point',port]],
      [41.122,'Bow acceptance without raising the fate of the sailor',[A,'bow',N],[N,'lower',A]],
      [42.529,'Direct him to the wardrobe',[N,'point',port]],
      [43.299,'Repeat the offer to both companions',[A,'offer',L],[C,'bow',A,1.563,-.176],[L,'listen',A,.499,-1.84]],
      [43.869,'Ned steps forward willingly this time',[L,'offer',A,.784,-1.591]])
    r.hide(C,37,43.21);r.hide(L,37,43.21);r.hide(N,43.224)
  },
  vermilion(r) {
    const [,march,recognise,fish,reach,withdraw,,lead]=r.script(
      [44,'Fit the lamps and gather at the open double door',[N,'lower',port],[A,'clutch',N],[C,'listen',N],[L,'listen',A]],
      [44.693,'Set out with a dozen sailors behind',[N,'walk'],[A,'walk'],[C,'walk'],[L,'walk']],
      [45.791,'Recognise the first thickets of living coral',[A,'point',port,.091,-.718],[N,'listen',A,-1.352,-.341],[L,'lower',port,-1.961,.261],[C,'listen',A,1.112,-.83]],
      [46.553,'A small fish touches the open flowers',[C,'point',port],[A,'lower',port]],
      [46.691,'The professor extends a hand towards the petals',[A,'reach',port]],
      [46.802,'Withdraw the entire colony into red cups',[A,'brace',port],[C,'lower',port]],
      [47.635,'Compare the neighbouring pink coral',[A,'point',[3,-2]],[L,'shade',[3,-2]]],
      [48.411,'Follow Nemo beneath an arch of stone',[N,'walk'],[A,'walk'],[C,'walk'],[L,'walk']],
      [48.947,'Lanterns pick out the points of the pendants',[N,'listenUp',0,-1.16,2.87],[A,'shade',0,.174,1.741],[L,'lower',0,-1.568,.967],[C,'point',0,1.379,1.329]])
    const buds=group(r.s.live,.186,0,-1.317),petals=group(buds,0,1.134,0)
    petals.name='White coral flowers'
    buds.add(form('Red polyp cups',m=>radial(13,a=>m.rod(paint('lacquer',0xcb493a),zero,[.247*sin(a),1.17,.239*cos(a)],.024,.04))))
    petals.add(form('Withdrawable coral petals',m=>radial(13,a=>radial(7,b=>
      m.bead(ivory,[.247*sin(a)+.04*sin(b),.07,.239*cos(a)+.042*cos(b)],[.019,.047,.019],10,6)))))
    r.frame(p=>{
      petals.scale.y=1-.987*ease(p,reach,withdraw)
      for(let i=1;i<=12;i++){
        const crew=r.item(`Diver ${i}`)
        const n=(i-1)%6,k=i<=6?-1:1
        crew.position.z=-2.741-n*.79+2.31*ease(p,march,recognise)+3.07*ease(p,lead,49)
        crew.position.x=k*(2.32+n*.257)
      }
    })
    specimen(r,'bream',fish-.22,fish,reach,1.237,-1.434,.19)
    r.reach(A,'right',p=>p>=reach&&p<withdraw?[.214,1.211,-1.118]:undefined)
  },
  cross(r) {
    const [,stop,bearers,,dig,hit,carry,lower,pray,cover,stand,farewell,returnAt]=r.script(
      [49,'Come under high branches into the dark glade',[N,'walk'],[L,'walk'],[A,'walk'],[C,'walk']],
      [50.101,'Halt and form a semicircle',[N,'lower',port,-1.641,-.949],[A,'listen',N,-.917,.161],[C,'lower',port,1.237,.267],[L,'listen',N,2.146,-.413]],
      [50.698,'Turn to the four men shouldering an oblong burden',[A,'listen',[0,-2]],[C,'lower',port]],
      [52.318,'Observe the low regular mounds',[A,'point',[-4,-7]],[L,'bow',port]],
      [53.361,'Nemo signals a man forward with his pick',[N,'point',port]],
      [54.226,'The pick strikes flint and scares the fish away',[C,'brace',port],[L,'lower',port]],
      [54.553,'Bring the litter to the open grave',[A,'bow',port],[N,'clutch',port]],
      [54.763,'Lower the linen burden into the earth',[C,'bow',port]],
      [54.856,'Fold arms and kneel together',[N,'kneel',port],[A,'kneel',port],[C,'kneel',port],[L,'kneel',port]],
      [55.112,'Cover the resting place with a small mound',[N,'kneel',port]],
      [55.251,'Rise, take a step nearer the grave',[N,'lower',port,-1.436,-1.537],[A,'listen',port]],
      [55.393,'Kneel once more, hands extended in farewell',[N,'kneel',port],[A,'kneel',port],[C,'kneel',port],[L,'kneel',port]],
      [55.547,'Turn the procession back towards the lantern',[N,'walk'],[A,'walk'],[C,'walk'],[L,'walk']],
      [55.919,'Leave the grave behind beneath the coral vault',[N,'lower',0,-1.296,3.11],[A,'lower',0,-.429,2.532],[C,'lower',0,.643,2.427],[L,'lower',0,1.539,2.183]])
    const bier=put(r.s.live,form('White linen litter',m=>{
      m.bead(ivory,[0,.08,0],[.857,.163,.254],39,19)
      for(const k of signs)m.rod(bronze,[-1.127,0,.221*k],[1.127,0,.221*k],.026)
    }),...zero)
    const mound=ball(r.s.live,0x946955,1.116,.221,.516,0,.012,-2.14)
    const pick=weapon(r,'pick')
    const spark=r.s.lightAt(.271,.179,-1.821,0xffc856,0,2.21)
    show(r,pick,dig,carry)
    const dirt=silt(r,[.359,.044,-2.31])
    r.frame(p=>{
      const approach=ease(p,stop,bearers), advance=ease(p,carry,lower-.041),down=ease(p,lower-.046,pray)
      const z=-4.872+1.21*approach+1.527*advance
      bier.position.set(1.24*(1-advance),1.46-1.843*down,z)
      bier.visible=p>=stop&&p<pray
      mound.visible=p>=cover
      mound.scale.y=.04+.96*ease(p,cover,stand)
      dirt.scale.setScalar(.028+.96*arc(p,dig,carry)+.68*arc(p,cover,stand))
      spark.intensity=7.2*arc(p,hit,hit+.041)
      for(let i=1;i<=12;i++){
        const g=r.item(`Crewman ${i}`)
        if(!(g instanceof Group))continue
        const k=i<=6?-1:1,j=(i-1)%6
        const bearing=j<2&&p>=stop&&p<pray
        const working=i===4&&p>=dig&&p<carry
        const kneeling=p>=pray&&p<stand||p>=farewell&&p<returnAt
        const homeX=k*(2.55+j*.934),homeZ=-3.87+.338*j
        if(bearing)g.position.set(bier.position.x+k*.771,0,z+(j?1:-1)*.557)
        else if(working)g.position.set(.723,0,-1.607)
        else g.position.set(homeX,0,homeZ+4.031*ease(p,returnAt,56))
        g.rotation.y=p>=returnAt?0:Math.atan2(-g.position.x,-2.134-g.position.z)
        const rig=actorAt(g)
        if(!rig)continue
        const reach=(x:number,y:number,z:number)=>rig.root.worldToLocal(new Vector3(x,y,z))
        rig.act(working||kneeling||bearing&&down>.37?'kneel':p>=returnAt?'walk':'idle',p,1,{
          right:bearing?reach(bier.position.x+k*.765,Math.max(.403,bier.position.y),z+(j?1:-1)*.221):
            working?reach(.411,.759-.346*cos(39*(p-hit)),-1.89):
            p>=farewell&&p<returnAt?new Vector3(-.171,.901,.52):undefined,
          steps:4*ease(p,returnAt,56),stroke:approach,snap:true})
        if(working){
          rig.rightHand.getWorldPosition(pick.position)
          pick.rotation.set(2.19+.524*cos(39*(p-hit)),.41,0)
        }
      }
    })
    for(const k of signs) {
      const fish=put(r.s.live,reefFish('wrasse'),...zero)
      fish.scale.setScalar(.32)
      track(r,fish,[dig,k*.8,.71,-2.4],[hit,k*1.11,.55,-2.1],[carry,k*8,2.119,-3.3])
      r.reach(N,k<0?'right':'left',p=>p>=farewell&&p<returnAt?[-1.09+.114*k,1.026,-1.833]:undefined)
    }
  },
  sleep(r) {
    r.script(
      [56,'Come up from the changing room and sit near the binnacle',[A,'sit',1.282,-.719,-.491]],
      [56.814,'Stand when Nemo joins him',[A,'listen',N,-.356,-.487],[N,'listen',A,.73,-.66]],
      [57,'Confirm the sailor’s death',[A,'lower',N]],
      [59,'Ask about the coral cemetery',[A,'point',port],[N,'bow',A]],
      [60.455,'Nemo buries his face in both hands',[N,'weep',A],[A,'lower',N]],
      [60.816,'Indicate the quiet resting place below',[N,'lower',port]],
      [62.238,'Answer gravely and turn back to the water',[N,'listen',sea],[A,'bow',N]])
    fixture(r.s,chair(),-.719,0,-.491,1.282,.492,.492)
    r.hide(N,56,56.739)
  },
} satisfies Sheet
