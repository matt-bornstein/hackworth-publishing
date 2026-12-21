import { DoubleSide, MeshStandardMaterial, Vector3, type Group } from 'three'
import { brass, gilt, paint, tone, type Paint } from '../../../furniture/finishes'
import { oval, pi, radial, sequence, signs, tau, Workshop, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { hinge, obstacle, origin, span } from './joinery'

const { sin, cos, pow } = Math
const sap = paint('satin',0x82a153), lobe = paint('satin',0x4d7b41)
const edge = paint('satin',0xbdc86d), pollen = paint('satin',0xffb72a)

// A single English garden poppy. Unlike the other poppies in the bed the
// camera can follow this one right up to a face. Pleat and vein follow the
// *same* surface, including the little snip in the edge of the outer leaves.
function living(g: Group, draw: (m: Workshop) => void) {
  const m = new Workshop()
  draw(m)
  for (const [finish,batch] of m.batches) {
    const part = batch.mesh(finish)
    if (finish === 'satin') part.material = new MeshStandardMaterial({
      name:'Poppy · petal and leaf', vertexColors:true, side:DoubleSide, roughness:.66,
    })
    part.name = g.name
    g.add(part)
  }
}

function blossom(m: Workshop) {
  const rnd = random(1811)
  for (let i=0; i<8; ++i) {
    const inner = i > 3, scarlet = [0xff6a56,0xf95053,0xff805e,0xee4544,0xff9373,0xff726b,0xffa081,0xff8874][i]
    const size = (inner ? .038 : .054) * (.94+.12*rnd()), fold = rnd()*tau
    const paper = paint('satin',scarlet)
    m.at([0,inner ? .003 : 0,0],[0,i*pi/2+(inner ? .89 : .12)+.16*rnd(),0],()=>{
      const petal = (u:number,t:number):P => {
        const s = u*2-1
        const r = .004 + size*t*(1-.246*s**4-.033*Math.exp(-207*s*s)+.011*cos(37*s))
        const a = s*(.41+.69*pow(t,.59))+.082*sin(t*5+fold)
        const wrinkles = t*(.00168*cos(16*s+fold+1.3*t)+.00061*sin(48*s+t*4+fold))
        const h = (inner ? .033 : .017)*sin(t*1.8)+t*t*(.009*s*s+.004*sin(fold+4*s)) + wrinkles
        return [r*sin(a),h,r*cos(a)]
      }
      m.patch(paper,44,19,(u,t)=>[...petal(u,t), .34+.76*pow(t,.45)+.092*cos(u*31+fold+t)])
      for (let j=-5; j<=5; ++j) {
        const u = .5+.086*j, length = .66+.24*rnd()
        const vein = sequence(12,k=>petal(u,(.01+k/11)*length))
        m.tube(tone(paper, .71),vein,[.00047,.00021,.000043],4)
      }
      if (i===2 || i===4 || i===7) {
        for (const [u,t,r] of [[.4,.7,.002],[.66,.81,.00126],[.46,.56,.00091]]) {
          const [x,y,z]=petal(u,t)
          m.bead(paint('prism',0xffe4bd),[x,y+.6*r,z],[r,.77*r,1.2*r],12,8)
        }
      }
    })
  }
  const anther = paint('satin',0x411d30)
  m.bead(sap, [0,-.001,0], [.009,.008,.009],20,9)
  m.turn(edge,origin,[[0,.004],[.004,.006],[.009,.0057],[.011,.005]],24)
  radial(12,a=>{
    const x=.0055*sin(a),z=.0055*cos(a)
    m.tube(pollen,[[x,.009,z],[x,.011,z],[0,.012,0]],[.0005,.001,.00067],6,5)
  })
  radial(90,(a,i)=>{
    const r=.0065+rnd()*.0064, h=.01+.007*rnd()
    const end:P=[r*sin(a),h,r*cos(a)]
    m.tube(anther,[[.004*sin(a),.001,.004*cos(a)], [.75*end[0],.005,.75*end[2]],end],
      [.00034,.00021,.00018],5,4)
    m.bead(i%4===1 ? pollen : anther,end,[.00064,.00147,.00069],7)
  })
}

function leaf(m: Workshop, at:P, yaw:number, length:number) {
  m.at(at,[.31,yaw,0],()=>{
    const blade = (u:number,t:number):P => {
      const s=u*2-1, rib=.045+.137*(.68+.32*cos(36*t))+.006*sin(77*t)
      return [length*s*rib*(.016+sin(pi*t)**.64),
        length*(.34*sin(2.45*t)+.064*s*s+.037*s*sin(16*t)),length*t]
    }
    m.patch(lobe,10,36,(u,t)=>[...blade(u,t),.66+.34*t+.06*cos(36*t)])
    m.tube(sap,sequence(20,i=>blade(.5,i/19)),[.0014,.0002],6)
    for (const sign of signs) for (let i=2;i<10;++i)
      m.tube(sap,sequence(6,k=>blade(.5+sign*.093*k,i*.086+.018*k)),[.00048,.0001],4)
  })
}

/** The break is not a visibility swap. The upper portion of the stem is
 * gripped as a unit and stays in her fingers for the rest of the passage.
 * The lower portion is a chain of short internodes with a single root. */
export function poppy(s: Stage) {
  const foot = new Vector3(-14.93,0,12.02)
  const flower = hinge(s.live,'Another flower')
  living(flower,m=>{
    m.turn(sap,origin,[[-.066,.0025],[-.013,.00295],[.038,.0026],[.127,.002],[.144,.0024]],11)
    leaf(m,[0,.052,0],-1.19,.047)
    leaf(m,[0,.073,0],1.93,.034)
    radial(67,(a,i)=>{
      const y=-.057+.19*i/67
      m.rod(edge,[.0023*sin(a),y,.0023*cos(a)],[.0043*sin(a),y+.003,.0043*cos(a)],.000094,.000016,4)
    })
  })
  const head = hinge(flower,'The Shirley poppy',[0,.144,0])
  living(head,blossom)
  const breakPoint = hinge(flower,'Torn fibres',[0,-.066,0])
  living(breakPoint,m=>{
    radial(7,(a,i)=>m.rod(edge,[.002*sin(a),0,.002*cos(a)],
      [.0021*sin(a),-.001-.00031*i,.0021*cos(a)],.00046,.00007,5))
  })
  const nodes = sequence(8,i=>{
    const part = hinge(s.live,i===7 ? 'Broken stalk' : 'Poppy · internode')
    living(part,m=>{
      m.turn(sap,origin,[[-.023,.0039-i*.00017],[.019,.0034-i*.00013],[.023,.0039-i*.00017]],9)
      if (i<5) leaf(m,[0,-.012,0],2.4*i,.1-i*.011)
      if (i===7) m.disc(edge,[0,.0228,0],.00281,.001,10)
    })
    return part
  })
  const stump = hinge(nodes.at(-1)!,'End of stalk',[0,.023,0])
  const base = hinge(s.live,'Poppy · rosette',foot.toArray())
  living(base,m=>{
    for (let i=0;i<9;++i) leaf(m,[0,.029+i*.007,0],i*2.4,.129+.028*sin(i))
    m.tube(lobe,[[0,0,0],[-.04,.12,.02],[-.136,.211,.001],[-.16,.189,.017]],
      [.0034,.0028,.0024],8,20)
    m.bead(tone(sap,.81),[-.16,.183,.017],[.009,.017,.009],16,10)
  })
  function bend(end: Vector3, pull:number) {
    let a = foot
    nodes.forEach((node,i)=>{
      const t = (i+1)/nodes.length, flex = sin(pi*t)
      const b = foot.clone().lerp(end,t)
      b.x -= flex*(.01+.025*pull)
      b.z += flex*.012
      span(node,a,b,.046)
      a=b
    })
  }
  return { flower, head, breakPoint, stump, bend }
}

// An unremarkable work-basket except for three concentric, chased covers.
// The hinges are successively farther in and lower down: there is no solid
// block filling the space below a lid.
export function caskets(s: Stage) {
  const green = paint('lacquer',0x15463e), braid = paint('veneer',0xcd9558)
  const root = hinge(s.live,'The work-basket',[-12.46,0,11.62],m=>{
    for (let j=0;j<42;++j) {
      const a=j*tau/42
      m.rod(braid,[.149*sin(a),.003,.126*cos(a)],[.187*sin(a),.426,.161*cos(a)],.0047)
    }
    for (let j=0;j<36;++j) {
      const t=j/36
      m.tube(tone(braid,.77+.18*sin(j*5.3)),sequence(126,k=>{
        const a=k*tau/126, r=.156+.038*t+.005*cos(a*21+j*pi)
        return [r*sin(a),.007+.41*t,.86*r*cos(a)]
      }),.0067,6,0,true)
    }
    m.block(green,[0,.411,0],[.353,.029,.306],.012,.085)
    m.outline(brass,[0,.426,0],oval(.34,.292,.08),.004)
  })
  obstacle(s,root,.39,.355)()
  const lids = sequence(3,i=>{
    const w = .185-i*.053, y = .532-i*.017
    const finish: Paint = i===1 ? paint('lacquer',0xa22f28) : green
    const rim = .006
    const box = hinge(root,'One inside another',[0,y,0],m=>{
      for (const k of signs) {
        m.block(finish,[0,-.031,k*(w-rim)*.5],[w,.06,rim],.0018)
        m.block(finish,[k*(w-rim)*.5,-.031,0],[rim,.06,w-2*rim],.0018)
      }
      m.block(finish,[0,-.063,0],[w,.008,w],.0018)
      m.outline(gilt,[0,0,0],oval(w,w,.006),.0017)
    })
    return hinge(box,'Chased cover',[0,0,-w*.5],m=>{
      m.block(finish,[0,.005,w*.5],[w,.01,w],.003)
      m.outline(gilt,[0,.01,w*.5],oval(w-.014,w-.014,.013),.0012)
      m.outline(brass,[0,.01,w*.5],oval(w-.021,w-.021,.011),.00084)
      radial(7,a=>m.at([0,.01,w*.5],[0,a,0],()=>{
        m.bead(gilt,[0,0,w*.147],[w*.032,.0017,w*.097],10)
      }))
      m.bead(gilt,[0,.012,w-.008],.004,12)
    })
  })
  return lids
}
