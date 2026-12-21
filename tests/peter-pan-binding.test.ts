import assert from 'node:assert/strict'
import { test } from 'node:test'
import sharp from 'sharp'

// Proof the actual compressed prints. Turn the spine back to reading order
// and work in the engraver's coordinates, or at a quarter-size shelf view.
const print = (plate: string) => sharp(`public/binding/press/peter-pan/${plate}.webp`)
async function proof(plate: string, width: number) {
  const data = await print(plate).rotate(plate === 'spine' ? 270 : 0).resize(width).greyscale().raw().toBuffer()
  return { data, width }
}

// Flood each contiguous cut, including thin diagonal strokes. The sampled
// fields stop short of the plate edges so rows never join across the seam.
function cuts({ data, width }: Awaited<ReturnType<typeof proof>>,
  keep: (x: number, y: number, tone: number) => boolean, minimum: number) {
  const mask = data.map((v, i) => Number(keep(i % width, Math.floor(i / width), v)))
  const offsets = [-width-1, -width, -width+1, -1, 1, width-1, width, width+1]
  const parts = []
  for (let i=0; i<mask.length; i++) {
    if (!mask[i]) continue
    const queue = [i]
    mask[i] = 0
    let left = width, right = 0, bottom = 0
    for (const pixel of queue) {
      left = Math.min(left, pixel % width)
      right = Math.max(right, pixel % width)
      bottom = Math.max(bottom, Math.floor(pixel / width))
      for (const d of offsets) if (mask[pixel+d]) {
        mask[pixel+d] = 0
        queue.push(pixel+d)
      }
    }
    if (queue.length >= minimum) parts.push({ left, right, top: Math.floor(i/width), bottom, area: queue.length })
  }
  return parts
}

test('the R tail clears the second P and both initials rise above the other capitals', async () => {
  for (const scale of [1, .25]) {
    const cover = await proof('cover', 1000*scale)
    const letters = cuts(cover, (x,y,v) => x>70*scale && x<930*scale && y>92*scale && y<260*scale && v>139,
      1800*scale**2).sort((a,b) => a.left-b.left)
    assert.equal(letters.length, 8, 'eight separate gilt punches')
    assert.ok(letters[5].left - letters[4].right - 1 >= 21*scale, 'visible word space, even at the baseline')
    for (const i of [0,5]) assert.ok(letters[i].top + 12*scale < letters[i+1].top)
    if (scale === 1) {
      const byline = cuts(cover, (x,y,v) => x>235 && x<770 && y>265 && y<340 && v>139, 30)
      assert.equal(byline.filter(p => p.area > 300).length, 8, 'J M BARRIE')
      assert.equal(byline.length, 10, 'both full stops print too')
    }
  }
})

test('the title and author fall entirely on the flat between the rounded shoulders', async t => {
  Object.assign(globalThis, { window: { matchMedia: () => ({ matches: true }) } })
  t.after(() => { Reflect.deleteProperty(globalThis, 'window') })
  const { profile } = await import('../src/binding')
  const spans = profile.slice(1).map(([x,z], i) => Math.hypot(x-profile[i][0], z-profile[i][1]))
  const flat = 250 * Math.max(...spans) / spans.reduce((a,b) => a+b)
  const spine = await proof('spine', 1450)
  const letters = cuts(spine, (x,y,v) => y>50 && y<200 && x>210 && x<1255 && (x<870 || x>894) && v>139, 300)
  assert.equal(letters.length, 16)
  for (const { top, bottom } of letters) {
    assert.ok(top > 125-flat/2+20 && bottom < 125+flat/2-20, 'clear of both shoulders')
  }
})

test('four distinct airborne silhouettes survive against the moon at shelf size', async () => {
  for (const scale of [1, .25]) {
    const cover = await proof('cover', 1000*scale)
    const flight = cuts(cover, (x,y,v) => v<110 && Math.hypot(x-500*scale,y-702*scale)<240*scale, 2000*scale**2)
    assert.equal(flight.length, 4)
    const [peter, john, michael, wendy] = flight
    assert.ok(peter.left > john.right && michael.left > wendy.right)
    assert.ok(john.bottom < wendy.top && peter.bottom < michael.top)
    assert.ok(wendy.area > peter.area*2, 'the last child is nearest the sill')
    for (const child of flight) assert.ok(child.right-child.left > 110*scale && child.bottom-child.top > 91*scale)
  }
})

test('two banks of canvas on the reverse; only two children left in the paper sky', async () => {
  const back = await proof('back', 1000)
  const sails = cuts(back, (x,y,v) => x>340 && x<610 && y>540 && y<740 && v>171, 700)
  assert.equal(sails.filter(p => p.right<480).length, 3)
  assert.equal(sails.filter(p => p.left>500).length, 3)
  const paper = await proof('frontispiece', 920)
  const children = cuts(paper, (x,y,v) => x>470 && x<652 && y>160 && y<315 && v>228, 300)
  assert.equal(children.length, 2)
  assert.ok(children[0].bottom < children[1].top && children[0].left > children[1].right)
})
