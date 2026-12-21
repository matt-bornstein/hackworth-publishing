import * as T from 'three'
import { letters } from '../../vehicles/lettering'
import { metal, Workshop } from '../../vehicles/workshop'
import type { Stage } from '../stage'
import { pillar } from '../architecture'
import { clipped, oak, planter, site } from '../coast/plan'
import { buff, iron, limestone } from '../estates/finishes'
import { both, Mason, oval, rect } from '../estates/mason'
import { flower, frieze } from '../estates/ornament'
import { flowerBed, flowers, grasses } from '../garden'
import { contact, group, half, material, mesh, random, texture } from '../workshop'
import { chapelMasonry } from './chapel'
import { dressed, litter, path } from './landscape'
import { bench } from './sculpture'
import { gates } from './terraces'

const pale = 0xc4c2ad
const grey = 0x696e69

function cross(g: T.Group, x: number, y: number, z: number, size: number) {
  const memorial = group(g,x,y,z)
  memorial.scale.setScalar(size)
  const mason=new Mason(false)
  for(const k of both) {
    const m=mason.at(0,0,0,k>0 ? 0 : Math.PI)
    m.block(limestone,0,.298,.026,.106,.647,.064,.008)
    m.block(limestone,0,.42,.024,.459,.104,.061,.008)
    m.rim(buff,oval(.144,.144,48).map(([a,b])=>[a,.421+b]),[
      [-.027,-.003],[-.027,.012],[-.02,.024],[0,.029],[.022,.024],[.029,.015],[.029,-.003],
    ])
    flower(m,limestone,0,.42,.057,.076,10)
    m.rim(buff,rect(.046,.275,0,.177),[[0,.056],[.003,.066],[.008,.066],[.011,.054]])
  }
  mason.assemble(memorial)
}

function chapel(s: Stage) {
  const g = group(s.fixed,4.847,0,-15.12,-.446)
  chapelMasonry(g)
  for(const d of both) pillar(g,d*2.332,.188,4.841,.193)
  cross(g,0,7.793,-.212,1.82)
  const {solid,steps} = site(s,4.847,-15.12,-.446)
  solid(0,-3.26,5.981,7.02)
  for(const k of both) solid(k*2.332,.188,.571,.571)
  steps(4.86,1.527)
}

function headstone(parent: T.Group, index: number) {
  const face = material('Weathered memorial stone', () => new T.MeshStandardMaterial({
    color:0xc9c8b1, roughness:.884, map:texture('plaster'), normalMap:texture('plaster-n',true),
  }))
  dressed(parent,grey,.775,.128,.479,0,.068,0,.024)
  dressed(parent,pale,.67,.094,.367,0,.155,0,.012)
  const m=new Mason(false).closeUp()
  const obelisk=index%4===0
  if(obelisk) {
    dressed(parent,grey,.47,.531,.32,0,.374,0)
    dressed(parent,pale,.543,.097,.425,0,.677,0)
    const shaft=m.at(0,.726,0,Math.PI*.25)
    shaft.turn(buff,0,0,0,[[.304,0],[.305,.059],[.284,.081],[.263,.087],[.26,.127],[.234,.14],
      [.151,.846],[.164,.872],[.165,.894],[.139,.911],[0,1.146]],4)
    for(let j=0;j<4;j++) {
      const face=m.at(0,1.266,0,j*half,0,-.089)
      face.rim(limestone,rect(.143,.602),[[0,.121],[.004,.152],[.016,.158],[.031,.14],[.034,.1]])
      flower(face,limestone,0,.183,.146,.064)
    }
  } else {
    const slab = new T.Shape()
    slab.moveTo(-.271,0)
    slab.lineTo(.271,0)
    slab.lineTo(.271,.635)
    slab.bezierCurveTo(.153,.671,.223,.821,0,.834)
    slab.bezierCurveTo(-.223,.821,-.153,.671,-.271,.635)
    slab.closePath()
    mesh(parent,new T.ExtrudeGeometry(slab,{
      depth:.154,bevelThickness:.016,bevelSize:.014,bevelSegments:3,curveSegments:13,
    }),face,0,.19,-.082)
    if(index%3===0) cross(parent,0,.959,0,.745)
    else cross(parent,0,.743,.092,.313)
  }
  const cut = obelisk ? .16 : .088
  const width = obelisk ? .373 : .414
  const panel = m.at(0,obelisk ? .42 : .501,cut)
  panel.block(buff,0,0,0,width,.271,.029,.006)
  panel.rim(iron,rect(width-.041,.229),[[0,.014],[.003,.02],[.008,.02],[.012,.013]])
  frieze(panel,0,-.069,.016,.213,.041,index%4)
  m.assemble(parent)
  const inscription = new Workshop(), bronze = metal(0x474438)
  const y=obelisk ? .42 : .501
  letters(inscription,bronze,['IN PACE','AT PEACE','IN PEACE'][index%3],[0,y+.066,cut+.017],.039)
  letters(inscription,bronze,`${1841+index*4} - ${1899+index*2}`,[0,y,cut+.017],.025)
  parent.add(inscription.build('Raised bronze lettering'))
  contact(parent,0,.006,0,1.338,.859)
}

export function churchyard(s: Stage) {
  const g=s.fixed
  const rng=random(5933)
  const stones=Array.from({length:10},(_,i) => {
    const stone = new T.Group()
    headstone(stone,i)
    return stone
  })
  for(let i=-4;i<=4;i++) for (let j=-2; j<3;j++) {
    if (Math.abs(i)<2 && j>=0) continue
    const x=i*2.9+rng()*.661,z=j*4-1+rng()*.395
    const grave = group(g,x,0,z,(rng()-.5)*.318)
    const stone = stones[Math.floor(rng()*stones.length)].clone()
    stone.scale.set(.84+rng()*.353,.786+rng()*.64,1)
    grave.add(stone)
    if (rng()<.147) flowers(grave,-.23,.03,.302,0xd2d3bb,false).scale.setScalar(.838)
    s.block(x,z,.94,.56)
  }
  for(const k of [-1,1]) {
    clipped(s,k*13.228,-9.46,10.26,1.533,half)
    clipped(s,k*13.228,4.339,10.785,1.533,half)
    flowerBed(g,k*6.824,-11.419,4.91,1.21,0,'wild')
    for (const [x,z] of [[7.14,-6.97],[10.32,-.89],[7.28,4.81]]) oak(s,k*x,z,8.369+rng()*3.71,true)
    grasses(g,k*7.545,-3.881,7.43,1.353,.231)
    bench(s,k*4.539,6.83,-k*2.61)
    planter(s,k*2.219,9.16)
  }
  gates(s,0,10.16,0,3.33,14.17)
  path(s,[[0,11.31],[0,7.153],[-1.897,4.113],[-2.713,.642],[-2.316,-2.16]],1.409,'drive',false)
  litter(g,-1.021,2.42,6.48,6.52,163,true)
  chapel(s)
}
