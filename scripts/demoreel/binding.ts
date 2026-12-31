import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { bookend, fps, type resolveSheet } from './score.ts'
import { browser, openApp } from './record.ts'

// The opening isn't just a canvas: the publisher, walnut shelf, moving
// paper, contents and chapter zoom all come from the composited browser.
export async function binding(edit: ReturnType<typeof resolveSheet>, work: string) {
  const chrome = await browser()
  try {
    for (const end of [false, true]) {
      const dir = join(work, end ? 'return' : 'shelf')
      mkdirSync(dir, { recursive: true })
      const page = await chrome.newPage({
        viewport: { width: 432, height: 768 }, deviceScaleFactor: 2.5, hasTouch: true,
      })
      await page.clock.install({ time: new Date(0) })
      await page.clock.pauseAt(new Date(60_000))
      await openApp(page)
      await page.addStyleTag({ content: ':focus-visible { outline: none !important } #loading { visibility: hidden }' })
      const select = () => page.evaluate(i => document.querySelectorAll<HTMLButtonElement>('.book-trigger')[i].click(), edit.index)
      const click = (id: string) => page.evaluate(id => document.getElementById(id)!.click(), id)
      if (end) {
        await select()
        await page.clock.runFor(650)
        await page.mouse.move(216, 354)
        await page.mouse.down()
      }
      for (let n = 0; n < bookend * fps; n++) {
        if (end) {
          if (n <= 83) {
            const u = (1 - Math.cos(Math.PI * n / 83)) / 2
            await page.mouse.move(216 - 40 * u, 354 - 11 * u)
          }
          if (n === 84) {
            await page.mouse.up()
            await click('put-back')
          }
        } else {
          if (n === 22) await select()
          if (n === 57) await click('open')
          if (n === 101) await click('next')
        }
        await page.clock.runFor(Math.round((n + 1) * 1000 / fps) - Math.round(n * 1000 / fps))
        const image = await page.screenshot({ type: 'jpeg', quality: 97 })
        writeFileSync(join(dir, `${String(n).padStart(4, '0')}.jpg`), image)
        if (n % fps === 0) console.log(end ? 'Return' : 'Open', n / fps)
      }
      const view = await page.getAttribute('#library', 'data-view')
      if (view !== (end ? 'shelf' : 'entering')) throw new Error(`Unexpected binding state: ${view}`)
      await page.close()
    }
  } finally {
    await chrome.close()
  }
}
