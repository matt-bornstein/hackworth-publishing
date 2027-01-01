import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test, type TestContext } from 'node:test'
import { parseHTML } from 'linkedom'
import { Matrix4, Mesh, Vector3, type PerspectiveCamera } from 'three'
import type { Surface } from '../src/book-mesh'
import { collection } from '../src/collection'
import { catalog, publisher } from '../src/volumes/catalog'
import { division } from '../src/volumes/contract'

// Test the actual mesh and CSS joinery transforms, including ray picks at
// projected screen coordinates. Pixel tests live in binding-art.test.ts.
const markup = readFileSync(new URL('../index.html', import.meta.url), 'utf8')
const makeWindow = () => Object.assign(new EventTarget(), { matchMedia: () => ({ matches: true }), clearTimeout })
Object.assign(globalThis, { window: makeWindow() })
const { Bookshelf } = await import('../src/bookshelf')
const { H, W, spineRound, thickness } = await import('../src/binding')
const { pack, shelfLayout } = await import('../src/shelf')
const finished = () => new Promise(resolve => setImmediate(resolve))

// At home the entire row is in view. The closer browsing view needs pan
// controls on portrait phones and tablets with the longer row.
const viewports = [
  [1440,900,false], [390,844,true], [320,568,true], [568,320,false],
  [800,360,false], [820,1024,true], [1024,768,false], [320,480,true],
] as const

function setup({ copies = 1, count }: { copies?: number; count?: number } = {}) {
  const { document, Event } = parseHTML(markup)
  const window = makeWindow()
  Object.assign(globalThis, { window, document })
  const element = (selector: string) => document.querySelector<HTMLElement>(selector)!
  const viewport = element('#library')
  const view = element('#binding')
  view.setPointerCapture = () => {}
  const size = (clientWidth: number, clientHeight: number) => {
    Object.assign(viewport, { clientWidth, clientHeight })
    window.dispatchEvent(new globalThis.Event('resize'))
  }
  size(1440, 900)
  const visits: string[] = []
  const launches: [string, number, number, string][] = []
  const editions = collection((book, chapter, pointerType, scene) => {
    visits.push(`${book.id}:${chapter}`)
    launches.push([book.id, chapter, scene, pointerType])
  }, () => {})
  if (count !== undefined) editions.splice(count)
  const titles = [...editions]
  for (let i = 1; i < copies; i++) editions.push(...titles)
  const shelf = new Bookshelf(editions, () => {})
  const move = (type: string, x: number, target = view, y = 200, pointerType = 'touch') => {
    target.dispatchEvent(Object.assign(new Event(type, { bubbles: true }), {
      pointerId: 1, pointerType, button: 0, clientX: x, clientY: y,
    }))
  }
  const cases = shelf['shelf'].art.cases
  const screen = (part: Face, local = new Vector3()) => {
    const p = local.clone().applyMatrix4(world(part)).project(shelf['camera'])
    return { x: (1+p.x)*viewport.clientWidth/2, y: (1-p.y)*viewport.clientHeight/2 }
  }
  const hit = (part: Face, local?: Vector3) => {
    const { x, y } = screen(part, local)
    return shelf['shelf'].pick(x, y)
  }
  const tap = async (part?: Face, local?: Vector3) => {
    const { x, y } = part ? screen(part, local) : { x: 5, y: 5 }
    move('pointerdown', x, view, y)
    move('pointerup', x, view, y)
    await finished()
  }
  return { shelf, size, move, tap, visits, launches, element, view, editions, viewport, cases, screen, hit }
}

type Face = HTMLElement | Surface
function world(face: Face) {
  // Use downward +Y for measurements on both HTML and the mesh.
  if (face instanceof Mesh) return face.matrixWorld.clone().scale(new Vector3(1,-1,1))
  const matrix = face.style.transform.match(/matrix3d\((.+)\)/)![1].split(',').map(Number)
  assert.ok(matrix.length === 16 && matrix.every(Number.isFinite))
  return new Matrix4().fromArray(matrix)
}

// Project the midpoints of opposite edges to measure apparent size rather
// than the unchanged model dimensions.
function projectedSize(face: Face, camera: PerspectiveCamera) {
  const pose = world(face)
  const project = (x: number, y: number) => new Vector3(x,y,0).applyMatrix4(pose).project(camera)
  const w = (face instanceof Mesh ? face.name === 'spine' ? thickness : W : parseFloat(face.style.width)) / 2
  const h = (face instanceof Mesh ? H : parseFloat(face.style.height)) / 2
  return {
    width: Math.abs(project(w,0).x - project(-w,0).x),
    height: Math.abs(project(0,h).y - project(0,-h).y),
  }
}

test('the angled overview shows all six spines and Potter’s front cover between the supports', () => {
  const { shelf, element, view, size, editions, viewport, cases, hit } = setup()
  const deck = element('.walnut.top')
  assert.equal(viewport.dataset.view, 'shelf')
  assert.equal(element('.wordmark').textContent, publisher)
  assert.equal(element('meta[name="application-name"]').getAttribute('content'), publisher)
  assert.equal(element('#book-title').textContent, `${publisher} bookshelf`)
  assert.equal(element('#about-label').textContent, `About ${publisher}`)
  assert.equal(shelf.selected, undefined)
  assert.deepEqual(editions.map(e => e.title), [
    'The Great Gatsby', 'Twenty Thousand Leagues Under the Sea', 'The Time Machine', 'The Cask of Amontillado', 'Peter Pan',
    'The Tale of Peter Rabbit',
  ])
  assert.deepEqual(editions.map(e => e.book.id), ['gatsby', 'leagues', 'time-machine', 'amontillado', 'peter-pan', 'peter-rabbit'])
  assert.equal(view.querySelectorAll('button.book-trigger').length, editions.length)
  assert.equal(view.querySelectorAll('.book-piece').length, 0)
  assert.equal(view.querySelectorAll('canvas.binding-art').length, 1)
  const blocks = view.querySelectorAll<HTMLElement>('.graphite.fascia')
  assert.equal(blocks.length, 2)
  for (const side of ['top', 'bottom', 'fascia', 'rear', 'end']) {
    const count = side === 'end' ? 2 : 1
    assert.equal(view.querySelectorAll(`.walnut.${side}`).length, count)
    assert.equal(view.querySelectorAll(`.graphite.${side}`).length, count * 2)
  }
  for (const block of blocks) {
    assert.ok(parseFloat(block.style.height) < Math.min(...editions.map(book => book.height)) / 4)
    assert.ok(!block.style.clipPath)
  }
  assert.ok(element('#next-book').hidden && element('#previous-book').hidden)
  assert.ok(cases.every(c => c.cover.visible && c.back.visible && c.spine.visible))
  assert.ok(element('#cover-actions').hidden)
  const last = editions.length - 1
  const { cover } = cases[last]
  const poe = editions[3]
  assert.equal(poe.author, 'Edgar Allan Poe')
  assert.deepEqual([poe.height, poe.breadth, poe.cloth], [1398, 184, '#4a1019'])
  const barrie = editions[4]
  assert.equal(barrie.author, 'J. M. Barrie')
  assert.deepEqual([barrie.height, barrie.breadth, barrie.cloth], [1432, 244, '#102c45'])
  const potter = editions[last]
  assert.equal(potter.author, 'Beatrix Potter')
  assert.deepEqual([potter.height, potter.breadth, potter.cloth], [1408, 198, '#a4c6ad'])
  assert.equal(cover.parent, cases[last].book.cover)
  assert.ok(element(`link[rel="preload"][href="${potter.artwork}/cover.webp"][fetchpriority="high"]`))
  const camera = shelf['camera']
  const { centers, width: rowWidth, depth } = pack(editions)
  const original = pack(editions.slice(0, last))
  const halfDepth = parseFloat(deck.style.height) / 2
  const edge = parseFloat(deck.style.width) / 2
  const growth = rowWidth - original.width
  assert.ok(growth > potter.breadth)
  assert.equal(2 * edge, original.span + growth)
  original.centers.forEach((x, i) => assert.equal(centers[i], x - growth / 2))
  assert.equal(centers[0] - editions[0].breadth/2, -rowWidth/2)
  assert.equal(centers[last] + potter.breadth/2, rowWidth/2)
  for (const [w, h, browse] of viewports) {
    size(w, h)
    const outward = new Vector3(0,0,1).transformDirection(world(cover))
    const towardEye = camera.position.clone().sub(new Vector3().setFromMatrixPosition(world(cover))).normalize()
    assert.ok(outward.dot(towardEye) > .3, 'the front of the rightmost board faces the reader')
    const print = projectedSize(cover, camera)
    assert.ok(print.width * w > print.height * h * .23, 'show a substantial portion of the cover')
    assert.ok(print.width > 1.5 * projectedSize(cases[last].spine, camera).width)
    assert.equal(hit(cover)?.book, last)
    const toDeck = world(deck).invert()
    const margin = edge - rowWidth/2 - parseFloat(blocks[0].style.width)
    assert.ok(margin >= 150, 'leave substantial wood beyond each graphite block')
    blocks.forEach((block, i) => {
      const pose = toDeck.clone().multiply(world(block))
      const side = i === 0 ? -1 : 1
      const center = side * pose.elements[12]
      const half = parseFloat(block.style.width) * new Vector3().setFromMatrixScale(pose).x / 2
      const inset = edge - (center + half)
      assert.ok(Math.abs(inset - margin) < .001, 'same overhang on both ends')
      const outerBoard = i === 0 ? cases[0].back : cover
      const bookEdge = new Vector3().setFromMatrixPosition(world(outerBoard)).applyMatrix4(toDeck).x
      assert.ok(Math.abs(side * (center - half) - bookEdge) < .001, 'block touches the outermost book')
    })
    assert.equal(element('#next-book').hidden, !browse, `${w}×${h} next`)
    assert.equal(element('#previous-book').hidden, !browse, `${w}×${h} previous`)
    assert.equal(element('#shelf-actions').hasAttribute('data-browsable'), browse)
    editions.forEach((book, i) => {
      const { spine, book: binding } = cases[i]
      assert.equal(binding.trigger.getAttribute('aria-label'), `Show cover of ${book.title} by ${book.author}`)
      assert.ok(!binding.trigger.hasAttribute('aria-haspopup'))
      assert.equal(hit(spine)?.book, i)
      const normal = new Vector3(0,0,1).transformDirection(world(spine))
      assert.ok(normal.z > .8 && normal.z < .95, `${book.title}: spine is angled but faces the reader`)
      const point = new Vector3().setFromMatrixPosition(world(spine)).project(camera)
      assert.ok(Math.abs(point.x) < 1 && Math.abs(point.y) < 1)
      const foot = new Vector3(0,725,0).applyMatrix4(world(spine)).applyMatrix4(toDeck)
      assert.ok(Math.abs(foot.z) < .001, `${book.title}: binding rests on deck`)
      assert.ok(Math.abs(foot.x - centers[i]) < .001)
      // The deck's local Y axis runs from rear to front. Measure the real
      // leather fore-edge and curved spine, not the volume's pivot point.
      const rear = new Vector3(W/2,0,0).applyMatrix4(world(cases[i].cover)).applyMatrix4(toDeck)
      assert.ok(Math.abs(halfDepth - foot.y - margin) < .001, 'margin ahead of the spine')
      const inset = depth - (W + spineRound)*book.height/H
      assert.ok(Math.abs(halfDepth + rear.y - margin - inset) < .001, 'equal margin behind the deepest case')
    })
    const controls = parseFloat(element('#book-actions').style.top)
    assert.ok(controls > h/2 && controls + 32 <= h)
  }
})

test('all six bindings have finished plates for both boards, spine and title page', () => {
  for (const book of collection(() => {}, () => {})) {
    for (const plate of ['spine', 'cover', 'frontispiece', 'back']) {
      assert.ok(readFileSync(`public${book.artwork}/${plate}.webp`).length > 0)
    }
  }
})

test('the original three still fit without panning and expose Wells when he is last', () => {
  const { size, cases, element, hit } = setup({ count: 3 })
  for (const [w,h] of viewports) {
    size(w,h)
    assert.ok(element('#next-book').hidden && element('#previous-book').hidden)
    cases.forEach(({ spine }, i) => assert.equal(hit(spine)?.book, i))
    assert.equal(hit(cases[2].cover)?.book, 2)
  }
})

for (const count of [4, 5, 6]) test(`the exposed cover opens and resets with ${count} books`, async () => {
  const { shelf, element, tap, editions, size, cases } = setup({ count })
  const last = editions.length - 1
  const { cover } = cases[last]
  const { spine } = cases[1]
  for (const [w,h] of viewports) {
    size(w,h)
    const home = world(cover), camera = shelf['camera']
    const height = projectedSize(spine, camera).height
    await tap(cover)
    assert.equal(shelf.selected, editions[last])
    assert.ok(!shelf.opened && new Vector3(0,0,1).transformDirection(world(cover)).z > .95)
    await tap(cover)
    const contents = element(`.sheet.right[data-book="${last}"]`)
    assert.ok(shelf.opened && !contents.inert)
    if (count === 4 || count === 6) {
      assert.ok(!contents.querySelector('.contents-pages'))
      assert.equal(contents.querySelectorAll('.chapter-link').length, 1)
      assert.equal(contents.querySelector('.chapter-link')!.getAttribute('aria-label'), editions[last].title)
      assert.equal(contents.querySelector('.chapter-link span')!.textContent, '·')
      assert.equal(contents.querySelector('.scene-count')!.textContent, count === 4 ? '9 scenes' : '20 scenes')
    } else {
      const ranges = contents.querySelectorAll<HTMLButtonElement>('.contents-pages button')
      assert.deepEqual([...ranges].map(b => b.textContent), ['1–8','9–16','17–17'])
      assert.equal(contents.querySelectorAll('.chapter-link').length, 17)
      assert.equal(contents.querySelector('.chapter-link')!.getAttribute('aria-label'), 'Chapter I: Peter Breaks Through')
      ranges[2].click()
      const end = contents.querySelectorAll('li:not([hidden]) .chapter-link')
      assert.equal(end.length, 1)
      assert.equal(end[0].getAttribute('aria-label'), 'Chapter XVII: When Wendy Grew Up')
    }
    assert.equal(element(`.sheet.left[data-book="${last}"] .byline`).textContent, editions[last].author)
    await shelf.putBack()
    assert.ok(world(cover).equals(home))
    shelf.step(1)
    assert.ok(!element('#reset-shelf').hidden)
    const ratio = height / projectedSize(spine, camera).height
    assert.ok(ratio < .93 && (w<h || ratio > .8), `overview / browsing height: ${ratio}`)
    await shelf.putBack() // Esc from the shelf
    assert.ok(world(cover).equals(home) && element('#reset-shelf').hidden)
    assert.equal(projectedSize(spine, camera).height, height)
  }
})

test('a full drag keeps every closed print in one canvas with no CSS artwork', () => {
  const { shelf, move, view, element, size, cases, screen } = setup()
  size(390,844)
  const canvas = element('canvas.binding-art')
  const deck = element('.walnut.top').closest<HTMLElement>('.shelf-layer')!
  const mounts = cases.flatMap(c => c.surfaces.map(mesh => ({
    mesh, parent: mesh.parent, geometry: mesh.geometry, material: mesh.material,
  })))
  const { x, y } = screen(cases[1].spine)
  move('pointerdown', x, view, y)
  const unit = Math.max(shelf['width'], 200)
  for (let i=1; i<=24; i++) {
    move('pointermove', x + unit * Math.PI / 12 * i / 2.8, view, y)
    assert.equal(element('canvas.binding-art'), canvas)
    assert.equal(view.querySelectorAll('.book-piece').length, 0)
    assert.ok(Number(deck.style.zIndex) < 3)
    for (const { mesh, parent, geometry, material } of mounts) {
      assert.ok(mesh.visible && mesh.parent === parent && mesh.geometry === geometry && mesh.material === material)
      assert.ok(material.depthWrite && material.depthTest && !material.transparent && material.opacity === 1)
    }
  }
  move('pointermove', x, view, y-250)
  assert.ok(Number(deck.style.zIndex) > 3, 'underside occludes books')
  move('pointerup', x, view, y-250)
  assert.equal(shelf.selected, undefined)
})

test('thin books do not jump in front of wider neighbors as the drag crosses straight ahead', () => {
  const { shelf, move, element, editions, cases, hit } = setup()
  const { centers } = pack(editions)
  const deck = element('.walnut.top')
  const pixelsPerRadian = Math.max(shelf['width'], 200) / 2.8
  const crossed = new Set<number>()
  move('pointerdown', 100, deck)
  for (let i=-40; i<=40; i++) {
    move('pointermove', 100 + pixelsPerRadian * (Math.PI / 6 + i * .003))
    const eye = shelf['camera'].position.clone().applyMatrix4(world(deck).invert())
    const over = editions.findIndex((edition,j) => Math.abs(centers[j] - eye.x) < edition.breadth/2)
    if (over < 0) continue
    crossed.add(over)
    for (const [j, { spine }] of cases.entries()) {
      assert.equal(hit(spine)?.book, j, `${editions[j].title} must stay exposed at x=${eye.x}`)
    }
  }
  move('pointerup', 100)
  assert.equal(crossed.size, editions.length)
})

test('a drag turns all bindings, both ends and the plank together without selecting anything', async () => {
  const { shelf, move, view, element, visits, cases, screen } = setup()
  const deck = element('.walnut.top')
  const fixed = [...view.querySelectorAll<HTMLElement>('.walnut, .graphite, .foot-shadow, .block-shadow'),
    ...cases.flatMap(c => c.surfaces)]
  const initial = world(deck)
  const relative = Array.from(fixed, part => initial.clone().invert().multiply(world(part)))
  assert.ok(element('#reset-shelf').hidden)
  const starts: [Face | undefined, string][] = [
    [element('.walnut.fascia'),'mouse'], [cases[1].spine,'touch'], [element('.graphite.top'),'touch'], [undefined,'mouse'],
  ]
  for (const [part, pointer] of starts) {
    const { x, y } = part ? screen(part) : { x: 150, y: 200 }
    const before = world(deck)
    move('pointerdown',x,view,y,pointer)
    move('pointermove',x+3,view,y+1,pointer)
    assert.ok(before.equals(world(deck)), 'a little movement is still a tap')
    move('pointermove',x+129,view,y+37,pointer)
    const turned = world(deck)
    assert.ok(!before.equals(turned))
    assert.ok(cases.every(c => c.cover.visible && c.back.visible))
    fixed.forEach((part,i) => {
      const local = turned.clone().invert().multiply(world(part))
      assert.ok(local.elements.every((x,j) => Math.abs(x-relative[i].elements[j]) < 1e-6),
        part instanceof Mesh ? part.name : part.className)
    })
    move('pointerup',x+129,view,y+37,pointer)
    await finished()
    assert.ok(turned.equals(world(deck)), 'the chosen angle outlasts the drag')
    assert.equal(shelf.selected,undefined)
    assert.ok(!view.classList.contains('dragging'))
    assert.ok(!element('#reset-shelf').hidden)
  }
  assert.deepEqual(visits,[])
  element('#reset-shelf').click()
  await finished()
  assert.ok(initial.equals(world(deck)))
  assert.ok(element('#reset-shelf').hidden && !element('#orbit-hint').hidden)
  assert.equal(view.querySelectorAll('.book-piece').length,0)
})

test('a book selected from behind faces forward, rotates independently and returns to the chosen angle', async () => {
  const { shelf, tap, move, element, visits, cases, screen, view } = setup()
  const plank = element('.walnut.fascia')
  const facing = (part: Face) => new Vector3(0,0,1).transformDirection(world(part)).z
  const fore = new Vector3(W/2,0,-thickness/4)
  const home = world(plank)
  shelf.rotateShelf(14,0)
  const back = world(plank)
  assert.ok(facing(element('.walnut.rear')) > .99 && facing(element('.graphite.rear')) > .99)
  assert.ok(facing(cases[1].spine) < -.99)
  await tap(cases[1].cover, fore)
  assert.equal(shelf.selected?.title,catalog.leagues.title)
  assert.ok(back.equals(world(plank)) && facing(cases[1].cover) > .95)
  const { x, y } = screen(cases[1].cover)
  move('pointerdown',x,view,y)
  move('pointermove',x+127,view,y)
  move('pointerup',x+127,view,y)
  assert.ok(back.equals(world(plank)))
  await tap()
  assert.ok(back.equals(world(plank)))
  assert.equal(shelf.selected,undefined)
  await tap(cases[0].cover, fore)
  await tap(cases[0].cover)
  assert.ok(shelf.opened)
  element('#next').click()
  assert.deepEqual(visits,['gatsby:0'])
  await shelf.enter(0)
  shelf.show(false)
  assert.ok(back.equals(world(plank)))
  await shelf.putBack()
  assert.ok(home.equals(world(plank)))
})

test('only the selected book turns to the viewer; the shelf zooms out at the original angle and pan', async () => {
  const { shelf, cases, element, screen, hit, size } = setup()
  const camera = shelf['camera']
  const deck = element('.walnut.top')
  for (const [w,h] of viewports) {
    size(w,h)
    for (const [turn,tilt] of [[0,0], [4,1], [-6,-2], [14,0], [2,7], [-2,-4]]) {
      await shelf.resetShelf()
      shelf.rotateShelf(turn,tilt)
      const before = world(deck)
      const poses = cases.map(c => world(c.spine))
      const z = camera.position.z
      for (const i of cases.keys()) {
        element(`button.book-trigger[data-book="${i}"]`).click()
        await finished()
        assert.ok(before.equals(world(deck)))
        assert.ok(poses.every((pose,j) => j === i || pose.equals(world(cases[j].spine))))
        assert.ok(camera.position.z > 1.1*z && camera.position.z < 1.2*z)
        const { cover } = cases[i]
        const p = screen(cover)
        assert.ok(Math.abs(p.x - w/2) < w*.05, `off center at ${w}×${h}`)
        assert.ok(new Vector3(0,0,1).transformDirection(world(cover)).z > .95)
        assert.equal(hit(cover)?.book,i)
        const controls = parseFloat(element('#book-actions').style.top)
        for (const x of [-W/2,W/2]) for (const y of [-H/2,H/2]) {
          const corner = screen(cover,new Vector3(x,y,0))
          assert.ok(corner.x>0 && corner.x<w && corner.y>0 && corner.y<controls,
            `cropped ${i} at ${w}×${h}: ${corner.x},${corner.y} controls ${controls}`)
        }
        await shelf.putBack()
        assert.equal(camera.position.z,z)
        assert.ok(before.equals(world(deck)) && poses[i].equals(world(cases[i].spine)))
      }
    }
  }
})

test('the full turn and overhead and underside views fit between screen edges and controls', async () => {
  const { shelf, view, element, size } = setup()
  const camera = shelf['camera']
  const solids = view.querySelectorAll<HTMLElement>('.walnut, .graphite')
  for (const [w,h] of viewports) {
    size(w,h)
    const bottom = parseFloat(element('#book-actions').style.top)
    for (const vertical of [0, 3, -3, 8, -8]) {
      shelf.rotateShelf(0,vertical)
      for (let i=0; i<24; i++) {
        shelf.rotateShelf(1,0)
        for (const part of solids) {
          const matrix = world(part)
          for (const a of [-.5,.5]) for (const b of [-.5,.5]) {
            const p = new Vector3(a*parseFloat(part.style.width), b*parseFloat(part.style.height), 0)
              .applyMatrix4(matrix).project(camera)
            const y = h*(1-p.y)/2
            assert.ok(Math.abs(p.x)<1 && y>0 && y<bottom && Math.abs(p.z)<1,
              `${w}×${h} ${part.className} corner at ${p.x}, ${y}`)
          }
        }
        for (const mesh of shelf['shelf'].art.parts) {
          const { position } = mesh.geometry.attributes
          for (let n=0; n<position.count; n++) {
            const p = new Vector3().fromBufferAttribute(position,n).applyMatrix4(mesh.matrixWorld).project(camera)
            const y = h*(1-p.y)/2
            assert.ok(Math.abs(p.x)<1 && y>0 && y<bottom && Math.abs(p.z)<1,
              `${w}×${h} ${mesh.name} vertex at ${p.x}, ${y}`)
          }
        }
      }
      if (Math.abs(vertical)===8) {
        const side = element(vertical > 0 ? '.walnut.top' : '.walnut.bottom')
        assert.ok(new Vector3(0,0,1).transformDirection(world(side)).z > .999)
      }
      await shelf.resetShelf()
    }
  }
})

test('a tap while browsing pulls the view back but keeps each cover large and close', async () => {
  const { view, tap, size, element, editions, shelf, cases } = setup()
  const plank = element('.walnut.fascia')
  const camera = shelf['camera']
  for (const [w, h] of [[390,844], [320,568], [568,320], [1024,768], [1440,900]]) {
    size(w,h)
    for (let i=0; i<editions.length; i++) shelf.step(-1)
    for (const i of editions.keys()) {
      if (i) shelf.step(1)
      const { spine, cover } = cases[i]
      const fixed = () => [
        ...Array.from(view.querySelectorAll<HTMLElement>('.walnut, .graphite'),
          node => [node.style.transform, node.style.width, node.style.height]),
        ...cases.filter((_,j) => j!==i).map(c => world(c.spine).elements),
      ]
      const before = fixed()
      const originalWidth = projectedSize(plank, camera).width
      const spineHeight = projectedSize(spine, camera).height
      const start = world(spine)
      await tap(spine)
      const pose = world(cover)
      const center = new Vector3().setFromMatrixPosition(pose)
      assert.ok(cover.visible && !shelf.opened)
      assert.equal(shelf.selected, editions[i])
      assert.ok(new Vector3(0,0,1).transformDirection(pose).z > .95, 'cover faces the reader')
      assert.ok(Math.abs(center.x) < 50, 'even the end books come to the center')
      assert.ok(center.z > start.elements[14] + 500, 'cover is in front of the row')
      assert.deepEqual(fixed(), before)
      const ratio = projectedSize(plank, camera).width / originalWidth
      assert.ok(ratio > .8 && ratio < .95, 'shelf recedes slightly')
      assert.ok(projectedSize(cover, camera).height > 1.15 * spineHeight, 'cover stays close to the reader')
      const controls = parseFloat(element('#book-actions').style.top)
      for (const x of [-500,500]) {
        const corner = new Vector3(x,725,0).applyMatrix4(pose).project(camera)
        assert.ok(h*(1-corner.y)/2<controls, 'bottom edge stays above the controls')
      }
      if (w < h) {
        const width = projectedSize(cover, camera).width
        assert.ok(width > 1.4 && width < 2, 'fill the phone without cropping the cover')
      }
      await tap()
      assert.ok(cover.visible)
      assert.ok(world(spine).equals(start))
      assert.deepEqual(fixed(), before)
      assert.equal(projectedSize(plank, camera).width, originalWidth)
    }
  }
})

test('pull, inspect, and click the shelf to return the same book without opening it', async () => {
  const { shelf, element, move, tap, visits, viewport, cases, screen, view, hit } = setup()
  const { spine, cover } = cases[0]
  const resting = world(spine)
  await tap(spine)
  assert.equal(viewport.dataset.view, 'cover')
  assert.equal(shelf.selected?.title, 'The Great Gatsby')
  assert.ok(cover.visible && !element('#cover-actions').hidden)
  assert.ok(world(spine).elements[14] > resting.elements[14] + 300)
  const turned = world(cover)
  const { x, y } = screen(cover)
  move('pointerdown', x, view, y)
  move('pointermove', x+101, view, y)
  move('pointerup', x+101, view, y)
  assert.ok(!world(cover).equals(turned))
  assert.equal(shelf.opened, false)
  const plank = element('.walnut.fascia'), end = new Vector3(-parseFloat(plank.style.width)/2+60,0,0)
  assert.deepEqual(hit(plank, end), {})
  await tap(plank, end)
  assert.equal(viewport.dataset.view, 'shelf')
  assert.ok(cover.visible && world(spine).equals(resting))
  assert.deepEqual(visits, [])
})

test('only the second tap opens Gatsby, and the theatre can return to contents or spines', async () => {
  const { shelf, element, view, tap, visits, viewport, cases } = setup()
  await tap(cases[0].spine)
  assert.ok(shelf['books'][0].contents.inert && !view.querySelector('.sheet'))
  await tap(cases[0].cover)
  assert.ok(shelf.opened)
  assert.ok(cases.every(c => c.surfaces.every(mesh => !mesh.visible)))
  assert.ok(!element('.reading-spread').hidden)
  assert.equal(element('.walnut.top').style.display, 'none')
  assert.equal(element('.sheet.right[data-book="0"]').inert, false)
  assert.equal(view.querySelectorAll('.sheet.right[data-book="0"] .chapter-link').length, 9)
  assert.equal(view.querySelectorAll('.sheet.right[data-book="0"] .scene-count').length, 9)
  assert.equal(element('#next').hidden, false)
  element('.index-page li:nth-child(4) button').click()
  assert.deepEqual(visits, ['gatsby:3'])
  await shelf.enter(3)
  shelf.show(true)
  assert.equal(viewport.dataset.view, 'contents')
  element('#next').click()
  assert.deepEqual(visits, ['gatsby:3','gatsby:0'])
  await shelf.enter(0)
  shelf.show(false)
  assert.equal(viewport.dataset.view, 'shelf')
  assert.ok(cases.every(c => c.surfaces.every(mesh => mesh.visible)))
  assert.ok(element('.reading-spread').hidden)
  assert.equal(element('.sheet.right[data-book="0"]').style.display, 'none')
  assert.notEqual(element('.walnut.top').style.display, 'none')
})

test('the epilogue has its own contents leaf, and Next still opens the first chapter', async () => {
  const { shelf, tap, element, size, visits, cases } = setup()
  size(390,844)
  await tap(cases[2].spine)
  await tap(cases[2].cover)
  const page = element('.sheet.right[data-book="2"]')
  assert.ok(!page.inert)
  assert.ok(shelf['books'][0].contents.inert)
  const tabs = page.querySelectorAll<HTMLButtonElement>('.contents-pages button')
  assert.equal(tabs.length, 3)
  tabs[2].click()
  const buttons = page.querySelectorAll<HTMLButtonElement>('li:not([hidden]) .chapter-link')
  assert.equal(buttons.length, 1)
  assert.equal(buttons[0].getAttribute('aria-label'), 'Epilogue')
  assert.equal(page.querySelector('li:not([hidden]) .scene-count')!.textContent, '1 scene')
  buttons[0].click()
  assert.equal(visits.at(-1), 'time-machine:16')
  await shelf.enter(16)
  assert.equal(shelf['chapterRow'], 0)
  shelf.show(true, 16)
  assert.equal(tabs[2].getAttribute('aria-current'), 'page')
  shelf.step(-1)
  assert.equal(tabs[1].getAttribute('aria-current'), 'page')
  element('#next').click()
  assert.equal(visits.at(-1), 'time-machine:0')
  await shelf.enter(0)
  shelf.show(false)
  await tap(cases[0].spine)
  await tap(cases[0].cover)
  element('#next').click()
  assert.equal(visits.at(-1), 'gatsby:0')
})

test('contents controls clear the open page at every viewport size', async () => {
  const { shelf, tap, element, size, cases, screen } = setup()
  for (const [i,{ spine, cover, book }] of cases.entries()) {
    await tap(spine)
    await tap(cover)
    const page = element(`.sheet.right[data-book="${i}"]`)
    const title = element(`.sheet.left[data-book="${i}"]`)
    assert.equal(title.querySelector('.title-type')!.textContent, book.edition.title)
    assert.equal(title.querySelector('img')!.src, `${book.edition.artwork}/frontispiece.webp`)
    assert.deepEqual([...element('#contents-actions').querySelectorAll('button')].map(b=>b.id), ['close-book', 'next'])
    for (const [w,h] of [...viewports, [844,390], [1024,650]]) {
      size(w,h)
      const controls = parseFloat(element('#book-actions').style.top)
      for (const x of [-W/2,W/2]) {
        assert.ok(screen(page,new Vector3(x,H/2,0)).y < controls, 'buttons clear the open page')
      }
      const height = h<=620 ? 44 : w<=750 ? 51 : 55
      assert.ok(controls + height <= h, `controls clipped at ${w}×${h}`)
    }
    await shelf.putBack()
  }
})

test('every contents row launches its own title and returns to the right leaf', async () => {
  const { shelf, tap, size, editions, element, visits, cases } = setup()
  size(390,844)
  for (const i of editions.keys()) {
    const { book }=editions[i]
    await tap(cases[i].spine)
    await tap(cases[i].cover)
    const leaf=element(`.sheet.right[data-book="${i}"]`)
    assert.ok(shelf.opened && !leaf.inert)
    const count=book.chapters.length, length=count>9 ? 8:9
    const turns=leaf.querySelectorAll<HTMLButtonElement>('.turn-page')
    for (let start=0;start<count;start+=length) {
      if (start) {
        if (turns.length) turns[1].click()
        else shelf.step(1)
      }
      const ranges=leaf.querySelectorAll('.contents-pages button:not(.turn-page):not([hidden])')
      assert.ok(ranges.length<=3)
      const rows=leaf.querySelectorAll<HTMLButtonElement>('li:not([hidden]) .chapter-link')
      assert.equal(rows.length,Math.min(count-start,length))
      rows.forEach((button,j)=>{
        assert.ok(button.textContent?.includes(book.chapters[start+j].title))
        button.click()
        assert.equal(visits.at(-1),`${book.id}:${start+j}`)
      })
    }
    if (turns.length) assert.ok(turns[1].disabled)
    await shelf.enter(count-1)
    assert.equal(shelf['chapterRow'],(count-1)%length)
    shelf.show(true,count-1)
    assert.ok(!leaf.querySelector('li:last-child')!.hasAttribute('hidden'))
    if (turns.length) {
      turns[0].click()
      assert.ok(leaf.querySelector('li:last-child')!.hasAttribute('hidden'))
    }
    await shelf.putBack()
  }
  assert.equal(visits.length,91)
})

test('all 681 scenes are selectable from their chapter before lazy readings load', async () => {
  const { shelf, tap, move, cases, launches, element, size } = setup()
  size(390,844)
  const info = element('#info') as HTMLDialogElement
  Object.assign(info, {
    showModal() { info.open = true },
    close() { info.open = false },
  })
  for (const { spine, cover, book: binding } of cases) {
    const { book } = binding.edition
    await tap(spine)
    await tap(cover)
    const leaf = binding.contents
    const rows = leaf.querySelectorAll('li')
    assert.equal(rows.length, book.chapters.length)
    for (const [index, entry] of book.chapters.entries()) {
      if (rows[index].hidden) shelf.step(1)
      assert.ok(!rows[index].hidden)
      const scenes = book.settings[index]
      const trigger = rows[index].querySelector<HTMLButtonElement>('.scene-count')!
      const count = scenes.length === 1 ? '1 scene' : `${scenes.length} scenes`
      assert.equal(trigger.textContent, count)
      assert.equal(trigger.getAttribute('aria-haspopup'), 'dialog')
      assert.equal(trigger.getAttribute('aria-controls'), info.id)
      assert.ok(trigger.getAttribute('aria-label')!.includes(division(entry)))
      const before = launches.length
      trigger.click()
      assert.ok(info.open && shelf.opened && !rows[index].hidden)
      assert.equal(launches.length, before)
      assert.equal(info.querySelector('h2')!.textContent, entry.title)
      assert.equal(info.querySelector('.kicker')!.textContent, entry.number === '·' ? count : `${division(entry)} · ${count}`)
      const choices = info.querySelectorAll<HTMLButtonElement>('.setting-menu button')
      assert.equal(choices.length, scenes.length)
      choices.forEach((choice, i) => {
        assert.equal(choice.getAttribute('aria-label'), `Scene ${i+1}: ${scenes[i].title}`)
        assert.equal(choice.firstElementChild!.textContent, String(i + 1).padStart(2, '0'))
        assert.ok(choice.textContent!.includes(scenes[i].title))
        const pointerType = i % 2 ? 'mouse' : 'touch'
        move('click', 0, choice, 0, pointerType)
        assert.deepEqual(launches.at(-1), [book.id, index, i, pointerType])
      })
      info.close()
    }
    if (book.prepare) assert.equal(book.readings.length, 0)
    await shelf.putBack()
  }
  assert.equal(launches.length, 681)
})

async function motionClock(t: TestContext) {
  let now = 0
  t.mock.method(performance, 'now', () => now)
  const { reduceMotion } = await import('../src/ui')
  const previous = globalThis.requestAnimationFrame
  const frames: FrameRequestCallback[] = []
  Object.assign(reduceMotion, { matches: false })
  globalThis.requestAnimationFrame = callback => frames.push(callback)
  t.after(() => {
    Object.assign(reduceMotion, { matches: true })
    globalThis.requestAnimationFrame = previous
  })
  return async (ms: number) => {
    now += ms
    frames.shift()!(now)
    await finished()
  }
}

test('outer books stay in frame throughout a pull from a tilted phone or tablet shelf', async t => {
  const advance = await motionClock(t)
  for (const [w,h,turn,tilt,i] of [
    [390,844,0,0,0], [320,568,5,2,2], [568,320,2,-3,0], [844,390,3,-1,0],
    [390,844,0,0,3], [320,568,5,2,3], [568,320,2,-3,3], [820,1024,3,-1,3],
    [390,844,0,0,4], [320,568,5,2,4], [568,320,2,-3,4], [820,1024,3,-1,4],
    [390,844,0,0,5], [320,568,5,2,5], [568,320,2,-3,5], [820,1024,3,-1,5],
  ]) {
    const { shelf, size, cases, element } = setup()
    size(w,h)
    shelf.rotateShelf(turn,tilt)
    const deck = element('.walnut.top'), pose = world(deck)
    const camera = shelf['camera']
    cases[i].book.trigger.click()
    await finished()
    for (let step=1; step<=12; step++) {
      await advance(45)
      assert.ok(pose.equals(world(deck)))
      for (const mesh of cases[i].surfaces) {
        const { position } = mesh.geometry.attributes
        for (let j=0; j<position.count; j++) {
          const p = new Vector3().fromBufferAttribute(position,j).applyMatrix4(mesh.matrixWorld).project(camera)
          assert.ok(Math.abs(p.x)<1 && Math.abs(p.y)<1 && Math.abs(p.z)<1,
            `${w}×${h} ${mesh.name} cropped at step ${step}`)
        }
      }
    }
  }
})

async function quickOpen(t: TestContext, i: number) {
  const { tap, shelf, element, size, cases } = setup()
  size(568,320)
  const advance = await motionClock(t)
  const { spine, cover } = cases[i]
  const board = element('.walnut.top')
  const width = board.style.width
  const home = world(board)
  const initialWidth = projectedSize(board, shelf['camera']).width
  const start = world(spine)
  await tap(spine)
  await advance(180)
  assert.ok(home.equals(world(board)), 'no swivel before the slide')
  assert.equal(board.style.width, width)
  const midWidth = projectedSize(board, shelf['camera']).width
  assert.ok(midWidth < initialWidth)
  const sliding = world(spine)
  assert.ok(sliding.elements[14] > start.elements[14])
  assert.deepEqual(sliding.elements.slice(0,12), start.elements.slice(0,12), 'slide clear before turning')
  await tap(spine)
  await advance(80)
  assert.ok(home.equals(world(board)), 'no swivel as the book turns')
  const trailingCorner = new Vector3(500,725,0).applyMatrix4(world(cover)).applyMatrix4(world(board).invert())
  assert.ok(trailingCorner.z >= 0, 'turn clears the plank on short screens')
  await advance(600)
  assert.ok(projectedSize(board, shelf['camera']).width < midWidth)
  assert.ok(new Vector3(0,0,1).transformDirection(world(cover)).z > .95)
  assert.equal(shelf.opened, false)
  await advance(1200)
  assert.equal(shelf.opened, true)
  assert.equal(shelf.selected, cases[i].book.edition)
}

test('a quick second click waits for each cover to clear the shelf and turn', async t => {
  for (const [i, { book }] of collection(() => {}, () => {}).entries()) {
    await t.test(book.id, context => quickOpen(context, i))
  }
})

test('all six spines open directly by keyboard', async () => {
  const { shelf, element, size, visits, editions, view } = setup()
  size(390,844)
  for (const [i, book] of editions.entries()) {
    element(`button.book-trigger[data-book="${i}"]`).click()
    await finished()
    assert.equal(shelf.selected, book)
    assert.equal(shelf.opened, false)
    element('#open').click()
    await finished()
    assert.ok(shelf.opened)
    assert.equal(view.querySelectorAll(`.sheet.right[data-book="${i}"] li`).length, book.book.chapters.length)
    assert.equal(element('#next').hidden, false)
    element('#next').click()
    assert.equal(visits.at(-1), `${book.book.id}:0`)
    element('#close-book').click()
    await finished()
    assert.equal(shelf.selected, undefined)
  }
  assert.deepEqual(visits, ['gatsby:0', 'leagues:0', 'time-machine:0', 'amontillado:0', 'peter-pan:0', 'peter-rabbit:0'])
  element('button.book-trigger[data-book="1"]').click()
  await finished()
  assert.equal(shelf.selected,editions[1])
})

async function swipeToBrowse(w: number, h: number, copies = 1) {
  const { shelf, element, size, move, editions, tap, cases, view } = setup({ copies })
  size(w,h)
  const row = pack(editions)
  const last = editions.length - 1
  if (copies > 1) {
    const one = pack(editions.slice(0,editions.length/copies))
    assert.ok(row.width > one.width)
    assert.equal(shelfLayout(w,h,one.span).scale, shelfLayout(w,h,row.span).scale)
  }
  assert.equal(row.centers[0] - editions[0].breadth/2, -row.width/2)
  assert.equal(row.centers[last] + editions[last].breadth/2, row.width/2)
  const previous = element('#previous-book') as HTMLButtonElement
  const next = element('#next-book') as HTMLButtonElement
  assert.ok(!previous.hidden && !next.hidden)
  const rackX = () => world(element('.walnut.top')).elements[12]
  const swipe = (from: number, to: number) => {
    const before = rackX(), direction = Math.sign(to - from)
    move('pointerdown', from, view, 15)
    move('pointermove', to, view, 15)
    const during = rackX()
    move('pointerup', to, view, 15)
    const after = rackX()
    // A small overflow can be narrower than the gap between neighboring
    // spine centers. Snapping must not reverse the pan on release.
    assert.ok((during-before)*direction > 0 && (after-before)*direction > 0,
      `${w}×${h}: swipe ${from} → ${to} moved rack ${before} → ${during} → ${after}`)
  }
  swipe(w-75, 50)
  const focused = cases[shelf['index']].spine
  assert.ok(focused.visible)
  assert.ok(new Vector3(0,0,1).transformDirection(world(focused)).z > .99)
  for (let i = 0; i < editions.length; i++) shelf.step(1)
  assert.equal(next.disabled, true)
  assert.equal(shelf.selected, undefined)
  await tap(cases[last].spine)
  assert.equal(shelf.selected, editions[last])
  await shelf.putBack()
  swipe(50, w-75)
  for (let i = 0; i < editions.length; i++) previous.click()
  assert.equal(previous.disabled, true)
  await tap(cases[0].spine)
  assert.equal(shelf.selected, editions[0])
}

test('swipes and arrows reach both ends of the six-book row on phones and tablets', async () => {
  for (const [w,h,browse] of viewports) if (browse) await swipeToBrowse(w,h)
})

test('a wider collection still extends both ends and swiping empty space brings its spines forward', async () => {
  await swipeToBrowse(390,844,3)
})

test('a long shelf stays in its overview when a book is pulled from the far end', async () => {
  const { shelf, view, size, element, move, tap, editions, cases, screen } = setup({ copies: 2 })
  size(390,844)
  const board = element('.walnut.fascia')
  const start = world(board)
  const { x,y } = screen(board)
  const rear = x - Math.max(shelf['width'],200) * (Math.PI-Math.PI/6) / 2.8
  move('pointerdown', x, view, y)
  move('pointermove', rear, view, y)
  move('pointerup', rear, view, y)
  const angle = world(board)
  assert.ok(!start.equals(angle))
  assert.equal(cases.length,editions.length)
  for (const {spine} of cases) {
    assert.ok(spine.visible)
    const point = new Vector3().setFromMatrixPosition(world(spine)).project(shelf['camera'])
    assert.ok(Math.abs(point.x)<1 && Math.abs(point.y)<1)
  }
  await tap(cases[0].cover, new Vector3(W/2,0,-thickness/4))
  assert.equal(shelf.selected,editions[0])
  assert.ok(world(board).equals(angle), 'do not pan back to the selected slot')
  assert.ok(Math.abs(screen(cases[0].cover).x - 195) < 20)
  await shelf.putBack()
  assert.ok(world(board).equals(angle))
  await shelf.resetShelf()
  assert.ok(world(board).equals(start))
})
