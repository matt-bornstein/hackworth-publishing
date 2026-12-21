import { Group, Vector3 } from 'three'
import { actorAt } from '../../world/acting'
import { ball, lit, put } from '../../world/workshop'
import { A,C,L,M,arc,ease,mix,port,pulse,ramp,sea,type Log,type Sheet } from './log'
import { fog, hold, show, splash, track, weapon } from './rigging'
import { steamer } from './ships'
import type { Player } from './story'

const {sin,cos,PI}=Math
type Swimmer=[at:number,x:number,z:number,eyes:number,pitch:number,yaw:number,strokes:number]

/** Pitch changes about the waterline at the eyes, not about the boots.
 * Each whole stroke gives a catch, wide pull, recovery and opposed kick.
 * Negative pitch is the supported back float; a repeated phase is a rest. */
function swim(r:Log,id:Player,...keys:Swimmer[]) {
  const last=keys.at(-1)![0]
  let kick=0,look=0
  r.cue(id,(p,g,pose)=>{
    if(p>last)return pose
    const i=Math.max(0,keys.findLastIndex(([at])=>p>=at))
    const a=keys[i],b=keys[i+1]??a,u=ramp(p,a[0],b[0]),v=ease(u,0,1)
    const pitch=mix(a[4],b[4],v),yaw=mix(a[5],b[5],v),phase=2*PI*mix(a[6],b[6],u)
    const back=pitch<-.97,rest=b[6]===a[6]
    const stroke=r.state(id).blocking
    kick=rest||back?0:.38*sin(phase)
    look=-pitch*.53
    const neck=1.59*g.scale.y
    g.position.set(mix(a[1],b[1],u)-neck*sin(pitch)*sin(yaw),
      mix(a[3],b[3],v)-neck*cos(pitch)-.042*cos(phase),mix(a[2],b[2],u)-neck*sin(pitch)*cos(yaw))
    g.rotation.set(pitch,yaw,.09*sin(phase),'YXZ')
    g.children[0].visible=false
    for(const k of [-1,1]){
      const t=phase+(k<0?0:PI)
      const hand=new Vector3(k*(.34+.163*sin(t)),1.426+.48*cos(t),.144+.156*sin(t))
      if(back)hand.set(-k*.111,1.12,.226)
      else if(rest)hand.set(k*.278,1.171,.281)
      stroke[k<0?'right':'left']=hand
    }
    return pose==='talk'?'talk':'idle'
  })
  r.frame(p=>{
    if(p>last)return
    r.part(id,'head').rotation.x+=look
    r.part(id,'thighL').rotation.x+=kick
    r.part(id,'thighR').rotation.x-=kick
    r.part(id,'calfL').rotation.x+=.21-Math.abs(kick)*.26
    r.part(id,'calfR').rotation.x+=.21-Math.abs(kick)*.26
  })
}

export const survival={
  swimmer(r) {
    const [,plunge,stroke,surface,loss,cry,,sink,seize,lift,arm,,turn,,struggle,slit,strip,other]=r.script(
      [1,'Hit the water stunned and roll under',[A,'brace',sea]],
      [1.213,'Carry him down in the wake',[A,'prone',sea]],
      [1.571,'Gather both arms into the first pull',[A,'pull',sea]],
      [1.719,'Break through on the second stroke and search east',[A,'shade',sea]],
      [2.377,'The frigate’s lights recede',[A,'reach',sea]],
      [3.117,'Swim hard after the departing ship',[A,'talk',sea]],
      [4.224,'Heavy clothes bring the feet down',[A,'clutch',sea]],
      [5.419,'Sink again with a last call',[A,'brace',sea]],
      [7.377,'A strong right hand catches the coat',[C,'pull',A]],
      [7.728,'Haul the professor’s mouth above water',[C,'embrace',A],[A,'listen',C]],
      [9.211,'Grip Conseil’s arm for support',[A,'reach',C],[C,'listen',A]],
      [13.26,'Tread side by side as Conseil explains his jump',[C,'talk',A],[A,'listen',C]],
      [16.381,'Conseil turns on his back to report the damage',[C,'lower',A],[A,'shade',sea]],
      [20.44,'Let the helm and screw vanish behind them',[C,'talk',A],[A,'listen',C]],
      [23.27,'Try a vigorous pull against the wet outer layers',[A,'reach',sea],[C,'listen',A]],
      [24.366,'Slip a knife below Aronnax’s outer coat',[C,'pull',A],[A,'reach',sea]],
      [24.733,'Draw the blade down; slip off the heavy layer',[C,'lower',A]],
      [25.137,'Exchange the knife and free Conseil in turn',[A,'pull',C],[C,'reach',sea]],
      [25.498,'Resume independent strokes close together',[A,'reach',sea],[C,'reach',sea]])
    swim(r,A,[1,-.39,-1.43,.017,.19,3,0],[plunge,-.42,-1.86,-1.79,.75,3,.17],
      [stroke,-.36,-2,-1.61,.475,3,.25],[surface,-.31,-2.31,-.035,.46,3,2.25],
      [loss,-.19,-2.48,-.037,.204,2.3,3],[cry,.18,-2.78,-.043,.93,2.2,4],
      [4.4,1.142,-3.47,-.144,.92,2.3,7],[sink,1.193,-3.57,-.362,.28,2,7.83],
      [seize,1,-3.59,-.72,.155,1.9,8.1],[lift,.95,-3.31,-.055,.082,1.5,8.71],
      [arm,.81,-3.05,-.069,.21,1.35,9],[15,.218,-2.34,-.06,.211,1.04,13],
      [turn,.077,-2.142,-.048,.52,1.31,13.5],[21,-.26,-2.16,-.064,.071,1.22,17],
      [struggle,-.77,-2.47,-.09,.93,2.746,21],[slit,-.67,-2.64,-.069,.441,2.53,23],
      [strip,-.65,-2.71,-.1,.41,2.57,24],[other,-.62,-2.78,-.041,.226,1.27,25],
      [25.498,-.55,-2.82,-.035,.46,2.42,25.5],[26,-.62,-3.49,-.07,.935,3,27])
    swim(r,C,[seize,1.55,-3.63,-.129,.29,-1.5,0],[lift,1.526,-3.293,-.049,.31,-1.52,.73],
      [arm,1.354,-3.02,-.026,.22,-1.39,1.32],[15,.84,-2.32,-.048,.073,-1.27,5],
      [turn,.901,-2.28,-.09,-1.4,-1.15,6],[19,.766,-2.19,-.079,-1.37,-1.25,6],
      [21,.493,-2.22,-.039,.235,-1.4,7.28],[struggle,.25,-2.33,-.057,.721,3,11],
      [slit,-.094,-2.53,-.056,.17,-1.47,12],[other,-.038,-2.68,-.09,.191,-1.73,13],
      [25.498,.07,-2.79,-.044,.56,2.91,14],[26,.35,-3.38,-.055,.87,2.83,15])
    r.hide(C,1,seize)
    r.reach(C,'right',p=>p>=seize&&p<8?[1.09,-.766+.491*ease(p,seize,lift),-3.5+.289*ease(p,seize,lift)]:
      p>=slit&&p<other?[-.51,-.228-.551*ease(p,slit,strip),-2.56]:undefined)
    r.reach(A,'right',p=>p>=arm&&p<13?[1.22-.313*ramp(p,arm,13),-.297,-3.13+.476*ramp(p,arm,13)]:
      p>=other&&p<25.498?[-.128,-.22-.461*ease(p,other,25.498),-2.61]:undefined)
    const knife=weapon(r,'knife')
    show(r,knife,slit,25.498);hold(r,knife,C,slit,other);hold(r,knife,A,other,25.498)
    const ship=put(r.s.live,steamer(),0,0,0)
    ball(ship,lit(0xffce86),.28,.28,.28,1,3.6,0)
    track(r,ship,[1,2,1,-24],[loss,20,1,-41],[cry,49,1,-66],[turn,92,1,-98])
    splash(r,[-.43,-.19,-1.67],1,plunge,.73)
    splash(r,[-.31,-.21,-2.3],stroke,1.94,.426)
  },
  moon(r) {
    const [,plan,back,relief,rings,cramp,,moon,call,stop,,rise,fall,tow,drown,hit,pull]=r.script(
      [26,'Look in vain for a boat from the disabled frigate',[C,'shade',sea],[A,'listen',C]],
      [26.451,'Agree to husband strength in shifts',[A,'talk',C],[C,'listen',A]],
      [26.586,'Aronnax folds his arms and lets Conseil propel him',[A,'sleep'],[C,'reach',A]],
      [26.746,'Reverse the tow, the other man now resting',[C,'sleep'],[A,'reach',C]],
      [27.698,'Watch silver rings spread off the striking hand',[A,'lower',sea],[C,'reach',sea]],
      [28.165,'Cramp locks the professor’s legs; Conseil holds him up',[C,'pull',A],[A,'clutch',C]],
      [30,'Refuse to leave him',[C,'talk',A],[A,'listen',C]],
      [31.134,'Turn in the moonlight towards the distant frigate',[A,'shade',sea],[C,'listenUp',sea]],
      [32.704,'Only Conseil can call for help',[C,'talk',sea]],
      [33.056,'Suspend all strokes to catch the answering cry',[A,'listen',C],[C,'listen',sea]],
      [36.46,'Conseil calls once more',[C,'talk',sea]],
      [38.572,'Press on Aronnax’s shoulder to lift clear',[C,'pull',sea],[A,'reach',sea]],
      [38.821,'Fall back and lose the borrowed height',[C,'clutch',A]],
      [41.346,'Resume the tow towards the answering voice',[C,'pull',A],[A,'sleep']],
      [41.736,'Stiffen the fingers and lose support',[A,'lower',sea]],
      [41.917,'Aronnax raises his head for a final breath',[A,'reach',sea],[C,'pull',A]],
      [41.979,'Sink just short of the dark shape',[A,'prone'],[C,'brace']])
    swim(r,A,[26,-.54,-1.63,-.08,.74,3,0],[plan,-.357,-2.22,-.074,.23,1.54,3],
      [back,.02,-3.33,-.087,-1.441,.01,3.3],[relief-.025,.02,-4.03,-.086,-1.43,.01,3.3],
      [relief,-.52,-2.347,-.09,.914,2.77,4],[rings,-.75,-3.55,-.068,.89,3,9],
      [cramp,-.51,-3.812,-.076,.32,1.59,11],[31,-.28,-3.096,-.106,.166,1.518,11],
      [moon,-.26,-3,-.112,.297,2.9,11.4],[stop,-.22,-2.71,-.077,.092,2.91,12.5],
      [36,-.22,-2.71,-.077,.092,2.91,12.5],[38,-.201,-2.46,-.119,.3,2.91,14],
      [rise,-.204,-2.54,-.22,.337,2.92,15],[fall,-.22,-2.65,-.135,.567,2.77,16],
      [tow,-.18,-1.74,-.11,-1.32,3.15,18],[drown,-.27,-1.18,-.415,-.44,2,18.5],
      [hit,-.31,-1.036,-.14,.32,0,18.75],[pull,-.28,-.596,-.526,.51,0,19],[42,-.18,-.24,-.706,.771,0,19])
    swim(r,C,[26,.36,-1.57,-.071,.728,-3,0],[plan,.42,-2.216,-.046,.48,-1.72,3],
      [back,.06,-1.667,-.061,.843,3.14,3.7],[relief-.025,.06,-2.37,-.069,.89,3.14,5.7],
      [relief,-.53,-4.015,-.071,-1.417,0,6],[rings,-.74,-5.214,-.074,-1.419,0,6],
      [cramp,.122,-3.8,-.038,.195,-1.407,7],[moon,.312,-3.039,-.05,.213,-1.54,12],
      [call,.326,-2.912,-.013,.329,3,14],[stop,.326,-2.824,-.02,.193,3,14.5],
      [36,.326,-2.824,-.02,.193,3,14.5],[38,.338,-2.47,-.041,.165,-1.54,17],
      [rise,.26,-2.559,.524,.147,3,17.5],[fall,.392,-2.632,-.142,.67,-1.51,18],
      [tow,-.24,-3.484,-.056,.74,0,23],[drown,.34,-2.197,-.07,.63,0,24],
      [hit,.423,-1.317,-.06,.57,0,25],[pull,.41,-.9,.138,.24,0,25.7],[42,.53,-.6,.38,.64,0,26])
    r.reach(C,'left',p=>p>=38&&p<fall?[-.081,-.283,-2.48]:p>=cramp&&p<stop?[-.16,-.357,-3.65+.89*ramp(p,cramp,stop)]:undefined)
    const reef=r.item('The moving reef')
    track(r,reef,[moon,1,-.481,13],[tow,1,-.48,4],[hit,0,-.473,.331],[42,0,-.473,.341])
    show(r,reef,drown)
    const ship=put(r.s.live,steamer(),32,.9,-62,.24)
    show(r,ship,moon)
    const light=r.s.lightAt(0,3,-2,0xaccaff,0,12)
    r.frame(p=>light.intensity=8*ease(p,moon,32))
    for(let i=0;i<4;i++){
      const ring=ball(r.s.live,lit(0x8edfdf),.107,.007,.111,0,-.192,0)
      r.frame(p=>{
        const a=rings+.07*i
        ring.visible=p>=a&&p<a+.237
        ring.position.set(-.44+.1*i,-.181,-3.77+.08*i)
        ring.scale.setScalar(.12+4*ease(p,a,a+.237))
      })
    }
  },
  sheetIron(r) {
    const [,,,,face,,tip,iron,crawl,kick,rivets]=r.script(
      [42,'The hard body catches Aronnax at the side',[A,'brace',0,0,-2.43,-1.03,.412],[L,'crouch',A,.63,-1.78],[C,'pull',A,-.64,-1.71]],
      [42.541,'Lift him clear; his head falls back',[A,'sleep',0,0,-.198],[C,'kneel',A,-.64,-1.433],[L,'kneel',A,.71,-1.13]],
      [43.173,'Rub life back into Aronnax on the plates',[A,'sleep',0]],
      [44,'Aronnax stirs and calls for Conseil',[A,'crouch',C],[C,'listen',A]],
      [46.576,'Turn past Conseil and recognise Ned’s face',[A,'kneel',L],[L,'lower',A]],
      [50.47,'Show where the harpooner found footing',[L,'point',port],[C,'scoop',port]],
      [54.663,'Hold the turned harpoon point out to inspection',[L,'offer',A],[A,'examine',L]],
      [56.518,'Ned identifies the apparent skin as metal',[L,'lower',port],[A,'crouch',port]],
      [57.207,'Scramble up the slope of the back',[A,'walk',port]],
      [57.399,'Kick the hard surface to test it',[A,'brace',port,.067,-1.254],[L,'listen',A]],
      [58.664,'Follow the riveted seams with a fingertip',[A,'scoop',port],[C,'examine',A]],
      [59.28,'Stand at the recognition of human workmanship',[A,'measure',sea],[L,'point',sea]])
    r.reach(C,'right',p=>p<44?[-.206,.39,-1.38+.19*sin(39*p)]:undefined)
    r.reach(L,'left',p=>p<44?[.164,.35,-1.179+.29*sin(37*p)]:undefined)
    const shaft=weapon(r,'harpoon')
    show(r,shaft,face,iron);hold(r,shaft,L,face,iron)
    r.frame(p=>{
      if(p>=face&&p<iron)shaft.rotateX(.85*arc(p,face,tip))
      r.part(A,'thighR').rotation.x-=.74*arc(p,kick,kick+.19)
      r.part(A,'calfR').rotation.x+=.43*arc(p,crawl,kick)
      if(p>=rivets&&p<59.28)r.part(A,'head').rotation.y+=.31*sin(9*p)
    })
  },
  knock(r) {
    const [,bubble,move,,search,night,dawn,sink,kick,stop,open,see,down,crew,first,last]=r.script(
      [60,'Lie close against the back of the steel fish',[L,'prone',sea,1.129,.41],[A,'prone',sea,.14,.407],[C,'prone',sea,-.89,.38]],
      [61.092,'Hear bubbling at the stern and feel the screw bite',[L,'listenUp',sea],[A,'brace',sea],[C,'lower',port]],
      [61.592,'All three clutch the upper casing',[L,'crouch',port,-.742,-1.72],[A,'kneel',port,.075,-1.38],[C,'brace',port,.909,-1.48]],
      [62.479,'Ned steadies himself against a possible dive',[L,'brace',A]],
      [63.407,'Search the joints for an aperture',[A,'scoop',port,.18,-1.592],[C,'kneel',A]],
      [64.449,'Turn ears to commands coming up from below',[A,'listenUp',port],[L,'listen',port]],
      [65,'Daybreak disperses the mist',[A,'shade',sea],[C,'lower',sea]],
      [65.84,'The platform begins to sink under them',[A,'brace',port],[C,'clutch',A]],
      [66.382,'Ned kicks and calls down through the plate',[L,'warn',port,-.4,-1.635]],
      [67.146,'The descent checks',[L,'brace',port],[C,'crouch',port]],
      [67.582,'Swing the iron cover up from within',[L,'jump',port,-1.23,-.921],[A,'brace',port,.01,-.841]],
      [67.722,'The second puts his head through and cries out',[M,'warn',A,.09,-2.58,-1.05]],
      [67.916,'He ducks instantly back into the well',[M,'crouch',A,0,-2.65,-2]],
      [68.196,'The masked boarding party surrounds them',[L,'clutch',M],[C,'brace',port],[A,'clutch',port]],
      [68.624,'Feed Ned through the open hatch first',[L,'crouch',port,-.356,-2.41,-.878],[A,'crouch',port,.073,-1.94]],
      [68.936,'Draw the last two men after him',[L,'idle',0,-.162,-2.73,-2.22],[A,'idle',0,-.291,-2.52,-2.12],[C,'idle',0,.342,-2.41,-1.606]])
    r.hide(M,60,open);r.hide(M,down);r.hide(L,68.778);r.hide(A,last);r.hide(C,68.982)
    r.cue(M,(p,g,pose)=>{
      if(p<see)g.position.set(.09,-2+ease(p,open,see)*.95,-2.58)
      return pose
    })
    const hatch=r.item('Hatch hinge')
    r.emptyMark={anchor:hatch,label:'Open hatch',y:.49}
    r.frame(p=>{
      hatch.rotation.x=p<=open?0:-1.58*ease(p,open,see)
      r.part(L,'thighR').rotation.x-=.87*arc(p,kick-.158,kick)
      r.part(L,'calfR').rotation.x+=.57*arc(p,kick-.184,kick)
      for(const actor of r.s.live.children) {
        if(!actor.name.startsWith('Sailor ')||!(actor instanceof Group))continue
        const n=Number(actor.name.slice(7))-1
        const k=n<4?-1:1,j=n%4
        actor.visible=p>=crew
        const step=pulse(p,crew,first,first,last)
        actor.position.set(k*(1.375+j*.949-.694*step),0,-2.701+.117*j+.81*step)
        actorAt(actor)?.act('pull',p,1,{steps:step,stroke:step,snap:true})
      }
    })
    fog(r,[0,.4,-7],dawn,65.357)
    splash(r,[-11,-.931,-5],bubble,move+.81,2.91)
    splash(r,[0,-.921,-5],sink,stop,2.166)
    r.reach(A,'right',p=>p>=move&&p<search?[.04,.431,-1.887]:undefined)
    r.reach(L,'right',p=>p>=night&&p<dawn?[-.41,1.31,-1.73]:undefined)
  },
} satisfies Sheet
