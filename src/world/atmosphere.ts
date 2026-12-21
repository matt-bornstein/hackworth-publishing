import * as T from 'three'
import type { Stage } from './stage'
import { horizons } from './horizons'
import { half, mesh, PI, put, random, spark, surfacesReady, texture } from './workshop'
export { water } from './ripples'

// Color, strength and altitude of the key; hemisphere bounce; horizon haze;
// horizontal coordinate of the light source in each equirectangular sky.
const moods = {
  sun:     { key: 0xffefd6, power: 3.1, alt: 1.12, fill: 0xc5e3fb, sky: 0xffffff, haze: 0xc6d8db, u: 153 },
  morning: { key: 0xffd09a, power: 3.1, alt: .48,  fill: 0xcce4ff, sky: 0xfff0e4, haze: 0xe6caa5, u: 151 },
  dusk:    { key: 0xffc17d, power: 3.5, alt: .36,  fill: 0xb0d4fb, sky: 0xffe9cf, haze: 0xe3b599, u: 162 },
  blue:    { key: 0xffbf97, power: 1.4, alt: .31,  fill: 0x719cd4, sky: 0x9ab1f4, haze: 0x5d7295, u: 149 },
  night:   { key: 0xa7cbff, power: .98, alt: .63,  fill: 0x5179aa, sky: 0x35568a, haze: 0x172b43, u: 156 },
  rain:    { key: 0xe6e3d8, power: 1.2, alt: .82,  fill: 0xd4dce2, sky: 0xcdd3d9, haze: 0x9eaaab, u: 148 },
}

function bearing(stage: Stage) {
  return stage.id === 'west' ? -.248 : -.58
}

// Move the shadow camera's footprint across the larger grounds instead of
// stretching each texel fourfold. Quantize the translation in light space
// so the shadow of e.g. a balustrade doesn't shimmer as one walks past it.
function shadowWindow(stage: Stage, key: T.DirectionalLight) {
  const axis = stage.sun
  const across = new T.Vector3(axis.z,0,-axis.x).normalize()
  const up = new T.Vector3().crossVectors(axis,across)
  const cell = key.shadow.camera.right*2/key.shadow.mapSize.width
  const distance = key.position.length()
  const snap = (x: number) => Math.round(x/cell)*cell
  stage.focusShadows = eye => {
    key.target.position.copy(across).multiplyScalar(snap(eye.dot(across)))
      .addScaledVector(up,snap(eye.dot(up)))
      .addScaledVector(axis,Math.round(eye.dot(axis)))
    key.position.copy(key.target.position).addScaledVector(axis,distance)
  }
}

export function illuminate(stage: Stage) {
  const { scene, inside, late, light } = stage
  const mood = moods[light]
  const dust = stage.id === 'ashes' || stage.id === 'walk'
  const backdrop = horizons(stage)
  const ocean = backdrop==='underwater', desert = backdrop==='desert'
  const darkSky = backdrop==='cave' || backdrop==='custom' || ocean
  const sky = texture(light)
  const tint = ocean ? late ? 0x031620 : 0x57bfbf : darkSky ? 0x010611 :
    desert && !late ? 0xffdcc2 : mood.sky
  const heaven = mesh(scene, new T.SphereGeometry(220, 80, 48),
    new T.MeshBasicMaterial({ map: darkSky ? null : sky, color: tint,
      side: T.BackSide, fog: false, toneMapped: false }), 0, 0, 0)
  heaven.castShadow = false
  heaven.rotation.y = Math.atan2(bearing(stage), -1) + half - 2 * PI * mood.u / 256
  stage.cast.push(surfacesReady().then(() => {
    if (!sky.image) return
    const c = document.createElement('canvas')
    c.width = 768
    c.height = 384
    c.getContext('2d')!.drawImage(sky.image as HTMLImageElement, 0, 0, 768, 384)
    const env = new T.CanvasTexture(c)
    env.colorSpace = T.SRGBColorSpace
    env.mapping = T.EquirectangularReflectionMapping
    scene.environment = env
  }))
  scene.environmentIntensity = darkSky ? .16 : inside ? .35 : late ? .28 : .68
  const haze = ocean ? 0x0a344b : darkSky ? 0x080e1b : desert && !late ? 0xebae7c : mood.haze
  scene.background = new T.Color(haze)
  // Dust and rainfall remain visible as local particles. Keep the silhouette
  // of even the far rail yards readable through them: at 40 m the exponential
  // mix is ~13% in the valley and just 3% in clear weather.
  scene.fog = new T.FogExp2(dust ? 0xa89a85 : haze,
    ocean ? .0095 : darkSky ? .0035 : dust ? .0094 : light === 'rain' ? .0069 : late ? .0052 : .0044)
  // The visible fixtures now provide the interior key. Keep a little sky
  // bounce in the shadows, without washing them out with a ceiling fill.
  scene.add(new T.HemisphereLight(ocean ? 0x9de9ff : mood.fill, ocean ? 0x164769 : late ? 0x74533e : 0xc2976d, inside ? .68 : 1.36))
  const sun = new T.DirectionalLight(ocean ? 0x8ce9ff : mood.key, mood.power)
  // The sky disk, water highlights and lens shafts share the direction of
  // the light that actually projects the shadows, including through windows.
  if (inside) sun.position.set(-7, 7.8, -33)
  else sun.position.set(bearing(stage), mood.alt, -1).normalize().multiplyScalar(36)
  stage.sun.copy(sun.position).normalize()
  sun.castShadow = true
  const reach = inside ? 8 : 18
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: .1, far: 80 })
  sun.shadow.camera.updateProjectionMatrix()
  sun.shadow.mapSize.setScalar(inside ? 3072 : 4096)
  sun.shadow.bias = -.000083
  sun.shadow.normalBias = inside ? .006 : .009
  sun.shadow.radius = light === 'rain' ? 7 : 3.65
  scene.add(sun, sun.target)
  shadowWindow(stage,sun)
  const bounce = new T.DirectionalLight(ocean ? 0xa0ebf1 : inside ? 0xffe3be : 0xffe3c7, inside ? .64 : late ? .21 : .42)
  put(scene, bounce, 5, 3, 6)
  stage.exposure = late ? 1.12 : 1.04
  if (!darkSky && !inside && light !== 'rain' && light !== 'blue') {
    const along = stage.sun.clone().multiplyScalar(164)
    const luminous = new T.Color(late ? 0xe4f3ff : 0xffdd91).multiplyScalar(late ? 2.4 : 8)
    const disk = new T.MeshBasicMaterial({ color: luminous, fog: false })
    mesh(scene, new T.SphereGeometry(late ? 1.944 : 1.788, 32, 16), disk, along.x, along.y, along.z)
    const flare = spark(scene, along.x, along.y, along.z, late ? 0x96d6ff : 0xffbd6a, late ? 44 : 81, late ? .336 : .57)
    flare.material.fog = false
    if (late) {
      const rand = random(419)
      const stars = new Float32Array(2148)
      for (let i = 0; i < stars.length; i += 3) {
        const yaw = rand() * 2*PI, y = rand() * .89 + .073
        const r = Math.sqrt(1-y*y)
        stars.set([190*r*Math.sin(yaw), 190*y, 190*r*Math.cos(yaw)],i)
      }
      const geo = new T.BufferGeometry()
      geo.setAttribute('position',new T.BufferAttribute(stars,3))
      scene.add(new T.Points(geo,new T.PointsMaterial({
        size: 1.27, color: 0xfff2db, sizeAttenuation: false, transparent: true, opacity: .547, fog: false,
      })))
    }
  }
  if (!darkSky) particles(stage, dust ? 'dust' : stage.id === 'winter' ? 'snow' : light === 'rain' ? 'rain' : 'motes')
}

function particles(stage: Stage, mode: 'rain' | 'dust' | 'motes' | 'snow') {
  const rand = random(225)
  const rain = mode === 'rain'
  const snow = mode === 'snow'
  const gentle = mode === 'motes'
  const geo = new T.BufferGeometry()
  const [left,right,back,front] = stage.bounds
  const width = Math.max(stage.inside && gentle ? 9 : 29,right-left+3)
  const depth = Math.max(stage.inside && gentle ? 9 : 29,front-back+3)
  const area = width*depth/(stage.inside && gentle ? 81 : 841)
  const count = Math.ceil((rain ? 1700 : gentle ? 135 : 690)*Math.min(6,area))
  const height = stage.inside && gentle ? 4 : 10
  const behind = (stage.inside || stage.shelter) && (rain || snow)
  const v = new Float32Array(count * (rain ? 6 : 3))
  for (let i = 0; i < v.length; i += rain ? 6 : 3) {
    v[i] = (left+right)*.5 + (rand() - .5) * width
    v[i + 1] = rand() * height
    v[i + 2] = (rand() - .5) * depth + (behind ? Math.min(back,-4.8)-depth/2 : (back+front)*.5)
  }
  const pos = new T.BufferAttribute(v, 3)
  geo.setAttribute('position', pos)
  const particle = rain
    ? new T.LineSegments(geo, new T.LineBasicMaterial({ color: 0xdedfe0, opacity: .23, transparent: true, depthWrite: false }))
    : new T.Points(geo, new T.PointsMaterial({
      color: snow ? 0xffffff : 0xffdeb0, size: gentle ? .019 : .043,
      opacity: snow ? .83 : gentle ? .47 : .35, transparent: true, depthWrite: false,
    }))
  stage.live.add(particle)
  stage.ticks.push((t, _, dt) => {
    particle.position.x = Math.sin(t * .25) * .7
    for (let i = 0; i < v.length; i += rain ? 6 : 3) {
      v[i + 1] = (v[i + 1] + height - dt * (rain ? 8.4 : snow ? .56 : .039)) % height
      if (rain) {
        v[i + 3] = v[i] - .029
        v[i + 4] = v[i + 1] + .21
        v[i + 5] = v[i + 2]
      }
    }
    pos.needsUpdate = true
  })
}
