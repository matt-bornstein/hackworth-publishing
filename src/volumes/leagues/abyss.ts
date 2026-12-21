import { PointLight, Vector3 } from 'three'
import { ivory } from '../../furniture/finishes'
import { ball, box, glass, group, lit, put } from '../../world/workshop'
import { wings } from './flight'
import { crab, ray } from './life'
import { A,C,L,M,N,arc,door,ease,port,pulse,ramp,sea,type Log,type Sheet } from './log'
import { specimen } from './navigation'
import { castOff, fog, hold, join, parcel, property, show, splash, track, weapon } from './rigging'
import { launch } from './ships'
import { bloom, outcrop } from './terrain'
import { form, oak, zero } from './yard'

const {PI,sin,cos}=Math

/** The inscription is a succession of chalk strokes on the basalt, not a
 * title card or a sign present before the captain reveals the city. */
function inscription(r:Log,start:number,end:number) {
  const glyphs:Record<string,number[][]>={
    A:[[0,0,1,3],[1,3,2,0],[.38,1,1.62,1]], T:[[0,3,2,3],[1,3,1,0]],
    L:[[0,3,0,0],[0,0,2,0]], N:[[0,0,0,3],[0,3,2,0],[2,0,2,3]],
    I:[[0,3,2,3],[1,3,1,0],[0,0,2,0]], S:[[2,3,0,3],[0,3,0,1.5],[0,1.5,2,1.5],[2,1.5,2,0],[2,0,0,0]],
  }
  const panel=group(r.s.live,-.81,.649,-2.551)
  panel.name='Chalk strokes'
  const strokes=Array.from('ATLANTIS').flatMap((letter,i)=>glyphs[letter].map(([x,y,u,v])=>{
    const width=(u-x)*.075,height=(v-y)*.089,length=Math.hypot(width,height)
    const start=new Vector3(i*.209+x*.075,y*.089,0)
    const stroke=group(panel,...start.toArray())
    stroke.rotation.z=Math.atan2(height,width)
    box(stroke,0xeff0d4,length,.012,.011,length/2,0,0)
    return {stroke,start,dx:width,dy:height}
  }))
  const progress=(p:number)=>strokes.length*ramp(p,start,end)
  const chalk=put(r.s.live,form('Chalk fragment',m=>m.rod(ivory,[0,0,-.047],[0,0,.094],.014,.01)),...zero)
  show(r,chalk,start-.17,end+.11);hold(r,chalk,N,start-.17,end+.11)
  r.frame(p=>strokes.forEach(({stroke},i)=>{
    stroke.visible=progress(p)>i
    stroke.scale.x=Math.max(.001,ramp(progress(p),i,i+1))
  }))
  r.reach(N,'right',p=>{
    if(p<start||p>=end)return
    const q=progress(p),i=Math.floor(q)
    const {start:origin,dx,dy}=strokes[i]
    return [panel.position.x+origin.x+dx*(q-i),panel.position.y+origin.y+dy*(q-i),panel.position.z+.094]
  })
  r.cue(N,(p,g,pose)=>{
    if(p<start||p>=end)return pose
    g.position.set(-.981+1.515*ramp(p,start,end),0,-2.04)
    g.rotation.y=PI
    return 'kneel'
  })
}

export const abyss={
  bankers(r) {
    r.script(
      [1,'Ned comes in looking downcast',[L,'walk',A,-1.831,.742],[A,'listen',L]],
      [2,'Stop for an explanation of the failed attempt',[L,'lower',A,-.579,-.319]],
      [5.579,'Aronnax mentions a visit to the bankers',[A,'offer',L]],
      [6,'Ned starts at the word',[L,'brace',A]],
      [7.378,'Show the extent of Nemo’s watery bank',[A,'measure',port]],
      [8.646,'Ned regrets missing the golden battlefield',[L,'clutch',A]],
      [9.444,'Mime losing a harpoon and getting another cast',[L,'strike',port]],
      [12.382,'Aronnax defers a decision until noon',[A,'lower',L],[L,'listen',A]])
    property(r,L,'notebook',7,9)
  },
  westward(r) {
    const [,rise,despair,sun,down,chart,anger]=r.script(
      [13,'Check the compass pointing away from Europe',[A,'lower',port],[L,'walk',sea]],
      [14.327,'Rush out to the already waiting Canadian',[A,'walk',sea],[L,'shade',sea,-1.41,-1.813]],
      [14.887,'Try to pierce the fog for the lost coast',[A,'shade',sea,.381,-1.411],[L,'warn',sea]],
      [15.279,'The second seizes a break in the cloud for his sight',[M,'scan',sea]],
      [15.727,'Duck below as the waves rise',[M,'lower',port],[A,'brace',port]],
      [16.234,'Compare the new position with the nearest coast',[A,'study',L],[L,'listen',A]],
      [16.808,'Break the news; Ned throws both hands up',[L,'yearn',A],[A,'lower',L]],
      [17.628,'The professor relaxes as the burden lifts',[A,'bow',port]])
    r.hide(M,13,sun-.18);r.hide(M,down+.18)
    fog(r,[0,.81,-9],despair,sun)
    const map=parcel(r,'pages')
    show(r,map,chart,anger);hold(r,map,A,chart,anger)
    splash(r,[1,-.892,-5.49],rise,down,1.24)
  },
  midnight(r) {
    r.script(
      [18,'Look up at an unexpected visitor in the night',[A,'listen',N],[N,'bow',A]],
      [19.413,'Nemo offers an expedition',[N,'offer',A],[A,'listenUp',N]],
      [21.745,'Indicate the darkness outside the cabin',[N,'point',port],[A,'lower',port]],
      [23.524,'Trace a long walk and the height of a mountain',[N,'measure',A],[A,'listen',N]],
      [24.696,'Aronnax steps forward all the more eager',[A,'offer',N,.371,-.648]],
      [25.254,'The captain leads back to the robing room',[N,'point',door,1.093,.471]])
  },
  noLight(r) {
    r.script(
      [26,'Count only two sets of equipment ready',[A,'count',[3,-3]],[N,'lower',[-3,-3]]],
      [27.233,'Settle the full air reservoirs on their backs',[A,'clutch',N],[N,'clutch',A]],
      [27.774,'Point to the unclaimed lanterns',[A,'point',[3,-3]],[N,'listen',A]],
      [28.37,'Refuse the lamps and turn away from the rack',[N,'lower',door],[A,'brace',N]])
    const lamp=ball(r.s.live,glass(0x72acb4,.56),.124,.17,.13,2.327,1.366,-2.891)
    r.frame(p=>lamp.rotation.z=.14*arc(p,27.5,28.27))
  },
  rain(r) {
    const [,staff,land,glow,rain,slip,lost,red,guide]=r.script(
      [29,'Nemo disappears into his copper helmet',[N,'clutch',A],[A,'lower',N]],
      [29.257,'Take the iron-tipped staff',[A,'pull',N]],
      [29.402,'Begin the Atlantic walk without lamps',[N,'walk'],[A,'walk']],
      [29.612,'Point to a red glow beyond the mountain',[N,'point',[-7,-31],.277,-.39],[A,'shade',sea,-.624,-.781]],
      [30.258,'Turn up at the absurd fear of getting wet in rain',[A,'listenUp',port],[N,'walk']],
      [31.626,'Slip in the weed and plant the staff for support',[A,'brace',port,-.52,.374,0,.156,.176],[N,'lower',A,.951,1.073]],
      [31.867,'Look back to the fading lantern',[A,'shade',sea]],
      [32.125,'Resume by the increasing light alone',[N,'walk'],[A,'walk']],
      [34.751,'Follow the tall black outline across the horizon',[N,'lower',0,.371,3.14],[A,'listen',N,-.392,2.37]])
    const cane=weapon(r,'staff')
    show(r,cane,staff);hold(r,cane,A,staff)
    r.reach(A,'right',p=>p>=slip&&p<lost?[-.213,.714,.112]:undefined)
    const fire=r.s.lightAt(-3,2,-5,0xff5a31,0,16)
    r.frame(p=>fire.intensity=4*ease(p,land,glow)+31*ease(p,red,guide))
    for(let i=0;i<17;i++){
      const drop=ball(r.s.live,glass(0xb7fafa,.539),.466,.015,.121,4*sin(i),5.911,-2.1+3*cos(4*i))
      show(r,drop,rain,31)
      r.frame(p=>drop.scale.setScalar(.27+(3.63*ramp(p,rain,31)+.236*i)%1))
    }
  },
  basalt(r) {
    const [,step,snap,fall,leap,land,bridge,antennas]=r.script(
      [35,'Nemo takes the narrow approach below the dead trees',[N,'walk'],[A,'walk']],
      [36.419,'High-step across a petrified trunk',[A,'jump',0,.63,-.534,.186],[N,'lower',0,-.651,.327]],
      [36.529,'Break a strand of bindweed and flush the fish',[A,'pull',0,.423,.273],[N,'walk']],
      [36.788,'Leap aside as the loosened rock bounds away',[A,'brace',[-2,2]],[N,'lower',A,-.581,1.347]],
      [37.522,'Gather over the staff and jump a cleft',[A,'jump',0,.418,.971,.382]],
      [37.647,'Land safely beyond the lip',[A,'brace',0,.426,1.735]],
      [37.816,'Balance on the unsteady log over the gulf',[A,'walk',0],[N,'walk']],
      [39.493,'Stop before the closing claws and antennae',[A,'brace',0,.489,2.814],[N,'point',0,-.764,3.442]])
    hold(r,weapon(r,'staff'),A)
    const fallen=put(r.s.live,form('Fossil trunk',m=>m.rod(oak,[-1.37,0,0],[1.37,0,0],.161)),0,.069,-.183)
    const rock=put(r.s.live,outcrop('basalt'),...zero);rock.scale.setScalar(.672)
    track(r,rock,[fall,-.974,.46,.741],[37,-2.314,.83,1.63],[leap,-3.741,.11,2.23])
    const snag=put(r.s.live,form('Broken sea bindweed',m=>m.rod(oak,[-1.3,1.11,0],[1.371,.91,0],.013)),0,0,.621)
    show(r,snag,step,snap)
    specimen(r,'angel',snap,fall,37,1.324,-.147,.276)
    const monster=put(r.s.live,form('Cliff crab',m=>crab(m)),.517,.074,4.03,PI)
    monster.scale.setScalar(1.621)
    r.frame(p=>{
      fallen.rotation.z=.142*arc(p,step,snap)
      monster.rotation.y=PI+.48*arc(p,antennas,40)
      r.pivot(A).rotation.z+=.18*sin(14*p)*arc(p,bridge,antennas)
    })
    r.reach(A,'left',p=>p>=land&&p<bridge?[.157,1.146,1.927]:undefined)
  },
  crater(r) {
    const [,arm,higher,top,,volcano,rain,flow]=r.script(
      [40,'Recognise man-made ruins among the stones',[A,'point',sea],[N,'listen',A]],
      [41.425,'Seize the captain’s arm to stop him',[A,'pull',N,-.421,-.646],[N,'lower',A,.413,-.673]],
      [41.767,'Nemo shakes his head and points still higher',[N,'point',[-7,-31]],[A,'shade',sea]],
      [43.48,'Reach the summit behind Nemo',[A,'lower',sea,-.429,-1.926],[N,'listenUp',sea,.419,-2.486]],
      [44.213,'Look down the slope just climbed',[A,'lower',[1,3]]],
      [44.864,'Turn to see a volcano on the opposite face',[A,'shade',[-7,-31]],[N,'point',[-7,-31]]],
      [45.183,'Watch a rain of scoria over the incandescent fall',[A,'listenUp',sea]],
      [46.584,'Follow the current of vapour to the foot of the cone',[A,'lower',sea]])
    join(r,A,N,[.017,1.218,-.631],arm,higher,true)
    r.frame(p=>r.part(N,'head').rotation.y+=.31*sin(26*p)*arc(p,higher,42.451))
    for(let j=0;j<17;j++){
      const lava=ball(r.s.live,lit(j%2?0xffce62:0xff6521),.229,.671,.262,0,0,0)
      show(r,lava,volcano)
      r.frame(p=>{
        const f=(2.31*ramp(p,rain,flow)+j*.217)%1
        lava.position.set(-7.61+2.971*sin(j)+f*5,10.61-10.281*f,-29+5*f)
      })
    }
    const cast=r.s.lightAt(-1.79,3,-5,0xff8124,0,17)
    r.frame(p=>cast.intensity=31*ease(p,top,volcano)+6*arc(p,rain,flow))
  },
  atlantis(r) {
    const [,,hush,pick,write,read,touch,lean,moon,rise,back]=r.script(
      [47,'Walk between the fallen columns and ruined roofs',[A,'listenUp',port],[N,'point',port]],
      [47.626,'Follow the line of the vanished quay',[A,'point',[4,-7]]],
      [48.421,'Nemo silences a question through the helmet',[N,'hush',A],[A,'offer',N]],
      [48.638,'Pick up chalk and approach the basalt',[N,'scoop',port,-.913,-1.641],[A,'lower',N,.917,-1.04]],
      [48.854,'Trace the name by hand on the black rock',[N,'kneel',port,-.981,-2.04]],
      [49,'Reveal the finished inscription',[N,'kneel',port,.531,-2.036],[A,'brace',port]],
      [51.34,'Feel the stone of the ancient city',[A,'kneel',port,-.39,-2.044],[N,'lower',port,1.163,-1.853]],
      [52.143,'Nemo leans motionless on a mossy block',[N,'lower',port,1.61,-1.971]],
      [52.789,'A pale moonbeam briefly overtakes the glow',[A,'listenUp',port]],
      [52.935,'Nemo rises and beckons the professor after him',[N,'offer',A],[A,'lower',N]],
      [53.195,'Descend rapidly towards the ship’s lantern',[N,'walk'],[A,'walk']],
      [53.882,'Let the first daylight guide them home',[N,'lower',0,1.373,2.397],[A,'shade',0,-.214,1.783]])
    inscription(r,write,read)
    const beam=r.s.lightAt(.82,6,-1,0xa5d7ff,0,18)
    r.frame(p=>beam.intensity=41*arc(p,moon,rise))
    r.reach(A,'left',p=>p>=touch&&p<lean?[-.579,.756,-2.558]:undefined)
    r.reach(N,'right',p=>p>=hush&&p<pick?[-.479,1.528,-.736]:undefined)
    const stone=put(r.s.live,outcrop('basalt'),1.856,0,-2.645)
    stone.scale.set(.67,1.176,.73);r.block(stone,1.017,.923)
    const lamp=ball(r.s.live,lit(0xb0efff),.287,.287,.287,1,2.9,16)
    show(r,lamp,back)
  },
  mud(r) {
    const [,rayAt,blade,rock,wall]=r.script(
      [1,'Read course and depth after the late awakening',[A,'study',port],[C,'lower',port]],
      [2.192,'A powerful ray shoots upwards',[A,'point',port],[C,'listenUp',port]],
      [3.287,'Conseil traces a sword-like jaw',[C,'point',port],[A,'shade',port,-.739,-2.241]],
      [4.181,'Look down as mud gives way to basalt',[A,'lower',port],[C,'lower',port,.461,-2.461]],
      [4.564,'A wall cuts off the southerly horizon',[A,'brace',port],[C,'point',port]])
    const rayG=put(r.s.live,form('Leaping giant ray',ray),...zero)
    rayG.scale.setScalar(3.49)
    track(r,rayG,[1,-6,.45,-9],[rayAt,-.22,1.65,-6.1,0,.31],[2.71,4.76,5.26,-8,0,.521])
    specimen(r,'bonito',blade-.21,blade,4,1.61,-5.71,1.67)
    const ridge=put(r.s.live,outcrop('basalt'),...zero)
    ridge.scale.set(21,24,6)
    track(r,ridge,[rock,0,-23,-27],[wall,0,-3,-14])
  },
  harbour(r) {
    const [,,,voice,,glow,light,,channel,stores]=r.script(
      [5,'Press against the pane as it shuts before the cliff',[A,'lower',port]],
      [5.384,'Rest while the vessel finds its way inside',[A,'bow',port]],
      [5.783,'Climb into darkness in the morning',[A,'shade',sea]],
      [6.832,'Turn towards a voice close by',[A,'listen',N],[N,'talk',A]],
      [10,'Question how the vessel can float underground',[A,'measure',N]],
      [14.181,'Find the faint circle high overhead',[A,'listenUp',sea]],
      [14.237,'Light the lantern and shield dazzled eyes',[A,'shade',sea],[N,'point',sea]],
      [14.816,'Look round the walls of the circular lake',[N,'measure',sea],[A,'lower',sea]],
      [16.374,'Nemo traces the route under the outer wall',[N,'lower',port],[A,'listen',N]],
      [22.536,'Count the chain from coal to electrical power',[N,'count',A],[A,'study',N]],
      [24.362,'Show how the suited miners use picks under water',[N,'strike',sea]],
      [26.681,'Allow a single day to walk round the lagoon',[N,'offer',A],[A,'bow',N]])
    r.hide(N,5,voice)
    const lamp=r.s.lightAt(0,5,-8,0x83edef,0,34)
    r.frame(p=>lamp.intensity=8*ease(p,glow,light)+212*ease(p,light,14.31))
    const lump=parcel(r,'stone')
    lump.position.set(-.718,.069,-1.027)
    show(r,lump,channel,24.308);hold(r,lump,N,stores,24.308)
  },
  caldera(r) {
    const [,,start,spark,slip,point,waves]=r.script(
      [27,'The professor leads them out without naming the place',[A,'offer',C],[L,'shade',sea],[C,'listenUp',port]],
      [28.47,'Conseil greets solid ground while Ned looks for an exit',[C,'lower',port],[L,'listenUp',sea]],
      [30.102,'Set out round the lake’s sandy edge',[A,'walk'],[C,'walk'],[L,'walk']],
      [30.527,'Kick mica dust into the lamp beam',[A,'lower',port,1.268,.168],[L,'walk',0,.143,.51],[C,'walk',0,-1.04,-.13]],
      [30.876,'Slip on the glassy feldspar',[L,'brace',0,.222,1.476],[C,'brace',0,-.98,1.029],[A,'brace',C]],
      [31.473,'Indicate the volcanic origin of the chamber',[A,'point',port],[C,'listen',A]],
      [34.311,'Show the Atlantic rushing into the old furnace',[A,'measure',sea],[L,'lower',sea]],
      [35.721,'Ned points out the one flaw in that entrance',[L,'point',sea],[C,'offer',L]])
    for(let i=0;i<22;i++){
      const fleck=ball(r.s.live,lit(0xffc788),.012,.016,.021,cos(i),0,.341*sin(i))
      show(r,fleck,spark,slip)
      r.frame(p=>fleck.position.y=(.23+.063*(i%4))*arc(p,spark,slip))
    }
    r.frame(p=>r.part(C,'head').rotation.y+=.16*arc(p,start,point)-.23*arc(p,point,waves))
  },
  honey(r) {
    const [,crawl,flower,hive,look,fire,smoke,harvest]=r.script(
      [37,'Set out up the narrowing rock steps',[L,'walk'],[A,'walk'],[C,'walk']],
      [37.121,'Crawl on knees over the last broken masses',[L,'kneel',0,-.783,.46],[A,'kneel',0,.479,.39],[C,'kneel',0,1.37,1.129]],
      [37.934,'Aronnax bends to smell a violet',[A,'examine',port],[C,'lower',A]],
      [39.651,'Ned spots a hive in a dragon tree',[L,'point',[1.82,-2.56],1.062,-1.079],[A,'listen',L]],
      [42.117,'Come close enough to see the bees',[A,'lower',[1.8,-2.47],.736,-1.816],[L,'kneel',[1.81,-2.616],1.661,-1.731]],
      [42.597,'Strike a spark in a bed of sulphurous leaves',[L,'strike',[1.82,-2.5]]],
      [42.711,'Send smoke up the trunk',[L,'lower',[1.81,-2.65],1.557,-2.166],[C,'shade',L]],
      [42.874,'Collect the honey in the haversack',[L,'pull',[1.8,-2.65]]],
      [43.391,'Mime kneading honey into breadfruit paste',[L,'count',A],[C,'offer',L]],
      [45.38,'Aronnax calls the party on',[A,'point',door]])
    const violet=put(r.s.live,bloom('star'),...zero)
    violet.position.set(.483,.01,-.171)
    violet.scale.setScalar(.26);show(r,violet,crawl,hive);hold(r,violet,A,flower,hive)
    const cloud=ball(r.s.live,glass(0xdae1dd,.512),.373,.651,.211,1.728,.69,-2.47)
    show(r,cloud,fire,harvest)
    r.frame(p=>cloud.position.y=.416+1.511*ease(p,fire,harvest))
    const comb=parcel(r,'bar')
    track(r,comb,[look,1.75,1.423,-2.627],[smoke,1.75,1.545,-2.584])
    show(r,comb,look,43.55);hold(r,comb,L,harvest,43.55)
    r.reach(L,'right',p=>p>=smoke&&p<harvest?[1.767,1.564,-2.457]:undefined)
  },
  miners(r) {
    const [,crew,birds,throwAt,hit,bag,shore,fennel,load,depart]=r.script(
      [46,'Follow the lantern across the still lake',[A,'shade',sea],[C,'point',sea],[L,'listenUp',sea]],
      [46.117,'Track silhouetted workers at the stores',[A,'point',[6,7]]],
      [46.268,'Ned follows the running bustards',[L,'shade',[3,-3]]],
      [46.379,'Replace the missing gun with a thrown stone',[L,'strike',[2,-3]]],
      [46.422,'Check one bird in its flight',[C,'point',[2,-3]],[L,'run']],
      [46.486,'Recover it at risk of a fall and bag it',[L,'kneel',port,1.536,-1.683]],
      [46.73,'Regain the inner beach',[C,'walk'],[A,'lower',port]],
      [46.822,'Conseil gathers sea fennel among shellfish',[C,'scoop',port,.339,-.769]],
      [46.904,'The last reserve of sodium comes aboard',[A,'point',sea],[L,'lower',sea]],
      [46.969,'Pass clear of the cavern and all land',[A,'shade',sea],[C,'listen',A]])
    const bustard=wings(r,'bustard',throwAt,hit,2)
    show(r,bustard,birds,shore)
    track(r,bustard,[birds,-3,.023,-3,1.45],[throwAt,.081,.094,-2.842,1.419],[hit,1.72,1.157,-2.48,.834],
      [bag,1.829,.21,-2.216,0,1.472])
    hold(r,bustard,L,bag,shore)
    const stone=parcel(r,'stone')
    show(r,stone,throwAt,bag);castOff(r,stone,throwAt,hit,[.87,1.473,-.95],[1.72,1.61,-2.48])
    const herb=put(r.s.live,bloom('tuft'),...zero)
    herb.scale.setScalar(.34);show(r,herb,fennel,depart);hold(r,herb,C,fennel,depart)
    const boxG=parcel(r,'bundle')
    track(r,boxG,[crew,6.62,1.12,6.91],[load,1.72,.371,-3.77],[depart,1.72,.741,-17])
    show(r,boxG,crew,depart)
  },
  weed(r) {
    const [,mat,avoid,swirl,centre,,leave]=r.script(
      [1,'Show the two warm branches of the Gulf Stream',[A,'measure',sea],[L,'shade',sea],[C,'listen',A]],
      [1.47,'See the floating berries form a meadow',[C,'point',sea],[A,'lower',sea]],
      [1.574,'Turn the screw clear of the dense weed',[L,'lower',port]],
      [1.761,'Swirl fragments in a demonstration bowl',[A,'count',C]],
      [1.867,'Watch the floating scraps gather at the centre',[C,'lower',A]],
      [2.424,'Pick out timbers heavy with barnacles',[L,'point',sea],[A,'shade',sea]],
      [4.177,'The last weed drifts astern, leaving no refuge',[A,'shade',sea],[L,'clutch',A]],
      [4.743,'Consider a pledge of silence in exchange for freedom',[A,'hush',L],[C,'bow',A]])
    const weed=r.item('Sargassum mat')
    r.frame(p=>weed.position.x=-51*ease(p,leave,4.529))
    for(let j=0;j<9;j++){
      const cork=ball(r.s.live,0xd4a67b,.081,.066,.087,0,-.86,-8)
      r.frame(p=>{
        const a=j*2.31+8*ramp(p,swirl,centre),d=2.32-2.119*ease(p,swirl,centre)
        cork.visible=p>=mat&&p<2.13
        cork.position.set(d*sin(a),-.833+.144*arc(p,mat,avoid),-7+d*cos(a))
      })
    }
  },
  margins(r) {
    const [,notes,organ,boats,dive,sound,tilt]=r.script(
      [5,'Consult the open books in Nemo’s absence',[A,'read']],
      [5.162,'Follow the contradictory marginalia with one finger',[A,'read']],
      [5.278,'Turn towards a distant night chord',[A,'sit',1.127]],
      [5.473,'Notice pursuing whalers taking them for a whale',[A,'sit',1.874]],
      [5.557,'Lose the chase in a dive',[A,'sit',1.973]],
      [5.639,'Look up for the new sounding',[A,'sit',1.923]],
      [5.924,'Brace the book as the planes tilt to forty-five degrees',[A,'read']])
    r.reach(A,'right',p=>p>=notes&&p<organ?[-.636,.92,-.469-.174*ease(p,notes,organ)]:undefined)
    const boat=put(r.s.live,launch(),...zero)
    show(r,boat,boats,sound)
    track(r,boat,[boats,-6,2.41,-6],[dive,2,2.179,-6],[sound,6,8,-8])
    r.cue(A,(p,g,pose)=>{g.rotation.z+=.176*ease(p,tilt,6);return pose})
  },
  camera(r) {
    const [,bend,,ask,fetch,place,flash,,holdAt,fall,up,air,drop]=r.script(
      [6,'Watch the peaks rise past the glass at depth',[A,'shade',port],[N,'lower',port]],
      [6.496,'Feel the fittings strain under extreme pressure',[A,'pull',port],[N,'brace',port]],
      [7.718,'Ask how to preserve this view',[A,'offer',N]],
      [10.511,'Nemo proposes a photograph',[N,'measure',port]],
      [11.153,'Bring the camera to the panel',[N,'walk',port],[A,'point',port]],
      [11.779,'Steady the objective under the full electric light',[N,'pull',[1.337,-2.4],1.381,-1.513]],
      [11.929,'Expose a single negative',[A,'shade',port]],
      [12.454,'The captain orders an immediate ascent',[N,'point',door],[A,'listen',N]],
      [14,'Warn Aronnax to take hold',[N,'warn',A]],
      [15.176,'Pitch him forward onto the carpet',[A,'prone',port,.17,.349],[N,'brace',port]],
      [15.437,'Ship the screw and shoot up past the rock wall',[N,'point',port]],
      [15.774,'Break the surface in free flight',[N,'jump',port,.673,-1.063,.186]],
      [15.928,'Fall back into a mountain of spray',[N,'brace',port],[A,'kneel',N]])
    const camera=r.item('Nautilus · Wet plate camera')
    show(r,camera,fetch);r.block(camera,.92,.961)
    track(r,camera,[fetch,3.93,0,1.48],[place,1.337,0,-2.421])
    const light=r.s.scene.getObjectByName('Magnesium exposure') as PointLight
    const flare=r.item('Shutter flash')
    const peak=put(r.s.live,outcrop('basalt'),...zero)
    peak.scale.set(8,8,3.5)
    track(r,peak,[6,-2,-9,-8],[bend,0,-4,-8],[up,0,-4,-8],[air,0,-18,-8])
    r.frame(p=>{
      const f=arc(p,flash-.026,flash+.027)
      light.intensity=17*pulse(p,fetch,place,12,holdAt)+61*f
      flare.visible=f>0;flare.scale.setScalar(1.62*f)
      r.part(N,'head').rotation.y+=.26*arc(p,ask,fetch)-.159*arc(p,holdAt,fall)
    })
    const plate=box(r.s.live,0x454143,.282,.247,.009,1.32,1.514,-2.19)
    show(r,plate,flash);hold(r,plate,N,12,holdAt)
    splash(r,[0,.241,-6],air,drop+.071,3.1)
  },
} satisfies Sheet
