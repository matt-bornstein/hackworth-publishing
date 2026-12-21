import * as T from 'three'
import { tone } from '../../../furniture/finishes'
import { pi, radial, sequence, tau, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, mesh, random } from '../../../world/workshop'
import type { Visit } from '../story'
import { vent } from './layout'
import { amber, make, milk, origin, skin, stone } from './woodcraft'

const { abs, cos, sin } = Math
const { smoothstep } = T.MathUtils

function mushroom(m: Workshop) {
  const rng = random(7941)
  // The lowest part has a clean break; nothing comes up dangling from it.
  const flesh = milk(0xf1dbaf)
  const stem = [[0, .156], [.012, .162], [.044, .15], [.108, .132], [.205, .111], [.31, .12], [.39, .123]]
  m.patch(flesh, 126, stem.length - 1, (u, v, i, j) => {
    const [y, radius] = stem[j], a = tau * u
    const reed = sin(32 * a + 4 * v) * sin(9 * a - 2 * v) + cos(51 * a + v)
    const r = radius + .003 * reed + .006 * cos(7 * a)
    return [r * sin(a) - .019 * sin(pi * v), y, r * cos(a), .43 + .47 * v + .08 * reed, i * .007, y]
  }, true)
  m.disc(tone(flesh, .71), [0, .005, 0], .157, .01, 82)

  const frill = (a: number) => cos(a) ** 2 * (.013 * cos(7 * a) + .006 * sin(13 * a) + .002 * sin(39 * a))
  const top = (t: number, a: number): P => {
    const w = frill(a) * t ** 2
    const r = .42 * t + w
    return [r * sin(a), .48 - .136 * t ** 3 + w, r * cos(a)]
  }
  m.patch(skin(0xca5928), 160, 30, (u, v) => {
    const a = u * tau, t = 1 - v, p = top(t, a)
    return [...p, .77 + .14 * cos(23 * t + 7 * frill(a)) + .16 * t + .07 * sin(63 * a) * t, p[0], -p[2]]
  }, true)
  m.patch(skin(0xf09549), 160, 8, (u, v) => {
    const a = u * tau, t = v * pi * .5, w = frill(a), r = .389 + .031 * sin(t) + w
    return [r * sin(a), .344 - .021 * cos(t) + w, r * cos(a), .52 + .57 * v, u * 2.62, v * .038]
  }, true)
  // Veil fragments get flattened into the skin near the seat. The central
  // contact patch is left perfectly clear for Hook.
  for (let i = 0; i < 194; i++) {
    const a = i * 2.39996, t = .39 + .54 * rng()
    const d = .0027 + .013 * rng() ** 2
    m.at(top(t, a), [0, a, 0], () => m.at(origin, [Math.atan(t * t), 0, 0], () =>
      m.bead(flesh, origin, [d, .32 * d, d * (.61 + rng())], 8, 4)))
  }

  // Standing gills with alternating full and short blades. Their pale
  // edges and intervening slots are especially visible during the lift.
  radial(138, (a, j) => {
    const start = j % 3 ? .113 : .24 + rng() * .06
    const color = milk(j % 2 ? 0xffd39c : 0xf9bf85)
    m.patch(color, 4, 13, (u, v) => {
      const fold = sin(pi * v)
      const r = start + v * (.402 - start + frill(a))
      const b = a + .029 * fold + (u - .5) * .032
      const y = .324 + .027 * (1 - v) + frill(a) * v + .019 * fold
      const depth = (.027 + .027 * fold) * sin(pi * u)
      return [r * sin(b), y + .023 - depth, r * cos(b), .36 + 11 * depth, r, u * .015]
    })
  })
  m.turn(flesh, origin, [[.351, .095], [.342, .297], [.318, .396], [.345, .404]], 96)
}

// March in metres through a small volume attached to the *hole*, never
// through a stack of viewer-facing smoke pictures attached to the cap.
const plume = /* glsl */`
  varying vec3 cell;
  uniform vec3 vent;
  uniform float phase, draw;
  uniform sampler3D billows;
  void main() {
    vec3 eye = cameraPosition - vent;
    vec3 ray = normalize(cell - eye);
    vec3 reciprocal = sign(ray) / max(abs(ray),vec3(.000001));
    vec3 a = (vec3(-1.28,0.,-1.28) - eye) * reciprocal;
    vec3 b = (vec3(1.28,2.88,1.28) - eye) * reciprocal;
    vec3 lo = min(a,b);
    float start = max(.001,max(lo.x,max(lo.y,lo.z)));
    float distanceToExit = length(cell - eye);
    float stride = (distanceToExit - start)/36.;
    float d = start + stride * fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    float opacity = 0.;
    vec3 pigment = vec3(0.);
    for (int i = 0; i < 36; ++i) {
      vec3 p = eye + d*ray;
      float h = max(0.,p.y);
      vec3 uv = p*vec3(.45,.31,.46) - phase*vec3(.028,.167,-.009);
      vec2 wander = textureLod(billows,uv*.43,0.).rg-.5;
      vec2 axis = vec2(.16*h+.062*sin(4.*h-phase),.073*sin(6.*h-1.2*phase));
      vec2 u = (p.xz - axis - (.086 + .34*h)*wander)/(.092+.115*h);
      float eddy = textureLod(billows,uv + vec3(wander.x,0.,wander.y)*.18,0.).r;
      float dust = exp(-dot(u,u)) * (.45 + eddy) * (1.-smoothstep(.26,2.75,h));
      float weight = (1.-opacity) * (1.-exp(-stride*dust*3.41*draw));
      pigment += weight * mix(vec3(1.24,.51,.14),vec3(.76,.75,.692),smoothstep(.02,.58,h));
      opacity += weight;
      d += stride;
    }
    if (opacity < .002) discard;
    gl_FragColor = vec4(pigment/opacity,opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`

function smoke(s: Stage) {
  const size = 24, rng = random(135)
  const noise = new T.Data3DTexture(Uint8Array.from({ length: size ** 3 * 2 }, () => rng() * 256), size, size, size)
  noise.format = T.RGFormat
  noise.minFilter = noise.magFilter = T.LinearFilter
  noise.wrapS = noise.wrapT = noise.wrapR = T.RepeatWrapping
  noise.needsUpdate = true
  s.cleanup.push(() => noise.dispose())
  const uniforms = {
    vent: { value: new T.Vector3(vent.x, 0, vent.z) }, billows: { value: noise }, phase: { value: 0 }, draw: { value: 0 },
  }
  const mat = new T.ShaderMaterial({
    name: 'Smoke from the home below', transparent: true, side: T.BackSide, depthWrite: false,
    uniforms, vertexShader: `
      varying vec3 cell;
      uniform vec3 vent;
      void main() {
        vec4 pos = modelMatrix * vec4(position,1.);
        cell = pos.xyz - vent;
        gl_Position = projectionMatrix * viewMatrix * pos;
      }`,
    fragmentShader: plume,
  })
  const cloud = mesh(s.live, new T.BoxGeometry(2.56, 2.88, 2.56), mat, vent.x, 1.44, vent.z)
  cloud.name = mat.name
  s.script!.details.push(t => { uniforms.phase.value = t })
  return (open: number) => {
    cloud.visible = open > 0
    uniforms.draw.value = open
  }
}

export function chimney(s: Stage, v: Visit) {
  const flue = group(s.fixed, vent.x, 0, vent.z)
  make(flue, 'Flue · soot, spalled brick and the banked fire', m => {
    const rng = random(529)
    const soot = tone(stone, .37)
    m.turn(soot, origin, [[.009, .163], [.004, .146], [-.16, .139], [-.48, .131], [-.84, .14]], 72, 1, false)
    radial(18, a => m.at([0, 0, 0], [0, a, 0], () =>
      m.block(tone(stone, .58 + .4 * rng()), [0, -.013, .172], [.058, .055, .05], .008)))
    m.disc(soot, [0, -.83, 0], .14, .031)
    for (const p of sequence<P>(49, () => [rng() * .19 - .095, -.8 + .063 * rng(), rng() * .19 - .095])) {
      m.bead(rng() > .69 ? tone(amber, 1.62) : soot, p, [.023, .014, .031], 9)
    }
  })
  const root = group(s.live)
  root.name = 'The rootless mushroom'
  make(root, 'Hook’s hot seat · torn veil and gills', mushroom)
  const heat = s.lightAt(vent.x, -.13, vent.z, 0xff8738, .055, 1.6)
  const smokeDraw = v.beat === 'chimney' ? smoke(s) : undefined
  let warmth = .055, draft = 0
  if (v.beat === 'chimney') s.script!.details.push((t, line) => {
    const p = line - 50000
    warmth = .055 + .32 * smoothstep(p, 48, 51.58) * (1 - smoothstep(p, 53.5, 54.81)) * (1 + .053 * sin(11 * t))
    heat.intensity = warmth + draft
  })
  // Keep the flue reserved after the cap is lifted; only its broad upper
  // footprint follows the hands. All inputs are absolute, including roll.
  s.block(vent.x, vent.z, .38, .38)
  s.block(vent.x, vent.z, .84, .84)
  const rim = s.walls.at(-1)!
  function pose(x: number, y: number, z: number, roll = 0, open = 0) {
    root.position.set(x, y, z)
    root.rotation.z = roll
    const center = x - .34 * sin(roll), radius = .42 * abs(cos(roll)) + .14 * abs(sin(roll))
    rim[0] = center - radius
    rim[1] = center + radius
    rim[2] = z - .42
    rim[3] = z + .42
    draft = .43 * open
    heat.intensity = warmth + draft
    smokeDraw?.(open)
  }
  pose(vent.x, 0, vent.z)
  return { root, pose }
}
