import { Euler, Quaternion } from 'three'
import { brass, ebony, paint, rosewood, satinwood } from '../../../furniture/finishes'
import { oval, sequence } from '../../../furniture/workshop'
import { clamp, ease, hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { astride } from './riders'
import { focus, half, nurse, pi, piece, reach, type Nursery } from './room'
import { shadow } from './shadow'
import { rollerEnd, stored } from './silk'

const { sin, cos } = Math

function lint(d: Direction, george: Performer) {
  const brush = piece(d.s.live, 'A gentleman’s clothes brush', m => {
    m.block(rosewood, [0, 0, 0], [.044, .052, .156], .01, .025)
    m.at([.022, 0, 0], [0, 0, -half], () => {
      m.outline(brass, [0, 0, 0], oval(.043, .131, .02), .0018)
      m.bead(satinwood, [0, 0, 0], [.014, .002, .05], 17, 7)
    })
    for (let i = -7; i <= 7; i++) for (let j = -2; j <= 2; j++) {
      const z = i * .009, y = j * .008
      for (let k = 0; k < 6; k++) {
        const u = cos(i * .41 + k), v = sin(j * .63 + 2 * k)
        m.rod(k % 3 ? ebony : rosewood, [-.02, y + .002 * u, z + .002 * v],
          [-.056 + .001 * u, y * 1.21 + .003 * v, z * 1.07 + .003 * u], .00091, .00052, 5)
      }
    }
  })
  const end = piece(brush, 'The bristles')
  end.position.x = -.056
  const hairs = sequence(15, i => {
    const cluster = piece(d.s.live, `Newfoundland hair · ${i}`, m => {
      for (let j = 0; j < 18; j++) {
        const dye = paint('satin', [0xdacfc6, 0x4d3c39, 0xf3e3c6, 0x968e85][(i + j) % 4])
        const y = .014 * sin(i * j), z = .019 * cos(i + j * 4.71)
        m.tube(dye, [[0, y, z], [.003, y - .012, z + .013 * cos(j)],
          [.004, y - .023 - .015 * sin(i + j), z + .011 * sin(j)], [.001, y - .041, z + .016 * sin(i)]],
        [.00013, .00065, .00053, .00012], 5, 7)
      }
    })
    const flat = new Quaternion().setFromEuler(new Euler(0, i * 2.218, half, 'YXZ'))
    return { cluster, flat }
  })
  const seam = (u: number) => george.at('thighL', .102 - .018 * u, -.081 - .298 * u, .007)
  const up = new Quaternion()
  function fall(p: number, caught: number, sweep: number) {
    const twist = george.part('thighL').getWorldQuaternion(up)
    hairs.forEach(({ cluster: hair, flat }, i) => {
      const u = i / hairs.length
      hair.visible = caught > u && sweep < 1.64 + u
      const off = ease(sweep, .14 + u * .32, 1.03 + .69 * u)
      hair.position.copy(seam(u)).lerp(vec(-.734 + .21 * cos(i), .012, 1.47 + .26 * sin(3 * i)), off)
      hair.position.x += .068 * sin(pi * off)
      hair.quaternion.copy(twist)
      hair.rotateX(.18 * sin(i * p * .036) + 2 * pi * off)
      hair.quaternion.slerp(flat, off)
    })
    // Lift away from the cloth on each return; no jump from knee to hip.
    const stroke = sweep % 1
    const down = hold(stroke, 0, .65, .7, 1), free = peak(stroke, .65, .821, 1)
    brush.quaternion.copy(twist)
    brush.position.copy(seam(down)).add(vec(.056 + .061 * free, 0, 0).applyQuaternion(twist))
  }
  return { brush, seam, fall }
}

export function braid(d: Direction, n: Nursery) {
  d.cue(45, 'The last step of the turn, Michael holding tight. A dark nose comes through the west door.')
  const appear = d.word(45, 'appearance of Nana', 'She moves serenely towards the dancing pair, unaware of the orbit they describe.')
  const hit = d.word(45, 'collided', 'The new trouser seam brushes a shoulder. Check both strides at contact.')
  const coat = d.word(45, 'covering his trousers', 'Nana backs away but a tuft of her winter coat remains on the silk.')
  const newOnes = d.word(45, 'new trousers', 'Set Michael down. Turn the affected leg out into the light.')
  const first = d.word(45, 'first he had ever had', 'He pinches a pale hair, commits the enormity to memory.')
  const satin = d.word(45, 'with braid', 'Follow the woven strip from hip to knee; invite his wife to look.')
  const lip = d.word(45, 'bite his lip', 'Clamp the lips and hold the eyelids very still.')
  const tears = d.word(45, 'tears coming', 'She is already on one knee, brush turned over in her hand.')
  const brush = d.word(45, 'brushed him', 'Two firm downward strokes. Watch the pale hairs come away from the black braid.')
  const talk = d.word(45, 'began to talk', 'A last pass, and an ungrateful withdrawal of the leg.')
  const mistake = d.word(45, 'mistake', 'George stands between the dog and her defender, gesturing towards the door.')
  const treasure = d.word(46, 'Nana is a treasure', 'Lay a hand on the capacious head just under the edge of the cap.')
  const uneasy = d.word(47, 'uneasy feeling', 'He avoids those eyes and measures the little boy against the dog.')
  const puppies = d.word(47, 'puppies', 'Level a hand between them, an uncomfortable comparison.')
  const souls = d.word(48, 'souls', 'She touches her own heart, then Michael’s. The nurse leaves for the medicine.')
  const wonder = d.word(49, 'wonder', 'Slope his head once and then once again. Mary has a better subject.')
  const opportunity = d.word(49, 'opportunity', 'A glance to be quite sure the children are occupied. Go up the aisle to the chest.')
  const tell = d.word(49, 'telling him', 'Pull the right-hand knob and lift the roll clear of the drawer front.')
  const doubt = d.word(49, 'pooh-poohed', 'A dismissive wave. She holds the roll out over the bedstead.')
  const change = d.word(49, 'became thoughtful', 'On seeing the outline of a head his hand forgets to complete the wave.')
  const show = d.word(49, 'showed him the shadow', 'The boy’s whole outline hangs between them. Offer George one ankle.')
  const nobody = d.word(50, 'nobody I know', 'George tests the height of the figure against his own family.')
  const inspect = d.word(50, 'examining it', 'He turns the shadow edge on, then back into the light.')
  const verdict = d.word(50, 'does look', 'He has seen enough. His wife winds it back over her wrist.')
  const villain = d.word(50, 'scoundrel', 'The verdict follows the roll back between the piles of clean linen.')

  const george = d.actor('georgeEvening', -.336, 1.751, -1.901)
  const mary = d.actor('maryEvening', .97, -.17, -.44)
  const michael = d.actor('michael', -.06, 1.806)
  const wendy = d.actor('wendySchool', -.894, .026).look('wendy')
  const john = d.actor('johnSchool', .104, -.34).look('john')
  const nana = nurse(d, [45, -5.107, 2.37, half], [appear, -4.09, 2.38, 1.669],
    [hit, -2.328, 2.169, half], [coat, -2.42, 2.326, 1.917], [newOnes, -2.773, 2.408, 1.77],
    [lip, -2.883, 2.268, 1.581], [talk, -2.79, 2.368, half], [mistake, -1.671, 2.567, 1.986],
    [treasure, -1.18, 2.444, 2.142], [puppies, -1.16, 2.489, 1.84],
    [souls, -1.63, 2.44, -half], [opportunity, -4.854, 2.433, -half], [change, -5.04, 2.37, half])
  const { brush: tool, seam, fall } = lint(d, george)
  const cloth = shadow(d.s)
  const riding = (p: number) => 1 - ease(p, coat, newOnes)
  const collect = mix(opportunity, tell, .72), out = mix(tell, doubt, .69)
  const put = mix(verdict, villain, .83)
  n.gas(.69)
  n.fire(.93)
  n.window(0, 0, 1)
  n.nights(0, 0, 0)
  d.s.view(.591, 4.306, -.647, 1.6, 1.17)
  d.guide(george)
  focus(d, 'A little scoundrel', true, p => p < collect
    ? mary.at('head', 0, .25, 0) : point(cloth.root, 0, .18, 0))
  d.block((p, t) => {
    const stop = peak(p, appear, hit, coat), lift = riding(p)
    const sting = hold(p, satin, lip, tears, brush)
    const rub = hold(p, lip, tears, talk, mistake)
    const pose = hold(p, opportunity - .031, opportunity, out, doubt) + ease(p, inspect, verdict)
    n.drawer(hold(p, opportunity, collect, put, 50.995))
    nana.move(p, { crouch: .139 * stop, turn: .153 * peak(p, hit, coat, newOnes),
      pitch: -.16 * peak(p, mistake, treasure, puppies), shake: .46 * peak(p, hit, coat, first), tail: .31 })
    george.route(p, [45, -.336, 1.751, -1.901], [appear, -.55, 2.008, -1.54],
      [hit, -1.4, 2.154, -pi], [coat, -1.25, 2.034, -2.366],
      [newOnes, -1.039, 1.474, .123], [satin, -1.032, 1.451, .193],
      [talk, -1.032, 1.451, .193], [mistake, -.996, .972, .427],
      [uneasy, -.977, .956, 1.014], [wonder, -.861, .753, -.526],
      [opportunity, -1.23, -.109, -2.416], [tell, -1.669, -1.764, -2.52],
      [change, -1.804, -2.039, -1.837], [inspect, -1.822, -2.132, -1.781],
      [verdict, -1.603, -1.974, -1.773], [51, -1.319, -1.361, -.33])
    george.pose('dance', .63 * (1 - ease(p, 45, hit)))
    george.pose('brace', stop)
    george.pose('crouch', .61 * peak(p, coat, newOnes - .025, newOnes + .039))
    george.mood.bend = .17 * lift + .37 * peak(p, newOnes, first, lip) + .16 * peak(p, nobody, inspect, verdict)
    george.mood.lean = -.24 * stop + .093 * rub
    george.mood.grief = .42 * sting
    george.mood.tears = .44 * sting
    george.mood.smile = .42 * (1 - ease(p, 45, hit)) - .28 * sting
    george.mood.brow = -.47 * peak(p, hit, first, tears) + .24 * peak(p, doubt, show, inspect)
    george.mood.shake = .21 * peak(p, tell, doubt, change) * sin(8 * t)
    george.watch(p < newOnes ? nana.jaw : p < talk ? vec(-.802, .651, 1.434) :
      p < opportunity ? mary : p < doubt ? n.handles[0] : vec(-2.298, .906, -2.229))
    mary.route(p, [45, .97, -.17, -.44], [hit, .392, .446, -.98], [first, -.244, 1.874, -2.306],
      [tears, -.462, 1.721, -2.145], [talk, -.462, 1.721, -2.145],
      [mistake, -.19, 1.512, -.82], [treasure, -.316, 1.723, -.883], [souls, .018, 1.43, .51],
      [wonder, -.164, 1.078, -1.887], [opportunity - .043, -1.304, -1.309, -2.454],
      [opportunity, -2.714, -2.385, pi], [collect, -2.788, -2.166, pi],
      [out, -2.761, -2.115, 2.348], [change, -2.791, -2.143, 1.573],
      [inspect, -2.791, -2.143, 1.573], [verdict, -2.756, -2.143, pi],
      [villain, -2.788, -2.224, pi], [51, -2.783, -2.403, pi])
    mary.pose('kneel', rub)
    mary.pose('crouch', .39 * peak(p, mistake, treasure, uneasy) + .81 * peak(p, 48.26, souls, wonder))
    mary.mood.bend = .328 * peak(p, mistake, treasure, uneasy) + .636 * pose
    mary.mood.brow = .37 * stop
    mary.mood.tilt = -.16 * peak(p, first, lip, tears)
    mary.watch(p < mistake ? george : p < uneasy ? nana.jaw : p < wonder ? michael :
      p < tell || p >= verdict ? n.handles[0] : george)
    if (p < newOnes) {
      const saddle = george.local(0, .81, -.289)
      michael.place(mix(.06, saddle.x, lift), mix(2.426, saddle.z, lift), george.yaw, saddle.y * lift)
      michael.pose('sit', lift)
    } else michael.route(p, [newOnes, .06, 2.426, -1.917], [lip, .347, 2.154, -1.876],
      [treasure, .183, 2.116, -1.489], [souls, .416, 1.646, -1.816],
      [tell, -.144, .83, -2.839], [51, -.27, 1.03, -half])
    michael.mood.bend = .54 * lift + .056 * stop
    michael.mood.grief = .46 * stop
    michael.watch(p < first ? nana.jaw : mary)
    // Back from the day nursery in their nightclothes, never undressed.
    for (const [i, child] of [wendy, john].entries()) {
      if (p >= 47 + .19 * i) child.wear(i ? 'john' : 'wendy')
      child.route(p, [45, i ? .104 : -.894, i ? -.34 : .026, .426],
        [hit, i ? .261 : -.925, .423, -.34], [lip, .08 + .65 * i, .114, -.846],
        [mistake, 3.71 - .55 * i, .157, half], [46.52, 5.24 - .52 * i, .214, 1.62],
        [47, 5.52 + .26 * i, -.471, -half], [souls, 3.926 + .493 * i, .122, -half],
        [tell, i ? 1.01 : -.43, i ? .86 : .36, -2.39])
      child.watch(p < talk ? george : p < souls ? vec(5.61, .9, .31) : mary)
      child.mood.nod = -.15 * stop
    }
  })
  d.contact((p, t) => {
    const contact = peak(p, appear, hit, coat)
    if (contact) {
      // The feet stay on the boards. Nod from the poll to meet the seam
      // at its current height, then finish the last part of the approach.
      const nose = nana.root.getObjectByName('nose')!, head = nana.root.getObjectByName('head')!
      const target = seam(.32), centre = point(head), arm = point(nose).sub(centre)
      const to = Math.asin(clamp((target.y - centre.y) / arm.length(), -.91, .91))
      head.rotateX(contact * (Math.asin(arm.y / arm.length()) - to))
      const next = target.sub(point(nose))
      next.y = 0
      nana.root.position.addScaledVector(next, contact)
    }
    astride(george, michael, riding(p))
    george.hand('left', seam(.17), peak(p, newOnes, first, satin), .7, .22)
    const sweep = ease(p, tears, brush) + ease(p, brush, talk)
    const caught = ease(p, hit, coat)
    fall(p, caught, sweep)
    tool.visible = p > lip && p < mistake
    const clean = hold(p, lip, tears, talk, mistake)
    const hand = mary.hand('right', tool.position, clean, .87)
    tool.position.lerp(hand, 1 - clean)
    mary.hand('left', point(nana.root.getObjectByName('head')!, .096, .112, .041), peak(p, mistake, treasure, uneasy), .19)
    george.hand('right', george.local(-.28, 1.17, .397), peak(p, uneasy, puppies, souls), .26, .037)
    mary.hand('right', mary.at('chest', .014, -.012, .17), peak(p, puppies, 48.28, souls), .31)
    mary.hand('left', michael.at('chest', .014, 0, .142), peak(p, 48.24, souls, wonder), .22)
    george.hand('right', george.local(-.35, 1.33, .421), peak(p, tell, doubt, change), .18)

    const unroll = hold(p, doubt, show, inspect, verdict)
    const remove = hold(p, collect, out, verdict, put)
    const release = hold(p, out, change, inspect, verdict)
    const wrist = mary.local(.123, 1.218, .369)
    const relay = reach(p, [change, vec(-2.314, 1.412, -2.113)],
      [nobody, vec(-2.239, 1.439, -2.148)], [inspect, vec(-2.266, 1.394, -2.136)])
    const turn = .916 * peak(p, nobody, inspect, verdict)
    const a = cloth.root
    a.position.copy(stored(n)).lerp(wrist.lerp(relay, release), remove)
    a.rotation.set(-half * unroll, turn, .027 * unroll * sin(t * 3.47), 'YXZ')
    cloth.sample(1 - unroll, .041 * unroll, t)
    const take = hold(p, change, show, inspect, verdict)
    const heel = (side: string) => point(a.getObjectByName('heel' + side)!)
    const carry = hold(p, opportunity, collect, put, villain)
    mary.hand('left', rollerEnd(a, -1).lerp(heel('R'), unroll), carry, .68)
    george.hand('right', heel('L'), take, .58)
    const handle = hold(p, opportunity - .024, opportunity, collect, out) + hold(p, verdict, put, 50.995, 51)
    mary.hand('right', point(n.handles[0]), handle, .84)
  })
}
