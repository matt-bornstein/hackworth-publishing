import * as T from 'three'
import { Vector3 as V } from 'three'
import { brass, tone } from '../../../furniture/finishes'
import { pi, radial, sequence, signs, type P } from '../../../furniture/workshop'
import { OldGrowth } from '../../../world/botany/bark'
import { Growth, leaves, levels, plant, pose, radial as direction, spiral, turn } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { contact, group, random } from '../../../world/workshop'
import type { Visit } from '../story'
import { build, frame, iron, scan } from './atelier'

const { sin,cos } = Math
type Season = 'green'|'gold'|'bare'

// Pollarding leaves an old enlarged knuckle on each major limb. The fresh,
// nearly upright whips grow out of that cut, while the long strings of
// button-like seed heads survive the leaves and show up in the snow.
function pollard(seed:number) {
  const rng=random(seed*35451+56), bark=0xfbf3da
  const bole=new OldGrowth(17+seed,bark), crown=new OldGrowth(22+seed,bark)
  const silhouette=new Growth(), middle=new Growth()
  const wood=[middle,silhouette]
  const tips:T.Matrix4[]=[]
  const trunk=[-.12,-.026,.091,.215,.456,.716,.923,1.22,1.577,1.87,2.204,2.49,2.78,3.101,3.47,3.8]
    .map(y=>new V(.039*cos(1.63*y)+.043*rng(),y,.047*sin(2.54*y)))
  const girths=[.421,.347,.318,.266,.249,.228,.221,.214,.211,.206,.201,.2,.171,.164,.138,.064]
  for (let i=0;i<7;i++) {
    const a=i*turn/7+rng()*.281
    const root=[trunk[5],direction(a,.137,.311),direction(a,.253,.127),direction(a,.339,.057),
      direction(a,.441,-.049),direction(a+.077,.573,-.16)]
    const r=[.081,.112,.091,.089,.053,.033]
    bole.buttress(a,root,r)
    middle.sweep(root,r,6,bark,.086)
  }
  bole.bole(trunk,girths)
  wood.forEach((g,i)=>g.sweep(trunk,girths,i?7:16,bark,.065))
  for (let j=0;j<9;j++) {
    const a=j*spiral+rng()*.38, reach=1.235+.34*rng()-.091*j
    const start=trunk[11+Math.floor(j*.5)]
    const branch=sequence(8,i=>{
      const t=i/7
      return start.clone().add(direction(a+.163*sin(8*t),t*reach,t*(1.166+.067*j)+.031*rng()))
    })
    const radius=[.141,.139,.124,.105,.093,.116,.139,.038]
    crown.bough(branch,radius,0)
    wood.forEach((g,i)=>g.sweep(branch,radius,i?5:8,bark,.089))
    for (let l=0;l<6;l++) {
      const angle=a+l*spiral+rng(), r=.36+rng()*.761, rise=.72+rng()*2.157
      const whip=sequence(8,i=>{
        const t=i/7, y=t*rise
        return branch[6].clone().add(direction(angle+.164*sin(5*t),r*t**.75,y))
      })
      const taper=[.057,.039,.036,.027,.022,.018,.013,.007]
      crown.bough(whip,taper,1)
      middle.sweep(whip,taper,5,bark,.07)
      if (l%2) silhouette.sweep([whip[0],whip[3],whip[7]],[.051,.029,.011],3,bark)
      for (let i=1;i<8;i++) {
        const az=angle+i*spiral, tilt=i===7?.224:.61+rng()*.928
        tips.push(pose(whip[i],az,tilt,.654+.395*rng(),.352*sin(i*j)))
      }
    }
  }
  return {
    tips, trunk:bole.finish('London plane · bark plates and old pruning scars'),
    limbs:crown.finish('London plane · pollard heads and young wood'),
    medium:middle.finish('Plane · knuckles'), far:silhouette.finish('Plane · winter silhouette'),
  }
}

function button(g:Growth,p:V) {
  const end=p.clone().add(new V(.04,-.149,.006))
  g.sweep([p,end],[.0024,.0017],4,0x8a7b42)
  for (let i=0;i<5;i++) {
    const a=i*pi/4
    for (let j=0;j<=9;j++) {
      const r=(.39+.045*cos(j*4))*(.012+.066*sin(a))
      g.point(end.clone().add(direction(j*turn/9,r,.033*cos(a))),j%2?0xb29352:0x835834,.86+.117*cos(a))
    }
    if (i) g.row(10,true)
  }
}

function shoot(season:Season,lod:number) {
  const g=new Growth(p=>Math.max(p.y,0)**1.49*.061)
  if (lod===2 && season!=='bare') {
    for (let j=0;j<=2;j++) {
      const v=j/2
      for (const u of [0,1]) g.point(new V((u-.5)*.814,v*.875,.147*sin(pi*v)),0xffffff,.83+.34*v,u,v)
      if (j) g.row(2)
    }
    return g.finish('Pollarded plane · distant sprays')
  }
  const axis=sequence(8,i=>new V(.034*sin(i*1.417),i*.081,.016*cos(i*2.109)))
  g.sweep(axis,sequence(8,i=>.011-i*.00137),lod?3:5,0x8e804c)
  if (lod===2) return g.finish('Bare twig tips')
  for (let j=1;j<8;j++) {
    const a=spiral*j
    const twig=sequence(5,i=>axis[j].clone().add(direction(a+.079*i,i*.063,.038*i)))
    g.sweep(twig,[.005,.0043,.0034,.0025,.0017],lod?3:5,0x806442)
    if (j===6 || (j===3&&!lod)) button(g,twig[3])
    for (let i=1;i<=4;i++) {
      const dir=a+(i%2?1:-1)*1.27
      if (season==='bare') {
        const shoot=twig[i].clone().add(direction(dir,.089,.086))
        g.sweep([twig[i],shoot],[.0024,.00071],3,0x92614d)
        continue
      }
      const petiole=twig[i].clone().add(direction(dir,.039,.024))
      const delta=direction(dir,.166+.044*sin(j*i),.061*cos(j+i))
      const tint=season==='gold' ? [0xc9962b,0xe58922,0xf1d55e,0x92622e] : [0x729337,0x628448,0x95ad59,0x487335]
      const color=tint[(i+j)%4]
      if (lod) g.blade(twig[i],delta,.087,.017,color,2)
      else {
        g.sweep([twig[i],petiole],[.0024,.0016],4,0x989247)
        leaf(g,'vine',petiole,delta,.093,color,a+i)
        // Two lateral lobes join the central blade at the half-way point.
        for (const k of signs) {
          const side=direction(dir+k*.757,.121,delta.y*.723)
          g.blade(petiole,side,.037,.013,color,3,0,.46*k)
        }
      }
    }
  }
  return g.finish(season==='bare'?'Plane · persistent fruit':'Plane · palmate leaves and seed heads')
}

const stock = new Map<number,ReturnType<typeof pollard>>()
const sprays = new Map<Season,T.BufferGeometry[]>()

function avenueTree(parent:T.Group,x:number,z:number,seed:number,season:Season,garden:boolean) {
  const rng=random(seed*491+8123), type=seed%3
  if (!stock.has(type)) stock.set(type,pollard(type))
  if (!sprays.has(season)) sprays.set(season,[0,1,2].map(lod=>shoot(season,lod)))
  const pattern=stock.get(type)!, head=sprays.get(season)!
  const g=group(parent,x,0,z)
  // Along the carriageway the heads are cut back across the street and
  // allowed to reach along it. In the square they grow in all directions.
  const size=.961+.136*rng()
  if (garden) {
    g.rotation.y=turn*rng()
    g.scale.set(1.135,1.119,1.157)
  } else g.scale.set(.878*size,size,.492)
  contact(g,0,0,0,1.6,1.61)
  const bark=scan('bark',1.29,.054)
  const levelsByDistance=levels(g,0,0,6.79,15.71)
  for (const [lod,part] of levelsByDistance.entries()) {
    plant(part,[pattern.trunk,pattern.medium,pattern.far][lod],bark)
    if (!lod) plant(part,pattern.limbs,bark)
    const far=lod===2 && season!=='bare'
    const mat=far?leaves(season==='gold'?'autumn':'sprig'):leaves()
    const buds=plant(part,head[lod],mat,pattern.tips.length)
    pattern.tips.forEach((tr,i)=>{
      const warmth=season==='gold' ? 0xffdea7 : i%3?0xcfe6ef:0xffefc1
      const gain=.61+Math.max(0,tr.elements[13]-3)*.099+.13*cos((i+seed)*1.34)
      buds.setMatrixAt(i,tr)
      buds.setColorAt(i,new T.Color(warmth).multiplyScalar(gain))
    })
  }
}

function fallen(s:Stage,marks:T.Matrix4[]) {
  const g=new Growth()
  const root=new V(.012,.004,.018)
  leaf(g,'vine',root,new V(.147,.013,.057),.093,0xe5b45c,1.18)
  g.sweep([root,new V(-.061,.006,-.016)],[.002,.001],4,0x915934)
  const seed=plant(s.fixed,g.finish('Autumn · fallen plane leaves'),leaves(),marks.length,false)
  marks.forEach((tr,i)=>{
    seed.setMatrixAt(i,tr)
    seed.setColorAt(i,new T.Color([0xe9d78c,0xcf7b42,0xcf9478][i%3]))
  })
}

export function trees(s:Stage,v:Visit) {
  const season:Season=s.late?'bare':v.beat==='practice'||v.beat==='escort'?'gold':'green'
  const grates=[],scatter=[]
  const rng=random(732)
  let seed=3
  for (const k of signs) {
    const z=3.813*k
    const row=k<0 ? [-28.16,-20.66,-12.78,-5.12,5.262,14.155,20.092,25.102]
      : [-28.16,-20.66,-14.28,-6.08,4.881,12.81,18.766,25.12]
    for (const x of row) {
      grates.push(frame(x,0,z))
      avenueTree(s.fixed,x,z,seed++,season,false)
      s.block(x,z,.998,.982)
      if (season==='gold') for (let i=0;i<41;i++) {
        const a=rng()*turn, r=.57+rng()**2*3.11
        scatter.push(frame(x+r*cos(a),.007,z+.51*r*sin(a),rng()*turn))
      }
    }
  }
  build(s.fixed,'Tree guards · wrought baskets and pierced gratings',m=>{
    for (const r of [.316,.369,.431,.48]) m.hoop(iron,[0,.015,0],r,.012,48,6)
    radial(32,a=>{
      const delta=(r:number,y:number):P=>[r*sin(a),y,r*cos(a)]
      m.rod(iron,delta(.315,.016),delta(.471,.016),.009)
      if (Math.round(a/turn*32)%2) return
      m.tube(iron,[delta(.452,.017),delta(.401,.177),delta(.347,.777),delta(.354,.966),
        delta(.397,1.058)],.008,6,9)
      m.bead(brass,delta(.397,1.056),.014)
    })
    for (const [r,y] of [[.414,.127],[.367,.549],[.353,.906]]) {
      m.hoop(tone(iron,.78),[0,y,0],r,.014,42,6)
    }
    m.disc(tone(iron,.49),[0,.007,0],.316,.009)
  },grates)
  if (scatter.length) fallen(s,scatter)
  for (const [x,z] of [[-19.615,14.441],[-8.206,16.335],[-15.94,21.576],[11.621,18.566]]) {
    s.block(x,z,1.243,1.242)
    avenueTree(s.fixed,x,z,seed++,season,true)
  }
}
