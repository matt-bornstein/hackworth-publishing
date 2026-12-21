import { Group, Vector3 } from 'three'
import { chair } from '../../furniture'
import { ivory, walnut } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { actorAt } from '../../world/acting'
import { ball, put } from '../../world/workshop'
import { moveCanoes } from './boats'
import { rifle, trawl } from './crespo'
import { wings } from './flight'
import { A,C,L,N,arc,door,ease,port,pulse,ramp,sea,type Log,type Sheet } from './log'
import { instrument } from './navigation'
import { castOff, fog, hold, join, parcel, property, show, socket, track } from './rigging'
import { launch } from './ships'
import { outcrop, palm } from './terrain'
import { fixture, form, oak, zero } from './yard'

const {sin,cos,PI}=Math

export function keyboard(r:Log,from:number,to:number,notes:number[]) {
  const key=(p:number,side:number)=>notes[Math.min(notes.length-1,Math.floor(ramp(p,from,to)*notes.length))]+side
  for(const side of [-7,0]){
    r.reach(N,side===0?'right':'left',p=>p>=from&&p<to?
      [-1.192,.838,-.581-(key(p,side)-17)*.038]:undefined)
  }
  for(const i of new Set(notes.flatMap(n=>[n,n-7]))){
    const ebony=r.item(`Ebony ${i}`)
    r.frame(p=>ebony.position.y=.803-(p>=from&&p<to&&(i===key(p,0)||i===key(p,-7))?.013:0))
  }
}

function beach(r:Log,from:number,to:number) {
  for(let j=-2;j<=2;j++) {
    r.item(`Canoe ${j}`).visible=false
    const ledge=put(r.s.live,outcrop('limestone'),3.73*j,-2.19,-8.94)
    ledge.scale.set(3.16,1.75,3.3)
    r.frame(p=>{
      const g=r.item(`Island elder ${j+3}`)
      g.visible=p>=from&&p<to
      const approach=pulse(p,from,from+.331,to-.49,to)
      g.position.set(3.71*j,-.476,-12.22+4.46*approach)
      g.rotation.y=Math.atan2(-3.71*j,-g.position.z)
      ledge.position.y=-3.038+.815*approach
      if(g instanceof Group)actorAt(g)?.act(j===0?'listen':'reach',p,1,{steps:approach,stroke:approach,snap:true})
    })
  }
}

export const gilboa={
  coconut(r) {
    const [,stamp,,beat,breakAt,drink,,stop,,jaw]=r.script(
      [1,'Feel solid ground after two months at sea',[L,'lower',port],[A,'listenUp',port],[C,'bow',port]],
      [1.289,'Ned stamps a claim into the earth',[L,'brace',port]],
      [2.415,'Look up into the suspended hammocks of vines',[A,'shade',port],[C,'listenUp',port]],
      [3.437,'Strike fruit down from the palm',[L,'strike',[-1.51,-1.8],-1.179,-1.253]],
      [3.624,'Break a nut on the ground',[L,'kneel',[-1.03,-1.63]],[C,'scoop',port]],
      [3.704,'Pass halves round for the milk',[L,'study',C],[C,'study',L],[A,'study',L]],
      [6.551,'Lay claim to a cargo for the Nautilus',[L,'point',[4,-4]]],
      [10.282,'Check Ned before he strips another tree',[A,'warn',L,.13,-1.12],[L,'listen',A]],
      [11.435,'Conseil assigns three places in the boat',[C,'count',A]],
      [14.771,'Ned works his jaws at the implied danger',[L,'clutch',C]],
      [17.493,'Retreat from the supposed man-eater',[C,'brace',L,1.071,-.023],[A,'bow',C]],
      [19.577,'Demand real game and resume the search',[C,'point',[3,4]],[L,'shade',[3,4]]])
    fixture(r.s,palm(),-1.619,0,-1.913,0,.419,.41)
    const fruit=parcel(r,'fruit')
    track(r,fruit,[beat,-1.39,3.55,-1.71],[breakAt,-1.09,.17,-1.576])
    hold(r,fruit,L,drink,stop)
    r.frame(p=>{
      r.part(L,'thighL').rotation.x-=.59*arc(p,stamp,stamp+.25)
      r.part(L,'head').rotation.x+=.112*sin(24*p)*arc(p,jaw,16)
    })
  },
  bread(r) {
    const [,,beg,fire,choose,bring,slice,done,taste]=r.script(
      [20,'Make a slow search beneath the forest arches',[L,'walk'],[A,'shade',[3,-3]],[C,'lower',port]],
      [21.576,'Find the seedless breadfruit',[L,'point',[-2,-2],-1.21,-.619],[C,'shade',[-2,-2]]],
      [23.314,'Ask permission to make the first pie',[L,'offer',A],[A,'bow',L]],
      [26.107,'Kindle dry sticks at the focus of the lens',[L,'kneel',port,-.67,-1.101]],
      [26.416,'Test the best fruits for ripeness',[C,'scoop',port,.859,-.856],[A,'study',C]],
      [27.247,'Pass a fruit into the cook’s hand',[C,'kneel',L,.463,-1.166],[L,'kneel',C,-.478,-1.142]],
      [27.699,'Cut thick slices and lay them on the embers',[L,'scoop',port],[C,'lower',port]],
      [31.409,'Turn the dark roasted side to reveal the white crumb',[L,'examine',A]],
      [32.337,'Aronnax tastes the first piece',[A,'study',L],[L,'listen',A]],
      [34.304,'Conseil marks the hour',[C,'count',L]],
      [36.282,'Start back to the boat',[C,'point',[6,-5]],[L,'lower',C]])
    const fruit=parcel(r,'fruit')
    show(r,fruit,choose,slice)
    hold(r,fruit,C,choose,bring);hold(r,fruit,L,bring,slice)
    join(r,L,C,[0,.633,-1.161],bring-.162,bring+.089)
    const lens=parcel(r,'coin')
    show(r,lens,beg,fire+.156);hold(r,lens,L,beg,fire+.156)
    const bit=ball(r.s.live,0xf0bd71,.122,.046,.061,0,.751,-2.13)
    show(r,bit,slice,33);hold(r,bit,L,done,taste);hold(r,bit,A,taste,33)
  },
  sago(r) {
    const [,load,palmAt,leave,hail]=r.script(
      [37,'Carry yams and beans back through the forest',[L,'lower',port],[A,'scoop',port],[C,'kneel',[0,-.621]]],
      [38.143,'Stow the burden beside the other provisions',[L,'kneel',[0,-.621]],[C,'pull',L]],
      [38.759,'Ned catches sight of another stand of palms',[L,'point',[-4,2]],[A,'shade',[-4,2]]],
      [39.214,'Push off under the weight of the day’s harvest',[C,'brace',port],[L,'pull',port]],
      [39.447,'Hail the deserted metal cylinder',[A,'warn',sea],[C,'shade',sea]],
      [39.862,'Lower the provisions on board and turn in',[L,'kneel',port],[A,'bow',L]])
    const kit=parcel(r,'bundle')
    track(r,kit,[load,-.164,.591,-.517],[palmAt,.081,.601,-.581])
    hold(r,kit,L,37,load)
    const boat=put(r.s.live,launch(),...zero)
    track(r,boat,[leave,0,-.028,-6.421],[hail,2,.044,-19],[40,6,.04,-22])
  },
  parrots(r) {
    const [,land,ford,king,wood,,flight]=r.script(
      [40,'Examine the boat at the deserted ship’s side',[L,'shade',sea],[A,'lower',L],[C,'listen',L]],
      [41.503,'Run before the waves to the beach',[L,'run'],[C,'walk'],[A,'walk']],
      [42.271,'Ned takes a long stride through the ford',[L,'walk',0,-1.371,.391],[A,'walk',0,.406,-.78],[C,'walk',0,1.191,-.413]],
      [42.557,'Flush a kingfisher beyond reach',[L,'point',port,-1.272,1.773],[A,'shade',port,.53,.112],[C,'lower',port,1.437,.147]],
      [43.641,'Look up into the noisy wood',[C,'listenUp',port],[L,'pull',port]],
      [46.637,'Conseil objects to shooting parrots',[C,'warn',L],[L,'listen',C]],
      [49.688,'Follow the bright crossing of the lories',[A,'point',[-3,-2]],[L,'shade',[4,-3]]])
    const birdG=r.item('Forest bird')
    track(r,birdG,[land,1,.33,-2.152],[ford,1,.331,-2.152],[king,6,3,-3.2],[wood,-3,3.51,-1.87],[flight,1,2.66,-2.78],[50,6,4,-3.1])
    rifle(r,L,ford)
  },
  plumes(r) {
    const [,soar,,miss,shot,down,cook,,turn]=r.script(
      [50,'Search the canopy for the missing species',[A,'scan',port],[C,'shade',port],[L,'lower',A]],
      [51.339,'Follow an undulating flight into the wind',[A,'scan',[4,-2]],[L,'pull',port]],
      [52,'Recognise the long plumes',[A,'point',port]],
      [53.827,'Fire in vain as the birds climb',[L,'brace',port],[C,'pull',port]],
      [54.365,'Conseil lines up a double shot',[C,'pull',[-1,-3]],[A,'listen',C]],
      [54.484,'Two pigeons fall together',[C,'brace',port],[L,'scoop',port]],
      [54.733,'Turn the skewer while Ned prepares bread',[C,'kneel',port],[A,'lower',C]],
      [56.168,'Ned presses for four-footed game',[L,'measure',A]],
      [58.356,'Turn downhill towards the sea',[C,'point',[5,-4]],[A,'shade',[5,-4]]])
    const plume=r.item('Forest bird')
    track(r,plume,[soar,-4,2.1,-2.26],[52,1,3.11,-2.657],[miss,3,3.141,-3.115],[54,8,5,-5])
    for(const k of signs) {
      const pigeon=wings(r,k<0?'pigeon':'woodpigeon',54.143,shot,5)
      show(r,pigeon,54.143,55)
      track(r,pigeon,[54.143,k*3.66,3.421,-4.183,-k*.53],[shot,k*.74,2.86,-3.517],
        [down,k*.819,.144,-2.033,0,k*1.231],[cook,k*.24,.66,-2,0,k*1.55])
    }
    const skewer=put(r.s.live,form('The pigeon spit',m=>m.rod(oak,[-.626,0,0],[.626,0,0],.017)),0,.671,-2)
    show(r,skewer,cook,55)
    rifle(r,C,miss,cook);rifle(r,L,soar,down)
    property(r,A,'scope',50,turn)
  },
  nutmeg(r) {
    const [,bend,lift,returnAt,,explain,nuts,exam]=r.script(
      [59,'Conseil leads under the sago trees',[C,'walk'],[A,'shade',port],[L,'lower',A]],
      [59.741,'Bend suddenly under the nutmeg tree',[C,'scoop',port,-.113,-1.751]],
      [59.839,'Lift the living prize and call out',[C,'examine',A]],
      [59.949,'Return to Aronnax with the bird',[C,'offer',A,-.43,-.74],[A,'listen',C,.574,-.641]],
      [63.47,'Invite a closer examination',[C,'study',A],[A,'offer',C]],
      [65.512,'The bird cannot keep its balance',[C,'lower',A],[A,'brace',C]],
      [67.358,'Indicate the fallen nutmegs to Ned',[C,'point',L],[L,'warn',C]],
      [69.129,'Turn the powerless bird to inspect the throat',[A,'study',C],[C,'listen',A]],
      [70.679,'Follow both trailing plumes to their tips',[A,'measure',C]])
    const prize=r.item('Forest bird')
    track(r,prize,[59,-.113,0,-2.251],[bend,-.113,0,-2.251])
    hold(r,prize,C,lift,exam);hold(r,prize,A,exam)
    join(r,C,A,[.057,1.211,-.68],exam-.105,exam+.089)
    r.frame(p=>prize.rotateZ(-.42*ease(p,returnAt,explain)+.235*sin(5*p)*arc(p,explain,nuts)))
    for(let i=0;i<9;i++)ball(r.s.live,0x8c492a,.043,.048,.037,.021+.33*sin(3*i),.041,-2.317+.26*cos(i))
  },
  pouch(r) {
    const [,fire,drop,,flush,shoot,stop,returnAt]=r.script(
      [71,'Ned keeps watching the lower branches',[L,'pull',port],[A,'lower',L],[C,'shade',port]],
      [71.216,'Shoot as the wild hog breaks cover',[L,'brace',port],[C,'point',port]],
      [71.558,'The hog falls; set aside six portions',[L,'kneel',port],[A,'lower',port]],
      [71.929,'Resume the hunt on either side of the thicket',[L,'walk'],[C,'walk']],
      [72.284,'Beat the bushes and send the herd bounding',[L,'pull',port,-.872,-.97],[C,'pull',[3,-3],1.41,-.77]],
      [72.832,'Stop the leaders in mid-bound',[C,'brace',port],[L,'brace',port]],
      [73.59,'Count the fallen game aloud',[L,'count',A],[A,'lower',port]],
      [74.713,'Carry the provisions back for supper',[L,'offer',C],[C,'scoop',port]])
    const boar=put(r.s.live,form('Bari-outang',m=>{
      m.bead(walnut,[0,.43,0],[.573,.319,.254],29,16)
      m.bead(walnut,[.523,.416,0],[.274,.247,.209])
      m.bead(oak,[.748,.354,0],[.128,.112,.174])
      for(const k of signs){
        for(const j of signs)m.rod(walnut,[k*.311,.269,j*.148],[k*.326,.021,j*.154],.061,.047)
        m.rod(ivory,[.637,.306,k*.171],[.716,.438,k*.17],.029,.004)
        m.bead(walnut,[.491,.621,k*.144],[.069,.119,.078])
      }
    }),...zero)
    track(r,boar,[71,-3,0,-2.164],[fire,0,0,-2.63],[drop,.31,.219,-2.521,0,0,1.59])
    show(r,boar,71,flush)
    for(let i=0;i<5;i++){
      const g=r.item(`Wallaby ${i}`)
      show(r,g,flush,returnAt)
      const end=shoot+.139*i
      r.frame(p=>{
        const t=ramp(p,flush,end)
        g.position.set(i*1.012-3.61+t*2.84,.571*Math.abs(sin(PI*t*(2+i%3)))+.163*ease(p,end,end+.07),-2.38-.27*i)
        g.rotation.set(1.42*ease(p,end,end+.073),1.2+.219*i,0)
      })
    }
    rifle(r,L,71,stop);rifle(r,C,flush,stop)
    property(r,L,'scarf',stop)
  },
  picnic(r) {
    const [,grill,eat,,stay,stone,land]=r.script(
      [75,'Gather at the usual mooring',[L,'lower',port],[C,'shade',sea],[A,'listen',L]],
      [75.719,'Turn the cutlets over the hot coals',[L,'scoop',port,.657,-1.149],[C,'kneel',port]],
      [76.411,'Pass the fruit and fermented milk between them',[C,'examine',L],[L,'kneel',C],[A,'kneel',L,1.453,-.432]],
      [77,'Conseil proposes a night ashore',[C,'kneel',A]],
      [78.379,'Ned enlarges the plan into permanent escape',[L,'kneel',C]],
      [79.127,'A stone arcs out of the trees',[A,'kneel',[0,6]]],
      [79.532,'It hits the sand between their feet',[L,'kneel',[0,6]],[C,'kneel',[0,6]]])
    const food=parcel(r,'fruit')
    track(r,food,[grill,.49,.731,-2.02],[eat,.53,.663,-1.68])
    hold(r,food,L,eat,stay);hold(r,food,C,stay)
    const rock=parcel(r,'stone')
    show(r,rock,stone)
    castOff(r,rock,stone,land,[1.361,1.63,5],[-.117,.052,-.628],.832)
  },
  picnicEnds(r) {
    const [,,shot,hit,rise,run,appear,,load,leave]=r.script(
      [1,'Freeze over the food while Ned finishes his mouthful',[A,'kneel',[0,6]],[L,'kneel',[0,6]],[C,'kneel',[0,6]]],
      [2.289,'Conseil looks up for the stone’s source',[C,'listenUp',[0,6]]],
      [3.078,'A second stone flies straight at his hand',[C,'lower',[0,6]]],
      [3.291,'Knock away the morsel',[C,'brace',[0,6]]],
      [3.703,'All three stand and shoulder guns',[C,'pull',[0,6]],[A,'pull',[0,6]],[L,'pull',[0,6]]],
      [6.243,'Aronnax calls a retreat to the water',[A,'run'],[C,'run'],[L,'scoop',port]],
      [7.34,'A party appears among the trees with slings',[L,'run'],[A,'run',port,1.433,-1.279]],
      [9.194,'Ned catches up, encumbered with provisions',[A,'lower',port,3.741,-3.519],[C,'lower',port,4.816,-3.382],[L,'brace',port,2.641,-3.137]],
      [9.391,'Load, launch and take the oars',[A,'pull',port],[C,'pull',port],[L,'lower',port]],
      [9.528,'The boat clears the beach; the platform stays empty',[A,'shade',sea],[L,'point',sea]])
    const rock=parcel(r,'stone'),food=parcel(r,'fruit')
    show(r,rock,shot,rise)
    const target:[number,number,number]=[-.137,1.154,-1.317]
    r.reach(C,'right',p=>p>=shot&&p<hit?target:undefined)
    castOff(r,rock,shot,hit,[1.2,1.6,6],target,.721)
    hold(r,food,C,1,hit)
    castOff(r,food,hit,rise,target,[.49,.112,-1.541],.166)
    for(const id of [C,L,A] as const)rifle(r,id,rise,run)
    for(const k of signs){
      const pack=parcel(r,'bundle')
      track(r,pack,[load,4.97,.428,-5.146],[leave,5.41,.33,-5.714],[10,1,.12,-16])
      show(r,pack,run)
      hold(r,pack,L,run,load,k<0?'leftHand':'rightHand')
    }
    r.frame(p=>{
      for(let i=1;i<=7;i++) {
        const g=r.item(`Island elder ${i}`)
        g.visible=p>=appear
        g.position.z=6.031-10.954*ease(p,appear,9.841)
      }
    })
    const boat=put(r.s.live,launch(),...zero)
    track(r,boat,[load,5,.346,-5.27],[10,1,.057,-16])
    show(r,boat,load)
    for(const [i,id] of ([A,C,L] as const).entries())r.cue(id,(p,g,pose)=>{
      if(p<load)return pose
      const departure=ramp(p,load,10)
      g.position.lerp(new Vector3(5-4*departure+(i-1)*1.129,.25-.23*departure,-5.27-10.73*departure),ease(p,load,leave))
      g.rotation.y=0
      return p>=leave?'sit':pose
    })
  },
  blackKeys(r) {
    const [,,,touch,shudder,,,stops,keys,retire]=r.script(
      [10,'Come in from the mooring to the sound of chords',[A,'walk',N,2.693,.813],[N,'piano']],
      [11.528,'Stand beside the absorbed organist',[A,'listen',N,.441,-.192]],
      [12,'Call without a response',[A,'offer',N]],
      [14.433,'Touch the captain’s hand at the manual',[A,'lower',N,-.69,.193],[N,'piano']],
      [15.091,'Nemo shudders and turns on the stool',[N,'sitTalk',-.34],[A,'brace',N]],
      [19.251,'Answer the warning with an ironic sweep',[N,'sitTalk',A],[A,'lower',N,.347,.176]],
      [22,'Count at least a hundred',[A,'count',N],[N,'sit',A]],
      [23.393,'Set the fingers against the stops',[N,'piano',-1.57]],
      [24.047,'Run a tune over only the lower black keys',[N,'piano',-1.57],[A,'listen',N]],
      [24.361,'Leave the absorbed captain to his reverie',[A,'walk',door]],
      [24.627,'Aronnax leaves the saloon behind',[A,'shade',door,4.328,1.652]])
    join(r,A,N,[-.872,1.037,-.179],touch,shudder,true)
    r.reach(N,'left',p=>p>=stops&&p<keys?[-1.21,1.104,.116]:undefined)
    r.cue(N,(p,g,pose)=>{g.rotation.z=.087*sin(42*p)*arc(p,shudder,15.54);return pose})
    keyboard(r,keys,25,[19,21,22,21,19,18,17,18,19,22,21,19])
    r.hide(A,retire+.292)
  },
  tidePool(r) {
    r.script(
      [25,'Look towards the island from the stranded deck',[A,'shade',sea],[C,'lower',port],[L,'listen',A]],
      [26.387,'Climb on deck as dawn clears the mist',[A,'listenUp',sea]],
      [27.16,'Notice the people walking on the exposed coral',[A,'shade',sea],[C,'point',port]],
      [27.847,'Follow the nearest man in his leaf mantle',[A,'lower',port],[L,'shade',port]],
      [28.318,'Withhold fire pending a hostile act',[A,'hush',L],[L,'lower',A]],
      [29.73,'Decline the invitation from shore',[A,'bow',sea],[C,'listen',A]],
      [30.451,'Ned turns his back on the unused boat',[L,'clutch',C,-.149,.383]])
    fog(r,[0,.184,-8],26.272,26.845);beach(r,27.071,31.79)
  },
  left(r) {
    const [,returnAt,drag,haul,reach,grab,display,spiral,hand]=r.script(
      [31,'Ned sorts provisions as the water rises',[A,'lower',sea],[L,'scoop',port],[C,'listen',A]],
      [31.286,'The exposed coral empties and disappears',[A,'shade',sea],[L,'kneel',port]],
      [32.116,'Conseil brings the light drag',[C,'pull',sea,.927,-1.656],[A,'lower',C]],
      [33.42,'Lift the catch of apparently ordinary shells',[C,'brace',port],[A,'kneel',port,-.118,-1.489]],
      [33.672,'Plunge an arm into the meshes',[A,'scoop',port],[C,'lower',A]],
      [33.843,'Bring up an olive and cry out',[A,'examine',C],[C,'brace',A]],
      [37.314,'Hold the find up to the light',[A,'study',C,-.53,-.832],[C,'lower',A,.427,-.967]],
      [39.471,'Turn it against the usual direction',[A,'offer',C],[C,'study',A]],
      [42.717,'Place the left-handed rarity in Conseil’s hand',[C,'offer',A],[A,'offer',C]])
    beach(r,30.3,returnAt)
    r.hide(L,drag)
    trawl(r,drag,haul)
    property(r,A,'shell',grab)
    r.reach(A,'right',p=>p>=reach&&p<grab?[.023,.288,-1.992]:undefined)
    join(r,A,C,[-.054,1.23,-.938],hand-.26,43)
    r.frame(p=>{
      const shell=r.part(A,'Nautilus · Property · shell')
      r.part(p>=hand?C:A,'rightHand').add(shell)
      shell.rotation.z=PI*ease(p,display,spiral)
    })
  },
  canoes(r) {
    const [,launchAt,breakAt,aim,shot,amulet,,,ring,close,arrows]=r.script(
      [43,'Study the olive in Conseil’s palm',[C,'study',A,-.414,-.822],[A,'lower',C,.491,-.862]],
      [43.279,'A sling stone flies from the reef',[C,'offer',A]],
      [43.404,'The olive shatters in his hand',[C,'brace',sea],[A,'clutch',C]],
      [43.596,'Conseil raises his gun at the slinger',[C,'pull',[-6,-11]],[A,'reach',C]],
      [43.819,'The shot leaves before Aronnax can intervene',[C,'brace',[-6,-11]]],
      [43.92,'Break only the string of amulets',[A,'warn',C]],
      [46,'Aronnax lowers the muzzle',[A,'lower',C],[C,'listen',A]],
      [47.321,'Conseil grasps his own shoulder',[C,'clutch',A]],
      [48.153,'Discover the ring of outriggers',[A,'shade',sea],[C,'point',[-10,-12]]],
      [48.696,'Follow their cautious approach',[A,'point',[-4,-9]],[C,'lower',sea]],
      [49.586,'Duck as arrows land on the plates',[C,'crouch',sea],[A,'brace',sea]])
    moveCanoes(r,42.32,close+.524)
    const stone=parcel(r,'stone')
    const mark:[number,number,number]=[-.021,1.218,-.916]
    show(r,stone,launchAt,aim);castOff(r,stone,launchAt,breakAt,[-6,1.332,-10],mark,.73)
    property(r,C,'shell',43,breakAt)
    r.reach(C,'right',p=>p<breakAt?mark:undefined)
    rifle(r,C,aim,46)
    for(const k of signs){
      const piece=parcel(r,'pearl')
      piece.scale.setScalar(.54)
      show(r,piece,breakAt);castOff(r,piece,breakAt,aim,mark,[k*.486,.037,-.782],.13)
    }
    const dart=parcel(r,'stone')
    dart.scale.setScalar(.32);show(r,dart,shot,amulet)
    r.frame(p=>{
      const target=r.item('Island elder 2').getObjectByName('elbowL')!.getWorldPosition(new Vector3())
      dart.position.copy(socket(r,C)).lerp(target,ramp(p,shot,amulet))
    })
    for(let i=0;i<9;i++) {
      const arrow=put(r.s.live,form('Reed arrow',m=>m.rod(oak,[0,-.47,0],[0,.47,0],.008)),...zero)
      show(r,arrow,arrows+.016*i)
      castOff(r,arrow,arrows+.016*i,49.826+.016*i,[i-4,1.234,-8],[(i-4)*.42,.131,-2.621+.237*sin(i)],1.42)
    }
    r.frame(p=>r.part(A,'head').rotation.y+=.34*arc(p,ring,close))
  },
  algebra(r) {
    const [,enter,,ring,close,press,shut]=r.script(
      [50,'Knock at the captain’s door',[A,'strike',[-4.8,1.6],-3.913,1.451],[N,'write']],
      [51,'Cross to the engrossed mathematician',[A,'walk',N,1.91,.43],[N,'write']],
      [53.548,'Interrupt his pen at the urgent report',[N,'sitTalk'],[A,'bow',N,.838,-.564]],
      [54.481,'Describe the surrounding canoes',[A,'measure',N]],
      [57.28,'Nemo settles on closing the hatches',[N,'sitTalk']],
      [59.553,'Depress the electrical button',[N,'sit'],[A,'lower',N]],
      [60.307,'Acknowledge the closed panels',[N,'sitTalk']],
      [63.426,'Aronnax indicates the future path through an open hatch',[A,'point',door]],
      [66.418,'Nemo refuses to endanger the islanders',[N,'sitTalk'],[A,'listen',N]])
    const key=instrument(r,[-.488,.838,-.349],p=>1.17*ease(p,press,shut))
    r.frame(p=>key.position.z=-.026*arc(p,press,60))
    r.reach(N,'left',p=>p>=close&&p<shut?[-.449,.86,-.319]:undefined)
    property(r,N,'pen',enter,ring)
  },
  prediction(r) {
    r.script(
      [67,'Detain the departing professor with a gesture',[N,'sitTalk',1.57,-.576,-.516],[A,'listen',N,1.814,.441]],
      [67.209,'Invite him to sit and describe the hunt',[A,'sit',-1.57,.676,-.516],[N,'sitTalk']],
      [69.625,'Pause over d’Urville’s unexpected fate',[N,'sitWeep'],[A,'sit']],
      [70.338,'Spread a chart between the two chairs',[N,'read'],[A,'read']],
      [71.728,'Contrast the hurricane with an unmoving study',[N,'sitTalk']],
      [72.138,'Rise to predict the exact moment of floating',[N,'point',A,-.372,.358],[A,'sitTalk']],
      [73.41,'Bow dismissal; Aronnax withdraws',[N,'bow',A],[A,'lower',door,1.21,.369]])
    for(const k of signs)fixture(r.s,chair(),k<0?-.576:.676,0,-.516,-k*1.57,.49,.49)
    const map=parcel(r,'pages');show(r,map,70,72.138);hold(r,map,N,70,72.138)
  },
  ceiling(r) {
    r.script(
      [74,'Conseil waits for the result of the interview',[C,'offer',A],[A,'listen',C]],
      [75.591,'Enjoin trust and sleep',[A,'hush',C],[C,'bow',A]],
      [78.385,'Describe the pie and leave the room',[C,'measure',A],[A,'lower',C]],
      [79.083,'Lie awake as feet stamp on the deck overhead',[A,'sleep',0,-3.164,-1.661,.544]],
      [80.146,'Rise before the emergency air is released',[A,'listenUp',port,-1.79,-.764]],
      [81.251,'Work till noon without a sign of the captain',[A,'lower',[3,-3],2.971,-2.16]])
    r.hide(C,79)
    r.frame(p=>r.part(A,'head').rotation.y+=.36*sin(23*p)*arc(p,79.317,80))
  },
  clock(r) {
    r.script(
      [82,'Time the approach of high tide against the saloon clock',[A,'study',[-3,3]]],
      [83.227,'Feel a warning vibration underfoot',[A,'brace',port]],
      [84.512,'Nemo enters with five minutes left',[N,'walk',A,3.592,1.502],[A,'listen',N]],
      [85,'Announce departure',[N,'offer',A,.63,-.71]],
      [87.391,'Indicate the reopened hatches',[N,'point',door],[A,'brace',N]],
      [89.45,'Shrug at the mention of the islanders',[N,'measure',A]],
      [92.37,'Show how a man could jump down the opening',[A,'lower',N],[N,'listen',A]],
      [97.371,'Lead Aronnax to the stair',[N,'point',door,1.631,.433],[A,'listen',N,.474,.134]])
    r.hide(N,82,84.37)
    r.cue(A,(p,g,pose)=>{g.rotation.z+=.034*sin(p*62)*arc(p,83,84);return pose})
  },
  afloat(r) {
    const [,faces,hand,recoil,more,rush,grasp,fall,rub,float]=r.script(
      [98,'Watch the opening from the foot of the stair',[L,'shade',[3,-2]],[C,'listenUp',[3,-2]],[A,'listen',N],[N,'lower',L]],
      [99.184,'Faces appear at the upper landing',[A,'brace',[3,-2]],[L,'point',[3,-2]]],
      [99.457,'A hand touches the live rail',[N,'point',[3,-2]]],
      [99.723,'The first man springs away',[C,'brace',[3,-2]]],
      [100.171,'The following hands retreat in succession',[C,'measure',L],[A,'shade',[3,-2]]],
      [101.285,'Ned rushes the stair',[L,'run',[3,-2]]],
      [101.638,'Close both fists on the conductor',[L,'pull',[2.74,-1.4],2.244,-1.181]],
      [101.841,'Throw him clear and flat on his back',[L,'sleep',1.61,2.049,-.619],[A,'brace',L],[C,'lower',L]],
      [104.414,'Kneel to rub the injured arms',[A,'kneel',L,.246,-.932],[C,'kneel',L,1.153,.046]],
      [105.166,'Rise with the last wave and leave the coral bed',[A,'listenUp',N],[C,'brace',port],[L,'kneel',C],[N,'point',door]])
    const flash=r.s.lightAt(2.729,1.184,-1.367,0x92efff,0,5)
    r.reach(L,'right',p=>p>=grasp&&p<fall?[2.733,1.202,-1.358]:undefined)
    r.reach(L,'left',p=>p>=grasp&&p<fall?[2.733,1.391,-1.445]:undefined)
    r.frame(p=>{
      flash.intensity=27*(arc(p,hand,recoil)+arc(p,more,100.737)+arc(p,grasp,fall))
      for(let j=1;j<=4;j++){
        const g=r.item(`Island elder ${j}`)
        const from=j===1?hand:more+(j-2)*.151
        g.visible=p>=faces&&p<from+.528
        g.position.set(3.236,1.68-1.241*pulse(p,faces,from,from+.043,from+.436),-1.766-.234*j)
        g.rotation.z=.48*arc(p,from,from+.29)
        if(g instanceof Group){
          const rig=actorAt(g)
          if(rig)rig.act('reach',p,1,{steps:0,snap:true,stroke:0,right:rig.root.worldToLocal(new Vector3(2.733,1.69,-1.573))})
        }
      }
      r.part(L,'head').rotation.z+=.188*sin(38*p)*arc(p,rush,rub)
      for(const {pivot} of r.players.values())pivot.rotation.z+=.05*arc(p,float,105.631)
    })
  },
} satisfies Sheet
