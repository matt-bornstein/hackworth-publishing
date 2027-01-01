import { blend, disk, ease, fade, mark, mix, sides, tau, v, type Joint, type Side, type Studio } from './studio'

const { cos, sin, PI, max } = Math

/** The little pale shoes in plates 20, 23 and 28, including the inside
 * visible after Peter has left. Both cuts are made around the same last. */
export function shoe(rig: Studio, foot: Joint, side: Side) {
  const ink = 0x6c422f, welt = 0xa36f50, leather = 0xdfb28f, cream = 0xffedce
  const tag = mark(side), layer = side === 1 ? 'Shoe L' : 'Shoe R'
  const p = (x: number,y: number,z: number) => foot.at.clone().add(v(x,y,z))
  const sole = (a: number,y: number,r=1) => {
    const c = cos(a)
    return p(r*(.053*sin(a)*(1+.127*c+.28*c*c)-side*.004*c),y,.008+.102*r*c)
  }
  const upper = (a: number,t: number,offset=0) => {
    const c = cos(a), s = sin(a), front = max(0,c)
    const tucks = .0017*front*sin(a*15+3*t)*sin(PI*t)**2
    const last = sole(a,0,1+.054*sin(PI*t))
    const w = ease(.16,1.11,t)**1.61, height = .041+.029*front**2+.016*c*c
    last.x = mix(last.x,foot.at.x+.041*s,w)+(offset+tucks)*s
    last.z = mix(last.z,foot.at.z-.019+.048*c,w)+(offset+tucks)*c
    last.y += .012+height*t+.004*sin(PI*t)+tucks
    return last
  }
  rig.draw(layer,`Stacked soles and insocks ${tag}`,m => {
    m.patch(72,7,(u,t) => {
      const a = tau*u, edge = .003*sin(PI*t)+.0012*sin(PI*t*3)
      return [sole(a,.013*t,1+edge/.075),fade(welt,.71+.24*t+.17*cos(17*t)),foot]
    })
    for (const height of [0,.013]) m.patch(18,18,(u,t) => {
      const {a,r} = disk(u,t)
      return [sole(a,height,r),height ? blend(0x875340,0xbb7f5e,.58*r) : fade(welt,.74+.18*r),foot]
    })
    m.pipe(ink,foot,.00186,u => sole(tau*u,.012,1.017),76,6)
    for (let i=0; i<74; i++) m.pipe(cream,foot,.00059,t =>
      sole(tau*(i+.67*t)/74,.0078,1.034),3,4)
  })
  rig.draw(layer,`Glazed kid and lined quarters ${tag}`,m => {
    m.patch(72,18,(u,t) => {
      const a = tau*u
      const wash = blend(leather,cream,.44*max(0,cos(a))+.094*cos(5*a))
      return [upper(a,t),fade(wash,.83+.21*sin(PI*t)+.05*sin(a*9+t*3)),foot]
    })
    m.patch(52,10,(u,t) => [upper(tau*u,t,-.0021),fade(welt,.5+.29*t),foot])
    m.pipe(ink,foot,.0024,t => upper(t*tau,1,-.001),80)
    m.pipe(cream,foot,.00096,t => upper(t*tau,.94,.00073),80,5)
    m.pipe(ink,foot,.0013,t => upper(PI,t,.001),16)
    for (const edge of sides) {
      m.pipe(welt,foot,.0011,t => upper(edge*(1.93-.62*t),t,.001),22)
      for (let i=0; i<14; i++) m.pipe(cream,foot,.00051,u => {
        const t = (i+.71*u)/14
        return upper(edge*(1.967-.62*t),t,.00071)
      },3,4)
    }
  })
  rig.draw(layer,`Chestnut ties ${tag}`,m => {
    const knot = upper(0,.94,.0014)
    m.oval(ink,foot,knot,v(.006,.004,.005),8)
    for (const k of sides) {
      m.pipe(ink,foot,.00183,t => {
        const q = sin(PI*t)
        return knot.clone().add(v(k*.024*q,.004+.005*sin(tau*t)-.002*q,.022*q+.004*sin(tau*t)))
      },24,7)
      m.pipe(ink,foot,t => .00223-.00139*t,t => upper(k*t*.9,.947-.369*t,.0036),16,6)
    }
  })
}
