import {
  O, bezel, bright, bronze, cos, disc, gold, jewel, oval, part, pi, plate, radial, ring,
  screw, sequence, signs, sin, steel, wire, type Group, type P, type Paint, type Workshop, type XY,
} from './bench'

// The pitch circle, not the tips, sets the distance between arbors. Sample
// each involute on both sides of the tooth, leaving a little backlash.
function teeth(r:number,n:number) {
  const unit=2*r/n, foot=r-1.23*unit, tip=r+.94*unit, base=r*cos(pi/9)
  const roll=(x:number)=>Math.sqrt((x/base)**2-1)-Math.acos(base/x)
  const half=.481*pi/n+roll(r), path:XY[]=[]
  const flank=sequence<XY>(6,i=>{
    const radius=Math.max(base,foot+.12*unit)+(tip-Math.max(base,foot+.12*unit))*i/5
    return [radius,half-roll(radius)]
  })
  radial(n,a=>{
    const point=(q:number,t:number)=>path.push([q*cos(a+t),q*sin(a+t)])
    point(foot,-pi/n)
    point(foot,-flank[0][1]-.07*pi/n)
    for(const [q,t] of flank)point(q,-t)
    for(let i=flank.length-1;i>=0;i--)point(...flank[i])
    point(foot,flank[0][1]+.07*pi/n)
  })
  return path
}

export function wheel(m:Workshop,r:number,n:number,p:Paint=gold,depth=10) {
  const inner=Math.min(.78,1-3.26/n)*r, size=Math.max(22,n*2)
  plate(m,p,0,depth,teeth(r,n),[ring(inner,size)])
  disc(m,bronze,O,r*.216,depth+5)
  for(const k of signs) {
    bezel(m,bright,[0,0,k*depth/2],inner+.028*r,r*.014,size)
    bezel(m,p,[0,0,k*(depth/2+2)],r*.181,r*.028,24)
  }
  radial(n<19?4:6,(a,i)=>m.at(O,[0,0,a],()=>{
    const mid=(inner+r*.154)/2
    m.tube(p,[[r*.132,0,0],[mid,.054*r,0],[inner+r*.038,.012*r,0]],
      [r*.084,Math.min(.04*r,depth*.4),r*.063],9,10)
    for(const k of signs)m.tube(bright,[[r*.156,0,k*r*.078],[mid,.051*r,k*Math.min(.04*r,.4*depth)],
      [inner,0,k*depth*.44]],.013*r,5,9)
    if(n>=24)screw(m,[inner+.055*r,.012*r,(i%2?1:.99)*depth/2],.025*r)
  }))
}

/** Place the second gear's tooth space opposite the first one's tooth
 * centre, even for an odd tooth count or an oblique line of centres. */
export function mate(angle:number,n:number,other:number,bearing:number) {
  return bearing+pi+pi/other-(angle-bearing)*n/other
}

export function pinion(parent:Group,name:string,at:P,r:number,n:number,p:Paint=steel) {
  return part(parent,name,at,m=>{
    wheel(m,r,n,p)
    jewel(m,[0,0,7.5],r*.13)
    m.at([0,0,-8],[0,pi,0],()=>screw(m,O,r*.118))
  })
}

/** Eccentric on the face of a going wheel. The roller centre is 26 mm
 * in front of the pitch plane. The yoke or rod runs on that roller. */
export function crank(m:Workshop,r:number,n:number,throwRadius:number) {
  wheel(m,r,n)
  disc(m,steel,[0,0,8],12,12)
  m.at([throwRadius/2,0,13],[pi/2,0,0],()=>{
    m.block(bronze,O,[throwRadius+25,8,22],1.6,10)
    m.rod(bright,[-throwRadius/2,4,0],[throwRadius/2,4,0],1.3)
  })
  disc(m,steel,[throwRadius,0,26],6,20)
  disc(m,gold,[throwRadius,0,35],10,3)
  jewel(m,[throwRadius,0,36.5],6)
}

export function yoke(m:Workshop,at:P,r:number,bridge=false) {
  const width=2*r+14
  m.at(at,O,()=>{
    const slot=oval(width,12.4,6.2,8)
    plate(m,steel,0,10,oval(width+18,30,15,9),[slot])
    wire(m,bright,5,oval(width+2,14.4,7.2,8),.63)
    for(const k of signs)screw(m,[k*(r+10.5),0,5])
    // A centre take-off must cross above the head of the eccentric pin.
    if(bridge) {
      for(const k of signs)m.rod(bronze,[0,12.5*k,4],[0,12.5*k,23],2.4)
      m.block(gold,[0,0,23],[9,29,5],1,3)
    }
  })
}
