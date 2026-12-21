import * as T from 'three'
import { brass, ebony, gilt, silver, tone } from '../../../furniture/finishes'
import { garland, leaf, shell } from '../../../furniture/ornament'
import { mix, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, half } from '../../../world/workshop'
import { stream } from './paving'
import { poles, tide } from './riva'
import { carve, chestnut, dye, frame, hemp, indigo, iron, linen, oak, panel, station, velvet, zero } from './stonework'

const { sin,cos,abs } = Math

/** Loft a shallow, asymmetric six-strake gondola or a fuller, shorter
 * market boat around the same waterline. +Z is the stem. All the fittings
 * are indexed by their actual station and height on the planked sides. */
function lines(market: boolean) {
  const length = market ? 6.49 : 9.54
  const width = (a: number) => market ? .195+.622*(1-a*a)**.71 : .03+.669*(1-a*a)**.84
  function side(k: number,t: number,h: number,inset=0): P {
    const a = 2*t-1, stem = a**4*(market ? .214 : .465+.113*a)
    const rake = market ? .11*t : .27*t-.131
    const chine = width(a)*(.61+.57*h-.19*h*h)+inset
    const bend = market?0:.119*(1-a*a)
    return [bend+k*chine,-.249+h*(market ? .761 : .621)+stem,(t-.5)*length+(h-1)*rake]
  }
  return {length,side}
}

type Loft = ReturnType<typeof lines>

function shellwork(m: Workshop, hull: Loft, market: boolean) {
  const {side,length} = hull
  const plank = market ? chestnut : dye(oak,0x332a2a), stripe = market?dye(oak,0x458882):ebony
  for (const k of signs) {
    for (let band=0;band<6;band++) {
      const p = band===5?stripe:band===2 && market?dye(oak,0xb03d28):tone(plank,.94+.09*cos(band*2.7))
      // Each strake overlaps the one beneath it by a few millimetres.
      m.patch(p,72,5,(t,v)=>{
        const h = (band+v)/6
        return [...side(k,t,h,.003+.008*(1-v)),.81+.18*sin(v*pi)+.06*v,length*t,h*.79]
      },false,k>0)
      m.tube(tone(plank,.45),sequence(61,i=>side(k,i/60,band/6,.007)),.004,5)
      m.patch(tone(plank,1.63),48,2,(t,v)=>{
        const h = (band+v)/6
        return [...side(k,t,h,-.029),.53+.35*v,length*t,h*.84]
      },false,k<0)
    }
    for (const [height,inset,radius,p] of [[1,-.01,.033,stripe],[.943,.014,.008,brass],
      [.801,.013,.01,market?linen:brass]] as const) {
      m.tube(p,sequence(77,j=>side(k,j/76,height,inset)),radius,9)
    }
    for (let j=1;j<23;j++) for (let i=2;i<6;i++) {
      const pos = side(k,j/23,(i+.21)/6,.011)
      m.bead(i===5?brass:iron,pos,[.004,.007,.007],7,3)
    }
    m.patch(plank,12,6,(u,v)=>[...side(2*u-1,k>0?1:0,v),.88],false,k<0)
  }
  m.patch(tone(plank,.4),1,58,(u,t)=>side(2*u-1,t,0),false,false)
  // Close the gunwale all around both end-grain cuts.
  for (const t of [0,1]) m.tube(stripe,[side(-1,t,1),side(1,t,1)],.033,10)
  for (let j=1;j<24;j++) {
    const t = j/24
    const rib = sequence<P>(13,i=>{
      const h = abs(i/6-1)
      return side(i<6?-1:i===6?0:1,t,.058+.916*h,-.059)
    })
    m.tube(tone(oak,market ? .96 : .54),rib,.027,8)
  }
  // Walk boards in the well and narrow curved decks at each end.
  for (const [a,b,h] of [[.203,.79,.446],[.001,.204,.949],[.789,.999,.954]]) {
    const n = h<.5?9:7
    for (let i=0;i<n;i++) {
      m.patch(tone(h<.5?oak:plank,.81+.2*sin(i*2)),2,30,(u,v)=>{
        const t = mix(b,a,v), k = 2*(i+.018+.964*u)/n-1
        return [...side(k,t,h,-.032),.79+.19*sin(pi*u),t*length,k*.66]
      })
    }
  }
  for (const t of [.201,.79]) {
    const [l,y,z] = side(-1,t,.96), [r] = side(1,t,.96)
    m.block(plank,[(l+r)/2,y-.143,z],[r-l-.046,.289,.046],.009)
    m.block(market?oak:brass,[(l+r)/2,y,z],[r-l,.024,.061],.005)
  }
}

// Six forward comb teeth and a return towards the stern below the cap.
function ferro(m: Workshop,length: number) {
  m.at([0,.638,length/2],[0,-half,0],()=>{
    const body: XY[] = [[-.129,-.315],[-.073,-.298],[.034,.037],[.091,.393],[.14,.471],
      [.171,.58],[.126,.728],[.061,.836],[-.148,.89],[-.243,.877],[-.344,.811],[-.369,.734],
      [-.204,.768],[-.047,.689],[.03,.577],[.024,.441],[-.012,.082],[-.049,-.09]]
    panel(m,silver,body,-.021,.021,.005)
    for (let j=0;j<6;j++) {
      const y = -.006+.074*j, x = .014+.01*j
      const teeth: XY[] = [[x,y],[x+.147,y+.009],[x+.154,y+.029],[x+.003,y+.032]]
      panel(m,silver,teeth,-.019,.019,.003)
    }
    m.block(silver,[-.073,.279,0],[.201,.037,.042],.007)
    for (const k of signs) {
      m.tube(brass,[[-.288,.779,k*.022],[-.192,.815,k*.022],[-.059,.802,k*.022],
        [.04,.769,k*.022],[.112,.664,k*.022]],.005,6,24)
      m.bead(brass,[.088,.563,k*.022],.014)
    }
  })
}

function forcola(m: Workshop, market: boolean) {
  // Recesses in the oarlock let the rower use different strokes.
  const wood = market?chestnut:oak
  const stem: XY[] = [[-.043,0],[.041,0],[.037,.167],[.121,.276],[.09,.319],[.034,.298],
    [-.008,.337],[.038,.415],[.129,.463],[.149,.517],[.112,.561],[.079,.525],[.076,.483],
    [.022,.464],[-.02,.483],[-.033,.565],[-.089,.626],[-.127,.58],[-.07,.469],[-.099,.29],
    [-.033,.179]]
  panel(m,wood,stem,-.043,.043,.009)
  for (const y of [.077,.104]) m.block(brass,[0,y,0],[.103,.011,.111],.003)
}

function sweep(m: Workshop,hull: Loft,market: boolean) {
  const [x,y,z] = hull.side(1,.236,1,-.043)
  m.at([x,y-.048,z],[0,0,-.1],()=>forcola(m,market))
  const a: P = [x+.119,y+.467,z-1.12], b: P = [x-.087,y+.08,z+2.71]
  m.tube(oak,[a,b],[.022,.036,.029,.024],12)
  for (const t of [.093,.116,.283,.296]) {
    const at = (f: number): P => [mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f)]
    m.rod(t>.2?hemp:brass,at(t),at(t+.014),.034,.035,16)
  }
  m.at(b,[.106,-.054,0],()=>{
    m.patch(oak,20,14,(u,v)=>{
      const w = .021+.059*sin(pi*v*.88)
      return [w*sin(u*tau),(.019-.012*v)*cos(u*tau),.926*v,.94,v,u*.27]
    },true,true)
    m.rod(brass,[-.044,0,.925],[.044,0,.925],.008)
  })
}

function cushions(m: Workshop) {
  for (const x of [-.231,.222]) {
    m.at([x,.441,-.625],[-.125,0,x*.113],()=>{
      m.block(velvet,zero,[.426,.122,.491],.044,.058)
      m.outline(gilt,[0,.021,0],[[.219,.23],[.219,-.226],[.18,-.243],[-.185,-.243],
        [-.219,-.218],[-.219,.226],[-.18,.245],[.17,.245]],.005)
      m.at([0,.231,-.212],[-.19,0,0],()=>{
        m.block(velvet,zero,[.43,.513,.13],.043,.058)
        for (const k of signs) for (const j of signs) m.bead(brass,[.101*k,.119*j,.067],[.014,.014,.005])
        garland(m,[0,.175,.064],.3,brass)
      })
    })
  }
  for (const k of signs) {
    m.turn(ebony,[k*.501,.303,-.376],[[0,.051],[.019,.067],[.062,.052],[.095,.029],[.202,.043],
      [.268,.031],[.283,.046],[.306,.038]],16)
    m.block(ebony,[k*.505,.613,-.631],[.111,.073,.684],.021)
    m.block(velvet,[k*.505,.656,-.626],[.101,.041,.56],.012)
    shell(m,[k*.505,.566,-.284],.082)
  }
}

function felze(m: Workshop) {
  const canvas = dye(indigo,0x242129)
  // Steam-bent hood bows; tie the curtain halves to the four stanchions.
  const bow = (u: number,z: number): P => [.644*sin((u-.5)*pi),1.165+.366*sin(pi*u),z]
  for (const z of [-1.253,-.776,-.299,.178,.655]) {
    m.tube(brass,sequence(29,j=>bow(j/28,z)),.017,8)
  }
  for (const k of signs) {
    m.tube(ebony,[[k*.644,1.165,-1.32],[k*.644,1.165,.702]],.021,8)
    for (const z of [-1.253,.655]) {
      m.rod(ebony,[k*.571,.216,z],[k*.644,1.167,z],.023)
      m.hoop(gilt,[k*.632,1.012,z],.026,.004)
      const curtain = (u: number,v: number): P => {
        const f = z<0?1:-1, pinch = Math.exp(-((v-.613)**2)*21)
        const pleat = .018*sin(7*pi*u+.18*cos(5*v))
        return [k*(.65-.058*v+pleat),1.16-.824*v,z+f*u*(.686-.51*pinch)]
      }
      m.patch(velvet,35,12,(u,v)=>[...curtain(u,v),.92+.09*sin(7*pi*u),u,v])
      m.tube(gilt,sequence(25,i=>curtain(.96,i/24)),.008)
      for (const v of [.58,.612]) m.tube(brass,sequence(26,i=>curtain(i/25,v)),.011)
    }
  }
  m.patch(canvas,34,40,(u,v)=>{
    const [x,y,z] = bow(u,mix(.726,-1.31,v))
    const fold = .028-.017*sin(4*pi*v)**2
    return [x*(1.01+fold*.48),y+fold,z,.94+.05*cos(15*pi*u),u*1.79,z]
  })
  for (const z of [-1.306,.726]) {
    m.tube(gilt,sequence(39,i=>bow(i/38,z)),.011,7)
    for (let j=0;j<17;j++) {
      m.tube(hemp,sequence(11,i=>{
        const [x,y] = bow((j+i/10)/17,z)
        return [x,y-.112*sin(i*pi/10),z]
      }),.005)
      const [x,y] = bow((j+.5)/17,z)
      m.turn(brass,[x,y-.169,z],[[0,.015],[.046,.007],[.059,.012],[.065,.002]],8)
    }
  }
  m.block(ebony,[0,.303,-.598],[1.1,.134,.625],.022)
  cushions(m)
}

function pannier(m: Workshop) {
  const reed = dye(oak,0xf1c978)
  radial(28,a=>m.rod(chestnut,[.211*sin(a),0,.211*cos(a)],[.291*sin(a),.372,.291*cos(a)],.007,.005,6))
  for (let j=0;j<17;j++) {
    const h = .012+j*.021
    m.tube(j%3?reed:oak,sequence(112,i=>{
      const a = i*tau/112, r = .211+.08*h/.37+.008*sin(a*14+j*pi+half)
      return [r*sin(a),h,r*cos(a)]
    }),.01,5,0,true)
  }
  m.hoop(hemp,[0,.372,0],.291,.019,44,7)
  for (const k of signs) {
    m.tube(hemp,[[k*.281,.313,-.093],[k*.303,.426,-.069],[k*.321,.452,0],
      [k*.302,.421,.081],[k*.274,.32,.102]],.014,8,18)
  }
  m.disc(tone(chestnut,.52),[0,.266,0],.267,.014,30)
  for (let j=0;j<17;j++) {
    const a = j*2.4, t = .23*Math.sqrt(j/17), x = sin(a)*t, z = cos(a)*t
    m.bead(dye(linen,j%4?0xef8b34:0xe6a544),[x,.406-t*.34,z],[.065,.057,.061],11,6)
    if (j%2===0) leaf(m,dye(linen,0x426239),[x,.442-t*.34,z],.055,.013,.064)
  }
}

function parcels(m: Workshop) {
  for (const k of signs) for (let i=0;i<2;i++) {
    m.at([k*.291,.298,.64+.584*i],[0,.061*(i-k),.08*k],()=>{
      m.block(k>0?linen:indigo,zero,[.511,.364,.523],.049,.088)
      for (const j of signs) m.at([j*.14,0,0],[0,0,half],()=>{
        m.outline(hemp,zero,[[.182,.261],[.182,-.261],[-.182,-.261],[-.182,.261]],.014)
      })
      m.tube(hemp,[[-.233,.186,0],[.023,.192,0],[.237,.183,0]],.012,6)
    })
  }
}

function model(market: boolean) {
  const hull = lines(market)
  const g = new T.Group()
  carve(g,market?'Sandolo · tarred seams and ribs':'Gondola · tarred seams and ribs',m=>{
    shellwork(m,hull,market)
    sweep(m,hull,market)
    if (!market) {
      ferro(m,hull.length)
      m.tube(ebony,[[0,.511,-4.53],[0,.777,-4.77],[0,1.056,-4.93],[-.026,1.189,-4.957]],
        [.081,.07,.053,.024],14,24)
      felze(m)
    } else {
      parcels(m)
      for (const z of [-1.397,-.621,.19,1.63]) m.block(oak,[0,.391,z],[1.34,.056,.19],.009)
    }
  })
  if (market) carve(g,'Baskets of bitter oranges',pannier,[-.32,.32].flatMap(x=>
    [-.994,-.249].map(z=>frame(x,.09,z,x+z))))
  return g
}

/** A painter has one fixed eye and one moving end. Refit the slack and
 * whipping to the current hull socket, without re-tessellating the strands. */
function painter(s: Stage, quay: T.Group, boat: T.Group, stake: P, socket: P) {
  const [x,,z] = stake
  const dir = Math.sign(boat.position.x-x)
  const point = new T.Vector3(...socket)
  const initial = point.clone().applyMatrix4(boat.matrix)
  const line = group(s.live)
  const sides = 15, spans = 66
  carve(quay,'Mooring · doubled turns round the palina',m=>{
    m.tube(hemp,sequence(108,i=>{
      const a = i/107*3.55*tau
      return [x+dir*.133*cos(a),-.111-.118*i/107,z+.133*sin(a)]
    }),.017,10,0,false,.113)
  })
  carve(line,'Mooring · three-strand painter',m=>{
    m.tube(hemp,sequence(spans+1,j=>{
      const t = j/spans
      return [mix(x+dir*.126,initial.x,t),mix(-.117,initial.y,t)-.114*sin(t*pi),mix(z,initial.z,t)]
    }),.017,sides,0,false,.116)
  })
  const rope = line.children[0] as T.Mesh
  rope.geometry.computeBoundingSphere()
  rope.geometry.boundingSphere!.radius += .12
  const p = rope.geometry.attributes.position, rest = new Float32Array(p.array)
  if (p instanceof T.BufferAttribute) p.setUsage(T.DynamicDrawUsage)
  const delta = new T.Vector3()
  return ()=>{
    delta.copy(point).applyMatrix4(boat.matrix).sub(initial)
    for (let i=0;i<p.count;i++) {
      const t = Math.floor(i/(sides+1))/spans
      p.setXYZ(i,rest[i*3]+delta.x*t,rest[i*3+1]+delta.y*t,rest[i*3+2]+delta.z*t)
    }
    p.needsUpdate = true
  }
}

export function boats(s: Stage) {
  const quay = station(s.fixed,'Traghetto · moorings and ring bolts')
  const stakes: P[] = []
  const gondola = model(false), market = model(true)
  const berths = [[10.32,-5.2,0,0],[14.63,-4.36,pi,1],[10.4,9.61,0,1],[14.63,11.22,pi,0]]
  for (const [i,[x,z,yaw,cargo]] of berths.entries()) {
    const craft = (cargo?market:gondola).clone()
    craft.name = cargo?'Sandolo · orange boat':'Gondola · felze and ferro'
    craft.position.set(x,tide,z)
    craft.rotation.y = yaw
    craft.updateMatrix()
    s.live.add(craft)
    const {side} = lines(!!cargo)
    const fast = [.128,.872].map(t=>{
      const socket = side(-1,t,1)
      const stake: P = [x<stream?9.237:15.763,0,z+cos(yaw)*(socket[2]+(t-.5)*.81)]
      stakes.push(stake)
      return painter(s,quay,craft,stake,socket)
    })
    s.ticks.push(t=>{
      // Follow the mean surface of the same three swells as ripples.ts.
      craft.position.y = tide+.031*sin(1.7*(.37*x+.928*z)+1.62*t)+.012*sin(3.18*(-.6*x+.8*z)+1.97*t)
        +.005*sin(5.28*(.13*x-.992*z)+2.16*t)
      craft.rotation.z = .021*cos(i*1.2+1.87*t)
      craft.rotation.x = .008*sin(i+1.48*t)
      craft.updateMatrix()
      for (const tie of fast) tie()
    })
  }
  poles(quay,stakes)
}
