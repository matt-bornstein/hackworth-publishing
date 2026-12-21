import { ease, hold, mix, peak, turn, vec, type Direction } from '../direction'
import { castOff, glade } from './arrow'
import { east, fallen, path, raiseArm, type Place, type Wood } from './people'

export const council:Place[] = [
  [-1.45, -.83, 1.14], [-1.57, .05, 1.45], [1.31, -.12, -1.38],
  [-1.1, .67, 2.36], [.38, -1.44, -.41], [1.11, -1.05, -.87],
]
export const captain:Place = [-.33, -.74, -.48]

export function sentence(d:Direction, set:Wood) {
  const { boys, wendy, peter, curly, shaft } = glade(d)
  const [x, y, z] = set.perch
  const tink = d.actor('tink', x, z, east, 'idle', y)
  shaft.position.copy(castOff)
  shaft.rotation.z = east
  d.s.view(-.68, 3.47, -.57, -.36, .84)
  d.guide(peter)
  d.guide(peter, 'The sentence', true, 1.22)
  d.cue(45, 'Let Slightly talk. Peter has ears only for a sign of breath.')
  const beg = d.word(45, 'begging', 'Come down to the level of her ear, one hand cupped to whisper.')
  const sea = d.word(45, 'mermaids', 'A little flash of fins: fingers ripple, first one hand then the other.')
  const faint = d.word(45, 'faint', 'He waits with his head on one side. No answer from Wendy.')
  const wail = d.word(45, 'wailing', 'An answer from the wrong direction. A drop of honey light appears on the bough.')
  const listen = d.word(46, 'Listen', 'Curly is the first to find the source, high over his left shoulder.')
  const crying = d.word(46, 'crying', 'Tink wipes her eyes, furious at the sight of the living girl.')
  const tell = d.word(47, 'tell Peter', 'The twins point from the empty bows to Tink; Tootles bows his head.')
  const stern = d.word(47, 'stern', 'Peter rises. The mouth loses its last trace of a smile.')
  const address = d.word(48, 'Tinker Bell', 'Call her down; the others fall back before that look.')
  const friend = d.word(48, 'no more', 'Press one palm to his heart; close his fingers as if taking back the friendship.')
  const go = d.word(48, 'Begone', 'Flick the fingers out to the wood. She comes the other way.')
  const fly = d.word(49, 'flew', 'Tink cuts low across the boys’ heads.')
  const shoulder = d.word(49, 'shoulder', 'Set both tiny feet just outside his collar, wings folded.')
  const plead = d.word(49, 'pleaded', 'Brace one hand at his neck, lift the other to his ear.')
  const brush = d.word(49, 'brushed', 'Peter brings the far hand across, brushing her from his sleeve.')
  const free = d.word(49, 'off', 'The little light reels clear. He follows with his eyes but not his feet.')
  const again = d.word(49, 'again', 'The white sleeve lifts again, in the same arc that spared Tootles.')
  const relent = d.word(49, 'relent', 'Stop pointing. Follow the sleeve back to the upturned face.')
  const week = d.word(49, 'week', 'Relent by exactly that much; one finger and a curt nod.')
  const gratitude = d.word(50, 'grateful', 'Tink hovers indecisively, hands clasped behind her.')
  const pinch = d.word(50, 'pinch', 'A pinching movement in the empty air; she thinks better of it.')
  const enough = d.word(50, 'understood', 'His lifted eyebrow is enough. Send the light into hiding again.')

  const perch = vec(x, y, z), departure = vec(-1.12, 1.54, .47)
  const on = (p:number) => hold(p, fly, shoulder, brush, free)
  d.block((p, t) => {
    const starts:Place[] = [[-1.34, -.67, east], [-1.35, .22, 1.66], [.17, -.44, -.86],
      [-1.27, .88, 2.42], [.34, -1.49, -.65], [.98, -.99, -.88]]
    boys.forEach((a, i) => {
      const back = i === 2 ? beg : stern + .018 * i
      a.route(p, [back, ...starts[i]], [i === 2 ? faint : friend, ...council[i]])
      a.watch(wendy)
      a.watch(tink, hold(p, wail, crying, address, friend) + hold(p, fly, shoulder, free, again))
      a.watch(peter, hold(p, tell, stern, fly, shoulder) + ease(p, again, relent))
      a.mood.smile = .36 * (1 - ease(p, faint, wail))
      a.mood.nod = (i ? .06 : .45) * hold(p, tell, stern, friend, go)
      a.mood.bend = -.17 * peak(p, stern, address, friend)
      if (i === 2) a.pose('kneel', 1 - ease(p, beg, sea))
    })
    curly.mood.twist = -.76 * hold(p, wail, listen, crying, tell)
    const sit = 1 - ease(p, tell, stern)
    const heed = hold(p, again, relent, week, gratitude)
    peter.route(p, [wail, -.23, -.49, -.18], [tell, -.28, -.52, -1.02],
      [stern, -.33, -.74, -.86], [friend, -.33, -.74, -1.32],
      [free, -.33, -.74, -1.32], [relent, ...captain])
    peter.pose('kneel', sit)
    peter.watch(fallen)
    peter.watch(tink, hold(p, wail, crying, free, relent) + peak(p, week, pinch, enough))
    peter.mood.bend = .24 * sit + .56 * hold(p, beg, sea, faint, wail) + .14 * heed
    peter.mood.brow = -.78 * hold(p, tell, stern, again, relent) - .49 * peak(p, gratitude, pinch, enough)
    peter.mood.nod = -.27 * on(p) + .22 * peak(p, relent, week, gratitude)
    peter.mood.tilt = .41 * peak(p, sea, faint, wail) - .14 * on(p)
    peter.mood.smile = .42 * (1 - ease(p, wail, stern))
    peter.mood.grief = .42 * peak(p, sea, faint, wail)

    // Nominal landing for eye-lines. Resolve to *this frame's* shoulder
    // after Peter's pose; the whole flight, including the fall, is seekable.
    const travel = path(p, [wail, perch], [crying, vec(-2.51, 2.26, 1.24)], [go, vec(-2.28, 1.97, .6)],
      [fly, vec(-1.42, 1.73, -.16)], [shoulder, vec(-.28, 1.02, -.62)],
      [brush, vec(-.28, 1.02, -.62)], [free, departure], [again, vec(-1.25, .85, .69)],
      [relent, vec(-1.63, 1.29, .98)], [gratitude, vec(-.89, .87, .52)],
      [pinch, vec(-.42, .54, .46)], [enough, vec(-1.54, 1.85, .78)], [50.96, perch])
    const hover = hold(p, wail, crying, go, fly) + hold(p, again, week, gratitude, pinch)
    const tumble = peak(p, brush, free, again)
    tink.place(travel.x, travel.z, turn(2.15, 2.92, on(p)), travel.y + hover * .04 * Math.sin(t * 4.2),
      .32 * peak(p, go, fly, shoulder), .96 * tumble)
    tink.visible = p >= wail && p < 50.96
    tink.fly((1 - on(p)) * hold(p, wail, listen, enough, 50.96), .46)
    tink.pose('kneel', on(p))
    tink.watch(peter)
    tink.watch(wendy, hold(p, week, gratitude, pinch, enough))
    tink.pose('weep', hold(p, wail, listen, tell, stern))
    tink.mood.grief = .93 * hold(p, wail, listen, brush, free)
    tink.mood.brow = -.74 * ease(p, week, pinch)
    tink.mood.tears = hold(p, wail, crying, plead, free)
    tink.mood.glow = hold(p, wail, listen, enough, 50.96) * (1 + .59 * tumble)
  })
  d.contact((p, t) => {
    raiseArm(wendy, hold(p, again - .06, relent, week, gratitude))
    curly.hand('right', vec(-1.83, 1.38, .87), hold(p, wail, listen, crying, tell), .84, .04)
    for (let i = 4; i <= 5; i++) {
      const a = boys[i]
      a.hand('right', a.local(-.29, mix(.89, 1.69, ease(p, tell, stern)), .49),
        hold(p, crying, tell, stern, address), .89, .12)
    }
    const fins = hold(p, beg, sea, sea + .07, faint)
    peter.hand('left', peter.at('lips', .048, 0, .055), peak(p, 45, beg, sea), .15)
    for (const [side, sign] of [['right', -1], ['left', 1]] as const) {
      peter.hand(side, peter.local(sign * .12, .61 + .08 * Math.sin(t * 5 + sign), .53), fins, .12)
    }
    peter.hand('right', peter.at('chest', 0, .07, .15), peak(p, address, friend, go), .84)
    peter.hand('right', peter.local(-.49, 1.56, .4), peak(p, friend, go, fly), .57, .02)

    const shoulder = peter.at('armL', -.054, .058, -.067)
    tink.pivot.position.lerp(shoulder, on(p))
    const ask = hold(p, fly, plead, brush, free)
    tink.hand('right', peter.at('neck', .067, .024, 0), ask, .3)
    tink.hand('left', peter.at('head', .103, -.009, .013), ask, .26)
    const sweep = hold(p, plead, brush, free, again)
    peter.hand('right', shoulder.clone().add(vec(-.055, .059, .013 + .22 * ease(p, brush, free))), sweep, .14)
    peter.hand('right', peter.local(-.14, 1.5, .36), peak(p, relent, week, gratitude), .91, .02)
    const nip = peak(p, gratitude, pinch, enough)
    tink.hand('right', tink.local(-.026, 1.19, .61), nip, .92, .81)
  })
}
