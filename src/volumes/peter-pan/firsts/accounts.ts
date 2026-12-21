import { paint, tone } from '../../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../../furniture/workshop'
import { ease, hold, peak, point, vec, type Direction } from '../direction'
import { eyes, focus, piece, seat, type Nursery } from './room'
import { accountsBook, guesses } from './writing'

const { sin, cos } = Math

/** Only the little sleeping face shows above the christening bands. The
 * bonnet, quilt and bands are separate cuts, the ribbon circles the back. */
function firstborn(d: Direction) {
  const linen = paint('batiste', 0xf9ebd6), silk = paint('damask', 0x93b7bf)
  const root = piece(d.s.live, 'Wendy · christening bundle', m => {
    const wrap = (a: number, v: number, lift = 0): P => {
      const r = .052 + .046 * sin(Math.PI * (.12 + .82 * v)) + .002 * cos(11 * a + 8 * v) + lift
      return [sin(a) * r, -.214 + v * .334, cos(a) * r * .86]
    }
    m.patch(linen, 72, 34, (u, v) => [...wrap(u * tau, v), .85 + .15 * sin(u * tau * 7), u * .56, v * .34], true)
    m.bead(linen, [0, -.212, 0], [.072, .038, .062], 32, 16)
    for (const k of signs) {
      const band = (u: number, v: number): P =>
        wrap(tau * u, .48 + .193 * v + k * .192 * sin(tau * u), k > 0 ? .004 : .002)
      m.patch(linen, 80, 12, (u, v) => [...band(u, v), .75 + .23 * v, u * .53, v * .064], true)
      for (const v of [.04, .12, .9]) m.tube(silk, sequence(61, i => band(i / 60, v)), .0014)
    }
    for (const v of [.21, .8, .86, .91]) {
      m.tube(silk, sequence(65, i => wrap(i * tau / 64, v, .004)), .0032, 9)
      for (let i = 0; i < 47; i++) m.bead(linen, wrap(tau * i / 47, v, .006), .0019)
    }
  })
  const cap = piece(root, 'Newborn · lawn cap', m => {
    const skin = paint('satin', 0xeab08b), hair = paint('satin', 0x8f5d31), lip = paint('satin', 0xa95148)
    m.bead(linen, [0, 0, -.02], [.085, .094, .072], 44, 24)
    m.bead(skin, [0, -.002, .011], [.062, .07, .052], 42, 27)
    m.bead(skin, [0, -.011, .06], [.009, .009, .007], 18, 10)
    for (const k of signs) {
      m.bead(tone(skin, .95), [.033 * k, -.019, .049], [.019, .016, .009], 24, 10)
      m.tube(hair, [[.011 * k, .004, .062], [.024 * k, .002, .059], [.037 * k, .005, .054]], .00083, 7, 12)
      for (let i = 0; i < 9; i++) m.rod(hair, [k * (.02 + .002 * i), .004, .059 - .00052 * i],
        [k * (.022 + .002 * i), -.0005 + i * .0003, .06 - .0005 * i], .00024, .00006)
    }
    for (let i = 0; i < 24; i++) m.tube(hair, [[.008, .071, .028],
      [-.035, .057, .052], [-.011 + .001 * i, .043 + .00043 * i, .055]], .00047, 5, 9)
    m.tube(lip, [[-.011, -.029, .058], [0, -.03, .06], [.011, -.029, .058]], .0022, 8, 10)
    m.patch(linen, 135, 9, (u, v) => {
      const r = .065 + .018 * v + .009 * v * sin(48 * Math.PI * u)
      return [r * sin(u * tau), .003 + r * 1.11 * cos(u * tau), .029 + .016 * sin(24 * tau * u),
        .9 + .1 * v, .54 * u, .02 * v]
    }, true)
    m.tube(silk, sequence(72, i => [.065 * sin(i * tau / 72), .003 + .072 * cos(i * tau / 72), .032]), .003, 8, 0, true)
  })
  cap.position.set(0, .157, .008)
  return { root, cap }
}

export function accounts(d: Direction, n: Nursery) {
  d.cue(5, 'The white page and a pressed sprig. Mary lays her fingers along a perfectly straight line.')
  const books = d.word(5, 'kept the books', 'Close the writing fingers one after another over the cedar.')
  const game = d.word(5, 'as if it were a game', 'Rule off the first column, swallowing a laugh.')
  const sprout = d.word(5, 'Brussels sprout', 'Put the smallest purchase in its proper place.')
  const omit = d.word(5, 'cauliflowers dropped out', 'One blank line, then abandon the figures altogether.')
  const draw = d.word(5, 'pictures of babies', 'Make the first oval and cross two little bands under it.')
  const twice = d.word(5, 'She drew them', 'A second bonnet, no more of a face than the first.')
  const guessesAt = d.word(5, 'totting up', 'A last hasty outline, where the answer ought to be.')
  d.cue(6, 'The guesses have names now. Write the first initial under each.')
  const john = d.word(6, 'John', 'The middle drawing gets a hook of a J.')
  const michael = d.word(6, 'Michael', 'Fill in the two last strokes and put down the pencil.')
  d.cue(7, 'A jump back to the first fortnight: that first oval is a real warm bundle in her arms.')
  const pride = d.word(7, 'frightfully proud', 'George leaves the washstand to look into the cap.')
  const sit = d.word(7, 'he sat on the edge', 'Back up to the mattress, bend both knees under the tray.')
  const hand = d.word(7, 'holding her hand', 'The unused hands find one another beside the blotter.')
  const implore = d.word(7, 'imploringly', 'Mary lifts their hands and a question with them.')
  const pencil = d.word(7, 'with a pencil', 'Bring his free forefinger and thumb together on the pencil.')
  const confuse = d.word(7, 'suggestions', 'Break off the line, scrape it out, return to the very top.')
  d.cue(8, 'A raised pencil, the other hand still caught in hers: no interruptions.')
  const pound = d.word(9, 'one pound seventeen', 'Set down the money here, close to the margin.')
  const office = d.word(9, 'two and six', 'Reach across for what is in the office.')
  const coffee = d.word(9, 'coffee', 'Strike out his own coffee. Imagine the sacrifice.')
  const ten = d.word(9, 'ten shillings', 'Add ten shillings to the good.')
  const two = d.word(9, 'two nine and six', 'A first uncertain subtotal.')
  const hers = d.word(9, 'eighteen and three', 'Enter her share under it.')
  const three = d.word(9, 'three nine seven', 'Doubt the result without correcting it.')
  const cheque = d.word(9, 'five naught', 'Two circles, the second darker, against the cheque-book.')
  const eight = d.word(9, 'eight nine seven', 'Another total, now on the favourable side.')
  const move = d.word(9, 'who is that moving', 'The bonnet turns. Both parents stop to watch it.')
  const carry = d.word(9, 'dot and carry seven', 'Recover the figure in a small corner of paper.')
  const lent = d.word(9, 'pound you lent', 'Turn the pencil towards the door, charge the absent debtor.')
  const quiet = d.word(9, 'quiet, child', 'Mary shifts the weight of the bundle to quiet her.')
  const child = d.word(9, 'dot and carry child', 'Make a dot but put a tiny bonnet where the seven was to go.')
  const wrong = d.word(9, 'there, you’ve done it', 'Recoil from the mistake; Mary cannot quite suppress her smile.')
  const nine = d.word(9, 'yes, I said', 'Commit to nine, nine, seven. Underline it once.')
  const year = d.word(9, 'for a year', 'Turn up the paper for a verdict.')
  d.cue(10, 'Mary gives the answer at once and squeezes his fingers.')
  const warn = d.word(11, 'Remember mumps', 'A second warning with the business end of the pencil.')
  const mumps = d.word(11, 'Mumps one pound', 'Fresh column: put in the illness.')
  const more = d.word(11, 'thirty shillings', 'Change it to thirty and look hard at Mary.')
  const measles = d.word(11, 'measles one five', 'Two sorts of measles must have two separate lines.')
  const german = d.word(11, 'German measles', 'Write in the half guinea.')
  const total = d.word(11, 'two fifteen six', 'Set the subtotal where she can see it.')
  const wag = d.word(11, 'waggle your finger', 'An index slips loose in her eagerness; he stills it.')
  const cough = d.word(11, 'whooping-cough', 'Squeeze another fifteen shillings between the rulings.')
  const again = d.word(11, 'differently each time', 'Strike a line right through the second answer.')
  const saved = d.word(11, 'Wendy just got through', 'He sees a way. Mary leans to see it too.')
  const twelve = d.word(11, 'twelve six', 'Cut mumps back to twelve and six.')
  const one = d.word(11, 'two kinds of measles', 'Join the two lines with a brace; look at the child at last.')

  const mary = d.actor('mary', -7.08, -1.76, .29, 'sit')
  const george = d.actor('george', -5.31, -.76)
  const baby = firstborn(d)
  const household = accountsBook(d, mary, 'Household accounts', [
    [books, game, -125, -80, '1 9 6'], [game, sprout, -125, -62, '0 3 1'],
    [sprout, omit, -125, -45, '0 0 2'], [draw, twice, 0, 0, guesses(26, -42)],
    [twice, guessesAt, 0, 0, guesses(76, -13)], [guessesAt, 6, 0, 0, guesses(127, -55)],
    [6, john, 21, -3, 'W'], [john, michael, 71, 26, 'J'], [michael, 6.93, 123, -17, 'M'],
  ])
  piece(household.root, 'A sprig from the wedding', m => {
    const white = paint('batiste', 0xfffcf4), green = paint('satin', 0x8d9658)
    m.tube(green, [[-.102, .001, .066], [-.091, .001, .042], [-.068, .001, .023]], .0007, 6, 10)
    for (let i = 0; i < 4; i++) {
      const x = -.093 + .009 * i, z = .046 - .008 * i
      m.at([x, .002, z], [0, i, 0], () => {
        for (let k = 0; k < 5; k++) m.at([0, 0, 0], [0, k * tau / 5, 0], () =>
          m.bead(white, [0, 0, .004], [.0022, .0012, .0038], 10, 6))
        m.bead(green, [0, .001, 0], .0017)
      })
    }
  })
  const expenses = accountsBook(d, george, 'A year on nine nine seven', [
    [pencil, confuse, -130, -78, '1 17 0'], [confuse, 7.98, 0, 0, [[[-136, -74], [-64, -72]]]],
    [pound, office, -130, -63, '1 17 0'], [office, coffee, -130, -46, '0 2 6'],
    [coffee, ten, 0, 0, [[[-56, -56], [-45, -45]], [[-45, -56], [-56, -45]]]],
    [ten, two, -130, -29, '0 10 0'], [two, hers, -130, -12, '2 9 6'],
    [hers, three, -130, 5, '0 18 3'], [three, cheque, -130, 22, '3 9 7'],
    [cheque, eight, -130, 39, '5 0 0'], [eight, move, -130, 56, '8 9 7'],
    [carry, d.at(9, 'don’t speak'), -58, 56, '.7'], [lent, quiet, -130, 73, '1 0 0'],
    [child, wrong, 0, 0, guesses(-36, 57)], [nine, year, 29, -81, '9 9 7'],
    [year, 9.99, 0, 0, [[[23, -67], [104, -67]]]], [mumps, more, 22, -47, '1 0 0'],
    [more, measles, 89, -47, '30'], [measles, german, 22, -30, '1 5 0'],
    [german, total, 22, -13, '0 10 6'], [total, wag, 22, 4, '2 15 6'],
    [cough, again, 22, 21, '0 15 0'], [again, saved, 0, 0, [[[18, 7], [84, 9]]]],
    [twelve, one, 22, 55, '12 6'], [one, 11.98, 0, 0, [[[94, -32], [99, -26], [103, -16], [97, -8], [93, -3]]]],
  ])
  n.gas(0)
  n.parents.tuck(0)
  d.s.view(-5.83, .41, -6.97, -1.65, 1.09)
  d.guide(mary)
  focus(d, 'George Darling · the reckonings', true, p => p < 7 ? eyes(mary) : eyes(george).add(vec(0, .21, 0)))
  d.block(p => {
    const born = p >= 7, lower = ease(p, sit - .03, hand)
    const startle = peak(p, move - .004, move + .018, carry)
    const interrupt = peak(p, confuse - .05, confuse, 8) + peak(p, child, wrong, nine)
    const pass = ease(p, saved, 12), hush = hold(p, quiet, child, wrong, nine)
    const plead = hold(p, hand, implore, pencil, confuse)
    mary.place(-7.08, -1.76, .29, seat(mary, .61))
    mary.pose('read', 1 - ease(p, 6.89, 7))
    mary.mood.smile = born ? .47 * interrupt + .71 * peak(p, year, 10, warn) + .62 * pass : .37 + .32 * ease(p, omit, draw)
    mary.mood.grief = .46 * plead
    mary.mood.tilt = .17 * plead - .18 * hush
    mary.mood.bend = .14 * ease(p, mumps, one)
    mary.watch(!born ? vec(-7, .96, -1.39) : startle + hush > .2 ? vec(-7.2, 1.15, -1.54) : george)
    george.visible = born
    george.route(p, [7, -5.37, -.9, -2.28], [pride, -6.07, -1.37, -1.86],
      [sit - .03, -6.34, -1.57, 1.24], [hand, -6.59, -1.57, 1.13, seat(george, .61)])
    george.pose('sit', lower)
    george.pose('read', lower * (1 - .6 * startle))
    george.mood.brow = -.42 * interrupt - .33 * startle
    george.mood.shake = .18 * interrupt
    george.mood.bend = -.18 * startle - .13 * pass
    george.mood.smile = .52 * (peak(p, 7, pride, sit) + pass)
    george.watch(startle + pass > .3 || p < sit ? vec(-7.2, 1.21, -1.56)
      : plead + interrupt > .35 || (p > year && p < mumps) ? mary : vec(-6.21, .96, -1.44))
  })
  d.contact((p, t) => {
    const born = p >= 7
    household.root.visible = household.pen.visible = !born
    expenses.root.visible = expenses.pen.visible = p >= hand
    baby.root.visible = born
    if (!born) {
      household.draw(t, hold(p, 5, books, 6.94, 7))
      mary.hand('left', point(household.root, -.128, .015, .04), 1, .27)
      return
    }
    const rock = hold(p, move, carry, child, wrong) * sin(t * 2.48)
    const stir = peak(p, eight, move, carry) + peak(p, lent, quiet, wrong)
    const snuggle = ease(p, saved, 12)
    baby.root.position.copy(mary.local(-.117, .887 + .017 * rock + .073 * snuggle, .269))
    baby.root.rotation.set(-.72 + .034 * rock, mary.yaw, 1.07 - .21 * snuggle, 'YXZ')
    baby.cap.rotation.set(.124 * stir, .23 * stir, -.12 - .15 * rock)
    mary.hand('right', point(baby.root, -.049, .08, -.049), 1, .35, .31, vec(0, 1, 0))
    const press = hold(p, sit, hand, 11.96, 12)
    const waggle = hold(p, total, wag, wag + .02, cough)
    const lift = .078 * peak(p, hand, implore, pencil) + .062 * peak(p, year, 10.2, warn)
    const together = vec(-6.807, 1.035 + lift + .021 * waggle * sin(17 * t), -1.636)
    const join = mary.hand('left', together, press, .46, .49 - .49 * waggle, vec(0, 1, 0))
    george.hand('left', join.clone().add(vec(0, .023, 0)), press, .75, .61, vec(0, -1, 0))
    if (expenses.root.visible) {
      const warnOff = peak(p, 7.96, 8.05, 9) + peak(p, eight, move, carry) +
        peak(p, child, wrong, nine) + peak(p, 10.85, warn, mumps) + peak(p, total, wag, cough)
      expenses.draw(t, ease(p, pencil - .05, pencil), warnOff)
    }
  })
}
