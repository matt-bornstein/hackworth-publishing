import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { chromium, type Page } from 'playwright-core'
import type { Book } from '../../src/story/books.ts'
import type { Engine } from '../../src/world/engine.ts'
import { cursor, fps, frame, type Edit, type View } from './score.ts'

declare global {
  interface Window {
    reel: {
      engine?: Engine
      book: Book
      go(chapter: number, setting: number, at: number): Promise<void>
      suspend(): void
    }
  }
}

// Set the actual camera aspect in the app. The software preset changes
// pixel count, never composition, including for its 24 fps action shots.
export function capturePage(rate: number, deviceScaleFactor = 2) {
  const { width, height } = rate === fps ? frame : { width: 1280, height: 720 }
  return {
    viewport: { width: width / deviceScaleFactor, height: height / deviceScaleFactor },
    deviceScaleFactor,
  }
}

export async function browser() {
  const gl = process.env.REEL_GL
  return chromium.launch({
    executablePath: process.env.CHROME,
    args: gl ? ['--use-gl=angle', `--use-angle=${gl}`, '--ignore-gpu-blocklist', '--disable-gpu-watchdog'] : [],
  })
}

export async function openApp(page: Page) {
  // Never make paid requests, even if the local server has credentials.
  await page.route('**/api/narration**', route => route.abort())
  page.on('pageerror', error => console.error(error.message))
  await page.goto('http://127.0.0.1:4397/', { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
}

async function enter(page: Page, index: number) {
  // Only this recording tab sees the controller. Leave the deployed app,
  // its controls and its renderer untouched. Skip fades between manual seeks.
  await page.route('**/src/main.ts*', async route => {
    const response = await route.fetch()
    await route.fulfill({ response, body: `${await response.text()}
window.reel = { get engine() { return engine }, get book() { return book }, go, suspend }
` })
  })
  await openApp(page)
  await page.evaluate(index => {
    document.getElementById('sound')!.click()
    document.getElementById('guide')!.click()
    document.querySelectorAll<HTMLButtonElement>('.book-trigger')[index].click()
  }, index)
  await page.waitForSelector('#library[data-view="cover"]')
  await page.click('#open')
  await page.waitForSelector('#library[data-view="contents"]')
  await page.click('#next')
  await page.waitForFunction(() => !document.getElementById('theatre')!.hidden &&
    (document.getElementById('curtain')!.hidden || !document.getElementById('retry')!.hidden),
  undefined, { timeout: 300_000 })
  await page.evaluate(() => {
    window.reel.suspend()
    if (!window.reel.engine) throw new Error('No WebGL 2 performance; refusing audio-only mode')
  })
}

function viewAt(path: View[] | undefined, u: number): View | undefined {
  if (!path?.length) return
  const t = u * (path.length - 1)
  const i = Math.floor(t), a = path[i], b = path[i + 1] ?? a
  const f = t - i
  return a.map((v, j) => v + (b[j] - v) * f) as View
}

export async function record(edit: Edit, work: string, selected: number[], scout: boolean) {
  const chrome = await browser()
  try {
    const page = await chrome.newPage({ ...capturePage(edit.rate), reducedMotion: 'reduce' })
    await enter(page, edit.index)
    for (const [i, shot] of edit.shots.entries()) {
      if (selected.length && !selected.includes(i + 1)) continue
      const { chapter, setting, visit, key, seconds, camera, rate } = shot
      const dir = join(work, scout ? 'scout' : 'footage', key)
      mkdirSync(dir, { recursive: true })
      console.time(key)
      console.log(key, visit, shot.quote)
      const entrance = await page.evaluate(async ({ chapter, setting, passage, visit, first }) => {
        const player = window.reel
        if (!first) await player.go(chapter, setting, passage)
        player.suspend()
        const scene = player.book.settings[chapter][setting]
        if (scene.id !== visit || !document.getElementById('curtain')!.hidden ||
            document.getElementById('scene-name')!.textContent !== scene.title) {
          throw new Error(`Failed to enter ${visit}`)
        }
        // Give the next director a usable first waypoint in world space.
        const { camera } = player.engine!.observer
        const aim = camera.getWorldDirection(camera.position.clone()).multiplyScalar(3).add(camera.position)
        return [...camera.position.toArray(), ...aim.toArray(), camera.fov].map(n => +n.toFixed(3))
      }, { chapter, setting, passage: shot.words[0].passage, visit, first: i === 0 })
      if (scout) console.log(`Entrance camera: ${JSON.stringify(entrance)}`)

      const frames = Math.round(seconds * rate)
      let last = 0
      for (let n = 0; n < frames; n++) {
        if (scout && n !== 0 && n !== Math.floor(frames / 2) && n !== frames - 1) continue
        const position = cursor(shot, n / rate)
        const image = await page.evaluate(({ position, view, dt }) => {
          const engine = window.reel.engine!
          const { observer } = engine
          // Substitute a smooth camera operator for live mouse input for
          // this frame only. All acting, lighting and rendering stay live.
          const update = observer.update
          const originalFov = observer.camera.fov
          if (view) observer.update = () => {
            const [x, y, z, tx, ty, tz, fov] = view
            const lens = observer.camera
            lens.position.set(x, y, z)
            lens.lookAt(tx, ty, tz)
            lens.fov = fov
            lens.updateProjectionMatrix()
            lens.updateMatrixWorld()
          }
          try {
            engine.draw(dt, position.line, position.characters)
            const canvas = document.querySelector<HTMLCanvasElement>('#world')!
            if (canvas.getContext('webgl2')?.isContextLost()) throw new Error('Lost WebGL context')
            return canvas.toDataURL('image/jpeg', .98).split(',')[1]
          } finally {
            observer.update = update
            // Observer.load resets the position but not the field of view.
            if (view) {
              observer.camera.fov = originalFov
              observer.camera.updateProjectionMatrix()
            }
          }
        }, { position, view: viewAt(camera, n / (frames - 1)), dt: (n - last) / rate })
        writeFileSync(join(dir, `${String(n).padStart(4, '0')}.jpg`), Buffer.from(image, 'base64'))
        last = n
        if (scout || n % rate === 0) console.log(key, n, '/', frames)
      }
      console.timeEnd(key)
    }
  } finally {
    await chrome.close()
  }
}
