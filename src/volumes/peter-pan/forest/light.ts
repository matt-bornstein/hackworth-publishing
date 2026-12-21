import * as T from 'three'
import { paint, tone } from '../../../furniture/finishes'
import { pi, radial, sequence, type P } from '../../../furniture/workshop'
import { Growth, leaves, plant, radial as bud, spiral } from '../../../world/botany/growth'
import { leaf } from '../../../world/botany/lamina'
import type { Stage } from '../../../world/stage'
import { group, mesh, spark, texture } from '../../../world/workshop'
import { scatter } from '../../amontillado/air/scatter'
import type { Visit } from '../story'
import { at, hold } from '../time'
import { trees, type Site } from './layout'
import { amber, grain, make, milk, origin, rind, skin } from './woodcraft'

const { cos, sin } = Math
const { lerp, smoothstep } = T.MathUtils

// A night flower as large as a child's umbrella. Its recurved sepals throw
// the light down; from beneath, the open centre shows the luminous anthers.
function lantern(s: Stage, site: Site, at: P) {
  const trail = site === 'shore' || site === 'hillock' || site === 'cane'
  const east = trail ? -1 : 1
  const rootX = trail ? -6.26 : trees.slightly.x, rootZ = trees.slightly.z
  const [x, y, z] = at
  const branch = new Growth()
  if (trail) {
    const foot = s.heightAt(rootX, rootZ)
    branch.sweep([new T.Vector3(rootX, foot - .13, rootZ), new T.Vector3(rootX, 1.26, rootZ),
      new T.Vector3(rootX - .1, 2.95, rootZ - .22), new T.Vector3(rootX, 4.36, rootZ),
      new T.Vector3(rootX, 5.35, rootZ)], [.48, .29, .27, .33, .16], 41, 0xe5cea9, .09)
    s.block(rootX, rootZ, .95, .95)
  }
  const sprouts = new Growth(p => .068 * Math.max(0, p.y - y - .56))
  const arm = [new T.Vector3(rootX, 4.36, rootZ), new T.Vector3(rootX, 5.18, rootZ),
    new T.Vector3(rootX - east * .79, y + 1.24, rootZ - .37), new T.Vector3(x + east * 1.61, y + 1.17, z + .39),
    new T.Vector3(x + east * .73, y + 1.28, z + .28), new T.Vector3(x + east * .12, y + .92, z),
    new T.Vector3(x, y + .3, z)]
  branch.sweep(arm, [.216, .243, .169, .14, .087, .042, .023], 24, 0xe6d6ad, .053)
  for (let i = 0; i < 26; i++) {
    const a = i * spiral, b = arm[1 + i % 5]
    const tip = b.clone().add(bud(a, .41 + .22 * sin(i), .66 + .4 * cos(i)))
    sprouts.sweep([b, tip], [.026, .006], 7, 0x846031)
    for (let j = 0; j < 11; j++) {
      leaf(sprouts, 'ash', b.clone().lerp(tip, .34 + .066 * j),
        bud(a + j * spiral, .33 + .06 * sin(j), .14 * cos(j * 1.4)), .083, j % 2 ? 0x80a244 : 0x608851, j)
    }
  }
  plant(s.fixed, branch.finish('Bough · a pendant flower'), grain('bark'))
  plant(s.fixed, sprouts.finish('Leaves to shade the seed light'), leaves())
  const bell = group(s.fixed, ...at)
  const cold = site === 'shore'
  const glow = tone(cold ? paint('filament', 0xaddfff) : amber, 3.8)
  make(bell, 'The hanging lantern flower', m => {
    m.bead(glow, origin, [.078, .091, .078], 27, 14)
    m.turn(rind, origin, [[.213, .036], [.246, .077], [.262, .075], [.286, .046], [.327, .025]], 23)
    radial(12, (a, k) => {
      const petal = (u: number, v: number): P => {
        const b = a + .43 * (u - .5) + .17 * v
        const r = .016 + (.16 + .11 * (k % 2)) * v + .11 * sin(pi * v) + .026 * sin(u * pi)
        return [r * sin(b), .281 - .32 * v + .025 * sin(pi * 2 * v) + .15 * v ** 6, r * cos(b)]
      }
      const hue = cold ? (k % 2 ? 0xcfedff : 0x679cd4) : (k % 2 ? 0xffba56 : 0xed7127)
      m.patch(milk(hue), 12, 24, (u, v) => [...petal(u, v), .66 + .43 * v + .4 * sin(pi * u), u * .16, v * .42])
      m.tube(skin(0xab9633), sequence(24, i => petal(.5, i / 23)), [.012, .002], 7)
      const end: P = [.107 * sin(a), -.091 + .031 * sin(3 * a), .107 * cos(a)]
      m.tube(milk(0xffdd79), [[0, .195, 0], [.083 * sin(a), .03, .083 * cos(a)], end], [.006, .003], 6, 12)
      m.bead(glow, end, [.012, .024, .012], 11, 7)
    })
  })
  spark(bell, 0, -.05, 0, cold ? 0x9ccbff : 0xffba56, 1.87, .29)
}

// XIII:65. The shared 'blue' sky has no disk. A cloud crosses the moon
// just as the light begins to throw Peter's shadow into the lower boughs.
function moonlight(s: Stage) {
  const moon = group(s.scene)
  if (s.light === 'blue') {
    const disk = new T.MeshBasicMaterial({ color: new T.Color(0xb8dbff).multiplyScalar(2.7), fog: false })
    mesh(moon, new T.SphereGeometry(1.93, 40, 21), disk, 0, 0, 0).name = 'Moon · above the winter avenue'
    spark(moon, 0, 0, 0, 0xa7d1fc, 39, .34).material.fog = false
  }
  const time = { value: 0 }, beam = { value: 0 }
  const wool = texture('marbling', true)
  s.cleanup.push(() => wool.dispose())
  // Two layers at different speeds, projected onto the upper hemisphere.
  // Regard the clouds along the same bearing as the actual light and glints.
  const sky = new T.ShaderMaterial({
    uniforms: { wool: { value: wool }, source: { value: s.sun }, time, beam },
    side: T.BackSide, transparent: true, depthWrite: false,
    vertexShader: `
      varying vec3 direction;
      void main() {
        direction = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec3 direction;
      uniform vec3 source;
      uniform sampler2D wool;
      uniform float time, beam;
      void main() {
        vec3 v = normalize(direction);
        vec2 sky = v.xz / max(.046,v.y);
        vec2 a = vec2(.017*time,.009*time);
        float folded = texture2D(wool,.26*sky+a).r + .39*texture2D(wool,.59*sky+.71*a).b;
        float mist = texture2D(wool,1.22*sky-a).g;
        float ring = exp(-distance(v,source)*9.);
        float cover = smoothstep(.49,.84,folded+.38*(mist-.5));
        float density = mix(.54*cover,1.-beam,ring)*smoothstep(.047,.141,v.y);
        gl_FragColor = vec4(vec3(.043,.083,.151)+vec3(.33,.48,.71)*ring*mist,density);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  mesh(s.scene, new T.SphereGeometry(142, 84, 26, 0, 2 * pi, 0, pi / 2), sky, 0, 0, 0).name = 'Cloudy heaven'
  const light = at(13, 65, 'fitful light'), shadow = at(13, 65, 'trailing his shadow')
  const open = at(13, 70, 'moonlight played')
  return (seconds: number, p: number) => {
    moon.position.copy(s.sun).multiplyScalar(164)
    time.value = seconds
    const breakInCloud = s.light === 'blue' ? smoothstep(p, light, shadow) * (1 - smoothstep(p, shadow, 66))
      + smoothstep(p, open - .11, open) : 0
    beam.value = lerp(.76 + .22 * sin(seconds * .57 + .56 * cos(seconds * .84)), 1, breakInCloud)
    return beam.value
  }
}

// The brief watches in VII and X change the colour of the whole landscape,
// not just of the figures in it. Save the daylight colours once, before
// sampling a possible direct entry into the night passage.
function nightfall(s: Stage) {
  const palette: [T.Color, T.Color, T.Color][] = []
  function grade(c: T.Color, night: number, gain = 1) {
    palette.push([c, c.clone(), new T.Color(night).multiplyScalar(gain)])
  }
  if (s.scene.background instanceof T.Color) grade(s.scene.background, 0x172b43)
  if (s.scene.fog) grade(s.scene.fog.color, 0x172b43)
  for (const o of s.scene.children) {
    if (o instanceof T.HemisphereLight) grade(o.groundColor, 0x74533e)
    if (o instanceof T.DirectionalLight && !o.castShadow) grade(o.color, 0xbac8e7)
    if (o instanceof T.Sprite && o.position.length() > 150) grade(o.material.color, 0x779aca)
    if (o instanceof T.Mesh && o.material instanceof T.MeshBasicMaterial) {
      if (o.name.startsWith('Horizon · ')) grade(o.material.color, 0x596b8b)
      else if (o.material.map?.name === s.light) grade(o.material.color, 0x35568a)
      else if (o.position.length() > 150) grade(o.material.color, 0xe4f3ff, 2.4)
    }
  }
  return (dark: number) => {
    for (const [color, daylight, moon] of palette) color.lerpColors(daylight, moon, dark)
    s.scene.environmentIntensity = lerp(.68, .31, dark)
  }
}

function lightRig(s: Stage, lamp: T.SpotLight, v: Visit, sky?: ReturnType<typeof moonlight>) {
  // Called at the first actual script sample, after illuminate has installed
  // the shared directional shadow map. The ray marcher tests both sources.
  const sun = s.scene.children.find((o): o is T.DirectionalLight => o instanceof T.DirectionalLight && o.castShadow)!
  const bounce = s.scene.children.find((o): o is T.HemisphereLight => o instanceof T.HemisphereLight)!
  const air = scatter(s, lamp, sun, false)
  const warm = sun.color.clone(), moon = new T.Color(0xa6cdff)
  const light = bounce.color.clone(), night = new T.Color(0x688fb8)
  const sea = !!sky
  const nightWatch = v.beat === 'allies' ? [
    at(10, 1, 'dreadful fate'), at(10, 1, 'All night'), at(10, 1, 'awaiting'), at(10, 1, 'Even by day'),
  ] as const : undefined
  const attack = v.beat === 'sides' ? at(7, 17, 'night attack') : undefined
  const grade = nightWatch || attack ? nightfall(s) : undefined
  const intensity = sea ? 1.49 : s.late ? 1.31 : 3.74
  return (time: number, p: number) => {
    let dark = 0
    if (nightWatch) dark = hold(p, ...nightWatch)
    if (attack) dark = smoothstep(p, attack - .148, attack)
    grade?.(dark)
    const cloud = sky?.(time, p) ?? 1
    // Fitful moonlight and a watch that lasts into daylight both reverse
    // on a seek; never use time since the entrance for those transitions.
    sun.color.lerpColors(sea ? moon : warm, moon, dark)
    sun.intensity = lerp(intensity, 1.17, dark) * cloud
    bounce.color.lerpColors(light, night, dark)
    bounce.intensity = lerp(s.late ? 1.45 : 1.09, 1.48, dark)
    lamp.intensity = (sea ? 21 : s.late ? 26 : 18 + 8 * dark) * (1 + .026 * sin(time * 3.08))
    s.exposure = lerp(s.late ? 1.18 : 1.05, 1.19, dark)
    air.uniforms.airTime.value = time
    air.uniforms.medium.value.set(sea ? .0054 : s.late ? .0062 : lerp(.0046, .0062, dark), 0)
  }
}

export function lighting(s: Stage, v: Visit, site: Site) {
  const east = site === 'glade' || site === 'gulch' || site === 'canopy'
  const at: P = [east ? 2.3 : -2.3, 4.84, 4.36]
  lantern(s, site, at)
  const lamp = s.practical('Neverwood · the light in the flower', {
    at, aim: [0, .76, .82], near: .4, angle: 1.28, range: 22,
    color: site === 'shore' ? 0xb6dcff : 0xffd391, intensity: 24,
  }) as T.SpotLight
  const sky = site === 'shore' ? moonlight(s) : undefined
  let sample: ReturnType<typeof lightRig>
  s.script!.details.push((time, line) => {
    sample ??= lightRig(s, lamp, v, sky)
    sample(time, line - v.chapter * 10000)
  })
}
