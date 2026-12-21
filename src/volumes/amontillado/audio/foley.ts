import { phase } from '../phrasing'
import { Take } from './acoustics'

// Short, finite takes; there is deliberately no looping noise floor.
const lengths = {
  air: 5.8, lap: 3.7, river: 8.4, drop: .56, trickle: 2.68,
  passing: 3.6, steps: 1.92, shoe: .38, palm: .23, silk: .83,
  flame: 1.55, fall: .82, sconce: .64, glass: 1.56, rack: .69,
  neck: .49, skip: .58, sip: .59, wine: 1.04, catch: .38, bells: 1.42, reply: 1.18,
  links: 1.28, struggle: 2.76, lock: .55, key: .4, bones: .97,
  rasp: .84, stone: .46, slide: .71, trowel: .69, draw: .73, point: .5,
}
export type Cue = [paragraph: number, sound: keyof typeof lengths, pan: number, peakPerThousand: number]

// Modes of a struck object: frequency ratio, amplitude, relative decay.
// Close pairs split the rim modes of the little spun bells and stemware.
type Modes = [number, number, number][]
const bell: Modes = [[1,.9,1],[1.014,.44,.82],[1.65,.27,.67],[2.31,.74,.74],[3.73,.35,.38],[5.18,.13,.27]]
const glass: Modes = [[1,.92,1],[1.006,.55,.92],[2.57,.59,.64],[4.6,.41,.47],[6.9,.17,.29]]
const iron: Modes = [[1,.53,.74],[2.66,.69,1],[3.15,.63,.53],[4.52,.44,.57],[6.84,.26,.49],[8.57,.12,.28]]
const block: Modes = [[1,1,1],[1.79,.5,.76],[3.39,.41,.57],[6.14,.34,.42],[10.3,.19,.32],[16.3,.13,.18]]
const wood: Modes = [[1,.9,1],[2.74,.62,.66],[5.38,.44,.41],[8.87,.21,.27]]

// A bank of damped second-order resonators excited by one contact.
function strike(t: Take, at: number, pan: number, force: number, modes: Modes, hz: number, decay: number) {
  for (const [ratio, weight, life] of modes) {
    if (hz * ratio > .46 * t.rate) continue
    const angle = 2 * Math.PI * hz * ratio / t.rate
    const r = .001 ** (1 / (t.rate * decay * life))
    const a = 2 * Math.cos(angle) * r, b = r * r
    let last = 0, older = -Math.sin(angle)
    t.add(at, pan, force * weight, decay * life, () => {
      const y = a * last - b * older
      older = last
      last = y
      return y
    })
  }
}

// Friction, spray and combustion. Stagger differently sized grains so that
// a long scrape has real pressure changes, not one filter swept over hiss.
function brush(t: Take, at: number, pan: number, gain: number, life: number, lo: number, hi: number, rise = .04) {
  const fast = 1 - Math.exp(-2 * Math.PI * hi / t.rate)
  const slow = 1 - Math.exp(-2 * Math.PI * lo / t.rate)
  const n = life * t.rate
  let top = 0, base = 0
  t.add(at, pan, gain / Math.sqrt(fast), life, i => {
    top += fast * (t.dice() * 2 - 1 - top)
    base += slow * (top - base)
    const u = i / n, env = u < rise ? u / rise : (1 - u) / (1 - rise)
    return (top - base) * env * env
  })
}

// A trapped air bubble rises in pitch as its effective mass falls. The
// much smaller satellites on the edge of a splash have shorter lifetimes.
function bubble(t: Take, at: number, pan: number, gain: number, hz: number) {
  const life = Math.min(.14, 93 / hz), n = t.rate * life
  let angle = 0, volume = 1
  const loss = .001 ** (1 / n), step = 2 * Math.PI * Math.min(.19, hz / t.rate)
  t.add(at, pan, gain, life, i => {
    angle += step * (1 + 1.4 * i / n)
    volume *= loss
    return volume * Math.sin(angle)
  })
}

function water(t: Take, at: number, side: number, force: number) {
  const hz = 710 + t.dice() * 805
  brush(t, at, side, force, .066, 470, 5100)
  bubble(t, at + .007, side, force, hz)
  bubble(t, at + .019, side, force * .31, hz * 1.85)
  for (let i = 0; i < 7; i++) {
    bubble(t, at + .035 + .159 * t.dice(), side + .1 * (t.dice() - .5),
      force * t.dice() * .16, 1700 + 1200 * t.dice())
  }
}

function step(t: Take, at: number, side: number, weight: number) {
  const hz = 85 + t.dice() * 42
  const toe = at + .056 + .062 * t.dice()
  strike(t, at, side, weight, block, hz, .185)
  brush(t, at, side, weight, .042, 220, 2700)
  strike(t, toe, side, .63 * weight, wood, hz * 1.87, .099)
  brush(t, toe, side, .71 * weight, .197, 610, 3260, .16)
}

function chain(t: Take, at: number, side: number, gain: number) {
  const hz = 407 + t.dice() * 260
  // The first few links take up the slack; the staple stops them abruptly.
  for (let i = 0; i < 12; i++) {
    const u = i / 12, a = at + u * (.47 - .21 * u) + .035 * t.dice()
    strike(t, a, side + .16 * u, gain * (.21 + .52 * t.dice()), iron, hz + t.dice() * 243, .14)
    brush(t, a, side, gain * .65, .033, 800, 6100)
  }
  strike(t, at + .294, side + .16, gain * .75, iron, 277, .335)
  strike(t, at + .298, side + .16, gain, block, 157, .244)
  brush(t, at + .302, side + .16, gain * 1.5, .084, 240, 5400)
}

export function tambourine(t: Take, at: number, force: number) {
  strike(t, at, .59, force, [[1,1,1],[1.59,.56,.76],[2.14,.39,.59],[2.3,.35,.38]], 184, .25)
  for (let j = 0; j < 9; j++) {
    const a = at + .01 + t.dice() * .058
    brush(t, a, .59, .71 * force, .036, 2900, 9200)
    strike(t, a, .59, .17 * force, iron, 1120 + 1370 * t.dice(), .091)
  }
}

export function foley(c: AudioContext, [p, action, pan, peak]: Cue) {
  const length = lengths[action]
  const t = new Take(c, length, Math.round(100000 * p))
  const rand = t.dice
  let cutoff = 10500
  switch (action) {
    case 'air':
    case 'river': {
      const deep = action === 'river'
      for (let i = 0; i < 9; i++) {
        const u = i / 9, side = deep ? pan - 1.12 * u : pan + .57 * (rand() - .5)
        brush(t, .68 * length * u, side, 1, length * (.18 + rand() * .19),
          deep ? 43 : 91, deep ? 164 : 620, .36 + rand() * .4)
        brush(t, .72 * length * u, -side, .26, .23 * length, 172, deep ? 397 : 1680, .41)
      }
      cutoff = deep ? 225 : 779
      break
    }
    case 'lap':
      for (const at of [0, .44, 1.86, 2.55]) {
        const side = pan + .23 * (rand() - .5)
        brush(t, at, side, 1, 1.11, 66, 646, .36)
        brush(t, at + .28, side, .73, .78, 510, 3400, .18)
        for (let i = 0; i < 19; i++) {
          bubble(t, at + .31 + .41 * rand(), side, .39 * rand(), 245 + 2130 * rand() ** 2)
        }
      }
      break
    case 'drop':
    case 'trickle':
      water(t, 0, pan, 1)
      water(t, .25 + rand() * .07, pan, .39)
      if (action === 'trickle') {
        for (const at of [.66, 1.55, 1.65, 2.21]) water(t, at, pan - .25 * rand(), .46 + .32 * rand())
      }
      break
    case 'passing':
    case 'steps':
    case 'shoe': {
      const far = action === 'passing'
      const count = far ? 7 : action === 'steps' ? 4 : 1
      for (let i = 0; i < count; i++) {
        const side = far ? pan * (1 - i * .31) : pan + (i % 2 ? .06 : -.06)
        const weight = far ? 1 - .17 * Math.abs(i - 3) : 1 - .083 * i
        step(t, i ? i * .489 + .062 * rand() : 0, side, weight)
      }
      cutoff = far ? 901 : 4900
      break
    }
    case 'palm':
      brush(t, 0, pan, 1.42, .055, 91, 2800)
      strike(t, .001, pan, .48, block, 137 + 46 * rand(), .13)
      brush(t, .021, pan, .81, .136, 224, 1100, .27)
      break
    case 'trowel':
    case 'silk':
      for (let i = 0; i < 17; i++) {
        brush(t, i * .031, pan + .008 * i, .41 + .59 * rand(), .29, 392, 4900, .4)
      }
      if (action === 'trowel') strike(t, .213, pan + .09, .59, iron, 487, .45)
      break
    case 'flame':
    case 'fall':
      brush(t, 0, pan, .72, length, 85, 667, .19)
      for (let i = 0; i < 25; i++) {
        const at = length * rand() * .84
        brush(t, at, pan, .12 + .28 * rand(), .037 + rand() * .18, 460, 2700, .28)
        brush(t, at, pan, .68 * rand(), .003 + .016 * rand(), 1200, 8700)
      }
      if (action === 'fall') {
        strike(t, .045, pan, 1, wood, 212, .18)
        strike(t, .138, pan, .42, wood, 209, .14)
        cutoff = 1400
      }
      break
    case 'glass':
      strike(t, 0, pan, .74, wood, 206, .153)
      strike(t, .004, pan, 1, glass, 1128 + rand() * 103, 1.42)
      brush(t, 0, pan, 1.21, .021, 420, 6000)
      break
    case 'rack':
    case 'catch':
    case 'neck': {
      const breakage = action === 'neck'
      const hz = (action === 'catch' ? 868 : 480) + 120 * rand()
      strike(t, 0, pan, 1, glass, hz, breakage ? .14 : .31)
      strike(t, .014, pan, .51, block, 155, .11)
      brush(t, 0, pan, 1.38, .04, 150, 4310)
      if (action === 'rack') strike(t, .089, pan - .06, .61, glass, hz * 1.16, .47)
      if (breakage) {
        brush(t, .008, pan, 2.5, .089, 340, 10400)
        for (let i = 0; i < 11; i++) {
          const u = rand()
          strike(t, .029 + .221 * u * u, pan + .33 * (rand() - .5), .36 - .24 * u,
            glass, 1100 + 2900 * rand(), .083 + .116 * rand())
        }
      }
      break
    }
    case 'skip': {
      const hz = 1340 + 270 * rand()
      strike(t, 0, pan, 1, glass, hz, .34)
      strike(t, .136, pan + .02, .52, glass, hz, .29)
      strike(t, .241, pan + .03, .24, glass, hz, .19)
      brush(t, .255, pan + .04, .43, .277, 373, 2900, .26)
      break
    }
    case 'sip':
    case 'wine':
      for (let i = 0; i < (action === 'sip' ? 4 : 8); i++) {
        const at = i * .119 + .041 * rand(), side = pan + i * .015
        bubble(t, at, side, .96 - .068 * i, 334 - i * 16)
        brush(t, at, side, .66, .18, 220, 1800, .28)
        bubble(t, at + .051, side, .38, 840 + 280 * rand())
      }
      break
    case 'bells':
    case 'reply': {
      // Four lugs and the heavier bell on the tip. Use the sizes and the
      // first clapper extrema from cast/amontillado/bells without a rig.
      const faint = action === 'reply'
      for (let n = 1; n <= 5; n++) {
        const size = n === 5 ? 1.12 : .89 + .023 * n
        const side = pan + (n === 5 ? 0 : n % 2 ? .041 : -.041)
        const speed = 1.46 * (12.5 + n * .67)
        const angle = speed * phase(p) + 1.46 * 2.4 * n
        const first = (1.5 * Math.PI - angle % Math.PI) % Math.PI / speed
        for (let j = 0; j < (faint ? 1 : 3); j++) {
          const at = first + j * Math.PI / speed
          const force = .53 ** j * (.5 + .5 * rand())
          brush(t, at, side, force, .018, 780, 5200)
          strike(t, at, side, force, bell, 1580 / size, .74 + .14 * rand())
        }
      }
      if (faint) cutoff = 1160
      break
    }
    case 'sconce':
    case 'lock':
    case 'key': {
      const bolt = action === 'lock', root = bolt ? 288 : action === 'key' ? 882 : 381
      brush(t, 0, pan, 1.31, .144, 230, 4000, .32)
      strike(t, .015, pan, .68, iron, root * 1.61, .19)
      strike(t, .086, pan, 1, iron, root, bolt ? .32 : .26)
      if (bolt) strike(t, .09, pan, 1.4, block, 172, .207)
      break
    }
    case 'links':
    case 'struggle':
      chain(t, 0, pan - .14, 1)
      if (action === 'struggle') {
        for (const at of [.41, .67, 1.21, 1.6, 1.92]) chain(t, at, pan - .18 * rand(), .54 + .55 * rand())
      } else chain(t, .55, pan, .47)
      break
    case 'bones':
      brush(t, 0, pan, .57, .77, 164, 2021, .31)
      for (let i = 0; i < 25; i++) {
        strike(t, .77 * rand() ** 2, pan + .36 * (rand() - .5), .22 + .61 * rand(),
          wood, 239 + rand() * 649, .038 + .091 * rand())
      }
      break
    case 'rasp':
    case 'slide':
    case 'draw': {
      const blade = action === 'draw', slab = action === 'slide'
      brush(t, 0, pan, .58, .64, slab ? 89 : 540, slab ? 370 : 6400, .38)
      for (let i = 0; i < 54; i++) {
        const u = i / 54, side = pan + .22 * u
        const force = (.27 + rand()) * (1 - u ** 3)
        brush(t, u * .55, side, force, .01 + .08 * rand(), 340, 927 + u * 3100)
        if (!blade) strike(t, u * .55, side, .22 * force, block, 225 + rand() * 919, .033)
      }
      if (!slab) strike(t, .265, pan + .14, blade ? .58 : .24, iron, blade ? 641 : 487, .45)
      break
    }
    case 'stone':
      strike(t, .004, pan, 1.2, block, 99 + 32 * rand(), .25)
      strike(t, .054, pan, .59, block, 184, .13)
      brush(t, 0, pan, 1.86, .158, 91, 1650)
      brush(t, .053, pan, .67, .277, 280, 3420, .21)
      break
    case 'point':
      strike(t, 0, pan, 1, iron, 611, .48)
      strike(t, .005, pan, .55, block, 161, .112)
      break
  }
  return t.finish(peak / 1000, cutoff)
}
