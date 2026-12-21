import { ease, hold, mix, peak, point, ramp, vec, type Performer } from '../direction'
import { nurse } from '../firsts/room'
import { lead } from './lead'
import { eyes, glance, glide, half, mark, onRug, type Room } from './room'

const { PI, sin, cos } = Math

function wake(wendy: Performer, a: Performer, weight: number) {
  if (!weight) return
  const shoulder = a.at('armL').lerp(a.at('armR'), .5)
  shoulder.y += .093
  if (a.who === 'michael') shoulder.z += .033
  // Wendy is on the +Z edge of both of the beds, facing −Z.
  wendy.hand('right', shoulder.clone().add(vec(.084, -.02, .059)), weight, .42, .26, vec(0, -1, 0))
  wendy.hand('left', shoulder.clone().add(vec(-.127, -.039, .063)), weight, .48, .34, vec(0, -1, 0))
}

export function curtains({ d, n, peter, wendy, john, michael, tink }: Room) {
  d.s.view(1.318, 4.512, .035, -.182, 1.138)
  const liza = d.actor('lizaPudding', -.343, 7.738, PI)
  d.cue(d.start, 'Peter shrugs; Wendy has already turned towards the brothers.')
  const shrug = d.word(143, 'indifferently', 'A hand barely lifted will do for both boys.')
  const run = d.word(143, 'ran to', 'Race round the near foot of the empty bed.')
  const carpet = d.word(143, 'John', 'Drop on one knee beside the quilt on the carpet.')
  const little = d.word(143, 'Michael', 'Head turns to the other bed before she releases the first shoulder.')
  const shake = d.word(143, 'shook', 'Shake John through the covers. He stirs without quite waking.')
  const shout = d.word(143, 'Wake up', 'Sprint across the room in the space of one shout.')
  const news = d.word(143, 'Pan has come', 'Catch Michael by the shoulders. His small hands push at the quilt.')
  const fly = d.word(143, 'fly', 'The covers on both beds sink as the boys sit bolt upright.')
  const rub = d.word(144, 'rubbed', 'Rub first the right eye, then the left, with two knuckles.')
  const getUp = d.word(144, 'get up', 'Push off the rug with both palms and rise.')
  const ground = d.word(144, 'floor already', 'John feels for the edge of the mattress; there is none.')
  const hallo = d.word(144, 'Hallo', 'One straight leg, the other tested gingerly; look down to be quite certain.')
  const sharp = d.word(145, 'sharp', 'Michael has beaten him to it, eyes wide, one finger already pointing.')
  const hush = d.word(145, 'signed silence', 'Peter catches them with one raised hand and an index at the lips.')
  const listen = d.word(145, 'listening', 'Three different imitations of a grown-up listening on a landing.')
  const salt = d.word(145, 'still as salt', 'Even Michael’s pointing finger is quite still.')
  const right = d.word(145, 'everything was right', 'Shoulders fall in premature relief.')
  const stop = d.word(145, 'stop!', 'One common intake of breath. John twists towards the door.')
  const quiet = d.word(145, 'quiet now', 'No more barking. Drop low, looking at the empty kennel.')
  const out = d.word(146, 'light!', 'John chops down towards Tink; she darkens to a pinprick.')
  const hide = d.word(146, 'Hide!', 'Wendy runs first, keeping Michael ahead of her. Peter backs into the bay.')
  const quick = d.word(146, 'Quick!', 'John is the last away. The draught sucks both casements shut.')
  const once = d.word(146, 'only time', 'Draw the two edges together from behind. Hold perfectly still.')
  const arrive = d.word(146, 'Liza entered', 'A bonnet through the doorway, then Liza with a short lead.')
  const dark = d.word(146, 'very dark', 'Liza waits for her eyes to adjust. Nana scents the cold air.')
  const angelic = d.word(146, 'breathing angelically', 'Three careful, almost unison breaths stir the fabric.')
  const temper = d.word(147, 'bad temper', 'The maid looks back down the stairs towards her interrupted work.')
  const pudding = d.word(147, 'puddings', 'An involuntary circular stirring movement of the free wrist.')
  const raisin = d.word(147, 'raisin', 'Turn the cheek with the sticky fruit towards the dim grate.')
  const custody = d.word(147, 'custody', 'She takes in the slack, holding the dog on the threshold of the room.')
  const brute = d.word(148, 'brute', 'Point out the three apparently undisturbed places.')
  const safe = d.word(148, 'safe', 'Pass over the vacant pillows without looking closely at any of them.')
  const hear = d.word(148, 'Listen', 'Cup her ear. Nana is already looking past her, towards the curtains.')
  const deep = d.word(149, 'breathed', 'Michael pushes out his tiny chest like a pair of bellows.')
  const loudly = d.word(149, 'loudly', 'A great billow in the pleats. Two hands pounce on the smallest brother.')
  const know = d.word(149, 'knew', 'Bonnet, ears, eyes and muzzle turn together. The tail goes up.')
  const drag = d.word(149, 'drag', 'Dig in on all four feet; the chain snaps taut, Liza takes it in both hands.')
  const stern = d.word(150, 'sternly', 'The maid sets one heel well back, close to losing her balance.')
  const pull = d.word(150, 'pulling', 'Back away towards the landing, turning the unwilling nose with her.')
  const exit = d.word(150, 'out of the room', 'The dog looks back until the last instant.')
  const bark = d.word(150, 'bark again', 'One severe finger, but the dog pricks her ears at the next words.')
  const master = d.word(150, 'master and missus', 'A first grateful wag, and both hurry towards the stairs.')
  const end = d.word(150, 'just', 'The last heel disappears. A tentative light comes back behind the curtain.')

  const dog = nurse(d, [146.226, .21, 7.294, PI], [arrive, .254, 5.014, PI],
    [dark, .238, 3.381, -2.971], [temper, .265, 3.143, -2.791], [raisin, .221, 3.075, -2.951],
    [custody, .195, 2.89, PI], [safe, .193, 2.759, -2.61], [hear, .234, 2.709, -3.029],
    [know, .161, 2.568, -3.037], [drag, .088, 1.446, -3.061],
    [stern, .165, 1.512, -2.992], [pull, .239, 1.657, 2.367],
    [exit, .261, 4.957, -.021], [bark, .252, 6.017, -.127],
    [master, .237, 6.476, -.073], [150.788, .21, 7.34, 0], [end, .192, 8.371, 0, -.676])
  lead(d, dog, liza)
  d.guide(wendy)
  mark(d, 'Behind the curtains', p => {
    if (p < once) return eyes(john)
    if (p >= arrive && p < exit + .103) return point(dog.jaw)
    return vec(-.512, .974, -3.311)
  })
  d.block((p, t) => {
    const bend = hold(p, carpet - .054, little, shake, shout - .019)
    const glanceAcross = peak(p, little, shake, shout)
    const bendM = hold(p, shout + .149, news, news + .099, fly)
    const hushUp = hold(p, sharp, hush, salt, right)
    const listenUp = hold(p, hush, listen, salt, right)
    const listenAgain = hold(p, right, stop, quiet, hide)
    const awake = ease(p, news + .021, fly)
    const up = ease(p, getUp - .019, ground - .071)
    const small = ease(p, news + .043, 144.21)
    const leap = ease(p, 144.22, 144.54)
    const air = peak(p, deep - .027, loudly, loudly + .168)
    const draw = ease(p, once + .058, arrive - .016)
    const hiding = ease(p, hide, once + .036)
    const breathing = ease(p, dark, angelic)
    d.s.exposure = mix(1.034, 1, ease(p, 146, out + .024))
    n.door(hold(p, 146.234, 146.308, bark, master))
    n.curtains(draw, .731 * air + .063 * breathing * sin(t * 1.731))
    n.window(1 - ease(p, quick, once + .047))
    n.fire(.32 - .146 * ease(p, 146, out + .024))
    n.john.cover.position.set(3.1, 0, 3.24)
    n.john.tuck(1 - awake)
    n.michael.tuck(1 - small)

    wendy.route(p, [143, -.028, -.249, -.35], [shrug, .183, .026, .7],
      [run, 1.644, 2.921, 1.056], [little, 3.466, 3.684, 3.078],
      [shake, 3.466, 3.684, 3.078], [shout, 1.704, 3.211, -1.952],
      [143.653, -1.439, 1.959, -1.76], [news, -3.479, 1.338, -3.044],
      [news + .097, -3.479, 1.338, -3.044], [144.157, -1.755, 1.614, 1.814],
      [144.593, -.791, .42, 1.692], [sharp, -.758, .031, 2.681],
      [listen, -.526, .275, .043], [right, -.524, .27, .627],
      [quiet, -.61, .363, -.51], [hide, -.612, .367, -.21],
      [146.148, -.746, -2.338, -3.116], [once + .02, -.882, -3.954, -2.69],
      [once + .058, -1.312, -3.924, -.29], [arrive - .016, -.931, -3.925, .31],
      [dark, -1.15, -4.032, .386])
    if (p < 144.631) {
      const turn = ease(p, 144.204, 144.631)
      const pitch = -half * (1 - awake)
      const height = mix(.115 - .366 * cos(pitch), 0, up)
      const z = 3.24 + .037 * bend * sin(t * 17)
      john.place(mix(3.038 + .428 * sin(pitch), 2.045, turn), z, -half, height, pitch, .08 * (1 - awake))
      john.rest(1 - awake)
      john.pose('sit', awake - up)
      john.pose('crouch', .574 * peak(p, getUp - .012, 144.441, ground))
      john.mood.lids = 1 - ease(p, shake, 144.192)
      john.mood.tilt = -.11 + .16 * bend * sin(t * 17)
    } else {
      john.route(p, [144.631, 2.045, 3.24, -half], [hallo, 1.71, 2.731, -2.337],
        [sharp, .72, .766, -2.909], [listen, .646, .94, .12], [right, .676, .884, -1.574],
        [stop, .789, 1.337, -.32], [out, .537, .87, -2.836], [quick, .517, .788, -2.887],
        [once + .023, .166, -2.391, PI], [once + .068, .056, -4.012, PI],
        [arrive - .039, .037, -4.038, .015])
    }
    if (p < 144.54) {
      const pitch = -half * (1 - small)
      const x = -3.164 - .374 * sin(pitch) - .024 * leap
      const height = mix(.657 - .318 * cos(pitch), 0, leap)
      michael.place(x, .72 + .033 * bendM * sin(t * 19) + .844 * leap,
        mix(half, .084, ease(small + leap, .714, 1.572)), height, pitch, -.09 * (1 - small))
      michael.rest(1 - small)
      michael.pose('sit', small - leap)
      michael.mood.lids = 1 - ease(p, news, fly)
    } else {
      michael.route(p, [144.54, -3.188, 1.564, .084], [hallo, -1.552, 1.468, 1.738],
        [sharp, -.14, .838, 2.974], [listen, -.131, .864, .051],
        [salt, -.131, .864, .051], [quiet, -.138, .646, -.441],
        [hide, -.197, .451, -2.878], [146.168, -.376, -2.961, PI],
        [once + .037, -.516, -4.038, PI], [arrive - .079, -.519, -4.047, -.043])
    }
    peter.route(p, [143, .423, -.788, -.835], [little, .552, -.514, .568],
      [news, .189, -.371, -.913], [ground, .194, -.317, .217], [hush, .113, -.328, .015],
      [salt, .113, -.328, .015], [stop, .018, -.434, -.134],
      [out, .453, -.564, -.1], [quick, .591, -1.937, PI],
      [once, .789, -4.028, 2.824], [once + .058, 1.31, -3.921, .27],
      [arrive - .016, .905, -3.928, -.31], [dark, .81, -4.04, -.513])
    const relief = peak(p, salt, right, stop)
    const tension = listenUp + listenAgain
    wendy.pose('kneel', bend)
    wendy.pose('crouch', .42 * bendM)
    wendy.mood.twist = -.19 * glanceAcross + .072 * bendM * sin(t * 19)
    wendy.mood.bend = .98 * bend + .726 * bendM + .154 * tension + .181 * air
    john.mood.nod = .494 * peak(p, getUp, ground, hallo)
    john.mood.brow = .631 * peak(p, ground, hallo, sharp) - .461 * peak(p, quiet, out, quick)
    john.mood.bend = .31 * peak(p, getUp, ground, hallo) + .197 * tension + .2 * air
    michael.mood.bend = .083 * tension - .18 * air
    michael.mood.nod = -.171 * air
    michael.mood.brow = .611 * peak(p, 144.461, sharp, hush) + .416 * air
    michael.mood.jaw = .39 * air
    michael.mood.round = .73 * air
    peter.mood.brow = -.413 * hushUp
    peter.mood.nod = -.14 * peak(p, 143, shrug, run)
    peter.mood.bend = .223 * tension
    const grownUps = vec(.157, 1.143, 5.418)
    const kennel = vec(-2.05, .62, 4.237)
    for (const [i, child] of [wendy, peter, john, michael].entries()) {
      child.pose('brace', (.11 + .07 * i) * listenAgain)
      child.mood.tilt += (i % 2 ? .174 : -.136) * tension
      child.mood.smile = .33 * (1 - ease(p, sharp, hush)) + .28 * relief + .061 * hiding
      child.mood.lids += .19 * tension
      child.mood.pupil = 2.94 + .611 * hiding
      child.mood.bend += .039 * breathing * sin(t * 1.731 + .21 * i)
      if (p < 144.692 && (child === john || child === michael)) {
        const turn = ease(p, 144.215, 144.692)
        child.watch(wendy, (child === john ? awake : small) * (1 - turn))
        child.watch(peter, turn)
        continue
      }
      glance(child, child === peter ? wendy : peter, [grownUps, listenUp + hiding],
        [kennel, listenAgain], [child === wendy ? john : wendy, bend], [michael, bendM * Number(child !== michael)])
    }
    glide(d, tink, p,
      [143, 1.392, 1.617, .376, -.98, .21, -.18],
      [carpet, 1.97, 1.272, 2.685, .911, .63, .23],
      [news, -2.471, 1.536, 1.914, -1.88, .67, .38],
      [ground, -.92, 1.76, .821, 1.127, .25, -.28],
      [hush, .461, 1.48, -.686, -.411, .239, -.017],
      [salt, .59, 1.401, -.84, -.394, .104, .019],
      [out, .527, 1.38, -.863, -.126, .163, .117],
      [once, .428, 1.486, -4.024, -.319, .14, .186])
    tink.fly(.85, .3)
    tink.mood.glow = 1.34 * (1 - ease(p, 146, out + .01)) + .148 * ease(p, master, end)
    tink.watch(john)

    const show = p >= 146.225 && p < end
    const scent = ease(p, loudly, know)
    const strain = hold(p, know, drag, stern, pull + .058)
    const exitDoor = ease(p, stern, exit)
    liza.visible = dog.root.visible = show
    liza.route(p, [146.225, -.344, 7.76, PI, -.338], [146.25, -.341, 7.341, PI], [arrive, -.337, 5.396, PI],
      [dark, -.265, 3.627, PI], [temper, -.349, 3.58, 2.873],
      [raisin, -.35, 3.391, 2.311], [custody, -.348, 3.119, 2.541],
      [safe, -.312, 3.091, -3.017], [hear, -.326, 3.032, 2.903],
      [know, -.38, 3.024, 2.704], [drag, -.32, 2.168, 2.801],
      [stern, -.336, 2.127, 2.973], [pull, -.358, 2.611, 2.809],
      [exit, -.323, 5.097, 1.394], [bark, -.31, 6.197, 1.372],
      [master, -.362, 6.619, 1.178], [150.754, -.301, 7.36, .036], [end, -.266, 8.556, -.078, -.845])
    const back = peak(p, pull, exit, bark)
    dog.move(p, {
      pitch: .186 * peak(p, arrive, dark, temper) - .156 * scent, turn: .282 * peak(p, brute, safe, hear) - .683 * back,
      bite: .143 * strain, crouch: .227 * strain, tail: .044 + .177 * scent + .36 * ease(p, bark, master),
      shake: .293 * strain,
    })
    liza.pose('brace', strain * .68)
    liza.mood.brow = -.541 * hold(p, arrive, temper, pull, master)
    liza.mood.bend = .28 * peak(p, brute, hear, deep) - .21 * strain
    liza.mood.tilt = .181 * peak(p, custody, hear, deep) - .194 * peak(p, pudding, raisin, custody)
    liza.mood.twist = -.324 * peak(p, dark, temper, raisin) + .23 * exitDoor
    liza.mood.pupil = 2.39 + ease(p, arrive, dark)
    const facedAway = peak(p, dark, temper, raisin)
    glance(liza, dog.jaw, [grownUps, facedAway], [n.john.pillow, peak(p, custody, brute, safe)],
      [n.wendy.pillow, peak(p, brute, safe, hear)], [n.michael.pillow, peak(p, safe, hear, deep)])
  })
  d.contact((p, t) => {
    wake(wendy, john, hold(p, little, shake - .036, shake, shout - .029))
    wake(wendy, michael, hold(p, shout + .166, news, news + .089, fly))
    onRug(john, hold(p, news, fly, getUp, 144.415))
    john.hand('right', john.at('eyeR', 0, -.012, .043), peak(p, fly, rub + .04, getUp), .91)
    john.hand('left', john.at('eyeL', 0, -.008, .042), peak(p, rub, rub + .099, getUp), .87)
    for (const k of [-1, 1]) {
      const side = k < 0 ? 'right' : 'left'
      john.hand(side, john.at('hips', .237 * k, -.144, .083), peak(p, rub + .127, getUp, 144.39), .16, .14, vec(0, -1, 0))
      michael.hand(side, vec(-3.292, .736, .72 + k * .109), peak(p, news, news + .094, 144.176), .21)
    }
    peter.hand('left', peter.at('chest', .28, .059, .356), peak(p, 143, shrug, run), .18)
    michael.hand('right', michael.at('armR', -.044, .154, .489), hold(p, hallo, sharp, hush, listen), .64, .023)
    peter.hand('right', peter.at('lips', -.011, -.051, .042), hold(p, hush - .04, hush, salt, right), .774, .068)
    peter.hand('left', peter.at('armL', .24, .15, .39), hold(p, hush - .056, hush, listen, salt), .127, .071)
    john.hand('left', john.at('head', .121, .061, .029), peak(p, hush, listen, right), .197)
    const chop = ramp(p, quiet, quick)
    john.hand('right', john.at('chest', -.213, .51 - chop * .689, .36), peak(p, quiet, out, quick), .122)
    const draw = ease(p, once + .058, arrive - .016)
    const tug = hold(p, once + .022, once + .058, arrive - .016, arrive + .025)
    // Pull the third pleat, not the vanishing seam between the drops.
    for (const [a, k] of [[wendy, -1], [peter, 1]] as const) {
      a.hand(k < 0 ? 'right' : 'left', vec(k * mix(1.478, .778, draw), 1.004, mix(-3.657, -3.628, draw)), tug, .741)
    }
    const stifle = peak(p, deep, loudly + .075, know)
    wendy.hand('left', michael.at('armR', -.012, .023, .013), stifle, .376)
    john.hand('right', michael.at('armL', .012, .023, .013), stifle, .384)
    if (!liza.visible) return
    const mixBatter = peak(p, temper, pudding, raisin)
    liza.hand('left', liza.at('waist', .148 + .101 * sin(t * 5), .047, .311 + .091 * cos(t * 5)), mixBatter, .81)
    liza.hand('left', liza.at('chest', .127 + .294 * ramp(p, brute, safe), .043, .351),
      hold(p, custody, brute, safe, hear), .657, .041)
    liza.hand('left', liza.at('head', .139, .035, -.037), peak(p, safe, hear, deep), .175)
    liza.hand('left', liza.at('chest', .034, .24, .359), peak(p, exit, bark, master), .754, .012)
  })
}
