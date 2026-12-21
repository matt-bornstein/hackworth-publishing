import { brass, paint, satinwood, tone } from '../../../furniture/finishes'
import { sequence } from '../../../furniture/workshop'
import { clamp, ease, hold, mix, peak, point, ramp, vec, type Direction } from '../direction'
import { berth, boys, cos, face, fire, focus, fold, half, hostess, nights, occupied, pi, reach, row,
  seatY, settle, sin, tuck, type House } from './house'
import { crosscut, holdSaw, make, thread } from './needlework'
import { quilt } from './quilt'

/** The first twin tries the newly dug floor before his brother has even
 * finished digging it. The bob comes out with the line on the strike. */
function fishing(d: Direction) {
  const mud = paint('satin',0x61412b), green = paint('lacquer',0x43888a)
  const hole = make(d,'Flooded auger hole',m=>{
    m.turn(green,[0,0,0],[[0,.203],[.007,.191],[.012,.18]],46)
    for (let j=0; j<3; j++) m.hoop(tone(green,1.12),[0,.012,0],.06+.045*j,.002,36)
    for (let j=0; j<33; j++) {
      const a = 2*pi*j/33
      m.bead(tone(mud,.88+.21*sin(j*3)),[.209*sin(a),.008,.209*cos(a)],[.041,.028+.014*cos(j*4),.037],14,7)
    }
  })
  hole.position.set(-1.63,.003,2.63)
  const stick = make(d,'Twin’s hazel switch',m=>{
    const stem = sequence(18,j=>[0,.38*j/17-.09*(j/17)**4,j*.044] as [number,number,number])
    m.tube(satinwood,stem,[.017,.01,.008,.003],11,34)
    for (let j=0; j<5; j++) m.bead(tone(satinwood,.71),stem[j*3+1],.016-j*.0018)
    m.bead(brass,stem.at(-1)!,.007)
  })
  const line = thread(d.s.live,'Fishing line',.0012,0xdbcb92)
  const float = make(d,'Cork bob',m=>{
    m.bead(paint('enamel',0xde4024),[0,0,0],[.014,.026,.014],14,9)
    m.disc(paint('enamel',0xffefbc),[0,.004,0],.0144,.01)
    m.disc(satinwood,[0,.026,0],.003,.054)
  })
  return { hole, stick, float, line }
}

export function furniture(d: Direction, h: House) {
  const w = hostess(d), c = boys(d,'change'), peter = d.actor('peter',2.3,-.88)
  const tink = d.actor('tink',3.04,-4.02,0,'idle',.825)
  const { john, michael, tootles, nibs, twin1, twin2, slightly, curly } = c
  const pool = fishing(d), saw = crosscut(d)
  const sleepers = [...row.map(boy=>c[boy]),peter]
  const lamp = vec(.6,2.83,-1.35)

  d.cue(4,'A wriggle back up, a breath and a drop. Let Wendy alight a fraction before her brothers.')
  const buckets = d.word(4,'buckets','Three separate shafts: the second bucket hits bottom with his knees.')
  const home = d.word(4,'especially Wendy','Wendy spins out into the empty width of her own house.')
  const room = d.word(4,'one large room','Peter opens his arms to both ends. The twins have chosen a fishing spot.')
  const dig = d.word(4,'could dig','The second twin rakes up a ring of black soil with both hands.')
  const fish = d.word(4,'fishing','The first gets a bite even before his brother has cleared the water.')
  const caps = d.word(4,'grew stout mushrooms','Let the caps push the boys up by the seat of their breeches.')
  const stools = d.word(4,'used as stools','John bounces once on the elastic cap, then gives it a solemn trial.')
  const tree = d.word(4,'Never tree','A first shoot. Tootles and Nibs bring the double-ended saw between them.')
  const morning = d.word(4,'every morning','Down on opposite knees; together take four alternating strokes.')
  const first = d.word(4,'level with the floor','A last puff of sawdust; the stump disappears.')
  const tea = d.word(4,'By tea-time','Watch the green wood put on two feet while they turn their backs.')
  const door = d.word(4,'put a door','Catch the old hinges under the two corners as the falls pay out.')
  const table = d.word(4,'becoming a table','Set it fair, push hands flat on it to test the balance.')
  const clear = d.word(4,'cleared away','Send the door back up. The children run clear of the second cut.')
  const second = d.word(4,'sawed off','Two more knees in the dust; take it down afresh.')
  const play = d.word(4,'more room to play','Curly sails clean across where the tree stood.')
  const grate = d.word(4,'enormous fireplace','A travelling glow brings Wendy over to the fire.')
  const strings = d.word(4,'stretched strings','Wendy rises on air to stretch the fibre between her hands.')
  const linen = d.word(4,'suspended her washing','Take the weight of the washing, then let it pull down on the line.')
  const wall = d.word(4,'tilted against','Two rows fall in, with Michael trying to get into the line.')
  const down = d.word(4,'let down','The foot comes forward from the wall. Wait for it.')
  const halfPast = d.word(4,'6:30','The legs touch down; Curly gets first choice.')
  const bed = d.word(4,'all the boys slept','Into their places in order, under the shelf of the lamp.')
  const packed = d.word(4,'in a tin','Seven heads along the crease and Peter on the very edge.')
  const strict = d.word(4,'strict rule','A little furtive movement and a long, entirely rigid wait.')
  const signal = d.word(4,'gave the signal','Peter sends up a silent finger, clear of the eighth pillow.')
  const roll = d.word(4,'all turned','Eight shoulders over together; no one gets ahead of the signal.')
  const also = d.word(4,'Michael should','Michael tests the space beside Curly.')
  const baby = d.word(4,'would have a baby','A beckoning finger diverts him to the suspended cot.')
  const small = d.word(4,'the littlest','Michael measures his own height with a flat palm to no purpose.')
  const hang = d.word(4,'hung up','Float him feet first over the wicker edge. Let his weight start the swing.')
  d.cue(5,'Wendy listens for the last sleeper. A moving light notices the rough workmanship.')
  const recess = d.word(5,'one recess','Lead the eye off the right edge of the great bed into the little chamber.')
  const bird = d.word(5,'bird-cage','Turn sideways to slip between the two folds.')
  const apartment = d.word(5,'private apartment','One last glance back before she reaches for the curtain.')
  const veil = d.word(5,'tiny curtain','Draw the halves together in front of herself.')
  const reveal = d.word(5,'more exquisite','Throw the folds wide to display the arrangement every bit as proudly as Peter.')
  const couch = d.word(5,'The couch','Test the upholstery by coming down upon it twice.')
  const blossom = d.word(5,'fruit-blossom','Smooth the cover with a small imperious touch.')
  const mirror = d.word(5,'Puss-in-Boots','Compare both profiles in the little glass.')
  const pie = d.word(5,'Pie-crust','Skim along the carpet to the washstand and reach out.')
  const basin = d.word(5,'reversible','A brisk flip; lift the hands before the edge comes round again.')
  const rug = d.word(5,'carpet and rugs','Test the first rug, then the other with the point of a toe.')
  const light = d.word(5,'chandelier','Float up to the unlit fitting. The light travels with its owner.')
  const glow = d.word(5,'lit the residence','Outshine the whole household in one bright indrawn breath.')
  const scorn = d.word(5,'contemptuous','Look out at the unbroken row, from left to right.')
  const nose = d.word(5,'nose permanently','Withdraw chin first, leaving the nose in the air.')

  d.s.view(.77,3.97,2.51,.96,1.06)
  focus(d,'The home under the ground',p=>face(p<tree?w:p<play?tootles:p<bed?w:p<also?peter:michael))
  focus(d,'The little apartment',()=>face(tink),true)
  const arrival = (p: number,i: number) => clamp((ramp(p,halfPast,packed)*1.85-i*.12))
  quilt(d,sleepers,(p,i)=>ease(arrival(p,i),.8,1))
  const cut = (p:number) => p<tea ? ramp(p,morning,tea) : ramp(p,second,play)
  const dip = (p:number) => hold(p,dig,fish,caps,stools)
  const doorY = (p:number) => mix(3.57,.68,clamp(hold(p,door,table,clear,second)/.9))
  d.block((p,t)=>{
    const raised = hold(p,caps,stools,clear,second), lower = ease(p,down,halfPast)
    const late = ease(p,play,bed), shift = ease(p,roll,also)
    h.tea(hold(p,tree,morning,first,tea)+hold(p,tea,door,mix(second,play,.69),play),
      hold(p,door,table,clear,second),raised)
    h.bed(lower)
    h.fire(mix(.19,1,ease(p,grate,strings))-.49*ease(p,packed,5))
    h.lamp(1-.34*ease(p,packed,5),.087*peak(p,down,halfPast,bed))
    h.wash(ease(p,strings,linen))
    h.pot(0)
    d.s.exposure = 1.02-.26*late+.13*ease(p,light,glow)
    w.route(p,[4,4.77,1.12,-half,.42],[mix(4,buckets,.43),4.77,1.12,-half,1.93],[buckets,4.77,1.12,-half],
      [home,2.65,1.12,-1.43],[room,.4,1.63,-1.09],[dig,-.92,1.75,-.56],[fish,-.92,1.75,-.56],
      [stools,-1.59,0,half],[play,-1.59,0,half],[grate,-2.66,-.19,-1.61],
      [strings,-3.65,.23,-half,.53],[linen,-3.65,.27,-half,.53],[wall,-3.44,-.38,-.25],
      [bed,-2.34,-.41,1.98],[roll,-2.34,-.41,1.98],[baby,-2.83,-.64,-2.47],[hang,-3.19,-1.01,-2.79],
      [recess,-3.19,-1.01,-2.79],[apartment,-2.51,-.58,1.99],[couch,-2.58,.27,2.32])
    w.fly(hold(p,4,buckets,buckets,home)+hold(p,grate,strings,linen,wall))
    w.pose('dance',peak(p,buckets,home,dig))
    if (p>=stools && p<=play) occupied(w,h,8,hold(p,stools,tree,table,clear))
    w.watch(p<dig?john:p<tree?vec(-1.63,0,2.63):p<play?vec(0,.76,0):p<strings?fire:
      p<wall?vec(-3.93,1.64,.33):p<roll?peter:p<recess?michael:tink)
    w.mood.smile = .3+.48*peak(p,buckets,home,stools)+.23*peak(p,also,baby,hang)
    w.mood.tilt = -.23*peak(p,also,small,5)

    john.route(p,[4,4.77,2.28,-half,1.83],[buckets,4.77,2.28,-half,.7],[home,4.77,2.28,-half],
      [room,3.27,2.28,-half],[fish,1.65,1.72,-1.91],[caps,.975,.81,pi],[table,.975,.81,pi],
      [second,1.54,1.47,-2.23],[grate,.23,1.64,-1.38],[wall,berth(3),-.61,pi],[halfPast,berth(3),-.86,pi])
    john.pose('brace',peak(p,buckets,home,room))
    john.mood.round = peak(p,4,buckets,home)
    michael.route(p,[4,-3.25,6.35,pi,1.77],[home,-3.25,6.35,pi],[room,-3.25,4.6,2.38],
      [fish,-2.21,3.17,2.35],[stools,-.975,.81,pi],[clear,-.975,.81,pi],[play,-1.61,1.17,1.78],
      [wall,-2.1,1.25,pi],[packed,-2.18,-.9,pi],[also,-2.69,-1.29,2.21],
      [small,-2.86,-1.23,-2.53],[hang,-3.46,-1.9,0,.92])
    michael.watch(p<tree?twin1:p<play?tootles:p<packed?curly:w)
    michael.mood.brow=peak(p,also,baby,hang)
    michael.mood.grief=.24*peak(p,baby,small,hang)
    if (p>=hang) {
      const fall = ease(p,hang,5), swing=.072*sin(2.17*(t-d.phase(hang)))*ease(p,hang,5)*(1-.9*ease(p,5,couch))
      michael.wear('michael')
      tuck(h,michael,swing)
      michael.place(-3.46+2.44*sin(swing),mix(-1.9,-1.43,fall),0,.92-.21*fall,-half*fall)
      michael.pivot.rotateY(-swing)
      michael.mood.lids=fall
    } else {
      h.cradle(0)
      michael.fly(ease(p,small,hang))
    }
    twin1.route(p,[4,-.08,1.11,-.57],[room,-1.55,1.72,.05],[caps,-1.55,1.72,.05],
      [tree,-.325,.81,pi],[clear,-.325,.81,pi],[play,-.97,1.52,2.52],[grate,-1.78,1.84,1.05],
      [wall,berth(1),-.75,pi])
    twin2.route(p,[4,.76,1.28,-1.3],[room,-.92,2.62,-half],[caps,-.92,2.62,-half],
      [tree,.325,.81,pi],[clear,.325,.81,pi],[play,.79,1.66,-2.26],[grate,-.31,1.9,-1.13],
      [wall,berth(2),-.31,pi])
    twin2.pose('kneel',hold(p,room,dig,fish,caps))
    pool.hole.visible = p>=room
    pool.hole.scale.setScalar(.01+.99*ease(p,room,dig))
    curly.route(p,[4,-1.61,-.91,1],[dig,-.325,-.81,0],[clear,-.325,-.81,0],
      [second,-1.51,-.92,.97],[play,-.88,-.16,1.37],[grate,1.67,.43,1.38],
      [strings,-1.88,-.82,-1.95],[wall,berth(0),-.41,pi])
    const jump = peak(p,play,mix(play,grate,.39),grate)
    curly.pivot.position.y += .61*jump
    curly.pose('jump',jump)
    slightly.route(p,[4,2.45,-1.78,-.11],[fish,.325,-.81,0],[clear,.325,-.81,0],
      [play,1.63,-.49,-1.32],[strings,2.56,.48,-1.54],[wall,berth(6),-.52,pi])
    peter.route(p,[4,2.31,.26,1.21],[home,2.31,.26,1.21],[room,1.56,.12,-1.38],
      [caps,1.59,0,-half],[clear,1.59,0,-half],[play,2.31,-.31,-1.17],
      [grate,1.3,-1.02,-1.3],[wall,berth(7),-.76,pi])
    peter.pose('yearn',peak(p,home,room,fish))
    for (const [a,s] of [[tootles,-1],[nibs,1]] as const) {
      a.route(p,[4,s*1.14,-1.09,-s*.91],[caps,s*.975,-.81,0],
        [tree,s*.975,-.81,0],[morning,s*.665,s*.106,-s*half],[tea,s*.665,s*.106,-s*half],
        [door,s*.975,-.81,0],[clear,s*.975,-.81,0],[second,s*.665,s*.106,-s*half],
        [play,s*.665,s*.106,-s*half],[grate,s*1.08,.72,-s*half],[strings,s<0?-.13:.92,.64,2.78],
        [wall,berth(s<0?4:5),-.4,pi])
      const saw = holdSaw(cut(p))
      a.pose('kneel',saw)
      a.mood.bend = saw*(.47+.087*s*sin(8*pi*cut(p)))
      a.mood.nod = -.19*saw
    }
    if (p>=caps && p<=clear) {
      for (const [a,i] of [[curly,1],[slightly,2],[twin1,5],[twin2,6],[john,7],[michael,4],[peter,9]] as const) {
        if ((i===5||i===6||i===4)&&p<tree) continue
        const fold = hold(p,caps,stools,table,clear)
        a.place(h.seats[i][0],h.seats[i][2],i===9?-half:i<4?0:pi,fold*seatY(a))
        a.pose('sit',fold)
      }
      john.mood.bend = .27*peak(p,stools,tree,morning)
    }
    sleepers.forEach((a,i)=>{
      const u = arrival(p,i)
      if (u===0) {
        a.watch(p<room?w:p<stools?pool.hole:p<play?vec(0,.18,0):p<wall?w:lamp)
      } else {
        if (i<7 && u>.55) a.wear(nights[row[i]])
        settle(a,i,u,.026*sin(i)*peak(p,packed,strict,signal)+1.19*shift,
          .97-.48*hold(p,strict,signal,roll,also))
      }
    })

    const opening = 1-hold(p,apartment,veil,d.at(5,'No woman'),reveal)
    h.curtains(opening)
    h.basin(ease(p,basin,d.at(5,'chest of drawers')))
    tink.visible = p>=5
    tink.route(p,[5,1.95,-2.77,.56,1.13],[recess,2.8,-3.38,2.48,1.07],[bird,3.04,-3.92,pi,.89],
      [apartment,3.04,-3.997,.04,.824],[reveal,3.04,-3.997,0,.824],
      [couch,3.04,-4.096,0,seatY(tink,.905)],[blossom,3.04,-4.096,0,seatY(tink,.905)],
      [mirror,2.941,-4.055,-2.88,.822],[pie,2.912,-3.996,-half,.822],[basin,2.912,-3.996,-half,.822],
      [rug,3.021,-4.009,-.34,.822],[light,3.022,-3.989,0,1.008],[glow,3.049,-3.962,.15,.905],
      [scorn,3.04,-3.866,-1.22,.926],[nose,3.032,-3.923,-.62,.91],[6,3.044,-4.019,.2,.824])
    const test = hold(p,reveal,couch,blossom,mirror)
    tink.pose('sit',test)
    tink.pivot.position.y += test*.021*sin(2*pi*ramp(p,couch,blossom))**2
    tink.fly(1-hold(p,bird,apartment,rug,light)-ease(p,nose,6))
    tink.mood.glow = .61+1.74*peak(p,light,glow,scorn)
    tink.mood.nod = .38*peak(p,couch,blossom,mirror)-.42*ease(p,scorn,nose)
    tink.mood.shake = .63*sin(2*pi*ramp(p,mirror,pie))
    tink.mood.tilt = -.31*peak(p,glow,scorn,nose)
    tink.watch(p<bird?vec(3.04,1,-4.1):p<couch?w:p<mirror?vec(3.09,.9,-4.1):p<pie?vec(2.84,1.083,-4.26):
      p<rug?vec(2.847,.931,-4.012):p<light?vec(3.006,.82,-4):p<glow?vec(3.04,1.23,-4):peter,.56)
  })

  d.contact(p=>{
    const angle = peak(p,dig,fish,caps)
    const cast = dip(p)
    pool.stick.visible = pool.float.visible = cast>0
    pool.stick.position.copy(twin1.hand('right',reach(twin1,-.097,.795,.19),cast))
    pool.stick.rotation.set(.56-.63*angle,.035,0)
    const tip = point(pool.stick,0,.29,.748)
    const bob = pool.float.position.set(-1.63+.036*sin(pi*cast),.021+.214*angle,2.63)
    pool.line(cast>0,tip,tip.clone().lerp(bob,.57).add(vec(.024,-.09,0)),bob)
    twin2.hand('left',vec(-1.44,.076,2.64),peak(p,room,dig,fish),.32)
    saw(tootles,nibs,cut(p))
    if (p>=door && p<second) {
      const y = doorY(p), catchDoor = ease(y,1.39,.99)
      tootles.hand('right',vec(-1.247,y+.015,-.49),catchDoor)
      nibs.hand('left',vec(1.247,y+.015,-.49),catchDoor)
      john.hand('right',vec(1.247,y+.015,.49),catchDoor)
      michael.hand('left',vec(-1.247,y+.015,.49),catchDoor)
    }
    const line = hold(p,grate,strings,linen,wall)
    w.hand('left',vec(-3.93,1.64,.08),line,.5)
    w.hand('right',vec(-3.93,1.64,.43),line,.58)
    sleepers.forEach((a,i)=>fold(a,i,ease(arrival(p,i),.71,1)))
    peter.hand('right',vec(1.68,1.02,-3.21),peak(p,strict,signal,roll),.82,.01)
    michael.hand('left',michael.at('head',.026,.226,0),peak(p,baby,small,hang),.07)
    w.hand('right',reach(w,-.15,.86,.28),peak(p,also,baby,small),.5,.12)
    const curtain = hold(p,bird,apartment,veil,d.at(5,'fastidious'))
    for (const s of [-1,1]) tink.hand(s<0?'right':'left',vec(3.04+s*mix(.068,.013,ease(p,apartment,veil)),.954,-3.935),curtain)
    tink.hand('left',vec(3.097,.918,-4.086),peak(p,couch,blossom,mirror),.03)
    tink.hand('right',vec(2.884,.936,-4.015),peak(p,pie,basin,rug),.38)
  })
}
