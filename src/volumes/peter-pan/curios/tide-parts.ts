import {
  O, bezel, blueSteel, boxwood, brass, cherry, cos, disc, gilt, ink, jade, jewel, lemon, milk,
  nickel, paper, pi, radial, ring, rose, screw, sea, sequence, signs, sin, sky, tau, teak, tone,
  umber, walnut, type P, type Paint, type Workshop, type XY,
} from './bench'

// Collared pivot with the slotted end facing the front of the case.
export function pivot(m:Workshop,at:P,r=12,d=24) {
  disc(m,blueSteel,at,r,d)
  const [x,y,z]=at
  for(const k of signs)bezel(m,brass,[x,y,z+k*d/2],r*.89,r*.17,22)
  screw(m,[x,y,z+d/2],r*.64)
}

export function drop(m:Workshop,r:number,p:Paint=sky) {
  m.turn(p,O,[[-r,0],[-.93*r,.37*r],[-.63*r,.78*r],[-.23*r,.99*r],[.12*r,r],
    [.66*r,.84*r],[1.42*r,.38*r],[2.21*r,0]],26)
  m.tube(milk,[[.41*r,-.51*r,.75*r],[.44*r,.18*r,.89*r],[.32*r,.77*r,.7*r]],
    [.02*r,.13*r,.01*r],7,11)
}

/** Individual strata, edges cut to the same shifting fault lines. */
export function crag(m:Workshop,at:P,r:number,h:number) {
  const ledge=(v:number,extra:number):XY[]=>sequence(19,i=>{
    const a=tau*i/19, q=r*(1-.68*v+extra)*(.96+.072*sin(7*a)+.09*sin(5*a+v))
    return [q*sin(a)-r*.075*sin(5*v),q*.66*cos(a)]
  })
  m.at(at,O,()=>{
    for(let i=0;i<6;i++) {
      const v=i/6,t=v+1/6
      m.mould(tone(i%3===0?sea:blueSteel,.84+.5*v),O,[[h*v,ledge(v,-.06),.5],
        [h*(v+.036),ledge(v,.01)],[h*(t-.028),ledge(t,.023)],[h*t,ledge(t,-.027)]])
      m.outline(i%2?nickel:rose,[0,h*(t-.028),0],ledge(t,.023),r*.012)
    }
    for(const i of [2,4,6,7,11,15,17]) {
      const [x,z]=ledge(.15,.048)[i]
      m.at([x,h*.134,z],[.6,tau*i/19,0],()=>{
        for(let j=-1;j<=1;j++) {
          m.bead(paper,[j*r*.054,j*j*r*.046,0],r*(j?.032:.059))
          bezel(m,brass,[j*r*.054,j*j*r*.046,r*(j?.029:.052)],r*.019,r*.008,11)
        }
      })
    }
  })
}

// Deep-set socket at the top; the crook turns to the right. Its lowest
// centre is three radii below the socket, on the socket's plumb line.
export function crook(m:Workshop,r:number) {
  const path:P[]=[[0,0,0],[-.13*r,-.87*r,0],[-.69*r,-1.62*r,0],[-.81*r,-2.31*r,0],
    [-.52*r,-2.84*r,0],[0,-3*r,0],[.69*r,-2.68*r,0],[.77*r,-2.1*r,0],[.54*r,-1.63*r,0]]
  m.tube(blueSteel,path,[.29*r,.24*r,.23*r,.19*r,.17*r,.115*r,.014*r],18,51)
  m.tube(nickel,path.map(([x,y],i)=>[x,y,r*(.263-i*.031)]),[r*.033,r*.023,.17],7,44)
  m.turn(umber,O,[[-.65*r,.32*r],[-.53*r,.43*r],[-.39*r,.3*r],[-.11*r,.46*r],[0,.43*r]],26)
  for(const t of [-.52,-.056])m.hoop(gilt,[0,t*r,0],.419*r,.052*r,26)
}

/** A glove, from the base of its cuff to the fingertips. The little
 * finger and thumb each have a separate seam returning to the wrist. */
export function glove(m:Workshop,p:Paint,k:number) {
  m.turn(p,O,[[0,43],[7,46],[16,42],[32,32],[47,39],[77,45],[94,39],[99,28]],25,.52)
  for(const [y,r] of [[6,46],[28,35]])m.outline(brass,[0,y,0],ring(r,30,r*.53),2)
  jewel(m,[k*19,16,20],7,cherry)
  for(let i=0;i<4;i++) {
    const x=k*(i-1.5)*20
    m.at([x,84,0],[.052*i,0,-.056*x/10],()=>{
      const l=[44,58,63,53][i]
      m.bead(p,[0,l*.43,0],[10.3,l*.6,11.5],17,10)
      m.tube(gilt,[[0,-26,20],[0,6,12],[0,l*.58,11],[0,l,5]],1.22,6,13)
      m.rod(rose,[-7,l*.51,9],[7,l*.51,9],1)
    })
  }
  m.tube(p,[[25*k,55,5],[42*k,64,9],[52*k,84,17],[66*k,94,20]],[18,15,12,10],14,17)
  m.bead(p,[66*k,94,20],10,14,7)
  m.tube(brass,[[18*k,42,16],[36*k,61,21],[48*k,81,28],[65*k,93,30]],1.3,6,16)
}

/** Never nests are open even from overhead. Alternate crossings of the
 * weavers sit inside and outside the thirty upright stakes. */
export function nest(m:Workshop,r:number) {
  const spoke=(a:number,h:number,d=0):P=>{
    const q=r*(.525+.52*h-.077*h*h+d)
    return [q*sin(a),.54*r*h,q*.72*cos(a)]
  }
  m.disc(walnut,[0,.024*r,0],r*.44,.047*r,35)
  m.mould(teak,O,[[0,ring(.54*r,36,.4*r)],[.073*r,ring(.61*r,36,.436*r)]])
  radial(30,(a,i)=>m.tube(i%3?walnut:rose,sequence(7,j=>spoke(a,.079+j*.158)),
    [.032*r,.022*r,.014*r],7))
  for(let i=0;i<7;i++) {
    const h=.13+i*.134
    m.tube(i%2?boxwood:teak,sequence(120,j=>{
      const a=tau*j/120
      return spoke(a,h+.033*sin(3*a+i*.61),.034*cos(a*15+pi*i))
    }),r*.034,6,0,true)
  }
  m.outline(gilt,[0,.54*r,0],ring(r*.97,53,r*.7),.023*r,7)
}

export function egg(m:Workshop,x:number,y:number,r:number) {
  m.turn(milk,[x,y,0],sequence(17,i=>{
    const a=pi*i/16
    return [-1.39*r*cos(a),i===16?0:r*sin(a)*(1+.141*cos(a))]
  }),26)
}

// A black cap, a white eye stripe, an unusually long gold bill with a
// recurved tip. The lower half can be worked separately for the quarrel.
export function bill(m:Workshop,r:number) {
  m.tube(rose,[[.57*r,-.17*r,0],[1.03*r,-.23*r,0],[1.69*r,-.18*r,0],[2.02*r,-.13*r,0]],
    [.18*r,.135*r,.084*r,.025*r],14,20)
}

export function birdHead(m:Workshop,r:number,shut=true) {
  m.bead(paper,O,[r,.946*r,.854*r],32,16)
  m.bead(ink,[-.141*r,.377*r,0],[.955*r,.642*r,.823*r],33,13)
  m.tube(lemon,[[.62*r,-.033*r,0],[1.014*r,.034*r,0],[1.53*r,.002*r,0],
    [1.934*r,-.018*r,0],[2.113*r,-.17*r,0]],[.248*r,.198*r,.112*r,.075*r,.013*r],17,24)
  if(shut)bill(m,r)
  for(const k of signs) {
    m.tube(milk,[[-.88*r,.343*r,.417*k*r],[-.42*r,.303*r,.747*k*r],
      [.23*r,.28*r,.802*k*r],[.71*r,.107*r,.552*k*r]],[.032*r,.106*r,.147*r,.04*r],9,16)
    m.at([.344*r,.196*r,.791*r*k],[0,k<0?pi:0,0],()=>{
      jewel(m,O,.176*r,ink)
      m.bead(milk,[.047*r,.038*r,.141*r],.036*r)
    })
    m.bead(umber,[1.09*r,.085*r,.165*r*k],[.088*r,.034*r,.024*r])
  }
}

export function birdBody(m:Workshop,r:number) {
  m.bead(paper,O,[r,r*.643,r*.633],30,16)
  for(const k of signs)m.at([0,0,k*r*.48],[0,k<0?pi:0,0],()=>{
    for(let i=-3;i<=3;i++)m.at([(.093-i*.066)*r*k,i*r*.092,r*(.113-.011*i*i)],[0,.04,.178*k],()=>{
      m.bead(i%2?jade:sea,[-.51*k*r,0,0],[.827*r,.09*r,.082*r],15,8)
      m.rod(gilt,[.03*k*r,.015*r,.076*r],[-1.29*k*r,0,.035*r],.015*r,.006*r)
    })
    m.bead(sky,[.19*k*r,.039*r,r*.131],[.52*r,.33*r,.102*r],22,12)
    for(let j=-2;j<=2;j++)m.bead(milk,[.083*k*r,j*.104*r,r*(.231-.006*j*j)],
      [.17*r,.034*r,.033*r],12,5)
  })
}

/** Flared voice tube, drawn upwards. The mouth, ferrule and bore are
 * turned in the same operation; no flat disc across the bell. */
export function horn(m:Workshop,h:number,r:number,p:Paint=brass) {
  m.turn(p,O,[[0,r*.212],[h*.17,r*.192],[h*.49,r*.291],[h*.67,r*.423],
    [h*.81,r*.61],[h*.92,r*.84],[h,r],[h,r*.93],[h*.896,r*.739,.76],
    [h*.713,r*.446,.64],[h*.51,r*.228,.43],[h*.279,r*.162,.22],[0,r*.139,.17]],44,1,false)
  for(const [a,b] of [[.066,.211],[.183,.2],[.684,.439],[.985,.97]])m.hoop(gilt,[0,a*h,0],b*r,r*.038,33)
  radial(14,a=>m.at(O,[0,a,0],()=>{
    m.tube(rose,[[0,.18*h,.198*r],[0,.51*h,.309*r],[0,.682*h,.437*r],
      [0,.81*h,.617*r],[0,.943*h,.89*r]],[.011*r,.023*r,.009*r],6,13)
  }))
}
