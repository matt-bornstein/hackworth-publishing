import type { Mesh } from 'three'
import { brass, gilt, ivory, paint } from '../../../furniture/finishes'
import { front, oval, pi, sequence, signs, type P } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction } from '../direction'
import { letters } from '../london/atelier'
import { doghouse } from '../nursery/kennel'
import { House } from '../nursery/workroom'
import { prop } from '../props'
import { folded } from '../return/inside'
import { cab } from './cab'
import { pace } from './crossings'
import type { Square } from './dinner'
import { hinge, origin } from './joinery'

const {sin,cos} = Math
const half=pi/2
const deck=.731

/** Not a movable sticker: every stroke is laid behind the travelling nib.
 * In reverse the pen lifts and the page is as blank as when she brought it. */
function paper(d: Direction) {
  const card = hinge(d.s.live,'The autograph album',origin,m=>{
    m.block(paint('damask',0x286059),[0,-.011,0],[.209,.016,.158],.004)
    m.block(ivory,[0,-.002,0],[.202,.006,.153],.002)
    m.outline(gilt,[0,.001,0],oval(.189,.134,.007),.0011)
    for (let i=0;i<8;++i) m.at([-.097,0,i*.017-.059],front,()=>m.hoop(brass,origin,.006,.001,12))
  })
  const ink=paint('lacquer',0x242434)
  const mark=(u:number):P=>[
    -.079+.158*u+.007*sin(41.65*u),.0016,
    .018*sin(u*44)*(.58+.45*cos(u*11))+.005*cos(u*25)-.008*u,
  ]
  const path=sequence(76,i=>mark(i/75))
  const strokes=hinge(card,'George’s inscription',origin,m=>m.tube(ink,path,.00072,5))
  const nib=hinge(card,'The wet end of the signature')
  const line = strokes.children[0] as Mesh
  return {card, write(u:number) {
    line.geometry.setDrawRange(0,30*Math.floor(u*75))
    nib.position.set(...mark(u))
    return point(nib)
  }}
}

function stationery(d: Direction) {
  const news = hinge(d.s.live,'The better class of papers',origin,m=>{
    for (let i=0;i<4;++i) m.at([0,0,-.002*i],[.013*i,.003*i,0],()=>{
      m.block(ivory,origin,[.397,.467,.0017],.0005)
    })
    const type = paint('satin',0x54483c)
    for (let i=0;i<3;++i) for (let j=0;j<41;++j) {
      const y=-.211+.0086*j
      const x=(i-1)*.122
      m.block(type,[x,y,.0012],[.109-.035*Number(j%9===0),.0023,.00053])
    }
  })
  letters(news,'THE MORNING POST',[0,.193,.002],.354,.046,'#f9e6c4','#302c22')
  letters(news,'MR DARLING  •  AT HOME',[0,.153,.002],.354,.022,'#f9e6c4','#302c22')
  const invitation = hinge(d.s.live,'A dinner invitation',origin,m=>{
    m.block(ivory,origin,[.168,.112,.004],.002)
    m.at([0,0,.003],front,()=>{
      m.outline(gilt,origin,oval(.156,.101,.006),.0012)
      m.disc(paint('lacquer',0xa12029),[0,.001,.026],.014,.003,23)
      m.hoop(brass,[0,.003,.026],.009,.0011,17)
    })
  })
  letters(invitation,'AT HOME',[0,.021,.004],.112,.023,'#fbe8bf','#492a20')
  return {news,invitation}
}

export function cheers(d:Direction,set:Square) {
  const start=d.cue(17,'Out through 14, long bonnet end first, the two porters already under the four bails.')
  const carry=d.word(17,'was carried','The men turn sidelong and clear the kerb together. A head looks through the arch.')
  const inside=d.word(17,'in it','Hoist the last few inches above the edge of the slatted deck.')
  const load=d.word(17,'to a cab','Set the kennel down. The coachman waits for four hands to come away.')
  const depart=d.word(17,'conveyed','Start for the City. George keeps his head down under the ridge pole.')
  const office=d.word(17,'his office','Pull up by the counting-house. Match the outward journey to its reverse at six.')
  const home=d.word(17,'returned home','The return trip, cab coming from the office, arch still facing this side.')
  const six=d.word(17,'at six','Pull up level with 14 again. His hat is still clutched at the brim.')
  const will=d.word(17,'strength of character','Lift the head just far enough to see what they make of him.')
  const sensitive=d.word(17,'sensitive','His first instinct is to pull it in again. Fight that impulse.')
  const neighbours=d.word(17,'opinion of neighbours','One of the gentlemen moves for a better view. A lady follows him.')
  const surprise=d.word(17,'surprised attention','The boy comes up close and measures the fine house with both hands.')
  const torture=d.word(17,'suffered torture','One flash of colour. Let nothing else show.')
  const calm=d.word(17,'calm exterior','Straighten the shoulders, hold the smile quite still.')
  const young=d.word(17,'the young criticised','Listen with marked courtesy to the small expert on kennels.')
  const lifted=d.word(17,'lifted his hat','Raise the City hat in a wide salute, out through the opening first.')
  const ladyAt=d.word(17,'any lady','The little critic gives way to the lady. Bow carefully under the lintel.')
  const look=d.word(17,'looked inside','She peers in and bows just as low in return.')
  const quixotic=d.cue(18,'One ordinary journey becomes a procession: the rush hour on a later afternoon.')
  const magnificent=d.word(18,'magnificent','A clerk starts it, standing up on his toes to call to the others.')
  const news=d.word(18,'leaked out','The news jumps the causeway. Catch the first flutter of a handkerchief.')
  const heart=d.word(18,'great heart','The boy who thought it funny now takes a friend by the sleeve and runs.')
  const crowds=d.word(18,'Crowds','Close behind the cab, never abreast of the horse. Leave room at the step.')
  const cheer=d.word(18,'cheering','Three cheers from three distances. George lets the smile change at last.')
  const girls=d.word(18,'charming girls','Two girls overtake the rear wheel of the slowing carriage.')
  const climb=d.word(18,'scaled it','Climb the step and brace on the posts. The older girl produces an album.')
  const get=d.word(18,'to get','Catch a corner of the album in the light inside the arch. Lower the nib.')
  const autograph=d.word(18,'autograph','Write from the girl’s side. The ink stays when she takes the book away.')
  const interviews=d.word(18,'interviews','Look up to find the gentleman writing down everything he says.')
  const press=d.word(18,'class of papers','The folded paper opens with a flourish. Show the other man the column.')
  const society=d.word(18,'society','The boy makes way for a hostess. Her invitation has a seal.')
  const dinner=d.word(18,'to dinner','She offers the invitation directly to the occupant, never to his driver.')
  const add=d.word(18,'added','George takes the card. There is something else she wants to say.')
  const request=d.word(18,'Do come','A pause; then her hand describes the arch as part of the invitation.')
  const kennelAt=d.word(18,'in the kennel','He bows for them both.')

  const {s}=d
  const house=doghouse(new House(s),true)
  const rig=cab(d,true)
  const george=d.actor('georgeWaiting',0,-5.47)
  const hat=prop(s,'topper')
  hat.name='The City hat'
  hat.scale.setScalar(1.15)
  const porters=[d.actor('porter',.982,-5.59),d.actor('clerk',-.982,-5.59)]
  const lady=d.actor('lady',-3.99,5.39)
  const boy=d.actor('boy',1.78,5.33)
  const schoolboy=d.actor('schoolboy',7.64,5.305)
  const girl=d.actor('girl',7.73,4.826)
  const pupil=d.actor('pupil',8.52,5.023)
  const hostess=d.actor('hostess',-5.22,5.53)
  const man=d.actor('man',2.79,5.297)
  const reporter=d.actor('suitor',5.14,5.206)
  const interviewing=d.actor('admirer',4.09,5.188)
  const handkerchief=prop(s,'handkerchief'), pad=prop(s,'book')
  const autographBook=paper(d), pen=prop(s,'pen')
  const type=stationery(d)
  const guide=hinge(s.live,'The travelling kennel')
  d.guide(guide,'Mr. Darling')
  d.guide(guide,'The procession',true)
  s.view(-2.34,3.523,.183,-3.807,1.31)
  const lift=(p:number)=>hold(p,young,lifted,ladyAt,look)
  const trip=(p:number)=>pace(ramp(p,quixotic,girls),.186,.31)
  const autographAt=(p:number)=>ramp(p,autograph,interviews)
  const team=(p:number)=>1-ease(p,load,depart)
  const take=(p:number)=>ease(p,dinner,add)
  const mount=(p:number)=>hold(p,girls,climb,interviews,press)
  const sign=(p:number)=>hold(p,climb,get,interviews,press)
  d.block((p,t)=>{
    set.door14(1); set.window(1)
    const later=p>=quixotic
    const y=pace(ramp(p,start,load),.11,.36)
    const outward=pace(ramp(p,depart,office)), returning=pace(ramp(p,home,six))
    const reverse=p>=home
    const publicRun=trip(p)
    const x=later?13.49*(1-publicRun):reverse?8.17*(1-returning):8.17*outward
    const z=-1.217
    const energy=later?hold(p,quixotic,magnificent,crowds,girls)
      :peak(p,depart,(depart+office)/2,office)+peak(p,home,(home+six)/2,six)
    const yaw=reverse ? -half : half
    rig.drive(x+.186*(reverse?-1:1),z,yaw,reverse?13.49-x:x,energy,t)
    const heave=hold(p,carry,inside,inside+.008,load)
    const base=mix(.477+.018*sin(8*pi*y),deck,y)+.219*heave
    house.moveKennel(x,base,mix(-5.949,z,y),0)
    const kennel=house.kennel
    const release=1-team(p)
    porters.forEach((a,i)=>{
      const k=i?-1:1
      const place=point(kennel,.97*k,0,0)
      const free=ease(p,load,depart), move=ease(p,depart,office)
      a.place(mix(place.x,k*1.509,free)+k*move*1.5,
        mix(place.z,-3.07,free)-2.29*move,turn(-k*half,pi,release))
      a.stride(4.731*y+2.1*free+2.856*move,hold(p,start,carry,depart,office))
      a.pose('brace',.146*team(p))
      a.watch(point(kennel,0,.49,.23))
      a.mood.bend=.113*team(p)
      a.mood.brow=-.384*heave
      if (later && i) {
        a.place(10.84,-4.95,[x,z])
        a.pose('yearn',hold(p,quixotic,magnificent,news,heart))
        a.mood.jaw=.32*peak(p,quixotic,magnificent,news)
      }
    })
    const shy=peak(p,will,sensitive,neighbours)
    const polite=peak(p,lifted,ladyAt,look)+peak(p,request,kennelAt,18.998)
    const reach=sign(p)+hold(p,society,dinner,add,request)
    const where=point(kennel,0,.105,.495-.131*shy+.116*reach+.09*lift(p))
    george.place(where.x,where.z,0,where.y)
    george.pose('kneel')
    george.mood.bend=.258+.219*polite+.129*reach
    george.mood.tilt=.092*lift(p)-.078*sign(p)
    george.mood.flush=.419*peak(p,surprise,torture,calm)
    george.mood.lids=.24*peak(p,will,sensitive,neighbours)
    george.mood.grief=.25*(1-ease(p,torture,calm))
    george.mood.smile=.084+.262*ease(p,crowds,cheer)
    george.watch(george.local(0,.91,2))
    george.watch(p<young?boy:lady,hold(p,six,neighbours,look,quixotic))
    george.watch(girl,sign(p))
    george.watch(hostess,ease(p,press,dinner))

    if (!later) {
      boy.route(p,[start,1.78,5.33,pi],[neighbours,1.529,2.424,-2.58],[surprise,.091,.432,pi],
        [young,.031,.279,pi],[ladyAt,1.281,.691,-2.42])
      boy.watch(george)
      boy.pose('argue',peak(p,calm,young,lifted))
      boy.pose('brace',peak(p,neighbours,surprise,torture)*.54)
      lady.route(p,[start,-3.99,5.39,pi],[neighbours,-2.331,3.383,2.607],
        [calm,-.913,2.61,2.791],[lifted,-.899,.909,2.742],[look,-.126,.41,pi])
      lady.mood.bend=.31*ease(p,ladyAt,look)
      man.route(p,[start,2.79,5.297,pi],[neighbours,1.95,4.49,pi],[calm,1.618,1.739,-2.623])
    } else {
      const follow=pace(ramp(p,news,girls))
      const shift=pace(ramp(p,interviews,society))
      const call=peak(p,heart,crowds,cheer)
      const run = x+2.36+.742*(1-follow)
      boy.place(run+.351*shift,.44+shift,[x,z])
      schoolboy.place(run+.889,-.318,[x,z])
      man.place(run+.252,1.697,[x,z])
      interviewing.place(run+1.354,1.088,[x,z])
      for (const [i,a] of [boy,schoolboy,man,interviewing].entries()) {
        const w=hold(p,heart+i*.013,crowds+i*.012,cheer+i*.019,girls+.04)
        a.stride(13.49*publicRun,energy,i!==2)
        a.pose('yearn',.48*w,ramp(p,heart,girls))
        a.mood.jaw=.45*w
        a.mood.smile=.52
        a.watch(george)
      }
      boy.mood.bend=.182*call
      lady.place(-1.112,1.973,[x,z])
      const up=mount(p), catchUp=ease(p,cheer,climb)
      for (const [i,a] of [girl,pupil].entries()) {
        const side=i?1:-1
        a.place(x+mix(2.112+i*.61,.361*side,catchUp)+side*.811*shift,
          z+mix(1.879+i*.616,1.139,up),turn(-half,pi,catchUp),.385*up)
        a.stride(13.49*publicRun+2.1*catchUp+.911*shift,Math.max(energy,.71*peak(p,cheer,girls,climb)),true)
        a.pose('crouch',.413*peak(p,girls,climb,get))
        a.mood.bend=.14*up
        a.mood.smile=.462
        a.watch(george)
      }
      reporter.route(p,[quixotic,14.391,5.199,-half],[crowds,5.592,3.464,-2.194],
        [girls,1.699,2.745,-2.516],[interviews,.867,1.678,-2.817],[society,1.336,1.713,1.621])
      reporter.pose('read',hold(p,cheer,girls,interviews,press))
      reporter.watch(interviewing,ease(p,interviews,press))
      hostess.route(p,[quixotic,-5.22,5.53,pi],[press,-.751,2.912,2.867],
        [society,-.08,.981,pi],[dinner,0,.366,pi],[kennelAt,.204,.693,pi])
      hostess.mood.bend=.108*peak(p,society,dinner,add)
      hostess.pose('talk',ease(p,dinner,request),ramp(p,add,kennelAt))
    }
    for (const who of [girl,pupil,hostess,schoolboy,reporter,interviewing]) who.visible=later
    lady.watch(george); man.watch(george); hostess.watch(george)
    handkerchief.visible=later
    pad.visible=later
    type.news.visible=p>=interviews
    type.invitation.visible=p>=society
    autographBook.card.visible=later
    pen.visible=p>=climb&&p<press
  })
  d.contact(p=>{
    const {kennel}=house
    porters.forEach((a,i)=>{
      const k=i?-1:1
      for (const end of signs) a.hand(k===end?'left':'right',point(kennel,.67*k,.502,.467*end),team(p),1,.84)
    })
    folded(george,1)
    const tip=lift(p)
    const hatAt=point(kennel,.197+.036*tip,.482+.373*tip,.847+.285*tip)
    const hand=george.hand('left',hatAt,1,.721,.554)
    hat.rotation.set(.14+.341*tip,.13,-.059-.36*tip,'YXZ')
    hat.position.copy(hand).sub(point(hat.getObjectByName('brim')!).sub(hat.position))
    const autographing=autographAt(p)
    const album=autographBook.card
    const accept=sign(p)
    const handle=girl.hand('left',point(kennel,-.223,.691,1.071),accept,.51)
    album.position.copy(handle).add(vec(.051,.014,-.043))
    album.rotation.y=.11
    pupil.hand('right',point(rig.root,-.895,1.011,-1.104),mount(p))
    const wet=autographBook.write(autographing)
    pen.rotation.set(pi-.634,0,-.103)
    const nib=vec(0,.048,0).applyQuaternion(pen.quaternion)
    const held=george.hand('right',wet.clone().sub(nib),accept,.981,.742)
    pen.position.copy(held)
    const cloth=boy.hand('left',boy.local(.392,1.578+.184*peak(p,news,heart,cheer),.217),
      hold(p,magnificent,news,cheer,girls))
    handkerchief.position.copy(cloth)
    handkerchief.rotation.z=.376*sin(2*pi*3*ramp(p,news,cheer))
    pad.position.copy(reporter.grip('left'))
    pad.rotation.set(-.664,reporter.yaw,0,'YXZ')
    pad.getObjectByName('cover')!.rotation.y=-pi*hold(p,girls,autograph,interviews,press)
    type.news.position.copy(interviewing.grip('right')).add(vec(0,.192,0))
    type.news.rotation.set(-.218,interviewing.yaw+.683,0,'YXZ')
    const offer=hostess.hand('right',point(kennel,-.08,.705,1.11),hold(p,society,dinner,add,request),.513)
    const accepted=george.hand('right',offer.clone().lerp(point(kennel,0,.632,.91),ease(p,add,request)),take(p),.576,.431)
    type.invitation.position.copy(offer).lerp(accepted,take(p))
    type.invitation.rotation.x=-.85*ease(p,dinner,request)
    guide.position.copy(george.at('eyeL')).add(vec(0,.293,0))
  })
}
