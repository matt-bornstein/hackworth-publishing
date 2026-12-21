import {
  O, bezel, blueSteel, brass, disc, gilt, jade, nickel, pi, rose, screw, signs, sin,
  type P, type Paint, type Workshop,
} from './bench'

/** The repairer's little countersunk washers. Origin is the face of the
 * timber, with a short shank behind and a split screw facing the viewer. */
export function boss(m:Workshop,at:P,r=12,p:Paint=jade) {
  m.at(at,O,()=>{
    disc(m,blueSteel,[0,0,-.56*r],.46*r,1.32*r,16)
    disc(m,brass,[0,0,.1*r],r,.24*r,24)
    bezel(m,gilt,[0,0,.22*r],r*.91,r*.083,24)
    disc(m,p,[0,0,.25*r],r*.75,r*.14,22)
    screw(m,[0,0,.34*r],r*.46)
  })
}

/** A hinge pin on +Y. The knuckles alternate rose and yellow brass. */
export function knuckle(m:Workshop,at:P,h:number,r=6) {
  m.at(at,O,()=>{
    m.disc(nickel,O,r*.57,h+2*r,16)
    for(let i=-2;i<=2;i++)m.disc(i%2?rose:brass,[0,i*h/5,0],r,h*.19,16)
    for(const k of signs) {
      m.hoop(gilt,[0,k*.472*h,0],r,r*.12,16)
      m.bead(brass,[0,k*(.5*h+.62*r),0],r*.88,14,7)
    }
  })
}

/** Cut and chased feathers. The quills, including the ones on the hidden
 * side of the fan, run right into the common shoulder pin at (0,0,0). */
export function fan(m:Workshop,l:number,p:Paint,q:Paint,n=7) {
  for(let i=0;i<n;i++) {
    const t=i/(n-1)
    const h=l*(.63+.37*sin(t*pi*.71)),w=l*.091
    m.at([0,0,.021*l*i],[0,0,.85*t-.28],()=>{
      m.bead(i%2?p:q,[0,h*.51,0],[w,h*.51,w*.4],14,8)
      for(const k of signs)m.tube(gilt,[[0,0,0],[0,.39*h,k*w*.41],[0,.72*h,k*w*.38],[0,h,k*w*.06]],
        [l*.019,l*.013,l*.004],6,11)
    })
  }
  m.bead(p,[0,.109*l,.065*l],[.206*l,.191*l,.102*l],18,10)
}
