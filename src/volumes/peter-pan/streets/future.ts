import { Mesh, type MeshStandardMaterial } from 'three'
import { paint } from '../../../furniture/finishes'
import { pi, signs } from '../../../furniture/workshop'
import { ease, hold, mix, peak, point, ramp, turn, vec, type Direction, type Performer } from '../direction'
import { build } from '../london/atelier'
import { aboard, join, pace } from './crossings'
import type { Square } from './dinner'
import { hinge } from './joinery'
import { train } from './train'

const west = -pi/2
const {cos,sin} = Math

/** The common engine has a different driver in Wendy's invention. Michael
 * is a passenger there; only at 17:72 does he take this regulator. */
export function traction(stock: ReturnType<typeof train>, driver:Performer) {
  aboard(driver,stock.loco,-.735,.743,6.095,.114)
  driver.watch(point(stock.loco,-.597,1.903,9.933))
}
export function controls(stock: ReturnType<typeof train>, driver:Performer) {
  driver.hand('left',point(stock.regulator,0,.373,-.19),1,.98)
  driver.hand('right',point(stock.loco,-1.203,1.57,6.5),1,.91)
}

function veil(set: Square) {
  const halves = signs.map(k=>{
    const cloth = hinge(set.screen,'Wendy’s veil',[1.61*k,0,-.279])
    build(cloth,'The veil · ivory lawn',m=>{
      m.patch(paint('batiste',0xffdbac),78,11,(u,t)=>{
        const fold = cos(47*u+t)
        return [-k*1.634*u,2.29*(t-.5)+.012*fold,.034*fold,.86+.097*fold,1.634*u,2.29*t]
      })
    })
    const panel = cloth.children[0] as Mesh
    const mat=(panel.material as MeshStandardMaterial).clone()
    mat.transparent=true
    mat.opacity=.83
    mat.depthWrite=false
    panel.material=mat
    return cloth
  })
  return (u:number) => {
    for (const panel of halves) panel.scale.x=.14+.86*u
  }
}

export function future(d:Direction,set:Square) {
  const start=d.cue(46,'The porter has the platform. A green tank engine comes out of the steam.')
  const peep=d.word(46,'take a peep','Step smartly back from the platform edge. Find the first-class window.')
  const twist=d.word(46,'the twist','Wendy turns in the swaying compartment to get the first view of London.')
  const years=d.word(46,'Years have rolled','Apply the brake; let the piston finish its last stroke before opening.')
  const lady=d.word(46,'elegant lady','The porter pulls the brass tongue towards him and steps outside its arc.')
  const age=d.word(46,'uncertain age','Wendy comes onto the running board. He proffers a hand.')
  const down=d.word(46,'alighting','She accepts. The long skirt clears the footboard.')
  const london=d.word(46,'London Station','Both feet on the platform. Let go the porter’s fingers.')
  const question=d.cue(47,'At the question about her identity she walks a few paces past us, in profile.')
  const know=d.word(47,'didn’t know','Turn suddenly and look back for the travelling companions.')
  const yes=d.word(48,'yes','A small bob to acknowledge the guess.')
  const no=d.word(48,'no','Withdraw the bob and check the clock above the arch.')
  const fair=d.word(48,'fair Wendy','The familiar smile gives her away. Beckon into the compartment.')
  const oh=d.cue(49,'The first brother takes off his weight from the jamb and the second stands clear.')
  const two=d.cue(50,'Give the platform to the gentlemen. Leave the woman a pace ahead of them.')
  const noble=d.word(50,'noble portly','John descends with deliberation. Michael has to wait for the footboard.')
  const company=d.word(50,'accompanying her','Michael comes down, hands free, as if he might still be able to fly.')
  const grown=d.word(50,'grown to man’s','The brothers fan out, the porter retakes the outside handle.')
  const names=d.word(50,'John and Michael','Turn two profiles towards Wendy, John first by a fraction.')
  const are=d.word(50,'They are','Through the arch, keeping to the road. The driver opens up again.')
  const assent=d.cue(51,'For a moment there are three unmistakable backs against the London morning.')
  const see=d.word(52,'See, dear','Catch both brothers’ attention before showing them what matters.')
  const pointAt=d.word(52,'pointing upwards','Sight the raised index finger along the diagonal to 14.')
  const window=d.word(52,'the window','Follow the finger with two distinct lifts of the chin.')
  const still=d.word(52,'standing open','Beyond the glass two waiting figures part, leaving a space in the middle.')
  const reward=d.word(52,'rewarded','Spread the line out to clear the neighbours’ shoulders on the way up.')
  const mother=d.word(52,'mother’s love','Catch breath over the balls of the feet. Nothing has been forgotten here.')
  const rise=d.word(52,'up they flew','Three tracks peel off the street and bank towards the open casements.')
  const parents=d.word(52,'mummy and daddy','Clear the thirty-foot sill between the two open leaves, Wendy leading.')
  const pen=d.word(52,'pen cannot','The boys swing their legs down. The parents fold the little group together.')
  const happy=d.word(52,'happy scene','Mary has both hands on her daughter. Leave no gap in the group.')
  const draw=d.word(52,'draw a veil','Draw only the inner muslin. In this telling the window stays open.')

  const {s}=d
  const wendy=d.actor('wendyGrown',32.9,0,west)
  const john=d.actor('johnGrown',33.78,0,west)
  const michael=d.actor('michaelGrown',34.575,0,west)
  const porter=d.actor('porter',31.172,.39,.87)
  const driver=d.actor('driver',33,6)
  const mary=d.actor('mary',-2.79,-8.915,0,'idle',8.402)
  const george=d.actor('george',-1.339,-8.956,0,'idle',8.402)
  const express=train(s)
  const curtains=veil(set)
  const target=point(set.screen)
  const lead=hinge(s.live,'The arrival')
  d.guide(lead,'The first-class compartment')
  d.guide(wendy,undefined,true)
  const passengers=[wendy,john,michael]
  const road=(p:number) => pace(ramp(d.phase(p),d.phase(are),d.phase(rise)),.11,.15)
  const show=(p:number)=>hold(p,see,pointAt,still,reward)
  const disembark=(p:number)=>hold(p,age,down,london,question)
  const rail=(p:number)=>-12.27*(1-pace(ramp(p,start,years),.06,.63))+23.76*pace(ramp(d.phase(p),d.phase(are),d.phase(happy)))
  const opened=(p:number)=>hold(p,years,lady,company,grown)
  const shared = (p:number) => ease(p,pen,happy)
  d.block((p,t)=>{
    const power=.41*(1-ease(p,peep,years))+.76*d.u(p,names,assent)
    express.roll(rail(p),opened(p),power,t)
    traction(express,driver)
    driver.mood.bend=.146*power
    const latch=point(express.door,-.102,.919,-.697)
    const work=hold(p,twist,years,lady,age)+hold(p,noble,company,grown,names)
    const outside=opened(p)
    const x=mix(31.421,31.872+.09*outside,ease(p,peep,twist))
    porter.place(mix(x,latch.x-.37,work),mix(mix(.199,.801,outside),latch.z+.217,work),
      turn(1.66,2.495,outside))
    porter.pose('brace',.132*peak(p,start,peep,twist))
    porter.watch(wendy,1-work)
    porter.watch(latch,work)
    porter.mood.bend=.084*work+.116*disembark(p)
    const flight=road(p)
    const towards=vec(0,10,-7)
    set.window(1)
    curtains(ease(p,happy,draw+.027))
    const spread=ease(p,window,still)*(1-shared(p))
    mary.place(-2.53-.61*spread,-9.157,.283,8.402)
    george.place(-1.369+.674*spread,-9.094,-.143,8.402)
    mary.watch(wendy)
    george.watch(john)
    mary.pose('embrace',ease(p,rise,parents))
    george.pose('embrace',ease(p,rise,pen))
    mary.mood.smile=.64*ease(p,window,parents)
    george.mood.smile=.415*ease(p,still,pen)
    mary.mood.tears=.174*shared(p)

    passengers.forEach((a,i)=>{
      const side=[0,1,-1][i]
      const startX=32.781+.777*i
      const out=[age,oh,noble][i], foot=[down,two,company][i], platform=[london,noble,grown][i]
      const floor = d.u(p,foot,platform)
      const board = d.u(p,out,foot)
      const exitStart=[fair,noble,company][i]
      const step=d.u(p,exitStart,are)
      const promenade=2.763*d.u(p,london,know)
      if (p<are) {
        const early=i===0?promenade:0
        const dest=25.241+.79*i
        const now=mix(mix(startX,32.329,board)-.849*floor-early,dest,step)
        const yaw=i===0 ? turn(west,1.18,hold(p,question,know,fair,oh+.25)) : west
        a.place(now,rail(p)-.11*floor+side*step*1.21,yaw,.219-.142*board-.077*floor)
        a.stride(startX-now,Math.max(hold(p,out,foot,platform,platform+.039),
          hold(p,exitStart,exitStart+.129,names,are),i===0?peak(p,london,question,know):0))
      } else {
        const x=25.241+.79*i-15.032*flight
        const z=-.11+side*(1.21+.436*ease(p,reward,mother))
        const sill=parents+.042+.028*i
        const soaring=ease(p,rise+.014*i,sill)
        const enter=ease(p,sill,pen+.072+.024*i)
        // Finish banking *before* the projecting leaves. Drop to the
        // nursery floor only after the trailing feet clear the stone sill.
        const across=pace(soaring/.806,.047,.27)
        const inside=ease(enter,.46,1)
        const yaw=turn(west,-pi+.019*side,ease(soaring,.4,.808))
        const height=9.329*sin(.5*pi*Math.min(1,soaring*1.181))-.927*inside
        const strike=sin(pi*soaring), bank=sin(pi*across)
        const line=mix(x,-2+.568*side,across)-.283*side*bank
        a.place(mix(line,[-2.385,-1.304,-3.122][i],inside),
          mix(z,-6.94,soaring)+3.148*strike**2-[1.74,1.592,1.311][i]*enter,
          yaw,height,1.053*bank,-side*.236*bank)
        a.stride(15.032*flight,hold(p,are,assent,mother,rise))
        a.fly(hold(p,rise+.014*i,rise+.044+.014*i,sill,pen+.072+.024*i),.19+.103*i)
        a.pose('brace',.363*peak(p,mother,rise,rise+.043))
      }
      a.mood.smile=.39*ease(p,yes,fair)+.183*ease(p,parents,happy)
      a.mood.brow=.37*peak(p,pointAt,still,reward)
      a.mood.lean=.076*peak(p,out,foot,platform)*(i===1?-1:1)
      a.mood.wind=.84*peak(p,rise,parents,pen)
      a.watch(p<see ? (i?wendy:porter) : towards)
      a.watch(i===1?george:mary,ease(p,rise,parents))
    })
    wendy.mood.twist=.39*peak(p,peep,twist,years)-.44*peak(p,assent,see,pointAt)
    wendy.mood.nod=.187*peak(p,know,yes,no)
    wendy.mood.shake=.192*peak(p,yes,no,fair)
    wendy.watch(john,peak(p,question,fair,two))
    john.watch(target,hold(p,pointAt,window,rise,parents))
    michael.watch(target,hold(p,window,still,rise,parents))
    lead.position.copy(porter.local(0,1.884,0)).lerp(wendy.local(0,1.851,0),ease(p,years,age))
    lead.position.lerp(john.local(0,1.864,0),d.u(p,fair,oh))
  })
  d.contact(p=>{
    controls(express,driver)
    const latch=point(express.door,-.102,.919,-.697)
    porter.hand('left',latch,hold(p,twist,years,lady,age)+hold(p,noble,company,grown,names))
    join(wendy,'right',porter,'left',disembark(p),.537)
    const aim=wendy.at('armR')
    aim.add(target.clone().sub(aim).setLength(.524))
    wendy.hand('right',aim,show(p),.89,.015)
    for (const a of passengers) {
      const tuck=ease(a.y,5,8)*ease(a.z,-3.61,-5.317)*(1-ease(a.z,-7.43,-8.294))
      for (const k of signs) a.hand(k>0?'left':'right',a.local(k*.21,1.124,.354),tuck,.177)
    }
    const embrace=shared(p)
    mary.hand('left',wendy.at('armR'),embrace,.331)
    mary.hand('right',wendy.at('chest',.165,.15,-.107),embrace,.212)
    george.hand('left',john.at('armR'),embrace,.32)
  })
}
