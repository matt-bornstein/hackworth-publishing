import { Box3, Mesh, Quaternion, SkinnedMesh } from 'three'
import { paint } from '../../../furniture/finishes'
import { pi, signs } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { animal } from '../fauna'
import { bed } from '../nursery/beds'
import { House } from '../nursery/workroom'
import { prop } from '../props'
import { aboard, pace } from './crossings'
import type { Square } from './dinner'
import { hinge, obstacle, origin, span } from './joinery'
import { omnibus } from './omnibus'

const {sin} = Math
const half = pi/2

/** The hat that gets away is the actual child's cap. All vertices in the
 * cutter's two pieces are rigid on the head; unbind only that one joint.
 * No second brim remains on the boy when the wind takes it. */
function looseCap(d:Direction,a:Performer,i:number) {
  const flying = hinge(d.s.live,'School cap in the wind')
  const offset = vec(0,0,0)
  const level = new Quaternion().setFromAxisAngle(vec(0,1,0),half)
  let landing=0
  return (u:number) => {
    const hat=a.part('School cap')
    hat.visible = u<=0
    flying.visible=!hat.visible
    if (!flying.visible) return
    if (!flying.children.length) {
      const box=new Box3()
      hat.traverse(o=>{
        if (!(o instanceof SkinnedMesh)) return
        const head=o.skeleton.bones.findIndex(b=>b.name==='head')
        const mesh = new Mesh(o.geometry,o.material)
        mesh.position.setFromMatrixPosition(o.skeleton.boneInverses[head])
        if (!o.geometry.boundingBox) o.geometry.computeBoundingBox()
        box.union(o.geometry.boundingBox!.clone().translate(mesh.position))
        mesh.castShadow=mesh.receiveShadow=true
        flying.add(mesh)
      })
      // Use one axis for the crown, lining and piping. Each has a very
      // different extent, but they do not pull apart when the cap spins.
      box.getCenter(offset)
      landing=.004+(offset.y-box.min.y)*a.scale
      for (const piece of flying.children) piece.position.sub(offset)
    }
    const lift=sin(pi*u)
    const head = a.at('head',offset.x,offset.y,offset.z)
    flying.position.copy(head).lerp(vec(18.33+i*.853,landing,-4.644-i*.671),u)
    flying.position.y += 1.575*lift
    flying.scale.setScalar(a.scale)
    a.part('head').getWorldQuaternion(flying.quaternion)
    flying.quaternion.slerp(level,ease(u,0,.384))
    flying.rotateY(3.86*u).rotateX(lift*.838).rotateZ(2*pi*u*(i?1:-1))
  }
}

/** Two quick views in at 14. The blue bows are tied to the footposts;
 * the long, loose ends flutter between the shoes and the counterpane. */
function beds(d:Direction) {
  const {s}=d
  const home = new House(s)
  return (['john','michael'] as const).map((name,i)=>{
    const frame=bed(home,name,true)
    frame.show(false)
    s.live.add(frame.body)
    const pivot=hinge(s.live,`Night · ${name}`,i?[-.123,0,-10.251]:[-3.472,0,-8.705])
    pivot.rotation.y=i?0:half
    pivot.add(frame.body,frame.cover)
    frame.cover.position.set(0,.55,0)
    frame.body.position.set(0,0,0)
    frame.body.rotation.y=frame.cover.rotation.y=0
    const block=obstacle(s,pivot,1.022,1.942)
    const posts=signs.map(k=>{
      const bow=hinge(pivot,'The blue bow',[k*.47,.821,.934],m=>{
        const tape=paint('batiste',0x6994bc)
        m.hoop(tape,origin,.025,.009)
        for (const p of signs) m.tube(tape,[[0,.004,.019],[p*.048,.035,.028],[p*.067,.01,.025],
          [p*.05,-.009,.023],[0,.004,.019],[p*.052,-.082,.029]],.006,7,23)
      })
      const ribbon = hinge(s.live,'Loose end of the ribbon',origin,m=>{
        m.patch(paint('batiste',0x789bc8),3,14,(u,t)=>
          [.017*(u-.5),t-.5,.016*sin(5*pi*t)*sin(pi*t)])
      })
      return {bow,ribbon,k}
    })
    function show(v:boolean) {
      pivot.visible=v
      block()
    }
    function tie(a:Performer,first:number,last:number) {
      for (const {bow,ribbon,k} of posts) {
        const w=k<0?first:last
        bow.visible=ribbon.visible=pivot.visible&&w>0
        if (!bow.visible) continue
        bow.scale.setScalar(w)
        const post=point(bow,0,0,.023)
        const toe=a.at(k>0?'footL':'footR',0,0,.085)
        span(ribbon,post,post.clone().lerp(toe,w))
      }
    }
    return {pivot,show,tie}
  })
}

export function practice(d:Direction,set:Square) {
  const start=d.cue(55,'The adopted six and the Darling boys on their first morning, looking up at the numerals.')
  const school=d.word(55,'went to school','Redistribute the line at the three arches. Slightly is confident he belongs first.')
  const three=d.word(55,'Class III','The majority to the left. A hand singles Slightly out from among them.')
  const slightly=d.word(55,'Slightly','He leaves the line with a bow that is meant to be noticed.')
  const four=d.word(55,'Class IV','Under the middle number he begins to salute; interrupted halfway.')
  const five=d.word(55,'Class V','One more move to the right, considerably less pleased.')
  const top=d.word(55,'top class','He looks for I high on the building; the others work it out.')
  const week=d.word(55,'Before they','A week at the desks. Jenkins minor knows where to put his elbows.')
  const goats=d.word(55,'what goats','A guilty look passes from the twins to Tootles; he stops writing.')
  const island=d.word(55,'on the island','John raises the chalk as if it were a sword. A glance from the front.')
  const late=d.word(55,'too late','Back to the slate, chastened. Each boy copies his neighbour.')
  const ordinary=d.word(55,'as ordinary','The twins finish together. Curly rubs out a mark and starts again.')
  const jenkins=d.word(55,'Jenkins minor','The last of them has adopted Jenkins’s very way of sitting.')
  const power=d.word(55,'power to fly','Two heels lift almost imperceptibly. The others are flat on the boards.')
  const loss=d.word(55,'left them','Put the chalk down. The rooftops are no longer within easy reach.')
  const first=d.word(55,'At first Nana','The corridor and green bedroom doors of 14, a memory of the first nights.')
  const tied=d.word(55,'tied their feet','Make the loops at the posts; let a pair of slippers come up with the covers.')
  const posts=d.word(55,'bed-posts','Pull the second bow into shape. Leave a yard of play for Michael.')
  const away=d.word(55,'fly away','Two hovering boys lift the ends straight; Nana looks up at them.')
  const night=d.word(55,'the night','They drift back down as softly as if they were in two boats.')
  const day=d.word(55,'diversions by day','Daylight: the rear step of a motor bus. Two sets of fingers on the brass.')
  const pretend=d.word(55,'pretend','Look down, put out a foot and make a great show of losing balance.')
  const fall=d.word(55,'fall off buses','Let go and float high over the road; the boys on the pavement wave back.')
  const later=d.word(55,'by and by','The same beds later; the bows hang as loosely as when Nana left them.')
  const tug=d.word(55,'ceased to tug','Neither sleeper stirs, although the dog nudges a shoe.')
  const bedAt=d.word(55,'in bed','Not even a twitch. Wait an extra beat for Michael.')
  const found=d.word(55,'found that','The later bus. Recreate exactly the reckless stance on the back step.')
  const hurt=d.word(55,'hurt themselves','The first foot slips and finds no buoyancy. This time the road is hard.')
  const letGo=d.word(55,'let go','The second boy loses the rail and lands beside his friend, on both hands.')
  const bus=d.word(55,'of the bus','The driver goes on. The passengers turn round at the thud.')
  const time=d.word(55,'In time','Get up, rubbing a shin. A gust lifts two school caps.')
  const fly=d.word(55,'even fly','Reach up after them, bend at the knees, spring and land where they began.')
  const hats=d.word(55,'their hats','The caps sail splendidly on without them.')
  const want=d.word(55,'Want of practice','Slightly starts demonstrating the shoulder movement. Nobody leaves the pavement.')
  const called=d.word(55,'they called it','John tries the old explanation on Michael, the least convinced.')
  const believe=d.word(55,'no longer believed','Let down one last hopeful elbow. Walk to fetch the caps.')

  const {s}=d
  const roles=['nibsSchool','tootlesSchool','curlySchool','twin1School','twin2School','johnSchool','michaelSchool','slightlySchool'] as const
  const boys=roles.map((role,i)=>d.actor(role,9.207+.694*(i%4),-4.948-.779*Math.floor(i/4),pi))
  const [nibs,tootles,curly,twin1,twin2,john,michael,boaster]=boys
  john.look('john'); michael.look('michael')
  const teacher=d.actor('lady',12.221,-6.27)
  const minor=d.actor('schoolboy',8.323,-5.68)
  const driver=d.actor('driver',0,0,half,'sit')
  const lady=d.actor('hostess',0,0,half,'sit')
  const man=d.actor('man',0,0,half,'sit')
  const transport=omnibus(s)
  const cots=beds(d)
  const nana=animal(s,'nana')
  const chalk=prop(s,'pencil')
  const flying=[nibs,boaster].map((a,i)=>looseCap(d,a,i))
  const guide=hinge(s.live,'The schoolboys')
  d.guide(guide)
  const bedtime=(p:number)=>p>=first&&p<day||p>=later&&p<found
  const playground=(p:number)=>p>=day&&!bedtime(p)
  const slip=(p:number,i:number)=>p<later?ease(p,pretend+i*.007,fall+.018)
    :ease(p,hurt+i*(letGo-hurt),bus+i*.009)
  const high=(p:number)=>hold(p,posts,away,night,day)
  const hatsAt=(p:number,i:number)=>pace(ramp(p,time+i*.007,want+i*.018),.135,.057)
  const miss=(p:number)=>peak(p,fly,hats,want)
  const position=(p:number)=>p<later ? -15.69+31.173*pace(ramp(p,jenkins,later),.13,.09)
    : 10.16+12.516*pace(ramp(p,bedAt,called),.14,.17)

  d.block((p,t)=>{
    const sleep=bedtime(p), room=p>=week&&p<first, street=playground(p)
    set.door14(1)
    const busX=position(p)
    transport.drive(busX)
    aboard(driver,transport.root,.438,.749,1.322)
    aboard(lady,transport.root,-.576,2.697,.661)
    aboard(man,transport.root,.579,2.697,-.172)
    driver.watch(point(transport.root,.28,1.31,7.478))
    for (const passenger of [lady,man]) {
      passenger.watch(nibs)
      passenger.mood.twist=1.172*peak(p,letGo,bus,time)
      passenger.mood.brow=.417*peak(p,hurt,bus,time)
    }
    minor.visible = teacher.visible = !sleep&&!street
    if (room) {
      teacher.place(8.8,-12.482,.236)
      teacher.watch(john)
      teacher.pose('argue',peak(p,goats,island,late))
      minor.place(6.377,-8.635,pi,.016)
      minor.pose('sit')
      minor.watch(vec(6.137,.63,-9.127))
    } else {
      teacher.place(12.221,-6.253,-.251)
      teacher.watch(boaster)
      teacher.pose('talk',hold(p,school,three,five,top),ramp(p,school,top))
      minor.watch(teacher)
    }
    cots.forEach(c=>c.show(sleep))
    nana.root.visible=sleep
    const next=ease(p,tied,posts), check=peak(p,later,tug,bedAt)
    const bow=hold(p,first,tied,posts,away)
    nana.root.position.set(-.593+.94*next-.47*ease(p,posts,away),0,-8.566-.212*check)
    nana.root.rotation.y=pi
    nana.sample({phase:t,stride:next*.94/.74,walk:sin(pi*next),
      pitch:-.161*bow-.334*high(p)+.113*check,
      turn:.135*peak(p,posts,away,night),bite:.151*bow,tail:.15})
    if (sleep&&bow) {
      const reach=point(cots[1].pivot,.94*next-.47,.821,.963).sub(point(nana.jaw))
      nana.root.position.addScaledVector(reach.setY(0),bow**4)
    }
    boys.forEach((a,i)=>{
      if (sleep) {
        a.visible = a===john||a===michael
        if (!a.visible) return
        const k=Number(a===michael)
        a.wear(k?'michael':'john')
        const level=high(p)*(.426-.083*k)
        const body=cots[k].pivot
        const q=point(body,0,.748+level,.496)
        a.place(q.x,q.z,body.rotation.y,q.y,-half+.072*level)
        a.rest()
        a.mood.lids=.93
        return
      }
      if (room) {
        const pair=Math.floor(i/2), x=[6.137,7.9,9.663,9.663][pair]+(i%2?.231:-.221)
        const z=pair===3?-8.635:-10.341
        const twitch=(i===0||i===7)?peak(p,jenkins,power,loss):0
        a.place(x,z,pi,.38-.45*a.scale+.063*twitch)
        a.pose('sit')
        a.watch(vec(x,.627,z-.398))
        a.watch(teacher,peak(p,island,late,ordinary))
        a.mood.tilt=(i%2?.06:-.073)*peak(p,week,goats,island)
        a.mood.bend=.221*hold(p,island+i*.004,ordinary,jenkins,loss)
        a.mood.twist=(i%2?.38:-.36)*peak(p,goats,island,late)
        a.mood.grief=.295*peak(p,week,goats,late)
        a.mood.nod=.106*peak(p,ordinary,jenkins,power)
        return
      }
      if (street) {
        const off=p>=found
        const lead=a===nibs||a===boaster
        if (lead) {
          const k=Number(a===boaster), drop=slip(p,k), foot=point(transport.root,1.057,.385,k?-2.54:-2.949)
          const onRoad=peak(p,bus,time,fly)
          const stopX=position(k?letGo:hurt)-2.799+.89*k
          const after=pace(ramp(p,called,55.997))
          const x=off?mix(foot.x,stopX,drop)+3.586*after:foot.x-.741*drop
          const z=mix(foot.z,-4.862-.68*k,drop)
          const h=off?.385*(1-drop**2)+.073*miss(p):.385+1.372*drop+.691*sin(pi*drop)
          a.place(x,z,turn(0,half,drop),h,off?0:1.014*drop,k?-.076*drop:.053*drop)
          if (off) {
            a.pose('crouch',hold(p,k?letGo:hurt,bus,time,fly))
            a.stride(after*3.586,hold(p,called,believe,55.977,55.998))
            a.pose('jump',.613*miss(p))
            a.mood.grief=.611*onRoad
            a.mood.bend=.234*onRoad
            a.watch(vec(15.86,1.769,-4.956))
            a.mood.lean=k?.127*peak(p,hats,want,called):0
          } else {
            a.fly(drop,.746)
            a.watch(tootles)
            a.mood.smile=.653
          }
        } else {
          const x=8.591+.716*i,z=-5.869-.103*(i%2)
          a.place(x,z,[busX-2.703,-2.876])
          a.watch(p>time ? michael : boaster)
          a.pose('yearn',.55*peak(p,pretend,fall,later))
          a.mood.brow=.49*peak(p,hurt,bus,time)
          a.mood.tilt=.13*peak(p,want,called,believe)
        }
        return
      }
      if (a===boaster) {
        a.route(p,[start,11.448,-4.823,pi],[slightly,10.573,-5.193,half],
          [four,12.371,-5.157,pi],[five,14.97,-5.146,pi],[top,14.826,-5.269,-2.028])
        a.pose('reach',.48*peak(p,slightly,four,five))
        a.mood.bend=.24*peak(p,three,slightly,four)
        a.mood.smile=.517*(1-ease(p,four,five))
        a.mood.grief=.386*ease(p,four,top)
        a.watch(vec(a.x,3.1,-7))
      } else {
        const row=Math.floor(i/4), file=i%4
        a.route(p,[start,9.389+.661*file,-5.656+.766*row,pi],
          [three,8.776+file*.602,-5.944+.702*row,2.286],
          [top,8.773+file*.602,-5.941+.703*row,1.749])
        a.watch(p<slightly?teacher:boaster)
        a.mood.brow=(i%2?.361:.236)*peak(p,slightly,five,week)
      }
    })
    if (room) {
      twin1.watch(twin2,peak(p,week,goats,island))
      twin2.watch(tootles,peak(p,week,goats,island))
      curly.watch(minor,peak(p,late,ordinary,jenkins))
    }
    if (street) {
      john.watch(michael,peak(p,want,called,believe))
      michael.mood.tilt=.18*ease(p,called,believe)
      michael.mood.nod=-.086*ease(p,called,believe)
    }
    chalk.visible=room
    guide.position.copy(sleep ? point(nana.jaw,0,.257,0) : boaster.local(0,1.813,0))
  })
  d.contact(p=>{
    for (const k of signs) {
      driver.hand(k>0?'left':'right',point(transport.wheel,k*.186,0,-.044))
    }
    if (chalk.visible) {
      for (const [i,boy] of boys.entries()) {
        const lesson=hold(p,week,goats+i*.007,ordinary,jenkins)
        const cross=peak(p,late,ordinary,jenkins)
        const write=sin(5*ramp(p,late,ordinary)*pi+i)
        const target=vec(boy.x+.074+.051*write*lesson,.711,boy.z-.358+.058*cross)
        if (boy===john) target.y+=.59*peak(p,goats,island,late)
        const grip=boy.hand('right',target,1,.72,.397)
        if (boy===john) {
          chalk.position.copy(grip)
          chalk.rotation.x=pi-.47-2.294*peak(p,goats,island,late)
        }
      }
    }
    cots[0].tie(john,1,1)
    cots[1].tie(michael,ease(p,first,tied),ease(p,tied,posts))
    for (const [i,boy] of [nibs,boaster].entries()) {
      if (playground(p)) {
        const hand=i?'left':'right'
        const rail=point(transport.root,1.02,1.417,i?-2.327:-3.153)
        boy.hand(hand,rail,1-ease(slip(p,i),0,.371),1,.93)
        boy.hand('right',boy.at('calfR',0,-.064,.019),peak(p,bus,time,fly),.381,.121)
      }
      flying[i](hatsAt(p,i))
    }
  })
}
