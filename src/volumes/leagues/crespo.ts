import { Vector3 } from 'three'
import { brass, paint, silver } from '../../furniture/finishes'
import { radial, sequence, signs } from '../../furniture/workshop'
import { ball, box, glass, group, put } from '../../world/workshop'
import { wings } from './flight'
import { animal } from './life'
import { A,C,H,L,M,N,arc,door,ease,mix,port,pulse,sea,type Log,type Sheet } from './log'
import { specimen } from './navigation'
import { cable, hold, join, property, show, socket, track, weapon } from './rigging'
import type { Player } from './story'
import { form, green, iron, pane, zero } from './yard'

const {sin,cos,PI}=Math

export function airlock(r:Log,from:number,to:number,drain=false) {
  const y=drain?1.96:.011
  const flood=box(r.s.live,glass(0x6cb6ca,.24),5.6,y,4.2,0,y/2,-.32)
  flood.name='Lock waterline'
  const valve=put(r.s.live,form('Outer sliding valve',m=>{
    m.block(iron,[0,1.46,0],[2.494,2.913,.136],.047,.22)
    for(const k of signs)m.rod(brass,[k*.942,.21,.079],[k*.942,2.72,.079],.026)
    radial(16,a=>m.bead(silver,[.774*sin(a),1.419+.774*cos(a),.083],.036))
    m.rod(brass,[0,1.25,.093],[0,1.25,.182],.054)
  }),0,0,-2.938)
  r.block(valve,2.48,.21)
  r.frame(p=>{
    const u=ease(p,from,to), height=drain?1-u:u
    flood.scale.y=(.013+2.36*height)/y
    flood.position.y=1.18*height
    valve.visible=p>=from-.07&&p<to+.18
    valve.position.x=drain?3*(1-ease(p,from-.07,from)):3*ease(p,to-.08,to+.034)
    flood.visible=valve.visible
  })
}

export function rifle(r:Log,id:Player,from=r.start,to=r.end+1) {
  const gun=weapon(r,'gun')
  show(r,gun,from,to)
  hold(r,gun,id,from,to)
  return gun
}

export function trawl(r:Log,haul:number,land:number,lower?:number,stow?:number) {
  const net=r.item('Nautilus · Knotted trawl')
  r.block(net,3.251,1.211)
  r.frame(p=>{
    const a=ease(p,haul,land), b=lower&&stow?ease(p,lower,stow):0
    net.position.set(-.72*(1-a)+b*5.957,-.893*(1-a)+1.93*arc(p,haul,land)-1.91*b*b,-5.73+3.22*a+.593*b)
    net.rotation.x=.443*(1-a)
    net.visible=b<1
  })
  return net
}

export const crespo={
  refusal(r) {
    r.script(
      [1,'Inspect the row of diving dresses',[L,'lower',[-3,-3]],[N,'point',[3,-3]],[C,'listen',A],[A,'shade',[-3,-3]]],
      [2.459,'Ned recoils from the rubber armour',[L,'brace',[-3,-3],-.61,.078],[A,'listen',L]],
      [3.652,'Explain that the forest itself is submerged',[A,'point',[3,-3]],[N,'listen',L]],
      [4.784,'Ned turns from the racks to the professor',[L,'offer',A],[C,'lower',L]],
      [6.424,'Shrug and back away from the gear',[L,'measure',N,-.92,.33]],
      [7,'Fend off any thought of compulsion',[N,'lower',L]],
      [8.359,'Ned challenges Conseil instead',[L,'point',C],[C,'listen',L]],
      [9.311,'Conseil takes his place at his master’s side',[C,'bow',A,.66,.518],[A,'offer',C]])
  },
  boots(r) {
    const [,sole,chest,glove,gun,hand,inspect,helmet,lock,weight,push,shut]=r.script(
      [10,'Call the two dressers away from the racks',[N,'point',[-3,-3]],[A,'study',N],[H,'lower',A],[C,'bow',N],[L,'listen',A,-1.919,1.337]],
      [10.449,'Press the feet into their weighted boots',[A,'kneel',port],[C,'scoop',port],[H,'kneel',A]],
      [10.605,'Cross the copper bands over each chest',[A,'clutch',N],[C,'clutch',N],[H,'pull',A]],
      [10.797,'Flex the gloves before sealing the neck',[A,'count',N],[H,'lower',A]],
      [11.862,'Ask to examine the gun first',[A,'offer',H],[H,'offer',A,.451,-.516]],
      [12.076,'Pass the steel butt into Aronnax’s right hand',[H,'lower',A],[A,'study',H]],
      [12.545,'Inspect the spring and the row of projectiles',[A,'study',port],[H,'listen',A]],
      [17.073,'Nemo lifts the copper hood into place first',[N,'shade',port],[L,'talk',N]],
      [17.379,'Conseil and Aronnax screw down their collars',[A,'clutch',port],[C,'clutch',port],[H,'shade',port]],
      [18.694,'Try to lift a leaden sole and fail',[A,'brace',door],[N,'lower',door]],
      [19.221,'Push the party into the adjacent lock',[A,'brace',door,.421,.482],[H,'pull',A,-.341,.581],[N,'walk',door],[C,'walk',door]],
      [19.747,'Shut the inner stopper plate behind them',[A,'lower',door,1.971,.847],[H,'brace',A,.976,.704],[C,'listen',N,1.578,1.769],[N,'lower',door,2.834,1.478]])
    const rifleG=rifle(r,H,gun,hand)
    hold(r,rifleG,A,hand)
    join(r,H,A,[-.093,1.232,-.47],gun,hand+.082)
    r.reach(A,'left',p=>p>=chest&&p<glove?[-.64,1.333,-.301]:p>=inspect&&p<helmet?[-.749,1.26,-.94]:undefined)
    r.frame(p=>{
      r.part(A,'footL').rotation.x+=.263*arc(p,sole,chest)+.148*arc(p,weight,push)
      r.part(C,'head').rotation.y+=.464*arc(p,lock,weight)
      r.part(H,'head').rotation.x+=.241*arc(p,push,shut)
    })
    r.hide(L,push)
  },
  footprints(r) {
    const [,flood,open,step,take,light,sand,last]=r.script(
      [20,'Wait behind the shut outer valve',[A,'brace',port],[N,'pull',port],[C,'listen',N],[H,'lower',N]],
      [20.177,'Feel water rise from lead soles to chest',[A,'clutch',port],[C,'listenUp',port]],
      [20.672,'The outer valve slides and admits daylight',[A,'shade',port],[N,'walk',0]],
      [20.918,'Set the first boot in unwrinkled sand',[N,'walk',0,.387,-.561],[H,'walk',0],[A,'walk',0],[C,'walk',0]],
      [21.423,'Form up behind Nemo, the friends abreast',[N,'walk',0,.271,.591],[H,'walk',0,-1.023,.231],[A,'walk',0,-.346,-.761],[C,'walk',0,.873,-.853]],
      [22.419,'Tilt the copper hoods towards the bright surface',[A,'listenUp',0,-.316,.021],[C,'shade',0,.971,-.023]],
      [23.17,'Follow the glare over the reflecting carpet',[N,'walk',0,.26,1.851],[H,'walk',0,-1.021,1.479],[A,'walk',0],[C,'walk',0]],
      [24.613,'Look back as the hull recedes, retaining the lantern bearing',[N,'lower',0,.399,3.246],[H,'listen',0,-1.128,2.712],[A,'shade',sea,-.439,1.517],[C,'point',sea,.788,1.218]])
    airlock(r,flood,open)
    const lightG=r.s.lightAt(0,2.83,-2.319,0x9dfaff,0,7)
    r.frame(p=>lightG.intensity=21*ease(p,open,light))
    for(const id of [A,C,H,N] as const)rifle(r,id)
    for(let i=0;i<8;i++){
      const mark=ball(r.s.live,0x9d947c,.078,.008,.141,.346+(i%2?-.121:.114),.009,-.51+i*.471)
      show(r,mark,i<3?mix(step,take,i/3):mix(take,last,(i-3)/5),last+.273)
      r.frame(p=>mark.scale.y=1+.18*arc(p,step,sand))
    }
  },
  garden(r) {
    const [,prism,,medusa,beckon,noon,wait,forest]=r.script(
      [25,'Discover the rock garden through the blue',[A,'point',[2,-4]],[C,'kneel',port],[N,'lower',A],[H,'listen',N]],
      [26.307,'Turn a gauntlet in the refracted spectrum',[A,'study',C],[C,'listenUp',A]],
      [27.382,'Pick a way among starfish and bounding shells',[C,'walk',port],[A,'lower',port,.448,-1.339]],
      [27.794,'Duck beneath a rose medusa trailing its filaments',[A,'crouch',port],[C,'shade',port,-.689,-1.551]],
      [28.107,'Nemo beckons them off the ooze',[N,'offer',A,1.162,-2.648],[H,'walk',port]],
      [29.237,'Let the oblique colours fade as the rays become vertical',[A,'walk',port],[C,'walk',port],[H,'lower',port,-1.75,-2.436]],
      [30.727,'Nemo stops short and waits for Aronnax',[N,'listen',A,1.158,-3.089],[A,'listen',N,.397,-2.736],[C,'lower',A,-.733,-2.417]],
      [30.836,'Indicate the dark margin of Crespo',[N,'point',sea],[A,'shade',sea]])
    const jelly=put(r.s.live,form('Trailing medusa',m=>{
      m.bead(paint('glass',0xf59fbc),zero,[.473,.211,.471],36,14)
      radial(17,(a,i)=>m.tube(pane,sequence(11,j=>[.389*sin(a)+.079*sin(i+j),-.083*j,.387*cos(a)+.043*cos(i+j)]),.008,6))
    }),0,0,0)
    track(r,jelly,[prism,-4,3.21,-3],[medusa,.42,2.47,-1.42],[beckon,1.8,2.917,-1.61],[noon,5,3.541,-2])
    const light=r.s.lightAt(.81,2.26,-1.641,0xe4acff,0,6)
    r.frame(p=>light.intensity=9*arc(p,prism,noon)+.5*arc(p,wait,forest))
  },
  vertical(r) {
    const [,enter,bend,release,,brush,flush]=r.script(
      [1,'Nemo surveys his upright domain',[N,'measure',sea],[H,'listen',N],[A,'shade',sea],[C,'lower',port]],
      [2.459,'Pass under the arcades of giant plants',[N,'walk',0],[A,'walk',0],[C,'walk',0],[H,'walk',0]],
      [3.76,'Push one rigid ribbon aside by hand',[A,'pull',[.21,-1.48],-.14,-1.018],[N,'listen',A,-1.419,-.476],[C,'listen',A,1.371,-.421],[H,'lower',A,-1.953,-1.657]],
      [3.894,'Release it; it springs straight up',[A,'lower',port],[C,'point',port]],
      [4.381,'Step carefully past the sharp blocks',[N,'walk',0],[H,'walk',0]],
      [5.693,'Compare the fan of blades with the living flowers',[A,'measure',C],[C,'kneel',port],[N,'lower',0,-1.257,1.334],[H,'listen',0,-2.067,.198]],
      [7.765,'A flock of fish springs from below their boots',[A,'brace',port],[C,'listenUp',port]])
    const reed=put(r.s.live,form('Resilient fucus',m=>{
      m.rod(green,zero,[0,2.516,0],.037,.011)
      for(const k of signs)m.bead(green,[k*.062,2.216,.013],[.136,.741,.054])
    }),.134,0,-1.411)
    const bow=(p:number)=>-.312*pulse(p,bend,release-.02,release,release+.051)
    r.frame(p=>reed.rotation.z=bow(p))
    r.reach(A,'right',p=>p>=bend&&p<release?[.134-1.266*sin(bow(p)),1.266*cos(bow(p)),-1.411]:undefined)
    specimen(r,'butterfly',enter,brush,7.19,1.573,-2.181,.29)
    for(let i=0;i<4;i++)track(r,specimen(r,'angel',flush,7.91,8,.264,-1.823,.214),
      [flush,i*.34,.079,-1.758],[8,1.173+i*.41,1.247+i*.324,-2.81])
  },
  spider(r) {
    const [,lie,touch,shake,sleep,wake,spring,watch,blow,roll,march]=r.script(
      [8,'Signal a halt in the arbour',[N,'point',A],[A,'lower',N],[C,'listen',N],[H,'kneel',port]],
      [8.521,'Stretch out under the upright blades',[A,'kneel',C],[C,'kneel',A],[N,'sleep',0,1.44,1.13],[H,'sleep',0,-1.81,1.01]],
      [9.475,'Bring the copper helmets gently together',[A,'kneel',C,-.351,-.866],[C,'kneel',A,.351,-.866]],
      [9.769,'Conseil shakes his whole breastplate with delight',[C,'kneel',A]],
      [10.639,'The last eyes close',[A,'sleep',0,-.497,.756],[C,'sleep',0,.352,.761]],
      [11.571,'Nemo gets up first in the lowering light',[N,'lower',port,1.261,-1.53],[A,'kneel',port]],
      [11.881,'A shape brings Aronnax abruptly to his feet',[A,'jump',port,-.61,-.409,.166]],
      [12.174,'Recoil before the poised spider',[A,'brace',port,-.471,.174],[N,'point',port,.748,-1.741],[C,'kneel',port]],
      [12.298,'Bring the rifle butt down on its shell',[N,'kneel',port,.501,-1.767],[H,'brace',port]],
      [12.366,'Roll it over; let the legs writhe',[A,'listen',N],[C,'lower',port]],
      [12.626,'Nemo leads farther down, away from the Nautilus',[N,'walk',[3,-4]],[A,'walk',N]],
      [12.892,'Reach the narrow valley',[N,'lower',sea,2.131,-3.34],[A,'listen',N,1.619,-1.734]])
    const spider=r.item('Nautilus · Sea spider')
    show(r,spider,spring)
    track(r,spider,[spring,-.5,0,-4.357],[watch,.122,.018,-3.026],[blow,.25,.072,-2.698],[roll,.223,.679,-3.334,0,PI],[march,.24,.644,-3.465,0,PI])
    r.block(spider,2.747,1.797)
    const gun=rifle(r,N,wake)
    r.frame(p=>{
      r.part(C,'chest').rotation.z+=.144*sin(53*p)*arc(p,shake,10)
      r.part(A,'head').rotation.x+=.134*arc(p,lie,touch)
      if(p>=wake)gun.rotateX(-1.326*arc(p,watch,roll))
      spider.rotation.z+=.127*sin(118*p)*arc(p,roll,march)
    })
    r.reach(N,'right',p=>p>=watch&&p<roll?[.446,1.508-.781*ease(p,watch,blow),-2.169]:undefined)
    r.cue(A,(p,g,pose)=>{if(p>=sleep&&p<wake)g.rotation.z=.064;return pose})
  },
  lamps(r) {
    const [,dark,on,second,last,,aim,drop,halt]=r.script(
      [13,'Grope beyond the last daylight',[N,'lower',port],[H,'lower',N],[A,'reach',port],[C,'listen',A]],
      [13.356,'Slow in the darkness',[A,'brace',N],[C,'lower',port]],
      [13.522,'Nemo switches on his lamp',[N,'pull',port]],
      [13.61,'The sailor follows his example',[H,'pull',port]],
      [13.739,'Aronnax and Conseil turn the last two screws',[A,'study',N],[C,'study',N]],
      [14.244,'Proceed past the last signs of vegetation',[H,'walk',0],[A,'walk',0],[C,'walk',0]],
      [15.268,'Nemo shoulders the gun at a distant shape',[N,'pull',sea],[H,'lower',N,.71,.11],[A,'listen',N,1.476,.337],[C,'listen',N,-1.672,.447]],
      [15.332,'Let the barrel fall without firing',[N,'lower',sea]],
      [15.757,'Call a halt against the granite limit',[N,'point',port],[A,'listenUp',port],[H,'brace',port],[C,'lower',port]])
    for(const [id,at] of [[N,on],[H,second],[C,last-.041],[A,last]] as const) {
      const light=r.s.lightAt(0,0,0,0xbbffff,0,12)
      light.name=`Ruhmkorff · ${id}`
      r.frame(p=>{
        const lamp=r.part(id,'Nautilus · Property · lamp')
        const belt=r.part(id,'hips')
        if(lamp.parent!==belt)belt.add(lamp)
        lamp.position.set(.21,.16,.117)
        lamp.visible=p>=at
        lamp.getWorldPosition(light.position)
        light.intensity=p>=at?6.21:0
      })
    }
    const gun=rifle(r,N,dark)
    r.frame(p=>{if(p>=dark)gun.rotateX(.52-.56*pulse(p,aim-.051,aim,drop,halt))})
  },
  otter(r) {
    const [,sun,aim,fire,drop,lift,carry,cloud,wing,shot,catchAt]=r.script(
      [16,'Nemo turns the hunters on to a steeper return route',[H,'walk'],[N,'walk'],[C,'walk'],[A,'walk']],
      [16.335,'Enter the shallows among a shoal of small fish',[H,'lower',port,-.872,-1.349],[N,'shade',port,.442,-1.431],[C,'listen',N,1.59,.068],[A,'lower',N,-1.647,.389]],
      [16.516,'Nemo sights movement in the shrubs',[N,'pull',[-1,-4]],[A,'point',[-1,-4]]],
      [16.561,'Fire into the opening',[N,'brace',[-1,-4]]],
      [16.595,'The otter drops to the sand',[H,'scoop',[-1,-2],-.98,-1.77],[A,'kneel',H]],
      [17.051,'The sailor gathers the animal',[H,'kneel',port]],
      [17.139,'Sling it across the shoulder and march on',[H,'walk'],[N,'walk'],[C,'walk'],[A,'walk']],
      [18.663,'Notice the shadow of wings overhead',[H,'listenUp',port,-.67,-.471],[N,'listenUp',port,.721,-.81],[C,'shade',port,1.514,.739],[A,'point',port,-1.473,.612]],
      [19.33,'A great albatross hovers over the sailor',[H,'pull',port],[A,'shade',port]],
      [19.527,'Fire upwards through the surface',[H,'brace',port]],
      [19.811,'Catch the bird as it plunges down',[H,'offer',port],[C,'listen',H]])
    const otter=r.item('Nautilus · Creature · otter')
    track(r,otter,[sun,-5,1.19,-4.1],[aim,-1.71,1.24,-3.88],[fire,-1.34,1.131,-3.26],[drop,-.91,.218,-2.379,0,1.49],[lift,-.91,.218,-2.379,0,1.49])
    r.frame(p=>{
      if(p>=lift)otter.position.lerp(socket(r,H,'chest',[0,.293,-.319]),ease(p,lift,carry))
    })
    const albatross=wings(r,'albatross',cloud,shot,3)
    albatross.name='Albatross'
    show(r,albatross,cloud)
    track(r,albatross,[cloud,-7,6.5,-3.41],[wing,-1.4,4.9,-2.118],[shot,-.82,4.6,-1.478],[catchAt,-.853,1.16,-.884,0,.81])
    hold(r,albatross,H,catchAt,20,'leftHand')
    const gun=rifle(r,H,cloud)
    rifle(r,N)
    r.frame(p=>{if(p>=cloud)gun.rotateX(-1.106*pulse(p,cloud,wing,shot,catchAt))})
  },
  sharks(r) {
    const [,light,dash,push,down,glint,see,pass,clear,hatch,pump,drain]=r.script(
      [20,'Trudge through the last resisting weed',[N,'walk'],[A,'walk'],[C,'walk'],[H,'walk']],
      [20.485,'Pick out the lantern through the dark',[N,'point',sea,-.5,-2.251],[A,'clutch',N,-.81,-.58],[C,'lower',port,.83,-.46],[H,'listen',N,1.327,-2.128]],
      [21.187,'Nemo rushes back from the front',[N,'run',A],[H,'run',C]],
      [21.371,'Both sailors press their companions down by the shoulders',[N,'pull',A,-.758,-1.156],[A,'crouch',N],[H,'pull',C,.86,-1.163],[C,'crouch',H]],
      [21.811,'Lie motionless beside them in the weed',[N,'prone',sea,-1.451,.277],[A,'prone',sea,-.48,.441],[H,'prone',sea,1.432,.171],[C,'prone',sea,.482,.413]],
      [22.649,'Raise one helmet at the phosphorescent glint',[A,'prone',sea]],
      [23.117,'Reveal both silver bellies over the party',[C,'prone',sea]],
      [24.307,'The lower fin brushes the shelter',[A,'prone',sea]],
      [24.458,'Get up only when the tails clear',[N,'lower',sea],[A,'kneel',sea],[H,'lower',sea],[C,'kneel',sea]],
      [24.602,'Close the outer door after the last diver',[N,'pull',port,-.36,-2.334],[A,'listen',N,-1.183,-1.041],[H,'lower',N,1.337,-1.43],[C,'listen',N,.37,-.953]],
      [24.681,'Press the knob and start the pumps',[N,'pull',port]],
      [24.889,'The last water falls away from the boots',[A,'lower',N],[C,'lower',N]],
      [25.22,'Shed the heavy suits and walk towards the cabins',[A,'bow',C],[N,'point',door],[H,'lower',N],[C,'offer',A]])
    for(const [id,x] of [[N,-.702],[H,.861]] as const)r.reach(id,'right',p=>p>=push&&p<down?[x,1.036-.437*ease(p,push,down),-.673]:undefined)
    for(const [name,k] of [['Nautilus · Creature · shark',1],['Second shark',-1]] as const){
      const shark=r.item(name)
      show(r,shark,glint,clear)
      track(r,shark,[glint,-9,2.37,-1.213+k],[see,-3.46,1.73+.372*k,-.869+k],[pass,1.082,1.107+.15*k,-.777+k],[clear,8,2.61,-2.721+k])
    }
    const beacon=r.s.lightAt(0,3,-12,0xbcffff,0,14)
    r.frame(p=>{
      beacon.intensity=41*ease(p,light,dash)
      r.part(A,'head').rotation.x-=.836*pulse(p,down,glint,pass,clear)
    })
    r.reach(N,'right',p=>p>=hatch&&p<drain?[0,1.24,-2.765]:undefined)
    airlock(r,pump,drain,true)
  },
  nets(r) {
    const [,appear,watch,crew,haul,land,stow]=r.script(
      [1,'Climb up in time for the second’s report',[A,'lower',M],[M,'talk',port],[H,'listen',M]],
      [2.084,'Nemo comes up to take observations',[N,'scan',sea,.061,-1.539]],
      [2.271,'Finish and lean towards the watch light',[N,'lower',[-13,0],-2.07,-1.19]],
      [2.457,'Bring the sailors to their hauling places',[H,'pull',sea,.799,-2.987],[M,'pull',sea,-.676,-2.943],[A,'listen',H,-1.274,-.668]],
      [3.034,'Haul the chain-weighted trawl up on its poles',[H,'pull',port],[M,'pull',port]],
      [3.846,'Drop the catch clear of the rail',[H,'kneel',port,.828,-1.446],[M,'kneel',port,-.63,-1.338],[A,'measure',port]],
      [4.781,'Lower the catch through the panel to the steward',[H,'lower',[6,-2]],[M,'point',[6,-2]],[A,'listen',H]])
    r.hide(N,1,appear);r.hide(H,1,crew);property(r,N,'sextant',appear,watch)
    const net=trawl(r,haul,land,stow,4.969)
    for(const [id,k] of [[H,1],[M,-1]] as const)show(r,cable(r,'Trawl pole',()=>socket(r,id),()=>net.localToWorld(new Vector3(k*.699,.097,.331)),.022),crew,stow)
  },
  pulse(r) {
    r.script(
      [5,'Arrest the professor’s return to the hatch',[A,'lower',door],[N,'offer',A]],
      [6.326,'Invite him to see the ocean awaken',[N,'point',sea],[A,'shade',sea]],
      [6.784,'Tap the pulse on the opposite wrist',[N,'count',A]],
      [9.436,'Lift both hands for the imagined cities coming up to breathe',[N,'yearn',sea],[A,'listenUp',N]],
      [10.238,'Cut short a thought with a violent downward sweep',[N,'strike',sea],[A,'brace',N]],
      [11,'Change the subject to depth',[N,'lower',A],[A,'listen',N]],
      [14.36,'Aronnax ticks off the recorded soundings',[A,'count',N]],
      [15.438,'Nemo promises a deeper measure',[N,'point',sea]],
      [16.269,'Descend through the panel with Aronnax behind',[N,'crouch',port,2.71,-1.853,-1.31],[A,'walk',N,1.137,-1.371]])
    r.hide(N,16.392);r.hide(A,16.685)
    r.emptyMark={anchor:group(r.s.live,2.75,0,-1.841),label:'Platform hatch',y:.49}
  },
  passage(r) {
    r.script(
      [17,'Watch the second prick out the course',[A,'listen',M],[L,'lower',M],[C,'point',M],[M,'pull',port,.01,-2.816]],
      [18.251,'The daily opening draws the three to the glass',[A,'shade',port,-.531,-1.893],[C,'lower',port,.47,-2.262],[L,'point',port,1.283,-1.583]],
      [19.265,'Incline into a diagonal descent',[C,'brace',port],[A,'lower',port]],
      [19.657,'Check the thermometer as the keel touches bottom',[A,'study',C],[C,'point',[-3,-2]],[L,'brace',port]])
    r.hide(M,17.87)
    specimen(r,'angel',18.251,18.79,19.3)
    const dust=silt(r,[0,.32,-5.3])
    r.frame(p=>dust.scale.setScalar(.01+1.427*ease(p,19.59,19.96)))
  },
  hawaii(r) {
    r.script(
      [20,'Scan the ranges of Hawaii two miles to windward',[A,'scan',[-9,-21]],[H,'pull',sea]],
      [20.315,'Follow the parallel ridges to the volcanic summit',[A,'scan',[6,-21]]],
      [20.418,'Inspect the island polypi in the net',[H,'offer',A],[A,'lower',H]],
      [20.587,'Cross the equator and pick up the Marquesas',[A,'scan',[-6,-16]],[H,'shade',sea]],
      [20.787,'Lift a gold-tailed fish for inspection',[H,'offer',A],[A,'listen',H]])
    const fish=specimen(r,'angel',20.7,20.82,21,1,-5,.47)
    hold(r,fish,H,20.787)
  },
  summons(r) {
    r.script(
      [21,'Read while the companions take the half-open window',[A,'read'],[L,'shade',port,1.812,-1.816],[C,'lower',port,.841,-1.97]],
      [22.556,'Follow the passage in the book with a finger',[A,'read']],
      [23.219,'Conseil turns with an unusual call',[C,'offer',A],[L,'point',port]],
      [24,'Look up over the book',[A,'sitTalk',1.683]],
      [25.43,'Conseil points back at the waiting object',[C,'point',port],[A,'sit',1.98]])
    r.reach(A,'right',p=>p>=22.556&&p<23.219?[-.627,.903,-.48-.124*ease(p,22.556,23.219)]:undefined)
  },
  florida(r) {
    const [,lean,,ship,,family,sharks,stern]=r.script(
      [26,'The professor rises and comes to the pane',[A,'walk',port,.296,-.463],[C,'lower',port,-.683,-2.507],[L,'shade',port,1.173,-2.731]],
      [26.487,'Rest both elbows against the lower rim',[A,'lower',port,.171,-3.14]],
      [27.584,'Trace the silhouette of a supposed whale',[C,'measure',port]],
      [27.862,'Recognise the ship; Ned indicates its attitude',[A,'point',port],[L,'lower',port]],
      [29.179,'Count the three stumps above the broken deck',[A,'count',port],[C,'point',port]],
      [29.534,'Fall still before the figures at the poop and wheel',[A,'clutch',port],[C,'bow',port],[L,'lower',port]],
      [30.744,'The first sharks approach the wreck',[L,'point',[-5,-13]],[A,'brace',port]],
      [31.461,'Turn towards the stern and read the home port',[A,'shade',[5,-13]],[C,'lower',[5,-13]]])
    for(const k of signs) {
      const fish=put(r.s.live,animal('shark'),0,0,0)
      fish.scale.setScalar(3.33)
      show(r,fish,sharks)
      track(r,fish,[sharks,-k*14,1.73,-10,k>0?0:PI],[stern,-k*5,2.16,-12,k>0?0:PI],[32,-k*1.61,1.672,-11,k>0?0:PI])
      r.reach(A,k<0?'right':'left',p=>p>=lean&&p<ship?[.166-k*.22,1.131,-3.686]:undefined)
    }
    const search=r.s.lightAt(-2,1.791,-11.3,0xb7f3ff,0,12)
    r.frame(p=>{
      search.intensity=62*ease(p,lean,ship)
      search.position.x=mix(-2,6,ease(p,family,stern))
    })
  },
} satisfies Sheet

export function silt(r:Log,at:[number,number,number]) {
  const cloud=group(r.s.live,...at)
  cloud.name='Suspended sand'
  for(let i=0;i<21;i++)ball(cloud,glass(0xd3ac86,.19),.47,.22,.36,sin(17*i)*1.1,.21*cos(i*4),cos(i))
  return cloud
}
