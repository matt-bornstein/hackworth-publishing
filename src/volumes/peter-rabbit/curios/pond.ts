import {
  O, bark, bezel, birch, blue, blush, brass, bronze, china, cos, cream, cycle, disc, fawn, gilt, grass,
  hold, honey, indigo, ink, jet, mix, moss, oval, paper, pea, peak, pi, pin, pine, plate, pool, radial,
  ramp, ring, rose, sage, sepia, sequence, signs, sin, sky, smoke, tau, tone, top, wheat, wire,
  type Drawer, type P, type Workshop, type XY,
} from './press'
import { ear, eye, paw, rabbitHead } from './animals'
import { daisy, leaf } from './botany'

// The drops land along one rib. The spray and the cut of the cloth use
// the same profile, including the hollow at the edge of each gore.
const roof = (r: number) => -82*(.43*r+.57*r*r)
function umbrella(m: Workshop) {
  radial(12,(a,i)=>m.at(O,[0,a,0],()=>{
    function point(u: number,v: number): P {
      const d = pi*u/6
      return [171*v*sin(d), roof(v)+11*sin(pi*u)*v*(2*v-1),171*v*cos(d)]
    }
    m.patch(i%2 ? blue : cream,10,12,(u,v)=>[...point(u,v),.94+.1*sin(pi*u),u*86*v,v*171],false,true)
    m.patch(i%2 ? indigo : wheat,10,12,(u,v)=>{
      const [x,y,z] = point(u,v)
      return [x,y-2,z,.91,u*86*v,v*171]
    })
    m.tube(rose,sequence(17,j=>point(j/16,1)),2.9,7)
    m.tube(brass,sequence(17,j=>point(0,j/16)),2.7,6)
    m.rod(brass,[0,-82,0],point(0,.577),1.8)
    m.bead(gilt,point(0,1),5,12,6)
  }))
  m.turn(brass,O,[[-9,16],[10,13],[13,7],[35,4],[38,0]],22)
  m.hoop(gilt,[0,-82,0],8,4)
}

function door(m: Workshop) {
  for (let i=-6; i<=6; i++) {
    const x = i*34, h = 315+Math.sqrt(222**2-x*x)
    m.block(i%2 ? sage : tone(sage,1.08),[x,(h+85)/2,-125],[33,h-85,31],2)
    for (const y of [161,373]) pin(m,[x,y,-103],6)
  }
  for (const y of [161,373]) m.block(pine,[0,y,-104],[447,34,12],3)
  for (const k of signs) {
    for (let i=0; i<4; i++) m.block(i%2 ? cream : wheat,[k*259,92+63*i,-126],[79,61,113],6)
  }
  for (let i=0; i<15; i++) {
    const a = pi*((i+.5)/15-.5)
    m.at([0,315,-125],[0,0,a],()=>{
      m.mould(i===7 ? birch : i%2 ? cream : wheat,O,[[219,oval(43,106,8)],[294,oval(58,113,9)]])
    })
  }
  m.block(smoke,[0,74,0],[623,28,368],7,24)
  m.block(cream,[0,82,25],[572,23,301],5,24)
  m.at([182,286,-81],O,()=>{
    disc(m,bronze,O,25,32)
    bezel(m,gilt,[0,0,17],19,2.5)
    m.bead(brass,[0,0,26],16,18,9)
    plate(m,bronze,0,24,oval(26,103,12))
    m.bead(ink,[0,-35,12],[6,9,3],13,7)
  })
}

function mouse(m: Workshop) {
  m.bead(smoke,O,[85,76,87],29,15)
  for (const k of signs) {
    m.at([k*69,54,-19],[.074,k*.42,-k*.356],()=>{
      m.bead(smoke,O,[43,54,19],24,12)
      m.bead(blush,[0,0,9],[34,45,13],23,10)
      m.tube(rose,[[0,-38,19],[-18,2,20],[-7,21,19],[7,17,21]],[4,5,2,1],7,18)
    })
    m.at([k*46,8,67],[0,.54*k,0],()=>eye(m,O,12))
    m.bead(cream,[k*18,-24,74],[29,30,51],19,10)
    for (let i=-1; i<=1; i++) m.tube(sepia,[[k*24,-21+5*i,119],[k*67,-19+10*i,132],
      [k*122,-18+19*i,95]],[1.4,1,.31],6,10)
  }
  m.bead(jet,[0,-16,119],[14,9,11],16,9)
  m.bead(paper,[-4,-13,128],2.8)
  m.bead(grass,[0,-83,123],54,30,15)
  m.tube(pea,sequence(23,i=>{
    const t = i*pi/22
    return [0,-83+54*cos(t),123+54*sin(t)]
  }),2,6)
  for (const k of signs) m.at([k*42,-91,132],[.48,-k*.57,0],()=>paw(m,12))
}

function cat(m: Workshop) {
  m.at([-108,125,-78],O,()=>{
    m.bead(cream,[0,102,-9],[101,111,81],26,14)
    m.bead(paper,[0,151,7],[87,141,80],27,15)
    for (const k of signs) {
      m.tube(paper,[[k*59,172,25],[k*51,107,59],[k*37,28,79]],[28,23,19],14,13)
      m.at([k*37,16,84],O,()=>paw(m,23))
    }
    m.at([0,251,40],[.45,.32,-.077],()=>{
      m.bead(paper,O,[99,85,88],34,16)
      for (const k of signs) {
        m.at([k*64,51,-3],[.16,.38*k,-k*.31],()=>{
          m.turn(paper,O,[[0,41],[35,30],[76,4],[78,0]],19,.52)
          m.turn(blush,[0,7,12],[[0,24],[19,19],[59,2]],18,.52)
        })
        m.at([41*k,13,74],[0,k*.42,-k*.19],()=>{
          m.bead(honey,O,[18,16,8],17,9)
          m.bead(jet,[0,0,6],[4.8,14,4],13,7)
          m.bead(paper,[-2,6,10],2.8)
          m.tube(ink,[[-20,0,0],[-5,14,3],[15,10,2],[23,5,0]],[1,2,2,1],6,12)
        })
        m.bead(cream,[22*k,-31,72],[31,26,22],18,9)
        for (let j=-1; j<=1; j++) m.tube(smoke,[[34*k,-29+8*j,88],[79*k,-19+15*j,93],
          [123*k,-34+25*j,71]],[1.38,.92,.31],6,13)
      }
      m.bead(rose,[0,-14,93],[14,8,8],16,8)
    })
  })
  // Most of the tail is absolutely still, as in the plate.
  m.tube(paper,[[-161,157,-100],[-48,154,-146],[104,183,-112],[195,287,-50],
    [175,396,31],[103,421,93],[69,386,99]],[29,28,26,25,22,19,16],16,49)
}

function goldfish(m: Workshop) {
  m.turn(honey,O,[[-41,5],[-17,28],[8,32],[36,28],[49,13],[52,8]],22,.71)
  m.hoop(rose,[0,53,0],8,3,19)
  for (const k of signs) {
    m.at([k*12,33,17],[-.1,k*.49,0],()=>eye(m,O,6.8))
    m.at([k*7,-31,0],[0,0,k*2.56],()=>{
      leaf(m,rose,46,14,9,0)
    })
    m.at([k*23,10,4],[0,0,k*2.2],()=>leaf(m,wheat,31,10,4,0))
  }
  for (let j=0; j<4; j++) for (let i=-1; i<=1; i++) {
    m.at([i*12,17-j*11,19.5-i*i*2],[0,i*.29,0],()=>{
      m.tube(cream,[[-7,0,0],[0,-5,1],[7,0,0]],.85,5,8)
    })
  }
}

export const pond = {
  rest: [22,'very damp','An Earful of Rain','Peter shook his left ear. His right ear put up an umbrella.',5.74,b=>{
    b.base(sky,724,458,74)
    const m = b.m
    m.mould(pool,[-18,top,0],[[0,ring(265,54,161)],[7,ring(256,54,156)]])
    for (let i=0; i<3; i++) m.outline(i%2 ? blue : china,[-18,67,0],ring(214+14*i,64,126+10*i),2.2)
    for (let i=0; i<5; i++) m.at([-231,65,-26],[.11*i,0,.62*(i-2)],()=>{
      leaf(m,i%2 ? grass : sage,93+i*7,26,19)
      m.bead(pool,[0,69,14],[6,9,5],12,7)
    })
    m.tube(moss,[[-224,68,-16],[-247,136,11],[-262,172,8]],3,6,14)
    daisy(m,[-262,172,8],36,cream,9)
    m.bead(cream,[-62,111,0],[83,51,71],24,12)
    for (const k of signs) m.at([-62+k*63,83,44],O,()=>paw(m,25))
    m.at([-62,205,18],O,()=>rabbitHead(m,94,fawn))
    const left = b.joint('Damp ear',[-109,263,18],m=>ear(m,182,34))
    const right = b.joint('Sheltered ear',[-17,263,18],m=>ear(m,143,28))
    m.tube(bark,[[144,503,11],[144,234,11],[144,109,11],[177,76,11],[206,106,11],
      [198,128,11]],8,10,41)
    m.bead(brass,[198,130,11],11,17,8)
    const shade = b.joint('Personal umbrella',[144,511,11],umbrella)
    const drops = sequence(3,i=>b.joint(`Drip ${i+1}`,O,m=>{
      m.turn(pool,O,[[0,0],[4,10],[14,13],[22,10],[42,0]],18)
      m.bead(paper,[-4,16,11],[3.1,6,2],12,6)
    }))
    const shake = (u: number) => .36+.55*peak(u,.075,.198,.264)-.32*peak(u,.234,.292,.388)
    return u=>{
      left.rotation.z = shake(u)
      right.rotation.z = -.27-.28*peak(u,.146,.29,.631)
      const open = hold(u,.184,.33,.711,.921)
      shade.scale.set(.148+.852*open,2.39-1.39*open,.148+.852*open)
      drops.forEach((drop,i)=>{
        const start = .274+i*.039, a = shake(start), end = 29+31*i
        const t = ramp(cycle(u-start),0,.272)
        const y = mix(263+182*cos(a),511+roof((144-end)/171),t)
        drop.position.set(mix(-109-182*sin(a),end,t),y+495*t*(1-t),11)
        drop.scale.setScalar(.002+hold(t,0,.07,.9,1))
        drop.rotation.z = -.45*sin(pi*t)
      })
    }
  }],

  door: [25,'a large pea','A Pea of Advice','“Mmf,” said the mouse. The signpost pointed both ways, just in case.',4.97,b=>{
    b.base(grass,741,486)
    const m = b.m
    door(m)
    // An open pod and a row of peas on the stone step.
    m.at([188,113,65],[0,.38,0],()=>{
      for (const k of signs) m.at([0,0,17*k],[1.25,0,-pi/2],()=>{
        leaf(m,sage,107,23,8,2)
      })
      for (let i=0; i<4; i++) {
        const r = 18-i*1.5
        m.bead(i%2 ? grass : pea,[14+i*29,r-19,0],r,16,9)
      }
      m.tube(pine,[[108,0,0],[118,11,-6],[126,9,-7],[122,0,-6]],2.5,6,18)
    })
    m.bead(smoke,[0,191,16],[99,101,85],24,15)
    m.bead(cream,[0,184,62],[71,85,47],22,13)
    m.tube(blush,[[-52,151,-26],[-120,118,-16],[-207,102,28],[-175,99,111],
      [-93,100,126],[-124,96,83]],[11,9,7,5,3,1],9,34)
    for (const k of signs) m.at([k*72,116,48],[0,k*.67,0],()=>paw(m,33))
    const head = b.joint('No directions',[0,303,41],mouse)
    disc(m,bronze,[0,448,-62],12,112)
    const arrows = signs.map(k=>b.joint(`Just in case ${k}`,[0,448,-57+k*12],m=>{
      const shape: XY[] = [[-16,-23],[-16,113],[-39,113],[0,174],[39,113],[16,113],[16,-23]]
      plate(m,k<0 ? rose : blue,0,12,shape)
      wire(m,gilt,6,shape,2.5)
      for (let j=0; j<3; j++) m.tube(cream,[[-8,28+27*j,7],[0,39+27*j,7],[8,28+27*j,7]],2.5)
      pin(m,[0,0,8],15)
    }))
    return u=>{
      head.rotation.y = .52*sin(4*tau*u)*hold(u,.041,.159,.466,.612)
      head.rotation.z = .182*peak(u,.582,.71,.884)
      arrows.forEach((g,i)=>g.rotation.z = signs[i]*(.14+1.43*hold(u,.329+i*.074,.591,.758,.968)))
    }
  }],

  pond: [26,'tip of her tail','Fishing for Cats','Two gold-fish have spent all morning trying to catch the same white tail.',4.78,b=>{
    b.base(pool,768,522,81)
    const m = b.m
    m.mould(sage,O,[[top,ring(331,69,212)],[87,ring(353,69,233)],[116,ring(339,69,217)]])
    m.outline(cream,[0,111,0],ring(344,69,222),5,7)
    m.mould(pool,O,[[116,ring(333,69,214)],[125,ring(326,69,206)]])
    for (const k of signs) {
      const x = k*219
      m.at([x,126,45],[0,k*.71,0],()=>{
        const pad: XY[] = [[0,0],...sequence<XY>(28,i=>[76*sin(.23+.215*i),52*cos(.23+.215*i)])]
        m.mould(moss,O,[[0,pad],[5,pad]])
        m.outline(grass,[0,4,0],pad,1.74)
        m.at([0,14,0],[-1.09,.04,0],()=>daisy(m,O,k<0 ? 26 : 34,blush,9))
      })
    }
    for (const r of [75,119]) m.outline(sky,[66,126,100],ring(r,51,.47*r),1.85)
    cat(m)
    const tip = b.joint('Only the tip',[69,386,99],m=>{
      m.tube(paper,[O,[-7,-48,3],[5,-91,2],[0,-122,0]],[16,21,18,14],16,27)
      m.bead(paper,[0,-122,0],14,18,9)
    })
    const fish = signs.map(k=>b.joint(`Angler ${k}`,O,goldfish))
    return u=>{
      let twitch = 0
      fish.forEach((g,i)=>{
        const t = cycle(u+.5*i), k = signs[i]
        const bite = hold(t,.035,.195,.234,.373)
        const reach = hold(t,.046,.156,.232,.343)
        twitch += k*(.56*reach+.511*peak(t,.222,.267,.324))
        g.position.set(69+k*mix(99,122*sin(.56),bite),mix(145,386-122*cos(.56)-70,bite),99)
        g.rotation.z = k*.59*(1-bite)
      })
      tip.rotation.z = twitch
    }
  }],
} satisfies Drawer
