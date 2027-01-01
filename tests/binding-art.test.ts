import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { test } from 'node:test'
import { parseHTML } from 'linkedom'
import sharp from 'sharp'
import { LinearMipmapLinearFilter, NoBlending, SRGBColorSpace, Vector3 } from 'three'
import { collection } from '../src/collection'
import type { Surface } from '../src/book-mesh'

test('the published binding directory and preloads match the playable shelf exactly', () => {
  const books = collection(() => {}, () => {})
  assert.equal(books.length, 6)
  assert.equal(books[3].artwork, '/binding/press/amontillado')
  assert.equal(books[4].artwork, '/binding/press/peter-pan')
  assert.equal(books.at(-1)!.artwork, '/binding/press/peter-rabbit')
  const prints = books.flatMap(({ artwork }) =>
    ['cover', 'spine', 'back', 'frontispiece'].map(plate => `${artwork}/${plate}.webp`))
  const materials = ['/binding/pages.webp', '/binding/paper.webp', '/binding/walnut.webp']
  const files = readdirSync('public/binding', { recursive: true, withFileTypes: true })
    .filter(file => file.isFile())
    .map(file => '/' + relative('public', join(file.parentPath, file.name)).split(sep).join('/'))
  assert.deepEqual(files.sort(), [...prints, ...materials].sort())
  const unique = new Set(prints.map(path => createHash('sha256').update(readFileSync(`public${path}`)).digest('hex')))
  assert.equal(unique.size, 24, 'each book has its own front, back, spine and frontispiece')

  const { document } = parseHTML(readFileSync('index.html', 'utf8'))
  const preloads = [...document.querySelectorAll('link[rel="preload"][as="image"]')].map(link => link.getAttribute('href'))
  const spines = books.map(({ artwork }) => `${artwork}/spine.webp`)
  assert.deepEqual(preloads.sort(), [...spines, `${books.at(-1)!.artwork}/cover.webp`].sort())
})

test('the frontispieces print both ink and clear paper, including in audio-only mode', async () => {
  for (const book of collection(() => {}, () => {})) {
    const pixels=await sharp(`public${book.artwork}/frontispiece.webp`).greyscale().raw().toBuffer()
    const ink=pixels.filter(v=>v<160).length/pixels.length
    const paper=pixels.filter(v=>v>235).length/pixels.length
    assert.ok(ink>.1 && paper>.4,`${book.title} · ${ink} ink, ${paper} paper`)
  }
})

// Supply only the canvas I/O boundary. The app itself loads the plates,
// generates mip levels, projects the meshes, samples and depth-tests them.
// No browser, WebGL driver, screenshot or image file output is involved.
function memory(width: number, height: number) {
  return { width, height, data: new Uint8ClampedArray(width*height*4) }
}

test('real printed bindings survive a full rotation without WebGL', async t => {
  const { document, Event } = parseHTML(readFileSync('index.html','utf8'))
  const window = Object.assign(new EventTarget(), { matchMedia: () => ({ matches: true }), clearTimeout })
  const queue: FrameRequestCallback[] = []
  Object.assign(globalThis, { document, window, requestAnimationFrame: (fn: FrameRequestCallback) => queue.push(fn) })
  const { Bookshelf } = await import('../src/bookshelf')
  const { profile } = await import('../src/binding')
  const images: HTMLImageElement[] = []
  const pixels = new Map<string, ReturnType<typeof memory>>()
  const reads = new Map<string, number>()
  let frame: ReturnType<typeof memory>, updates = 0
  const make = document.createElement.bind(document)
  document.createElement = (tag: string) => {
    const node = make(tag)
    if (tag === 'img') images.push(node as HTMLImageElement)
    if (tag === 'canvas') {
      let source: string
      const getContext = (kind: string) => kind === '2d' ? {
        createImageData: memory,
        drawImage(image: HTMLImageElement) { source = image.src },
        getImageData() {
          reads.set(source, (reads.get(source) ?? 0)+1)
          return pixels.get(source)
        },
        putImageData(image: typeof frame) { frame = image; updates++ },
      } : null
      Object.assign(node, { getContext })
    }
    return node
  }
  Object.assign(document.getElementById('library')!, { clientWidth: 680, clientHeight: 420 })
  const view = document.getElementById('binding')!
  view.setPointerCapture = () => {}
  const books = collection(() => {}, () => {})
  const shelf = new Bookshelf(books, () => {})
  const { art } = shelf['shelf'], camera = shelf['camera']
  const raster = art['cpu']!.raster
  const canvas = view.querySelector('canvas')!
  assert.ok(!view.classList.contains('no-canvas'))
  assert.equal(view.querySelectorAll('canvas').length, 1)
  const plates = images.filter(image => image.onload)
  assert.equal(plates.length, books.length*3 + 1, 'one shared paper texture and three prints per title')
  for (const image of plates) {
    const { data, info } = await sharp(`public${image.src}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
    const { width, height } = info
    if (image.src.endsWith('/cover.webp')) {
      assert.ok(width >= 1000 && Math.abs(height - width * 1.45) < 1, `cover dimensions: ${image.src}`)
    }
    pixels.set(image.src, { width, height, data: new Uint8ClampedArray(data.buffer, data.byteOffset, data.byteLength) })
    Object.defineProperties(image, { naturalWidth: { value: width }, naturalHeight: { value: height } })
    image.dispatchEvent(new Event('load'))
  }
  assert.equal(queue.length, 1, 'all image completions coalesce into one repaint')
  queue.shift()!(0)
  const maps = art.parts.map(mesh => mesh.material.map)

  await t.test('one contiguous UV chart per spine, with full resolution, opaque, mipmapped prints', () => {
    let length = 0
    const offsets = profile.map(([x,z], i) => {
      if (i) length += Math.hypot(x-profile[i-1][0], z-profile[i-1][1])
      return length
    })
    for (const { book, cover, spine, back } of art.cases) {
      for (const mesh of [spine, cover, back]) {
        const { material } = mesh, map = material.map!
        const url = `${book.edition.artwork}/${mesh.name}.webp`
        assert.equal(map.name, url)
        assert.equal((map.image as HTMLImageElement).naturalWidth, pixels.get(url)!.width)
        assert.equal(map.colorSpace, SRGBColorSpace)
        assert.equal(map.minFilter, LinearMipmapLinearFilter)
        assert.ok(map.generateMipmaps && material.depthTest && material.depthWrite)
        assert.equal(material.blending, NoBlending)
        assert.equal(material.transparent, false)
      }
      const { position, uv } = spine.geometry.attributes
      const unique = new Set<string>()
      for (let n=0; n<position.count; n++) {
        const j = profile.findIndex(([,z]) => Math.abs(z - position.getX(n)) < 1e-5)
        assert.ok(j >= 0 && Math.abs(uv.getX(n)-offsets[j]/length) < 1e-6)
        unique.add(`${uv.getX(n)},${uv.getY(n)}`)
      }
      assert.equal(unique.size, position.count, 'shoulder seams share vertices rather than overlapping')
    }
  })

  // Follow actual points on the title, not fixed screen pixels. Values are
  // measured inside the flat lettering panel, clear of the curved shoulders.
  function lettering(spine: Surface) {
    const values: number[] = []
    for (let x=-50; x<=50; x+=10) for (let y=-500; y<=500; y+=10) {
      const p = new Vector3(x,y,0).applyMatrix4(spine.matrixWorld).project(camera)
      const column = Math.floor((1+p.x)*frame.width/2), row = Math.floor((1-p.y)*frame.height/2)
      const i = (row*frame.width+column)*4
      assert.equal(frame.data[i+3], 255, 'a title sample became transparent')
      values.push((frame.data[i]*.25 + frame.data[i+1]*.6 + frame.data[i+2]*.15))
    }
    return values
  }

  await t.test('all title regions retain contrast and opacity on every small drag step', drag => {
    const point = art.cases[Math.floor(books.length / 2)].spine.getWorldPosition(new Vector3()).project(camera)
    const x = (point.x+1)*340, y = (1-point.y)*210
    const move = (type: string, dx: number) => view.dispatchEvent(Object.assign(new Event(type), {
      clientX: x+dx, clientY: y, button: 0, pointerType: 'touch', pointerId: 1,
    }))
    const start = updates
    let previous = art.cases.map(c => lettering(c.spine))
    move('pointerdown', 0)
    const distance = Math.max(200, shelf['width']) * Math.PI / 3 / 2.8
    drag.after(() => move('pointercancel', distance))
    const steps = 12 // the first step must clear the 5px tap threshold
    for (let step=1; step<=steps; step++) {
      move('pointermove', distance*step/steps)
      assert.equal(updates, start+step)
      assert.equal(view.querySelector('canvas'), canvas)
      assert.equal(view.querySelectorAll('.book-piece').length, 0)
      previous = art.cases.map(({ spine, book },j) => {
        const values = lettering(spine)
        const change = values.reduce((sum,v,i) => sum + Math.abs(v-previous[j][i]),0)/values.length
        assert.ok(Math.max(...values)-Math.min(...values) > 35, `${book.edition.title} lost its print`)
        assert.ok(change < 20, `${book.edition.title} changed by ${change} levels during the drag`)
        return values
      })
    }
    move('pointerup', distance)
    assert.ok(!shelf.selected)
    assert.ok(new Vector3(0,0,1).transformDirection(art.cases[0].cover.matrixWorld).z < -.45,
      'the shelf actually rotated across straight ahead')
  })

  await t.test('the nearest outer cover wins the depth test from either side', async () => {
    const isolated = memory(frame.width,frame.height)
    for (const [turn,index] of [[-4,books.length-1],[8,0]]) {
      await shelf.resetShelf()
      shelf.rotateShelf(turn,0)
      raster.paint([...art['masks'], ...art.cases[index].surfaces], camera, isolated)
      let covered = 0, different = 0
      for (let i=0; i<isolated.data.length; i+=4) {
        if (!isolated.data[i+3]) continue
        covered++
        for (let j=i; j<i+4; j++) if (frame.data[j] !== isolated.data[j]) different++
      }
      assert.ok(covered > 10000)
      assert.equal(different, 0, 'a farther title bled through the outside cover')
    }
  })

  await t.test('a low viewing angle puts the deck in front of the row but behind each pulled print', async () => {
    await shelf.resetShelf()
    shelf.rotateShelf(2,-4)
    const isolated = memory(frame.width,frame.height)
    raster.paint(art.parts, camera, isolated)
    let masked = 0
    for (let i=3;i<frame.data.length;i+=4) if (isolated.data[i] && !frame.data[i]) masked++
    assert.ok(masked > 1000, 'the wood occludes the lower portion of the bindings')
    for (const { book, surfaces, cover } of art.cases) {
      book.trigger.click()
      await new Promise(resolve=>setImmediate(resolve))
      assert.equal(shelf.selected,book.edition)
      raster.paint(surfaces,camera,isolated)
      for (let i=3; i<isolated.data.length; i+=4) {
        if (isolated.data[i]) assert.equal(frame.data[i],255,'the deck cut into the foreground cover')
      }
      // Compare the actual visible image with just the front print. Opaque
      // but blank cloth, pages or a different title must not pass.
      raster.paint([cover],camera,isolated)
      let covered = 0, different = 0, light = 0, dark = 255
      for (let i=0; i<isolated.data.length; i+=4) {
        if (!isolated.data[i+3]) continue
        covered++
        const value = frame.data[i]*.25 + frame.data[i+1]*.6 + frame.data[i+2]*.15
        dark = Math.min(dark,value)
        light = Math.max(light,value)
        for (let j=i; j<i+4; j++) if (frame.data[j] !== isolated.data[j]) different++
      }
      assert.ok(covered > 10000 && light - dark > 35, book.edition.title)
      assert.equal(different, 0, `${book.edition.title}: obscured print`)
      await shelf.putBack()
    }
  })

  await t.test('no shut case has holes through its seams, caps or rear throughout a full turn', async () => {
    const isolated = memory(340,210)
    for (const tilt of [0, 3, -3, 8, -8]) {
      await shelf.resetShelf()
      shelf.rotateShelf(0, tilt)
      for (let step=0; step<12; step++) {
        shelf.rotateShelf(2,0)
        for (const { book, surfaces } of art.cases) {
          raster.paint(surfaces, camera, isolated)
          let covered = 0
          for (let y=0; y<isolated.height; y++) {
            let left = -1, right = -1, count = 0
            for (let x=0; x<isolated.width; x++) {
              if (!isolated.data[(y*isolated.width+x)*4+3]) continue
              if (left < 0) left = x
              right = x
              count++
            }
            if (count) assert.equal(count, right-left+1, `${book.edition.title}: hole at row ${y}, tilt ${tilt}, turn ${step}`)
            covered += count
          }
          assert.ok(covered > 50, book.edition.title)
        }
      }
    }
    art.parts.forEach(({ material },i) => assert.equal(material.map, maps[i]))
    assert.ok([...reads.values()].every(n => n === 1), 'a texture was decoded again while rotating')
    assert.equal(reads.size, plates.length)
  })
})
