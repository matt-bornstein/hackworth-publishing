import {
  O, brass, bronze, cherry, china, coal, cos, ebony, front, gilt, ink, ivory, jade, marigold,
  oval, pi, radial, ring, rosewood, rosette, screw, sequence, silver, signs, sin, tone, type P, type Paint, type Workshop,
} from './clockwork'

/** Machined face for a round timepiece. Recessed enamel, applied gilt
 * indices, minutes, separate hands and engraved case back. */
export function watch(m: Workshop, p: P, r: number, hour: number, minute: number, body = brass) {
  m.at(p,front,() => {
    m.turn(body,O,[[-.377*r,.817*r],[-.311*r,.961*r],[-.241*r,r],[.191*r,r],
      [.249*r,.977*r],[.291*r,.921*r],[.277*r,.824*r]],56)
    m.flutes(body,O,56,[[-.199*r,1.008*r,0],[-.144*r,1.037*r,.028*r],
      [.11*r,1.037*r,.029*r],[.15*r,1.009*r,0]],.032)
    m.disc(ivory,[0,.271*r,0],.893*r,.048*r,56)
    m.hoop(gilt,[0,.285*r,0],.919*r,.048*r,56,10)
    m.hoop(rosewood,[0,.293*r,0],.866*r,.012*r,54)
    m.hoop(brass,[0,.298*r,0],.608*r,.012*r,54)
    m.hoop(bronze,[0,-.367*r,0],.723*r,.035*r,48)
    radial(60,(a,i) => m.at(O,[0,-a,0], () => {
      m.block(ink,[0,.3*r,-r*.791],[r*(i%5?.017:.04),r*.011,r*(i%5?.057:.119)])
      if (!(i%5)) m.bead(gilt,[0,.309*r,-r*.666],[.042*r,.018*r,.051*r],12,5)
    }))
    for (const [a,length,y] of [[(hour+minute/60)*pi/6,.53,.32],[minute*pi/30,.716,.368]]) {
      m.at([0,y*r,0],[0,-a,0],() => {
        m.rod(ink, [0,0,.151*r],[0,0,-length*r],.044*r,.014*r,9)
        m.hoop(ink,[0,0,-length*.701*r],.065*r,.017*r,16)
        m.bead(gilt,[0,0,.132*r],.046*r,12,6)
      })
    }
    m.disc(brass,[0,.366*r,0],.079*r,.15*r,24)
    screw(m,[0,.443*r,0],.046*r,gilt)
  })
  m.at([p[0],p[1],p[2]-.383*r],[0,pi,0],()=>rosette(m,O,r*.403))
}

/** Enamel saucer with a scalloped gilt border. Basin height .09 r. */
export function saucer(m: Workshop, p: P, r: number, color = china, trim = jade) {
  m.at(p,O,() => {
    m.turn(color,O,[[0,.487*r],[.036*r,.533*r],[.076*r,.751*r],[.173*r,.988*r],
      [.193*r,r],[.199*r,.949*r],[.109*r,.744*r],[.09*r,.53*r]],60)
    m.hoop(gilt,[0,.193*r,0],.993*r,.014*r,60,7)
    m.hoop(trim,[0,.105*r,0],.648*r,.012*r,50)
    m.hoop(gilt,[0,.094*r,0],.578*r,.007*r,48)
    radial(24,a=>m.at(O,[0,a,0],() => {
      m.at([0,.149*r,.831*r],[-.39,0,0],()=> {
        m.bead(trim,O,[.029*r,.011*r,.071*r],10,5)
        m.bead(gilt,[0,.011*r,.019*r],r*.018)
      })
    }))
  })
}

/** Height = radius. Handle to the right. */
export function cup(m: Workshop, p: P, r: number, color = china, band = ink, liquor?: Paint) {
  m.at(p,O,() => {
    m.turn(color,O,[[0,.503*r],[.046*r,.492*r],[.12*r,.394*r],[.175*r,.561*r],
      [.25*r,.699*r],[.49*r,.873*r],[.891*r,.937*r],[r,.981*r],[r,.926*r],
      [.872*r,.882*r],[.491*r,.804*r],[.27*r,.649*r],[.173*r,.382*r]],52)
    m.hoop(gilt,[0,r,0],.959*r,.027*r,52,8)
    m.hoop(gilt,[0,.048*r,0],.489*r,.021*r,36)
    m.hoop(band,[0,.819*r,0],.935*r,.028*r,50)
    m.hoop(gilt,[0,.761*r,0],.919*r,.013*r,46)
    radial(18,(a,i) => m.at(O,[0,a,0],() => {
      m.at([0,.535*r,.873*r],[.201,0,0],()=> {
        m.bead(i%2?band:gilt,O,[.041*r,.131*r,.022*r],12,5)
        m.bead(gilt,[0,.179*r,0],r*.023)
      })
    }))
    m.tube(color, [[.886*r,.813*r,0],[1.26*r,.881*r,0],[1.37*r,.714*r,0],
      [1.24*r,.468*r,0],[.944*r,.289*r,0],[.719*r,.277*r,0]], [.093*r,.073*r,.055*r,.091*r],12,25)
    m.bead(gilt,[1.134*r,.937*r,0],[.151*r,.044*r,.055*r],18,6)
    if(liquor) m.disc(liquor,[0,.862*r,0],.881*r,.014*r,52)
  })
}

export function spoon(m: Workshop,p: P,h: number, metal = silver) {
  m.at(p,O,() => {
    m.bead(metal,[0,.112*h,0],[.046*h,.112*h,.019*h],24,8)
    m.tube(metal,[[0,.069*h,0],[0,.32*h,0],[0,.7*h,0],[0,.799*h,.024*h]],
      [.035*h,.021*h,.019*h,.031*h],10,16)
    for (const k of signs) m.patch(metal,18,14,(u,v)=>{
      const t = 2*u-1, width=.09*h*sin(pi*v)**.61
      return [width*t,h*(.719+.281*v),width*(.434*t*t-.42+.051*k),.906+.082*v]
    },false,k<0)
    rosette(m,[0,.083*h,.017*h],.027*h,gilt)
  })
}

/** Fluted candlestick telephone with a hook and separate hanging receiver.
 * The hook is at x=-.56h, y=.76h. */
export function telephone(m: Workshop, p: P, h: number, color = ebony) {
  m.at(p,O,() => {
    m.turn(color,O,[[0,.363*h],[.041*h,.389*h],[.093*h,.338*h],[.143*h,.239*h],
      [.161*h,.177*h],[.191*h,.135*h],[.219*h,.09*h],[.768*h,.089*h],[.82*h,.147*h],
      [.881*h,.134*h],[.893*h,.069*h]],44)
    m.flutes(brass,O,19,[[.215*h,.096*h,0],[.25*h,.109*h,.017*h],
      [.668*h,.109*h,.017*h],[.724*h,.098*h,0]],.179)
    for (const [y,r] of [[.048,.381],[.139,.241],[.213,.109],[.274,.107],[.688,.112],[.821,.147]])
      m.hoop(gilt,[0,y*h,0],r*h,.012*h,40,7)
    m.bead(color,[0,.924*h,0],[.159*h,.149*h,.138*h],32,12)
    m.at([0,.93*h,.061*h],[1.199,0,0],()=> {
      m.turn(brass,O,[[0,.094*h],[.104*h,.089*h],[.162*h,.106*h],
        [.226*h,.158*h],[.263*h,.219*h],[.282*h,.234*h],[.277*h,.194*h],
        [.244*h,.148*h],[.156*h,.083*h],[.129*h,.071*h,.48]],40)
      m.hoop(color,[0,.279*h,0],.223*h,.027*h,40,8)
      m.disc(ebony,[0,.146*h,0],.078*h,.009*h,26)
      radial(8,a=>m.bead(bronze,[.061*h*cos(a),.151*h,.061*h*sin(a)],.012*h))
    })
    m.tube(gilt,[[0,.667*h,0],[-.208*h,.669*h,0],[-.35*h,.736*h,0],[-.444*h,.736*h,0]],
      [.066*h,.036*h,.021*h,.024*h],9,18)
    for (const k of signs) {
      m.tube(gilt,[[-.389*h,.733*h,0],[-.491*h,.736*h,.067*k*h],
        [-.61*h,.735*h,.087*k*h],[-.668*h,.771*h,.079*k*h]],.021*h,9,16)
      m.bead(gilt,[-.666*h,.771*h,.079*k*h],.031*h,12,6)
    }
    m.tube(coal,[[-.11*h,.17*h,0],[-.381*h,.063*h,-.123*h],[-.651*h,.223*h,-.151*h],
      [-.692*h,.671*h,-.16*h],[-.571*h,.909*h,-.056*h],[-.56*h,.804*h,0]],
      .016*h,10,64,false,h*.15)
  })
}

export function receiver(m: Workshop,p: P,h: number,color = ebony) {
  m.at(p,O,() => {
    m.turn(color,O,[[-.466*h,.142*h],[-.403*h,.157*h],[-.37*h,.122*h],[-.331*h,.111*h],
      [-.083*h,.062*h],[0,.054*h],[.011*h,.104*h],[.072*h,.096*h],[.093*h,.052*h]],36)
    for(const [y,r] of [[-.449,.143],[-.363,.118],[-.076,.062],[.028,.102]]) {
      m.hoop(brass,[0,y*h,0],r*h,.012*h,28)
    }
    m.disc(bronze,[0,-.47*h,0],.072*h,.011*h)
  })
}

/** Wheel face toward +Z. Gaps between paired spokes, chevron tread. */
export function wheel(m: Workshop,p: P,radius: number,hub = cherry,wood = false) {
  const r = wood ? radius : radius/1.022 // tyre, including the raised tread
  m.at(p,front,() => {
    const tire = wood ? rosewood : coal
    m.hoop(tire,O,.861*r,.139*r,48,11)
    m.hoop(hub,O,.727*r,.058*r,42,7)
    for(const k of signs) {
      m.hoop(wood?brass:ivory,[0,k*.117*r,0],.823*r,.022*r,44,6)
      radial(12,a=>m.at(O,[0,a,0],()=>{
        m.rod(wood ? hub : silver,[0,k*.126*r,.15*r],[.142*r*k,.012*r,.714*r],.027*r,.016*r)
      }))
    }
    m.disc(hub,O,.209*r,.36*r,24)
    m.disc(brass,[0,.206*r,0],.154*r,.076*r,24)
    screw(m,[0,.244*r,0],.088*r,gilt)
    if(!wood) radial(36,a=>m.at(O,[0,a,0],()=> {
      m.tube(tone(coal,1.411), [[-.026*r,-.105*r,.949*r],[.043*r,0,.999*r],[-.026*r,.105*r,.949*r]],
        .021*r,5,4)
    }))
  })
}

/** Interlaced willow. Origin at the basket's bottom, open at y=h. */
export function basket(m: Workshop, p: P, r: number, h: number) {
  m.at(p,O,() => {
    m.turn(rosewood,O,[[0,.739*r],[.091*h,.751*r],[.944*h,.968*r],
      [.986*h,.947*r],[.16*h,.697*r,.48]],36,.77)
    radial(24,a=>m.rod(brass,[.749*r*sin(a),.041*h,.577*r*cos(a)],
      [r*sin(a),h,.77*r*cos(a)],.027*r))
    const count = Math.round(h/r*17)
    for (let j=0;j<count;j++) {
      const t = (j+.5)/count
      m.tube(tone(marigold,.59+.106*sin(j*5)),sequence(72,i => {
        const a = i*pi/36, w = r*(.764+.244*t+.023*cos(12*a+pi*j))
        return [w*sin(a), h*t, w*.77*cos(a)]
      }),h/count*.514,5,0,true)
    }
    m.outline(brass,[0,h,0],ring(r,44,r*.77),.043*r,8)
  })
}

/** Button-back settee. Seat height .283w. */
export function sofa(m: Workshop,p: P,w: number,fabric: Paint) {
  m.at(p,O,() => {
    for(const k of signs) for(const j of signs) {
      m.turn(rosewood,[k*.409*w,0,j*.146*w],[[0,.029*w],[.034*w,.036*w],[.068*w,.022*w],
        [.094*w,.039*w],[.14*w,.036*w]],16)
      m.hoop(gilt,[k*.409*w,.02*w,j*.146*w],.033*w,.006*w)
    }
    m.block(rosewood,[0,.159*w,0],[.938*w,.108*w,.411*w],.025*w,.065*w)
    m.outline(gilt,[0,.164*w,0],oval(.938*w,.411*w,.066*w),.008*w,6)
    m.block(fabric,[0,.242*w,.011*w],[.866*w,.102*w,.429*w],.037*w,.074*w)
    m.outline(tone(fabric,1.481),[0,.237*w,.011*w],oval(.861*w,.431*w,.074*w),.008*w)
    m.block(fabric,[0,.367*w,-.166*w],[.898*w,.416*w,.146*w],.066*w,.079*w)
    for(const k of signs) m.at([k*.433*w,.37*w,0],front,()=>{
      m.turn(fabric,O,[[-.19*w,.08*w],[.169*w,.091*w],[.199*w,.079*w],[.207*w,.046*w]],32)
      m.hoop(gilt,[0,.195*w,0],.079*w,.006*w)
      m.bead(brass,[0,.209*w,0],w*.024,14)
    })
    for(let j=0;j<3;j++) for(let i=0;i<7-j%2;i++){
      const x = (i-3+.5*(j%2))*.106*w, y = (.339+j*.071)*w
      m.bead(tone(fabric,.59),[x,y,-.094*w],[.021*w,.018*w,.009*w],12,6)
      m.bead(gilt,[x,y,-.087*w],.009*w,10,5)
      for(const k of signs) m.rod(tone(fabric,1.117),[x,y,-.094*w],
        [x+k*.047*w,y+.03*w,-.091*w],w*.0027,w*.005)
    }
  })
}
