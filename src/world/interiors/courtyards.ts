import * as T from 'three'
import { brass, iron, lamp, matte, plates, trim, Detail } from '../boroughs/detail'
import { smoke } from '../boroughs/industrial'
import { cistern } from '../boroughs/skyline'
import { both } from '../estates/mason'
import type { Stage } from '../stage'
import { group, material, mesh, random, spark, surface, texture } from '../workshop'

const rail = iron(0x403933)

// Suspended sheets move in a different plane to the voile beside the
// observer. Keep the centre of the opening clear of laundry and wires.
function washing(s: Stage, yard: Detail) {
  const frame = group(s.live,0,.93,-17.51)
  const height = (x:number) => 1.74 + .017*x*x
  const colors = [0xffefdc,0x95aec0,0xe1b0a1,0xc9c8ac]
  yard.tube(rail,Array.from({length:11},(_,i)=>[i-5,1.42+height(i-5),-17.51]),.019,6)
  for (const k of both) {
    const y=1.42+height(5)
    yard.rod(rail,[k*5,y,-17.51],[k*5,y,k<0 ? -23.54 : -19.74],.054)
    yard.rod(rail,[k*5,y,-17.51],[k*5,1.17,-19.96],.032)
    for (let i=0;i<4;i++) {
      const x=k*(1.39+i*.894)
      const fabric=material('linen'+i,()=>new T.MeshStandardMaterial({
        color:colors[i], side:T.DoubleSide, roughness:.93, bumpMap:texture('room-voile'), bumpScale:.004,
      }))
      const geo=new T.PlaneGeometry(.864,1.27,15,10)
      mesh(frame,geo,fabric,x,.49,0)
      const p=geo.attributes.position, uv=geo.attributes.uv
      const drop=[1.31,.766,.566,1.072][i]
      s.ticks.push(time=>{
        for(let j=0;j<p.count;j++) {
          const u=uv.getX(j)-.5, v=1-uv.getY(j)
          const ripple=Math.sin(1.07*time+x+v*1.63)
          p.setXYZ(j,u*.831 + ripple*.098*v, height(x+u*.831)-v*drop+.054*ripple*v,
            .049*Math.sin(16*u+x+v)+v*(.28+.24*ripple))
        }
        p.needsUpdate=true
        geo.computeVertexNormals()
      })
    }
  }
}

export function courtyards(s: Stage) {
  const g=s.fixed
  const block=new Detail()
  const rng=random(1228)
  if (s.id==='apartment' || s.id==='mckee') washing(s,block)
  for(const k of both) {
    const u=k*5.223, z=k===1 ? -33.13 : -37.04
    const brick=surface(k===1?'brick':'stone')
    const base=new T.BoxGeometry(9.37,7.64,6.32)
    const uv=base.attributes.uv
    for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*4,uv.getY(i)*3.8)
    mesh(g,base,brick,u,-3.413,z)
    block.at([u,.41,z],[0,0,0],()=>{
      block.block(trim,[0,.137,0],[9.784,.292,6.711])
      for(let i=-2;i<=2;i++) {
        const x=i*1.743
        block.block(s.late && i%2 ? lamp : matte(0x3e4649),[x,-1.741,3.216],[1.172,1.97,.044])
        for (const d of both) {
          block.block(trim,[x+d*.625,-1.739,3.26],[.105,2.14,.159])
          block.block(trim,[x,-1.719+d*.973,3.26],[1.377,.126,.282])
        }
        block.block(rail,[x,-1.613,3.271],[1.18,.061,.092])
      }
      block.block(rail,[0,.918,2.981],[9.335,.079,.066])
      for(let i=-16;i<=16;i++) block.block(rail,[i*.286,.56,2.981],[.058,.751,.06])
      if(k<0) {
        cistern(block,[-1.87,.23,-1.76],.73)
        block.block(rail,[1.58,1.966,0],[3.621,2.822,.269])
        block.print(s.id==='office'?plates.follies:plates.hour,[1.58,1.966,.154],3.37,2.567)
      } else {
        for(let j=-2;j<=2;j++) {
          const x=j*1.223
          block.turn(matte(0x95583b),[x,.271,1.49],[[0,.24],[.545,.38],[.64,.416]],15)
          block.bead(matte(0x34502c),[x,1.18,1.49],[.375,.653+rng()*.37,.371],11,6)
        }
        for(const x of [-3.63,3.63]) {
          block.rod(brass,[x,.27,2.484],[x,2.112,2.484],.056)
          block.bead(s.late ? lamp : trim,[x,2.177,2.484],.181)
          if (s.late) spark(g,u+x,2.587,z+2.484,0xffc775,1.3,.478)
        }
      }
    })
  }
  const stacks: [number, number, number][] = [[4.825,5.18,-33.1],[-5.612,5.918,-36.248]]
  for (const [x,y,z] of stacks) {
    block.block(matte(0x804434),[x,y*.5,z],[.89,y,1.42])
    block.block(rail,[x,y-.12,z],[1.13,.26,1.58])
  }
  block.mount(g,'Courtyard roofs and fire balconies')
  smoke(s,stacks)
}
