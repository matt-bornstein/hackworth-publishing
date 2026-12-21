import { Vector3 } from 'three'
import { brass } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { ball, glass, put } from '../../world/workshop'
import { sweeps } from './boats'
import { trawl } from './crespo'
import { wings } from './flight'
import { animal, reefFish } from './life'
import { A,C,H,L,N,arc,ease,port,pulse,ramp,sea,type Sheet } from './log'
import { cable,castOff,fog,hold,join,property,show,splash,track,weapon } from './rigging'
import { launch, steamer } from './ships'
import { barrel, form, oak, ring, zero } from './yard'

const {PI,sin,cos}=Math
const pilot='Pilot'
export const arabia={
  where(r) {
    r.script(
      [1,'See Ceylon disappear astern among the channels',[A,'shade',sea],[L,'lower',sea]],
      [3.878,'Ned comes over to demand their destination',[L,'offer',A,-.476,-.544],[A,'listen',L]],
      [5.359,'Close off the Persian Gulf with both hands',[L,'measure',A]],
      [6.513,'Aronnax points out another entrance',[A,'point',[9,-11]]],
      [7.331,'Block the uncut isthmus as well',[L,'warn',A]],
      [10.443,'Trace the long route south round Africa',[A,'point',[-12,-9]],[L,'shade',[-12,-9]]],
      [11.49,'Press him again at the Cape',[L,'offer',A]],
      [12.71,'Turn back to the open sea rather than promise Europe',[A,'lower',sea],[L,'bow',A]])
  },
  muscat(r) {
    r.script(
      [13,'Sweep the indecisive course across Oman',[A,'scan',[-12,-21]],[C,'lower',A]],
      [14.328,'Catch the white houses against black rock',[A,'scan',[4,-31]],[C,'point',[4,-31]]],
      [14.873,'Lose the minarets as the hull dives',[A,'lower',port],[C,'brace',port]],
      [15.639,'Show the funnel of Aden between both hands',[C,'measure',A],[A,'listen',C]],
      [16.733,'Sight the octagonal towers on the headland',[A,'scan',[11,-33]],[C,'shade',sea]],
      [17.713,'Wait for a reversal that never comes',[A,'lower',C],[C,'point',sea]])
    fog(r,[1,.411,-14],14.89,15.231)
  },
  mocha(r) {
    const [,hide,traffic,clear,ruins]=r.script(
      [18,'Examine the narrow entrance to the Red Sea',[A,'scan',sea]],
      [19.241,'Duck below the lines of traffic',[A,'brace',port]],
      [19.57,'Look up for passing steamers on both sides',[A,'listenUp',[-7,-14]]],
      [20.712,'Rise cautiously to take a new bearing',[A,'shade',sea,.463,-1.412]],
      [21.238,'Pick out date trees in the ruined town at dawn',[A,'scan',[6,-31]]])
    for(const k of signs){
      const ship=put(r.s.live,steamer(),...zero)
      show(r,ship,hide,ruins)
      track(r,ship,[hide,k*24,.23,-29],[traffic,k*8,.13,-16+5*k],[clear,-k*26,.37,-23])
    }
  },
  sponges(r) {
    r.script(
      [22,'Inspect the deeper African side through clear water',[A,'lower',port],[C,'shade',port]],
      [22.251,'Compare the green fur with the bright coral bushes',[A,'study',C],[C,'point',port]],
      [22.676,'Lift both eyes to follow the Tehama formations above the surface',[A,'listenUp',port,-.47,-2.736],[C,'shade',port,.653,-2.719]],
      [23.738,'Return to the illuminated specimens below',[C,'lower',port],[A,'point',port]])
    const wash=r.s.lightAt(0,1,-6,0xaefff9,0,7)
    r.frame(p=>{wash.position.x=5*sin(PI*p);wash.intensity=26*ease(p,22,22.25)})
  },
  historians(r) {
    const [,enter,offer,take,,,smile,,craft,steam]=r.script(
      [24,'Gauge the broadest part of the gulf',[A,'shade',sea]],
      [25.237,'Nemo comes up after the bearings',[N,'walk',A,-2.1,.17]],
      [25.874,'Offer a cigar before the questions begin',[N,'offer',A,-.469,-.52],[A,'offer',N,.588,-.519]],
      [26.168,'Aronnax takes it as Nemo points out the rare sights',[A,'hush',N],[N,'point',sea]],
      [28.459,'Dismiss the hazards to the Nautilus',[N,'measure',A]],
      [30.497,'Indicate the shoals of the ancient writers',[N,'point',[-9,-18]],[A,'listen',N]],
      [32.217,'Consider a second Nautilus with a rare smile',[N,'bow',A]],
      [34.361,'Turn away at the thought of the inventor’s death',[N,'lower',sea],[A,'listen',N]],
      [37.398,'Show the frailty of an ancient sewn boat',[N,'measure',sea],[A,'shade',sea]],
      [37.796,'Contrast a modern steamer making its own course',[A,'point',[9,-13]],[N,'shade',sea]],
      [38.639,'Aronnax changes the subject to the sea’s name',[A,'offer',N]])
    r.hide(N,24,enter)
    property(r,N,'notebook',smile,craft)
    const cigar=put(r.s.live,form('Arabian cigar',m=>m.rod(oak,[0,0,-.047],[0,0,.112],.012)),...zero)
    show(r,cigar,offer,smile);hold(r,cigar,N,offer,take);hold(r,cigar,A,take,smile)
    join(r,N,A,[.037,1.256,-.518],offer,take+.069)
    const early=put(r.s.live,launch(true),...zero),modern=put(r.s.live,steamer(),...zero)
    show(r,early,craft,steam);show(r,modern,steam)
    track(r,early,[craft,-1,-.347,-11],[steam,1,-.814,-12,0,-.479])
    track(r,modern,[steam,-11,.41,-21],[39,17,.47,-24])
  },
  red(r) {
    r.script(
      [39,'Nemo offers a chronicler’s explanation',[N,'offer',A],[A,'listen',N]],
      [41.681,'Close two hands over the imagined crossing',[N,'clutch',A]],
      [43.714,'Turn aside from legend to the colour beneath them',[N,'point',port],[A,'lower',port]],
      [45.694,'Recall the red stain spreading across the Bay of Tor',[N,'measure',sea],[A,'shade',sea]],
      [46.386,'Indicate a microscopic alga between finger and thumb',[A,'count',N]],
      [50.449,'Search for traces of the historical crossing',[A,'lower',sea]],
      [53.418,'Show the mere leg-deep remnant above the sand',[N,'lower',port],[A,'listen',N]],
      [55.274,'Mark the former deep estuary north of Suez',[N,'point',[11,-23]]],
      [56.623,'Indicate the new cutting across the isthmus',[A,'measure',N]])
  },
  ring(r) {
    const [,,,,,,,catchAt,tag,returnAt,again]=r.script(
      [57,'Outline the old indirect canal by way of the Nile',[N,'measure',A],[A,'listen',N]],
      [59.877,'Salute the engineer responsible for the new passage',[N,'salute',A],[A,'bow',N]],
      [61.711,'Promise a view of Port Said within two days',[N,'point',[9,-18]],[A,'brace',N]],
      [68.481,'Aronnax describes the impossible detour round Africa',[A,'measure',N]],
      [71,'Nemo points down under the isthmus',[N,'lower',port],[A,'lower',N]],
      [75.416,'Show the outlet in the Gulf of Pelusium',[N,'point',sea]],
      [79.315,'Juxtapose fish from the two seas',[N,'study',A],[A,'listen',N]],
      [79.666,'Recall netting a fish at Suez',[N,'lower',sea]],
      [79.703,'Pass the copper ring through its tail',[N,'study',A]],
      [79.742,'Throw the marked fish back into the sea',[N,'point',sea]],
      [79.817,'Recover the same marked fish off Syria',[N,'offer',A],[A,'study',N]],
      [79.912,'Trace the hidden connection verified by the catch',[N,'point',port]])
    property(r,N,'shell',57,catchAt)
    const fish=put(r.s.live,reefFish('bonito'),...zero)
    const copper=put(fish,form('Copper tag',m=>ring(m,brass,zero,.088,.011)),-.323,.011,0)
    fish.scale.setScalar(.448)
    show(r,fish,catchAt,79.912);show(r,copper,tag)
    track(r,fish,[returnAt,-.71,1.221,-1.316],[79.781,-.91,-.94,-6],[again,-.34,1.174,-.51])
    hold(r,fish,N,catchAt,returnAt);hold(r,fish,N,again,79.912)
  },
  dugong(r) {
    const [,,point,see,stir,enter,grant,warn]=r.script(
      [1,'Notice the last sun on Djeddah before submerging',[A,'shade',sea],[C,'lower',port],[L,'listen',A]],
      [3.386,'Rest against the side of the pinnace',[L,'lower',port],[C,'shade',sea]],
      [4.699,'Extend an arm towards a moving spot on the beam',[L,'point',[6,-22]],[A,'listen',L]],
      [8.214,'Make out the long black outline at last',[A,'shade',sea],[C,'point',sea]],
      [10.481,'Ned’s hand closes round an absent harpoon',[L,'pull',sea]],
      [11.232,'Nemo recognises the hunter’s eagerness',[N,'offer',L],[L,'listen',N]],
      [16.413,'Grant permission; Ned answers with a salute',[N,'lower',L],[L,'salute',N]],
      [18.239,'Warn him against a miss',[N,'point',L],[A,'brace',N]],
      [20.289,'Show how the quarry can capsize its pursuers',[N,'measure',sea],[L,'shade',sea]])
    r.hide(N,1,enter)
    const animal=r.item('Nautilus · Creature · dugong')
    show(r,animal,point)
    track(r,animal,[point,12,-1.473,-29],[see,5,-.896,-19],[stir,1,-.838,-13],[grant,2,-.781,-11],[warn,3,-.873,-12])
  },
  pursuit(r) {
    const [,launchAt,,row,slacken,ready,throwAt,miss,call,recover,close,plunge,turn,warn,stop,spring,hit,bite,strike,sink,returnAt,tow]=r.script(
      [21,'Receive the iron and line as the crew come up',[L,'sit'],[A,'sit'],[C,'sit'],[N,'listen',A,-2.722,-1.244]],
      [21.531,'Lower the launch out of its recess',[N,'point',port],[A,'sitTalk',N]],
      [23,'Nemo stays aboard and wishes them sport',[N,'salute',A],[A,'sit',-1.572]],
      [24.22,'Six strong strokes put them in pursuit',[L,'sit',2.013],[A,'sit',-1.897]],
      [25.359,'Ned takes the iron forward; the oars go quiet',[L,'pull',sea,-.419,-2.566],[C,'sit',.19]],
      [28.581,'Rest on the rowlocks; draw the iron back',[L,'pull',sea,-.491,-3.232,0,-.196],[A,'brace',L,.923,-1.161]],
      [29.087,'Straighten and throw as the dugong dives',[L,'reach',sea]],
      [29.722,'Let the iron go through the water without holding',[L,'clutch',sea],[A,'point',sea]],
      [32,'Call for the iron as the cask drifts',[L,'warn',A]],
      [33.618,'Steer to the float and recover the shaft',[L,'pull',sea],[A,'lower',port]],
      [35.468,'Close again on the breathing animal',[L,'strike',sea]],
      [35.752,'Lose it in another sudden dive',[A,'brace',sea],[L,'warn',sea]],
      [37.771,'The pursued animal turns on the boat',[C,'sitTalk'],[L,'lower',sea]],
      [39,'Warn the rowers to brace',[L,'warn',[5,1]]],
      [41.331,'Stop with the nostrils just clear of the surface',[L,'pull',sea],[A,'shade',sea]],
      [41.832,'The dugong springs from the water',[L,'brace',sea],[A,'brace',sea]],
      [42.109,'Take the blow sideways and ship water',[A,'crouch',L],[C,'brace',sea,.234,-1.986],[L,'brace',sea]],
      [42.622,'The tusks catch the gunwale and heave it up',[A,'prone',1.55,.984,-1.951],[L,'pull',sea],[C,'crouch',port]],
      [42.94,'Ned plants the harpoon while clinging to the bows',[L,'strike',sea]],
      [43.236,'Animal and iron disappear; keep the short line paying out',[L,'lower',sea],[A,'kneel',port]],
      [43.529,'The cask and then the upturned body come back',[C,'point',sea],[A,'lower',sea]],
      [43.859,'Make fast and take the body in tow',[L,'pull',sea],[A,'brace',sea]])
    r.hide(N,row)
    sweeps(r,[launchAt,0],[row,0],[slacken,6],[ready,8.25],[miss,8.25],[recover,14],[turn,23],[stop,26],[returnAt,26],[44,28])
    const animal=r.item('Nautilus · Creature · dugong')
    const hull=r.item('Nautilus · The pinnace')
    animal.scale.setScalar(6.411)
    track(r,animal,[row,3,-.92,-29],[slacken,0,-.611,-17],[ready,-.2,-.572,-9],[throwAt,-.2,-1.319,-9],
      [miss,2,-3.5,-10],[call,8,-3.2,-15],[recover,4,-.66,-16],[close,1,-.56,-9],[plunge,2,-3.75,-11],
      [turn,4,-.613,-17,-.76],[warn,.83,-.51,-14,-1.57],[stop,0,-.7,-12,-1.57],[spring,0,-.431,-12,-1.57],
      [hit,0,-.31,-7.33,-1.57,0,.115],[bite,-.36,.189,-7.281,-1.57,.31],[strike,-.32,.091,-7.33,-1.57,.14],
      [sink,.51,-3.77,-8],[returnAt,.6,-.614,-9,0,0,PI],[44,-6,-.539,-11,0,0,PI])
    const cask=put(r.s.live,form('Tracking barrel',barrel),...zero)
    cask.scale.setScalar(.569)
    track(r,cask,[throwAt,.22,.24,-2.967],[miss,.32,-.894,-6.721],[call,1.73,-.877,-8.21],
      [recover,.291,-.783,-4.921],[strike,.254,-.779,-5.52],[sink,-.164,-1.481,-7.261],[returnAt,-.32,-.771,-7.414],[44,-4.7,-.868,-9])
    const spear=weapon(r,'harpoon')
    hold(r,spear,L,21,throwAt)
    castOff(r,spear,throwAt,miss,[-.332,1.442,-3.619],[.391,-.872,-8.342],.57)
    hold(r,spear,L,recover,strike)
    r.frame(p=>{
      if(p>=strike){
        spear.position.copy(animal.localToWorld(new Vector3(.362,.114,.041)))
        spear.rotation.set(1.47,.274,0)
      }
      hull.rotation.x=.209*arc(p,hit,sink)
      hull.position.y=-.116+.491*arc(p,hit,strike)
      if(p>=miss&&p<recover)spear.position.copy(cask.position).add(new Vector3(.173,-.31,-1.142))
    })
    cable(r,'Dugong float',()=>cask.position.clone(),()=>spear.localToWorld(new Vector3(0,-.626,0)))
    show(r,cable(r,'Dugong tow',()=>new Vector3(-2,1,-3.819),()=>animal.position.clone(),.03),tow)
    r.reach(L,'left',p=>p>=hit&&p<sink?[-.737,1,-3.741]:undefined)
    splash(r,[-.317,.026,-3.633],hit,strike,2.862)
    splash(r,[.307,-.69,-8.11],throwAt,miss,1.32)
    track(r,r.item('Attendant boat'),[21,0,1.1,-7],[launchAt,0,-.159,-7],[row,0,-.116,-16],[slacken,0,-.117,-36])
  },
  swallows(r) {
    const [,hoist,rest,ducks,cape,peak]=r.script(
      [44,'Fasten the tackle to the heavy carcass',[H,'pull',port],[A,'lower',sea],[C,'brace',port]],
      [44.538,'Hoist the dugong clear onto the platform',[H,'brace',port],[C,'pull',port],[A,'point',port]],
      [45.266,'Sea swallows come down on the rail',[A,'shade',port],[C,'point',port],[H,'lower',port]],
      [45.787,'Bring in the catch of Nile ducks',[H,'kneel',port],[C,'lower',H]],
      [46.346,'Indicate the cape between two gulfs',[A,'point',sea],[C,'shade',sea]],
      [47.552,'Trace the height of Sinai over the strait',[C,'listenUp',sea],[H,'point',sea]])
    const catchG=put(r.s.live,animal('dugong'),...zero);catchG.scale.setScalar(6.31)
    track(r,catchG,[44,0,-.731,-7.62],[hoist,0,2.356,-4.261],[44.911,0,.879,-2.781])
    show(r,catchG,44,45)
    for(const k of signs)show(r,cable(r,'Tackle',()=>new Vector3(0,4,-3.13),()=>catchG.localToWorld(new Vector3(.237*k,0,0)),.034),44,45)
    for(let i=0;i<6;i++) {
      const land=rest+.052*i
      const tern=wings(r,'tern',rest-.17,land,4)
      show(r,tern,rest-.17)
      track(r,tern,[rest-.17,i-5,6,-9],[land,i-3,1.018,-3.801])
    }
    for(const k of signs) {
      const duck=wings(r,'duck',45.494,ducks,3)
      show(r,duck,45.494,cape)
      track(r,duck,[45.494,k*3.7,2.89,-9],[ducks,k*.881,.076,-1.911])
    }
    trawl(r,ducks,cape,cape+.084,peak)
  },
  suez(r) {
    const [,,,sight,call,light,dive]=r.script(
      [48,'Observe the tint of Tor before dark',[A,'scan',sea]],
      [49.228,'Follow the illuminated rocks below',[A,'lower',port]],
      [50.634,'Pace the deck impatiently after surfacing',[A,'walk']],
      [51.328,'Discover a dim light beyond the fog',[A,'scan',sea,.837,-1.91]],
      [52,'A voice beside him names a lighthouse',[N,'point',sea,-.413,-1.543]],
      [53,'Aronnax turns to find the captain',[A,'listen',N]],
      [56.652,'Nemo turns down towards the pilot’s station',[N,'lower',port,1.172,-2.36],[A,'bow',N]])
    r.hide(N,48,call)
    const ship=r.item('Suez lightship')
    show(r,ship,sight)
    track(r,ship,[sight,-7,-.45,-37],[light,0,-.45,-24],[dive,7,-.45,-16])
    fog(r,[0,.864,-14],sight,light)
  },
  tunnel(r) {
    const [,hands,press,wall,turn,watch,take,enter,reverse,rays,release,out]=r.script(
      [57,'Enter the dark pilot house midway down the stair',[N,'walk',pilot,1.662,.318],[A,'lower',pilot,.671,.448],[pilot,'drive',-1.571,-.058,-.581]],
      [58.483,'See the pilot’s hands resting on the spokes',[N,'listen',pilot,.121,-1.573],[A,'listen',pilot]],
      [60.772,'Nemo presses the telegraph to slow the screw',[N,'pull',[-.623,-1.58]]],
      [61.318,'Follow the steep wall at dead slow',[A,'shade',port,1.382,-1.817]],
      [62.561,'The pilot turns at successive small signals',[N,'point',pilot],[pilot,'drive']],
      [63.193,'Aronnax goes to the scuttle',[A,'lower',port,1.173,-2.714]],
      [64.122,'Nemo replaces the pilot at the wheel',[N,'drive',-1.571,-.058,-.581],[pilot,'listen',N,.296,.572]],
      [64.273,'Enter the black inclined gallery',[A,'brace',port]],
      [64.852,'Reverse the screw to resist the torrent',[N,'drive'],[pilot,'brace',port]],
      [65.317,'The rock resolves into luminous streaks',[A,'shade',port]],
      [66.598,'Release the wheel and turn to Aronnax',[N,'lower',A,.407,-.79]],
      [67,'Announce the new sea',[N,'offer',A],[A,'listenUp',port]])
    const wheel=r.item('The pilot’s wheel axle')
    const rotation=(p:number)=>.21*sin(13*p)*pulse(p,wall,turn,watch,take)+.53*ease(p,take,enter)-1.114*ease(p,enter,reverse)+.482*ease(p,rays,release)
    for(const id of [pilot,N] as const)for(const k of signs)r.reach(id,k<0?'right':'left',p=>{
      if(id===pilot?p>=take-.228:p<take||p>=release)return
      const a=rotation(p)
      return [-.56,1.021-k*.181*sin(a),-.581+k*.181*cos(a)]
    })
    const button=ball(r.s.live,0xd99b46,.049,.049,.049,-.511,1.334,-1.629)
    const passage=r.item('Tunnel walls')
    r.frame(p=>{
      wheel.rotation.z=rotation(p)
      button.position.x=-.511-.037*arc(p,press,61)
      passage.position.x=-(1.17*ramp(p,hands,wall)+3.92*ramp(p,wall,take)+28.44*ramp(p,enter,out))%5
      passage.visible=p<out
    })
    r.reach(N,'right',p=>p>=press&&p<61?[-.48,1.334,-1.629]:undefined)
    for(let i=0;i<11;i++) {
      const streak=ball(r.s.live,glass(0xffd788,.48),2.67,.019,.022,0,.42+.22*i,-5.7)
      show(r,streak,enter,release)
      r.frame(p=>streak.position.x=(i*7.736+(p-enter)*19)%27-13)
    }
  },
} satisfies Sheet
