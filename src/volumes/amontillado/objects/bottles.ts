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
// Leave a full hand's length above the shoulders: even at a steep tilt
// the little finger must clear the flare some 50 mm below the socket.
const forms: Record<Kind,Form> = {
  Medoc: {
    outside: [
      [-128,0,0],[-129,13,12.3],[-133,24,23],[-143,39,37.1],[-159,53,50.7],
      [-167,61,58.6],[-170,68,64.6],[-169,73,69.3],[-165,78,74.2],[-158,81.3,77.3],
      [-147,83.5,79.4],[-129,84.6,80.7],[-106,84.98,81.1],[-92,84.7,80.7],
      [-86,84,80.2],[-81,82.9,79.1],[-77,80,76],[-72,74.8,71.2],[-67,62,59],
      [-63,46,43.9],[-60,34,32.5],[-56.5,24,23.1],[-52,19.8,19.2],[-46,17.8,17.7],
      [-30,17.2,17.15],[4,16.52,16.5],[35,16.1,16.1],[63,15.76,15.8],
      [98,15.5,15.5],[126,15.2,15.2],[140,15.2,15.2],
    ],
    inside: [
      [-119,0,0],[-120,12,11.4],[-125,25,23.8],[-134,40,38],[-149,53,50.7],
      [-158,62,58.9],[-160,68,64.5],[-158,73,69.6],[-152,76.2,72.5],[-141,78.6,74.9],
      [-112,79.8,76.1],[-91,79.2,75.6],[-84,78,74],[-79,75,71.75],[-74,67,63.9],
      [-70,54,51.5],[-66,39,37.2],[-63,28,26.7],[-60,20,19],[-56,16.88,16],
      [-52,14.3,14],[-46,13.4,13.36],[-24,12.9,12.75],[14,12.48,12.41],
      [64,11.7,11.7],[101,11.4,11.4],[126,11,11],[140,11,11],
    ],
    tint:ink(0x48583d), pitch:ink(0x8f3025), red:0x69132a, neck:15.2, bore:11,
  },
  'De Grave': {
    outside: [
      [-142,0,0],[-144,10,7],[-149,21,14],[-162,38,24],[-168,46,28],
      [-170,52,31],[-169,57,34],[-166,60,36],[-163,60.5,36.4],[-161,59.3,35.7],
      [-158,61.3,36.6],[-150,71,42.5],[-139,78.7,47.3],[-128,82.8,49.2],
      [-112,84.98,50.4],[-99,84.3,49.6],[-90,81,48.4],[-82,75,46],[-74,66,42.4],
      [-68,54,38],[-63,41,32],[-59,29,24],[-55,21.6,18.9],[-50,18,17.8],
      [-43,16.86,16.8],[-28,16.5,16.5],[-8,16.38,16.36],[9,16.6,16.6],
      [46,16.44,16.4],[86,16.12,16.12],[126,15.7,15.7],[140,15.7,15.7],
    ],
    inside: [
      [-135,0,0],[-137,13,9],[-143,24,16],[-154,38,24],[-159,47,28],
      [-159.2,52,30],[-154,58,32],[-146,67,37],[-137,73,42],[-123,79,44.7],
      [-112,80,45.4],[-94,78,44],[-86,72,42],[-79,66,39.6],[-72,55,35],
      [-67,43,29],[-64,32,22],[-61,23.4,18],[-58,17.27,14.9],[-53,14.4,13.68],
      [-48,13.3,13],[-40,12.7,12.7],[-18,12.2,12.2],[3,12.12,12.12],
      [50,12.3,12.3],[87,12,12],[126,11.5,11.5],[140,11.5,11.5],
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
  const rib = flagon && !inner ? 1.48*clamp(1-abs(y+75)/20)*(.5+.5*cos(16*a+.024*y)) : 0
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
    const loop: P[] = [[0,104,-13],[0,104,-24],[0,96,-41],[0,64,-66],[0,20,-74],
      [0,-24,-69],[0,-52,-54],[0,-69,-34]]
    m.tube(form.tint,loop,[7.4,5.81,5.29,5.08,5.21,5.6,6.34,8.1],18,54)
    for (const sign of signs) m.tube(tone(form.tint,1.47),
      loop.map(([x,y,z])=>[x+sign*5.31,y,z]),[1.41,1.1,1.32],8,48)
    m.bead(form.tint,[0,-68,-38],[10,12.3,5.7],21,10)
    m.bead(form.tint,[0,104,-16],[8.3,11.7,5.4],18,9)
  }
}

// Applied hot-glass seal with a relief die rather than a paper label.
function seal(m: Workshop, form: Form, flagon: boolean) {
  const tint = tone(form.tint,1.52), raised = tone(tint,1.45)
  m.at([0,-108,flagon ? 50 : 78.8],front,()=>{
    m.turn(tint,centre,[[-2.1,12],[-1.6,17],[-.7,18.1],[1.6,18.5],[2.9,17.7],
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
