import { Euler, Quaternion } from 'three'
import { ease, hold, mix, peak, point, turn, vec, type Direction, type Performer, type Role } from '../direction'
import { prop } from '../props'
import { centre, flax, ink, ivory, joint, stitches, work } from '../props/bench'
import { hatchet } from './instruments'
import { cos, half, holdAt, mark, outside, PI, sin, type Tree, type Wood } from './marks'

function wound(d: Direction, peter: Performer, wendy: Performer, arrive: number, dip: number, bathe: number, off: number) {
  const band = joint(d.s.live,'The doubtful bandage')
  const cloth = prop(d.s,'handkerchief'), basin = prop(d.s,'cup')
  cloth.name = 'Wendy’s wet cloth'
  work(band,'Rolled linen and frayed tapes','cloth',m=>{
    for (const k of [-1,1]) m.at(centre,[.057,0,.12*k],()=>{
      const tape = k<0 ? ink(0xdbd7c4) : ivory
      m.turn(tape,centre,[[-22,102],[-19,109],[-13,112],[3,111],[16,113],[21,108],[21,102]],68,1.052,false)
      stitches(m,flax,58,1.69,(u,lift)=>[(112+lift)*sin(2*PI*u),14,(118+lift)*cos(2*PI*u)])
    })
    m.bead(ivory,[109,8,-27],[18,24,20],21,12)
    for (const side of [-1,1]) m.tube(ink(0xf1e2c3),[[111,7,-21],[126,-28,-41],[147,-86,-45+31*side]],
      [12,8,5],9,15)
  })
  d.contact(p=>{
    const now = p>=arrive && p<off
    band.visible = cloth.visible = basin.visible = now
    if (!now) return
    band.position.copy(peter.at('eyeL')).lerp(peter.at('eyeR'),.5)
    band.position.add(vec(0,.039,-.077).applyQuaternion(peter.pivot.quaternion))
    band.quaternion.copy(peter.part('head').getWorldQuaternion(new Quaternion()))
    wendy.hand('left',wendy.local(.086,1.127,.292))
    holdAt(basin,wendy,'left')
    const dab = peak(p,dip,bathe,off)
    const rinsed = point(basin,0,.09,0)
    const touch = point(band,.031,.003,.11)
    const grip = wendy.hand('right',rinsed.lerp(touch,dab),1,.58)
    cloth.position.copy(grip)
    cloth.rotation.set(-.51*dab,wendy.yaw,.27,'YXZ')
    cloth.scale.y = .48+.41*dab
  })
}

function cork(d: Direction, mouth: Tree, stuck: Performer, help: Performer, night: number, jam: number, pull: number, pop: number) {
  const enter = mix(night,jam,.74)
  const out = pop+.064
  const strain = (p:number) => peak(p,jam,pull,pop)
  const grab = (p:number) => hold(p,jam,pull,pop+.017,out)
  d.block(p=>{
    if (p<night) return
    const effort = strain(p), up = ease(p,pull,pop), release = ease(p,pop,out)
    const down = ease(p,enter,jam)
    const arc = sin(PI*release)
    const along = 1.46*(1-ease(p,night,enter))+.963*release
    const centre = outside(mouth,along,0,-.723*(down-up)+.215*arc)
    // First plant both feet just short of the pit. Pull from the knees;
    // backing away before the shoulders are free breaks the wrist grip.
    const mate = outside(mouth,1.75-.906*ease(p,night,jam)+1.13*release+.028*effort)
    stuck.place(centre.x,centre.z,mouth.yaw,centre.y,-.091*effort,.11*arc)
    help.place(mate.x,mate.z,mouth.yaw+PI)
    help.stride(.906*down-1.13*release,Math.max(sin(PI*down),arc))
    help.pose('brace',.71*grab(p))
    help.mood.bend = .263*peak(p,night,jam,pull)-.099*effort
    help.mood.brow = -.69*effort
    stuck.pose('crouch',.63*peak(p,pop,out,out+.06))
    stuck.mood.jaw = .41*peak(p,pull,pop,out)
    stuck.mood.lids = .84*effort
    stuck.mood.tilt = .21*arc
    stuck.watch(help)
    help.watch(stuck)
  })
  d.contact(p=>{
    const weight = grab(p)
    if (!weight) return
    for (const side of [-1,1]) {
      const hand = side>0 ? 'left' : 'right'
      const middle = outside(mouth,.448+.071*strain(p)+.889*ease(p,pop,out),side*.168,1.112+.298*ease(p,pull,pop))
      stuck.hand(hand,middle,weight,.69)
      help.hand(hand==='left' ? 'right' : 'left',stuck.at(side>0 ? 'handL' : 'handR',0,.024,.017),weight,.89)
    }
  })
}

const boys: [Role,number,number][] = [
  ['tootles',1.18,1.629],['nibs',1.36,-.933],['twin1',2.02,2.65],
  ['twin2',2.21,-1.91],['curly',2.85,1.04],['slightly',2.77,-.617],
]
const scouts: [Role,number,number][] = [
  ['lily',1.61,.81],['panther',1.39,-.14],['leanWolf',1.75,-1.56],['scout',2.64,2.126],['sentinel',3.66,.12],
]

export function sides(d: Direction, wood: Wood) {
  const alone = d.cue(16,'Peter goes off alone. Wendy looks after him, waiting for an account.')
  const home = d.word(16,'came back','Here he is again with nothing to report.')
  const forget = d.word(16,'forgotten','He searches his pockets, at a complete loss. Wendy thinks she has seen something.')
  const trace = d.word(16,'found the body','A still figure turned away among the stones. He gives it no more than a glance.')
  const boast = d.word(16,'great deal','Now the whole horizon is not wide enough for the size of the adventure.')
  const dress = d.word(16,'head bandaged','Another return: he submits to Wendy’s rolled linen with a show of reluctance.')
  const water = d.word(16,'lukewarm water','Dip the cloth, squeeze it and hold the cup well beneath his chin.')
  const tale = d.word(16,'dazzling tale','Wendy touches the brow; Peter goes on with the left hand.')
  const doubt = d.word(16,'never quite sure','She checks the dressing, then studies him over the empty cup.')
  const many = d.word(16,'many adventures','Clear the little clinic. The witnesses come in to volunteer their own accounts.')
  const audience = d.word(16,'other boys','Tootles and Nibs both claim the floor; the twins make room for one another.')
  const pick = d.word(16,'average hour','At a word from Peter the witnesses fall into two ranks.')
  const start = d.word(16,'brush','First encounter. The opposing lines are a little more than a sword apart.')
  const fight = d.word(16,'Gulch','Advance on two feet, catch the haft at the guard and give ground.')
  const flip = d.word(16,'change sides','The captain gets a better idea and abruptly lowers the sword.')
  const meet = d.word(16,'balance','One last bind. First his left foot and then his right crosses the line.')
  const newSide = d.word(16,'I’m redskin','Peter turns on his heel to ask his own side who they are.')
  const call = d.word(16,'Tootles','Tootles darts round the back of him.')
  const answer = d.word(16,'Tootles answered','He turns in turn and challenges Nibs.')
  const nibs = d.word(16,'Nibs said','Nibs leaps the dividing strip and looks for the correct twin.')
  const twins = d.word(16,'Twin','They assume he means both of them, then Curly and Slightly follow.')
  const only = d.word(16,'they were all','One enormous side with no one left across the field.')
  const finish = d.word(16,'ended the fight','A very short truce. The other company takes in the new arrangement.')
  const reverse = d.word(16,'agreed','Lily signals them round the outside, into the vacated ranks.')
  const swap = d.word(16,'lost boys','Complete the exchange down the two separate flanks.')
  const again = d.word(16,'all went again','Same encounter reversed. Keep the boys’ feet on the other side.')
  const cut = d.cue(17,'They arrest the second clash at its height. The actual upshot can wait.')
  const consider = d.word(17,'not decided','The boys peel off by the trees. The island watch examines the openings.')
  const attack = d.word(17,'night attack','An alternative adventure in moonlight. Look to the narrow holes.')
  const jam = d.word(17,'stuck','Two pairs of shoulders stop at different heights in the bores.')
  const pull = d.word(17,'pulled','Interlock hands. The rescuers lean back together.')
  const corks = d.word(17,'like corks','Hands stay together as the first pair flies clear; the second follows a beat later.')
  const next = d.word(17,'Or we might','Turn away before deciding the outcome of that battle either.')
  const rescue = d.word(17,'saved Tiger Lily','Lily and Peter face one another, alone in the wash of light.')
  const debt = d.word(17,'made her his ally','A first, tentative offer of help.')
  const peter = d.actor('peter',-.18,.29,half)
  const wendy = d.actor('wendyIsland',-1.26,.54,half)
  const band = boys.map(([id,x,z])=>({a:d.actor(id,-x,z),x,z}))
  const party = scouts.map(([id,x,z])=>({a:d.actor(id,x,z),x,z}))
  const [lily,panther,wolf,scout,sentinel] = party.map(x=>x.a)
  const [tootles,nib,twin] = band.map(x=>x.a)
  const sword = prop(d.s,'sword'), axe = hatchet(d)
  const traceBlade = prop(d.s,'cutlass')
  const fallen = d.actor('sailor',2.82,-.74)
  const focus = mark(d,'At the Gulch'), second = mark(d,'The hollow trees',true)
  d.s.view(.588,-3.31,-.484,.43,1.023)
  wound(d,peter,wendy,dress-.012,water,tale,many)
  const challenge = [call,nibs,twins,twins+.006,twins+.011,twins+.016]
  d.block(p=>{
    peter.route(p,[alone,-.18,.29,half],[home,2.17,.21,-half],[forget,-.561,.479,-half],
      [trace,-.83,.489,1.848],[boast,-.729,.568,-half],[dress,-.732,.53,-half],[doubt,-.732,.53,-half],
      [many,-.323,.57,half],[audience,-1.98,1.19,1.923],[pick,-1.443,.41,half],
      [start,-.844,.393,half],[fight,-.561,.391,half],[flip,-.872,.412,half],[meet,-.561,.391,half],
      [newSide,.874,.469,-half],[finish,.876,.48,-half],[again,.64,.419,-half],
      [cut,.48,.342,-half],[attack,.51,2.82,.64],[next,-.621,3.62,1.58],[rescue,-.484,3.626,half])
    peter.pose('yearn',peak(p,forget,boast,dress))
    peter.pose('argue',peak(p,water,tale,doubt))
    peter.mood.bend = .24*peak(p,dress,tale,doubt)
    peter.mood.nod = .27*peak(p,dress,tale,doubt)-.28*peak(p,boast,dress,water)
    peter.mood.smile = .61*peak(p,flip,newSide,only)+.32*peak(p,again,cut,consider)
    peter.watch(p<many ? wendy : p<start || p>=newSide && p<only ? tootles : p<reverse ? panther : lily)
    wendy.visible = p<many
    wendy.mood.tilt = .331*peak(p,home,forget,trace)-.31*peak(p,tale,doubt,many)
    wendy.mood.brow = .56*peak(p,boast,dress,tale)
    wendy.watch(p<trace || p>boast ? peter : traceBlade)
    traceBlade.visible = p>=trace && p<boast
    traceBlade.position.set(1.016,.036,-.628)
    traceBlade.rotation.set(half,.351,.053)
    fallen.visible = traceBlade.visible
    fallen.place(2.82,-1.023,-half,.175,half,.063)
    fallen.rest()
    fallen.mood.lids = 1
    for (const [i,{a,x,z}] of band.entries()) {
      a.visible = p>=many && p<attack
      const talk = ease(p,many+.004*i,audience+.004*i)
      const cross = ease(p,challenge[i],challenge[i]+.021)
      const surge = peak(p,reverse,again,cut+.082)
      const delta = .36*sin(PI*cross)
      const move = ease(p,pick,start)
      a.place(mix(-4.82,mix(-x,x,cross),talk)+.23*move-.49*surge,
        z+delta*(i%2 ? -1 : 1)+4.1*ease(p,consider,attack),
        turn(half,-half,ease(cross,.46,1)),i===1 ? .309*sin(PI*cross) : 0)
      a.stride(talk*(4.82-x)+cross*x*2,Math.max(sin(PI*talk),sin(PI*cross)),cross>0)
      a.pose('brace',.46*peak(p,start,fight,flip)+.59*surge)
      if (i<2) a.pose('argue',peak(p,many,audience+i*.017,pick))
      a.mood.brow = .48*peak(p,meet,challenge[i],only+.01)
      a.mood.smile = .46*cross
      a.watch(i===0 && p>=answer ? nib : i===1 && p>=nibs ? twin : peter)
    }
    for (const [i,{a,x,z}] of party.entries()) {
      a.visible = p>=pick && (p<rescue || i===0)
      const step = ease(p,pick,start)
      const across = ease(p,finish+i*.002,again)
      const clash = peak(p,start,fight,flip)+peak(p,flip,meet,newSide)+peak(p,swap,again,consider)
      const arc = sin(PI*across)
      const side = i%2 ? -1 : 1
      const targetX = i===1 ? .606 : x-.471
      a.place(7.45*(1-step)+step*mix(x,-x,across)+mix(1,-1,across)*(targetX-x)*clash,
        z+side*arc*2.41+(i===1 ? .542*clash : 0),turn(-half,half,ease(across,.61,1)))
      a.stride((7.45-x)*step+across*5.78,Math.max(sin(PI*step),arc),true)
      a.pose('brace',.52*clash)
      a.mood.twist = -.254*clash
      a.mood.smile = .27*peak(p,only,finish,reverse)
      a.watch(i===3 ? nib : peter)
    }
    lily.route(p,[pick,6.9,.89,-half],[start,2.113,1.156,-half],[finish,2.197,1.014,-half],
      [reverse,.021,3.16,-half],[again,-1.426,.972,half],[cut,-1.319,.947,half],
      [attack,-1.19,2.413,.762],[next,.95,3.537,-half],[rescue,.342,3.635,-half])
    lily.pose('reach',peak(p,finish,reverse,again))
    lily.mood.brow = .31*peak(p,attack,next,rescue)
    lily.mood.nod = .251*peak(p,rescue,debt,18)
    focus(vec(peter.x,1.487,peter.z))
    const see = p<attack ? panther : p<next ? wolf : lily
    second(vec(see.x,see.y+1.79,see.z))
  })
  d.contact(p=>{
    const clash = peak(p,start,fight,flip)+peak(p,flip,meet,newSide)+peak(p,swap,again,consider)
    const opposite = p>=reverse ? -1 : 1
    const cutAt = vec(.05*opposite,1.294,.325)
    const q = new Quaternion().setFromEuler(new Euler(.776,-half*opposite,-.08,'YXZ'))
    panther.hand('right',cutAt.clone().sub(vec(0,.208,.1183).applyQuaternion(q)),clash)
    holdAt(axe,panther,'right',.53)
    axe.quaternion.slerp(q,clash)
    peter.hand('right',cutAt.clone().sub(vec(.446*opposite,.39,-.094).normalize().multiplyScalar(.6)),clash)
    holdAt(sword,peter,'right',.36+.618*peak(p,meet,newSide,call))
    sword.quaternion.slerp(new Quaternion().setFromUnitVectors(vec(0,1,0),
      point(axe.getObjectByName('bit')!).sub(sword.position).normalize()),clash)
    sword.visible = axe.visible = p>=start && p<consider
    for (const [i,{a}] of band.entries()) {
      const reach = peak(p,challenge[i]-.013,challenge[i],challenge[i]+.013)
      a.hand('left',a.local(.241,1.641,.268),reach,.36,.053)
    }
    peter.hand('left',peter.local(.25,1.063,.471),ease(p,rescue,debt),.21)
    lily.hand('right',peter.grip('left'),ease(p,rescue,debt),.51)
  })
  cork(d,wood.trees.curly,wolf,scout,attack,jam,pull,corks)
  cork(d,wood.trees.john,sentinel,panther,attack,jam+.021,pull+.024,corks+.031)
}
