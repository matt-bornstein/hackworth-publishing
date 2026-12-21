import { paint } from '../../furniture/finishes'
import { radial, signs } from '../../furniture/workshop'
import { ball, box, half, lit, PI } from '../../world/workshop'
import { leaf, lichen, mallow, mount, origin } from './atelier'
import { arc, between, ease, hold, ramp, type Score } from './blocking'
import { bar, bend, limp } from './business'
import { butterfly } from './land'
import { well } from './monuments'
import type { BirdMaker } from './valley'

const {sin,cos}=Math

export function ruins(r:Score) {
  const {s,v}=r
  if(v.beat==='ghosts'){
    const [moon,hill,scan,one,two,three,hurry,vanish,cold,dawn,empty,joke,doubt,memory]=r.script(
      [12,'Watch in the last mingled moonlight.'],[12.275,'Look uphill towards the stones.'],
      [12.338,'Search the slope.'],[12.413,'One hunched runner crosses the rise.'],
      [12.489,'Another follows at a distance.'],[12.558,'Three carry a dark bundle between them.'],
      [12.655,'Hurry into the bushes with it.'],[12.73,'The pale shapes disappear.'],
      [12.866,'Rub cold hands together.'],[13,'The light returns.'],
      [13.126,'Scan the empty stones.'],[13.239,'Try to laugh away the apparitions.'],
      [13.616,'The smile fades.'],[13.748,'Turn towards the place of the first white shape.'])
    const t=r.cast('traveller',[-.521,1.194],[6.553,.724])
    t.path([moon,'listen',2.149],[hill,'listen',1.371],[scan,'listen',1.763],[hurry,'listen',2.189],
      [cold,'brace'],[dawn,'listen'],[joke,'talk'],[doubt,'listen'],[memory,'walk'],[13.981,.638,.312,'listen',2.357])
    t.look(p=>[-.218*arc(p,hill,vanish),.458*arc(p,empty,joke),0])
    for(const k of signs)t.hand(k<0?'right':'left',cold,dawn,p=>t.at('chest',.039*k,.039*sin(141*p),.29))
    const pale=s.lightAt(6.1,3.417,1.104,0x9ad6ff,2,8.61)
    for(const [i,start] of [one,two].entries()){
      const x=5.743+i*1.431
      r.cast('morlock',[x,4.564],PI,'run',{variant:i+1}).show(start,start+.083)
        .path([start,'run'],[start+.083,x+.62,-1.583,'run'])
    }
    const bundle=mount(s.live,'The dark burden',origin,0,m=>{
      m.bead(paint('damask',0x2f2923),origin,[.317,.231,.718],24,16)
      for(const k of signs)m.bead(paint('damask',0x211d1a),[0,0,.566*k],[.188,.214,.281])
    })
    r.frame(p=>{
      const f=ramp(p,three,vanish)
      bundle.visible=p>=three&&p<vanish
      bundle.position.set(7.181-.851*f,.821+.053*sin(32*f),4.971-6.893*f)
      pale.intensity=4+23*ease(p,dawn,empty)
      s.exposure=.621+.413*ease(p,dawn,empty)
    })
    for(const [i,[dx,dz]] of [[-.463,0],[.463,0],[0,.704]].entries()){
      const carrier=r.cast('morlock',[7.181+dx,4.971+dz],PI,'run',{variant:i+3}).show(three,vanish)
      carrier.path([three,'run'],[vanish,6.33+dx,-1.922+dz,'run'])
      carrier.hand(dx>0?'left':'right',three,vanish,()=>[bundle.position.x+dx*.471,bundle.position.y,bundle.position.z+dz*.72])
    }
    s.view(1.211,5.797,.043,1.164,1.431)
    r.follow(t,'In the half-light')
    s.point(v.turn!,'Empty stones',5.036,-.338,1.231)
    return
  }
  if(v.beat==='eyes'){
    const [heat,glare,shelter,clamber,opening,grope,halt,glint,clench,step,speak,touch,dart,pass,
      turn,run,strike,stagger,hide]=r.script(
      [14,'Wipe the forehead in the fierce heat.'],[14.699,'Shade his eyes from the sun.'],
      [15,'Seek shelter among the ruins.'],[15.299,'Clamber over a fallen block.'],
      [15.362,'Find the narrow gallery.'],[15.638,'Grope into the dark.'],
      [15.789,'Stop dead.'],[15.836,'Two eyes catch the outside light.'],
      [16.066,'Draw both fists close and stare.'],[16.401,'Advance one careful pace.'],
      [16.436,'Try a few harsh words.'],[16.504,'Touch the soft shoulder.'],
      [16.558,'The eyes dart sideways.'],[16.599,'A white figure rushes past.'],
      [16.638,'Spin round after it.'],[16.778,'It runs bowed across the sunlit space.'],
      [16.829,'Collide with the granite edge.'],[16.878,'Stagger aside.'],[16.899,'Disappear below the masonry.'])
    const t=r.cast('traveller',[-.737,-.977],[.51,-3.06])
    t.path([heat,'idle',.573],[glare,'listen',-.446],[shelter,'walk'],[clamber,-1.421,.218,'brace',2.788],
      [15.328,-1.283,-.114,'jump',2.78,.289],[opening,-1.139,-.584,'walk'],
      [grope,-.682,-1.607,'reach',2.766],[halt,-.271,-2.132,'listen',2.974],
      [clench,'brace'],[step,'walk'],[speak,.073,-2.591,'talk',2.767],[touch,'reach'],
      [turn,'listen',1.73],[run,'listen',.416],[stagger,'walk'],[16.99,.14,-.394,'listen',.934])
    const ghost=r.cast('morlock',[.412,-3.187],-.417,'listen',{variant:0}).show(glint,16.956)
    ghost.path([dart,'brace',1.223],[pass,1.047,-2.767,'run'],[turn,1.199,-1.12,'run'],
      [run,1.623,.337,'run'],[strike,2.266,.021,'brace',1.832,0,.247,-.283],
      [stagger,1.997,.664,'run'],[hide,2.353,.896,'run'],[16.956,2.081,.44,'crouch',1.928])
    t.hand('right',heat,14.278,()=>t.at('head',-.027,.089,.121))
    t.hand('left',glare,shelter,()=>t.at('head',.027,.108,.147))
    t.hand('right',touch,dart,()=>ghost.at('armL'))
    ghost.look(p=>[.317*arc(p,pass,hide),.646*arc(p,dart,pass),0])
    for(const k of signs)t.hand(k>0?'left':'right',clench,step,()=>t.at('chest',.264*k,-.196,.12))
    const stone=box(s.fixed,0xc3bfa9,.77,.253,.513,-1.365,.112,-.119)
    stone.name='A fallen step'
    s.block(-1.365,-.119,.774,.523)
    s.view(-.14,2.831,-.114,-2.114,1.338)
    r.follow(t,'In the narrow gallery');r.follow(ghost,'The white fugitive',1.613,true)
    return
  }
  const ascent=v.beat==='ascent'
  const host=r.cast('traveller',[-1.834,.817],.917)
  s.view(-1.343,4.734,-1.25,.316,1.226)
  r.follow(host,ascent?'Leaving the hall':'The two races')
  s.point(v.turn!,ascent?'Granite and aluminium':'The tunnels below',-3.22,-.667,1.679)
  if(ascent) {
    const [examine,gather,leave,out,company,laugh,alone,evening,river,crest,walk,stone,nettles,touch]=r.script(
      [1,'Pause as the company loses interest.'],[1.119,'Three rush up to examine him.'],
      [1.28,'They scatter after another diversion.'],[1.602,'Step through the portal.'],
      [1.723,'A new group falls into step.'],[1.849,'They chatter and wave.'],
      [1.956,'They leave him in turn.'],[2,'Look over the valley in the evening light.'],
      [2.48,'Follow the displaced river with one hand.'],[2.584,'Pick out the crest ahead.'],
      [3,'Walk towards the ruins.'],[3.264,'Inspect the aluminium binding on the blocks.'],
      [3.426,'Bend to the tiered plants.'],[3.601,'Test the leaves of a harmless nettle.'])
    host.path([examine,'listen',.686],[out,'walk'],[company,-.613,1.041,'walk'],
      [laugh,.53,.743,'listen',1.216],[alone,'walk'],[evening,.77,.107,'listen',2.641],
      [crest,'listen',-2.501],[walk,'walk'],[stone,-2.046,-.814,'reach',-half],
      [nettles,'kneel',-.428],[touch,'kneel',-.561])
    host.hand('right',river,crest,p=>[-.188+.63*ease(p,river,crest),1.347,-.275],true)
    host.hand('right',stone,nettles,[-2.481,1.229,-.809])
    for(let i=0;i<3;i++){
      const at:[number,number]=[1.401+i*.576,2.437+.423*cos(i)]
      r.cast('eloi',at,[-1.834,.817],'listen',{variant:i+1}).path([gather,'run'],[leave,-1.941+i*.557,1.773,'run'],
        [1.516,-2.314+i*.571,4.673,'listen',.4])
      r.cast('eloi',[1.721+i*.463,-1.224],-.876,'walk',{variant:6+i}).show(company)
        .path([company,'walk'],[laugh,1.137+i*.481,.633+i*.347,'talk',-1.431],[alone,'run'],[2.29,.627+i*.662,4.347,'listen',.148])
    }
    mount(s.live,'A stingless nettle',[-2.11,0,-.27],0,m=>{
      m.rod(leaf,origin,[0,.86,0],.011)
      for(let j=0;j<5;j++)radial(6,a=>m.at([0,.19+j*.137,0],[0,a,0],()=>{
        m.bead(j%2?leaf:lichen,[0,.03,.094],[.061,.027,.131])
      }))
    })
    host.hand('left',touch,3.82,[-2.071,.721,-.336])
  }else{
    const [recall,white,eyes,turn,rush,under,wells,labour,accept,doubt]=r.script(
      [21,'Reconstruct the encounter in the ruins.'],[21.332,'Study a pale figure in the opening.'],
      [21.506,'Its great eyes catch the light.'],[21.681,'It shields them from the sun.'],
      [21.756,'It stumbles out of the glare.'],[22,'The Traveller looks underfoot.'],
      [22.172,'Connect the distant wells with the stone floor.'],[22.407,'Imagine the work below the surface.'],
      [22.632,'Measure two levels, one above the other.'],[22.893,'Lower both hands, unconvinced.'])
    host.path([recall,'listen',2.321],[rush,'walk'],[under,-.311,.131,'kneel',1.923],
      [wells,'listen',2.267],[labour,'pull',.373],[accept,'listen',-.586],[doubt,'idle'])
    const memory=r.cast('morlock',[.072,-2.618],-.141,'listen',{variant:0}).show(white,21.981)
    memory.path([eyes,'listen'],[turn,'crouch'],[rush,'run'],[21.98,1.252,-6.316,'kneel',PI])
    memory.hand('left',turn,rush,()=>memory.at('head',.024,.101,.138))
    host.hand('right',under,wells,[-.168,.256,-.158],true)
    for(const k of signs)host.hand(k<0?'right':'left',accept,doubt,()=>host.at('chest',.241*k,.41*k,.26))
    host.look(p=>[.337*arc(p,under,wells),.527*arc(p,wells,labour),0])
  }
}

export function orchard(r:Score) {
  const {s,v}=r
  const t=r.cast('traveller',[-.287,-.472],.863)
  s.view(1.013,3.627,-.061,-.611,1.243)
  r.follow(t,'Under the fruit trees')
  if(v.beat==='terrace'){
    const [stop,cottages,palaces,speak,turn,examine,child,security,drift,leave]=r.script(
      [4,'Rest on the terrace and search the landscape.'],[4.213,'Measure the empty gaps between buildings.'],
      [4.544,'Pick out the palaces.'],[5,'Murmur the conclusion to himself.'],
      [6.062,'Count the six figures following him.'],[6.172,'Compare their identical tunics.'],
      [6.697,'Stoop to compare a little one with its elders.'],[7,'Watch them play in safety.'],
      [7.657,'The young one runs between two adults.'],[7.927,'Leave the company behind.'])
    t.path([stop,'listen',2.384],[palaces,'listen',-2.444],[speak,'talk',-1.841],[turn,'listen',1.267],
      [examine,'listen',.722],[child,'kneel',1.011],[security,'listen',.826],[leave,'walk'],[7.99,-1.01,-1.779,'walk'])
    t.hand('right',cottages,palaces,p=>t.at('chest',-.31+.453*ease(p,cottages,palaces),.146,.412))
    const group=[[.824,-.031],[1.389,-1.198],[.251,-2.138],[-.646,-2.581],[-1.711,-1.721],[1.851,-2.602]]
    group.forEach(([x,z],i)=>{
      const visitor=r.cast('eloi',[x+.617,z-1.13],[0,0],'walk',{variant:i,prop:i===0?'fruit':undefined})
      visitor.path([stop,'walk'],[turn,x,z,'listen',[-.28,-.472]],[examine,'talk'])
      if(i===0)r.follow(visitor,'The company in silk',1.43,true)
      if(i===5)visitor.path([6.48,'run'],[child,.322,-.044,'listen',-1.968],[drift,'run'],
        [7.88,.75,-2.973,'dance',.217])
    })
  }else{
    const [dusk,hand,harvest,crops,fruit,bloom,order,soil,butterflies,free,roof,still]=r.script(
      [11,'Watch the last red light fade.'],[11.417,'Clench a fist and let it relax.'],
      [11.955,'Approach the extraordinary harvest.'],[12.213,'Part the leaves.'],
      [12.452,'Cup a heavy fruit in one palm.'],[12.493,'Compare it with the blossom.'],
      [12.902,'Trace the sweep of the cultivated rows.'],[13.294,'Bend over the weedless earth.'],
      [13.446,'Follow a butterfly diving towards the flower.'],[13.608,'Open his hand to release it.'],
      [14.078,'Turn towards the roofs among the trees.'],[14.63,'Drop the hands and enjoy the quiet.'])
    t.path([dusk,'listen',2.362],[hand,'idle',1.721],[harvest,'walk'],[crops,3.143,-.791,'reach',half],
      [bloom,'listen',.783],[order,'walk'],[soil,1.167,-.61,'kneel',-.902],[butterflies,'listen',-.87],
      [free,'reach'],[roof,'walk'],[still,-.224,-1.686,'idle',-2.615])
    t.hand('right',hand,harvest,()=>t.at('chest',-.147,.04,.31))
    t.hand('right',fruit,bloom,[3.504,1.826,-.64])
    t.hand('left',butterflies,free,[.791,1.349,-.313])
    const insect=butterfly(s,.742,1.647,-.763,1.24)
    const flower=mount(s.live,'A cultivated mallow',[.751,0,-.296],0,m=>{
      m.tube(leaf,[origin,[.011,.654,.053],[.014,1.283,0]],.016)
      mallow(m,[.014,1.283,0],.127)
    })
    r.frame(p=>{
      const f=hold(p,butterflies,13.497,free,13.761)
      insect.position.set(...between(insect.position.toArray(),[.761,1.406,-.311],f))
      flower.rotation.z=-.041*f
    })
    s.follow(v.turn!,'The cultivated garden',insect,.279)
  }
}

export function ridge(r:Score,fly:BirdMaker) {
  const {s,v}=r
  const standing=v.beat==='moonrise'||v.beat==='theory'
  const t=r.cast('traveller',standing?[-1.184,-1.464]:[-.062,.062],standing?1.885:-1.138,standing?'listen':'sit')
  s.view(standing?1.594:-1.441,standing?3.321:3.474,standing?-.615:0,standing?-1.803:0,standing?1.419:1.036)
  r.follow(t,v.beat==='sleep'?'Rest under the open sky':'The view from the crest',standing?1.895:1.521)
  if(v.beat==='griffins'||v.beat==='reprise')s.point(v.turn!,'The griffin armrests',0,.048,1.054)
  else if(v.beat==='moonrise')s.point(v.turn!,'View of the moonlit lawn',1.41,-6.693,s.heightAt(1.41,-6.693)+1.621)
  else r.follow(t,v.beat==='sleep'?'Nearly sunset':'An elegant explanation',standing?1.985:1.536,true)
  switch(v.beat){
    case 'griffins':{
      const [climb,wellAt,glance,leave,crest,rust,touch,sit,gold,river,palaces,think]=r.script(
        [8,'Climb past the last followers.'],[8.08,'A cupola catches the eye.'],
        [8.259,'Glance at the protected well.'],[8.743,'The followers fall behind.'],
        [8.842,'Push on alone to the crest.'],[9.069,'Feel the corrosion and moss.'],
        [9.149,'Run a hand over a griffin head.'],[9.22,'Sit down on the metal bench.'],
        [9.375,'Look towards the fiery west.'],[9.507,'Follow the course of the river.'],
        [9.599,'Pick out palaces and obelisks.'],[10,'Lean back to consider it all.'])
      well(s,-7.069,2.13)
      t.path([climb,-.923,1.974,'walk'],[wellAt,-1.26,1.351,'listen',-1.381],[glance,'walk'],
        [leave,-.963,-.156,'walk'],[crest,-1.044,-.712,'listen',1.283],
        [rust,-.934,-.677,'kneel',1.484],[touch,'kneel'],[9.196,'walk'],[sit,-.062,.062,'sit',-1.138],
        [river,'sit',-1.713],[think,'sit',-1.315])
      t.hand('left',rust,touch,[-.442,.616,-.771])
      t.hand('right',touch,9.196,[-.571,.822,-.721])
      t.look(p=>[-.29*arc(p,gold,river)+.341*arc(p,river,palaces),-.619*arc(p,river,think),0])
      bend(t,p=>-.171*ease(p,think,10.511),r)
      for(let i=0;i<3;i++)r.cast('eloi',[1.86+i*.663,3.93],-.074,'walk',{variant:2+i})
        .path([climb,'walk'],[glance,1.344+.756*i,2.237,'listen',-.714],[8.512,'walk'],[leave,1.812+i*.751,5.68,'walk']).show(climb,leave)
      break
    }
    case 'theory':{
      const [dusk,strength,threat,ruins,peace,energy,art,flowers,dance,fade,stand,look]=r.script(
        [15,'Survey the gathering dark.'],[15.192,'Brace as if against a weight.'],
        [15.684,'Search the empty slope for danger.'],[16.201,'Compare a tiny figure with the vast ruins.'],
        [16.434,'Release the clenched hands.'],[17.046,'Pace out the length of the seat.'],
        [17.688,'Study the ornament on its arm.'],[18.212,'Below, the Eloi lift their flowers.'],
        [18.297,'They dance in a little ring.'],[18.519,'The ring falls still.'],
        [19,'Stand confidently over the valley.'],[19.724,'Look again at the empty ruins.'])
      t.path([dusk,'listen',2.447],[strength,'brace'],[threat,'listen',-2.766],[ruins,'listen',2.335],
        [peace,'idle'],[energy,'walk'],[17.417,-.813,-.311,'listen',2.941],[art,'kneel',2.454],
        [flowers,'listen',2.468],[stand,'walk'],[look,-1.338,-1.754,'listen',-2.173])
      t.hand('left',art,17.896,[-.591,.834,-.779])
      for(let i=0;i<3;i++)r.cast('eloi',[4+i*.729,-7.821],.03,'idle',{variant:i+3,prop:'mallows'})
        .path([flowers,'reach'],[dance,'dance'],[fade,'idle'])
      t.look(p=>[.228*arc(p,flowers,fade),.383*arc(p,stand,look),0])
      break
    }
    case 'moonrise':{
      const [dusk,moon,still,flight,shiver,go,house,stone,lawn,again,no,shock]=r.script(
        [1,'Hold his ground as the silver light spreads.'],[1.183,'The yellow moon clears the horizon.'],
        [1.469,'Movement in the valley ceases.'],[1.628,'A silent owl crosses his sightline.'],
        [1.711,'Hug his arms against the chill.'],[1.841,'Start down towards a place to sleep.'],
        [2,'Look for the hall.'],[2.075,'Follow the line back to the Sphinx.'],
        [2.661,'Search the lawn beneath it.'],[2.729,'Look a second time.'],
        [2.874,'Shake off the suspicion aloud.'],[3.854,'Stiffen at the certainty of loss.'])
      t.path([dusk,'listen',2.272],[flight,'listen',-2.139],[shiver,'brace'],[go,'walk'],
        [house,-.769,-2.91,'listen',-2.213],[stone,'listen',2.903],[lawn,'listen'],[again,'reach'],[no,'talk'],
        [shock,'brace',2.96])
      const glow=ball(s.live,lit(0xffde86,4),1.617,1.617,1.617,29,-2,-76)
      const {bird,wings}=fly(s,'owl',-1.881,-2.003)
      r.frame(p=>{
        glow.position.y=-2+18*ease(p,moon,house)
        const f=ramp(p,flight,go)
        bird.visible=f>0&&f<1
        bird.position.set(-7+15*f,2.06+.923*arc(p,flight,go),-2.56-.69*sin(f*PI))
        bird.rotation.y=half+.152*cos(f*PI)
        wings.forEach((wing,i)=>{wing.rotation.z=signs[i]*.71*sin(31*f)})
      })
      for(let i=0;i<3;i++)r.cast('eloi',[5+i,-7.84],.89,'walk',{variant:i+1})
        .path([dusk,'walk'],[still,6.43+i,-8.843,'idle',PI]).show(dusk,flight)
      t.hand('right',shiver,go,()=>t.at('armL',0,-.076,.071))
      t.hand('left',shiver,go,()=>t.at('armR',0,-.143,.053))
      t.look(p=>[.238*arc(p,lawn,3.477),.171*sin(22*p)*arc(p,no,3.519),0])
      break
    }
    case 'reprise':{
      const [seat,laugh,view,robes,water,pain,towers,grief,habit,work,need,under,look]=r.script(
        [1,'Limp back to the familiar seat.'],[1.184,'Laugh bitterly at the earlier confidence.'],
        [1.292,'Sweep the valley with his eyes.'],[1.461,'Bright robes move below.'],
        [1.544,'Bathers enter at the old rescue place.'],[1.612,'Break off with a stab of pain.'],
        [1.661,'Look from the bathers to the cupolas.'],[2,'Sink onto the bench in grief.'],
        [3,'Turn the heavy bar mechanically in his hands.'],[4,'Compare the two halves of the world.'],
        [4.367,'The hand with the bar stops.'],[4.611,'Look down into the shadows.'],
        [4.814,'Take one last long view.'])
      t.path([seat,-1.116,.789,'walk'],[laugh,-.673,.364,'listen',-1.534],[robes,'listen',2.437],
        [pain,'brace'],[towers,'listen',2.129],[grief,-.062,.062,'sitWeep',-1.138],
        [habit,'sit'],[work,'sit',-1.781],[look,'sit',-1.299])
      limp(r,t,seat,laugh)
      const shaft=bar(r,t)
      r.frame(p=>{shaft.rotateZ(1.487*ease(p,grief,habit)+1.157*arc(p,habit,need))})
      t.look(p=>[.332*arc(p,water,towers)+.212*arc(p,under,look),.549*arc(p,view,pain),0])
      for(const [i,x] of [4.12,6.821,5.742,7.24].entries()){
        const bather=r.cast('eloi',[x,-8.141+i*.238],2.89,'dance',{variant:i+5})
        bather.path([robes,'walk'],[water,x+.321,-11.289,'walk'],[1.832,x-.781,-16.873,'kneel'],
          [work,'listen',-.193])
      }
      break
    }
    case 'sleep':{
      const [rest,nod,wake,down,asleep,evening,stretch,go,match]=r.script(
        [5,'Settle into the warm seat.'],[5.498,'Nod over the bar.'],[5.667,'Catch himself dozing.'],
        [5.745,'Leave the bench and spread out on the grass.'],[5.924,'Close his eyes in the sunshine.'],
        [6,'Wake before sunset.'],[6.398,'Stretch both arms.'],[6.519,'Set off downhill with the bar.'],
        [6.802,'Test the loose matches in the other pocket.'])
      t.path([rest,'sit'],[wake,'sit'],[down,-.772,.439,'kneel',-.761],[asleep,-1.112,.77,'idle',1.143,.184,-half],
        [evening,'idle',1.143,-half],[6.233,-1.123,.696,'kneel',2.463],[stretch,'yearn'],
        [go,'walk'],[6.987,-1.786,-4.968,'walk'])
      t.expression('blink',p=>p>=asleep&&p<evening?1:arc(p,nod,wake))
      bend(t,p=>.347*arc(p,nod,wake),r)
      const shaft=bar(r,t)
      r.frame(p=>{
        if(p>=down&&p<stretch){shaft.position.set(-1.446,.068,.59);shaft.rotation.set(half,.391,0)}
      })
      t.hand('left',match,7,()=>t.at('waist',.176,.046,.144))
    }
  }
}
