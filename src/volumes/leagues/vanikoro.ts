import { Vector3 } from 'three'
import { chair } from '../../furniture'
import { brass, silver } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { put } from '../../world/workshop'
import { paddle, sweeps } from './boats'
import { A,C,L,M,N,arc,ease,port,sea,type Sheet } from './log'
import { specimen } from './navigation'
import { cable, hold, join, parcel, property, show, socket, splash, track } from './rigging'
import { launch,steamer } from './ships'
import { bloom,outcrop } from './terrain'
import { form,iron,zero } from './yard'

const P='Perouse',G='Guide',T='Trader',D='Dillon',U='Urville',J='Langle'
const {PI,sin}=Math
export const vanikoro={
  builders(r) {
    r.script(
      [1,'Follow the remains of shipping beneath the windows',[A,'lower',port],[N,'listen',A]],
      [1.766,'Join the growing reefs into a future continent',[A,'measure',N],[N,'lower',A]],
      [3,'Nemo rejects the projected continent with one gesture',[N,'hush',A],[A,'listen',N]],
      [4.654,'Come near the glass at Clermont',[A,'point',port,-.354,-2.91],[N,'shade',port,.791,-2.19]],
      [5.526,'Trace the broken ring enclosing a lagoon',[A,'count',port]],
      [5.862,'Lift the hand vertically for the steep fringe',[A,'point',port]])
    const fan=put(r.s.live,bloom('fan'),-.56,-1.12,-6.11)
    r.frame(p=>fan.scale.setScalar(.25+3.12*ease(p,4.65,5.956)))
    specimen(r,'bream',1,2,4.3)
  },
  wall(r) {
    const [,close,,retreat,tahiti]=r.script(
      [6,'Raise the eye from a minute polyp to the wall',[A,'listenUp',sea],[C,'lower',sea]],
      [7.276,'Train the searchlight down the white face',[A,'point',sea],[C,'shade',sea]],
      [7.823,'Show the tiny increment made in a century',[A,'count',C],[C,'brace',A]],
      [8.159,'Let Clermont fall astern as the course turns west',[C,'point',[-14,-21]],[A,'shade',[12,-21]]],
      [9.531,'Pick up the high summits of Tahiti',[C,'listenUp',sea],[A,'point',[9,-16]]])
    const wall=put(r.s.live,outcrop('limestone'),0,-2,-13)
    wall.scale.set(8,4.7,2.31)
    const lamp=r.s.lightAt(0,2,-8,0x80d8ff,0,12)
    r.frame(p=>{
      wall.position.x=-31*ease(p,retreat,tahiti)
      lamp.intensity=48*arc(p,6,retreat)
      lamp.position.y=4-3.3*ease(p,close,8)
    })
  },
  christmas(r) {
    const [,holiday,enter,touch,word,jump]=r.script(
      [10,'Work across the New Hebrides on the planisphere',[A,'sit',PI,-.618,-2.767]],
      [11.173,'Notice Ned’s regret at the missing Christmas feast',[L,'clutch',A,1.221,-.264],[A,'sit',2.796]],
      [11.536,'The long-absent captain enters the saloon',[N,'walk',A,2.964,.84],[A,'sit',PI]],
      [11.896,'Lay a fingertip on the decisive spot',[N,'point',port,.167,-2.836]],
      [12,'Give only the name of the island',[N,'talk',A]],
      [13.851,'Aronnax jumps up at the name',[A,'jump',N,-.564,-1.991,.153]],
      [14.148,'Land clear of the seat and face the captain',[A,'brace',N,-.766,-1.72]],
      [16.437,'Ask to see where the two vessels struck',[A,'measure',N],[N,'listen',A]],
      [19.23,'Nemo indicates that they have already arrived',[N,'point',port],[A,'shade',port]])
    const seat=put(r.s.live,chair(),-.618,0,-2.767,PI)
    seat.name='Chart chair'
    r.block(seat,.49,.49)
    r.frame(p=>seat.position.x=-.618-.753*ease(p,jump-.156,jump))
    r.hide(L,10,holiday);r.hide(L,enter);r.hide(N,10,enter)
    r.reach(N,'right',p=>p>=touch&&p<word+.921?[.253,1.498,-3.336]:undefined)
    r.frame(p=>r.part(A,'head').rotation.y+=.341*arc(p,word,jump))
  },
  vanikoro(r) {
    r.script(
      [20,'The professor reaches the platform before Nemo',[A,'shade',sea],[N,'walk',A]],
      [21.121,'Distinguish the unequal volcanic peaks to the northeast',[A,'point',[11,-16]],[N,'lower',sea,-.622,-.343]],
      [21.586,'Pass between the reef and the breakers',[A,'brace',sea],[N,'point',[-11,-12]]],
      [21.804,'Look under the mangroves at the watchers',[A,'shade',[6,-14]]],
      [22,'Nemo asks for the known account of the wreck',[N,'offer',A],[A,'listen',N]],
      [26.249,'Aronnax begins the history with both corvettes',[A,'measure',N],[N,'listen',A]])
    for(const k of signs)splash(r,[4*k,-.9,-7],21.48,21.763,2.21)
  },
  perouse(r) {
    const [,sail,seek,report,miss,lost]=r.script(
      [27,'La Perouse and de Langle exchange final salutes',[P,'salute',J],[J,'salute',P]],
      [27.327,'Bring the second corvette alongside and head out',[P,'point',sea],[J,'shade',sea]],
      [27.8,'Fade the original expedition; send out the search pair',[P,'lower',sea],[J,'point',sea]],
      [28.28,'A third sail delivers news of wreckage'],
      [29.231,'Carry both searchers straight past Vanikoro'],
      [29.643,'Let the bereaved expedition pass out of view'])
    r.hide(P,seek);r.hide(J,seek)
    for(const k of signs) {
      const ship=put(r.s.live,steamer(true),0,0,0)
      if(k<0)r.emptyMark={anchor:ship,label:'Vanikoro search expedition',y:3.71}
      track(r,ship,[sail,-18*k,-1.1,-21],[seek,k*12,-1.21,-34],[report,k*7,-1.35,-22],[miss,k*9,-1.21,-17],[lost,44+k*10,-1.3,-22])
      show(r,ship,k<0?sail:seek)
    }
    const messenger=put(r.s.live,launch(),0,0,0)
    track(r,messenger,[report,-3,-2.24,-16],[miss,15,-2.21,-22])
    show(r,messenger,report,miss)
  },
  dillon(r) {
    const [,canoe,trade,read,,returnAt,,relic]=r.script(
      [30,'Dillon spots the approaching canoe',[D,'shade',sea],[T,'offer',D]],
      [30.439,'Bring the engraved hilt up beside him',[T,'offer',D,.442,.271],[D,'listen',T,-.553,.257]],
      [30.537,'Exchange the hilt for a coin',[D,'offer',T],[T,'lower',D]],
      [30.658,'Dillon turns the lettering to the sun',[D,'study',T],[T,'point',sea]],
      [31.824,'Wind and tide turn his course back',[D,'brace',sea],[T,'lower',D]],
      [32.504,'The new expedition sails from Calcutta',[D,'point',[-11,-25]]],
      [33.417,'Anchor in the harbour of Vanou',[D,'lower',sea]],
      [34.596,'Inspect the bronze foundry mark among the wreckage',[D,'examine',[0,-.613],-.719,-.216]],
      [35.357,'Leave the unlucky anchorage',[D,'shade',sea]])
    const hilt=put(r.s.live,form('Inscribed silver sword hilt',m=>{
      m.rod(silver,[0,-.074,0],[0,.107,0],.018)
      m.rod(silver,[-.081,.074,0],[.081,.074,0],.012)
      for(let i=0;i<8;i++)m.hoop(brass,[0,.01*i,0],.019,.002)
    }),...zero)
    show(r,hilt,canoe,relic);hold(r,hilt,T,canoe,trade);hold(r,hilt,D,trade,relic)
    const coin=parcel(r,'coin')
    show(r,coin,canoe,returnAt);hold(r,coin,D,canoe,trade,'leftHand');hold(r,coin,T,trade,returnAt,'leftHand')
    join(r,D,T,[-.019,1.257,.229],trade-.07,read)
    r.hide(T,returnAt)
  },
  astrolabe(r) {
    const [,guide,,gifts,reef,haul,loss]=r.script(
      [36,'Examine a contradictory report at Hobart Town',[U,'study',port],[G,'lower',U]],
      [37.251,'Take on the interpreter for the reef passage',[G,'point',sea],[U,'listen',G]],
      [38.365,'Answer the fruitless inquiries with empty palms',[G,'measure',U],[U,'lower',G]],
      [39.246,'Offer gifts to gain a guide to the wreck',[U,'offer',G,-.521,-.483],[G,'offer',U,.532,-.472]],
      [40.279,'Show what lies concreted into the reef',[G,'point',port],[U,'shade',port]],
      [40.757,'Haul the heavy anchor up between the boats',[U,'pull',port],[G,'pull',port]],
      [41.361,'Indicate the unknown course of the survivors',[G,'point',[12,-14]],[U,'bow',G]],
      [42.623,'The last expedition finds the monument untouched',[U,'lower',sea]])
    r.hide(G,36,guide)
    const gift=parcel(r,'bundle')
    show(r,gift,38,gifts+.27);hold(r,gift,U,38,gifts);hold(r,gift,G,gifts,gifts+.27)
    join(r,U,G,[0,1.268,-.451],gifts-.091,gifts+.06)
    const anchor=put(r.s.live,form('Recovered anchor',m=>{
      m.rod(iron,zero,[0,.94,0],.054)
      m.rod(iron,[-.36,.78,0],[.36,.78,0],.027)
      m.tube(iron,[[-.516,.331,0],[0,0,0],[.529,.339,0]],.047)
    }),...zero)
    track(r,anchor,[reef,0,-2,-6],[haul,0,-.33,-4],[loss,0,.062,-1.791])
    show(r,cable(r,'Anchor',()=>socket(r,U),()=>anchor.localToWorld(new Vector3(0,.937,0))),reef,loss)
  },
  tin(r) {
    const [,follow,portAt,first,second,third,,lid,open,paper]=r.script(
      [43,'Question the fate of the third vessel',[N,'measure',A],[A,'lower',N]],
      [45.279,'Beckon Aronnax to follow into the saloon',[N,'offer',A],[A,'walk']],
      [46.158,'Rush to the aperture beyond the case',[A,'shade',port,1.167,-2.748],[N,'lower',port,-.807,-1.764]],
      [47.36,'Follow the Boussole onto the southern reef',[N,'point',port],[A,'listen',N]],
      [47.44,'Show the Astrolabe going to her assistance',[N,'measure',port]],
      [47.7,'Trace the last small vessel towards the Solomons',[N,'point',[9,-9]]],
      [49.355,'Turn to the recovered evidence',[N,'lower',[0,-2.81],-.449,-2.063],[A,'listen',N,.498,-2.039]],
      [50.19,'Show the corroded French arms',[N,'point',[0,-2.756]]],
      [50.614,'Lift the tin lid',[N,'pull',[0,-2.74]]],
      [51.182,'Read the marginal notes on the yellow papers',[N,'offer',A],[A,'study',N]],
      [52.617,'Turn from the instructions to the hoped-for coral grave',[N,'bow',port],[A,'lower',N]])
    const lidG=r.item('Nautilus · Tin dispatch lid')
    r.frame(p=>lidG.rotation.x=1.571-1.459*ease(p,open,50.826))
    r.reach(N,'right',p=>p>=lid&&p<50.861?[-.171,1.148+.33*ease(p,open,50.826),-2.586-.147*ease(p,open,50.826)]:undefined)
    property(r,N,'roll',paper)
    specimen(r,'wrasse',follow,portAt,first)
    specimen(r,'bream',first,second,third)
  },
  year(r) {
    const [,joinAt,greet,thanks]=r.script(
      [1,'Watch Vanikoro drop away into the night',[A,'shade',sea],[C,'walk',A,-2.06,.836]],
      [2.474,'Join the professor at first light',[C,'bow',A,-.521,-.494],[A,'listen',C]],
      [3.288,'Offer formal New Year wishes',[C,'offer',A]],
      [4.316,'Accept the wishes as if at home in Paris',[A,'offer',C]],
      [4.757,'Set release against a further voyage',[A,'measure',C]],
      [5.896,'Conseil chooses to see everything',[C,'point',sea],[A,'shade',sea]])
    r.hide(C,1,joinAt-.322)
    join(r,C,A,[.014,1.226,-.652],greet,thanks+.096)
  },
  coralSea(r) {
    const [,cook,dive,haul,weed,newRoute]=r.script(
      [6,'Look ahead to the dangerous Australian bank',[A,'point',sea],[C,'shade',sea]],
      [6.726,'Show the coral plug that saved Cook’s keel',[A,'measure',C],[C,'listen',A]],
      [7.366,'Bend against the tug of the diving planes',[A,'brace',sea],[C,'clutch',port]],
      [7.718,'Look down into the catch of striped mackerel',[A,'kneel',port],[C,'lower',A]],
      [8.773,'Lift the seaweed destined for the museum',[A,'study',C],[C,'point',A]],
      [9.616,'Follow Nemo’s announced route through Torres',[N,'point',[9,-17]],[A,'listen',N],[C,'shade',sea]],
      [10.843,'Check the pace of the screw among the islets',[A,'lower',sea],[C,'point',sea]])
    r.hide(N,6,newRoute-.16);r.hide(N,10)
    const leaf=put(r.s.live,bloom('tuft'),...zero)
    leaf.scale.setScalar(.37)
    show(r,leaf,haul);hold(r,leaf,A,weed)
    splash(r,[-4,-.9,-9],cook,dive,3.9)
  },
  straits(r) {
    const [,charts,rocks,,turn,ebb,hit,down]=r.script(
      [11,'Join the deserted platform in rough water',[L,'brace',sea],[C,'lower',sea],[A,'study',port]],
      [11.515,'Consult the strait charts beside the pilot house',[A,'count',sea],[L,'shade',sea]],
      [14.366,'Ned singles out coral high enough to tear the keel',[L,'point',[-7,-9]],[A,'listen',L]],
      [15.639,'Follow the northward curve and sudden return',[C,'point',[11,-11]],[A,'study',sea]],
      [16.749,'Swerve west for Gilboa',[A,'shade',[-7,-12]],[L,'brace',sea]],
      [17.161,'Watch the falling tide uncover the reef',[L,'lower',port],[C,'shade',sea]],
      [17.676,'Strike the rock and stop short',[A,'jump',port,.717,-.913,.16,.76],[C,'brace',port],[L,'crouch',port]],
      [17.77,'Aronnax falls forward; the ship settles to port',[A,'prone',sea,.652,-.41],[L,'brace',A],[C,'kneel',A]])
    const map=parcel(r,'pages');show(r,map,charts,hit);hold(r,map,A,charts,hit)
    const shoal=put(r.s.live,outcrop('limestone'),0,0,0)
    shoal.name='Torres grounding'
    shoal.scale.set(3.2,2.39,2.3)
    track(r,shoal,[rocks,-19,-2.4,-15],[turn,11,-2.67,-13],[ebb,6,-2.417,-9],[hit,.56,-2.287,-4.59],[down,.56,-2.1,-4.573])
    splash(r,[.56,-.88,-4.8],hit,down+.186,1.58)
    r.frame(p=>{r.pivot(L).rotation.z-=.122*ease(p,hit,down);r.pivot(C).rotation.z-=.122*ease(p,hit,down)})
  },
  incident(r) {
    r.script(
      [18,'Aronnax stirs while the two officers inspect the grounding',[A,'prone',sea,.652,-.41],[N,'lower',port],[M,'talk',N]],
      [18.462,'Rise to overhear their unfamiliar exchange',[A,'brace',N],[N,'talk',M]],
      [19.454,'Measure the exposed reef on the lee side',[M,'point',sea],[N,'lower',sea]],
      [20.778,'Approach Aronnax without haste',[N,'listen',A,-.582,-.613],[A,'listen',N]],
      [22,'Reduce the accident to an incident',[N,'lower',A]],
      [24.36,'Refuse land with a sharp shake of the head',[N,'hush',A]],
      [27.386,'Mark the difference between tides',[N,'measure',A],[A,'lower',port]],
      [27.746,'Indicate the moon that will free the vessel',[N,'listenUp',sea],[M,'point',sea]])
    r.frame(p=>r.part(N,'head').rotation.y+=.346*sin(18*p)*arc(p,24.36,25))
  },
  leave(r) {
    r.script(
      [28,'Nemo leads his second down the hatch',[N,'crouch',port,5.88,-1.76],[M,'lower',N,4.969,-1.251],[A,'listen',N],[L,'lower',A],[C,'listen',A]],
      [29,'Ned comes up in their place',[L,'offer',A,-.431,-.463],[A,'listen',L]],
      [30.627,'Aronnax counts the days until the ninth',[A,'count',L]],
      [33.526,'Conseil queries the missing anchor',[C,'point',sea],[L,'listen',C]],
      [34.571,'The Canadian shrugs at Conseil',[L,'measure',C]],
      [35.773,'Expound a plan to leave the useless hull',[L,'point',sea],[A,'hush',L]],
      [37.348,'Single out possible game beneath the trees',[L,'shade',[9,-15]],[C,'listen',L]],
      [38.389,'Conseil adds his own request for shore leave',[C,'offer',A],[A,'bow',C]],
      [41.138,'Nemo grants the request without demanding a pledge',[N,'offer',A,1.612,-.863],[A,'bow',N],[L,'listenUp',N]])
    r.hide(M,28.42);r.hide(N,28.286,41)
  },
  hunger(r) {
    const [,row,joy,,game,,shore,stop]=r.script(
      [42,'Cast off with the hunting gear aboard',[A,'sit'],[L,'sit'],[C,'sit']],
      [42.468,'Aronnax and Conseil bend to their oars, Ned steers',[A,'sit'],[L,'sitTalk'],[C,'sit']],
      [43.448,'Ned looks ahead as if already free',[L,'sit',2.117]],
      [44.343,'Turn to the oarsmen over the prospect of meat',[L,'sitTalk',C],[C,'sitTalk']],
      [47.291,'Aronnax warns that the game may turn hunter',[A,'sitTalk'],[L,'sit',A]],
      [50.221,'Ned promises the first four-footed prize',[L,'sitTalk',C]],
      [53.235,'Run the bow gently onto sand',[A,'sit'],[C,'sit'],[L,'sit',2]],
      [53.692,'Ship both oars inside the reef',[L,'sitTalk',C]])
    const cycle=sweeps(r,[42,0],[row,1],[joy,5],[game,12],[shore,23],[stop,23.25])
    paddle(r,C,cycle,1);paddle(r,A,cycle,-1)
    for(const id of [C,A] as const)r.frame(p=>{
      r.part(id,'head').rotation.y+=(id===C?1:-1)*.591*arc(p,joy,shore)
    })
    const tiller=put(r.s.live,form('Pinnace tiller',m=>m.rod(iron,zero,[0,-.226,1.318],.028)),...zero)
    hold(r,tiller,L)
    r.frame(p=>tiller.rotateY(.412*arc(p,row,joy)-.537*arc(p,game,shore)))
    track(r,r.item('Attendant boat'),[42,-7,-.11,-8],[shore,-22,-.17,-37])
    const sand=put(r.s.live,outcrop('limestone'),0,0,0)
    sand.scale.set(13,1.46,4)
    track(r,sand,[game,0,-1.651,-29],[shore,0,-1.536,-7],[stop,0,-1.41,-6.371])
  },
} satisfies Sheet
