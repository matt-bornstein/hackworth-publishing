import type { Group } from 'three'
import { paint, tone, type Paint } from '../../../furniture/finishes'
import { front, oval, pi, ring, sequence, signs, tau, Workshop, type P, type XY } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, mesh, random } from '../../../world/workshop'
import { ease, mix } from '../phrasing'
import { cast } from '../relics/carving'
import { patina } from '../relics/patina'
import { dye, plain, type Finishes } from './finishes'

export const stapleX = .3048, shackleZ = -1.06, gateX = .03
const granite = -1.2192, apex = 1.017
const dark = dye(0x716259), iron = dye(0xbdb6aa), rust = dye(0xb46e43)
const brass = paint('lacquer', 0xdfaf65)
const { sin, cos } = Math

function mount(parent: Group, m: Workshop, finish: Finishes, name: string) {
  mesh(parent, cast(m, plain, name), finish.iron, 0, 0, 0).name = name
  if (m.batches.has(brass.finish)) {
    mesh(parent, cast(m, brass, 'Fire gilt'), patina('gilding'), 0, 0, 0).name = `Chasing · ${name}`
  }
}

// Forged return eyes, driven and leaded into the rear granite. The lower
// arm passes through the padlock's bow on the right, a link on the left.
function staple(s: Stage, side: number, finish: Finishes) {
  const socket = group(s.fixed, side * stapleX, 1.049, granite), art = group(socket)
  socket.name = art.name = `${side === -1 ? 'Left' : 'Right'} staple · leaded into granite`
  const m = new Workshop(), rng = random(side + 379)
  const tip = (side === -1 ? -1.103 : -1.02) - granite, r = .029
  const path: P[] = [[0, -.049, -.066], [0, -.049, .03]]
  for (const dy of signs) for (let i = 0; i <= 11; i++) {
    const a = pi / 2 * (i / 11 + (dy - 1) * .5)
    path.push([0, dy * .02 + r * sin(a), tip - r + r * cos(a)])
  }
  path.push([0, .049, .03], [0, .049, -.066])
  m.tube(iron, path, [.014, .0102, .0096, .0101, .0094, .0102, .0097, .0095, .0103, .014], 19)
  if (side < 0) {
    // A spring keeper turned out of the collar holds the loose eye up
    // within reach. The return hangs in front of it, not in the granite.
    m.tube(dark, [[-.018, -.049, .011], [-.038, -.06, .035], [-.044, -.118, .084],
      [-.047, -.274, .139], [-.038, -.326, .17], [-.035, -.339, .194],
      [-.035, -.339, .214], [-.035, -.334, .219]], [.005, .0031, .0038, .0029], 11, 35)
  }
  for (const dy of signs) {
    m.at([0, dy * .049, 0], front, () => {
      const lead = ring(.034, 27).map(([x, y]): XY => [x * (.86 + rng() * .28), y * (.91 + rng() * .21)])
      m.mould(dark, [0, 0, 0], [[-.009, lead], [.004, lead, .8], [.007, ring(.022, 27)]])
      // The punch leaves eight points around the square, upset shoulder.
      const edge = sequence(64, i => {
        const a = i * tau / 64, ray = .023 + .006 * cos(4 * a) ** 4
        return [sin(a) * ray, cos(a) * ray] as XY
      })
      m.mould(rust, [0, 0, 0], [[.004, edge, .4], [.009, edge], [.012, ring(.018, 64)]])
      m.turn(iron, [0, 0, 0], [[.009, .021], [.012, .019], [.0135, .015], [.014, .015],
        [.0146, .0165], [.018, .0165], [.02, .013], [.025, .0115], [.03, .0096]], 26)
      for (let i = 0; i < 8; i++) {
        const a = tau * i / 8
        m.bead(dark, [.023 * sin(a), .0109, .023 * cos(a)], [.0017, .0009, .0016], 9)
      }
    })
  }
  mount(art, m, finish, 'Wrought staple · upset cheeks and lead collars')
}

/** A punched plate. Draw both faces AND the returns in its bores; on the
 * seek after the key comes out the ward cavity can actually be seen. */
function pierced(m: Workshop, p: Paint, lo: number, hi: number, plate: XY[], holes: XY[][]) {
  m.mould(p, [0, 0, 0], [[lo, plate, .62], [hi, plate]], false)
  m.face(p, [0, lo, 0], plate, true, undefined, holes)
  m.face(p, [0, hi, 0], plate, false, undefined, holes)
  for (const hole of holes) {
    const rim = hole.toReversed()
    m.mould(tone(p, .46), [0, 0, 0], [[lo, rim, .41], [hi, rim]], false)
  }
}

function keyhole(radius: number, width: number, depth: number): XY[] {
  const arc = Math.asin(width / radius)
  const hole = sequence(31, i => {
    const a = mix(arc, tau - arc, i / 30)
    return [radius * sin(a), radius * cos(a)] as XY
  })
  return [[width, depth], ...hole, [-width, depth]]
}

function casework() {
  const m = new Workshop()
  m.at([0, 0, 0], front, () => {
    // Folded shell with rolled seams on both faces and a hollow lock box.
    const rim = oval(.104, .084, .023, 7)
    m.mould(dark, [0, 0, 0], [[-.024, oval(.094, .074, .02, 7)], [-.022, rim],
      [-.017, rim], [-.016, oval(.098, .080, .021, 7)]])
    // Stop the folded edge at the shoulders. A continuous top underneath
    // the pierced bridge would plug both shackle sockets.
    for (let i = 0; i < rim.length; i++) {
      const a = rim[i], b = rim[(i + 1) % rim.length]
      if (a[1] < -.038 && b[1] < -.038) continue
      m.patch(iron, 1, 3, (u, v) => [
        mix(a[0], b[0], u), mix(-.017, .016, v), mix(a[1], b[1], u), .67 + .33 * sin(pi * v),
      ])
    }
    m.outline(rust, [0, -.017, 0], rim, .0015, 8)
    m.outline(dark, [0, .015, 0], rim, .002, 9)
    const hole = keyhole(.0065, .0033, .0225)
    pierced(m, iron, .016, .0235, rim, [hole])
    m.outline(plain, [0, .0225, 0], oval(.102, .082, .022, 7), .0015, 9)
    m.outline(brass, [0, .0236, 0], oval(.094, .074, .021, 7), .00069, 7)
    // Cusped brass escutcheon, with punch marks still in the chased border.
    const cartouche = ring(.021, 64, .031).map(([x, z], i): XY => [
      x * (.84 + .16 * cos(tau * 6 * i / 64)), z + .002,
    ])
    pierced(m, brass, .0233, .0265, cartouche, [hole])
    m.outline(tone(brass, .47), [0, .0265, 0], cartouche, .00074, 8)
    m.outline(tone(brass, .45), [0, .0267, 0], keyhole(.0074, .0044, .0236), .00052, 7)
    for (const side of signs) {
      m.tube(brass, [[.014 * side, .024, .018], [.026 * side, .024, .01],
        [.034 * side, .024, -.004], [.027 * side, .024, -.012], [.023 * side, .024, -.008],
        [.026 * side, .024, -.006]], [.0007, .00138, .0011, .00049], 8, 32)
      for (let i = 0; i < 10; i++) {
        const a = mix(.7, 2.65, i / 9)
        m.bead(tone(brass, .51), [.014 * side * sin(a), .0265, .023 * cos(a)], .00063, 7)
      }
    }
    for (const x of signs) for (const z of signs) {
      const h: P = [.034 * x, 0, .024 * z]
      m.turn(rust, h, [[.0233, .0066], [.0245, .006], [.0251, .0046]], 14)
      m.turn(plain, h, [[.024, .004], [.026, .0047], [.0277, .004], [.0284, .0027]], 11)
      m.bead(dark, [h[0], -.022, h[2]], [.005, .003, .005], 12, 6)
    }
  })
  const sockets = signs.map(side => ring(.0082, 24).map(([x,z]): XY => [x + side * gateX, z]))
  pierced(m, dark, .037, .046, oval(.093, .045, .01), sockets)
  for (const side of signs) {
    const p: P = [gateX * side, .046, 0]
    m.hoop(plain, p, .0102, .002, 26, 9)
    m.hoop(brass, p, .0122, .0008, 24, 7)
  }
  return m
}

function hasp() {
  const m = new Workshop()
  // The long left leg never leaves its socket. The short notched one
  // clears the chain eye when the case is lowered.
  const bow: P[] = [[-gateX, -.037, 0], [-gateX, .022, 0]]
  for (let i = 0; i <= 26; i++) {
    const a = i * pi / 26
    bow.push([-gateX * cos(a), .077 + gateX * sin(a), 0])
  }
  bow.push([gateX, .036, 0])
  m.tube(plain, bow, [.0076, .0072, .0074, .007, .0072, .0075], 17)
  m.turn(iron, [gateX, 0, 0], [[.0265, .0053], [.0286, .0074], [.032, .0074],
    [.0321, .0051], [.035, .0051], [.036, .0075]], 19)
  return m
}

function wardedKey() {
  const m = new Workshop()
  m.at([0, 0, 0], front, () => {
    m.turn(iron, [0, 0, 0], [[-.107, .003], [-.105, .0044], [-.050, .0047],
      [-.049, .0066], [-.046, .0066], [-.045, .0052], [-.042, .0057], [-.039, .0057],
      [-.036, .0045], [-.033, .0058], [-.031, .007], [-.026, .007], [-.020, .0035]], 23)
    for (const z of [-.047, -.041, -.030]) m.hoop(brass, [0, z, 0], .00645, .00089, 23, 8)
  })
  // Open wards cut through the bit, not ink lines across a rectangular key.
  m.block(iron, [0, -.006, -.095], [.004, .006, .021], .00049)
  for (const [z, height, width] of [[-.103, .011, .004], [-.095, .006, .006], [-.087, .01, .004]]) {
    m.block(plain, [0, -.008 - .5 * height, z], [.0043, height, width], .00049)
  }
  m.block(plain, [0, -.0181, -.101], [.0046, .003, .008], .0005)
  // Two fluted lobes surround a pierced quatrefoil. The origin remains
  // in the open bow so the actor can hook a finger through it.
  for (const side of signs) {
    const hoop: P[] = [[0, 0, -.024], [0, .012 * side, -.024], [0, .021 * side, -.017],
      [0, .019 * side, -.005], [0, .023 * side, .005], [0, .019 * side, .016],
      [0, .009 * side, .018], [0, 0, .025]]
    m.tube(iron, hoop, [.004, .0032, .003, .0026, .0034], 11, 41)
    m.tube(brass, hoop.map(([x,y,z]): P => [x + .0029, y, z]), .00069, 7, 41)
    m.tube(brass, [[0, side * .02, -.005], [0, side * .012, -.009],
      [0, side * .01, -.003], [0, side * .013, .001]], [.0025, .0014, .0008], 8, 15)
  }
  m.bead(brass, [0, 0, .025], [.0038, .0056, .0042], 14, 8)
  return m
}

export function ironwork(s: Stage, finish: Finishes) {
  for (const side of signs) staple(s, side, finish)
  const lock = group(s.live), shackle = group(lock), key = group(s.live)
  lock.name = 'Padlock · pierced Venetian box lock'
  shackle.name = 'Sliding bow · captive left leg'
  key.name = 'Warded key · open bow'
  mount(lock, casework(), finish, lock.name)
  mount(shackle, hasp(), finish, shackle.name)
  mount(key, wardedKey(), finish, key.name)
  return {
    lock, key,
    sample(closure: number, draw: number, rattle: number) {
      const angle = .062 * rattle, y = .854 + .056 * ease(closure, 0, .66)
      lock.rotation.z = angle
      lock.position.set(stapleX + (apex - y) * sin(angle), apex - (apex - y) * cos(angle), shackleZ)
      shackle.position.y = .91 - y
      key.visible = draw < 1
      key.position.copy(lock.position)
      key.position.z += .092 + .36 * draw
      key.rotation.set(0, 0, angle - (1 - ease(closure, .55, 1)) * 1.49)
    },
  }
}
