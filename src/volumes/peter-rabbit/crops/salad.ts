import { Color, Vector3 as V } from 'three'
import { atlas } from '../../../world/botany/growth'
import { arc, chalk, off, radial, reserve, sepia, spiral, turn, type Sprout } from './brush'
import { leaf } from './foliage'

const { PI, cos, sin } = Math
const carmine = new Color(0xac2931), blush = new Color(0xbd5e50)

/** Butter lettuce. The outside leaves reflex, the next whorl makes a
 * cupped wall, the inner lemon leaves turn back over the heart. */
export function lettuce(g: Sprout) {
  const { rng } = g
  g.body(arc(new V(0,-.012,0),0,0,.147),6,12,t => .031-.014*t,0xbecd72)
  const azimuth = rng()*turn
  for (const [ring,[count,reach,rise,width,bow,lean,dye]] of [
    [7,.333,.086,.155,.098,.011,0x8dae57],
    [6,.256,.241,.156,.046,.057,0xadca5b],
    [5,.113,.326,.133,.022,.087,0xc4d769],
    [3,.019,.301,.086,.041,.065,0xe6e581],
  ].entries()) {
    for (let i=0; i<count; i++) {
      const a = azimuth + i*turn/count + spiral*ring + .22*rng()
      const p = radial(a,.023-ring*.003,.043+.028*ring)
      const hue = new Color(dye).lerp(new Color(0x92b577),.34*rng())
      leaf(g,'lettuce',p,a,reach*(.94+.11*rng()),rise*(.9+.18*rng()),
        width*(.92+.14*rng()),hue,bow,lean,.53*(rng()-.5))
    }
  }
}

export function lettuceLeaf(g: Sprout) {
  g.stroke(arc(new V(0,-.024,0),0,0,.061),.009,.004,0xb4c564)
  leaf(g,'lettuce',new V(),PI,.003,.26,.091,0xb9d867,0,.022,-.16)
}

/** The new transplants are not closed supermarket heads. Keep the lower
 * leaves and their long white petioles separate and well clear of the soil. */
export function cabbage(g: Sprout) {
  const { rng } = g
  const stem = arc(new V(0,-.02,0),.15,.021,.232,0,.014)
  g.body(stem,12,g.steps(14,9,6),t => .024-.011*t,0xa5c07e)
  const palette = [0x92b9a7,0xadd3bb,0x76a383,0x93b989,0x9bbe75]
  for (let i=0; i<12; i++) {
    const a = i*spiral + .35*rng()
    const base = stem((i+1)/12)
    const outside = i<4, inside = i>=9
    const stalk = arc(base,a,outside ? .134 : inside ? .044 : .104,
      outside ? .063 : .105,0,-.014)
    g.body(stalk,g.steps(8,5,3),g.steps(10,7,4),t => .012-.006*t,0xcad897)
    const reach = outside ? .352 : inside ? .056 : .223
    const rise = outside ? .034 : inside ? .414 : .301
    const width = outside ? .126 : inside ? .114 : .154
    leaf(g,'cabbage',stalk(1),a,reach+.048*rng(),rise+.041*rng(),
      width*(.93+.12*rng()),palette[Math.floor(i/3.1+rng()*.6)],outside ? .101 : .053,
      inside ? .068 : -.023,.54*(rng()-.5))
  }
}

/** The long scarlet variety in Potter's lunch plate. When uprooted the
 * narrow end points up to Peter's mouth and the greens hang below the paw. */
export function radish(g: Sprout, picked = false) {
  const { rng } = g
  const up = picked ? 1 : -1, neck = new V(0,picked ? .019 : .118,0)
  const root = arc(neck,PI/2,.004,up*.185,0,.006)
  g.body(root,g.steps(35,26,15),g.steps(32,22,14),
    (t,a) => .0018 + (1.27-t)*.049*sin(t*PI)**.51*(1+.038*cos(4*a-3*t)),
    0xe65337,(c,t,a) => {
      c.lerp(carmine,.24*(1+cos(2*a-t)))
      c.lerp(chalk,.86*t**12 + .16*(1-t)**8)
      reserve(c,t,a)
    },.95,1)
  g.stroke(arc(root(1),PI/2,-.008,up*.036,0,-.007),.0021,.00038,0xeecba2)
  if (!g.lod) for (let j=0; j<8; j++) {
    const t = .55+.049*j, a = j*spiral, p = off(root(t),a,(1.27-t)*.041*sin(t*PI)**.51)
    g.stroke(arc(p,a,.012,up*.023,.004,.008),.00094,.00021,0xe6b282)
  }
  for (let j=0; j<(picked ? 5 : 8); j++) {
    const a = picked ? (j%2 ? -1 : 1)*(1.13+.31*j) : j*spiral + rng()*.36
    const low = j<4
    const stem = arc(neck,a,picked ? .016 : low ? .051 : .021,-up*(.071+.026*rng()),0,-.01)
    g.body(stem,g.steps(8,4,2),g.steps(8,5,4),t => .0059-.0027*t,
      0x98ac59,(c,t) => c.lerp(blush,(1-t)**3))
    const length = picked ? .193+.023*rng() : low ? .066+.033*rng() : .144+.042*rng()
    leaf(g,'radish',stem(1),a,picked ? .061 : low ? .13 : .082,-up*length,.052+.013*rng(),
      j%3 ? 0x75a661 : 0x96be70,picked ? 0 : .042,.009,.67*sin(a*3))
  }
}

/** Copper skin breaks into a few papery curling strips at the neck.
 * The flags are closed, tapered tubes with two pale longitudinal flutes. */
export function onion(g: Sprout) {
  const { rng } = g
  const bulb = arc(new V(0,-.031,0),0,0,.18)
  const skin = (t: number) => .011+.065*sin(PI*t)**.67*(1.26-.59*t)
  g.body(bulb,g.steps(26,16,10),g.steps(32,18,10),
    (t,a) => skin(t)*(1+.037*sin(10*a+2*t)),0xd99a4c,
    (c,t,a) => c.lerp(chalk, .48*t**2+.19*cos(a*6+t)**6))
  for (let j=0; j<4; j++) {
    const a = j*PI/2+.19*rng(), rows = g.steps(16,10,5), cols = g.steps(10,6,3)
    for (let i=0; i<=rows; i++) {
      const t = i/rows, height = .44+.55*t
      for (let k=0; k<=cols; k++) {
        const u = 2*k/cols-1
        const r = skin(height)*1.018 + (.041+.025*sin(4*a))*t**5 + .002*cos(7*u)
        const p = off(bulb(height),a+.21*t+u*(.56-.5*t**3),r,.013*sin(a)*t-.025*u*u*t)
        g.point(p,k && k<cols ? 0xf3ce84 : 0x9d633f,.86+.19*t,...atlas(2,k/cols,t))
      }
      if (i) g.row(cols+1)
    }
  }
  const colours = [0xa2b562,0x81ada0,0x6d9874,0x86b788,0x558770]
  for (let j=0; j<9; j++) {
    const a = j*spiral+.21*rng(), t = j/8
    const base = radial(a,.022-.017*t,.104)
    const flag = arc(base,a,.169-.123*t+.016*rng(),.178+.298*t+.042*rng(),.134*(1-t),-.028)
    g.body(flag,g.steps(36,26,16),g.steps(18,15,10),
      (s,b) => .00064+(.013+.005*sin(s*PI))*((1-s)**.57)*(1+.073*cos(3*b+s)),
      colours[j%5],(c,s,b) => {
        c.lerp(chalk,.7*(1-s)**7 + .24*cos(2*b+s)**10)
        c.lerp(sepia,(j<2 ? .6 : .19)*s**5)
      },.77)
  }
}

/** Two pairs and a terminal fan on each fluted stalk of parsley. */
function sprig(g: Sprout, p: V, a: number, reach: number, h: number, picked = false) {
  const stalk = arc(p,a,reach,h,picked ? 0 : .051,picked ? .004 : -.028)
  g.body(stalk,g.steps(16,8,4),g.steps(9,6,4),t => .006-.0034*t,0xa3bc56)
  for (let j=0; j<5; j++) {
    const tip = j===4, angle = a + (tip ? 0 : (j%2 ? 1 : -1)*(j<2 ? 1.33 : .87))
    const start = stalk(tip ? 1 : j<2 ? .5 : .75)
    const fork = arc(start,angle,picked && tip ? .004 : .021,.016)
    g.stroke(fork,.0031,.0016,0x96b446,2)
    const reach = picked ? tip ? .003 : .061 : .078
    const rise = picked ? tip ? .069 : .054 : .045 + .022*cos(angle)
    leaf(g,'parsley',fork(1),angle,reach,rise,.044,tip ? 0x8ec255 : j%2 ? 0x6aa057 : 0x57894a,
      picked ? .004 : .016,.003,.42*sin(angle))
  }
}

export function parsley(g: Sprout, picked = false) {
  if (picked) return sprig(g,new V(0,-.021,0),PI,.002,.146,true)
  for (let i=0; i<9; i++) {
    const a = i*spiral + g.rng()*.46
    sprig(g,radial(a,.014,-.006),a,.196-.018*i,.173+.023*i+.028*g.rng())
  }
}
