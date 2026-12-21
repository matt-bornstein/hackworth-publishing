import {
  BoxGeometry, Data3DTexture, DoubleSide, LinearFilter, Mesh, RepeatWrapping, ShaderMaterial, Vector3,
  type Group, type MeshStandardMaterial,
} from 'three'
import { mix, pi, radial, sequence, tau, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { coat } from '../../amontillado/objects/bench'
import { topper } from '../props/millinery'
import { brass, carve, dye, ease, iron, pin, pins, zero } from './joinery'

const { cos, sin } = Math

// Integrate along the *local* ray through two short volumes. There is no
// view-facing chimney card. The jet can still be seen from directly above.
const vertexShader = /* glsl */`
  varying vec3 entry, eye;
  void main() {
    entry = position;
    eye = (inverse(modelViewMatrix) * vec4(0.,0.,0.,1.)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
  }`

const fragmentShader = /* glsl */`
  varying vec3 entry, eye;
  uniform highp sampler3D gust;
  uniform float phase, amount;
  void main() {
    vec3 ray = normalize(entry - eye);
    vec3 edge = step(vec3(0.),ray) - vec3(.5,0.,.5);
    vec3 span = abs(edge-entry) / max(vec3(.00001),abs(ray));
    float ds = min(span.x,min(span.y,span.z))/40.;
    float clear = 1.;
    vec3 energy = vec3(0.);
    for (int i=0; i<40; i++) {
      vec3 p = entry + (float(i)+.5)*ds*ray;
      float h = p.y;
      #ifdef SMOKE
        vec3 uv = p*vec3(.36,.65,.36) - vec3(.029,.213,.013)*phase;
      #else
        vec3 uv = p*vec3(.46,.22,.15) - vec3(.011,.371,.027)*phase;
      #endif
      vec3 eddy = textureLod(gust,uv,0.).rgb - .5;
      vec3 curl = textureLod(gust,uv*2.1 + .042*eddy,0.).bgr - .5;
      float grain = textureLod(gust,uv*5.3 + .03*curl,0.).a - .5;
      #ifdef SMOKE
        vec2 wind = vec2(.235*h+.065*sin(9.*h-2.1*phase),.071*cos(12.*h-phase))*h;
        vec2 q = p.xz - wind + (.037+.22*h)*(eddy.xz+.22*curl.yz);
        float width = .066 + h*(.151+.065*eddy.y);
        float r = length(q)/width;
        float core = 1.-smoothstep(.11,.97,r+.22*curl.x+.056*grain);
        float rim = 1.-smoothstep(.32,.491,max(abs(p.x),abs(p.z)));
        float density = core*rim*(10.+5.*eddy.y+6.*curl.z)*(1.-smoothstep(.25,.99,h));
        vec3 colour = vec3(.69,.72,.74)*(.97+.31*eddy.y+.21*grain);
      #else
        float tip = h + .28*eddy.x + .132*curl.x;
        vec2 q = p.xz + h*vec2(.14*eddy.y,.21*eddy.z);
        float r = length(q*vec2(1.9,1.36)) + .25*curl.y + .07*grain;
        float core = 1.-smoothstep(.27,.79,r+tip*.45);
        float rim = 1.-smoothstep(.38,.496,max(abs(p.x),abs(p.z)));
        float density = 9.*core*rim*(1.-smoothstep(.41,.954,tip))*(1.-smoothstep(.64,.996,h));
        float heat = 1.-smoothstep(.21,.74,tip+r*.33);
        vec3 colour = mix(vec3(3.15,.264,.033),vec3(9.2,5.18,1.42),heat);
      #endif
      float absorb = 1.-exp(-ds*density);
      energy += clear*absorb*colour;
      clear *= 1.-absorb;
    }
    float a = 1.-clear;
    if (a < .003) discard;
    gl_FragColor = vec4(energy/a,amount*a);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`

function convection(s: Stage) {
  const n = 32, rng = random(6135)
  const field = new Data3DTexture(Uint8Array.from({ length: 4 * n ** 3 }, () => 256 * rng()), n, n, n)
  field.name = 'Draught · from the fender to the hat'
  field.minFilter = field.magFilter = LinearFilter
  field.wrapS = field.wrapT = field.wrapR = RepeatWrapping
  field.needsUpdate = true
  s.cleanup.push(() => field.dispose())
  const up = new Vector3(0, 1, 0), gravity = new Vector3()
  const shape = new BoxGeometry().translate(0, .5, 0)
  return (parent: Group, smoke: boolean) => {
    const uniforms = { gust: { value: field }, phase: { value: 0 }, amount: { value: 0 } }
    const m = new Mesh(shape, new ShaderMaterial({
      vertexShader, fragmentShader, uniforms, defines: smoke ? { SMOKE: 1 } : {}, transparent: true, depthWrite: false,
    }))
    m.name = smoke ? 'A brave jet · the Sunday chimney' : 'Resin fire · tongues between the billets'
    m.position.set(0, smoke ? -.014 : .153, smoke ? 0 : -.021)
    parent.add(m)
    return (phase: number, amount: number) => {
      m.visible = amount > 0
      uniforms.phase.value = phase
      uniforms.amount.value = smoke ? .84 * Math.sqrt(amount) : amount
      const size = .162 + .838 * amount
      if (smoke) m.scale.set(.38 + .49 * size, 1.09 * size, .38 + .49 * size)
      else m.scale.set(.558, .32 * size * (1 + .087 * sin(19.1 * phase)), .235)
      parent.updateWorldMatrix(true, false)
      const e = parent.matrixWorld.elements
      m.quaternion.setFromUnitVectors(up, gravity.set(e[1], e[5], e[9]).normalize())
    }
  }
}

function lamp(s: Stage, root: Group) {
  const pendant = pin(root, 'The story light · hook', 0, 2.49, .24)
  const g = pin(pendant, 'A lantern of horn', 0, -.387)
  const skin = coat('wax').clone()
  skin.emissive.setHex(0xff9d34)
  skin.side = DoubleSide
  const at = (angle: number, t: number): P => {
    const r = .081 + .026 * sin(pi * t) + .0021 * sin(23 * angle + 3 * t)
    return [r * sin(angle), .172 * t - .086, r * cos(angle)]
  }
  carve(g, 'Horn panes · amber and ivory', skin, m => {
    radial(8, (angle, j) => {
      m.patch(dye(j % 2 ? 0xffdf92 : 0xffbd5f), 9, 17, (u, t) => [
        ...at(angle + u * pi / 4, t), .73 + .27 * sin(t * pi), u * .075, t * .172,
      ])
    })
  })
  carve(g, 'The night-light · hanging eyes and ventilated hood', coat('bronze'), m => {
    const bronze = dye(0x9d602d)
    for (let i = 0; i < 8; i++) {
      m.at([0, .162 + i * .031, 0], [pi / 2, 0, i % 2 ? pi / 2 : 0], () => {
        m.outline(bronze, zero, sequence(21, j => [.011 * sin(tau * j / 21), .02 * cos(tau * j / 21)]), .0026, 6)
      })
    }
    m.turn(bronze, zero, [[-.149, .005], [-.135, .026], [-.122, .027], [-.112, .021],
      [-.096, .084], [-.089, .094], [-.083, .089], [-.081, .077]], 47)
    m.turn(bronze, zero, [[.082, .096], [.087, .105], [.093, .096], [.125, .059],
      [.132, .061], [.138, .05], [.146, .01]], 53)
    for (const y of [-.086, 0, .086]) m.hoop(iron, [0, y, 0], y ? .086 : .107, .0038, 56, 8)
    radial(8, a => {
      m.tube(brass, sequence(21, j => at(a, j / 20)), [.006, .004, .006], 9)
      m.tube(iron, sequence(29, j => at(a + .39 * sin(pi * j / 28), j / 28)), .0017, 6)
      m.bead(brass, at(a, .5), .0095, 11, 6)
    })
    radial(24, a => {
      m.at([.069 * sin(a), .114, .069 * cos(a)], [0, a, 0], () => {
        m.bead(iron, zero, [.006, .006, .008])
        m.bead(brass, [0, -.218, 0], .0045)
      })
    })
  })
  const bulb = s.lightAt(0, 0, 0, 0xffc16b, 0, 3.94)
  bulb.name = 'Warmth behind the leaves'
  g.add(bulb)
  function sample(build: number, power: number) {
    const catchHook = ease(build, .82, .989)
    pendant.visible = catchHook > 0
    pendant.position.y = 2.49 - .088 * (1 - catchHook)
    pendant.rotation.z = -.28 * sin(pi * catchHook)
    bulb.intensity = (s.late ? 5.43 : 2.21) * power
    skin.emissiveIntensity = 2.44 * power
  }
  return { bulb, sample }
}

export function warmth(s: Stage, root: Group, hearth: Group, clinker: MeshStandardMaterial) {
  // Use precisely the same block, band, sweat leather and curled brim
  // that John wore. Only the small knock-out panel is missing here.
  const brim = pin(root, 'John’s hat · the brim centre')
  topper(brim)
  brim.getObjectByName('crown')!.visible = false
  const vent = pin(brim, 'Top of the chimney', 0, .166)
  const gas = convection(s), plume = gas(vent, true), flame = gas(hearth, false)
  const lantern = lamp(s, root)
  const fire = s.lightAt(0, .268, -.021, 0xff8f43, 0, 2.73)
  fire.name = 'Warmth behind the fender'
  hearth.add(fire)
  function sample(build: number, hat: number, smoke: number, power: number, t: number) {
    const up = ease(hat, 0, .376), high = ease(hat, .273, .888), seat = ease(hat, .74, 1)
    brim.visible = hat > 0 && build >= pins.door
    brim.position.set(.58 * (1 - ease(hat, .142, .785)), 1.46 + 1.59 * up + .055 * sin(pi * high) - .28 * seat,
      mix(1.78, -.8, high))
    brim.rotation.set(.173 * sin(tau * hat), .463 * sin(pi * high), -.235 * sin(pi * up))
    const pulse = 1 + .079 * sin(9.33 * t + sin(5.14 * t)) + .028 * cos(21.14 * t)
    const burn = power * ease(build, .82, 1)
    const light = burn * (1 + .14 * (pulse - 1))
    const draught = ease(hat, .931, 1)
    lantern.sample(build, light)
    fire.intensity = 1.37 * burn * draught * pulse
    clinker.emissiveIntensity = 2.85 * burn * draught * pulse
    flame(t, burn * draught)
    plume(t, smoke * draught)
    return light * (s.late ? .975 : .174)
  }
  return { brim, vent, fire, lamp: lantern.bulb, sample }
}
