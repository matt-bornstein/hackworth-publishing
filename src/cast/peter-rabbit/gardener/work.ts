import { Matrix4, Quaternion, type Group } from 'three'
import type { Actor } from '../../index'
import { clamp, ease, hold, mix, peak } from '../../interpolation'
import { vec } from '../../pose'
import type { Stage } from '../../../world/stage'
import type { GardenPose } from '../gardener'
import { BodyWork, scale, up, type Foot } from './motion'
import { tipDibber, type Implements } from './tools'

const { cos, sin, PI, max } = Math
const tau = 2 * PI
const thumb = vec(-.751, .639, -.17).normalize()
const shaft = (x: number, y: number, z: number) =>
  new Quaternion().setFromUnitVectors(up, vec(x, y, z).normalize())

/** All placements below are measured in the fitted skeleton's metres.
 * The pivot's ×1.8 is applied once, by the stage, never at a wrist. */
export class GardenWork extends BodyWork {
  private readonly tools: Implements

  constructor(s: Stage, root: Group, a: Actor, tools: Implements, sole: Group) {
    super(s, root, a)
    this.tools = tools
    this.rig.bones.footR.add(sole)
    sole.position.set(0, -.071, .131)
  }

  sample(p: GardenPose) {
    for (const tool of Object.values(this.tools)) {
      tool.visible = false
      tool.position.set(0, 0, 0)
      tool.quaternion.identity()
    }
    const stroke = clamp(p.stroke ?? 0)
    switch (p.action) {
      case 'plant': case 'rake': return this.chase(p, stroke)
      case 'sieve': return this.catch(p, stroke)
      case 'search': case 'stamp': case 'idle': return this.shed(p, stroke)
      case 'hoe': return this.scrape(p, stroke)
      case 'hang': return this.hang(p, stroke)
    }
  }

  // 11–14. On both knees, one palm on the earth, bob the dibber;
  // abandon it in the soil, catch the rake by its shaft, then spring up
  // off the advancing foot. At full rise the chase starts at stroke zero.
  private chase(p: GardenPose, t: number) {
    const { dibber, rake } = this.tools, planting = p.action === 'plant'
    const rise = planting ? clamp(p.rise ?? 0) : 1
    const stand = ease(rise, .31, 1), snatch = ease(rise, .1, .31)
    const down = planting ? max(hold(t, .037, .47, .59, .979), ease(rise, 0, .1)) : 1
    const strain = planting ? (1 - stand) * down : 0
    const stride = cos(tau * (p.steps ?? 0)) * clamp(p.walk ?? 0)
    const swing = planting ? 0 : sin(tau * t), shout = clamp(p.speak ?? 0)
    const step = (side: number): Foot => {
      const u = side > 0 ? ease(rise, .3, .73) : ease(rise, .59, 1)
      const arc = sin(PI * u)
      return [.148 + .047 * arc, mix(-.219, side * .036, u) + .141 * arc,
        .052 * arc, 1.43 * (1 - u), side * (.075 + .052 * u)]
    }
    this.pose({ ...p, walk: stand * (p.walk ?? 0) }, {
      height: mix(.437, .874, stand),
      bend: mix(1.28, .328 + .054 * stride - .043 * swing, stand) + .07 * strain,
      pitch: mix(.81 + .211 * down, .312 - .141 * shout, ease(rise, .11, .88)),
      forward: .047 * (1 - stand), side: .031 * sin(PI * stand),
      twist: mix(-.061, .147 + .074 * swing, stand), lean: -.064 * stand,
      kneel: 1 - stand, left: step(1), right: step(-1), run: true,
    })
    const left = this.shoulder('left').add(vec(.081, -.253 - .074 * stride, .264 - .102 * stride))
    const palm = vec(.169, .00965 + this.ground(.169, .64), .64)
    this.reach('left', palm.lerp(left, stand), mix(.015, .916, stand),
      vec(mix(-.16, -1, stand), stand - 1, -.08), vec(-.18 * stand, -.024 + .57 * stand, 1))
    // Oppose the thumb just enough to lie on the same plane as the
    // splayed middle and ring fingers, easing into the fist as he runs.
    this.rig.bones.f11L.rotateOnAxis(thumb, .121 * (1 - stand))

    if (planting) {
      dibber.visible = true
      const x = -.33 / scale, z = 1.4 / scale
      dibber.position.set(x, this.ground(x, z) + .107 * (1 - down), z - .053 * (1 - down))
      tipDibber(dibber, down)
      if (snatch < 1) this.hold('right', dibber.right, -.32)
    }
    rake.visible = true
    const raised = this.shoulder('right').add(vec(-.327 - .058 * swing, .308 + .076 * swing,
      .352 - .085 * swing))
    const low = vec(-.395, this.ground(-.395, .47) + .063, .47)
    rake.position.copy(low).lerp(raised, stand)
    rake.position.x -= .145 * sin(stand * PI)
    rake.position.y += .209 * sin(stand * PI)
    rake.quaternion.copy(shaft(-.068, .071, 1)).slerp(shaft(.49 - .046 * swing,
      .785 + .09 * swing, .642 - .103 * swing), stand)
    this.hold('right', rake.right, -.11 - .51 * stand, snatch)
    if (snatch > 0 && snatch < 1) {
      const open = new Quaternion(), release = .91 * sin(PI * snatch)
      for (let digit = 1; digit <= 5; digit++) for (let j = 1; j <= 3; j++) {
        this.rig.bones[`f${digit}${j}R`].quaternion.slerp(open, release)
      }
    }
    this.face(-.11 - .081 * shout, mix(.52, -.31 - .17 * shout, stand),
      peak(rise, .233, .268, .311), shout, .71 * stride + .23 * swing)
  }

  // 17. The sieve rolls level just before it comes down. Carry both
  // hands on the same rim; Peter's escape is under its front edge.
  private catch(p: GardenPose, t: number) {
    const { sieve } = this.tools
    const dip = ease(t, .175, .82), cock = peak(t, 0, .192, .45)
    // Push it past the forward knee before drawing it back over the net.
    const z = mix(.743, 1.4 / scale, dip) + .106 * hold(dip, .37, .692, .824, .988)
    this.pose({ ...p, walk: (p.walk ?? 0) * (1 - ease(t, .095, .468)) }, {
      height: mix(.835, .431, dip), bend: mix(.43 - .093 * cock, 1.356, dip),
      forward: .098 * dip, pitch: .54 + .55 * dip, kneel: dip,
      left: [.217, .046 + .086 * dip, 0, 0, .22], right: [.217, -.034 - .18 * dip, 0, 1.31 * dip, -.17],
    })
    sieve.visible = true
    sieve.position.set(0, mix(1.01 + .147 * cock, this.ground(0, z) + .035 / scale, dip), z)
    sieve.rotation.set((1 - dip) * (-.388 - .16 * cock), 0, .152 * (1 - dip))
    this.hold('right', sieve.right, -.14)
    this.hold('left', sieve.left!, .14)
    this.face(-.071, -.24 + .79 * ease(t, .761, 1), peak(t, .72, .755, .792))
  }

  // 19–21. Set down each crock before the sneeze; the stamp opens
  // from a weight transfer to the left, showing the hobnails first.
  private shed(p: GardenPose, t: number) {
    const walk = clamp(p.walk ?? 0), search = p.action === 'search', stamp = p.action === 'stamp'
    const bend = search ? 1 - ease(max(walk, p.rise ?? 0), 0, 1) : 0
    const turn = search ? bend * sin(PI * t) : 0
    const lunge = stamp ? hold(t, .083, .568, .753, 1) : 0
    const kick = stamp ? peak(t, .071, .421, .72) : 0
    const lift = .281 * kick + (stamp ? .113 * peak(t, .761, .861, 1) : 0)
    const weight = stamp ? hold(t, 0, .201, .83, 1) : 0
    const right: Foot = [mix(.148, .26 / scale, lunge), mix(-.036, 1.31 / scale - .131, lunge),
      lift, -.822 * kick, -.127 * (1 - lunge)]
    right[1] -= .18 * bend
    right[3] += 1.365 * bend
    this.pose(p, {
      height: .87 - .388 * bend - .155 * lunge + .027 * kick,
      bend: .157 + .94 * bend - .084 * turn + .212 * lunge + .074 * walk,
      pitch: .374 + .591 * bend - .094 * turn + .41 * lunge,
      twist: -.09 * turn + .136 * weight, side: .063 * weight,
      lean: -.102 * weight, forward: .051 * bend + .189 * lunge,
      kneel: bend, right, left: [.148 + .024 * bend, .036 + .238 * bend, 0, 0, .127],
    })
    for (const side of ['right', 'left'] as const) {
      const k = side === 'right' ? -1 : 1
      const backswing = k * walk * cos(tau * (p.steps ?? 0))
      const arm = this.shoulder(side).add(vec(k * (.08 + .233 * weight), -.613 + .2 * weight + .057 * walk,
        .096 - .241 * backswing + .197 * weight * k))
      const pot = vec(k * .4 / scale, .52 / scale + .193 * turn, 1.24 / scale - .088 * turn)
      arm.lerp(pot, bend)
      const grip = p[side]
      if (grip) arm.lerp(this.root.worldToLocal(grip.clone()), clamp(p.reach ?? 1) * (search ? bend : 1))
      this.reach(side, arm, .179 + .32 * bend - .117 * weight, vec(-k, -.29, -.017))
    }
    this.face(-.036 - .172 * weight, .141 * bend - .29 * weight, stamp ? peak(t, .713, .746, .779) : 0,
      0, -.77 * kick + .36 * walk * sin(tau * (p.steps ?? 0)))
  }

  // 27. Work from the cutting edge, not from either fist. Keep it on the
  // ground for the whole draw, then lift clear for the silent return.
  private scrape(p: GardenPose, t: number) {
    const { hoe } = this.tools
    const draw = hold(t, .24, .72, .772, 1)
    const clear = 1 - hold(t, 0, .24, .72, .923)
    const z = mix(1.95, 1.2, draw) / scale
    this.pose(p, {
      height: .828 - .046 * (1 - draw), bend: .782 - .32 * draw - .113 * clear,
      twist: .16 - .28 * draw, pitch: 1.039 - .121 * draw, forward: .043 * (1 - draw),
      left: [.184, .17, 0, 0, .23], right: [.171, -.146, 0, 0, -.18],
    })
    hoe.visible = true
    hoe.position.set(0, this.ground(0, z) + .184 * clear, z)
    // Roll about the shaft so the full sharpened edge stays horizontal,
    // even as the head passes across the gardener's extended arm.
    const y = vec(-.189, .879, -.443 + .238 * draw).normalize()
    const x = y.clone().cross(up).normalize()
    hoe.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(x, y, x.clone().cross(y)))
    this.hold('right', hoe.right, -.463)
    this.hold('left', hoe.left!, -1.12)
    this.face(-.036, -.176 + .138 * clear)
  }

  // 30. Raise the jacket from below the crosspiece. Either grip can
  // subsequently be directed to a sleeve, a fastening or a dangling shoe.
  private hang(p: GardenPose, t: number) {
    const lift = ease(t, .047, .75), weight = clamp(p.reach ?? 1)
    this.pose(p, {
      height: mix(.87, .861 + .018 * lift, weight), bend: mix(.157, .363 - .131 * lift, weight),
      pitch: mix(.374, .63 - .464 * lift, weight),
    })
    const bar = this.root.getWorldQuaternion(new Quaternion())
    if (p.left && p.right) {
      const across = p.left.clone().sub(p.right).normalize()
      bar.premultiply(new Quaternion().setFromUnitVectors(vec(1, 0, 0).applyQuaternion(bar), across))
    }
    for (const side of ['left', 'right'] as const) {
      const k = side === 'left' ? 1 : -1
      const mark = vec(k * mix(.134, .38 / scale, lift), mix(.877, 2.55 / scale, lift),
        mix(.426, 1.05 / scale, lift))
      // Return all the way to the idle arm after the ring finds the peg,
      // including on a seek directly to the first step of the retreat.
      const low = this.shoulder(side).add(vec(k * .08, -.613, .096))
      if (weight < 1) this.reach(side, low, .179, vec(-k, -.29, -.017))
      const orientation = bar.clone().multiply(new Quaternion().setFromAxisAngle(vec(0, 0, 1), k * PI / 2))
      if (weight) this.grasp(side, p[side] ?? this.root.localToWorld(mark), orientation, weight)
    }
    this.face(mix(-.036, .038 + .161 * lift, weight), .093 * lift * weight)
  }
}
