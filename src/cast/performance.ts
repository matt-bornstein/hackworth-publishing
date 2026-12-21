import { Quaternion, Vector3, type SkinnedMesh } from 'three'
import { Arm, Joint, Leg } from './rig.ts'
import { isPortrait, portraitFor, type Body, type Portrait } from './portrait.ts'
import type { ActOptions, Blocking, Pose, Role } from './index.ts'

const { sin, cos, PI, max, min } = Math
const tau = 2 * PI
const cycle = (t: number, period: number) => t - period * Math.floor(t / period)
const clamp = (x: number) => max(0, min(1, x))
function ease(x: number) {
  const a = clamp(x)
  return a * a * (3 - 2 * a)
}

// Rise, sustain and release a beat, with a pause before the next gesture.
function beat(t: number, start: number, peak: number, leave: number, end: number) {
  return ease((t - start) / (peak - start)) * ease((end - t) / (end - leave))
}

export const seated = (p: Pose) => p === 'sit' || p === 'sitTalk' || p === 'sitWeep' || p === 'conspire' ||
  p === 'read' || p === 'drive' || p === 'piano'

// The unmodified GLBs use the same measurements as a fitted portrait:
// inclination, speaking tempo, half stance, habitual smile and seated wrist height.
const bearing: Record<Body, Portrait['motion']> = {
  gatsby:    [-.018, .97, .113, .165, .709],
  nick:      [.023, 1.02, .117, .07, .673],
  daisy:     [-.016, 1.13, .075, .19, .67],
  jordan:    [-.035, .92, .077, .059, .68],
  tom:       [-.014, 1.08, .159, .01, .728],
  myrtle:    [.008, 1.18, .092, .15, .685],
  george:    [.078, .81, .128, -.043, .687],
  wolfshiem: [.048, .91, .133, .084, .669],
  guest:     [.002, 1.04, .112, .138, .687],
  lady:      [-.003, 1.01, .079, .18, .701],
  henry:     [.095, .79, .122, -.025, .675],
}

export const strideLength = (pose: Pose) => pose === 'run' ? 1.58 : 1.144

function footsteps(leg: Leg, phase: number, width: number, amount: number, pose: Pose) {
  // A 1.04 second, 1.144 metre stride. During contact the ankle moves at
  // exactly -1.10 m/s; a cubic swing matches the velocity at both ends.
  const t = cycle(phase + (leg.side < 0 ? .5 : 0), 1)
  const running = pose === 'run', stride = strideLength(pose)
  const stance = running ? .39 : .56
  const u = clamp((t - stance) / (1 - stance))
  const travel = stance * stride
  const z = t < stance ? travel * .5 - t * stride
    : travel * (ease(u) - .5) - stride * (1 - stance) * u * (1 - u) * (1 - 2 * u)
  const toe = beat(t, .37, .567, .61, .86)
  const heel = ease((t - .78) / .22) + ease(1 - t / .123)
  leg.plant(width * .65, amount * z, (running ? .197 : .056) * sin(PI * u) ** 2 * amount,
    ((running ? .82 : .31) * toe - .157 * heel) * amount, leg.side * .067)
}

const propAxis = new Vector3(1, 0, 0)
const wheelAxis = new Vector3(0, 0, 1)

function gesture(
  arm: Arm, role: Role, pose: Pose, t: number, amount: number, lift: number,
  stride: number, breath: number, sip: number, lips: Vector3, narrow: boolean, wrist: number, blocking?: Blocking,
) {
  const s = arm.side, right = s < 0, clock = t + s * .39
  const { target, forward, palm, pole, prop } = arm
  const extending = (right && (pose === 'reach' || pose === 'pull')) || pose === 'embrace'
  const longReach = pose === 'yearn' ? beat(blocking ? blocking.stroke * 15 : cycle(t - .17 * s, 15), 1, 4.8, 10.8, 14.3) : 0
  const shrug = .019 * sin(clock * 1.42) + .04 * lift + (extending ? .11 : .104 * longReach)
  arm.collar.turn(0, -s * (.045 + (extending ? .2 : 0) + lift * .105), s * shrug)
  const shoulder = arm.upper.locate()
  const swing = pose === 'walk' ? -.36 * s * stride * amount : 0
  const rest = .127 + swing + .038 * sin(clock * 1.37)
  const gap = (narrow ? .075 : .066) + .012 * sin(clock * .86)
  target.copy(shoulder)
  target.x += s * gap
  target.y -= (arm.length - .016) * cos(rest)
  target.z += arm.length * sin(rest)
  forward.set(.055 * s, -1, rest + .131)
  palm.set(-s, -.023, -.14)
  pole.set(.42 * s, -.36, -1)
  prop.identity()
  let curl = .153 + .048 * sin(clock * 1.55)
  let indexCurl: number | undefined
  let atWrist = true
  let pianoTime: number | undefined

  if (pose === 'run') {
    target.set(shoulder.x + s * .052, shoulder.y - .307 - .094*s*stride, shoulder.z + .251 - .304*s*stride)
    forward.set(-.24*s,.47,1)
    pole.set(.27*s,-.56,-1)
    curl = .89
  } else if (pose === 'jump' || pose === 'brace' || pose === 'crouch') {
    const leap = pose === 'jump', duck = pose === 'crouch'
    target.set(s * (leap ? .536 : duck ? .186 : .354), shoulder.y + (leap ? .38 : duck ? .148 : .037), leap ? .159 : duck ? .277 : .46)
    forward.set(s*.088,1,.31)
    palm.set(-.24*s,-.22,1)
    pole.set(.75*s,-1,-.37)
    curl = duck ? .34 : .016
  } else if (pose === 'pull' && right) {
    // The fingers close around the porcelain lever, not at full extension.
    target.set(-.16, 1.473, .584)
    forward.set(.35, .08, .95)
    palm.set(.83, .04, -.31)
    pole.set(-.64, -.91, -.2)
    atWrist = false
    curl = 1.04
  } else if (pose === 'phone' && right) {
    // Hold the top receiver against the ear even as the head tips and turns.
    target.set(lips.x - .128, lips.y - .029, lips.z - .046)
    forward.set(.21, .49, .83)
    palm.set(.86, .06, -.24)
    prop.setFromAxisAngle(propAxis, -.49)
    pole.set(-.64, -.92, -.3)
    atWrist = false
    curl = .98
  } else if (pose === 'talk' || pose === 'listen' || pose === 'argue' || pose === 'sitTalk' || pose === 'phone') {
    const a = min(1, lift), pointing = pose === 'argue' && right
    target.x += a * s * (-.116 + .064 * sin(clock * 2.55))
    target.y += a * (pointing ? .421 : .258 + .052 * sin(clock * 3.47))
    target.z += a * (pointing ? .39 : .264 + .038 * cos(clock * 4.21))
    if (pose === 'sitTalk') {
      target.y = wrist + a * .29
      target.z = .185 + a * (.128 + .029 * cos(clock * 4.21))
    }
    pole.set(.63 * s, -.74, -.76)
    forward.set(-s * a * (pointing ? .06 : .49), -1 + a * 1.14, .16 + a * .83)
    palm.set(-s * (1 - .45 * a), a * (pointing ? -.49 : 1), -.08)
    curl = pointing ? .22 + .69 * a : .19 - .24 * a
    indexCurl = pointing ? .12 - .31 * a : curl - .035
  } else if (pose === 'yearn') {
    // Across the Sound: both arms gradually leave his sides, his hands
    // trembling as they reach the high point of the gesture.
    const rise = .088 + longReach * (1.654 + s * .049)
    const shake = .006 * sin(clock * 24.2) * longReach
    target.copy(shoulder)
    target.x += s * (.071 + longReach * .117)
    target.y -= (arm.length - .04) * cos(rise) + shake
    target.z += (arm.length - .04) * sin(rise)
    forward.set(.082 * s, -cos(rise) + shake * 6, sin(rise))
    palm.set(-s, .67 * longReach, -.152)
    pole.set(.43 * s, -.34 - longReach, longReach - 1)
    curl -= longReach * .263
  } else if (pose === 'reach' && right) {
    target.copy(shoulder)
    target.x += .035
    target.y += .092 + .024 * breath
    target.z += arm.length - .034 + .008 * sin(clock * 1.62)
    pole.set(-.43, -1, -.12)
    forward.set(.115, .27 + .076 * breath, 1)
    palm.set(.79, .65, -.16)
    curl = -.126 + .09 * sin(clock * 1.22)
    indexCurl = -.214
  } else if (pose === 'drink' && right) {
    const tilt = .615 * sip
    target.set(-.154, shoulder.y - .252 + .012 * breath, .331)
    // An 80 mm bowl above the grip; keep the rear rim against the lips.
    target.x += (lips.x - target.x - .008) * sip
    target.y += (lips.y - target.y - .08 * cos(tilt) + .024 * sin(tilt)) * sip
    target.z += (lips.z - target.z + .08 * sin(tilt) + .024 * cos(tilt)) * sip
    prop.setFromAxisAngle(propAxis, -tilt)
    forward.set(.51 + .18 * sip, .133, .84 - .217 * sip).applyQuaternion(prop)
    palm.set(.808, -.075, -.55).applyQuaternion(prop)
    pole.set(-.69, -1, -.09)
    atWrist = false
    curl = .97
  } else if (pose === 'read') {
    target.set(s * .12, .87 + .005 * breath, .35)
    forward.set(-s * .36, .147, .94)
    palm.set(-s, .05, -.36)
    pole.set(.57 * s, -.84, -.4)
    atWrist = false
    curl = .53
  } else if (pose === 'drive') {
    const turn = (.095 * sin(t * .92) + .019 * sin(t * 3.7)) * amount
    prop.setFromAxisAngle(wheelAxis, turn)
    target.set(s * .17 * cos(turn), .97 + s * .17 * sin(turn), .46)
    forward.set(-.082 * s, .087, .971).applyQuaternion(prop)
    palm.set(-s, .09, -.125).applyQuaternion(prop)
    pole.set(s * .35, -1, -.26)
    atWrist = false
    curl = .98
  } else if (pose === 'piano') {
    const run = clock * 4.52 + .45 * cos(1.36 * clock)
    target.set(s * (.157 + .087 * sin(1.36 * clock) + .035 * sin(run)),
      .79 + arm.palmLength * .55 + .008 * cos(run * 1.76), .48 - 1.57 * arm.palmLength + .022 * sin(run))
    pole.set(.43 * s, -1, -.26)
    forward.set(-s * .102, -.138, 1)
    palm.set(-s * .129, -1, 0)
    curl = -.062
    pianoTime = clock * 13 + s * 1.52
  } else if (pose === 'conspire' && (role === 'tom' ? right : !right)) {
    // One hand covers the other across the narrow side of the kitchen
    // table. Their opposite grip sockets share a mark clear of the plate.
    target.set(s*.216,role==='tom' ? .813 : .781,role==='tom' ? .732 : .648)
    forward.set(.03*s,-.055,1)
    palm.set(0,-1,-.09)
    pole.set(.57*s,-1,-.29)
    atWrist = false
    curl = -.047
  } else if (pose === 'sit' || pose === 'conspire') {
    target.set(s * (narrow ? .111 : .146), wrist + .003 * breath, .185 + s * .022)
    pole.set(.65 * s, -1, -.58)
    forward.set(-.25 * s, -.046, 1)
    palm.set(-s * .28, -1, -.1)
    curl = -.054
  } else if (pose === 'kneel') {
    target.set(s * .153, right ? .585 + .053 * breath : .641, right ? .453 : .32)
    forward.set(-.19 * s, right ? -.82 : -.22, .78)
    palm.set(-s * .56, -.78, -.04)
    pole.set(s * .73, -.95, -.33)
    curl = .06
  } else if (pose === 'weep' || pose === 'sitWeep') {
    target.copy(lips)
    target.x += s * (right ? .048 : .057)
    target.y += right ? .055 + .017 * sin(t * 2.03) : -.227
    target.z += right ? .012 : .019
    forward.set(-.34 * s, right ? .82 : .64, right ? -.25 : -.04)
    palm.set(-s * .315, -.16, -1)
    pole.set(s * .53, -1, -.2)
    atWrist = false
    curl = .29
  } else if (pose === 'embrace') {
    target.set(s * (.242 + breath * .014), shoulder.y - (right ? .205 : .079), .436)
    forward.set(-s, .17, .415)
    palm.set(-s * .48, -.14, -1)
    pole.set(s * .93, -.51, .09)
    curl = .11
  } else if (pose === 'dance') {
    const high = narrow ? right : !right
    const sway = sin(t * 3.42)
    target.set(s * (high ? .373 : .253) + .033 * sway, shoulder.y + (high ? .017 : narrow ? -.06 : -.241), high ? .309 : .421)
    forward.set(s * (high ? -.23 : -.51), high ? .81 : .087, high ? .63 : .89)
    palm.set(-s * .88, .044, high ? .38 : -.51)
    pole.set(s * .84, -.927, -.13)
    atWrist = false
    curl = high ? .457 : .142
  }
  // The prop or handle determines the final grip, even when the body
  // turns or changes height. Solve the arm rather than moving the prop.
  const grip = right ? blocking?.right : blocking?.left
  if (grip) {
    target.copy(grip)
    forward.set(-.29*s,.07,1)
    palm.set(-s,-.13,-.29)
    pole.set(.59*s,-1,-.51)
    prop.identity()
    arm.solve(false,.81,.61)
  } else arm.solve(atWrist, curl, indexCurl ?? curl, pianoTime)
}

// A replacement supplies its own bearing but inherits blocking-specific cues
// from the original stage part (e.g. which arm crosses the kitchen table).
export function performance(appearance: Role, face: SkinnedMesh, clothes: SkinnedMesh, phase: number,
  role: Role = appearance) {
  const bones = Object.fromEntries(face.skeleton.bones.map(b => [b.name, b]))
  const hips = new Joint(bones.hips)
  const waist = new Joint(bones.waist, hips)
  const chest = new Joint(bones.chest, waist)
  const neck = new Joint(bones.neck, chest)
  const head = new Joint(bones.head, neck)
  const lips = new Joint(bones.lips, head)
  const left = new Arm(bones, chest, 1), right = new Arm(bones, chest, -1)
  const legs = [new Leg(bones, hips, 1), new Leg(bones, hips, -1)]
  const standing = hips.point.y
  const [bearingAngle, tempo, width, smile, wrist] = isPortrait(appearance)
    ? portraitFor(appearance).motion : bearing[appearance]
  const narrow = width < .1
  const morph = face.morphTargetInfluences!, key = face.morphTargetDictionary!
  const drape = clothes.morphTargetInfluences, folds = clothes.morphTargetDictionary

  function sample(pose: Pose, time: number, intensity: number, blocking?: Blocking) {
    const a = min(1.45, max(0, intensity))
    const t = time * tempo + (blocking ? 0 : phase)
    const phrase = blocking ? blocking.stroke * 7.56 : cycle(t, 7.56)
    const breath = .76 * sin(1.51 * t) + .24 * sin(2.11 * t + .71)
    const shifting = sin(.76 * t) * a
    const speaking = pose === 'talk' || pose === 'argue' || pose === 'sitTalk' || pose === 'phone' && phrase < 4.15
      || pose === 'conspire' && role === 'tom' && phrase < 5.64
    const angry = pose === 'argue', weeping = pose === 'weep' || pose === 'sitWeep'
    const running = pose === 'run', walking = pose === 'walk' || running
    const sitting = seated(pose), dancing = pose === 'dance'
    if (drape && folds) {
      drape[folds.sit] = sitting ? 1 : 0
      drape[folds.kneel] = pose === 'kneel' ? 1 : 0
    }
    const pacing = blocking?.steps ?? time / 1.04, stride = cos(tau * (pacing - .036))
    const dance = sin(3.42 * time)
    const sip = pose === 'drink' ? beat(blocking ? blocking.stroke * 5.2 : cycle(time, 6.9), 1.04, 2.37, 3.34, 4.57) : 0
    const r = beat(phrase, .12, .87, 1.46, 2.51) + .88 * beat(phrase, 3.63, 4.25, 4.59, 5.55)
    const l = .8 * beat(phrase, 1.85, 2.61, 3.11, 3.94) + .77 * beat(phrase, 4.52, 5.12, 5.6, 6.71)
    const rightBeat = a * (speaking ? .114 + .83 * r : pose === 'listen' ? .21 + .12 * r : 0)
    const leftBeat = a * (speaking ? .114 + .84 * l : 0)
    const punctuation = .74 * sin(t * 4.9) + .26 * sin(t * 8.2)
    const nod = pose === 'listen' || pose === 'conspire' && role === 'daisy' ? .128 * beat(phrase, 1.17, 1.44, 1.49, 1.9)
      + .09 * beat(phrase, 1.86, 2.06, 2.1, 2.45) + .124 * beat(phrase, 5.6, 5.96, 6.02, 6.43) : 0

    const hipYaw = walking ? -.121 * stride * a : dancing ? .16 * dance : sitting ? 0 : .021 * shifting
    const hipRoll = walking ? -.037 * sin(tau * pacing) : dancing ? .064 * dance : sitting ? 0 : .023 * shifting
    const offset = sitting ? 0 : walking ? .028 * sin(tau * pacing) : dancing ? .052 * dance : .017 * shifting
    let height = standing - .003 + .002 * breath
    if (walking) {
      // Absorb the coming heel strike before the leg runs out of reach.
      const contact = .5 + .5 * cos(2 * tau * (pacing + .021))
      height -= (.004 + contact * .045 / legs[0].length) * min(1, a) ** 2
    }
    if (sitting) height = .54
    if (pose === 'crouch') height = .493
    if (pose === 'brace') height -= .164
    if (pose === 'jump') height -= .086
    if (running) height -= .037
    if (pose === 'kneel') height = .071 + Math.sqrt(legs[1].a ** 2 - .11 ** 2)
    if (dancing) height -= .044 + .026 * cos(6.84 * time)
    hips.bone.position.set(offset, height, 0)
    hips.turn(0, hipYaw, hipRoll)
    for (const leg of legs) {
      const s = leg.side
      if (walking) footsteps(leg, pacing, width, min(1, a), pose)
      else if (pose === 'jump') leg.plant(.167, s * .107, .083 + .041*s, .36 - .15*s, s*.15)
      else if (pose === 'brace' || pose === 'crouch') leg.plant(.211, .171*s, 0, 0, s*.212)
      else if (sitting) leg.plant(narrow ? .088 : .151, leg.a + s * .047, 0, 0, s * .093)
      else if (pose === 'kneel') {
        if (s > 0) leg.plant(.134, leg.a + .057, 0, 0, .12)
        else leg.plant(.127, .11 - Math.sqrt(leg.b ** 2 - .135 ** 2), .014, PI / 2, -.046)
      } else if (dancing) {
        const lift = max(0, -s * dance)
        leg.plant(width + .044, .054 * s * cos(time * 3.42), .021 * lift, .137 * lift, s * .14)
      } else leg.plant(width, s * .036, 0, 0, s * .127)
      if (!sitting && pose !== 'kneel') {
        const limit = leg.heightLimit(hips)
        const cushion = max(0, .025 - Math.abs(height - limit))
        height = min(height, limit) - cushion * cushion / .1
      }
    }
    hips.bone.position.y = height
    hips.locate()
    for (const leg of legs) leg.solve()

    let lean = bearingAngle + .011 * breath
    let look = .036 + .019 * sin(t * 1.13)
    if (sitting) lean += pose === 'sit' ? -.061 : pose === 'sitTalk' ? .007 : .091
    if (walking) lean += .068
    if (running) lean += .154
    if (pose === 'brace') lean -= .106
    if (pose === 'crouch') { lean += .47; look = .215 }
    if (speaking) lean += (angry ? .14 : .058) * rightBeat
    if (pose === 'reach') { lean += .085; look = -.106 }
    if (pose === 'pull') { lean += .076; look = .24 }
    if (pose === 'yearn') {
      lean += .069 * beat(blocking ? blocking.stroke * 15 : cycle(t, 15), 1, 4.8, 10.8, 14.3)
      look = -.033 + .011 * sin(t)
    }
    if (pose === 'listen') { lean += .057; look += nod }
    if (pose === 'conspire') {
      lean = .441 + .009*breath
      look = role==='tom' ? .092 : .26-.218*beat(phrase,.57,1,2.6,3.42)+nod
    }
    if (pose === 'read') look = .525
    if (pose === 'piano') look = .414 + .067 * sin(time * 3.42)
    if (pose === 'kneel') { lean += .322; look = .713 }
    if (pose === 'embrace') look = .108
    if (weeping) { lean += .18 + .038 * sin(t * 7.4); look = .405 + .074 * breath }
    if (speaking) look += punctuation * (angry ? .066 : .043) * a
    look -= .164 * sip

    const twist = walking ? .218 * stride * a : dancing ? -.085 * dance :
      .022 * shifting + (rightBeat - leftBeat) * .107 + (pose === 'reach' ? .131 : 0)
    const turn = .041 * sin(t * .972) + .042 * sin(t * .43) + (pose === 'drive' ? .067 * sin(t * .66) : 0)
    const tilt = .033 * sin(t * .82) + (pose === 'listen' ? -.077 : pose === 'embrace' ? .187 : 0)
    waist.turn(lean * .46, twist * .37, -.38 * hipRoll)
    chest.turn(lean * .54, twist * .63, -.47 * hipRoll + .011 * breath)
    const pitch = look - lean, yaw = turn * a - (hipYaw + twist) * .8
    neck.turn(pitch * .36, yaw * .39, tilt * .37)
    head.turn(pitch * .64, yaw * .61, tilt * .63)
    lips.locate()
    gesture(left, role, pose, t, a, leftBeat, stride, breath, sip, lips.point, narrow, wrist, blocking)
    gesture(right, role, pose, t, a, rightBeat, stride, breath, sip, lips.point, narrow, wrist, blocking)

    // Eyes lead the head with short saccades; blinks are not metronomic.
    const glance = Math.tanh(9 * sin(1.23 * t + sin(.63 * t)))
    const line = cycle(t, 1.42)
    const gaze = pose === 'read' ? .102 * (line / .71 - 1 - 2 * ease((line - 1.33) / .09)) : .051 * glance - turn * .41
    const down = pose === 'read' || pose === 'piano' ? .148 : .022 * sin(t * 2.28)
    bones.eyeL.rotation.set(down, gaze - .014, 0)
    bones.eyeR.rotation.set(down, gaze + .014, 0)
    const blink = cycle(t, 10.43)
    const lids = max(beat(blink, .55, .617, .658, .79), beat(blink, 4.46, 4.53, 4.58, 4.71),
      beat(blink, 7.85, 7.918, 7.954, 8.09))
    morph[key.blink] = max(weeping ? .77 : 0, lids)
    const voice = speaking ? a * (.25 + .75 * max(r, l)) : 0
    const syllable = .5 + .29 * sin(23 * t + sin(8.6 * t)) + .21 * sin(15.3 * t)
    morph[key.speak] = min(.535, voice * syllable * (angry ? .58 : .364) + (weeping ? .083 : 0))
    morph[key.round] = .22 * sip + voice * .299 * (.5 + .5 * cos(t * 12.69))
    morph[key.smile] = weeping || angry ? -.17 : (smile + .034 * breath + (dancing ? .16 : .104 * voice)) * (1 - sip)
    morph[key.brow] = angry ? -.515 : .064 * breath + .26 * voice * l + nod
    morph[key.grief] = weeping ? .78 + .11 * breath : 0
  }

  sample('idle', 0, 1)
  const moving = [...face.skeleton.bones, left.socket, right.socket]
  const saved = moving.map(() => new Quaternion())
  const savedPosition = new Vector3()
  const shapes = (drape ? [morph, drape] : [morph]).map(live => ({ live, from: live.slice() }))
  let previous: Pose | undefined, last = 0, start = 0, duration = 0

  function act(pose: Pose, time: number, intensity = 1, blocking?: ActOptions) {
    // Blend live cues, but make initial placement and timeline seeks immediate.
    if (!blocking?.snap && previous && pose !== previous && time > last && time - last < .19) {
      start = time
      duration = seated(pose) !== seated(previous) || pose === 'kneel' || previous === 'kneel' ? .6 : .31
      moving.forEach((obj, i) => saved[i].copy(obj.quaternion))
      savedPosition.copy(hips.bone.position)
      for (const { live, from } of shapes) for (let i = 0; i < live.length; i++) from[i] = live[i]
    } else if (blocking?.snap || time < last || time - last >= .19 || pose !== previous) duration = 0
    // A scripted walk-on can snap to a pose on short seeks without overriding
    // its normal stride, speech or gesture with constant blocking values.
    sample(pose, time, intensity, blocking && 'steps' in blocking ? blocking : undefined)
    if (duration && time < start + duration) {
      const blend = 1 - ease((time - start) / duration)
      moving.forEach((obj, i) => obj.quaternion.slerp(saved[i], blend))
      hips.bone.position.lerp(savedPosition, blend)
      for (const { live, from } of shapes) {
        for (let i = 0; i < live.length; i++) live[i] += blend * (from[i] - live[i])
      }
    }
    previous = pose
    last = time
  }

  return { leftHand: left.socket, rightHand: right.socket, act }
}
