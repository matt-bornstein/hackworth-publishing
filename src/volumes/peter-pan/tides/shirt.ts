import { BufferAttribute, Color, DoubleSide, DynamicDrawUsage, PlaneGeometry, Quaternion, Vector3, type Group } from 'three'
import { mesh } from '../../../world/workshop'
import { type Direction, type Performer, point, vec, ease, mix } from '../direction'
import { stock } from '../materials'
import { PI, cos, sin, tau } from './navigation'

/** A split-front, sleeveless outer shirt worn OVER Peter's full island
 * clothes. One piece of wet linen: the neck, scallops and gold running
 * stitch all travel to the mast. No change to the actor's skin or Fabric. */
export function overshirt(d: Direction, peter: Performer, rig?: { pole: Group; lift(p: number): number }) {
  const columns = 96, rows = 40
  const geo = new PlaneGeometry(1,1,columns,rows)
  const { position, uv } = geo.attributes
  const colour = new BufferAttribute(new Float32Array(position.count*3),3)
  const cloth = stock('linen',0xffffff,.35,.72).clone()
  cloth.side = DoubleSide
  cloth.vertexColors = true
  const m = mesh(d.s.live,geo,cloth,0,0,0)
  m.name = 'Peter · linen overshirt and sail'
  m.frustumCulled = false
  const green = new Color(0x8aa65b), binding = new Color(0x2c644c), gold = new Color(0xffce73)
  const pattern = Array.from({length:position.count},(_,i) => {
    const u = uv.getX(i), v = uv.getY(i), q = u*tau
    const hem = .016*(cos(q*11)-1)
    const neck = .063*Math.abs(sin(q))**9+.038*Math.max(0,cos(q))**7
    const edge = Math.min(u*columns,(1-u)*columns,v*rows,(1-v)*rows)
    const tint = edge < 1.5 ? binding : edge < 2.5 && i%3 ? gold : green
    colour.setXYZ(i,tint.r,tint.g,tint.b)
    uv.setXY(i,u*.78,.423*v)
    const a = .118+u*(tau-.236)
    const fold = .004*cos(13*a+v)+.002*sin(19*a-2*v)
    const r = .127+.018*(1-v)**3-.009*sin(v*PI)+fold
    return { u,v,hem,neck, x: -sin(a)*r, z: (.83*r+.009*cos(a))*cos(a) }
  })
  geo.setAttribute('color',colour)
  if (position instanceof BufferAttribute) position.setUsage(DynamicDrawUsage)
  const frame = new Quaternion(), pelvis = new Quaternion(), stack = new Quaternion()
  const centre = new Vector3(), rest = new Vector3(), wind = new Vector3()
  d.after((p,t) => {
    m.visible = peter.visible
    if (!peter.visible) return
    const lift = rig?.lift(p) ?? 0, unfold = ease(lift,.1,1)
    const take = rig ? point(rig.pole,.013,1.034,.05) : vec(0,0,0)
    const shoulder = peter.at('neck'), seat = peter.at('hips')
    peter.part('chest').getWorldQuaternion(frame)
    peter.part('hips').getWorldQuaternion(pelvis)
    // Fold the free hem outwards on a crouch; it need not be skinned to
    // the leg. Roll the back up and over the shoulder before it catches.
    m.position.copy(seat).lerp(take,lift)
    for (let j=0; j<=rows; j++) {
      const y = 1-j/rows
      stack.copy(pelvis).slerp(frame,ease(y,.14,.86))
      centre.copy(seat).lerp(shoulder,y)
      for (let k=0; k<=columns; k++) {
        const i = j*(columns+1)+k, {u,v,hem,neck,x,z} = pattern[i]
        rest.set(x, mix(-.054+hem,-.014-neck,v), z+.003*sin(31*u+4*t)*(1-v))
        rest.applyQuaternion(stack).add(centre)
        if (lift) {
          const billow = u*(.13+.042*cos(4.3*t-7*u)+.026*sin(19*v+3*u-t))
          const free = .78*u*mix(.36,1,unfold)
          wind.set(.66*free+.75*billow,
            (hem-.435)*(1-v)-neck*v+.038*v + u*(.041*sin(4*t-6*u)-.082),
            -.75*free+.66*billow).add(take)
          rest.lerp(wind,lift)
          rest.y += sin(lift*PI)*(.165+.30*sin(PI*u))
        }
        rest.sub(m.position)
        position.setXYZ(i,rest.x,rest.y,rest.z)
      }
    }
    position.needsUpdate = true
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
  })
  return m
}
