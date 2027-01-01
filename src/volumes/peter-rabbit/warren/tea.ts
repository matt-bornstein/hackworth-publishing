import { DoubleSide, Mesh, MeshStandardMaterial, Vector3, type Object3D } from 'three'
import type { Rabbit } from '../../../cast/peter-rabbit/rabbits'
import { pi, sequence, tau, type P } from '../../../furniture/workshop'
import { at, ease, hold, mix, pulse, type Play } from '../play'
import type { Visit } from '../story'
import { restPaw, type bed } from './bed'
import { carve, cream, daisy, half, honey, origin, working, type Home } from './bench'
import { grip, place, socket, world, xyz, type Family } from './company'
import { hanging, saucer } from './linen'
import { cup, cupGrip, kettle, kettleGrip, spoon, spoonGrip, spout, tea } from './service'

const { cos, sin }=Math
const ill=at(33,'not very well'), evening=at(33,'evening.')
const lift=at(34,'mother'), set=at(34,'put'), lay=at(34,'to bed'), settle=at(34,'bed,')
const make=at(34,'made'), flower=at(34,'camomile'), brewed=at(34,'tea;')
const give=at(34,'gave'), dose=at(34,'dose'), swallow=at(34,'Peter!')
const one=at(35,'table-spoonful'), taken=at(35,'taken'), sleep=at(35,'bed-time')
const spoonLip:P=[0,-.0015,.056]

const cues:Play['cues']=[
  [33,'A damp little rabbit at the foot of the bed. One paw presses his stomach.'],
  [at(33,'Peter'),'His ears fall against his back. Mother bends to look at him.'],
  [ill,'He doubles up. A tremor runs through both paws; Mother catches him under the arm.'],
  [evening,'She backs him up to the striped valance. The sisters stop at the warm patch by the fire.'],
  [34,'The white quilt is rolled at the foot, leaving both pillows clear.'],
  [lift,'Mother gathers his weight, the long hind feet trailing.'],
  [set,'The heels clear the end of the bed. She guides him across the ticking.'],
  [lay,'The back of his head sinks into the flanged pillow. She takes a corner of the quilt.'],
  [settle,'Up comes the counterpane; the paws appear over its rolled edge.'],
  [make,'She turns to the fire. One paw goes to the hanging kettle and the other to the pink-rimmed cup.'],
  [at(34,'some'),'The wooden bail slips off the hook. The cup comes under the spout.'],
  [flower,'Camomile flowers turn in the amber stream. The youngest sister stretches to see.'],
  [brewed,'The last trickle stops; Mother returns the kettle to its chain.'],
  [at(34,'she gave'),'She takes the spoon out of the steeping cup and turns to the little bed.'],
  [give,'A single spoonful clears the rim. She holds it level and cools it with a breath.'],
  [dose,'Peter raises his head; the spoon crosses from the cup to his chin.'],
  [swallow,'The silver lip touches his mouth and tilts; he swallows.'],
  [35,'One: she lifts the empty measure away. His ears twitch at the taste.'],
  [one,'She shows him the length of the silver spoon. His sisters watch the bowl come down.'],
  [at(35,'to be'),'The empty spoon goes back into the cup; the sisters turn together towards supper.'],
  [taken,'Mother puts both down on the round saucer and frees her paw.'],
  [sleep,'A last tuck at the striped edge. His eyes close and stay closed.'],
]

/** Narrow, half-transparent curls, cut in three dimensions rather than
 * billboards. Their rise, like the stream itself, stops with the reading. */
function steam(parent:Object3D) {
  const veil=new MeshStandardMaterial({transparent:true,vertexColors:true,opacity:.19,
    depthWrite:false,side:DoubleSide,roughness:.91})
  const curls=sequence(4,i=>{
    const g=socket(parent,'Camomile steam',[.028*sin(i),0,.038*cos(i)])
    carve(g,m=>m.patch(cream,3,34,(u,v)=>{
      const a=v*9+i*1.68, r=.011+.04*v+.007*cos(11*v)
      return [r*cos(a)+(u-.5)*.052*sin(v*pi),v*.251,r*sin(a)+(u-.5)*.028*sin(a),1,u,v]
    }))
    const wisp=g.children[0] as Mesh
    wisp.material=veil
    wisp.castShadow=wisp.receiveShadow=false
    return g
  })
  return (t:number, amount:number)=>{
    veil.opacity=amount*.186
    curls.forEach((g,i)=>{
      g.visible=amount>0
      g.rotation.set(.117*sin(t*2+i),t*1.17+i,.211*cos(t*2+i))
      g.scale.set(.91+.14*sin(t*3+i),.76+.29*cos(t*2.7+i),1)
    })
  }
}

function medicine(h: Home) {
  const pot=working(h,'The hooked kettle',kettle,hanging)
  const bail=socket(pot,'Kettle · wooden bail',kettleGrip)
  const lip=socket(pot,'Kettle · pouring lip',spout)
  const china=working(h,'The pink-rimmed cup',cup,saucer)
  const handle=socket(china,'Cup · ear',cupGrip)
  const level=socket(china,'Camomile · tea level',[0,.023,0])
  carve(level,m=>m.disc(tea,origin,.085,.002,43))
  const bloom=socket(china,'Bruised yellow centres',[0,.026,0])
  carve(bloom,m=>{
    for(let j=0;j<5;++j) m.at([.047*sin(j*tau/5),0,.047*cos(j*tau/5)],[-half,0,.011*cos(j)],()=>{
      if(j%2) m.bead(honey,origin,.006)
      else daisy(m,origin,.014)
    })
  })
  const mist=steam(bloom)
  const flow=working(h,'Kettle · the amber stream',m=>{
    m.patch(tea,13,16,(u,v)=>{
      const r=.007+.0015*sin(17*v)+.004*v**11
      return [r*sin(tau*u),v,r*cos(tau*u),.83+.12*cos(tau*u),u*.071,.2*v]
    },true)
  })
  const measure=working(h,'One table-spoonful',m=>spoon(m))
  const shank=socket(measure,'Medicine · chased handle',spoonGrip)
  socket(measure,'Medicine · silver lip',spoonLip)
  const sip=socket(measure,'The single dose',[0,-.004,0])
  carve(sip,m=>m.bead(tea,origin,[.033,.007,.048],23,8))
  return {pot,bail,lip,china,handle,level,bloom,mist,flow,measure,shank,sip}
}

type Medicine=ReturnType<typeof medicine>

function patient(peter:Rabbit,p:number,t:number,sip:number) {
  const walk=ease(p,33.159,evening)
  const ache=pulse(p,33.27,ill,evening), shake=hold(p,33.36,ill,33.615,evening)
  const up=ease(p,lift,set), over=ease(p,34.086,34.184), lie=ease(p,34.142,lay)
  const swallowIt=pulse(p,34.897,swallow,35.071)
  const shudder=shake*sin(24*t)
  const rest=1.183*lie-.117*sip
  place(peter,11.956+.166*walk+.237*over+.018*shudder,.559-.59*walk-.911*over,
    -.941+.618*walk+.274*lie, .839*up-.239*ease(p,34.149,34.239),rest)
  const blanket=ease(p,34.218,34.291)
  const paws=(k:number):P=>grip(peter,[k*.072,.453+.014*shudder,.189],
    xyz(...restPaw(k,sip)),blanket)
  peter.pose({phase:t,coat:'bare',wet:.53*(1-ease(p,33,34.91)),hop:sin(pi*walk)*.46,
    steps:walk*.616/peter.stride,lean:(1-up)*(.202+.414*ache),cry:.32*shake,
    turn:-.162*(1-over)-.211*sip,pitch:mix(.173+.193*ache,.538,lie)-.092*sip+.044*swallowIt,
    blink:.64*ache+.64*pulse(p,34.15,lay,34.494)+.91*pulse(p,swallow,35.039,35.2)+ease(p,35.524,sleep),
    ears:(.37+.528*ache)*(1-over)+.114*lie+.19*pulse(p,35.01,35.12,35.255),
    chew:hold(p,34.84,34.916,35.044,35.136),gripL:paws(1),gripR:paws(-1)})
}

/** The first movement is along the bed, the second to the hearth and
 * back. The hands pass from Peter to the hem, kettle, cup and spoon. */
function motherAt(mother:Rabbit,p:number) {
  const walk=ease(p,33.139,evening), back=ease(p,lift,34.202), tuck=ease(p,34.196,34.298)
  const fire=hold(p,34.273,34.394,34.618,34.779)
  const tray=hold(p,35.487,35.743,35.798,35.979)
  const tend=ease(p,35.818,36)
  const yaw=1.164+.371*walk-.193*back+1.752*fire+1.652*tray-.146*tend
  const x=11.362+.166*walk+.076*back-.589*fire-.214*tray
  const z=.313-.439*walk-.582*back-.548*tuck-.169*fire-.046*tray
  place(mother,x,z,yaw)
  return {yaw,walk,back,tuck,fire,tray}
}

function pour(m:Medicine,p:number,t:number,r:Rabbit,yaw:number) {
  const raise=hold(p,34.404,34.47,34.551,34.626)
  const tip=hold(p,34.433,34.487,34.546,34.592)
  m.pot.position.set(...hanging).lerp(xyz(10.606,.963,-1.806),raise)
  m.pot.rotation.z=-.805*tip
  const pick=hold(p,34.404,34.468,35.583,35.727)
  const returning=ease(p,34.573,34.705)
  const carrier=xyz(11.02,.707,-1.794).lerp(world(r.root,[-.122,.761,.442]),returning)
  m.china.position.set(...saucer).lerp(carrier,pick)
  m.china.rotation.y=(yaw-pi)*pick
  const brew=ease(p,flower,brewed), used=ease(p,34.691,34.77)
  m.level.visible=brew>0
  m.level.position.y=.027+.081*brew-.011*used
  m.level.scale.setScalar(.669+.39*brew-.064*used)
  m.bloom.position.y=m.level.position.y+.003
  m.bloom.rotation.y=brew*3.74+used*.57
  m.mist(t,brew*(1-ease(p,35,36.48)))
  const reach=world(m.level).sub(world(m.lip))
  m.flow.position.copy(world(m.lip))
  m.flow.visible=p>flower && p<brewed
  const width=hold(p,flower,34.476,34.539,brewed)
  m.flow.scale.set(width,reach.length(),width)
  m.flow.quaternion.setFromUnitVectors(xyz(0,1,0),reach.normalize())
}

/** Keep the lip, not the bowl's centre, on the moving mouth. Lift clear
 * of the rolled edge of the cup before sweeping the spoon across the bed. */
function dosePeter(m:Medicine,peter:Rabbit,p:number) {
  const dip=hold(p,34.649,34.683,34.705,34.766)
  const high=hold(p,34.694,34.787,35.323,35.484)
  const travel=hold(p,dose,34.913,35.026,35.286)
  const tilt=pulse(p,34.913,35,35.084)
  m.measure.rotation.set(mix(.877,.035,high)-.213*dip+.31*tilt,
    mix(half+m.china.rotation.y,2.236,high),0,'YXZ')
  const rest=world(m.china,[.015-.023*dip,.068+.21*high-.011*dip,.012])
  const to=world(peter.mouth).sub(new Vector3(...spoonLip).applyQuaternion(m.measure.quaternion))
  m.measure.position.lerpVectors(rest,to,travel)
  m.measure.position.y+=.024*sin(pi*travel)
  const filled=hold(p,34.671,34.722,34.929,35.047)
  m.sip.visible=filled>0
  m.sip.scale.set(Math.sqrt(filled),filled,Math.sqrt(filled))
  m.sip.position.z=.043*tilt
}

function tend(b:Family,m:Medicine,edge:P,p:number,t:number) {
  const {peter,mother}=b
  const {yaw,walk,back,tuck,fire,tray}=motherAt(mother,p)
  pour(m,p,t,mother,yaw)
  dosePeter(m,peter,p)
  const support=hold(p,33.315,ill,34.139,34.195)
  const linen=hold(p,34.149,34.192,34.3,34.373)+hold(p,35.786,35.962,36.41,36.816)
  const hook=hold(p,34.319,34.399,34.63,34.672)
  const liftCup=hold(p,34.317,34.402,35.728,35.843)
  const measure=hold(p,34.621,34.677,35.489,35.561)
  // Follow the rolled ribcage, not a fixed height above the child's feet.
  const ribs=peter.root.getObjectByName('spine')!
  let left:P=[.194,.627,.272]
  left=grip(mother,left,world(ribs,[-.141,.152,-.108]),support)
  left=grip(mother,left,xyz(...edge),linen)
  left=grip(mother,left,world(m.bail),hook)
  left=grip(mother,left,world(m.shank),measure)
  let right:P=[-.198,.566,.306]
  right=grip(mother,right,world(ribs,[-.136,.124,.141]),support)
  right=grip(mother,right,world(m.handle),liftCup)
  const say=hold(p,35,35.039,35.872,35.973)
  const check=pulse(p,give,dose,swallow)
  mother.pose({phase:t,coat:'apron',turn:.041+.211*fire-.391*check-.22*tray,
    lean:.389+.179*support+.17*linen+.155*tray+.111*check,
    pitch:.227+.174*linen+.172*tray+.14*check-.068*support,
    blink:pulse(p,34.302,34.346,34.398)+pulse(p,35.093,35.132,35.179),
    ears:.17+.493*fire-.112*check,chew:say*(.61+.32*cos(17*t)),
    steps:(.476*walk+.553*back+.558*tuck+.592*(fire+2*ease(p,34.618,34.779))+.214*tray)/mother.stride,
    hop:.48*(sin(pi*walk)+sin(pi*back)+sin(pi*tuck)+sin(pi*fire)+sin(pi*tray)),
    gripL:left,gripR:right})
}

function waiting(girls:Rabbit[],p:number,t:number) {
  girls.forEach((r,i)=>{
    const come=ease(p,33+.116*i,33.828+.067*i)
    const watch=pulse(p,34.28+i*.053,34.479+i*.04,34.76+i*.049)
    const peer=pulse(p,34.747+.06*i,34.984+.11*i,35.514+.031*i)
    const leave=ease(p,35.462+.072*i,35.948+.021*i)
    const a=[1.444,1.973,2.28][i]
    const x=[9.745,10.139,10.628][i],z=[-.583,.078,.655][i]
    const distance=1.91-.252*i
    place(r,x-distance*(1-come)-leave*(1.64-.245*i),z+(i-1)*.214*leave,
      mix(half,a,come)-3.1*leave-.24*watch)
    r.pose({phase:t,coat:'bare',steps:(distance*come+leave*(1.64-.245*i))/r.stride,
      hop:.72*(sin(pi*come)+sin(pi*leave)),turn:.235*watch-.213*peer,pitch:.178*watch-.136*peer,
      lean:.169*peer+.255*watch,ears:.29*peer+.41*leave,liftR:i===2?.91*watch:.19*peer})
  })
}

export function bedside(h:Home,b:Family,cover:ReturnType<typeof bed>) {
  const m=medicine(h)
  return (p:number,t:number)=>{
    const tucked=ease(p,34.196,34.298)
    const sip=hold(p,dose,34.901,35.026,35.254)
    const edge=cover(1-tucked,tucked,sip)
    patient(b.peter,p,t,sip)
    tend(b,m,edge,p,t)
  }
}

export function night(h:Home,v:Visit,b:Family,cover:ReturnType<typeof bed>):Play {
  const {s}=h
  const treat=bedside(h,b,cover)
  s.view(11.392,2.614,11.766,-1.153,.843)
  s.hideaway(25.266,.567,-half)
  s.follow(v.line,'Peter at the foot of the bed',b.peter.head,.174)
  s.follow(v.turn!,'The camomile spoon',b.mother.left,.14)
  return {cues,sample(p,t) {
    treat(p,t)
    waiting(b.girls,p,t)
  }}
}
