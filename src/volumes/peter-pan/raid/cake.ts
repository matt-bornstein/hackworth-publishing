import type { Group, MeshPhysicalMaterial } from 'three'
import { radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { ease, hold, mix, peak, point, ramp, vec, type Direction, type Hand, type Performer } from '../direction'
import { brass, bronze, centre, gold, ink, iron, ivory, joint, work } from '../props/bench'
import { cos, half, PI, sin } from './marks'

/** The thick cake is the one Hook specified in V:57, down to the green
 * sugar. It never changes identity. Only its moisture and thickness go. */
function pudding(d: Direction) {
  const root = joint(d.s.live,'The rich damp cake')
  const fruit = joint(root,'Currants and peel')
  const crystal = joint(root,'Green sugar')
  const crumb = work(root,'Cut crumb and the burnt edge','slate',m=>{
    const crust = ink(0x8b451f), loose = ink(0xd09249)
    m.turn(crust,centre,[[-79,159],[-76,174],[-71,181],[-63,184],[12,181],[41,186],
      [54,184],[61,180],[68,152],[75,121],[77,51],[78,0]],112)
    const rng = random(716)
    for (let i=0;i<423;++i) {
      const a = rng()*tau, r = 182+rng()*2.8
      const k = rng()*2.3+1.8
      m.bead(i%4 ? loose : ink(0x62301d),[r*sin(a),-67+111*rng(),r*cos(a)],[k,k*1.24,k],6,4)
    }
    m.hoop(loose,[0,-63,0],182,4.1,101,7)
  })
  work(fruit,'Glazed cherries, bitter peel and little dark currants','wax',m=>{
    const rng = random(718)
    const currant = ink(0x3a1a21), citron = ink(0xe59029)
    for (let n=0;n<139;n++) {
      const a = rng()*tau
      const r = 180+4*rng(), y = -61+rng()*99
      const p: P = [r*sin(a),y,r*cos(a)]
      m.at(p,[.12,a,.8*rng()],()=>{
        if (n%5===0) m.block(citron,centre,[12,8,9],2)
        else {
          m.bead(currant,centre,[6,8,6],8,6)
          m.bead(ink(0x653327),[1,5,1],[3,4,3],8,4)
        }
      })
    }
    radial(11,a=>{
      const x = 128*sin(a), z = 128*cos(a)
      m.bead(ink(0xa61d12),[x,79,z],[17,14,17],18,10)
      m.bead(ink(0x70161b),[x,92,z],[3,.8,3],11,5)
      m.tube(ink(0x6f652e),[[x,92,z],[x+2,99,z],[x+7,107,z-5]],[1.1,.68],6,7)
    })
  })
  work(crystal,'Icing combed into scallops','wax',m=>{
    m.turn(ivory,centre,[[43,183],[48,187],[57,189],[64,183],[72,161],
      [75,138],[78,95],[82,45],[83,1]],104)
    radial(28,(a,i)=>{
      m.tube(i%2 ? ink(0xc8e484) : ivory,sequence(15,j=>{
        const b = a+tau/28*j/14
        return [186*sin(b),54-27*sin(j/14*PI),186*cos(b)]
      }),4.5,8)
      m.bead(ink(0x7ba248),[189*sin(a),38,189*cos(a)],5.7,10,6)
    })
  })
  const sugar = work(crystal,'Hand-crushed green sugar','enamel',m=>{
    const rng = random(721)
    for (let i=0;i<571;i++) {
      const r = 173*Math.sqrt(rng()), a = rng()*tau
      const y = 84-14*(r/173)**2.4
      m.at([r*sin(a),y,r*cos(a)],[rng(),rng(),rng()],()=>{
        const color = [0x87bf42,0x568632,0xbae274,0x96cb48][i%4]
        const g = 2.16+2.93*rng()
        m.turn(ink(color),centre,[[-g,.7*g],[0,g],[g,.28*g]],5)
      })
    }
  })
  // Only this prop's finish changes. The cached livery of the other
  // brass, cloth and pastry work must not desaturate when it goes stale.
  const baked = crumb.material.clone() as MeshPhysicalMaterial
  const green = sugar.material.clone() as MeshPhysicalMaterial
  crumb.material = baked
  sugar.material = green
  const tin = joint(d.s.live,'The loose-bottomed cake tin')
  work(tin,'Hot tin · rolled lip and riveted lugs','steel',m=>{
    m.turn(iron,centre,[[-8,188],[-4,203],[6,205],[74,209],[81,214],[84,212],[82,204],[4,198],[3,6]],82)
    m.hoop(brass,[0,81,0],211,4.68,92)
    m.hoop(bronze,[0,-4,0],197,4.86,92)
    radial(48,a=>m.rod(bronze,[204*sin(a),7,204*cos(a)],[208*sin(a),76,208*cos(a)],2,1.36,6))
    for (const k of signs) {
      m.tube(brass,[[k*202,64,-51],[k*238,68,-42],[k*248,69,0],[k*238,68,42],[k*202,64,51]],6,12,37)
      for (const z of [-49,49]) m.bead(gold,[k*203,63,z],9,12,7)
    }
  })
  function age(f: number) {
    root.scale.set(1-.058*f,1-.26*f,1-.058*f)
    baked.color.setRGB(1-.33*f,1-.12*f,1+.31*f)
    green.color.setRGB(1-.1*f,1-.38*f,1-.22*f)
    green.clearcoat = .86-.78*f
    green.roughness = .17+.71*f
    fruit.scale.set(1,1-.058*f,1)
  }
  return { root, tin, age }
}

type Rest = [p: number,x: number,y: number,z: number]
function through(p:number, stops:Rest[]) {
  const i = Math.max(0,stops.findLastIndex(([at])=>p>=at))
  const [a,x,y,z] = stops[i]
  const next = stops[i+1]
  if (!next) return vec(x,y,z)
  return vec(x,y,z).lerp(vec(next[1],next[2],next[3]),ease(p,a,next[0]))
}

function handle(a: Performer, cake: Group, side: Hand, x: number, z: number, weight: number) {
  a.hand(side,point(cake,x,-.036,z),weight,.384,.29)
}

export function cake(d: Direction) {
  const start = d.cue(18,'In Cookson’s copper-handled tin the cake is still soft enough to wobble.')
  const hot = d.word(18,'cake','The cook presents the green sugar side first. Smee reaches for it.')
  const cooked = d.word(18,'cooked','Lift it in two hands; let the hot tin fall away beneath it.')
  const tempt = d.word(18,'eat it','Smee stoops to leave it where a child will pass.')
  const set = d.word(18,'placed it','First trap. Smee’s hands go out of sight. Tootles’s come up.')
  const steal = d.word(18,'one cunning','Wendy sees what is in his hands. Lift it away from his teeth.')
  const move = d.word(18,'spot','Smee catches it as she sweeps it aside and hustles it to a second place.')
  const setAgain = d.word(18,'another','A different pair of hands. This time Michael gets the green side up.')
  const catchUp = d.word(18,'always','Wendy reaches across him just in time.')
  const snatch = d.word(18,'snatched','Hold all four fingertips on the crust together for one instant.')
  const out = d.word(18,'hands of','Lift it over his head. He looks at the crumbs on his palms.')
  const children = d.word(18,'children','Turn it over for inspection. Neither boy wants it quite so much.')
  const stiffen = d.word(18,'lost its succulence','The fruit draws in and the wet shine goes off the sugar.')
  const tap = d.word(18,'hard as a stone','Wendy taps it with a knuckle and shakes her fingers. Not a dent.')
  const aim = d.word(18,'used as','Give it a round-arm swing out of the children’s reach.')
  const missile = d.word(18,'missile','A hard bounce, two end-over-end turns and a very short roll.')
  const heel = d.word(18,'Hook','Leave it exactly in the line of the captain’s next footfall.')
  const trip = d.word(18,'fell over','The toe catches the rim. The foot stays, the body goes on.')
  const flat = d.word(18,'dark','Land on both palms. The cake is still quite whole.')
  const {root,tin,age} = pudding(d)
  const cook = d.actor('cookson',-1.269,-.47)
  const smee = d.actor('smee',-.693,-.13)
  const hook = d.actor('hook',1.961,.14,-half)
  const tootles = d.actor('tootles',-2.16,2.142)
  const michael = d.actor('michaelIsland',2.17,2.036)
  const wendy = d.actor('wendyIsland',.214,2.11)
  const path: Rest[] = [
    [start,-1.269,1.164,-.076],[hot,-1.269,1.164,-.076],[cooked,-1.222,1.308,-.062],
    [tempt,-.933,.872,.267],[set,-.86,.08,.624],[steal,-.816,.848,.654],
    [move,-.342,.996,.623],[setAgain,.686,.079,.632],[catchUp,.69,.667,.626],
    [snatch,.683,.764,.626],[out,.567,1.23,.693],[children,.347,.914,.591],
    [tap,.389,.841,.618],[aim,.176,.926,.73],
  ]
  d.s.view(.16,4.1,-1.034,-.023,1.109)
  d.guide(root,'The green sugar',false,.334)
  const f = (p:number)=>ease(p,trip,flat)
  d.block(p=>{
    const ageing = ease(p,children,tap)
    age(ageing)
    root.position.copy(through(p,path))
    const flying = ramp(p,aim,missile), hit = ramp(p,missile,heel)
    if (p>=aim) {
      root.position.lerp(vec(2.511,.061,.696),flying)
      root.position.y += .93*4*flying*(1-flying)+.27*4*hit*(1-hit)
      root.position.x += .263*hit-.47*f(p)
    }
    root.rotation.set(.089*peak(p,hot,cooked,tempt)+4*PI*flying,
      .27*peak(p,steal,move,setAgain)+.17*flying,.17*peak(p,snatch,out,tap)+PI*2*hit,'YXZ')
    const back = ease(p,cooked,tempt)
    tin.position.set(-1.269-1.01*back,1.082-.283*back,-.076-.28*back)
    tin.rotation.z = .23*back
    cook.place(-1.269-1.01*back,-.47-.28*back,0)
    cook.stride(1.07*back,sin(PI*back))
    cook.mood.brow = .21*peak(p,cooked,tempt,set)
    cook.watch(root)
    smee.route(p,[start,-.698,-.179,-1.11],[cooked,-.861,-.443,-1.011],[tempt,-.806,-.097,-.194],
      [set,-.847,.218,-.063],[steal,-.5,.157,.056],[move,-.323,.164,.16],[setAgain,.61,.183,.101],
      [catchUp,.879,-.18,1.19],[snatch,1.06,-.271,-.267],[tap,1.72,-.368,-.67])
    smee.pose('kneel',hold(p,tempt,set,catchUp,snatch))
    smee.mood.bend = .85*(peak(p,tempt,set,steal)+peak(p,move,setAgain,catchUp))
    smee.mood.smile = .44*peak(p,tempt,set,steal)-.16*peak(p,snatch,children,aim)
    smee.watch(p<trip ? root : hook)
    tootles.visible = michael.visible = wendy.visible = p>=tempt
    tootles.route(p,[tempt,-2.16,2.142,2.33],[set,-1.28,.66,half],[steal,-1.192,.631,half],
      [move,-1.33,.643,1.6],[catchUp,-1.19,1.436,1.982],[tap,-.354,1.332,2.53])
    tootles.pose('kneel',peak(p,tempt,set,steal))
    tootles.mood.jaw = .53*peak(p,set,steal,move)
    tootles.mood.bend = .6*peak(p,tempt,set,steal)
    tootles.watch(root)
    michael.route(p,[tempt,2.17,2.036,-2.4],[setAgain,1.021,.633,-half],[snatch,1.021,.633,-half],
      [out,1.079,.786,-1.67],[tap,.884,1.339,-2.86])
    michael.pose('kneel',peak(p,move,setAgain,catchUp))
    michael.pose('read',peak(p,snatch,out,children)*.39)
    michael.mood.bend = .74*peak(p,move,setAgain,catchUp)
    michael.mood.jaw = .49*peak(p,setAgain,snatch,out)
    michael.mood.brow = .51*peak(p,snatch,out,tap)
    michael.watch(root,1-.78*peak(p,snatch,out,children))
    wendy.route(p,[tempt,.214,2.11,-2.422],[set,-.446,1.02,-2.34],[steal,-.401,.667,-half],
      [move,-.059,.891,-2.22],[setAgain,.218,.903,1.56],[catchUp,.316,.614,half],
      [snatch,.312,.622,half],[out,.341,.943,2.52],[children,.36,.982,PI],
      [tap,.36,.981,PI],[aim,-.169,.69,half],[heel,.362,.75,1.63])
    wendy.mood.brow = -.561*peak(p,set,snatch,out)
    wendy.mood.tilt = .18*peak(p,children,stiffen,tap)
    wendy.mood.lids = .76*peak(p,stiffen,tap,aim)
    wendy.watch(root)
    const stumble = f(p)
    hook.route(p,[start,1.96,.14,-half],[set,2.598,-.55,-half],
      [children,4.41,.661,-half],[aim,4.055,.82,-half],[heel,3.23,.858,-half],[trip,3.076,.858,-half])
    if (stumble) {
      hook.place(3.076-.146*stumble,.858,-half,.211*stumble,1.537*stumble,-.052*stumble)
      hook.rest(stumble)
    }
    hook.pose('brace',sin(PI*stumble))
    hook.watch(p<tap ? root : vec(-5,1.56,.15),1-stumble)
    hook.mood.smile = .37*peak(p,hot,cooked,steal)
    hook.mood.brow = .86*peak(p,trip,(trip+flat)/2,flat)
    hook.mood.lids = .69*stumble
  })
  d.contact(p=>{
    for (const left of [true,false]) {
      const hand = left ? 'left' : 'right', sign = left ? 1 : -1
      cook.hand(hand,point(tin,.248*sign,.069,0))
      const take = hold(p,hot,cooked,tempt,set)+peak(p,steal,move,setAgain)
      handle(smee,root,hand,.113*sign,-.115,take)
      handle(tootles,root,hand,-.147,-sign*.084,hold(p,set-.016,set,steal,move))
      handle(michael,root,hand,.145,sign*.092,hold(p,setAgain,catchUp,snatch,out))
      const lift = hold(p,set,steal,steal+.007,move)
      const stealAgain = hold(p,catchUp,snatch,aim,aim+.011)
      handle(wendy,root,hand,.152,sign*.074,lift)
      const tilting = ease(p,snatch,out)
      const thump = left ? 0 : peak(p,stiffen,tap,aim)
      const touch = point(root,mix(mix(-.14,-sign*.129,tilting),.036,thump),
        mix(-.038,.101,thump),mix(-sign*.084,.089,tilting))
      wendy.hand(hand,touch,stealAgain,.44+.46*thump)
    }
    const foot = peak(p,heel,trip,trip+.013)
    if (foot>0) {
      const toe = hook.at('footR',0,-.041,.158)
      root.position.x = mix(root.position.x,toe.x-.17,foot)
      root.position.z = mix(root.position.z,toe.z,foot)
    }
    hook.hand('left',vec(1.56,.035,.574),f(p),.18)
    hook.hand('right',vec(1.81,.112,1.156),f(p),.39)
  })
}
