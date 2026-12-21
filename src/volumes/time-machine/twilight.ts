import type { PointLight, SpotLight } from 'three'
import { paint } from '../../furniture/finishes'
import { sequence } from '../../furniture/workshop'
import { mount } from './atelier'
import { arc, between, ease, hold, mix, point, ramp, type Part, type Score } from './blocking'
import { bend } from './business'
import { butterfly } from './land'
import type { Machine } from './machine'
import type { Beach, CrabMaker, LastSky } from './shore'

const {sin,cos}=Math

function future(r:Score,m:Machine,t:Part,sky:LastSky) {
  const [reel,side,cling,read,dial,wrong,thousands,dim,day,slow,comet,swell,stars,stop,
    extinction,bright,brake,hands,beach]=r.script(
    [1,'Recover from the struggle over the controls.'],[1.193,'Find himself sideways in the saddle.'],
    [1.249,'Cling to a standard against the sway.'],[1.386,'Look down at the four counters.'],
    [1.516,'Scan the dials from days to thousands of millions.'],[1.672,'Realise the starter was engaged.'],
    [1.797,'Follow the thousands needle hurtling forward.'],[2.04,'The grey light darkens.'],
    [2.147,'Separate days return.'],[2.191,'Their alternation slows.'],
    [2.309,'A comet crosses the dark sky.'],[2.435,'The red sun swells with each oscillation.'],
    [2.476,'The circling stars slow.'],[2.571,'The sun halts above the horizon.'],
    [2.613,'A momentary extinction.'],[2.642,'The disk flares and fades.'],
    [2.826,'Ease the motion lever back with care.'],[2.877,'The four hands slow in succession.'],
    [2.967,'The beach comes into focus.'])
  t.path([reel,'drive',.021],[side,'drive',.891,.085,.163],[cling,'drive',.732],[read,'drive',.327],
    [wrong,'drive',.049],[stop,'drive',-.137],[brake,'drive',0])
  t.hand('left',cling,wrong,()=>point(m.rig,.39,1.022,.715))
  t.hand('right',reel,wrong,()=>m.grip(0))
  t.look(p=>[.443*hold(p,read,dial,thousands,dim)-.39*arc(p,day,stop),
    -.33+.547*ease(p,dial,wrong)+.59*arc(p,comet,swell),0])
  m.steer(t,wrong)
  m.drive(p=>{
    const phase=192*ramp(p,reel,brake)+12*ease(p,brake,beach)
    return {right:-1.11+.45*ease(p,brake,beach),phase,sway:.073*(1-ease(p,brake,hands)),
      dials:[-8*phase,-phase*.147,-phase*.013,-phase*.0014],glow:.889-.412*ease(p,hands,3)}
  })
  r.frame(p=>{
    const dusk=ease(p,day,stop)
    sky.comet.visible=p>=comet&&p<swell
    sky.comet.position.set(mix(-57,61,ease(p,comet,swell)),47+8*arc(p,comet,swell),-89.45)
    sky.stars.rotation.y=4.137*(1-(1-ramp(p,day,stars))**2)
    sky.sun.scale.setScalar(.296+.704*dusk)
    sky.sun.position.y+=15*(1-dusk)*cos((1-dusk)*31.42)
    const light=.83+.17*dusk-.46*arc(p,extinction,bright)+.406*arc(p,bright,2.711)
    sky.setLight(light)
    r.s.exposure=1-.249*arc(p,dim,slow)+.121*arc(p,day,comet)*cos(69*p)
  })
}

function survey(r:Score,m:Machine,t:Part,sea:Beach) {
  const [rest,scan,stars,red,sun,rocks,moss,water,swell,salt,head,breath,air]=r.script(
    [3,'Bring the mechanism very gently to rest.'],[3.073,'Look round from the saddle.'],
    [3.179,'Tip the head towards the pale northern stars.'],[3.282,'Look straight overhead.'],
    [3.464,'Shield the eyes against the enormous sun.'],[3.532,'Peer over the rail at the rocks.'],
    [3.602,'Study the green patches on their faces.'],[4.066,'Turn towards the south-west sea.'],
    [4.323,'Follow the oily rise and fall of the water.'],[4.507,'Trace the salt fringe.'],
    [4.671,'Clasp his brow in the thin air.'],[4.736,'Breathe in short, rapid gasps.'],
    [4.902,'Brace both hands on the machine.'])
  m.drive(p=>({phase:1.151*ease(p,rest,scan),roll:.021*arc(p,rest,scan)}))
  m.steer(t,rest,stars)
  t.path([rest,'drive'],[scan,'drive',-.27],[stars,'drive',-.847],[sun,'drive',.157],
    [rocks,'drive',.571],[water,'drive',1.316],[salt,'drive',.697],[air,'drive',.171])
  t.look(p=>[-.622*arc(p,stars,sun)-.267*arc(p,red,sun)+.381*arc(p,rocks,water),
    .723*arc(p,moss,swell),0])
  t.hand('left',sun,rocks,()=>t.at('head',.071,.128,.139))
  t.hand('right',salt,head,()=>t.at('chest',-.346,.08,.457),true)
  t.hand('left',head,air,()=>t.at('head',.072,.057,.126))
  m.steer(t,air)
  r.frame(p=>{
    sea.sea.position.y=-.539+.046*arc(p,swell,salt)
    t.part('chest').rotateX(.044*sin(117*p)*arc(p,breath,5))
  })
}

function swarm(r:Score,crab:CrabMaker,from:number,to:number,retreat=false) {
  for(let i=0;i<21;i++){
    const x=(i%9-4)*4.713,z=i<9?9.446:i<18?13.583:5.661
    const animal=crab(r.s,x+.382*cos(i),z+.519*sin(i),i*1.728,.663+.105*(i%3))
    r.frame(p=>{
      const f=ramp(p,from,to)
      animal.root.visible=p>=from&&(!retreat||p<to-.103*(i%3))
      animal.creep(f*(.876+.51*sin(i)),.21*sin(4*f+i))
    })
  }
}

function feelers(r:Score,m:Machine,t:Part,crab:CrabMaker) {
  const [scream,moth,circle,settle,watch,move,legs,claws,eyes,palps,approach,cheek,brush,again,
    ear,catchAt,grasp,withdraw,turn,stalk,lower,lever,jump,month,crowd]=r.script(
    [5,'Start at a cry from the slope.'],[5.058,'A white winged thing rises obliquely.'],
    [5.155,'It circles and vanishes beyond the hill.'],[5.209,'Shiver and settle deeper in the seat.'],
    [5.315,'Look down at a mass of red stone.'],[5.366,'The rock begins to creep towards him.'],
    [5.565,'Leg after leg plants in the sand.'],[5.618,'The claws swing wide.'],
    [5.705,'The eyes swivel on their stalks.'],[5.907,'The mouth feelers twitch.'],
    [6,'A second animal slips up behind the seat.'],[6.066,'An antenna brushes his cheek.'],
    [6.136,'He brushes it away.'],[6.178,'It returns.'],[6.21,'A second whip touches the ear.'],
    [6.26,'Strike at it.'],[6.28,'Catch the thread in the right hand.'],
    [6.315,'It pulls free.'],[6.381,'Twist round in alarm.'],[6.491,'The stalks wriggle close.'],
    [6.646,'Both claws descend.'],[6.673,'His hand snaps to the starter.'],
    [6.714,'Leap a month in time.'],[6.779,'Stop on the same beach.'],
    [6.873,'The distant shore crawls with crustaceans.'])
  const {s}=r
  const front=crab(s,-3.894,-.563,1.366,1.032),behind=crab(s,.991,-3.341,-.283,.958)
  const wings=butterfly(s,4.726,3.259,-3.317,4.219)
  wings.name='Great white butterfly'
  const phase=(p:number)=>ease(p,jump,month)
  m.drive(p=>({phase:27*phase(p),right:-.532-.71*arc(p,lever,month),sway:.093*arc(p,jump,month)}))
  t.path([scream,'drive',.37],[circle,'drive',1.129],[settle,'drive',.145],[watch,'drive',-.61],
    [eyes,'drive',-.937],[cheek,'drive',-.561],[turn,'drive',1.436],[lower,'drive',.913],
    [lever,'drive',.013],[month,'drive',-.23])
  t.look(p=>[-.311*arc(p,moth,settle)+.334*arc(p,legs,palps),.591*arc(p,turn,lower),.175*arc(p,cheek,catchAt)])
  t.hand('right',brush,again,()=>t.at('head',-.141,.033,.091))
  t.hand('right',catchAt,turn,p=>t.at('head',-.189-.148*arc(p,grasp,turn),-.012,.112))
  t.hand('left',settle,turn,()=>m.grip(1))
  m.steer(t,lever)
  r.frame(p=>{
    const takeOff=ease(p,moth,circle),loop=ease(p,circle,settle)
    wings.visible=p>=moth&&p<settle
    wings.position.set(4.71-6.21*takeOff+3.17*sin(loop*6.283),3.259+3.47*takeOff+2.71*loop,
      -3.317-9.41*takeOff-21.44*loop)
    wings.rotation.set(-.381,takeOff*2.441+loop*6.283,.416*sin(loop*6.283))
    front.creep(1.56*ramp(p,move,lever)-.571*phase(p),.324*arc(p,claws,eyes))
    behind.root.visible=p>=approach
    behind.creep(1.387*ramp(p,approach,lower)-1.169*phase(p),.95*hold(p,turn,stalk,lower,lever))
    const probeA=hold(p,approach,cheek,brush,6.164)+hold(p,6.164,again,ear,catchAt)
    const probeB=hold(p,again,ear,withdraw,turn)
    const still=t.at('head',-.098,.017,.069)
    const tip=p>=grasp?t.at('rightHand'):t.at('head',-.097,.047,-.037)
    behind.feel(0,between(point(behind.antennae[0].tip),still,probeA))
    behind.feel(1,between(point(behind.antennae[1].tip),tip,probeB))
    front.arms[0].rotation.y-=.32*arc(p,legs,palps)
  })
  swarm(r,crab,crowd,7)
  s.follow(r.v.turn!,'A second pair of eyes',behind.root,1.517)
}

function century(r:Score,m:Machine,t:Part,sky:LastSky,crab:CrabMaker) {
  const [shore,red,swarmAt,chest,go,stop,larger,same,west,moon]=r.script(
    [7,'Hold still on the oppressive strand.'],[7.119,'Scan the red east.'],
    [7.219,'Turn to the slowly stirring swarm.'],[7.414,'Press a hand to the chest.'],
    [7.533,'Move on by a century.'],[7.576,'Stop again.'],[7.65,'The red disk grows a little larger and duller.'],
    [7.737,'The crawling forms reappear among the rocks.'],[7.889,'Turn west.'],
    [7.928,'A curved pale line emerges.'])
  m.steer(t,shore,chest)
  m.steer(t,go)
  t.hand('right',chest,go,()=>t.at('chest',-.041,.193,.161))
  t.look(p=>[-.247*arc(p,larger,same)-.361*ease(p,west,moon),.871*arc(p,red,swarmAt)-.614*arc(p,west,8),0])
  const phase=(p:number)=>ease(p,go,stop)
  m.drive(p=>({phase:58*phase(p),right:-.52-.731*arc(p,go,stop),glow:.472+.472*arc(p,go,stop)}))
  const animal=crab(r.s,-2.749,-.42,1.343,.949)
  const other=crab(r.s,2.917,-1.184,-1.091,.873)
  swarm(r,crab,shore,8)
  const crescent=mount(r.s.live,'A curved pale line',[41,13,-64],0,m=>{
    m.tube(paint('filament',0xf7d6a8),sequence(49,i=>[10*sin(i*.043-1),-8*cos(i*.043-1),0]),.096,8,49)
  })
  r.frame(p=>{
    sky.sun.scale.setScalar(.923+.077*ease(p,stop,larger))
    sky.disk.color.r=4.31-.681*ease(p,stop,larger)
    crescent.visible=p>=moon
    sky.comet.visible=false
    animal.creep(.531*ease(p,swarmAt,go)-1.126*phase(p))
    other.creep(.783*ease(p,same,west)+.339*phase(p))
  })
}

function iceAge(r:Score,m:Machine,t:Part,sky:LastSky,sand:Beach,crab:CrabMaker) {
  const [step,second,third,sun,fade,stop,dead,cold,flakes,peaks,ice,drift,
    search,bank,move,still,rock,stars]=r.script(
    [8,'Advance in a short leap and halt.'],[8.041,'A longer step carries him across millennia.'],
    [8.131,'Pause to watch the sun.'],[8.258,'The enormous red disk darkens.'],
    [8.304,'The last crustaceans ebb away.'],[8.401,'Stop thirty million years beyond home.'],
    [8.427,'Peer at the now empty beach.'],[8.599,'Draw in his arms against the cold.'],
    [8.625,'The first rare flakes descend.'],[8.759,'Look towards the snow peaks.'],
    [8.822,'Ice appears on the shore.'],[8.869,'Broken floes drift farther out.'],
    [9,'Remain in the saddle scanning for life.'],[9.419,'The receding sea bares a sandbank.'],
    [9.554,'A dark object flops on it.'],[9.657,'It goes absolutely still.'],
    [9.796,'Dismiss it as a stone.'],[9.867,'Look up at the steady stars.'])
  const travel=(p:number)=>ease(p,step,8.023)+3*ease(p,second,third)+4*ease(p,8.181,sun)+5*ease(p,fade,stop)
  m.drive(p=>({phase:37*travel(p),sway:.044*arc(p,step,stop),right:-.61-.49*arc(p,second,third)-.521*arc(p,fade,stop)}))
  m.steer(t,step,cold)
  t.path([step,'drive'],[dead,'drive',-.449],[cold,'sit'],[peaks,'sit',.727],[search,'drive',1.011],
    [bank,'drive',1.447],[rock,'drive',.951])
  t.hand('right',cold,peaks,()=>t.at('armL',0,-.127,0))
  t.look(p=>[.18*arc(p,dead,cold)-.473*arc(p,peaks,ice)-.473*arc(p,stars,10),.59*arc(p,move,rock),
    .067*sin(114*p)*arc(p,cold,peaks)])
  swarm(r,crab,step,stop,true)
  const creature=sand.creature!
  r.frame(p=>{
    sky.sun.scale.setScalar(.871+.129*ease(p,third,fade))
    sky.disk.color.r=3.631-.761*ease(p,sun,stop)
    sand.flakes!.count=Math.round(189*ease(p,flakes,8.682))
    sand.floes.visible=p>=ice
    sand.floes.position.x=2.983*ease(p,drift,10)
    sand.sea.position.z=-73.741-.912*ease(p,bank,move)
    creature.visible=p>=move
    const jump=arc(p,move,still)
    creature.position.set(2.417+.283*ease(p,move,still),.037+.25*jump,-4.171)
    creature.rotation.set(.217*jump,0,.391*jump)
  })
}

function darkness(r:Score,m:Machine,t:Part,sky:LastSky,sand:Beach,lamp:PointLight|SpotLight,last:boolean) {
  const creature=sand.creature!
  if(!last){
    const [disk,bay,grow,stare,transit,night,wind,snow,ripple,still,flakes,cold,hills,
      gust,shadow,stars,dark]=r.script(
      [10,'Search the western limb of the sun.'],[10.143,'A notch forms in the red edge.'],
      [10.239,'The notch widens.'],[10.283,'The rider stares upwards.'],
      [10.443,'A black disk begins its transit.'],[11,'Daylight ebbs rapidly.'],
      [11.027,'Wind leans the rider sideways.'],[11.094,'Snow thickens in the gusts.'],
      [11.162,'A ripple breaks the calm of the shore.'],[11.274,'Listen for vanished sounds.'],
      [11.531,'A blizzard fills the foreground.'],[11.6,'Pull the collar close.'],
      [11.651,'Light drains from the peaks.'],[11.764,'Bow into the gale.'],
      [11.802,'The central shadow sweeps across the beach.'],[11.875,'Only stars remain.'],
      [11.967,'Hold the rider in near darkness.'])
    t.look(p=>[-.514*hold(p,disk,stare,night,ripple),.317*arc(p,transit,night),.213*arc(p,wind,still)])
    t.hand('right',cold,12,()=>t.at('neck',-.063,-.048,.101))
    bend(t,p=>.382*ease(p,gust,stars),r)
    m.steer(t,disk,night)
    m.drive(p=>({glow:.413-.32*ease(p,hills,dark)}))
    r.frame(p=>{
      const f=.142*ease(p,disk,bay)+.137*ease(p,bay,grow)+.371*ease(p,grow,night)+.35*ease(p,night,stars)
      const light=1-.496*ease(p,transit,night)-.457*ease(p,hills,stars)
      sky.shadow.position.x=1.814*sky.radius*(1-f)
      sky.setLight(light)
      lamp.intensity=6.326*light
      sand.flakes!.count=Math.round(187+511*ease(p,wind,snow)+974*ease(p,snow,flakes))
      sand.flakes!.rotation.z=.331*ease(p,wind,ripple)+.271*ease(p,flakes,gust)
      sand.sea.position.y=-.539+.089*arc(p,ripple,still)
      sand.floes.position.x=2.983+3*ease(p,wind,shadow)
      creature.visible=p<shadow
      creature.position.set(2.7,.037,-4.171)
      r.s.exposure=1-.419*ease(p,night,hills)-.481*ease(p,shadow,dark)
    })
  }else{
    const [dark,gasp,shiver,bow,off,sick,see,shape,trail,hop,faint,resolve,climb,seat]=r.script(
      [12,'Hunch over the machine in the blackness.'],[12.094,'Gasp with one hand at the throat.'],
      [12.149,'Shiver with nausea.'],[12.2,'A narrow red arc reappears.'],
      [12.278,'Climb off the machine.'],[12.326,'Sway beside the saddle.'],
      [12.394,'Look towards the shoal again.'],[12.582,'The round creature heaves itself upright.'],
      [12.664,'Black trailing arms scrape over the sand.'],[12.782,'Hop twice against the light.'],
      [12.823,'The Traveller almost falls.'],[12.856,'Clutch the frame to stay upright.'],
      [12.92,'Scramble back over the rail.'],[12.984,'Regain the saddle and take the controls.'])
    t.path([dark,'drive',-.563],[off,'brace',1.258],[sick,1.13,.396,'listen',2.283],
      [see,'listen',2.831],[hop,'brace'],[faint,'crouch',-1.714],[resolve,.834,.142,'pull',-1.763],
      [climb,.389,.196,'jump',-.686,.444],[seat,0,0,'drive',-.563,.192])
    t.hand('right',gasp,bow,()=>t.at('neck',0,-.041,.128))
    t.hand('right',resolve,climb,()=>point(m.rig,.448,.88,.017))
    m.steer(t,seat)
    t.look(p=>[.331*arc(p,dark,bow)-.264*arc(p,bow,off),.138*arc(p,sick,see),.177*sin(184*p)*arc(p,shiver,bow)])
    bend(t,p=>.319*arc(p,dark,bow)+.349*arc(p,sick,see),r)
    r.frame(p=>{
      const f=ease(p,bow,off)
      sky.shadow.position.x=sky.radius*(.147+.341*f)
      sky.setLight(.079+.381*f)
      r.s.exposure=.254+.634*f
      lamp.intensity=.662+2.341*f
      sand.flakes!.count=323
      creature.visible=p>=see
      const bump=arc(p,shape,trail)+.493*arc(p,trail,hop)+arc(p,hop,12.832)+.73*arc(p,12.853,12.927)
      creature.position.set(2.7-.967*ease(p,shape,climb),.043+.367*bump,-4.171+.514*ease(p,trail,climb))
      creature.rotation.set(.393*cos(139*p)*bump,.933*ease(p,shape,climb),.376*bump)
    })
  }
}

export function further(r:Score,m:Machine,t:Part,sky:LastSky,sand:Beach,crab:CrabMaker,lamp:PointLight|SpotLight) {
  switch(r.v.beat){
    case 'wrongWay':return future(r,m,t,sky)
    case 'redSea':return survey(r,m,t,sand)
    case 'antennae':return feelers(r,m,t,crab)
    case 'hundred':return century(r,m,t,sky,crab)
    case 'snow':return iceAge(r,m,t,sky,sand,crab)
    case 'eclipse':case 'last':return darkness(r,m,t,sky,sand,lamp,r.v.beat==='last')
  }
}
