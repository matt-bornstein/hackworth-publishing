import { brass, gilt, ivory, paint, tone } from '../../../furniture/finishes'
import { front, oval, pi, radial, sequence, signs, type P } from '../../../furniture/workshop'
import { ease, hold, peak, point, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { crossing, join, pace } from './crossings'
import { controls, traction } from './future'
import { hinge, origin } from './joinery'
import { train } from './train'

const {sin,cos} = Math
const half=pi/2, west=-half

function bag(d:Direction,i:number) {
  const calf=paint('damask',[0x60382b,0x39251e,0x352527,0x6a4030][i])
  const w=.346+[.014,.048,-.015,.033][i]
  return hinge(d.s.live,'Little bag · '+(i+1),origin,m=>{
    m.mould(calf,origin,[
      [-.293,oval(w-.016,.123,.029)],[-.281,oval(w,.146,.027)],[-.151,oval(w,.134,.027)],
      [-.094,oval(w-.029,.097,.018)],[-.081,oval(w-.054,.027,.011)],
    ])
    m.outline(tone(calf,.68),[0,-.275,0],oval(w+.003,.148,.028),.0032,7)
    for (const k of signs) {
      m.rod(brass,[-w/2+.029,-.082,.014*k],[w/2-.029,-.082,.014*k],.0041)
      m.at([.076*k,-.072,0],front,()=>m.hoop(brass,origin,.014,.003,14))
      for (const side of signs) {
        m.bead(brass,[.412*k*w,-.291,.041*side],[.011,.007,.012])
        const x=.279*k*w
        m.tube(tone(calf,.72),[[x,-.089,.041*side],[x,-.146,.067*side],
          [x,-.241,.074*side],[x,-.279,.073*side]],.009,7,17)
        for (let j=0;j<17;++j) {
          const y=-.161-j*.0068, z=side*(.078+.006*j/17)
          m.rod(ivory,[x+.003,y,z],[x+.003,y+.003,z],.00054)
        }
      }
    }
    m.tube(calf,[[-.076,-.063,0],[-.059,-.004,0],[0,0,0],[.059,-.004,0],[.076,-.063,0]],.012,10,18)
    m.block(brass,[0,-.089,.032],[.043,.039,.011],.004)
    m.bead(gilt,[0,-.087,.04],.007)
  })
}

/** Orange blossom, a ribbon matched to the sash and one pink flower
 * poking beyond the others at precisely the angle of the nursery poppy. */
function flowers(d:Direction) {
  const myrtle=paint('batiste',0x356832), peach=paint('batiste',0xf89b9e)
  return hinge(d.s.live,'Wedding posy',origin,m=>{
    for (let j=0;j<18;++j) {
      const a=2.4*j, r=.097*Math.sqrt(j/18)
      const at:P=[r*sin(a),.218-.664*r,r*cos(a)]
      m.tube(myrtle,[[r*.16*sin(a),-.063,r*.16*cos(a)],[0,0,0],at],.0024,6,8)
      m.at(at,[.52*cos(a),a,-.32*sin(a)],()=>{
        radial(5,angle=>m.at(origin,[0,angle,0],()=>{
          m.patch(j===0?peach:paint('batiste',0xfff5db),9,9,(u,t)=>[
            (u-.5)*.029*(.058+sin(2.914*t)),.008*sin(t*1.873)+.005*(2*u-1)**2,.026*t,
          ])
          m.bead(gilt,[0,.011,.005],[.001,.004,.001])
        }))
        if (j>=8) m.patch(myrtle,6,12,(u,t)=>[
          (u-.5)*.034*(.08+sin(t*pi)),-.018+.012*cos(3*u)-.038*t,.065*t,
        ])
      })
    }
    m.turn(peach,origin,[[-.027,.022],[0,.021],[.037,.024],[.062,.021]],19)
    for (const k of signs) {
      m.tube(peach,sequence(24,i=>[.019*k+.014*sin(i*.29),.036-i*.012,.018+.043*i/24]),.005,6)
      m.tube(peach,[[.013*k,.039,0],[.064*k,.067,.024],[.082*k,.033,.021],[.014*k,.041,0]],.009,9,15)
    }
  })
}

function pew(a:Performer,x:number,row:number) {
  a.place(x,9.572+row*1.135,0,.494-.447*a.scale)
  a.pose('sit')
}

export function grown(d:Direction) {
  const start=d.cue(72,'It is the hour for the City. No one of the four takes a single step off the ground.')
  const done=d.word(72,'done for','The first twin checks his watch and quickens; the second almost passes him.')
  const worth=d.word(72,'scarcely worth','A greeting in passing. Angled umbrellas make room on the narrow pavement.')
  const twins=d.word(72,'the twins','The two near-identical profiles part at the counting-house door.')
  const nibs=d.word(72,'Nibs','He knows he is late. A small adjustment of the grip on his case.')
  const curly=d.word(72,'Curly','Last, having got his umbrella on the wrong side of the bag.')
  const office=d.word(72,'office','The four little bags clear the door. Two go to the left counter, two to the right.')
  const bagAt=d.word(72,'little bag','Down go the bags beside their respective owners, one after the other.')
  const umbrella=d.word(72,'an umbrella','Tilt the four ferrules out of the way; to work.')
  const driver=d.word(72,'Michael','Find him on the footplate of the engine Wendy imagined.')
  const engine=d.word(72,'engine-driver','Lift the regulator and give it steam. The crossheads follow him.')
  const title=d.word(72,'Slightly','Two sober figures come arm in arm along the pavement.')
  const lady=d.word(72,'lady of title','She turns her hand to the light, just enough to catch the stone.')
  const lord=d.word(72,'a lord','A low, entirely unnecessary bow to the lady, and a smaller one in return.')
  const judge=d.word(72,'that judge','A judicial figure advances from the court, not hurrying.')
  const wig=d.word(72,'in a wig','Incline the great white head to clear the air beyond the lintel.')
  const iron=d.word(72,'iron door','The red and white clear the black door and stop on the flags.')
  const tootles=d.word(72,'Tootles','The old rather anxious little smile, directly at Slightly.')
  const beard=d.word(72,'bearded man','John smooths his beard and gets down to the level of his two children.')
  const story=d.word(72,'any story','One child opens the book, the other waits. His mouth opens too, quite fruitlessly.')
  const children=d.word(72,'his children','Offer the book back apologetically. It has to be read, not remembered.')
  const johnAt=d.word(72,'once John','He spreads both hands. The boy, disappointed, sits back on his heels.')
  const wedding=d.cue(73,'At the wedding. Draw the eye to the two figures at the head of the aisle.')
  const white=d.word(73,'in white','The bride turns out on her husband’s arm, keeping the flowers clear of the sash.')
  const pink=d.word(73,'pink sash','They start down the aisle. The old boys turn in the pews as she comes by.')
  const strange=d.word(73,'strange','The bride glances towards the great west light. He checks his pace to match hers.')
  const absent=d.word(73,'Peter did not','For an instant leave space for someone to alight between them and the door.')
  const empty=d.word(73,'in the church','There is nothing in the upper light. The two draw together again.')
  const banns=d.word(73,'the banns','She goes through the church door of her own accord. He follows her lead.')

  const {s}=d
  const workers=(['twin1Grown','twin2Grown','nibsGrown','curlyGrown'] as const).map((role,i)=>{
    const x=9.42+i*.915, z=4.892+(i%2)*.827
    const a=d.actor(role,x,z,west)
    const left=i%2?-1:1
    const path=crossing([x,z],[8.608,z],[8.08+.372*left,6.192],
      [8.056+.378*left,7.481],[8.057+.376*left,9.01],[8.102+.548*left,11.982-1.098*i])
    return {a,path,bag:bag(d,i),stick:prop(s,'umbrella')}
  })
  const michael=d.actor('michaelGrown',33.062,5)
  const slightly=d.actor('slightlyGrown',12.154,5.064)
  const wife=d.actor('lady',12.137,5.786)
  const bench=d.actor('tootlesGrown',15.5,10.98,pi)
  const john=d.actor('johnGrown',18.978,5.489,-1.04)
  const girl=d.actor('pupil',18.041,5.81,1.774)
  const boy=d.actor('boy',18.479,4.776,.53)
  const bride=d.actor('wendyBride',23.331,16.842)
  const groom=d.actor('bridegroom',22.643,16.842)
  const priest=d.actor('man',23,17.913,pi)
  const book=prop(s,'book')
  const bouquet=flowers(d)
  const ring=hinge(s.live,'The titled lady’s ring',origin,m=>{
    m.hoop(gilt,origin,.009,.0018,16)
    m.bead(paint('prism',0x9acddb),[0,.003,.011],.006)
  })
  const stock=train(s)
  const guide=hinge(s.live,'After Neverland')
  d.guide(guide,'The boys grown up')
  d.guide(bride,undefined,true)
  const bend=(p:number)=>peak(p,lady,lord,judge)
  const come=(p:number)=>ease(p,umbrella,title)
  const shelf=(p:number,i:number)=>ease(p,office+.006*i,umbrella+.014*i)
  const cross=(p:number)=>pace(ramp(p,white,banns),.216,.18)
  const leave=(p:number)=>ease(p,empty,banns)
  d.block((p,t)=>{
    const married=p>=wedding
    bride.visible=groom.visible=priest.visible=bouquet.visible=married
    book.visible=!married
    ring.visible=!married
    const fire=hold(p,driver,engine,iron,tootles)
    stock.roll(-5.618+21.76*pace(ramp(p,engine,beard)),0,fire,t)
    const move=cross(p), lift=peak(p,pink,absent,empty)
    const pair=[bride,groom]
    pair.forEach((a,i)=>{
      const side=i?-1:1
      const delay=i?.215*leave(p):0
      a.place(23+side*(.324+.112*lift),16.842-10.88*move+delay,
        turn(-side*half,pi,ease(p,wedding,pink)),.012)
      a.stride(10.88*move-delay,hold(p,white,pink,empty,banns))
      a.mood.smile=.331+.088*leave(p)
      a.mood.brow=(i?.18:.35)*lift
      a.mood.tilt=(i?-.13:.095)*peak(p,wedding,white,pink)
      a.watch(pair[1-i],1-lift)
      a.watch(vec(23,7.22,7.11),lift)
    })
    priest.watch(bride)
    priest.pose('talk',1-ease(p,wedding,white))
    workers.forEach(({a,path,bag,stick},i)=>{
      bag.visible=stick.visible=!married
      if (married) {
        pew(a,i<2?20.402+i*.812:24.983+(i-2)*.829,2)
        a.watch(bride)
        a.mood.twist=(i<2?1:-1)*.68*ease(p,pink,empty)
        return
      }
      const walk=pace(ramp(p,start+.011*i,office+.003*i),.12,.214)
      const {x,z,yaw,distance,weight}=path(walk)
      a.place(x,z,turn(yaw,i%2?west:half,ease(p,curly,bagAt)))
      a.stride(distance,weight)
      a.pose('crouch',.811*peak(p,office+.003*i,bagAt+.009*i,driver+.009*i))
      a.mood.bend=.194*peak(p,office,bagAt,driver)
      a.mood.twist=.137*peak(p,done,worth,twins)*(i%2?-1:1)
      a.watch(i<2?workers[1-i].a:workers[i-1].a,peak(p,start,done,twins))
      a.watch(vec(8,1,7),hold(p,done,worth,twins,office))
      a.watch(vec(i%2?5.84:10.02,.8,z),ease(p,office,driver))
    })
    if (married) {
      guide.position.copy(bride.local(0,1.867,0))
      for (const [i,a] of [michael,john,bench,slightly,wife,girl,boy].entries()) {
        const x=[25.661,24.898,20.737,20.331,21.075,25.185,25.852][i]
        pew(a,x,[4,4,4,3,3,3,3][i])
        a.watch(bride)
        a.mood.twist=(x>23?-1:1)*.611*ease(p,white,strange)
        a.mood.smile=.361
      }
      return
    }
    traction(stock,michael)
    michael.mood.bend=.154*fire
    michael.mood.brow=.41*peak(p,driver,engine,title)
    const meet=come(p)
    slightly.place(14.082-2.489*meet,5.021,turn(west,0,ease(p,title,lady)))
    wife.place(14.136-2.489*meet,5.753,turn(west,pi,ease(p,title,lady)))
    for (const [i,a] of [slightly,wife].entries()) {
      a.stride(2.489*meet,sin(pi*meet))
      a.watch(i?slightly:wife)
      a.mood.smile=.374
      a.mood.bend=(i?.151:.321)*bend(p)
      a.mood.tilt=(i?-.15:.076)*bend(p)
      a.watch(bench,ease(p,iron,tootles))
    }
    bench.route(p,[start,15.5,11.526,pi],[title,15.5,10.972,pi],[judge,15.49,8.137,pi],
      [wig,15.493,7.364,pi],[iron,15.451,6.144,-2.241],[tootles,15.082,5.276,west])
    bench.mood.nod=.121*peak(p,judge,wig,iron)
    bench.mood.smile=.182*ease(p,iron,tootles)
    bench.watch(slightly,ease(p,wig,tootles))
    john.place(18.938,5.368,-1.421)
    john.pose('kneel',ease(p,tootles,beard))
    john.mood.bend=-.128*ease(p,tootles,beard)
    john.mood.jaw=.161*peak(p,beard,story,children)
    john.mood.brow=.581*peak(p,story,children,johnAt)
    john.watch(girl,1-ease(p,story,children))
    john.watch(boy,ease(p,story,children))
    boy.pose('crouch',.879*ease(p,children,johnAt))
    boy.mood.grief=.246*ease(p,story,johnAt)
    boy.watch(john); girl.watch(john)
    const focus=p<twins ? workers[0].a : p<nibs ? workers[1].a : p<curly ? workers[2].a :
      p<driver ? workers[3].a : p<title ? michael : p<judge ? slightly : p<beard ? bench : john
    guide.position.copy(focus.local(0,1.867,0))
  })
  d.contact(p=>{
    if (p>=wedding) {
      join(bride,'left',groom,'right',1,.526)
      const hand=bride.hand('right',bride.local(-.201,1.147,.269),1,.944)
      bouquet.position.copy(hand)
      bouquet.rotation.set(.34,pi,-.11+.12*peak(p,pink,strange,absent),'YXZ')
      return
    }
    controls(stock,michael)
    workers.forEach(({a,bag,stick},i)=>{
      const setDown=shelf(p,i)
      const raise=peak(p,twins,nibs,curly)*Number(i===2)
      const muddle=peak(p,nibs,curly,office)*Number(i===3)
      const hand=a.hand('right',a.local(-.312+.29*muddle,.798+.17*raise,.024+.284*muddle),.831,.928)
      const target=a.local(-.323,0,.312)
      target.y=.298
      bag.position.copy(hand).lerp(target,setDown)
      bag.rotation.set(.13*sin(6.28*a.steps)*(1-setDown),a.yaw,0,'YXZ')
      const grip=a.hand('left',a.local(.294,.872,.17),1,.934)
      stick.position.copy(grip)
      stick.rotation.set(pi-.19-.358*peak(p,done,worth,twins)-.227*setDown,a.yaw,.12,'YXZ')
    })
    const arm=hold(p,bagAt,umbrella,title,lady)
    join(slightly,'right',wife,'left',arm,.584)
    wife.hand('left',wife.at('chest',.077,.063,.211),peak(p,title,lady,lord),.24,.232)
    ring.position.copy(wife.at('f41L'))
    wife.part('f41L').getWorldQuaternion(ring.quaternion)
    john.hand('right',john.at('lips',0,-.034,.012),peak(p,tootles,beard,story),.48,.11)
    const held=girl.hand('right',girl.local(-.17,.984,.358),.867)
    book.position.copy(held)
    book.rotation.set(-.97,girl.yaw,.096,'YXZ')
    book.getObjectByName('cover')!.rotation.y=-2.874*ease(p,beard,story)
    john.hand('left',point(book,0,.071,.012),hold(p,beard,story,children,johnAt),.21,.092)
    for (const hand of ['left','right'] as const) john.hand(hand,john.local(hand==='left'?.442:-.442,.841,.358),
      ease(p,children,johnAt),.09,.079,vec(0,1,0))
  })
}
