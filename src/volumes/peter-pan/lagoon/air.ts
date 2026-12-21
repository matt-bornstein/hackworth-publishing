import * as T from 'three'
import type { Stage } from '../../../world/stage'
import { group, mesh, random } from '../../../world/workshop'
import { scatter } from '../../amontillado/air/scatter'
import type { Visit } from '../story'
import { at } from '../time'
import type { Field } from './water'

const { smoothstep: ease, lerp } = T.MathUtils

// In this game the two ends have to stay put when one walks round them.
// Keep the spectrum in a volume of mist joining the keepers, with an
// inner supernumerary fringe and sunlit droplets falling at either end.
function rainbow(s: Stage) {
  const root = group(s.live,0,0,-1.7)
  root.name = 'Lagoon · the goals of a rainbow'
  const light = { value: 0 }, time = { value: 0 }
  const mat = new T.ShaderMaterial({
    name:'Prismatic mist', uniforms:{ light, time }, transparent:true, depthWrite:false,
    blending:T.AdditiveBlending,
    vertexShader: /* glsl */`
      varying vec3 local;
      void main() {
        local = position;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: /* glsl */`
      varying vec3 local;
      uniform float light, time;
      vec3 spectrum(float u) {
        vec3 d = (u - vec3(.78,.51,.23)) / vec3(.178,.165,.185);
        return exp(-d*d) + vec3(.34,.03,.24)*exp(-98.*(u-.16)*(u-.16));
      }
      void main() {
        float u = (length(local.xy) - .921)/.158;
        float t = 29.*local.x + 8.*local.y + 1.48*time;
        float mist = .84 + .09*sin(t) + .06*cos(t*.69+time);
        vec3 colour = spectrum(u) + .28*spectrum((u-.05)*4.);
        gl_FragColor = vec4(colour,light*mist*smoothstep(.0,.102,min(u,1.-u)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  const bow = mesh(root,new T.TorusGeometry(1,.079,30,176,Math.PI),mat,0,0,0)
  bow.scale.set(4.6,3.65,3.48)
  bow.renderOrder = 3
  const rng = random(3206), spray = new T.BufferGeometry()
  const grains = new Float32Array(840*3)
  for (let i = 0; i < grains.length; i += 3) {
    const angle = rng()**2 * .57, r = 1.07 - .14*rng()
    grains[i] = 4.6*(rng()>.5?1:-1)*r*Math.cos(angle)
    grains[i+1] = .113 + 3.65*r*Math.sin(angle)
    grains[i+2] = .67*(rng()-.5)
  }
  spray.setAttribute('position',new T.BufferAttribute(grains,3))
  const dew = new T.PointsMaterial({
    size:.017, color:0xfcf4dc, blending:T.AdditiveBlending, transparent:true, depthWrite:false,
  })
  const beads = new T.Points(spray,dew)
  beads.renderOrder = 3
  root.add(beads)
  return (t: number, p: number, tide: number) => {
    const playing = ease(p,4.47,4.62)*(1-ease(p,5.84,6))
    root.visible = playing > 0
    root.position.y = tide
    light.value = .48*playing
    time.value = t
    dew.opacity = .49*playing
    beads.position.y = .109*Math.sin(t*3.16)
  }
}

type Lamp = T.PointLight | T.SpotLight

// The stage installs these lights only after building the scenery. Bind on
// the first sample, including a direct jump to the last word of a visit.
function bindAir(s: Stage, lamp: Lamp) {
  const { children } = s.scene
  const sun = children.find((o): o is T.DirectionalLight => o instanceof T.DirectionalLight && o.castShadow)!
  const fill = children.find((o): o is T.DirectionalLight => o instanceof T.DirectionalLight && !o.castShadow)!
  const sky = children.find(o => o instanceof T.HemisphereLight)!
  const mist = scatter(s,lamp,sun,false)
  const tint = new T.Color()
  const painted: { material:T.MeshBasicMaterial; day:T.Color }[] = []
  for (const o of children) {
    if (o instanceof T.Mesh && o.material instanceof T.MeshBasicMaterial &&
      (o.name.startsWith('Horizon · ') || o.material.map?.name === s.light)) {
      painted.push({material:o.material,day:o.material.color.clone()})
    }
  }
  // The same disk is briefly the moon during the singers' recollection.
  // The later shiver, on the other hand, blots it out altogether.
  const disk: { body:T.Object3D; color:T.Color; day:T.Color }[] = []
  for (const body of children) {
    if ((body instanceof T.Sprite || body instanceof T.Mesh && body.material instanceof T.MeshBasicMaterial)
        && body.position.length()>150) {
      disk.push({body,color:body.material.color,day:body.material.color.clone()})
    }
  }
  return (t: number, dark: number, flash: number, cold: number) => {
    sun.color.setHex(0xffedd1).lerp(tint.setHex(0x9ecaff),dark)
    sun.intensity = lerp(3.55,1.18,dark) - .48*cold + .27*flash
    sky.color.setHex(0xc6f1ff).lerp(tint.setHex(0x6987bc),dark)
    sky.groundColor.setHex(0xb6bea0).lerp(tint.setHex(0x507380),dark)
    sky.intensity = lerp(1.22,1.53,dark) - .19*cold
    fill.color.setHex(0xffe4c2).lerp(tint.setHex(0xc1e3ff),dark)
    fill.intensity = lerp(.42,.25,dark)
    const dim = s.late ? 0 : dark
    for (const {material,day} of painted) material.color.copy(day).lerp(tint.setHex(0x335075),dim)
    for (const {body,color,day} of disk) {
      body.visible = dim < .48 || (cold === 0 && flash === 0)
      const moon = tint.setHex(0xa6d7ff).multiplyScalar(body instanceof T.Sprite ? .69 : 2.46)
      color.copy(day).lerp(moon,dim)
    }
    lamp.intensity = 17 + 21*dark + 1.12*Math.sin(1.81*t)
    s.exposure = 1.01 + .15*dark - .12*cold + .17*flash
    s.scene.environmentIntensity = lerp(.69,.37,dark)
    if (s.scene.fog instanceof T.FogExp2) {
      s.scene.fog.color.setHex(0xc9e4e4).lerp(tint.setHex(0x243c55),dark)
    }
    mist.uniforms.airTime.value = t
    mist.uniforms.medium.value.set(.0039+.002*dark+.001*cold,0)
  }
}

export function weather(s: Stage, v: Visit, field: Field, lamp: Lamp) {
  const play = v.beat === 'bubbles' ? rainbow(s) : undefined
  const vanish = at(8,8,'sun went away')
  const cold = at(8,8,'turning it cold')
  const pale = at(8,162,'Pale rays')
  let sample: ReturnType<typeof bindAir>
  s.script!.details.push((t,line) => {
    sample ??= bindAir(s,lamp)
    const p = line - v.chapter*10000
    const early = v.chapter === 8
    const turn = early ? ease(p,3.89,4.021)*(1-ease(p,4.32,4.47)) : 0
    const menace = early ? ease(p,vanish-.046,cold+.108)*(1-ease(p,136.16,137)) : 0
    const shiver = early ? ease(p,8.17,8.26)*(1-ease(p,8.36,8.74))
      + ease(p,163.21,163.29)*(1-ease(p,163.69,164)) : 0
    const reveal = early ? 1-ease(p,1.38,1.63) : 0
    const moon = v.chapter === 9 ? 1 - .51*ease(p,22.94,23.61) : early ? ease(p,vanish,cold) : 0
    const dark = Math.max(moon,turn,reveal*.71)
    field.night.value = dark
    field.squall.value = .22*menace + .83*shiver
    field.lunarPath.value = v.beat === 'alone' ? lerp(-14,14,ease(p,pale,162.74)) : -320
    play?.(t,p,field.seaHeight.value)
    sample(t,dark,reveal,menace)
  })
}
