import { tone, type Paint } from '../../../furniture/finishes'
import { front, mix, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { centre, clamp, coat, ink, mark, mount, piece } from './bench'
import { glass } from './glass'
import { cellar } from './liquid'

const { abs, asin, cos, max, PI, sin } = Math
type Kind = 'Medoc' | 'De Grave'
type Form = {
  outside: P[]; inside: P[]
  tint: Paint; pitch: Paint; red: number
  neck: number; bore: number
}

// Stations are height and the two semi-axes in mm. A green-black mallet
// bottle with a deep kick; a much flatter amber-green flask blown into a
// ribbed dip mould. Both lie on their broad side on the cellar's ledge.
const forms: Record<Kind,Form> = {
  Medoc: {
    outside: [
      [-128,0,0],[-129,13,12],[-133,24,22],[-143,39,35],[-159,53,49],
      [-167,61,56],[-170,68,61],[-169,73,65],[-165,78,69],[-158,81.3,72],
      [-147,83.5,74.4],[-129,84.6,75.8],[-106,84.98,76.3],[-92,84.7,76.2],
      [-81,83.4,75.7],[-74,81,73.9],[-68,77,70],[-62,70,64],[-56,60,55],
      [-50,48,45],[-43,37,35],[-36,30.2,29.6],[-27,25.7,25.1],[-16,23.2,22.9],
      [2,21.1,20.9],[21,19.7,19.5],[63,17.3,17.4],[98,15.99,15.97],[126,15.2,15.2],[140,15.2,15.2],
    ],
    inside: [
      [-119,0,0],[-120,12,11],[-125,25,23],[-134,40,36],[-149,53,48],
      [-158,62,55],[-160,68,61],[-158,73,65],[-152,76.2,68],[-141,78.6,70],
      [-112,79.8,71.6],[-91,79.2,71.3],[-81,77.6,70],[-73,74.4,67],[-68,69.8,63.5],
      [-61,58,53],[-55,46,42],[-48,34.5,32],[-38,25.4,24.9],[-27,20.9,20.3],
      [-14,18.3,18],[10,16.3,16.2],[59,13.3,13.3],[101,11.81,11.81],[126,11,11],[140,11,11],
    ],
    tint:ink(0x48583d), pitch:ink(0x8f3025), red:0x69132a, neck:15.2, bore:11,
  },
  'De Grave': {
    outside: [
      [-142,0,0],[-144,10,7],[-149,21,14],[-162,38,24],[-168,46,28],
      [-170,52,31],[-169,57,34],[-166,60,36],[-163,60.5,36.4],[-161,59.3,35.7],
      [-158,61.3,36.6],[-150,71,41.5],[-139,78.7,45.3],[-128,82.8,47.2],
      [-112,84.98,48.4],[-99,84.3,47.6],[-89,81,46.4],[-78,74.6,43],[-65,64.1,39.3],
      [-54,50,34.3],[-46,37.8,28.9],[-38,28.8,24.1],[-29,23.72,21.7],
      [-12,20.1,20.1],[9,19,19],[46,17.67,17.7],[86,16.6,16.6],[126,15.7,15.7],[140,15.7,15.7],
    ],
    inside: [
      [-135,0,0],[-137,13,9],[-143,24,16],[-154,38,24],[-159,47,28],
      [-159.2,52,30],[-154,58,32],[-146,67,36],[-137,73,40],[-123,79,42.7],
      [-112,80,43.4],[-96,78.6,42.8],[-86,74.4,40.4],[-76,67.2,37],[-62,52.8,32.8],
      [-51,35.3,25],[-42,25.2,20.2],[-34,20.3,17.7],[-20,16.4,16.2],[-3,15.2,15.2],
      [46,13.72,13.7],[87,12.68,12.68],[126,11.5,11.5],[140,11.5,11.5],
    ],
    tint:ink(0x756535), pitch:ink(0x482424), red:0x771c26, neck:15.7, bore:11.5,
  },
}

const tooth = (v: number) => 2*asin(sin(v))/PI
function fracture(a: number, f: number, flagon: boolean) {
  const q = flagon ? a+1.6 : a
  return 2.31*tooth(3*q)+1.78*tooth(8*q+.6)+.91*tooth(23*q)+.46*tooth(41*q)
    + f*.69*sin(q*7+.6) + .46*sin(f*PI)*cos(26*a)
}

function surface(a: number, [y,x,z]: P, flagon: boolean, inner=false): P {
  if (y===140) y += fracture(a,inner ? 1 : 0,flagon)
  // The tooled throat is round. Leave its last two rings undistorted so
  // both sides of every tooth mate with the edge of the cut exactly.
  const warp = clamp(x/38)*clamp((126-y)/24)*(.37*cos(3*a+.027*y)+.32*sin(5*a-.02*y))
  const rib = flagon && !inner ? 1.48*clamp(1-abs(y+65)/29)*(.5+.5*cos(16*a+.024*y)) : 0
  return [(x+warp*cos(a)**2+rib)*sin(a),y,(z+warp+rib)*cos(a)]
}

function bottle(m: Workshop, form: Form, flagon: boolean) {
  for (const inner of [false,true]) {
    const rows = inner ? form.inside : form.outside
    m.patch(form.tint,128,rows.length-1,(u,_v,_i,j)=>{
      const a = tau*u, [x,y,z] = surface(a,rows[j],flagon,inner)
      const light = (inner ? .69 : .99) - .15*clamp((-y-130)/39) + .07*sin(14*a+.05*y)
      return [x,y,z,light,u*(flagon?372:492),y]
    },true,inner)
  }
  // The ring scar where the iron pontil broke away is chased on the
  // inside of the kick. It isn't a flat black disc across the foot.
  const y = flagon ? -145 : -130.7
  m.tube(tone(form.tint,.63),sequence(49,i=>{
    const a = tau*i/49
    return [11.7*sin(a),y+.46*cos(a*7),(flagon?8.1:10.5)*cos(a)]
  }),1.46,8,0,true)
  radial(15,a=>m.bead(form.tint,[9.71*sin(a),y+.45*cos(3*a),7.38*cos(a)],1.47,7,4))
  if (flagon) {
    // Pulled loop behind the gripping hand. Both pinch joins spread onto
    // the shoulder; the two fine applied threads follow the loop all round.
    const loop: P[] = [[0,71,-14],[0,72,-25],[0,64,-40],[0,46,-58],[0,21,-68],
      [0,-18,-67],[0,-42,-57],[0,-57,-34]]
    m.tube(form.tint,loop,[7.4,5.81,5.29,5.08,5.21,5.6,6.34,8.1],18,54)
    for (const sign of signs) m.tube(tone(form.tint,1.47),
      loop.map(([x,y,z])=>[x+sign*5.31,y,z]),[1.41,1.1,1.32],8,48)
    m.bead(form.tint,[0,-58,-36],[10,12.3,5.7],21,10)
    m.bead(form.tint,[0,71,-16],[8.3,11.7,5.4],18,9)
  }
}

// Applied hot-glass seal with a relief die rather than a paper label.
function seal(m: Workshop, form: Form, flagon: boolean) {
  const tint = tone(form.tint,1.52), raised = tone(tint,1.45)
  m.at([0,-108,flagon ? 48 : 76],front,()=>{
    m.turn(tint,centre,[[-4.1,12],[-2,17],[-.7,18.1],[1.6,18.5],[2.9,17.7],
      [3.6,16.2],[3.6,14.8],[3,13.6,.72],[3,0,.74]],52,1,false)
    m.hoop(raised,[0,3.6,0],15.4,.78,48,7)
    radial(29,a=>m.bead(raised,[13.9*sin(a),3.4,13.9*cos(a)],.71,7,3))
    if (flagon) {
      m.tube(raised,sequence(31,i=>{
        const a = .36+5.56*i/30
        return [8.5*cos(a),3.36,-10.7*sin(a)]
      }),[.42,.96,1.8,1.67,.73],9)
      m.tube(raised,[[9,3.36,2],[6,3.36,2],[6,3.36,9.1]],1.24,8)
      m.rod(raised,[1.7,3.36,2],[10.6,3.36,2],1.02)
    } else {
      m.tube(raised,[[-8.2,3.52,8.7],[-7.2,3.52,-8.9],[0,3.52,4.2],
        [7.2,3.52,-8.9],[8.2,3.52,8.7]], [1.1,1.54,.83,1.29,1.66],9)
      for (const k of signs) m.rod(raised,[k*4.4,3.4,8.71],[k*10,3.4,8.71],1)
    }
  })
}

function bubbles(m: Workshop, form: Form, flagon: boolean) {
  const rng = random(flagon ? 54 : 38)
  const clear = ink(0xc7cba3)
  // Seeds elongated by drawing out the neck. They sit *in* the wall;
  // strings of cellar condensation sit on its outside.
  for (let i=0; i<68; i++) {
    const j = 10+Math.floor((form.outside.length-13)*rng()), t = rng()
    const p = form.outside[j], q = form.outside[j+1], a = rng()*tau
    const row: P = [mix(p[0],q[0],t),mix(p[1],q[1],t)-1.82,mix(p[2],q[2],t)-1.85]
    const r = .14+.43*rng()
    m.bead(tone(clear,.66+.36*rng()),surface(a,row,flagon),[r,r*(1+rng()*2.35),r],8,4)
  }
  for (let i=0; i<28; i++) {
    const a = (i%2 ? PI : 0)+(.39+.42*rng())*(i%3 ? 1 : -1)
    const j = 11+Math.floor(4*rng()), r = .19+.81*rng()**2
    const p = form.outside[j], q = form.outside[j+1], t = rng()
    const at = surface(a,[mix(p[0],q[0],t),mix(p[1],q[1],t),mix(p[2],q[2],t)],flagon)
    m.bead(clear,at,[r,1.69*r,r],9,5)
  }
}

function top(m: Workshop, f: Form, flagon: boolean) {
  const rows = [[0,f.neck],[12,f.neck],[25,f.neck+.26],[29,16.44],[30.62,17.33],
    [32.1,18.06],[34,17.82],[35,16.18],[38,15.47],[49,15.57],[53,16.56],[55,17.17],
    [58,17.07],[59.5,16.48],[60,15.4],[60,12.7],[59.4,12.04],[57,f.bore],
    [43,f.bore-.17],[17,f.bore],[0,f.bore]]
  m.patch(f.tint,128,rows.length-1,(u,_v,_i,j)=>{
    const a = tau*u, [h,r] = rows[j]
    const y = h===0 ? fracture(a,j ? 1 : 0,flagon) : h
    const radius = r+.121*sin(5*a+.076*h)*clamp(h/24)
    return [radius*sin(a),y,radius*cos(a),j<15?1:.71,u*99,y]
  },true)
}

function splinters(m: Workshop, f: Form, flagon: boolean, neck: boolean) {
  const lip = tone(f.tint,2.09), base = neck ? 0 : 140
  // The mating cut has the same coordinates on both halves and an actual
  // wall thickness. Between the glints one can see down the open bore.
  m.patch(lip,128,4,(u,v)=>{
    const a = tau*u, r = mix(f.neck,f.bore,v)
    return [r*sin(a),base+fracture(a,v,flagon),r*cos(a),.84+.16*sin(29*a+v),u*92,v*4.2]
  },true,neck)
  for (const a of [.18,1.46,2.15,3.38,4.63,5.7]) {
    m.tube(lip,sequence(8,i=>{
      const q = a+.008*i+.021*(cos(a*14+i)-cos(a*14))
      const y = base+fracture(a,0,flagon)+(neck ? 1 : -1)*i*(.57+.3*sin(a))
      return [f.neck*sin(q),y,f.neck*cos(q)]
    }),[.24,.14,.03],5)
  }
}

function cork(m: Workshop, f: Form) {
  const buff = ink(0xb49160), r = f.bore
  m.turn(buff,centre,[[21,r-1.3,.58],[21.7,r-.42],[23,r],[52,r+.18],[58,r+.46],[59,r+.2]],39)
  const rng = random(1792)
  for (let i=0; i<33; i++) {
    const a = tau*rng()
    m.bead(tone(buff,.18+.3*rng()),[r*sin(a),23+32*rng(),r*cos(a)],[.56,.19,.54],6,3)
  }
}

function cap(m: Workshop, f: Form, flagon: boolean) {
  const wax = f.pitch
  const rows = [[32,f.neck],[32,18.32],[35,18.63],[38,18.77],[43,17.48],[50,16.83],
    [55,18.29],[58,18.06],[59,17.05],[59.12,16.31]]
  m.patch(wax,88,rows.length-1,(u,_v,_i,j)=>{
    const a = tau*u, [y,r] = rows[j], low = clamp(1-(j-1)*.47)
    const run = 2.45*cos(3*a)+8.9*max(0,sin(5*a))**7
    const radius = r+.12*sin(11*a)+.066*cos(17*a)
    return [radius*sin(a),y-low*run,radius*cos(a),.89+.14*sin(7*a),u*116,y]
  },true)
  // Recessed stopper, signed in pitch. A section of cork is exposed
  // between the seal and the applied string lip of the bottle.
  m.turn(wax,centre,[[58.3,8.9],[59,10.8],[59.4,10.1],[59.64,8.94],[59.47,7.76],[59.45,0]],47,1,false)
  const stamp = tone(wax,1.58)
  const rays = flagon ? 8 : 5
  radial(rays,a=>{
    m.tube(stamp,sequence(12,i=>{
      const t = i/11, q = a+.34*sin(t*PI), r = 1+t*6.3
      return [r*sin(q),59.52,r*cos(q)]
    }),[.12,.41,.14],6)
  })
  const rng = random(flagon?1786:1754)
  for (let i=0; i<5; i++) {
    const a = 1.22*i+.3, fall = 15+4*rng()
    m.tube(wax,sequence(9,j=>{
      const r = mix(18,f.neck+.28,j/8), q = a+.02*sin(.8*j)
      return [r*sin(q),34-j*fall/8,r*cos(q)]
    }),[1.46,.67,.35],7)
  }
}

function lashing(m: Workshop, f: Form) {
  const linen = ink(0xc0a879)
  m.tube(linen,sequence(139,j=>{
    const a = tau*j/37, r = f.neck+1.02+.11*sin(3*a)
    return [r*sin(a),12.4+j*.057+.67*cos(3*a),r*cos(a)]
  }),1.3,10,0,false,7.4)
  for (const k of signs) {
    m.tube(tone(linen,.82),[[0,17,f.neck+1.9],[k*2.2,15,f.neck+3.6],[k*2,11,f.neck+3.12],
      [k*4.7,8.76,f.neck+2.56],[k*5.29,6.87,f.neck+2.61]],[1.23,1.07,.85,.43],9,17,false,6.8)
  }
}

export function wine(s: Stage, kind: Kind) {
  const f = forms[kind], flagon = kind==='De Grave'
  const root = mount(s.live,kind), neck = mount(root,`${kind} · neck`,.14)
  const mouth = mark(root,`${kind} · broken lip`,0,.14,0)
  const body = glass(flagon ? 'flagon' : 'mallet')
  // This much darker glass still casts a silhouette after Fortunato
  // drains the last of the wine and throws the flagon into the air.
  piece(root,`${kind} · gather, kick and pontil`,body,m=>bottle(m,f,flagon)).castShadow = true
  piece(root,`${kind} · relief seal`,body,m=>seal(m,f,flagon)).renderOrder = 1
  piece(root,`${kind} · seeds and condensation`,glass('bubbles'),m=>bubbles(m,f,flagon)).renderOrder = 1
  piece(neck,`${kind} · string rim`,body,m=>top(m,f,flagon)).castShadow = true
  piece(neck,`${kind} · cork`,coat('crumbs'),m=>cork(m,f))
  piece(neck,`${kind} · dipped resin`,coat('wax'),m=>cap(m,f,flagon))
  piece(neck,`${kind} · flax binding`,coat('linen'),m=>lashing(m,f))
  const cuts = [root,neck].map((part,i)=>piece(part,`${kind} · fracture ${i+1}`,glass('fracture'),
    m=>splinters(m,f,flagon,!!i)))
  const wet: P[] = f.inside.map(([y,x,z])=>[y===140 ? 135 : y+.14,max(0,x-.32),max(0,z-.32)])
  const contents = cellar(root,f.red,wet,[[160,f.bore-.37,f.bore-.37]])
  function pour(intact: boolean, fullness: number, phase: number) {
    // Only the newly exposed glass changes here. The actor's track owns
    // the now-independent stopper and can reunite it on a reverse seek.
    for (const edge of cuts) edge.visible = !intact
    contents(intact,fullness,phase)
  }
  pour(true,1,0)
  return { root, neck, mouth, pour }
}
