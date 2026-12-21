import { Euler, Quaternion } from 'three'
import { ease, hold, mix, peak, vec, type Direction } from '../direction'
import { knife } from '../procession/gear'
import { lodged } from '../procession/landing'
import { boys as names, shaft } from '../procession/steps'
import { prop } from '../props'
import { caps } from './caps'
import { east, fallen, lost, path, sleeper, west, type Place, type Wood } from './people'

const { sin, cos, PI } = Math

// The only gap in the first ring is in front of the girl. The twins close
// the eastern gap on “Hide her”; Peter lands facing the wrong side of it.
const ring:Place[] = [
  [-.88, -.95, .66], [1.13, -.56, -1.13], [1.33, .52, -2.04],
  [-1.33, .46, 1.93], [-.22, -1.24, .14], [.46, -1.22, -.36],
]
const ashamed:Place[] = [
  [-2.22, -.83, -.98], [1.13, -.56, .94], [1.33, .52, .62],
  [-1.33, .46, -.74], [-.22, -1.24, 2.71], [.46, -1.22, 2.27],
]
export const shield:Place[] = [
  [-2.22, -.83, 1.42], [.22, -.76, 1.14], [.23, .64, 1.96],
  [-.97, .31, 1.59], [.87, -.34, 1.16], [.87, .31, 1.94],
]

export function spentHat(d:Direction) {
  const hat = prop(d.s, 'topper')
  hat.position.set(1.78, .012, -1.55)
  hat.rotation.y = -.31
  return hat
}

/** Retrieve the bowmen through the very same openings used at V:85.
 * The five are still clutching their unused shafts. When they understand
 * what they've done they let everything slip out of their left hands. */
export function archers(d:Direction, band:ReturnType<typeof lost>) {
  const { boys } = band
  boys.forEach((a, i) => {
    const bow = prop(d.s, 'bow'), spare = i ? prop(d.s, 'arrow') : null
    const belt = knife(d, a)
    const [x, z, yaw] = ring[i]
    const ground = vec(x - .37 * sin(yaw), .024, z - .37 * cos(yaw))
    const flat = new Quaternion().setFromEuler(new Euler(0, yaw, east, 'YXZ'))
    // The back of the stave, its string and its loose shaft lie on the
    // same patch on subsequent cuts, not wherever the boy has got to.
    d.contact(p => {
      belt()
      const loose = ease(p, 4.71 + .083 * i, 5.06 + .083 * i)
      bow.visible = a.visible || loose === 1
      bow.userData.draw(0)
      const brandish = i ? 0 : hold(p, 1, 1.55, 2.72, 3.5)
      const reach = a.local(.31, 1.05 + .75 * brandish, .24)
      const palm = a.hand('left', reach, 1 - loose, .96)
      bow.position.copy(palm).lerp(ground, loose)
      bow.quaternion.setFromEuler(new Euler(.15, a.yaw, -.2 - .64 * brandish, 'YXZ')).slerp(flat, loose)
      if (spare) {
        spare.visible = bow.visible
        spare.position.copy(bow.position).add(vec(.024, 0, -.019).applyQuaternion(bow.quaternion))
        spare.quaternion.copy(bow.quaternion)
      }
    })
  })
}

function mourning(d:Direction) {
  const band = lost(d), { wendy, acorn } = sleeper(d)
  const arrow = prop(d.s, 'arrow')
  d.contact(() => lodged(acorn, arrow))
  spentHat(d)
  archers(d, band)
  return { ...band, wendy }
}

export function victory(d:Direction, set:Wood) {
  const { boys, tootles, nibs, curly, slightly, twin1, twin2 } = mourning(d)
  const tink = d.actor('tink', -1.05, .23, 0, 'idle', 2.55)
  d.s.view(.14, 3.58, -.26, -.24, .81)
  d.follow(tootles, curly)
  d.cue(1, 'One proud figure over the white bird. The empty string is still quivering.')
  const out = d.word(1, 'sprang', 'Up through five holes, holding their bows edge-on till they clear the bark.')
  const boast = d.word(2, 'too late', 'Show them the bow at arm’s length. Wait for the applause.')
  const pleased = d.word(2, 'Peter', 'Turn to where he hopes to see the captain appear.')
  const insult = d.word(3, 'Silly ass', 'Both hands to Tink’s mouth; only the leaves take notice.')
  const dart = d.word(3, 'darted', 'Veer behind the watching bough, taking the light with her.')
  const close = d.word(3, 'crowded', 'The last laggards bend to see between the other boys.')
  const still = d.word(3, 'silence', 'One by one the chins go down; stop even the eager hands.')
  const bird = d.word(4, 'no bird', 'Slightly turns a spread wing of fingers into a horrified fist.')
  const lady = d.word(4, 'a lady', 'Five shafts and six bows slip out of limp hands.')
  const shake = d.word(5, 'trembling', 'A small tremor in the hands travels all the way up to the mouth.')
  const hoarse = d.word(6, 'killed', 'Nibs puts a hand to his throat; the others can only look down.')
  const off = d.word(7, 'whipped', 'Six caps clear six heads in one stroke. Press them to the heart.')
  const bringing = d.word(8, 'bringing', 'Curly traces the flight backwards, to the sky, to Peter.')
  const collapse = d.word(8, 'threw', 'He buckles at both knees, then bows till his curls sweep the grass.')
  const mother = d.word(9, 'take care', 'The twins lean together; one tips his head on the other.')
  const blame = d.word(9, 'you have', 'First Twin cannot finish without pointing at Tootles.')
  const near = d.word(10, 'a step', 'The clumsiest little attempt to rejoin the circle.')
  const backs = d.word(10, 'turned', 'They show him their backs; even Curly turns away on the ground.')
  const pale = d.word(11, 'very white', 'He swallows, pulls his shoulders back, and stands quite straight.')
  const did = d.word(12, 'I did', 'Take the blame with a hand over the place the arrow struck.')
  const dreams = d.word(12, 'dreams', 'Hold both arms forward a little to receive the imaginary visitor.')
  const shot = d.word(12, 'I shot', 'His eyes go to the brass; the empty hand sinks.')
  const go = d.cue(13, 'Start the long walk west, past the little heap of discarded weapons.')
  const call = d.word(14, 'Don’t go', 'Five hands call him back too late. He checks without turning.')
  const fear = d.word(15, 'afraid', 'A small shake again, eyes straining into the dark for Peter.')

  caps(d, boys, p => ease(p, off, 7.84), p => hold(p, 6.69, off, 7.91, 8.24))
  d.block((p, t) => {
    const turn = ease(p, boast, pleased)
    const tremor = hold(p, lady, shake, pale, did) + ease(p, 15, fear)
    const lift = hold(p, did, dreams, 12.72, shot)
    const retreat = ease(p, near, backs)
    tootles.route(p, [near, ...ring[0]], [backs, -.55, -.69, 1.34], [shot, -.55, -.69, 1.34],
      [go, -.65, -.71, west], [call, ...ashamed[0]])
    tootles.mood.smile = .74 * (1 - ease(p, close, still))
    tootles.mood.grief = .79 * ease(p, lady, hoarse)
    tootles.mood.flush = .65 * (1 - ease(p, still, pale))
    tootles.mood.brow = .49 * hold(p, bird, shake, pale, did)
    tootles.mood.shake = tremor * .057 * sin(t * 24)
    tootles.mood.nod = -.25 * hold(p, 1, boast, close, still) - .1 * lift + .19 * retreat
    tootles.mood.tears = .73 * ease(p, mother, pale)
    tootles.mood.bend = -.12 * hold(p, pale, did, shot, go)
    tootles.pose('reach', .59 * peak(p, boast, pleased, insult))
    tootles.pose('yearn', .69 * lift)
    tootles.watch(path(p, [1, vec(.4, 1.06, -.9)], [mix(boast, pleased, .75), vec(1, 1.34, .5)],
      [pleased, vec(2.4, 3.3, 0)], [close, fallen], [backs, fallen], [dreams, vec(2, 1.67, .5)],
      [shot, fallen], [go, vec(-5.6, .1, -.19)], [fear, vec(-4, 1.54, -2.2)]))
    tootles.mood.twist = -.11 * turn + .029 * tremor * cos(t * 24)

    boys.slice(1).forEach((a, j) => {
      const i = j + 1, delay = j * .026
      const [x, z] = ring[i]
      if (p < near) shaft(a, set.trees[names[i]], ring[i], 1 - d.u(p, out + delay, 2.24 + delay), true)
      else a.route(p, [backs + delay, ...ring[i]], [11.17 + delay, ...ashamed[i]], [13.56, ...ashamed[i]],
        [14.32, x, z, Math.atan2(-2.22 - x, -.83 - z)])
      const hurt = ease(p, still + delay, lady + delay)
      a.mood.smile = .39 * (1 - ease(p, insult, still))
      a.mood.grief = (.56 + .055 * j) * hurt
      a.mood.tears = (.43 + .11 * j) * ease(p, hoarse, mother)
      a.mood.nod = .13 * hold(p, close, still, blame, near)
      a.mood.bend += (.17 + .057 * j) * hold(p, close + delay, still + delay, lady, off)
      a.pose('yearn', .73 * peak(p, 13.5, call + .24, 15.58))
      a.watch(fallen)
      a.watch(tootles, hold(p, mother, blame, near, 11) + ease(p, 13.51, call))
    })
    slightly.mood.lids = .5 * peak(p, still, bird, lady)
    nibs.mood.jaw = .18 * peak(p, 5.45, hoarse, off)
    curly.pose('kneel', ease(p, collapse, 8.96))
    curly.mood.bend += 1.14 * hold(p, collapse, 9, 13.58, call)
    curly.mood.tilt = .37 * hold(p, collapse, mother, 13.36, call)
    curly.watch(vec(1.7, 3.5, 2.25), peak(p, 8, bringing, collapse))
    twin1.mood.lean = -.24 * hold(p, 8.6, mother, blame, near)
    twin2.mood.lean = .24 * hold(p, 8.6, mother, blame, near)
    twin1.pose('argue', peak(p, mother, blame, near), .19)

    const [x, y, z] = set.perch
    const run = ease(p, dart, 3.39)
    tink.visible = run < 1
    tink.place(mix(-1.05, x, run), mix(.23, z, run), west * run, mix(2.55, y, run) + .55 * sin(PI * run),
      .12 + .94 * sin(PI * run), -.4 * sin(PI * run))
    tink.fly(1 - run)
    tink.mood.glow = 1 - run
    tink.mood.brow = -.62
    tink.watch(tootles)
  })
  d.contact((p, t) => {
    for (const [side, sign] of [['right', -1], ['left', 1]] as const) {
      tink.hand(side, tink.at('lips', sign * .052, 0, .026), hold(p, 3, insult, dart, dart + .08), .11)
      const ground = vec(-1.15 + sign * .16, .044, .08)
      curly.hand(side, ground, hold(p, collapse, 8.97, 10.06, backs), .1, .08, vec(0, -1, 0))
    }
    slightly.hand('right', slightly.local(-.16, 1.13, .41), hold(p, still, bird, lady, 5.14), ease(p, bird, lady))
    nibs.hand('right', nibs.at('neck', 0, -.035, .102), hold(p, 5.76, hoarse, 6.64, 7), .29)
    tootles.hand('right', tootles.at('chest', -.07, .085, .18 + .008 * sin(24 * t)),
      hold(p, 8, 9, did + .16, dreams), .39)
  })
}

export function salute(d:Direction) {
  const { boys, tootles, twin1, twin2, curly } = mourning(d)
  const peter = d.actor('peter', 2, 0)
  d.s.view(-.2, 4.62, .02, -.3, 1.08)
  d.follow(twin1, tootles)
  d.cue(16, 'Tootles catches his breath. The others follow his eyes into the dark.')
  const sound = d.word(16, 'heard a sound', 'Six shoulders up to six ears; even Curly scrambles upright.')
  const crow = d.word(16, 'Peter crow', 'Turn east as one, all except the boy standing apart.')
  const cry = d.word(17, 'Peter!', 'The twins start to run to him, then remember the girl.')
  const hide = d.word(18, 'Hide her', 'The boys pack shoulder to shoulder, twins in front like two halves of a gate.')
  const aloof = d.word(18, 'aloof', 'Tootles leaves an entire strip of grass between him and the others.')
  const air = d.word(19, 'ringing', 'The answering crow comes from above the mushroom.')
  const drop = d.word(19, 'dropped', 'Peter drops into the gap and greets the phalanx.')
  const greeting = d.word(19, 'Greetings', 'A jaunty sweep of his arm; he is already smiling at the answer.')
  const hand = d.word(19, 'saluted', 'Fingers to temples by reflex, before anyone thinks to take his cap off again.')
  const hush = d.word(19, 'silence', 'Peter’s hand stays up after the last of theirs has fallen.')
  const frown = d.word(20, 'frowned', 'Lower the salute very slowly. Bend to inspect First Twin.')
  const why = d.word(21, 'why', 'Cup an ear to hear the missing cheer.')
  const mouths = d.word(22, 'opened', 'A breath, six open mouths; not one voice comes out.')
  const fail = d.word(22, 'not come', 'Let the breath escape through pursed lips.')
  const news = d.word(23, 'Great news', 'He springs back up as if he had remembered the best part.')
  const mother = d.word(23, 'a mother', 'Spread his arms to show how much room she will need.')
  const thud = d.word(24, 'thud', 'A small sound at the back. Tootles drops, his hands travelling lower still.')
  const seen = d.word(25, 'seen her', 'Peter searches the spaces between the boys.')
  const flew = d.word(25, 'flew', 'His hand retraces a long white arc over their heads.')
  const first = d.word(26, 'Ah me', 'First Twin wavers, but his brother holds the line.')
  const second = d.word(26, 'mournful', 'Second Twin folds in sympathy; both stay planted.')
  caps(d, boys, p => 1 - ease(p, sound, crow), p => hold(p, 16, sound, crow, cry))
  d.block(p => {
    boys.forEach((a, i) => {
      const [x, z] = ring[i], [ax, az, ay] = ashamed[i]
      const face = Math.atan2(-2.22 - x, -.83 - z), alarm = i ? face : ay
      const turn = i ? 1.18 + .12 * i : 1.42
      const dash = i > 3 ? .43 : 0
      a.route(p, [sound, ax, az, alarm], [crow, ax, az, turn], [cry, ax + dash, az + dash / 2, turn],
        [hide, ax + dash, az + dash / 2, turn], [aloof, ...shield[i]])
      a.watch(vec(2.85, 3.6, .55))
      a.watch(peter, ease(p, air, greeting))
      a.mood.grief = i ? .54 : .89
      a.mood.brow = .61 * peak(p, sound, crow, hide)
      a.mood.nod = .2 * ease(p, hush, frown)
      a.mood.bend = -.11 * peak(p, sound, crow, hide) + .13 * ease(p, mouths, fail)
      a.mood.jaw = .37 * hold(p, mouths, mouths + .1, fail, fail + .17)
      a.mood.round = .43 * peak(p, mouths, fail, news)
    })
    curly.pose('kneel', 1 - ease(p, sound, crow))
    tootles.pose('kneel', ease(p, thud - .14, thud + .048))
    tootles.mood.bend += .26 * peak(p, thud - .04, thud + .1, seen)
    tootles.mood.tears = .81
    twin1.mood.lean = -.3 * peak(p, flew, first + .16, second)
    twin2.mood.lean = .31 * ease(p, first + .16, second)
    const land = ease(p, air, greeting)
    peter.visible = p >= air
    peter.route(p, [air, 3.1, -.11, west, 4.18, .35, .19], [drop, 1.83, -.01, west, .39, .25],
      [greeting, 1.63, .01, west], [frown, 1.63, .01, west], [why, 1.37, -.13, -1.86],
      [news, 1.37, -.13, -1.86], [mother, 1.87, -.1, west], [seen, 1.87, -.1, west], [flew, 1.7, -.57, -1.22])
    peter.fly(1 - land)
    peter.pose('brace', .47 * peak(p, drop, greeting, hand))
    peter.pose('embrace', .82 * hold(p, news, mother, 23.94, thud))
    peter.watch(twin1)
    peter.watch(tootles, peak(p, thud, 24.92, seen))
    peter.watch(vec(-1, 3.1, 0), peak(p, seen, flew, first))
    peter.mood.smile = .73 * (1 - ease(p, hush, frown) + hold(p, fail, news, mother, thud))
    peter.mood.brow = -.72 * hold(p, hush, frown, why, fail) + .56 * ease(p, thud, seen)
    peter.mood.bend = .37 * hold(p, frown, why, mouths, fail)
    peter.mood.tilt = .29 * hold(p, why - .26, why, mouths, fail)
  })
  d.contact(p => {
    boys.forEach((a, i) => {
      a.hand('right', a.at('eyeR', -.061, .052, .018),
        hold(p, hand - .083, hand, hand + .047, hush + .016 * i), .08, .03)
    })
    peter.hand('right', peter.at('eyeR', -.073, .089, .014), hold(p, drop, greeting, hush, frown), .12)
    peter.hand('right', peter.at('head', -.126, .008, -.017), hold(p, 21, why, mouths, fail), .19)
    peter.hand('left', peter.local(.04, 1.57, .43), hold(p, seen, flew, first, second), .8, .02)
  })
}
