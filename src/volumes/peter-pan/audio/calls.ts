import { bronze, type Effects, pitch, Print, skin, timber } from './ear'
import { chime, retort, sing } from './voices'
import { drop } from './weather'

function sniff(t: Print, at: number, p: number, gain: number) {
  t.rub(at, p, gain, .28, 147, 1460, .54)
  t.rub(at + .076, p, gain * .29, .19, 970, 3810, .49)
}

function bark(t: Print, at: number, p: number, gain: number, hz: number) {
  // The same broad-chested Newfoundland in the room and out in the yard.
  t.rub(at, p, gain * .68, .17, 174, 1750, .13)
  sing(t, at, p, gain, 'bark', .24, hz * 1.24, hz * .68)
  sing(t, at + .04, p, gain * .51, 'bark', .23, hz * .63, hz * .42)
  t.rub(at + .17, p, gain * .4, .19, 105, 1000)
}

function howl(t: Print, at: number, p: number, gain: number, base: number) {
  sing(t, at, p, gain, 'howl', .38, base * .76, base)
  sing(t, at + .29, p, gain * .93, 'howl', 1.44, base, base * .86)
  sing(t, at + 1.53, p, gain * .72, 'howl', .65, base * .86, base * .58)
}

// Peter's signal has four syllables, including a sailing last note.
// Jane knows the leap. Wendy remembers only its general shape.
function crow(t: Print, p: number, memory = false) {
  const top = memory ? 554 : 742
  t.rub(0, p, .34, .137, 350, 2100, .6)
  sing(t, .116, p, .86, 'call', .142, 404, 503)
  sing(t, .249, p, .67, 'call', .104, 531, 483)
  sing(t, .36, p, .94, 'call', .164, 502, top)
  sing(t, .504, p, 1, 'call', memory ? .31 : .76, top, memory ? 311 : 583)
}

function quack(t: Print, at: number, p: number, gain: number) {
  sing(t, at, p, gain, 'duck', .243, 388 + 38 * t.dice(), 175 + 29 * t.dice())
  t.rub(at + .025, p, gain * .74, .213, 761, 3640, .14)
}

// Two hands in a particular place. Not a gated burst of white noise:
// the cupped palm rings, fingers arrive a few ms apart, and clothing moves.
export function clap(t: Print, at: number, p: number, force: number) {
  t.hit(at, p, force * .71, skin, 653 + 693 * t.dice(), .031)
  for (let i = 0; i < 4; i++) {
    t.rub(at + i * (.001 + .0011 * t.dice()), p, force, .009 + t.dice() * .021, 724, 7450)
  }
  t.rub(at + .003, p, force * .65, .055, 245, 2550)
}

function dust(t: Print, p: number, width: number) {
  const chord = [74,81,86,88,90,93,97,100,105]
  // A puff loosens the large grains first. Smaller, brighter ones hang
  // in the air. The reflected pattern repeats across the three beds.
  t.rub(.001, p, .81, .63, 178, 2370, .24)
  for (let i = 0; i < 62; i++) {
    const u = i / 62, a = .165 + 1.87 * u * u
    const side = p * (1 - u * width) + (t.dice() - .5) * .47
    const key = chord[Math.floor((u * .54 + .45 * t.dice()) * chord.length)]
    t.hit(a, side, (.12 + .27 * t.dice()) * (1 - u * .75), bronze, pitch(key), .14 + .59 * u)
    t.rub(a, side, .16, .03, 1490, 7930)
  }
}

export const calls = {
  breath: [1.23, (t,p) => {
    t.rub(0, p, .68, .44, 465, 2610, .58)
    t.rub(.51, p, 1, .71, 198, 1440, .26)
  }],
  quick: [2.07, (t,p) => {
    // Five vengeful breaths per second, per XI.
    for (let i = 0; i < 10; i++) {
      t.rub(i * .2, p, .8, .084, 410, 2540, .63)
      t.rub(i * .2 + .091, p, 1, .099, 260, 1150, .17)
    }
  }],
  sniff: [1.28, (t,p) => {
    sniff(t, 0, p, 1)
    sniff(t, .307, p + .07, .81)
    t.rub(.67, p, .72, .59, 80, 765)
  }],
  paws: [1.71, (t,p) => {
    for (let i = 0; i < 8; i++) {
      const at = i * .208 + (i % 2 ? -.07 : 0)
      const side = p * (1 - i * .105)
      t.hit(at, side, .58, timber, 85, .085)
      for (let j = 0; j < 3; j++) {
        t.hit(at + t.dice() * .026, side, .47, timber, 985 + 270 * t.dice(), .033)
      }
      t.rub(at + .022, side, 1, .083, 122, 2410)
    }
  }],
  growl: [1.35, (t,p) => {
    sing(t, 0, p, 1, 'bark', 1.18, 83, 53)
    sing(t, .038, p, .64, 'bark', .96, 122, 88)
    t.rub(.059, p, .66, 1.21, 47, 671, .46)
  }],
  bark: [.45, (t,p) => bark(t,0,p,1,168)],
  warning: [1.88, (t,p) => {
    bark(t, 0, p, 1, 193)
    bark(t, .43, p, .95, 205)
    bark(t, 1.43, p, .79, 174)
  }, 1390],
  lap: [1.51, (t,p) => {
    for (let i = 0; i < 5; i++) {
      const a = i * .223 + .013 * t.dice()
      t.rub(a, p, .68, .129, 386, 2700)
      drop(t, a + .067, p, .83, 451 + 116 * t.dice())
    }
    sniff(t, 1.17, p, .77)
  }],
  bird: [1.42, (t,p) => {
    for (const [i,a] of [0,.12,.31,.48,.74,1.08].entries()) {
      const hz = 1770 + 439 * t.dice()
      t.bend(a, p - i * .073, .74, .112, hz, hz * 1.45)
      t.bend(a + .077, p - i * .073, 1, .16, hz * 1.45, hz * .93)
    }
  }],
  quack: [1.28, (t,p) => {
    quack(t, 0, p, 1)
    quack(t, .337, p, .75)
    quack(t, .854, p, .86)
  }],
  squawk: [.81, (t,p) => {
    sing(t, 0, p, 1, 'duck', .475, 445, 623)
    quack(t, .418, p, .88)
  }],
  wolves: [3.63, (t,p) => {
    howl(t, 0, p, .85, 391)
    bark(t, .481, p * .73, .77, 234)
    howl(t, 1.18, -p, 1, 473)
    bark(t, 2.38, -.27, .66, 210)
  }],
  coyote: [2.99, (t,p) => {
    sing(t, 0, p, .77, 'howl', .19, 494, 715)
    sing(t, .27, p, .84, 'howl', .153, 480, 664)
    howl(t, .58, p, 1, 649)
  }, 2800],
  crow: [1.43, crow],
  farCrow: [1.43, crow, 1520],
  wendyCrow: [1.02, (t,p) => crow(t,p,true)],
  whistle: [.72, (t,p) => {
    t.rub(0, p, .25, .58, 1290, 5820, .46)
    t.bend(.025, p, 1, .51, 930, 1820, .58)
  }],
  screech: [1.51, (t,p) => {
    // Unseen behind the door: the planks take off the edge of the cry.
    sing(t, 0, p, .98, 'call', .31, 310, 697)
    sing(t, .25, p, .83, 'howl', 1.17, 661, 291)
    t.rub(0, p, .67, .65, 230, 1930)
  }, 1120],
  cheer: [2.89, (t,p) => {
    for (let i = 0; i < 19; i++) {
      const at = .92 * t.dice(), hz = 182 + t.dice() * 326
      sing(t, at, p + t.dice() - .5, .43 + t.dice() * .53, 'crew', .77 + t.dice(), hz, hz * 1.58)
    }
    t.rub(.04, -p, 1.45, 2.8, 296, 2660, .45)
  }, 1620],
  palms: [.55, (t,p) => { clap(t,0,p,1); clap(t,.34,p,.76) }],
  hiss: [.93, (t,p) => {
    t.rub(0, p, .97, .71, 1240, 6700, .21)
    t.rub(.153, -p, .87, .69, 2080, 8440, .31)
  }],
  mockery: [2.04, (t,p) => {
    for (const [i,key] of [81,79,77,76,71].entries()) {
      const a = i * .199, hz = pitch(key)
      sing(t,a,p,.83,'choir',.178,hz*1.041,hz*.911)
      sing(t,a+.47,-p,.74,'choir',.214,hz*.97,hz*.82)
    }
  }],
  coral: [1.63, (t,p) => {
    const hz = pitch(p < -.3 ? 88 : p > .3 ? 81 : 86)
    t.hit(0,p,1,bronze,hz,1.56)
    t.hit(.23,p,.24,bronze,hz,.79)
  }, 1610],
  glint: [.92, (t,p) => t.hit(0,p,1,bronze,pitch(90),.88)],
  fairy: [2.01, (t,p) => chime(t,0,p,[86,81,88,90,93,88],.14)],
  trapped: [1.69, (t,p) => chime(t,0,p,[86,86,90,88],.168,0), 810],
  dart: [1.42, (t,p) => chime(t,0,p,[86,90,93,97,93,100],.066,-p*.37)],
  retort: [1.72, (t,p) => chime(t,0,p,retort,.112)],
  plea: [2.62, (t,p) => chime(t,0,p,[90,88,88,86,85,81],.218,-.038), 3740],
  whisper: [2.22, (t,p) => chime(t,0,p,retort,.263,-.013), 1870],
  revive: [2.73, (t,p) => {
    chime(t, 0, p, [81,86,88], .211)
    chime(t, .739, p, [90,93,97,100,98,93,95,98], .096, -p * .26)
  }],
  dust: [2.87, (t,p) => dust(t,p,2)],
  flecks: [2.87, (t,p) => dust(t,p,.46)],
} satisfies Effects
