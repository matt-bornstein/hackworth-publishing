import {
  O, bezel, blueSteel, brass, cos, disc, gilt, ink, milk, nickel, oval, pi, plate, rose, screw,
  sequence, signs, sin, sky, tau, tone, wire, type P, type Paint, type Workshop, type XY,
} from './bench'

// Buttons round the exposed ends of the axles; centre is the face of the work.
export function pivot(m:Workshop,at:P,r=11,p:Paint=brass) {
  m.at(at,O,()=>{
    disc(m,p,[0,0,.13*r],r,.36*r)
    bezel(m,gilt,[0,0,.3*r],.87*r,r*.09,23)
    screw(m,[0,0,.34*r],r*.54)
  })
}

// Five alternating knuckles and a peened-over pin, along local Y.
export function hinge(m:Workshop,at:P,h:number,r=7) {
  m.disc(blueSteel,at,.57*r,h+4)
  m.at(at,O,()=>{
    for(let i=-2;i<=2;i++)m.disc(i%2?rose:brass,[0,i*h/5,0],r,h/5-.71,16)
    for(const k of signs) {
      m.hoop(gilt,[0,k*h*.48,0],r,r*.14,18)
      m.bead(brass,[0,k*h*.5,0],[r,.68*r,r],14,7)
    }
  })
}

// A stuffed, piped cushion, with four pinched corners and a flat centre.
export function cushion(m:Workshop,at:P,w:number,h:number,d:number,p:Paint) {
  const edge=(t:number)=>oval(w*t,d*t,Math.min(w,d)*(.27-.17*t),7)
  m.at(at,O,()=>{
    m.mould(p,O,[[-.5*h,edge(.71)],[-.41*h,edge(.88)],[-.19*h,edge(.973)],
      [0,edge(1)],[.24*h,edge(.956)],[.43*h,edge(.862)],[.5*h,edge(.716)]])
    m.outline(gilt,O,edge(1),h*.048,7)
    for(const k of signs)for(const j of signs) {
      m.tube(tone(p,.68),[[k*.46*w,h*.16,j*.46*d],[k*.411*w,h*.398,j*.374*d],
        [k*.316*w,h*.5,j*.296*d]],[.81,h*.048,.54],6,8)
      m.bead(gilt,[k*.316*w,h*.5,j*.296*d],[h*.1,h*.042,h*.1],10,5)
    }
  })
}

// A pear-cut drop. The suspension eye, not the body, sits on the pin.
export function drop(m:Workshop,at:P,l:number,r:number,p:Paint=sky) {
  m.at(at,O,()=>{
    bezel(m,brass,O,r*.158,r*.052,19)
    m.turn(p,O,[[-l,0],[-l*.965,.49*r],[-l*.86,.89*r],[-l*.72,r],[-l*.59,.9*r],
      [-l*.37,.5*r],[-l*.18,.18*r],[-l*.068,.11*r]],32,.81)
    m.turn(brass,O,[[-l*.198,.234*r],[-l*.112,.199*r],[-l*.051,.11*r]])
    for(const k of signs)m.tube(gilt,[[0,-l*.1,0],[k*.5*r,-l*.37,0],
      [k*r,-l*.72,0],[k*.89*r,-l*.86,0],[0,-l,0]],.046*r,7,23)
    m.bead(milk,[-r*.35,-l*.641,r*.703],[r*.097,l*.084,.066*r],13,8)
  })
}

/** A goose quill. The tip of the split nib is at the origin; cut vanes
 * taper to the rachis in pairs, with two missing barbs on the long side. */
export function quill(m:Workshop,h:number,p:Paint) {
  const s=h/300
  const nib:XY[]=[[0,0],[-9*s,22*s],[-7*s,41*s],[8*s,41*s],[10*s,22*s]]
  const eye=sequence<XY>(16,i=>[2.9*s*sin(tau*i/16),s*(24+2.9*cos(tau*i/16))])
  plate(m,brass,0,4*s,nib,[eye])
  wire(m,gilt,2*s,nib,.6*s)
  m.rod(ink,[0,0,2*s],[0,22*s,2*s],.91*s)
  m.turn(nickel,O,[[34*s,9*s],[44*s,11*s],[49*s,9*s],[67*s,8*s]],18)
  for(let i=0;i<4;i++)m.hoop(gilt,[0,(38+i*7)*s,0],10*s,1.12*s,20)
  const shaft=(t:number):P=>[s*22*t*t,s*(63+237*t),4*s*t]
  for(const k of signs)for(let i=0;i<26;i++) {
    if(k>0&&(i===6||i===16))continue
    const t=i/29,[x,y,z]=shaft(t),w=k*s*(4+sin(t*pi)**.8*(k>0?27:36))
    m.tube(tone(p,.74+i*.016),[[x,y,z],[x+.64*w,y+19*s,z+s],[x+w,y+34*s,z-2*s]],
      [3.3*s,5.32*s,.52*s],7,9)
  }
  m.tube(gilt,sequence(21,i=>shaft(i/20)),[6*s,4*s,.61*s],9)
}
