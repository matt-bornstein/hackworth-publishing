import {
  O, brass, cherry, china, cocoa, cos, ebony, ginger, ink, ivory, jade, marigold, pi, radial, signs,
  sin, tone, type P, type Paint, type Workshop,
} from './clockwork'
import { eye, frond, specs } from './notions'

/** Soft button nose, folded ears, saddle marking and whisker follicles. */
export function pup(m: Workshop,p: P,r: number,coat = ginger, ears = cocoa) {
  m.at(p,O,() => {
    m.bead(coat,O,[r,.967*r,.918*r],32,16)
    m.bead(ivory,[0,.19*r,.822*r],[.214*r,.418*r,.111*r],18,9)
    for(const k of signs) {
      m.at([k*.876*r,.213*r,-.102*r],[.15,0,.244*k],() => {
        m.bead(ears,[.051*r*k,-.134*r,0],[.36*r,.703*r,.363*r],22,11)
        m.bead(tone(ears,1.4),[.106*r*k,-.167*r,.224*r],[.234*r,.516*r,.159*r],18,8)
      })
      m.bead(ears,[k*.406*r,.196*r,.751*r],[.322*r,.337*r,.166*r],18,8)
      eye(m,[k*.383*r,.196*r,.878*r],r*.189,ink,-.121*k)
      m.at([k*.479*r,.496*r,.709*r],[0,0,-k*.26],()=>m.bead(coat,O,[.217*r,.077*r,.097*r],14,6))
      m.bead(ivory,[k*.197*r,-.285*r,.896*r],[.364*r,.282*r,.357*r],22,10)
      for(let i=0;i<3;i++) {
        m.bead(cocoa,[k*(.299+.086*cos(i*2.1))*r,(-.31+.084*sin(i*2.1))*r,1.221*r],.026*r)
      }
    }
    m.bead(ebony,[0,-.106*r,1.169*r],[.213*r,.154*r,.143*r],20,9)
    m.bead(china,[-.067*r,-.033*r,1.29*r],[.056*r,.024*r,.027*r])
  })
}

/** A plump carved songbird. Feet rest on y=0, the crown is at 3.18r. */
export function bird(m: Workshop,p: P,r: number,coat: Paint,wing = ink) {
  m.at(p,O,() => {
    for(const k of signs) {
      m.rod(brass,[k*.441*r,.031*r,0],[k*.421*r,.781*r,0],r*.082)
      for(let i=-1;i<=1;i++) {
        m.tube(marigold,[[k*.441*r,.183*r,0],[k*.417*r,.131*r,.226*r],[(k*.43+i*.223)*r,.071*r,(.651-.043*i*i)*r]],
          [.091*r,.088*r,.021*r],7,7)
      }
    }
    m.bead(coat,[0,1.349*r,0],[r,1.071*r,1.16*r],28,14)
    m.bead(ivory,[0,1.248*r,.688*r],[.797*r,.858*r,.584*r],24,12)
    for(const k of signs) {
      m.at([.807*r*k,1.419*r,-.134*r],[-.91,.359*k,0],() => {
        m.bead(wing,O,[.29*r,.853*r,.509*r],20,9)
        for(let i=-1;i<=1;i++) m.bead(tone(wing,1.246),[.166*k*r,.376*r,.185*i*r],[.088*r,.423*r,.123*r],12,6)
      })
      m.at([0,.959*r,-.679*r],[-1.096,k*.198,0],()=>frond(m,O,1.333*r,.236*r,wing))
    }
    m.bead(coat,[0,2.383*r,.458*r],[.831*r,.806*r,.797*r],28,13)
    for(const k of signs) eye(m,[.351*r*k,2.462*r,1.117*r],.167*r,ink,-.074*k)
    m.tube(marigold,[[0,2.281*r,1.16*r],[0,2.238*r,1.406*r],[0,2.146*r,1.674*r]], [.226*r,.157*r,.014*r],14,6)
  })
}

export function owl(m: Workshop,p: P,r: number) {
  m.at(p,O,() => {
    m.bead(cocoa,[0,1.142*r,0],[r,1.142*r,.82*r],32,14)
    m.bead(ivory,[0,1.028*r,.417*r],[.847*r,.91*r,.51*r],30,14)
    for(const k of signs) {
      m.at([k*.838*r,1.121*r,.244*r],[.399,0,.132*k],() => {
        m.bead(ginger,O,[.321*r,.824*r,.433*r],22,10)
        for(let j=0;j<3;j++) m.bead(cocoa,[k*.116*r,-.192*r,j*.191*r],[.147*r,.489*r,.141*r],14,7)
      })
      for(let j=0;j<3;j++) m.bead(marigold,[(k*.391+(j-1)*.129)*r,.109*r,.561*r],[.081*r,.109*r,.287*r],14,6)
    }
    for(let j=0;j<3;j++) for(let i=0;i<4;i++) {
      const x = (i-1.5)*.277, y=.581+.207*j
      m.tube(ginger, [[(x-.114)*r,y*r,.918*r], [x*r,(y-.081)*r,.936*r],[(x+.114)*r,y*r,.918*r]],
        [.009*r,.042*r,.009*r],6,7)
    }
  })
}

export function owlHead(m: Workshop,p: P,r: number) {
  m.at(p,O,()=> {
    m.bead(cocoa,O,[1.088*r,.874*r,.87*r],32,16)
    for(const k of signs) {
      m.tube(cocoa, [[k*.589*r,.264*r,0],[k*.779*r,.643*r,-.077*r],[k*.959*r,r,-.239*r]],
        [.328*r,.223*r,.004*r],15,11)
      m.bead(ginger,[.465*k*r,0,.642*r],[.529*r,.582*r,.304*r],24,12)
      radial(16,(a,i)=>m.at([.465*k*r,0,.84*r],[0,0,a],()=>{
        m.bead(i%2?ivory:ginger,[0,.431*r,0],[.065*r,.106*r,.063*r],10)
      }))
      eye(m,[.47*r*k,.015*r,.838*r],r*.364,marigold,-.132*k)
    }
    specs(m,[0,.018*r,1.027*r],.416*r)
    m.tube(marigold,[[0,-.069*r,.912*r],[0,-.166*r,1.139*r],[0,-.387*r,1.057*r]],
      [.091*r,.141*r,.009*r],15,9)
  })
}

/** Side-on fish swimming towards +X. Individually chased overlapping scales. */
export function fish(m: Workshop,p: P,r: number,coat = jade,fin = cherry) {
  m.at(p,O,() => {
    m.bead(coat,O,[1.613*r,r,.584*r],32,16)
    for(const k of signs) {
      eye(m,[1.046*r,.233*r,.417*r*k],.214*r,ink,.101)
      for(let i=0;i<5;i++) for(let j=-2;j<=2;j++) {
        const x = i*.311-.886-.09*(j%2), y = j*.277
        const z = k*.568*Math.sqrt(1-(x/1.613)**2-y*y)
        m.at([x*r,y*r,z*r],[k*-y*.618,x*.304*k,0],()=> {
          m.bead(tone(coat,1+.207*sin(i*2+j)),O,[.216*r,.177*r,.048*r],10,5)
        })
      }
      m.at([-1.353*r,0,0],[0,0,pi*.5+k*.515],()=>frond(m,O,1.217*r,.423*r,fin,0))
      m.at([.044*r,.682*r*k,0],[0,0,k===1?.688:2.443],()=>frond(m,O,.747*r,.356*r,fin,0))
      m.bead(fin,[1.51*r,k*.078*r,0],[.214*r,.122*r,.212*r],14,6)
    }
  })
}
