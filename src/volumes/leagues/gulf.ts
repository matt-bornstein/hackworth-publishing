import { PointLight, Vector3 } from 'three'
import { ivory } from '../../furniture/finishes'
import { sequence, signs } from '../../furniture/workshop'
import { ball, group, lit, put } from '../../world/workshop'
import { wings } from './flight'
import { A,C,L,N,arc,door,ease,mix,port,pulse,ramp,sea,type Sheet } from './log'
import { specimen } from './navigation'
import { cable, fog, hold, parcel, property, show, socket, splash, track } from './rigging'
import { steamer } from './ships'
import { form, iron, zero } from './yard'

const {sin,PI}=Math
export const gulf={
  mourning(r) {
    const [,read,,cry,leave,drift,stream]=r.script(
      [1,'Look down at the account with an unsteady hand',[A,'study',port],[N,'lower',sea]],
      [1.372,'Read it to the two witnesses',[A,'offer',C],[C,'listen',A],[L,'bow',A]],
      [2.031,'Nemo weeps over the sea that took his sailor',[N,'weep',sea],[A,'lower',N]],
      [2.531,'Aronnax recognises the remembered cry as his own language',[A,'clutch',N]],
      [3.056,'Nemo withdraws below',[N,'lower',port,2.719,-1.752,-.761]],
      [3.294,'Lose the old heading in an aimless drift',[A,'shade',sea]],
      [3.987,'Take up the course of the warmer stream',[A,'point',[-7,-14]]])
    r.hide(C,2);r.hide(L,2);r.hide(N,1,2);r.hide(N,leave)
    const notes=parcel(r,'pages')
    show(r,notes,1,cry);hold(r,notes,A,1,cry)
    r.frame(p=>r.part(A,'head').rotation.z+=.065*arc(p,read,cry)+.147*sin(23*p)*arc(p,drift,stream))
  },
  hatteras(r) {
    const [,chance,gale,,stLawrence,,offer,final]=r.script(
      [4,'Watch phosphorescence racing beside the vessel',[L,'shade',sea],[A,'lower',port]],
      [4.492,'Spot a coastal steamer that could take them off',[A,'point',[8,-16]],[L,'shade',[8,-16]]],
      [4.849,'Draw back from the launch in the rising gale',[L,'brace',port],[A,'clutch',L]],
      [5.853,'Ned refuses another polar voyage',[L,'warn',A],[A,'listen',L]],
      [7.617,'Trace the St Lawrence home to Quebec',[L,'point',sea]],
      [7.949,'Ned clutches at his collar in despair',[L,'clutch',A],[A,'offer',L]],
      [10.326,'Offer to sound the captain out',[A,'offer',L,.473,-.628],[L,'bow',A]],
      [15.263,'Urge a direct visit to Nemo’s door',[L,'point',port],[A,'lower',port]])
    const vessel=put(r.s.live,steamer(),...zero)
    show(r,vessel,chance,offer)
    track(r,vessel,[chance,-15,.46,-27],[gale,6,.51,-14,.39,.13],[stLawrence,29,.376,-19])
    splash(r,[0,-.87,-5.7],gale,5.3,2.379)
    r.frame(p=>r.part(L,'head').rotation.x+=.16*arc(p,offer,final))
  },
  manuscript(r) {
    const [,knock,again,enter,start,,showAt,caseAt,offer,cut]=r.script(
      [16,'Nemo bends over his working table',[N,'write'],[A,'listen',[-5,1.6],-4.043,1.211]],
      [16.326,'Knock once without an answer',[A,'strike',[-5,1.6]]],
      [16.413,'Knock again and turn the handle',[A,'pull',[-5,1.6]]],
      [16.536,'Approach the preoccupied writer',[A,'walk']],
      [16.813,'Nemo jerks his head up with a frown',[N,'sitTalk'],[A,'lower',N,.783,-.524]],
      [20.514,'Insist on speaking now',[A,'warn',N],[N,'sit',A]],
      [22.164,'Nemo pushes the open manuscript across the table',[N,'sitTalk'],[A,'bow',N]],
      [22.707,'Show the little case intended to float away',[A,'study',N],[N,'sitTalk']],
      [24.892,'Offer another route to safety for it',[A,'offer',N]],
      [25.068,'Cut off the suggestion',[N,'sitTalk'],[A,'brace',N]],
      [26.833,'Aronnax raises the condition of release',[A,'point',door],[N,'sit',A]])
    const sheets=parcel(r,'pages'),caseG=r.item('Dispatch case')
    show(r,caseG,caseAt)
    track(r,sheets,[start,-.536,.834,-.529],[showAt,-.431,.834,-.523],[caseAt,.029,.834,-.624])
    r.reach(A,'right',p=>p>=knock&&p<enter?[-4.55+.143*arc(p,knock,again),1.253,1.423]:undefined)
    r.reach(N,'left',p=>p>=showAt&&p<caseAt?[-.512+.142*ease(p,showAt,caseAt),.916,-.697]:undefined)
    r.frame(p=>r.part(N,'head').rotation.x-=.362*arc(p,start,17.13)+.173*arc(p,offer,cut))
    property(r,N,'pen',16,showAt)
  },
  slavery(r) {
    const [,,,refuse,arms,appeal,ned,stop]=r.script(
      [27,'Nemo stands abruptly at the word liberty',[N,'brace',A],[A,'listen',N]],
      [28.414,'Aronnax includes both companions in the request',[A,'measure',N]],
      [29.588,'Point down at the ship as an irrevocable boundary',[N,'lower',port],[A,'brace',N]],
      [30.426,'Advance a pace at the thought of lifelong captivity',[A,'warn',N,-.437,-.563]],
      [34.614,'Fold arms and wait under the professor’s gaze',[N,'listen',A]],
      [35.332,'Show what study has meant to Aronnax',[A,'study',N]],
      [35.759,'Point out the danger in Ned’s despair',[A,'point',door],[N,'listen',A]],
      [36.726,'Nemo stops the appeal and straightens',[N,'warn',A],[A,'lower',N]],
      [37.814,'Dismiss the subject for good',[N,'point',door],[A,'bow',N]])
    r.reach(N,'right',p=>p>=arms&&p<stop?[.551,1.328,-.813]:undefined)
    r.reach(N,'left',p=>p>=arms&&p<stop?[.537,1.197,-.622]:undefined)
    r.frame(p=>r.part(A,'head').rotation.y+=.271*arc(p,refuse,appeal)+.316*arc(p,ned,stop))
  },
  weather(r) {
    r.script(
      [38,'Aronnax returns to the waiting pair',[A,'walk',L,1.438,.783],[C,'listen',A],[L,'lower',A]],
      [38.623,'Give them the substance of the refusal',[A,'offer',L,.569,-.532],[L,'clutch',A]],
      [39.332,'Ned rules out all hope of consent',[L,'warn',A],[C,'lower',L]],
      [39.664,'Look towards Long Island despite the gathering clouds',[L,'point',port],[A,'shade',port]],
      [39.879,'Commit to escape in any weather',[L,'offer',A],[A,'listen',L],[C,'bow',L]])
    fog(r,[0,1.339,-9],39.93,40)
  },
  hurricane(r) {
    const [,cloud,barometer,burst,nemo,lash,pitch,rain,ship,fire,flash,veer,spur,panel,below,calm]=r.script(
      [40,'Watch a white haze thicken over Long Island',[A,'shade',sea],[N,'lower',sea]],
      [40.053,'Follow the last remaining petrels',[A,'point',[7,-17]]],
      [40.086,'Check the falling pressure',[A,'study',port]],
      [40.133,'The hurricane overtakes the boat at the surface',[A,'brace',sea]],
      [40.205,'Nemo makes himself fast on the exposed platform',[N,'pull',port,-.879,-1.89]],
      [40.248,'Climb up and fasten a second line',[A,'pull',port,.843,-1.646]],
      [40.318,'The spindle rolls and stands on end',[N,'brace',sea],[A,'crouch',sea]],
      [40.347,'Endure the torrent of rain',[A,'shade',sea],[N,'listenUp',sea]],
      [40.578,'Watch a steamer struggle past under half power',[A,'point',[12,-19]],[N,'lower',sea]],
      [40.662,'The steamer disappears into a burning sky',[A,'brace',port]],
      [40.679,'Shield the eyes while Nemo looks straight at the lightning',[A,'shade',port],[N,'yearn',sea]],
      [40.748,'Follow the cyclone round all four bearings',[N,'brace',[8,-3]],[A,'clutch',N]],
      [40.846,'Long sparks spring from the raised spur',[N,'listenUp',sea],[A,'crouch',port]],
      [40.878,'Crawl to the hatch and drop below',[A,'kneel',port,2.478,-1.518]],
      [40.912,'Nemo comes down to fill the ballast tanks',[N,'crouch',port]],
      [40.984,'Seek quiet twenty-five fathoms down',[A,'lower',N],[N,'lower',A]])
    r.hide(N,40,nemo-.012)
    for(const k of signs){
      const petrel=wings(r,'petrel',cloud,burst,3)
      show(r,petrel,cloud,burst)
      track(r,petrel,[cloud,-12,4.23+k,-13.3,1.34],[barometer,1,2.496,-9.6+1.418*k,1.24,k*.341],
        [burst,13,4.7,-11.371,1.936])
    }
    for(const [id,k,from,to] of [[N,-1,nemo,below],[A,1,lash,panel]] as const){
      const line=cable(r,'Safety line',()=>new Vector3(1.31*k,.81,-3.797),()=>socket(r,id,'hips'),.029)
      show(r,line,from,to)
      r.cue(id,(p,g,pose)=>{
        const sea=pulse(p,burst,pitch,spur,calm)
        g.rotation.z+=sea*.341*sin(71*(p-burst))
        g.rotation.x+=sea*.263*sin(54*(p-pitch))
        return pose
      })
    }
    const liner=put(r.s.live,steamer(),...zero)
    track(r,liner,[ship,-16,.518,-26,.461,.227],[fire,16,.41,-22,-.18,-.243])
    show(r,liner,ship,fire)
    fog(r,[0,.28,-23],cloud,barometer)
    splash(r,[0,-.813,-5.24],pitch,ship,6.21)
    splash(r,[-1,-.873,-6],rain,veer,4.73)
    const lightning=r.s.scene.getObjectByName('Electrical storm') as PointLight
    const bolt=put(r.s.live,form('Discharge at the spur',m=>m.tube(ivory,sequence(17,i=>[.319*sin(5*i),.91*i,.117*sin(4*i)]),.029,7)),5,0,-5)
    show(r,bolt,spur,panel)
    r.frame(p=>lightning.intensity=283*arc(p,flash,flash+.009)+173*arc(p,spur,panel))
  },
  cod(r) {
    r.script(
      [1,'Stay together after Ned withdraws',[A,'offer',C],[C,'listen',A]],
      [1.481,'Scan through fog for possible collisions',[A,'shade',port],[C,'point',port]],
      [1.831,'Distinguish old and new wrecks below',[C,'lower',port],[A,'point',port]],
      [2.138,'Follow the heap of alluvium on the Bank',[A,'lower',port,-.831,-2.436],[C,'shade',port,.372,-2.479]],
      [2.732,'Track the deepening ledge to the south',[A,'point',[4,-6]],[C,'lower',port]])
    const wreck=put(r.s.live,steamer(false,true),...zero)
    track(r,wreck,[1.54,-19,-1,-16],[1.83,-2,-.741,-14,.183,.27],[2.6,19,-.771,-16])
    specimen(r,'cod',2.087,2.475,2.971,1.542,-6,1.012)
  },
  cable(r) {
    const [,serpent,fail,part,lift,join,snap,nails,receive,current]=r.script(
      [3,'Aronnax recognises the electric cable on the bottom',[A,'point',port],[C,'shade',port]],
      [3.34,'Conseil recoils from a supposed sea serpent',[C,'brace',port],[A,'offer',C]],
      [3.814,'Recall the failed first attempts',[C,'lower',port],[A,'measure',port]],
      [4.229,'Interrupt the signal at the rupture',[A,'point',port]],
      [4.312,'Raise the damaged end from the sea',[C,'listenUp',port]],
      [4.354,'Splice the conductors and feed them back',[A,'pull',port]],
      [4.419,'The second break escapes recovery',[A,'lower',port],[C,'clutch',port]],
      [4.82,'Aronnax points out the marks of nails',[A,'count',C]],
      [5.432,'Follow the first message into Heart’s Content',[C,'point',port],[A,'bow',C]],
      [6.381,'Track a glint along the protected line',[A,'shade',port],[C,'lower',port]],
      [6.713,'Descend into the trench off Ireland',[A,'lower',port,-.719,-2.743]])
    const pulseG=ball(r.s.live,lit(0x77fcff),.091,.091,.091,0,0,-7.4)
    const broken=group(r.s.live)
    for(const k of signs){
      const end=group(broken)
      end.add(form(`Cable cut ${k}`,m=>m.rod(iron,[0,0,0],[3*k,0,0],.071)))
      r.frame(p=>end.position.set(k*.379*pulse(p,part,lift,join,snap),.819+2.34*arc(p,part,snap),-5.85))
    }
    show(r,broken,fail,nails)
    r.frame(p=>{
      const x=mix(11,-11,ramp(p,current,current+.284))
      pulseG.visible=p>=receive&&p<6.767
      pulseG.position.set(x,.603+.61*sin(.136*(x+19)/.39),-7.439+.75*Math.cos(.124*(x+19)/.39))
      r.part(C,'head').rotation.x-=.21*arc(p,serpent,fail)
    })
  },
  circles(r) {
    const [,cape,ask,,loop,come,,warship,watch,halt]=r.script(
      [7,'Look for an Irish landfall',[A,'shade',sea]],
      [7.342,'Spot the Cape Clear light for an instant',[A,'point',[-9,-24]]],
      [7.644,'Ned resumes his questions about the Channel',[L,'offer',A],[A,'listen',L]],
      [8.684,'Watch the easterly turning pass unused',[L,'lower',sea],[A,'shade',sea]],
      [9.056,'Turn through repeated searching circles',[A,'point',[11,-18]]],
      [9.371,'Nemo emerges to work the log in silence',[N,'study',port],[A,'listen',N]],
      [10.287,'Repeat the noon sight on the first of June',[N,'scan',sea]],
      [10.474,'A large steamer enters on the east without colours',[A,'point',sea]],
      [10.713,'Hold the sextant steady for culmination',[N,'scan',sea]],
      [11.749,'End the search at the fixed bearing',[N,'lower',A],[A,'listen',N]])
    r.hide(L,7,ask);r.hide(L,9);r.hide(N,7,come)
    const light=ball(r.s.live,lit(0xffb241),.457,.454,.44,-9,3,-24)
    show(r,light,cape,ask)
    const vessel=r.item('The other ship')
    show(r,vessel,warship)
    track(r,vessel,[warship,31,.736,-42],[halt,9,.729,-36])
    r.cue(A,(p,g,pose)=>{g.rotation.y+=PI*4*ease(p,loop,come);return pose})
    r.reach(N,'right',p=>p>=watch&&p<halt?[-.597,1.684,-.936]:undefined)
  },
  avenger(r) {
    const [,shut,settle,open,left,see,join,story,loss,colours]=r.script(
      [12,'Nemo turns away from the approaching vessel',[N,'lower',door],[A,'shade',sea]],
      [12.287,'Close the panels and descend vertically',[A,'brace',port]],
      [12.641,'Rest the keel at the bottom',[A,'lower',port]],
      [12.843,'The searchlight floods the darkened pane',[A,'shade',port]],
      [13.151,'Search the port side first',[A,'lower',[0,3.6]]],
      [13.412,'Recognise an old ship beneath the white encrustation',[A,'point',port,-.391,-2.64]],
      [14.83,'Nemo joins him at the memorial',[N,'lower',port,.614,-2.749],[A,'listen',N]],
      [15.316,'Nemo recounts the vessel’s service',[N,'count',A]],
      [15.792,'Mark the lost masts and flooded hold',[N,'point',port],[A,'shade',port]],
      [15.922,'Nail the colours to the poop rather than yield',[N,'strike',port]],
      [17.691,'Cross both arms over the remembered name',[N,'clutch',port],[A,'bow',N]])
    r.hide(N,shut,join)
    const lamp=r.s.lightAt(-1,2.614,-8,0xbdf3ff,0,18)
    r.frame(p=>{
      lamp.intensity=59*ease(p,settle,open)+21*arc(p,loss,colours)
      lamp.position.x=4.17*arc(p,left,see)
      r.part(A,'head').rotation.y+=.33*arc(p,join,story)
    })
  },
} satisfies Sheet
