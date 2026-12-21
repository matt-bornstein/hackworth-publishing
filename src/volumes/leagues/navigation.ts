import { Vector3 } from 'three'
import { bronze } from '../../furniture/finishes'
import { signs, type P } from '../../furniture/workshop'
import { ball, box, glass, group, lit, put } from '../../world/workshop'
import { reefFish, type Fish } from './life'
import { A,C,H,L,M,N,S,arc,door,ease,mix,port,pulse,ramp,sea,type Log,type Sheet } from './log'
import { cable, fog, hold, property, show, track, weapon } from './rigging'
import { launch, nautilus } from './ships'
import type { Player } from './story'
import { form, gauge, iron, zero } from './yard'

const {sin,cos,PI}=Math
const chart:[number,number]=[0,-3.41]

/** A demonstration dial with its own travelling red index and plunger. */
export function instrument(r:Log,at:P,angle:(p:number)=>number) {
  const caseG=put(r.s.live,form('Working repeater',m=>{
    gauge(m,zero,.168,-1.524)
    m.rod(bronze,[0,-.401,-.064],[0,-.107,-.064],.043)
    m.block(iron,[0,-.416,-.059],[.229,.034,.21],.015)
  }),...at)
  const needle=group(caseG,0,0,.039)
  needle.name='Live index'
  box(needle,0xb23c24,.007,.118,.009,0,.039,0)
  const key=ball(caseG,0xe4a336,.035,.034,.039,.199,0,0)
  key.name='Electric plunger'
  r.frame(p=>needle.rotation.z=angle(p))
  return key
}

/** Plot a course directly on the wall chart. The actor and the instrument
 * converge on the same point instead of waving at an arbitrary wall. */
export function trace(r:Log,id:Player,...points:[number,number,number][]) {
  const mark=ball(r.s.live,0xd28c3e,.026,.026,.029,0,0,0)
  mark.name='Dividers on the chart'
  const loc=(p:number):P=>{
    const i=Math.max(0,points.findLastIndex(([at])=>at<=p))
    const a=points[i],b=points[i+1]??a,u=ease(p,a[0],b[0])
    return [mix(a[1],b[1],u),mix(a[2],b[2],u),-3.31]
  }
  const first=points[0][0],last=points.at(-1)![0]
  r.reach(id,'right',p=>p>=first&&p<last?loc(p):undefined)
  r.frame(p=>{mark.position.set(...loc(p));mark.visible=p>=first&&p<last})
}

export function specimen(r:Log,kind:Fish,from:number,mid:number,to:number,y=1.55,z=-5.44,length=.77) {
  const fish=put(r.s.live,reefFish(kind),0,0,0)
  fish.name=`At the glass · ${kind}`
  fish.scale.setScalar(length)
  show(r,fish,from,to)
  track(r,fish,[from,-5.7,y-.107,z-1.29,-.21],[mid,0,y,z],[to,6,y+.35,z-1.43,.48])
  r.frame(p=>fish.rotation.y+=.128*sin(29*ramp(p,from,to)))
  return fish
}

export const navigation={
  battery(r) {
    const [,meter,,silent,light,salt,pumps,clock,speed]=r.script(
      [1,'Sweep the wall instruments from thermometer to chronometer',[N,'point',[-2.6,3.42]],[A,'listen',N]],
      [2.784,'Identify the depth needle among the gauges',[A,'point',[0,-2.6],.763,-1.89],[N,'listen',A,-.71,-1.96]],
      [3.32,'Follow the outside pressure to its reading',[N,'point',[0,-2.6]],[A,'lower',N]],
      [6,'Hold a hand still before revealing the agent',[N,'hush',A]],
      [7.877,'Connect the first bank of sodium cells',[N,'pull',[0,-2.79],-.344,-2.029],[A,'brace',N]],
      [11.668,'Pick out the salt constituent from the sea-water sample',[N,'count',A],[A,'study',N]],
      [13.349,'Demonstrate the pump reservoirs with both hands',[N,'measure',A],[A,'listen',N]],
      [13.876,'Compare the electric clock with the hour of ten',[N,'point',[0,-2.69]],[A,'shade',[0,-2.6]]],
      [15.716,'Read fifteen miles an hour from the screw repeater',[N,'lower',[0,-2.66]],[A,'point',[0,-2.6]]],
      [16,'Aronnax includes all three displaced powers on his fingers',[A,'count',N]])
    instrument(r,[.219,1.339,-2.655],p=>.113+.39*ease(p,meter,silent)+1.37*ease(p,clock,speed))
    const lamp=r.s.lightAt(-.27,1.46,-2.38,0x8affff,0,4)
    r.frame(p=>lamp.intensity=3*ease(p,light,8)+1.2*arc(p,salt,pumps))
  },
  telegram(r) {
    const [,,ladder,,seal,loose,send]=r.script(
      [17,'Rise and summon Aronnax aft',[N,'offer',A],[A,'bow',N]],
      [18.532,'Show the succession of tight partitions',[N,'point',door],[A,'measure',door]],
      [19.678,'Find the hooked ladder in the central well',[N,'point',[3,-2],1.71,-.663],[A,'listenUp',[3,-2],.631,-.412]],
      [21,'Look up to the boat in its recess',[A,'point',[3,-2]],[N,'listen',A]],
      [24.586,'Mime closing the inner screw hatch',[N,'pull',[3,-2],2.281,-1.16],[A,'lower',N]],
      [24.753,'Undo the bolts and send the tender up',[N,'listenUp',[3,-2]],[A,'shade',[3,-2]]],
      [28.487,'Touch the wire that summons the Nautilus',[N,'point',[3,-2]],[A,'bow',N,1.424,-.513]],
      [29,'Follow the returning electrical signal down the well',[A,'lower',[3,-2]]])
    const boat=put(r.s.live,launch(),0,0,0)
    boat.scale.setScalar(.154)
    show(r,boat,ladder)
    track(r,boat,[seal,2.68,1.528,-1.642],[loose,2.68,2.728,-1.642],[send,2.68,2.823,-1.642],[30,2.68,1.603,-1.642])
    show(r,cable(r,'Tender telegraph',()=>new Vector3(2.615,1.18,-1.69),()=>boat.position.clone(),.006),ladder)
  },
  kettle(r) {
    const [,mess,galley,furnace,water,doorway]=r.script(
      [30,'Pass the stair on the way to the galley',[N,'walk'],[A,'walk']],
      [30.186,'Catch Ned and Conseil devouring breakfast',[L,'offer',C,-2.18,.86],[C,'study',L,-1.091,1.023],[A,'listen',L,-.36,.254]],
      [30.33,'Turn in between the stores',[N,'point',[2.9,-2.7],1.48,-.521],[A,'lower',N,.214,-.38]],
      [30.546,'Inspect the electric heat below the pans',[A,'kneel',[2.9,-2.7],1.946,-1.535],[N,'lower',A,1.131,-1.488]],
      [30.788,'Follow the distiller’s flow into the receiver',[N,'point',[2.88,-2.67]],[A,'study',N]],
      [31.347,'Stop before the shut berthroom door',[A,'listen',door,2.861,.844],[N,'lower',A,3.973,1.423]])
    for(const id of [C,L] as const){r.hide(id,30,mess);r.hide(id,galley)}
    const liquid=ball(r.s.live,glass(0x8ddcee,.49),.056,.091,.056,2.446,1.21,-2.092)
    const coil=r.s.lightAt(2.843,.77,-2.139,0xff7934,0,3)
    r.frame(p=>{
      coil.intensity=2.3*ease(p,galley,furnace)
      liquid.scale.y=.01+ease(p,water,doorway)
    })
  },
  dynamo(r) {
    const [,cells,lever,rpm,,doubt,aft]=r.script(
      [32,'Cross the fourth partition into the engine room',[N,'walk'],[A,'listenUp',port]],
      [32.688,'Indicate the banks producing electricity',[N,'point',[-3,-3],-1.608,-1.171],[A,'shade',[-3,-3]]],
      [33.481,'Transfer the motion to the geared lever',[N,'pull',[2.7,-2.67],1.596,-1.102],[A,'lower',N]],
      [33.853,'Follow the spinning axle to the screw',[N,'point',[2.7,-2.67]],[A,'point',[2.7,-2.67],.633,-1.119]],
      [35,'Signal the maximum speed',[N,'measure',A]],
      [36.429,'Aronnax mimes steering, climbing and diving',[A,'measure',N],[N,'listen',A]],
      [37.611,'Hesitate and lead him back to the study',[N,'point',door,2.136,.392],[A,'bow',N]])
    for(const k of signs) {
      const shaft=r.item(`Coupling · ${2.71*k}`)
      r.frame(p=>shaft.rotation.z=k*(6*(p-cells)+16*ease(p,lever,rpm)+29*ease(p,rpm,doubt)+9*ease(p,doubt,aft)))
    }
  },
  drawing(r) {
    const [,profile,,double,fill,thrust,drain,press,jet]=r.script(
      [1,'Spread the hull section on the low table',[N,'sit'],[A,'sit']],
      [2.319,'Measure the cylinder and tapered ends',[N,'sitTalk']],
      [3.316,'Mark the intended waterline',[A,'sit',N]],
      [4.269,'Distinguish inner from outer plates',[N,'sit',A],[A,'read']],
      [7.803,'Open the reservoir taps to submerge the model',[N,'sitTalk'],[A,'sit']],
      [10.635,'Aronnax gestures upward against the displacement',[A,'sitTalk']],
      [13.862,'Drain the extra tanks to bring her back up',[N,'sitTalk']],
      [17.466,'Demonstrate the weight on a pump at depth',[A,'sitTalk']],
      [18.47,'Recall the two jets that deluged the frigate',[N,'sitTalk']],
      [21,'Lean forward for the rest of the explanation',[A,'read']])
    const model=put(r.s.live,nautilus(false),0,.71,-.518)
    model.scale.setScalar(.011)
    r.frame(p=>{
      model.position.y=.734-.124*pulse(p,fill,thrust,drain-.43,drain)+.097*arc(p,press,jet)
      model.rotation.y=.196*arc(p,profile,double)
    })
    r.reach(N,'right',p=>p>=profile&&p<thrust?[-.412,.742,-.356+.123*arc(p,profile,double)]:undefined)
  },
  lens(r) {
    const [,planes,dive,surface,,lens,lamp,scotia,ram]=r.script(
      [22,'Show the wheel and rudder acting horizontally',[N,'pull',A],[A,'listen',N]],
      [22.444,'Hold hands out like the two inclined planes',[N,'measure',A]],
      [22.751,'Cant both planes for a diagonal dive',[N,'lower',A],[A,'lower',N]],
      [22.88,'Ship the screw and shoot vertically upwards',[N,'listenUp',port],[A,'point',port]],
      [24.413,'Outline the glazed pilot house',[N,'measure',port]],
      [26.729,'Compare the thickness of the pressure lenses',[A,'count',N],[N,'offer',A]],
      [28.313,'Throw the reflector beam out beyond the windows',[N,'point',port],[A,'shade',port]],
      [29.714,'Aronnax connects the light to the Scotia collision',[A,'point',N],[N,'listen',A]],
      [32.681,'Demonstrate the defensive thrust against the frigate',[N,'pull',A],[A,'brace',N]],
      [34.903,'Nemo claims his three offices, hand to chest',[N,'clutch',A],[A,'bow',N]])
    const beam=r.s.lightAt(-1.42,1.793,-4.362,0xb9ffff,0,16)
    r.frame(p=>beam.intensity=38*ease(p,lamp,scotia)+23*arc(p,scotia,ram))
    r.reach(N,'left',p=>p>=planes&&p<lens?[-.779,1.274-.368*arc(p,planes,surface)+.347*arc(p,dive,24),-.966]:undefined)
  },
  island(r) {
    const [,parts,shaft,bow,assemble,fire,ash]=r.script(
      [35,'Return to the secret island workshops',[N,'point',[6,7]],[M,'listen',N],[H,'kneel',[0,-2]]],
      [36.181,'Bring in the keel from one side',[H,'pull',[0,-2]],[M,'lower',[0,-2]]],
      [36.279,'Offer the shaft from the other side',[M,'pull',[0,-2]],[N,'lower',M]],
      [36.671,'Complete the orders under different names',[N,'count',H],[H,'point',[0,-2]]],
      [38.417,'Bring the last iron members together',[H,'kneel',[0,-2]],[M,'kneel',[0,-2]]],
      [38.673,'Withdraw the men and set the workshops ablaze',[N,'warn',[6,7]],[M,'brace',[6,7]],[H,'shade',[6,7]]],
      [38.931,'Leave scorched ground and no standing workshop',[N,'lower',[6,7]]])
    for(const k of signs) {
      const beam=put(r.s.live,form('Forged keel member',m=>m.block(iron,zero,[1.62,.18,.271],.036)),0,0,0)
      track(r,beam,[parts,k*3,.119,-2],[shaft,k*1.59,.41,-2],[bow,k*1.31,.198,-1.82],[assemble,k*.807,.11,-1.82])
      show(r,beam,parts,fire)
      const glow=r.s.lightAt(k*6.8,2.51,7.21,0xff7824,0,11)
      for(let j=0;j<9;j++){
        const plume=ball(r.s.live,lit(j%2?0xffad35:0xf47511),.414,1.72,.43,k*6.8+cos(j)*1.12,1.71,7.21+sin(j))
        r.frame(p=>{
          const burn=pulse(p,fire,fire+.08,ash,39)
          plume.visible=burn>0
          plume.scale.y=burn*(1.78+.38*sin(j+p*91))
          glow.intensity=71*burn
        })
      }
    }
  },
  riches(r) {
    r.script(
      [39,'Ask the cost at close quarters',[A,'count',N],[N,'listen',A]],
      [40.319,'Reckon the iron by the ton',[N,'count',A],[A,'lower',N]],
      [40.839,'Include the artwork with a sweeping arm',[N,'point',[-4,-1]],[A,'shade',[-4,-1]]],
      [43,'Lean closer over the question of personal wealth',[A,'offer',N,-.436,-.555],[N,'listen',A]],
      [44.391,'Measure a debt the size of France',[N,'measure',A]],
      [45.148,'Aronnax falls back under the scale of the answer',[A,'brace',N,-.793,-.29],[N,'lower',A]])
  },
  oceans(r) {
    const [,land,oceans,pacific,noon,press,rise,stop]=r.script(
      [1,'Round both hands to show the globe of water',[A,'measure',N],[N,'listen',A]],
      [2.405,'Bring the mountain tops above the imagined surface',[A,'point',chart]],
      [3.806,'Locate the five oceans on the planisphere',[A,'count',chart,.38,-2.746],[N,'listen',chart,-.907,-2.237]],
      [4.144,'Cross the Pacific from its western shore',[A,'point',chart]],
      [5.707,'Nemo prepares to fix the point of departure',[N,'lower',[-1,-2.91],-1.16,-2.186],[A,'listen',N]],
      [6.069,'Press the electric call three times',[N,'pull',[-1,-2.91]]],
      [6.347,'The pumps send the depth needle back',[A,'point',[-1,-2.86]],[N,'listen',A]],
      [6.936,'Stop at the surface and signal arrival',[N,'offer',A]])
    const key=instrument(r,[-1.27,1.322,-2.796],p=>1.249-2.68*ease(p,rise,stop))
    const depression=(p:number)=>.027*sin(3*PI*ramp(p,press,rise))**2
    r.frame(p=>key.position.z=-depression(p))
    r.reach(N,'right',p=>p>=press&&p<rise?[-1.072,1.32,-2.751-depression(p)]:undefined)
    r.reach(A,'right',p=>p>=land&&p<oceans?[.376,1.34+.32*arc(p,land,oceans),-3.279]:
      p>=pacific&&p<noon?[.32+.36*ease(p,pacific,noon),1.431,-3.257]:undefined)
  },
  noon(r) {
    const [,,,,take,fixed,report]=r.script(
      [8,'Climb the last iron rungs to the platform',[A,'pull',N,.771,-1.169,-.36],[N,'lower',sea]],
      [9.416,'Feel the overlap of the reptile-like plating',[A,'kneel',port,.426,-1.49]],
      [10.587,'Follow the outline from launch to glazed cages',[A,'point',[12,0]],[N,'shade',sea]],
      [11.566,'Check the clear horizon for obstructions',[A,'shade',sea],[N,'study',sea]],
      [12.062,'Bring the sextant to the eye',[N,'scan',sea]],
      [12.513,'Hold the altitude without a tremor',[N,'scan',sea],[A,'listen',N]],
      [13,'Lower the instrument to announce noon',[N,'lower',A]])
    property(r,N,'sextant',take-.564)
    r.reach(N,'right',p=>p>=take&&p<report?[-.594,1.53+.144*ease(p,take,fixed),-.859]:undefined)
    r.reach(N,'left',p=>p>=fixed&&p<report?[-.794,1.563,-.83]:undefined)
  },
  current(r) {
    const [,bow,leave,fix,,,arrive]=r.script(
      [14,'Take a last backward glance at the yellow sea',[A,'sit',1.57],[N,'point',chart]],
      [15.751,'Nemo bows over the charts',[N,'bow',A]],
      [15.918,'Retire and leave Aronnax to his studies',[N,'lower',door,4.271,1.441],[A,'sit']],
      [16.791,'Place a finger on the crossing of latitude and longitude',[A,'read']],
      [17.452,'Trace the boundaries of the great currents',[A,'write']],
      [18.35,'Follow the Black River past Asia into the Pacific',[A,'sit']],
      [18.908,'The companions appear at the entrance',[L,'listenUp',A,3.817,1.133],[C,'listen',A,4.458,1.817],[A,'sitTalk',1.321]])
    r.hide(N,leave);r.hide(L,14,arrive);r.hide(C,14,arrive)
    r.reach(A,'right',p=>p>=fix&&p<arrive?[-.519,.811,-.39-.401*ease(p,fix,arrive)]:undefined)
    r.frame(p=>r.part(A,'head').rotation.y+=.424*arc(p,bow,fix))
  },
  palace(r) {
    r.script(
      [19,'Ned and Conseil stop dead among the treasures',[L,'listenUp',[-4,-1]],[C,'shade',[4,-1]],[A,'listen',L]],
      [21.203,'Aronnax beckons both men in',[A,'offer',C],[L,'walk'],[C,'walk']],
      [22.453,'Ned counts out possible crew strengths',[L,'count',A,-.639,-.712],[C,'listen',L,.494,-1.834]],
      [23.683,'Check the plan of seizing the ship',[A,'hush',L],[C,'point',[4,-1]]],
      [24.648,'Gesture towards the blind iron walls',[L,'measure',port],[A,'listen',L]],
      [25.371,'Kill the ceiling light; protect the eyes',[A,'shade',port],[L,'clutch',A],[C,'brace',port]],
      [26.624,'Listen motionless for the sliding plates',[A,'listen',port],[C,'listen',port]],
      [27,'Ned braces for the worst',[L,'brace',port]])
  },
  shoals(r) {
    const [,glassAt,,step,,fish,classify,close]=r.script(
      [28,'Light pours through both opening shutters',[A,'brace',port],[L,'listenUp',port],[C,'shade',port]],
      [28.613,'Put one hand near the copper-bound glass',[A,'pull',port,-.26,-3.143]],
      [30.497,'Look down through layer after layer',[C,'lower',port,1.592,-1.774]],
      [31.418,'Draw in close as at an aquarium',[L,'lower',port,.714,-2.767],[C,'point',port,1.587,-2.86]],
      [32,'Turn a triumphant glance on Ned',[A,'offer',L]],
      [35.281,'Pursue the green wrasse and striped fish with a finger',[A,'point',port],[L,'shade',port]],
      [36.23,'Ned names each swimmer and Conseil counts the orders',[L,'point',port],[C,'count',L]],
      [37.094,'The panels close and interrupt their inspection',[A,'brace',port],[L,'lower',A],[C,'listen',A]],
      [37.542,'Read compass, pressure, log and clock in succession',[A,'count',[3,-2],-.273,-1.715]])
    specimen(r,'wrasse',glassAt,step,fish)
    specimen(r,'bonito',35.181,35.512,classify,1.322)
    specimen(r,'bream',fish,classify,close,1.714)
    r.reach(A,'right',p=>p>=glassAt&&p<32?[-.157,1.34,-3.646]:undefined)
  },
  ink(r) {
    r.script(
      [38,'Withdraw from the saloon to supper',[A,'sit']],
      [38.455,'Taste the turtle soup and then the surmullet',[A,'sip']],
      [39.118,'Open the evening reading',[A,'read']],
      [39.203,'Take up the pen and add the day’s observations',[A,'write']],
      [39.332,'Rest the pen and turn towards the couch',[A,'sit',1.918]],
      [39.591,'Stretch out as the current carries the ship on',[A,'sleep',0,-3.169,-1.639,.539]])
    property(r,A,'pen',39.203,39.332)
  },
  journal(r) {
    const [,,,closed,,visit,,write]=r.script(
      [1,'Wake after twelve hours and let Conseil chatter',[A,'sit',1.57],[C,'talk',A,.997,-.61]],
      [2.466,'Look round the deserted study',[A,'sit',1.918]],
      [3.257,'Read the dried sea plants in the great herbals',[A,'read']],
      [4.571,'Look towards the stubbornly closed panels',[A,'sit',1.982]],
      [5.273,'Note speed, course and depth',[A,'write']],
      [6.411,'The companions join the watch for the absent captain',[L,'lower',door,1.617,.419],[C,'listen',A,.938,-.79],[A,'sit',1.57]],
      [7.253,'Conseil acknowledges their liberty',[C,'offer',A],[L,'listen',C]],
      [8.185,'Begin the journal on eelgrass paper',[A,'write'],[L,'listen',A]])
    r.hide(C,2,visit);r.hide(L,1,visit)
    property(r,A,'pen',write)
    r.frame(p=>r.part(A,'head').rotation.y+=.31*arc(p,closed,5))
  },
  salute(r) {
    const [,,sun,steps,glassAt,call,leave,again]=r.script(
      [9,'Climb into the morning air',[A,'walk',sea]],
      [10.701,'Rest by the projection of the pinnace',[A,'lower',sea,-1.611,.218]],
      [11.17,'Look into the dawn as fog clears',[A,'shade',sea]],
      [12.274,'Begin a salute, expecting the captain',[A,'salute',M],[M,'walk',sea,2.82,-1.089]],
      [12.53,'The second sweeps his glass without acknowledging it',[M,'scan',[-14,-13],.286,-1.041],[A,'lower',M]],
      [12.764,'Turn back towards the hatch and deliver the formula',[M,'talk',[3,-1.84],1.977,-1.494]],
      [15.165,'Descend at the end of the report',[M,'crouch',port,2.71,-1.78,-.64],[A,'listen',M]],
      [16.33,'The same two men return next morning',[M,'scan',sea,.624,-1.318],[A,'listen',M,-.893,-.484]],
      [16.669,'Repeat the report without a sign of Nemo',[M,'talk',[3,-1.84]]])
    r.hide(M,9,steps);r.hide(M,leave+.16,again)
    fog(r,[0,.63,-11],sun,steps)
    r.cue(M,(p,g,pose)=>{if(p>=glassAt&&p<call)g.rotation.y+=1.491*ease(p,glassAt,call);return pose})
  },
  invitation(r) {
    r.script(
      [17,'Return together to the professor’s cabin',[A,'walk',door],[L,'listen',A],[C,'listen',A]],
      [17.471,'Find the addressed paper on the desk',[A,'lower',[3,-3],2.859,-2.154],[L,'point',A,1.684,-1.434]],
      [17.613,'Open it impatiently',[A,'study',[3,-3]]],
      [20.29,'Read the proposal for a hunt with companions',[A,'study',L,.52,-.849],[C,'listen',A,-.616,-.873]],
      [22,'Ned comes forward at the word hunt',[L,'offer',A,1.331,-.338]],
      [24.349,'Look towards the prospect of land',[L,'point',door],[C,'listen',L]],
      [25.461,'Read the letter a second time',[A,'study',C]],
      [26.463,'Ned maps an escape in the air and imagines venison',[L,'measure',A],[A,'lower',L]])
    property(r,A,'paper',17.518)
  },
  crespo(r) {
    r.script(
      [28,'Bring both companions to the planisphere',[A,'walk'],[L,'listen',A],[C,'listen',A]],
      [29.251,'Put a finger on the isolated rock',[A,'point',chart,-.241,-2.831],[L,'lower',chart,.621,-2.119],[C,'shade',chart,-1.246,-2.162]],
      [29.761,'Compare the course with the starting point',[A,'measure',chart]],
      [30,'Show the small mark to both men',[A,'point',chart],[C,'lower',A]],
      [32.141,'Ned shrugs and turns away with Conseil',[L,'measure',A],[C,'walk',door]],
      [32.894,'Both leave the professor behind',[C,'lower',door,4.691,1.317],[L,'lower',door,3.786,1.361]],
      [33.263,'The silent steward brings supper',[S,'offer',A,1.154,-.188],[A,'bow',S,.051,-.396]])
    trace(r,A,[29.251,-.127,1.667],[29.761,.091,1.438],[30,-.127,1.667],[31,-.127,1.667])
    r.hide(S,28,33);r.hide(C,32.894);r.hide(L,33.034)
  },
  air(r) {
    const [,,,eat,liquor,,air,,lamp,gun,ballAt,rise,call]=r.script(
      [34,'Aronnax senses that the ship is still',[A,'listen',N,1.49,.49],[N,'sit']],
      [35.171,'The captain gets up and bows at last',[N,'bow',A,-1.496,-.387]],
      [36.482,'Take the places set for breakfast',[A,'sit',-1.57,.96,-.481],[N,'sit',1.57,-.964,-.448]],
      [37.387,'Eat enough for a very long excursion',[A,'sip'],[N,'sitTalk']],
      [38.617,'Nemo adds a few fermented drops',[N,'sit'],[A,'sit']],
      [41.086,'Check a hasty interruption',[N,'sitTalk'],[A,'sit']],
      [43.72,'Trace the old breathing line up to the pump',[N,'sitTalk']],
      [47.578,'Show the reservoir straps and paired hoses',[A,'sitTalk'],[N,'sitTalk']],
      [51.69,'Illustrate the steady glow of the electric lantern',[N,'sitTalk'],[A,'sit']],
      [53.493,'Settle the question of powder and compressed air',[N,'sitTalk']],
      [63.349,'Measure out the tiny glass cartridges',[N,'sitTalk'],[A,'read']],
      [64.432,'Aronnax rises, ready to take his gun',[A,'lower',N,1.524,-.346],[N,'offer',A,-1.483,-.218]],
      [65.416,'Call Ned and Conseil on the way aft',[A,'point',door,2.416,1.071],[N,'walk',door,3.331,1.474],[L,'listen',A,1.659,.486],[C,'bow',A,.711,1.267]])
    r.hide(C,34,call);r.hide(L,34,call)
    for(const id of [N,A] as const)property(r,id,'cup',eat,air)
    r.reach(N,'left',p=>p>=liquor&&p<39?[-.434,1.023,-.573]:p>=air&&p<47?[-.71,1.431,-.643]:undefined)
    const light=r.s.lightAt(-.43,1.19,-.54,0x95efff,0,2.37)
    r.frame(p=>light.intensity=2.74*arc(p,lamp,gun))
    const cartridge=ball(r.s.live,glass(0xccfaff,.81),.017,.024,.017,0,0,0)
    show(r,cartridge,ballAt,rise);hold(r,cartridge,N,ballAt,rise)
    const rifle=weapon(r,'gun');show(r,rifle,rise);hold(r,rifle,A,rise)
  },
} satisfies Sheet
