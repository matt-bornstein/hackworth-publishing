import {
  O, bezel, blueSteel, brass, cherry, cos, disc, ebony, front, gilt, ink, jade, jewel, leaf, milk,
  nickel, oval, paper, pi, plate, radial, ring, rose, screw, sequence, signs, sin, tau, tone, umber,
  walnut, wire, type P, type Paint, type Workshop, type XY,
} from './bench'

/** Domed cloisonné work. Thin lips at both ends, a raised channel for
 * the wire, and a metal back (visible as the flower opens). */
export function petal(m:Workshop,p:Paint,l:number,w:number,curl=0) {
  const point=(u:number,v:number,k:number):P=>{
    const a=2*u-1,r=w*(.055+sin(pi*v)**.74)
    return [a*r,l*v,curl*v*v+.34*r*(1-a*a)+k*1.42]
  }
  for(const k of signs)m.patch(k>0?p:brass,8,14,(u,v)=>
    [...point(u,v,k),.78+.32*sin(pi*u),2*u*w,v*l],false,k<0)
  for(const i of [0,1,.5])
    m.tube(i===.5?gilt:rose,sequence(19,j=>point(i,j/18,i===.5?1:0)),i===.5?1.07:1.7,6)
  for(const i of [0,1])m.rod(gilt,point(0,i,0),point(1,i,0),1.62)
}

export function blossom(m:Workshop,at:P,p:Paint,r:number,n=7) {
  m.at(at,O,()=>{
    radial(n,(a,i)=>m.at(O,[.05*sin(a),0,a],()=>{
      m.bead(tone(p,i%2?1:.91),[0,.54*r,0],[r*.233,r*.5,r*.136],14,8)
      m.tube(gilt,[[0,0,0],[r*.049,.59*r,.14*r],[0,r,0]],r*.021,5,7)
    }))
    jewel(m,[0,0,.13*r],r*.34)
  })
}

/** The children find only the lattice. Preserve all twenty openings. */
export function skeleton(m:Workshop,l:number,w:number,p:Paint=leaf) {
  const point=(t:number,k:number):P=>[k*w*sin(pi*t)**.82,l*t,12*sin(pi*t)+4*k*t]
  for(const k of signs) {
    m.tube(p,sequence<P>(27,i=>point(i/26,k)),[1.9,2.7,.7],7)
    for(let i=0;i<10;i++) {
      const t=.105+.083*i,[x,y,z]=point(t,k)
      m.tube(brass,[point(t*.86-.07,0),[x*.6,y*.92,z+1],point(t,k)],[1.9,1,.51],6,8)
    }
  }
  m.tube(gilt,sequence<P>(28,i=>point(i/27,0)),[3,2.2,.64],8)
}

export function heart(m:Workshop,at:P,r:number,p:Paint=cherry) {
  m.at(at,O,()=>{
    const path=sequence<XY>(56,i=>{
      const a=tau*i/56
      return [r*(.92*sin(a)**3+.08*sin(a)),r*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16]
    })
    plate(m,p,0,.225*r,path)
    for(const k of signs)wire(m,gilt,k*.11*r,path,r*.049)
    for(const k of signs)m.bead(tone(p,1.14),[.48*k*r,.19*r,.08*r],[.45*r,.49*r,.13*r],17,9)
    jewel(m,[0,0,r*.11],.21*r)
  })
}

export function star(m:Workshop,at:P,r:number,p:Paint=gilt,n=5) {
  m.at(at,O,()=>{
    const edge=sequence<XY>(n*2,i=>[sin(i*pi/n)*r*(i%2?.41:1),cos(i*pi/n)*r*(i%2?.41:1)])
    plate(m,p,0,.15*r,edge)
    for(const k of signs) {
      wire(m,brass,k*.077*r,edge,r*.03)
      radial(n,a=>m.at(O,[0,0,a],()=>{
        m.rod(rose,[0,0,k*r*.16],[0,r*.96,k*r*.086],r*.08,.4)
      }))
    }
    jewel(m,[0,0,.13*r],r*.22,p===cherry?jade:cherry)
  })
}

export function scroll(m:Workshop,at:P,end:P,p:Paint=brass,r=2) {
  const [x,y,z]=at,dx=end[0]-x,dy=end[1]-y,dz=end[2]-z
  m.tube(p,[at,...sequence<P>(41,i=>{
    const a=tau*i/40*1.42,k=.55*(1-i/40)
    return [x+dx-k*(dx*cos(a)+dy*sin(a)),y+dy-k*(dy*cos(a)-dx*sin(a)),z+dz*(i+1)/41]
  })],[r,r*.73,r*.45],7)
}

export function coil(m:Workshop,at:P,r:number,h:number,n=7,wireRadius=2.8) {
  // The specified height is measured over the ends, not between the wire
  // centres. Both ends seat on the stops even when the spring compresses.
  const w=Math.min(wireRadius,h/(2*n+3))
  m.at(at,O,()=>{
    m.tube(nickel,sequence<P>(n*21+1,i=>
      [r*sin(i*tau/21),w+(h-2*w)*i/(n*21),r*cos(i*tau/21)]),w,8)
    for(const y of [w,h-w])m.bead(nickel,[0,y,r],w,10,6)
  })
}

export function spoked(m:Workshop,r:number,p:Paint=cherry,n=12) {
  bezel(m,ebony,O,r*.943,r*.057,48)
  bezel(m,p,O,r*.87,r*.056,48)
  for(const k of signs)bezel(m,brass,[0,0,k*r*.047],r*.908,r*.018,48)
  radial(n,(a,i)=>m.at(O,[0,0,a],()=>{
    m.turn(i%2?brass:rose,O,[[.1*r,.058*r],[.17*r,.038*r],[.28*r,.047*r],
      [.36*r,.03*r],[.71*r,.019*r],[.82*r,.045*r],[.87*r,.041*r]],9)
    m.bead(gilt,[0,.86*r,.053*r],r*.031)
  }))
  disc(m,blueSteel,O,.19*r,.24*r,26)
  jewel(m,[0,0,.123*r],.143*r,p)
}

export function shoe(m:Workshop,at:P,l:number,p:Paint) {
  const sole=sequence<XY>(40,i=>{
    const x=sin(i*tau/40)
    return [l*x*.5,l*cos(i*tau/40)*(.19+.043*x+.03*cos(4*x))]
  })
  m.at(at,O,()=>{
    m.mould(ebony,O,[[0,sole],[l*.054,sole]])
    m.outline(brass,[0,l*.041,0],sole,l*.017,7)
    m.bead(p,[l*.1,l*.141,0],[l*.398,l*.115,l*.177],34,12)
    m.at([-l*.218,0,0],[0,0,.051],()=>{
      m.turn(p,O,[[.045*l,.245*l],[.22*l,.247*l],[.328*l,.17*l],
        [.454*l,.19*l],[.46*l,.145*l],[.17*l,.125*l,.42]],34,.79,false)
      const rim=ring(l*.18,36,l*.138)
      m.outline(gilt,[0,.454*l,0],rim,.021*l,7)
      for(let i=0;i<31;i++) {
        const a=tau*i/31
        m.bead(paper,[.188*l*cos(a),.418*l,.149*l*sin(a)],.008*l)
      }
    })
    m.at([.048*l,.242*l,0],[0,0,-.24],()=>{
      m.block(umber,O,[.15*l,.065*l,.36*l],.018*l)
      m.outline(gilt,[0,.042*l,0],oval(.113*l,.245*l,.032*l),.018*l,8)
      m.rod(brass,[0,.059*l,0],[.076*l,.058*l,0],.011*l)
    })
  })
}

export function hat(m:Workshop,at:P,r:number,p:Paint=ink,band:Paint=cherry) {
  m.at(at,O,()=>{
    m.turn(p,O,[[0,1.16*r],[.04*r,1.26*r],[.09*r,1.23*r],[.1*r,.73*r],[.3*r,.71*r],
      [.77*r,.66*r],[1.36*r,.784*r],[1.45*r,.755*r],[1.48*r,.68*r]],44,.87)
    m.turn(band,O,[[.122*r,.737*r],[.347*r,.717*r]],44,.876,false)
    for(const [y,w] of [[.063,1.24],[.14,.734],[.33,.718],[1.44,.76]])
      m.outline(gilt,[0,r*y,0],ring(w*r,48,w*r*.878),r*.012,7)
    for(const k of signs)m.at([k*.164*r,.24*r,.626*r],[0,.23*k,.09*k],()=>{
      m.bead(band,O,[.16*r,.108*r,.068*r],18,8)
      m.rod(gilt,[-.13*r,0,.035*r],[.13*r,0,.035*r],.012*r)
    })
    jewel(m,[0,.227*r,.68*r],.091*r)
  })
}

export function acorn(m:Workshop,r:number) {
  m.turn(walnut,O,[[-1.42*r,0],[-1.21*r,.56*r],[-.73*r,.81*r],[-.25*r,.88*r],
    [.18*r,.84*r],[.4*r,.7*r],[.51*r,0]],36)
  m.turn(brass,O,[[.12*r,.89*r],[.26*r,r],[.61*r,.93*r],[.91*r,.63*r],[1.06*r,.25*r]],36)
  m.hoop(gilt,[0,r*.19,0],.943*r,.067*r,36,8)
  // Individually chased scales and a shank with a real hole for a chain.
  for(let j=0;j<5;j++)radial(16,a=>m.at([0,(.314+.162*j)*r,0],[.08, a+j*.2,0],()=>{
    m.bead(j%2?rose:brass,[0,0,r*(.978-.024*j*j)],[.178*r,.159*r,.087*r],10,5)
  }))
  bezel(m,brass,[0,r*1.17,0],.24*r,.082*r,22)
}

export function thimble(m:Workshop,r:number) {
  const h=2.34*r
  m.turn(nickel,O,[[.04*r,.871*r],[0,r],[.31*r,.97*r],[.9*h,.772*r],[.96*h,.686*r],[h,.55*r]],40,1,false)
  m.disc(gilt,[0,h,0],.55*r,.04*r)
  m.turn(umber,O,[[h*.96,.62*r],[.06*r,.88*r]],32,1,false)
  for(const [y,w] of [[.04,.978],[.28,.963],[.412,.942],[2.134,.76]])
    m.hoop(brass,[0,y*r,0],w*r,.043*r,32)
  for(let j=0;j<6;j++)radial(15,a=>m.at([0,(.568+j*.257)*r,0],[0,a+j*.21,0],()=>{
    bezel(m,blueSteel,[0,0,r*(.94-.029*j)],.076*r,.016*r,11)
  }))
}

// A long-cloth Newfoundland, in profile or turned towards a child. The
// caller supplies the jaw pivot and tilt, never a reader-facing target.
export function nurse(m:Workshop,r:number) {
  const p=ebony
  m.bead(p,O,[r*.93,r,r*.87],32,16)
  for(const k of signs) {
    m.at([k*r*.8,.22*r,0],[.28,.16*k,k*.24],()=>{
      m.bead(p,O,[.32*r,.73*r,.36*r],22,13)
      for(let i=-3;i<=3;i++)m.tube(i%2?ink:p,[[i*.066*r,.49*r,.16*r],[i*.09*r,.08*r,.35*r],
        [i*.089*r,-.33*r,.27*r],[i*.084*r,-.76*r,.018*r]],[r*.031,r*.096,r*.014],7,13)
    })
    m.at([.382*k*r,.173*r,.777*r],[0,.3*k,0],()=>{
      m.bead(rose,O,[.176*r,.189*r,.093*r],18,11)
      jewel(m,[0,0,.066*r],.127*r,ink)
      m.bead(milk,[-.032*r,.056*r,.166*r],.034*r)
      m.tube(walnut,[[-.19*r,.19*r,0],[0,.27*r,.037*r],[.17*r,.19*r,0]],
        [.017*r,.067*r,.013*r],9,11)
    })
    m.bead(walnut,[k*r*.227,-.29*r,.89*r],[r*.377,r*.357,r*.45],24,12)
    for(let i=0;i<5;i++)m.bead(ebony,[k*(.298+.087*cos(i*4))*r,(-.28-.057*i)*r,1.302*r],.02*r)
  }
  m.bead(ink,[0,-.151*r,1.29*r],[.269*r,.165*r,.146*r],24,12)
  for(const k of signs)m.bead(blueSteel,[.113*k*r,-.146*r,1.412*r],[.064*r,.042*r,.022*r],15,7)
  m.at([0,.766*r,0],[0,0,-.12],()=>{
    m.bead(paper,O,[r*.74,r*.342,r*.679],28,12)
    radial(24,a=>m.at(O,[0,a,0],()=>m.bead(milk,[0,0,.683*r],[r*.106,r*.13,r*.093],12,6)))
    m.hoop(cherry,[0,r*.133,0],.677*r,.03*r,32)
  })
}

// Clover-ended lobe sewn over a sprung brass centre. Longest axis X.
export function bow(m:Workshop,r:number,p:Paint=cherry) {
  for(const k of signs)m.at(O,[0,k<0?pi:0,0],()=>{
    const outline:XY[]=sequence(36,i=>{
      const x=.5+.49*sin(tau*i/36)
      return [r*x,r*(.074+.37*x)*cos(tau*i/36)]
    })
    plate(m,p,0,.17*r,outline)
    for(const side of signs) {
      wire(m,gilt,.086*side*r,outline,r*.016)
      for(let j=-2;j<=2;j++)m.tube(tone(p,1.32),[[.088*r,0,.083*side*r],[.41*r,.039*j*r,.124*side*r],
        [.79*r,.072*j*r,.09*side*r]],[.029*r,.017*r,.002*r],6,9)
    }
  })
  m.bead(p,O,[r*.186,r*.206,r*.16],22,11)
  jewel(m,[0,0,r*.138],r*.121,p)
}

export function bobbin(m:Workshop,at:P,r:number,h:number,p:Paint) {
  m.at(at,O,()=>{
    for(const [y,k] of [[5,-1],[h-5,1]]) {
      m.disc(walnut,[0,y,0],r,10,32)
      m.hoop(gilt,[0,y,0],r,1.8,32)
      m.disc(rose,[0,y+6*k,0],r*.38,3,24)
    }
    m.disc(p,[0,h/2,0],r*.82,h-18,26)
    m.tube(tone(p,1.32),sequence<P>(397,i=>{
      const a=i*tau/22
      return [.817*r*sin(a),11+(h-22)*i/396,.817*r*cos(a)]
    }),1.94,6)
  })
}

export function clock(m:Workshop,at:P,r:number) {
  m.at(at,O,()=>{
    disc(m,walnut,O,r,26,52)
    disc(m,paper,[0,0,14],r*.883,5,52)
    bezel(m,gilt,[0,0,15],r*.926,r*.062,52)
    bezel(m,brass,[0,0,17],r*.707,r*.013,52)
    radial(60,(a,i)=>m.at(O,[0,0,a],()=>{
      m.rod(i%5?blueSteel:ink,[0,r*(i%5?.806:.73),17],[0,r*.86,17],i%5?.9:2.1)
      if(i%5===0)m.bead(i%15?brass:cherry,[0,.604*r,17],[.039*r,.066*r,.025*r])
    }))
    for(const k of signs)screw(m,[k*r*.32,0,16],3.2)
  })
}

export function pointer(m:Workshop,l:number,p:Paint) {
  const outline:XY[]=[[0,-23],[-7,-15],[-4,.69*l],[-10,.754*l],[0,l],[10,.754*l],[4,.69*l],[7,-15]]
  plate(m,p,0,4,outline)
  wire(m,gilt,2,outline,.8)
  jewel(m,[0,0,2],9,p)
}

export function wavelet(m:Workshop,at:P,w:number,h:number,p:Paint) {
  m.at(at,O,()=>{
    const crest=sequence<XY>(61,i=>[(i/60-.5)*w,h*(.48+.22*sin(tau*i/20)+.15*cos(tau*i/10))])
    plate(m,p,0,10,[[w/2,0],[-w/2,0],...crest])
    m.tube(milk,crest.map(([x,y])=>[x,y,4]),3.6,7)
    for(let i=0;i<3;i++)m.at([w*(i-1)/3,.55*h,6],front,()=>{
      m.tube(gilt,sequence<P>(23,j=>{
        const t=j/22,a=tau*1.12*t
        return [(1-t)*w/9*cos(a),0,(1-t)*h*.357*sin(a)]
      }),1.7,7)
    })
  })
}
