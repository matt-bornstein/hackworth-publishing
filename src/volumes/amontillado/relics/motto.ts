import { paint, tone } from '../../../furniture/finishes'
import { pi, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import { samples } from './carving'

export const legend = 'Nemo me impune lacessit.'
const ink = paint('enamel',0x172539)
const vellum = paint('satin',0xffde8c), burnish = paint('satin',0xedb558)

const point = (x: number,y: number,z: number): P=>[
  x, y-523+59*(x/500)**2, 122-32*(x/500)**2+z,
]

/** Hand-cut Roman capitals. Each stroke has its own broad or narrow pen
 * width and bevel. Map each vertex onto the bend of the ribbon so there
 * is no plane of type floating above the scroll at an oblique angle. */
export function motto(m: Workshop) {
  const widths: Record<string,number> = {
    N:84,E:64,M:99,O:86,I:32,P:67,U:78,L:63,A:82,C:78,S:59,T:76,' ':24,'.':15,
  }
  const letters = [...legend.toUpperCase()]
  const advance = (c: string)=>widths[c]+15
  const run = letters.reduce((sum,c)=>sum+advance(c),0)-15, scale = 922/run
  let left = -461
  function stroke(...points: P[]) {
    const path = points.length===2 ? points : samples(points,4*(points.length-1))
    m.patch(ink,4,path.length-1,(u,_v,_i,j)=>{
      const [x,y,w] = path[j], a = path[Math.max(0,j-1)], b = path[Math.min(j+1,path.length-1)]
      const dx = b[0]-a[0], dy = b[1]-a[1], s = (u-.5)*w/Math.hypot(dx,dy)
      const q = left+scale*(x+dy*s), h = (y-dx*s-50)*scale
      return [...point(q,h,u===0 || u===1 ? -.41 : 1.86-.83*Math.abs(u-.5)),1,q,h]
    })
  }
  function serif(x: number, y: number, w = 14) {
    stroke([x-w,y,3.8],[x,y,8.4],[x+w,y,3.8])
  }
  function upright(x: number, w = 12) {
    stroke([x,1,w],[x,99,w])
    serif(x,2)
    serif(x,98)
  }
  for (const ch of letters) {
    switch (ch) {
      case 'N':
        upright(11,6); upright(73,6)
        stroke([12,98,10],[73,2,13])
        break
      case 'M':
        upright(11,6); upright(88,12)
        stroke([13,98,12],[50,4,12])
        stroke([50,4,6],[86,97,6])
        break
      case 'E':
      case 'L':
        upright(10)
        stroke([11,3,7],[60,3,7])
        stroke([57,2,9],[64,21,3])
        if (ch==='E') {
          stroke([11,96,7],[59,96,7]); stroke([57,98,8],[61,80,3])
          stroke([10,52,7],[50,52,7]); stroke([50,41,3],[50,52,8],[50,63,3])
        }
        break
      case 'O':
        stroke(...sequence<P>(21,i=>{
          const a = i*pi*.1
          return [43+36*Math.cos(a),50+48*Math.sin(a),6+7*Math.cos(a)**2]
        }))
        break
      case 'I':
        upright(16)
        break
      case 'P':
        upright(10)
        stroke([11,97,6],[38,96,7],[55,87,11],[60,70,13],[52,53,10],[34,47,7],[13,47,5])
        break
      case 'U':
        stroke([10,98,12],[10,68,12],[10,33,12],[15,14,12],[30,4,9],
          [50,4,7],[63,14,6],[67,35,6],[67,66,6],[67,98,6])
        serif(10,98); serif(67,98)
        break
      case 'A':
        stroke([5,2,6],[41,101,6]); stroke([41,101,11],[75,1,13])
        stroke([20,37,6],[60,37,6])
        serif(8,2,11); serif(72,2)
        break
      case 'C':
        stroke([72,75,4],[62,91,8],[43,98,6],[23,91,8],[10,71,12],[7,47,13],
          [12,25,13],[26,8,10],[47,2,6],[66,9,6],[76,24,5])
        stroke([70,76,4],[69,98,5])
        break
      case 'S':
        stroke([51,76,5],[42,94,8],[26,98,5],[10,91,7],[6,75,10],[14,61,12],
          [41,46,13],[53,32,12],[51,15,9],[37,3,7],[17,5,6],[6,14,9],[3,26,4])
        break
      case 'T':
        upright(38)
        stroke([4,96,8],[72,96,8])
        stroke([6,99,7],[1,80,3]); stroke([70,99,7],[75,80,3])
        break
      case '.': stroke([7,3,8],[7,8,13],[7,13,8])
    }
    left += advance(ch)*scale
  }
}

export function ribbon(m: Workshop) {
  const edge = [[-56,-13],[-61,-11],[-63,-6],[-61,-2],[-57,0],[57,0],[61,-2],
    [63,-6],[61,-11],[56,-13],[-56,-13]]
  m.patch(vellum,114,edge.length-1,(u,_v,_i,j)=>{
    const [y,z] = edge[j], x = 1004*(u-.5)
    return [...point(x,y,z),z===0 ? 1 : .68,x,y]
  })
  for (const s of signs) {
    for (const y of [46,53]) {
      const path = sequence<P>(84,i=>point(1002*(i/83-.5),s*y,.59))
      m.tube(tone(burnish,y===46 ? .44 : 1.04),path,y===46 ? 1 : 2.57,7)
    }
    // The folds turn behind the motto, then open again into split tails.
    const rolls = samples([[502,90,-463],[516,86,-462],[520,77,-468],[513,64,-474],
      [496,58,-483],[483,52,-497],[495,44,-507],[520,41,-516],[550,48,-521],
      [589,61,-517],[646,75,-494]],49)
    for (const side of signs) m.patch(side>0 ? burnish : tone(burnish,.63),rolls.length-1,18,(u,v,i)=>{
      const [x,z,y] = rolls[i]
      const split = 44*Math.max(0,1-Math.abs(2*v-1))*u**7
      const b = x-split, h = y+121*(v-.5), d = z+6*side+8*Math.sin(u*pi*3)
      return [s*b,h,d,.74+.24*v,x,h]
    },false,s*side<0)
    m.patch(burnish,2,16,(u,v)=>{
      const y = -554+v*121
      return [s*(646-44*(1-Math.abs(2*v-1))),y,69+12*u,.72,u*12,y]
    },false,s>0)
  }
}
