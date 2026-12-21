import assert from 'node:assert/strict'
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { test } from 'node:test'
import sharp from 'sharp'
import * as T from 'three'
import { stock as venetian } from '../src/volumes/amontillado/materials'
import { volumes } from '../src/volumes/library'
import { stock } from '../src/volumes/peter-pan/materials'
import { engraving, surfaceDetail } from '../src/world/patina'
import { Stage } from '../src/world/stage'
import { box, plane, surfacesReady } from '../src/world/workshop'
import { localStage } from './stage-environment'

const visits = volumes.find(v => v.id === 'peter-pan')!.book.settings
const directory = 'public/scene/peter-pan'
const finish = {
  bark: 'timber', earth: 'stone', moss: 'stone', sand: 'stone',
  reef: 'stone', plank: 'timber', linen: 'woven', slate: 'stone',
} as const
const kinds = Object.keys(finish) as (keyof typeof finish)[]
const plates = kinds.flatMap(k => ['', '-n', '-arm'].map(s => `${directory}/${k}${s}.webp`))

test('Peter Pan: every CC0 texture input has a maker, scale, original file and pinned digest', () => {
  type Image = { url: string; sha256: string }
  type Source = { artists: string; page: string; metres: number; color: Image; normal: Image; arm: Image; height: Image }
  const ledger = JSON.parse(readFileSync(`${directory}/scans.json`, 'utf8'))
  const notes = readFileSync(`${directory}/CREDITS.md`, 'utf8')
  assert.equal(ledger.license, 'CC0-1.0')
  assert.equal(ledger.terms, 'https://polyhaven.com/license')
  assert.ok(notes.includes(ledger.terms) && notes.includes('../amontillado/CREDITS.md'))
  const originals = new Set<string>()
  for (const [id, scan] of Object.entries<Source>(ledger.sources)) {
    assert.equal(scan.page, `https://polyhaven.com/a/${id}`)
    assert.ok(scan.metres > 0 && scan.artists && notes.includes(scan.page) && notes.includes(scan.artists), id)
    assert.match(scan.normal.url, /_nor_gl_/)
    assert.match(scan.height.url, /_disp_/)
    for (const { url, sha256 } of [scan.color, scan.normal, scan.arm, scan.height]) {
      assert.ok(url.startsWith('https://dl.polyhaven.org/file/ph-assets/Textures/'))
      assert.ok(url.includes(`/2k/${id}/${id}_`))
      assert.match(sha256, /^[0-9a-f]{64}$/)
      originals.add(sha256)
    }
  }
  assert.equal(originals.size, 56)
})

function channel(data: Uint8Array, c: number) {
  let sum = 0, square = 0, n = 0
  for (let i = c; i < data.length; i += 3 * 17) {
    sum += data[i]
    square += data[i] ** 2
    n++
  }
  return { mean: sum / n, spread: Math.sqrt(square / n - (sum / n) ** 2) }
}

test('Peter Pan: decode every plate, check wraps, grain, tangent vectors and packed channels within 6 MB', async t => {
  const bytes = readdirSync(directory).reduce((n, file) => n + statSync(`${directory}/${file}`).size, 0)
  t.diagnostic(`${plates.length} WebPs plus provenance: ${bytes} bytes`)
  assert.ok(bytes < 6_000_000)
  for (const path of plates) {
    const { data, info: { width, height, channels } } = await sharp(path).raw().toBuffer({ resolveWithObject: true })
    const arm = path.endsWith('-arm.webp')
    const hero = /\/(bark|reef|plank)[.-]/.test(path)
    assert.equal(width, height)
    assert.equal(channels, 3)
    assert.ok(width >= (arm ? 640 : hero ? 1280 : 1024), path)
    let u = 0, v = 0
    for (let i = 0; i < width; i++) for (let c = 0; c < 3; c++) {
      u += Math.abs(data[3*i*width+c] - data[3*(i*width+width-1)+c])
      v += Math.abs(data[3*i+c] - data[3*(i+width*(width-1))+c])
    }
    assert.ok(Math.max(u,v) / (3 * width) < 10, `${path}: visible wrap seam`)
    const [r,g,b] = [0,1,2].map(c => channel(data,c))
    if (arm) {
      assert.ok(r.mean > 200 && r.spread > 6 && g.spread > 6, `${path}: missing AO or roughness`)
      assert.ok(b.mean < 5, `${path}: dielectric incorrectly treated as metal`)
    } else if (path.endsWith('-n.webp')) {
      for (const axis of [r,g]) assert.ok(Math.abs(axis.mean - 127.5) < 2 && axis.spread > 5, path)
      assert.ok(b.mean > 238, path)
      let error = 0, minZ = 255
      for (let i = 0; i < data.length; i += 3) {
        const x = data[i]-127.5, y = data[i+1]-127.5, z = data[i+2]-127.5
        const length = Math.sqrt(x*x + y*y + z*z) / 127.5
        minZ = Math.min(minZ,z)
        error += (length - 1) ** 2
      }
      assert.ok(minZ > 0, `${path}: normal points inside the surface`)
      assert.ok(Math.sqrt(error / (width * height)) < .075, `${path}: inaccurate unit vectors`)
    } else {
      assert.ok([r,g,b].every(c => c.spread > 7), `${path}: flat pigment`)
      let dx = 0, dy = 0
      for (let i = 0; i < data.length - 3*width; i += 3 * 17) {
        dx += Math.abs(data[i] - data[i+3])
        dy += Math.abs(data[i] - data[i+3*width])
      }
      if (path.endsWith('/bark.webp')) assert.ok(dx > 1.15 * dy, 'the bark furrows should run up V')
      if (path.endsWith('/plank.webp')) assert.ok(dy > 1.6 * dx, 'deck grain should run along U')
      if (path.endsWith('/moss.webp')) assert.ok(g.mean > r.mean + 12 && g.mean > b.mean + 30)
      if (path.endsWith('/linen.webp')) assert.ok(r.mean > 210 && r.mean > b.mean && b.mean > 190)
    }
  }
})

test('Peter Pan: one set of aligned scans per stage across tints, scales, soaking and vertex-coloured clones', async t => {
  const { files } = localStage(t)
  const s = new Stage(visits[4][0])
  t.after(() => s.dispose())
  const faces = kinds.map((kind,i) => {
    const wet = stock(kind, 0xffedc8, 2, .75), dry = stock(kind, 0xffffff, 2), fine = stock(kind)
    assert.equal(stock(kind, 0xffedc8, 2, .75), wet)
    assert.equal(wet.color.getHex(), 0xffedc8)
    assert.equal(fine.color.getHex(), 0xffffff)
    assert.equal(wet.metalness, 0)
    assert.equal(wet.aoMap, wet.roughnessMap)
    assert.ok(dry.roughness > wet.roughness)
    assert.equal(wet.normalMapType, T.TangentSpaceNormalMap)
    assert.ok(wet.normalScale.y > 0)
    for (const key of ['map', 'normalMap', 'roughnessMap'] as const) {
      const map = wet[key]!
      assert.equal(map, dry[key])
      assert.notEqual(map, fine[key])
      assert.equal(map.source, fine[key]!.source)
      assert.equal(map.colorSpace, key === 'map' ? T.SRGBColorSpace : T.NoColorSpace)
      assert.equal(map.channel, 0)
      assert.deepEqual(map.repeat.toArray(), [.5,.5])
      assert.deepEqual(fine[key]!.repeat.toArray(), [1,1])
      assert.equal(map.wrapS, T.RepeatWrapping)
      assert.equal(map.wrapT, T.RepeatWrapping)
      assert.ok(map.generateMipmaps && map.anisotropy >= 4)
    }
    const clone = wet.clone()
    clone.vertexColors = true
    assert.equal(wet.vertexColors, false)
    for (const mesh of [box(s.fixed, clone, 4, 1, .1, 0, i, 0), plane(s.live, fine, 4, 1, 0, i, 1)]) {
      const uv = mesh.geometry.attributes.uv
      assert.equal(Math.max(...Array.from({ length: uv.count }, (_, j) => uv.getX(j))), 4)
    }
    return clone
  })
  await s.prepare()
  assert.deepEqual(files, new Set(plates))
  surfaceDetail(s)
  surfaceDetail(s)
  for (const [i,m] of faces.entries()) {
    const shader = { ...T.ShaderLib.physical, uniforms: {} } as T.WebGLProgramParametersWithUniforms
    m.onBeforeCompile(shader, {} as T.WebGLRenderer)
    const u = shader.uniforms
    assert.equal(u.stockWet.value, .75)
    assert.equal(u.etchMap.value, engraving(finish[kinds[i]]))
    assert.deepEqual(Object.keys(u).filter(k => u[k].value instanceof T.Texture), ['etchMap'])
    assert.equal(shader.fragmentShader.match(/uniform sampler2D etchMap/g)?.length, 1)
    assert.match(shader.fragmentShader, /ambientOcclusion = .*panArm\.r/)
    assert.match(shader.fragmentShader, /roughness \* panArm\.g/)
    assert.match(shader.fragmentShader, /normalScale \* .*panFilm/)
  }
  assert.equal(new Set(faces.map(m => m.customProgramCacheKey())).size, 1)
})

test('Peter Pan: validate scales, clamp water, and share unchanged Venetian materials', t => {
  localStage(t)
  const s = new Stage(visits[0][0])
  t.after(() => s.dispose())
  for (const x of [-1,0,NaN,Infinity]) assert.throws(() => stock('bark', 0xffffff, x), RangeError)
  assert.throws(() => stock('bark', 0xffffff, 1, NaN), RangeError)
  assert.equal(stock('sand', 0xffffff, 1, -1), stock('sand'))
  assert.equal(stock('sand', 0xffffff, 1, 2), stock('sand', 0xffffff, 1, 1))
  for (const kind of ['timber','iron','limestone','granite','paving','brick','plaster','marble'] as const) {
    const reused = stock(kind, 0xeef4da, 1.3, .4)
    assert.equal(reused, venetian(kind, 0xeef4da, 1.3, .4))
    assert.notEqual(reused.customProgramCacheKey(), stock('plank').customProgramCacheKey())
    assert.equal(reused.map!.name, `amontillado/${kind}`)
  }
  assert.match(T.ShaderChunk.aomap_fragment, /texture2D\( aoMap, vAoMapUv \)/)
  assert.doesNotMatch(T.ShaderLib.physical.fragmentShader, /panFinish/)
})

test('Peter Pan: late plates cannot fill a new stage or release its loading gate', async t => {
  const pending: (() => void)[] = []
  t.mock.method(T.ImageLoader.prototype, 'load', (_url: string, done: (image: object) => void) => {
    pending.push(() => done({ width: 1280, height: 1280 }))
  })
  function deck() {
    const stage = new Stage(visits[13][0])
    const m = stock('plank', 0xffffff, 1.2, .62)
    box(stage.fixed, m, 3, .1, 1, 0, 0, 0)
    box(stage.live, stock('plank', 0xfedcb1, 1.2), 3, .1, 1, 0, 1, 0)
    const maps = [m.map!, m.normalMap!, m.roughnessMap!]
    const disposed: T.Texture[] = []
    for (const map of maps) map.addEventListener('dispose', () => disposed.push(map))
    return { stage, maps, disposed }
  }
  const old = deck(), oldReady = surfacesReady()
  old.stage.dispose()
  assert.equal(old.disposed.length, 3)
  const next = deck()
  assert.equal(pending.length, 6)
  let prepared = false
  const ready = next.stage.prepare().then(() => { prepared = true })
  for (const callback of pending.slice(0,3)) callback()
  await oldReady
  for (const [i,map] of next.maps.entries()) {
    assert.notEqual(map.source, old.maps[i].source)
    assert.ok(old.maps[i].image)
    assert.equal(map.image, null)
  }
  pending[3](); pending[4]()
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(prepared, false)
  pending[5]()
  await ready
  assert.ok(next.maps.every(m => m.image))
  next.stage.dispose()
  assert.equal(next.disposed.length, 3)
})
