import type * as T from 'three'
import { brass, bronze, ebony, gilt, tone, type Paint } from '../../furniture/finishes'
import { garland, leaf, rosette, screw, shell } from '../../furniture/ornament'
import { front, pi, radial, ring, sequence, signs, type P, type Workshop, type XY } from '../../furniture/workshop'
import { half } from '../workshop'
import { castings, raised, run, type Mount } from './relief'
import type { Scheme } from './schemes'
import { brocade, darkWood, iron, moulding } from './studio'

const { sin, cos, min } = Math

/** Returning beads sit above the sunk bevel, leaving a real groove between
 * the floating central field and the rails that trap its four edges. */
export function panel(
  m: Workshop, face: Paint, trim: Paint, p: P, w: number, h: number, r: number,
  line?: Paint,
) {
  const lift = min(.427*r, .099*h, .099*w)
  raised(m, face, p, w,h,lift)
  moulding(m, trim, p,w,h,r,true)
  const [x,y,z] = p
  if (line) {
    moulding(m, line,[x,y,z+.678*r],w+1.45*r,h+1.45*r,r*.19)
    moulding(m, line,[x,y,z+lift],w-6.93*lift,h-6.93*lift,r*.105)
  }
}

export function buttHinge(m: Workshop, metal: Paint, [x,y,z]: P, inward: number, h: number) {
  const r = .087*h
  // Flat leaf at the arris, then five separate knuckles and the finial
  // of the pin. The small reveals between knuckles are deliberately dark.
  m.block(metal,[x+inward*.165*h,y,z],[.33*h,h,.027*h],.0017)
  m.rod(iron,[x,y-h*.58,z+r],[x,y+h*.58,z+r],r*.679,r*.679,12)
  for (let j=-2;j<=2;j++) {
    m.disc(j%2 ? metal : tone(metal,.82),[x,y+.2*h*j,z+r],r,h*.185,14)
  }
  for (const k of signs) {
    m.bead(metal,[x,y+k*h*.57,z+r],[r*1.26,r*1.45,r*1.26],12,5)
    m.at([x+inward*.228*h,y+k*.287*h,z+.012*h],front,()=>screw(m,[0,0,0],r*.54,metal))
  }
}

/** A threaded rosette and gadrooned pull, in the space formerly occupied
 * by the single round cupboard knob. */
export function cabinetPull(m: Workshop, p: P, finish = brass) {
  m.at(p,front,()=>{
    m.turn(bronze,[0,0,0],[[0,.031],[.005,.034],[.009,.028],[.011,.014],
      [.02,.009],[.028,.013]],20)
    m.hoop(finish,[0,.008,0],.027,.0023,18)
    m.flutes(finish,[0,0,0],10,[[.024,.013,0],[.03,.022,.002],[.042,.028,.004],
      [.053,.025,.003],[.059,.011,0]],.283)
    m.bead(finish,[0,.059,0],[.011,.004,.011],12,5)
  })
}

function escutcheon(m: Workshop, q: Scheme, p: P) {
  const metal = q.style==='worn' ? iron : q.metal
  m.at(p,front,()=>{
    const contour: XY[] = [
      [.009,.174],[.032,.153],[.03,.128],[.046,.102],[.037,.071],
      [.054,.038],[.054,-.03],[.029,-.07],[.039,-.108],[.01,-.139],
    ]
    const shield = (size:number) => [
      ...contour,...contour.toReversed().map<XY>(([x,z])=>[-x,z]),
    ].map<XY>(([x,z])=>[x*size,z*size])
    m.mould(bronze,[0,0,0],[[0,shield(.94)],[.005,shield(1)],[.011,shield(1)],[.014,shield(.94)]])
    m.outline(metal,[0,.015,0],shield(.91),.0023)
    const aperture: XY[] = [[-.008,.127],[.008,.127],
      ...sequence<XY>(19,i=>{
        const a=.47+i*(2*pi-.94)/18
        return [.012*sin(a),.093+.012*cos(a)]
      })]
    m.face(ebony,[0,.0145,0],aperture)
    m.face(metal,[0,.016,0],shield(.852),false,undefined,[aperture])
    for(const v of [-.099,.143]) screw(m,[0,.017,v],.0062)
    m.turn(metal,[0,0,0],[[.014,.037],[.018,.046],[.023,.048],[.027,.039],[.032,.032],
      [.036,.023],[.049,.017],[.062,.018],[.073,.031]],24)
    m.hoop(tone(bronze,.64),[0,.026,0],.041,.003)
    if (q.plain) {
      m.bead(q.style==='worn' ? iron : q.trim,[0,.093,0],[.051,.042,.051],24,12)
    } else {
      // Petal-shaped lobes are cut into the pull, not painted on a ball.
      m.flutes(metal,[0,0,0],13,[[.068,.026,0],[.075,.039,.004],
        [.088,.051,.008],[.107,.052,.008],[.123,.046,.006],[.134,.031,0]],.21)
      m.turn(metal,[0,0,0],[[.132,.034],[.14,.031],[.144,.021],[.152,.01],[.154,0]],24)
      m.hoop(bronze,[0,.137,0],.032,.0025,20)
    }
  })
}

/** The door's carved frieze, bevelled panels, hinge barrels and raised
 * astragal all stay inside the original casing and hardware clearance. */
export function entrance(m: Workshop, q: Scheme, slab=m) {
  const wide = q.gilded || q.dark || q.style==='office'
  const w = wide ? 1.89 : 1.138, h = q.plain ? 2.27 : wide ? 2.62 : 2.41
  const base = q.wood ? darkWood : q.trim
  const metal = q.style==='worn' ? iron : q.metal
  m.block(q.shadow,[0,h/2,.043],[w+.341,h,.084])
  for (const k of signs) {
    const x = k*w/4
    slab.block(base,[x,h/2,.125],[w/2-.009,h,.084],.012)
    for (const [r,t] of [[.167,.217],[.469,.317],[.805,.232]]) {
      const span = wide ? .32*w : .276*w, center = wide ? x+.012*k : .238*k
      panel(slab,q.panel,base,[center,h*r,.168],span,h*t,wide ? .051 : .037,q.gilded ? metal : undefined)
      if (q.gilded && r>.7) {
        slab.at([center,h*r,.194],[0,0,0],()=>{
          rosette(slab,[0,0,0],.086,metal)
          radial(4,a=>slab.at([0,0,0],[0,0,a],()=>leaf(slab,q.trim,[0,.083,0],.089,.022)))
        })
      } else if (q.dark) {
        const end = h*t*.33
        slab.at([center,h*r,.194],front,()=>{
          slab.outline(base,[0,0,0],ring(.207,4,end),.009)
          slab.outline(brass,[0,.005,0],ring(.181,4,end*.84),.003)
        })
      }
    }
    m.block(q.trim,[k*(w/2+.092),h/2,.169],[.165,h,.21],.011)
    m.block(q.trim,[k*(w/2+.098),.126,.206],[.204,.252,.179],.013)
    // Stopped, scooped flutes on the casing, graduating to a flat at both ends.
    const jamb = k*(w/2+.09)
    for(let i=-2;i<=2;i++) {
      m.patch(q.trim,10,6,(u,_v,_i,j)=>{
        const groove=sin(pi*u)**.691*[0,.37,.79,1,.79,.37,0][j]
        const y=[.235,.249,.262,.279,h-.158,h-.117,h-.098][j]
        return [jamb+.024*(i+u-.5), y, .283-.0088*groove, 1-.34*groove]
      })
    }
    for(const y of [.234,h-.102]) m.block(metal,[jamb,y,.26],[.184,.024,.064],.004)
    if (wide || k<0) for(const y of [.38,1.24,h-.315]) {
      buttHinge(m,metal,[k*(w/2-.019),y,.169],-k,.152)
    }
    if (wide || k>0) escutcheon(slab,q,[k*(wide ? .083 : .486),1.103,.168])
  }
  if (wide) {
    slab.block(base,[0,h/2,.17],[.034,h-.02,.021],.005)
    slab.rod(metal,[0,.064,.179],[0,h-.026,.179],.005)
  }
  m.block(q.trim,[0,h+.052,.166],[w+.518,.188,.267],.016)
  m.block(q.trim,[0,h+.171,.146],[w+.623,.083,.32],.014)
  run(m,q.trim,[0,h+.09,.275],w+.567,[[0,0,.61],[.023,.034,.83],[.039,.037,1],
    [.041,.023,.61],[.054,.026,.83],[.082,.053,.99],[.103,.063,.98],[.118,.055,.87]])
  run(m,metal,[0,h-.025,.303],w+.434,[[0,0,.62],[.005,.009,.91],[.014,.008,1],[.018,0,.77]])
  if (q.gilded || q.dark) {
    shell(m,[0,h+.176,.319],.202)
    garland(m,[0,h+.19,.319],1.81,gilt)
    for(const k of signs) rosette(m,[k*(w/2+.098),h+.043,.311],.066,metal)
    for(let j=-10;j<=10;j++) m.block(q.trim,[j*.091,h+.116,.315],[.049,.052,.037],.003)
  }
  if (q.style==='worn') {
    slab.block(iron,[0,1.374,.221],[.562,.099,.026],.008)
    slab.rod(brass,[-.199,1.36,.256],[.202,1.36,.256],.024)
    slab.at([.094,1.36,.28],front,()=>slab.hoop(bronze,[0,0,0],.036,.008,16))
    slab.block(iron,[.094,1.3,.295],[.092,.081,.036],.009)
  }
}

/** Water leaves and a tapering double scroll in the corners of the upper
 * panels. Each cast projects only 24 mm beyond the existing plaster. */
function spandrel(m: Workshop, q: Scheme) {
  for (const k of signs) {
    m.at([0,0,0],[0,0,k*.398],()=>{
      leaf(m,q.trim,[0,0,0],.249,.039,.066*k)
      leaf(m,q.metal,[0,.026,.009],.171,.014,.041*k)
      const curl=sequence<P>(26,i=>{
        const a=i*.317, r=.069-i*.00237
        return [k*(.061-r*cos(a)),.068+.087*(1-Math.exp(-i*.428))+.68*r*sin(a),.009]
      })
      m.tube(q.trim,curl,[.014,.009,.007,.009],7)
    })
  }
  m.bead(q.metal,[0,0,.014],[.025,.035,.016],12,5)
}

function beadAndReel(m: Workshop, p: Paint) {
  m.at([0,0,0],[0,0,half],()=>{
    m.turn(p,[0,0,0],[[-.044,.004],[-.037,.011],[-.031,.017],[-.021,.015],
      [-.012,.006],[-.004,.008],[0,.014],[.007,.014],[.011,.007],[.017,.008],
      [.021,.014],[.029,.014],[.034,.009],[.044,.004]],9,1,false)
  })
}

function linenfold(m: Workshop, p: Paint, w: number, h: number) {
  // Each field turns back on itself at both edges like folded cloth.
  m.patch(p,34,6,(u,v,_i,j)=>{
    const wave=sin(3*pi*u)**2, fold=sin(8*pi*u)**2
    const edge=sin(pi*u)**.41
    const t=[0,.029,.083,.5,.917,.971,1][j]
    return [(u-.5)*w,(t-.5)*h+(1-2*t)*.041*wave,
      .009+edge*(.019*wave+.009*fold)*(.38+.62*sin(pi*v)**.52),
      .56+.39*wave+.14*fold,v*h,u*w]
  })
}

/** Woodwork and applied plaster all the way from the shoe to the
 * picture moulding. Leave the door opening free of projecting rails. */
export function panelling(m: Workshop, parent:T.Object3D, q: Scheme, w: number, door: boolean) {
  const n=door ? 9 : Math.max(1,Math.round(w/1.35))
  const h=q.dark ? 1.36 : q.plain ? 1.084 : .925
  const foil=q.style==='flat'||q.style==='cottage'||q.style==='bridal'
  const formal=q.gilded || q.dark
  const beads: Mount[] = [], leaves: Mount[] = [], folds: Mount[] = []
  const ranges = door ? [-1,1] : [0]
  for(const k of ranges) {
    const halfOpening = formal || q.style==='office' ? 1.032 : .654
    const width = k ? w/2-halfOpening : w
    const x = k*(w-width)/2
    m.block(q.panel,[x,h/2,.024],[width,h,.048])
    run(m,q.trim,[x,0,0],width,[[0,.128,.63],[.011,.14,.86],[.038,.127,.98],
      [.051,.101,.86],[.054,.089,.68],[.107,.089,.98],[.118,.103,1],[.132,.101,1],
      [.139,.077,.62],[.148,.081,.94],[.156,.073,.83],[.162,.046,.63]])
    run(m,q.trim,[x,h,0],width,[[-.116,.047,.58],[-.106,.068,.86],[-.093,.071,.96],
      [-.088,.066,.74],[-.077,.088,.85],[-.069,.095,.76],[-.041,.095,.9],[-.039,.109,.74],
      [-.029,.115,.96],[-.017,.127,1],[.004,.132,.97],[.011,.117,.91],[.016,.111,.68],
      [.021,.129,.81],[.032,.131,.96],[.039,.122,1],[.044,.064,.98],[.044,0,.66]])
    m.block(q.metal,[x,h-.092,.069],[width,.014,.009])
    if(formal) {
      const count=Math.floor(width/.09)
      for(let i=0;i<count;i++) beads.push({at:[x+width*((i+.5)/count-.5),h-.055,.102]})
    }
  }
  castings(parent,'Bead and reel',beads,m=>beadAndReel(m,q.metal))
  if(foil) m.patch(brocade,1,1,(u,v)=>[w*(u-.5),h+(q.height-h)*v,.009,.88,6.8*u,2*v])
  for (let j=0; j<n; j++) {
    const x=(j+.5-n/2)*w/n
    if(door && !x) continue
    if(q.plain) {
      // Tongue-and-groove boards, with a double bead above the joint.
      const pitch=w/n/13
      for(let b=-6;b<=6;b++) {
        const u=x+pitch*b
        m.at([u,.5*h,0],[0,0,-half],()=>run(m,q.panel,[0,0,0],h-.237,[
          [-pitch/2,.049,.38],[-pitch/2+.003,.059,.828],[-pitch/2+.008,.064,.98],
          [-pitch/2+.014,.062,.91],[-pitch/2+.02,.055,.68],[-pitch/2+.023,.057,.93],
          [pitch/2-.004,.057,1],[pitch/2,.049,.49]]))
      }
    } else {
      const a=w/n-.231, b=h-.382
      panel(m,q.panel,q.trim,[x,(h+.05)*.5,.052],a,b,.042,q.gilded ? q.metal : undefined)
    }
  }
  if(!formal && q.style!=='moderne' && q.style!=='office') return
  const bays=door ? 5 : Math.max(1,Math.round(w/3.14)), top=q.style==='grand' ? 2.77 : q.height-.54
  for(let i=0;i<bays;i++) {
    if(door && i===2) continue
    const x=(i+.5-bays/2)*w/bays
    const a=w/bays-.412,b=top-h-.213,y=.5*(h+top)
    moulding(m,q.trim,[x,y,.018],a,b,.064,true)
    moulding(m,q.metal,[x,y,.019],a-.058,b-.058,.014)
    if(q.gilded) {
      garland(m,[x,top-.199,.067],min(1.76,a-.043),q.metal)
      shell(m,[x,top-.206,.087],.131)
      for(const k of signs) for(const j of signs) {
        leaves.push({at:[x+k*(a/2-.072),y+j*(b/2-.072),.027],
          roll:k*(j>0 ? .75*pi : .25*pi)})
      }
    } else if(q.dark) {
      const count = Math.round(a/.305), span=(a-.161)/count
      for(let j=0;j<count;j++) folds.push({
        at:[x+span*(j+.5-count/2),y,0], scale:[span-.016,b-.19,1],light:.94+.09*cos(j*7),
      })
    } else {
      raised(m,tone(q.panel,1.123),[x,y,.002],a-.118,b-.121,.022)
    }
  }
  castings(parent,'Spandrel foliage',leaves,m=>spandrel(m,q))
  castings(parent,'Linenfold carving',folds,m=>linenfold(m,q.panel,1,1))
}
