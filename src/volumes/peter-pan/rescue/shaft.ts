import {
  DataTexture, Float32BufferAttribute, InstancedMesh, LinearFilter, Mesh, MeshStandardMaterial, SkinnedMesh,
} from 'three'
import { clamp, vec, type Performer } from '../direction'

const width=128,height=160

/** What the room below sees of the last half of XIII:18. The light
 * going down the hollow trunk carries the shadow of the man getting
 * dressed above. Lay that light on the actual adze marks: the original
 * material, scans, colour, relief and normal map remain in the beam.
 * No second actor, transparent screen or camera following him out. */
export function shaftLight(h:Performer) {
  const pixels=new Uint8Array(width*height*4)
  const lamp=new DataTexture(pixels,width,height)
  lamp.name='A shadow down Slightly’s tree'
  lamp.channel=1
  lamp.magFilter=lamp.minFilter=LinearFilter
  lamp.needsUpdate=true
  h.s.fixed.traverse(o=>{
    if(!(o instanceof InstancedMesh) || o.name!=='Hollow tree · whittled') return
    const g=o.geometry, p=g.attributes.position
    const map=new Float32BufferAttribute(new Float32Array(2*p.count),2)
    let lit=0
    for(let i=0;i<p.count;i++) {
      if(p.getZ(i)>-.5) continue
      map.setXY(i,.5+p.getX(i)/.939,(p.getY(i)-1.013)/1.129)
      lit++
    }
    if(lit && o.material instanceof MeshStandardMaterial) {
      g.setAttribute('uv1',map)
      const wood=o.material=o.material.clone()
      wood.lightMap=lamp
      wood.lightMapIntensity=1.87
    }
  })

  // Silhouettes per joint, projected in the same frame as the cut
  // wood. Use the current bone matrices even when the man is too high
  // to be visible. No last-frame costume morphs on a reverse seek.
  const spans=new Int16Array(2*height*64)
  const dark=new Uint8Array(width*height)
  const v=vec(0,0,0)
  const receivers=/^(Face|Fabric|Hair|Trim|Storm mantle|Superfine black beaver|Drawn iron and fluted ferrule)$/
  function project() {
    spans.fill(0)
    dark.fill(0)
    h.pivot.updateMatrixWorld(true)
    h.root.traverseVisible(o=>{
      if(!(o instanceof Mesh) || !receivers.test(o.name)) return
      const {position,skinIndex}=o.geometry.attributes
      const step=1+Math.floor(position.count/2700)
      for(let i=0;i<position.count;i+=step) {
        v.fromBufferAttribute(position,i)
        if(o instanceof SkinnedMesh) o.applyBoneTransform(i,v)
        v.applyMatrix4(o.matrixWorld)
        const x=Math.round(width*(.5+.56*(v.x-4.81)+.183*(v.z+.306)))
        const y=Math.round(height*(v.y-6.44)*.467)
        const id=skinIndex?skinIndex.getX(i):o.name==='Superfine black beaver'?55:56
        for(let row=Math.max(y-1,0);row<=Math.min(y+1,height-1);row++) {
          const j=(id*height+row)*2
          if(!spans[j+1] || x<spans[j]) spans[j]=x
          if(x+1>spans[j+1]) spans[j+1]=x+1
        }
      }
    })
    for(let j=0;j<spans.length;j+=2) {
      const from=Math.max(0,spans[j]),to=Math.min(width,spans[j+1])
      if(from>=to) continue
      const row=j/2%height*width
      dark.fill(1,row+from,row+to)
    }
  }

  let lit=false
  return (amount:number)=>{
    if(amount===0 && !lit) return
    lit=amount>0
    pixels.fill(0)
    if(lit) {
      project()
      for(let y=1;y<height-1;y++) for(let x=1;x<width-1;x++) {
        const p=x+y*width
        const shade=(4*dark[p]+dark[p+1]+dark[p-1]+dark[p-width]+dark[p+width])/8
        const distance=Math.hypot((x/width-.5)*2,(y/height-.56)*2.29)
        const light=amount*clamp(3.8*(1-distance))*(1-shade)
        pixels[4*p]=82*light
        pixels[4*p+1]=152*light
        pixels[4*p+2]=255*light
        pixels[4*p+3]=255
      }
    }
    lamp.needsUpdate=true
  }
}
