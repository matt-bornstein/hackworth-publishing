import { Quaternion, type Vector3 } from 'three'
import { ease, hold, mix, peak, point, turn, vec, type Direction } from '../direction'
import { prop } from '../props'
import { knife, pin } from './gear'
import { johnny, search } from './pirates'
import { clasp, east } from './steps'

const { sin, cos } = Math

export function pistol(d: Direction) {
  const advance = d.cue(d.start, 'The foremost pirates gain the clearing just as Nibs breaks cover on the east.')
  const notice = d.word(30, 'quick eye', 'Starkey sees movement between two leaves. The others have missed it.')
  const scout = d.word(30, 'disappearing', 'Nibs runs flat out. Thumb back the hammer while keeping the muzzle down.')
  const flash = d.word(30, 'pistol flashed', 'Let the steel catch the light as it clears the coat. No report.')
  const iron = d.word(30, 'iron claw', 'Hook gains the half-step and brings the iron over Starkey’s shoulder.')
  const arrest = d.word(30, 'gripped his shoulder', 'The point catches the shoulder seam; the barrel stops climbing.')
  const letGo = d.word(31, 'let go', 'Starkey’s free arm comes up to ward it off; his firing arm cannot come back.')
  const writhe = d.word(31, 'writhing', 'Raise the trapped shoulder and turn from under it, in vain.')
  const voice = d.word(32, 'voice of Hook', 'No shout. He waits until Starkey can bring himself to look back.')
  const lower = d.word(32, 'Put back', 'The first word lowers the pistol; the finger leaves the guard.')
  const butt = d.word(32, 'pistol first', 'Follow the hand down with the iron; tap the butt into the sash before letting go.')
  const free = d.word(32, 'threateningly', 'Only now take the pressure off. Starkey tries the shoulder with his other hand.')
  const hate = d.word(33, 'boys you hate', 'He points along the empty lane and waits for thanks.')
  const dead = d.word(33, 'shot him dead', 'The usher rehearses a shot with one finger; the weapon stays put.')
  const sound = d.word(34, 'the sound', 'Hook cuts straight across him, indicating the alarm a shot would have given.')
  const lily = d.word(34, 'Tiger Lily', 'A ripple of men looking up towards higher ground.')
  const scalp = d.word(34, 'lose your scalp', 'Starkey lowers his hat against the thought, then makes himself scarce.')
  const ask = d.word(35, 'Shall I after him', 'Smee comes eagerly round the near side, ready to go after Nibs.')
  const tickle = d.word(35, 'tickle him', 'Take the guard of Johnny in the right hand, cross the toes in readiness.')
  const cutlass = d.word(35, 'his cutlass', 'The cutlass comes out in a wide arc clear of the others.')
  const twist = d.word(35, 'wiggled it', 'Show the trick in the open air, turning the blade twice about its long axis.')
  const fond = d.word(35, 'lovable traits', 'Sheathe Johnny without inspecting the edge. Reach for a clean cloth.')
  const glass = d.word(35, 'spectacles', 'Take his real spectacles by the hinge; rub the right lens, then the left.')
  const wipe = d.word(35, 'wiped', 'Give the bridge one last pass and settle the wires back on his ears.')
  const quiet = d.word(36, 'silent fellow', 'The plain appeal: a finger at the mouth and a glance at the sword.')
  const refuse = d.word(37, 'Not now', 'One small shake of the captain’s head checks the bo’sun’s advance.')
  const count = d.word(37, 'all the seven', 'Hook counts the absent captain in, tapping his free fingers with the crook.')
  const order = d.word(37, 'Scatter', 'Open the line into two swift searches; the bo’sun alone stays put.')

  const hook = d.actor('hook', -1.24, .26, east)
  const smee = d.actor('smee', -2, 1.23, east)
  const nibs = d.actor('nibs', 6.27, 2.36, east)
  const starkey = search(d, hook)
  const blade = knife(d, nibs), sword = johnny(d, smee)
  const pistol = prop(d.s, 'pistol'), cloth = prop(d.s, 'handkerchief')
  let rest: Vector3
  d.follow(starkey, smee)
  d.s.view(.14, 4.47, 0, .37, 1.33)
  const struggle = (p: number) => hold(p, arrest, letGo, writhe, voice)
  const aim = (p: number) => hold(p, scout, flash, lower, butt)
  const pressure = (p: number) => hold(p, iron, arrest, butt, free)
  const tapping = (p: number) => hold(p, lower, butt, butt + .044, free)
  const rub = (p: number) => hold(p, fond, glass, wipe, 36)
  const show = (p: number) => hold(p, tickle, cutlass, twist + .051, fond)
  d.block((p, t) => {
    const pulse = struggle(p) * sin(t * 7.9)
    nibs.route(p, [advance, 6.27, 2.36, east], [notice, 6.62, 2.75, east],
      [scout, 8.75, 2.74, east], [iron, 10.43, 2.91, east])
    nibs.visible = p < iron
    nibs.mood.bend = .24
    nibs.mood.brow = .54
    hook.route(p, [advance, -1.35, .23, east], [notice, -.95, .23, east],
      [flash, -.56, .23, east], [iron, -.36, .25, east], [arrest, -.34, .25, east],
      [lower, -.34, .25, east], [butt, -.224, .44, 1.21], [free, -.25, .38, 1.13],
      [scalp, -.22, .14, 1.14], [tickle, .31, .09, -.73], [quiet, .46, -.08, -.91],
      [order, .46, -.08, -.91], [38, .49, -.17, -.98])
    hook.mood.twist = -.15 * pressure(p) - .19 * peak(p, dead, lily, scalp)
    hook.mood.bend = .082 * pressure(p) + .18 * tapping(p)
    hook.mood.flush = .52 * pressure(p)
    hook.mood.brow = -.59 * hold(p, flash, arrest, free, hate) - .46 * peak(p, quiet, refuse, count)
    hook.mood.shake = peak(p, quiet, refuse, count) * .24 * sin(t * 4.26)
    hook.mood.nod = -.13 * peak(p, sound, lily, scalp)
    hook.watch(starkey, 1 - ease(p, scalp, ask))
    hook.watch(smee, hold(p, scalp, ask, count, order))
    if (p < order) {
      const turnBack = ease(p, writhe, butt)
      const move = d.u(p, free, ask)
      const x = mix(starkey.x, 1.57, move), z = mix(starkey.z, 1.48, move)
      starkey.place(x, z, turn(east, -1.93, turnBack) + .19 * pulse)
      if (move) starkey.stride(move * 1.56, hold(move, 0, .21, .89, 1))
      starkey.mood.lean = -.166 * pulse
      starkey.mood.bend = .089 * pulse - .082 * pressure(p)
      starkey.mood.nod = .31 * peak(p, lily, scalp, ask)
      starkey.mood.grief = .62 * struggle(p)
      starkey.mood.brow = .72 * pressure(p)
      starkey.mood.jaw = .38 * pressure(p)
      starkey.watch(nibs, 1 - ease(p, flash, iron))
      starkey.watch(hook, turnBack)
    }
    smee.route(p, [advance, -2.33, 1.01, east], [scout, -1.45, .97, 1.89],
      [lily, -1.45, .97, 1.89], [ask, -.91, 1.12, 1.94], [cutlass, -.54, 1.16, 1.76],
      [glass, -.64, 1.13, 1.93], [quiet, -.51, .87, 2.12], [order, -.51, .87, 2.12], [38, -.59, .51, 2.04])
    smee.mood.smile = .42 * peak(p, ask, tickle, twist) + .21 * peak(p, wipe, quiet, refuse)
    smee.mood.tilt = .24 * peak(p, free, scalp, tickle) - .18 * rub(p)
    smee.mood.nod = .21 * rub(p)
    smee.mood.bend = .19 * peak(p, scalp, ask, twist)
    smee.mood.lids = .28 * rub(p)
    smee.watch(hook, 1 - rub(p))
    smee.watch(vec(.13, 1.21, 1.33), rub(p))
  })
  d.contact((p, t) => {
    blade()
    const raised = aim(p), trapped = pressure(p)
    pin(pistol, starkey, 'hips', [-.221, .092, .107], 1.45)
    const target = pistol.position.clone().lerp(starkey.local(-.192, 1.39, .536), raised)
    const take = hold(p, notice, scout, butt, free)
    const hand = starkey.hand('right', target, take, .85, .25 + .314 * raised)
    if (take) {
      const focus = Math.atan2(nibs.x - hand.x, nibs.z - hand.z)
      pistol.quaternion.slerp(new Quaternion().setFromAxisAngle(vec(0, 1, 0), focus), raised)
      pistol.position.lerp(hand, take)
    }
    pistol.getObjectByName('hammer')!.rotation.x = -.54 * hold(p, notice, scout, lower, butt)
    pistol.getObjectByName('trigger')!.rotation.x = -.032 * raised
    if (trapped) {
      const seam = starkey.at('armR').add(vec(-.041, .043, .012))
      const stop = point(pistol, -.013, .056, -.025)
      clasp(hook, seam.lerp(stop, tapping(p)), trapped)
      starkey.hand('left', hook.at('Iron right hand'), struggle(p), .26)
    }
    if (p >= free) {
      starkey.hand('left', starkey.at('armR'), peak(p, free, hate, dead), .26)
      starkey.hand('left', starkey.local(.33, 1.47, -.21), peak(p, hate, dead, sound), .71, .04)
      starkey.hand('right', starkey.at('head', -.128, .093, .08), peak(p, lily, scalp, ask), .39)
    }
    hook.hand('left', hook.local(.32, 1.47, .41), peak(p, dead, sound, scalp), .28, .01)
    const one = peak(p, refuse, count, order)
    if (one) {
      hook.hand('left', hook.local(.108, 1.29, .34), one, .16)
      clasp(hook, hook.grip('left'), one)
    }
    hook.hand('right', hook.local(-.69, 1.49, .27), peak(p, count, order, 38))
    const bladeOut = show(p)
    sword(bladeOut, .76 * sin(4 * Math.PI * d.u(p, cutlass, twist + .051)))
    const lenses = smee.part('Smee spectacles')
    rest ??= lenses.position.clone()
    const off = rub(p), polishing = hold(p, glass - .037, glass, wipe, wipe + .03)
    lenses.position.copy(rest).lerp(lenses.parent!.worldToLocal(smee.local(.025, 1.234, .34)), off)
    lenses.rotation.set(.56 * off, .08 * off, -.019 + off * .081 * sin(5 * t))
    const hinge = point(lenses, .062, .006, -.006)
    smee.hand('left', hinge, off, .46)
    const lens = point(lenses, .032 * sin(7 * t), .026 + .008 * cos(7 * t), .009)
    const grip = smee.hand('right', lens, off, .69)
    cloth.visible = off > .014
    cloth.position.copy(grip)
    lenses.getWorldQuaternion(cloth.quaternion)
    cloth.rotateX(.164)
    cloth.rotateZ(-.15 + polishing * .18 * cos(7 * t))
    smee.hand('left', smee.at('lips', 0, -.041, .033), peak(p, 36, quiet, refuse), .83, .032)
  })
}
