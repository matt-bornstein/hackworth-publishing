import { MeshStandardMaterial } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, rosewood, satinwood, silver, tone, walnut } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { seat } from '../../../furniture/seamwork'
import { cushion } from '../../../furniture/upholstery'
import { front, oval, pi, radial, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { bentwoodRack, consoleTable, parcel } from '../../../world/interiors/collections/shop'
import { fitting, foldingFan, treadle } from '../../../world/interiors/collections/wardrobe'
import { basket, shoes } from '../../../world/interiors/heirlooms/bench'
import { openTrunk, valet } from '../../../world/interiors/heirlooms/tailoring'
import { canvasMap, group, material, random } from '../../../world/workshop'
import type { Visit } from '../story'
import { bathLinen } from './bath'
import { sconce } from './hearth'
import { carve, cut, honey, milk, origin, petrol, scan, thread, type House } from './workroom'

const { sin, cos } = Math

/** A pair of family prints. The little boats on the Round Pond have the
 * same hulls as the models over the bookshelf in the day nursery. */
function engraving(winter: boolean) {
  return material(`No. 14 · Kensington ${winter}`, () => {
    const rng = random(winter ? 233 : 197)
    const map = canvasMap(1080, 736, c => {
      c.fillStyle = '#efe4c8'
      c.fillRect(0, 0, 1080, 736)
      c.save()
      c.beginPath()
      c.rect(57, 61, 966, 589)
      c.clip()
      const sky = c.createLinearGradient(0, 61, 0, 429)
      sky.addColorStop(0, winter ? '#8d9aa7' : '#8aadb9')
      sky.addColorStop(1, winter ? '#e9d4bb' : '#f4d392')
      c.fillStyle = sky
      c.fillRect(57, 61, 966, 589)
      for (let j = 0; j < 110; j++) {
        c.fillStyle = '#f8e8d426'
        c.beginPath()
        c.ellipse(1080 * rng(), 114 + 163 * rng(), 36 + 66 * rng(), 14 * rng(), -.1, 0, tau)
        c.fill()
      }
      for (let j = 0; j < 60; j++) {
        const x = 55 + j * 19, y = 394 - 39 * rng()
        c.fillStyle = j % 3 ? '#726b58' : '#797665'
        c.fillRect(x - 16, y - 45, 72, 114)
        c.fillRect(x - 6, y - 73, 16, 59)
        c.fillRect(x - 7, y - 76, 18, 7)
        c.fillStyle = '#9b916f'
        for (let i = 0; i < 5; ++i) c.fillRect(x + 14 * i, y - 11, 6, 17)
      }
      for (let j = 0; j < 595; ++j) {
        c.fillStyle = winter ? '#4d5554ad' : rng() < .5 ? '#766a3ac4' : '#3f5146ce'
        c.beginPath()
        c.arc(1080 * rng(), 340 + 105 * rng(), 5 + 17 * rng(), 0, tau)
        c.fill()
      }
      c.fillStyle = winter ? '#b6bec1' : '#799ca4'
      c.fillRect(57, 424, 966, 227)
      for (let j = 0; j < 1800; ++j) {
        c.fillStyle = j % 3 ? '#f4edd582' : '#3f545c9a'
        c.fillRect(1080 * rng(), 422 + 237 * rng(), rng() * 62, rng() * 3)
      }
      for (const [x, y, s] of [[354, 531, .7], [798, 464, .34], [628, 571, 1]]) {
        c.save()
        c.translate(x, y)
        c.scale(s, s)
        c.strokeStyle = '#45312c'
        c.lineWidth = 3
        c.beginPath()
        c.moveTo(0, -174)
        c.lineTo(0, 0)
        c.stroke()
        c.fillStyle = '#f5e5bf'
        c.beginPath()
        c.moveTo(-7, -154)
        c.lineTo(-63, -24)
        c.lineTo(-7, -24)
        c.fill()
        c.beginPath()
        c.moveTo(6, -156)
        c.lineTo(6, -26)
        c.lineTo(75, -26)
        c.fill()
        c.fillStyle = '#763934'
        c.beginPath()
        c.moveTo(-91, -13)
        c.lineTo(-71, 0)
        c.lineTo(60, 0)
        c.lineTo(93, -13)
        c.fill()
        c.restore()
      }
      c.fillStyle = winter ? '#e8ded3' : '#5e623e'
      c.beginPath()
      c.moveTo(0, 524)
      c.quadraticCurveTo(240, 661, 1080, 638)
      c.lineTo(1080, 736)
      c.lineTo(0, 736)
      c.fill()
      const limb = (x: number, y: number, a: number, l: number, n: number) => {
        const u = x + sin(a) * l, v = y - cos(a) * l
        c.strokeStyle = '#423d31'
        c.lineWidth = .8 + .232 * n ** 2
        c.beginPath()
        c.moveTo(x, y)
        c.quadraticCurveTo(.43 * x + .57 * u + rng() * 7, .62 * y + .38 * v, u, v)
        c.stroke()
        if (n > 0) {
          limb(u, v, a + .15 + rng() * .6, .79 * l, n - 1)
          limb(u, v, a - .16 - rng() * .42, .72 * l, n - 1)
        } else if (!winter) {
          c.fillStyle = rng() < .54 ? '#38422f82' : '#737439a0'
          c.beginPath()
          c.arc(u, v, 16 + rng() * 11, 0, tau)
          c.fill()
        }
      }
      limb(85, 607, .08, 141, 8)
      limb(978, 647, -.21, 163, 8)
      for (let i = 0; i < 14048; ++i) {
        c.fillStyle = rng() < .5 ? '#29100923' : '#fff7da1b'
        c.fillRect(rng() * 1080, rng() * 736, 1, 2)
      }
      c.restore()
      c.lineWidth = 2
      c.strokeStyle = '#795937'
      c.strokeRect(54, 58, 972, 595)
      c.font = 'italic 29px Georgia, serif'
      c.textAlign = 'center'
      c.fillStyle = '#503d2a'
      c.fillText('The Round Pond', 540, 705)
    })
    return new MeshStandardMaterial({ name: 'Mounted batiste · Kensington', map, vertexColors: true, roughness: .81 })
  }) as MeshStandardMaterial
}

function print(p: House, at: P, yaw: number, width: number, winter = false) {
  const g = p.place(`Kensington · ${winter ? 'winter' : 'summer'} afternoon`, at, yaw)
  const h = width * .681
  carve(g, m => {
    m.block(rosewood, origin, [width + .115, h + .115, .036], .006)
    m.at(origin, front, () => {
      for (const [delta, depth, r, finish] of [[.012, .031, .009, satinwood], [.042, .024, .011, bronze],
        [.081, .028, .016, walnut], [.107, .032, .009, brass]] as const) {
        m.outline(finish, [0, depth, 0], oval(width + delta, h + delta, .01), r, 9)
      }
      for (const k of signs) for (const j of signs) screw(m, [k * (width / 2 + .036), .043, j * (h / 2 + .042)], .009)
      m.face(paint('glass', 0xadbdb7), [0, .027, 0], oval(width, h, .006))
    })
    const hook = 2.956 - at[1]
    if (hook > h / 2) {
      m.tube(bronze, [[-.379 * width, h / 2 + .034, 0], [0, hook, .009], [.379 * width, h / 2 + .034, 0]], .003)
      m.bead(brass, [0, hook, .011], .018)
    }
  })
  carve(g, m => m.patch(cut(), 1, 1, (u, v) => [width * (u - .5), h * (v - .5), .019, 1, u, v]), engraving(winter))
}

/** A cotton sampler, under glass. The single lit window, little pair of
 * trees and two courting birds are worked in raised, crossing threads. */
function sampler(p: House, memory: boolean) {
  const mount = p.place('Over the fire · a house in cross-stitch', [4.117, 2.211, -2.05], -pi / 2)
  carve(mount, m => {
    m.block(rosewood, origin, [1.366, .94, .041], .006)
    m.at(origin, front, () => {
      m.outline(satinwood, [0, .027, 0], oval(1.328, .902, .017), .014, 8)
      m.outline(brass, [0, .033, 0], oval(1.276, .863, .017), .004, 7)
      m.outline(walnut, [0, .032, 0], oval(1.231, .829, .012), .014, 8)
      m.face(paint('glass', 0xc3cdce), [0, .047, 0], oval(1.227, .826, .006))
    })
    m.patch(cut(0xffebc9), 39, 21, (u, v) => {
      const x = 1.223 * (u - .5), y = .823 * (v - .5)
      return [x, y, .023 + .001 * sin(18 * u + 7 * v), .94 + .05 * sin(12 * v), x, y]
    })
    m.tube(bronze, [[-.466, .455, 0], [0, .763, 0], [.466, .455, 0]], .0035)
  }, scan('linen', 0xffe8c6, .412))
  const motifs = {
    tree: ['....o....', '...ovo...', '..ovvvo..', '.ovvvvvo.', '..vvvov..',
      '.ovvovvo.', 'ovvvvvvvo', '...v|v...', '....|....', '...|||...'],
    house: ['...||..o.......', '...||.ooo......', '...o.ooooo.....', '....ooooooo....', '...ooooooooo...',
      '..ooooooooooo..', '.ooooooooooooo.', '..|.........|..', '..|.||.**.|||..', '..|.||.**.|||..',
      '..|.........|..', '..|....o....|..', '..|...|||...|..', '..|...|||...|..', '..|||||||||||..'],
    bird: ['....v....', '...vv....', '..vvvv.o.', 'o.vvvvvv*', '.vvvvvv..', '...ooo...', '....|....'],
    flower: ['..o..', '.ooo.', 'oo*oo', '.ooo.', '..o..'],
  }
  const colours = { v: 0x405c51, o: 0x964c3d, '|': 0x624133, '*': 0xe5af4b }
  const stitch = (which: keyof typeof motifs, x: number, y: number, pitch: number, sign = 1) => {
    const rows = motifs[which]
    for (const [j, row] of rows.entries()) for (const [i, cell] of [...row].entries()) {
      if (cell === '.') continue
      const pigment = colours[cell as keyof typeof colours]
      p.stamp(mount, 'Stitch · ' + cell, [x + sign * pitch * (i - row.length / 2 + .5),
        y - pitch * (j - rows.length / 2 + .5), .026], origin, m => {
        const silk = paint('batiste', pigment)
        m.rod(silk, [-.45, -.45, 0], [.45, .45, 0], .13, .13, 6)
        m.rod(silk, [-.45, .45, .12], [.45, -.45, .12], .13, .13, 6)
      }, [pitch, pitch, pitch], .941 + .073 * sin(i + j))
    }
  }
  stitch('house', 0, -.071, .026)
  for (const k of signs) {
    stitch('tree', .36 * k, -.124, .026)
    if (!memory || k < 0) stitch('bird', k * .243, .187, .019, -k)
    for (let j = -7; j <= 7; j++) stitch('flower', j * .078, .355 * k, .009)
    for (let j = -4; j <= 4; j++) stitch('flower', .546 * k, .071 * j, .009)
  }
  carve(mount, m => {
    radial(9, a => m.rod(honey, [.053 * cos(a), .215 + .053 * sin(a), .028],
      [.086 * cos(a), .215 + .086 * sin(a), .028], .003))
    m.at([0, .215, .027], front, () => m.hoop(honey, origin, .039, .006))
    m.tube(honey, sequence(181, i => [(i - 90) * .005, -.266 + .009 * sin(31 * pi * i / 180), .027]), .0036)
  })
}

function cradle(m: Workshop) {
  for (const k of signs) {
    m.tube(walnut, sequence(41, i => {
      const x = i / 42 - .476
      return [x, .022 + .52 * x * x, k * .324]
    }), .021, 10)
    for (const j of signs) m.turn(walnut, [k * .246, 0, .324 * j], [[.037, .024], [.069, .032],
      [.093, .028], [.281, .022], [.311, .036], [.353, .033]], 18)
  }
  m.block(rosewood, [0, .348, 0], [.584, .061, .938], .012, .092)
  for (const y of [.382, .641]) m.outline(walnut, [0, y, 0], oval(.551, .919, .063), .023, 12)
  for (const k of signs) {
    m.block(rosewood, [0, .508, k * .44], [.489, .276, .031], .008)
    for (let i = 0; i < 10; ++i) {
      m.turn(walnut, [.274 * k, .377, (i - 4.5) * .086], [[0, .013], [.038, .01], [.065, .017],
        [.117, .012], [.173, .009], [.197, .016], [.23, .011], [.272, .012]], 12)
    }
  }
  cushion(m, thread, [0, .435, 0], [.527, .091, .842])
  cushion(m, thread, [0, .502, -.272], [.427, .071, .227], true)
  m.patch(thread, 72, 27, (u, v) => {
    const a = pi * u
    const r = .279 + .014 * sin(32 * pi * v)
    return [r * cos(a), .644 + r * 1.36 * sin(a), -.457 + .419 * v, .84 + .13 * sin(32 * pi * v), u, v]
  })
  m.tube(honey, sequence(71, i => {
    const a = pi * i / 70
    return [.28 * cos(a), .644 + .381 * sin(a), -.038]
  }), .008, 8, 0, false, .032)
}

function bench(p: House) {
  const b = p.place('Passage bench · facing the nursery', [-2, 0, 8.05], pi, 1.28, .61)
  carve(b, m => {
    for (const side of signs) {
      for (const k of signs) m.turn(walnut, [side * .527, 0, k * .211], [
        [0, .041], [.013, .046], [.042, .034], [.086, .044], [.14, .024], [.221, .033],
        [.256, .027], [.279, .041], [.323, .041],
      ], 18)
      m.turn(walnut, [side * .527, .31, -.221], [[0, .039], [.524, .031], [.573, .041],
        [.597, .024], [.625, .031], [.65, 0]], 21)
    }
    m.block(rosewood, [0, .32, 0], [1.225, .072, .546], .009)
    m.block(walnut, [0, .831, -.228], [1.143, .088, .057], .009)
    for (let i = -5; i <= 5; i++) m.turn(walnut, [.086 * i, .352, -.226], [
      [0, .019], [.064, .024], [.114, .012], [.361, .015], [.378, .024], [.443, .019],
    ], 13)
    seat(m, paint('damask', 0x9f6649), [0, .397, .029], [1.209, .108, .485])
    for (let i = -13; i <= 13; i++) m.bead(brass, [i * .042, .324, .274], .006)
  })
  return group(b, 0, .45, 0)
}

function postal(m: Workshop) {
  consoleTable(m, 1.276, .536, .789, walnut)
  m.at([-.224, .792, .016], [0, .117, 0], () => {
    for (let i = 0; i < 5; i++) {
      m.at([.016 * sin(i), i * .004, 0], [0, .12 * cos(i), 0], () => {
        m.block(thread, [0, .002, 0], [.298, .003, .182], .001)
        m.tube(tone(thread, .57), [[-.148, .004, -.089], [0, .004, .032], [.148, .004, -.089]], .001)
      })
    }
    m.bead(paint('lacquer', 0x933221), [0, .021, .031], [.02, .004, .018], 16)
    m.hoop(brass, [0, .025, .031], .012, .001)
  })
  m.turn(silver, [.32, .79, -.039], [[0, .094], [.012, .104], [.039, .089], [.049, .074],
    [.094, .037], [.127, .019], [.138, .025]], 34)
  m.disc(ebony, [.32, .929, -.039], .013, .004)
  m.at([.32, .926, -.039], [.168, 0, -.229], () => {
    m.rod(brass, origin, [0, .051, 0], .002, .006)
    m.rod(ebony, [0, .043, 0], [0, .167, 0], .008, .004)
  })
  m.at([.067, .841, .144], [0, .11, pi / 2], () => {
    m.disc(rosewood, origin, .042, .148, 31)
    m.hoop(satinwood, [0, .057, 0], .041, .004)
    m.hoop(satinwood, [0, -.057, 0], .041, .004)
    m.disc(brass, origin, .011, .26, 16)
  })
  parcel(m, [.14, .151, 0], .469, .241, .251)
}

function brushSet(m: Workshop) {
  m.block(rosewood, [0, .018, 0], [.287, .036, .286], .008, .04)
  m.outline(brass, [0, .036, 0], oval(.269, .263, .033), .003)
  for (const k of signs) {
    m.turn(milk, [.071 * k, .038, -.047], [[0, .036], [.014, .047], [.073, .041], [.083, .033],
      [.108, .018], [.138, .016]], 18)
    m.hoop(gilt, [.071 * k, .156, -.047], .018, .004)
    m.bead(paint('prism', 0xc39386), [.071 * k, .185, -.047], [.022, .028, .022], 8, 5)
  }
  for (let j = 0; j <= 27; ++j) m.rod(ivory, [-.106 + .006 * j, .041, .077], [-.106 + .006 * j, .041, .031], .0017)
  m.block(ivory, [0, .041, .079], [.216, .006, .014], .002)
}

function bedroom(p: House, first: boolean) {
  print(p, [-10.376, 2.11, -.672], pi / 2, 1.501, true)
  const suit = p.place('His cutaway on the gentleman’s valet', [-9.893, 0, -2.844], .595, .769, .571)
  carve(suit, valet)
  const laces = p.place('Soft slippers · ready for the party', [-8.422, 0, .585], pi - .113, .844, .694)
  carve(laces, fitting)
  const side = p.place('Rosewater · fan and ivory comb', [-5.413, 0, -3.293], 0, 1.147, .594)
  carve(side, m => {
    consoleTable(m, 1.147, .594, .781)
    m.at([.292, .782, -.066], origin, () => brushSet(m))
    foldingFan(m, [-.296, .802, .106])
    m.at([-.138, .161, 0], origin, () => parcel(m, origin, .443, .189, .236))
  })
  if (first) {
    const baby = p.place('The first expense · hooded cradle', [-8.94, 0, -1.73], 0, 1.03, .991)
    carve(baby, cradle)
  } else {
    const basketStand = p.place('Rolled collars and a sheaf of ties', [-9.591, 0, -.537], .672, 1.196, .841)
    carve(basketStand, openTrunk)
  }
}

function passage(p: House) {
  const pegs = p.place('A nurse’s wet-weather things', [4.325, 0, 8.102], pi, .913, .768)
  carve(pegs, m => {
    bentwoodRack(m, paint('damask', 0x4c6b65))
    shoes(m, [.297, 0, .185], false)
    for (const k of signs) m.at([k * .166, .081, .181], [-.207, .13, -.083 * k], () => {
      m.tube(rosewood, [[0, 0, 0], [0, .938, 0], [.018, .981, 0], [.083, .976, 0], [.093, .934, 0]], .009, 9)
      m.turn(paint('batiste', k < 0 ? 0x395473 : 0x49604e), origin, [[.107, .009], [.513, .066],
        [.684, .043], [.781, .058]], 12)
      m.hoop(brass, [0, .693, 0], .048, .005)
    })
  })
  const post = p.place('The afternoon post and a blotting roller', [6.539, 0, 8.114], pi, 1.286, .551)
  carve(post, postal)
  print(p, [6.539, 2.109, 8.475], pi, 1.217)
  const press = p.place('Dressing passage · treadle and the half-sewn hem', [-9.925, 0, 3.167], pi / 2, 1.23, .714)
  carve(press, treadle)
  const shirts = p.place('Collars drying in the rush basket', [-9.971, 0, 4.379], pi / 2, .792, .515)
  carve(shirts, m => {
    basket(m, origin, .321, .399)
    for (let j = -1; j <= 1; j++) {
      m.turn(thread, [.139 * j, .312, .026], [[0, .074], [.097, .073], [.107, .068], [.033, .068]], 33, .85, false)
      m.hoop(honey, [.139 * j, .415, .026], .071, .003)
    }
  })
  const parcels = p.place('From the draper · lengths of ticking', [-5.553, 0, 8.054], pi, 1.366, .61)
  carve(parcels, m => {
    consoleTable(m, 1.31, .57, .807)
    parcel(m, [-.316, .809, .014], .453, .16, .277, thread, .094)
    parcel(m, [-.289, .969, .026], .356, .127, .281, honey, -.057)
    for (let i = 0; i < 3; ++i) {
      const h = i < 2 ? .853 : .932
      m.at([.294 + (i < 2 ? .046 * (2 * i - 1) : 0), h, 0], [pi / 2, 0, 0], () => {
        m.disc(i === 0 ? petrol : thread, origin, .046, .358, 28)
        for (let j = 1; j <= 3; j++) m.hoop(tone(honey, .58), [0, .18, 0], j * .012, .0014, 24)
      })
    }
  })
}

export function household(p: House, v: Visit) {
  const first = v.beat === 'accounts'
  bedroom(p, first)
  passage(p)
  bathLinen(p)
  print(p, [-4.117, 2.139, -.254], pi / 2, 1.51)
  print(p, [4.117, 2.082, 2.33], -pi / 2, .978, true)
  sampler(p, v.beat === 'barred')
  sconce(p, -4.33, -2.245, -pi / 2, 'Bedroom · bedside gas arm', first ? 14.9 : 6.7, first)
  sconce(p, 4.33, -.994, pi / 2, 'Day-nursery · music light', p.s.late ? 9.62 : 5.68)
  sconce(p, -6.824, 1.18, 0, 'Bath · fluted shade', v.beat === 'bath' ? 13 : 6.68)
  sconce(p, -3.708, 8.52, pi, 'Landing · gas arm', 8.42)
  sconce(p, 7.962, 8.52, pi, 'Sconce above the post', 7.6)
  sconce(p, 0, 13.22, pi, 'Light in the stairwell', 9.08)
  return bench(p)
}
