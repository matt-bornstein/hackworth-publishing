import type { Actor } from '../../cast'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau } from '../../furniture/workshop'
import { boater } from '../boroughs/belongings'
import { black, brass, Detail } from '../boroughs/detail'
import { rivet } from '../boroughs/relief'
import type { Stage } from '../stage'
import { disposeScenery, group, PI } from '../workshop'

const { sin, cos } = Math
type Hat = 'uniform' | 'cloth' | 'cloche' | 'straw'

/** Fit the brim above the eye joint, not to the actor's standing height.
 * These are separate hats on the shared guest rigs; the face, hair and
 * skinned garment buffers can still be swapped at close range. */
export function hat(s: Stage, cut: Hat, tint: number) {
  return ({ root }: Actor) => {
    const crown = group(root.getObjectByName('head')!, 0, .096, -.019)
    const m = new Detail(), felt = paint('batiste',tint)
    if (cut === 'straw') {
      boater(m,tint)
    } else if (cut === 'cloche') {
      m.turn(felt,[0,0,0],[[-.036,.144],[-.021,.139],[.009,.122],[.061,.114],
        [.088,.098],[.106,.074],[.116,.032],[.118,0]],40,1.095)
      const ribbon = paint('damask',0x57262b)
      m.turn(ribbon,[0,0,0],[[.005,.125],[.038,.121]],40,1.095,false)
      for (const side of signs) {
        m.tube(brass,sequence(43,i=>{
          const r = .123-.002*side
          return [r*sin(i*tau/42),.022+.015*side,r*1.095*cos(i*tau/42)]
        }),.002,5)
        m.at([.119,.025,.038+side*.034],[side*.34,-.24,0],()=>{
          m.block(ribbon,[0,0,0],[.018,.047,.067],.008)
        })
      }
      m.bead(brass,[.131,.021,.036],.013,14,6)
    } else {
      const porter = cut==='uniform'
      m.turn(tone(felt,.68),[0,0,0],[[0,.114],[.049,.117]],36,1.112,false)
      // Pinched seams run to a cloth-covered button; the peak under the
      // front has two faces and a rolled leather edge.
      m.patch(felt,64,11,(u,v)=>{
        const a=tau*u, r=(.116+.028*sin(PI*v))*(1-v**3.7)*(1-.009*cos(8*a))
        return [sin(a)*r,.038+(porter ? .083 : .064)*sin(v*PI*.75),1.116*cos(a)*r,
          .94-.089*cos(8*a)**9,u,v]
      },true)
      m.bead(felt,[0,porter ? .102 : .087,0],[.017,.008,.017])
      const leather = porter ? paint('lacquer',0x221b19) : tone(felt,.71)
      for (const d of signs) m.patch(leather,28,4,(u,v)=>{
        const a=(u-.5)*2.61
        return [.116*sin(a),.017-.02*v-.021*sin(a)**2+.002*d,
          (.122+.064*v)*cos(a),.81+.21*v,u,v]
      },false,d>0)
      m.tube(black,sequence(29,i=>{
        const a=(i/28-.5)*2.61
        return [.116*sin(a),-.003-.021*sin(a)**2,.186*cos(a)]
      }),.003)
      if (porter) {
        m.tube(brass,sequence(29,i=>{
          const a=(i/28-.5)*PI
          return [.119*sin(a),.026+.009*sin(a)**2,.133*cos(a)]
        }),.005,9,0,false,.043)
        for (const k of signs) m.bead(brass,[.119*k,.034,0],.009)
        m.block(brass,[0,.061,.143],[.069,.026,.012],.005)
        for (const k of signs) rivet(m,black,[.026*k,.061,.149],.004,8)
      }
    }
    m.mount(crown,`${cut} hat`)
    s.cleanup.push(()=>disposeScenery(crown))
  }
}
