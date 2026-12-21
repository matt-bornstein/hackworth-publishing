import { tone } from '../../../furniture/finishes'
import { mix, pi, sequence, signs, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { half, random } from '../../../world/workshop'
import { bark, clamp, loam, soil, type Lodge } from './atelier'
import { buttress, root } from './bark'
import { shafts, splay } from './passages'

const { abs, atan2, ceil, cos, hypot, max, sin } = Math

export const poolX = 9.02, poolZ = -2.12
export function reach(x: number,z: number) {
  const a = (x-poolX)/1.92,b = (z-poolZ)/1.78,t = atan2(b,a)
  return hypot(a,b)/(1+.046*sin(7*t)+.054*cos(3*t)+.025*sin(13*t))
}

/** No tiled platform over the pool. The trampled earth continues into
 * the water, with a steep cut bank and a second, softer shelf below it. */
function ground(m: Detail, left: number, right: number, back: number, front: number, spacing: number) {
  m.patch(soil,ceil((right-left)/spacing),ceil((front-back)/spacing),(u,v)=>{
    const x = mix(left,right,u), z = mix(back,front,v)
    const r = reach(x,z)
    const churn = .4*cos(x*13.4+sin(z*11.3))+.23*sin(19*x-z*8)+.17*cos(43*z+12*x)
    const h = -.76*clamp((1-r)*2.95)-.12*clamp((.68-r)*2)
    const depth = h+churn*(r<.9?.039:.0032)
    const foot = .86+.19*churn-.43*clamp((1.12-r)*5)
    return [x,depth,z,foot,x,-z]
  },false,true)
}

type Gap = [start: number, end: number, height: number, sill?: number]

/** Along a bank, distances are surveyed in increasing world X or Z.
 * Cut the shell around the actual passages before adding roots, not
 * a dark picture of a hole on a solid wall. Always face into the room. */
function bank(lodge: Lodge, face: number, yaw: number, from: number, to: number, gaps: Gap[] = []) {
  const across = abs(yaw)===half, dir = across ? -sin(yaw) : cos(yaw)
  const base: P = across ? [face,0,0] : [0,0,face]
  const inside = abs(face)<6
  lodge.draw(lodge.s.fixed,'Tool-cut bank',m=>{
    const run = (a: number,b: number,low: number,high: number) => {
      if (b<=a) return
      const w = max(2,ceil((b-a)*9)), h = max(2,ceil((high-low)*9))
      m.patch(loam,w,h,(u,v)=>{
        const t=mix(a,b,u), y=mix(low,high,v), origin=t+face*1.17
        const seam = .41*sin(7.7*origin+cos(4*y))+.31*sin(9.64*y+origin)+.15*cos(29*y-t*23)
        const silt = .058*cos(6*y+origin*.77)+.061*sin(t*2.7+y)+.038*seam
        const vault = .43*clamp((y-2.45)/1.5)**2
        const z = (inside?.26:.82)*silt+vault
        return [dir*t,y,z,.79+.15*seam+.09*cos(3*origin+y),t,y]
      },false,dir<0)
    }
    let a=from
    for (const [lo,hi,top,sill] of gaps) {
      run(a,lo,-.09,4.19)
      if (sill) run(lo,hi,-.09,sill)
      run(lo,hi,top,4.19)
      a=hi
    }
    run(a,to,-.09,4.19)
  },base,yaw)
}

/** A shallow dome over the dance and pitched caves beyond. The vault is
 * modelled from below: no sun leak at the join between adjacent galleries. */
function vault(lodge: Lodge, left: number,right: number,back: number,front: number,
  shape: 'room'|'aisle'|'run'|'mouth') {
  lodge.draw(lodge.s.fixed,'Interlocking roof · '+shape,m=>{
    m.patch(tone(soil,.66),ceil((right-left)*11),ceil((front-back)*11),(u,v)=>{
      const x = mix(left,right,u), z = mix(back,front,v)
      const a = 2*u-1,b = 2*v-1
      const grit = .057*sin(7*x+.34*cos(9*z))+.045*cos(8*z+sin(15*x+z))+.019*sin(19*x+7*z)
      const height = shape==='room' ? 3.03+1.48*(1-a*a)*(1-b*b)
        : shape==='aisle' ? 2.67+1.04*(1-a**4)+.114*sin(1.9*z)
        : shape==='run' ? 2.62+.74*(1-b**4) : 2.424+.332*(1-b*b)
      return [x,height+grit,z,.81+grit*1.14,x,z]
    })
  })
}

function rib(m: Detail, variant: number) {
  const rand = random(791+variant)
  const at = (v: number): P => {
    const y=-1.33*(2*v-1)**2
    return [v*8.92-4.46,y+.086*sin(16*v+variant),.132*cos(11*v+variant)]
  }
  root(m,sequence(14,i=>at(i/13)),[.24,.161,.139,.121,.157,.191,.253],variant,bark,79)
  for (const k of signs) {
    const atY=(u: number): P=>{
      const [x,y,z]=at(u)
      return [x,y-.094*k*cos(34*u),z+.134*k*sin(34*u)]
    }
    root(m,sequence(21,i=>atY(i/20)),[.079,.051,.042,.033,.083],k+7,bark,67)
  }
  for(let i=0;i<9;i++) {
    const t=.086+.84*rand(), [x,y,z] = at(t),d=i%2?1:-1
    root(m,[[x,y,z],[x-.238,y+.037,z+d*.266],[x-.118,y+.091,z+d*.507],
      [x+.311*rand(),y+.366,z+d*.803]],[.065,.043,.032,.016],i,bark,14)
  }
}

function crossing(m: Detail) {
  // Forked boles form the returns of the two side passages. The lowest
  // projecting spring under the crown is still over two metres up.
  root(m,[[-1,-.085,0],[-.982,.857,0],[-.92,1.92,.063],[-.74,2.206,.064],
    [-.487,2.382,.051],[0,2.47,.02],[.616,2.348,.042],[.891,2.041,.072],
    [.96,1.62,.02],[.97,.603,-.056],[.99,-.13,0]],
  [.179,.137,.158,.124,.114,.157,.149,.196],4,bark,83)
  for(const k of signs) {
    root(m,[[k*.921,1.62,.073],[k*1.072,1.964,.095],[k*1.24,2.39,.023],
      [k*1.766,2.672,-.076]],[.081,.127,.092,.027],k,bark,23)
    root(m,[[k*.876,.493,.024],[k*.991,1.214,.099],[k*.809,2.115,.17],
      [k*.321,2.317,.032]],[.021,.049,.042,.033],k+42,bark,26)
  }
}

function timber(lodge: Lodge) {
  // Reuse three families of crown branches over the whole ring. Don't run
  // them through the flight of the table door, even on its highest setting.
  for (const [j,z] of [-3.433,-2.184,-.828,.61,1.96,3.28,4.618,5.712].entries()) {
    const sample = j%3, y = 4.309-1.09*((z-1)/5.02)**2
    lodge.stamp(`Crossing crown · ${sample}`,m=>rib(m,sample),[0,y,z],
      j%2?pi:0,[1, .64+.31*sin((z+4)*.307),1],.77+.24*cos(j*5))
  }
  for(const k of signs) {
    for(let i=0;i<13;i++) {
      const sample = (i+(k>0?1:2))%3
      const z = -5.27+1.296*i
      lodge.stamp(`Crossing crown · ${sample}`,m=>rib(m,sample),
        [9.074*k,3.491+.154*sin(i*8+k),z],i%2?pi:0,[.756,.691,1],.85+.17*sin(i+5))
    }
    for(const [i,z] of [-5.36,-.018,3.1,5.66,9.933].entries()) {
      const x=k*(i%2?11.935:6.33)
      lodge.stamp(`Root stock · ${i%3}`,m=>buttress(m,i%3),[x,0,z],i*2.2,[1,.967,1])
      lodge.s.block(x,z,.77,.77)
    }
    for(const x of [4.369,5.971]) {
      lodge.stamp('A forked opening into the caves',crossing,[k*x,0,4.35],k*(x>5?half:-half))
    }
    // Join the two independent groves to the earth above the pulley.
    for(const z of [-.49,.49]) {
      lodge.piece('The bearer of a pulley',[1.247*k+.041,4.04,z],0,m=>{
        m.tube(bark,[[0,.074,0],[.045,.23,.013],[.14,.45,.008]],[.028,.047,.057],14,11)
      })
    }
  }
  for(let i=0;i<8;i++) {
    const sample = (i+1)%3
    lodge.stamp(`Crossing crown · ${sample}`,m=>rib(m,sample),
      [-5.48+1.55*i,3.186+.059*sin(i),9.09],half,[.481,.565,.82],.82+.14*cos(i))
  }
  lodge.piece('The fork above the lamp',[.60,3.958,-1.35],0,m=>{
    root(m,[[0,-.028,0],[.028,.112,.043],[.11,.297,.17],[.257,.62,.161]],
      [.026,.043,.067,.093],12)
  })
}

export function shell(lodge: Lodge) {
  const {s}=lodge
  s.inside=s.shelter=true
  s.view(0,4.7,0,0,1.12)
  s.bounds=[-12.35,12.35,-5.88,10.93]
  s.heightAt=()=>0
  // One room inside an unbroken ring. The two narrow cross passages are
  // open in BOTH the lining and the observer's plan.
  const back=-5.92,front=10.99
  s.walls.push([-12.62,12.62,back-.45,back+.23],[-12.62,12.62,front-.26,front+.45],
    [-6.14,6.14,back,-3.853],[-6.14,6.14,5.753,7.451])
  for(const k of signs) {
    s.block(k*12.45,2.5,.61,17.11)
    const u=k<0?4.361:4.137
    for(const [lo,hi] of [[back,3.589],[5.112,7.395]]) {
      s.block(k*(6.137+u)/2,(lo+hi)/2,6.137-u,hi-lo)
    }
  }
  // Keep extra samples around the pool, where a collapsed bank exposes
  // the water table. The flat seams share the same coordinates.
  lodge.draw(s.fixed,'Trampled earth · the great room',m=>ground(m,-5.891,5.8,-6.13,11.13,.098))
  lodge.draw(s.fixed,'Trampled earth · the larder',m=>ground(m,-12.8,-5.891,-6.13,11.13,.098))
  lodge.draw(s.fixed,'The bank beneath the fishing pool',m=>ground(m,5.8,12.8,-6.13,.585,.045))
  lodge.draw(s.fixed,'Trampled earth · the shavings',m=>ground(m,5.8,12.8,.585,11.13,.098))
  bank(lodge,-3.91,0,-4.67,4.442,[[2.76,3.32,1.25,.81]])
  const holes = (east: boolean) => shafts.filter(p=>p.east===east).flatMap(({name,at,width,height}): Gap[]=>{
    const axis = at[east?2:0]
    const lo = axis-width/2, gap: Gap=[lo,axis+width/2,height]
    return name==='slightly' ? [[lo-splay,lo,height,1.09],gap] : [gap]
  })
  bank(lodge,5.95,pi,-4.77,4.57,holes(false))
  bank(lodge,4.35,-half,-4.208,6.08,[...holes(true),[3.42,5.28,2.51]])
  bank(lodge,-4.55,half,-4.189,6.22,[[-1.24,1.879,2.33],[3.42,5.28,2.51]])
  vault(lodge,-4.721,4.498,-4.13,6.029,'room')
  for(const k of signs) {
    bank(lodge,12.43*k,-k*half,back-.32,front+.32)
    bank(lodge,6*k,k*half,back-.25,7.514,[[3.42,5.28,2.51]])
    const left=k<0?-12.75:5.78, right=k<0?-5.78:12.75
    bank(lodge,back,0,left,right)
    vault(lodge,left,right,back-.21,front+.21,'aisle')
    for (const side of signs) {
      bank(lodge,4.35+side*.93,side<0?0:pi,k<0?-6.119:4.29,k<0?-4.46:6.119)
    }
    vault(lodge,k<0?-6.101:4.28,k<0?-4.48:6.101,3.327,5.38,'mouth')
  }
  bank(lodge,7.247,0,-6.205,6.195)
  bank(lodge,front,pi,-12.74,12.74)
  vault(lodge,-6.17,6.17,7.078,front+.216,'run')
  timber(lodge)
}
