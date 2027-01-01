import { Color, Vector3, type Matrix4 } from 'three'
import { sequence } from '../../../furniture/workshop'
import { Growth, leaves, levels, plant, pose, radial, spiral, turn } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { ash, frame, granite, impressions, oak, origin } from '../wood/ink'

const { sin, cos, PI } = Math

// Low volunteers along the walks: little clovers with the chevrons on
// their leaves, stray lawn daisies and loose spikes of violet self-heal.
function tuft(kind:number, tier:number) {
  const g = new Growth(p=>.027*p.y), rand=random(131+kind)
  for (let i=0; i<13; i++) {
    const a = spiral*i, r=.047+rand()*.135
    const tip=radial(a,r,.064+rand()*.13)
    if (i%3!==0) {
      const colour=i%2 ? 0x89a04f : 0x627c43
      g.blade(radial(a,.019),tip,.018,.061,colour,tier?2:5,2)
    } else if (kind===0) {
      g.sweep([new Vector3(),tip],[.0027,.0017],4,0x96a450)
      for (let j=0;j<3;j++) {
        const axis=a+j*turn/3
        if (tier) g.blade(tip,radial(axis,.071,.012),.04,.013,0x728e49,2)
        else {
          leaf(g,'box',tip,radial(axis,.076,.011),.042,0x749254,axis)
          const line=tip.clone().add(radial(axis,.048,.026))
          g.sweep([line.clone().add(radial(axis+1.94,.026,-.012)),line,line.clone().add(radial(axis-1.94,.026,-.012))],
            [.001,.003,.001],4,0xe1dd8e)
        }
      }
    } else {
      const high=kind===2
      tip.y+=high ? .127 : .053
      g.sweep([new Vector3(),radial(a,r*.87,tip.y*.41),tip],[.003,.0023,.0019],5,0x779745)
      for (let j=0;j<(high ? 14 : 10);j++) {
        const az=high?j*spiral:a+turn*j/10
        const colour=high?(j%3 ? 0x9875b7:0xc1a1ee):0xfffeed
        const centre=tip.clone().setY(tip.y+(high ? .007*j : 0))
        g.blade(centre,radial(az,high ? .024 : .04,.006+.007*cos(j)),high ? .012 : .014,.009,colour,tier?1:3,1)
        if (!tier && !high) {
          const stamen=tip.clone().add(radial(az,.009,.015))
          g.sweep([tip,stamen],[.003,.004],4,0xe9b642)
        }
      }
    }
  }
  return g.finish(['White chevron clover','Lawn daisies','Self-heal'][kind])
}

const clumps = sequence(3,i=>[tuft(i,0),tuft(i,1)])

export function verge(s:Stage) {
  const rand=random(7471)
  const patches = [
    [-1.91,-15.61,1.07,.98],[1.98,-15.34,1.46,.8],[-3.79,-17.37,1.09,2.63],
    [-4.56,-10.07,1.13,1.34],[-8.961,-9.648,1.41,.653],[-7.72,-10.913,1.053,.478],
    [-10.95,-7.51,.578,.91],[-11.462,-4.96,1.37,.43],[-13.426,-5.061,2.154,.447],
    [-6.122,-3.157,3.437,.385],[-3.97,-1.42,.641,2.347],[-8.245,2.73,.41,1.28],
    [-14.471,3.23,1.161,.72],[-10.44,3.712,.43,.74],[-15.26,1.66,.901,2.87],
    [-1.793,10.124,1.281,1.47],[-1.923,13.63,.91,.836],[17.412,11.999,2.162,.707],
    [17.144,8.187,1.4,.827],[8.267,1.943,.83,.472],[14.147,2.612,1.011,1.551],
    [11.511,-3.687,4.155,.699],[8.153,-3.453,.728,.666],[16.791,-.591,1.492,3.611],
    [1.937,2.452,.643,.604],[3.83,-2.73,.434,4.013],[.936,-7.394,.422,3.895],
    [-.895,-9.132,.627,3.249],[-3.558,-6.765,1.025,.533],[-5.336,-5.956,.926,.677],
  ]
  const stones:Matrix4[]=[], litter:Matrix4[]=[]
  for (const [a,b,w,d] of patches) {
    const sizes: Matrix4[][]=[[],[],[]]
    for (let i=0; i<26; i++) {
      const r=Math.sqrt(rand())*.61, scale=.53+rand()*.54, angle=spiral*i
      const x=cos(angle)*r*w, z=sin(angle)*r*d
      sizes[i%4===0 ? 2 : i%3===0 ? 1 : 0].push(pose(new Vector3(x,-.007,z),rand()*turn,.08*rand(),scale))
    }
    const tiers=levels(s.fixed,a,b,6.67,15.92)
    for (const [kind,transforms] of sizes.entries()) {
      for (const tier of [0,1]) {
        const group=plant(tiers[tier],clumps[kind][tier],leaves(),transforms.length,tier===0)
        transforms.forEach((matrix,i)=>{
          group.setMatrixAt(i,matrix)
          group.setColorAt(i,new Color(0xfff6e7).multiplyScalar(.749+.379*rand()))
        })
      }
    }
    for (let i=0;i<49;i++) {
      const x=a+(.5-rand())*(w+1.17), z=b+(.5-rand())*(d+1.2)
      const radius = .073*rand()**3+.014
      stones.push(frame([x,.003,z],rand()*turn,[radius,.37*radius,radius*.63]))
      if (i%3===0) litter.push(frame([x+.087,.012,z-.023],i*spiral,.65+.7*rand()))
    }
  }
  impressions(s.fixed,'Loosened course of pebbles',m=>m.bead(granite,origin,[1,.77,1],9,5),stones)
  impressions(s.fixed,'Splinters and curls of straw',m=>{
    for(let i=0;i<3;i++){
      m.patch(i%2?oak:ash,7,1,(u,v)=>[u*.087,.002*sin(PI*u)+.008*(1-u)**3,v*.004+i*.037*u])
    }
  },litter)
}
