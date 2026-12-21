import { CatmullRomCurve3, Color, InstancedMesh, Matrix4, Quaternion, Sphere, Vector3 } from 'three'
import { pi, sequence, Workshop, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { clamp, ease, mix } from '../phrasing'
import { cast } from '../relics/carving'
import { plain, type Finishes } from './finishes'
import { gateX, shackleZ, stapleX } from './lock'

const { cos, sin, sqrt, min } = Math
const count = 27, steps = 72, reach = 1.159
const points = (n: number) => sequence(n, () => new Vector3())

/** A bent bar, welded at the scarf in one long cheek. Local X runs the
 * length of the eye. Clear bore 49 × 22 mm, drawn stock 8.6 mm thick. */
function linkCasting() {
  const m = new Workshop(), path: P[] = [], rng = random(1974)
  for (const end of [1, -1]) {
    for (let i = 0; i <= 17; i++) {
      const a = pi * i / 17
      path.push([end * (.0135 + .0155 * sin(a)), end * .0155 * cos(a), .00018 * sin(3 * a)])
    }
    for (let i = 1; i < 10; i++) path.push([end * .0135 * (1 - i / 5), -end * .0155, 0])
  }
  const radius = path.map((_, i) => .00418 + .00024 * rng() + .00083 * Math.exp(-((i - 21) ** 2) * .56))
  radius.push(radius[0])
  m.tube(plain, path, radius, 15, 0, true)
  const casting = cast(m, plain, 'Chain · fire-welded iron')
  const color = casting.attributes.color
  for (let j = 0; j < color.count; j++) {
    const i = Math.floor(j / 16)
    // Dark oxide in the lap, hammered burnish on the outside of the bends.
    const seam = Math.exp(-((i - 21) ** 2) * .41), wear = .76 + .24 * rng()
    color.setXYZ(j, wear, wear * (1 - .51 * seam), wear * (1 - .73 * seam))
  }
  return casting
}

/** The chain is sampled by length, not by spline parameter. The unused
 * length starts in a hanging U and is paid out around the moving waist.
 * Once drawn tight the links bear on opposite crowns, never solid tubes
 * meeting end to end. No per-frame history, velocity or physics warm-up. */
export function restraint(s: Stage, finish: Finishes) {
  const chain = group(s.live), link = new Vector3()
  chain.name = 'Waist chain · hanging bight'
  const links = new InstancedMesh(linkCasting(), finish.iron, count)
  links.name = 'Interlocking eyes'
  links.castShadow = links.receiveShadow = true
  links.boundingSphere = new Sphere(new Vector3(0, .72, -.85), .89)
  const rand = random(301)
  for (let i = 0; i < count; i++) links.setColorAt(i, new Color(0xfff5e9).multiplyScalar(.78 + .22 * rand()))
  chain.add(links)

  const knots = points(9), guide = new CatmullRomCurve3(knots, false, 'catmullrom')
  const line = points(steps + 1), centres = points(count)
  const falls = new Float64Array(steps + 1), lengths = new Float64Array(steps + 1)
  const axes = points(count), across = points(count), carry = new Quaternion()
  const width = new Vector3(), normal = new Vector3(), matrix = new Matrix4()

  function measure(sag: number, save: boolean) {
    let length = 0
    for (let i = 1; i <= steps; i++) {
      const a = line[i - 1], b = line[i]
      const x = a.x - b.x, y = a.y - b.y - sag * (falls[i - 1] - falls[i]), z = a.z - b.z
      length += sqrt(x * x + y * y + z * z)
      if (save) lengths[i] = length
    }
    return length
  }

  function drape(t: number) {
    const bight = 1 - ease(t, .08, .47)
    const limit = min(1, t + .064 * ease(t, .7, .936))
    const first = knots[0], end = line[steps]
    guide.getPoint(limit, end)
    const grab = 1 - ease(t, 0, .25), guiding = ease(t, .76, .91)
    const taken = end.y
    end.x = mix(end.x, -.34, grab)
    end.z = mix(end.z, -1.014 + .077 * t, grab)
    end.y = mix(.69, end.y, ease(t, 0, .43))
    end.y = mix(end.y, knots[8].y, ease(t, .81, .886))
    const radius = .5 * Math.hypot(end.x - first.x, end.z - first.z)
    const low = min(first.y, end.y) + radius
    for (let i = 0; i < steps; i++) {
      const u = i / steps, arc = clamp((u - .315) / .37), v = mix(u, .5 - .5 * cos(pi * arc), bight)
      const pt = guide.getPoint(v * limit, line[i])
      pt.x = mix(pt.x, mix(first.x, end.x, v), grab)
      pt.z = mix(pt.z, mix(first.z, end.z, v), grab)
      // Two vertical legs and a round return keep the bottom eyes clear
      // of one another, even before the loose end has been taken up.
      const drop = min(1, u / .315, (1 - u) / .315)
      const h = mix(u < .5 ? first.y : end.y, low, drop) - radius * sin(pi * arc)
      pt.y = mix(pt.y + v * (end.y - taken), h, bight)
      // Level the last two eyes under the open gate. Tilting just the last
      // eye would unthread it from its neighbour during the handoff.
      const flat = guiding * ease(u, .786, .95)
      pt.x = mix(pt.x, end.x, flat)
      pt.y = mix(pt.y, end.y, flat)
      falls[i] = mix(4 * u * (1 - u), drop, bight) * (1 - flat)
    }
    let lo = 0, hi = .78 * (1 - ease(t, .72, .965))
    for (let i = 0; i < 12 && hi; i++) {
      const middle = (lo + hi) / 2
      if (measure(middle, false) < reach - bight * .017) lo = middle
      else hi = middle
    }
    const sag = (lo + hi) / 2, length = measure(sag, true)
    for (let i = 0; i <= steps; i++) line[i].y -= falls[i] * sag
    let k = 1
    for (let i = 0; i < count; i++) {
      const d = length * i / (count - 1)
      while (k < steps && lengths[k] < d) k++
      centres[i].lerpVectors(line[k - 1], line[k], (d - lengths[k - 1]) / (lengths[k] - lengths[k - 1]))
    }
  }

  function sample(waist: Vector3, t: number, shake: number) {
    // The first eye slides round the bottom bend of the staple. Keep the
    // unused chain on the left even when the actor is still far offstage.
    const theta = 1.39 * ease(t, .64, 1), take = ease(t, 0, .22)
    const x = mix(0, waist.x, take), y = mix(.96, waist.y, take), z = mix(-.855, waist.z, take)
    // The tailored sash is 405–411 mm across; leave room for half the
    // narrow eye, then let it bear on the braid. The arm sweeping the
    // chain round first holds it clear of the cloth.
    const slack = .057 * (1 - ease(t, .64, .98)), d = shake * t, sway = d * .024
    knots[0].set(-stapleX, 1.029 - .042 * cos(theta), -1.132 + .042 * sin(theta))
    knots[1].set(x * .58 - .258 - slack, y + .019 - sway, z - .105)
    knots[2].set(x - .224 - slack, y + sway, z + .03)
    knots[3].set(x - .155 - slack, y + .006 - sway, z + .142 + slack)
    knots[4].set(x + sway * .31, y + .004 + sway, z + .188 + slack + .006 * d)
    knots[5].set(x + .155 + slack, y + .004 - sway, z + .142 + slack)
    knots[6].set(x + .224 + slack, y + sway, z + .03)
    knots[7].set(x * .54 + .297, y - sway, z - .105)
    // Slip the eye under the exposed right leg, then lift onto it. The
    // bow and the terminal eye rock about the same point on the staple.
    const lift = ease(t, .938, 1), turn = .062 * shake
    knots[8].set(stapleX + gateX + .039 * sin(turn),
      .917 + .061 * lift + gateX * sin(turn), shackleZ + .0157 * lift)
    drape(t)
    link.copy(centres[count - 1])
    // Transport the bend plane along the bight. Reconstructing a horizontal
    // frame per eye would flip the vertical links on either side of it.
    for (let i = 0; i < count; i++) {
      const axis = axes[i].subVectors(centres[min(count - 1, i + 1)], centres[Math.max(0, i - 1)]).normalize()
      if (!i) across[i].set(1, 0, 0).addScaledVector(axis, -axis.x).normalize()
      else across[i].copy(across[i - 1]).applyQuaternion(carry.setFromUnitVectors(axes[i - 1], axis))
    }
    const end = across[count - 1], settle = (turn - Math.atan2(-end.y, -end.x)) * ease(t, .8, .94)
    for (let i = 0; i < count; i++) {
      const axis = axes[i]
      const twist = i && i < count - 1 ? .052 * sin(i * 1.318) + d * .156 * sin(i * 2.1) : 0
      width.copy(across[i]).applyAxisAngle(axis, (i % 2) * pi / 2 + twist - i * settle / (count - 1))
      normal.crossVectors(axis, width).normalize()
      links.setMatrixAt(i, matrix.makeBasis(axis, width, normal).setPosition(centres[i]))
    }
    links.boundingBox = null
    links.instanceMatrix.needsUpdate = true
  }
  return { chain, link, sample }
}
