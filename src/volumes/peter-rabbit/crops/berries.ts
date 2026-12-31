import { Color, Vector3 as V } from 'three'
import { blossom } from './blossoms'
import { arc, chalk, off, reserve, sepia, spiral, turn, type Sprout } from './brush'
import { leaf } from './foliage'

const { abs, cos, PI, sin } = Math

/** Plate 16. Groups of three, including some still in the red. The
 * drupelets sit in staggered rings round a tapered purple receptacle. */
export function blackberries(g: Sprout, p = new V(), a = 0, up = 1, unripe = false) {
  g.stroke(arc(off(p,a,0,-up*.016),a,0,up*.052),.0036,.0025,0x8f8843)
  for (const k of [-1,0,1]) {
    const red = unripe && k===1
    const b = a + k*1.52, d = k ? .036 : -.012
    const stem = arc(off(p,b,0,up*.017),b,d,up*(k ? .019 : .055),0,k*.002)
    g.stroke(stem,.0029,.0017,0x8d7140)
    const centre = off(stem(1),b,0,up*.024)
    const base = red ? 0xb33635 : 0x392738
    if (g.lod===2) {
      g.pip(centre,.027,.03,base,7,reserve)
      continue
    }
    g.pip(centre,.019,.024,base,7)
    for (let i=0; i<4; i++) {
      const n = [5,7,7,4][i]
      for (let j=0; j<n; j++) {
        const angle = turn*j/n+i*spiral+a, r = i===0 || i===3 ? .012 : .017
        const bead = off(centre,angle,r,up*(i-1.5)*.0128)
        const colour = red ? 0xcd4842 : [0x352535,0x423149,0x563444,0x302837][(j+i)%4]
        g.pip(bead,.0105,.0117,colour,up>0 ? 10 : g.steps(7,4,4),reserve)
        if (!g.lod && i>1 && (i+j)%3===0) {
          const thread = arc(bead,angle,.014,up*.006,.003)
          g.stroke(thread,.00052,.00021,0x8d583c,3,3)
        }
      }
    }
    for (let j=0; j<5; j++) {
      const ray = arc(stem(1),j*turn/5,.022,-up*.005,up*.003)
      g.stroke(ray,.0047,.00058,0x94964b,3,4)
    }
  }
}

/** Rounded russet gooseberries in pairs, as over Peter's net (31).
 * A wash of carmine crossed by fine pale seams and a dried blossom tuft. */
function pair(g: Sprout, p: V, a: number, blush: boolean) {
  for (const sign of [-1,1]) {
    const branch = arc(p,a+1.21*sign,.052,-.069-.012*sign,.015)
    g.stroke(branch,.0041,.0021,0x969950)
    const r = .038+.003*sign
    const centre = off(branch(1),a,0,-1.16*r)
    g.pip(centre,r,r*1.18,blush && sign===1 ? 0xe9af57 : sign===1 ? 0xe56742 : 0xc84430,
      g.steps(22,14,8),(c,t,b) => {
        const stripe = cos(4*b+.15*sin(PI*t))**18
        c.lerp(chalk,.28*stripe+.12*(1-t))
        reserve(c,t,b)
      })
    const end = off(centre,a,0,-1.11*r)
    if (g.lod<2) for (let i=0; i<5; i++) {
      g.stroke(arc(end,i*turn/5,.011,-.013,-.002),.0037,.00046,0x823c23,3,4)
    }
  }
}

/** Black currants hang from one bowed strig, not in blackberry trios. */
function currants(g: Sprout, p: V, a: number) {
  const stalk = arc(p,a,.037,-.208,0,.036)
  g.stroke(stalk,.004,.0016,0x8e934c,8)
  for (let i=1; i<=8; i++) {
    const b = a+i*spiral
    const spur = arc(stalk(i/8),b,.033,-.017)
    g.stroke(spur,.0025,.0014,0x9f934b,3,4)
    const r = .024-i*.00072
    const centre = off(spur(1),b,0,-.88*r)
    g.pip(centre,r,r, i%3 ? 0x373044 : 0x4c344e,g.steps(14,9,6),reserve)
    if (!g.lod) g.pip(off(centre,b,0,-r),.0059,.0047,0x7d5941,6)
  }
}

type Fruit = 'gooseberry' | 'currant' | 'bramble'
const greens = {
  gooseberry: [0xa4be71,0x87a872,0x8fb187,0x72935d],
  currant: [0x6c9464,0x789f55,0x4f795a,0x889e4f],
  bramble: [0xa8b765,0x86a360,0xb2c873,0x759965],
}

/** A stool of upright black-currant stems, a splayed thorny gooseberry
 * fan or a bramble with long, arching canes and backward-hooked prickles. */
export function bush(g: Sprout, kind: Fruit) {
  const { rng } = g
  const blackberry = kind==='bramble', blackcurrant = kind==='currant'
  const n = blackberry ? 5 : blackcurrant ? 9 : 7
  const wood = new Color(blackberry ? 0x965936 : blackcurrant ? 0x775437 : 0x8f6744)
  const shootTip = new Color(0x92a052)
  for (let i=0; i<n; i++) {
    const spread = 2*i/(n-1)-1
    const x = spread*(blackberry ? .52 : .499)
    const z = (i%2 ? -1 : 1)*(.139+.129*rng())*(blackcurrant ? 1.42 : 1)
    const h = 1.14+.089*rng()-(blackberry ? .48 : .26)*spread**2
    const cane = (t: number) => {
      const wave = sin(PI*t), knee = sin(turn*2*t+i)*wave
      return new V(x*(.07+.93*t) + .033*knee, h*t-.017+wave*(blackberry ? .51 : .107),
        z*(.21+.79*t) - .073*wave*cos(i*9) + .028*knee)
    }
    g.body(cane,g.steps(32,16,8),g.steps(10,7,4),
      (t,b) => (.023-.019*t)*(1+.11*cos(b*5+t)),wood,
      (c,t,b) => c.lerp(sepia,.17*cos(b*4)**6).lerp(shootTip,t**3*.68))
    if (!blackcurrant && g.lod<2) for (let j=2; j<=14; j++) {
      const a = j*spiral+i
      const thorn = arc(cane(j/16),a,.042,blackberry ? -.035 : -.018,.016,.003)
      g.body(thorn,4,g.steps(6,4,3),t => .00061+.0088*(1-t)**2,0x994936,
        (c,t) => c.lerp(chalk,.57*t**3))
    }

    // The currant walk is leafy down to Peter's knees. In the hedgerow
    // the sprawling lower canes offer a second, much easier picking.
    if (blackcurrant || blackberry) {
      const a = Math.atan2(x,z)
      const low = arc(cane(.125),a,.328,blackberry ? -.039 : .142,.143)
      g.stroke(low,.012,.0038,wood,g.steps(12,8,4))
      for (const sign of [-1,1]) {
        const p = low(sign<0 ? .5 : 1)
        for (let k=0; k<(blackberry ? 3 : 1); k++) {
          const b = a+sign*(k-1)*1.1
          leaf(g,kind,p,b,.161,-.111,blackberry ? .069 : .107,greens[kind][(i+k)%4],.056)
        }
      }
      if (blackberry && i===2) blackberries(g,low(1),a,-1)
    }

    for (let j=0; j<4; j++) {
      const t = (2+2*j)/8, p = cane(t)
      const a = (z<0 ? PI : 0)+(j%2 ? -1 : 1)*(.48+.97*rng())
      const twig = arc(p,a,.127+.041*rng(),.107+.058*rng(),.042,-.014)
      g.stroke(twig,.009,.0038,blackberry ? 0xa37242 : 0x817447,g.steps(10,6,4))
      const count = blackberry ? 3 : 2
      for (let k=0; k<count; k++) {
        const b = a+(blackberry ? (k-1)*1.07 : k ? .49 : -.87)
        const q = twig(blackberry || k ? 1 : .5)
        const shoot = arc(q,b,.034,.021)
        g.stroke(shoot,.0036,.0026,0x899347,3)
        const length = (blackcurrant ? .188 : blackberry ? (k===1 ? .18 : .149) : .146)*(.88+.19*rng())
        leaf(g,kind,shoot(1),b,length,.128*rng()-.105,
          length*(blackberry ? .44 : .638),greens[kind][(i+j+k)%4],.044,.008,.74*sin(b*2+i))
      }
      if (blackberry) {
        if (j===2) blackberries(g,twig(.86),a,-1,i%2===0)
        if (j===3 && i%2) blossom(g,'bramble',twig(1),a,.054)
      } else if (j===2 || (j===3 && abs(spread)>.58)) {
        const stalk = arc(twig(.75),a,.111,-.041,.028)
        g.stroke(stalk,.0049,.0027,0x899448)
        if (blackcurrant) currants(g,stalk(1),a)
        else pair(g,stalk(1),a,i%3===1)
      }
    }
  }
}
