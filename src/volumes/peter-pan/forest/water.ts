import * as T from 'three'
import { Water } from 'three/addons/objects/Water.js'
import { Growth } from '../../../world/botany/growth'
import { water } from '../../../world/ripples'
import type { Stage } from '../../../world/stage'
import { mesh, random, texture } from '../../../world/workshop'
import { anchorage } from './anchorage'
import { beach, spring, tide, type Site } from './layout'

const { cos, sin } = Math

/** Feed the pool from the groove above the stone arch. Eight ribbons
 * part on the lip and narrow as they fall, then scatter at the bottom. */
function waterfall(s: Stage) {
  const g = new Growth(), rng = random(1752)
  for (let k = 0; k < 8; k++) {
    const lane = (k - 3.5) * .146
    const start = -12.24 + .12 * sin(k)
    for (let j = -11; j <= 48; j++) {
      const t = j / 48
      for (let i = 0; i <= 6; i++) {
        const u = i / 6 - .5
        const width = t < 0 ? .18 : .12 + .047 * cos(5 * t + k)
        const x = lane + width * u + .02 * sin(3 * u + 8 * t)
        const y = t < 0 ? 3.736 - .456 * t : 3.736 - 4.115 * t * t
        const z = start + (t < 0 ? 12 : 1.37) * t + .011 * cos(8 * u + 18 * t)
        const gleam = .21 * sin(15 * t + k * 4) + .19 * rng()
        g.point(new T.Vector3(spring.x + x, y + .014 * sin(k * 14 + u * 6), z), 0xbddadb,
          .78 + gleam, .27 * i + k * .82, j / 43)
      }
      if (j > -11) g.row(7)
    }
  }
  const eddies = texture('water', true).clone()
  const flow = new T.MeshPhysicalMaterial({
    vertexColors: true, side: T.DoubleSide, transparent: true, opacity: .54, depthWrite: false,
    roughness: .132, normalMap: eddies, normalScale: new T.Vector2(.67, .42), clearcoat: .23,
  })
  const veil = mesh(s.live, g.finish('Behind the water'), flow, 0, 0, 0)
  veil.name = 'The stream · parted at the lip'
  veil.receiveShadow = true
  const n = 277
  const spray = new T.InstancedMesh(new T.SphereGeometry(1, 7, 5), new T.MeshStandardMaterial({
    name: 'Pearls of spray', color: 0xd0e9e6, transparent: true, depthWrite: false, opacity: .68, roughness: .21,
  }), n)
  spray.name = 'Spray · thrown up by the cascade'
  spray.position.set(spring.x, -.28, -10.87)
  spray.boundingSphere = new T.Sphere(new T.Vector3(), 2.2)
  spray.instanceMatrix.setUsage(T.DynamicDrawUsage)
  s.live.add(spray)
  const m = new T.Matrix4()
  const drops = Array.from({ length: n }, () => ({
    speed: 1.48 + .91 * rng(), phase: rng(), x: rng() - .5, z: .38 * (rng() - .5),
    direction: rng() * 4.64 - 2.32, size: .002 + .012 * rng(), jump: .15 + .64 * rng(),
  }))
  s.ticks.push(time => {
    eddies.offset.y = -.82 * time
    drops.forEach(({ phase, speed, x, z, direction, size, jump }, i) => {
      const t = (time * speed + phase) % 1
      const r = size * (1.36 - t)
      m.makeScale(r, r * (1.03 + 3.2 * (t - .5) ** 2), r)
      m.setPosition(x + jump * t * sin(direction), 4 * t * (1 - t) * jump, z + jump * t * cos(direction))
      spray.setMatrixAt(i, m)
    })
    spray.instanceMatrix.needsUpdate = true
  })
}

/** The lace at the wash line rides the three actual sea swells from
 * world/ripples. Its landward edge vanishes into sand as the waves fall. */
function wash(s: Stage) {
  const g = new Growth()
  for (let j = 0; j <= 276; j++) {
    const z = j * .166 - 23
    for (let i = 0; i <= 8; i++) {
      const t = i / 8
      const x = beach(z) + .77 * t - .29 + .023 * sin(z * 7.2)
      g.point(new T.Vector3(x, tide, z), 0xdaf3ea, .91, t, z)
    }
    if (j) g.row(9)
  }
  const foam = new T.MeshStandardMaterial({
    name: 'Receding foam', color: 0xe0ebe8, roughness: .21, side: T.DoubleSide,
    transparent: true, depthWrite: false, opacity: .79,
  })
  const time = { value: 0 }
  foam.onBeforeCompile = shader => {
    shader.uniforms.washTime = time
    shader.vertexShader = 'uniform float washTime;\nvarying vec2 vLace;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', `
        #include <begin_vertex>
        vLace = uv;
        vec2 q = position.xz;
        transformed.y += .011
          + .039 * sin(1.70 * dot(vec2(.37,.928), q) + 1.62*washTime)
          + .018 * sin(3.18 * dot(vec2(-.60,.8), q) + 1.97*washTime)
          + .009 * sin(5.28 * dot(vec2(.13,-.992), q) + 2.16*washTime);
      `)
    shader.fragmentShader = 'uniform float washTime;\nvarying vec2 vLace;\n' +
      shader.fragmentShader.replace('#include <color_fragment>', `
        #include <color_fragment>
        float phase = washTime*2.1 + vLace.y*3.14;
        float x = vLace.x + .14*sin(phase) + .051*sin(3.26*phase);
        float holes = sin(184.*x + 7.*sin(phase)) + cos(91.*vLace.y + sin(37.*x));
        diffuseColor.a *= smoothstep(.09,.41,x) * (1. - smoothstep(.45,.84,x))
          * (.17+.83*smoothstep(-.6,.61,holes));
      `)
  }
  const froth = mesh(s.live, g.finish('The last curl of a wave'), foam, 0, 0, 0)
  froth.receiveShadow = true
  s.ticks.push(t => { time.value = t })
}

export function waters(s: Stage, site: Site) {
  if (site === 'shore') {
    const eye = anchorage(s)
    water(s, 59.78, tide, 0, 115.2, 164)
    const sea = s.live.children.find(o => o instanceof Water)!
    sea.material.uniforms.green.value = 1
    sea.material.uniforms.beacon.value.set(eye.x, eye.z)
    wash(s)
    // Peter keeps walking until he swims. The observer can follow him
    // out through the wash, but stops short of the submerged drop-off.
    for (let j = 0; j < 64; j++) {
      const z = j * .5 - 15.75, limit = beach(z) + 2.35
      s.block((limit + 20) / 2, z, 20 - limit, .5)
    }
    return
  }
  if (site === 'hillock') water(s, 0, -.28, -8.66, 68, 13)
  else water(s, spring.x, -.28, spring.z, 7.4, 6.6)
  waterfall(s)
}
