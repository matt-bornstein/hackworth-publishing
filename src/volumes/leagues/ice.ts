import { Group, Vector3 } from 'three'
import { chair } from '../../furniture'
import { brass } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { actorAt } from '../../world/acting'
import { ball, box, glass, group, put } from '../../world/workshop'
import { trawl } from './crespo'
import { wings } from './flight'
import { animal } from './life'
import { A,C,H,L,M,N,arc,door,ease,port,pulse,ramp,sea,type Log,type Sheet } from './log'
import { instrument,specimen,trace } from './navigation'
import { cable,hold,join,parcel,property,show,socket,track,weapon } from './rigging'
import type { Player } from './story'
import { bloom,outcrop } from './terrain'
import { form,iron,zero } from './yard'

const {PI,sin}=Math

function ice(r:Log,w:number,h:number,depth:number,name='Wall of ice') {
  const block=put(r.s.live,outcrop('ice'),...zero)
  block.scale.set(w,h,depth)
  block.name=name
  return block
}

function hew(r:Log,id:Player,take:number,strikes:number[],layDown:number) {
  const tool=weapon(r,'pick')
  show(r,tool,take,layDown)
  hold(r,tool,id,take,layDown)
  const work=(p:number)=>{
    const i=strikes.findIndex(at=>p<=at)
    const a=i===0?take:strikes[i<0?strikes.length-1:i-1],b=i<0?layDown:strikes[i]
    const u=ramp(p,a,b)
    return i===0?ease(u,0,1):i<0?1-ease(u,0,1):1-arc(u,0,1)
  }
  r.reach(id,'right',p=>{
    if(p<take||p>=layDown)return
    const q=work(p)
    return r.pivot(id).localToWorld(new Vector3(-.142,1.211-.517*q,.344+.134*q)).toArray()
  })
  r.frame(p=>{
    if(p>=take&&p<layDown)tool.rotateX(.234+2.386*work(p))
  })
}

/** Lamps remain belted when a cutter takes up the pick. The released
 * block is buoyant; remove its floor obstruction as soon as it clears. */
function trench(r:Log,loose:number,ceiling:number,advance:number,closing:number) {
  const block=r.item('Excavated ice')
  r.frame(p=>{
    const lift=ease(p,loose,ceiling)
    block.position.set(.431*lift,7.3*lift,-2.091-.913*lift)
    block.rotation.z=.479*lift
    for(const [id,{pivot}] of r.players){
      const head=r.part(id,'hips')
      const lamp=r.part(id,'Nautilus · Property · lamp')
      if(lamp.parent!==head)head.add(lamp)
      lamp.position.set(.206,.12,.052)
      const shade=pivot.children[0]
      shade.visible=pivot.visible&&pivot.position.y<.071
    }
    for(let i=1;i<=6;i++){
      const g=r.item(`Diver ${i}`)
      if(!(g instanceof Group))continue
      const swing=sin(PI*(i*.11+4*ramp(p,advance,closing)))**2
      actorAt(g)?.act('kneel',p,1,{snap:true,steps:0,stroke:swing,right:new Vector3(-.117,.476+.451*swing,.457)})
    }
  })
  const obstruction=group(r.s.live,0,0,-2.091)
  r.frame(p=>obstruction.visible=p<loose+(ceiling-loose)*.37)
  r.block(obstruction,1.637,1.841)
  for(const k of signs) {
    const slab=ice(r,1.573,5.317,4.42,`Closing wall ${k}`)
    track(r,slab,[advance,k*9,-.287,-4.99],[closing,k*4.992,-.287,-4.99])
    r.block(slab,2.57,7.433)
  }
}

function shake(r:Log,from:number,peak:number,to:number,size:number) {
  r.frame(p=>{
    for(const {pivot} of r.players.values())pivot.rotation.z+=size*pulse(p,from,peak,peak,to)
  })
}

export const iceScenes={
  list(r) {
    const [,tanks,bed,hit,rebound,gallery,list,enter,,read]=r.script(
      [1,'Watch the last southern light disappear',[A,'listenUp',port]],
      [1.547,'Tanks fill; the ship turns north below the shelf',[A,'lower',port]],
      [1.663,'Rest in the dark beneath the ice',[A,'sleep',0,-.62,.864,.394]],
      [1.694,'Sit bolt upright at the first blow',[A,'sit',0]],
      [1.729,'The rebound throws him out into the room',[A,'prone',1.21,.146,.478]],
      [1.785,'Find the way into the lighted saloon',[A,'brace',port,-.973,-.437]],
      [1.882,'Examine the upturned chair and hanging frames',[A,'point',[-4,-1]]],
      [1.971,'Ned and Conseil enter before Aronnax can leave',[L,'brace',A,2.736,.677],[C,'listen',A,.91,-.441],[A,'listen',C]],
      [4.387,'Ned demonstrates the heavy list',[L,'lower',port,1.59,-.647],[C,'listen',L]],
      [7.411,'Consult the gauge at a hundred and eighty fathoms',[A,'point',[-3,-3],-2.291,-2.411]],
      [10.154,'Call both companions to follow in search of Nemo',[A,'offer',L],[L,'listen',A]])
    r.hide(L,1,enter);r.hide(C,1,enter)
    const seat=put(r.s.live,chair(),...zero)
    seat.name='Upset chair'
    track(r,seat,[bed,-.62,.403,.864],[hit,-.62,0,.864],[rebound,-1.42,.279,.964,0,1.357],[gallery,-1.638,.295,1.118,0,1.52])
    r.block(seat,.779,.556)
    const plumb=r.item('Plumb bob')
    r.frame(p=>plumb.rotation.z=.35*ease(p,hit,list)+.19*arc(p,rebound,gallery)+.019*arc(p,tanks,read))
    for(let j=0;j<3;j++){
      const frame=group(r.s.live,-4.47,2.314,-1.411+j*.721)
      box(frame,0x956439,.071,.53,.644,0,-.266,0)
      box(frame,0x345362,.043,.47,.58,.035,-.266,0)
      r.frame(p=>frame.rotation.z=.437*ease(p,rebound,list))
    }
    shake(r,hit,rebound,11,-.176)
  },
  caprice(r) {
    const [,,wait,enter,gauge,chart,,berg,up,right]=r.script(
      [11,'Search the silent library for the captain',[A,'walk'],[L,'listen',A],[C,'lower',door]],
      [11.28,'Return by the crew’s empty berths',[A,'lower',door,-.783,-.438],[C,'listen',A]],
      [11.443,'Wait in silence for movement',[L,'listenUp',port]],
      [11.534,'Nemo comes in without a greeting',[N,'walk',port,2.84,1.416]],
      [11.684,'Read the compass and then the pressure',[N,'lower',port,.991,-2.317]],
      [11.773,'Touch the planisphere in the Southern Ocean',[N,'point',port,.274,-2.811]],
      [13,'Call this an accident rather than an incident',[N,'warn',A],[A,'brace',N]],
      [24.358,'Describe the overturning mountain and its rising centre',[N,'measure',A,-.426,-1.914],[C,'lower',port],[L,'shade',port]],
      [26.411,'The pumps drive the needle back while the ice rises too',[A,'point',port],[N,'lower',port]],
      [27.592,'Follow the hanging fittings back towards the vertical',[N,'listenUp',port],[A,'measure',N]],
      [28,'Regain a level footing',[A,'lower',N],[L,'listen',A]],
      [29,'Nemo goes towards the door',[N,'lower',door,2.951,1.253]])
    r.hide(N,11,enter)
    trace(r,N,[chart,.317,1.374],[12,.351,1.366])
    instrument(r,[1.149,1.391,-2.951],p=>1.23-.78*ease(p,up,right))
    const block=ice(r,5,4,3)
    track(r,block,[berg,4,.396,-9],[25,-1,1.946,-8,0,PI],[up,-1,1.475,-8,0,PI],[28,-4,3.481,-10,0,PI])
    const bob=group(r.s.live,1.9,3.322,-2.367)
    bob.add(form('Suspended weight',m=>{m.rod(brass,zero,[0,-1.41,0],.007);m.bead(brass,[0,-1.41,0],.057)}))
    r.frame(p=>bob.rotation.z=.35*(1-ease(p,right,28))+.018*arc(p,wait,gauge))
  },
  prism(r) {
    const [,light,,cry,cover,flash,release]=r.script(
      [32,'See ice above and below as well as abeam',[C,'listenUp',port],[A,'lower',port],[L,'shade',port]],
      [32.553,'Extinguish the ceiling and admit the reflected colours',[A,'point',port],[C,'shade',port]],
      [35.554,'Ned reluctantly admits the beauty',[L,'measure',A],[A,'listen',L]],
      [36.623,'Turn at Conseil’s cry',[A,'listen',C],[L,'brace',C]],
      [38.649,'Conseil covers both eyes',[C,'weep',port]],
      [41.417,'The walls flash as speed rises; Aronnax recoils',[A,'weep',port],[L,'shade',port]],
      [41.903,'Very cautiously lower the hands',[C,'lower',port],[A,'listen',C]])
    for(const k of signs){
      const beam=r.s.lightAt(k*2,1.43,-4.761,k>0?0x3bffbc:0x316eff,0,11)
      r.frame(p=>beam.intensity=16*ease(p,light,cry)+arc(p,cover,release)*(38+21*sin((p-flash)*64)))
      r.reach(C,k<0?'right':'left',p=>p>=cover&&p<release?[-.689+k*.059,1.532,-.673]:undefined)
    }
  },
  reverse(r) {
    const [,hit,back,,order,fast]=r.script(
      [43,'Pace along the narrowing tunnel',[A,'walk'],[C,'shade',port],[L,'lower',port]],
      [43.136,'The spur strikes a block at the bows',[A,'brace',port,-.561,-.345],[C,'crouch',port],[L,'brace',port]],
      [43.923,'The ice outside starts moving the other way',[A,'point',[-4,-6]],[C,'listen',A]],
      [45,'Identify a blind end',[L,'lower',A],[A,'measure',C]],
      [47.326,'Point back to the southern opening',[A,'point',[5,-5]],[C,'listen',A]],
      [48.733,'Feel the reversed screw gather speed',[C,'brace',port],[L,'listenUp',port]],
      [51.316,'Ned takes up the final proviso',[L,'warn',A],[A,'bow',L]])
    const slab=ice(r,5,5,2.163)
    track(r,slab,[43,9,-.5,-10],[hit,0,-.31,-6.1],[back,0,-.31,-6.1],[order,9,-.4,-9],[fast,36,-1,-9])
    shake(r,43,hit,43.351,.21)
  },
  author(r) {
    const [,sit,read,approach,,close,walk,stop]=r.script(
      [52,'Walk from the saloon to the library',[A,'walk',port,-1.382,.401],[C,'lower',A],[L,'listen',A]],
      [52.372,'Drop onto the waiting seat',[A,'sit',1.57,-.991,-.62]],
      [52.507,'Run the eyes mechanically over a volume',[A,'read']],
      [52.728,'Conseil leans near to ask about the book',[C,'offer',A,.471,-.27]],
      [54.44,'He points out his master’s own authorship',[C,'point',A],[A,'sit',1.57]],
      [56.51,'Aronnax snaps the book shut',[A,'sit',1.63]],
      [56.714,'Get up to pace; his companions turn away',[A,'walk',0,-1.471,-.347],[L,'walk',door],[C,'walk',door]],
      [57.176,'Call them back before they leave',[A,'offer',L,-.531,.891],[C,'listen',A,1.471,.735],[L,'listen',A,1.987,-.37]],
      [58.347,'The three remain together',[C,'bow',A],[L,'lower',A]])
    property(r,A,'open',read,walk)
    r.frame(p=>r.part(A,'Nautilus · Property · open').scale.x=1-.76*ease(p,close,walk))
    r.reach(C,'left',p=>p>=approach&&p<53?[-.086,1.183,-.389]:undefined)
    r.frame(p=>r.part(A,'head').rotation.y+=.243*arc(p,sit,read)-.331*arc(p,walk,stop))
  },
  sealed(r) {
    const [,read,hit,grip,enter,move]=r.script(
      [59,'Check the instrument panel for any change',[A,'study',[-3,-3]],[C,'lower',A],[L,'shade',port]],
      [59.241,'Read the twenty-mile speed in the confined space',[A,'point',[-3,-3]]],
      [59.641,'Strike the second obstruction, this time astern',[A,'brace',C],[C,'brace',A],[L,'crouch',port]],
      [59.794,'Take Conseil’s hand without speaking',[A,'lower',C,-.474,-.412],[C,'lower',A,.437,-.328]],
      [59.917,'Nemo enters the saloon',[N,'lower',A,1.413,.617]],
      [60.143,'Go to him for confirmation',[A,'offer',N,.347,.709],[C,'listen',N]],
      [61.573,'Show that the ice has shifted across both outlets',[N,'measure',A],[L,'brace',N]],
      [63,'Nemo confirms complete imprisonment',[N,'bow',A],[C,'clutch',N]])
    r.hide(N,59,enter)
    join(r,A,C,[0,1.176,-.387],grip,enter)
    const obstruction=ice(r,8,5.413,2.631,'Stern obstruction')
    track(r,obstruction,[read,-12,-.4,11],[hit,0,-.23,6.817],[move,.194,-.3,6.952])
    shake(r,hit-.036,hit,grip,.17)
  },
  hours(r) {
    const [,death,,tryIt,bed,exit,sink]=r.script(
      [1,'Nemo studies the three men with recovered composure',[N,'listen',A],[A,'lower',N],[C,'listen',N],[L,'lower',N]],
      [2.479,'Count off crushing and suffocation',[N,'count',A],[C,'bow',N]],
      [4.656,'Show the remaining air against the hours already lost',[N,'measure',A],[A,'clutch',N]],
      [6.294,'Mark a place for piercing the wall',[N,'point',port],[L,'shade',port]],
      [8.489,'Propose a sounding of the lower bank',[N,'lower',port],[A,'point',port]],
      [9.092,'Leave to fill the ballast tanks',[N,'lower',door,4.336,1.657]],
      [9.706,'Come to rest on the ice at depth',[A,'brace',port],[L,'lower',port],[C,'clutch',A]])
    r.hide(N,exit)
    instrument(r,[-2.482,1.67,-3.419],p=>.481*arc(p,death,tryIt)+.86*ease(p,bed,sink))
  },
  offer(r) {
    const [,,offer,grasp,tool,go]=r.script(
      [10,'Aronnax turns to ask both men for courage',[A,'offer',L],[L,'listen',A],[C,'bow',A]],
      [11.378,'The Canadian steps up to volunteer',[L,'offer',A,-.442,-.591],[A,'listen',L,.517,-.652]],
      [12.412,'Extend the hand in thanks',[A,'offer',L]],
      [12.789,'The two hands meet',[L,'lower',A]],
      [13.524,'Offer the same skill with a pick as a harpoon',[L,'strike',port],[C,'listen',L]],
      [14.738,'Lead Ned to the waiting work party',[A,'point',door],[L,'listen',door]])
    join(r,A,L,[.037,1.207,-.616],offer,grasp+.212)
    const pick=weapon(r,'pick')
    show(r,pick,tool,go);hold(r,pick,L,tool,go)
  },
  cutters(r) {
    const [,dress,bank,side,floor,screw,hit,free,relief,work,returnAt,night,close]=r.script(
      [15,'Present Ned to the captain among the dressing crew',[L,'offer',N],[N,'bow',L],[A,'point',L],[H,'clutch',port],[M,'listen',N]],
      [15.044,'Finish lacing down the heavy sea dress',[L,'clutch',port],[A,'lower',L]],
      [15.12,'Go out on the bank in the first watch',[L,'walk'],[H,'walk'],[N,'lower',port,-1.442,-1.286]],
      [15.175,'Test the side wall with a sounding line',[N,'pull',[-12,-4]],[L,'lower',port,-.432,-.893],[H,'lower',port,.696,-.827]],
      [15.232,'Sound the thinner lower surface',[N,'scoop',port],[L,'kneel',port]],
      [15.379,'Set screws round a trench off the port quarter',[H,'kneel',port],[L,'scoop',port]],
      [15.443,'Ned brings his pick down on compact ice',[L,'kneel',port],[H,'kneel',port]],
      [15.497,'The severed mass shoots up to the ceiling',[L,'listenUp',port],[H,'shade',port]],
      [15.581,'Bring in the exhausted first watch; Aronnax and Conseil take over',[L,'lower',door],[M,'point',port],[A,'kneel',port,-.677,-.756],[C,'kneel',port,.496,-.731]],
      [15.634,'Work the pick under the lieutenant’s eye',[A,'kneel',port],[M,'lower',A]],
      [15.697,'Return to depleted air after the shift',[A,'clutch',C],[C,'lower',A]],
      [16.127,'Another section is released during the night',[H,'kneel',port],[A,'lower',port]],
      [16.537,'Notice the far side walls drawing closer',[A,'point',[-6,-4]],[H,'lower',port]])
    r.hide(C,15,relief);r.hide(A,bank,relief);r.hide(L,relief+.029,15.855);r.hide(N,free)
    r.hide(M,15,relief)
    hew(r,L,screw,[hit,free-.017],free)
    hew(r,A,relief,[work-.029,work,work+.033],returnAt)
    trench(r,free,relief+.077,night,close)
    const line=cable(r,'Ice sounding',()=>socket(r,N),()=>new Vector3(0,.07,-2.167))
    show(r,line,dress,free)
    r.frame(p=>{
      if(p>=side&&p<floor){
        const delta=new Vector3(-8,1.491,-3.674).sub(line.position)
        line.scale.y=delta.length()
        line.quaternion.setFromUnitVectors(new Vector3(0,1,0),delta.normalize())
      }
    })
  },
  narrow(r) {
    const [,tell,,first,lift,air,fifth,weak,touch,sign]=r.script(
      [17,'Keep the discovery from the tired workers',[A,'lower',port],[H,'kneel',port],[N,'listen',A]],
      [17.739,'Report it privately to Nemo',[A,'hush',N],[N,'lower',A]],
      [18.774,'The captain urges faster work',[N,'point',port],[A,'bow',N]],
      [19.039,'Aronnax strikes hard for the next yard',[A,'kneel',port],[H,'kneel',port]],
      [19.147,'Another layer breaks free',[H,'listenUp',port]],
      [19.327,'Recoil from the air inside the vessel',[A,'clutch',N]],
      [19.584,'Resume on the fifth yard beneath the thickening ceiling',[A,'kneel',port],[H,'lower',A]],
      [19.729,'The handle nearly slips from his fingers',[A,'scoop',port]],
      [19.854,'Touch Nemo’s hand and show him the encroaching ice',[A,'offer',N,-.409,-.53],[N,'lower',A,.413,-.637]],
      [19.919,'At his sign follow him back aboard',[N,'point',door],[A,'lower',door]])
    hew(r,A,first,[19.082,19.118],lift)
    hew(r,A,fifth,[19.622,19.672],weak)
    trench(r,lift,air,tell,touch)
    join(r,A,N,[.012,1.198,-.571],touch,sign)
  },
  thaw(r) {
    r.script(
      [20,'Nemo shows the dwindling space around the ship',[N,'measure',A],[A,'listen',N]],
      [24.296,'Spread both hands like a bursting stone',[N,'yearn',A]],
      [25.672,'Flatten an imaginary iron plate',[A,'lower',N],[N,'listen',A]],
      [26.673,'Indicate the closing walls before and behind',[N,'point',door]],
      [28.266,'Look directly at Aronnax to give the deadline',[N,'lower',A],[A,'brace',N]],
      [29.117,'Wipe away a cold sweat',[A,'shade',N],[N,'bow',port]],
      [30.252,'Nemo looks up suddenly at a solution',[N,'listenUp',port],[A,'offer',N]],
      [32.47,'Sketch inward jets of boiling water',[N,'measure',port],[A,'point',port]],
      [34,'Leave to test the idea',[N,'point',door,1.317,.257]])
  },
  boil(r) {
    const [,fill,heat,boil,pump,one,two,lock]=r.script(
      [35,'Lead the professor to the great stills',[N,'walk'],[A,'listen',N],[H,'lower',port]],
      [35.234,'Open the feed to the stills',[H,'pull',[2.8,-2.6],1.944,-1.588],[N,'point',H,.654,-1.021]],
      [35.341,'Pass the full current through the worms',[N,'pull',port],[A,'shade',port]],
      [35.437,'Water boils in the trough',[H,'lower',port]],
      [35.742,'Start the injection pumps',[H,'pull',port],[N,'point',H]],
      [35.851,'Read a gain of one degree',[A,'study',N],[N,'lower',A]],
      [35.979,'Verify the second improvement',[A,'offer',N]],
      [38.427,'The outside temperature holds just above freezing danger',[H,'bow',N],[A,'lower',port]])
    const sight=instrument(r,[1.443,1.329,-2.041],p=>.224*ease(p,pump,one)+.718*ease(p,one,two)+.897*ease(p,two,lock))
    r.frame(p=>sight.position.z=-.027*arc(p,fill,heat))
    for(const k of signs){
      const heatG=r.s.lightAt(2.757*k,.831,-2.126,0xff7126,0,5)
      const froth=ball(r.s.live,glass(0xd2eef6,.29),.741,.79,.42,2.74*k,1.47,-2.268)
      r.frame(p=>{
        heatG.intensity=15*ease(p,heat,boil)
        froth.scale.y=.012+ease(p,boil,pump)*(.671+.142*sin(21*p))
      })
    }
  },
  share(r) {
    const [,yawn,weak,grip,plea,move]=r.script(
      [39,'Conseil stays beside Aronnax’s seat',[C,'kneel',A],[A,'sit']],
      [39.482,'Strain for breath with a painful yawn',[A,'sitWeep']],
      [39.691,'Slump towards Conseil in a stupor',[A,'sit'],[C,'lower',A,-.542,-.929]],
      [39.854,'Conseil takes his hand and holds it',[C,'kneel',A]],
      [39.941,'Whisper a wish to spare his own share of air',[C,'kneel',A]],
      [40.21,'Aronnax weeps; both turn towards their next working shift',[A,'sitWeep'],[C,'lower',door,-.983,-.574]],
      [40.687,'Get up for the pickaxes and fresh air',[A,'lower',C,.541,-.493],[C,'point',door]])
    join(r,C,A,[-.247,.889,-.802],grip,move,true)
    r.frame(p=>{r.part(A,'chest').rotation.x+=.269*arc(p,yawn,move);r.part(C,'head').rotation.x+=.17*arc(p,weak,plea)})
  },
  lastWatch(r) {
    const [,give,work,thin,faint,decide,rise,tow,settle]=r.script(
      [41,'Keep each relief down to its allotted turn',[L,'kneel',port],[C,'listen',N],[H,'pull',port],[N,'lower',C],[A,'clutch',port]],
      [41.729,'Nemo gives his own air set to the next man',[N,'offer',C,-.432,-.369],[C,'offer',N,.533,-.468]],
      [42.022,'Resume the shift with a last burst of vigour',[L,'kneel',port],[H,'kneel',port],[C,'lower',L]],
      [42.169,'Take out the penultimate layer',[A,'listenUp',port]],
      [42.758,'The exhausted men sway as the air fails',[A,'clutch',C],[C,'brace',A],[H,'bow',port]],
      [43.374,'Abandon the picks at Nemo’s decision',[N,'point',sea],[L,'lower',N]],
      [44.255,'Raise the Nautilus clear of its bed',[H,'pull',sea],[L,'brace',sea]],
      [44.511,'Tow her over the opening',[A,'pull',sea],[C,'pull',sea],[L,'pull',sea]],
      [44.869,'Refill the tanks to settle her into the trench',[N,'lower',sea],[A,'brace',sea]])
    trench(r,thin,faint,work,decide)
    hew(r,L,work,[42.079,42.14],thin)
    const bottle=put(r.s.live,form('Relief air bottle',m=>{
      m.rod(iron,[0,-.321,0],zero,.079)
      m.rod(brass,zero,[0,.067,0],.031)
    }),...zero)
    show(r,bottle,41,work);hold(r,bottle,N,41,give);hold(r,bottle,C,give,work)
    join(r,N,C,[.017,1.227,-.43],give-.071,give+.067)
    const hull=r.item('Nautilus · The Nautilus below water')
    track(r,hull,[decide,0,4.11,-23.146],[rise,0,6.831,-23.146],[tow,-3.891,6.831,-20.763],[settle,-3.891,2.064,-20.763])
    for(const [k,id] of [[1,A],[-1,L]] as const)show(r,cable(r,'Ice tow',()=>socket(r,id),
      ()=>hull.localToWorld(new Vector3(k*5.1,1.07,3.86)),.031),rise,settle)
  },
  break(r) {
    const [,weight,listen,crack,fall,call,holdAt,drop,pump,up]=r.script(
      [45,'Wait for the double door to seal',[C,'listen',door],[A,'clutch',port],[L,'brace',port]],
      [45.507,'Take on a last hundred yards of ballast',[L,'lower',port],[A,'brace',port]],
      [45.753,'Bend to listen for a sound under the hull',[C,'lower',port],[A,'bow',port]],
      [45.898,'The perforated bank cracks along its seam',[C,'brace',port],[L,'crouch',port]],
      [45.964,'The two halves give way under the weight',[A,'brace',C],[C,'lower',A]],
      [46.187,'Conseil murmurs the release at his master’s ear',[C,'hush',A,-.371,-.561],[A,'lower',C,.392,-.546]],
      [47.146,'Aronnax grips his hand convulsively',[A,'offer',C],[C,'lower',A]],
      [47.29,'Sink under the overload',[C,'crouch',port],[A,'brace',port],[L,'clutch',port]],
      [47.508,'Check the fall as the pumps empty the tanks',[L,'lower',port],[A,'listenUp',port]],
      [47.693,'A rising needle and full screw towards the north',[C,'point',port],[A,'shade',port]])
    for(const k of signs){
      const half=ice(r,7,1.621,4,`Broken bed ${k}`)
      track(r,half,[weight,k*3,-1.32,-7],[crack,k*3,-1.17,-7],[fall,k*4,-.33,-7,0,k*.427],[call,k*7,4.71,-7,0,k*1.08])
    }
    instrument(r,[1.421,1.621,-3.21],p=>.73*ease(p,listen,drop)+.77*ease(p,drop,pump)-1.71*ease(p,pump,up))
    join(r,A,C,[.024,1.213,-.554],holdAt,drop)
    shake(r,crack,fall,call,.264)
  },
  loan(r) {
    const [,air,press,struggle,hands,clock,iceAt,tilt,ram,back,hit,open]=r.script(
      [48,'Aronnax lies half stretched, unable to move',[A,'sitWeep'],[C,'kneel',A],[L,'kneel',A]],
      [48.195,'Bring a few last breaths back into his lungs',[L,'kneel',A,-.586,-.895],[C,'kneel',A,.551,-.866],[A,'sit']],
      [48.354,'Press the shared air apparatus to his mouth',[C,'kneel',A]],
      [48.408,'Aronnax tries to push it away',[A,'sitTalk']],
      [48.431,'Ned and Conseil hold his hands still',[A,'sit'],[L,'kneel',A],[C,'kneel',A]],
      [48.478,'Raise his eyes to the clock',[A,'sit']],
      [48.645,'Watch the last sheet of ice come close overhead',[C,'lower',port,.629,-.636]],
      [48.757,'The stern drops; the bows rise',[L,'brace',port],[C,'brace',port]],
      [48.829,'Drive the steel nose at the sheet from below',[A,'sit'],[L,'crouch',port]],
      [48.867,'Back away for the last rush',[C,'lower',port]],
      [48.906,'Crush through the weakened plate',[L,'jump',port],[C,'brace',port]],
      [48.961,'Tear the panel open to fresh air',[L,'listenUp',port],[C,'listenUp',port],[A,'sitTalk']])
    const mask=ball(r.s.live,glass(0x789888,.711),.109,.093,.086,0,0,0)
    mask.name='Last mouthful of air'
    show(r,mask,air,iceAt)
    r.frame(p=>mask.position.copy(socket(r,A,'lips',[0,0,.075+.136*arc(p,press,hands)])))
    join(r,A,L,[-.251,.892,-.829],hands,iceAt,true)
    r.reach(A,'left',p=>p>=struggle&&p<iceAt?[.299,.889,-.798]:undefined)
    r.reach(C,'right',p=>p>=hands&&p<iceAt?[.321,.881,-.797]:undefined)
    const tube=cable(r,'Emergency hose',()=>socket(r,L),()=>mask.position.clone(),.017)
    show(r,tube,air,iceAt)
    for(const k of signs) {
      const sheet=ice(r,6.21,1.66,4.873,`Surface plate ${k}`)
      track(r,sheet,[iceAt,3*k,4.253,-6],[ram,3*k,1.533,-6],[back,3*k,2.444,-6],[hit,k*3,.457,-7],[open,k*7,-2.741,-8,0,k*.836])
    }
    const white=r.s.lightAt(.41,2.79,-.9,0xe2f3ff,0,8)
    r.frame(p=>{
      white.intensity=29*ease(p,open,49)
      r.part(A,'head').rotation.x-=.328*arc(p,clock,iceAt)+.317*ease(p,open,49)
    })
    shake(r,tilt,ram,back,-.193);shake(r,back,hit,open,.273)
  },
  oxygen(r) {
    r.script(
      [1,'Recover on the open platform with the others leaning in',[A,'kneel',port],[C,'lower',A],[L,'kneel',A]],
      [1.231,'All three lift their faces to the breeze',[A,'listenUp',port],[C,'yearn',sea],[L,'listenUp',port]],
      [3.177,'Ned opens his jaws wide as a shark',[L,'listenUp',sea],[A,'listen',L]],
      [4.259,'Aronnax offers an arm to each rescuer',[A,'embrace',C],[C,'offer',A],[L,'lower',A]],
      [6.51,'Ned asks for a return on his kindness',[L,'point',A],[A,'listen',L]],
      [8.426,'Claim Aronnax for the next escape',[L,'clutch',A],[C,'listen',L]],
      [10.736,'Verify north by the sun',[A,'point',sea],[C,'shade',sea]],
      [11.679,'Ned distinguishes a busy ocean from an empty one',[L,'measure',A]])
    r.frame(p=>r.part(L,'head').rotation.x-=.371*arc(p,3,3.691))
  },
  falklands(r) {
    const [,horn,coast,mount,kelp,net,geese,north]=r.script(
      [12,'Compare the two oceans still open to them',[A,'measure',L],[L,'lower',A]],
      [12.174,'Pick up the American cape',[A,'point',sea],[L,'shade',sea]],
      [12.413,'Spot Tierra del Fuego to the west',[L,'point',[-14,-22]]],
      [12.573,'Recognise the clear summit of Sarmiento',[A,'shade',[9,-17]]],
      [12.702,'Follow rope-thick weed off the point',[A,'lower',port]],
      [12.911,'Inspect mussels at the roots of the catch',[L,'kneel',port],[A,'point',port]],
      [12.966,'Geese come down on the metal deck',[L,'scoop',port]],
      [13.731,'Pull away from the populated coast to Ned’s disgust',[A,'shade',sea],[L,'clutch',A]])
    const plant=put(r.s.live,bloom('kelp'),...zero)
    plant.scale.setScalar(.447)
    track(r,plant,[kelp,.917,-.79,-4.97],[net,.591,.177,-1.63])
    show(r,plant,kelp,north);hold(r,plant,L,net,north)
    const peak=put(r.s.live,outcrop('basalt'),...zero);peak.scale.set(10,20,10)
    track(r,peak,[horn,-17,-3,-35],[coast,-4,-1,-27],[mount,11,-1,-32],[kelp,36,-2,-41])
    for(const k of signs) {
      const game=wings(r,k<0?'goose':'duck',net,geese,k<0?2:4)
      show(r,game,net,13.104)
      track(r,game,[net,k*4,7,-8],[geese,.811*k,.041,-1.914])
    }
  },
  amazon(r) {
    r.script(
      [14,'Trace the submarine valley on Nemo’s manuscript map',[A,'study',C],[C,'point',port]],
      [14.871,'Rise suddenly into water freshened by the Amazon',[A,'listenUp',port],[C,'brace',port]],
      [15.448,'Examine a richly inhabited drag',[C,'lower',port],[A,'point',port]],
      [15.687,'Follow a river eel drawn out to sea',[A,'lower',port,-.786,-2.484],[C,'shade',port,.439,-2.673]],
      [15.864,'Turn with the spotted balistae',[A,'point',[4,-6]],[C,'measure',port]],
      [16.481,'Conclude the catalogue with silver and gold flashes',[A,'count',C],[C,'point',port]])
    const chart=parcel(r,'pages');show(r,chart,14,14.871);hold(r,chart,A,14,14.871)
    specimen(r,'wrasse',15.419,15.687,15.984)
    specimen(r,'bonito',15.83,16.126,16.663,1.106)
    specimen(r,'bream',16.137,16.649,17,1.764)
  },
  ray(r) {
    const [,haul,flop,edge,rush,grip,shock,help,rub,wake,cows]=r.script(
      [17,'Notice one flattened animal among the catch',[C,'lower',port],[A,'point',port],[L,'listen',C]],
      [17.266,'Spread it above the meshes',[C,'kneel',port]],
      [17.591,'The ray flips repeatedly on the plates',[A,'brace',port]],
      [17.714,'It turns towards the open water',[C,'run',port]],
      [17.806,'Conseil rushes in before Aronnax can stop him',[C,'kneel',port,.144,-2.126],[A,'reach',C]],
      [17.884,'Take the spotted disc in both hands',[C,'scoop',port]],
      [17.927,'The discharge throws Conseil over, heels up',[C,'idle',0,.197,-1.504,1.242,-2.136],[A,'brace',C],[L,'run',C]],
      [18,'Call out helpless on the plates',[C,'sleep',0,.188,-.289],[L,'kneel',C,-.593,-1.168],[A,'lower',C,.847,-1.146]],
      [19.129,'Lift him by the shoulders and rub his contracted arms',[C,'crouch',0,.158,-.82],[L,'kneel',C,-.467,-.841],[A,'kneel',C,.797,-.82]],
      [19.209,'Conseil recovers while Aronnax identifies the electric ray',[C,'lower',A],[A,'point',port]],
      [19.57,'Watch the peaceful manatees near the Maroni',[A,'point',sea],[C,'shade',sea],[L,'lower',sea]],
      [20.558,'Show how the animals keep the river free of weed',[A,'measure',C],[L,'listen',A]])
    trawl(r,17.031,haul)
    const disc=r.item('Nautilus · Blue-eyed cramp-fish')
    r.frame(p=>{
      disc.rotation.x=PI*2*(2*ease(p,flop,edge)+ease(p,edge,rush))
      disc.position.set(.172*ease(p,edge,rush),.179+.414*arc(p,flop,rush),.132-.286*ease(p,edge,rush))
      r.part(C,'thighL').rotation.x-=.621*arc(p,shock,help)
    })
    for(const k of signs) {
      r.reach(C,k<0?'right':'left',p=>p>=grip&&p<shock?[.171-k*.184,.292,-2.549]:undefined)
      r.reach(k<0?L:A,'right',p=>p>=rub&&p<wake?[.158+k*.22,.593+.082*sin(73*p),-.677]:undefined)
      const manatee=put(r.s.live,animal('dugong'),...zero)
      manatee.scale.setScalar(4.7);show(r,manatee,cows)
      track(r,manatee,[cows,-8+k*2,-.94,-11+k*2],[21,7+k*3,-1.11,-13+k*2])
    }
    property(r,C,'scarf',wake)
    const flash=r.s.lightAt(.29,.37,-2.5,0xa1eaff,0,5)
    r.frame(p=>flash.intensity=41*arc(p,grip,shock))
  },
} satisfies Sheet
