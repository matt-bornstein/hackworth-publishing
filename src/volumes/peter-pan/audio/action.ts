import { bronze, china, type Effects, Print, skin, steel, tau, timber } from './ear'
import { creak, latch, scrape } from './objects'

// The swallowed clock and its imitation keep the same metre. Only the
// real clock has paired escapement contacts and a ringing brass case.
// On board we hear Peter already, even before the boys see who's ticking.
export function ticks(t: Print, p: number, tongue: boolean) {
  for (let i = 0; i < 4; i++) {
    const light = i % 2 === 1
    const at = i * .5 + (tongue ? .009 + .021 * t.dice() : 0)
    const force = light ? .84 : 1
    const hz = light ? 803 : 978
    if (tongue) {
      t.rub(at,p,force,.019,894,4960)
      t.bend(at+.002,p,force,.041,hz*1.53,hz*.81,.06)
      t.bend(at+.007,p,force*.47,.034,hz*.57,hz*.36,.13)
      t.rub(at+.016,p,.33,.071,321,2030)
    } else {
      t.hit(at,p,force,steel,hz,.057)
      t.hit(at+.012,p,.75*force,timber,hz*.43,.074)
      t.hit(at+.015,p,.32*force,bronze,629,.157)
      t.rub(at,p,force*.78,.018,891,5480)
    }
  }
}

function chain(t: Print, a: number, p: number, force: number) {
  for (let i = 0; i < 15; i++) {
    const at = a + .049 * i + t.dice() * .054, pan = p + .013 * i
    t.hit(at,pan,force*(.37+.63*t.dice()),steel,486+332*t.dice(),.18)
    t.rub(at,pan,force,.029,538,6320)
  }
}

function tip(t: Print, a: number, p: number, force: number) {
  t.hit(a,p,force,steel,364,.664)
  t.rub(a,p,.88*force,.056,446,4860)
}

function clash(t: Print, a: number, p: number, force: number) {
  const shift = 65 * t.dice()
  t.hit(a,p,force,steel,423+shift,.63)
  t.hit(a+.003,p+.038,force*.87,steel,281+shift,.73)
  t.rub(a,p,force*1.21,.08,734,7400)
  t.rub(a+.04,p,force*.6,.28,1064,5730,.26)
}

function report(t: Print, a: number, p: number, force: number) {
  t.rub(a,p,force*1.66,.098,172,6170,.014)
  t.rub(a+.014,p,force*1.23,.88,42,661,.043)
  t.bend(a+.007,p,force,.351,119,48,.042)
  t.rub(a+.11,p,force*.71,1.63,32,237,.186)
}

export const action = {
  teeth: [.43, (t,p) => {
    for (const a of [.005,.143,.291]) {
      t.hit(a,p,1,china,1430+119*t.dice(),.029)
      t.rub(a,p,.88,.054,410,2910)
    }
  }, 3260],
  hook: [.84, (t,p) => tip(t,0,p,1)],
  scrape: [.84, (t,p) => {
    scrape(t,.012,p,1,.57,754)
    t.hit(.29,p+.14,.47,steel,514,.51)
  }],
  links: [1.09, (t,p) => chain(t,0,p,1)],
  snap: [1.47, (t,p) => {
    chain(t,0,p,.56)
    t.hit(.647,p,1,steel,981,.58)
    t.rub(.643,p,1.31,.073,490,6360)
    t.hit(.936,p,.83,timber,183,.28)
  }],
  torn: [.69, (t,p) => {
    for (let i = 0; i < 23; i++) t.rub(.02*i,p-.012*i,.6+t.dice(),.046,410,4830)
    t.rub(.14,p,.84,.46,198,1820,.27)
  }],
  rope: [1.4, (t,p) => {
    scrape(t,0,p,.65,.58,580)
    creak(t,.23,p,.68,239)
  }],
  saw: [2.46, (t,p) => {
    for (let i = 0; i < 6; i++) {
      const pull = i % 2 === 0
      scrape(t,.394*i,p,pull?1:.57,.317,pull?1180:843)
      t.bend(.412*i,p,.24,.31,pull?281:384,pull?353:296,.5)
    }
  }],
  axes: [3.44, (t,p) => {
    for (const [i,a] of [0,.31,.87,1.34,1.7,2.35,2.79].entries()) {
      const side = i % 2 ? -p : p
      t.hit(a,side,1,timber,i%2?116:174,.25)
      t.rub(a,side,1.64,.054,179,4470)
      t.hit(a+.016,side,.45,steel,i%2?383:428,.43)
      t.rub(a+.084,side,.57,.27,1060,4040)
    }
  }],
  crack: [.61, (t,p) => {
    for (const a of [0,.041,.18]) {
      t.hit(a,p,1,timber,440+79*t.dice(),.103)
      t.rub(a,p,1,.067,267,5170)
    }
    t.rub(.08,p,.64,.495,298,2300)
  }],
  pull: [.62, (t,p) => {
    t.rub(0,p,.79,.26,126,960,.73)
    t.bend(.216,p,1,.17,196,441,.17)
    t.rub(.227,p,.75,.34,98,1410)
  }],
  bow: [.64, (t,p) => {
    t.bend(0,p,1,.293,426,262,.04)
    t.hit(.011,p,.79,timber,223,.218)
    for (let i = 0; i < 5; i++) t.rub(.114*i,p*(1-.29*i),.56,.168,570,5740,.41)
  }],
  draw: [.94, (t,p) => {
    scrape(t,0,p,1,.37,1030)
    tip(t,.249,p+.11,.86)
  }],
  clash: [.87, (t,p) => clash(t,0,p,1)],
  parry: [1.96, (t,p) => {
    for (const [i,a] of [0,.247,.61,1.16].entries()) clash(t,a,i%2?-p:p,.67+.33*t.dice())
  }],
  battle: [3.49, (t,p) => {
    for (let i = 0; i < 13; i++) {
      const a = i * .217 + .12*t.dice(), side = p * (t.dice()*2-1)
      clash(t,a,side,.4+.58*t.dice())
      if (i % 3 === 0) t.hit(a+.064,side,.86,timber,139,.277)
    }
  }, 3540],
  fall: [1.49, (t,p) => {
    clash(t,0,p,.76)
    t.hit(.015,p,1,timber,108,.436)
    tip(t,.182,p+.04,.59)
    tip(t,.316,p+.071,.37)
    scrape(t,.353,p,.43,.77,1233)
  }],
  gunlock: [.59, (t,p) => latch(t,0,p)],
  cannon: [3.67, (t,p) => {
    report(t,0,p,1)
    report(t,.427,-p,.36)
    report(t,1.03,p*.66,.24)
    report(t,1.81,-p*.44,.15)
  }],
  echo: [4.49, (t,p) => {
    report(t,0,p,1)
    report(t,1.04,-p,.76)
    report(t,2.47,p*.7,.47)
  }, 477],
  fuse: [2.54, (t,p) => {
    t.rub(0,p,.89,.32,271,5680)
    t.rub(.074,p,.67,2.39,1370,8130,.23)
    for (let i = 0; i < 59; i++) t.rub(t.dice()*2.33,p,t.dice(),.021,571,7930)
  }],
  drum: [.82, (t,p) => {
    t.rub(0,p,.88,.045,230,4110)
    t.hit(0,p,1,skin,96,.784)
    t.hit(.001,p,.32,timber,282,.136)
  }],
  heart: [2.79, (t,p) => {
    for (let i = 0; i < 4; i++) {
      const a = i * tau / 8.1 // the pulses under the palm in tides/song
      t.hit(a,p,1,skin,76,.247)
      t.hit(a+.155,p,.61,skin,111,.213)
    }
  }, 274],
  watch: [2.59, (t,p) => {
    // A pocket balance beating five times a second, not the crocodile.
    for (let i = 0; i < 13; i++) {
      t.hit(i*.2,p,1,steel,i%2?1764:1903,.033)
      t.hit(i*.2+.009,p,.63,bronze,975,.059)
    }
  }],
  bells: [4.12, (t,p) => {
    for (const a of [0,.47,1.84]) {
      t.hit(a,p,1,bronze,623,2.21)
      t.rub(a,p,.67,.037,740,6720)
    }
  }],
  hour: [2.47, (t,p) => t.hit(0,p,1,bronze,391,2.42), 1190],
  machine: [3.97, (t,p) => {
    // Smee's hand crank: three shuttle passes per turn; the 36 teeth
    // put a low whir under the needle. Follow the pace in watch/creek.
    let a = 0
    for (let i = 0; i < 21; i++) {
      const speed = 1.97 + .068*2.1*Math.cos(2.1*a) + .13*.64*Math.cos(.64*a)
      const cycle = 1 / (3*speed)
      t.hit(a,p,.64,timber,137,.139)
      t.hit(a+.021,p,.48,steel,550,.068)
      t.hit(a+.48*cycle,p,.63,steel,839,.043)
      t.hit(a+.63*cycle,p,.51,timber,281,.047)
      t.rub(a,p,.76,cycle+.06,148,1060,.57)
      if (!(i%3)) t.bend(a,p,.32,cycle*4,36*speed,35*speed,.44)
      a += cycle
    }
    t.bend(a-.37,p,.32,.737,71,57,.41)
    t.rub(a-.17,p,.69,.52,399,1800)
  }],
} satisfies Effects
