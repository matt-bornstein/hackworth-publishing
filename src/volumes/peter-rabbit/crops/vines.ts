import { Vector3 as V } from 'three'
import { banner, blossom } from './blossoms'
import { arc, chalk, off, radial, reserve, sepia, spiral, turn, type Sprout } from './brush'
import { leaf } from './foliage'

const { PI, cos, sin } = Math

/** Six seed chambers in each gently bowed French bean. Both sutures
 * continue round the beak; the cups wrap over the stem-facing end. */
export function pod(g: Sprout, p = new V(), a = PI/2, length = .212) {
  const up = Math.sign(length)
  const pod = arc(p,a,.006,length,0,.019)
  const stem = off(p,a,0,-up*.02)
  g.stroke(arc(stem,a,0,up*.025),.0041,.006,0x7f9646,3)
  g.body(pod,g.steps(44,24,12),g.steps(20,12,7),(t,b) => {
    const seed = 1+.165*cos(12*PI*t)*cos(b)**2
    return .0018+.018*seed*(.9+.19*t)*sin(PI*t)**.38
  },0x9dbc4f,(c,t,b) => {
    c.lerp(chalk,.42*sin(b)**12 + .09*sin(PI*t)**2)
    c.lerp(sepia,.48*t**9)
  },.62)
  g.stroke(arc(pod(1),a,-.009,up*.017,0,-.005),.0022,.00046,0x93773f)
  for (let i=0; i<5; i++) {
    const b = i*turn/5
    g.stroke(arc(p,b,.013,up*.015,0,.002),.0049,.00055,0x759040,3)
  }
}

/** The side shoots alternate around a single running stem. Tie that
 * stem to its hazel stick at two heights with turns of flax string. */
export function bean(g: Sprout) {
  const { rng } = g
  const offset = rng()*turn
  const cane = arc(new V(0,-.037,0),offset,.046,2.07,0,-.013)
  const bark = (t: number) => .022-.006*t+.001*cos(5*turn*t)
  g.body(cane,g.steps(64,32,16),g.steps(20,12,8),
    (t,a) => bark(t)*(1+.049*sin(6*a+t)),0xbd8c5a,(c,t,a) => {
      c.lerp(chalk,.25*t+.13*sin(3*a-t))
      c.lerp(sepia,.36*cos(4*a+t)**10)
    })
  for (let j=1; j<5; j++) {
    const node = cane(.2*j)
    const scar = arc(node,offset+j*spiral,.027,.039)
    g.body(scar,4,g.steps(10,6,4),t => .011-.006*t,0x906340,(c,t) => c.lerp(chalk,.63*t**6))
  }
  const twist = (t: number) => offset + turn*(4.5*t + .028*sin(t*3*PI))
  const runner = (t: number) => off(cane(t),twist(t),bark(t)+.005)
  g.stroke(runner,.009,.004,0x73954b,g.steps(144,96,48),g.steps(10,6,4))
  for (const j of [.25,.75]) {
    g.stroke(t => off(cane(j),twist(j)+turn*3*t,bark(j)+.011,.016*t-.008),
      .0037,.0037,0xe1c18c,g.steps(54,36,21))
    for (const sign of [-1,1]) {
      const tie = arc(off(runner(j),twist(j),.005),twist(j)+sign*.91,.047,-.066,.023,.014)
      g.stroke(tie,.0037,.0023,0xd6ac6d)
    }
  }
  for (let j=1; j<16; j++) {
    const t = j/16, p = runner(t), a = twist(t)+.18*rng()
    const rachis = arc(p,a,.102+.043*rng(),.053,.022)
    g.stroke(rachis,.0059,.0027,0x7a9d56)
    const green = [0x739855,0x88aa63,0x81a975,0xacbc65][j%4]
    for (const k of [-1,0,1]) {
      const b = a+k*1.19
      leaf(g,'bean',rachis(1),b,k ? .14 : .188,-.08+.091*rng(),k ? .072 : .092,green,
        .047+.025*rng(),.022,.54*cos(3*b))
    }
    if (j>1 && j<13 && j%2===0) {
      const stem = arc(rachis(.71),a+.68,.124,.003,.054)
      g.stroke(stem,.0049,.0032,0x8d9f49)
      pod(g,stem(1),a+.86,-.187-.051*rng())
      if (j%4===0) pod(g,stem(.84),a-1.41,-.154)
    }
    if (j>=5 && j%2) {
      const stem = arc(rachis(.71),a-.66,.119,.039,.018)
      g.stroke(stem,.0039,.0022,0x899e58)
      banner(g,stem(1),a-.67,.042+.011*rng())
      g.pip(stem(.85),.011,.016,0xf0b5b8)
    }
  }
}

function gherkin(g: Sprout, p: V, a: number, length: number) {
  const shape = (t: number) => .013+.034*sin(PI*t)**.39*(.91+.17*t)
  const spine = arc(p,a,length,.006,.008)
  g.body(spine,g.steps(32,20,10),g.steps(36,18,10),
    (t,b) => shape(t)*(1+.051*cos(9*b+t)),0x548145,
    (c,t,b) => c.lerp(chalk,.084+.13*t**3+.081*cos(9*b+t)))
  if (g.lod<2) {
    for (let j=1; j<33; j++) {
      const t = j/34, b = j*spiral, r = shape(t)
      const point = off(spine(t),a+PI/2,r*cos(b),r*sin(b))
      g.pip(point,.0039,.0045,j%2 ? 0x97b352 : 0xb8c960,g.steps(7,4,4))
    }
  }
  const end = spine(1)
  for (let j=0; j<5; j++) {
    const slip = arc(end,a+.66*cos(j*turn/5),.021,.015*sin(j*turn/5)-.008)
    g.stroke(slip,.0054,.00052,j%2 ? 0xeab43c : 0xbb7827,4)
  }
}

export function cucumber(g: Sprout) {
  const { rng } = g
  const start = rng()*turn
  for (let j=0; j<3; j++) {
    const a = start + turn*j/3, p = new V(0,-.008,0)
    const vine = arc(p,a,.261,.066,.045,-.018)
    g.stroke(vine,.012,.0045,0x85a555,g.steps(16,8,4))
    for (let k=1; k<=4; k++) {
      const b = a+(k%2 ? -1 : 1)*(.61+k*.32)
      const shoot = arc(vine(k/4),b,.046,.121+.077*rng(),.019,-.022)
      g.stroke(shoot,.007,.0051,0x89a859)
      leaf(g,'cucumber',shoot(1),b,.174+.017*rng(),-.071+.081*rng(),.112,
        (k+j)%3 ? 0x75974e : 0x8eb562,.042+.041*rng(),.013,.43*cos(a+k))
      if (k%2) {
        const stem = arc(shoot(.75),b+1.35,.081,.077,.017)
        g.stroke(stem,.0041,.0028,0x88a139)
        blossom(g,'cucumber',stem(1),b+1.35,.053)
      }
    }
    const branch = arc(vine(.5),a+.21,.083,.021,.019)
    g.stroke(branch,.0083,.0063,0x5c853e)
    gherkin(g,branch(1),a+1.53,.193+.026*rng())

    // At the end of each runner a free tendril coils around its own axis.
    const tip = vine(1)
    g.stroke(t => {
      const r = .019*sin(PI*t*.91)
      return off(tip,a,.089*t,.171*t+.043*sin(t*PI)+r*sin(22*t)).add(radial(a+PI/2,r*cos(22*t)))
    },.0031,.0008,0x9eb54c,g.steps(48,30,16))
  }
}

/** Pinnate leaves with little intercalary leaflets, lavender stars and
 * gold anther cones. Only the shoulder of a tuber breaks the surface. */
export function potato(g: Sprout) {
  const { rng } = g
  const start = turn*rng()
  for (let j=0; j<4; j++) {
    const a = start+j*spiral
    const stem = arc(radial(a,.024,-.009),a,.106+.046*rng(),.402+.11*rng(),.028,-.04)
    g.body(stem,12,g.steps(10,6,4),(t,b) => (.012-.007*t)*(1+.13*cos(b*5)),0x85a361)
    for (let k=0; k<3; k++) {
      const b = a+(k-1)*1.34
      const shoot = arc(stem((k+1)/4),b,.136,.023+.044*rng(),.046)
      g.stroke(shoot,.0054,.0019,0x8d9f5a,g.steps(12,6,3))
      for (let i=0; i<7; i++) {
        const tip = i===6, small = i===2 || i===3
        const p = shoot(tip ? 1 : (1+Math.floor(i/2))/4)
        const dir = b+(tip ? 0 : (i%2 ? -1 : 1)*(1.36-.052*i))
        const span = small ? .052 : tip ? .125 : .092
        leaf(g,'potato',p,dir,span,.015+.029*cos(dir+i),span*.43,
          [0x619454,0x89a659,0x688154,0x759d69][(k+i+j)%4],span*.19,.006)
      }
    }
    for (let i=0; i<3; i++) {
      const b = a+turn*i/3, stalk = arc(stem(1),b,.077,.046+.071*rng(),.018)
      g.stroke(stalk,.0038,.0023,0x769248)
      if (i===0 || i===1 && j%2) blossom(g,'potato',stalk(1),b,.054)
      else g.pip(stalk(1),.014,.021,i===1 ? 0xb89cad : 0x9cb357)
    }
  }
  const stolon = arc(new V(0,-.014,0),start,.178,.041,.022)
  g.stroke(stolon,.0068,.0048,0xb7924a)
  const p = stolon(1)
  g.pip(p,.068,.049,0xd3a35f,g.steps(26,14,8),reserve)
  if (g.lod===0) for (let i=0; i<6; i++) {
    const t = (i+1)*.171
    g.pip(off(p,i*spiral,.065*sin(t),.049*cos(t)),.005,.002,0x996435,6)
  }
}
