import { brass, tone } from '../../../furniture/finishes'
import { pi, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group } from '../../../world/workshop'
import { flightMarks } from './marks'
import { canvas, dye, frame, hemp, iron, make, oak, plank } from './studio'

const { sin,cos } = Math

/** A clinker boat drawn about a keel. The stove-in bay is cut through
 * three successive planks, between frames, not painted on the side. */
function dinghy(m: Workshop, broken: boolean) {
  const outside = (s: number, u: number, h: number, lip=0): P=>{
    const t = 2*u-1, r = .047+.693*(1-t*t)**.78
    return [t*(1.961+.25*h),-.786+.793*h+.193*t**4,s*(r*(.11+1.472*h-.579*h*h)+lip)]
  }
  for (const k of signs) {
    for (let i=0;i<8;i++) {
      const breach = broken && i>2 && i<7 && k<0
      const lining = i===6?dye(plank,0x52a6ae):i===7?dye(oak,0xa3492a):tone(plank,.86+.23*sin(i*4))
      const ripple = (v: number)=>.011*sin(19.7*v+i)+.014*cos(12.33*v+i)
      for (const [a,b] of breach?[[0,.39-.019*cos(4*i)],[.616+.024*sin(7*i),1]]:[[0,1]]) {
        const along = (u: number,v: number)=>a+(b-a)*u+(breach?(b===1?1-u:u)*ripple(v):0)
        for (const inner of [false,true]) {
          m.patch(inner?tone(lining,.51):lining,28,breach?8:2,(u,v)=>{
            const t = along(u,v), h = (i+v)/8
            return [...outside(k,t,h,inner?-.027:.013*(1-v)),.77+.23*v,4.21*t,h]
          },false,inner?k>0:k<0)
        }
        m.tube(tone(plank,.61),sequence(31,j=>outside(k,along(j/30,0),i/8,.009)),.006,6)
        if (breach) {
          m.patch(oak,1,11,(u,v)=>outside(k,along(b===1?0:1,v),(i+v)/8,.012-.04*u),false,b===1)
        }
      }
    }
    m.tube(oak,sequence(53,i=>outside(k,i/52,1)),.039,9)
    for (let j=1;j<12;j++) {
      const u = j/12
      if (broken && j>=5 && j<=7 && k<0) continue
      m.tube(tone(oak,.64),sequence(14,i=>outside(k,u,i/13,-.039)),.039,7)
      for (let i=0;i<8;i++) m.bead(iron,outside(k,u,(i+.18)/8,.015),.01,7)
    }
    m.patch(oak,1,8,(u,v)=>outside(2*u-1,k<0?0:1,v),false,k>0)
  }
  m.patch(dye(oak,0xb6875d),33,1,(u,v)=>outside(2*v-1,u,0))
  m.tube(oak,sequence(48,i=>outside(0,i/47,-.036)),.071,9)
}

export function inverted(s: Stage) {
  const [x,y,z] = flightMarks.boat
  make(s.fixed,'A home inverted · three planks stove in',m=>dinghy(m,true),[frame(x,y,z,1.29,pi)])
}

function cutter(m: Workshop) {
  dinghy(m,false)
  m.rod(oak,[.21,-.527,0],[.21,3.676,0],.046,.022,10)
  m.rod(oak,[2.077,.089,0],[2.952,.429,0],.041,.023)
  m.rod(oak,[.228,2.459,0],[-1.748,3.278,0],.028)
  m.rod(oak,[.156,.33,0],[-1.984,.229,0],.034)
  for (const k of signs) m.rod(hemp,[.21,3.279,0],[.12,0,k*.69],.008)
  m.rod(hemp,[.21,3.487,0],[2.948,.445,0],.01)
  m.rod(hemp,[.211,3.466,0],[-1.731,3.266,0],.009)
  for (let j=0;j<5;j++) {
    const cloth = j===3?dye(canvas,0xc24931):canvas
    m.patch(cloth,7,16,(u,v)=>{
      const h = (j+u)/5
      return [.153-h*(2.132-.261*v),.336-.092*h+v*(2.097+.921*h),-.319*sin(pi*h)*sin(pi*v),1,h*2.1,v*2.61]
    })
  }
  // The luff runs on the forestay. Bring *both* edges to one head cringle:
  // carrying the foot's rise through the last row left two collinear
  // tangents and a zero normal at the peak.
  m.patch(canvas,18,20,(u,v)=>[
    .282+u*(1-v)*2.65, 3.407*v+(.343+.12*u)*(1-v), .145*sin(pi*u)*(1-v),
  ])
  m.hoop(brass,[.282,3.407,0],.025,.005,20,6)
  m.hoop(brass,[2.932,.463,0],.025,.005,20,6)
  m.hoop(brass,[.21,3.157,0],.042,.011)
}

export function offing(s: Stage) {
  const level = flightMarks.sea
  for (const [x,z,r,yaw] of [[-25,-49,2.08,.46],[52,-83,3.41,-.6],[-54,32,1.64,2.72]]) {
    const g = group(s.live,x,level+.24*r,z,yaw)
    g.name = 'A cutter hove to in the offing'
    g.scale.setScalar(r)
    make(g,'Reefed mainsail and jib',cutter)
    s.script!.details.push(t=>{
      g.rotation.x = .115+.064*sin(t*1.31+x)
      g.rotation.z = .042*cos(x+.96*t)
      g.position.y = level+r*.246+.125*sin(.96*t-x*.421)
    })
  }
}
