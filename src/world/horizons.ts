import * as T from 'three'
import type { Light } from '../story/settings'
import type { Stage } from './stage'
import { group, half, PI, texture } from './workshop'
import { vista } from './vistas'

type Plate = 'estate' | 'fields' | 'sound' | 'roofs' | 'towers' | 'valley' | 'village' | 'snow' | 'superior' | 'pacific'
const circle = 2 * PI

// Linear-light print exposure, tint of the aerial perspective, window light.
// Unlike fogging a distant cylinder, this preserves contrast as the camera
// moves. Only the glass paintings have baked air; the models use scene fog.
const stock: Record<Light, { exposure: [number, number, number], air: number, lamps: number }> = {
  sun:     { exposure: [1.29, 1.24, 1.16], air: 0x95b0c0, lamps: 0 },
  morning: { exposure: [1.26, 1.04, .86],   air: 0xe0b793, lamps: .072 },
  dusk:    { exposure: [1.02, .667, .492],  air: 0xd3947a, lamps: .414 },
  blue:    { exposure: [.271, .304, .498],  air: 0x63779a, lamps: 1.16 },
  night:   { exposure: [.081, .119, .219],  air: 0x243a59, lamps: 1.67 },
  rain:    { exposure: [.732, .782, .808],  air: 0x98a3ac, lamps: .139 },
}

function paint(s: Stage, plate: Plate, distance: number) {
  const map = texture(`matte-${plate}`)
  map.wrapT = T.ClampToEdgeWrapping
  const stockColor = stock[s.light]
  const air = new T.Color(plate === 'valley' ? 0xa98f79 : stockColor.air)
  const lit = s.id === 'beach' ? .25 : 1
  const mat = new T.MeshBasicMaterial({
    name: `Glass matte · ${plate}`, map, fog: false, side: T.DoubleSide,
    color: new T.Color(...stockColor.exposure), alphaTest: .28,
  })
  // The alpha channel carries two masks: clear glass is 0, the body of
  // the painting is 144, and tiny hand-placed window lights are 196–255.
  mat.onBeforeCompile = shader => {
    shader.uniforms.printAir = { value: new T.Vector4(air.r,air.g,air.b,distance) }
    shader.uniforms.windowGain = { value: lit * stockColor.lamps }
    shader.fragmentShader = `
      uniform vec4 printAir;
      uniform float windowGain;
    ` + shader.fragmentShader.replace('#include <map_fragment>', `
      #include <map_fragment>
      float lampInk = clamp((diffuseColor.a * 255. - 145.) / 110., 0., 1.);
      float airDepth = printAir.a * (1. - .36 * vMapUv.y);
      diffuseColor.rgb = mix(diffuseColor.rgb, printAir.rgb, airDepth);
      diffuseColor.rgb += lampInk * windowGain * vec3(1., .491, .149);
    `)
  }
  mat.customProgramCacheKey = () => 'keyed-glass'
  return mat
}

type Sweep = {
  center?: number
  arc?: number
  floor?: number
  offset?: number
  reverse?: boolean
  air?: number
}

// Paintings are curved in world space, not attached to the viewer. The
// nearer one occludes the rear one with parallax; both render in the water
// and the reflection probe. Bury the foot of each flat below the model set.
function cyclorama(s: Stage, plate: Plate, radius: number, height: number, copies: number, options: Sweep = {}) {
  const { center = 0, arc = circle, floor = -1.6, offset = .5, reverse, air = .152 } = options
  const geometry = new T.PlaneGeometry(1, 1, 176, 2)
  const { uv, position } = geometry.attributes
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i), v = uv.getY(i)
    const heading = center + (u - .5) * arc
    const t = Math.min(u, 1-u)
    const ends = arc === circle ? 1 : T.MathUtils.smoothstep(t, 0, .094)
    const top = height * (.953 + .047 * Math.sin(heading*4))
    const y = floor + (v === 1 ? top : v === 0 ? -34 : 0) - (1-ends) * (top+3)
    position.setXYZ(i, radius * Math.sin(heading), y, -radius * Math.cos(heading))
    uv.setXY(i, offset + (u-.5) * copies * (reverse ? -1 : 1), v === 1 ? 1 : .002)
  }
  const flat = new T.Mesh(geometry, paint(s,plate,air))
  flat.name = `Horizon · ${plate}`
  s.scene.add(flat)
  return flat
}

// The moving rail and road sets have their own coordinates. Let the far
// village drift laterally past the windows, not rotate around the viewer.
function roadside(s: Stage, train: boolean) {
  const frame = group(s.scene,0,train ? -1.19 : 0,0,train ? half : 0)
  const mat = paint(s,'village',.144)
  mat.map!.repeat.x = 2
  const width = 274
  for (const k of [-1,1]) {
    const geo = new T.PlaneGeometry(width, 31, 56, 1)
    const p = geo.attributes.position
    for (let i=0; i<p.count; i++) {
      const u = geo.attributes.uv.getX(i)
      const fade = T.MathUtils.smoothstep(Math.min(u,1-u),0,.239)
      p.setY(i,p.getY(i) - (1-fade)*29)
    }
    const flats = new T.Mesh(geo,mat)
    flats.name = 'Horizon · passing village'
    flats.position.set(0,12,k*84)
    frame.add(flats)
  }
  s.ticks.push(time => { mat.map!.offset.x = (time * (train ? 12.37 : 7.94) * 2 / width) % 1 })
}

function sound(s: Stage, east: boolean) {
  const ground = s.id === 'shirts' ? -4.26 : s.inside ? -1.16 : -.44
  cyclorama(s,'fields',165,32,2,{offset:.691, floor:ground-4, air:.245})
  cyclorama(s,'sound',108,22,1.19,{center:0, arc:PI*1.23, floor:ground-.16, offset:east ? .602 : .116, air:.096})
  cyclorama(s,'estate',69,24,1.24,{center:PI, arc:PI*1.11, offset:east ? .754 : .262, air:.062})
}

function city(s: Stage, riverside = false) {
  const floor = riverside ? -11 : -4
  cyclorama(s,'towers',156,riverside ? 97 : 100,1,{offset:riverside ? .113 : .051, floor, air:.205})
  cyclorama(s,'roofs',101,33,3,{offset:.88, floor, air:.12})
}

/** One setting can share a building with another while looking out onto
 * a completely different prospect. Direction is relative to the set, not
 * the camera: theta zero looks down -Z, through the main bank of windows.
 */
export function horizons(s: Stage) {
  if ('volume' in s.setting) {
    const { horizon } = s.setting
    if (horizon==='custom') return 'custom'
    if (horizon==='village' || horizon==='fields' || horizon==='snow') {
      cyclorama(s,horizon==='snow'?'snow':'fields',158,42,2,{floor:-2.4,air:.24})
      if (horizon==='village') cyclorama(s,'village',91,27,3,{floor:-2,offset:.237,air:.14})
      return
    }
    vista(s,s.setting)
    if (horizon==='coast') {
      cyclorama(s,'pacific',128,26,1,{center:-1.04,arc:2.38,floor:-.87,air:.23})
      cyclorama(s,'superior',106,21,1,{center:1.79,arc:2.84,floor:-1.14,air:.17})
    }
    return horizon
  }
  const { id } = s.setting
  switch (id) {
    case 'lift': return // The closed cab has no exterior sightlines.
    case 'ashes': case 'garage': case 'upstairs': case 'walk': case 'crowd':
    case 'wilson': case 'accident': case 'fuel':
      cyclorama(s,'towers',164,48,1,{offset:.257,air:.344})
      cyclorama(s,'valley',91,37,2,{offset:.24,air:.159})
      break
    case 'bridge': case 'homeward':
      city(s,true)
      cyclorama(s,'valley',97,31,1,{center:PI,arc:PI*.89,offset:.231,floor:-11,air:.148})
      break
    case 'avenue': case 'taxi': case 'apartment': case 'mckee': case 'jordan':
    case 'plazaTea': case 'plaza': case 'club': case 'cellar': case 'penn':
    case 'bonds': case 'phone': case 'october': case 'office': case 'astoria': case 'park':
      city(s)
      break
    case 'train': case 'louisville': case 'driving': case 'ride': case 'pursuit':
      cyclorama(s,'fields',170,37,2,{offset:.694,air:.23})
      roadside(s,id === 'train' || id === 'louisville')
      break
    case 'winter':
      cyclorama(s,'snow',97,35,3,{offset:.17,air:.119})
      break
    case 'roadster': case 'fay': case 'kiss': case 'bridal': case 'parting': case 'cemetery':
      cyclorama(s,'fields',155,43,2,{air:.236})
      cyclorama(s,'village',78,22,3,{offset:.163,air:.108})
      break
    case 'cody': case 'coast': {
      const lake = id === 'cody'
      const plate = lake ? 'superior' : 'pacific'
      // An open seaway framed by two headlands, with one receding into the other.
      cyclorama(s,plate,103,26,1,{center:-.94,arc:2.61,floor:-.56,air:.112})
      cyclorama(s,plate,159,19,.81,{center:1.636,arc:2.312,floor:-.68,reverse:true,air:.213})
      cyclorama(s,lake ? 'fields' : 'estate',99,28,1.087,{center:PI,arc:PI*1.01,air:.151})
      break
    }
    case 'east': case 'supper': case 'veranda': case 'parlor': case 'crimson':
    case 'sound': case 'lunch': case 'salon':
      sound(s,true)
      break
    case 'west': case 'cottage': case 'light': case 'rolls': case 'invitation':
    case 'arrival': case 'garden': case 'silent': case 'beach': case 'library':
    case 'calls': case 'schedule': case 'singing': case 'gallery': case 'piano':
    case 'riders': case 'sleepless': case 'dawn': case 'father': case 'shirts':
      sound(s,false)
      break
    default:
      cyclorama(s,'fields',151,42,2,{offset:.612,air:.21})
      cyclorama(s,'estate',71,23,3,{offset:.105,air:.087})
  }
}
