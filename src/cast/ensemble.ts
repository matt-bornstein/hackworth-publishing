import { MeshStandardMaterial, SkinnedMesh, type Group } from 'three'
import { brass, bronze, ebony, gilt, ivory, paint, silver, tone, type Paint } from '../furniture/finishes'
import { front, model, radial, sequence, signs, tau, type P, type Workshop } from '../furniture/workshop'
import type { Actor, Body } from './index'
import type { Stage } from '../world/stage'
import { disposeScenery, group, half } from '../world/workshop'

const { sin, cos } = Math
const skin = [0xffe9dc, 0xd9b697, 0x966b50, 0xfff6eb, 0xc98f66, 0xf9d6c1, 0x815942, 0xecbb95]
const hair = [0x6e422c, 0xe0b575, 0x3e3437, 0xefe4cf, 0x9c7764, 0x774139, 0x493731, 0xcb9981]
const ribbon = [0x233348,0x663441,0x274849,0x4d4029,0x362c32]
type Hat = 'boater' | 'felt' | 'cloche' | 'plume' | 'cap' | 'nurse' | 'wire'
const counts = new WeakMap<Stage, number>()

/** The base suits and faces stay instanced per role. Local fabric tints and
 * the pieces attached to the head joint belong to a single performer. */
export function tint(s: Stage, person: Actor, part: 'Face' | 'Hair', tint: number) {
  const mesh = person.root.getObjectByName(part)
  if (!(mesh instanceof SkinnedMesh) || !(mesh.material instanceof MeshStandardMaterial)) return
  const copy = mesh.material.clone()
  // Three.js clones uniforms in userData but not the shader hook. Dropping
  // it would restore the old baked haircut beneath a walk-on's new roots.
  copy.onBeforeCompile = mesh.material.onBeforeCompile
  copy.color.set(tint)
  mesh.material = copy
  s.cleanup.push(() => copy.dispose())
  return copy
}

function hat(m: Workshop, style: Hat, band: Paint, crown: Paint) {
  const cloche = style==='cloche', straw = style==='boater'
  const rx = cloche ? .111 : .096, squash = cloche ? 1.14 : 1.243
  const brim = cloche ? .136 : straw ? .168 : .149
  const profile = (a: number, r: number, above: number): P => {
    const reach = rx + (brim-rx)*r
    const droop = cloche ? -.051 : straw ? .002 : -.019*cos(a)+.007
    return [reach*sin(a),r*r*droop+above,reach*(squash-.145*r)*cos(a)]
  }
  for (const k of signs) {
    m.patch(crown,64,5,(u,v)=>[...profile(u*tau, v, k*.002),k<0?.74:1,u,v*.065],true,k>0)
  }
  m.tube(band,sequence(64,i=>profile(i*tau/64,1,0)),.0025,7,0,true)
  m.turn(crown,[0,0,0],cloche
    ? [[0,rx],[.043,rx],[.071,.105],[.097,.084],[.117,.054],[.122,.014],[.123,0]]
    : [[0,rx],[.047,rx-.002],[.092,rx-.005],[.102,rx-.008],[.104,rx-.013],
      [.103,rx-.018],[straw?.102:.085,rx-.037],[straw?.103:.083,0]],56,squash)
  m.turn(band,[0,0,0],[[.002,rx+.002],[.004,rx+.004],[.033,rx+.002],[.035,rx]],56,squash,false)
  for (const y of [.005,.031]) {
    m.tube(tone(band,1.46),sequence(56,i=>[(rx+.003)*sin(tau*i/56),y,(rx+.003)*squash*cos(tau*i/56)]),.001,5,0,true)
  }
  if (straw) {
    for (let j=0;j<8;j++) m.tube(tone(crown,.81),sequence(56,i=>profile(i*tau/56,.062+j*.122,.002)),
      .00065,4,0,true)
  }
  m.at([rx+.006,.018,.005],[0,half,0],()=>{
    for (const k of signs) m.block(band,[k*.019,.001,0],[.036,.024,.01],.004)
    m.block(brass,[0,0,.007],[.012,.019,.007],.002)
    m.bead(ivory,[0,0,.012],.003)
  })
}

function crest(m: Workshop, fabric: Paint) {
  m.turn(fabric,[0,0,0],[[-.009,.113],[.011,.113]],56,1.14,false)
  radial(38,a=>m.bead(gilt,[.113*sin(a),.002,.129*cos(a)],.003))
  for (let i=-1;i<=1;i++) {
    const at = (t: number): P => [.092+.043*t, .143*t+.025*i*t, .067+.067*i*t-.136*t*t]
    m.tube(brass,sequence(12,n=>at(n/11)),[.0021,.0004],6)
    for (let j=0;j<17;j++) for (const k of signs) {
      const t = j/17, [x,y,z] = at(t)
      const w = .019*sin(Math.PI*(.05+.898*t))
      m.rod(i ? ivory : fabric,[x,y,z],[x+.003,y+.023,z+w*k-.011],.0024,.0004,5)
    }
  }
  m.bead(bronze, [.092,.008,.067],.019,16,9)
  m.bead(ivory,[.103,.012,.076],.013,15,9)
}

function caps(m: Workshop, fabric: Paint, service: boolean) {
  if (service) {
    m.block(ivory,[0,.082,-.038],[.188,.044,.162],.018,.038)
    for (const k of signs) {
      m.at([k*.043,.084,.044],[.09,-k*.39,-k*.087],()=>{
        m.block(ivory,[0,0,0],[.098,.072,.012],.004)
        m.block(fabric,[0,.021,.006],[.096,.004,.002])
        m.bead(silver,[.033*k,-.016,.007],.004)
      })
    }
    return
  }
  m.turn(fabric,[0,0,0],[[0,.098],[.028,.102],[.034,.112],[.059,.117],[.087,.094],[.112,.024],[.116,0]],44,1.17)
  m.block(ebony,[0,0,.11],[.161,.008,.093],.003,.044)
  m.turn(ebony,[0,0,0],[[.004,.101],[.026,.104]],46,1.171,false)
  m.bead(brass,[0,.046,.134],[.019,.022,.005],18,10)
  m.bead(gilt,[0,.046,.141],.007)
}

function spectacles(m: Workshop, female: boolean) {
  const radius = .031
  for (const k of signs) {
    const x = k*.035
    m.at([x,0,0],front,()=>m.hoop(brass,[0,0,0],radius,.0016,36,6))
    m.bead(paint('glass',0xf1ede7),[x,0,0],[radius,radius,.004],26,12)
    m.bead(bronze,[x+k*.032,.004,0],.004)
    m.tube(brass,[[x+k*radius,.007,0],[k*.084,.01,-.028],[k*(female?.092:.081),.011,-.127],[k*.073,-.013,-.143]],
      .0023,7,14)
  }
  m.tube(brass,[[-.005,.005,0],[0,.009,.009],[.005,.005,0]],.002,6,8)
}

function accessory(style: Hat, index: number, female: boolean) {
  const k = index%5
  return model(`Wardrobe · ${style} ${k} ${female}`,m=>{
    const band = paint('batiste',ribbon[k])
    const felt = paint('batiste',[0x453833,0x706459,0xb0917d,0x313539,0x697073][k])
    switch (style) {
      case 'boater': return hat(m,style,band,paint('batiste',0xffe4a1))
      case 'cloche': case 'felt': return hat(m,style,band,felt)
      case 'plume': return crest(m,band)
      case 'cap': case 'nurse': return caps(m,band,style==='nurse')
      case 'wire': return spectacles(m,female)
    }
  })
}

export function headpiece(s: Stage, person: Actor, kind: Hat, variant: number, female = false) {
  const head = person.root.getObjectByName('head')!
  const eye = person.root.getObjectByName('eyeL')!.position
  const glasses = kind==='wire'
  const pivot = group(head,0,glasses?eye.y:.093,glasses?eye.z+.041:-.007)
  if (!glasses) pivot.rotation.z = .078*sin(variant*1.68)
  const piece = accessory(kind,variant,female)
  pivot.add(piece)
  s.cleanup.push(()=>disposeScenery(piece))
}

const styles: Record<'guest' | 'lady', (Hat | undefined)[]> = {
  guest: ['wire', 'felt', undefined, 'boater', undefined, 'cap'],
  lady: ['plume', undefined, 'cloche', 'wire', undefined],
}

// Choose the look synchronously when the walk-on is cast, not when a
// network request finishes. Returning to a scene restores the same crowd.
export function fittingFor(s: Stage, role: Body, name?: string, bespoke = false) {
  if (role!=='guest' && role!=='lady') return
  const female = role==='lady'
  const index = (counts.get(s) ?? 0)+1
  counts.set(s,index)
  const variant = s.setting.line + index*7
  const selection = styles[role]
  let style = selection[variant%selection.length]
  if (s.inside && (!female || style==='cloche') && style!=='wire') style = undefined
  if (female && !s.inside && style==='plume') style = 'cloche'
  if (!female && name && /chauffeur|porter|doorman|conductor|postman|policeman|bellboy/i.test(name)) style = 'cap'
  // Don't stack a second hat over a scene-specific uniform or cloche.
  if (bespoke || name && /nurse|singer|mrs\. mckee|catherine|mr\. mckee/i.test(name)) style = undefined
  return (person: Actor, pivot: Group) => {
    tint(s,person,'Face',skin[variant%skin.length])
    tint(s,person,'Hair',hair[(variant*3+1)%hair.length])
    pivot.scale.x *= .986+.061*sin(2.932*index)
    pivot.scale.z *= .994+.043*cos(3.677*index)
    if (style) headpiece(s,person,style,variant,female)
  }
}
