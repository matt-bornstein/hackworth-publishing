import { paint, tone } from '../../../furniture/finishes'
import { sequence } from '../../../furniture/workshop'
import { clamp, ease, hold, mix, peak, ramp, turn, vec, type Direction, type Hand, type Performer } from '../direction'
import { berth, boys, cos, face, focus, fold, half, hostess, nights, pi, reach, row,
  settle, sign, sin, tuck, type House } from './house'
import { make, thread } from './needlework'
import { quilt } from './quilt'

/** A roll of linen opens into a ruched sling. The short axis of the sling
 * is fitted from this child's elbow to the wrist, with a second tie running
 * behind the collar. It goes with the arm through the limping contest. */
function dressing(d: Direction, child: Performer, hand: Hand, i: number) {
  const linen = paint('batiste',i%2?0xf1e4bb:0xf9f1df)
  const tape = paint('batiste',i%3 ? 0x7c9894 : 0x9c4a36)
  const roll = make(d,`Roll of lint ${i%3}`,m=>{
    m.turn(linen,[0,0,0],[[-.029,.022],[-.024,.026],[.024,.026],[.029,.022]],24)
    for (const k of [-1,1]) {
      m.tube(tone(linen,.73),sequence(121,n=>{
        const r = .004+.00015*n, a=pi*n*.1
        return [r*sin(a),k*.029,r*cos(a)]
      }),.00082,5)
      m.hoop(tape,[0,.019*k,0],.026,.0017)
    }
  })
  const wrapping = make(d,`Sling ${i%3}`,m=>{
    // Arm runs along local Y. The roll overlaps its first turn, then fans.
    m.patch(linen,44,52,(u,v)=>{
      const a=2*pi*u
      const turn=sin(57*v+cos(3*a))+.23*sin(127*v+.28*sin(a*7))
      const r=.049-.018*v+.0023*turn+.012*sin(v*pi)*cos(3*a+v*.8)
      return [r*sin(a),.181*v,r*cos(a),.93+.072*turn,a*.047,v*.181]
    },true)
    for (const v of [.007,.981]) m.hoop(tape,[0,.181*v,0],.049-.018*v,.0024,34)
    m.tube(tone(linen,.87),sequence(124,n=>{
      const u=n/123, r=.051-.018*u
      return [r*sin(19*u),u*.173+.004,r*cos(19*u)]
    }),.0031,6)
  })
  const tie=thread(d.s.live,`Long bias strip ${i}`,.0031,0xffedca,.016)
  const knot=thread(d.s.live,`Short bias strip ${i}`,.0033,0xe4dabb,.013)
  const side=hand==='right'?'R':'L'
  return (out: number, open: number, give: ReturnType<typeof vec>, limp: number)=>{
    const arm = child.at('waist',sign(hand)*-.105,.114,.218)
    const catchAt = child.hand(hand,child.at('chest',sign(hand)*.099,.016,.355).lerp(arm,open),
      ease(out,.11,.75),.55)
    roll.visible=out>0 && open<1
    roll.position.copy(give).lerp(catchAt,out)
    roll.position.y+=.42*sin(pi*out)
    roll.rotation.set(i*.38+out*7,child.yaw,.44)
    roll.scale.setScalar(1-open*.91)
    const elbow=child.at(`elbow${side}`), wrist=child.at(`hand${side}`)
    const axis = wrist.clone().sub(elbow)
    wrapping.visible=open>0
    wrapping.position.copy(wrist).addScaledVector(axis,-.94*open)
    wrapping.scale.set(.87,axis.length()*.94/.181*open,.87)
    wrapping.quaternion.setFromUnitVectors(vec(0,1,0),axis.normalize())
    const yoke=child.at('neck',-sign(hand)*.108,.021,0)
    const top=wrist.clone().lerp(yoke,open)
    const bottom=elbow.clone().lerp(wrist,.17)
    const belly=child.at('chest',.025,-.04,.213+.017*limp)
    tie(open>0,wrist,top.clone().lerp(belly,open),top)
    knot(open>0,top,child.at('neck',.021,-.082,-.167),bottom)
  }
}

export function bandages(d: Direction, h: House) {
  const c=boys(d,'change'), w=hostess(d), peter=d.actor('peter',4.78,-2.35,-half)
  const { john,tootles,curly,slightly,michael } = c
  const all=[...row.map(boy=>c[boy]),peter,michael]
  const injured = (i: number) => [1,3,4,8].includes(i)?'left':'right'
  const measures = all.map((a,i)=>dressing(d,a,injured(i),i))
  const start = d.cue(24,'The dinghy party is already home. Wendy drops into the east doorway trailing the wind of the kite.')
  const arrival = d.word(24,'Peter reached','A second landing hard on her heels; the watchers spring up.')
  const home = d.word(24,'as soon as Wendy','Clear the door, Peter and Wendy look each other over, alive and dripping.')
  const kite = d.word(24,'by the kite','Take the curve of the kite with an outspread arm; Michael follows it up.')
  const tell = d.word(24,'Every boy','John climbs an imaginary gunwale. Curly repeats his rescue of Tootles; the twins close round Slightly.')
  const late = d.word(24,'several hours late','Notice the great bed still folded. Exchange a long conspiratorial look.')
  const inflate = d.word(24,'inflated','The shoulders come back and the chests go out, one after another.')
  const dodge = d.word(24,'dodgy things','John suddenly remembers a hurt wrist. Curly develops a perfectly new limp.')
  const linger = d.word(24,'still longer','Tootles protects his fourth rib; the twins urgently need attention to opposite arms.')
  const demand = d.word(24,'demanding bandages','Put all the injured parts forward at once. Peter adds the hand that was bitten.')
  const joy = d.word(24,'glorying','Wendy checks each head, restrains a smile and lets the bed down behind them.')
  const hour = d.word(24,'scandalised','Catch sight of the footboard. On the intake of breath all ailments vanish.')
  const first = d.word(24,'To bed','First order to the boys. The neat row comes apart in a hurry.')
  const second = d.word(24,'to bed,”','Second order to Michael; point directly to the basket.')
  const obey = d.word(24,'obeyed','The very last feet disappear under the line of knees.')
  const next = d.word(24,'Next day','Light spreads across nine sleepers; the empty bed rises as the company jumps up.')
  const kind = d.word(24,'awfully tender','The new day: open both palms to show what she has for them.')
  const give = d.word(24,'gave out','Send the little rolls of linen round the expectant half-circle.')
  const every = d.word(24,'every one','The small hands close successively on all nine, even Michael’s.')
  const play = d.word(24,'played till','Unroll them across the forearms; see how well a sling sets off a shoulder.')
  const limp = d.word(24,'limping','Let each child choose a different short step. The first Twin hops on the wrong leg.')
  const slings = d.word(24,'arms in slings','Carry each other’s arms ceremoniously back to the hour for bed.')

  d.s.view(.54,3.38,2.72,-.61,1.06)
  focus(d,'Home from the lagoon',p=>face(p<home?w:p<joy?peter:w))
  const dawn = (p:number) => ease(p,next,kind)
  const rush = (p:number,i:number) => clamp(ramp(p,first,obey)*1.65-.083*i)
  quilt(d,all.slice(0,8),(p,i)=>ease(rush(p,i),.8,1)*(1-ease(p,obey,next)))
  const parcel = (p:number,i:number) => clamp(ramp(p,give,play)*2-.119*i)
  const unfold = (p:number,i:number) => clamp(ramp(p,every,limp)*1.52-.059*i)
  const order = [1,2,3,5,4,6,7,8,0]
  const angle = (i: number,p: number) => (order[i]-4)*.337+ease(p,play,25)*.81
  const limpPhase = (p:number,i:number) => ramp(p,play,25)*(3.3+.193*i)*pi+i*.68
  d.block((p,t)=>{
    const morning=dawn(p), bed=hold(p,joy,hour,next,kind)
    h.bed(bed)
    h.curtains(0)
    h.pot(0)
    h.peter(hold(p,start,arrival,home,kite))
    h.lamp(.89-.53*hold(p,first,obey,next,kind)+.08*peak(p,kind,give,play))
    h.fire(.3+morning*.69)
    d.s.exposure=.86-.19*bed+.23*morning-.15*ease(p,limp,25)
    w.route(p,[start,4.77,1.12,-half,.56],[arrival,4.4,1.12,-half],[home,2.79,-.64,2.52],
      [kite,2.06,-.34,-.49],[tell,1.33,-.62,-1.26],[late,.7,-.49,-1.58],
      [demand,.61,-.57,-.18],[joy,.61,-.57,0],[hour,-.24,-.73,-.41],[first,-.56,-.55,2.77],
      [second,-2.09,-.66,-2.36],[obey,-2.68,-.59,-2.31],[next,-2.68,-.59,-2.31],
      [kind,0,-.64,-.86],[give,0,-.64,-.98],[play,0,-.64,1.21],[limp,0,-.64,.29],[25,0,-.64,1.13])
    w.mood.damp=.72*(1-morning)
    w.mood.wind=1-ease(p,start,kite)
    w.mood.smile=.24+.59*peak(p,home,kite,tell)+.49*peak(p,demand,joy,hour)+.41*morning-.35*bed
    w.mood.brow=.73*peak(p,joy,hour,second)
    w.mood.nod=-.27*peak(p,hour,first,second)
    w.pose('embrace',peak(p,arrival,home,kite))
    w.watch(p<kite?peter:p<tell?michael:p<late?john:p<linger?curly:p<joy?tootles:p<second?slightly:
      p<give?michael:all[order.indexOf(Math.round(8*ramp(p,give,play)))])
    peter.route(p,[start,4.78,-2.35,-half,1.21],[arrival,4.78,-2.35,-half],[home,3.1,-1.14,-.67],
      [kite,2.63,-.8,-.77],[late,1.58,-.43,-1.33],[demand,1.03,-.19,-2.21],[first,berth(7),-.74,pi])
    peter.mood.damp=.98*(1-morning)
    peter.mood.smile=.31+.47*peak(p,arrival,home,tell)
    const entry = [[-.71,.82],[.62,1.24],[1.28,1.06],[1.97,.65],[.02,.8],[2.59,-.11],[1.03,.52]]
    row.forEach((name,i)=>{
      const a=c[name], [x,z]=entry[i], hop=peak(p,arrival,home,kite)
      const ang = (i-3)*.443
      a.route(p,[start,x+.17,z+1.17,[4.32,1.12]],[home,x,z,[3.3,-1.5]],[tell,x-.44,z-.06,[1.33,-.62]],
        [late,x-.48,z-.13,[.7,-.49]],[demand,.61+1.28*sin(ang),-.57+1.28*cos(ang),ang+pi],
        [first,berth(i),-.61+.44*(i%2),pi])
      a.pivot.position.y+=hop*(.19+.08*cos(3*i))
      a.pose('jump',hop)
      a.mood.damp=.41*(1-morning)
      a.mood.smile=.16+.48*hop+.3*peak(p,late,inflate,dodge)
      if (p<first) a.watch(p<home?peter:p<tell?w:p<late?i<4?john:curly:p<dodge?c[row[(i+1)%7]]:w)
    })
    michael.route(p,[start,-.82,2.71,1.96],[home,-.54,1.04,2],[kite,.29,.42,2.2],
      [late,-1.1,.79,2.31],[demand,-1.19,-.19,1.7],[first,-2.63,.19,-2.58],
      [second,-3.23,-.98,-2.49],[obey,-3.46,-1.43,0,.71,-half])
    if (p<obey) michael.watch(p<dodge?w:p<joy?peter:vec(-3.46,.7,-1.9))
    michael.fly(peak(p,second,mix(second,obey,.52),obey))
    const boast=peak(p,kite,tell,late)
    john.pose('pull',boast)
    curly.pose('reach',boast)
    tootles.mood.lean=.26*boast
    slightly.pose('brace',boast)
    c.twin1.pose('crouch',boast)
    c.twin2.pose('jump',boast)
    curly.mood.lean=.29*peak(p,inflate,dodge,demand)

    h.cradle(0)
    all.forEach((a,i)=>{
      const u=rush(p,i)
      if (a!==peter && u>.52 && morning<.37) a.wear(nights[i===8?'michael':row[i]])
      a.mood.bend=-.151*peak(p,late,inflate,dodge)+.19*peak(p,dodge,demand,joy)
      a.mood.grief=(.34+.19*sin(i))*peak(p,dodge,demand,hour)
      if (i<8) settle(a,i,u,.22+.29*cos(1.94*i))
      else if (p>=obey) tuck(h,michael,.056*bed*sin(2.3*t))
      if (p<next) return
      const walk=ramp(p,play,25), phase=limpPhase(p,i), angleNow=angle(i,p)
      const hop = sin(pi*walk)*Math.max(0,sin(phase))
      const r = 2.14+.17*cos(2*i)
      const x=mix(a.x,r*sin(angleNow),morning)
      const z=mix(a.z,-.64+r*cos(angleNow),morning)
      const yaw=turn(0,turn(angleNow+pi,angleNow+half,ease(p,play,limp)),morning)
      a.place(x,z,yaw,mix(.62,0,morning)+.52*sin(pi*morning)+(i===1?.17:.054)*hop,-half*(1-morning))
      a.rest(1-morning)
      a.mood.lids=1-morning
      a.mood.smile=.39+.26*hop
      a.mood.lean=(i%2?1:-1)*hop*(.17+.013*i)
      a.stride(walk*1.67+.047*hop,sin(pi*walk))
      a.watch(p<limp?w:all[(i+1)%9],morning)
    })
  })
  d.contact(p=>{
    w.hand('right',reach(w,-.18,1.35,.22),peak(p,home,kite,tell),.4,.12)
    w.hand('right',vec(-.51,.998,-.89),peak(p,hour,first,second),.72,.01)
    w.hand('left',vec(-2.47,.97,-.91),peak(p,first,second,obey),.52,.03)
    tootles.hand('left',tootles.at('chest',-.119,.006,.138),hold(p,tell,late,linger,demand),.28)
    const distribute=ease(p,next,kind)
    const gifts = {
      right:w.hand('right',reach(w,-.135,.88+.147*sin(pi*ramp(p,give,every)),.29),distribute,.36),
      left:w.hand('left',reach(w,.146,.83+.196*sin(pi*ramp(p,every,play)),.27),distribute,.46),
    }
    all.forEach((a,i)=>{
      const beggar = i%2?'right':'left'
      a.hand(beggar,reach(a,sign(beggar)*.074,.93-i*.015,.29),
        hold(p,mix(dodge,linger,i/9),demand,joy,hour),.13)
      fold(a,i,ease(rush(p,i),.71,1)*(1-dawn(p)))
      const seq = order[i]
      measures[i](parcel(p,seq),unfold(p,seq),gifts[seq<4?'right':'left'],sin(limpPhase(p,i)))
      const left=injured(i)==='left'
      const wrist=a.at(left?'handL':'handR').add(vec(0,-.032,.02))
      a.hand(left?'right':'left',wrist,ease(p,limp,slings),.35)
    })
  })
}
