import { DynamicDrawUsage, InstancedMesh, Matrix4, SphereGeometry } from 'three'
import { radial, sequence, tau } from '../../../furniture/workshop'
import { ball, lit, random, spark } from '../../../world/workshop'
import { boys, east, eyes, type Boy, type Marks } from '../cabin/company'
import { wash } from '../cabin/wash'
import { ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { brass, bronze, centre, flax, gold, ink, iron, joint, work } from '../props/bench'
import { waterline } from '../ship/sea'
import { aside, bank, type Fight } from './company'
import { lastGuard } from './mercy'
import { edge, grasp } from './rig'
import { between, fall, wield } from './steel'

const { sin, cos, PI } = Math
export const shelter: Marks<Boy> = {
  johnIsland:[2.26,-.374], michaelIsland:[1.716,-.735], tootles:[-1.89,1.84], nibs:[-2.01,-.16],
  slightly:[2.703,1.461], curly:[.311,2.746], twin1:[-1.29,-1.31], twin2:[-.754,2.375],
}

// The little brass eye catches the last light before the shell disappears.
// All three strands wind around the same shrinking core. The incandescent
// end, its spill on the fingers, and the sparks move together on a seek.
function ordnance(d: Direction) {
  const orb = joint(d.s.live,'The live shell')
  work(orb,'Cast skin · mould line and chilled shoulders','steel',m=>{
    const cold = ink(0x3e4449)
    m.bead(cold,centre,108,72,43)
    m.hoop(iron,centre,107.65,1.58,88,8)
    for(const k of [-1,1]) m.hoop(iron,[0,4.13*k,0],107.94,.55,92,6)
    radial(36,(a,i)=>{
      const y = 36*sin(3.023*i), r = Math.sqrt(108**2-y*y)
      m.bead(i%5 ? iron : bronze,[r*cos(a),y,r*sin(a)],.75+.51*sin(a*7),8,5)
    })
  })
  work(orb,'Collar · rolled lip and maker’s star','brass',m=>{
    m.turn(bronze,[0,105,0],[[-3,32],[.4,32],[2.1,28],[3.4,27],[6,18],[8,15],[9,13],[12,13],[13,9]],52)
    m.hoop(brass,[0,106,0],28.6,.84,58,8)
    m.hoop(gold,[0,114,0],13.4,.66,38,8)
    radial(12,a=>m.tube(brass,[[13*sin(a),112,13*cos(a)],
      [17*sin(a+.12),111,17*cos(a+.12)],[25*sin(a),108.97,25*cos(a)]],[.4,1.51,.28],8,16))
  })
  const wick = joint(orb,'The burning end',0,.117,0)
  work(wick,'Hemp · three returned strands','tar',m=>{
    radial(3,a=>m.tube(flax,sequence(128,i=>{
      const u = i/127, turn = a+tau*u*5.5
      return [55*u*u+3.163*cos(turn),93*u-53*u**4,-46*u+3.163*sin(turn)]
    }),3.13,9))
  })
  const coal = joint(orb,'The last point of light')
  ball(coal,lit(0xffb05c,4.51),.009,.009,.009,0,0,0)
  const halo = spark(coal,0,0,0,0xffb764,.187,.54)
  const lamp = d.s.lightAt(0,0,0,0xffac56,0,2.92)
  lamp.name = 'Shell · ember spill'
  coal.add(lamp)
  const rng = random(1590), trails = Array.from({length:64},()=>({
    a:rng()*tau, speed:.32+rng()*.86, rise:.64+1.26*rng(), span:.17+.167*rng(), delay:rng(),
  }))
  const sparks = new InstancedMesh(new SphereGeometry(1,6,4),lit(0xffd387,3.7),trails.length)
  sparks.name = 'Shell · trailing sparks'
  sparks.instanceMatrix.setUsage(DynamicDrawUsage)
  sparks.frustumCulled = false
  coal.add(sparks)
  const pose = new Matrix4()
  function burn(t:number, life:number, strength:number) {
    const length = 1-.74*life
    wick.scale.setScalar(length)
    coal.position.set(.055*length,.117+.04*length,-.046*length)
    const flicker = .893+.17*sin(46*t)*cos(35*t)
    lamp.intensity = strength*flicker*1.47
    halo.scale.setScalar(.218*flicker)
    coal.visible = strength>0
    for (const [i,f] of trails.entries()) {
      const u = (f.delay+t/f.span)%1, v = f.span*u
      const r = .0029*(1-u*u)*strength
      pose.makeScale(r,r*1.81,r).setPosition(f.speed*v*sin(f.a),v*(f.rise-4.905*v),f.speed*v*cos(f.a))
      sparks.setMatrixAt(i,pose)
    }
    sparks.instanceMatrix.needsUpdate = true
    return point(coal)
  }
  return {orb,burn}
}

export function shell({d,peter:b,hook:h,child,wendy,rapier,sword}: Fight) {
  d.s.view(3.97,-2.34,1.16,.92,1.12)
  d.follow(h,b)
  d.cue(86,'The captain’s blade still makes a pass, but his heart is out of it.')
  const hope = d.word(86,'without hope','The point drifts out of line. The shoulders begin to sag.')
  const breast = d.word(86,'breast','A last heavy exhalation. The boy is still in the air.')
  const life = d.word(86,'life','Look past him to the magazine, then abruptly back.')
  const boon = d.word(86,'boon','Keep the iron still and search Peter’s face for a sign of vanity.')
  const bad = d.word(86,'bad form','A dangerous little smile at the corner of the mouth.')
  const quit = d.word(87,'Abandoning','Shed the rapier. Peter pulls his own point back out of the way.')
  const rush = d.word(87,'rushed','Through the scattering children; take the chart to port.')
  const magazine = d.word(87,'magazine','Turn in between the kegs. Peter recognises the danger and drops his sword.')
  const fire = d.word(87,'fired it','A flash at the point of the iron. Turn from the answering sparks.')
  const warning = d.word(88,'two minutes','Coming back through the doorway, hold two fingers well apart.')
  const ship = d.word(88,'ship','Cast the announcement across the deck. The boys crouch with ears stopped.')
  const pieces = d.word(88,'pieces','Peter has slipped past him into the magazine. Wendy alone has seen it.')
  const thought = d.word(89,'thought','Listen to the silence on the deck; look for a panic that does not come.')
  const take = d.word(89,'true form','Peter cups the iron in both palms, lifting without disturbing the sparks.')
  const emerge = d.word(90,'issued','Backing off the shelf, turn and fly through the opening.')
  const carry = d.word(90,'shell in his hands','Stand clear. Both hands still bear the weight.')
  const calm = d.word(90,'calmly','Settle at the side as if putting away an ordinary household thing.')
  const toss = d.word(90,'flung','Let the shot run off both palms together.')
  const sea = d.word(90,'overboard','The light describes a last arc over the cap; a hollow splash puts it out.')

  const {orb,burn} = ordnance(d)
  const spray = wash(d.s,'Shell · one splash and no report',7.81,4.42)
  const rest = vec(3,.948,10.972)
  const send = d.phase(toss), splash = d.phase(sea)+.31, duration = splash-send
  const throwFrom = vec(5.307,1.397,4.42)
  const ember = vec(3.055,1.105,10.926)
  const emptyH = {grip:vec(.164,1.087,.134),q:edge(vec(.67,.066,.18),'left',.74)}
  const emptyB = {grip:vec(1.582,1.16,-.123),q:edge(vec(.27,.14,-.92),'right',-.36,vec(.94,0,.152))}
  const cold = d.phase(quit), drop = d.phase(magazine)
  d.block((p,t)=>{
    const turn = d.u(p,bad,quit), last = peak(p,86,hope,breast)
    const dart = hold(p,quit,rush,magazine,fire)
    const lean = hold(t,d.phase(fire)-.59,d.phase(fire)-.08,d.phase(fire)+.08,d.phase(fire)+.41)
    const surprise = hold(p,emerge,carry,toss,91)
    const strain = peak(p,hope,breast,life)
    h.route(p,[86,-.28,.056,1.212],[breast,-.28,.056,1.312],[life,-.28,.056,.72],
      [boon,-.28,.056,1.217],[quit,-.28,.056,.51],[rush,2.104,3.297,.51],
      [87.553,3.317,5.633,-.09],[magazine,3,7.962,0],[87.806,3.124,10.403,-.078],
      [87.918,3.124,10.403,-.078],[warning,2.929,9.869,PI],
      [88.357,2.978,7.304,PI],[ship,3.288,6.317,PI],[pieces,3.17,3.89,-2.62],
      [89,2.96,3.296,-2.21],[thought,1.769,2.95,-1.39],[take,1.523,2.682,.28],
      [carry,1.06,2.367,.89],[91,.68,1.706,.946])
    h.pose('brace',(.957-.65*turn)*(1-dart)*(1-ease(p,quit,rush))+.41*surprise)
    h.mood.twist = .13-.27*last-.37*lean+.17*surprise
    h.mood.grief = .36+.37*strain-.24*turn+.34*surprise
    h.mood.brow = -.56+.82*strain+.49*peak(p,life,boon,bad)+1.17*surprise
    h.mood.bend = .213*(1-turn)+.144*strain+.17*dart+.361*lean-.093*surprise
    h.mood.lids = .35*strain+.63*lean+.25*peak(p,pieces,thought,take)
    h.mood.smile = -.18+.74*hold(p,boon,bad,thought,emerge)-.21*surprise
    h.mood.pupil = 2.87-.89*lean+.28*surprise
    h.mood.jaw = .16+.29*surprise
    h.mood.swing = -.71*dart+.41*peak(p,fire,warning,ship)
    eyes(d,h,t,b,[life,rest],[boon,b],[quit,rest],[magazine,ember],[warning,child.tootles],
      [pieces,child.johnIsland],[take,vec(3,1.3,7.6)],[emerge,b],[toss,vec(7.81,-.18,4.42)])
    b.route(p,[86,1.31,.056,-1.128,.29],[breast,1.468,-.06,-1.118,.31],
      [boon,1.357,-.117,-1.51,.44],[quit,1.297,-.06,-1.138,.371],
      [rush,1.523,.08,.32,.34],[magazine,1.536,.093,.789,.252],
      [fire,2.74,1.632,.19,.61,.434],[88.244,4.132,5.8,-.123,.48,.21],
      [ship,3.876,6.725,-.623,.28,.131],[88.56,3,7.71,0,.13],
      [pieces,3,10.611,0],[take,3,10.611,0],[89.754,3,10.456,0,.139],
      [89.915,3,9.681,PI,.17],[emerge,3,7.365,PI,.204],
      [90.31,3.275,5.14,2.62,.28],[carry,3.913,4.419,east,.31],
      [calm,4.949,4.42,east,.31],[90.87,4.949,4.42,east,.31],
      [91,4.849,4.296,1.77,.27])
    b.fly(1-hold(p,88.51,pieces,take,89.787),.23+.52*dart)
    b.mood.bend = .08*last+.147*hold(p,88.71,pieces,take,89.74)+.17*peak(p,calm,toss,sea)
    b.mood.tilt = .1*peak(p,life,boon,quit)-.094*peak(p,pieces,thought,emerge)
    b.mood.brow = -.32*dart+.31*peak(p,ship,pieces,take)
    b.mood.smile = .04+.23*hold(p,emerge,carry,toss,91)
    b.mood.pupil = 2.84-.83*hold(p,88.34,pieces,toss,91)
    eyes(d,b,t,h,[magazine,ember],[emerge,vec(5.6,1.26,4.42)],[calm,vec(8,-.12,4.42)])
    for (const [i,key] of boys.entries()) {
      const a = child[key], [x,z] = bank[key], [tx,tz] = shelter[key]
      const fright = hold(p,warning+.022*i,ship+.031*i,calm,90.989)
      const cower = key==='slightly' ? hold(p,86.313,86.516,86.595,86.74) : 0
      a.route(p,[86,x,z,[0,0]],[86.8,x,z,[0,0]],[87.189,tx,tz,[2.6,4.9]],
        [pieces,tx,tz,[3,7.7]],[carry,tx,tz,[4.78,4.42]])
      a.pose('crouch',(.53+.061*(i%4))*fright+.94*cower)
      a.mood.bend = .087*fright+.31*cower
      a.mood.jaw = .39*peak(p,warning,ship,pieces)
      a.mood.brow = .69*fright
      a.mood.lids = (.68+.106*(i%3))*fright
      eyes(d,a,t,b,[bad,h],[emerge,b],[sea,vec(7.81,.1,4.42)])
    }
    wendy.route(p,[86,1.99,-1.94,[0,0]],[quit,1.88,-1.65,[0,0]],[warning,1.582,-1.24,.2],
      [carry,1.539,-1.081,.44])
    wendy.watch(b)
    wendy.mood.brow = .79*hold(p,fire,pieces,carry,sea)
    wendy.mood.bend = .213*hold(p,warning,ship,calm,91)
  })

  d.contact((p,t)=>{
    const {left,right} = lastGuard(h,b)
    const pass = peak(p,86,hope,breast)
    left.q.slerp(edge(vec(.64,-.77,.25),'left',.81),pass)
    right.q.slerp(edge(vec(-.19,.92,.21),'right',-.73),pass)
    if (t<=cold) {
      wield(h,'left',rapier,between(left,emptyH,ease(p,bad,quit)),1-ease(t,cold-.13,cold))
    } else {
      grasp(h,'left',emptyH.grip,emptyH.q,0,1-ease(t,cold,cold+.37))
      fall(rapier,emptyH,aside.rapier,t-cold)
    }
    if (t<=drop) {
      wield(b,'right',sword,between(right,emptyB,ease(p,rush,magazine)),1-ease(t,drop-.19,drop))
    } else {
      grasp(b,'right',emptyB.grip,emptyB.q,0,1-ease(t,drop,drop+.47))
      fall(sword,emptyB,aside.sword,t-drop)
    }
    const flash = t-d.phase(fire)
    const lit = hold(flash,-.46,-.069,.047,.366)
    const palms = hold(t,d.phase(take)-.619,d.phase(take)-.103,send,send+.327)
    const carryUp = ease(p,take,89.768)
    const heave = ease(t,send-.613,send)
    const air = ramp(t,send,splash)
    const centre = b.local(0,1.202,.385)
    orb.position.copy(rest).lerp(centre,carryUp).lerp(throwFrom,heave)
    orb.rotation.set(air*5.7,mix(0,b.yaw,carryUp),-.72*air,'YXZ')
    if (t>=send) {
      orb.position.lerp(vec(7.81,waterline,4.42),air)
      orb.position.y += 4.905*duration**2*air*(1-air)-.47*ease(t,splash,splash+.094)
    }
    orb.visible = t<splash+.08
    const light = burn(t,ramp(t,d.phase(fire),splash),hold(t,d.phase(fire)-.011,d.phase(fire)+.046,splash-.019,splash))
    if (lit) {
      // The grip lies in the socket; the sharp end is nearly 2 cm away.
      // Correct its offset against the live wrist, including on entry.
      const target = light.clone()
      for (let i=0;i<3;i++) {
        h.hand('right',target,lit,.27,.14,vec(0,-1,0))
        target.add(light.clone().sub(h.at('Hook point')).multiplyScalar(lit))
      }
      h.hand('left',vec(3.424,.87,10.857),lit,.26,.25,vec(0,-1,0))
    }
    const two = hold(p,87.934,warning,ship,88.874)
    h.hand('left',h.local(.405,1.622,.402),two,.91,.016)
    if (two) {
      for (const i of [1,2,3]) h.part(`f3${i}L`).quaternion.slerp(h.part(`f2${i}L`).quaternion,two)
    }
    const recoil = ease(t,send,send+.256)
    if (palms) for (const side of [-1,1]) {
      const target = point(orb,.104*side,-.031,0)
      if (t>send) target.copy(throwFrom).add(vec(.087*recoil,-.031+.08*recoil,-side*(.104+.069*recoil)))
      const normal = vec(-side,.26,0).applyAxisAngle(vec(0,1,0),b.yaw)
      b.hand(side<0?'right':'left',target,palms,.4-.31*recoil,.337-.28*recoil,normal)
    }
    for (const [i,key] of boys.entries()) {
      const boy = child[key], cover = hold(p,warning+.021*i,ship+.027*i,calm,90.99)
      if (cover) for (const k of [-1,1]) {
        boy.hand(k<0?'right':'left',boy.at('head',.117*k,.009,-.013),cover,.21,.116)
      }
    }
    wendy.hand('right',child.michaelIsland.at('armL'),hold(p,warning,ship,carry,91),.32)
    spray(t-splash)
  })
}
