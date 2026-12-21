import * as T from 'three'
import { Vector3 as V } from 'three'
import { brass, gilt, tone } from '../../../furniture/finishes'
import { leaf as relief, rosette } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, tau, type Workshop } from '../../../furniture/workshop'
import { atlas, Growth, leaves, levels, plant, pose, radial as direction, spiral } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import { flowerBed, grasses, hedge } from '../../../world/garden'
import { grille, scroll } from '../../../world/grounds/forge'
import { bench, fountain, sundial } from '../../../world/grounds/sculpture'
import { basket } from '../../../world/interiors/heirlooms/bench'
import type { Stage } from '../../../world/stage'
import { box, group, half, random, surface } from '../../../world/workshop'
import { stock } from '../materials'
import type { Visit } from '../story'
import { ash, bronze, build, copper, frame, iron, marble, oak, origin, station, stone } from './atelier'

const { sin, cos, abs, pow }=Math

/** The child takes one flower from the edge of this drift. The canopy of
 * each Shirley poppy has six crêpe petals; the outer ones turn down at the
 * edge, the inner ones still hold a little bowl round the dark centre. */
function flower(g:Growth, crown:T.Matrix4, poppy:boolean, lod:number) {
  const n=poppy?6:5, rows=[9,4,1][lod], segments=[16,6,3][lod]
  const where=(a:number,r:number,h:number)=>direction(a,r,h).applyMatrix4(crown)
  for (let j=0;j<n;j++) {
    const hue=poppy ? [0xff7157,0xf35143,0xff7c61,0xff684e,0xff956b,0xff8163][j] : 0xffeadf
    const k=j*pi*2/n, inside=poppy&&j%2
    for (let i=0;i<=rows;i++) {
      const t=i/rows, curl=t*t*t
      for (let l=0;l<=segments;l++) {
        const u=l/segments, s=2*u-1
        const radius=.077+.974*t*(1-.24*s*s-.088*pow(cos(4.7*s),6))*(inside?.86:1)
        const angle=k+s*(poppy?.981:.76)*(1.07-.137*t)+.09*sin(t*5+j)
        const high=.317*sin(t*pi*.812)+.119*t*s*s+(inside?.33:-.121)*curl
        const ripple=.043*sin(17*s+2*t+j)+.017*cos(24*s-3*t)
        g.point(where(angle,radius,high+ripple*t),hue,.24+pow(t,.51)+.71*ripple,...atlas(1,u,t))
      }
      if (i) g.row(segments+1)
    }
  }
  const color=poppy?0x452032:0xf8ae41, size=crown.getMaxScaleOnAxis()
  if (lod===0) {
    radial(poppy?38:15,(a,i)=>{
      const stalk=where(a,.089,.032), tip=where(a,.134+.057*sin(5.3*i),.237+.063*sin(i*3.16))
      g.sweep([stalk,tip],[.006*size,.01*size],4,color)
      g.sweep([tip,tip.clone().add(new V(.0006,.0023,0))],[.027*size,.014*size],5,i%3?color:0xffc744)
    })
  }
  const centre=g.point(where(0,0,.18),poppy?0x7a9246:color)
  radial(10,a=>g.point(where(a,.157,.068),color))
  radial(10,(_,i)=>g.face(centre,centre+1+i,centre+1+(i+1)%10))
}

function poppies(lod:number) {
  const g=new Growth(p=>.047*Math.max(0,p.y)**1.54)
  for (let j=0;j<3;j++) {
    const angle=j*spiral, h=.501+.102*j, length=.051+.064*sin(j*4.1)
    const axis=sequence(7,i=>direction(angle+.23*i,length*i/6,h*i/6))
    g.sweep(axis,[.0043,.004,.0037,.0034,.0031,.0028,.0025],lod?4:7,0x809947)
    for (let i=0;i<5;i++) {
      const a=i*spiral+angle, delta=direction(a,.156-.019*i,.039)
      if (!lod) leaf(g,'oak',axis[i],delta,.033,0x52713d,a)
      else g.blade(axis[i],delta,.027,.041,0x52713d,2)
    }
    flower(g,pose(axis[6],angle,.215+.149*j,.059+.002*j),true,lod)
  }
  return g.finish('Shirley poppies · crêpe, stamens and green seed boxes')
}

const poppy = new Map<number,T.BufferGeometry>()
function shirley(g:T.Group,x:number,z:number,w:number,d:number) {
  const rng=random((x*2753+z*1559)|0)
  const count=Math.round(w*d*12)
  const stamps=sequence(count,()=>pose(new V((rng()-.5)*w,.008,(rng()-.5)*d),rng()*tau,rng()*.14,.566+.452*rng()))
  const tints=[0xffd3d1,0xffcfc1,0xd7bbb2,0xfff5e2,0xdaecff]
  levels(g,x,z,4.76,10.86).forEach((part,lod)=>{
    if (!poppy.has(lod)) poppy.set(lod,poppies(lod))
    const bed=plant(part,poppy.get(lod)!,leaves(),count)
    stamps.forEach((p,i)=>{
      bed.setMatrixAt(i,p)
      bed.setColorAt(i,new T.Color(tints[i%tints.length]))
    })
  })
}

/** Low lawn daisies, in clumps rather than a regular seed distribution.
 * Leave the strip of grass worn by the run to the work-basket clear. */
function lawnFlowers(g:T.Group) {
  const centres=[[-14.693,13.982],[-13.23,10.89],[-11.77,13.746],
    [-11.17,14.431],[-12.115,16.162],[-17.334,11.495],[-10.98,10.277]]
  const [near,middle]=levels(g,-13.5,13,5.7,15.8)
  for (const [lod,part] of [near,middle].entries()) {
    const rng=random(41051)
    const clump=new Growth(p=>.023*p.y)
    const crown=new V(.021,.086,.009)
    clump.sweep([new V(),new V(-.005,.051,.001),crown],[.0016,.0014,.001],4,0x729740)
    radial(lod?8:15,(a,i)=>{
      const tip=direction(a,.021+.003*cos(i),.007*cos(8*a))
      clump.blade(crown,tip,lod?.007:.004,.003,0xfff9ee,lod?1:3,1)
      if (!lod) {
        const centre=crown.clone().add(direction(a,.003+.003*sin(i),.002))
        clump.sweep([centre,centre.clone().add(new V(0,.005,.001))],[.0019,.0013],4,0xf7b12a)
      }
    })
    for (let i=0;i<5;i++) clump.blade(new V(),direction(i*spiral,.073,.019),.011,.029,0x5c7d36,3)
    const field=plant(part,clump.finish('Daisies in the lawn'),leaves(),centres.length*26,!lod)
    for (let i=0;i<field.count;i++) {
      const [x,z]=centres[i%centres.length]
      const offset=direction(tau*rng(),.617*rng()**.673)
      const p=offset.add(new V(x+13.5,.003,z-13))
      field.setMatrixAt(i,pose(p,rng()*tau,rng()*.511,.729+rng()*.59))
      field.setColorAt(i,new T.Color(i%7?0xfff7e9:0xffcdc0))
    }
  }
}

function climbingRose(g:T.Group,winter:boolean) {
  const stems=new Growth(p=>.012*Math.max(p.y,0))
  const path=(angle:number,v:number,r:number)=>{
    const f=2*v-1, a=pi*Math.max(-.5,Math.min(.5,f))
    return new V((2.15+r*sin(angle))*sin(a),
      2.291+(abs(f)>.5 ? -(abs(f)-.5)*4.57 : (1.371+r*sin(angle))*cos(a)),r*cos(angle))
  }
  const blooms=[]
  const rng=random(1437)
  for (let j=0;j<5;j++) {
    const branch=sequence(73,i=>path(j*2+i*.537,i/72,.204+.023*sin(i*1.37)))
    stems.sweep(branch,branch.map((_,i)=>.009+.011*abs(1-i/36)),6,0x785335)
    for (let i=1;i<branch.length-1;i++) {
      const p=branch[i], a=i*spiral+j
      const tip=p.clone().add(direction(a,.154+.084*rng(),.086*rng()))
      stems.sweep([p,tip],[.0047,.003],4,0x5a7139)
      if (!winter) {
        for (let l=0;l<5;l++) {
          const base=p.clone().lerp(tip,l/5), b=a+l*spiral
          leaf(stems,'rose',base,direction(b,.127,.029),.045,l%2?0x457035:0x76933e,b)
        }
        if (rng()>.39) blooms.push(pose(tip,a,.54+.898*rng(),.046+.039*rng()))
      } else if (i%7===0) stems.sweep([tip,tip.clone().add(new V(.008,.022,.011))],[.011,.014],6,0x9b2725)
    }
  }
  plant(g,stems.finish('Garden arch · trained ramblers'),leaves())
  if (!winter) {
    const rose=new Growth(()=>.04)
    flower(rose,new T.Matrix4(),false,1)
    const flowers=plant(g,rose.finish('Garden arch · musk roses'),leaves(),blooms.length)
    blooms.forEach((p,i)=>{
      flowers.setMatrixAt(i,p)
      flowers.setColorAt(i,new T.Color([0xf8a799,0xf9808e,0xfff4e8,0xffcdb6,0xffd9dd][i%5]))
    })
  }
}

function gate(s:Stage,g:T.Group) {
  const arch=group(g,-10,0,7.34)
  build(arch,'The garden gate · lattice arch',m=>{
    for (const k of signs) {
      const x=2.15*k
      for (const z of [-.202,.202]) {
        m.turn(iron,[x,0,z],[[0,.081],[.217,.064],[.233,.073],[.258,.056],
          [2.259,.029],[2.292,.047],[2.342,.026]],16)
        m.hoop(brass,[x,2.255,z],.046,.007,16)
      }
      m.at([x,0,0],[0,half,0],()=>{
        for (let j=0;j<4;j++) m.at([0,.517+.497*j,0],origin,()=>grille(m,.401,.54,iron))
      })
      const opening=group(arch,x,0,.027,-half)
      build(opening,'Folded leaves of the square gate',m=>{
        for (const y of [.119,.896,1.256]) m.block(iron,[1.008,y,0],[2.021,.048,.041],.007)
        for (let j=0;j<=12;j++) {
          const x=j*.168
          m.turn(iron,[x,0,0],[[.068,.016],[1.304,.016],[1.348,.038],[1.441,0]],8)
          m.hoop(brass,[x,1.312,0],.019,.004,12)
        }
        for (let j=0;j<4;j++) m.at([.253+.506*j,.498,0],origin,()=>grille(m,.498,.747))
        for (const d of signs) m.at([1.009,1.093,.03*d],[0,d<0?pi:0,0],()=>rosette(m,origin,.124,gilt))
      })
      s.block(x-10,8.288,.521,2.549)
    }
    for (const z of [-.202,.202]) {
      m.tube(iron,sequence(57,i=>[2.15*cos(i*pi/56),2.293+1.371*sin(i*pi/56),z]),.034,9)
    }
    for (let i=0;i<29;i++) {
      const x=2.15*cos(i*pi/28), y=2.293+1.371*sin(i*pi/28)
      m.rod(iron,[x,y,-.202],[x,y,.202],.014)
    }
  })
  climbingRose(arch,s.late)
}

function rail(m:Workshop) {
  m.turn(iron,origin,[[.208,.012],[.271,.023],[.307,.016],[1.229,.016],[1.261,.023],
    [1.29,.021],[1.308,.012],[1.328,.031],[1.371,.043],[1.451,0]],10)
  m.hoop(brass,[0,1.296,0],.019,.005,14)
  m.at([0,1.344,.026],front,()=>m.disc(bronze,origin,.017,.012,9))
  for (const k of signs) {
    scroll(m,iron,[[0,1.23],[k*.047,1.198],[k*.066,1.139],[k*.033,1.121],[k*.03,1.147]],0,.01,.014,10)
    relief(m,gilt,[0,1.314,0],.091,.012,.023*k)
  }
}

function railings(s:Stage,g:T.Group) {
  const pickets:T.Matrix4[]=[]
  for (const [x,z,w,yaw] of [[-17.117,7.336,9.728,0],[-6.916,7.336,1.732,0],[-21.826,15.93,16.966,half]]) {
    const n=Math.ceil(w/.142), count=Math.ceil(w/.591)
    const bank=group(g,x,0,z,yaw)
    build(bank,'Garden bars · rebated limestone sill',m=>{
      for (let j=0;j<count;j++) {
        const u=w*((j+.5)/count-.5)
        m.block(stone,[u,.119,0],[w/count-.004,.242,.267],.009)
        m.block(marble,[u,.243,0],[w/count-.005,.061,.309],.008)
      }
      for (const y of [.31,1.021,1.252]) m.block(iron,[0,y,0],[w,.043,.041],.004)
    })
    for (let i=0;i<n;i++) {
      const u=w*((i+.5)/n-.5)
      pickets.push(frame(x+u*cos(yaw),0,z-u*sin(yaw),yaw))
    }
    s.block(x,z,yaw?.318:w,yaw?w:.318)
  }
  build(g,'Garden palings · split spear points',rail,pickets)
}

function borders(s:Stage,g:T.Group,v:Visit) {
  const summer=v.beat==='cheers'||v.beat==='cab'
  const beds=[
    [-16.398,12.934,4.451,.82,half],[-13.981,8.714,3.378,.761,0],
    [-8.143,12.338,4.331,.827,half],[-20.76,10.087,3.53,.653,half],
    [-18.642,18.23,3.28,.821,0],[-8.681,20.401,3.938,.738,half],
  ]
  const bricks=[]
  for (const [j,[x,z,w,d,a]] of beds.entries()) {
    const base=group(g,x,0,z,a)
    box(base,stock('earth',0xd1c4b0,1.62,.334),w,.132,d,0,-.013,0)
    const n=Math.round(w/.236)
    for (let i=0;i<n;i++) for (const k of signs) {
      const u=w*((i+.5)/n-.5), t=(d*.5+.033)*k
      bricks.push(frame(x+u*cos(a)+t*sin(a),.009,z-u*sin(a)+t*cos(a),a,.098*k,.113*sin(i)))
    }
    if (s.late) {
      box(base,surface('snow'),w,.034,d,0,.06,0)
      grasses(base,0,0,w,d,.21)
    } else {
      flowerBed(g,x,z,w,d,a,j%3===0?'rose':summer?'wild':'blue').position.y=.046
    }
    s.block(x,z,(a?d:w)+.232,(a?w:d)+.232)
  }
  build(g,'Garden edging · bricks on end',m=>{
    m.block(tone(stone,.621),origin,[.219,.198,.077],.008)
  },bricks)
  if (!s.late) {
    shirley(g,-15.675,12.323,.469,2.973)
    shirley(g,-12.997,9.426,2.364,.488)
    shirley(g,-9.523,14.538,.631,3.981)
  }
  for (const [x,z,w,yaw] of [[-17.348,15.75,3.218,0],[-13.55,18.387,3.902,0],[-7.195,12.191,3.781,half]]) {
    hedge(g,x,z,w,.654,yaw)
    s.block(x,z,yaw?.792:w+.096,yaw?w+.096:.792)
    if (s.late) box(group(g,x,0,z,yaw),surface('snow'),w,.035,.487,0,.618,0)
  }
}

function tools(s:Stage,g:T.Group) {
  const bench=station(g,'The gardener’s trowel and rose cuttings',-12.07,22.582,pi)
  s.block(-12.07,22.582,2.177,.879)
  build(bench,'Scullery zinc and the gardener’s bench',m=>{
    for (const k of signs) for (const j of signs) m.block(ash,[.893*k,.374,.274*j],[.079,.75,.081],.006)
    for (let j=0;j<5;j++) m.block(ash,[0,.771,(j-2)*.151],[2.083,.053,.15],.003)
    basket(m,[.546,.802,0],.318,.297)
    m.at([-.486,.804,-.023],origin,()=>{
      m.turn(copper,origin,[[0,.171],[.016,.185],[.283,.184],[.339,.161],
        [.354,.106],[.343,.083],[.062,.074]],36)
      m.hoop(brass,[0,.339,0],.167,.007,34)
      m.tube(copper,[[0,.19,-.162],[0,.271,-.222],[0,.484,-.127],[0,.524,.119],[0,.227,.191]],.016,9,21)
      m.rod(copper,[.134,.083,.042],[.524,.426,.177],.047,.024,18)
      m.bead(brass,[.532,.433,.177],[.065,.071,.057],17,7)
    })
    m.at([-.066,.821,-.199],[0,.62,0],()=>{
      m.rod(oak,[0,0,0],[.176,0,0],.021,.017,14)
      m.rod(iron,[.164,0,0],[.268,0,0],.008)
      m.bead(iron,[.329,0,0],[.096,.011,.045],19,8)
    })
  })
  const cuttings=new Growth()
  for (let i=0;i<11;i++) {
    const a=i*spiral
    const base=direction(a,.083,.944).add(new V(.546,0,0))
    const tip=base.clone().add(direction(a,.201+.113*cos(i),.201+.134*sin(i)))
    cuttings.sweep([base,tip],[.007,.004],5,0x796034)
    if (!s.late) for (let j=1;j<=3;j++) {
      leaf(cuttings,'rose',base.clone().lerp(tip,j/3),direction(a+spiral*j,.125,.018),.038,0x637f41,j)
    }
  }
  plant(bench,cuttings.finish('Clippings from the arch'),leaves())
}

export function garden(s:Stage,v:Visit) {
  const g=station(s.fixed,'The square garden · private to the houses')
  box(g,surface('drive',0xe2d8bf),16.02,.145,17.547,-14,-.074,15.756)
  const lawn=surface(s.late?'snow':'lawn',s.late?0xd9e3ee:0xcad99f)
  box(g,lawn,13.515,.054,10.611,-14.101,-.025,14.07)
  grasses(g,-13.283,12.807,10.261,7.489,s.late?.041:.061)
  if (s.late) grasses(g,-18.68,17.43,2.984,.591,.36)
  else {
    grasses(g,-14.186,9.369,3.655,.924,.153)
    if (v.beat==='flower'||v.beat==='grown'||v.beat==='future') lawnFlowers(g)
  }
  railings(s,g)
  gate(s,g)
  borders(s,g,v)
  fountain(s,-18.439,9.963,.641,!s.late)
  sundial(s,-18.323,13.994)
  bench(s,-13.533,17.714,pi)
  bench(s,-20.973,16.416,half)
  tools(s,g)
  s.hideaway(-20,21.8,pi)
}
