import * as T from 'three'
import { Vector3 as V } from 'three'
import { atlas, Growth, pose, radial, spiral, turn } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { mesh, random, texture } from '../../../world/workshop'
import { pools } from './soundings'
import { tidalStock, type Field } from './water'

const { sin, cos, PI } = Math

/** Narrow mouths, a rolled luminous rim and a descending dark throat.
 * These cups also grow on the tips of the branching colonies. */
function pipe(g: Growth, p: V, w: number, h: number, a: number, n: number) {
  const lathe = [[.84,-.05,.47],[1.08,.27,.74],[1,.7,.97],[.83,.88,1.3],
    [.98,.956,1.7],[.94,.999,2.12],[.78,1,2.01],[.68,.937,.76],[.65,.68,.22],[.11,.6,.12]]
  for (const [j,[r,y,gain]] of lathe.entries()) {
    const at = p.clone().add(radial(a,w*y*.69,h*y))
    for (let i = 0; i <= n; i++) {
      const b = i/n * turn
      const q = at.clone().add(radial(b,r*w*(1+.09*sin(b*5+y)),y*h*.025*cos(3*b-a)))
      g.point(q, j === 4 || j === 5 ? 0xfff9c6 : 0xfff5e4,gain,b*w,y*h)
    }
    if (j) g.row(n+1,true)
  }
}

function pipes() {
  const g = new Growth(), rng = random(8912)
  for (let i = 0; i < 26; i++) {
    const a = i*spiral, reach = .195*Math.sqrt(i/26)
    pipe(g,radial(a,reach,-.061),.031+rng()*.031,.48-i*.012+rng()*.104,a,21)
  }
  return g.finish('Lagoon · luminous organ pipes')
}

function staghorn() {
  const g = new Growth(), rng = random(844)
  for (let i = 0; i < 13; i++) {
    const a = i*spiral, reach = i*.018, high = .447-i*.018
    const path = Array.from({length:8},(_,j) => {
      const t = j/7
      return radial(a+.084*sin(9*t),.037+reach*t*t,high*t-.046)
    })
    g.sweep(path,path.map((_,j) => .035-.0028*j),12,0xffe0cf,.091)
    for (let j = 2; j < 8; j++) {
      const b = a + (j%2 ? 1 : -1) * (1.2+rng()*.83)
      const q = path[j]
      const arm = [q, q.clone().add(radial(b,.047,.013)), q.clone().add(radial(b,.079,.071)),
        q.clone().add(radial(b,.088,.118))]
      g.sweep(arm,[.021,.019,.015,.014],9,0xffefe5,.082)
      pipe(g,arm[3],.017,.058,b,9)
      pipe(g,arm[2],.013,.047,b+1.46,8)
    }
  }
  return g.finish('Lagoon · staghorn branches')
}

// A sea fan forks in one plane, rather than filling a sphere like a tree.
function fan() {
  const g = new Growth(), rng = random(471)
  function fork(p: V, a: number, w: number, h: number, rank: number) {
    const path = [p]
    for (let j = 1; j <= 5; j++) {
      const b = a + .47*(rng()-.5)
      path.push(path[j-1].clone().add(new V(h*sin(b),h*cos(b),h*(rng()-.59)*.38)))
    }
    g.sweep(path,[1,.91,.84,.73,.68,.6].map(k => w*k),7,rank<3 ? 0xe1aaa3 : 0xffe4c2,.091)
    if (rank < 6) {
      fork(path[5],.82*a-.47,w*.694,h*.752,rank+1)
      fork(path[4],.71*a+.52,w*.659,h*.789,rank+1)
    }
  }
  for (const a of [-.78,0,.78]) fork(new V(0,-.064,0),a,.026,.047,0)
  return g.finish('Lagoon · gorgonian lace')
}

// Paired rest shapes share the same rows. Integrate a turning tangent so
// the holdfast never slides and the unfurling tip gains *height*, not length.
function fern(curl: number) {
  const g = new Growth()
  for (let i = 0; i < 11; i++) {
    const a = i*spiral, length = .54-.017*i, side = radial(a+PI/2)
    const p = radial(a,.031,-.041)
    for (let j = 0; j <= 31; j++) {
      const t = j/31, bend = t*(.15+.16*i) + curl*t*t*4.51
      if (j) p.add(radial(a,length*sin(bend)/31,length*cos(bend)/31))
      const w = (.032+.011*sin(i)) * (.065+sin(t*PI)**.66) * (1+.23*cos(41*t))
      for (let k = -3; k <= 3; k++) {
        const q = p.clone().addScaledVector(side,k*w/3)
        q.add(radial(a,(k*k)/9*w*.32,sin(k*1.9+t*8)*w*.31))
        g.point(q,i%3 ? 0x61b370 : 0xc4c85b, k ? .72+.61*t : 1.31,...atlas(3,k/6+.5,t))
      }
      if (j) g.row(7)
    }
  }
  return g.finish('Lagoon · unfolding sea lettuce')
}

function garden() {
  const plant = fern(1), unfurl = fern(0)
  plant.morphAttributes.position = [unfurl.attributes.position]
  plant.morphAttributes.normal = [unfurl.attributes.normal]
  return { plant, colonies: [fan(),pipes(),staghorn()] }
}

let herbarium: ReturnType<typeof garden> | undefined

export function coral(s: Stage, field: Field) {
  const rng = random(6871)
  const { plant, colonies } = herbarium ??= garden()
  const leaf = new T.MeshStandardMaterial({
    name:'plant-veins', vertexColors:true, map:texture('plant-veins'), side:T.DoubleSide, roughness:.32,
  })
  const weed: T.Mesh[] = []
  const lime = tidalStock(field,'reef',.279,.41)
  lime.emissive.set(0xaeeeff)
  const compile = lime.onBeforeCompile.bind(lime), key = lime.customProgramCacheKey()
  lime.customProgramCacheKey = () => `polyps:${key}`
  lime.onBeforeCompile = (shader, renderer) => {
    compile(shader,renderer)
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', /* glsl */`
      totalEmissiveRadiance *= vColor.rgb * (.26 + 1.23*pow(saturate(1.6*vColor.g),4.));
      #include <emissivemap_fragment>`)
  }
  const palette = [0xff5941,0x55efde,0xffab4d,0x9c85ed,0xf69aab,0xffd298]
  const lights: T.PointLight[] = []
  function bed(x: number, z: number, size: number, dense: boolean) {
    const n = dense ? 4 : 2
    for (const [index,shape] of colonies.entries()) {
      const stand = new T.InstancedMesh(shape,lime,n)
      stand.name = shape.name
      stand.castShadow = stand.receiveShadow = true
      s.fixed.add(stand)
      for (let j = 0; j < n; j++) {
        const a = (index+3*j)*turn/(3*n), r = size*(.18+.087*j)
        const p = radial(a,r).add(new V(x,0,z))
        p.y = s.heightAt(p.x,p.z)
        stand.setMatrixAt(j,pose(p,rng()*PI,0,size*(.42+.44*rng())))
        stand.setColorAt(j,new T.Color(palette[Math.floor(rng()*palette.length)]))
      }
    }
    for (let j = 0; j < n; j++) {
      const p = radial(j*spiral,size*(.21+.045*j)).add(new V(x,0,z))
      const lettuce = mesh(s.live,plant,leaf,p.x,s.heightAt(p.x,p.z),p.z)
      lettuce.name = plant.name
      lettuce.rotation.y = rng()*turn
      lettuce.scale.setScalar(size*(.87+.37*rng()))
      weed.push(lettuce)
    }
  }
  for (const [x,z] of pools) {
    bed(x,z,.67,true)
    const lamp = s.lightAt(x,-.49,z,x<0?0x61d8ff:0x7bffb2,.69,3.56)
    lamp.name = 'Lagoon · phosphorescent coral'
    lights.push(lamp)
  }
  for (const x of [-8.83,-3.12,2.88,8.92]) {
    // Against the rock jambs, clear of the homeward boat's full sweep.
    s.block(x,-9.09,2.02,1.79)
    bed(x,-9.09,1.02,true)
  }
  for (const x of [-11.63,-8.51,-5.43,4.71,7.89]) {
    for (const side of [-1,1]) bed(x,side*1.64,.72,false)
  }
  s.script!.details.push(t => {
    const dark = field.night.value
    lime.emissiveIntensity = .081+.39*dark
    lights.forEach((light,i) => { light.intensity = .27 + dark*(.64+.096*sin(1.71*t+i)) })
    const lift = .29+.51*T.MathUtils.smoothstep(field.seaHeight.value,-.4,.21)
    weed.forEach((plant,i) => {
      const flow = sin(1.33*t+.47*i)
      plant.morphTargetInfluences![0] = lift + .147*flow
      plant.rotation.z = .201*flow + .077*cos(1.71*t+.94*i)
    })
  })
}
