import type { SkinnedMesh } from 'three'
import { Arm, Joint } from '../../cast/rig'
import { paint } from '../../furniture/finishes'
import { actor, navy } from '../acting'
import { score } from '../gatsby/score'
import { black, brass, Detail, nickel, trim } from '../boroughs/detail'
import type { Stage } from '../stage'
import { disposeScenery, group, half } from '../workshop'
import { hat } from './millinery'

/** During the spelling-out of the name the officer looks down, writes a
 * few strokes, holds the pencil off the page and looks up to ask again. */
export function takeStatement(s:Stage) {
  const r=score(s)
  actor(s,'guest',4.157,-3.282,[2.902,-2.537],'listen',{
    name:'The policeman with a notebook', color:navy,
    fit:person=>{
      hat(s,'uniform',0x19243a)(person)
      const face=person.root.getObjectByName('Face') as SkinnedMesh
      const bones=Object.fromEntries(face.skeleton.bones.map(b=>[b.name,b]))
      const hips=new Joint(bones.hips),waist=new Joint(bones.waist,hips),chest=new Joint(bones.chest,waist)
      const left=new Arm(bones,chest,1),right=new Arm(bones,chest,-1)
      const pad=group(left.socket,-.106,.033,0), pencil=group(right.socket)
      const m=new Detail()
      pad.rotation.x=-.206
      m.block(paint('lacquer',0x45241c),[0,0,0],[.207,.018,.236],.007)
      for(let j=0;j<8;j++) m.block(j%2 ? trim : paint('satin',0xffebc9),
        [0,.011+.002*j,.002*j-.012],[.192,.002,.214],.001)
      for(let j=-3;j<=3;j++) m.at([.026*j,.013,.108],[0,0,half],()=>m.hoop(brass,[0,0,0],.018,.002,16))
      for(let j=0;j<9;j++) {
        const z=.082-.019*j
        m.block(paint('satin',0x98a49e),[0,.026,z],[.173,.001,.001])
        if(j>4) continue
        for(let i=-4;i<=4;i++) m.block(black,[i*.017,.027,z+.006],[.008+.005*Math.sin(j+i),.001,.002])
      }
      m.mount(pad,'notebook with ruled leaves')
      m.rod(paint('veneer',0xebc264),[-.086,.099,-.032],[.057,-.069,.024],.0055,.0055,6)
      m.rod(trim,[.057,-.069,.024],[.064,-.079,.027],.0055,.001)
      m.rod(black,[.064,-.079,.027],[.066,-.081,.028],.001)
      m.rod(nickel,[-.073,.084,-.027],[-.084,.097,-.031],.006)
      m.mount(pencil,'recording pencil')
      s.cleanup.push(()=>{disposeScenery(pad);disposeScenery(pencil)})
      r.details.push((t,p)=>{
        const u=r.progress(p,4939,4949.264)+r.progress(p,4982,4985)+r.progress(p,5028,5030)
        const writing=Number(p>=4918.248&&p<4949.264||p>=4982&&p<4985||p>=5028&&p<5030)
        // Let the existing facial performance and shifting stance run;
        // retarget only the two hands to the moving grip points.
        for(const joint of [hips,waist,chest]) {
          joint.locate()
          joint.rotation.copy(joint.bone.quaternion)
          if(joint.parent) joint.rotation.premultiply(joint.parent.rotation)
        }
        for(const arm of [left,right]) {
          arm.collar.turn(.021,-arm.side*.143,.033*arm.side)
          arm.upper.locate()
          arm.pole.set(.872*arm.side,-.846,-.359)
        }
        const y=1.192+.041*writing+.004*Math.sin(1.26*t)
        left.target.set(.153,y,.396)
        left.forward.set(-.61,.012,.79)
        left.palm.set(-.552,.699,-.238)
        left.solve(false,.71,.39)
        const run=u%1,dz=-.027-.017*Math.floor(u)+.004*Math.sin(t*27)
        right.target.set(-.084+.107*run-.098*(1-writing),y+.141+.204*dz+.093*(1-writing),.368+dz)
        right.forward.set(.744,-.338,.612)
        right.palm.set(.492,-.714,-.223)
        right.solve(false,.961,.673)
        bones.head.rotateX(.337*writing)
      })
    },
  })
}
