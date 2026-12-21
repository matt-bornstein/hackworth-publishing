import * as T from 'three'
import { brass, gilt, paint, tone } from '../../../furniture/finishes'
import { pi, radial, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { box, half, random, surface } from '../../../world/workshop'
import { bronze, build, copper, frame, glass, iron, origin, slate, station, stone, stoneware, stucco } from './atelier'
import { arch } from './joinery'

/** Layer a second string of chimney stacks, slate and roof gardens
 * between the playable houses and the far painting. Distant windows are
 * sill, jambs, lights and cornice, not an array of holes in a sky card. */
function roofs(m:Workshop, night:boolean,seed:number) {
  const rng=random(seed*6029+12), h=8.64+2.9*(seed%3), body=seed%2===0?stone:stoneware
  m.block(tone(body,.604),[0,h/2,-3.073],[7.374,h,6.146])
  for (const k of signs) {
    m.at([0,h-.053,-3.073+3.073*k],[k*.465,0,0],()=>{
      m.block(slate,[0,.03,-1.645*k],[7.433,.146,3.793])
    })
    m.block(stone,[0,h-.161,-3.073+3.073*k],[7.366,.197,.287])
  }
  for (let j=0;j<Math.floor(h/3);j++) {
    const y=1.411+j*3.188
    for (let i=-1;i<=1;i++) {
      const x=i*2.246
      const pane=night&&rng()>.44 ? tone(paint('filament',0xffbe75),.439+.753*rng()) : iron
      m.block(tone(stucco,.66),[x,y,.024],[1.523,2.169,.11])
      m.block(pane,[x,y,.089],[1.263,1.916,.101])
      m.block(glass,[x,y,.143],[1.245,1.909,.011])
      m.block(stone,[x,y,.153],[.051,1.914,.076])
      m.block(stone,[x,y,.148],[1.291,.058,.078])
      m.block(stone,[x,y-.996,.144],[1.715,.139,.311])
    }
    m.block(stone,[0,y+1.434,.023],[7.381,.165,.179])
  }
  for (const k of signs) {
    m.block(stoneware,[3.147*k,h+.725,-2.772],[.89,3.173,.916])
    m.block(stone,[3.147*k,h+2.047,-2.772],[1.055,.21,1.057])
    for (const j of signs) m.turn(stoneware,[3.147*k+.219*j,h+2.284,-2.772],
      [[0,.148],[.52,.115],[.552,.164],[.611,.154]],9)
  }
}

function dome(m:Workshop) {
  // A copper dome, a stone drum pierced between pairs of columns and a
  // tiny lantern. The diminishing columns tell its distance up the road.
  m.block(stone,[0,7.61,0],[19.302,15.34,15.03])
  m.turn(stone,origin,[[14.32,8.41],[14.821,8.631],[15.186,8.113],[16.33,7.938]],48)
  m.disc(tone(stone,.38),[0,19.364,0],6.894,7.317,48)
  radial(24,a=>m.at(origin,[0,a,0],()=>{
    for (const k of signs) {
      m.turn(stone,[.461*k,16.237,7.511],[[0,.404],[.389,.343],[.506,.273],
        [5.839,.248],[6.141,.392],[6.576,.393]],12)
    }
    m.block(stone,[0,22.765,7.307],[1.653,.451,1.265])
  }))
  m.turn(stone,origin,[[22.616,7.69],[22.993,8.196],[23.427,8.251],[23.584,7.539]],60)
  const ribs:[number,number][]=[[23.419,7.51],[24.692,7.508],[26.436,7.114],
    [27.633,6.571],[28.953,5.621],[30.168,4.321],[31.331,2.321],[31.581,1.392]]
  m.turn(copper,origin,ribs,64)
  radial(32,a=>m.at(origin,[0,a,0],()=>m.tube(bronze,ribs.map(([y,r])=>[0,y,r]),.071,6)))
  m.turn(stone,origin,[[31.399,1.621],[31.998,1.799],[32.216,1.249]],18)
  radial(8,a=>m.at(origin,[0,a,0],()=>m.rod(stone,[0,32.161,.988],[0,34.399,.988],.173)))
  m.turn(copper,origin,[[34.332,1.412],[34.816,1.481],[35.183,1.218],[35.996,.411]],24)
  m.bead(gilt,[0,36.172,0],.406,14,9)
  m.rod(brass,[0,36.44,0],[0,38.504,0],.101)
  m.rod(brass,[-.706,37.812,0],[.706,37.812,0],.103)
}

function gasometer(m:Workshop) {
  m.turn(tone(copper,.44),origin,[[0,9.751],[13.941,9.751],[14.883,7.218],[15.661,.411]],36)
  for (let i=0;i<6;i++) m.hoop(iron,[0,3.633*i,0],10.044,.127,48)
  radial(24,a=>m.at(origin,[0,a,0],()=>{
    m.rod(iron,[0,0,10.071],[0,18.51,10.071],.119)
    for (let i=0;i<5;i++) for (const k of signs) {
      m.rod(iron,[0,i*3.633,10.071],[2.601*k,(i+1)*3.633,9.731],.046)
    }
  }))
}

/** The train can leave in either direction. Carry the road over the
 * tracks on a real two-bore bridge, never run the carriages into a wall. */
function viaduct(m:Workshop) {
  for (const k of signs) {
    m.at([1.85*k,0,0],origin,()=>{
      arch(m,3.383,1.655,1.082,5.219,tone(stoneware,.324))
      for (const j of signs) {
        m.block(tone(iron,.371),[1.627*j,3.3,-2.61],[.083,.143,5.219])
      }
    })
    m.block(stoneware,[6.439*k,1.619,-2.609],[5.868,5.691,5.218])
    m.block(stone,[3.841*k,4.733,.104],[.761,9.383,.612])
    m.block(iron,[3.841*k,5.473,-2.612],[.253,4.213,5.694])
  }
  m.block(stoneware,[0,1.616,-2.608],[.391,5.692,5.216])
  m.block(stoneware,[0,5.063,-2.61],[18.721,1.198,5.22])
  for (const y of [4.93,5.786]) m.block(stone,[0,y,-2.616],[19,.262,5.724])
  for (let i=-45;i<=45;i++) m.block(iron,[i*.205,6.467,.084],[.041,1.142,.043])
  m.block(iron,[0,6.977,.084],[18.83,.076,.065])
}

export function prospect(s:Stage,smoke:P[]) {
  const g=station(s.fixed,'Beyond the railway · the next squares')
  const rng=random(4196)
  box(g,surface('drive'),156,.798,145,0,-1.792,0)
  const edges=[[-54.74,-7,0,3],[-27.28,-23,0,8],[-27.28,-39,0,11],
    [7.582,26.516,pi,3],[-25.89,45.611,pi,10],[-54.74,7,pi,3],
    [45.11,-31.756,-half,10],[-45.48,19.915,half,8]]
  const places:T.Matrix4[][]=[[],[],[],[],[],[]]
  for (const [start,edge,yaw,count] of edges) {
    for (let i=0;i<count;i++) {
      const type=Math.floor(places.length*rng())
      const across=Math.abs(yaw)===half
      const x=across?start:start+7.379*i, z=across?edge+7.379*i:edge
      const position=frame(x,-.26-.97*rng(),z,yaw)
      places[type].push(position)
      if (rng()<.121) {
        const tip=new T.Vector3(3.366,11.536+2.9*(type%3),-2.772).applyMatrix4(position)
        smoke.push([tip.x,tip.y,tip.z])
      }
    }
  }
  places.forEach((lot,i)=>build(g,'Slate roofline and the second terrace',m=>roofs(m,s.late,i),lot))
  build(g,'The dome at the far end of the street',dome,[frame(-66,-1.5,2.341,half)])
  build(g,'The iron crowns of the gasworks',gasometer,[frame(51.3,-1.23,-24.83),frame(58.81,-1.321,29.313)])
  build(g,'Viaducts over the approach roads',viaduct,[frame(35.65,0,-29.72),frame(35.65,0,37.473,pi)])
}
