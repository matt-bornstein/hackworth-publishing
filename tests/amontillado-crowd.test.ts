import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  DataTexture, Group, InstancedMesh, Light, Matrix4, Mesh, Raycaster, SkinnedMesh, TubeGeometry, Vector3, type Object3D,
} from 'three'
import { direction, measure } from '../src/cast/fitting/scalp'
import { portraitFor } from '../src/cast/portrait'
import { refine } from '../src/cast/refine'
import { bars, quaver, strains, trill } from '../src/volumes/amontillado/audio/score'
import { crowd } from '../src/volumes/amontillado/crowd'
import { locals } from '../src/volumes/amontillado/masque/company'
import { brushTip } from '../src/volumes/amontillado/masque/goods'
import { bore, drumR, hairY, holes, stringAt } from '../src/volumes/amontillado/masque/instruments'
import { phase } from '../src/volumes/amontillado/phrasing'
import { settings } from '../src/volumes/amontillado/story'
import { actorAt } from '../src/world/acting'
import { Stage } from '../src/world/stage'
import { budget } from './scene-budget'
import { localStage } from './stage-environment'

const at = (o: Object3D, x = 0, y = 0, z = 0) => o.localToWorld(new Vector3(x, y, z))
const close = (a: Vector3, b: Vector3, tol = .0001) =>
  assert.ok(a.distanceTo(b) < tol, `contact missed by ${(a.distanceTo(b) * 1000).toFixed(3)} mm`)
function joint(m: SkinnedMesh, name: string) {
  const { bones, boneInverses } = m.skeleton
  return new Vector3().setFromMatrixPosition(boneInverses[bones.findIndex(b => b.name === name)]).negate()
}

// Simulate the worker's actual typed streams. Refinement must fit in 16 bits
// for every fitted coiffure and dress, including the deepest panniers.
function near(m: SkinnedMesh) {
  const { attributes: a, index, morphAttributes } = m.geometry
  const part = refine({
    name: m.name, indices: index!.array as Uint16Array, position: a.position.array as Float32Array,
    normal: a.normal.array as Int8Array, uv: a.uv?.array as Uint16Array, color: a.color.array as Uint8Array,
    skinIndex: a.skinIndex.array as Uint8Array, skinWeight: a.skinWeight.array as Uint8Array,
    morphs: (morphAttributes.position ?? []).map((p, i) => ({
      position: p.array as Float32Array, normal: morphAttributes.normal![i].array as Int8Array,
    })),
  })
  assert.ok(part.position.length / 3 < 65535)
  return part.indices.length / 3
}

function fitted(face: SkinnedMesh, hair: SkinnedMesh) {
  const centre = joint(face, 'head').setY(joint(face, 'eyeL').y)
  const trace = measure(face.geometry, centre), p = new Vector3()
  const { hairline, roots } = hair.geometry.userData
  assert.ok(roots.length > 150 && hairline.length > 150)
  for (const i of [...roots, ...hairline]) {
    p.fromBufferAttribute(hair.geometry.attributes.position, i).sub(centre)
    const depth = -p.length() + trace(p.normalize())
    assert.ok(depth > .0001 && depth < .001, `unseated lock at ${i}: ${depth}`)
  }
  return [31, 59, 80, 103, 117].flatMap(b =>
    [0, 27, 55, 76, 105, 140, 167].map(a => trace(direction(a, b))))
}

function builds(fabric: SkinnedMesh) {
  const lo = joint(fabric, 'waist').y, hi = joint(fabric, 'armL').y
  const { position, skinIndex } = fabric.geometry.attributes
  return [.04, .21, .41, .66, .848, .99].flatMap(f => {
    const y = lo + (hi - lo) * f
    let side = 0, front = 0, back = 0
    for (let i = 0; i < position.count; ++i) {
      if (Math.abs(y - position.getY(i)) > .009) continue
      if (!/^(waist|chest|hips|neck|collar[LR])$/.test(fabric.skeleton.bones[skinIndex.getX(i)].name)) continue
      side = Math.max(side, Math.abs(position.getX(i)))
      front = Math.max(front, position.getZ(i))
      back = Math.min(back, position.getZ(i))
    }
    assert.ok(side > 0 && front > 0 && back < 0)
    return [side, front, back]
  })
}

function separation(profiles: number[][]) {
  let closest = Infinity
  for (const [j, a] of profiles.entries()) for (const b of profiles.slice(j + 1)) {
    const rms = Math.sqrt(a.reduce((n, x, i) => n + (x - b[i]) ** 2, 0) / a.length)
    closest = Math.min(closest, rms * 1000)
  }
  return closest
}

test('Campo company · period fittings, practical grips and a reversible street', async t => {
  localStage(t)
  const visit = settings[0].find(v => v.beat === 'carnival')!
  const s = new Stage({ ...visit, async load() { throw new Error('company rehearsal only') } })
  t.after(() => s.dispose())
  const actors: ((t: number, line: number) => void)[] = [], details: typeof actors = []
  s.script = { cues: [], actors, details, sample(line) {
    const t = phase(line - 10000)
    for (const pose of actors) pose(t, line)
    for (const finish of details) finish(t, line)
  } }
  s.view(0, 3.25, .16, -.08, 1.39)
  s.point(visit.line, 'Principal', 0, 0)
  for (const v of settings[0]) if (v !== visit) crowd(s, v)
  assert.equal(s.company.length, 0)
  crowd(s, visit)
  assert.equal(s.cast.length, 0)
  for (const call of s.company) call()
  const direct = 7.85
  await s.prepare(10000 + direct)
  s.scene.updateMatrixWorld()
  const seek = (p: number, dt = 0) => { s.tick(dt, 10000 + p); s.scene.updateMatrixWorld() }
  const item = (name: string) => {
    const obj = s.live.getObjectByName(name)
    assert.ok(obj, name)
    return obj
  }
  const actor = (id: keyof typeof locals) => {
    const g = item(portraitFor(locals[id]).name)
    assert.ok(g instanceof Group)
    const player = actorAt(g)!
    assert.equal(player.root.name, locals[id])
    return player
  }
  const hand = (id: keyof typeof locals, side: 'left' | 'right') => at(actor(id)[`${side}Hand`])
  const record = () => {
    const state: number[] = []
    s.live.traverse(o => {
      state.push(...o.matrixWorld.elements)
      if (o instanceof SkinnedMesh && o.morphTargetInfluences) state.push(...o.morphTargetInfluences)
      if (o instanceof InstancedMesh) state.push(...o.instanceMatrix.array)
      if (o instanceof Mesh && o.name.startsWith('Flying streamers')) state.push(...o.geometry.attributes.position.array)
    })
    return state
  }
  const pose = record()
  assert.equal(actors.length, 16)
  assert.equal(s.directions.length, 1)
  assert.deepEqual([s.walls, s.ticks], [[], []])
  const cast = Object.keys(locals) as (keyof typeof locals)[]

  await t.test('sixteen adult portraits, rooted hair, independent silhouettes and real eye apertures', () => {
    const skulls: number[][] = [], torsos: number[][] = [], base: number[] = [], high: number[] = []
    let masks = 0, veils = 0
    for (const id of cast) {
      const { root } = actor(id)
      assert.ok(portraitFor(locals[id]).study.pigment[2] >= 18)
      const face = root.getObjectByName('Face') as SkinnedMesh
      const cloth = root.getObjectByName('Fabric') as SkinnedMesh
      const hair = root.getObjectByName('Hair') as SkinnedMesh
      assert.equal(face.skeleton.bones.length, 54)
      assert.equal(face.morphTargetInfluences!.length, 6)
      assert.deepEqual(Object.keys(cloth.morphTargetDictionary!), ['sit', 'kneel'])
      assert.ok(!Array.isArray(cloth.material) && 'map' in cloth.material && cloth.material.map instanceof DataTexture)
      skulls.push(fitted(face, hair))
      torsos.push(builds(cloth))
      let triangles = 0, refined = 0
      root.traverse(o => {
        if (!(o instanceof SkinnedMesh)) return
        assert.ok(o.skeleton === face.skeleton && o.castShadow && o.receiveShadow)
        const n = o.geometry.index!.count / 3
        triangles += n
        refined += o.parent === root ? near(o) : n
        if (o.name.startsWith('Mantilla')) ++veils
        if (!o.name.startsWith('Masque')) return
        masks++
        const axis = new Vector3(0, 0, 1).transformDirection(root.getObjectByName('head')!.matrixWorld)
        const up = new Vector3(0, 1, 0).transformDirection(root.getObjectByName('head')!.matrixWorld)
        for (const eye of ['eyeL', 'eyeR']) {
          const origin = at(root.getObjectByName(eye)!).addScaledVector(axis, .29)
          const ray = new Raycaster(origin, axis.clone().negate(), 0, .303)
          assert.equal(ray.intersectObject(o, false).length, 0, `${id} ${eye} obstructed`)
          ray.ray.origin.addScaledVector(up, .019)
          assert.ok(ray.intersectObject(o, false).length, `${id} missing mask rim`)
        }
      })
      assert.ok(refined > 2 * triangles, id)
      base.push(triangles)
      high.push(refined)
    }
    assert.equal(masks, 13)
    assert.equal(veils, 4)
    assert.ok(separation(skulls) > 2 && separation(torsos) > 4)
    const range = (a: number[]) => `${Math.min(...a)}–${Math.max(...a)}`
    t.diagnostic(`${masks} pierced masks, ${veils} veils; ${range(base)} → ${range(high)} triangles per portrait`)
    t.diagnostic(`Closest profiles: ${separation(skulls).toFixed(2)} mm head, ${separation(torsos).toFixed(2)} mm torso`)
  })

  await t.test('the bow stays across a string, the reed meets the lips and a hand strikes the drumhead', () => {
    const violin = item('Campo · Baroque violin'), bow = item('Campo · Horsehair bow')
    const pipe = item('Campo · Boxwood piffero'), drum = item('Campo · Calfskin tamburello')
    const offsets: number[] = []
    for (let i = 0; i <= 152; i++) {
      seek(4 + i * 19.98 / 152)
      close(at(bow), hand('violin', 'right'))
      close(at(drum, drumR, -.0275, 0), hand('drum', 'left'))
      close(at(pipe, .032, holes[1], .009), hand('reed', 'left'))
      close(at(pipe, -.032, holes[4], .009), hand('reed', 'right'))
      const gap = [0, 1, 2, 3].map(j => {
        const p = bow.worldToLocal(at(violin, ...stringAt(j, bow.position.z)))
        assert.ok(p.x > .04 && p.x < .61)
        return hairY - p.y - (.00101 - j * .000077)
      })
      assert.ok(Math.abs(Math.min(...gap)) < .00001)
      offsets.push(bow.position.x)
    }
    assert.ok(Math.max(...offsets) - Math.min(...offsets) > .21)
    const through = (x: number) => {
      const ray = new Raycaster(at(violin, x, .08, -.0055),
        new Vector3(0, -1, 0).transformDirection(violin.matrixWorld))
      return violin.worldToLocal(ray.intersectObjects(violin.children, false)[0].point).y
    }
    assert.ok(through(.044) - through(.036) > .03, 'painted sound hole')
    for (const y of holes) {
      const depth = (x: number) => {
        const ray = new Raycaster(at(pipe, x, y, .1), new Vector3(0, 0, -1).transformDirection(pipe.matrixWorld))
        return pipe.worldToLocal(ray.intersectObjects(pipe.children, false)[0].point).z
      }
      assert.ok(depth(.0073) - depth(0) > .018, 'unpierced tone hole')
    }
    const handHeight = () => {
      const palm = actor('drum').root.getObjectByName('Face') as SkinnedMesh
      const map = new Matrix4().copy(drum.matrixWorld).invert().multiply(palm.matrixWorld)
      const p = new Vector3(), a = palm.geometry.attributes
      let y = Infinity
      for (let i = 0; i < a.position.count; i++) if (palm.skeleton.bones[a.skinIndex.getX(i)].name === 'f33R') {
        palm.getVertexPosition(i, p).applyMatrix4(map)
        if (Math.hypot(p.x, p.z) < drumR) y = Math.min(y, p.y)
      }
      return y
    }
    seek(4)
    assert.ok(Math.abs(handHeight()) < .002)
    seek(4.01)
    assert.ok(handHeight() > .09)
    const lips = actor('reed').root.getObjectByName('lips')!
    const separations: number[] = []
    const face = actor('reed').root.getObjectByName('Face') as SkinnedMesh
    const pads = holes.map(y => ({ y, min: Infinity, max: 0 }))
    for (let i = 0; i < 64; ++i) {
      seek(4 + i / 64)
      separations.push(at(lips).distanceTo(at(pipe)))
      for (const pad of pads) {
        if (pad.min < .001 && pad.max > .008) continue
        // Look up through each aperture. Measure against the triangles
        // themselves; a vertex can sit several mm away from the centre.
        const ray = new Raycaster(at(pipe, 0, pad.y),
          new Vector3(0, 0, 1).transformDirection(pipe.matrixWorld), 0, .06)
        const hit = ray.intersectObject(face, false)[0]
        assert.ok(hit)
        const gap = pipe.worldToLocal(hit.point).z - bore(pad.y)
        pad.min = Math.min(pad.min, gap)
        pad.max = Math.max(pad.max, gap)
      }
    }
    assert.ok(Math.max(...separations) > .056 && Math.min(...separations) < .003)
    for (const { min, max } of pads) assert.ok(Math.abs(min) < .001 && max > .008, `inactive pad ${min}–${max}`)
  })

  await t.test('the written corrente drives stops, single-bow trills, reed breaths and displaced accents', () => {
    const violin = item('Campo · Baroque violin'), bow = item('Campo · Horsehair bow')
    const fingers = actor('violin').root.getObjectByName('Face') as SkinnedMesh
    const pipe = item('Campo · Boxwood piffero'), drum = item('Campo · Calfskin tamburello')
    const lips = actor('reed').root.getObjectByName('lips')!
    // Invert phase on the real paragraph divisions, including re-entries.
    const play = (bar: number, eighth: number, entrance = 0) => {
      const t = phase(strains[entrance].start) + (6 * bar + eighth) * quaver
      let p = 4
      while (phase(p + 1) < t) p++
      seek(p + (t - phase(p)) / (phase(p + 1) - phase(p)))
      return bow.worldToLocal(at(violin, 0, 0, bow.position.z)).x
    }
    function stop(course: number, midi: number) {
      const length = .321 * 2 ** (([55, 62, 69, 76][course] - midi) / 12)
      const [x, y, z] = stringAt(course, length)
      const ray = new Raycaster(at(violin, x, y + .036, z),
        new Vector3(0, -1, 0).transformDirection(violin.matrixWorld), 0, .05)
      assert.ok(ray.intersectObject(fingers, false).some(hit =>
        Math.abs(violin.worldToLocal(hit.point).y - y) < .001), `missed MIDI ${midi}`)
      const contact = bow.worldToLocal(at(violin, ...stringAt(course, bow.position.z)))
      assert.ok(Math.abs(hairY - contact.y - (.00101 - course * .000077)) < .00001)
    }
    const starts = play(0, .34), middle = play(0, 1.15), end = play(0, 1.85)
    assert.ok(starts > middle && middle > end && play(0, 2.7) > end)
    for (const [bar, q, course, midi] of [[0, 1, 2, 74], [1, 3.4, 1, 67], [2, 4.5, 3, 81]]) {
      play(bar, q)
      stop(course, midi)
    }
    const stroke = [76, 74, 76, 74].map((pitch, j) => {
      const travel = play(8, (j * trill + .058) / quaver)
      stop(2, pitch)
      return travel
    })
    assert.ok(stroke.slice(1).every((x, i) => (x - stroke[i]) * (stroke[1] - stroke[0]) > 0))
    assert.ok(Math.abs(play(7, 4.23) - play(7, 4.81)) < 1e-6, 'bow moved during rest')
    for (const [bar, q, entrance, sounds] of [[0, .5, 0, 0], [4, .5, 0, 1], [7, 4, 0, 0],
      [8, .5, 0, 1], [0, .5, 1, 0], [0, .5, 2, 1]]) {
      play(bar, q, entrance)
      const gap = at(pipe).distanceTo(at(lips))
      assert.ok(sounds ? gap < .003 : gap > .056, `reed at ${entrance}:${bar}:${q}`)
    }
    // The reed enters on F, then A and a forked B-flat. Check which
    // holes are actually vented, not just that the hands are moving.
    for (const [q, open] of [[.5, '000010'], [2.5, '001111'], [4.5, '010111']] as const) {
      play(4, q)
      const pads = actor('reed').root.getObjectByName('Face')!
      assert.equal(holes.map(y => {
        const ray = new Raycaster(at(pipe, 0, y), new Vector3(0, 0, 1).transformDirection(pipe.matrixWorld))
        return +(pipe.worldToLocal(ray.intersectObject(pads, false)[0].point).z - bore(y) > .005)
      }).join(''), open)
    }
    // The sixth bar stresses beats 1 and 3; the seventh only beat 2.
    for (const j of [0, 1, 5, 6]) for (let i = 0; i < 6; ++i) {
      play(j, i)
      const hit = bars[j].drum.some(mark => mark.i === i)
      const height = drum.worldToLocal(hand('drum', 'right')).y
      assert.ok(hit ? height < .03 : height > .064, `drum at ${j}:${i}`)
    }
    play(0, .91)
    const accent = drum.worldToLocal(hand('drum', 'right')).y
    play(0, 4.91)
    assert.ok(accent > drum.worldToLocal(hand('drum', 'right')).y + .04)
  })

  await t.test('gold stays where applied, ribbons follow the hand and the same admission goes there and back', () => {
    const gilt = item('Wet gilding')
    assert.ok(gilt instanceof Mesh && gilt.geometry instanceof TubeGeometry)
    const pass = item('Campo · Stamped theatre admission')
    const paint = item('Campo · Sable brush')
    let last = -1
    for (const p of [4, 4.145, 4.41, 5.53, 7.85, 13, 15, 19.574, 22.341]) {
      seek(p)
      const fraction: number = gilt.geometry.drawRange.count / gilt.geometry.index!.count
      assert.ok(fraction > last)
      last = fraction
      close(at(paint), hand('maker', 'right'))
      close(gilt.localToWorld(gilt.geometry.parameters.path.getPointAt(fraction)), at(paint, 0, brushTip), .0012)
      close(at(item('Campo · Rotating silk bobbin')), hand('silk', 'right'))
      const sample = item('Madder silk · measured length')
      assert.ok(sample instanceof Mesh)
      const a = sample.geometry.attributes.position
      close(sample.localToWorld(new Vector3().fromBufferAttribute(a, a.count - 4)), hand('silk', 'left'), .004)
    }
    seek(23)
    assert.equal(gilt.geometry.drawRange.count, gilt.geometry.index!.count)
    for (const p of [4.1, 4.37, 6.2, 14, 17, 13.85, 4.37, 4]) {
      seek(p)
      if (p < 4.42 || p >= 13.8) close(at(pass, 0, 0, .06), hand('patron', 'left'))
      if (p >= 4.37 && p <= 14) close(at(pass, 0, 0, -.06), hand('usher', 'right'))
    }
  })

  await t.test('a supporting foot stays planted, the pair separate and rejoin, the principal path remains open', () => {
    seek(4)
    const distance = () => hand('partner', 'left').distanceTo(hand('dancer', 'right'))
    assert.ok(distance() < .03)
    const shoe = actor('partner').root.getObjectByName('footR')!
    const first = at(shoe)
    seek(4.015)
    close(at(shoe), first)
    seek(4.45)
    assert.ok(distance() > .85)
    seek(5.31)
    assert.ok(distance() < .03)
    const streamers = s.live.children.filter(o => o.name.startsWith('Flying streamers'))
    assert.equal(streamers.length, 4)
    for (let j = 0; j < 85; ++j) {
      seek(4 + j * 19.936 / 84)
      for (const label of cast) {
        const root = actor(label).root
        for (const joint of ['footL', 'footR', 'handL', 'handR', 'head']) {
          assert.ok(Math.abs(at(root.getObjectByName(joint)!).x) > 2, `${label}: entered central path`)
        }
      }
      for (const mesh of streamers) {
        assert.ok(mesh instanceof Mesh)
        mesh.geometry.computeBoundingBox()
        assert.ok(mesh.geometry.boundingBox!.max.x < -2)
      }
    }
  })

  await t.test('entry on a later line, hold, replay and reverse restore joints and moving fabric exactly', () => {
    seek(direct)
    assert.deepEqual(record(), pose)
    seek(direct, 17)
    assert.deepEqual(record(), pose)
    s.live.traverseVisible(o => {
      assert.ok(!(o instanceof Light))
      if (!(o instanceof Mesh)) return
      const g = o.geometry, a = g.attributes
      assert.ok(g.index && g.index.count > 0)
      for (const i of g.index.array) {
        if (!Number.isFinite(a.position.getX(i) + a.position.getY(i) + a.position.getZ(i))
          || !(a.normal.getX(i) || a.normal.getY(i) || a.normal.getZ(i))) assert.fail(`${o.name} vertex ${i}`)
      }
    })
    seek(4)
    const cost = budget(s, false)
    t.diagnostic(`Crowd with props: ${cost.total} triangles, ${cost.inView} in view, ${cost.draws} visible batches`)
  })
})
