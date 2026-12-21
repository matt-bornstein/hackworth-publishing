import { type Effects, Print, pitch, tau, timber } from './ear'

// A moving wind has several scales: the pressure front, eddies coming
// from each side and a narrow resonance which rises as it blows harder.
export function gust(t: Print, at: number, side: number, force: number, seconds: number) {
  const n = t.rate * seconds
  const center = 210 + 105 * t.dice(), speed = tau * (1.1 + t.dice()) / n
  const width = 1 - Math.exp(-tau * (21 + 18 * t.dice()) / t.rate)
  let x = 0, y = 0
  t.put(at, side, force * .32, seconds, i => {
    const crown = Math.sin(Math.PI * i / n)
    const hz = center + 117 * crown + 48 * Math.sin(i * speed)
    const k = tau * hz / t.rate
    x += k * y
    y += width * (t.dice() * 2 - 1 - y) - k * x
    return x * crown / Math.sqrt(width)
  })
  for (let i = 0; i < 5; i++) {
    const u = i / 5, pan = side * (1 - 1.86 * u)
    t.rub(at + seconds * .74 * u, pan, force, seconds * .39, 47, 516, .51)
    t.rub(at + seconds * .81 * u, -pan, force * .39, seconds * .35, 415, 2410, .39)
  }
}

// Each small trapped pocket rings higher as it sheds water. The same
// process at quite different scales in the nursery bath and on the reef.
export function drop(t: Print, at: number, side: number, force: number, hz: number) {
  const length = Math.min(.16, 92 / hz)
  t.bend(at, side, force, length, hz, hz * 1.36, .026)
  t.rub(at, side, force * .8, length * .33, 390, 5900)
  t.bend(at + .017, side, force * .33, length * .43, hz * 1.87, hz * 2.13, .044)
}

export function spray(t: Print, at: number, side: number, force: number, seconds: number, grains: number) {
  for (let i = 0; i < grains; i++) {
    const a = at + seconds * t.dice(), pan = side + (t.dice() - .5) * .39
    const weight = force * (.55 + .45 * t.dice())
    const hz = 275 + 2140 * t.dice() ** 2
    // The little droplets in spray ring much more briefly than a large
    // solitary drop. Only the heaviest ones carry a second air pocket.
    if (hz < 394 && i % 3 === 0) drop(t,a,pan,weight,hz)
    else t.bend(a,pan,weight,16/hz,hz,hz*1.18,.043)
  }
}

export function wash(t: Print, at: number, side: number, force: number, length: number) {
  t.rub(at, side, force, length, 52, 460, .31)
  t.rub(at + .16 * length, side * .7, force * .74, length * .71, 224, 1760, .36)
  t.rub(at + .32 * length, side * .5, force * .42, length * .65, 790, 5140, .19)
  spray(t, at + length * .17, side, force * .45, length * .59, 47)
}

// Wet oar against a wrapped rowlock, a loaded pull, then a lighter
// reverse stroke and water falling off the edge of the blade.
export function row(t: Print, at: number, side: number, force: number) {
  t.rub(at, side, force, .34, 89, 910, .17)
  drop(t, at + .03, side, force * .42, 261)
  t.hit(at + .07, side, force, timber, 116, .24)
  t.hit(at + .114, side, force * .57, timber, 173, .19)
  t.bend(at + .161, side, force * .22, .46, 268, 343, .58)
  t.rub(at + .14, side, force * .86, .77, 42, 427, .48)
  t.rub(at + .72, side + .12, force * .78, .263, 106, 1980, .33)
  spray(t, at + .78, side + .15, force * .36, .37, 15)
}

function splash(t: Print, at: number, side: number, force: number) {
  t.rub(at, side, force * 2, .25, 49, 1410)
  t.bend(at + .01, side, force, .21, 181, 81)
  wash(t, at + .07, side, force, 1.26)
  spray(t, at + .021, side, force, .26, 50)
}

function flutter(t: Print, side: number, speed: number, n: number) {
  for (let i = 0; i < n; i++) {
    const at = speed * i + t.dice() * .031, pan = side * (1 - .92 * i / n)
    const force = .53 + .47 * t.dice()
    t.rub(at, pan, force, speed * .67, 61, 1180, .38)
    t.rub(at + speed * .46, pan, force * .52, speed * .43, 540, 5740, .24)
  }
}

export const weather = {
  breeze: [3.12, (t,p) => gust(t,0,p,1,3.1), 1680],
  fly: [1.49, (t,p) => {
    gust(t, 0, p, 1, 1.35)
    t.bend(.2, p, .13, .77, 395, 234, .67)
    t.rub(.52, -p, .95, .94, 260, 2550, .16)
  }],
  plunge: [2.1, (t,p) => {
    gust(t, 0, p, 1, 1.74)
    t.bend(.1, p, .31, 1.4, 421, 73, .65)
    t.rub(.81, -p, 1.8, 1.25, 68, 1980, .38)
  }],
  stars: [3.52, (t,p) => {
    // A breath, not bells. An open fifth and a suspended second in the
    // high register of the pipes, dispersed across the sky.
    gust(t, .17, p, .76, 2.31)
    for (const [i,key] of [74,81,88,86,93].entries()) {
      const a = .12 + .162 * i, hz = pitch(key)
      const side = i % 2 ? -p * .84 : p * (1 - i * .15)
      t.rub(a, side, .22, 1.87, 1130, 8100, .44)
      t.bend(a, side, .34, 2.62 - .17 * i, hz * .968, hz * 1.014, .37)
    }
  }],
  fire: [3.76, (t,p) => {
    t.rub(0, p, .7, 3.75, 52, 492, .41)
    for (let i = 0; i < 37; i++) {
      const at = .05 + 3.43 * t.dice(), side = p + .16 * (t.dice() - .5)
      t.rub(at, side, .39, .24, 391, 2160, .31)
      t.rub(at, side, .13 + t.dice(), .007 + .014 * t.dice(), 530, 8650)
    }
  }],
  wick: [.96, (t,p) => {
    for (let i = 0; i < 7; i++) {
      const a = i * .112
      t.rub(a, p, .67 + .31 * t.dice(), .169, 66, 370 + 145 * i, .38)
      t.rub(a + .067, p, .21, .043, 1400, 6300)
    }
  }],
  out: [.61, (t,p) => {
    t.rub(0, p, 1, .48, 42, 904, .42)
    t.rub(.174, p, .65, .119, 717, 6650, .15)
  }],
  foliage: [1.38, (t,p) => {
    for (let i = 0; i < 52; i++) {
      const u = t.dice()
      t.rub(u, p * (1 - .57 * u), .57 + t.dice(), .011 + t.dice() * .33, 413, 4930, .2)
    }
  }],
  wings: [1.86, (t,p) => flutter(t,p,.284,6)],
  kite: [1.52, (t,p) => {
    flutter(t, p, .132, 10)
    t.bend(.11, p, .31, 1.37, 694, 967, .69)
  }],
  bath: [4.3, (t,p) => {
    t.hit(0, p, .73, timber, 190, .29)
    for (let i = 0; i < 7; i++) {
      const a = i * .49 + .061
      t.rub(a, p, .91, 1.06, 201, 4030, .47)
      t.bend(a, p, .15, .87, 197 + i * 31, 224 + i * 31, .46)
      spray(t, a, p, .67, .92, 47)
    }
  }],
  drips: [1.8, (t,p) => {
    t.rub(.046, p, .76, .68, 349, 2580, .26)
    for (const [i,a] of [0,.082,.21,.43,.58,.87,1.11,1.56].entries()) {
      drop(t, a, p + t.dice() * .17, 1 - i * .07, 510 + t.dice() * 786)
    }
  }],
  ripple: [1.93, (t,p) => wash(t,0,p,1,1.91)],
  surf: [4.9, (t,p) => {
    wash(t, 0, p, 1, 2.75)
    wash(t, 1.84, -p, .78, 3.01)
  }],
  shiver: [3.46, (t,p) => {
    for (let i = 0; i < 7; i++) {
      const side = p * (1 - i * .31), a = i * .36
      t.rub(a, side, 1, 1.2, 43, 295, .31)
      t.bend(a, side, .46, 1.2, 142 - i * 6, 82 - i * 4, .41)
    }
  }, 790],
  splash: [1.53, (t,p) => splash(t,0,p,1)],
  dive: [1.98, (t,p) => {
    for (let i = 0; i < 7; i++) splash(t,i * .069, p * (1 - i * .32), .72 + .28 * t.dice())
  }],
  fins: [2.44, t => {
    for (let i = 0; i < 6; i++) {
      const a = i * .377, side = -.78 + i * .31
      t.rub(a, side, 1, .27, 152, 3340)
      spray(t, a, side, .68, .29, 13)
    }
  }],
  bubble: [.37, (t,p) => {
    drop(t, 0, p, 1, 317 + t.dice() * 506)
    t.rub(.041, p, .61, .065, 1370, 6550)
  }],
  oars: [5.03, (t,p) => {
    row(t, 0, p, .72)
    row(t, 1.81, p + .079, .89)
    row(t, 3.68, p + .12, 1)
  }, 780],
  reef: [1.59, (t,p) => {
    t.hit(.004, p, 1.2, timber, 88, .46)
    t.hit(.114, p + .07, 1, timber, 188, .36)
    t.rub(.03, p, 1.3, .47, 92, 2150)
    splash(t, .148, p, .76)
  }],
} satisfies Effects
