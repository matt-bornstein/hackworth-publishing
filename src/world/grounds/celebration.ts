import * as T from 'three'
import * as F from '../../furniture'
import { brass as wire, bronze as cap, paint } from '../../furniture/finishes'
import { radial, signs } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { actor, alternate } from '../acting'
import { dancers } from '../gatsby/dance'
import { bottle, furnish, tumbler } from '../dressing'
import { planter } from '../coast/plan'
import { flowerBed, flowers } from '../garden'
import { ball, box, column, contact, glass, group, half, lit, material, mesh, metal, PI, random, rod, surface, turned } from '../workshop'
import { circle, dressed, litter } from './landscape'
import { cast, mount } from './forge'
import { cable } from './marina'
import { pave } from './paving'
import { bench } from './sculpture'
import { parasol } from './terraces'

const brass = () => metal(0xe1b96f, .252)
const bronze = () => metal(0xa27a46, .385)
const ink = 0x132525
const satin = 0xf7ebcd
const { sin, cos } = Math

function parquet(s: Stage) {
  const g = group(s.fixed,0,.022,-.63)
  pave(g,'parquet',8.04,5.99,.002)
  const inlay = brass()
  const ebony = surface('cherry',0xb48557,.187)
  for (const k of [-1,1]) {
    for (const [offset,w,finish] of [[.012,.08,ebony],[.086,.018,inlay],[.133,.035,ink],[.17,.016,inlay]] as const) {
      box(g,finish,8.4-offset*2,.003,w,0,.001,k*(3.175-offset))
      box(g,finish,w,.003,6.35-offset*2,k*(4.2-offset),.002,0)
    }
  }
  for (const r of [.275,.753,1.09,1.114]) {
    mesh(g,new T.RingGeometry(r-.012,r,100),inlay,0,.006,0).rotation.x=-half
  }
  for (let i=0;i<24;i++) {
    const spoke = group(g,0,0,0,i*circle/24)
    for (const k of [-1,1]) {
      const height = i%2 ? .462 : .748
      box(spoke, inlay, .014,.002,height,k*.038,.005,.292+height*.5).rotation.y = -k*.076/height
    }
  }
}

function bandstand(s: Stage, on: boolean) {
  const g = group(s.fixed,0,0,-7.814)
  const brassLight = on ? lit(0xffc967, 2.74) : brass()
  // The radial proscenium sits behind the pianist, in front of the stairs.
  for (const k of [-1,1]) {
    for (let j=0;j<4;j++) {
      const h = 3.243 - j*.476
      const x = k*(2.47 + .286*j)
      dressed(g,ink,.284,h,.315,x,h*.5,.236,.025)
      box(g,bronze(),.201,h-.172,.026,x,h*.5,.409)
      box(g,ink,.143,h-.212,.028,x,h*.5,.419)
      box(g,brassLight,.035,h-.251,.031,x,h*.5,.425)
      ball(g,brassLight,.083,.097,.083,x,h+.085,.275)
    }
    const stand = group(g, k*2.412,.001,1.663,-k*.671)
    column(stand,bronze(),.097,1.165,0,.61,0,.026)
    const book = group(stand,0,1.313,0)
    book.rotation.x=-.511
    dressed(book,ink,.624,.447,.038,0,0,0)
    for (const side of [-1,1]) {
      box(book,satin,.263,.379,.016,side*.144,0,.027)
      for (let i=-5;i<=5;i++) box(book,0x3e3321,.208,.004,.004,side*.144,i*.029,.037)
    }
    s.block(k*2.412,-6.15,.53,.431)
  }
  const halo = group(g,0,1.437,.142)
  for (const [r,w] of [[.66,.061],[1.97,.023],[2.064,.019],[2.2,.048]]) {
    const trim = r===2.064 ? brassLight : brass()
    mesh(halo,new T.TorusGeometry(r,w,11,100,PI),trim,0,0,0)
  }
  for (let i=0;i<37;i++) {
    const a = PI*i/36
    const b = group(halo)
    b.rotation.z = a
    box(b,i%2?brassLight:brass(),1.288,i%2?.022:.048,.037,1.312,0,0)
    if (i%2) ball(b,brassLight,.049,.057,.049,2.141,0,0)
  }
  const brassDrum = group(g,-2.394,0,1.024,-.4)
  column(brassDrum,0x892f21,.361,.463,0,.424,0).rotation.x = half
  for (const k of [-1,1]) {
    column(brassDrum,satin,.369,.014,0,.424,.235*k).rotation.x=half
    mesh(brassDrum,new T.TorusGeometry(.362,.019,9,56),brass(),0,.424,k*.235)
    rod(brassDrum,bronze(),.014,[k*.267,.412,0],[k*.428,.036,.153])
    column(brassDrum,brass(),.022,1.238,k*.34,.619,-.202)
    turned(brassDrum,brass(),[[.242,0],[.26,.004],[.177,.019],[.049,.046],[.028,.066],[.001,.066]],
      k*.34,1.165+k*.117,-.202,39).rotation.z = -.24*k
  }
  s.block(0,-7.682,7.07,.661)
  s.block(-2.394,-6.79,1.07,.852)
}

function tower(g: T.Group) {
  const crystal = glass(0xffebd2,.489)
  // Thirty cut champagne coupes in a nested four-tier pyramid.
  const bowl = new T.LatheGeometry([[.003,.081],[.029,.091],[.058,.109],[.067,.131],[.069,.158],[.066,.16],[.061,.128],[.051,.11],[.021,.097],[0,.097]].map(([x,y]) => new T.Vector2(x,y)),24)
  for (let row=0;row<4;row++) {
    const n=4-row
    for (let i=0;i<n;i++) for (let j=0;j<n;j++) {
      const x=(i-(n-1)*.5)*.143, z=(j-(n-1)*.5)*.143
      const glassG = group(g,x,.162*row,z)
      mesh(glassG,bowl,crystal,0,0,0)
      column(glassG,crystal,.042,.006,0,.003,0)
      column(glassG,crystal,.005,.087,0,.045,0)
      column(glassG,brass(),.023,.044,0,.119,0,.062)
      ball(glassG,lit(0xffe29d,1.8),.006,.012,.004,.033,.117,.046)
    }
  }
}

function cake(g: T.Group) {
  const cream = 0xf7e1bc
  const icing = 0xfff1db
  for (let layer=0; layer<3; layer++) {
    const r=.195-.049*layer
    const slice = group(g,0,layer*.128,0)
    turned(slice,cream, [[r,0],[r,.111],[r-.004,.122],[r-.016,.13],[.001,.13]],0,0,0,36)
    for(const edge of [.011,.117]) mesh(slice,new T.TorusGeometry(r,.009,7,39),icing,0,edge,0).rotation.x=half
    const n=18-layer*4
    for (let i=0;i<n;i++) {
      const a=circle*i/n
      ball(slice,i%2 ? icing : 0x8b2123,.019,.017,.021,r*.88*sin(a),.134,r*.88*cos(a))
    }
  }
}

function buffet(s: Stage) {
  const t = furnish(s,F.table('dining'),3.1,1.2,6.641,.011,half)
  const silver = metal(0xbfc8c5,.18)
  const service = group(t,0,.774,0)
  box(service,0xebe2ca,3.065,.012,1.193,0,.005,0)
  for (const k of [-1,1]) {
    // Knife pleats catch the warm light around the linen skirt.
    const fabric = material('banquet linen', () => new T.MeshStandardMaterial({
      color:0xeadabe, side:T.DoubleSide, roughness:.8,
    }))
    const apron = new T.PlaneGeometry(3.041,.753,212,9)
    const p = apron.attributes.position
    for(let i=0;i<p.count;i++) {
      const u=p.getX(i), v=.5-p.getY(i)
      p.setZ(i, (.558+.054*v+.032*cos(73*u)*v)*k)
      p.setY(i,p.getY(i)-.371+sin(u*16)*v*.019)
    }
    apron.computeVertexNormals()
    mesh(service,apron,fabric,0,0,0)
    const tray = group(service,k*.881,.017,0)
    turned(tray,silver, [[.144,0],[.146,.012],[.047,.038],[.018,.129],[.134,.158],[.334,.166],[.341,.18],[.001,.18]],0,0,0,40)
    if (k>0) tower(group(tray,0,.182,0))
    else cake(group(tray,0,.182,0))
    bottle(service,k*1.338,.011,-.22)
    for(let j=0;j<6;j++) column(service,0xf7e5c5,.129,.009,k*1.34,.019+.012*j,.31)
    for(const dir of [-1,1]) {
      const u=k*.327, z=dir*.299
      column(service,silver,.163,.022,u,.024,z)
      for(let j=0;j<11;j++) {
        const a=j*2.4, r=.114*Math.sqrt(j/10)
        ball(service,j%3 ? 0xed7920 : 0xf2ca40,.043,.046,.044,u+r*sin(a),.14-r*.611,z+r*cos(a))
      }
    }
  }
  flowers(service,0,.021,-.027,0xffb68d)
  contact(t,0,.014,0,4.6,1.71)
}

// Ribbed paper shade. The ring folds cast their own shadows by day; when
// lit, vary the light transmitted through each fold and its paste seams.
function paperShade() {
  const shape = new T.CylinderGeometry(1,1,1,60,80,true)
  const { position, uv } = shape.attributes
  const tint = new Float32Array(position.count*3)
  for (let i=0;i<position.count;i++) {
    const u=uv.getX(i), v=2*uv.getY(i)-1, a=circle*u
    const fold=(1+cos(20*PI*v))/2
    const seam=1-.024*cos(12*a)**6
    const r=(.218-.006*fold)*Math.sqrt(1-.819*v*v)*seam
    position.setXYZ(i,r*sin(a),v*.22,r*cos(a))
    const gain=(1-.241*fold-.336*v*v)*(1-7*(1-seam))
    tint.fill(gain,i*3,i*3+3)
  }
  shape.setAttribute('color',new T.BufferAttribute(tint,3))
  shape.computeVertexNormals()
  return shape
}

function lanterns(s: Stage, on: boolean) {
  const g = s.fixed
  const selection = [0xeab275,0xffe2a2,0xfb8358,0xd19285,0x94cdbd]
  const rng = random(321)
  const mat = on ? new T.MeshBasicMaterial({vertexColors:true})
    : new T.MeshStandardMaterial({vertexColors:true,roughness:.91})
  const paper = new T.InstancedMesh(paperShade(),mat,22)
  paper.name = 'Pleated paper lanterns'
  paper.castShadow = paper.receiveShadow = !on
  const caps: T.Matrix4[] = []
  for (const side of [-1,1]) {
    for (let i=0;i<11;i++) {
      const t = i*1.174-5.662, z=t+.16
      const x = side*(4.794+rng()*.463), y=3.48+.047*t*t-.742*rng()
      const shade = selection[Math.floor(5*rng())]
      rod(g,0x553f25,.009,[x,y+.288,z],[side*8,4.88+.21*((z-.43)/5.81)**2,z])
      const frame = mount(x,y,z)
      paper.setMatrixAt(caps.length,frame)
      paper.setColorAt(caps.length,new T.Color(shade).multiplyScalar(on ? 2.8 : 1))
      caps.push(frame)
    }
    cable(g,bronze(),.016,[[8*side,5.09,-5.38],[8*side,4.88,.43],[8*side,5.09,6.25]])
  }
  g.add(paper)
  cast(g,'Lantern caps and silk tassels',caps,m=>{
    for(const k of signs) m.at([0,.211*k,0],[0,0,k<0 ? PI : 0],()=>{
      m.turn(cap,[0,0,0],[[0,.098],[.011,.109],[.027,.109],[.039,.087],[.052,.081]],32)
      m.hoop(wire,[0,.027,0],.107,.004,32,7)
    })
    m.at([0,.281,0],[half,0,0],()=>m.hoop(cap,[0,0,0],.023,.006))
    const silk=paint('batiste',0xad3526)
    m.turn(silk,[0,-.318,0],[[0,.022],[.022,.013],[.038,.022],[.057,.009]],18)
    m.hoop(wire,[0,-.297,0],.014,.003)
    radial(17,a=>m.tube(silk,[[.018*cos(a),-.316,.018*sin(a)],[.023*cos(a),-.363,.023*sin(a)],
      [.033*cos(a),-.427+.008*cos(7*a),.037*sin(a)]],.0047,5,6))
  })
}

export function celebration(s: Stage, on: boolean) {
  parquet(s)
  bandstand(s,on)
  lanterns(s,on)
  buffet(s)
  for (const k of [-1,1]) {
    planter(s, k*3.625,-4.783,true)
    planter(s, k*4.31,3.832,true)
    flowerBed(s.fixed,k*6.31,-4.411,3.024,.912,.181*k,'blue')
    flowerBed(s.fixed,k*9.28,1.13,5.664,1.47,half,'rose')
    flowerBed(s.fixed,k*5.526,7.112,5.14,1.11,0,'blue')
    bench(s,k*9.822,-3.46,-k*1.149)
    const eastSupper = k>0 && s.id==='party'
    const crowded = k<0 && (s.id==='party' || s.id==='dance')
    parasol(s,eastSupper ? 8.346 : crowded ? -7.899 : k*7.448,4.442,k<0?0xb18739:0x527d75,1.662)
    if (!eastSupper) {
      furnish(s,F.chair(),.5,.5,k*6.27,5.126,k*PI)
      furnish(s,F.chair(),.5,.5,k*6.27,3.487,0)
    }
    litter(s.fixed,k*6.176,1.149,4.471,3.448,65)
  }
  const empty = s.id === 'past'
  if (empty) {
    litter(s.fixed,0,-.134,6.21,5.1,136,true,.032)
    const g = group(s.fixed,1.116,.091,1.836)
    g.rotation.z=half
    bottle(g,0,0,0)
    tumbler(s.fixed,-1.047,.031,-.036)
    return
  }
  if (s.id!=='party') {
    actor(s,'lady',6.27,3.487,0,'sit',{color:'#733249'})
    actor(s,'guest',6.27,5.126,PI,'sit',{color:'#212845'})
  }
  actor(s,'guest',-6.928,-.78,half,alternate(),{color:'#ded7c7', name:'A barman'})
  dancers(s,8.58,-2.385,'#82cabe')
}
