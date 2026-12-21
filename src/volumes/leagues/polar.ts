import { Vector3 } from 'three'
import { ivory, silver } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { actorAt } from '../../world/acting'
import { ball, lit, put } from '../../world/workshop'
import { bird } from './land'
import { animal } from './life'
import { A,C,L,N,arc,door,ease,port,ramp,sea,type Log,type Sheet } from './log'
import { instrument } from './navigation'
import { fog,hold,join,parcel,property,show,splash,track,weapon } from './rigging'
import { launch } from './ships'
import { outcrop } from './terrain'
import { focusScope } from './wardrobe'
import { form,iron,zero } from './yard'

const {sin,cos,PI}=Math
const whale=(r:Log,i:number)=>r.item(`Cetacean ${i}`)

function breathe(r:Log,i:number,from:number,to:number) {
  const spout=r.item(`Baleen spout ${i}`),body=whale(r,i)
  r.frame(p=>{
    spout.position.copy(body.localToWorld(new Vector3(.26,.133,0)))
    spout.visible=body.visible&&p>=from&&p<to
    spout.scale.setScalar(.017+6*arc(p,from,to))
  })
}

function floe(r:Log,name:string,w:number,h:number) {
  const chunk=put(r.s.live,outcrop('ice'),...zero)
  chunk.name=name
  chunk.scale.set(w,h,w*.75)
  return chunk
}

export const polar={
  arithmetic(r) {
    const [,enter,,guess,,,air,day,answer]=r.script(
      [1,'Aronnax follows the persistent southerly bearing',[A,'shade',port]],
      [1.899,'Ned and Conseil enter with a single question',[L,'sit',-2.209],[C,'sit',2.29],[A,'listen',L]],
      [4.47,'Ask how many men run the ship',[L,'sitTalk'],[C,'sit',A]],
      [7.37,'Show both hands for a crew of ten',[A,'measure',L]],
      [9.213,'Meet Ned’s angry gaze and infer his purpose',[A,'listen',L],[L,'sit']],
      [10.836,'Conseil proposes an upper bound',[C,'sitTalk'],[A,'listen',C]],
      [12.469,'Compare lung capacity and the daily supply',[A,'count',C]],
      [16.483,'Convert hourly consumption to one day',[A,'study',L],[L,'sit',A]],
      [18.591,'Divide and pronounce the impossible maximum',[A,'offer',L],[C,'sit',A]])
    r.hide(C,1,enter);r.hide(L,1,enter)
    const notes=parcel(r,'pages');show(r,notes,air);hold(r,notes,A,air)
    r.reach(C,'right',p=>p>=guess&&p<day?[-.816,1.011,-.219]:p>=answer?[-.85,.837,-.242]:undefined)
  },
  homesick(r) {
    const [,,shake,brow,exit,,sight]=r.script(
      [19,'Ned repeats the huge figure in dismay',[L,'brace',A],[C,'listen',L],[A,'lower',L]],
      [21,'Conseil whispers that even a tenth is too many',[C,'hush',A]],
      [22.178,'Ned shakes his head',[L,'listen',A]],
      [22.482,'Draw a hand over the forehead',[L,'shade',A]],
      [22.862,'Go out without answering',[L,'lower',door,3.981,1.483]],
      [23.372,'Explain Ned’s longing for a familiar tavern',[C,'offer',A],[A,'bow',C]],
      [24.668,'A stirring on deck interrupts the thought',[A,'listenUp',port],[C,'point',door]])
    r.hide(L,exit)
    r.frame(p=>r.part(L,'head').rotation.y+=.337*sin(32*p)*arc(p,shake,brow))
    r.reach(L,'right',p=>p>=brow&&p<exit-.19?[.103,1.667,-1.653]:undefined)
    r.reach(C,'left',p=>p>=sight?[-.371,1.392,-.092]:undefined)
  },
  whale(r) {
    const [,spot,jet,,,near,stamp,,returnAt,dive]=r.script(
      [25,'Sit under the quiet autumn sky',[L,'sit'],[A,'sit'],[C,'sit']],
      [25.562,'Ned signals the first eastern back',[L,'sitTalk',2.039],[A,'sit',-2.226]],
      [26.654,'An immense column rises from the blowholes',[C,'sitTalk'],[L,'sit',2.011]],
      [28.517,'Recall the old trade with both hands',[L,'sitTalk',A]],
      [31.322,'Aronnax separates the northern and southern ranges',[A,'sitTalk',L]],
      [35.276,'Ned follows the whale into nearer water',[L,'sit',2.146],[C,'sit',L]],
      [36.185,'Stamp both feet and tremble round an imaginary iron',[L,'sit',2.149]],
      [39.414,'Span the northern giants',[L,'sitTalk',A]],
      [41.516,'Break off again as the whale comes abreast',[L,'sit',2.216],[A,'sit',-2.181]],
      [45.722,'Imitate the legendary island sinking under its visitors',[L,'sitTalk',C],[A,'sitTalk',L]])
    property(r,L,'scope',spot,near)
    for(let i=0;i<6;i++) {
      show(r,whale(r,i),i?42+i*.81:spot)
      breathe(r,i,jet+i*.18,27.214+i*.18)
    }
    track(r,whale(r,0),[spot,21,-.96,-46],[jet,14,-.961,-33],[near,5,-.88,-23],[returnAt,2,-.863,-12],[dive,-7,-1.36,-13])
    r.frame(p=>{
      r.part(L,'thighR').rotation.x-=.21*sin(31*p)**2*arc(p,stamp,37)
      r.part(L,'thighL').rotation.x-=.23*cos(31*p)**2*arc(p,stamp,37)
    })
    r.reach(L,'right',p=>p>=stamp&&p<37?[-.441,1.133+.026*sin(81*p),-.581]:undefined)
  },
  mercy(r) {
    const [,,seek,appear,watch,,veto,,turn]=r.script(
      [47,'Ned counts a whole troop beyond his reach',[L,'count',sea],[C,'shade',sea],[A,'listen',L]],
      [48.537,'Conseil points him towards the hatch',[C,'point',[2.75,-1.82]],[L,'run']],
      [49.393,'Lower himself below to find the captain',[L,'crouch',port,2.719,-1.774,-1.231]],
      [49.793,'Both men come back on deck',[L,'lower',N,1.887,-1.411],[N,'listen',L,2.711,-1.864]],
      [50.432,'Nemo watches the animals play',[N,'shade',sea,1.193,-1.346],[L,'listen',N,.324,-.761]],
      [52.681,'Ask for permission to pursue them',[L,'offer',N]],
      [53.541,'Nemo stops the hunt before it begins',[N,'hush',L]],
      [55.79,'Insist that the whales be left alone',[N,'warn',L],[A,'bow',N]],
      [56.724,'Ned whistles, pockets his hands and turns away',[L,'idle',.141],[N,'point',sea]])
    r.hide(L,seek,appear);r.hide(N,47,appear)
    for(let i=0;i<6;i++)breathe(r,i,watch+i*.237,veto+i*.183)
    for(const k of signs)r.reach(L,k<0?'right':'left',p=>p>=turn?[.324+k*.171,.946,-.644]:undefined)
  },
  cachalots(r) {
    const [,,turn,,spur,,rush,dive,window,charge,hit,tack,crush,clear,deck]=r.script(
      [57,'Nemo indicates the moving points to leeward',[N,'point',[8,-39]],[A,'shade',sea],[C,'lower',port],[L,'idle',0]],
      [59.378,'Identify the second school as cachalots',[N,'measure',A],[A,'listen',N]],
      [60.316,'Ned turns sharply back',[L,'listen',N]],
      [61.431,'Offer to intervene for the whales',[L,'offer',N]],
      [62.644,'Indicate the ship’s steel spur in place of a harpoon',[N,'point',[17,-3]]],
      [64.615,'Order the observers below',[N,'warn',A]],
      [65.241,'The two schools converge',[L,'point',sea],[A,'shade',sea]],
      [65.318,'Dive as Nemo goes to the pilot',[N,'walk',door],[C,'brace',port]],
      [65.365,'Take places before the glass',[C,'lower',port,-1.446,-1.613],[A,'point',sea,-.337,-1.834],[L,'brace',port,.817,-1.788]],
      [65.458,'Close on the first attacking animal',[L,'point',sea]],
      [65.566,'Ram across its path and scatter the whales',[A,'brace',port],[C,'crouch',port]],
      [65.659,'Tack on the spot and charge a second time',[L,'warn',sea]],
      [65.774,'The school presses its heads against the hull',[L,'brace',port],[A,'clutch',port]],
      [65.876,'Break free, leaving a still wake and retreating survivors',[C,'lower',sea]],
      [65.914,'Return to the platform over the floating bodies',[N,'lower',L,1.762,-.714],[L,'bow',sea],[A,'listen',N]])
    r.hide(N,window,65.99)
    const ram=put(r.s.live,form('Submerged spur',m=>{
      m.rod(iron,[0,0,6],zero,.611,.02)
      for(const k of signs)m.rod(silver,[k*.047,0,0],[k*.662,0,5.89],.06,.166)
    }),...zero)
    show(r,ram,window,clear)
    track(r,ram,[window,-3,-.7,-11,.31],[charge,-2,-.55,-12,.2],[hit,-.6,-.543,-15],[tack,5,-.413,-14,-.43],[crush,0,-.514,-11],[clear,-3,-.98,-17])
    for(let i=0;i<6;i++) {
      const body=whale(r,i)
      const k=i%2?1:-1
      breathe(r,i,turn+.32*i,spur+.36*i)
      if(k>0)track(r,body,[57,23+i,-1,-46],[rush,8+i,-1.091,-23-i],[dive,5+i,-.912,-17-i],
        [hit,.137+i,-.761,-14-i],[tack,i*2,-.671,-12],[crush,i===1?-1:2*i,-.596,-8,-1.32],
        [clear,i*2,-.841,-11-i,0,0,i===1?PI:0],[deck,i===1?1:21+i,-.863,-13-i,0,0,i===1?PI:0])
      else track(r,body,[rush,-8-i,-1,-15-i],[hit,-4,-1,-14-i],[tack,-15,-1,-21-i],[clear,-31,-2,-36])
    }
    splash(r,[-.614,-.92,-14],hit,tack,5.451)
    splash(r,[3,-.861,-12],tack,crush,4.37)
    splash(r,[.71,-.881,-7.33],crush,clear,5.893)
  },
  reserve(r) {
    const [,,stare,carcass,crew,cup,taste,watch]=r.script(
      [66,'The captain seeks the harpooner’s approval',[N,'offer',L],[L,'lower',sea],[A,'listen',L]],
      [67.553,'Reject the slaughter in favour of the harpoon',[L,'warn',N],[N,'clutch',L]],
      [70.511,'Meet Ned’s eyes without yielding',[N,'listen',L],[A,'hush',L]],
      [71.147,'A dead southern whale and calf interrupt the confrontation',[A,'point',sea],[N,'lower',sea],[L,'bow',port]],
      [71.58,'Bring two sailors up on the whale’s side for milk',[N,'point',[0,-6]],[A,'shade',sea]],
      [71.709,'Offer a warm cup of the reserve',[N,'offer',A,-.345,-.583],[A,'clutch',N,.643,-.613]],
      [71.821,'Aronnax relents and tastes it',[A,'hush',N]],
      [71.938,'Watch Ned’s hands as the ill feeling deepens',[A,'listen',L],[L,'clutch',N]])
    for(let i=0;i<6;i++){
      const g=whale(r,i)
      r.item(`Baleen spout ${i}`).visible=false
      r.frame(p=>g.rotation.x=PI*.5+.03*sin(6*p+i))
    }
    track(r,whale(r,0),[stare,-16,-.96,-14,0,0,PI/2],[carcass,-4,-.96,-9,0,0,PI/2],[crew,0,-.913,-6.11,0,0,PI/2])
    const calf=put(r.s.live,animal('whale'),...zero)
    calf.scale.setScalar(2.76)
    show(r,calf,carcass)
    r.frame(()=>calf.position.copy(whale(r,0).position).add(new Vector3(-1.71,-.114,-.927)))
    property(r,N,'bottle',crew,cup)
    const drink=put(r.s.live,form('Milk cup',m=>m.disc(ivory,zero,.057,.093)),...zero)
    show(r,drink,cup-.016,watch);hold(r,drink,N,cup-.016,taste);hold(r,drink,A,taste,watch)
    join(r,N,A,[.149,1.234,-.613],cup,taste+.017)
  },
  berg(r) {
    const [,debris,blink,pass,close,snow,hit,split,sweep,stop]=r.script(
      [1,'Pursue the fiftieth meridian with the wind astern',[A,'shade',sea],[C,'lower',sea],[L,'listen',A]],
      [1.306,'Ned recognises the first pale fragments',[L,'point',sea],[A,'lower',port]],
      [1.541,'Watch the band of ice blink above them',[C,'listenUp',sea],[A,'shade',sea]],
      [2.117,'Thread a narrow opening',[L,'point',[11,-16]],[A,'brace',sea]],
      [2.231,'Watch it knit together astern',[C,'shade',[-12,-10]]],
      [3.231,'A berg topples through the snow',[C,'brace',sea],[A,'point',sea]],
      [3.483,'Drive the bow into the brittle mass',[L,'brace',port],[A,'crouch',port]],
      [3.581,'The field splits beneath the wedge',[A,'shade',port],[C,'crouch',port]],
      [3.773,'Break the drift on the platform with a pick',[L,'strike',port]],
      [3.931,'Every assault stops at an unbroken wall',[L,'lower',sea],[C,'listenUp',sea],[A,'brace',sea]])
    for(const k of signs) {
      const barrier=floe(r,`Pack ${k}`,8,5.47)
      track(r,barrier,[debris,k*25,-1,-21],[pass,k*8,-1.18,-12],[close,k*6,-1,-16],[snow,k*8,-1.27,-13,0,k*.47],
        [hit,k*3,-1,-8],[split,k*8,-1.21,-14,0,k*.617],[stop,k*4,-1,-7])
      for(let j=0;j<8;j++) {
        const shard=floe(r,`Spray ${j} ${k}`,.24+j*.043,.181+j*.057)
        show(r,shard,hit,sweep)
        track(r,shard,[hit,.31*k*j,-.87,-6.32],[split,k*j,1.37+j*.61,-4+j*.17],[sweep,k*j,-.67,-5.92])
      }
    }
    fog(r,[0,.84,-14],blink,pass)
    const pick=weapon(r,'pick');show(r,pick,sweep,stop);hold(r,pick,L,sweep,stop)
    r.frame(p=>{if(p>=sweep&&p<stop)pick.rotateX(2.316*arc(p,sweep,stop))})
  },
  south(r) {
    const [,sun,close,,pole,refuse,,wings,under]=r.script(
      [5,'Check the barrier in front and behind',[N,'shade',sea],[A,'listenUp',sea]],
      [5.143,'Take a hasty observation through a gap in the cloud',[N,'scan',sea]],
      [5.824,'Watch fresh ice close on the hull',[A,'lower',port],[N,'lower',A]],
      [7,'Declare them caught',[A,'clutch',N],[N,'listen',A]],
      [12.412,'Nemo points farther south to the pole',[N,'point',sea]],
      [13.254,'Aronnax recoils in disbelief',[A,'brace',N]],
      [16.213,'Invite him into a joint discovery',[N,'offer',A]],
      [17.771,'Aronnax mimes sprouting wings',[A,'yearn',sea],[N,'listen',A]],
      [18.721,'Correct the gesture by pointing under the bank',[N,'lower',port],[A,'lower',N]],
      [20.59,'Trace a route through the lower water',[N,'point',port],[A,'listen',N]])
    property(r,N,'scope',sun,close)
    for(const k of signs)track(r,floe(r,'New ice',6.74,.638),[sun,k*14,-1.21,-11],[close,k*3,-1,-7])
    r.frame(p=>r.part(A,'head').rotation.x+=.23*arc(p,pole,refuse)-.213*arc(p,wings,under))
  },
  reservoirs(r) {
    r.script(
      [21,'Set the visible ice against the deeper mass',[A,'measure',N],[N,'listen',A]],
      [22.358,'Nemo corrects the ratio to three below for one above',[N,'count',A]],
      [24.581,'Point towards the uniform temperature below',[N,'lower',port],[A,'point',sea]],
      [26.463,'Nemo raises the cost in breathable air',[N,'clutch',A],[A,'listen',N]],
      [27.436,'Indicate the full reservoirs',[A,'measure',N]],
      [30.427,'Nemo closes a hand over the imaginary surface',[N,'lower',A]],
      [31.49,'Aronnax demonstrates a diagonal ram from beneath',[A,'point',sea]],
      [33.548,'Mark the two different positions of the poles',[A,'measure',N]],
      [34.743,'Nemo turns the argument back with a bow',[N,'bow',A]])
    r.reach(A,'right',p=>p>=31.49&&p<32?[-.59,.977+.679*ease(p,31.49,32),-.766-.263*ease(p,31.49,32)]:undefined)
  },
  under(r) {
    const [,free,down,watch,hit,again,thin,open]=r.script(
      [35,'Stand by the air gauges during compression',[A,'lower',port],[C,'listen',A]],
      [35.411,'Watch the crew free the plates of new ice',[C,'point',port]],
      [35.589,'Enter the water below the undulating ceiling',[A,'brace',port],[C,'listenUp',port]],
      [39.055,'Keep a night watch by the deserted glass',[A,'lower',port,-.671,-2.415],[C,'shade',port,.622,-2.251]],
      [39.281,'Strike the underside on the first ascent',[A,'brace',port],[C,'crouch',port]],
      [39.463,'Sound the roof again and record its profile',[A,'count',port],[C,'listenUp',port]],
      [39.765,'The gauge follows a thinning ice field upwards',[A,'point',port],[C,'lower',port]],
      [39.977,'Nemo enters to announce open water',[N,'point',door],[A,'listen',N],[C,'listenUp',N]])
    r.hide(N,35,open)
    const roof=floe(r,'Ice ceiling',8.36,4.62)
    track(r,roof,[free,0,-3,-9,0,PI],[down,0,6.1,-9,0,PI],[watch,0,7,-8,0,PI],[hit,0,3.88,-7,0,PI],
      [39.377,0,5.83,-8,0,PI],[again,0,3.751,-7,0,PI],[thin,3,4.45,-8,0,PI],[open,18,6,-13,0,PI])
    instrument(r,[1.521,1.131,-3.36],p=>1.414*ease(p,35,down)-1.122*ease(p,again,open))
  },
  open(r) {
    const [,sun,land,round,launchAt,shore,holdAt]=r.script(
      [1,'Rush out among birds and scattered floes',[A,'run'],[N,'lower',sea],[C,'shade',sea]],
      [4.317,'Look up for a noon sun through leaden fog',[A,'listenUp',sea,.174,-1.386],[N,'point',sea]],
      [6.071,'Locate the solitary southern island',[A,'point',[-8,-17]]],
      [6.196,'Make a cautious circuit of its shore',[C,'shade',[9,-21]],[N,'lower',port]],
      [6.749,'Send the boat down with the instruments',[N,'point',port],[C,'lower',port]],
      [6.927,'Bump gently on the sand',[A,'brace',C],[C,'jump',sea]],
      [6.988,'Check Conseil before he can jump ashore',[A,'pull',C,-.313,-.674],[C,'brace',A,.361,-.713]])
    fog(r,[0,.93,-19],sun,land)
    const island=floe(r,'Polar island',8,6)
    track(r,island,[land,-13,-.96,-31],[round,7,-1.15,-18],[shore,3,-1.067,-12])
    const launchG=put(r.s.live,launch(),...zero)
    show(r,launchG,launchAt)
    track(r,launchG,[launchAt,0,.741,-4.71],[shore,3,-.43,-10])
    join(r,A,C,[0,1.21,-.664],holdAt,7,true)
  },
  landing(r) {
    const [,honour,leap,land,climb,fold,,next,near]=r.script(
      [7,'Offer the untouched beach to the captain',[A,'offer',N],[C,'lower',N],[N,'listen',A]],
      [8.539,'Nemo verifies the absence of tracks',[N,'lower',port]],
      [9.044,'Jump lightly off the bow',[N,'jump',0,-.586,-1.108,.326]],
      [9.137,'Make the first impression in the red sand',[N,'brace',0,-.557,-.638]],
      [9.331,'Climb the sloping rock',[N,'walk',0]],
      [9.548,'Cross the arms and survey the southern region',[N,'clutch',sea,-.512,.556]],
      [10.317,'Turn and invite the others',[N,'offer',A]],
      [11.073,'Aronnax lands, then Conseil',[A,'walk',0],[C,'walk',0]],
      [12.361,'Stop for birds crowding round their feet',[A,'lower',port,.468,.351],[C,'kneel',port,1.537,.415],[N,'shade',sea]],
      [13.39,'Conseil jokingly indicates a wick on a petrel',[C,'point',port]])
    const footprint=ball(r.s.live,0x8d5645,.096,.009,.171,-.559,.009,-.642)
    footprint.name='First footprint';show(r,footprint,land)
    r.frame(p=>r.part(N,'head').rotation.x+=.213*arc(p,honour,leap)-.17*arc(p,climb,fold))
    for(const k of signs) {
      const birdG=put(r.s.live,bird(true),...zero)
      track(r,birdG,[next,k*3.447,0,-1.4],[near,.31+.643*k,.04,-.36])
    }
  },
  nests(r) {
    const [,rush,hunt,fogAt,lean,snow]=r.script(
      [14,'Tread between the burrows of the nesting ground',[C,'lower',port],[A,'listenUp',port],[N,'shade',sea]],
      [14.115,'Birds emerge all round the men',[C,'kneel',port],[A,'point',port]],
      [14.195,'Nemo signals a hunt among the unafraid birds',[N,'point',[-3,-2]]],
      [14.438,'Look in vain for the missing sun',[A,'shade',sea],[C,'listenUp',sea]],
      [14.676,'Nemo leans against a rock watching the grey sky',[N,'lower',sea,1.968,-.63]],
      [14.955,'The noon fog becomes snow',[N,'brace',sea],[A,'clutch',N]],
      [15.402,'Postpone the sight and return to the boat',[N,'point',[6,-5]],[C,'lower',N]])
    fog(r,[0,2.14,-8],fogAt,15.4)
    for(let i=0;i<5;i++)track(r,put(r.s.live,bird(true),...zero),[rush,i-2,-.331,-3.14],[hunt,i-2,.06,-2.139],[lean,i-2,0,-1.86])
    for(let i=0;i<19;i++) {
      const flake=ball(r.s.live,0xfffffd,.023,.023,.024,3.7*sin(i),3.412,-1.3+cos(i))
      show(r,flake,snow)
      r.frame(p=>flake.position.y=3.412-(i*.77+5.3*ramp(p,snow,16))%3.412)
    }
  },
  seals(r) {
    const [,clear,groups,,watch,suckle,hops,protect]=r.script(
      [16,'Study the coast while a storm of snow passes',[A,'study',port],[C,'listenUp',port]],
      [16.451,'The snow stops and the men land without Nemo',[C,'walk'],[A,'walk']],
      [16.784,'Discover sea mammals unmoved by their approach',[A,'lower',port,-.619,-1.168],[C,'point',port,.647,-1.039]],
      [17.415,'Conseil asks for the names',[C,'offer',A]],
      [19.183,'Go to the edge of the bay and watch the families',[C,'kneel',port],[A,'shade',port]],
      [19.223,'Indicate a mother with her young',[A,'point',port]],
      [19.295,'Follow a pup’s first short hops',[C,'lower',port],[A,'kneel',port]],
      [21.416,'Keep well clear of the watchful parent',[A,'hush',C],[C,'bow',A]])
    const pup=put(r.s.live,animal('seal'),...zero)
    track(r,pup,[watch,-.36,.133,-2.297],[suckle,-.173,.177,-2.29],[hops,-.13,.146,-2.19],[20,1.143,.147,-2.021])
    r.frame(p=>{
      pup.position.y+=.139*Math.abs(sin(PI*4*ramp(p,hops,20)))
      r.item('Rookery sentinel').rotation.z=.17*arc(p,groups,watch)-.173*arc(p,hops,protect)
    })
    fog(r,[0,.871,-9],16.117,clear)
  },
  morses(r) {
    const [,sound,climb,slip,grip,rise,ridge,,meet]=r.script(
      [24,'Stop at the promontory and listen beyond it',[C,'listenUp',sea],[A,'lower',C]],
      [25.415,'Conseil identifies an imaginary herd of bulls',[C,'point',port],[A,'listen',C]],
      [29.084,'Scramble up the slippery stone',[C,'walk'],[A,'walk']],
      [29.479,'Aronnax rolls on his hip',[A,'crouch',C,.387,-.757,.086,.183,.616],[C,'lower',A,-.429,-.716]],
      [29.813,'Conseil takes the professor by the hand',[C,'kneel',A],[A,'kneel',C]],
      [30.526,'Raise him and demonstrate a broader step',[C,'walk'],[A,'walk']],
      [31.417,'Reach the ridge above the playful walruses',[C,'shade',port,-.913,.441],[A,'lower',port,.211,.351]],
      [32.231,'Examine the great tusks at rest',[A,'kneel',port,.39,-1.117],[C,'lower',port]],
      [32.482,'Rejoin Nemo at his observation point',[N,'shade',sea,1.366,-.741],[A,'listenUp',sea],[C,'listen',N]])
    join(r,C,A,[-.043,.843,-.722],grip,rise)
    r.hide(N,24,meet)
    r.frame(p=>{
      r.item('Rookery sentinel').rotation.z=.27*arc(p,sound,climb)+.186*sin(p*9)*arc(p,ridge,32)
      r.part(A,'calfL').rotation.x+=.31*arc(p,slip,grip)
    })
  },
  equinox(r) {
    r.script(
      [33,'Hold the unused sextant below the clouded horizon',[N,'lower',sea],[A,'shade',sea],[C,'listen',N]],
      [35.57,'Describe the shallow arc of the disc',[N,'measure',A]],
      [37.138,'Dispense with the sextant and indicate the watch',[N,'point',A],[A,'study',N]],
      [37.672,'Draw an imaginary horizon through the centre of the sun',[N,'lower',sea],[C,'point',sea]],
      [38.573,'Aronnax allows for the uncertain hour of equinox',[A,'count',N]],
      [39.536,'Wave off the slight error and lead them back',[N,'offer',A],[A,'bow',N]])
    property(r,N,'sextant',33,37.138)
    property(r,A,'watch',37)
  },
  clearing(r) {
    const [,,,refuse,board,whales,spout]=r.script(
      [40,'Leave the unproductive shore as night closes in',[A,'lower',sea],[C,'point',sea],[N,'bow',A]],
      [40.815,'Meet on deck before breakfast',[N,'shade',sea],[A,'listenUp',sea]],
      [41.386,'Consider a place for the last attempt',[N,'point',[9,-18]],[A,'listen',N]],
      [42.103,'Ned refuses to join the landing party',[L,'clutch',A],[A,'lower',L]],
      [42.421,'Embark with the instruments',[N,'study',port],[A,'shade',sea]],
      [42.626,'Distinguish the whale species along their track',[A,'point',sea],[N,'shade',sea]],
      [42.819,'A high column announces the finback',[A,'listenUp',sea]])
    r.hide(N,40.16,40.717);r.hide(C,40.741);r.hide(L,40,refuse-.075);r.hide(L,board)
    for(let i=0;i<6;i++){
      show(r,whale(r,i),board)
      breathe(r,i,i===1?spout:whales+.017*i,42.976)
    }
    fog(r,[0,.93,-15],40.714,41.23)
  },
  pole(r) {
    const [,climb,top,read,look,watch,noon,give,shoulder,claim,flag,bye]=r.script(
      [43,'Set out over sharp lava in clearing weather',[N,'walk'],[A,'walk']],
      [43.23,'Nemo climbs ahead with unexpected agility',[N,'walk',0,-.483,-.281],[A,'walk',0,.479,-.657]],
      [43.382,'Reach the summit and turn north',[N,'shade',sea,-.494,.716],[A,'listenUp',sea,.571,.632]],
      [43.675,'Read the mean barometric height',[N,'study',A],[A,'lower',N]],
      [43.824,'Track the half-hidden disc in the correcting glass',[N,'scan',sea]],
      [43.915,'Aronnax checks the chronometer with a racing pulse',[A,'study',N]],
      [44.133,'Announce twelve',[A,'talk',N],[N,'scan',sea]],
      [45.554,'Hand over the glass that bisects the sun',[N,'offer',A],[A,'listen',N]],
      [46.768,'Lay a hand on the professor’s shoulder',[N,'pull',A,-.39,.541],[A,'listenUp',sea,.247,.413]],
      [47.646,'Claim the ninetieth degree',[N,'point',sea],[A,'listen',N]],
      [50.172,'Unfurl black cloth with the golden initial',[N,'pull',[1.7,-2.14],1.29,-1.732],[A,'shade',N]],
      [51,'Turn and bid the departing sun farewell',[N,'yearn',sea],[A,'listenUp',sea]])
    property(r,A,'watch',read,claim)
    const sun=ball(r.s.live,lit(0xffbe52),1.819,1.819,1.819,0,2.3,-34)
    track(r,sun,[top,-5,2.489,-37],[noon,0,-.387,-36],[bye,3,-1.236,-36],[52,5,-3.346,-36])
    r.reach(N,'right',p=>p>=give-.086&&p<give+.163?[.031,1.322,.576]:
      p>=shoulder&&p<claim?[.091,1.414,.519]:p>=flag&&p<bye?[1.657,1.571,-2.134]:undefined)
    r.reach(A,'left',p=>p>=give-.086&&p<give+.163?[.031,1.322,.576]:p>=give&&p<shoulder?[.42,1.592,.23]:undefined)
    r.frame(p=>{
      const telescope=r.part(N,'Nautilus · Property · scope')
      telescope.visible=p>=look&&p<claim
      const hand=p<give?r.part(N,'rightHand'):r.part(A,'leftHand')
      if(telescope.parent!==hand)hand.add(telescope)
      if(p<give)focusScope(actorAt(r.pivot(N))!)
      else{telescope.rotation.set(-.077,0,0);telescope.scale.z=1}
      r.part(A,'head').rotation.x+=.171*arc(p,watch,noon)-.11*arc(p,climb,top)
    })
  },
} satisfies Sheet
