import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'
import sharp from 'sharp'
import * as T from 'three'
import { stock, type Stock } from '../src/volumes/amontillado/materials'
import { volumes } from '../src/volumes/library'
import { engraving, surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { box, plane, surfacesReady } from '../src/world/workshop'
import { localStage } from './stage-environment'

const visits = volumes.find(v => v.id === 'amontillado')!.book.settings[0]
const kinds: Stock[] = ['limestone', 'brick', 'granite', 'timber', 'plaster', 'paving', 'iron', 'marble']
const directory = 'public/scene/amontillado'
const plates = kinds.flatMap(k => ['', '-n', '-arm'].map(s => `${directory}/${k}${s}.webp`))

test('all ten CC0 sources have credits and pinned color, OpenGL normal and ARM originals', () => {
  type File = { url: string; sha256: string }
  type Source = { page: string; artists: string; color: File; normal: File; arm: File }
  const ledger = JSON.parse(readFileSync(`${directory}/scans.json`, 'utf8'))
  const notes = readFileSync(`${directory}/CREDITS.md`, 'utf8')
  assert.equal(ledger.license, 'CC0-1.0')
  assert.equal(Object.keys(ledger.sources).length, 10)
  for (const scan of Object.values<Source>(ledger.sources)) {
    assert.ok(notes.includes(scan.page) && notes.includes(scan.artists), scan.page)
    assert.match(scan.normal.url, /_nor_gl_/)
    for (const { url, sha256 } of [scan.color, scan.normal, scan.arm]) {
      assert.ok(url.startsWith('https://dl.polyhaven.org/file/ph-assets/Textures/'))
      assert.match(sha256, /^[0-9a-f]{64}$/)
    }
  }
})

function channel(data: Uint8Array, c: number) {
  let n = 0, sum = 0, square = 0
  for (let i = c; i < data.length; i += 3 * 127) {
    sum += data[i]
    square += data[i] ** 2
    n++
  }
  return { mean: sum / n, spread: Math.sqrt(square / n - (sum / n) ** 2) }
}

test('the shipped plates have continuous edges, relief and real cavity, roughness and oxide data', async t => {
  const bytes = readdirSync(directory).reduce((n, file) => n + statSync(`${directory}/${file}`).size, 0)
  t.diagnostic(`${plates.length} WebPs and provenance: ${bytes} bytes`)
  assert.ok(bytes < 14_000_000)
  for (const path of plates) {
    const { data, info: { width, height, channels } } = await sharp(path).raw().toBuffer({ resolveWithObject: true })
    const arm = path.endsWith('-arm.webp')
    const hero = /\/(limestone|brick|granite|timber)[.-]/.test(path)
    assert.equal(channels, 3)
    assert.equal(width, height)
    assert.ok(width >= (hero ? 2048 : 1536) - (arm ? 512 : 0), path)
    let along = 0, across = 0
    for (let i = 0; i < width; i++) for (let c = 0; c < 3; c++) {
      along += Math.abs(data[3*i*width+c] - data[3*(i*width+width-1)+c])
      across += Math.abs(data[3*i+c] - data[3*(i+width*(height-1))+c])
    }
    assert.ok(Math.max(along, across) / (3 * width) < 10, `${path}: visible wrap seam`)
    const [r, g, b] = [0, 1, 2].map(c => channel(data, c))
    if (arm) {
      assert.ok(r.mean > 200 && r.spread > 3 && g.spread > 5, `${path}: missing AO or roughness`)
      if (path.endsWith('/iron-arm.webp')) {
        let rust = 0, oxide = 0, iron = 0, bare = 0
        for (let i = 0; i < data.length; i += 3 * 127) {
          if (data[i+2] < 50) { rust += data[i+1]; oxide++ }
          if (data[i+2] > 220) { iron += data[i+1]; bare++ }
        }
        assert.ok(oxide > 100 && bare > 100 && rust / oxide > iron / bare + 40, 'rust must dull the iron')
      } else assert.ok(b.mean < 5, `${path}: metallic mineral`)
    } else if (path.endsWith('-n.webp')) {
      for (const axis of [r, g]) assert.ok(Math.abs(axis.mean - 127.5) < 2 && axis.spread > 5, path)
      assert.ok(b.mean > 238, `${path}: normals face into surface`)
      let error = 0, n = 0
      for (let i = 0; i < data.length; i += 3 * 127) {
        const length = Math.hypot(data[i]-127.5, data[i+1]-127.5, data[i+2]-127.5) / 127.5
        error += (length - 1) ** 2
        n++
      }
      assert.ok(Math.sqrt(error / n) < .075, `${path}: broken tangent vectors`)
    } else {
      assert.ok(r.spread > 7 && g.spread > 7 && b.spread > 7, `${path}: flat pigment`)
      if (path.endsWith('/timber.webp')) {
        let dx = 0, dy = 0
        for (let i = 0; i < data.length - 3*width; i += 3 * 127) {
          dx += Math.abs(data[i] - data[i+3])
          dy += Math.abs(data[i] - data[i+3*width])
        }
        assert.ok(dy > 1.35 * dx, 'timber grain should run along U')
      }
    }
  }
})

test('metre UVs, scale variants and vertex-tinted castings keep all five channels aligned with patina', async t => {
  const { files } = localStage(t)
  const stage = new Stage(visits[3])
  t.after(() => stage.dispose())
  const faces = kinds.map((kind, i) => {
    const wet = stock(kind, 0xffedda, 2, .72)
    assert.equal(wet, stock(kind, 0xffedda, 2, .72))
    assert.equal(wet.color.getHex(), 0xffedda)
    const dry = stock(kind, 0xffedda, 2)
    assert.ok(dry.roughness > wet.roughness)
    assert.equal(dry.map, wet.map)
    assert.equal(wet.aoMap, wet.roughnessMap)
    assert.equal(wet.metalnessMap, kind === 'iron' ? wet.roughnessMap : null)
    assert.equal(wet.normalMapType, T.TangentSpaceNormalMap)
    assert.ok(wet.normalScale.y > 0)
    const fine = stock(kind)
    assert.notEqual(fine.map, wet.map)
    assert.equal(fine.map!.source, wet.map!.source)
    assert.equal(fine.map!.repeat.x, 1)
    for (const map of [wet.map!, wet.normalMap!, wet.roughnessMap!]) {
      assert.equal(map.colorSpace, map === wet.map ? T.SRGBColorSpace : T.NoColorSpace)
      assert.equal(map.channel, 0)
      assert.ok(map.generateMipmaps && map.anisotropy >= 4)
      assert.equal(map.wrapS, T.RepeatWrapping)
      assert.equal(map.wrapT, T.RepeatWrapping)
      assert.deepEqual(map.repeat.toArray(), [.5, .5])
    }
    const face = wet.clone()
    face.vertexColors = true
    assert.equal(wet.vertexColors, false)
    const block = box(stage.fixed, wet, 4, 1, .2, 0, i, 0)
    const slab = plane(stage.live, fine, 4, 1, 0, i, 1)
    for (const mesh of [block, slab]) {
      const uv = mesh.geometry.attributes.uv
      assert.equal(Math.max(...Array.from({ length: uv.count }, (_, j) => uv.getX(j))), 4)
    }
    stage.live.add(new T.InstancedMesh(block.geometry, face, 2))
    return face
  })
  await stage.prepare()
  assert.deepEqual(files, new Set(plates))
  surfaceDetail(stage)
  surfaceDetail(stage)
  for (const [i, m] of faces.entries()) {
    const shader = { ...T.ShaderLib.physical, uniforms: {} } as T.WebGLProgramParametersWithUniforms
    m.onBeforeCompile(shader, {} as T.WebGLRenderer)
    assert.equal(shader.uniforms.stockWet.value, .72)
    const detail = kinds[i] === 'iron' ? 'brushed' : kinds[i] === 'timber' ? 'timber' : 'stone'
    assert.equal(shader.uniforms.etchMap.value, engraving(detail))
    const addedMaps = Object.keys(shader.uniforms).filter(key => shader.uniforms[key].value instanceof T.Texture)
    assert.deepEqual(addedMaps, ['etchMap'])
    assert.equal(shader.fragmentShader.match(/uniform sampler2D etchMap/g)?.length, 1)
    assert.match(shader.fragmentShader, /ambientOcclusion = .*arm\.r/)
    assert.match(shader.fragmentShader, /roughness \* arm\.g/)
    assert.match(shader.fragmentShader, /metalness \* arm\.b/)
    assert.match(shader.vertexShader, /gl_InstanceID/)
  }
})

test('a late download for a disposed crypt cannot fill the next visit or release its loading gate', async t => {
  const pending: (() => void)[] = []
  t.mock.method(T.ImageLoader.prototype, 'load', (url: string, done: (image: object) => void) => {
    const image = { url, width: 2048, height: 2048 }
    pending.push(() => done(image))
    return image
  })
  function wall(visit: number) {
    const stage = new Stage(visits[visit])
    const stone = stock('granite', 0xffffff, 1.75, .82)
    box(stage.fixed, stone, 1, 2, .23, 0, 1, 0)
    box(stage.live, stock('granite', 0xdedcd9, 1.75), 1, 2, .23, 1, 1, 0)
    const maps = [stone.map!, stone.normalMap!, stone.roughnessMap!]
    const disposed: T.Texture[] = []
    for (const map of maps) map.addEventListener('dispose', () => disposed.push(map))
    return { stage, maps, disposed }
  }
  const old = wall(6)
  const oldReady = surfacesReady()
  assert.equal(pending.length, 3)
  old.stage.dispose()
  assert.equal(old.disposed.length, 3)
  const next = wall(7)
  assert.equal(pending.length, 6)
  let prepared = false
  const ready = next.stage.prepare().then(() => { prepared = true })
  for (const finish of pending.slice(0, 3)) finish()
  await oldReady
  for (const [i, map] of next.maps.entries()) {
    assert.notEqual(map.source, old.maps[i].source)
    assert.ok(old.maps[i].image)
    assert.equal(map.image, null)
  }
  pending[3](); pending[4]()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(prepared, false)
  pending[5]()
  await ready
  assert.ok(next.maps.every(map => map.image))
  next.stage.dispose()
  assert.equal(next.disposed.length, 3)
})
