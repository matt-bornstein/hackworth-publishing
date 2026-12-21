import type { Suit } from '../fitting/wardrobe'
import { bell, blend, ease, fade, sides, tau, type Dye } from '../fitting/pattern'
import {
  band, belt, button, buttons, crossover, cuffs, inset, piping, placket,
  pocket, revers, roll, tie, welt, type Edge,
} from '../fitting/seams'
import type { PortraitFit } from '../portrait'
import { braid, brass, broadcloth, claret, cord, cut, epaulettes, gilt, indigo,
  lacing, linen, nacre, pewter, seal, seams, stock } from './loft'
import { cards, type Identity } from './watches'

const { abs, sin, cos, PI } = Math

// The professor's watch chain runs in two catenaries between the button
// and the little keeper at the pocket mouth. The stem is not a second watch.
function fob(s: Suit, k: number, h: number, width: number) {
  const { body, metal } = s
  for (const chain of [0, 1]) {
    const path = (u: number) => body(k * (.039 + width * u),
      h - (.106 + chain * .041) * sin(PI * u) + u * .077, 13 + 9 * u + chain * 4)
    metal.cord(chain ? brass : gilt, 1.2, path, 28)
    for (let j = 1; j < 16; j++) {
      const pin = path(j / 16)
      metal.stud(pin, body(.1, .6).p.normalize(), 2.37, j % 2 ? brass : gilt, 1.58)
    }
  }
  button(metal,body,.04*k,h,brass,6,11)
  button(metal,body,(width+.039)*k,h+.077,gilt,7,18)
}

function pencil(s: Suit, a: number, h: number) {
  const { body, coat } = s
  pocket(s,a,h,.241,.218,0x6a4231,0x97654c,brass,.013)
  const edge = (k: number): Edge => [[a+.029*k,h-.01],[a+.047+.03*k,h+.105]]
  inset(coat,body,0xe5bd70,edge(-1),edge(1),8,3,5,1)
  button(s.metal,body,a+.044,h+.1,pewter,5.6,10)
}

// Three distinctions which survive the steward's change of clothes: the
// professor's analytical kit, Conseil's green knot, Ned's transverse ribs.
export function professor(f: PortraitFit, travelling: boolean) {
  const shade = travelling ? 0x77432d : 0x875239
  const collar = travelling ? 0x513326 : 0x533d34
  const s = cut(f,'Aronnax',travelling ? 'Museum travelling frock' : 'Russet byssus study coat',{
    dye: broadcloth(shade,0xba855f,travelling ? 1 : .74), pad: travelling ? 10 : 5,
    length: travelling ? 215 : 99, hemline:a => (travelling ? 122 : 32) * cos(a) + 12 * cos(3*a),
    relief:(a,h) => 2 * cos(13*a + 7*h) * bell(h,.12,.26) + 5 * bell(a,PI,.1),
    armRelief:(a,t) => 2.37 * cos(37*t + 3*sin(2*a)) * bell(t,.591,.204),
    leg: { dye: a => blend(0x453e40,0x6c5541,.6 * cos(9*a)**8), crease: 4.12,
      width: [73,66,61,84], boot: travelling ? undefined : [.163,seal,collar] },
    last:travelling ? 'chelsea' : 'buskin', upper:0x533326, edge:0x9c633b,
  })
  placket(s,collar,0,s.hem+.038,.504,.046)
  revers(s,linen,collar,travelling ? .377 : .501,travelling ? 1.142 : .92,0xd4a16d)
  if (travelling) stock(s,0x3c5263,gilt,1.083)
  else tie(s,0x27535f,.52,.187,-.044)
  buttons(s,.02,.027,.364,4,travelling ? brass : nacre,7.2,10)
  for (const k of sides) {
    const a = k*.787
    pocket(s,a,.194,.568,.209,shade,collar,nacre,k*.027)
    welt(s.coat,s.body,0xb77d52,[[k*.37,.58],[a,.683],[1.119*k,.72]],1.61)
  }
  fob(s,-1,.474,.677)
  pencil(s,.713,.611)
  seams(s,collar,0x9e6941)
  cuffs(s,collar,nacre,.067)
  for (const { side, at } of s.arms) {
    band(s.coat,at,.971,1,linen,5,32)
    button(s.metal,at,-side*1.467,.983,nacre,5.4,7)
    inset(s.coat,at,0x634033,[[2.46,.441],[2.14,.562],[2.49,.678]],
      [[3.731,.44],[4.15,.561],[3.729,.677]],3,10,9)
  }
  return s
}

// At Santorin only the coat comes off; the same boots and trousers must
// still be there, and the professor is not suddenly dressed for bed.
export function shirtsleeves(f: PortraitFit) {
  const s=cut(f,'Aronnax','Santorin · linen and an open waistcoat',{
    pad:1,length:31,hemline:a=>-21*cos(4*a),crumple:1.36,
    dye:broadcloth(0x79553b,0xbda47c,.97),
    sleeve:(a,t)=>blend(linen,0x9f8a71,.37*bell(t,.19,.111)+.088*cos(17*a)),
    leg:{dye:a=>blend(0x453e40,0x6c5541,.6*cos(9*a)**8),crease:4.12,
      width:[73,66,61,84],boot:[.163,seal,0x533d34]},
    last:'buskin',upper:0x533326,edge:0x9c633b,
  })
  revers(s,linen,0x66412d,.472,.716)
  buttons(s,0,.124,.426,4,nacre,5.8)
  cuffs(s,linen,0xc8b79d,.098)
  for(const {at,side} of s.arms) {
    band(s.coat,at,.36,.397,indigo,4,32)
    button(s.metal,at,-side*1.32,.381,brass,4.9,8)
  }
  pocket(s,-.643,.394,.383,.164,0x6e4935,0x8a5139)
  fob(s,-1,.324,.576)
  return s
}

export function valet(f: PortraitFit, travelling: boolean) {
  const teal = travelling ? 0x37515a : 0x30615f, trim = 0x203e43
  const s = cut(f,'Conseil',travelling ? 'Bottle-green frock and vest' : 'Folded travelling kit',{
    pad: travelling ? 7 : 4, dye: broadcloth(teal,0x7f9083,.59),
    arm:[79,70,56,58,42], length:travelling ? 176 : 68, crumple:.62,
    hemline:a=> (travelling ? 117 : 21) * cos(a) - 17 * cos(4*a),
    leg: { width: [64,68,63,88], dye:travelling ? 0x3d3b33 : 0x315058,
      boot:travelling ? undefined : [.224,seal,0x685247], crease:3.4 },
    last:travelling ? 'spat':'buskin', upper:seal, edge:0x635442,
  })
  revers(s,nacre,travelling ? trim : 0x42746c,.446,.822)
  stock(s,0x206653,nacre,.828)
  for (const k of sides) {
    buttons(s,.257*k,.112,.504,4,nacre,5.84,5)
    pocket(s,k*.79,.218,.53,.177,teal,trim,nacre)
    welt(s.coat,s.body,trim,[[k*.17,s.hem],[k*.194,.262],[k*.39,.537]],1.98,3,21)
  }
  seams(s,0x598479,trim)
  cuffs(s,trim,linen,.091)
  for (const {at,side} of s.arms) {
    band(s.coat,at,.96,1,nacre,6,32)
    for (let j=0;j<3;j++) button(s.metal,at,-side*1.68,.89+j*.03,nacre,4.4,6)
  }
  // Slotted specimen labels, ready even when the doctor isn't.
  for (let j=0;j<3;j++) {
    const x=.538+j*.119
    inset(s.coat,s.body,j===1?0xc69a60:linen,[[x,.548],[x,.71-.017*j]],
      [[x+.099,.548],[x+.099,.713-.017*j]],6,4,6,1)
  }
  pocket(s,.709,.659,.487,.173,teal,trim,nacre,.009)
  return s
}

function guernsey(s: Suit, striped: boolean, collar: Dye, pale: Dye) {
  const { body, coat } = s
  roll(s,collar,21,12,5)
  if (striped) for (let j=0;j<4;j++) {
    const h=.313+j*.101
    inset(coat,body,pale,[[-.73,h+.009],[-.73,h+.036]],[[.73,h-.004],[.73,h+.024]],2.4,23,3,1)
  }
  for (const k of sides) {
    const a = k*1.14
    welt(coat,body,collar,[[a,.579],[a*.96,.793],[a*.56,.976]],5,3,23)
    for (let i=0;i<3;i++) {
      const x = k*(.81+i*.083)
      coat.cord(pale,1.31,t=>body(x+.026*sin(t*37),.185+t*.493,2),34,5)
    }
  }
  cuffs(s,collar,pale,.134)
  band(coat,body,s.hem,s.hem+.084,collar)
}

export function harpooner(f: PortraitFit, travelling: boolean, exhausted = false) {
  const wool=travelling ? 0x274557 : 0x355569, rib = 0x1b3645
  const s = cut(f,'Land',travelling ? 'Quebec gansey' : 'Whaler’s four-bar jersey',{
    dye:(a,h)=>blend(wool,0x7c8276,.094+.105*sin(47*a)+.034*cos(5*h)),
    pad: exhausted ? 3 : 9, arm: [96,87,71,77,56], length:43,
    relief:(a,h)=>1.91*cos(33*a)+4*bell(h,.133,.081)*sin(51*h+3*cos(a*2)),
    armRelief:(a,t)=>2.1*sin(21*a+t*5)+4.4*sin(t*62+cos(a*3))*bell(t,.82,.12),
    leg: { width: [72,76,71,102],dye: travelling ? 0x433931 : 0x353c47, boot:[.29,seal,cord],crease:.96 },
    upper:seal,edge:0x674a32, last:'tread', finish:[.86,.296,.689],
  })
  guernsey(s,true,rib,linen)
  // The red handkerchief is tied above the breast; his other, white,
  // handkerchief for signalling a warship belongs to the right grip.
  stock(s,claret,brass,.85)
  belt(s,.086,.11,0x593324,pewter,.089)
  for (const k of sides) {
    const {at} = s.legs[k<0 ? 0 : 1]
    const guard: Edge = [[-.751,.347],[-.89,.439],[-.621,.551]]
    inset(s.trousers,at,0x5a5549,guard,guard.map(([a,h])=>[-a,h]),4,12,11,5)
    welt(s.trousers,at,cord,guard,1.54,6,14)
  }
  // Empty frog and sheath. The free blade is a moving stage property.
  inset(s.coat,s.body,seal,[[1.239,-.13],[1.012,.15]],[[1.273,-.127],[1.269,.166]],13,7,11,5)
  button(s.coat,s.body,1.095,.131,brass,7,19)
  for (const h of [.053,.089]) welt(s.coat,s.body,cord,[[1.073,h],[1.32,h+.03]],3.13,17)
  return s
}

export function officer(f: PortraitFit, id: 'Nemo'|'Mate'|'Farragut', late=false) {
  const nemo = id==='Nemo', navy = id==='Farragut'
  const face = navy ? 0x17243a : nemo ? 0x162835 : 0x153c40
  const ink = late ? 0x1c2d3b : cards[id].coat, trim = id==='Mate' ? pewter : gilt
  const s = cut(f,id,navy ? 'Frigate officer’s blue' : nemo ? 'Master’s blue byssus' : 'Sea-green watch coat',{
    dye:broadcloth(ink,nemo?0x456075:0x739086,.523), pad:navy?9:nemo?6:3,
    length:navy?212:nemo?126:71, crumple:navy?.58:nemo?.46:.83,
    hemline:a=>(navy?106:nemo?42:10)*cos(a)+8*cos(4*a),
    relief:(a,h)=>bell(abs(a),2.73,.144)*ease(.351,-.07,h)*10+bell(h,.632,.19)*cos(8*a),
    neck:[nemo?84:92,nemo?81:88,navy?24:19],
    leg:{dye:navy?0x202a42:nemo?0x22394b:0x344949,boot:navy?undefined:[nemo?.328:.3,seal,0x694f39],
      width:navy?[81,70,64,91]:nemo?[59,64,67,88]:[64,75,75,102],crease:navy?4:2.27},
    upper:navy?0x201c20:seal,edge:0x5b4536,last:navy?'chelsea':'buskin',finish:[.67,.34,.523],
  })
  const { coat,body,metal } = s
  if (navy) {
    revers(s,linen,face,.545,1.105,brass)
    stock(s,0x191a23,nacre)
  } else {
    band(coat,body,.91,.998,face,7)
    for (const k of sides) {
      const d=k*.541
      inset(coat,body,face,[[d*.2,.17],[d*.5,.633],[d*.69,.917]],
        [[d*.4,.17],[d*.68,.621],[d,.915]],4,6,22)
      welt(coat,body,trim,[[d*.42,.17],[d*.701,.621],[d*1.025,.915]],1.12,5,24)
    }
    if (nemo) {
      // An embroidered initial echoed later on the polar and battle flags.
      const n:Edge = [[.594,.62],[.591,.695],[.792,.618],[.79,.697]]
      welt(metal,body,gilt,n,2.08,3,21)
      welt(metal,body,brass,[[.538,.59],[.696,.574],[.845,.59]],1.39,2,9)
    } else lacing(s,s.arms[0].at,.15,.639,.313,.169,5,cord)
  }
  for (const k of sides) {
    const a=k*(navy?.401:.366)
    for(let i=0;i<5;i++) {
      const h=.213+i*(navy?.094:.139)
      button(h<.38?coat:metal,body,a*(.75+.55*h),h,trim,navy?9:7.6,9)
    }
    for (const { at } of [s.legs[k===1 ? 1:0]]) {
      if (navy) welt(s.trousers,at,brass,[[1.539,.019],[1.628,.49],[1.57,.879]],3.8,2,48)
      else band(s.trousers,at,.221,.242,0x684836,3,32)
    }
    welt(coat,body,face,[[.55*k,.127],[1.15*k,.217]],5,6)
    welt(coat,body,trim,[[.55*k,.116],[1.15*k,.206]],1.17,6)
  }
  seams(s,face,0x536570)
  epaulettes(s,face,trim,navy?.115:nemo?.082:.043,navy?3:nemo?2:1)
  cuffs(s,face,trim,.161)
  braid(s,.837,trim,navy?3:nemo?2:1)
  if (!navy) {
    belt(s,.097,.093,seal,trim,nemo?0:-.361)
    for (const h of [.919,.982]) piping(s,brass,h,1.22)
  }
  return s
}

// Both men remain clothed after the knife cuts. The wet linen is close
// around the arm and looser at the hip. Their boots are gone, not re-dyed.
export function washed(f: PortraitFit, id: Identity, rest: boolean) {
  const master=id==='Aronnax'
  const shirt=master?0xd5c5a8:0x9cb6b0, base=master?0x6e6659:0x4e6462
  const s=cut(f,id,rest?'Sleeping shirt':'Wet linen underlayers',{
    pad:rest?4:0,length:rest?109:48,bare:!rest,
    dye:(a,h)=>blend(shirt,base,rest?.06:.5+.28*cos(a*9+23*h)*sin(13*h)+.07*sin(a*17)),
    relief:(a,h)=>3*sin(a*14+3*h)+2*sin(51*h+4*sin(4*a))*bell(h,.39,.241),
    leg:{dye:master?0x594d41:0x384c4f,width:master?[48,55,52,79]:[46,58,55,86],ripple:1.34,crease:.68},
    last:'carpet',edge:0x958169,finish:rest?[.875,.223,.54]:[.404,.255,.451],
  })
  placket(s,shirt,master?.018:-.052,.563,.996)
  buttons(s,master?.018:-.052,.619,.847,3,nacre,5)
  cuffs(s,shirt,base,.08)
  for (const {at} of s.legs) band(s.trousers,at,0,.058,base,2,32)
  seams(s,base,base)
  return s
}

export function shore(f: PortraitFit, id: Identity, yard=false) {
  const ink=cards[id].coat, land=id==='Land', dark=fade(ink,.54)
  const s=cut(f,id,yard?'Boatbuilder’s apron':'Bush and basalt walking coat',{
    dye:broadcloth(ink,0xcfa468,.72),pad:land?9:4,length:land?36:83,
    sleeve:(a,h)=>blend(ink,linen,ease(.738,.91,h)*(.43+.067*sin(a*17))),
    armRelief:(a,t)=>bell(t,.733,.055)*(8+3*cos(a*11+t*31)),crumple:1.3,
    upper:land?seal:0x694337,last:land?'tread':'buskin',edge:cord,mud:yard?.27:.62,
    leg:{dye:land?0x373433:0x55554a,boot:[.203,0x4a3530,cord],ripple:1.22,crease:1},
  })
  if (land) guernsey(s,true,indigo,linen)
  else {
    revers(s,nacre,dark,.661,.86)
    buttons(s,0,.317,.629,4,nacre,6)
    pocket(s,-.71,.596,.463,.194,ink,dark,brass)
    for(const {at} of s.arms) band(s.coat,at,.678,.754,dark,5,32)
  }
  if (yard) {
    inset(s.coat,s.body,0x6a462f,[[-1.151,-.256],[-1.36,.21],[-.51,.756]],
      [[1.16,-.269],[1.35,.21],[.49,.756]],11,24,23,4)
    for(const k of sides) welt(s.coat,s.body,cord,[[k*.372,.728],[k*1.16,.981]],9,9)
    belt(s,.181,.07,0x543527,brass)
    return s
  }
  if (id==='Aronnax') pencil(s,.661,.671)
  stock(s,land?claret:id==='Conseil'?0x1b664d:0x5b3228,brass,.714)
  const k=land?1:-1
  // Cross-body strap, gusseted satchel and buckles follow the actual seam.
  const strap=(d:number):Edge=>[[1.192*k+d*.114,.192],[.63*k+d*.117,.471],
    [-.481*k+d*.102,.768],[-1.26*k+d*.145,.925]]
  inset(s.coat,s.body,0x5b3624,strap(-1),strap(1),14,6,32)
  for(const j of sides) welt(s.coat,s.body,cord,strap(j),1.2,15,34)
  pocket(s,k*1.24,.268,land?.875:.595,land?.391:.235,0x643b25,0x975e37,brass,k*.014)
  belt(s,.084,.071,0x543729,brass,-.146)
  return s
}

export function winter(f: PortraitFit, id: Identity, flight=false, refuge=false) {
  const base=cards[id].coat, sea=flight||refuge
  const ink=refuge?0x526466:flight?0x54443e:base, edge=refuge?0xc2a580:0x423632
  const s=cut(f,id,refuge?'Loffoden borrowed wool':flight?'Seal-lined byssus greatcoat':'Southern furs',{
    dye:(a,h)=>blend(ink,edge,.109+.043*cos(26*a)+.041*sin(63*h+3*sin(5*a))),
    pad:sea?17:23,length:sea?212:189,hemline:a=>41*cos(a)-19*cos(3*a-.4),
    crumple:.78,neck:[102,94,28],arm:[98,89,75,81,71],
    armRelief:(a,h)=>3*cos(a*9)*bell(h,.59,.19),finish:[.884,.35,.613],
    leg:{dye:0x363840,width:[74,79,73,102],boot:[sea?.283:.33,seal,0x624638],ripple:.85},
    last:refuge?'buskin':'tread',upper:seal,edge:0x956448,
  })
  crossover(s,edge,cord,.237,.382,id==='Conseil'?-1:1)
  roll(s,edge,32,23,5)
  for (const k of sides) {
    buttons(s,k*.372,.31,.714,4,id==='Nemo'?gilt:brass,9.44,13)
    pocket(s,k*.853,.179,.561,.262,ink,edge,brass,k*.027)
    welt(s.coat,s.body,edge,[[k*1.18,.219],[k*1.084,.562],[k*1.461,.836]],3.1)
  }
  cuffs(s,edge,cord,.12)
  belt(s,.216,.087,0x47352c,brass)
  if (flight) {
    // The opening is broad enough for a packet of manuscript notes.
    pocket(s,-.732,.71,.494,.269,0x54443e,0x41332b,nacre)
    welt(s.coat,s.body,cord,[[-.16,s.hem],[-.161,.198]],2.4)
  }
  // Long guard hairs breaking the rolled fur outline. Kept in a separate
  // skin so the finery doesn't consume the coat's refinement allowance.
  for (let j=0;j<96;j++) {
    const a=tau*j/96
    s.hide.cord(blend(edge,cord,.19+.13*cos(j*3.24)),2.8,u=>{
      const pin=s.body(a+.02*sin(u*PI),.964-.061*u,17+13*sin(3*u)+4*cos(9*j))
      pin.p.y+=.012*(1-u)+.0087*sin(17*j)*u
      return pin
    },6,5)
  }
  if(id==='Land') stock(s,claret,pewter,.76)
  if(id==='Conseil') stock(s,0x35685a,nacre,.73)
  if(id==='Nemo') epaulettes(s,edge,gilt,.05,2)
  return s
}

export function respite(f: PortraitFit, id: Identity) {
  const edge = id==='Land'?claret:id==='Conseil'?0x1d5b49:0x9f694a
  const wool = id==='Land'?0x414853:id==='Conseil'?0x65706a:0x90725c
  const s=cut(f,id,'Loffoden mended sea wool',{
    dye:(a,h)=>blend(wool,linen,bell(h,.698+.036*cos(16*a),.021)*.78+.041*cos(14*a)),
    pad:11,length:62,crumple:1.39,leg:{dye:0x493a38,ripple:1.36,crease:.97},
    last:'carpet',upper:0x46352e,edge,
  })
  guernsey(s,id==='Land',edge,nacre)
  for (const h of [.698,.769]) {
    s.coat.cord(linen,2,u=>s.body(tau*u,h+.024*cos(tau*u*16),1),96)
  }
  for(const { at, side } of s.arms) {
    inset(s.coat,at,fade(wool,.75),[[2.31,.473],[2.22,.644]],[[3.93,.459],[4.046,.664]],4,8,10)
    for(let j=0;j<7;j++) {
      const a=2.24+.293*j
      welt(s.coat,at,cord,[[a,.642],[a+.121*side,.669]],1.3,6,4)
    }
  }
  return s
}
