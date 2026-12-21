import assert from 'node:assert/strict'
import test from 'node:test'
import { Box3, Mesh, Raycaster, Vector3 } from 'three'
import { volumes } from '../src/volumes/library'
import { shadow } from '../src/volumes/peter-pan/firsts/shadow'
import { Stage } from '../src/world/stage'
import { localStage } from './stage-environment'

test('a cut silhouette: open legs, mobile fingertips, one rolling edge and two needle marks', t => {
  localStage(t)
  const s = new Stage(volumes.find(v => v.id === 'peter-pan')!.book.settings[1][0])
  t.after(() => s.dispose())
  const { root, sample } = shadow(s)
  assert.equal(root.parent, s.live)
  const cloth = root.getObjectByName('The frayed edge') as Mesh
  const g = cloth.geometry
  const size = () => new Box3().setFromObject(root).getSize(new Vector3())
  const down = (x: number, z: number) =>
    new Raycaster(new Vector3(x, .4, z), new Vector3(0, -1, 0)).intersectObject(cloth).length
  const flat = size()
  assert.ok(Math.abs(flat.z - 1.27) < .001 && flat.x > .84 && flat.y < .006)
  assert.ok(down(.06, -.015) && down(-.07, -.015) && down(0, -.87))
  assert.equal(down(0, -.22), 0)
  assert.equal(down(.21, -.61), 0)
  assert.ok(cloth.castShadow && cloth.receiveShadow)
  const { position, normal } = g.attributes
  const coords = () => new Float32Array(position.array)
  const first = coords()
  sample(0, 0, 2.7)
  assert.ok(first.some((x, i) => Math.abs(x - position.array[i]) > .01))
  sample(0, .95, 2.7)
  const fallen = size()
  assert.ok(fallen.y > .07 && fallen.z < 1.12)
  const edge = root.getObjectByName('fold')!
  let z = -Infinity
  const n = new Vector3()
  for (let i = 0; i <= 16; i++) {
    sample(i / 16, .5, i / 12)
    assert.ok(edge.position.z > z)
    z = edge.position.z
    for (let j = 0; j < normal.count; j++) {
      assert.ok(n.fromBufferAttribute(normal, j).length() > .999, `normal ${j} at roll ${i}`)
    }
  }
  const rolled = size()
  assert.ok(rolled.x < .55 && rolled.y < .10 && rolled.z < .11 && rolled.z > .065)
  sample(.42, .3, 4.2)
  const between = coords()
  const pin = (name: string) => root.getObjectByName(name)!.position.toArray()
  const temple = pin('forehead')
  sample(1, 1, 18)
  sample(.42, .3, 4.2)
  assert.deepEqual(coords(), between)
  assert.deepEqual(pin('forehead'), temple)
  sample(0, 0, 0)
  assert.deepEqual(coords(), first)
  assert.ok(Math.abs(pin('heelR')[0] + .055) < 1e-6 && Math.abs(pin('heelL')[0] - .055) < 1e-6)
})
