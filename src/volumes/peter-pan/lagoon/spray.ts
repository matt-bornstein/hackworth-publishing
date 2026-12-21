import * as T from 'three'
import type { Stage } from '../../../world/stage'
import { group, mesh, random } from '../../../world/workshop'
import { waves, type Field } from './water'

const { PI, sin, cos, abs, min, max } = Math

// Each strip has an irregular edge and a fading skirt. Project the whole
// strip on the displaced water, not on the mirror camera's flat plane.
function froth(field: Field, bow: boolean) {
  const mat = new T.MeshStandardMaterial({
    name: 'Sea froth', color: 0xe0f7f8, roughness: .21, vertexColors: true,
    side: T.DoubleSide, transparent: true, depthWrite: false,
  })
  mat.forceSinglePass = true
  mat.customProgramCacheKey = () => bow ? 'bow-waves' : 'ring-waves'
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, field)
    shader.vertexShader = waves + '\n' + shader.vertexShader.replace('#include <project_vertex>', /* glsl */`
      vec4 start = modelMatrix*vec4(transformed,1.);
      transformed.y += swell(start.xz).x/max(.0001,length(modelMatrix[1].xyz));
      ${bow ? `transformed.y += .009*sin(uv.x*47.-time*8.);` : ''}
      #include <project_vertex>`)
  }
  return mat
}

function sheet(form: 'wake' | 'crown' | 'ring') {
  const geo = new T.PlaneGeometry(1, 1, form === 'wake' ? 66 : 160, 12)
  const { uv, position } = geo.attributes
  const color = new T.BufferAttribute(new Float32Array(position.count * 4), 4)
  for (let i = 0; i < position.count; i++) {
    const u = uv.getX(i), v = uv.getY(i), a = 2 * PI * u
    const spray = .74 + .17 * sin(a * 37 + 1.5 * cos(a * 7)) + .09 * cos(a * 13)
    const ridge = sin(PI * v)
    let alpha: number
    if (form === 'wake') {
      const ripple = (.5 + .5 * cos(6 * PI * v - 8 * u)) ** 3
      position.setXYZ(i, .097 + .43 * u + (.081 + .22 * u) * v,
        .006 + .034 * ripple * (1-u), .025 - u * 1.69)
      alpha = ridge * (.26 + .74 * ripple) * sin(PI * u) ** .6
    } else {
      const crown = form === 'crown'
      const r = (crown ? .21 + .176 * v ** 2 : .71 + .29 * v) * (.97 + .04 * spray)
      const tongue = (.5 + .5 * cos(13 * a + sin(a * 3))) ** 3
      const band = (.5 + .5 * sin(13 * v)) ** 2
      position.setXYZ(i, r * sin(a), crown ? v * (.37 + .41 * tongue) * spray : .004 + .036 * band, r * cos(a))
      alpha = crown ? (1 - v ** 4) * (.54 + .46 * tongue) : ridge * (.108 + .89 * band)
    }
    color.setXYZW(i, .75 + .21 * spray, .87 + .12 * spray, 1, alpha * spray)
  }
  geo.setAttribute('color', color)
  geo.computeVertexNormals()
  return geo
}

export function spray(s: Stage, field: Field) {
  const root = group(s.live)
  root.name = 'Lagoon · wash at the waterline'
  s.script!.details.push(() => { root.position.y = field.seaHeight.value })
  // Build lazily: only a subset of the scenes has rowing or swimming.
  let fan: T.BufferGeometry | undefined
  let rim: T.BufferGeometry | undefined
  let wave: T.BufferGeometry | undefined
  let drop: T.BufferGeometry | undefined
  const wet = new T.MeshPhysicalMaterial({
    name: 'Spray', color: 0xb9eeff, roughness: .054, ior: 1.333, clearcoat: .5,
    envMapIntensity: 2.4, transparent: true, depthWrite: false, opacity: .76,
  })
  const rng = random(63109)
  const jets = Array.from({ length: 92 }, () => ({
    a: rng()*2*PI, radial: .31 + rng()*1.62, up: 1.56 + rng()*2.46, size: .003 + rng()**2*.017,
  }))

  function splash() {
    const burst = group(root)
    burst.name = 'Lagoon · impact'
    burst.visible = false
    const crown = mesh(burst, fan ??= sheet('crown'), froth(field, false), 0, 0, 0)
    const ring = mesh(burst, rim ??= sheet('ring'), froth(field, false), 0, 0, 0)
    const beads = new T.InstancedMesh(drop ??= new T.SphereGeometry(1, 8, 6), wet, jets.length)
    beads.frustumCulled = false
    beads.instanceMatrix.setUsage(T.DynamicDrawUsage)
    burst.add(beads)
    for (const m of [crown, ring, beads]) {
      m.receiveShadow = true
      m.renderOrder = 2
    }
    const matrix = new T.Matrix4()
    return (x: number, z: number, progress: number, size = 1) => {
      burst.visible = progress > 0 && progress < 1 && size > 0
      if (!burst.visible) return
      burst.position.set(x, 0, z)
      burst.scale.setScalar(size)
      const t = .837 * progress
      const height = max(0, sin(min(1, progress*1.83)*PI))
      crown.visible = height > .01
      crown.scale.set(.64+progress, max(.01,height), .64+progress)
      crown.material.opacity = .94 * height
      const radius = .29 + 1.27 * progress ** .76
      ring.scale.set(radius, 1-progress, radius)
      ring.material.opacity = (1-progress) * min(1, progress*16)
      // Ballistic paths are evaluated from impact, with no particle history.
      let count = 0
      for (const jet of jets) {
        const y = t * (jet.up - 4.905*t)
        if (y <= 0) continue
        const r = .163 + jet.radial*t
        const h = jet.size * (1 + .49 * abs(jet.up - 9.81*t))
        matrix.makeScale(jet.size,h,jet.size).setPosition(r*sin(jet.a),y,r*cos(jet.a))
        beads.setMatrixAt(count++,matrix)
      }
      beads.count = count
      beads.instanceMatrix.needsUpdate = true
    }
  }

  function wake() {
    const vee = group(root), mat = froth(field, true)
    vee.name = 'Lagoon · bow and trailing wash'
    vee.visible = false
    for (const side of [-1, 1]) {
      const bow = mesh(vee, wave ??= sheet('wake'), mat, 0, 0, 0)
      bow.scale.x = side
      bow.renderOrder = 2
      bow.receiveShadow = true
    }
    return (x: number, z: number, yaw: number, strength: number, size = 1) => {
      vee.visible = strength > 0 && size > 0
      if (!vee.visible) return
      vee.position.set(x, 0, z)
      vee.rotation.y = yaw
      mat.opacity = min(1, strength)
      vee.scale.set(size, size * mat.opacity, size * (.42 + .58 * mat.opacity))
    }
  }

  // The ocean's regular breakers only reach the exposed face of the reef.
  for (const z of [-10.2,-7.4,-5.74,4.5,6.87,9.2]) {
    const onRock = splash()
    const x = -19.3 - 1.45*sin(.4*z)
    s.script!.details.push(t => {
      const phase = 2.03*t - .986*x - .139*z + 2.18
      onRock(x,z, T.MathUtils.euclideanModulo(phase,2*PI)/5, 1.96)
    })
  }
  return { splash, wake }
}
