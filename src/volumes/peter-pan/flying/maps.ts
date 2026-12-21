import { ease, hold, peak, point, vec, type Direction } from '../direction'
import { animal } from '../fauna'
import { cos, guides, indicate, PI, sin } from './air'
import { flyingLagoon, relief } from './relief'

export function maps(d:Direction) {
  const start=d.cue(d.start,'The children stand in the landscapes of their own sleeping minds, just behind the turning charts.')
  const doctors=d.word(18,'Doctors','John tries to take the measure of his map as if he had a ruler.')
  const mind=d.word(18,'a child’s mind','Michael tries to put his finger on one particular thought.')
  const turn=d.word(18,'going round','All three maps escape the fingers at different rates.')
  const line=d.word(18,'zigzag lines','Wendy attempts to follow a red zigzag with the tip of her finger.')
  const fever=d.word(18,'temperature','Michael remembers the business of feeling a forehead.')
  const road=d.word(18,'roads','John corrects himself, tracing the road up the hill instead.')
  const colour=d.word(18,'splashes of colour','Turn up the hills like an open pop-up book.')
  const reef=d.word(18,'coral reefs','The little waves catch the light against the red branches.')
  const ships=d.word(18,'rakish-looking craft','A fleet of tiny ships goes about on different tacks.')
  const dens=d.word(18,'lonely lairs','Michael ducks low enough to try to look through the river tunnel.')
  const tailor=d.word(18,'tailors','The bright needle points through Wendy’s map.')
  const cave=d.word(18,'a river runs','John follows the river in at one end and looks for the other.')
  const heirs=d.word(18,'six elder brothers','He counts the seven little gold heads.')
  const hut=d.word(18,'hut fast going','Michael gently tips his island, threatening the last prop of the hut.')
  const lady=d.word(18,'hooked nose','He feels the end of his own nose.')
  const classDay=d.word(18,'first day at school','Now the household map presses up through the other one.')
  const needle=d.word(18,'needle-work','Wendy measures off a thread as long as both arms.')
  const verbs=d.word(18,'verbs','John recites a difficult lesson to his book.')
  const pudding=d.word(18,'chocolate pudding','Michael is suddenly much more interested in the map.')
  const ninety=d.word(18,'ninety-nine','Hold the mouth open for the doctor.')
  const pence=d.word(18,'three-pence','Wendy prices the little row of coins and touches a tooth.')
  const second=d.word(18,'another map','What belongs to the island, and what to the schoolroom? Tilt one through the other.')
  const still=d.word(18,'stand still','Try to clap the two maps together. They go on turning.')
  const vary=d.word(19,'vary','The three reliefs settle to a level; their separate games begin.')
  const birds=d.word(19,'flamingoes','A flight of pink wings goes round John’s lagoon.')
  const shoot=d.word(19,'shooting','He sights along one crooked finger, recoils and misses.')
  const pink=d.word(19,'had a flamingo','Michael has only the one bird, which stands its ground.')
  const lakes=d.word(19,'lagoons flying','Three jewelled lagoons take off and fly over it.')
  const hull=d.word(19,'upside down','A little boat turns over on John’s sand, open underneath.')
  const canvas=d.word(19,'wigwam','Michael’s tent gathers itself about the poles.')
  const house=d.word(19,'house of leaves','Wendy lays the tiny stitched roof with two careful hands.')
  const stitch=d.word(19,'sewn together','Take one last imaginary stitch.')
  const friend=d.word(19,'friends at night','Two narrow eyes peer out after dark.')
  const wolf=d.word(19,'pet wolf','A little snout comes under Wendy’s finger.')
  const family=d.word(19,'family resemblance','Slow all three maps and compare the capes.')
  const row=d.word(19,'in a row','Bring the three noses into perfect register.')
  const nose=d.word(19,'each other’s nose','The children look across the row, one after the other.')
  const shore=d.word(19,'magic shores','A coracle comes in on each slow tide.')
  const beach=d.word(19,'beaching','The bows slide up the sand at slightly different moments.')
  const surf=d.word(19,'sound of the surf','The children bend close to listen as to a shell.')
  const farewell=d.word(19,'land no more','Set the maps free again, just beyond the reach of the hands.')

  const john=d.actor('john',-1.46,.29), michael=d.actor('michael',0,.33), wendy=d.actor('wendy',1.46,.29)
  guides(d,wendy,michael)
  const dreams=[john,michael,wendy].map((a,i)=>{
    const map=relief(i)
    d.s.live.add(map.root)
    return {...map,a,level:[.73,.57,.81][i]}
  })
  const flight=[0,1,2].map(()=>animal(d.s,'flamingo'))
  const lone=animal(d.s,'flamingo'), pet=animal(d.s,'whelp')
  const pools=[0,1,2].map(()=>flyingLagoon())
  for (const b of flight) dreams[0].root.add(b.root)
  dreams[1].root.add(lone.root,...pools)
  dreams[2].root.add(pet.root)
  d.block((p,t)=>{
    const lift=hold(p,road,colour,second,still)
    const level=hold(p,family,row,nose,shore)
    for (const [i,{a,root,home,lesson,ship,boat}] of dreams.entries()) {
      const release=d.u(p,surf,farewell)
      const undulate=.055*sin(t*1.16+i)+.021*cos(t*2-i)
      const r=1-level
      root.position.set(a.x+r*.084*sin(t*.74+i),dreams[i].level+.36*release+r*undulate,
        a.z+.64+.008*i+.41*release+.052*sin(.93*t+i)*r)
      const spin=(t-d.phase(row))*[.32,-.42,.27][i]*(1-.86*level)
      root.rotation.set(.19+.19*lift+r*.062*cos(.7*t+i),spin*r,
        r*(.067*sin(1.09*t)+.19*peak(p,heirs,hut,lady)*Number(i===1)),'XZY')
      const build=d.u(p,[lakes,hull,canvas][i],[hull,canvas,house][i])
      home.visible=build>0
      home.scale.setScalar(.018+.982*build)
      home.rotation.z=i===0 ? PI*(1-build) : 0
      const emerge=hold(p,heirs,classDay,second,vary)+
        (i===2 ? peak(p,dens,tailor,cave) : i===0 ? peak(p,cave,heirs,hut) : 0)
      lesson.visible=emerge>0
      lesson.scale.setScalar(.02+.98*emerge)
      lesson.position.y=.07+.12*emerge+.021*sin(t*2)
      lesson.rotation.y=-spin*.37
      const sail=t*.57+i*1.8+1.93*d.u(p,reef,ships)
      ship.position.set(.433*cos(sail),.012+.004*sin(4*t),.431*sin(sail))
      ship.rotation.set(.073*cos(t),-sail,.21+.14*sin(t*2.16))
      const land=ease(t,d.phase(shore)+.36*i,d.phase(beach)+.51*i)
      boat.visible=p>=family
      boat.position.set(.057*i-.074,.012+.021*land+.003*sin(5*t),.477-.157*land)
      boat.rotation.set(-.24*land,PI+.21*sin(t),.15*cos(t*3.8)*(1-land))
      boat.scale.setScalar(.01+.99*d.u(p,family,row))
      a.watch(root,.73)
      a.watch(dreams[(i+1)%3].a,peak(t,d.phase(row)+.34*i,d.phase(nose)+.36*i,d.phase(shore)))
      a.mood.nod+=.17*peak(p,beach,surf,farewell)
      a.mood.bend+=.2*peak(p,shore,surf,farewell)
      a.mood.smile=.24+.32*peak(p,birds,friend,family)-.18*release
      a.mood.tilt=.17*sin(t*.68+i)*peak(p,mind,turn,line)
    }
    const flock=d.u(p,vary,birds)
    for (const [i,b] of flight.entries()) {
      const a=2.18*t+i*2.1
      b.root.visible=flock>0
      b.root.scale.setScalar(.083*flock)
      b.root.position.set(.13+.172*cos(a),.189+.043*i+.019*sin(t*4+i)+.16*peak(p,birds,shoot,pink),.112+.132*sin(a))
      b.root.rotation.set(.16*cos(a),-a,.43,'YXZ')
      b.sample({phase:t+i*.27,wings:1})
    }
    lone.root.visible=p>shoot
    lone.root.scale.setScalar(.121*d.u(p,shoot,pink))
    lone.root.position.set(.123,.013,.103)
    lone.root.rotation.y=-.59
    lone.sample({phase:t,pitch:-.34*d.u(p,pink,lakes)})
    for (const [i,pool] of pools.entries()) {
      const angle=t*2.19+i*2.1, rise=d.u(p,pink,lakes)
      pool.visible=rise>0
      pool.scale.setScalar(.89*rise)
      pool.position.set(.106+.162*cos(angle),.013+rise*(.29+.038*sin(angle*2)),.093+.19*sin(angle))
      pool.rotation.set(.24,-angle,.51*sin(angle))
    }
    const emerge=d.u(p,friend,wolf)
    pet.root.visible=emerge>0
    pet.root.scale.setScalar(.29*emerge)
    pet.root.position.set(-.136+.037*emerge,.04,.17+.078*emerge)
    pet.root.rotation.y=.52
    pet.sample({phase:t,stride:emerge*1.5,walk:sin(emerge*PI),pitch:-.39*peak(p,friend,wolf,family),
      bite:.31*peak(p,friend,wolf,family),tail:.83*emerge})
    john.watch(flight[0].root,peak(p,vary,birds,pink))
    john.mood.brow=-.54*peak(p,needle,verbs,pudding)
    john.mood.nod+=.15*peak(p,birds,shoot,pink)
    michael.watch(pools[0],peak(p,pink,lakes,hull))
    michael.mood.bend+=.44*peak(p,ships,dens,tailor)+.21*peak(p,verbs,pudding,ninety)
    michael.mood.jaw=.64*peak(p,pudding,ninety,pence)
    wendy.watch(pet.root,peak(p,friend,wolf,family))
  })
  d.contact((p,t)=>{
    const [j,m,w]=dreams
    for (const s of [-1,1]) {
      const side=s<0 ? 'right' : 'left'
      john.hand(side,john.local(s*.45,1.16,.31),peak(p,start,doctors,mind),.43)
      wendy.hand(side,wendy.local(s*.56,1.27,.24),peak(p,classDay,needle,verbs),.81)
      wendy.hand(side,wendy.local(s*.18,1.27,.38),peak(p,canvas,house,stitch),.58)
    }
    const v=.24*sin(14*t)+.14
    indicate(wendy,'right',point(w.root,v,.096,-.116),peak(p,turn,line,fever))
    indicate(michael,'right',point(m.root,.22,.12,.01),peak(p,doctors,mind,turn))
    indicate(john,'left',point(j.root,.01,.08,-.22),peak(p,fever,road,colour)+peak(p,tailor,cave,heirs))
    michael.hand('left',michael.at('head',.01,.132,.121),peak(p,line,fever,road),.23)
    michael.hand('right',michael.at('head',0,.012,.141),peak(p,hut,lady,classDay),.63)
    wendy.hand('left',wendy.at('lips',.047,0,.036),peak(p,ninety,pence,second),.75,.04)
    indicate(john,'right',point(flight[0].root),peak(p,birds,shoot,pink))
    indicate(michael,'left',point(pools[0]),peak(p,pink,lakes,hull))
    indicate(wendy,'left',point(w.home),peak(p,house,stitch,friend))
    const approach=peak(p,friend,wolf,family)
    if (approach) {
      // The whelp comes to her, and not by the same road as the hand.
      const target=wendy.at('armR').add(vec(-.02,-.15,.31))
      const hand=wendy.hand('right',target,approach,.54,.07)
      const meet=w.root.worldToLocal(hand).sub(w.root.worldToLocal(point(pet.jaw)))
      pet.root.position.addScaledVector(meet,approach)
    }
  })
}
