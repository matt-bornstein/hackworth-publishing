import { Vector3 } from 'three'
import { rabbit } from '../../../cast/peter-rabbit/rabbits'
import { tone } from '../../../furniture/finishes'
import { front, signs, tau } from '../../../furniture/workshop'
import type { Rect, Stage } from '../../../world/stage'
import { at, ease, hold, mix, pulse, turn, type Play } from '../play'
import type { Visit } from '../story'
import { basket } from './basket'
import { ash, brass, cream, draw, flax, lake, oak, origin, sage, sepia } from './ink'
import { between, crossing, local, mark, set, sisters } from './marks'

const { sin, cos, PI } = Math

/** A caution in folded paper, pinned above the right fork of the root.
 * Father goes OUT of the little picture through a garden gate. A closed
 * pie on a blue dish folds up on the other half of the leaf. */
function remembrance(s: Stage) {
  const footprint: Rect = [-100, -100, -100, -100]
  s.walls.push(footprint)
  const card = draw(s.live, 'Father · a warning in cut paper', m => {
    m.at(origin, front, () => {
      m.turn(cream, origin, [[-.014, .549], [-.006, .591], [.003, .583], [.01, .557]], 74, .728)
      m.patch(ash, 192, 3, (u, t) => {
        const r = .548 + .048 * t + .012 * sin(46 * tau * u)
        return [r * sin(tau * u), .011 + .009 * sin(PI * t), .728 * r * cos(tau * u)]
      }, true, true)
    })
    m.rod(brass, [0, .357, -.638], [0, .357, .022], .005)
    m.bead(brass, [0, .357, .021], [.019, .019, .008], 12, 7)
    m.bead(tone(sage, 1.5), [-.031, -.142, .018], [.431, .118, .003], 36, 9)
    for (let i = 0; i < 6; i++) {
      const x = -.312 + .111 * i, y = .019 + .122 * sin(i * 7)
      m.bead(tone(sage, .98 + .38 * sin(i)), [x, y, .021], [.119, .106, .004], 23)
    }
    for (const x of [-.384, -.042, .301]) {
      m.block(oak, [x, -.043, .038], [.023, .277, .017])
      m.bead(ash, [x, .101, .039], [.018, .021, .013])
    }
    m.block(oak, [.134, .044, .04], [.328, .018, .014])
    m.block(oak, [.134, -.101, .039], [.328, .018, .014])
  }, [1.209, 1.651, .759], -.186)
  const father = draw(card, 'A paper rabbit on the path', m => {
    m.bead(oak, origin, [.076, .096, .008], 24, 12)
    m.bead(cream, [-.068, -.049, .006], [.022, .022, .006])
    m.bead(ash, [.037, .096, .004], [.061, .063, .006], 21, 11)
    m.bead(sepia, [.059, .106, .009], .008)
    for (const k of signs) m.at([.019 + k * .024, .175, .006], [0, 0, .42 - k * .32],
      () => m.bead(oak, origin, [.019, .063, .003], 13))
    m.bead(ash, [.019, -.089, .006], [.061, .014, .009])
    m.block(lake, [0, .042, .016], [.089, .019, .004])
  })
  const gate = draw(card, 'Five paper pales', m => {
    for (let j = 0; j < 5; j++) {
      const x = .035 + j * .068
      m.block(flax, [x, 0, 0], [.051, .213, .012])
      m.beam(ash, [x - .022, .104, 0], [x + .022, .104, 0], .014, .012)
    }
    m.beam(ash, [0, -.088, .013], [.339, .088, .013], .019, .012)
  }, [-.384, -.041, .081])
  const pie = draw(card, 'The blue pie dish', m => {
    m.bead(lake, origin, [.179, .053, .024], 32, 14)
    m.bead(ash, [0, .047, 0], [.156, .076, .026], 30, 15)
    m.block(cream, [0, .011, .028], [.343, .014, .013], .003)
    for (let i = 0; i < 18; i++) m.bead(oak, [i * .018 - .153, .04, .023], [.012, .009, .005])
    for (const k of signs) {
      m.beam(cream, [.051 * k, .078, .023], [.038 * k, .096, .023], .011)
    }
    m.tube(sepia, [[-.003, .118, .022], [.026, .143, .023], [-.014, .177, .022], [.004, .214, .023]],
      [.005, .003, .0006], 4, 15)
  }, [.198, -.133, .101])
  return (p: number) => {
    const open = hold(p, 4.531, 4.66, 4.984, 5.108)
    card.visible = open > 0
    card.scale.setScalar(.001 + open)
    card.rotation.x = -.28 * (1 - open)
    gate.rotation.y = -1.41 * pulse(p, 4.621, 4.71, 4.798)
    if (!card.visible) footprint.fill(-100)
    else {
      footprint[0] = card.position.x - .597 * open
      footprint[1] = card.position.x + .597 * open
      footprint[2] = card.position.z - .159 * open
      footprint[3] = card.position.z + (.18 - .34 * sin(gate.rotation.y)) * open
    }
    const enter = ease(p, 4.632, 4.818)
    father.position.set(-.316 + .344 * enter, -.089 + .033 * sin(2 * PI * enter) ** 2, .055)
    const away = 1 - ease(p, 4.749, 4.818)
    father.scale.set(.001 + away, .001 + away, 1)
    father.visible = away > 0
    const steam = ease(p, 4.823, 4.921)
    pie.rotation.x = (1 - steam) * PI * .46
    pie.scale.set(.001 + steam, .001 + steam, 1)
    pie.visible = steam > 0
  }
}

export function warning(s: Stage, v: Visit): Play {
  s.view(-.247, 4.812, .019, 1.55, .994)
  const mother = rabbit(s, 'Mrs. Rabbit'), peter = rabbit(s, 'Peter')
  const girls = sisters.map(id => rabbit(s, id))
  const first = basket(s.live, 'Flopsy’s little basket', .556)
  const other = basket(s.live, 'Mopsy’s little basket', .496)
  const paper = remembrance(s)
  s.follow(v.line, 'Mrs. Rabbit', mother.root, 1.894)
  s.follow(v.turn!, 'Peter’s buttons', peter.root, 1.293)
  const dears = at(4, 'my dears'), give = at(4, 'Rabbit one'), morning = at(4, 'morning')
  const fields = at(4, 'fields'), lane = at(4, 'lane'), no = at(4, "don't"), garden = at(4, 'garden')
  const father = at(4, 'Father'), accident = at(4, 'accident'), pie = at(4, 'pie')
  const along = at(5, 'along'), fasten = at(5, "don't"), mischief = at(5, 'mischief'), out = at(5, 'going')
  const way = [
    crossing([-.94, 1.901], [-2.41, 2.749], [-4.45, 3.86], [-6.16, 4.43]),
    crossing([-.211, 2.196], [-1.61, 3.069], [-3.725, 4.213], [-5.47, 4.838]),
    crossing([.583, 2.035], [-.451, 3.094], [-2.595, 3.802], [-4.58, 4.714]),
  ]
  const slip = crossing([.157, 1.324], [.959, 2.137], [2.246, 2.753], [3.36, 3.327])
  return {
    cues: [
      [4, 'Mother has gathered three red cloaks and one open blue coat by the root.'],
      [dears, 'She beckons to the three and lowers the spare basket.'],
      [give, 'Flopsy puts her right paw next to Mother’s on the wrapped grip.'],
      [morning, 'The little basket passes to Flopsy; Mother lets go.'],
      [fields, 'One sweep of the free paw points across the hayfield.'],
      [lane, 'The girls turn their ears towards the bend in the lane.'],
      [no, 'The same paw goes up against Peter’s turning towards the garden.'],
      [garden, 'A fold of painted paper opens at the root.'],
      [father, 'Father’s paper silhouette goes through the five-pale gate.'],
      [accident, 'The gate closes and all four pairs of ears droop.'],
      [pie, 'A blue dish turns up on the other half of the leaf; a thread of steam rises.'],
      [5, 'The page folds; Mother crooks her paw at Peter.'],
      [at(5, 'run'), 'Flopsy is off, leading the two red cloaks down the lane.'],
      [along, 'Peter steps up to the apron instead of following his sisters.'],
      [fasten, 'Mother finds the top stud with her left paw and steadies the other lapel.'],
      [mischief, 'She pushes it home and smooths the blue cloth on his chest.'],
      [at(5, 'I am'), 'Mother lets go. Peter wheels to the other side of the tree.'],
      [out, 'The three red cloaks go left; the blue coat springs away to the right.'],
    ],
    sample(p, t) {
      const offer = ease(p, dears, give), release = ease(p, morning, 4.278)
      const forbidden = hold(p, 4.419, no, garden, 4.678)
      const hush = hold(p, father, accident, 4.981, 5.175)
      const take = ease(p, 5, along), away = ease(p, 5.688, 6)
      const check = hold(p, 5.069, fasten, mischief, 5.748)
      const run = slip(away)
      set(mother, -.58, 1, 1.03 + .113 * check)
      const angle = turn(-1.646 + 1.11 * forbidden, run.yaw, ease(p, 5.648, 5.802))
      set(peter, run.position.x + .108 * (1 - take), run.position.z - .052 * (1 - take), angle)
      peter.pose({
        phase: t, coat: 'blue', shoes: 3, fasten: ease(p, fasten, mischief),
        steps: (run.distance + .12 * take) / peter.stride, hop: .49 * pulse(p, 5, 5.084, 5.17) + ease(p, 5.68, 5.802),
        turn: -.182 + .68 * forbidden + .95 * hush, pitch: -.417 + .15 * forbidden - .216 * check + .39 * away,
        blink: pulse(p, 5.341, 5.416, 5.487), ears: .52 * hush + .59 * away,
        lean: .037 + .19 * away, reachL: .27 * forbidden,
      })
      const toMother = new Vector3(-.53, .573, 1.657), toFlopsy = new Vector3(-.53, .573, 1.709)
      const lift = ease(p, 4.068, give)
      girls.forEach((kit, i) => {
        const start = 5.047 + i * .081, end = 5.749 + i * .124
        const step = ease(p, start, end), path = way[i](step)
        const face = [2.536, -2.821, -2.233][i]
        const ears = hold(p, lane - .058, lane, 4.481, 4.574)
        set(kit, path.position.x, path.position.z, turn(face, path.yaw, ease(p, start - .059, start + .067)))
        const grip = between([-.147, .339, .239], local(kit, toFlopsy), lift)
        kit.pose({
          phase: t, coat: 'red', steps: path.distance / kit.stride, hop: hold(p, start, start + .038, end - .048, end),
          lean: i === 0 ? .173 * offer * (1 - release) : .068 * step,
          pitch: -.289 + .491 * (i === 0 ? offer * (1 - release) : 0) - .046 * hush + .34 * step,
          turn: (.13 * i - .59 * ears - .603 * hush) * (1 - step), ears: .73 * hush + .16 * step,
          blink: pulse(p, 4.748 + i * .026, 4.764 + i * .026, 4.775 + i * .026),
          gripR: !i ? between(grip, [-.326, .443 + .031 * sin(path.distance * 6.4), .233], release) :
            i === 1 ? [-.286, .39 + .034 * sin(path.distance * 6), .22] : undefined,
        })
      })
      const button = mark(peter.button)
      const opposite = button.clone().add(new Vector3(.025, -.039, .069))
      const right = between([-.417, .776, .334], local(mother, toMother), offer)
      const left = between([.32, .791, .311], [.046, 1.34, .292], forbidden)
      left[0] += .194 * pulse(p, 4.202, fields, lane) - .34 * pulse(p, fields, lane, no)
      left[1] += .226 * pulse(p, 4.197, fields, 4.455) + .167 * hush
      left[2] += .132 * pulse(p, 4.269, fields, 4.483)
      const call = 1 - hold(p, 4.051, 4.083, 4.206, 4.238)
      mother.pose({
        phase: t, coat: 'apron', lean: .22 * offer * (1 - release) + .49 * check,
        chew: call * (.23 + .55 * sin(12.7 * t) ** 2) * (1 - ease(p, 5.92, 6)),
        pitch: .37 + .21 * check - .21 * forbidden - .197 * hush,
        turn: -.67 * (1 - release) + .563 * forbidden + .412 * hush - .362 * check + .31 * away,
        blink: pulse(p, 4.801, 4.814, 4.829) + pulse(p, 5.584, 5.617, 5.643),
        gripL: between(left, local(mother, button), check),
        gripR: between(between(right, [-.341, .649, .349], release), local(mother, opposite), check),
      })
      // The two hands occupy opposite ends of the same 7 cm rest. The
      // coordinates at release coincide, whichever direction we seek.
      const bow = mix(0, girls[0].root.rotation.y, release)
      const pass = mark(mother.right).add(new Vector3(0, 0, .026))
      const receive = mark(girls[0].right).sub(new Vector3(.026 * sin(bow), 0, .026 * cos(bow)))
      first.carry(pass.lerp(receive, ease(p, give, morning)), bow, 0)
      other.carry(mark(girls[1].right), girls[1].root.rotation.y, -.17)
      paper(p)
    },
  }
}
