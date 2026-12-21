import { BufferAttribute, DoubleSide, DynamicDrawUsage, MeshPhysicalMaterial, PlaneGeometry } from 'three'
import { signs } from '../../../furniture/workshop'
import { mesh } from '../../../world/workshop'
import { ease, hold, mix, peak, vec, type Direction } from '../direction'
import { stock } from '../materials'
import { shirt } from './lullaby'
import { eyes, focus, pi, piece, seat, sleepers, type Nursery } from './room'
import { shadow } from './shadow'

const { sin, cos, abs } = Math

/** Not the window curtains. A second, dream image of a surface: silk
 * stretched tight across the room, curling back at the actual rip. */
function film(d: Direction) {
  const root = piece(d.s.live, 'The film that obscures the Neverland')
  const weave = stock('linen', 0xffffff, .12)
  const stuff = new MeshPhysicalMaterial({
    color: 0x68abb7, roughness: .56, transparent: true, depthWrite: false, side: DoubleSide,
    normalMap: weave.normalMap, emissive: 0x275673, sheen: .88, sheenColor: 0xa6ccde, sheenRoughness: .36,
  })
  const pearl = new MeshPhysicalMaterial({
    color: 0xb5d9be, transparent: true, depthWrite: false, side: DoubleSide,
    emissive: 0x97d5b9, metalness: .36, roughness: .4,
  })
  const tide = d.s.lightAt(0, 1.37, -2.152, 0x9bcde6, 0, 4.27)
  tide.name = 'Reflected island light'
  const drops = signs.flatMap(k => [false, true].map(fringe => {
    const g = new PlaneGeometry(1, 1, fringe ? 4 : 51, 98)
    const { position, uv } = g.attributes
    if (position instanceof BufferAttribute) position.setUsage(DynamicDrawUsage)
    const strip = mesh(root, g, fringe ? pearl : stuff, 0, 0, 0)
    strip.name = fringe ? 'Run in the silk' : 'Dream silk'
    return (open: number, gust: number, t: number) => {
      for (let i = 0; i < position.count; ++i) {
        const v = uv.getY(i), u = uv.getX(i) * (fringe ? .014 : 1)
        const y = .053 + 3.031 * v
        const split = open * (.17 + .83 * sin(pi * v) ** .66)
        const edge = .022 * sin(41 * v + k) + .013 * cos(271 * v) + .031 * sin(16 * v + t * 2.1)
        const x = mix(split * (1 + edge), 1.657, u)
        const ripple = .082 * sin(13 * x - 7 * v + t) * sin(pi * v)
        const flutter = (.071 + .067 * cos(t * 3.61 + 57 * v)) * gust * (1 - u) ** 8
        const curl = .147 * cos(49 * u) * (1 - u) ** 14 * split
        position.setXYZ(i, k * x, y + .042 * gust * sin(19 * u - t * 3), -2.827 + ripple + flutter + curl + (fringe ? .009 : 0))
      }
      position.needsUpdate = true
      g.computeVertexNormals()
      g.computeBoundingSphere()
    }
  }))
  return (open: number, gust: number, visible: number, t: number) => {
    root.visible = visible > 0
    tide.intensity = 2.75 * visible
    stuff.opacity = .67 * visible
    pearl.opacity = .91 * visible * open
    if (visible) drops.forEach(wave => wave(open, gust, t))
  }
}

export function through(d: Direction, n: Nursery) {
  d.cue(50, 'Four sleeping faces. Between Mary and the window the air begins to take the texture of her sewing.')
  const dream = d.word(50, 'had a dream', 'A sea-coloured reflection grows from inside the silk.')
  const near = d.word(50, 'come too near', 'Something small and solid presses up against the far side.')
  const boy = d.word(50, 'a strange boy', 'Two hands appear, thumbs towards the room.')
  const broken = d.word(50, 'broken through', 'Push the narrow opening apart with the forearms and pass one shoulder through.')
  const familiar = d.word(50, 'seen him before', 'She looks almost amused in her sleep. The hovering face looks down at her.')
  const mothers = d.word(50, 'some mothers also', 'Look back at the seam as the little opening starts to mend.')
  const rent = d.word(50, 'rent the film', 'Take the torn threads again, pull sharply to either side and let them fly.')
  const see = d.word(50, 'she saw Wendy', 'The boy skims aside. Three children put their heads into the break in the silk.')
  const peep = d.word(50, 'peeping through', 'John ventures a hand out; Michael fits under the other two chins.')
  d.cue(51, 'The dream dissolves, the three heads are on their pillows. Watch the fastening this time.')
  const gust = d.word(51, 'while she was dreaming', 'The edges of the real curtains lift.')
  const blew = d.word(51, 'blew open', 'The two leaves fly outwards together. A heel clears the sill.')
  const enter = d.word(51, 'a boy did', 'Come in low, twisting to avoid the drape.')
  const land = d.word(51, 'drop on the floor', 'Absorb the landing in bent knees; his slim dark companion is still attached.')
  const glow = d.word(51, 'a strange light', 'Gold crosses his shoulder under its own power.')
  const fist = d.word(51, 'your fist', 'For a moment she is no larger than the hand she passes.')
  const dart = d.word(51, 'darted about', 'A wild traverse of all three sleeping heads, back to the armchair.')
  const light = d.word(51, 'this light', 'Cross the woman’s cheek, brushing the fringe of her lashes with the light.')
  const wake = d.word(51, 'wakened', 'Her eyes open first. Catch the small light in both pupils.')
  const start = d.word(52, 'started up', 'Rise too quickly. The work slips off her knees, carrying the needle with it.')
  const cry = d.word(52, 'a cry', 'Both hands out against the apparition, back to the face.')
  const name = d.word(52, 'Peter Pan', 'Recognition changes the set of the mouth before she has taken another step.')
  const kiss = d.word(52, 'Mrs. Darling’s kiss', 'His smile comes on the same side of the mouth as hers.')
  const leaves = d.word(52, 'skeleton leaves', 'The boy turns one shoulder. Leaves flutter in the draught.')
  const first = d.word(52, 'first teeth', 'Proudly show the row of pearls. The gold light settles beside them.')
  const grown = d.word(52, 'a grown-up', 'His smile tightens; he takes her height in with a single look.')
  const teeth = d.word(52, 'gnashed', 'A sharp forward action of the chin; the jaws shut twice.')

  const mary = d.actor('mary', 2.58, -2.1)
  const peter = d.actor('peter', 0, -3.13)
  const tink = d.actor('tink', .21, -5.26)
  const { wendy, john, michael } = sleepers(d, n)
  const sewing = shirt(d, mary), veil = film(d), cloth = shadow(d.s)
  const before = (p: number) => hold(p, dream, near, peep + .008, 51)
  const opening = (p: number) => .356 * hold(p, boy, broken + .037, familiar, mothers) +
    hold(p, mothers, see, peep, 51)
  n.gas(0)
  n.door(0)
  n.nights(.83, .83, .83)
  d.s.view(.22, 3.87, .73, -1.71, 1.23)
  focus(d, 'A rent in the dream', false, p =>
    p < boy ? eyes(mary).add(vec(0, .19, 0)) : p < see ? eyes(peter) : vec(.01, 1.55, -2.7))
  focus(d, 'The boy at the window', true, p =>
    p < enter ? vec(0, 1.42, -4.5) : p > glow && p < wake ? eyes(tink).add(vec(0, .11, 0)) : eyes(peter).add(vec(0, .17, 0)))
  d.block((p, t) => {
    const rip = opening(p), dreamt = before(p), through = ease(p, blew, enter)
    const rise = ease(p, wake, cry + .058)
    const wind = hold(p, gust, enter, glow, wake)
    const stand = seat(mary, .45)
    veil(rip, peak(p, mothers, rent, see), dreamt, t)
    n.window(through)
    n.curtains(0, wind * (.68 + .26 * cos(t * 3.8)))
    n.fire(.63 - .26 * wind)
    mary.route(p, [50, 2.58, -2.1, -.55, stand], [wake, 2.58, -2.1, -.55, stand],
      [start, 2.33, -1.62, -.67, .03], [cry + .058, 1.94, -1.01, -1.57], [name, 1.58, -.91, -1.88],
      [first, 1.32, -1.03, -2.01], [teeth + .05, 1.54, -.93, -1.96])
    mary.pose('sit', 1 - rise)
    mary.pose('brace', peak(p, start, cry + .065, name))
    mary.mood.lids = 1 - ease(p, light, wake + .03)
    mary.mood.bend = .074 * (1 - rise) + .17 * peak(p, wake, start, cry + .05)
    mary.mood.nod = .48 * (1 - rise) - .11 * peak(p, start, cry, name)
    mary.mood.tilt = .28 * (1 - rise) + .13 * peak(p, name, kiss, leaves)
    mary.mood.smile = .17 + .27 * peak(p, broken, familiar, rent) + .24 * peak(p, name, kiss, first)
    mary.mood.jaw = .73 * peak(p, start, cry, name) + .42 * ease(p, teeth, 53)
    mary.mood.brow = .43 * rise
    mary.watch(p < start ? tink : peter, ease(p, light, wake))
    const emerge = ease(p, broken, familiar), returnToFilm = ease(p, familiar + .08, mothers)
    peter.visible = (p >= near && p < 51) || p >= blew
    if (p < 51) {
      const cross = emerge - returnToFilm
      const side = ease(p, rent, see)
      peter.place(-1.29 * side + .24 * cross, -3.041 + 1.11 * cross + .42 * side,
        1.3 * cross + 2.14 * side, .22 + .41 * cross + .13 * sin(1.29 * t), .27 * cross, .22 * side)
      peter.fly(.41 + .51 * cross, .19)
      peter.watch(cross > .21 ? mary : vec(.18, 1.43, -2.68))
      const peering = hold(p, rent, see, peep + .008, 51)
      if (p >= rent && p < 51) {
        for (const [i, child] of [wendy, michael, john].entries()) {
          const k = i - 1, forward = ease(p, see - .045 + i * .016, peep)
          child.rest(0)
          child.place(k * (.54 - .095 * forward), -3.26 + .494 * forward, -.32 * k, .22 * abs(k) * peering)
          child.mood.lids = 1 - peering
          child.mood.bend = .32 * forward
          child.mood.tilt = -.23 * k
          child.watch(mary)
        }
      }
    } else {
      const drop = ease(p, enter, land)
      const weight = peak(p, enter, land + .008, glow)
      peter.route(p, [51, -.13, -5.54, .05, .984], [blew, -.13, -5.54, .05, .984],
        [enter, -.079, -4.14, .13, .908, .39, -.212], [land, .053, -1.78, 1.11],
        [cry, .053, -1.78, 1.11], [name, .18, -1.52, 1.13], [kiss, .32, -1.42, 1.22],
        [leaves, .26, -1.43, .82], [first, .17, -1.57, 1.13], [teeth, .18, -1.51, 1.16])
      peter.fly(1 - drop, .18)
      peter.pose('crouch', .66 * weight)
      peter.watch(p > glow && p < light ? tink : mary)
      const snap = peak(p, grown, teeth, teeth + .013) + peak(p, teeth + .014, teeth + .03, teeth + .044)
      peter.mood.smile = .34 + .44 * hold(p, name, kiss, first, grown)
      peter.mood.jaw = .21 * hold(p, leaves, first, grown, teeth) + .62 * snap
      peter.mood.brow = -.46 * ease(p, grown, teeth)
      peter.mood.bend = .18 * snap
      peter.mood.wind = .44 * wind + .28 * peak(p, kiss, leaves, first)
    }
    tink.visible = p >= enter
    tink.route(p, [enter, .164, -4.75, .16, 1.71], [land, .419, -2.13, -.26, 1.65],
      [glow, -.534, -1.58, -1.2, 1.46], [fist, .15, -1.259, .23, .85],
      [dart, -3.47, -1.11, -1, 1.18], [dart + .049, -3.35, .75, .56, 1.016],
      [dart + .174, 3.52, 2.07, 1.44, 1.291], [light, 2.137, -1.66, -2.85, 1.24],
      [wake, 2.359, -1.801, -2.23, 1.139], [cry, .73, -1.224, -.38, 2.16],
      [name, -.25, -1.16, .47, 1.47], [first, .433, -1.526, -.96, 1.046],
      [teeth, -.43, -1.88, -1.49, 1.69])
    tink.fly(1, .57)
    tink.mood.glow = 1.29 + .64 * peak(p, light, wake, cry)
    tink.watch(p >= glow && p < cry ? mary : peter)
  })
  d.contact((p, t) => {
    sewing(1, 0, 0, ease(p, wake, start + .037))
    const press = hold(p, near, boy, broken, broken + .037) + hold(p, mothers - .034, mothers, rent, rent + .057)
    for (const k of signs) {
      peter.hand(k > 0 ? 'left' : 'right', vec(k * (.011 + .953 * opening(p)), 1.291 + .041 * k, -2.827), press, .54)
    }
    john.hand('right', vec(.34, 1.19, -2.46), peak(p, see, peep, 51), .44, .034)
    mary.hand('right', mary.at('lips', -.03, -.027, .036), peak(p, start, cry + .056, name), .22)
    cloth.root.visible = p >= land - .006
    if (cloth.root.visible) {
      const soles = peter.at('footR').lerp(peter.at('footL'), .5)
      cloth.root.position.set(soles.x, .009, soles.z)
      cloth.root.rotation.y = pi - .28 + .14 * peak(p, first, grown, teeth)
      cloth.sample(0, .031, t)
    }
  })
}
