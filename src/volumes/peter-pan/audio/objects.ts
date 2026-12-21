import { bronze, china, type Effects, Print, skin, steel, timber } from './ear'
import { drop } from './weather'

function step(t: Print, at: number, p: number, weight: number) {
  const toe = at + .064 + .029 * t.dice()
  t.hit(at, p, weight, timber, 87 + 41 * t.dice(), .204)
  t.rub(at, p, weight * .88, .06, 172, 2110)
  t.hit(toe, p, weight * .54, timber, 204, .116)
  t.rub(toe, p, weight * .75, .13, 341, 2640, .24)
}

export function scrape(t: Print, at: number, p: number, gain: number, time: number, hz: number) {
  t.rub(at, p, gain, time, hz * .27, hz * 2.3, .45)
  for (let j = 0; j < 18; j++) {
    const u = j / 19, weight = gain * (.3 + .7 * t.dice())
    t.rub(at + time * u, p + u * .08, weight, .013 + .071 * t.dice(), hz, hz * 3.5)
  }
}

export function creak(t: Print, a: number, p: number, gain: number, base: number) {
  // Load the timber, then let it slip in several progressively quicker
  // releases. Keep a trace of the lower board sound beneath the squeak.
  t.rub(a, p, gain * .7, .76, 58, 593, .46)
  let at = a
  for (let i = 0; i < 26; i++) {
    const k = i / 26
    const f = base * (1 + .39 * Math.sin(4.24 * k) + t.dice() * .097)
    t.hit(at, p, gain * (.43 + .57 * t.dice()), timber, f, .104 - .062 * k)
    at += .019 + .044 * (1 - k) ** 2 + .008 * t.dice()
  }
}

export function latch(t: Print, a: number, p: number) {
  t.hit(a, p, .9, steel, 713, .157)
  t.rub(a + .022, p, .89, .164, 417, 3210, .23)
  t.hit(a + .151, p, 1, steel, 362, .21)
  t.hit(a + .159, p, .87, timber, 156, .195)
}

function tap(t: Print, at: number, p: number, force: number) {
  t.hit(at, p, force, timber, 238, .161)
  t.rub(at, p, force, .036, 231, 3130)
}

function glass(t: Print, at: number, p: number, gain: number, hz: number) {
  t.hit(at, p, gain, china, hz, .87)
  t.rub(at, p, gain, .025, 481, 4600)
}

function spoon(t: Print, a: number, p: number, force: number, count: number) {
  for (let i = 0; i < count; i++) {
    const at = a + .11 * i + t.dice() * .03
    drop(t, at, p, force, 383 + 220 * t.dice())
    t.rub(at + .037, p, force * .72, .119, 171, 2840)
  }
}

export const objects = {
  foot: [.32, (t,p) => step(t,0,p,1)],
  walk: [1.96, (t,p) => {
    for (let i = 0; i < 4; i++) step(t,.526*i,p*(1-.17*i),1-.091*i)
  }],
  run: [1.91, (t,p) => {
    for (let i = 0; i < 7; i++) step(t,.253*i,p*(1-.286*i),1-.175*Math.abs(i-3))
  }],
  snow: [2.85, (t,p) => {
    for (let i = 0; i < 5; i++) {
      const a = i * .54, side = p * (1 - i * .16)
      step(t, a, side, .54)
      scrape(t, a, side, 1, .33, 735)
      t.bend(a + .07, side, .24, .21, 404, 770)
    }
  }, 2260],
  thud: [.51, (t,p) => {
    t.hit(.011, p, 1, timber, 80, .334)
    t.rub(0, p, 1.51, .14, 82, 1920)
    t.rub(.127, p, .51, .31, 64, 1260)
  }],
  cloth: [.79, (t,p) => scrape(t,0,p,1,.66,1170)],
  pillow: [.63, (t,p) => {
    t.rub(0, p, 1, .27, 53, 771, .49)
    t.rub(.13, p, .58, .418, 470, 2050)
    t.hit(.109, p, .68, skin, 76, .294)
  }],
  carriage: [3.81, (t,p) => {
    // Iron tyres on setts; a double beat, lighter on the far side.
    for (let i = 0; i < 11; i++) {
      const at = i * .302, side = p * (1 - i * .18), weight = 1 - Math.abs(i-5) * .129
      t.rub(at, side, .57 * weight, .613, 76, 641, .52)
      t.hit(at, side, weight, timber, 306, .157)
      t.hit(at + .077, side, weight * .77, timber, 277, .113)
      if (i % 2) t.hit(at + .146, side, weight * .43, steel, 873, .181)
    }
  }, 1970],
  train: [3.99, (t,p) => {
    t.rub(0, p, .83, 3.17, 43, 695, .36)
    for (const [i,a] of [0,.34,.71,1.17,1.74,2.44].entries()) {
      t.hit(a, p, .85, steel, 135, .176)
      t.hit(a + .07, p, .65, timber, 72, .214)
      t.rub(a + .095, p, .51, .22 + .11 * i, 423, 3170)
    }
    for (const hz of [316,473,635]) t.bend(.46,p,.28,1.76,hz,hz*.972,.29)
  }, 1880],
  hinge: [1.24, (t,p) => {
    latch(t,0,p)
    creak(t,.159,p,.52,358)
  }],
  sash: [1.26, (t,p) => {
    latch(t,0,p)
    t.rub(.127, p, .97, .824, 91, 1600, .44)
    t.hit(.66, p + .18, .91, timber, 134, .29)
    glass(t,.677,p-.18,.27,811)
  }],
  shut: [.96, (t,p) => {
    t.hit(.005, p, 1.33, timber, 103, .465)
    t.hit(.031, p, .87, timber, 208, .261)
    t.rub(0, p, 1.8, .094, 127, 5130)
    glass(t,.078,p,.46,748)
  }],
  latch: [.43, (t,p) => latch(t,0,p)],
  bar: [.85, (t,p) => {
    scrape(t,0,p,1,.337,490)
    latch(t,.29,p)
    t.hit(.45,p,1.1,timber,89,.335)
  }],
  drawer: [.88, (t,p) => {
    t.hit(0,p,.78,steel,680,.16)
    scrape(t,.011,p,.97,.481,197)
    t.bend(.046,p,.29,.4,370,288,.39)
    t.hit(.473,p,1,timber,176,.24)
  }],
  knock: [.25, (t,p) => tap(t,0,p,1)],
  // The captain's own knuckles supply the voice of his school.
  twice: [.51, (t,p) => { tap(t,0,p,1); tap(t,.274,p,.83) }],
  three: [.79, (t,p) => {
    for (const a of [0,.25,.52]) tap(t,a,p,1)
  }],
  board: [1.29, (t,p) => creak(t,0,p,1,167)],
  pencil: [1.43, (t,p) => {
    for (const a of [0,.21,.45,.81,1.13]) {
      scrape(t,a,p,.58,.14,1860)
      t.hit(a,p,.44,timber,604,.084)
    }
  }],
  slate: [1.32, (t,p) => {
    for (const a of [0,.28,.73,1]) {
      t.bend(a,p,.38,.183,1304,1681+940*t.dice(),.43)
      scrape(t,a,p,.83,.15,1730)
      t.hit(a,p,.79,timber,812,.093)
    }
  }],
  stitch: [2.63, (t,p) => {
    // The thimble, the needle pushing through and the thread pulled taut.
    for (const a of [0,.78,1.82]) {
      t.hit(a,p,.38,steel,1392,.105)
      t.rub(a+.028,p,.84,.137,497,4210)
      t.rub(a+.171,p-.091,.94,.401,734,5130,.68)
      t.bend(a+.279,p-.107,.16,.218,553,966,.73)
      t.rub(a+.58,p-.117,.53,.078,170,2260)
    }
  }],
  glass: [1.07, (t,p) => glass(t,0,p,1,1148)],
  thimble: [.91, (t,p) => {
    t.hit(.003,p,1,steel,1126,.717)
    t.rub(.011,p,.7,.128,643,5220)
  }],
  acorn: [.83, (t,p) => {
    t.hit(0,p,.76,timber,284,.19)
    t.hit(.011,p,1,bronze,1338,.65)
  }],
  spoon: [.96, (t,p) => {
    t.hit(.016,p,.96,steel,1321,.47)
    glass(t,.018,p,.71,891)
  }],
  dose: [.77, (t,p) => spoon(t,0,p,1,4)],
  pour: [1.51, (t,p) => {
    spoon(t,0,p,1,9)
    glass(t,.456,p,.47,667)
  }],
  drop: [.42, (t,p) => {
    drop(t,0,p,1,613+115*t.dice())
    t.hit(.01,p,.21,china,1051,.34)
  }],
  coin: [1.39, (t,p) => {
    t.hit(.006,p,1,steel,1279,.66)
    t.hit(.721,p-.15,.87,steel,1279,.52)
    t.hit(.882,p-.16,.66,steel,1279,.38)
    t.hit(.942,p-.16,.51,steel,1279,.27)
  }],
  cards: [1.07, (t,p) => {
    for (let i = 0; i < 22; i++) {
      const a = i * .038 + .014 * t.dice()
      t.hit(a,p,.36,timber,351+184*t.dice(),.071)
      t.rub(a,p,.81,.042,571,4120)
    }
  }],
  dice: [.97, (t,p) => {
    for (let i = 0; i < 18; i++) {
      const a = i / 18, side = p - .18 * a
      const time = (2 * a - a * a) * .76 + .078 * t.dice()
      t.hit(time,side,1-a*.55,timber,652+387*t.dice(),.09)
      t.hit(time,side,.54,timber,194,.147)
    }
  }],
} satisfies Effects
