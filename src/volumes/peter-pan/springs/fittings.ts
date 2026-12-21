import { Box3, Color, Euler, InstancedMesh, Matrix4, MeshStandardMaterial, Quaternion, SkinnedMesh, SphereGeometry } from 'three'
import { brass, bronze, gilt, paint } from '../../../furniture/finishes'
import { model, sequence, signs } from '../../../furniture/workshop'
import { random } from '../../../world/workshop'
import { ease, mix, point, vec, type Direction, type Performer } from '../direction'
import { handFrame, pinch } from '../lessons/articles'
import { prop } from '../props'
import { touch } from '../return/room'
import { half } from './company'
import { cord } from './linen'

const { sin, PI } = Math
const up = vec(0, 1, 0)

// A flourish of gilt rather than a caption. Trace the initial on the
// little palm, from the knuckles to the heel, in the frame of the moving
// hand. The last few drops break away and catch the light as she laughs.
export function goldenName(d: Direction, w: Performer, j: Performer) {
  const drops = new InstancedMesh(new SphereGeometry(.001, 12, 7), new MeshStandardMaterial({
    color: 0xffca59, metalness: .74, roughness: .24, emissive: 0x9f5509,
  }), 47)
  drops.name = 'Jane · the golden splash'
  drops.castShadow = drops.receiveShadow = true
  d.s.live.add(drops)
  const frame = new Matrix4()
  return (touching: number, letter: number, tickle: number) => {
    const { forward, palm, across } = handFrame(j, 'left')
    const centre = j.at('handL').addScaledVector(forward, .032).addScaledVector(palm, .013)
    const script = (u: number) => {
      const loop = PI * ease(u, .58, 1)
      return centre.clone().addScaledVector(forward, .014 - .022 * Math.min(1, u / .58) - .008 * sin(loop))
        .addScaledVector(across, .008 * Math.cos(loop))
    }
    touch(w, 'R', script(letter).addScaledVector(palm, .005 + .006 * sin(PI * 4 * tickle)),
      touching, .58, palm.clone().negate())
    drops.visible = letter > 0 && tickle < 1
    if (!drops.visible) return
    for (let i = 0; i < drops.count; i++) {
      const u = i / (drops.count - 1), wave = sin(PI * tickle)
      const height = (.03 + .054 * sin(1.47 * i) ** 2) * wave
      const at = script(u).addScaledVector(forward, .026 * sin(3 * i) * wave)
        .addScaledVector(across, .038 * Math.cos(3 * i) * wave)
      at.y += height
      const r = .01 + ease(letter, u - .034, u) * (1.045 + .357 * sin(i)) * (1 - tickle)
      drops.setMatrixAt(i, frame.makeScale(r, r * (.46 + wave), r).setPosition(at))
    }
    drops.instanceMatrix.needsUpdate = true
    drops.computeBoundingSphere()
  }
}

// One gesture travels through the last scenes: Wendy gathers her cuff,
// feels for the band beneath it, and later her daughter does the same.
export function cuff(a: Performer, amount: number, slide: number) {
  if (!amount) return
  a.hand('left', a.at('waist', .036, .104, .222), amount, .24, .1, vec(0, 1, 0))
  const seam = a.at('handL').lerp(a.at('elbowL'), .33 - .29 * slide)
  a.hand('right', seam.add(vec(0, .018, .015)), amount, .63, .31, vec(0, -1, 0))
}

// The old portrait has its own measured head, hairline and silver shafts.
// At the change let the colour go from the temples before the thicker coil
// at the nape. Leave the filament textures and LOD buffers intact; this
// particular lightening belongs only to the older woman in this visit.
export function silver(d: Direction, w: Performer, start: number, end: number) {
  const locks: { colour: Color; dry: Color; delay: number }[] = []
  const brown = new Color(0x764933)
  d.after((_, t) => {
    if (t < start) return
    if (!locks.length) w.root.traverse(part => {
      if (!(part instanceof SkinnedMesh && part.material instanceof MeshStandardMaterial)) return
      if (part.name !== 'Hair' && !(part.userData.tresses && part.name !== 'Cut silk hair ribbons')) return
      const m = part.material = part.material.clone()
      // No water in this scene: the ageing tint replaces the automatic
      // dampness tint on these private copies of the dry fibres.
      m.userData.uptake = 0
      d.s.cleanup.push(() => m.dispose())
      const delay = part.name.startsWith('Temple') ? 0 : part.name.startsWith('Coiled') ? .254 : .11
      locks.push({ colour: m.color, dry: m.color.clone(), delay })
    })
    for (const { colour, dry, delay } of locks) {
      colour.copy(brown).lerp(dry, ease(t, start + delay, end + delay))
    }
  })
}

// The pin passes through the patch before it is laid across the fold.
// The free end actually starts in the eye, not at the grip or needle tip.
export function workbasket(d: Direction) {
  const linen = prop(d.s, 'sewing'), needle = prop(d.s, 'needle')
  const thread = cord(d.s, 'Claret silk · last stitch', 57, .00058, 0x8e4552)
  const eye = needle.getObjectByName('eye')!, seam = linen.getObjectByName('stitch')!
  const flat = new Quaternion().setFromEuler(new Euler(-half, 1.428, 0, 'YXZ'))
  // When laid down, the lowest pleat on the back of the work (−Z)
  // must just touch the boards beside the little hearth rug.
  const boards = vec(3.16, -new Box3().setFromObject(linen, true).min.z, -.308)
  // Work up to the very word of the crow. After it, put the point safely
  // through the patch before lowering the hands to the lap and then floor.
  function darn(w?: Performer, pull = 0, stitches = 4, pin = 1, lap = 1, drop = 1, release = 1) {
    if (w && drop < 1) {
      linen.position.copy(w.local(.011, .914 - .157 * lap, .369 - .082 * lap))
        .lerp(boards, drop)
      linen.quaternion.setFromEuler(new Euler(-.8 - .064 * pull, w.yaw + PI, .083 - .093 * pull, 'YXZ'))
        .slerp(flat, .95 * lap + .05 * drop)
    } else {
      linen.position.copy(boards)
      linen.quaternion.copy(flat)
    }
    if (w) {
      const selvage = point(linen, -.098, .029, .002)
      const grip = w.hand('left', selvage, 1 - release, .61, .415)
      // During the reach the work remains in the hand. Once deposited it
      // stays on the floor, not on a wrist that has risen to stop the dust.
      linen.position.addScaledVector(grip.sub(selvage), 1 - ease(drop, .91, 1))
    }
    const stitch = point(seam).add(vec((stitches - 4) * .0053, 0, 0).applyQuaternion(linen.quaternion))
    const axis = vec(-.53 - .167 * pull, -.12, -.842 + .167 * pull)
      .lerp(vec(-.97, -.114, -.226), pin).normalize().applyQuaternion(linen.quaternion)
    needle.quaternion.setFromUnitVectors(up, axis)
    needle.position.copy(stitch).addScaledVector(axis, -.038 - .187 * pull)
    if (w) {
      const touch = 1 - ease(pin, .71, 1)
      const thumb = w.hand('right', needle.position, touch, .92, .83, vec(.44, .82, .26))
      needle.position.lerp(thumb, 1 - ease(pin, .49, .71))
      pinch(w, 'right', needle.position, .00072, touch)
    }
    const start = point(eye)
    const end = stitch.add(vec(.0053, .001, .002).applyQuaternion(linen.quaternion))
    const bow = vec(.04, 0, .023).applyQuaternion(linen.quaternion)
    const through = vec(0, 0, 1).applyQuaternion(needle.quaternion)
    thread((p, _, u) => {
      const loose = sin(PI * u) * (1 - pull)
      p.copy(start).lerp(end, u).addScaledVector(bow, loose)
        .addScaledVector(through, .005 * sin(u * PI * 8) * (1 - u) ** 8)
      p.y -= loose * (.071 - .067 * pin)
    })
  }
  return darn
}

// A small palmful, not a new fairy. Nothing is scattered when Wendy
// closes his wrist. The grains lie against the hand as its plane turns.
export function unusedDust(d: Direction, peter: Performer) {
  const dust = model('Unused fairy dust', m => {
    const rand = random(17133)
    for (let i = 0; i < 132; i++) {
      const k = rand() * 2 * PI, r = .017 * Math.sqrt(rand())
      const h = .0021 * rand() * (1 - (r / .017) ** 2)
      m.bead(i % 8 ? gilt : paint('filament', 0xffeaaa),
        [r * sin(k), h, r * Math.cos(k)], .0006 + .0011 * rand())
    }
  })
  d.s.live.add(dust)
  return (amount: number) => {
    dust.visible = amount > .001
    const wrist = peter.at('handL')
    const { forward, palm, across } = handFrame(peter, 'left')
    dust.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(across, palm, forward))
    dust.position.copy(wrist).addScaledVector(forward, .036).addScaledVector(palm, .014)
    dust.scale.setScalar(Math.max(.001, amount))
  }
}

/** A small belted sheath. Leave it empty while Peter has the dagger; no
 * duplicate hilt sticking out of his costume. The same point slides in and
 * out and the blade turns only once its length has cleared the throat. */
export function dagger(d: Direction, peter: Performer) {
  const knife = prop(d.s, 'dagger')
  const sheath = model('Peter · the stitched sheath', m => {
    const hide = paint('satin', 0x77422b)
    m.turn(hide, [0, 0, 0], [[.088, .016], [.056, .0163], [.054, .0198],
      [.083, .021], [.16, .019], [.23, .015], [.27, .012], [.288, .009], [.297, .003]], 32, .49, false)
    m.turn(brass, [0, 0, 0], [[.055, .018], [.055, .021], [.058, .0218],
      [.066, .0216], [.068, .021]], 32, .52, false)
    m.turn(bronze, [0, 0, 0], [[.26, .014], [.29, .01], [.298, .006], [.301, 0]], 23, .52, false)
    for (const side of signs) {
      m.tube(hide, [[.015 * side, .066, .002], [.018 * side, .103, .003],
        [.018 * side, .126, .002], [.014 * side, .228, .001], [.006 * side, .28, .002]],
      .0025, 7, 24)
      for (let i = 0; i < 19; i++) {
        const h = .077 + .0093 * i
        m.tube(gilt, sequence(6, k =>
          [side * (.0158 - .00029 * i), h + k * .0012, .0086 - .00019 * i + .0007 * sin(k * PI / 5)]),
        .00044, 5)
      }
    }
    m.bead(gilt, [0, .298, 0], .0063, 14)
  })
  d.s.live.add(sheath)
  return (sitting = 0, grip = 0, draw = 0, lift = 0) => {
    const q = peter.part('hips').getWorldQuaternion(new Quaternion())
    sheath.visible = knife.visible = peter.visible
    sheath.position.copy(peter.at('hips', -.201, .121, .042))
    sheath.quaternion.copy(q).multiply(new Quaternion()
      .setFromEuler(new Euler(mix(-2.849, -1.662, sitting), half, 0, 'XZY')))
    knife.position.copy(point(sheath, 0, -.267 * draw))
    knife.quaternion.copy(sheath.quaternion)
    if (!grip) return
    const raised = peter.local(-.35, 1.575, .278)
    const aim = new Quaternion().setFromEuler(new Euler(-.44, .64, .43))
    knife.quaternion.slerp(q.multiply(aim), lift)
    // A lateral arc clear of the boy's sleeve, never an arc at the bed.
    knife.position.lerp(raised, lift).addScaledVector(
      vec(-.173, 0, .11).applyQuaternion(peter.pivot.quaternion), sin(lift * PI))
    const held = peter.hand('right', knife.position, grip, .87)
    knife.position.lerp(held, ease(grip, .93, 1))
  }
}
