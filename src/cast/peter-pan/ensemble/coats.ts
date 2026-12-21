import { bell, ease, fade, mix, Piece, sides, tau, v, type Dye } from '../../fitting/pattern'
import { band, belt, button, cuffs, inset, piping, placket, pocket, revers, roll, tie, welt,
  type Edge } from '../../fitting/seams'
import type { Suit } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { braid, brass, fasten, milk, pewter } from '../company/atelier'
import { layer } from '../leads/motion'
import { sew } from './cloth'
import type { Sitter } from './studies'
import { bloom } from './trimmings'

const { cos, PI, sin } = Math
const black = 0x262229, horn = 0x654539, ecru = 0xe2c7a0
const tails = (drop: number) => (a: number) => -drop * ease(.84, -.62, cos(a))

// Shirt points below a turned collar. Let the knot rise over the points
// but tuck the broad tail under the bottom of the waistcoat.
function stock(s: Suit, silk: Dye, bottom: number, bow = false) {
  const { body, coat } = s
  for (const k of sides) {
    inset(coat, body, milk, [[.31 * k, .852], [.036 * k, .97], [.176 * k, 1]],
      [[.341 * k, .866], [.478 * k, .928], [.747 * k, 1]], 14, 9, 12, 4)
  }
  if (!bow) {
    tie(s, silk, bottom, .107, -.014)
    button(s.metal, body, 0, .786, 0xe5d4ac, 4.32, 19)
    return
  }
  const loops = new Piece()
  for (const k of sides) {
    const fold = (t: number, u: number) => {
      const bend = sin(PI * t), x = k * (.046 + .39 * bend)
      return body(x, .896 + .014 * k * t + (u - .5) * (.032 + .069 * bend),
        20 + 8 * sin(tau * t) + 4.3 * cos(10 * u) * bend)
    }
    loops.patch(30, 12, (t, u) => [fold(t, u), fade(silk, .81 + .17 * cos(10 * u) + .14 * sin(tau * t))])
    for (const u of [0, 1]) loops.cord(fade(silk, 1.46), .61, t => fold(t, u), 30, 4)
  }
  loops.patch(12, 9, (u, t) =>
    [body(.183 * (u - .5), .87 + .066 * t, 15 + 16 * sin(PI * t) + 1.93 * cos(14 * u)), silk])
  layer(s.f, 'Hand-tied silk bow', loops, 'satin', 'coat')
}

function formal(s: Suit, facing: number, silk: number, waistcoat: number, width: number, bow = false) {
  const { coat, body } = s
  revers(s, milk, facing, .264, width)
  const front = (k: number): Edge => [[.043 * k, .271], [.102 * k, .443], [.228 * k, .67]]
  inset(coat, body, waistcoat, front(-1), front(1), 6, 8, 16, 1.16)
  for (const k of sides) {
    const hem: Edge = [[0, .588], [.23 * k, .69]]
    inset(coat, body, waistcoat, [[.004 * k, .542], [.219 * k, .597]], hem, 7, 9, 6)
    welt(coat, body, fade(waistcoat, 1.39), hem, 1.37, 9, 13)
  }
  fasten(s, 0, .358, .547, 4, fade(waistcoat, .54), 4.24, 11)
  stock(s, silk, .608, bow)
  cuffs(s, milk, fade(milk, .82), .042)
  for (const { side, at } of s.arms) {
    for (let j = 0; j < 3; j++) button(s.metal, at, -side * 1.92, .86 + j * .031, horn, 4.84, 3.4)
  }
}

// A real alternating link chain from the waistcoat button to the welt.
// The right end hangs lower. Keep the whole drop on the coat's targets.
function albert(s: Suit, k: number, metal: number) {
  const chain = new Piece()
  const at = (u: number, h: number, r: number) => s.body(k * .734 * u, .477 - .079 * sin(PI * u) - .04 * u + h, r)
  for (let j = 0; j < 26; j++) {
    const flat = j % 2 === 0
    chain.cord(metal, .78, t => at((j + .81 * cos(tau * t)) / 25,
      (flat ? .0037 : .00056) * sin(tau * t), 13 + (flat ? .42 : 2.11) * sin(tau * t)), 14, 5)
  }
  button(chain, s.body, 0, .477, metal, 4.72, 12)
  button(chain, s.body, k * .734, .437, metal, 3.65, 12)
  layer(s.f, 'Alternating Albert links', chain, 'filigree', 'coat', 0, false)
}

function handkerchief(s: Suit, facing: number, linen: number) {
  const { body, coat } = s
  for (let i = 0; i < 3; i++) {
    const x = .52 + i * .102
    inset(coat, body, linen, [[x, .652], [x + .102, .729 - .013 * i]],
      [[x + .187, .661], [x + .124, .724 - .013 * i]], 4 + i * 3, 8, 7)
  }
  inset(coat, body, facing, [[.5, .633], [.5, .661]], [[.93, .647], [.93, .676]], 13, 12, 5)
}

function corsage(s: Suit, flower: number, ribbon: number) {
  const pins = new Piece(), anchor = s.body(.473, .774, 15)
  bloom(pins, anchor, v(.44, .31, 1), 20, flower, 3.62)
  for (const k of sides) {
    inset(pins, s.body, ribbon, [[.464 + k * .083, .674], [.46, .754]],
      [[.526 + k * .079, .663], [.507, .744]], 16, 6, 10)
  }
  layer(s.f, 'Buttonhole with ribbon ends', pins, 'satin', 'coat', .39, false)
}

function gaiters(s: Suit, high: number, leather: number, trim: number) {
  for (const { at } of s.legs) {
    band(s.trousers, at, high - .039, high, leather, 5, 40)
    for (let i = 0; i < 5; i++) {
      const h = mix(.077, high - .013, i / 4)
      button(s.metal, at, 1.17, h, trim, 4.1, 7)
    }
    welt(s.trousers, at, fade(leather, 1.64), [[1.31, .034], [1.31, high]], 1.43, 4)
  }
}

// Double shoulder cape on the cabman's greatcoat, cut separately over
// both sleeves. Roll in the wide back, hinge the outer wings at the cap.
function cape(s: Suit) {
  const cape = new Piece(), green = 0x354847
  for (let i = 0; i < 2; i++) {
    const fold = (a: number, t: number, lift = 0) => {
      const low = .59 + .138 * i + .069 * cos(a)
      return s.body(a, mix(low, .967, t), 11 + 9 * i + lift + (1 - t) * (8 + 3 * sin(a * 12 - t)))
    }
    cape.patch(80, 15, (u, t) => [fold(tau * u, t), fade(green, .81 + .124 * cos(u * tau * 12) + .14 * i)])
    cape.patch(80, 3, (u, t) => [fold(tau * u, 0, -22 * t), fade(green, .58)])
    cape.cord(0x212f34, 3.1, t => fold(tau * t, 0), 80)
    for (const { at } of s.arms) {
      const edge = (u: number) => .431 - .113 * i + .036 * cos(tau * u)
      cape.patch(40, 13, (u, t) => {
        const y = mix(.103, edge(u), t)
        return [at(tau * u, y, 5 + 9 * i + 11 * t + 3 * cos(u * tau * 8)), fade(green, .86 + .086 * cos(u * tau * 8))]
      })
      cape.cord(0x233335, 2.81, u => at(tau * u, edge(u), 16 + 9 * i + 3 * cos(u * tau * 8)), 40)
    }
  }
  layer(s.f, 'Two tiers of coach cloth', cape, 'cloth', 'coat')
}

function school(s: Suit, trim: number) {
  for (const { at } of s.legs) {
    band(s.trousers, at, .307, .348, 0x3b3740, 2.61, 36)
    for (const h of [.311, .339]) s.trousers.cord(trim, 1.44, t => at(t * tau, h, 4.7), 36, 5)
    band(s.trousers, at, .378, .419, trim, 4.33, 36)
    button(s.metal, at, 1.42, .395, horn, 5.71, 8)
  }
}

export function coats(f: PortraitFit, who: Sitter) {
  switch (who.person) {
    case 'suitor':
      return sew(f, who, {
        name: 'Claret cutaway', dye: 0x59323b, stock: 'herringbone', length: 42, hemline: tails(195),
        trousers: 0x5c5454, trouserStock: 'chalk stripe', shoes: ['chelsea', 0x442824, 0x84523a],
      }, s => {
        formal(s, 0x3e2530, 0x5c596a, 0xb29c78, .884)
        fasten(s, 0, .068, .24, 3, horn, 7.6)
        albert(s, -1, brass)
        handkerchief(s, 0x592e3a, 0xf9eddf)
        piping(s, 0x755359, s.hem + .034)
      })
    case 'admirer':
      return sew(f, who, {
        name: 'Bottle-green double breast', dye: 0x314637, stock: 'cloth', neck: [82, 78, 13],
        length: 111, trousers: 0x443f39, shoes: ['oxford', 0x332529, 0x5e4536, 1.029],
      }, s => {
        formal(s, 0x293834, 0xa46938, 0xa4805e, .918, true)
        for (const k of sides) {
          fasten(s, k * .287, .014, .395, 4, horn, 8.13)
          pocket(s, k * .89, .232, .532, .262, 0x344937, 0x2c3e30, undefined, -.017 * k)
        }
        corsage(s, 0xf0dfb9, 0x944336)
      })
    case 'clerk':
      return sew(f, who, {
        name: 'Narrow chalk-stripe three-piece', dye: 0x454455, stock: 'chalk stripe', length: 76,
        trousers: 0x464455, trouserStock: 'chalk stripe', shoes: ['derby', 0x432d26, 0x855439, .95],
      }, s => {
        formal(s, 0x373847, 0x3e6557, 0x695a4c, .688)
        placket(s, 0x40414d, .08, s.hem + .007, .328, .061)
        fasten(s, 0, .003, .277, 3, black)
        pocket(s, -.77, .253, .631, .253, 0x383847, 0x444454, horn, .019)
        handkerchief(s, 0x42445b, 0xc4c8c2)
      })
    case 'coachman':
      return sew(f, who, {
        name: 'Bottle-drab coach box greatcoat', dye: 0x354442, stock: 'cloth', length: 289,
        neck: [82, 83, 28], crumple: 1.4, hemline: tails(45),
        trousers: 0x6e6657, boot: [.33, 0x392923, 0x694739], shoes: ['buskin', 0x382521, 0x69422e, 1.02, .19],
      }, s => {
        roll(s, 0x63453a, 27, 11)
        cuffs(s, 0x2d3132, 0x836443, .139)
        for (const k of sides) fasten(s, k * .25, -.17, .534, 6, brass, 9.61, 6.81)
        cape(s)
        gaiters(s, .349, 0x513529, pewter)
      })
    case 'porter':
      return sew(f, who, {
        name: 'Railway serge with madder piping', dye: 0x283246, stock: 'herringbone',
        neck: [78, 78, 22], length: 123, trousers: 0x30374b,
        shoes: ['derby', 0x2d2826, 0x605045, 1.04, .14],
      }, s => {
        const red = 0x943337
        band(s.coat, s.body, .952, .999, red)
        placket(s, 0x242837, 0, s.hem, .979, .088)
        welt(s.coat, s.body, red, [[-.1, s.hem], [-.1, .979]], 2.31)
        fasten(s, 0, -.022, .899, 8, brass, 8.4)
        for (const k of sides) pocket(s, k * .676, .683, .53, .179, 0x263245, 0x2f3d53, brass, k * .01)
        for (const { at } of s.arms) braid(s.coat, at, .857, .109, 0x26304b, red, 32, 4)
        belt(s, .113, .089, 0x40302b, brass)
      })
    case 'bridegroom':
      return sew(f, who, {
        name: 'Smoke-black morning coat', dye: 0x282733, stock: 'cloth', length: 38,
        neck: [75, 73, 15], hemline: tails(286), crumple: .54, trousers: 0x686674,
        trouserStock: 'chalk stripe', shoes: ['spat', 0x332b30, 0xaa9179, .962],
      }, s => {
        formal(s, 0x312d38, 0xbcb5b1, 0xd1c4ae, .77)
        fasten(s, 0, .232, .232, 1, black, 9)
        corsage(s, 0xf0cbcd, 0xb96474)
        for (const k of sides) {
          button(s.coat, s.body, PI + .314 * k, .073, black, 7)
          welt(s.coat, s.body, 0x493b43, [[PI + .226 * k, s.hem], [PI + .28 * k, .056]], 1.59)
        }
        gaiters(s, .159, 0xaaa79e, pewter)
      })
    case 'schoolboy':
      return sew(f, who, {
        name: 'Braid-edged school blazer', dye: 0x283855, stock: 'cloth', length: 86,
        trousers: (_, h) => h < .38 ? 0x38343c : 0x3b455a, crease: 1.05,
        legRelief: (_, h) => 9 * bell(h, .47, .08), shoes: ['oxford', 0x422e28, 0x734a38, .97, .19],
      }, s => {
        revers(s, milk, 0x334363, .419, .79, 0x974743)
        stock(s, 0x993337, .492)
        fasten(s, 0, .068, .381, 4, brass, 6.88)
        piping(s, 0x9b4345, s.hem + .018)
        cuffs(s, 0x334264, 0x954843)
        pocket(s, .74, .675, .46, .161, 0x243756, 0x343f5b, brass)
        school(s, 0x984649)
      })
    case 'man':
      return sew(f, who, {
        name: 'Walnut windowpane sack coat', dye: 0x79624f, stock: 'windowpane', length: 151,
        trousers: 0x585052, trouserStock: 'herringbone', shoes: ['chelsea', 0x46302c, 0x754d38, .983, .08],
      }, s => {
        formal(s, 0x5b4a3f, 0x684158, 0x4c5047, 1.01, true)
        for (const k of sides) pocket(s, .927 * k, .214, .673, .262, 0x775d48, 0x6d5646, horn)
        albert(s, 1, pewter)
        fasten(s, 0, -.054, .224, 3, horn)
      })
    case 'boy':
      return sew(f, who, {
        name: 'Rust Norfolk jacket', dye: 0x974a32, stock: 'herringbone', length: 94,
        trousers: (_, h) => h < .38 ? 0x3a404a : 0x6c4432, crease: .4,
        legRelief: (_, h) => 14 * bell(h, .487, .1), shoes: ['derby', 0x533326, 0x90654b, .907, .34],
      }, s => {
        roll(s, ecru, 17, 6)
        placket(s, 0x91462f, 0, s.hem, .91)
        for (const k of sides) for (const a of [.55 * k, PI + .56 * k]) {
          const edge = (x: number): Edge => [[a + x, s.hem], [a + x, .44], [a + x + .225 * k, .916]]
          inset(s.coat, s.body, 0xa25d3d, edge(-.087), edge(.087), 5)
          welt(s.coat, s.body, 0x643d33, edge(.087), 1.42, 5)
        }
        fasten(s, 0, .313, .884, 5, horn)
        belt(s, .114, .083, 0x623d2b, brass)
        cuffs(s, 0x6d392d, ecru)
        school(s, ecru)
      })
    case 'driver':
      return sew(f, who, {
        name: 'Weathered omnibus reefer', dye: 0x414b50, stock: 'hopsack', length: 197,
        neck: [86, 84, 16], trousers: 0x453c39, boot: [.241, 0x43332a, 0x674733],
        shoes: ['buskin', 0x48342a, 0x714b37, 1.04, .21],
      }, s => {
        roll(s, 0xaa764e, 32, 16, 6)
        for (const k of sides) {
          fasten(s, .217 * k, .022, .781, 6, pewter, 8.41)
          pocket(s, .876 * k, .327, .688, .293, 0x455459, 0x3b4548, horn, .044 * k)
        }
        inset(s.coat, s.body, 0x6b5443, [[-.44, .68], [.1, .749], [.27, .966]],
          [[-.19, .673], [.319, .742], [.71, .954]], 11, 9, 12, 5)
        cuffs(s, 0x483731, 0x795438, .146)
        gaiters(s, .258, 0x503528, brass)
      })
    default: throw new Error(`No coat for ${who.person}`)
  }
}
