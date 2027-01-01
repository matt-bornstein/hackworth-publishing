import { Color, Vector3 as V } from 'three'
import { atlas, pose } from '../../../world/botany/growth'
import { chalk, radial, sepia, turn, type Sprout } from './brush'

const { PI, cos, sin } = Math
const ochre = new Color(0xbc782b), rose = new Color(0xa54763)

function petal(g: Sprout, dye: number, point: (t: number, side: number) => V) {
  const rows = g.steps(10,6,3), cols = g.steps(12,6,2)
  const base = new Color(dye), c = new Color()
  for (let j=0; j<=rows; j++) {
    const t = j===rows-1 && !g.lod ? .958 : j/rows
    for (let i=0; i<=cols; i++) {
      const s = g.lod ? 2*i/cols-1 : i===1 ? -.954 : i===cols-1 ? .954 : 2*i/cols-1
      const fold = cos(10*s-2*t)
      c.copy(base).lerp(dye===0xffd558 ? ochre : rose, .55*(1-t)**3)
      c.lerp(chalk, (.17+.12*fold)*t)
      if (!i || i===cols || j===rows) c.lerp(sepia,g.steps(.62,.28,.11))
      g.point(point(t,s), c, .97 + .09*fold, ...atlas(1,.5+.5*s,t))
    }
    if (j) g.row(cols+1)
  }
}

/** The bean's pink banner stands behind two folded wings and a hooked
 * ivory keel. Keep even the small flowers on the distant cane asymmetric. */
export function banner(g: Sprout, p: V, a: number, r: number) {
  const frame = pose(p,a,1.18,r,.33*sin(a))
  petal(g,0xf5b6be,(t,s) => {
    const span = .051+.88*sin(PI*t*.92)**.68
    return new V(s*span,.25*t+.22*s*s*t+.064*cos(8*s)*t,-t*(1.29-.31*s*s)).applyMatrix4(frame)
  })
  for (const sign of [-1,1]) {
    petal(g,0xd78399,(t,s) => new V(
      sign*(.45*sin(2.6*t)+.17*s), .83*t+.13*sin(PI*t), .22*t+s*(.05+.33*sin(2.96*t)),
    ).applyMatrix4(frame))
  }
  petal(g,0xffebd5,(t,s) => new V(
    s*(.035+.293*sin(PI*t)), t+.12*sin(PI*t)+.09*s*s, .044+.59*sin(2.65*t),
  ).applyMatrix4(frame))
  g.pip(p,.29*r,.22*r,0x72965a,g.steps(9,6,4))
}

type Bloom = 'potato' | 'bramble' | 'cucumber'
export function blossom(g: Sprout, kind: Bloom, p: V, a: number, r: number) {
  const blackberry = kind==='bramble', nightshade = kind==='potato'
  const frame = pose(p,a,.79+.35*cos(a*2),r,.62*sin(a*3))
  const at = (angle: number, d: number, h: number) => radial(angle,d,h).applyMatrix4(frame)
  const dye = blackberry ? 0xffeddf : nightshade ? 0xc8a8d3 : 0xffd558
  for (let k=0; k<5; k++) {
    const b = k*turn/5
    petal(g,dye,(t,s) => {
      const span = blackberry ? .75-.17*t : .718-.56*t**2
      const fluting = .047*cos(11*s+k)+.027*sin(17*s-2*t)
      const point = t*(.98-.18*s*s+.041*cos(k*3.9)) + .028
      const edge = (blackberry ? .084 : .24)*s*s*t
      const curl = nightshade ? -.28*t**3 : .32*t + (blackberry ? .06 : .19)*t*t
      return at(b+s*span,point,.12*sin(PI*t)+curl+edge+fluting*t)
    })
  }
  g.pip(at(0,0,.11),r*.211,r*.157,blackberry ? 0xbbb655 : 0xe89422,g.steps(12,8,5))
  const count = blackberry ? g.steps(19,10,0) : 5
  for (let i=0; i<count; i++) {
    const angle = i*turn/count
    const tip = at(angle,nightshade ? .081 : blackberry ? .25 : .123,.44+.06*cos(i*9))
    const stalk = at(angle,.125,.093)
    g.sweep([stalk,stalk.clone().lerp(tip,.62),tip],(nightshade ? [.05,.073,.041] : [.019,.013,.019])
      .map(w => w*r),g.steps(6,4,3),blackberry ? 0xf7d181 : 0xfcbc29)
    if (g.lod<2) g.pip(tip,r*.039,r*.048,blackberry ? 0xbd732a : 0xffdb53,g.steps(6,4,4))
  }
}
