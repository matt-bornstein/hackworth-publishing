import { Group, Mesh, MeshStandardMaterial, SkinnedMesh, Vector3 } from 'three'
import { brass, ivory, paint } from '../../furniture/finishes'
import { actorAt } from '../../world/acting'
import { group, put } from '../../world/workshop'
import { poulp } from './life'
import { A,C,L,M,N,arc,door,ease,mix,port,pulse,ramp,sea,type Sheet } from './log'
import { hold,parcel,property,show,track,weapon } from './rigging'
import { hatch, steamer } from './ships'
import { form, rope, zero } from './yard'

const {sin,cos,PI}=Math

export const poulps={
  legend(r) {
    const [,stings,,,picture,,answer,laugh]=r.script(
      [1,'The lost Antilles landing weighs on Ned',[C,'listen',L],[L,'sit'],[A,'sit']],
      [1.953,'Ned recoils from the pricking weed',[L,'sitTalk'],[C,'lower',L]],
      [3.198,'Conseil asks what dwells in the caverns',[C,'point',port],[A,'sitTalk']],
      [5,'Ned doubts such giants',[L,'sitTalk'],[C,'listen',L]],
      [6.478,'Show the sweep of a tentacle dragging a ship down',[C,'measure',L]],
      [10.439,'Touch a finger to the eye in proof',[C,'shade',L]],
      [14.338,'Reveal the church at Saint Malo',[C,'point',[0,-2.79]],[L,'sit',-2.613]],
      [17.534,'Ned throws his head back at the story of the picture',[L,'sitTalk'],[C,'bow',L]])
    const relief=put(r.s.live,steamer(true),...zero)
    relief.scale.setScalar(.034)
    show(r,relief,picture)
    track(r,relief,[picture,0,1.451,-2.734],[7,0,1.107,-2.681,0,-.641],[answer,0,1.061,-2.702])
    r.frame(p=>{
      r.part(L,'head').rotation.x-=.271*arc(p,laugh,18)
      r.part(L,'handR').rotation.x+=.231*arc(p,stings,2)
    })
  },
  alector(r) {
    const [,,,,boat,shot,knot,slide,sink]=r.script(
      [18,'Distinguish the painted legend from evidence',[A,'point',[0,-2.81]],[L,'listen',A],[C,'lower',port]],
      [18.626,'Mime an island walking back to sea',[A,'measure',C]],
      [20.651,'Compare measured museum skeletons',[A,'count',L],[L,'lower',A]],
      [22.576,'Aronnax recalls the dispatch boat off Tenerife',[A,'point',port],[C,'listen',A]],
      [24.133,'Run the Alector up beside the cuttlefish',[L,'shade',port]],
      [24.373,'The iron glances off the soft mantle',[A,'pull',port],[C,'brace',port]],
      [24.588,'Drop a running loop over the body',[L,'pull',port]],
      [24.719,'Let the noose slip towards the fins',[A,'lower',port]],
      [24.941,'The heavy body pulls free and disappears',[L,'brace',port],[C,'listen',A]],
      [27.363,'Ned asks its length',[L,'measure',A]])
    const ship=put(r.s.live,steamer(),...zero)
    ship.scale.setScalar(.063)
    const squid=poulp(r.s,[.531,1.331,-2.173],.246)
    squid.name='Tenerife study'
    const noose=put(r.s.live,form('Running noose',m=>m.hoop(rope,zero,.18,.009)),...zero)
    show(r,ship,boat,25);show(r,squid,boat,sink);show(r,noose,knot,25)
    track(r,ship,[boat,-1.471,1.371,-2.118],[shot,-.516,1.36,-2.124])
    track(r,squid,[shot,.561,1.26,-2.131],[slide,.371,1.258,-2.137],[sink,.514,.134,-2.367])
    track(r,noose,[knot,.381,1.671,-2.139],[slide,.371,1.336,-2.137],[sink,-.118,1.614,-2.148])
  },
  poulp(r) {
    const [,arms,eyes,mouth,name,run,disgust,cross,beak,color,draw,,renew]=r.script(
      [28,'Conseil studies the winding cliff through the port',[C,'lower',port,-.739,-2.788],[A,'listen',C],[L,'lower',A]],
      [30.57,'Count the eight weaving arms',[C,'count',port]],
      [32.394,'Indicate two unusually large eyes',[C,'point',port],[A,'listen',C]],
      [34.59,'Trace the shape of a parrot’s beak',[C,'measure',port]],
      [36.681,'Reveal a living relative of the Alector monster',[C,'point',port],[A,'listen',C]],
      [37.53,'Ned hurries to the window',[L,'run',port]],
      [39.11,'Aronnax turns and draws away in disgust',[L,'shade',port,.813,-2.939],[A,'brace',port,-.082,-1.709]],
      [39.25,'The green eyes track them in a sideways rush',[A,'shade',port]],
      [39.443,'Separate the two halves of the horny beak',[L,'point',port]],
      [39.661,'The mantle flushes from livid to reddish brown',[C,'lower',port]],
      [39.957,'Recover sufficiently to sketch it',[A,'study',port]],
      [41.287,'Ned singles out the unbroken tail',[L,'point',port]],
      [42.462,'Aronnax traces the possibility of regrowth',[A,'count',L]])
    const body=r.item('The poulp')
    track(r,body,[28,-5,1.219,-10],[arms,-2.213,1.61,-7.316],[eyes,-1.681,1.539,-7.021],
      [mouth,-.854,1.563,-7.243],[name,.049,1.549,-7.193],[run,.627,1.526,-7.371],[disgust,-.92,1.48,-7.137],
      [cross,2.126,1.619,-7.33,.51],[beak,.017,1.563,-7.13],[renew,1.713,1.641,-7.27])
    show(r,r.item('Second poulp'),42.879)
    const mantle=body.getObjectByName('Nautilus · Poulp mantle')!
    mantle.traverse(mesh=>{
      if(!(mesh instanceof Mesh)||!(mesh.material instanceof MeshStandardMaterial))return
      const material=mesh.material=mesh.material.clone()
      r.frame(p=>{
        const red=pulse(p,color,color+.157,draw,41)
        material.color.setRGB(.68+.321*red,.71-.343*red,.75-.412*red)
      })
    })
    property(r,A,'pen',draw)
    const paper=parcel(r,'pages')
    show(r,paper,draw);hold(r,paper,A,draw,43,'leftHand')
    r.reach(A,'right',p=>p>=draw?[.029+.064*sin(29*p),1.267,-2.016+.059*cos(19*p)]:undefined)
  },
  stopped(r) {
    const [,seven,jam,shock,,,enter,look,order,shut,,screw,axes]=r.script(
      [43,'More arms and eyes crowd the light',[A,'study',port],[C,'point',port],[L,'lower',port]],
      [43.16,'Count seven moving in procession',[C,'count',port],[A,'study',port]],
      [43.831,'A beak fouls the driving blades',[L,'listenUp',port]],
      [43.893,'The hull stops with a shudder',[A,'brace',port],[C,'crouch',port],[L,'brace',port]],
      [44,'Aronnax turns on the others',[A,'offer',L]],
      [45,'Ned senses the boat rising',[L,'listenUp',port]],
      [46.29,'Nemo enters with the lieutenant',[N,'walk',port,2.891,.841],[M,'walk',N,3.719,1.14]],
      [46.617,'Ignore the passengers to inspect the poulps',[N,'lower',port,.432,-2.876],[M,'listen',N,1.493,-2.179]],
      [46.721,'Give the second a quiet order',[N,'talk',M],[M,'walk',door]],
      [46.829,'Shut the panels and restore the light',[M,'lower',door,4.378,1.431],[A,'listen',N]],
      [48.367,'Announce the hand fight',[N,'warn',A,.517,-1.116],[A,'brace',N]],
      [51.363,'Nemo demonstrates the obstruction at the screw',[N,'measure',A]],
      [55.836,'Choose axes over the ineffective electric balls',[N,'strike',port],[L,'offer',N]],
      [57.364,'Accept the harpooner’s services',[N,'bow',L]])
    r.hide(N,43,enter);r.hide(M,43,enter);r.hide(M,shut)
    property(r,A,'pen',43,shock)
    const screwG=group(r.s.live,1.151,1.473,-6.148)
    screwG.name='Fouled screw'
    screwG.add(form('Four vanes',m=>{
      for(let i=0;i<4;i++)m.at(zero,[0,0,i*PI/2],()=>m.bead(brass,[.094,.341,0],[.143,.36,.026],19,11))
    }))
    r.frame(p=>{
      screwG.rotation.z=37*(Math.min(jam,p)-43)
      r.part(A,'head').rotation.x+=.09*arc(p,look,order)-.072*arc(p,screw,axes)
    })
    for(let j=0;j<7;j++){
      const body=j?poulp(r.s,[0,0,0],.529):r.item('The poulp')
      if(j)body.name=`Pursuer ${j}`
      show(r,body,43+j*.019,shut)
      const x=j?-8+j*2.3:1.11,z=j?-9-j*.53:-7.343
      track(r,body,[43,x-6,1.183,z-2],[seven,x-.873,1.366,z],[jam,x,1.537,z])
    }
  },
  inkCloud(r) {
    const [,arm,bolts,hatchAt,reach,chop,catchAt,lift,cry,rush,cut,sever,ink,blind,gone,invade,throwAt,beak,save,rise,thrust,,bow,clear,tears]=r.script(
      [58,'Follow Nemo up the central stair',[A,'walk'],[C,'walk'],[L,'lower',port],[N,'point',port],[M,'lower',N]],
      [59.126,'Take two axes; Ned seizes the harpoon',[A,'pull',port,.529,-.337],[C,'pull',port,1.334,.337],[L,'pull',port,-1.427,-.591]],
      [59.266,'The sailor above the ladder works the bolts',[N,'lower',port],[M,'shade',port]],
      [59.379,'Suckers rip the panel open',[A,'brace',port],[C,'crouch',port]],
      [59.519,'A curling arm slides down through the opening',[N,'pull',port,-.639,-1.376]],
      [59.636,'Nemo’s axe severs the first obstruction',[N,'strike',port]],
      [59.807,'Two arms drop around the sailor in front',[N,'brace',port],[L,'point',port]],
      [59.924,'Lift him off the iron plates',[N,'listenUp',port],[A,'shade',port]],
      [60.223,'Aronnax recognises the cry in French',[A,'clutch',port],[M,'strike',[4,-3]]],
      [60.592,'Nemo rushes to the nearest arm',[N,'run',port]],
      [60.679,'Sever one of the two restraining limbs',[N,'strike',port,-.368,-2.733],[A,'strike',[3,-2]],[L,'pull',port]],
      [61.121,'Leave the sailor swinging from one remaining arm',[N,'brace',port],[M,'run',port]],
      [61.324,'The two officers lunge as the animal jets ink',[N,'reach',port],[M,'strike',port,1.281,-2.737]],
      [61.407,'Shield every face in the black spray',[C,'shade',port],[L,'clutch',port],[A,'shade',port],[N,'clutch',port]],
      [61.49,'The cloud clears; the first animal and sailor are gone',[A,'lower',port]],
      [61.582,'New arms sweep in from both rails',[M,'strike',[6,-3]],[C,'strike',port],[L,'pull',port],[A,'brace',port]],
      [61.898,'A coiling arm topples Ned on the deck',[L,'sleep',0,.137,-.547],[A,'run',L]],
      [62.252,'Open the beak above the fallen Canadian',[N,'run',L],[A,'brace',L,.904,-1.242]],
      [62.58,'Nemo drives the axe between the jaws first',[N,'pull',[.134,-2],-.667,-1.837]],
      [62.727,'Pull Ned out of danger',[L,'kneel',port,-.111,-1.148],[N,'lower',L]],
      [62.879,'Ned rises and sinks his iron into the mantle',[L,'pull',port,.071,-1.637]],
      [63.357,'The captain returns the debt from Manaar',[N,'offer',L],[L,'listen',N]],
      [64.045,'Ned bows without answering',[L,'bow',N]],
      [64.328,'The last of the poulps withdraw below the waves',[C,'lower',sea],[M,'shade',sea],[A,'lower',N]],
      [64.813,'Nemo alone stares out through his tears',[N,'weep',sea,-.232,-2.972],[L,'lower',N],[A,'bow',N]])
    const primary=r.item('The poulp'),cloud=r.item('Ink discharge')
    show(r,primary,hatchAt,gone);show(r,cloud,ink,gone+.049)
    track(r,primary,[hatchAt,-.16,.384,-5.137],[lift,-.41,1.516,-4.861],[ink,-.08,1.137,-5.16],[gone,-1.61,-1.21,-9.331])
    const hinge=group(r.s.live,0,.041,-3.264)
    hinge.name='Seized panel'
    put(hinge,hatch(),0,0,.649)
    r.s.block(0,-2.62,1.422,1.421)
    const inward=primary.getObjectByName('Arm 0')!
    const tendril=put(r.s.live,form('Seizing limb',m=>{
      const skin=paint('satin',0x9c465c)
      m.rod(skin,zero,[0,1,0],.146,.103)
      for(let j=1;j<=17;j++)m.bead(ivory,[0,j*.054,.11],[.052,.024,.022],12,6)
    }),...zero)
    show(r,tendril,catchAt,gone)
    const coil=group(r.s.live)
    coil.name='Suction coil'
    coil.add(form('Paired suckers',m=>{
      m.hoop(paint('satin',0xb94c61),zero,.246,.071)
      for(let i=0;i<21;i++)m.bead(ivory,[.211*sin(i*.3),-.039,.211*cos(i*.3)],.026)
    }))
    show(r,coil,catchAt,gone)
    r.frame(p=>{
      hinge.rotation.x=-1.621*ease(p,hatchAt,hatchAt+.069)
      const victim=r.item('Sailor 1')
      const up=ease(p,catchAt,lift)
      victim.visible=p<gone
      victim.children[0].visible=p<catchAt
      victim.position.set(mix(-.166,.568*sin(18*p),up),up*(1.977+.213*cos(23*p))-.43*arc(p,bolts,hatchAt),-2.079-.137*up)
      victim.rotation.set(.186*up,PI,.363*sin(22*p)*up)
      if(victim instanceof Group)actorAt(victim)?.act(p<catchAt?'pull':'jump',p,1,{steps:0,stroke:ramp(p,catchAt,gone),snap:true})
      const face=victim.getObjectByName('Face')
      if(face instanceof SkinnedMesh)face.morphTargetInfluences![face.morphTargetDictionary!.speak]=
        .448*(arc(p,cry-.017,cry+.016)+arc(p,cry+.016,cry+.048))
      coil.position.copy(victim.getObjectByName('chest')!.getWorldPosition(new Vector3()))
      tendril.position.copy(primary.localToWorld(new Vector3(.14,0,.15)))
      const grip=coil.position.clone().sub(tendril.position)
      tendril.scale.y=grip.length()
      tendril.quaternion.setFromUnitVectors(new Vector3(0,1,0),grip.normalize())
      inward.rotation.x=.119-.24*arc(p,reach,chop)
      for(let i=0;i<8;i++){
        const armG=primary.getObjectByName(`Arm ${i}`)!
        armG.visible=p<(i===0?chop:i===1?cut:i===7?gone:cut+(sever-cut)*i/7)
      }
      cloud.position.set(.174,1.314,-4.38+2.563*ease(p,ink,blind))
      cloud.scale.setScalar(.03+6.32*arc(p,ink,gone+.049))
      r.part(A,'head').rotation.x-=.251*arc(p,cry,rush)
    })
    const foe=poulp(r.s,[.37,1.04,-3],.971)
    foe.name='Ned’s attacker'
    track(r,foe,[invade,-2,.89,-4],[throwAt,.127,1.24,-2.94],[beak,.13,.974,-2.564],[save,.104,.934,-2.512],[rise,.16,1.47,-2.962],[thrust,.173,1.424,-3.074],[bow,2,.17,-4.7],[clear,2,-2.62,-6.2])
    show(r,foe,invade,clear)
    for(let i=0;i<8;i++){
      const mass=poulp(r.s,[0,0,0],.755)
      mass.name=`Boarding poulp ${i}`
      const x=(i%2?1:-1)*(2.917+.99*i)
      show(r,mass,invade+.027*i,clear)
      track(r,mass,[invade,x,-.91,-7],[throwAt,x,.64,-3.54],[bow,x,.37,-3.417],[clear,x,-1.84,-6])
    }
    for(const id of [A,C,M,N,L] as const){
      const blade=weapon(r,id===L?'harpoon':'axe')
      blade.name=`Boarding weapon · ${id}`
      show(r,blade,arm,tears);hold(r,blade,id,arm,tears)
      r.frame(p=>{
        if(p<arm||p>=tears)return
        blade.rotateX((id===L?1.32:.612)+.721*arc(p,reach,chop)+.59*sin(p*21)*arc(p,cut,clear))
        if(id===N&&p>=beak&&p<rise){
          const jaws=foe.localToWorld(new Vector3(0,-.07,.61))
          const delta=jaws.sub(blade.position)
          blade.quaternion.setFromUnitVectors(new Vector3(0,1,0),delta.normalize())
        }
      })
    }
    r.reach(N,'right',p=>p>=save&&p<rise?[-.396,1.197,-1.911]:undefined)
    for(let j=2;j<=8;j++) {
      const axe=weapon(r,'axe')
      show(r,axe,arm,clear)
      r.frame(p=>{
        const extra=r.item(`Sailor ${j}`)
        if(extra instanceof Group)actorAt(extra)?.act('pull',p,1,{steps:0,stroke:arc(p,reach,clear),snap:true,
          right:new Vector3(-.179,1.218+.279*sin(p*26+j),.451)})
        extra.getObjectByName('rightHand')!.getWorldPosition(axe.position)
        axe.rotation.set(-.83-.67*sin(26*p+j),0,0)
      })
    }
    r.frame(p=>{if(p>=save&&p<rise)foe.getObjectByName('Upper beak')!.rotation.x=-.786})
  },
} satisfies Sheet
