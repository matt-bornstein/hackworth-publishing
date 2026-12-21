import * as T from 'three'
import { Vector3 as V } from 'three'
import type { Stage } from '../stage'
import { material, texture } from '../workshop'

export const turn = Math.PI * 2
export const spiral = Math.PI * (3 - Math.sqrt(5))
export const radial = (a: number, r = 1, y = 0) => new V(r * Math.sin(a), y, r * Math.cos(a))
export type Dye = T.Color | number

// Atlas quadrants, read from the bottom: net veins, silk petals, parallel
// veins, variegated hosta. A small unpainted corner is reserved for stems.
export const atlas = (tile: number, u: number, v: number) =>
  [tile % 2 * .5 + .009 + .482 * u, Math.floor(tile / 2) * .5 + .009 + .482 * v] as const

/** Build a whole plant as one indexed mesh, including its growth gradients. */
export class Growth {
  private vertices: number[] = []
  private uv: number[] = []
  private colors: number[] = []
  private flex: number[] = []
  private triangles: number[] = []
  private seams: number[] = []
  private ink = new T.Color()
  private stiffness: (p: V) => number

  constructor(bend: (p: V) => number = () => 0) { this.stiffness = bend }

  point(p: V, tint: Dye, gain = 1, u = .994, v = .994) {
    const c = this.ink.set(tint)
    this.vertices.push(p.x, p.y, p.z)
    this.colors.push(gain * c.r, gain * c.g, gain * c.b)
    this.uv.push(u, v)
    return this.flex.push(this.stiffness(p)) - 1
  }

  face(a: number, b: number, c: number) { this.triangles.push(a, b, c) }

  // Stitch two successive rows. Tubes duplicate the UV seam, but not the
  // normal discontinuity; smooth those pairs again after computing normals.
  row(width: number, wrap = false) {
    const end = this.flex.length, b = end - width
    if (wrap) this.seams.push(b, end - 1)
    for (let i = b; i < end - 1; i++) {
      this.triangles.push(i - width, i + 1 - width, i, i, i + 1 - width, i + 1)
    }
  }

  /** Sweep a contracting section along a jointed path, transporting the
   * section frame so the vascular ridges follow rather than cross the limb. */
  sweep(path: V[], radii: number[], sides: number, color: Dye, grain = 0) {
    const axis = new V(), across = new V(1, 0, 0), front = new V()
    const uvWidth = Math.max(1, Math.round(turn * radii[0] / .74))
    let length = 0
    for (let i = 0; i < path.length; i++) {
      const p = path[i]
      if (i) length += p.distanceTo(path[i - 1])
      axis.subVectors(path[Math.min(path.length - 1, i + 1)], path[Math.max(0, i - 1)]).normalize()
      if (Math.abs(axis.dot(across)) > .998) across.set(0, 0, 1)
      front.crossVectors(axis, across).normalize()
      across.crossVectors(front, axis)
      for (let j = 0; j <= sides; j++) {
        const a = turn * j / sides
        const fold = grain ? Math.cos(5 * a + length * .8) + .54 * Math.sin(9 * a - length * .7) + .31 * Math.cos(3 * a + i) : 0
        const r = radii[i] * (1 + grain * fold)
        const q = p.clone().addScaledVector(across, r * Math.cos(a)).addScaledVector(front, r * Math.sin(a))
        const light = grain ? (.91 + fold * .05) * (.59 + .41 * T.MathUtils.smoothstep(q.y, -.15, .7)) : .76 + .24 * i / path.length
        if (grain) this.point(q, color, light, uvWidth * j / sides, length / 1.37)
        else this.point(q, color, light)
      }
      if (i) this.row(sides + 1, true)
      else this.seams.push(this.flex.length - sides - 1, this.flex.length - 1)
    }
  }

  /** A pinched, folded leaf with a raised midrib and a twisting tip.
   * delta is the offset of the actual tip including its final droop. */
  blade(base: V, delta: V, width: number, arch: number, color: Dye, rows = 3, tile = 0, twist = .5) {
    const across = new V(delta.z, 0, -delta.x).normalize()
    const axis = delta.clone().normalize()
    const root = this.point(base, color, .57, ...atlas(tile, .5, 0))
    for (let i = 1; i <= rows; i++) {
      const t = i / (rows + 1), s = Math.sin(t * Math.PI)
      const center = base.clone().addScaledVector(delta, t)
      center.y += s * arch
      const r = width * (tile === 2 ? 1 - t ** 2 : Math.pow(s, .7) * (1.12 - .27 * t))
      const side = across.clone().applyAxisAngle(axis, twist * (t - .3))
      const rim = axis.clone().cross(side).multiplyScalar(-r * .24).add(center)
      const gain = .71 + .52 * t
      this.point(rim.clone().addScaledVector(side, -r), color, gain, ...atlas(tile, 0, t))
      this.point(center, color, gain * 1.19, ...atlas(tile, .5, t))
      const n = this.point(rim.addScaledVector(side, r), color, gain, ...atlas(tile, 1, t))
      if (i === 1) {
        this.face(root, n - 1, n - 2)
        this.face(root, n, n - 1)
      } else this.row(3)
    }
    const tip = this.point(base.clone().add(delta), color, 1.2, ...atlas(tile, .5, 1))
    this.face(tip - 3, tip - 2, tip)
    this.face(tip - 2, tip - 1, tip)
  }

  finish(name: string) {
    const g = new T.BufferGeometry()
    g.name = name
    g.setAttribute('position', new T.Float32BufferAttribute(this.vertices, 3))
    g.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    g.setAttribute('color', new T.Float32BufferAttribute(this.colors, 3))
    g.setAttribute('bend', new T.Float32BufferAttribute(this.flex, 1))
    g.setIndex(this.triangles)
    g.computeVertexNormals()
    const n = g.getAttribute('normal')
    const a = new V(), b = new V()
    for (let i = 0; i < this.seams.length; i += 2) {
      const l = this.seams[i], r = this.seams[i + 1]
      a.fromBufferAttribute(n, l).add(b.fromBufferAttribute(n, r)).normalize()
      n.setXYZ(l, a.x, a.y, a.z)
      n.setXYZ(r, a.x, a.y, a.z)
    }
    g.computeBoundingSphere()
    return g
  }
}

const wind = new T.Vector2()
const shadows = new WeakMap<T.Material, T.MeshDepthMaterial>()

export function breeze(stage: Stage) {
  const strength = stage.inside ? .23 : stage.light === 'rain' ? 1.55 : stage.late ? .68 : 1
  stage.ticks.push(seconds => { wind.set(seconds, strength) })
}

// The same travelling pressure waves deform foliage and its sun shadow.
// Project the wind back into each shoot's local frame, including its yaw.
const flutter: T.Material['onBeforeCompile'] = shader => {
  shader.uniforms.plantWind = { value: wind }
  shader.vertexShader = 'uniform vec2 plantWind;\nattribute float bend;\n' + shader.vertexShader.replace(
    '#include <begin_vertex>', `#include <begin_vertex>
    mat4 shoot = modelMatrix;
    #ifdef USE_INSTANCING
      shoot *= instanceMatrix;
    #endif
    vec3 garden = ( shoot * vec4(position, 1.) ).xyz;
    float t = plantWind.x;
    float phase = dot(garden, vec3(.76, .41, .58)) - 1.49*t;
    float gust = .36 + .48*sin(phase) + .28*sin(1.89*phase - t + garden.z);
    float ripple = sin(5.1*t - dot(garden, vec3(4.1, 2.9, 3.7)));
    vec3 drift = vec3(gust + .22*ripple, .11*ripple, .36*gust + .27*sin(1.6*t + garden.x));
    transformed += (drift * mat3(shoot)) * (plantWind.y * bend / max(.001, length(shoot[1].xyz)));`)
  // Soft transmitted light on the reverse of a thin leaf, keyed to the sun.
  shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
    #if NUM_DIR_LIGHTS > 0
      float through = max(0., -dot(normal, directionalLights[0].direction));
      outgoingLight += .075 * through * diffuseColor.rgb * directionalLights[0].color;
    #endif
    #include <opaque_fragment>`)
}

export function leaves(map: 'plant-veins' | 'sprig' | 'leaf' | 'bough' | 'autumn' | 'grass' = 'plant-veins') {
  return material(`plant:${map}`, () => {
    const common = { vertexColors: true, side: T.DoubleSide, map: texture(map === 'grass' ? 'plant-veins' : map) }
    const mat = map === 'plant-veins'
      ? new T.MeshStandardMaterial({ ...common, roughness: .63 })
      : new T.MeshLambertMaterial({ ...common, alphaTest: map === 'grass' ? 0 : .37 })
    const depth = new T.MeshDepthMaterial()
    mat.onBeforeCompile = depth.onBeforeCompile = flutter
    mat.addEventListener('dispose', () => depth.dispose())
    shadows.set(mat, depth)
    return mat
  })
}

// The travel sets clone whole stretches of roadside trees. Three copies
// the color material but drops the depth shader, freezing their shadows.
class Planting extends T.InstancedMesh<T.BufferGeometry, T.Material> {
  override copy(source: T.Object3D, recursive?: boolean) {
    super.copy(source, recursive)
    this.customDepthMaterial = source.customDepthMaterial
    return this
  }
}

// Keep each spatial chunk instanced (even the single-trunk draws), so that
// workshop.batch cannot flatten all LODs into the same static world mesh.
export function plant(parent: T.Object3D, shape: T.BufferGeometry, mat: T.Material, count = 1, cast = true) {
  const mesh = new Planting(shape, mat, count)
  mesh.name = shape.name
  mesh.castShadow = cast
  mesh.receiveShadow = true
  mesh.customDepthMaterial = shadows.get(mat)
  parent.add(mesh)
  return mesh
}

export function pose(p: V, angle: number, lean = 0, size = 1, twist = 0) {
  const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(lean, angle, 0, 'YXZ'))
  if (twist) m.multiply(new T.Matrix4().makeRotationY(twist))
  return m.scale(new V(size, size, size)).setPosition(p)
}

export function levels(parent: T.Object3D, x: number, z: number, ...distances: number[]) {
  const lod = new T.LOD()
  lod.position.set(x, 0, z)
  parent.add(lod)
  return [0, ...distances].map(distance => {
    const part = new T.Group()
    part.visible = distance === 0
    lod.addLevel(part, distance, .09)
    return part
  })
}
