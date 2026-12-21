import { Vector3 } from 'three'
import { chair } from '../../furniture'
import { boat } from '../../vehicles'
import { actor, coupe, ivory, linen, navy } from '../acting'
import { print } from '../interiors/studio'
import { ball, box, column, metal, put, rod } from '../workshop'
import { trot } from './animals'
import { oars } from './chassis'
import { floor, turn } from './dance'
import { expression, fold, hold, prop } from './props'
import { D, G, N, T, PI, arch, half, sin, type Direction } from './score'
import { board, chassis } from './travel'

const reporter:Direction=r=>{
  const press='The reporter', foot='A footman'
  const [arrival,ask,reply,pressOn,stall,reveal,leave,rumour]=r.script(
    [3337,'The young reporter bounds up the drive.'],
    [3337.711,'Offer a blank sheet expectantly.'],
    [3340,'Gatsby inspects it and hands the question back.'],
    [3342,'Prompt him again, pencil poised.'],
    [3344,'Search the notes in vain for a reason.'],
    [3344.692,'Admit to an excursion on a day off.'],
    [3349,'The footman comes down to see him off.'],
    [3349.676,'The reporter looks back at the house, then toward the Sound.'])
  r.move(press,[arrival,'run',[-1.147,1.279]],[ask,'idle',[-.715,-1.656],G],
    [reply,'listen'],[pressOn,'reach'],[stall,'idle',undefined,G,0,.18],
    [reveal,'listen'],[leave,'walk'],[rumour,'idle',[.283,3.247],G],[3349.963,'idle',undefined,half])
  r.move(G,[arrival,'idle',[.384,-2.785],press,.12],[ask,'listen',[.367,-1.91],press,0],
    [reply,'listen',undefined,press,0,.073],[stall,'idle',undefined,press,0,-.053],[leave,'walk'],
    [3349.312,'idle',[.433,-3.811],press,.36])
  r.move(foot,[arrival,'idle',[-4.111,1.017],press],[reveal,'walk'],[leave,'idle',[-1.679,-1.611],press],
    [rumour,'walk'],[3349.97,'idle',[-.771,3.39],press])
  r.reach(press,'right',ask,stall,[-.266,1.206,-1.783])
  const pencil=rod(r.s.live,0x924532,.005,[0,-.062,0],[0,.087,0])
  hold(r,pencil,press,pressOn,leave,'leftHand')
  r.reach(press,'left',pressOn,leave,()=>r.local(press,.041,1.127,.317))
  r.say([ask,press],[reply,G],[pressOn,press],[stall],[3344.411,press],[leave])
}

const cody:Direction=r=>{
  const boy='James Gatz', sailor='Gatsby in yachting clothes', dan='Dan Cody', ella='Ella Kaye'
  const [beach,anchor,borrow,row,warn,name,fish,sleep,college,returning,rest,ask,boardShip,sail,serve,guard,arrive,
    loss,portrait,legacy,deny,tell]=r.script(
    [3360,'James loafs at the water’s edge.'],
    [3360.248,'Follow the yacht as it drops anchor over the flat.'],
    [3360.67,'Borrow a skiff and step down onto the thwart.'],
    [3360.802,'Pull the oars hard toward the yacht.'],
    [3360.911,'Point out the direction of the dangerous wind.'],
    [3370,'Test the new name under the older man’s gaze.'],
    [3380,'Return in memory to the diggers; work a clam rake on the beach.'],
    [3389,'Lie down and imagine another life.'],
    [3400,'Exchange the rake for a janitor’s broom.'],
    [3400.669,'Abandon it and go back to the lake.'],
    [3420,'Rest on the oars at Cody’s rail; mark the change into the young yachtsman.'],
    [3420.394,'Answer Cody’s questions with a quick smile.'],
    [3420.59,'Step onto the deck with the new kit.'],
    [3420.842,'Lift the anchor and sail away together.'],
    [3430,'Bring a drink forward, then relieve the captain.'],
    [3430.189,'Take the glass back and steady Cody.'],
    [3430.73,'Ella Kaye boards in Boston.'],
    [3430.919,'The captain sinks back and is lost from the deck.'],
    [3440,'The young sailor puts the bottle away.'],
    [3448,'Hold out a legacy that never comes into his hands.'],
    [3448.29,'Ella closes her fingers over the paper and turns away.'],
    [3457,'Nick comes into the recollection to listen.'])
  const yacht=r.object('Tuolomee')
  r.path(yacht,[beach,-10.09,-22.3],[anchor,-5.063,-17.327],[sail,-5.063,-17.327],
    [serve,-10.56,-20.179],[guard,-14.039,-22.22],[arrive,-5.493,-17.994])
  const iron=prop(r,'Folding anchor')
  rod(iron,metal(),.036,[0,.386,0],[0,-.42,0])
  for(const k of [-1,1])rod(iron,metal(),.042,[0,-.417,0],[k*.338,-.218,0])
  yacht.add(iron)
  r.frame(p=>{iron.position.set(1.181,1.172-2.33*r.ease(p,anchor,3360.4)*(1-r.ease(p,boardShip,sail)),6.175)})
  const skiff=prop(r,'The borrowed skiff',-.617,-.437,-5.187)
  put(skiff,boat('rowboat'),0,0,0)
  const blades=oars(skiff)
  r.path(skiff,[beach,-.671,-5.364,-.421,-2.931],[row,-.779,-5.69],
    [warn,-4.169,-14.375,-.427,-2.947],[boardShip,-4.169,-14.375,-.423,-2.947])
  const cycle=(p:number)=>r.progress(p,row,warn)*8*PI
  r.before(p=>{
    blades.forEach((blade,i)=>{
      const k=i?1:-1
      blade.position.set(.624*k,.337,-.027)
      blade.rotation.set(.213+.147*sin(cycle(p)),-k*(half+.39*sin(cycle(p))),0,'YXZ')
    })
  })
  actor(r.s,'gatsby',0,0,0,'sit',{name:sailor,color:'#263c60'})
  actor(r.s,'lady',1.589,-4.093,.12,'idle',{name:ella,color:'#783844',y:1.421,parent:yacht})
  actor(r.s,'nick',-1.319,-1.477,1.628,'idle',{color:linen})
  r.move(boy,[beach,'walk',[-.31,-2.31]],[anchor,'idle',[-.417,-2.641],[-6,-18]],
    [borrow,'walk'],[3360.753,'jump',[-.665,-3.784],PI,.163],[row,'sit',[-.731,-5.383],.17,-.566],
    [warn,'sit',undefined,.164,-.566,-.173],[name,'sit',undefined,.11,-.566],
    [fish,'kneel',[-3.921,-1.694],[0,-3],0],[3380.337,'pull'],[sleep,'idle',[-4.69,1.227],-.477,.157,-half],
    [college,'idle',[-3.693,.958],.64,0],[3400.475,'pull'],[returning,'walk'],
    [3400.868,'idle',[-.377,-2.511],[-5,-17]],[3408,'sit',[-4.158,-14.671],.21,-.558])
  r.hide(boy,rest)
  r.move(sailor,[rest,'sit',[-4.16,-14.66],.211,-.558],[ask,'sit'],[boardShip,'walk',[-4.418,-15.349]],
    [sail,'walk',[-4.972,-15.62],dan,.913],[serve,'reach'],[guard,'listen'],[arrive,'idle'],[loss,'brace'],
    [portrait,'idle'],[legacy,'reach'],[deny,'idle'],[tell,'listen',[-.396,-1.869],N,0])
  r.show(sailor,rest)
  for(const id of [boy,sailor]) {
    r.cue(id,(p,g,pose)=>{
      if(p>=row&&p<fish||p>=3408&&p<boardShip) {
        g.position.copy(skiff.localToWorld(new Vector3(0,-.154,.348)))
        g.rotation.set(-.137+.157*sin(cycle(p)),.211,0,'YXZ')
      } else if(id===sailor&&p>=boardShip&&p<tell) {
        const u=r.ease(p,boardShip,sail),v=r.ease(p,sail,serve)
        // Vault the rail, then cover the last stretch of side deck while
        // the yacht is under way. The two men meet before the glass moves.
        const z=.652-.745*v-.267*r.ease(p,guard,3430.38)
        const deck=yacht.localToWorld(new Vector3(1.61,1.221-.025*v,z))
        g.position.copy(skiff.localToWorld(new Vector3(0,-.154,.348))).lerp(deck,u)
        g.position.y+=1.281*arch(u)
        g.rotation.y=yacht.rotation.y-half-half*u
        r.steps(id,1.662*u+.745*v)
      }
      return pose
    })
    for(const k of [-1,1]) {
      const grip=():[number,number,number]=>blades[k<0?0:1].localToWorld(new Vector3(0,0,.542)).toArray()
      r.reach(id,k<0?'left':'right',row,warn,grip)
      r.reach(id,k<0?'left':'right',3408,boardShip,grip)
    }
  }
  r.move(dan,[beach,'idle',[1.752,.348],half,1.279],[warn,'listen',undefined,half,1.279,.129],
    [ask,'talk'],[boardShip,'walk'],[sail,'idle',[1.512,-1.057],0,1.266],[serve,'drink'],
    [guard,'reach'],[3430.292,'idle',undefined,.112,1.265,-.13,.166],
    [arrive,'listen',undefined,3.091],[loss,'sit',undefined,2.892,1.277,.148])
  r.hide(dan,3440)
  r.move(ella,[arrive,'walk'],[loss,'listen',[1.577,-2.489],0,1.33],[legacy,'reach',[1.483,-.826],0],
    [deny,'walk'],[3448.633,'idle',[1.439,-4.31],PI])
  r.show(ella,arrive,3448.633)
  r.move(N,[tell,'listen'],[3457.521,'idle',undefined,sailor,0,.092]);r.show(N,tell)
  const rake=prop(r,'The clam rake')
  rod(rake,0x846440,.018,[0,.35,0],[0,-.692,.34])
  for(let j=-4;j<=4;j++)rod(rake,metal(),.006,[0,-.647,.326],[.049*j,-.789,.391])
  hold(r,rake,boy,fish,sleep)
  const broom=prop(r,'Janitor’s broom')
  column(broom,0x965825,.017,1.21,0,-.396,0)
  for(let i=-8;i<=8;i++)rod(broom,0xd5ae58,.014,[.006*i,-.984,0],[.015*i,-1.269,0])
  hold(r,broom,boy,college,returning)
  const paper=fold(r,'The intercepted legacy',print.certificate,.196,.242)
  hold(r,paper,ella,legacy,3448.633)
  const drink=coupe(r.s.live)
  drink.name='Cody’s glass'
  const transfer=()=>r.local(yacht.name,1.392,2.441,-.561)
  r.join(sailor,dan,3420.979,3430.047,transfer,'left')
  r.join(sailor,dan,3430.143,3430.221,transfer,'left')
  r.reach(sailor,'right',3430.352,arrive,()=>r.local(dan,.16,1.392,.084))
  r.frame(p=>{
    drink.visible=p>=3420.936&&p<portrait
    if(p>=serve&&p<guard)r.follow(drink,dan)
    else r.follow(drink,sailor,'leftHand')
  })
  expression(r,sailor,'smile',p=>p>=rest&&p<boardShip?.61:undefined)
  r.say([warn,boy],[name],[ask,dan],[3420.493,sailor],[boardShip],[tell,sailor],[3457.521])
  r.s.follow(row,boy,r.object(boy),1.461)
  r.s.follow(rest,'Jay Gatsby',r.object(sailor),1.611)
  r.s.follow(arrive,ella,r.object(ella))
  r.s.follow(portrait,'Jay Gatsby',r.object(sailor))
  r.s.follow(tell,N,r.object(N))
}

const man='Mr. Sloane', lady='Mrs. Sloane'
const riders:Direction=r=>{
  const servant='A servant answering the bell'
  const [returning,bring,greet,bell,offer,refuse,turn,claim,wife,neighbour,sink,drink,invite,
    stay,stand,ask,whisper,excuse]=r.script(
    [3465,'Nick calls on Gatsby after a long absence.'],
    [3465.619,'A servant brings Tom and his companions into the hall.'],
    [3476,'Gatsby comes forward to meet the riders.'],
    [3481.414,'Cross the room quickly to ring for service.'],
    [3485,'Offer the drinks round, Sloane first.'],
    [3485.809,'Sloane waves the tray away.'],
    [3499,'Turn suddenly on the unrecognizing Tom.'],
    [3502,'Remind him of the meeting in town.'],
    [3511,'Lean in aggressively at the mention of Daisy.'],
    [3515,'Tom abruptly switches his attention to Nick.'],
    [3523,'Sloane lounges back against the cushions.'],
    [3523.494,'His companion finishes a second highball.'],
    [3527,'She suddenly brightens and invites herself back.'],
    [3535,'Gatsby tries to extend the visit to supper.'],
    [3543,'The counter-invitation brings Sloane to his feet.'],
    [3549,'Gatsby appeals silently to Nick.'],
    [3556,'Sloane bends to whisper to his companion.'],
    [3560.605,'Gatsby points toward his garage and hurries away for a coat.'])
  r.move(N,[returning,'walk',[-1.817,1.033]],[bring,'idle',[-1.896,.287],T],
    [greet,'listen'],[turn,'idle',undefined,G],[neighbour,'listen',undefined,T],
    [ask,'listen',undefined,G],[3552,'listen',undefined,lady],[excuse,'idle',undefined,G])
  r.move(G,[returning,'listen',[-.31,-.426],N],[bring,'walk'],[greet,'listen',[.444,.822],T],
    [bell,'walk'],[3481.716,'pull',[-2.836,-.216],-half],[offer,'walk'],
    [3485.431,'listen',[1.477,-.736],man],[refuse,'listen',undefined,lady],
    [turn,'listen',[.406,-.621],T],[claim,'listen',undefined,T],
    [wife,'listen',[.156,-.382],T,0,.117],[neighbour,'idle'],[invite,'listen',undefined,lady],
    [stay,'listen'],[ask,'listen',undefined,N],[whisper,'idle',undefined,lady],[excuse,'walk'],
    [3560.946,'run',[.029,5.913]])
  r.hide(G,3560.961)
  r.move(T,[returning,'idle',[.622,6.211],G],[bring,'walk'],[greet,'listen',[.239,1.887],G],
    [bell,'walk'],[offer,'idle',[-.936,-.437],G],[turn,'listen'],[wife,'idle',undefined,G,0,-.071],
    [neighbour,'listen',undefined,N],[invite,'idle',undefined,lady],[excuse,'listen',undefined,G])
  r.show(T,bring)
  r.move(man,[bring,'walk',[1.32,5.417]],[3473,'walk',[2.494,.277]],[greet,'sit',[1.68,-1.884],-.24],
    [refuse,'sit',undefined,G],[sink,'sit',undefined,-.311,0,-.169],[stand,'walk',[1.262,-1.405]],
    [3545,'idle',[1.768,-.803],lady],[whisper,'idle',[2.206,-1.061],lady,0,.249],
    [excuse,'walk'],[3560.92,'idle',[.684,3.217]])
  r.move(lady,[bring,'walk',[2.191,6.222]],[3473,'walk',[2.79,.984]],[greet,'sit',[2.42,-1.638],-.34],
    [drink,'sit'],[invite,'sit',undefined,G,0,.105],[3540,'sit',undefined,N],[stand,'sit',undefined,man],
    [3554,'sit',undefined,G],[whisper,'sit',undefined,man],[3558,'walk',[2.586,-1.134]],
    [3560.975,'idle',[1.492,3.041],man])
  r.move(servant,[returning,'idle',[.828,4.518],G],[bring,'walk'],[greet,'idle',[2.818,2.014],G],
    [bell,'walk'],[offer,'idle',[-2.37,-.248],G],[refuse,'walk'],[3491,'idle',[2.848,-.673],lady],
    [sink,'walk'],[invite,'idle',[3.22,1.462],G])
  const button=prop(r,'The bell push',-3.172,1.137,-.29)
  column(button,metal(),.062,.061,0,0,0).rotation.z=half
  r.reach(G,'right',3481.625,3481.826,[-3.145,1.146,-.288])
  r.reach(man,'right',refuse,3491,()=>r.local(man,-.289,1.067,.422))
  const glass=coupe(r.s.live)
  hold(r,glass,lady,3491,stand)
  r.reach(lady,'right',3491,stand,p=>r.local(lady,-.124,.807+.299*(r.arc(p,3491,3497)+r.arc(p,drink,invite)),.209))
  r.s.follow(returning,G,r.object(G))
  r.s.follow(bring,T,r.object(T))
  r.say([greet,G],[3479],[3481,G],[offer],[3485.62,G],[3485.721,man],[3485.79,G],[refuse,man],
    [3491,G],[3493,T],[3495,G],[3497,T],[turn],[claim,G],[3504,T],[3507,G],[3509,T],[wife,G],[3513,T],
    [neighbour],[3517,T],[3519,N],[3521,T],[sink],[invite,lady],[3530,G],[3532,man],[stay,G],
    [3540,lady],[stand],[3545,man],[3547,lady],[ask],[3552,N],[3554,lady],[whisper,man],[3558,lady],[3560,G])
}

const steps:Direction=r=>{
  const [porch,aside,angry,reply,down,mount,call,shake,nod,trotOff,trees,late]=r.script(
    [3564,'Nick and Tom come out to the front porch.'],
    [3564.411,'Sloane draws the woman aside for an urgent argument.'],
    [3567,'Tom turns his incredulity on Nick.'],
    [3572,'Frown at the doorway, then at the waiting horses.'],
    [3577,'Break off and hurry down the steps.'],
    [3577.68,'Swing up into the saddles.'],
    [3580,'Sloane calls Tom over and leaves his excuse with Nick.'],
    [3583,'Tom shakes hands with Nick.'],
    [3583.189,'Exchange a cool nod; Tom mounts.'],
    [3583.312,'Three hunters trot away down the drive.'],
    [3583.468,'Lose them in the trees.'],
    [3583.659,'Gatsby emerges carrying hat and coat just too late.'])
  const society=r.identify(man,r.s.live.children.find(o=>o.userData.rawRole==='guest'&&o.position.x===-5.86)!)
  const rider=r.identify(lady,r.s.directions.find(d=>d.line===3577)!.anchor)
  r.move(N,[porch,'walk',[.166,-1.812]],[aside,'idle',[.236,-.497],T],[angry,'listen'],
    [down,'walk'],[mount,'idle',[-2.319,.601],society],[shake,'listen',[-2.424,1.144],T],
    [nod,'idle',undefined,lady,0,.101],[trees,'idle',undefined,[-8,6]],[late,'listen',undefined,G])
  r.move(T,[porch,'walk',[-1.019,-1.769]],[angry,'listen',[-.868,-.615],N],
    [reply,'idle',undefined,[-.11,-3.741]],[3572.468,'listen',undefined,N],[down,'walk'],
    [call,'listen',[-2.917,.763],man],[shake,'listen',[-3.291,1.178],N],[nod,'walk'],
    [3583.279,'jump',[-3.844,1.831],-.673,.594],[trotOff,'sit'])
  r.move(society,[porch,'walk',[-1.441,-2.234]],[aside,'listen',[-2.684,-.76],lady],
    [down,'walk'],[3577.512,'jump',[-7.081,1.318],-.481,.641],[mount,'sit'])
  r.move(rider,[porch,'walk',[-2.139,-1.82]],[aside,'listen',[-1.796,-.839],man],
    [down,'walk'],[3577.542,'jump',[-5.673,1.211],-.521,.667],[mount,'sit'])
  r.join(N,T,shake,nod,[-2.848,1.103,1.153])
  for(const [i,id] of [T,lady,man].entries()) {
    const horse=r.object(`Saddled hunter ${i+1}`)
    const {x,z}=horse.position
    r.path(horse,[porch,x,z],[trotOff,x,z],[trees,x-1.613,5.881,0,-.28],[3583.605,x-2.414,9.044])
    r.block(horse,1.04,2.83)
    const distance=()=>Math.hypot(horse.position.x-x,horse.position.z-z)
    trot(r,horse.name,distance)
    r.before(p=>{horse.visible=p<3583.607})
    const up=i?mount:trotOff
    r.cue(id,(p,g,pose)=>{
      if(p<up)return pose
      g.position.set(horse.position.x,1.292+.058*Math.abs(sin(distance()*3.16)),horse.position.z-.104)
      g.rotation.set(.119,horse.rotation.y,0,'YXZ')
      g.visible=horse.visible
      return 'sit'
    })
    for(const k of [-1,1])r.reach(id,k<0?'right':'left',up,3583.607,()=>r.local(horse.name,.154*k,1.826,.218))
    r.frame(p=>{
      if(p>=up&&p<3583.607)for(const [k,side] of ['R','L'].entries())r.part(id,'thigh'+side).rotation.z+=k?.516:-.516
    })
  }
  r.move(G,[late,'walk',[.061,-3.875],undefined,.36],[3583.973,'idle',[.094,-2.681],N,0])
  r.show(G,late)
  const hat=prop(r,'Gatsby’s waiting boater')
  column(hat,0xdbb771,.169,.008,0,0,0)
  column(hat,0xd5ae6c,.097,.118,0,.062,0)
  column(hat,0x5f4741,.101,.023,0,.024,0)
  hold(r,hat,G,late)
  const coat=prop(r,'Light overcoat')
  for(let i=-3;i<=3;i++)box(coat,0xb5a07e,.058,.669-.017*i,.139,i*.042,-.286,.013*sin(i)).rotation.z=.016*i
  hold(r,coat,G,late,r.end+1,'leftHand')
  r.say([aside,man],[angry,T],[3570,N],[reply,T],[down],[call,man],[shake])
  r.s.follow(shake,T,r.object(T))
  r.s.follow(trees,N,r.object(N))
  r.s.follow(late,G,r.object(G))
}

const dance:Direction=r=>{
  const star='The star',director='The motion-picture director', girl='Miss Baedeker', doctor='Doctor Civet'
  const golfer='The lady from the golf club', friend='A friend of Miss Baedeker'
  const [arrive,escort,whisper,search,point,lead,title,refuse,foxtrot,leave,watch,table,pencil,tipsy,slump,up,
    defend,retort,tree,bend,kiss,drawBack]=r.script(
    [3588,'Tom keeps pace with Daisy, scrutinizing the party.'],
    [3603,'Nick joins the couple and steers them among the guests.'],
    [3606,'Daisy draws close to Nick for a private joke.'],
    [3617,'Tom rakes the crowd with a look.'],
    [3622,'Gatsby points the couple toward the celebrity under the plum tree.'],
    [3631,'Take them ceremoniously from group to group.'],
    [3633.641,'Pause, then indicate Tom as the polo player.'],
    [3648,'Tom demurs and withdraws.'],
    [3651,'Gatsby and Daisy turn a restrained foxtrot on the canvas.'],
    [3651.378,'Slip side by side toward Nick’s steps.'],
    [3651.556,'Let Nick stand guard while they sit close for a moment.'],
    [3657,'At the west supper table Tom asks to sit elsewhere.'],
    [3661,'Daisy offers her little gold pencil.'],
    [3667,'Gatsby is called away to the telephone.'],
    [3672,'Miss Baedeker starts to collapse against Nick.'],
    [3674.667,'Sit up with a jerk and open both eyes.'],
    [3679,'The golfer intervenes; the doctor’s hand shakes.'],
    [3700,'Miss Baedeker rounds on him.'],
    [3703,'Nick and Daisy watch the motion-picture couple from a little way off.'],
    [3703.574,'The director bends to the star by almost imperceptible degrees.'],
    [3703.811,'Close the last gap to her cheek.'],
    [3713,'Daisy looks back at the party and draws away.'])
  floor(r,[arrive,title,31],[title,watch,21],[table,tree,37],[tree,r.end,8])
  r.move(N,[arrive,'walk',[.122,1.701]],[escort,'listen',[-1.683,.434],D],[whisper,'listen',[-1.446,.413],D],
    [search,'idle',undefined,T],[point,'walk'],[lead,'idle',[3.722,1.732],G],[title,'listen',undefined,T],
    [refuse,'walk'],[foxtrot,'idle',[-2.764,2.011],D],[watch,'idle',[-4.216,2.245],[-5.4,6.8]],
    [table,'sit',[-5.579,3.579],-1.024],[tipsy,'sit',undefined,girl],[slump,'sit',undefined,girl,0,-.054,.137],
    [up,'sit',undefined,girl],[retort,'sit',undefined,doctor],[3700.512,'walk',[-5.186,3.835]],
    [tree,'listen',[13.926,16.586],.76],[drawBack,'listen',undefined,D])
  r.move(D,[arrive,'walk',[-.334,1.372]],[escort,'walk',[-.627,.222]],[whisper,'listen',[-.746,.268],N,0,.092],
    [3611,'listen',undefined,G],[point,'idle',undefined,star],[lead,'walk',[2.447,2.296]],
    [title,'listen',[3.316,.028],G],[refuse,'walk'],[foxtrot,'dance',[.21,-.268],-half],
    [leave,'walk'],[watch,'sit',[-3.867,6.957],-.73],[3651.813,'walk',[-3.931,6.486]],
    [table,'sit',[-5.579,5.117],-2.256],[pencil,'sit',undefined,T],[tipsy,'sit',undefined,golfer],
    [defend,'sit',undefined,girl],[retort,'sit',undefined,doctor],[3700.486,'walk',[-4.937,5.362]],
    [tree,'listen',[14.81,16.374],.46],[3711,'listen',undefined,N],[drawBack,'walk'],
    [3713.629,'idle',[13.873,14.743],[-1,0],0,-.087])
  r.move(G,[arrive,'idle',[1.247,.211],D],[escort,'walk'],[3611,'listen',[.398,-.084],D],
    [point,'reach',undefined,star],[lead,'walk'],[title,'listen',[2.473,-.183],T],
    [3641,'listen',undefined,D],[refuse,'walk'],[foxtrot,'dance',[-.473,-.268],half],
    [leave,'walk'],[watch,'sit',[-4.616,6.929],.747],[3651.807,'walk',[-4.661,6.543]],
    [table,'sit',[-5.527,4.361],-half],[3661.659,'walk',[-4.916,4.133]],
    [tipsy,'idle',[-2.433,1.308],PI])
  r.hide(G,tipsy)
  turn(r,G,D,foxtrot,leave,-.37,-.23,4)
  const stoop=prop(r,'Nick’s steps in the hedgerow',-4.31,0,7.241)
  for(let i=0;i<3;i++)box(stoop,0xa28b72,2.122,.147,.433,0,.073+.147*i,.418*i-.662)
  r.block(stoop,2.122,1.324)
  r.move(T,[arrive,'walk',[.386,2.662]],[escort,'idle',[.613,1.431],D],
    [search,'idle',undefined,-1.467],[point,'idle',undefined,star],[lead,'walk'],
    [title,'listen',[2.344,1.053],G],[refuse,'walk'],[foxtrot,'idle',[4.883,1.113],half],
    [watch,'walk'],[table,'listen',[-4.624,5.14],D],[pencil,'listen'],
    [3661.466,'walk'],[tipsy,'idle',[5.308,4.366],half])
  const gold=column(r.s.live,metal(),.006,.128,0,0,0)
  gold.name='The little gold pencil'
  r.join(T,D,pencil,3661.264,[-5.163,1.164,5.113])
  r.frame(p=>{gold.visible=p>=pencil&&p<tipsy;r.follow(gold,p<3661.238?D:T)})
  r.move(girl,[arrive,'sit'],[tipsy,'sit',undefined,N,0,.104],[slump,'sit',[-6.168,3.479],N,0,.262,-.167],
    [up,'sit',[-6.27,3.487],0,0,-.091],[defend,'sit',undefined,doctor],[retort,'sit',undefined,doctor,0,.188])
  expression(r,girl,'blink',p=>p>=tipsy&&p<up?1:undefined)
  r.move(golfer,[arrive,'sit'],[tipsy,'sit',undefined,D],[defend,'sit',undefined,girl,0,.121])
  r.move(friend,[arrive,'sit'],[3691,'sit',undefined,doctor,0,.092],[retort,'sit',undefined,girl])
  r.move(doctor,[arrive,'sit'],[slump,'sit',undefined,girl],[defend,'sit',undefined,golfer],[3698,'sit',undefined,girl])
  r.reach(doctor,'right',defend,tree,()=>r.local(doctor,-.116+.013*sin(r.articulation*22),.876,.297))
  r.move(star,[arrive,'sit',[15.664,18.71],half],[bend,'sit',undefined,half,0,-.052],[kiss,'sit',undefined,half,0,.055])
  const seat=put(r.s.live,chair(),15.664,0,18.71,half)
  r.block(seat,.511,.517)
  r.move(director,[arrive,'listen',[16.813,18.71],-half],[point,'listen',[16.664,18.71],-half,0,.138],
    [tree,'listen',[16.391,18.706],-half,0,.257],[bend,'brace',[16.283,18.687],-half,0,.274],
    [kiss,'brace',[16.268,18.679],-half,0,.299],[3703.983,'brace',undefined,-half,0,.366])
  r.say([whisper,D],[3611,G],[3613,D],[3615,G],[search],[3619,T],[point,G],[3622.494],[3627,D],[3629,G],
    [lead],[3633,G],[3636,T],[3638],[3641,D],[3644,G],[3646,D],[refuse,T],[foxtrot],[3651.782,D],
    [table,T],[pencil,D],[3661.659],[slump,doctor],[3674],[3677,girl],[defend],[3682,golfer],[3686,girl],
    [3688,golfer],[3691,friend],[3695,girl],[3698,doctor],[retort,girl],[tree],[3711,D],[drawBack])
  r.s.follow(foxtrot,'Daisy and Gatsby',r.object(D))
  r.s.follow(kiss,'The star',r.object(star),1.51)
  r.s.follow(drawBack,D,r.object(D))
}

const departure:Direction=r=>{
  const [steps,blind,ask,rise,walk,sing,defend,suspect,arrive,bye,look,go]=r.script(
    [3721,'Sit together on the front steps in the square of light.'],
    [3721.522,'Two shadows cross the dressing-room blind overhead.'],
    [3728,'Tom swivels on Nick, firing the first accusation.'],
    [3738,'Get to his feet and crunch the gravel.'],
    [3753,'Turn to Nick with a laugh.'],
    [3758,'Daisy sings under her breath, lifting her head with the tune.'],
    [3764,'Break off to defend the host.'],
    [3768,'Tom stops short, determined to investigate.'],
    [3774,'The delayed car finally rolls up.'],
    [3776,'Daisy says goodnight and goes toward it.'],
    [3778,'Look back up the steps at the source of the waltz.'],
    [3778.758,'Linger by the car before letting the door close on her.'])
  const car=chassis(r,'coupe',3.91,.09)
  r.path(car,[steps,8.233,2.918],[arrive,8.233,2.918],[bye,1.131,1.613],[go,1.131,1.613],[3778.999,5.87,1.56])
  r.move(T,[steps,'sit',[-.824,-3.473],.595,-.112],[ask,'sit',undefined,.997],
    [rise,'walk',[-.839,-2.669],undefined,0],[3741,'idle',[-1.188,-1.522],D],
    [walk,'idle',undefined,N],[sing,'walk'],[defend,'idle',[.423,-1.104],D],
    [suspect,'idle'],[arrive,'walk'],[bye,'idle',[1.398,.201],N],[go,'drive'])
  r.move(N,[steps,'sit',[.039,-3.462],.006,-.116],[ask,'sit',undefined,-1.069],
    [walk,'sit',undefined,T],[sing,'sit',undefined,D],[arrive,'walk',[.028,-2.776],undefined,0],
    [bye,'idle',[.321,-1.584],D],[look,'listen'])
  r.move(D,[steps,'sit',[.864,-3.423],-.624,-.114],[ask,'sit',undefined,T],
    [sing,'sitTalk',undefined,.214,-.116,-.091],[defend,'sit',undefined,T],
    [arrive,'walk',[.861,-2.716],undefined,0],[bye,'listen',[1.442,-1.593],N],
    [look,'idle',[.879,.329],[0,-4.123],0,-.086],[go,'sit'])
  board(r,T,car,'coupe',0,go);board(r,D,car,'coupe',1,go)
  const shadow=prop(r,'Silhouettes at the dressing-room blind')
  for(let i=0;i<2;i++){
    const head=ball(shadow,0x593f3b,.116,.143,.126,0,0,0)
    r.frame(p=>{
      const u=r.progress(p,blind,ask)
      head.visible=u>i*.411&&u<.493+i*.411
      head.position.set(-.629+2.57*(u-i*.411),5.171+.028*sin(21*u),-4.349)
    })
  }
  r.say([ask,T],[3731,N],[3733,T],[3736,N],[rise],[3741,T],[3744],[3746,D],[3749,T],[3751,D],
    [walk],[3755,T],[sing,D],[suspect,T],[3771,D],[arrive],[bye,D],[look])
  r.s.follow(arrive,'The waiting car',car,1.837)
  r.s.follow(look,D,r.object(D))
}

const past:Direction=r=>{
  const [wait,swim,dark,down,dislike,quiet,dance,snap,show,pace,warn,cry,turn,fix,remember]=r.script(
    [3789,'Ask Nick to wait; leave him in the garden.'],
    [3789.183,'Two chilled bathers come running back fully wrapped.'],
    [3789.442,'The last upstairs lights go out.'],
    [3789.667,'Gatsby descends the bare steps.'],
    [3796,'Stop directly in front of Nick, exhausted.'],
    [3802,'Break eye contact, unable to go on.'],
    [3807,'Nick points toward the deserted platform.'],
    [3809.198,'Gatsby dismisses it with a snap of his fingers.'],
    [3812,'Sketch an imagined return to Louisville with both hands.'],
    [3822,'Break off and pace the path of crushed flowers.'],
    [3825,'Nick tries to intercept him with a warning.'],
    [3828,'Gatsby wheels on him in disbelief.'],
    [3831,'Search the shadows wildly, one hand extended.'],
    [3834,'Nod once, emphatically.'],
    [3837,'Walk slowly back over the same few yards.'])
  r.move(G,[wait,'listen',[.182,-.394],N],[swim,'walk'],[dark,'idle',[1.071,-8.821],.293,.24],
    [down,'walk'],[dislike,'listen',[.617,-.777],N,0],[quiet,'idle',undefined,PI,0,.117],
    [dance,'listen',undefined,N],[snap,'reach'],[show,'listen'],[pace,'walk'],
    [3822.516,'walk',[-2.226,-.601]],[warn,'walk',[.611,-.477]],[cry,'argue',[.812,-.478],N],
    [turn,'reach',undefined,-2.674],[3831.477,'reach',undefined,2.941],[fix,'talk',undefined,N,0,.117],
    [remember,'walk'],[3837.461,'walk',[-2.106,-.61]],[3837.989,'idle',[.519,-.651],N])
  r.move(N,[wait,'listen',[1.621,-.111],G],[swim,'idle',undefined,[1,5]],[down,'listen',undefined,G],
    [dance,'reach',undefined,[-2,-.38]],[snap,'listen',undefined,G],[warn,'walk'],
    [cry,'idle',[1.827,-.196],G],[turn,'listen',undefined,G])
  for(const [i,id] of ['A swimmer returning to the house','His swimming companion'].entries()){
    actor(r.s,i?'lady':'guest',.734*i,5,PI,'run',{name:id,color:i?ivory:navy})
    r.move(id,[swim,'run',[.442+i*.793,5.638]],[dark,'run',[1.034+i*.864,-4.426]],
      [down,'idle',[.533+i*.71,-8.992],PI,.36])
    r.show(id,swim,down)
  }
  const upstairs=r.s.lightAt(.132,5.781,-8.821,0xffd478,13,9)
  r.frame(p=>{
    upstairs.intensity=13*(1-r.ease(p,dark,down))
    if(p>=snap&&p<3812)r.part(G,'f31R').rotation.x+=.675*r.arc(p,snap,3809.382)
  })
  r.reach(G,'right',snap,3809.613,()=>r.local(G,-.311,1.338,.296))
  r.say([wait,G],[swim],[dislike,G],[3798,N],[3800,G],[quiet],[3804,G],[dance,N],[3809,G],[pace],[warn,N],[cry,G],[turn],[fix,G])
}

const kiss:Direction=r=>{
  const [walk,moon,turn,look,up,pause,kiss,tell,lips,silence]=r.script(
    [3843,'Walk side by side among falling autumn leaves.'],
    [3843.143,'Step out of the trees into the moonlight.'],
    [3843.269,'Stop and face one another.'],
    [3843.709,'Gatsby’s gaze travels up an imaginary flight of steps.'],
    [3855,'Daisy raises her face to his.'],
    [3855.521,'Wait one last moment in the stillness.'],
    [3855.748,'Close the space between their faces.'],
    [3863,'Leave the memory with Nick, listening to Gatsby.'],
    [3863.419,'Nick’s lips part at the edge of recollection.'],
    [3863.806,'Close them again without a word.'])
  actor(r.s,'nick',.824,-5.704,-half,'listen',{color:linen})
  r.move(G,[walk,'walk',[-2.726,-6.229]],[moon,'walk',[-1.021,-6.148]],
    [turn,'idle',[-.591,-5.742],half],[look,'idle',undefined,.744,.041,-.126],
    [up,'idle',[-.318,-5.742],half,.041,.036],[pause,'idle'],[kiss,'embrace',[-.209,-5.742],half,.041,.041],
    [3855.857,'embrace',[-.174,-5.742],half,.041,.073],[tell,'talk',[-.678,-5.78],N])
  r.move(D,[walk,'walk',[-2.311,-5.325]],[moon,'walk',[.087,-5.257]],
    [turn,'idle',[.62,-5.69],-half],[up,'listen',[.279,-5.711],-half,.041,-.063],
    [pause,'idle',[.241,-5.73],-half,.041,-.068],[kiss,'embrace',[.165,-5.736],-half,.041,-.053],
    [3855.857,'embrace',[.118,-5.736],-half,.041,-.064])
  r.move(N,[tell,'listen'],[lips,'idle',undefined,G,0,.091],[silence,'idle',undefined,[2,-9]])
  r.show(N,tell);r.hide(D,tell)
  expression(r,N,'speak',p=>.144*r.arc(p,lips,silence))
  const glow=r.s.lightAt(0,3.79,-5.771,0xa8c4ff,0,6)
  r.frame(p=>{
    glow.intensity=7.156*r.ease(p,walk,moon)*(1-r.ease(p,3855.961,tell))
    if(p>=kiss&&p<tell)r.part(D,'head').rotation.z-=.146
  })
  r.s.follow(tell,N,r.object(N))
}

export const book={reporter,cody,riders,steps,dance,departure,past,kiss}
