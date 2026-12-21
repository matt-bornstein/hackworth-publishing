import { ease, hold, mix, peak, point, ramp, vec, type Direction, type Performer } from '../direction'
import { flax, ink, ivory, joint, stitches, work } from '../props/bench'
import { cord } from './cord'
import { cos, half, home, mark, outside, PI, sin, type Wood } from './marks'

// One awkward turn of cloth, left over from the hurried dressing. Take
// up the fold in the sleeve; don't squash or rescale the child to fit.
function sleeve(d: Direction) {
  const sleeve = joint(d.s.live,'John’s extra turn of sleeve')
  work(sleeve,'Gathered cuff and doubled seam','cloth',m=>{
    const blue = ink(0x688794)
    m.patch(ivory,65,32,(u,v)=>{
      const a = 2*PI*u
      const r = 52+33*sin(PI*v)+6*sin(7*a+v*6)+3*sin(43*v+.88*sin(23*a))
      return [r*sin(a),-111*v,r*cos(a),.91+.084*sin(7*a),336*u,111*v]
    },true)
    for (const y of [-101,-11]) {
      m.hoop(blue,[0,y,0],62,4.1,63,9)
      stitches(m,flax,56,1.18,(u,lift)=>[(65+lift)*sin(u*2*PI),y,(65+lift)*cos(u*2*PI)])
    }
  })
  return sleeve
}

export function fitting(d: Direction, wood: Wood) {
  const start = d.cue(1,'The cottage is finished. Peter untangles the knotted measure, Wendy first in line.')
  const measure = d.word(1,'measure','Set the end knots at the heads of her sleeves. Keep her shoulders square.')
  const brother = d.word(1,'John','John drops a shoulder to look smaller. Peter catches him.')
  const baby = d.word(1,'Michael','Michael stands on his toes to look taller.')
  const firstFit = d.word(1,'hollow trees','Three different spans: go down the line again, a little more methodically.')
  const memory = d.word(1,'Hook, you remember','A glimpse of the captain as he was on his first discovery of the place.')
  const sneer = d.word(1,'sneered','He stands over the mushroom, contemptuous of so many entrances.')
  const reason = d.word(1,'a tree apiece','Check the turn of John’s arm; drop lower to take the baby’s measure.')
  const narrow = d.word(1,'ignorance','Carry the span, hands apart, to the little opening at the back.')
  const gauge = d.word(1,'your tree fitted','Touch both sides of Michael’s actual doorway with the end knots.')
  const why = d.word(1,'go up and down','Look across to Curly. Here is an expert.')
  const unlike = d.word(1,'no two','The twins stand opposite one another at their different openings.')
  const circle = d.word(1,'Once you fitted','Get every heel on its own vertical axis before releasing the breath.')
  const inhale = d.word(1,'breath at the top','Curly draws his elbows against the fur. A fraction later the others follow.')
  const chute = d.word(1,'down you went','The first head vanishes, then the twins in close succession.')
  const rise = d.word(1,'to ascend','Take a shallow breath and alternate the shoulders against the wood.')
  const back = d.word(1,'wriggled up','The head comes back with a little sideways wriggle; the feet follow.')
  const easy = d.word(1,'more graceful','Step straight out on the grass without looking down.')
  const next = d.cue(2,'John’s turn again. The fitter is now as particular as a tailor.')
  const span = d.word(2,'Peter measures','A second reading from one seam to the other.')
  const backWidth = d.word(2,'suit of clothes','Carry it to the jambs. Something is still wrong.')
  const joke = d.word(2,'made to fit you','Try the boy on the tree instead. He cannot get the left sleeve past the return.')
  const gather = d.word(2,'made to fit the tree','Peter folds the cord away and begins to take up the cloth.')
  const puff = d.word(2,'too many garments','Draw out the bunched fold. John turns so Wendy can see.')
  const bulge = d.word(2,'bumpy','An experimental tug. John winces; Michael catches himself smiling.')
  const press = d.word(2,'does some things','Pinch the outer seam and fold it inwards. Leave a little to finish.')
  const test = d.word(2,'after that you fit','Another check, with the line of his arm held straight.')
  const hope = d.word(2,'great care','Wendy goes to her own door; Michael imitates her every movement.')
  const joy = d.word(2,'delight','Wendy takes a breath and steps over the sill without hesitation.')
  const tryIt = d.cue(3,'All three over their own marks. Peter watches John.')
  const two = d.word(3,'first try','Wendy and Michael take the drop in one smooth motion.')
  const snag = d.word(3,'but John','One cuff catches again.')
  const alter = d.word(3,'altered','Thumb the last loose end through the fold and lift the elbow over the jamb.')
  const done = d.word(3,'a little','John draws in and starts down just as the others did.')
  home(d,.39)
  const peter = d.actor('peter',-.84,5.069)
  const wendy = d.actor('wendyIsland',-.84,5.428,PI)
  const john = d.actor('johnIsland',0,5.428,PI)
  const michael = d.actor('michaelIsland',.843,5.428,PI)
  const hook = d.actor('hook',3.625,.483,-half)
  const tape = cord(d.s.live,'Peter’s measuring line',.006,.68,true)
  const cuff = sleeve(d)
  const { trees } = wood
  const demonstrators = (['curly','twin1','twin2','nibs'] as const).map(id=>{
    const t = trees[id], spot = outside(t,1.238)
    return {a:d.actor(id,spot.x,spot.z,t.yaw),t}
  })
  const attention = mark(d,'A tree apiece')
  d.guide(john,'John’s fitting',true)
  d.s.view(-.88,2.063,-.55,5.41,1.015)
  const tryWidth = mix(firstFit,reason,.56)
  const testBaby = mix(reason,narrow,.53)
  const adjustment = (p:number) => .67*ease(p,press,test)+.33*ease(p,snag,alter)
  d.block((p,t)=>{
    const blink = peak(p,brother,firstFit,reason)
    const pull = peak(p,puff,bulge,press)
    hook.visible = p>=memory && p<narrow
    hook.mood.tilt = .27*peak(p,memory,sneer,narrow)
    hook.mood.smile = .43*peak(p,memory,reason,narrow)
    hook.mood.twist = -.36*ease(p,sneer,reason)
    hook.watch(outside(trees.twin2,.26,0,1.42))
    for (const [i,{a,t}] of demonstrators.entries()) {
      const delay = .009*i
      const entry = ease(p,unlike+delay,circle+delay)
      const down = ease(p,inhale+delay,chute+.023+delay)
      const breath = ramp(p,rise+delay,back+.024+delay)
      const up = breath-.029*sin(6*PI*breath)
      const out = ease(p,back+.03+delay,easy+i*.002)
      const sway = .07*sin(PI*breath)
      const at = outside(t,1.238*(1-entry+out),sway*cos(5*PI*breath),-2.1*(down-up))
      a.visible = at.y> -1.89
      a.place(at.x,at.z,t.yaw,at.y,0,sway*sin(6*PI*breath))
      a.stride((out-entry)*1.238,Math.max(sin(PI*entry),sin(PI*out)))
      a.mood.bend = -.113*peak(p,circle,inhale,chute)
      a.mood.round = .49*peak(p,circle,inhale,chute)+.41*breath*(1-breath)
      a.mood.twist = sway*2.7*sin(6*PI*breath)
      a.watch(peter,Math.max(1-entry,out))
    }
    peter.route(p,[start,-.84,5.069,0],[firstFit,-.84,5.069,0],
      [tryWidth,0,5.069,0],[reason,0,5.069,0],[testBaby,.843,5.069,0],[testBaby+.006,.843,5.069,0],
      [narrow,1.376,6.51,-.39],[gauge,0,8.564,0],[why,0,8.564,-half],
      [inhale,-1.54,6.421,-.96],[back,-1.92,5.763,-half],[easy,.864,5.916,0],
      [span,.864,5.916,0],[backWidth,2.847,6.419,.22],[joke,3.1,7.099,0],
      [gather,2.419,6.633,1.09],[puff,2.599,6.757,.875],
      [bulge,2.716,6.884,.91],[press,2.716,6.884,.91],[test,2.881,6.771,.29],
      [hope,2.849,6.664,.24],[tryIt,2.839,6.56,.31],[snag,2.827,6.729,.31],
      [alter,2.919,7.019,.32],[done,2.919,7.019,.32])
    peter.pose('brace',.69*peak(p,reason,testBaby,narrow))
    peter.mood.bend = .197*peak(p,reason,testBaby,narrow)+.251*pull
    peter.mood.nod = .132*peak(p,test,hope,joy)
    peter.watch(p<firstFit ? wendy : p<reason ? john : p<why ? michael : p<easy ? demonstrators[0].a : john)
    wendy.route(p,[start,-.84,5.428,PI],[narrow,-.84,5.428,PI],[why,-2.66,4.813,-1.28],
      [easy,-2.808,4.72,1.57],[puff,-1.497,5.624,1.34],[hope,-2.35,6.128,0],
      [joy,trees.wendy.x,6.868,0],[tryIt,trees.wendy.x,trees.wendy.z,PI],
      [two,trees.wendy.x,trees.wendy.z,PI,-2.1])
    michael.route(p,[start,.843,5.428,PI],[narrow,.843,5.428,PI],[gauge,.801,7.233,-.508],
      [why,.801,7.233,-1.85],[easy,.16,6.086,.47],[puff,.51,6.836,1.67],
      [hope,.69,7.497,-.279],[joy,0,8.38,0],[tryIt,trees.michael.x,trees.michael.z,PI],
      [two,trees.michael.x,trees.michael.z,PI,-2.1])
    const toes = peak(p,brother,baby,narrow)
    michael.pivot.position.y += .057*toes
    michael.mood.smile = .61*pull
    john.route(p,[start,0,5.428,PI],[narrow,0,5.428,PI],[why,-.287,5.838,-1.714],
      [back,-.287,5.838,-1.714],[easy,.864,6.274,PI],[span,.864,6.274,PI],
      [backWidth,2.116,6.172,1.13],[joke,2.264,6.407,1.19],
      [gather,3.1,7.063,PI],[bulge,3.111,7.112,PI],[test,3.099,7.17,PI],
      [tryIt,3.081,6.992,PI],[snag,3.081,7.106,PI],[alter,3.094,7.351,PI],
      [done,trees.john.x,trees.john.z,PI],[d.end,trees.john.x,trees.john.z,PI,-.29])
    wendy.visible = michael.visible = p<two
    john.mood.lean = .156*blink-.203*pull
    john.mood.lids = .84*pull
    john.mood.brow = .38*peak(p,test,tryIt,done)
    john.mood.smile = .29*ease(p,alter,done)
    for (const a of [wendy,michael,john]) a.watch(p>why && p<easy ? demonstrators[0].a : peter)
    wendy.mood.smile = .55*peak(p,hope,joy,two)
    wendy.mood.round = michael.mood.round = .31*peak(p,joy,tryIt,two)
    const show = hold(p,why,unlike,back,easy)
    const target = demonstrators[0]
    attention(vec(peter.x,1.39,peter.z).lerp(outside(target.t,.493,0,Math.max(.5,target.a.y+1.38)),show))
    peter.mood.swing = .21*sin(t*2.16)*toes
  })
  d.contact(p=>{
    hook.hand('right',hook.local(-.19,1.41,.567),peak(p,memory,reason,narrow))
    const arm = john.at('armL')
    const along = john.at('elbowL').sub(arm).normalize()
    cuff.position.copy(arm).addScaledVector(along,.036)
    cuff.quaternion.setFromUnitVectors(vec(0,-1,0),along)
    cuff.scale.setScalar(1.07-.421*adjustment(p))
    const ends = [peter.local(-.112,1.173,.262),peter.local(.112,1.173,.262)]
    function garment(a: Performer, weight: number) {
      ends[0].lerp(a.at('armL',.036,.024,.081),weight)
      ends[1].lerp(a.at('armR',-.036,.024,.081),weight)
    }
    garment(wendy,hold(p,start,measure,firstFit,tryWidth))
    garment(john,hold(p,firstFit,tryWidth,reason,testBaby))
    garment(michael,peak(p,reason,testBaby,narrow))
    garment(john,hold(p,easy,next,span,backWidth))
    for (const [i,weight] of [hold(p,narrow,gauge,why-.016,why),peak(p,backWidth,joke,gather)].entries()) {
      const tree = i ? trees.john : trees.michael
      for (let k=0;k<2;k++) ends[k].lerp(outside(tree,.388,(1-2*k)*(tree.radius+.017),.963),weight)
    }
    const tug = hold(p,gather,puff,press,test)+peak(p,snag,alter,done)
    tape.root.visible = p<gather
    const a = peter.hand('right',ends[0].lerp(point(cuff,0,-.046,-.065),tug),1,.73,.364)
    const b = peter.hand('left',ends[1].lerp(john.at('elbowL',0,.038,.016),tug),1,.72)
    const slack = Math.max(.012,.376-a.distanceTo(b)*.59)
    tape.shape((u,out)=>{
      out.copy(a).lerp(b,u)
      out.y -= slack*sin(PI*u)
      out.z -= .064*sin(PI*u)
    })
  })
}
