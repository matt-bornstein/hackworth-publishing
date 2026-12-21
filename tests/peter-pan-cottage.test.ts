import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import {
  ACESFilmicToneMapping, Box3, BufferGeometry, DirectionalLight, InstancedMesh, MathUtils, Matrix4, Mesh,
  MeshStandardMaterial, PCFShadowMap, PointLight, Raycaster, ShaderMaterial,
  SRGBColorSpace, Vector3, type Object3D, type WebGLRenderer,
} from 'three'
import { WebGLPrograms } from 'three/src/renderers/webgl/WebGLPrograms.js'
import type { P } from '../src/furniture/workshop'
import { cottage, pins, type CottageState } from '../src/volumes/peter-pan/cottage'
import { forest } from '../src/volumes/peter-pan/forest'
import { settings } from '../src/volumes/peter-pan/story'
import { illuminate } from '../src/world/atmosphere'
import { breeze } from '../src/world/garden'
import { clearSegment, walkable } from '../src/world/movement'
import { surfaceDetail } from '../src/world/patina'
import { route } from '../src/world/routes'
import { Stage, type Point } from '../src/world/stage'
import { floorPlan } from './floor-plan'
import { checkLighting } from './lighting'
import { budget } from './scene-budget'
import { localStage } from './stage-environment'

const finished: CottageState = { build: 1, windows: 1, roses: 1, knocker: 1, hat: 1, door: 0, smoke: 1, phase: 4 }
const bare = { windows: 0, roses: 0, knocker: 0, hat: 0, smoke: 0, fire: 0 }
const world = (o: Object3D) => o.getWorldPosition(new Vector3())
function close(a: number, b: number, tolerance = .00001) {
  assert.ok(Math.abs(a - b) < tolerance, `${a} ≠ ${b} (tolerance ${tolerance})`)
}
function mark(o: Object3D, at: P) {
  close(world(o).distanceTo(new Vector3(...at)), 0)
}
function solids(root: Object3D) {
  const parts: Mesh[] = []
  root.traverseVisible(o => { if (o instanceof Mesh && !o.material.transparent) parts.push(o) })
  return parts
}
function ray(root: Object3D, start: P, end: P) {
  const from = new Vector3(...start), delta = new Vector3(...end).sub(from)
  const length = delta.length(), r = new Raycaster(from, delta.normalize(), .00001, length)
  return r.intersectObjects(solids(root), false)[0]
}

// Let Three assemble the same instancing, normals, tone-mapping and
// material patches it will use in the glade. No browser or graphics driver.
function program(s: Stage, node: Object3D) {
  assert.ok(node instanceof Mesh && !Array.isArray(node.material))
  const glsl: Record<string, string> = {}
  const gl = {
    VERTEX_SHADER: 'vert', FRAGMENT_SHADER: 'frag', createProgram: () => ({}),
    createShader: (kind: string) => kind,
    shaderSource(kind: string, source: string) { glsl[kind] = source },
    attachShader() {}, compileShader() {}, linkProgram() {}, deleteProgram() {}, bindAttribLocation() {},
  }
  const renderer = {
    getContext: () => gl, getRenderTarget: () => null,
    state: { buffers: { depth: { getReversed: () => false } } },
    shadowMap: { enabled: true, type: PCFShadowMap }, outputColorSpace: SRGBColorSpace, toneMapping: ACESFilmicToneMapping,
  } as unknown as WebGLRenderer
  const args = [renderer, { get: () => null }, { has: () => false }, { precision: 'highp' },
    { releaseStatesOfProgram() {} }, { numPlanes: 0, numIntersection: 0 }] as unknown as ConstructorParameters<typeof WebGLPrograms>
  const programs = new WebGLPrograms(...args)
  const lights = {
    directional: [1], directionalShadowMap: [1], hemi: [1], sun: [], sunShadowMap: [], rectArea: [],
    point: [1, 2], spot: [1], pointShadowMap: [], spotShadowMap: [1],
    spotLightMap: [], numSpotLightShadowsWithMaps: 0, numLightProbes: 0,
  } as unknown as Parameters<WebGLPrograms['getParameters']>[1]
  const spec = programs.getParameters(node.material, lights, [new DirectionalLight()], s.scene, node, [])
  const shader = { ...spec, uniforms: programs.getUniforms(node.material) }
  node.material.onBeforeCompile(shader, renderer)
  const pair = programs.acquireProgram(shader, programs.getProgramCacheKey(spec))
  programs.releaseProgram(pair)
  for (const [stage, code] of Object.entries(glsl)) {
    assert.match(code, /^#version 300 es/)
    assert.doesNotMatch(code, /#include\s*</)
    if (!process.env.GLSLANG_VALIDATOR) continue
    const out = spawnSync(process.env.GLSLANG_VALIDATOR, ['--stdin', '-S', stage, '-l', '-Daverage=threeAverage'],
      { input: code, encoding: 'utf8' })
    assert.ifError(out.error)
    assert.equal(out.status, 0, `${node.name} ${stage}: ${out.stdout}\n${out.stderr}`)
  }
  return { glsl, uniforms: shader.uniforms }
}

// No cost, footing, sightline or mobility borrowed from the forest or cast.
test('The little house · workshop, first night, conveyance and spring cleaning', async t => {
  localStage(t)
  const visit = settings.flat().find(v => v.beat === 'watch')!
  const s = new Stage({ ...visit, async load() { throw Error('isolated cottage') } })
  t.after(() => s.dispose())
  s.block(-4, 3, .6, .7)
  const tree = s.walls[0]
  const h = cottage(s)
  let desired = { ...finished }
  s.script = { cues: [], details: [], sample() { h.sample(desired) } }
  illuminate(s)
  await s.prepare()
  surfaceDetail(s)
  s.scene.updateMatrixWorld()
  const free = (x: number, z: number) => walkable(x, z, s.bounds, s.walls)
  function seek(changes: Partial<CottageState>) {
    desired = { ...finished, ...changes }
    s.tick(0, visit.line)
    s.scene.updateMatrixWorld()
    assert.ok(s.walls.every(rect => rect.every(Number.isFinite)))
  }
  function pose() {
    const values = s.walls.flat()
    h.root.traverse(o => {
      values.push(+o.visible, ...o.matrixWorld.elements)
      if (o instanceof PointLight) values.push(o.intensity)
      if (!(o instanceof Mesh)) return
      if (o instanceof InstancedMesh) values.push(o.count, ...o.instanceMatrix.array)
      if (o.material instanceof ShaderMaterial) values.push(o.material.uniforms.phase.value, o.material.uniforms.amount.value)
      if (o.name.includes('Briar')) values.push(o.geometry.drawRange.count)
    })
    assert.ok(values.every(Number.isFinite))
    return values
  }
  const direct = pose()

  await t.test('VI:77 · two moving bows and an open fender arrive before the walls', () => {
    seek({ ...bare, build: 0 })
    assert.equal(solids(h.root).length, 0)
    assert.deepEqual(s.walls, [tree])
    mark(h.chairs[0], [-2.32, .89, .44])
    mark(h.chairs[1], [2.32, .89, .44])
    mark(h.fender, [0, .60, -2.28])
    seek({ ...bare, build: .092 })
    for (const rail of h.chairs) {
      const p = world(rail)
      assert.ok(Math.abs(p.x) > 1.3 && Math.abs(p.x) < 2.25 && p.y > .88)
      assert.ok(!free(p.x, p.z))
    }
    seek({ ...bare, build: pins.furniture })
    mark(h.fender, [0, .23, -.72])
    for (const [i, k] of [-1, 1].entries()) {
      const grip = h.chairs[i], chair = grip.parent!
      mark(grip, [k * 1.095, .77, -.96])
      close(new Box3().setFromObject(chair, true).min.y, 0)
      const hit = ray(chair, [k * 1.095, .68, -.8], [k * 1.095, .23, -.8])
      assert.match(hit.object.name, /rush/)
      close(hit.point.y, .36, .003)
      // Both of the twins' targets fall within their bent rails.
      for (const at of [world(grip), grip.localToWorld(new Vector3(k * .14, -.027, 0))]) {
        const q = ray(chair, [at.x, at.y, at.z + .038], [at.x, at.y, at.z - .038])
        assert.ok(q && q.point.distanceTo(at) < .021)
      }
    }
    assert.ok(!free(0, -.72) && free(0, -1.07) && free(0, 1.19) && free(0, 0))
    const rail = ray(h.root, [0, .23, -.61], [0, .23, -.8])
    close(rail.point.z, -.709, .001)
    close(new Box3().setFromObject(h.fender.parent!, true).min.y, 0)
    assert.equal(solids(h.root).some(m => m.name.startsWith('Woven saplings')), false)
  })

  await t.test('VI:94–102 · stacks empty into actual alternating weave; sloping sod lands on the deck', () => {
    seek({ ...bare, build: pins.wood })
    const pile = h.lifts[0]
    assert.ok(h.posts.every(g => world(g).y < .1))
    assert.ok(world(pile[0]).y > world(pile[4]).y + .56)
    assert.ok(!free(-.99, 1.8) && free(-.99, 1.19))
    // Check the corner boys' actual track while the poles go from lying
    // side by side to standing 2.38 m apart (builders/song.ts).
    for (let j = 0; j <= 32; j++) {
      const build = MathUtils.lerp(pins.wood, pins.frame, j / 32)
      seek({ ...bare, build })
      for (const [i, post] of h.posts.entries()) {
        const p = world(post), u = MathUtils.smoothstep(p.y, .11, 1.01)
        const x = p.x + (i % 2 ? 1 : -1) * MathUtils.lerp(.37, .31, u)
        const z = p.z + (i < 2 ? -1 : 1) * MathUtils.lerp(.21, .12, u)
        assert.ok(free(x, z), `carrier ${i} in the pile at ${build}: ${x}, ${z}`)
      }
    }
    for (const [i, post] of h.posts.entries()) mark(post, [i % 2 ? 1.44 : -1.44, 1.08, i < 2 ? -1.19 : 1.19])
    seek({ ...bare, build: .56 })
    mark(pile[0], [-.99, .265, 1.19])
    assert.ok(world(pile[4]).z > 1.7)
    seek({ ...bare, build: pins.walls })
    assert.ok(free(-.99, 1.8) && !free(-.99, 1.19) && free(0, 1.19))
    const depth = (x: number, j: number) => {
      const y = .635 + (j - 2.5) * .061
      return ray(pile[1], [x, y, 1.42], [x, y, .97]).point.z
    }
    const x = -.969
    assert.ok(depth(x, 0) > depth(x, 1) + .05)
    assert.ok(depth(x + .136, 1) > depth(x + .136, 0) + .05)
    seek({ ...bare, build: pins.door })
    assert.ok(!free(0, 1.19) && h.sod.every(g => !g.visible))
    const deck = ray(h.root, [1.52, 2.7, .32], [1.52, 1.79, .32])
    assert.match(deck.object.name, /chestnut/)
    seek({ ...bare, build: .91 })
    const laid = h.sod.filter(g => g.visible).length
    assert.ok(laid > 0 && laid < h.sod.length)
    seek(bare)
    assert.ok(h.sod.every(g => g.visible))
    const sod = ray(h.root, [1.52, 2.7, .32], [1.52, 1.79, .32])
    assert.ok(sod.point.y > deck.point.y + .068)
    const ridge = ray(h.root, [.204, 3, .32], [.204, 2.16, .32])
    assert.ok(ridge.point.y > sod.point.y + .46)
    const lip = ray(h.root, [.71, 1.588, 5], [.71, 2.403, 1.3])
    assert.match(lip.object.name, /Velvet moss/, 'the audience sees green at the eaves from ground level')
    assert.ok(lip.point.z > 1.45)
    assert.ok(!ray(h.root, [-.81, .22, 0], [.81, .22, 0]), 'clear across the sleeping place')
  })

  await t.test('VI:105–107 · five punched openings, separate leaf blinds and unfolding roses', () => {
    const top = h.root.getObjectByName('Top wicket · header hinge')!
    const bottom = h.root.getObjectByName('Bottom wicket · floating hinge')!
    for (const windows of [0, .17, .32, .57, 1, .29]) {
      seek({ ...bare, windows })
      const axle = top.localToWorld(new Vector3(0, -.37, .138))
      close(axle.distanceTo(world(bottom)), 0)
      if (windows === .32) assert.ok(axle.z < .76 && !free(-.99, axle.z))
    }
    for (const [windows, blinds] of [[0, 0], [1, 0], [1, 1], [0, 0]]) {
      seek({ ...bare, windows, blinds })
      for (const [i, p] of h.punches.entries()) {
        const origin = world(p)
        const normal = new Vector3(0, 0, 1).transformDirection(p.matrixWorld)
        const from = origin.clone().addScaledVector(normal, .31)
        const hit = ray(h.root, from.toArray(), origin.clone().addScaledVector(normal, -.53).toArray())
        if (!windows) {
          assert.ok(hit && hit.point.distanceTo(origin) < .013, `fist missed window ${i}`)
        } else if (blinds) assert.match(hit.object.name, /Elm leaves/)
        else assert.ok(!hit, `${hit?.object.name} crosses opening ${i}`)
        if (windows) {
          const nut = p.worldToLocal(world(h.pulls[i]))
          close(nut.x, i % 2 ? -.078 : .078)
          close(nut.y, .073 - .435 * blinds)
        }
      }
    }
    seek({ ...bare, windows: 1, blinds: 0 })
    close(ray(h.root, [.99, 1, 1.261], [.99, .65, 1.261]).point.y, .82)
    const flowers = h.root.getObjectByName('Climbing roses · unfurling petals')
    assert.ok(flowers instanceof InstancedMesh)
    const blossom = new Mesh(flowers.geometry, flowers.material)
    const bud = (i: number) => { flowers.getMorphAt(i, blossom); return blossom.morphTargetInfluences![0] }
    assert.equal(flowers.count, 0)
    seek({ roses: .554 })
    const early = flowers.count
    assert.ok(early > 0 && bud(0) === 0 && bud(early - 1) > .91)
    seek({ roses: 1 })
    assert.ok(flowers.count > early && bud(flowers.count - 1) === 0)
    let inside = false
    const frame = new Matrix4()
    for (let i = 0; i < flowers.count; i++) {
      flowers.getMatrixAt(i, frame)
      const p = new Vector3().setFromMatrixPosition(frame)
      if (p.y > .82 && p.z > 1 && p.z < 1.19) inside = true
    }
    assert.ok(inside, 'no rose peeps through the front window')
  })

  await t.test('VI:113–122 · the sole strikes its boss, the leaf swings inward, the approach opens', () => {
    seek({ knocker: 0 })
    mark(h.sole, [-.76, .66, 1.77])
    seek({})
    mark(h.sole, [0, .94, 1.33])
    mark(h.innerLatch, [.38, .88, 1.055])
    mark(h.outerLatch, [.38, .88, 1.305])
    const touch = () => ray(h.root, [0, .94, 1.72], [0, .94, 1.15])
    assert.match(touch().object.name, /hobnailed/)
    close(touch().point.z, 1.33, .003)
    seek({ knock: 1 })
    assert.ok(world(h.sole).z > 1.46 && world(h.sole).y > 1.02)
    assert.match(touch().object.name, /Strike plate/)
    close(touch().point.z, 1.316, .001)
    const start: Point = [.12, 2.7], end: Point = [.12, -.27]
    for (const door of [0, .5, 1, .5, 0, 1]) {
      seek({ door })
      mark(h.hinge, [-.53, 0, 1.14])
      const p = world(h.innerLatch)
      close(p.distanceTo(world(h.hinge)), Math.hypot(.91, .88, .085))
      const mid = h.hinge.localToWorld(new Vector3(.53, .81, .046))
      assert.ok(!free(mid.x, mid.z), 'lost the moving leaf')
      assert.equal(clearSegment(start, end, s.walls), door === 1)
      if (door === .5) assert.ok(free(-.39, .31), 'inflated diagonal footprint')
    }
    for (const x of [-.14, .12, .35]) for (const y of [.126, .72, 1.588, 1.817]) {
      const hit = ray(h.root, [x, y, 1.88], [x, y, .01])
      assert.ok(!hit, `${hit?.object.name} across the passage at ${x}, ${y}`)
    }
    const floor = floorPlan(s)
    assert.ok(floor.reaches(...end) && floor.reaches(.6, .475))
    assert.deepEqual(route(s, start, end), [end])
    for (const z of [1.19, .95, .5, -.21]) {
      const tread = ray(h.root, [.12, .39, z], [.12, -.12, z])
      assert.ok(tread.object.receiveShadow && Math.abs(tread.point.y) < .024)
    }
  })

  await t.test('VI:116,135 · a clear flue, a live plume and two warm lights without a second shadow key', () => {
    seek({ hat: 0 })
    mark(h.brim, [.58, 1.46, 1.78])
    assert.equal(h.fire.intensity, 0)
    seek({ hat: .53 })
    assert.ok(world(h.brim).y > 3 && world(h.brim).z > -.8)
    seek({})
    mark(h.brim, [0, 2.77, -.8])
    mark(h.vent, [0, 2.936, -.8])
    for (const x of [-.049, 0, .049]) {
      const plug = ray(h.root, [x, 2.283, -.8], [x, 3.07, -.8])
      assert.ok(!plug, `blocked by ${plug?.object.name}`)
    }
    assert.match(ray(h.root, [0, 2.88, -.8], [.14, 2.88, -.8]).object.name, /topper/)
    assert.match(ray(h.root, [5, 1.588, 3], [0, 2.88, -.8]).object.name, /topper/)
    const plume = h.vent.children[0] as Mesh<BufferGeometry, ShaderMaterial>
    assert.ok(plume.visible && plume.material.uniforms.gust.value.isData3DTexture)
    assert.equal(plume.material.uniforms.phase.value, 4)
    for (const bulb of [h.lamp, h.fire]) {
      assert.ok(bulb instanceof PointLight && !bulb.castShadow && bulb.intensity > 0 && bulb.color.r > bulb.color.b)
    }
    seek({ smoke: 0, fire: 0 })
    assert.equal(h.fire.intensity + h.lamp.intensity, 0)
    assert.equal(plume.visible, false)
  })

  await t.test('XIII:6 · four real shoulder contacts, moving floor, direct seek, exit and rewind', () => {
    seek({})
    for (const [i, p] of h.shoulders.entries()) {
      const x = i % 2 ? 1.80 : -1.80, z = i < 2 ? -1.09 : 1.09
      mark(p, [x, .035, z])
      mark(h.handles[i], [x, .085, z])
      const pole = ray(h.root, [x, -.05, z], [x, .11, z])
      assert.match(pole.object.name, /Ash bearer/)
      close(pole.point.distanceTo(world(p)), 0, .0003)
    }
    h.root.position.set(-4.72, 1.415, .062)
    h.root.rotation.set(.017, .034, -.011, 'YXZ')
    seek({ smoke: .3, phase: 5.88 })
    assert.ok(free(0, 1.19) && !free(-4.72, .062))
    const plume = h.vent.children[0]
    assert.ok(plume.visible && plume.scale.y < .58)
    close(new Vector3(0, 1, 0).transformDirection(plume.matrixWorld).y, 1)
    assert.ok(world(h.lamp).x < -4.6 && world(h.fire).y > 1.65)
    const lifted = pose()
    h.root.visible = false
    seek({})
    assert.deepEqual(s.walls, [tree])
    h.root.visible = true
    seek({ smoke: .3, phase: 5.88 })
    assert.deepEqual(pose(), lifted)
    h.root.position.set(0, 0, 0)
    h.root.rotation.set(0, Math.PI / 4, 0)
    seek({ door: 1, blinds: 0 })
    const outside = h.root.localToWorld(new Vector3(.12, 0, 2.7))
    assert.ok(clearSegment([outside.x, outside.z], [0, 0], s.walls), 'rotated approach')
    h.root.rotation.set(0, 0, 0)
    seek({})
    assert.deepEqual(pose(), direct)
    s.tick(3, visit.line)
    s.scene.updateMatrixWorld()
    assert.deepEqual(pose(), direct)
  })

  await t.test('Fire, smoke, leaf transmission and instanced buds survive shader assembly', () => {
    seek({})
    const flame = program(s, h.root.getObjectByName('Resin fire · tongues between the billets')!)
    const smoke = program(s, h.vent.children[0])
    const buds = program(s, h.root.getObjectByName('Climbing roses · unfurling petals')!)
    const leaves = program(s, h.root.getObjectByName('Elm leaves · overlapping and veined')!)
    assert.match(smoke.glsl.frag, /#define SMOKE/)
    assert.doesNotMatch(flame.glsl.frag, /#define SMOKE/)
    assert.match(buds.glsl.vert, /#define USE_INSTANCING_MORPH/)
    assert.match(leaves.glsl.frag, /texture2D\(etchMap, detailUv\)/)
    assert.match(leaves.glsl.frag, /lamplight \* \(gl_FrontFacing/)
    assert.ok(leaves.uniforms.lamplight.value > .8)
    seek({ fire: 0 })
    assert.equal(leaves.uniforms.lamplight.value, 0)
  })

  await t.test('Walk-up work is indexed, lit and finite, including the tucked petals', () => {
    seek({})
    const cost = budget(s, false)
    t.diagnostic(`${cost.total} cottage triangles, ${cost.draws} draws at the entrance`)
    assert.ok(cost.total > 451_000 && cost.inView > 0 && cost.shadow > .95 * cost.total)
    const checked = new Set<BufferGeometry>(), finishes = new Set<string>()
    h.root.traverse(o => {
      if (!(o instanceof Mesh) || checked.has(o.geometry)) return
      const g: BufferGeometry = o.geometry
      checked.add(g)
      assert.ok(g.index, o.name)
      const { position, normal, uv } = g.attributes
      assert.ok(uv.array.every(Number.isFinite) && position.array.every(Number.isFinite), o.name)
      for (const attr of [normal, ...g.morphAttributes.normal ?? []]) {
        for (let j = 0; j < attr.count; ++j) {
          const length = attr.getX(j) ** 2 + attr.getY(j) ** 2 + attr.getZ(j) ** 2
          if (!(Math.abs(length - 1) < .0001)) assert.fail(`invalid normal: ${o.name} at ${j}`)
        }
      }
      if (o.material instanceof MeshStandardMaterial) {
        assert.ok(o.castShadow && o.receiveShadow)
        if (o.material.map?.name.startsWith('peter-pan/')) {
          assert.equal(o.material.map.colorSpace, SRGBColorSpace)
          assert.ok(o.material.normalMap && o.material.aoMap && o.material.roughnessMap)
          finishes.add(o.material.name)
        }
      }
    })
    for (const name of ['bark', 'moss_turf', 'earth_aggregate', 'weathered_plank']) assert.ok(finishes.has(name), name)
  })
})

test('The same door opens off the forest floor and off the spring-cleaning platform', async t => {
  localStage(t)
  for (const beat of ['secret', 'treetops']) {
    const v = settings.flat().find(v => v.beat === beat)!
    const s = new Stage({ ...v, async load() { throw Error('set without the company') } })
    try {
      s.script = { cues: [], details: [], sample(line) {
        for (const detail of this.details) detail(line - v.line, line)
      } }
      forest(s, v)
      const h = cottage(s)
      let door = 1
      s.script.details.push(phase => h.sample({ ...finished, phase, door, blinds: 0 }))
      breeze(s)
      illuminate(s)
      await s.prepare()
      surfaceDetail(s)
      s.scene.updateMatrixWorld()
      const lamp = checkLighting(s)
      assert.match(lamp.name, /flower/)
      const room: Point = [.12, -.23]
      assert.ok(clearSegment(s.start, room, s.walls) && floorPlan(s).reaches(...room))
      for (const y of [.37, 1.588, 1.81]) {
        const hit = ray(s.fixed, [s.start[0], y, s.start[1]], [room[0], y, room[1]])
        assert.ok(!hit, `${beat}: ${hit?.object.name} across the approach at ${y}`)
      }
      assert.ok(!ray(h.root, world(lamp).toArray(), [0, .76, .82]), 'key light through the open door')
      door = 0
      s.tick(0, v.line)
      s.scene.updateMatrixWorld()
      assert.ok(!floorPlan(s).reaches(...room))
      const screen = ray(h.root, world(lamp).toArray(), [0, .76, .82])
      assert.ok(screen?.object.castShadow)
      if (beat === 'secret') {
        h.root.position.set(-14.1, 1.415, 0)
        s.tick(0, v.line)
        assert.ok(clearSegment(s.start, room, s.walls))
        assert.ok(!walkable(-14.1, 0, s.bounds, s.walls), 'overhead floor travels with the carriers')
      }
    } finally { s.dispose() }
  }
})
