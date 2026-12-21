import {
  O, bezel, blueSteel, brass, cherry, cos, disc, gilt, ink, jewel, milk, nickel, paper, pi, radial,
  ring, rose, screw, sequence, signs, sin, tau, teak, tone, umber, walnut, type P, type Paint, type Workshop,
} from './bench'

/** Turned end of a pivot, viewed from the front of the instrument. */
export function pin(m:Workshop,at:P,r:number) {
  m.at(at,O,()=>{
    disc(m,umber,O,r,.42*r,24)
    bezel(m,gilt,[0,0,.21*r],.83*r,.09*r,24)
    screw(m,[0,0,.22*r],r*.59)
  })
}

/** A hundred mm of folded leather. The collars belong to the two plates,
 * so that only the concertina stretches with the travel of the piston. */
export function bellows(m:Workshop,r:number,p:Paint,n=6) {
  const step=100/n
  for(let j=0;j<n;j++) {
    m.turn(p,[0,j*step,0],[[0,r*.62,.54],[.42*step,r,.86],[.54*step,r],[step,r*.62,.69]],32,1,false)
    m.hoop(rose,[0,(j+.5)*step,0],r,1.32,32)
  }
}

// Two lenses of enamel set back to back, with a separate white catchlight.
// The bottom of the stone is the contact point.
export function drop(m:Workshop,r:number,p:Paint) {
  m.turn(p,O,[[0,0],[.14*r,.52*r],[.48*r,.89*r],[.95*r,r],[1.4*r,.89*r],
    [2*r,.53*r],[2.59*r,.21*r],[3.1*r,0]],24,.86)
  m.at([-.39*r,1.3*r,.699*r],[0,0,-.37],()=>m.bead(milk,O,[.116*r,.32*r,.043*r],14,8))
  for(const k of signs)m.tube(gilt,[[0,.01*r,0],[.79*k*r,.38*r,0],[k*r,.95*r,0],
    [.89*k*r,1.41*r,0],[.26*k*r,2.5*r,0],[0,3.1*r,0]],r*.058,7,22)
}

/** Lace cuff on a turned ferrule; the pivot is at the wrist, fingers up.
 * The undulating hem is trimmed on both sides of the scallops. */
export function cuff(m:Workshop,r:number,p:Paint) {
  m.turn(p,O,[[-1.84*r,r],[-1.65*r,1.03*r],[-.58*r,.76*r],[-.52*r,.86*r],
    [-.43*r,.86*r],[-.34*r,.72*r],[.06*r,.69*r]],24,.86)
  for(const [y,w] of [[-1.73,1.03],[-.49,.86],[-.12,.72]])
    m.outline(gilt,[0,y*r,0],sequence(32,i=>[r*w*sin(i*tau/32),r*w*.86*cos(i*tau/32)]),r*.048,7)
  const edge=(a:number,v:number):P=>{
    const w=r*(.77+.6*v+.097*v*cos(13*a))
    return [w*sin(a),r*(-.54+v*(.41+.22*sin(13*a))),.87*w*cos(a)]
  }
  for(const k of signs)m.patch(k>0?milk:paper,104,4,(u,v)=>{
    const [x,y,z]=edge(tau*u,v)
    return [x,k*.024*r+y,z,.91+.081*cos(tau*u*13),u*r*6,v*r]
  },true,k>0)
  m.tube(gilt,sequence(104,i=>edge(i*tau/104,1)),r*.039,6,0,true)
  jewel(m,[0,-1.19*r,.78*r],.27*r,cherry)
}

/** A stitched glove, back to +Z. Flat palm at -20; thumb to the right.
 * The chamois pads, overlap at the web, and seams are separate relief. */
export function glove(m:Workshop,p:Paint) {
  m.turn(p,O,[[-12,22],[2,27],[24,39],[48,45],[69,43],[80,39],[87,26],[90,0]],32,.41)
  m.bead(p,[0,48,-12],[36,34,8],26,14)
  m.tube(p,[[21,16,0],[38,32,-3],[50,49,-6],[58,69,-8],[66,80,-10]],
    [17,17,14,10,9],14,23)
  m.bead(p,[66,80,-10],9,16,8)
  for(let i=0;i<4;i++) {
    const x=20*(i-1.5), h=[131,155,163,148][i]
    const line:P[]=[[.89*x,65,0],[x,82,0],[x*1.1,108,-2],[x*1.15,h,-7]]
    m.tube(p,line,[13,10.9,10,8.3],14,21)
    m.bead(p,line[3],8.3,16,8)
    m.tube(tone(p,.67),[[x*.5,12,11],[x*.86,50,17-.13*Math.abs(x)],[x,81,10.8],
      [x*1.1,108,8],[x*1.15,h,1.24]],1,6,17)
    m.rod(rose,[x-5,94,9],[x+5,94,9],.86)
  }
  for(let i=-5;i<=5;i++)m.bead(gilt,[i*4,6,11.8-.008*(4*i)**2],1.4)
}

/** Hand wrought iron crook. The turned socket points along +Y. */
export function crook(m:Workshop,r:number) {
  m.turn(blueSteel,O,[[-.25*r,.45*r],[0,.53*r],[.16*r,.51*r],[.31*r,.26*r],[.51*r,.2*r]],28)
  for(const [h,w] of [[.03,.54],[.24,.39],[.53,.2]])m.hoop(gilt,[0,h*r,0],w*r,.041*r)
  const curve:P[]=[[0,.39,0],[0,1.06,0],[-.11,1.81,0],[-.51,2.27,0],[-1.04,2.3,0],
    [-1.43,1.93,0],[-1.47,1.39,0],[-1.23,1.02,0],[-.89,.87,0]]
  const radii=[.17,.165,.15,.137,.129,.102,.075,.046,.006]
  m.tube(blueSteel,curve.map(([x,y])=>[x*r,y*r,0]),radii.map(q=>q*r),18,42)
  for(const k of signs)m.tube(nickel,curve.map(([x,y],i)=>[x*r,y*r,k*r*radii[i]]),
    [.031*r,.019*r,.002*r],7,38)
}

/** Flared bell with an open sound bow, chased quatrefoils and a suspension
 * loop. The tongue pivots separately, at -0.58 of the mouth radius. */
export function chime(m:Workshop,r:number,p:Paint) {
  bezel(m,brass,O,.21*r,.068*r,20)
  m.turn(brass,O,[[-1.99*r,r],[-1.82*r,.98*r],[-1.63*r,.8*r],[-1.16*r,.63*r],
    [-.72*r,.59*r],[-.53*r,.52*r],[-.32*r,.3*r],[-.26*r,0]],40,1,false)
  m.turn(umber,O,[[-.49*r,0],[-.55*r,.32*r],[-.98*r,.49*r],[-1.41*r,.58*r],
    [-1.99*r,.864*r],[-1.99*r,r]],40,1,false)
  for(const [y,w] of [[-.43,.44],[-.77,.603],[-1.44,.733],[-1.89,.99]])
    m.hoop(gilt,[0,y*r,0],w*r,.039*r,36,7)
  radial(10,a=>m.at([0,-1.1*r,0],[0,a,0],()=>{
    radial(4,b=>m.at([0,0,r*.636],[0,0,b],()=>m.bead(p,[0,r*.094,0],[r*.063,r*.096,r*.052],10,6)))
    m.bead(gilt,[0,0,.67*r],.046*r)
  }))
  m.disc(nickel,[0,-.31*r,0],.076*r,.53*r)
}

/** A Stuart brim, turned up on one side. The feather is made of individual
 * curled strips wired to a quill, with daylight between the outer ends. */
export function cavalier(m:Workshop,r:number,p:Paint) {
  const edge=(u:number,v:number):P=>{
    const a=tau*u
    return [r*(.59+.95*v)*sin(a),r*v*v*(.13-.24*sin(a)),r*(.53+.63*v)*cos(a)]
  }
  for(const k of signs)m.patch(ink,54,6,(u,v)=>{
    const [x,y,z]=edge(u,v)
    return [x,y+.045*r*k,z,.72+.24*v,r*u*7,r*v]
  },true,k>0)
  m.tube(gilt,sequence(54,i=>edge(i/54,1)),.049*r,7,0,true)
  m.turn(p,O,[[-.082*r,.74*r],[.17*r,.75*r],[.67*r,.65*r],[.84*r,.57*r],[.91*r,.38*r]],32,.87)
  m.turn(ink,O,[[.13*r,.758*r],[.33*r,.735*r]],32,.88,false)
  for(const [y,w] of [[.13,.76],[.33,.735]])m.outline(brass,[0,y*r,0],ring(w*r,32,.88*w*r),r*.022)
  const plume=(t:number):P=>[(-.58-.98*t)*r,(.25+1.3*sin(t*2.29))*r,(.55-.41*t)*r]
  m.tube(gilt,sequence(22,i=>plume(i/21)),[.049*r,.019*r],8)
  for(let j=1;j<=15;j++)for(const k of signs) {
    const t=j/17,[x,y,z]=plume(t),s=r*(.21+.77*sin(t*pi))
    m.tube(j%3?milk:paper,[[x,y,z],[x+k*s*.23,y+s*.19,z+.057*s],
      [x+k*s*.35,y+s*.32,z+.083*s],[x+k*s*.32,y+s*.41,z+.048*s]],
      [.013*s,.067*s,.033*s,.004*s],7,9)
  }
  jewel(m,[-.56*r,.252*r,.56*r],.19*r)
}

/** A run of ship's side above the base, with trenails, caulking and a
 * rounded cap. The top of the rail, not its centre, is the given height. */
export function bulwark(m:Workshop,z:number,w:number,h:number) {
  const n=Math.ceil((h-78)/34), step=(h-78)/n
  for(let i=0;i<n;i++) {
    const y=60+(i+.5)*step
    m.block(i%2?teak:walnut,[0,y,z],[w-18,step-1,25],1.7)
    m.rod(ink,[-w/2+14,y-step*.5,z+9],[w/2-14,y-step*.5,z+9],2)
    for(let j=-2;j<=2;j++)for(const k of signs)m.bead(gilt,[j*w*.194+k*19,y,z+12],3)
  }
  for(let i=-2;i<=2;i++) {
    m.block(ink,[w*.194*i,(h+42)/2,z+16],[21,h-78,24],2)
    for(const y of [73,h-31])pin(m,[w*.194*i,y,z+28],6)
  }
  m.block(walnut,[0,h-9,z],[w,18,58],4,11)
  m.rod(brass,[-w/2+7,h-9,z+29],[w/2-7,h-9,z+29],3)
}
