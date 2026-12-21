import { Mesh, Vector3, type Group } from 'three'
import { chair } from '../../furniture'
import { actor, navy } from '../acting'
import { creek } from '../boroughs/rail'
import { bottle } from '../dressing'
import { print } from '../interiors/studio'
import { ball, box, column, group, metal, put, rod } from '../workshop'
import { animal } from './animals'
import { expression, fold, hold, phone, prop, release } from './props'
import { M, N, PI, T, W, arch, half, mix, sin, type Direction, type Play } from './score'
import { board, chassis, drive } from './travel'

/** At the far end of the ash heaps the road and rail decks move on
 * sheaves. Close the two approaches, pass the scow under both lifted
 * spans and seat the rails before letting the train go. */
function passage(r:Play,gates:number,lift:number,wait:number,clear:number) {
  const dock='A dock hand signaling the scow',tender='The bridge tender',bow='A lighterman at the bow'
  const decks=r.object('The road and railway lift spans'), hull=r.object('The Flushing scow')
  r.before(p=>{
    decks.position.y=3.47*(r.ease(p,lift,805.302)-r.ease(p,clear,805.808))
    hull.position.z=20.451-55.679*r.ease(p,lift,clear)
  })
  for(const k of [-1,1]) {
    const x=creek.center+k*7.042
    for(const z of [-4.177,4.177,-17.207,-12.793]) {
      const cable=column(r.s.live,0x202020,.034,6.314,x-.48*k,4.06,z)
      const weight=box(r.s.live,metal(0x454748),.393,1.349,.36,x+.48*k,5.19,z)
      const fall=column(r.s.live,0x202020,.034,1.352,x+.48*k,6.542,z)
      r.before(()=>{
        const rise=decks.position.y
        cable.position.y=4.06+rise/2;cable.scale.y=6.314-rise
        weight.position.y=5.19-rise
        fall.position.y=6.542-rise/2;fall.scale.y=1.352+rise
      })
    }
    const end=creek.center+k*(creek.half+.084)
    const across=prop(r,'Closed approach',end,0,0)
    r.block(across,.186,7.919)
    for(const side of [-1,1]) {
      const arm=prop(r,'Striped crossing gate',end,1.032,side*3.913)
      column(r.s.live,metal(0x433738),.081,1.108,end,.554,side*3.913)
      for(let i=0;i<12;i++)box(arm,i%2?0xe2dfbd:0x973827,.119,.113,.322,0,0,-side*(i+.5)*.322)
      r.before(p=>{
        const down=r.ease(p,gates,lift)-r.ease(p,805.808,805.889)
        arm.rotation.x=side*half*(1-down)
        across.visible=down>.13
      })
    }
  }
  r.move(dock,[782,'walk',[43.513,6.426]],[gates,'reach',[43.513,10.802],half],
    [wait,'listen',undefined,2.698],[clear,'walk'],[811,'idle',[43.513,6.426],half])
  r.reach(dock,'right',gates,wait,()=>r.local(dock,-.452,1.544+.387*sin(r.since(gates)*.17),.12))
  r.move(tender,[782,'idle'],[gates,'pull',[62.411,-3.583],-half],[wait,'idle',undefined,-half],
    [clear,'pull'],[805.889,'listen'])
  r.move(bow,[782,'idle'],[gates,'listen',undefined,-1.741],[lift,'reach',undefined,-2.011],
    [wait,'brace',undefined,PI,1.156,.208],[clear,'idle',undefined,PI])
  r.s.follow(gates,dock,r.object(dock))
  r.s.follow(wait,'The scow at the drawbridge',hull,2.625)
  r.s.follow(clear,N,r.object(N),1.531)
}

const ashes:Direction=r=>{
  const [valley,spades,stop,shovel,eyes,gates,lift,wait,clear,leap,arm,insist,fence,road,door]=r.script(
    [782,'Look out from the end of a coach over the ash heaps.'],
    [782.548,'The men in the grey dust run up to the skip.'],
    [782.652,'A string of cars grinds to a halt.'],
    [782.8,'Dig in two spades and throw up a cloud between the workers and the train.'],
    [794,'Both travellers squint up through it at the giant spectacles.'],
    [805.117,'At the dock hand’s signal drop the striped arms across the road.'],
    [805.194,'Haul the spans up together; the counterweights descend.'],
    [805.363,'Wait on the bench while the barge passes.'],
    [805.64,'The last crate clears the girders. Lower the decks and release the road.'],
    [811.798,'Tom springs up from his seat.'],
    [811.879,'Catch Nick above the elbow and drag him down the step.'],
    [819,'Tom insists, still holding his companion.'],
    [825,'Swing a leg over the low rail; Nick follows.'],
    [825.171,'Turn back under the painted eyes along the motor road.'],
    [825.891,'File in at the open bay.'])
  passage(r,gates,lift,wait,clear)
  const train=r.object('Clerestory coaches')
  r.path(train,[valley,-15.308,-15],[stop,-14,-15],[782.782,-12.984,-15],[fence,-12.984,-15],[door,33,-15])
  // Open end of the coach at the break in the white fence.
  const step=prop(r,'End platform and reversible bench',-5.54,0,-12.913)
  box(step,metal(0x555348),2.949,.171,1.19,0,.678,0)
  box(step,0x80533a,2.132,.116,.419,0,1.159,-.061)
  for(const k of [-1,1]) {
    rod(step,metal(),.031,[k*.93,.75,-.193],[k*.93,1.637,-.193])
    for(let i=0;i<2;i++) box(step,metal(0x493834),.82,.081,.223,k*.633,.24+.246*i,.888-.208*i)
  }
  for(let j=0;j<4;j++) box(step,0x80533a,2.132,.087,.056,0,1.266+.102*j,-.226)
  r.block(step,2.956,1.878)
  r.path(step,[valley,-7.864,-12.913],[stop,-6.556,-12.913],[782.782,-5.54,-12.913],
    [fence,-5.54,-12.913],[door,40.444,-12.913])
  r.s.view(-4.96,-4.862,-6.224,-12.27,2.24)
  for (const [i,id] of [N,T].entries()) {
    const x=-6.112+1.151*i
    r.move(id,[valley,'sit',[x-2.324,-12.9],-.55,.769],[eyes,'sit',[x,-12.9],[-8.7,-9.77],.769,-.134],
      [wait,'sit',undefined,-.74],[leap,i?'jump':'sit',undefined,i?-.92:.76,i?.998:.769],
      [arm,i?'reach':'walk',[x+(i?-.46:.11),-12.58],i?-.88:.526,.769],
      [insist,'listen',[x+(i?-.46:.11),-12.315],i?N:T,.52],
      [821,'walk',[x,-12.104],undefined,.238],[821.667,'walk',[-6.036+i*.644,-11.806],undefined,0],
      [fence,'jump',[-6.868+i*.733,-11.461],-.14,.41],[825.083,'walk',[-6.987+i*.896,-10.843],undefined,0],
      [road,'walk',[-7.885+i*.954,-8.034]],[825.395,'walk',[-6.645+i*.762,-2.363]],
      [825.682,'walk',[-1.812+i*1.146,-2.341]],[door,'walk',[2.56+i*.916,-4.111]],
      [825.998,'idle',[2.796+i*.778,-6.801],PI])
    r.cue(id,(p,g,pose)=>{if(p<eyes)g.position.x=step.position.x+x+5.54;return pose})
  }
  r.reach(T,'right',arm,821.13,()=>r.local(N,.198,1.122,.176))
  r.say([insist,T],[821])
  for(const [i,id] of ['A worker at the ash skip','A man grey with fly ash'].entries()) {
    const x=i?-7.582:-6.026
    r.move(id,[valley,'idle',[x-i*2,-4.967],[-6.34,-8.53]],[spades,'run'],
      [782.759,'brace',[x,-7.151],[-6.34,-8.53]],[shovel,'crouch'],[782.872,'pull'],[eyes,'idle'])
    const shovelHead=prop(r,`Ash spade ${i+1}`)
    box(shovelHead,metal(0x636965),.222,.29,.033,0,-.745,0)
    column(shovelHead,0x806049,.023,.967,0,-.227,0)
    r.frame(p=>{
      r.follow(shovelHead,id)
      shovelHead.rotateX(-.58+1.847*r.arc(p,shovel,eyes))
    })
  }
  for(let i=0;i<24;i++) {
    const grain=ball(r.s.live,i%2?0x999182:0x6b645b,.031,.018,.033,0,0,0)
    r.frame(p=>{
      const u=r.progress(p,782.851+i*.002,794.1)
      grain.visible=u>0&&u<1
      grain.position.set(-6.37+sin(i*7.23)*u*1.645,.86*(1-u)+arch(u)*(1.146+.05*i),-8.1-u*2.27)
    })
  }
}

const garage:Direction=r=>{
  const [wreck,wipe,slap,threat,appear,shake,command,back,plan,returning,wait,play,frown]=r.script(
    [835,'Nick peers around the dusty Ford and looks overhead.'],
    [835.534,'Wilson wipes both hands on a twist of waste as he comes out.'],
    [844.45,'Tom claps the hopeful mechanic on the shoulder.'],
    [854,'Withdraw the offer with a cold turn of the back.'],
    [859.09,'Myrtle pauses in the office doorway.'],
    [859.702,'Make George give way; take Tom’s hand without looking away.'],
    [871,'Order the chairs over her shoulder.'],
    [873,'George hurries back; the two close ranks behind him.'],
    [878,'Pass the instructions for the next train almost cheek to cheek.'],
    [884,'She steps away just as George appears carrying two chairs.'],
    [887,'The visitors leave the garage and wait out of sight down the road.'],
    [887.578,'A child crouches by the rails, laying down a row of tiny firecrackers.'],
    [891,'Tom looks up crossly at the advertisement, then back to Nick.'])
  r.move(W,[wreck,'idle',[2.636,-11.077],0],[wipe,'walk'],[835.841,'listen',[2.527,-8.752],T],
    [slap,'listen',[2.983,-8.267],T],[threat,'idle',undefined,T,0,.12],[857,'listen'],
    [shake,'walk'],[859.813,'idle',[2.148,-8.51],M],[back,'walk'],[873.485,'idle',[2.938,-10.783],PI],
    [returning,'walk'],[884.95,'idle',[2.842,-9.234],T],[887.29,'listen',undefined,M])
  r.move(T,[wreck,'walk',[3.188,-6.472]],[wipe,'idle',[3.578,-7.288],W],
    [844,'listen',[3.694,-7.667],W],[threat,'idle',undefined,[5.69,-9.69]],[857,'listen',undefined,W],
    [appear,'idle',undefined,M],[shake,'listen',undefined,M],[back,'listen',[3.805,-7.807],M],
    [plan,'listen',[3.736,-7.944],M,0,.084],[returning,'idle',undefined,W],[wait,'walk'],
    [887.228,'walk',[2.331,-3.066]],[play,'listen',[-4.07,-2.373],N],[frown,'idle',undefined,[-8.7,-9.77],0,-.12],
    [894,'listen',undefined,N])
  r.move(M,[appear,'idle',[2.201,-11.121],T],[shake,'walk'],[859.813,'listen',[3.115,-8.656],T],
    [command,'listen'],[873.485,'walk'],[plan,'listen',[3.38,-8.443],T],[returning,'walk'],
    [884.64,'idle',[3.866,-9.488],W],[wait,'walk'],[887.35,'idle',[2.268,-10.928],PI])
  r.show(M,appear,887.35)
  r.move(N,[wreck,'walk',[2.163,-6.164]],[wipe,'idle',[1.836,-7.027],[5.69,-9.69],0,-.124],
    [844,'listen',undefined,W],[appear,'listen',undefined,M],[plan,'idle',undefined,[-1,-4]],
    [wait,'walk'],[887.22,'walk',[1.714,-2.899]],[play,'listen',[-5.277,-2.113],T],
    [frown,'idle',undefined,[-8.7,-9.77]],[894,'listen',undefined,T])
  r.reach(T,'right',slap,844.833,()=>r.local(W,.116,1.447,.112))
  r.join(T,M,859.804,871, [3.398,1.102,-8.162])
  const rag=prop(r,'A twist of cotton waste')
  for(let i=0;i<7;i++)ball(rag,0xbcb4a2,.049,.032,.057,.022*i,.026*sin(i),0)
  hold(r,rag,W,wipe,844)
  r.reach(W,'right',wipe,844,()=>r.local(W,-.086+.049*sin(r.since(wipe)*.3),1.061,.317))
  r.reach(W,'left',wipe,844,()=>r.local(W,.068,1.071,.319))
  for(const k of [-1,1]) {
    const seat=put(r.s.live,chair(),0,0,0)
    seat.name=k<0?'First borrowed chair':'Second borrowed chair'
    const grip=k<0?'right':'left'
    r.reach(W,grip,returning,887.145,()=>r.local(W,k*.453,1.039,.231))
    r.frame(p=>{
      seat.visible=p>=returning
      if(p<887.145) {
        seat.position.set(...r.point(W,`${grip}Hand`))
        seat.position.y-=.805;seat.position.z+=.179
        seat.rotation.set(.059,0,-.132*k)
      } else {
        seat.position.set(2.842+.453*k,0,-8.824);seat.rotation.set(0,0,0)
      }
    })
    r.block(seat,.493,.511)
  }
  expression(r,W,'smile',p=>p>=835.841&&p<threat?.319:undefined)
  const child='The child by the railway'
  actor(r.s,'guest',-5.661,-12.061,PI,'kneel',{name:child,scale:.705,color:'#706e69'})
  r.move(child,[wait,'walk',[-6.591,-10.682]],[play,'kneel',[-5.836,-12.061],PI],
    [frown,'kneel',[-5.296,-12.061],PI],[896,'idle',[-5.243,-12.056],T])
  r.show(child,wait)
  for(let i=0;i<5;i++){
    const cap=column(r.s.live,0x8c3a27,.033,.032,-5.673+i*.13,.018,-12.382)
    r.frame(p=>{cap.visible=p>=887.639+.071*i})
  }
  r.path(r.object('Clerestory coaches'),[wreck,-12.984,-15],[shake,23,-15],[wait,65,-15])
  r.s.follow(859,T,r.object(T))
  r.s.follow(appear,M,r.object(M))
  r.s.follow(returning,W,r.object(W))
  r.s.follow(play,child,r.object(child),1.19)
  r.say([844,T],[847,W],[850,T],[852,W],[threat,T],[857,W],[859],[command,M],[back,W],[873.485],
    [plan,T],[880,M],[882,T],[returning],[frown,T],[894,N],[896,T],[898,N],[900,T])
}

const taxi:Direction=r=>{
  const seller='The dog seller',vendor='The magazine vendor'
  const [separate,help,buy,refuse,ride,tap,reverse,come,offer,plunge,lift,stroke,pass,lap,pay,away,tryLeave,stop,exit]=r.script(
    [903,'Keep Myrtle well apart from the men until they leave the station.'],
    [908.133,'Tom offers his hand for the step down.'],
    [908.242,'Myrtle collects the magazines at the stand.'],
    [908.486,'Wave four cabs on in succession.'],
    [908.65,'Choose the lavender cab and settle on the rear bench.'],
    [908.842,'Twist toward the driver and rap on the glass.'],
    [922,'Back up alongside the grey-haired dog vendor.'],
    [926,'The vendor brings his swinging basket up to the open window.'],
    [931,'Myrtle singles out a puppy.'],
    [934.24,'The seller feels about under the other pups.'],
    [934.578,'Draw the wriggling terrier out of the basket.'],
    [939.441,'Show off the rough brown coat with the free hand.'],
    [950.335,'Pass the puppy over the sill.'],
    [950.69,'Settle the white paws in Myrtle’s lap.'],
    [959.38,'Tom hands out a bill before they drive off.'],
    [962,'Fifth Avenue slides by the taxi.'],
    [966,'Nick turns for the door; Tom blocks the way.'],
    [976.238,'Come to a final stop beneath the apartment windows.'],
    [976.53,'Myrtle gathers her purchases and sweeps indoors with the dog.'])
  const cab=chassis(r,'taxi',-2.71,-2.65)
  // Only the cab the party selects changes finish. The other instances
  // share the stock yellow livery.
  cab.children[0].traverse(mesh=>{
    if(!(mesh instanceof Mesh)||mesh.material.name!=='Enamel & spar varnish') return
    const geo=mesh.geometry=mesh.geometry.clone(), c=geo.getAttribute('color')
    if(!c)return
    for(let i=0;i<c.count;i++) {
      const red=c.getX(i)
      if(red>.2&&red>1.17*c.getY(i)&&c.getY(i)>2*c.getZ(i))c.setXYZ(i,.61*red,.467*red,.823*red)
    }
  })
  r.path(cab,[separate,-29,-2.65],[refuse,-25,-2.65],[ride,-8.451,-2.65],
    [tap,3.331,-2.65],[reverse,3.331,-2.65],[922.478,1.493,-2.65],
    [away,1.493,-2.65],[tryLeave,9.31,-2.65],[976,10.52,-2.65],[stop,16.442,-2.65])
  for(let i=0;i<4;i++) {
    const old=drive(r,'taxi',-8.441-5.818*i,-2.65,half)
    actor(r.s,'guest',.302,.13,0,'drive',{parent:old,name:'A cabman at the station',color:navy,y:.348})
    r.path(old,[refuse,-8.441-5.818*i,-2.65],[908.651,16.21-i*5.818,-2.65],[tap,31.144-5.818*i,-2.65])
    r.before(p=>{old.visible=p>=908.378&&p<tap})
  }
  r.move(M,[separate,'walk',[-16.81,-5.736]],[help,'listen',[-11.55,-5.116],T],
    [buy,'listen',[-10.717,-4.781],vendor],[refuse,'reach',[-9.472,-4.163],[-8.512,-2.65]],
    [ride,'sit'],[tap,'sit',undefined,.82,.348,.183],[reverse,'sit',undefined,.163,.348],
    [offer,'sit'],[pass,'sit',undefined,.236,.348,.077],[lap,'sit'],[exit,'walk',[15.468,-3.79],undefined,.066],
    [982,'listen',[14.853,-6.934],N])
  r.move(T,[separate,'walk',[-9.68,-5.177]],[help,'reach',[-10.487,-5.107],M],[buy,'walk'],
    [refuse,'idle',[-7.755,-4.427],M],[ride,'sit'],[pay,'sit'],[tryLeave,'sit',undefined,-.55],
    [exit,'walk',[16.44,-3.918],undefined,.064],[982,'listen',[15.762,-6.76],M])
  r.move(N,[separate,'walk',[-7.737,-5.959]],[buy,'idle',[-8.351,-5.145],M],
    [ride,'sit'],[tryLeave,'sit',undefined,-.823],[968,'sit',undefined,.682],[exit,'walk',[14.559,-3.934]],
    [982,'listen',[14.034,-6.53],M])
  board(r,M,cab,'taxi',2,ride,exit);board(r,T,cab,'taxi',1,ride,exit);board(r,N,cab,'taxi',3,ride,exit)
  r.join(T,M,help,908.204,[-10.984,1.161,-5.083])
  r.move(vendor,[separate,'idle',undefined,M],[buy,'reach'],[refuse,'idle'])
  const paper=fold(r,'Town Tattle from the newsstand',print.tattle,.157,.219)
  hold(r,paper,M,buy,ride,'leftHand')
  r.reach(M,'right',tap,919,()=>r.local(M,-.11,1.301,.517+.062*sin(r.since(tap)*.49)))
  r.move(seller,[separate,'idle',[.952,-4.782],[-5,-3]],[reverse,'walk'],
    [come,'listen',[.701,-4.125],[.492,-2.967]],[plunge,'idle'],[lift,'listen'],
    [pass,'listen',[.618,-4.013],0],[lap,'idle'],[pay,'walk'],[959.661,'idle',[1.728,-4.11],0],
    [away,'walk'],[966,'idle',[1.023,-4.882],[10,-3]])
  const basket=r.object('The dog seller’s basket')
  const dog=animal(r,'puppy')
  r.reach(seller,'right',plunge,950.568,p=>{
    const u=r.ease(p,plunge,lift)
    return [.477,.841+.623*u+.048*sin(r.since(lift)*.37),-3.81+.247*u]
  })
  r.reach(seller,'left',stroke,944,p=>[.544-.146*r.ease(p,stroke,944),1.433,-3.546])
  r.join(M,seller,pass,950.568,[.492,1.39,-3.551],'left')
  r.reach(M,'left',950.568,exit,()=>r.local(M,.131,.884,.212))
  r.reach(T,'right',959.539,away,[1.573,1.418,-3.548])
  r.reach(seller,'right',959.539,away,[1.573,1.418,-3.548])
  const bill=fold(r,'Ten-dollar note',print.bonds,.159,.073)
  r.frame(p=>{
    bill.visible=p>=pay&&p<away
    r.follow(bill,p>=959.736?seller:T)
    basket.position.set(...r.local(seller,0,.873,.339))
    basket.rotation.set(0,r.object(seller).rotation.y-.44,.047*sin(r.articulation*2.47))
    if(p<plunge) dog.body.position.copy(basket.localToWorld(new Vector3(.025,-.119,.092)))
    else if(p<950.568) dog.body.position.set(...r.point(seller)).y-=.215
    else if(p<exit) {
      const u=r.ease(p,950.568,lap)
      const destination=r.local(M,-.015,.877,.211)
      dog.body.position.set(.492,1.175,-3.551).lerp(new Vector3(...destination),u)
    } else dog.body.position.set(...r.point(M,'leftHand')).y-=.123
    dog.body.rotation.y=p<lap?-.46:half
    dog.animate(p>=lift&&p<lap?r.since(lift)*.012:0,sin(r.articulation)*.33,.12,.43*sin(r.articulation*7))
  })
  r.say([919,M],[reverse],[come,M],[929,seller],[offer,M],[934],[937,T],[939,seller],[944,M],
    [947,seller],[950],[955,M],[957,seller],[959,T],[away],[tryLeave,N],[968,T],[971,M],[974,N],[976],[982,M])
  r.s.follow(separate,'Myrtle Wilson',r.object(M))
  r.s.follow(ride,'The selected taxi',cab,1.938)
  r.s.follow(pass,'The Airedale',dog.body,.46)
  r.s.follow(away,'The cab to 158th Street',cab,1.963)
}

const mc='Mr. McKee', wife='Mrs. McKee', c='Catherine', boy='The elevator boy', muslin='Myrtle in muslin'

const apartment:Direction=r=>{
  const [flat,feed,bureau,phoneCall,out,read,change,company,photographer,strut,pose,frame,rise,kiss,kitchen,share,point,
    returnTray,whisper,callOut,single,whisky,tryDoor,pull,sidestep,paper,lather,table,quarrel,challenge,blow,
    collapse,aid,start,look,cover,exit]=r.script(
    [985,'Thread between the overlarge chairs, the new puppy in Myrtle’s arms.'],
    [985.673,'Send the elevator boy for straw; put the puppy down by the saucer.'],
    [985.932,'Tom pulls the rye out of the locked bureau.'],
    [1002.351,'Perch on Tom’s knee and telephone for company.'],
    [1002.527,'Nick slips out for cigarettes. The others vanish into the bedroom.'],
    [1002.696,'Sit alone and puzzle over the book.'],
    [1012,'Return through the bedroom door in chiffon.'],
    [1012.695,'Catherine bursts in, surveying the furniture as she goes.'],
    [1028,'McKee bows to the room, his wife close behind him.'],
    [1038.221,'Sweep the new dress past the sofa in a tightening circle.'],
    [1069,'Myrtle tucks back a strand of hair and poses.'],
    [1069.517,'McKee cocks his head and masks the light with a moving hand.'],
    [1081.696,'Tom gets up with a yawn and sends Myrtle for ice.'],
    [1091.255,'Hurry to the puppy; lift it and kiss its head.'],
    [1091.555,'Leave the dog and bustle into the kitchen.'],
    [1106,'Catherine takes the vacant half of Nick’s couch.'],
    [1126,'Mrs McKee points out another potential sitter.'],
    [1135,'Return with the tray and stop short at Tom’s joke.'],
    [1146,'Catherine leans across the cushion to whisper to Nick.'],
    [1158,'Myrtle wheels round on the eavesdroppers.'],
    [1218,'One pointing finger makes the entire room turn on Nick.'],
    [1232,'Tom pours from a second bottle, then rings for the janitor.'],
    [1232.333,'Nick tries the way out and is drawn into another argument.'],
    [1245,'Myrtle drags her armchair up close to Nick.'],
    [1248.481,'Move close to illustrate the crowded train at the station.'],
    [1263.838,'Start a shopping list on the back of a scrap of paper.'],
    [1271.637,'Nick takes a handkerchief to the sleeping photographer’s cheek.'],
    [1277,'The puppy sits amid the papers as people lose track of one another.'],
    [1277.614,'Tom and Myrtle square up face to face.'],
    [1285,'She shouts the forbidden name again.'],
    [1288,'A short swing of Tom’s hand interrupts her.'],
    [1288.593,'Myrtle twists away and sinks against the couch.'],
    [1291,'Catherine and Mrs McKee rush in with towels.'],
    [1291.217,'The photographer wakes and takes a few uncertain steps.'],
    [1291.325,'Stop halfway, looking back at the women.'],
    [1291.626,'Myrtle tries to spread a magazine across the upholstery.'],
    [1291.835,'McKee makes for the door. Nick takes his hat and follows.'])
  r.move(muslin,[flat,'walk',[1.908,1.009]],[985.238,'idle',[1.472,-.43],[0,-4.565]],
    [985.468,'walk'],[feed,'kneel',[-2.314,-1.27],[-2.76,-1.8]],[bureau,'walk'],
    [1002.132,'listen',[1.284,-.77],T],[phoneCall,'sit',[1.178,-1.168],.76,.429],
    [out,'walk',[1.392,-.976],undefined,0],[1002.665,'idle',[5.347,-.66]])
  r.hide(muslin,1002.665)
  r.move(M,[change,'walk',[5.273,-.66]],[company,'listen',[2.197,.068],c],
    [strut,'walk'],[1038.453,'walk',[.672,1.637]],[1038.76,'walk',[-1.36,.651]],
    [1048,'listen',[-1.766,-.207],c],[1055,'listen',undefined,wife],[pose,'idle',undefined,mc],
    [frame,'idle',undefined,mc,0,-.052],[1084,'listen',undefined,T],[kiss,'kneel',[-2.434,-1.284],[-2.736,-1.815]],
    [kitchen,'walk'],[1095,'walk',[-3.22,-.322]],[1099,'idle',[-5.411,-1.271]],
    [returnTray,'walk'],[1135.559,'walk',[-2.671,-.352]],[1139,'listen',[-1.264,.126],T],
    [whisper,'idle',undefined,T],[callOut,'argue',undefined,N],[1161,'listen',undefined,c],
    [1196,'walk'],[1201,'idle',[-.864,1.3],wife],[single,'reach',undefined,N],
    [1221,'walk'],[1221.4,'listen',[2.015,.848],c],[whisky,'idle',undefined,T],
    [pull,'pull',[2.911,.586],N],[1245.611,'sit',[2.237,.956],-1.329],
    [sidestep,'sit',[2.101,.972],-1.321,0,.163],[1260,'sit',undefined,-half],
    [paper,'sit'],[lather,'walk',[1.821,-.019]],[table,'idle',[1.731,-.823],T],
    [quarrel,'listen',[1.414,-.785],T],[challenge,'argue'],[blow,'argue'],[1288.501,'idle'],
    [collapse,'brace',[1.155,-.916],1.25,0,-.132,.046],[1288.839,'sitWeep',[.526,-1.664],.039,0,.21,.233],
    [aid,'sitWeep'],[cover,'sitWeep',undefined,-.54,0,.254],[exit,'sitWeep',undefined,-.19,0,.148])
  r.show(M,change);r.hide(M,1099,returnTray)
  r.move(T,[flat,'walk',[2.58,1.31]],[985.535,'idle',[3.225,-1.098],[3.78,-1.875]],
    [bureau,'reach'],[1002,'walk'],[phoneCall,'sit',[.914,-1.674],.331],[out,'walk',[1.327,-.978]],
    [1002.665,'idle',[5.377,-1.533]],[change,'walk'],[1016,'listen',[2.641,-.667],mc],
    [1038,'walk'],[1048,'sit',[3.484,.688],-1.33],[rise,'walk',[2.956,.594]],[1084,'listen',[2.593,.979],M],
    [1097,'idle',undefined,mc],[returnTray,'listen',undefined,M],[single,'listen',undefined,N],
    [whisky,'walk'],[1232.193,'talk',[2.366,2.166],'The janitor'],[tryDoor,'walk'],
    [1232.61,'idle',[1.691,-.48],N],[pull,'walk'],[1248,'listen',[2.721,-.495],wife],
    [table,'walk'],[quarrel,'listen',[2.217,-.654],M],[challenge,'argue'],[blow,'idle',undefined,M,0,-.023,-.081],
    [1288.452,'reach',[2.014,-.685],M,0,.054],[collapse,'idle',undefined,M],
    [aid,'walk'],[look,'idle',[3.093,-.421],M])
  r.hide(T,1002.665,change)
  r.move(N,[flat,'walk',[.784,1.228]],[985.317,'idle',[-1.216,.322],[0,-4.517],0,-.123],
    [feed,'listen',undefined,muslin],[1002,'listen',undefined,T],[out,'walk'],
    [1002.603,'walk',[-.141,6.255]],[1002.641,'walk',[-1.621,.842]],[read,'read',[-.917,-1.66],.373],
    [company,'listen',[-1.105,-.833],c],[1016.794,'listen',undefined,c],[photographer,'listen',undefined,mc],
    [strut,'listen',undefined,M],[kitchen,'walk'],[1103,'sit',[.594,-1.69],-.54],[share,'sit',undefined,-.831],
    [whisper,'sit',undefined,-.948,0,.096],[callOut,'sit',undefined,-.453],[1171,'sit',undefined,-.975],
    [1187,'sit',undefined,.918],[1191,'sit',undefined,-.691],[single,'sit',undefined,-.064,0,-.14],
    [whisky,'sit',undefined,-.375],[tryDoor,'walk',[.988,-.774]],[1232.436,'walk',[1.324,1.59]],
    [1232.596,'sit',[1.068,1.182],half],[pull,'sit',undefined,1.633],[sidestep,'sit',undefined,half,0,-.05],
    [1271,'walk',[.111,1.008]],[1271.493,'walk',[-2.161,1.149]],
    [lather,'idle',[-2.713,.783],mc,0,.186],[table,'idle',undefined,M],[challenge,'listen',undefined,T],
    [collapse,'brace'],[aid,'idle',undefined,M],[look,'walk'],[cover,'reach',[-.526,1.449],.417],
    [exit,'walk'],[1291.995,'idle',[.401,6.333],0])
  r.move(c,[company,'walk',[-.131,5.18]],[1016.244,'walk',[-1.377,1.427]],
    [1016.635,'idle',[-1.396,.186],[3.5,.76]],[1016.819,'listen',undefined,N],
    [strut,'walk'],[1048,'listen',[-.352,1.331],M],[1084,'walk'],[1095,'idle',[-1.432,-.584],mc],
    [share,'sit',[-.55,-1.691],.819],[point,'sit',undefined,-.908],[1132,'sit',undefined,.714],
    [whisper,'sit',[-.077,-1.69],1.18,0,.118],[callOut,'sit',[-.324,-1.679],-.299],
    [1161,'sit',undefined,.99],[1187,'sit',undefined,-.98],[1204,'sit',undefined,.057],[single,'sit',undefined,1.06],
    [tryDoor,'walk',[-.917,-.839]],[1232.781,'listen',[-1.092,.658],N],
    [table,'walk'],[quarrel,'idle',[-1.699,-.342],M],[aid,'run'],[look,'kneel',[-.322,-1.094],M],[exit,'kneel',undefined,M])
  r.show(c,company)
  r.move(mc,[photographer,'walk',[-.44,5.391]],[1028.227,'listen',[-1.831,1.619],N,0,.151],
    [1028.43,'walk'],[strut,'sit',[-3.441,.789],half],[frame,'sit',undefined,2.051,0,.033,-.231],
    [1074,'sit',undefined,2.01],[1084,'sit',undefined,1.551],[1129,'sit',undefined,1.223],
    [1132,'sit',undefined,T],[single,'sit',undefined,1.968],[1271.296,'sit',undefined,1.589,0,.17],
    [start,'walk',[-2.967,.788]],[look,'idle',[-1.477,2.817],M],[exit,'walk'],[1291.988,'idle',[-.21,7.477],0])
  r.show(mc,photographer,1291.988)
  r.move(wife,[photographer,'walk',[.622,5.714]],[1028.644,'listen',[-2.874,1.754],N],
    [strut,'idle',undefined,M],[point,'reach',undefined,c],[1129,'listen',undefined,mc],
    [1191,'listen',undefined,c],[single,'idle',undefined,N],[1260,'listen',undefined,M],
    [aid,'run'],[cover,'kneel',[1.405,-.911],M])
  r.show(wife,photographer)
  r.move(boy,[flat,'idle',[2.918,2.122],muslin],[feed,'walk'],[985.737,'idle',[.231,5.739],PI],
    [985.783,'walk'],[985.869,'walk',[-1.844,1.17]],[bureau,'kneel',[-2.581,-.944],PI],
    [1002.076,'walk'],[phoneCall,'idle',[-1.741,5.811],0])
  r.hide(boy,phoneCall)
  // The lift landing has its own traffic before the company comes up.
  // The janitor who takes the dinner order first sorts the lodgers' post.
  const lodger='A tenant on the landing', janitor='The janitor'
  actor(r.s,'guest',8.314,6.399,half,'listen',{name:janitor,color:'#665948'})
  actor(r.s,'lady',9.31,6.487,-half,'listen',{name:lodger,color:'#925f54'})
  r.move(janitor,[flat,'reach'],[985.208,'listen',undefined,lodger],[feed,'walk'],
    [985.81,'idle',[7.159,6.141],boy],[1002,'walk'],[1012,'idle',[9.413,6.278],half],
    [1232.184,'walk',[5.891,6.417]],[1232.241,'listen',[2.066,3.364],T],
    [tryDoor,'walk'],[1232.51,'idle',[.438,6.625]])
  r.hide(janitor,1232.51)
  r.move(lodger,[flat,'listen'],[985.208,'walk'],[feed,'walk',[6.566,6.534]],[bureau,'idle',[.13,7.418]])
  r.hide(lodger,bureau)
  r.join(janitor,lodger,flat,985.208,[8.814,1.091,6.415])
  const mail=fold(r,'Post for a neighbour')
  r.frame(p=>{mail.visible=p<bureau;r.follow(mail,p<985.153?janitor:lodger)})
  const seat=release(r,r.s.fixed.getObjectByName('Myrtle’s chair') as Group,3.54,.69)
  r.path(seat,[pull,3.54,.69],[1245.611,2.237,.956],[sidestep,2.101,.972])
  const second=put(r.s.live,chair(),1.068,0,1.182,half)
  r.block(second,.5,.5)
  r.reach(M,'left',pull,1245.561,()=>[seat.position.x+.168,1.031,seat.position.z+.323])
  const puppy=animal(r,'puppy'), terrier=r.object('The puppy sitting on the table')
  r.frame(p=>{
    terrier.visible=p>=table
    terrier.rotation.set(.041*sin(r.since(table)*.031),-.259*r.ease(p,challenge,collapse),0)
    puppy.body.visible=p<table
    if(p<feed||p>=kiss&&p<kitchen) {
      r.follow(puppy.body,p<feed?muslin:M,'leftHand')
      puppy.body.position.y-=.12
    } else {
      puppy.body.position.set(-2.403,.024,-1.545)
      puppy.body.rotation.set(0,.297,0)
    }
    puppy.animate(0,.4*sin(r.articulation),.157,.542*sin(r.articulation*3.744))
  })
  r.reach(muslin,'left',flat,feed,()=>r.local(muslin,.162,1.146,.306))
  r.reach(M,'left',kiss,kitchen,p=>r.local(M,.054,.494+.438*r.arc(p,kiss,kitchen),.331))
  const bottle1=bottle(r.s.live,0,0,0,false)
  hold(r,bottle1,T,bureau,phoneCall)
  const notes=fold(r,'Nick’s borrowed chapter',print.peter,.19,.24)
  hold(r,notes,N,read,company)
  r.reach(muslin,'right',phoneCall,out,()=>r.local(muslin,-.103,1.186,.023))
  phone(r,[1.93,-1.76],[phoneCall,out,muslin])
  r.reach(M,'right',pose,frame,()=>r.local(M,-.076,1.564,.137))
  expression(r,M,'smile',p=>p>=pose&&p<1074?.79:undefined)
  expression(r,M,'brow',p=>p>=1060&&p<1062?.669:undefined)
  r.reach(mc,'right',frame,1074,p=>r.local(mc,-.252+.398*r.arc(p,frame,1074),1.148,.367))
  const tray=prop(r,'Ice and mineral water')
  column(tray,metal(),.229,.023,0,0,0)
  bottle(tray,-.078,.012,-.041,false)
  column(tray,metal(0xd8d0b6),.069,.149,.08,.083,.061)
  r.reach(M,'left',returnTray,whisper,()=>r.local(M,.127,1.133,.372))
  hold(r,tray,M,returnTray,whisper,'leftHand')
  const list=fold(r,'Myrtle’s shopping list')
  hold(r,list,M,paper,1271,'leftHand')
  const cloth=prop(r,'Nick’s handkerchief')
  for(let i=-2;i<=2;i++)box(cloth,0xfff4d8,.097,.117,.019,.009*i,.008*i,-.003*i).rotation.z=i*.25
  hold(r,cloth,N,lather,table)
  r.reach(N,'right',lather,table,p=>r.local(mc,.059,1.132+.039*r.arc(p,lather,table),.135))
  r.frame(p=>{
    const patch=r.object(mc).getObjectByName('McKee’s lather')
    if(patch)patch.visible=p<1271.873
  })
  expression(r,mc,'blink',p=>p>=1271.296&&p<start?1:undefined)
  r.reach(T,'right',blow,collapse,p=>{
    const u=r.ease(p,blow,1288.501)
    const [x,y,z]=r.point(M,'head')
    return [mix(2.027,x+.092,u),mix(1.333,y+.019,u),mix(-.421,z+.003,u)]
  })
  r.frame(p=>{
    if(p<blow||p>=collapse)return
    for(let i=2;i<6;i++)for(let j=1;j<=3;j++)r.part(T,`f${i}${j}R`).rotation.x=0
  })
  for(const [id,name] of [[c,'Linen towel'],[wife,'Folded compress']]) {
    const cloth=prop(r,name)
    box(cloth,0xfffae8,.195,.121,.043,0,0,0)
    hold(r,cloth,id,aid)
  }
  const tattle=fold(r,'Town Tattle over the tapestry',print.tattle,.258,.349)
  hold(r,tattle,M,cover,r.end+1,'leftHand')
  r.reach(M,'left',cover,r.end+1,[.27,.616,-1.326])
  const hat=prop(r,'Nick’s straw boater')
  column(hat,0xe5bd71,.164,.008,0,0,0)
  column(hat,0xdfb365,.102,.107,0,.051,0)
  column(hat,navyTint,.104,.036,0,.02,0)
  hold(r,hat,N,exit)
  r.s.follow(kitchen,M,r.object(M))
  r.s.follow(1099,mc,r.object(mc),1.447)
  r.s.follow(returnTray,M,r.object(M))
  r.s.follow(lather,mc,r.object(mc),1.398)
  r.s.follow(aid,M,r.object(M),1.318)
  r.s.follow(exit,N,r.object(N))
  r.say([1016.809,N],[1016.879,c],[photographer],[1028.336,mc],[1028.694,wife],[strut],[1048,M],
    [1053,wife],[1055,M],[1058,wife],[1060],[1062,M],[1065,wife],[pose],[1074,mc],[1078,wife],[1081,mc],
    [rise],[1084,T],[1087,M],[1091],[1095,mc],[1097],[1099,mc],[1101,T],[1103,mc],[share],[1108,c],[1110,N],
    [1112,c],[1115,N],[1117,c],[1120,N],[1122],[1124,c],[point],[1129,wife],[1132,mc],[returnTray,T],[1139,M],
    [1141,T],[whisper],[1148,c],[1150,N],[1152,c],[1156,N],[callOut,M],[1161,c],[1165],[1168,c],[1171,N],
    [1173,c],[1176,N],[1178,c],[1180,N],[1182,c],[1187],[1191,wife],[1196,M],[1199,wife],[1201,M],[1204,c],
    [1206],[1208,M],[1212,c],[1214,M],[single],[1221,M],[1228,c],[whisky],[1232.184,T],[tryDoor,N],[1232.62],
    [1248,M],[1260],[1263,M],[1271],[quarrel,T],[1277.836,M],[blow],[aid,c,wife],[exit])
}
const navyTint=0x2a3951

const lift:Direction=r=>{
  const [invite,hand,snap,withdraw,agree]=r.script(
    [1302,'Lean toward Nick with a lunch invitation as the floor pointer descends.'],
    [1305,'McKee idly rests his left hand on the control knob.'],
    [1309,'The boy snaps around and reaches across to stop him.'],
    [1311,'Withdraw the hand and straighten with injured dignity.'],
    [1314,'Nick nods his acceptance as the car settles.'])
  r.move(mc,[invite,'listen',[.628,-.686],N],[hand,'listen',[1.061,-.912],1.987],
    [snap,'listen',undefined,boy],[withdraw,'idle',[.959,-.759],boy,0,-.056],[agree,'listen',undefined,N])
  r.move(N,[invite,'listen',[-.577,-.434],mc],[snap,'idle',undefined,boy],[agree,'listen',undefined,mc,0,.081])
  r.move(boy,[invite,'idle',[1.386,.123],PI],[snap,'argue',[1.384,-.191],mc],
    [withdraw,'walk'],[agree,'reach',[1.56,-.744],PI])
  const lever=r.object('Lift control')
  r.before(p=>{
    lever.rotation.z=.419*r.ease(p,hand,snap)*(1-r.ease(p,withdraw,agree))
    r.object('Descending floor indicator').rotation.z=-.989+1.964*r.ease(p,invite,1314.556)
  })
  const handle=()=>r.local(lever.name,.106,.161,.109)
  r.reach(mc,'left',hand,withdraw,handle)
  r.reach(boy,'right',agree,r.end+1,handle)
  r.say([invite,mc],[hand,N],[1307,mc],[snap,boy],[withdraw,mc],[agree,N])
}

const mckee:Direction=r=>{
  const [bed,sit,open,leaf,horse,bridge]=r.script(
    [1316,'Nick arrives beside the bed, still waiting for an explanation.'],
    [1316.416,'The photographer pulls himself upright against the pillows.'],
    [1316.738,'Open the great portfolio across both knees.'],
    [1319.278,'Peel up a corner of the first print.'],
    [1319.493,'McKee turns the next study toward Nick.'],
    [1319.773,'Expose the bridge photograph at the back.'])
  r.move(mc,[bed,'sit',[-2.194,-2.015],.526,.23,-.38],[sit,'sit',[-2.195,-1.637],.66,.146],
    [open,'read'],[horse,'read',undefined,1.078],[bridge,'sit',undefined,.962])
  r.move(N,[bed,'walk',[-.471,-.407]],[sit,'listen',[-.918,-1.462],mc],[leaf,'idle',undefined,mc,0,.127],
    [bridge,'listen',undefined,mc,0,.042])
  const portfolio=prop(r,'Photographic portfolio')
  box(portfolio,0x4c3024,.462,.331,.035,0,0,-.029)
  const cards=[open,leaf,horse,bridge].map((a,i)=>{
    const hinge=group(portfolio,-.203,0,.014-i*.003)
    const paper=fold(r,'Platinum print',[print.mother,print.sound,print.world,print.bridge][i],.408,.298)
    hinge.add(paper);paper.position.x=.203
    return {a,hinge}
  })
  r.frame(p=>{
    portfolio.position.set(...r.local(mc,0,.885,.387))
    portfolio.rotation.set(-.63,r.object(mc).rotation.y+PI,.01,'YXZ')
    for(const [i,{hinge}] of cards.entries()){
      const next=cards[i+1]
      hinge.rotation.y=next?-PI*r.ease(p,next.a,next.a+.124):0
    }
  })
  r.reach(mc,'left',sit,r.end+1,()=>r.local(mc,.207,.876,.388))
  r.reach(mc,'right',open,r.end+1,p=>r.local(mc,-.207+.093*r.arc(p,leaf,horse),.889,.391))
  r.say([1319,mc])
}

const penn:Direction=r=>{
  const [doze,eyes,wait,train]=r.script(
    [1322,'Stretch out half asleep along the slatted settee.'],
    [1322.398,'Stir and peer over the edge of the morning paper.'],
    [1322.745,'Drop the page against the knees and turn to the platform.'],
    [1322.897,'A traveller passes with his bag as Nick looks for the four o’clock.'])
  r.move(N,[doze,'idle',[1.488,.138],half,.586,-half],
    [eyes,'idle',[1.434,.136],half,.593,-1.48],[wait,'read',[.413,.103],-.24],
    [train,'sit',undefined,-.781])
  expression(r,N,'blink',p=>1-r.ease(p,doze,eyes))
  const paper=fold(r,'The morning Tribune',print.tribune,.346,.482)
  r.path(paper,[doze,-.117,.221,.727,1.49,-.85],[eyes,-.034,.343,.85,1.23,-.533],
    [wait,.356,.429,.911,-.24,-.638],[train,.292,.409,.677,-.67,-1.49])
  r.reach(N,'right',wait,r.end+1,()=>r.local(paper.name,-.151,.045,0))
  r.move('A departing passenger',[doze,'walk',[-8.116,-1.26]],[train,'walk',[1.71,-1.27]],[1322.999,'idle',[3.02,-1.238],PI])
}
export const book={ashes,garage,taxi,apartment,lift,mckee,penn}
