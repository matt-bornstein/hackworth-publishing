import { Group, Vector3 } from 'three'
import { silver } from '../../furniture/finishes'
import { signs } from '../../furniture/workshop'
import { actorAt } from '../../world/acting'
import { ball, box, glass, group, lit, put } from '../../world/workshop'
import { A,C,L,M,N,arc,door,ease,mix,port,pulse,ramp,sea,type Log,type Sheet } from './log'
import { join,property,show,splash,track } from './rigging'
import { hatch, steamer } from './ships'
import { form,iron,zero } from './yard'

const {sin,PI}=Math

function round(r:Log,muzzle:number,hit:number,away:number,x:number,z:number,deck=false) {
  const shot=ball(r.s.live,0x394149,.104,.107,.169,0,0,0)
  shot.name=`Round ${hit}`
  const y=deck?.117:-.88
  show(r,shot,muzzle,away)
  track(r,shot,[muzzle,9,2.138,-27],[hit,x,y,z],[hit+.247*(away-hit),x+1.74,y+1.76,z-2],[away,x+8,-1.3,z-11])
  const smoke=ball(r.s.live,glass(0xe3e7db,.61),.914,.793,.759,0,0,0)
  show(r,smoke,muzzle,hit)
  r.frame(p=>{
    smoke.position.copy(r.item('The other ship').position).add(new Vector3(6.2,.436,2.619))
    smoke.scale.setScalar(.092+1.539*ease(p,muzzle,hit))
  })
  if(!deck)splash(r,[x,y,z],hit,away,2.17)
  else {
    const spark=r.s.lightAt(x,.37,z,0xffb866,0,5.61)
    r.frame(p=>spark.intensity=26*arc(p,hit,hit+.034))
  }
}

export const vengeance={
  silence(r) {
    const [,point,up,gun,question]=r.script(
      [1,'Keep watch on the captain after the history',[A,'listen',N],[N,'lower',port]],
      [1.353,'Nemo extends an arm towards the Avenger',[N,'point',port],[A,'shade',port]],
      [1.817,'Let the old wreck fade as the Nautilus rises',[A,'listenUp',port]],
      [1.93,'Turn sharply at the distant gun',[A,'brace',N],[N,'point',port]],
      [2,'Question him without receiving an answer',[A,'offer',N],[N,'lower',port]])
    const wreck=put(r.s.live,steamer(false,true),...zero)
    track(r,wreck,[point,0,.47,-14],[up,0,-.57,-14],[gun,0,-11.4,-18])
    r.reach(N,'right',p=>p>=point&&p<question?[.639,1.436,-1.469]:undefined)
  },
  flagless(r) {
    const [,sound,see,mast,squint,smoke,,fire,hit,,rain,signal]=r.script(
      [3,'Find Conseil and Ned already on the platform',[A,'walk'],[L,'shade',sea],[C,'listenUp',sea]],
      [5.346,'Ned identifies the sound as a gun',[L,'point',sea],[A,'listen',L,-.246,-.127]],
      [6.53,'See her bearing down under increasing steam',[A,'shade',sea]],
      [8.376,'Judge the lower masts and rig of a warship',[L,'scan',sea],[C,'lower',L]],
      [11.429,'Narrow the eyes to search for national colours',[L,'shade',sea,-.794,-2.391]],
      [13.542,'Both funnels emit black smoke; no flag shows',[L,'scan',sea],[C,'point',sea]],
      [14.547,'Ned proposes swimming for it',[L,'offer',A],[A,'lower',sea]],
      [15.521,'A white puff issues from the forward guns',[A,'point',sea]],
      [15.789,'The splash reaches the stern before the report',[A,'brace',sea],[C,'crouch',port],[L,'lower',sea]],
      [17.241,'Ned realises the unicorn is the target',[L,'warn',A],[A,'listen',L]],
      [20.671,'Duck under the ricochets and look for Nemo',[L,'brace',port],[C,'clutch',A],[A,'shade',sea]],
      [20.934,'Resolve to signal the ship',[L,'offer',A],[A,'lower',L]])
    const vessel=r.item('The other ship')
    track(r,vessel,[sound,-14,.413,-59,.311],[see,-7,.537,-49],[fire,2.8,.53,-32],[rain,3,.49,-24])
    const pennant=box(vessel,0x676f69,2.16,.087,.031,5.31,7.441,0)
    r.frame(p=>pennant.rotation.z=.096*sin(11*p))
    for(const k of signs)for(let i=0;i<5;i++){
      const soot=ball(vessel,glass(0x38363b,.482),.631,.61,.532,k*1.016,3.827,0)
      r.frame(p=>{
        const u=(.11*i+1.6*ramp(p,see,signal))%1
        soot.position.set(k-2.37*u,3.681+1.51*u,.25*u)
        soot.scale.setScalar((.44+.32*u)*ease(p,see,smoke))
      })
    }
    property(r,L,'scope',mast,14)
    r.frame(p=>r.part(L,'head').rotation.z+=.133*arc(p,squint,12))
    round(r,fire,hit,16.1,-2.81,-5.79)
    round(r,rain,rain+.092,signal,3.41,-7)
  },
  blackFlag(r) {
    const [,wave,hit,fall,,heart,wring,release,challenge,raise,bounce,order,,crew,again]=r.script(
      [21,'Ned produces a handkerchief',[L,'offer',sea,.413,-.918],[A,'listen',L],[C,'shade',sea],[N,'walk',L,-1.59,-.717],[M,'lower',N]],
      [21.203,'Begin to wave the white cloth',[L,'point',sea],[N,'strike',L,-.218,-.843]],
      [21.523,'Nemo strikes down the signalling arm',[N,'pull',L],[L,'brace',N]],
      [21.721,'The Canadian falls against the iron plates',[L,'sleep',1.471,1.387,-.811],[N,'lower',L]],
      [22.34,'Threaten him before turning on the ship',[N,'warn',L],[A,'brace',N]],
      [23.151,'Nemo catches his heart and goes pale',[N,'clutch',L],[C,'lower',L]],
      [23.507,'Bend over Ned and shake both shoulders',[N,'kneel',L,-.244,-.756],[L,'crouch',N,.292,-.752]],
      [23.586,'Release him and face the guns',[N,'brace',sea],[L,'kneel',N]],
      [23.792,'Challenge the nation he recognises',[N,'warn',sea,1.516,-1.18],[M,'point',sea]],
      [24.123,'Raise the same black flag as at the pole',[N,'pull',[2.67,-2.45],2.136,-2.314]],
      [24.431,'A glancing round bounces beside the captain',[A,'brace',N],[C,'crouch',port],[N,'lower',sea]],
      [24.849,'Dismiss the three passengers',[N,'point',port],[L,'lower',N]],
      [26.267,'Announce the intention to sink the pursuer',[A,'warn',N],[N,'lower',A,1.069,-.863]],
      [31.227,'Sailors gather round as the passengers obey',[M,'point',sea],[A,'lower',port,2.524,-1.556],[L,'walk',port],[C,'walk',port]],
      [31.764,'Another impact as Aronnax goes down',[N,'warn',sea],[L,'crouch',port,2.654,-1.834,-.84],[C,'crouch',port,2.134,-1.849,-.47]],
      [32.613,'Nemo refuses to sink her beside the Avenger',[N,'point',sea]])
    track(r,r.item('The other ship'),[21,4,.49,-25],[heart,2,.57,-22],[crew,-3,.47,-21])
    r.hide(A,31.621);r.hide(L,31.796);r.hide(C,31.912);r.hide(M,21,challenge)
    property(r,L,'scarf',21,fall)
    r.reach(L,'right',p=>p>=wave&&p<hit?[.259+.154*sin(47*p),1.92,-1.092]:undefined)
    join(r,N,L,[.147,1.529,-1.081],hit,hit+.091)
    for(const k of signs)r.reach(N,k<0?'right':'left',p=>p>=wring&&p<release?
      [.293,1.012+.047*sin(p*211),-.742+.187*k]:undefined)
    r.reach(N,'right',p=>p>=raise&&p<bounce?[2.642,1.387,-2.451]:undefined)
    round(r,raise,bounce,24.713,1.496,-2.86,true)
    round(r,order,25.133,25.722,4.426,-6.884)
    round(r,crew,again,32.135,-1.81,-3.44,true)
    r.frame(p=>{
      for(let i=1;i<=14;i++) {
        const g=r.item(`Sailor ${i}`)
        const k=i>7?1:-1,j=(i-1)%7
        g.visible=p>=crew-.272
        g.position.x=mix(-3.419+k*(5.063+j*1.012),1.01+k*(1.236+j*.817),ease(p,crew-.272,again))
      }
      r.part(N,'head').rotation.x+=.17*arc(p,heart,wring)
    })
  },
  judge(r) {
    const [,run,up,step,circle,plea,silence,point,grief]=r.script(
      [33,'Remain on the platform with the second',[N,'shade',sea],[M,'lower',N]],
      [33.517,'Accelerate out of gun range',[N,'point',sea],[M,'pull',port]],
      [34.463,'Aronnax ventures up the open stair',[A,'brace',N,.681,-1.58]],
      [34.649,'Pace along the rail without losing the ship',[N,'walk',sea]],
      [35.136,'Draw the pursuing vessel east around the circle',[N,'shade',sea,2.114,-2.476],[M,'point',sea]],
      [35.738,'Aronnax starts a last appeal',[A,'offer',N,1.221,-1.821]],
      [35.914,'Nemo cuts him short',[N,'hush',A]],
      [36.319,'Set the oppressor beyond his outstretched hand',[N,'point',sea],[A,'brace',N]],
      [36.547,'Count off the people lost and forbid another word',[N,'clutch',A],[M,'lower',sea]])
    r.hide(A,33,up)
    track(r,r.item('The other ship'),[33,-2,.417,-22],[run,-4,.537,-46],[step,1,.537,-43],
      [circle,13,.517,-38],[plea,18,.48,-36],[silence,12,.529,-31],[point,7,.526,-32],[grief,6,.528,-29])
  },
  decision(r) {
    const [,,ship,wait,moon,,stop]=r.script(
      [37,'Turn from the last view of the ship to the companions',[A,'shade',port],[L,'listen',A],[C,'lower',A]],
      [38.17,'Aronnax calls for flight himself',[A,'warn',L],[L,'offer',A]],
      [40.486,'Reject any share in the coming destruction',[A,'clutch',L],[C,'bow',A]],
      [41.566,'Ned asks them to wait for night',[L,'hush',A]],
      [42.331,'Assess whether moonlight will let them signal',[C,'shade',port],[A,'point',port]],
      [42.814,'See the quarry recede out of reach yet again',[L,'brace',port],[A,'lower',port]],
      [43.613,'Stop Ned from throwing himself overboard',[L,'pull',port,.497,-1.729],[A,'pull',L,-.259,-1.592],[C,'brace',L]])
    property(r,A,'paper',ship,wait)
    join(r,A,L,[.097,1.341,-1.655],stop,44,true)
    const vessel=put(r.s.live,steamer(),...zero)
    show(r,vessel,moon)
    track(r,vessel,[moon,-3,.81,-17],[42.712,2,1.327,-11],[42.943,4,.977,-29],[44,3,.927,-21])
  },
  thirdHour(r) {
    const [,flag,green,coal,fire,crew,rails,cages,leave,slow]=r.script(
      [44,'Aronnax returns to the silent watch',[A,'lower',N],[N,'shade',sea]],
      [44.217,'Stand near the black flag, eyes fixed on the pursuer',[N,'listen',sea,2.07,-1.991],[A,'shade',sea]],
      [45.513,'Distinguish the two running lights and white foremast lantern',[A,'point',sea]],
      [45.791,'Track sparks from the heated funnels',[A,'listenUp',sea]],
      [46.182,'The first daylight brings renewed fire',[A,'brace',sea]],
      [46.372,'The second and sailors come up for action',[M,'point',[12,-1]],[A,'listen',M]],
      [46.553,'Lower the iron rail around the deck',[M,'lower',port],[A,'lower',sea]],
      [46.626,'Sink both glazed cages flush into the hull',[M,'point',[-12,0]],[A,'shade',[-12,0]]],
      [46.791,'Aronnax descends while the last red light filters in',[A,'crouch',port,5.947,-1.864,-.614]],
      [47.371,'Let the warship close as the log slackens',[N,'lower',sea],[M,'listen',N]])
    r.hide(M,44,crew);r.hide(A,leave+.014)
    const vessel=r.item('The other ship')
    track(r,vessel,[44,4,.582,-29],[coal,2,.467,-23],[slow,1,.563,-19],[48,0,.396,-15])
    for(const k of [-1,0,1]){
      const lamp=ball(vessel,lit(k===0?0xffffde:k<0?0xef5347:0x52db8e),.097,.097,.097,k?2*k:4.29,k?1.4:5.19,1.27)
      show(r,lamp,green,fire)
      const glow=r.s.lightAt(0,0,0,k===0?0xffffde:k<0?0xef5347:0x52db8e,0,6)
      r.frame(()=>{lamp.getWorldPosition(glow.position);glow.intensity=lamp.visible?4.5:0})
    }
    for(let j=0;j<17;j++){
      const spark=ball(vessel,lit(0xff8d39),.026,.034,.029,0,0,0)
      show(r,spark,coal,rails)
      r.frame(p=>{
        const f=(ramp(p,coal,rails)*2.81+j*.134)%1
        spark.position.set((j%2?1:-1)-2*f,3.417+f*2.447,.41*sin(6*f+j))
      })
    }
    round(r,fire,46.341,46.501,1.247,-6)
    round(r,slow,47.773,47.94,6.41,-7)
    r.frame(p=>r.part(N,'head').rotation.y+=.08*arc(p,flag,cages))
  },
  closed(r) {
    const [,hands,go,slam,rush,catchAt,fill,quiet,accelerate,scream,impact,through]=r.script(
      [48,'Call the other two to the stair',[A,'offer',L],[C,'listen',A],[L,'lower',A]],
      [48.521,'Join hands before the attempt',[A,'offer',L,.419,-.627],[L,'offer',A,-.47,-.586],[C,'offer',A,-.092,-1.375]],
      [49.186,'Cross to the door by the central staircase',[A,'walk'],[L,'walk'],[C,'walk']],
      [49.432,'Slam the upper panel before they reach it',[L,'run',[3,-2],1.126,-.242],[A,'brace',L,1.739,-1.267],[C,'lower',L,.411,-.851]],
      [49.498,'Ned charges the blocked stair',[L,'pull',[3,-2],2.256,-.47]],
      [49.558,'Aronnax catches him at the first tread',[A,'pull',L,1.762,-.881],[L,'brace',A]],
      [49.687,'The tanks fill to bring the spur beneath the armour',[A,'lower',port],[C,'point',port],[L,'clutch',port]],
      [50.289,'Listen in horror as they retreat from the door',[A,'listen',port,.239,-1.123],[C,'bow',port,-.711,-.737],[L,'lower',port,1.122,-1.32]],
      [50.593,'Accelerate the ram below the waterline',[L,'brace',port],[C,'listenUp',port]],
      [50.677,'Aronnax cries out at the vibration',[A,'clutch',port]],
      [50.724,'The point strikes and the first plates shear away',[A,'brace',port],[L,'crouch',port]],
      [50.916,'Pass through the far side without losing speed',[A,'lower',port],[C,'brace',port]])
    join(r,A,L,[-.038,1.166,-.817],hands,go)
    r.reach(C,'right',p=>p>=hands&&p<go?[-.066,1.202,-.793]:undefined)
    join(r,A,L,[2.037,1.325,-.642],catchAt,fill,true)
    const panel=put(r.s.live,hatch(),3.236,3.067,-2.677)
    panel.name='Sealed upper panel'
    r.frame(p=>panel.rotation.x=1.492*(1-ease(p,go,slam)))
    const hull=r.item('Armoured warship'),plug=r.item('Ram plates')
    const spur=put(r.s.live,form('Steel ram',m=>{
      m.rod(iron,zero,[0,0,5.617],.012,.549)
      for(const k of signs)m.rod(silver,zero,[k*.391,.213,5.617],.023,.116)
    }),...zero)
    spur.name='Penetrating spur'
    track(r,hull,[fill,.678,1.43,-27],[accelerate,.081,2.95,-22],[impact,0,2.95,-15.4],[through,0,2.95,-15.4],[51,3,.971,-11,.242,.197])
    show(r,spur,quiet)
    track(r,spur,[quiet,0,1.55,1.51],[accelerate,0,1.55,-5.941],[scream,0,1.55,-10.62],
      [impact,0,1.55,-15.4+1.8*(.18+.82*Math.sqrt(.5))],[through,0,1.55,-20.197],[51,0,1.55,-31])
    r.frame(p=>{
      plug.position.z=-3.914*ease(p,impact,through)
      plug.rotation.x=.857*ease(p,impact,through)
      plug.visible=p<through
      for(const {pivot} of r.players.values())pivot.rotation.z+=.021*sin(178*p)*arc(p,rush,slam+1)+.193*arc(p,impact,through)
    })
    splash(r,[0,1.472,-14.034],impact,through,1.91)
  },
  sinking(r) {
    const [,window,shadow,rent,deck,climb,blast,fall,mast,gone]=r.script(
      [51,'Aronnax rushes to the saloon while Nemo waits',[A,'run'],[N,'lower',port]],
      [51.331,'Stand at the glass on either side of the opening',[A,'brace',port,-.437,-2.893],[N,'lower',port,.571,-2.846]],
      [51.501,'Bring the broken hull down with its shadow',[A,'point',port]],
      [51.712,'Show the flood through the open rent beneath the guns',[A,'clutch',port],[N,'listen',port]],
      [51.955,'Reveal the shadows crossing the bridge',[A,'lower',port]],
      [52.109,'The crew climbs the ratlines as water gains',[A,'brace',port]],
      [52.51,'A burst of trapped air tears away the deck',[A,'crouch',port]],
      [52.687,'The vessel drops more rapidly',[A,'lower',port]],
      [52.826,'Let the topmast trail through the light',[A,'shade',port]],
      [52.928,'Draw the last dark silhouette into the eddy',[A,'bow',port],[N,'lower',port]])
    const hull=r.item('Sinking warship')
    r.item('Ram plates').visible=false
    track(r,hull,[51,2,8,-17],[shadow,1,4.14,-14,-.163,.069],[rent,.031,2.94,-13.817,0,.071],
      [deck,0,1.09,-14],[climb,0,.37,-14,0,.034],[blast,.13,-.771,-14.137,0,.146],
      [fall,.71,-3.76,-14.74,0,.238],[mast,1.23,-6.78,-15.23,0,.286],[gone,2,-12.87,-16,0,.441])
    const fragments=group(r.s.live)
    fragments.name='Lifted deck'
    for(let j=-5;j<=5;j++)box(fragments,0x76462d,.376,.119,1.077,j*.41,0,.541*sin(7*j))
    track(r,fragments,[blast,0,.321,-14],[fall,0,3.287,-12.156,.51,.753],[gone,-4,-5,-10,1.52,1.891])
    show(r,fragments,blast,gone)
    splash(r,[0,.338,-13.4],blast,mast,3.27)
    const eddy=r.s.lightAt(0,2.637,-9,0x8bd9ff,0,11)
    r.frame(p=>{
      eddy.intensity=28*pulse(p,window,rent,fall,gone)+67*arc(p,blast,fall)
      for(let i=1;i<=6;i++){
        const g=r.item(`Sailor ${i}`)
        const k=i<=3?-1:1,j=(i-1)%3,ascend=ease(p,deck,blast)
        const x=k*4.291+(j-1)*.46
        g.position.copy(hull.localToWorld(new Vector3(x,.046+ascend*(2.24+j*.886),.981-.598*ascend)))
        g.rotation.set(0,PI,hull.rotation.z)
        g.scale.setScalar(.732)
        g.children[0].visible=false
        g.visible=p>=shadow&&p<gone
        if(g instanceof Group)actorAt(g)?.act(p<climb?'run':'pull',p,1,{steps:3*ascend,stroke:ascend,snap:true})
      }
    })
  },
  portrait(r) {
    r.script(
      [53,'Nemo stands fixed on the last eddy',[N,'lower',port]],
      [53.291,'Turn towards his private door',[N,'walk',door]],
      [53.389,'Push it open and enter',[N,'pull',door,1.336,.584]],
      [53.623,'Recognise the family portrait below the heroes',[N,'listenUp',port,.384,-.526]],
      [53.789,'Study the three faces without speaking',[N,'lower',port,.151,-1.836]],
      [53.863,'Reach towards them with both arms',[N,'yearn',port]],
      [53.948,'Sink to both knees and sob',[N,'kneel',port]])
    property(r,N,'scarf',53.948)
    for(const k of signs)r.reach(N,k<0?'right':'left',p=>p>=53.948?[.149-.071*k,1.099,-2.07]:undefined)
    r.frame(p=>r.part(N,'chest').rotation.x+=.134*sin(341*p)*arc(p,53.948,54))
  },
} satisfies Sheet
