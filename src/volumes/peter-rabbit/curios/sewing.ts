import {
  O, bezel, blue, brass, bronze, cos, cream, gilt, indigo, ink, oval, pi, pin, plate,
  ring, sepia, sequence, signs, sin, sky, tau, toast, wire, type Workshop, type XY,
} from './press'

/** A real four-hole button. The larger one on the gooseberry net can
 * be seen from both sides, so give even its reverse a rolled edge. */
export function button(m: Workshop, r: number, sewn = true) {
  const holes: XY[][] = []
  for (const k of signs) for (const j of signs)
    holes.push(ring(.137*r,14).map(([x,y])=>[x+.246*k*r,y+.246*j*r]))
  plate(m,brass,0,.221*r,ring(.963*r,40),holes)
  for (const k of signs) {
    bezel(m,gilt,[0,0,.09*r*k],.902*r,.102*r,36)
    bezel(m,bronze,[0,0,.104*r*k],.691*r,.027*r,31)
    if (sewn) m.tube(indigo,[[-.241*r,.24*k*r,-.15*r],[-.241*r,.24*k*r,.127*r],
      [0,.24*k*r,.18*r],[.241*r,.24*k*r,.127*r],[.241*r,.24*k*r,-.15*r]],.073*r,8,14)
  }
}

/** Little tailored blue jacket. The origin is the hem. Lower the
 * sleeves for the hall peg; leave them straight on the scare-crow. */
export function coat(m: Workshop, h: number, drop: number) {
  m.turn(blue,O,[[0,.49*h],[.055*h,.5*h],[.31*h,.439*h],[.58*h,.421*h],
    [.78*h,.466*h],[.87*h,.451*h],[.945*h,.257*h],[h,.18*h]],36,.47)
  for (const [y,r] of [[.018,.491],[.053,.498],[.946,.253]]) {
    m.outline(y===.053 ? sky : indigo,[0,h*y,0],ring(h*r,42,h*r*.47),h*.009)
  }
  for (const k of signs) {
    // Turned-back lapels with piping and a row of individual pick stitches.
    const path: XY[] = [[.022,.7],[.31,.908],[.182,1],[.076,.93]].map(([x,y])=>[k*h*x,h*y])
    plate(m,indigo,h*.184,.05*h,path)
    wire(m,sky,.21*h,path,.007*h)
    for (let i=0; i<6; i++) {
      const x = k*h*(.055+i*.043), y = (.742+.031*i)*h
      m.rod(cream,[x,y,.211*h],[x+.02*k*h,y+.014*h,.211*h],.003*h)
    }
    m.at([k*.404*h,.784*h,0],[0,0,-k*(pi/2+drop)],()=>{
      m.turn(blue,O,[[-.112*h,.108*h],[.017*h,.149*h],[.107*h,.14*h],
        [.31*h,.099*h],[.367*h,.115*h],[.59*h,.094*h],[.639*h,.106*h],
        [.64*h,.076*h],[.52*h,.077*h,.45],[.5*h,0,.24]],24)
      for (const y of [.59,.641]) m.hoop(y===.59 ? sky : indigo,[0,y*h,0],.099*h,.01*h)
      pin(m,[0,.612*h,.094*h],h*.024)
    })
  }
  m.tube(indigo,[[0,.02*h,.235*h],[0,.32*h,.209*h],[0,.58*h,.202*h],[0,.72*h,.221*h]],.012*h,7,18)
  for (const [y,z] of [[.17,.225],[.404,.207],[.635,.21]]) {
    m.at([-.069*h,y*h,z*h],[0,-.07,.6*y],()=>button(m,h*.051))
  }
}

/** Welted shoe, toe along +X. The bootlace and buckle sit above the
 * vamp. The collar is open at x = −.239 × length. */
export function shoe(m: Workshop, l: number) {
  const sole = sequence<XY>(44,i=>{
    const a = i*tau/44, x = sin(a)
    return [l*x*.5,l*cos(a)*(.185+.034*x-.019*cos(7*x))]
  })
  m.mould(ink,O,[[0,sole],[.052*l,sole]])
  m.outline(bronze,[0,.039*l,0],sole,.015*l,7)
  m.bead(toast,[.149*l,.127*l,0],[.342*l,.111*l,.177*l],32,12)
  m.turn(sepia,[-.239*l,0,0],[[.04*l,.226*l],[.132*l,.226*l],[.24*l,.197*l],
    [.315*l,.153*l],[.376*l,.166*l],[.378*l,.136*l],[.104*l,.127*l,.56],
    [.08*l,0,.35]],32,.86)
  m.outline(toast,[-.239*l,.371*l,0],ring(.156*l,32,.137*l),.019*l,7)
  for (let i=0; i<24; i++) {
    const a = i*tau/24, b = a+.146
    m.rod(cream,[(-.239+.159*sin(a))*l,.34*l,.138*l*cos(a)],
      [(-.239+.159*sin(b))*l,.34*l,.138*l*cos(b)],.005*l,.005*l,5)
  }
  m.at([.019*l,.215*l,0],[0,0,-.167],()=>{
    m.block(sepia,O,[.159*l,.049*l,.342*l],.012*l)
    m.outline(gilt,[0,.031*l,0],oval(.102*l,.22*l,.017*l),.013*l,6)
    m.rod(bronze,[0,.043*l,0],[.069*l,.043*l,0],.009*l)
  })
}
