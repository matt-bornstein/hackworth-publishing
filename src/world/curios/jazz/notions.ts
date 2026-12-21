import {
  O, brass, bronze, cherry, china, coal, cocoa, cos, ebony, front, gilt, ink, ivory, jade,
  leafGreen, marigold, oval, pi, radial, ring, rosewood, rosette, sequence, signs, sin, straw, tau,
  tone, wine, type P, type Workshop,
} from './clockwork'

/** Carved and painted eyes, including dark limbal ring and two glass glints.
 * All the little faces look out along the local +Z axis. */
export function eye(m: Workshop, p: P, r: number, iris = jade, look = 0) {
  m.at(p, O, () => {
    m.bead(china, O, [r, 1.08*r, .57*r], 20, 10)
    m.at([look*r, 0, .4*r], [0, look*.5, 0], () => {
      m.bead(ebony, O, [.764*r,.812*r,.26*r], 18, 8)
      m.bead(iris, [0,0,.12*r], [.685*r,.729*r,.203*r], 18, 8)
      m.bead(ebony, [0,0,.218*r], [.459*r,.55*r,.18*r], 18, 8)
      m.bead(china, [-.17*r,.27*r,.39*r], .159*r, 10)
      m.bead(china, [.27*r,-.13*r,.37*r], .067*r)
    })
  })
}

export function specs(m: Workshop, [x,y,z]: P, r: number, frame = gilt) {
  for (const k of signs) {
    m.at([x+1.13*r*k,y,z], front, () => {
      m.hoop(frame, O, r, .095*r, 44, 8)
      m.hoop(bronze, [0,-.03*r,0], .904*r, .026*r, 40)
    })
    m.tube(frame, [[x+2.1*r*k,y,z],[x+2.32*r*k,y,z-.09*r],
      [x+2.38*r*k,y,z-1.3*r],[x+2.35*r*k,y-.3*r,z-1.59*r]], .067*r, 7, 12)
    m.bead(frame, [x+2.21*r*k,y,z], r*.14)
  }
  m.tube(frame, [[x-.23*r,y+.33*r,z],[x,y+.46*r,z+.06*r],[x+.23*r,y+.33*r,z]], .079*r, 9, 8)
}

export function bow(m: Workshop, p: P, w: number, fabric = wine) {
  const r = w/2
  m.at(p, O, () => {
    for (const k of signs) {
      m.at(O, [0, .11*k, -.11*k], () => {
        m.patch(fabric, 18, 7, (u,v) => {
          const width = .12 + v * .32, a = tau*u, l = .13 + v*.82
          return [k*r*(l-.053*v*cos(2*a)), r*width*sin(a), r*width*.5*cos(a), .76+.21*v+.08*cos(2*a)]
        }, true, k > 0)
        m.tube(tone(fabric,1.36), sequence(20, i => {
          const a = tau*i/20
          return [k*r*(.95-.053*cos(2*a)), r*.44*sin(a), r*.22*cos(a)]
        }), .032*r, 6, 0, true)
        m.rod(tone(fabric,.6), [k*r*.13,0,r*.081], [k*r*.6,.04*r,r*.179], .049*r, .01*r)
      })
    }
    m.block(tone(fabric,1.13), [0,0,r*.04], [r*.41,r*.5,r*.42], r*.105, .146*r)
  })
}

/** Radius is to brim. Straw hats have individual concentric plaits. */
export function hat(m: Workshop, p: P, r: number, silk = false, band = wine) {
  const body = silk ? ebony : straw
  m.at(p, O, () => {
    m.turn(body, O, [[-.025*r,.943*r],[.012*r,r],[.072*r,.979*r],[.089*r,.649*r]], 44,.893)
    m.outline(silk ? ink : tone(straw,.6), [0,.047*r,0], ring(.983*r,48,.88*r), r*.025, 7)
    const h = silk ? 1.19*r : .609*r
    m.turn(body, O, [[r*.057,.661*r],[.28*h,.631*r],[.72*h,(silk?.631:.614)*r],
      [.959*h,(silk?.735:.599)*r],[h,(silk?.682:.554)*r]], 40,.92)
    if (!silk) for (let i=1; i<10; i++) {
      m.outline(tone(straw,.84), [0,h,0], ring(i*.054*r,32,i*.05*r), r*.0095)
    }
    m.turn(band, O, [[.093*r,.666*r],[.128*r,.669*r],[.284*r,.651*r],[.303*r,.642*r]], 42, .92)
    for (const y of [.142,.248]) m.outline(silk ? gilt : china, [0,y*r,0], ring(.66*r,44,.61*r), .012*r)
    m.at([.45*r,.21*r,.439*r],[0,.76,0], () => bow(m,O,.49*r,band))
  })
}

export function cap(m: Workshop, p: P, r: number, body = ink) {
  m.at(p,O,() => {
    m.bead(ebony, [0,0,.49*r], [r*.827,.089*r,r*.801], 26, 7)
    m.turn(body,O,[[0,.767*r],[.27*r,.797*r],[.406*r,r],[.506*r,r],[.651*r,.861*r],[.69*r,.377*r]],36)
    m.hoop(gilt,[0,.26*r,0],.819*r,.038*r,36,7)
    m.hoop(ebony,[0,.063*r,0],.788*r,.053*r,36)
    rosette(m,[0,.403*r,.975*r],r*.155)
    m.tube(gilt, [[-.68*r,.19*r,.379*r],[0,.083*r,.823*r],[.68*r,.19*r,.379*r]], .037*r,8,18)
  })
}

/** A two-tone Oxford: stitched piping, brogue perforations, laces and
 * stacked leather sole. Origin is underneath the ankle. */
export function shoe(m: Workshop, p: P, r: number, leather = ink) {
  m.at(p,O,() => {
    m.block(coal, [0,.174*r,0], [1.46*r,.348*r,1.32*r],.053*r,.42*r)
    m.block(cocoa,[0,.354*r,.983*r],[1.594*r,.296*r,3.62*r],.068*r,.726*r)
    m.outline(tone(cocoa,1.4),[0,.36*r,.983*r],oval(1.601*r,3.626*r,.724*r,8),.037*r)
    m.bead(leather, [0,.655*r,1.052*r],[.789*r,.442*r,1.741*r],28,10)
    m.bead(ivory, [0,.905*r,.421*r],[.811*r,.682*r,.981*r],28,10)
    m.turn(leather,O,[[.551*r,.746*r],[1.244*r,.751*r],[1.528*r,.699*r],
      [1.592*r,.731*r],[1.586*r,.6*r],[1.37*r,.52*r,.39]],24,1.02)
    m.tube(gilt,sequence(19,i=>[.772*r*cos(pi*i/18),r*(.65+.427*sin(pi*i/18)),1.532*r]),.028*r)
    for (let i=1; i<12; i++) {
      const a = pi*i/12
      m.bead(coal, [r*.746*cos(a),r*(.659+.414*sin(a)),1.626*r], .038*r)
    }
    for (let i=0; i<4; i++) {
      const y = r*(1.52-.064*i), z = r*(.817+.123*i)
      m.tube(leather, [[-.35*r,y-.061*r,z],[0,y+.012*r,z],[.35*r,y-.068*r,z]], .036*r,6,6)
    }
  })
}

/** Width w, front to back .74w. Piped leather, foil tooling, spine bands
 * and a page block formed of individually recessed signatures. */
export function book(m: Workshop, p: P, w: number, h: number, cover = cherry) {
  const d = w*.74, c = Math.min(h*.15,w*.024)
  m.at(p,O,() => {
    for (const y of [.5*c,h-.5*c]) m.block(cover,[0,y,0],[w,c,d],c*.27,c*.69)
    m.block(cover,[-.475*w,.5*h,0],[w*.077,h,d],c*.389,c*.81)
    for (let i=0; i<7; i++) {
      const dy = (h-2*c)/7
      m.block(tone(ivory,i%2?.92:.811),[w*.022,c+dy*(i+.5),0],[w*.898,dy,d*(.896+.006*sin(i*4))],.076*dy)
    }
    for (const k of signs) for (const j of [.27,.396]) {
      m.block(gilt,[-w*.476,h*.5,d*k*j],[w*.085,h,c*.626],.159*c)
    }
    for (const s of [.831,.866]) m.outline(gilt,[0,h,0],oval(w*s,d*s,c*1.11),w*.0045)
    m.at([0,h,0],[-pi/2,0,0],()=>rosette(m,O,w*.091))
  })
}

/** A letter fastened with a fluted pool of wax. */
export function letter(m: Workshop, p: P, w: number, paper = ivory) {
  m.at(p,O,() => {
    m.block(paper,[0,.019*w,0],[w,.038*w,.649*w],.01*w)
    for(const k of signs) {
      m.rod(tone(paper,.579), [k*.494*w,.038*w,-.32*w], [0,.038*w,.08*w], .008*w)
      m.rod(tone(paper,.781), [k*.494*w,.038*w,.32*w], [.172*k*w,.038*w,-.058*w], .006*w)
    }
    m.flutes(cherry,[0,.038*w,.068*w],17,[[0,.094*w,.011*w],[.018*w,.094*w,.009*w],[.027*w,.076*w,0]])
    m.disc(cherry,[0,.057*w,.068*w],.076*w,.021*w,34)
    m.hoop(gilt,[0,.066*w,.068*w],.052*w,.005*w)
  })
}

/** Leather valise, with working space through the handle. */
export function valise(m: Workshop, p: P, w: number, leather = rosewood) {
  const h = .627*w, d = .394*w
  m.at(p,O,() => {
    m.block(leather,[0,h/2,0],[w,h,d],.038*w,.061*w)
    for (const k of signs) {
      const x = k*w*.308
      m.block(cocoa,[x,h/2+.0045*w,0],[.069*w,h+.009*w,d+.01*w],.02*w)
      m.block(gilt,[x,.68*h,d*.521],[.096*w,.11*w,.034*w],.01*w)
      m.block(bronze,[x,.68*h,d*.561],[.057*w,.071*w,.01*w],.005*w)
      m.bead(gilt,[x,.678*h,d*.588],.014*w)
      for(const j of signs) {
        m.block(brass,[k*.446*w,h*.5+j*(.5*h-.054*w),0],[.119*w,.108*w,d+.019*w],.027*w)
        m.bead(gilt,[k*.446*w,h*.5+j*(.5*h-.05*w),d*.527],.012*w)
      }
      for(let i=0; i<12; i++) for(const j of signs) {
        const y = h*(.062+i*.079)
        m.rod(straw,[x+j*.019*w,y,d*.515],[x+j*.019*w,y+.02*w,d*.515],.003*w)
      }
      m.disc(brass,[.153*w*k,h,0],.064*w,.046*w,16)
    }
    m.tube(cocoa, [[-.153*w,h,0],[-.15*w,h+.08*w,0],[0,h+.111*w,0],
      [.15*w,h+.08*w,0],[.153*w,h,0]],.03*w,10,21)
  })
}

export function note(m: Workshop, p: P, h: number, color = ebony) {
  m.at(p,O,() => {
    m.at(O,[0,0,.39],()=>m.bead(color,O,[.219*h,.144*h,.124*h],20,8))
    m.rod(color,[.164*h,0,0],[.164*h,h,0],.034*h)
    m.tube(color,[[.164*h,.968*h,0],[.218*h,.862*h,0],[.412*h,.696*h,0],[.386*h,.483*h,0]],
      [.044*h,.086*h,.052*h,.006*h],9,17)
  })
}

/** Double-sided, cupped petals around a seed head. Surface points toward +Z. */
export function flower(m: Workshop, p: P, r: number, petals = china, center = marigold, count = 12) {
  m.at(p,O,() => {
    m.bead(leafGreen, [0,0,-r*.107], [r*.352,r*.352,r*.187], 16,6)
    radial(count,(a,i) => m.at(O,[0,0,a],() => {
      const length = .879+.055*sin(i*4)
      m.at([0,r*.528,r*.014],[(i%2?.21:.103),.12,0],() => {
        m.bead(tone(petals,.93+.07*cos(i*5)),O,[r*2.093/count,r*length*.5,r*.088],12,7)
        m.tube(tone(petals,.719), [[0,-.34*r,.062*r],[0,0,.088*r],[0,.223*r,.081*r]],
          [.018*r,.009*r,.003*r],5,7)
      })
    }))
    m.bead(center, [0,0,.101*r],[.309*r,.31*r,.199*r],24,9)
    radial(14,a=>m.bead(tone(center,.796),[.24*r*cos(a),.24*r*sin(a),.219*r],r*.041))
    radial(8,a=>m.bead(tone(center,1.21),[.114*r*cos(a),.114*r*sin(a),.291*r],r*.043))
  })
}

/** Tapered foliage or plumes with a ridge and an embossed vein. */
export function frond(m: Workshop, p: P, h: number, w: number, color = leafGreen, curl = h*.24) {
  m.at(p,O,() => {
    for (const k of signs) m.patch(k>0 ? color : tone(color,.736),8,12,(u,v) => {
      const t = u*2-1, width = w*sin(pi*v)
      return [t*width,h*v,curl*v*v+width*(.264*t*t+k*.126*(1-t*t)),.79+.21*v-.088*cos(8*pi*v)]
    }, false, k<0)
    m.tube(tone(color,1.31),sequence(14,i=>{
      const v=i/13
      return [0,h*v,curl*v*v+.126*w*sin(pi*v)]
    }),[w*.066,w*.013],6)
  })
}
