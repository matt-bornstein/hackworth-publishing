import * as T from 'three'
import { brass, gilt, ivory, paint, tone } from '../../../furniture/finishes'
import { garland, leaf, rosette } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type P, type Workshop, type XY } from '../../../furniture/workshop'
import { flowers } from '../../../world/garden'
import { bow, floor, mounted } from '../../../world/interiors/collections/shop'
import { field } from '../../../world/interiors/studio'
import type { Stage } from '../../../world/stage'
import { box, half, random, spark, surface } from '../../../world/workshop'
import type { Visit } from '../story'
import { ash, bronze, build, face, frame, gas, glass, iron, linen, marble, oak, origin, panel,
  rectangle, rim, slate, station, stone } from './atelier'
import { wall } from './courses'
import { doubleDoors } from './joinery'
import { roof } from './terrace'

const { cos,sin }=Math

/** Two-centre lancet. The jamb, leading and stonecutters all work from
 * the same centre line; each of the springers bears on an actual shaft. */
function porch(m:Workshop) {
  const spring=2.691, rise=1.789, radius=1.31
  const arch=(u:number):XY=>{
    const k=u<.5?1:-1,t=1-Math.abs(u*2-1)
    return [k*radius*(1-t*t),spring+rise*t*(1.181-.181*t)]
  }
  const outline=sequence(47,i=>arch(i/46))
  const pane=outline.map(([x,y]):XY=>[x,y])
  face(m,glass,-.082,pane)
  for (const k of signs) {
    const halfArch=k>0 ? outline.slice(0,24) : outline.slice(23)
    panel(m,stone,[...halfArch,[radius*k,spring+rise]],-.255,.001,0)
    const trace=halfArch.map(([x,y]):XY=>[x,y])
    for (let j=0;j<11;j++) {
      const i=j*2
      const [x0,y0]=trace[i], [x1,y1]=trace[i+2]
      panel(m,tone(marble,.91+.074*cos(i)),[[x0,y0],[x0+k*.153,y0+.187],
        [x1+k*.153,y1+.187],[x1,y1]],.023,.086,.004)
    }
    for (let j=0;j<3;j++) {
      const x=k*(1.389+.166*j)
      m.turn(stone,[x,0,.153],[[0,.132],[.418,.137],[.482,.114],[.519,.086],
        [.576,.096],[.641,.081],[2.392,.081],[2.448,.107],[2.484,.082],[2.621,.123],[2.71,.136]],16)
      m.hoop(brass,[x,.57,.153],.091,.007,18)
    }
    for (let i=0;i<3;i++) {
      const at=.092+i*.159, [x,y]=arch(at)
      m.rod(iron,[k*x,spring,-.054],[k*x,y,-.054],.018)
    }
  }
  for (const r of [.025,.201,.386]) {
    rim(m,stone,outline,[[r,-.014],[r,.177],[r+.022,.228],[r+.057,.246],
      [r+.093,.239],[r+.146,.175],[r+.153,.027]],false)
  }
  m.block(oak,[0,spring,0],[2.645,.104,.209],.004)
  rosette(m,[0,4.587,.177],.144,brass)
}

/** A complete leaded rose. Fan-shaped pieces of coloured glass have
 * curved faces, a darker perimeter and a different grain of flashed colour.
 * Tracery passes through the wall and is readable from the nave too. */
function rose(m:Workshop, strength:number) {
  const circle=sequence<XY>(84,i=>[1.99*cos(tau*i/84),1.99*sin(tau*i/84)])
  for (const k of signs) {
    const z=k<0?-.261:.016
    face(m,stone,z,rectangle(0,0,4.026,4.026),[circle],k<0)
    m.at([0,0,z],[0,k<0?pi:0,0],()=>{
      rim(m,marble,circle,[[-.087,-.136],[-.083,.118],[-.07,.166],
        [-.01,.182],[.082,.144],[.097,.088],[.112,-.004]])
    })
  }
  const colors=[0x276598,0xac3433,0x9dc3bb,0xcca84f,0x484d83,0x408581,0xcd7454]
  const glass=(shade:number)=>tone(paint('filament',colors[shade%colors.length]),strength)
  for (let i=0;i<24;i++) {
    for (let j=0;j<6;j++) {
      const pos=(u:number,v:number):P=>{
        const a=tau*(i+u)/24
        const r=.014+.321*(j+v)+.069*sin(pi*u)**2*sin((j+v)*pi/6)
        return [r*sin(a),r*cos(a),-.114+.009*sin(u*pi)*sin(v*pi)]
      }
      m.patch(glass(j+i%4),6,6,(u,v)=>{
        const gain=.569+.377*sin(u*pi)*sin(v*pi)+.108*sin(j+u*16+v*9)
        return [...pos(u,v),gain]
      })
      m.tube(iron,sequence(8,h=>pos(h/7,1)),.012,6)
      m.rod(iron,pos(0,0),pos(0,1),.014)
    }
  }
  for (const k of signs) m.at([0,0,-.113+.031*k],[0,k<0?pi:0,0],()=>{
    m.at(origin,front,()=>{
      for (const r of [.331,.528,1.697,1.879]) m.hoop(stone,origin,r,.049,78,9)
    })
    radial(12,(a,i)=>m.at(origin,[0,0,a],()=>{
      m.tube(stone,[[0,.516,0],[.134,.785,0],[.272,1.274,0],[.151,1.566,0],[0,1.673,0],
        [-.151,1.566,0],[-.272,1.274,0],[-.134,.785,0]],.037,8,38,true)
      m.at([0,1.271,.003],front,()=>m.hoop(iron,origin,.213,.017,34))
      rosette(m,[0,1.271,.032],.085,i%2===0?brass:marble)
    }))
    rosette(m,[0,0,.02],.314,marble)
  })
}

function steeple(m:Workshop) {
  m.block(stone,[0,.794,0],[3.073,1.756,3.073],.046)
  m.block(marble,[0,1.684,0],[3.299,.204,3.299],.017)
  for (const k of signs) for (const j of signs) {
    const x=k*1.309,z=j*1.309
    m.block(stone,[x,3.53,z],[.528,3.72,.528],.033)
    m.turn(stone,[x,5.621,z],[[0,.389],[.32,.291],[.54,.311],[2.1,.046]],8)
    m.bead(brass,[x,7.766,z],.082)
  }
  radial(4,a=>m.at(origin,[0,a,0],()=>{
    for (let j=0;j<9;j++) m.at([0,2.303+.235*j,1.322],[.462,0,0],()=>{
      m.block(slate,origin,[2.206,.081,.349],.012)
    })
    m.block(marble,[0,4.931,1.276],[2.683,.872,.507],.016)
    m.rod(stone,[0,1.752,1.469],[0,4.577,1.469],.073)
    rosette(m,[0,4.844,1.561],.352,stone)
  }))
  m.block(stone,[0,5.467,0],[3.316,.267,3.316],.039)
  m.turn(slate,[0,5.493,0],[[0,1.803],[1.261,1.357],[7.293,.122],[7.751,.056]],8)
  radial(8,a=>m.at(origin,[0,a,0],()=>{
    m.tube(bronze,[[0,5.493,1.803],[0,6.754,1.357],[0,12.786,.122]],.028,7)
  }))
  m.bead(gilt,[0,13.19,0],.221)
  m.rod(gilt,[0,13.23,0],[0,14.975,0],.071,.046,16)
  m.rod(gilt,[-.553,14.45,0],[.553,14.45,0],.056,.056,16)
}

function pew(m:Workshop) {
  m.block(oak,[0,.419,0],[1.832,.064,.449],.008)
  m.block(paint('damask',0x732135),[0,.469,.017],[1.761,.051,.41],.013,.026)
  m.at([0,.681,-.236],[-.085,0,0],()=>{
    m.block(oak,origin,[1.873,.633,.052],.008)
    m.block(ash,[0,.309,0],[1.899,.056,.113],.008)
    m.block(ash,[0,-.011,-.089],[1.917,.044,.159],.004)
    m.block(oak,[0,.059,-.155],[1.912,.109,.022],.004)
    for (const k of signs) {
      field(m,tone(oak,.78),ash,[k*.429,.066,.026],.721,.321,.031)
      m.block(enamelBook,[.41*k,.117,-.093],[.156,.216,.055],.004)
      m.block(ivory,[.41*k,.222,-.093],[.143,.009,.047])
      for (const y of [.093,.129]) m.block(gilt,[.41*k,y,-.123],[.104,.009,.003])
    }
  })
  for (const k of signs) m.at([k*.941,0,-.01],[0,k*half,0],()=>{
    panel(m,oak,[[-.281,0],[.322,0],[.216,.321],[.28,.846],[.311,1.146],
      [.187,1.284],[.083,1.123],[.089,.783],[-.278,.679],[-.221,.281]],-.041,.041)
    m.bead(ash,[.198,1.239,0],[.094,.144,.088],14,7)
    for (const side of signs) m.at([0,.329,.038],[0,0,.177*side],
      ()=>leaf(m,ash,origin,.348,.061,.134*side))
  })
  m.block(oak,[0,.109,.409],[1.717,.077,.251],.009)
  m.block(paint('damask',0x67271f),[0,.176,.409],[1.692,.062,.236],.012)
}
const enamelBook=paint('lacquer',0x2b302d)

function truss(m:Workshop) {
  m.rod(oak,[-3.976,7.423,0],[3.976,7.423,0],.132,.132,8)
  m.rod(oak,[0,6.786,0],[0,9.367,0],.069,.171,12)
  for (const k of signs) {
    m.rod(oak,[0,9.361,0],[k*3.976,7.431,0],.132,.132,8)
    m.tube(ash,[[3.717*k,5.421,0],[3.361*k,6.438,0],[2.541*k,7.008,0],[.063*k,7.411,0]],
      [.174,.109,.082,.064],12,28)
    for (let j=1;j<5;j++) m.rod(oak,[k*j*.778,7.444,0],[k*j*.778,9.349-.379*j,0],.041)
    m.block(stone,[3.731*k,5.309,0],[.401,.265,.47],.024)
    m.flutes(stone,[3.731*k,0,0],12,[[0,.159,0],[.27,.189,.019],[5,.141,.016],[5.213,.159,0]])
    m.hoop(bronze,[3.731*k,5.172,0],.158,.018)
  }
}

function altar(m:Workshop) {
  m.block(marble,[0,.538,0],[2.788,1.071,.791],.019)
  m.block(stone,[0,1.079,0],[2.934,.131,.913],.018)
  m.block(linen,[0,1.148,0],[2.887,.007,.884],.002)
  for (const x of [-1,0,1]) {
    field(m,stone,marble,[.89*x,.529,.401],.664,.828,.063)
    rosette(m,[.892*x,.617,.409],.194,brass)
    garland(m,[.89*x,.318,.412],.539,gilt)
  }
  for (const k of signs) {
    const x=k*.951
    m.turn(brass,[x,1.148,0],[[0,.144],[.057,.156],[.122,.064],[.211,.041],[.524,.031],
      [.612,.092],[.621,.119],[.642,.136]],26)
    m.disc(ivory,[x,1.96,0],.041,.331,22)
    m.turn(gas,[x,2.123,0],[[0,.01],[.027,.021],[.082,0]],10)
  }
}

export function church(s:Stage,v:Visit,smoke:P[]) {
  const g=station(s.fixed,'The church · oak nave and the wedding aisle')
  const west=wall(s,'The wedding door',23,7,pi,8,10,[[0,0,2.62,4.48],[0,5.262,4,4]],0xefddc5,'limestone',.402)
  const east=wall(s,'The east window',23,22.061,0,8,10,[[0,5.262,4,4]],0xefddc5,'limestone')
  wall(s,'Nave · west aisle',19,14.53,-half,15.06,10,[],0xe5d7c3,'limestone')
  wall(s,'Nave · east aisle',27,14.53,half,15.06,10,[],0xe5d7c3,'limestone')
  build(west,'The western lancet',porch)
  doubleDoors(s,23,7.051,2.604,2.646)
  for (const side of [east,west]) build(side,'Leaded rose · twelve carved lights',
    m=>rose(m,s.late ? .55 : 1.39),[frame(0,7.262,0)])
  roof(west,8,10,15.061,smoke,s.late)
  build(west,'Slate spire · visible above the square',steeple,[frame(0,10.383,-1.884)])
  box(g,surface('marble',0xded6c3),8,.13,15.061,23,-.065,14.53)
  box(g,surface('damask',0x8d2734),1.836,.009,11.567,23,.0046,13.121)
  build(g,'Nave · scissor braces and drop posts',truss,sequence(5,i=>frame(23,0,8.534+i*2.918)))
  const seats=[]
  for (let i=0;i<5;i++) for (const k of signs) {
    const x=23+k*2.374,z=9.52+i*1.135
    s.block(x,z+.073,2.021,.932)
    seats.push(frame(x,0,z))
    if (v.beat==='grown') {
      const bowAt=23+k*1.32
      mounted(s,'Wedding ribbons · the colour of Wendy’s sash',[bowAt,1.012,z-.166],-k*half,
        m=>bow(m,origin,.139,paint('damask',0xf199a9)))
    }
  }
  build(g,'Carved poppy-head ends and velvet kneelers',pew,seats)
  floor(s,'The altar · two lights and cloth',23,19.228,2.963,.967,pi,altar)
  for (const k of signs) {
    const x=23+k*2.367
    floor(s,'Footed brass vase',x,18.006,.619,.619,pi,m=>{
      m.turn(stone,origin,[[0,.197],[.031,.263],[.134,.177],[.738,.126],[.81,.232],[.839,.242]],24)
    })
    flowers(g,x,.839,18.006,v.beat==='grown'?0xffc6d4:0xffeac9)
    spark(g,23+k*.951,2.158,19.228,0xffb44f,.693,.39)
    s.lightAt(23+k*.951,2.158,19.228,0xffcd8b,5.1,4.86)
  }
  s.block(23,23.197,8.04,2.211)
  for (const x of [19.29,26.71]) s.block(x,14.51,.453,14.791)
  if (v.beat==='grown') {
    const rng=random(2917)
    const scatter=sequence(327,()=>{
      const z=5+12.8*rng(), x=23+(rng()<.5?1:-1)*(.16+1.01*rng())
      return frame(x,.014,z,tau*rng()).scale(new T.Vector3(1,1,.8+.47*rng()))
    })
    build(g,'Dropped petals on the wedding aisle',m=>{
      m.patch(paint('batiste',0xffdfdc),4,5,(u,v)=>[
        .041*(u-.5)*(.13+sin(pi*v)**.57),.004*v+.009*(u-.5)**2,.037*v,1.36-v*.378])
    },scatter)
  }
}
